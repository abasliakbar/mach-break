import * as THREE from 'three';
import { AlpineTerrain, WATER_LEVEL, getTerrainHeight } from './Terrain';
import { createWaterNormalMap } from './TerrainTextures';

/**
 * Top Gun: Maverick-inspired Lake Tahoe / Sierra Nevada alpine environment:
 * - Crisp high-altitude cold daylight sky gradient (deep cobalt zenith -> icy white mist)
 * - Bright low-angle sunlight for strong contrast between snow ridges & blue valley shadows
 * - Atmospheric icy blue-white valley fog (FogExp2)
 * - Cold reflective dark blue-teal alpine lake basin + procedural snow-capped mountains
 * - Dense instanced low-poly pine forests
 * - Scattered wispy alpine clouds weaving near the highest peaks
 */
export class Environment {
  public readonly sunDirection = new THREE.Vector3(0.62, 0.24, -0.75).normalize();
  public readonly sunLight: THREE.DirectionalLight;
  public readonly hemiLight: THREE.HemisphereLight;
  public readonly terrain: AlpineTerrain;

  private readonly skyMesh: THREE.Mesh;
  private readonly lakeMesh: THREE.Mesh;
  private readonly waterNormalMap: THREE.CanvasTexture;
  private readonly cloudGroup = new THREE.Group();
  private readonly clouds: { mesh: THREE.Mesh; baseY: number; speed: number; offsetX: number; offsetZ: number; wrapRadius: number; radius: number }[] = [];
  private readonly cloudMatUniforms = {
    uTime: { value: 0 },
    uSunColor: { value: new THREE.Color('#fff5e0') },
    uShadeColor: { value: new THREE.Color('#7f9abf') },
    uFogColor: { value: new THREE.Color('#c9ddec') },
  };
  private readonly fogColor = new THREE.Color('#c9ddec');
  private cloudTime = 0;

  constructor(scene: THREE.Scene) {
    // Sync FogExp2 directly with horizon scattering color so distant peaks melt into sky haze
    scene.fog = new THREE.FogExp2(this.fogColor.getHex(), 0.000188);

    // 1. Crisp Maverick-style lighting: warm-gold low sun vs. cool crisp blue valley fill
    this.hemiLight = new THREE.HemisphereLight('#a8d2ff', '#274568', 0.92);
    scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#ffefd4', 2.8);
    this.sunLight.position.copy(this.sunDirection).multiplyScalar(2500);
    scene.add(this.sunLight);

    // Subtle cool alpine bounce light from opposite canyon wall
    const rimLight = new THREE.DirectionalLight('#74b0f0', 0.56);
    rimLight.position.set(-this.sunDirection.x * 1200, 380, -this.sunDirection.z * 1200);
    scene.add(rimLight);

    // 2. Lightweight Rayleigh/Mie-style atmospheric scattering sky dome
    const skyGeo = new THREE.SphereGeometry(16000, 36, 24);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uSunDir: { value: this.sunDirection.clone() },
        uZenithColor: { value: new THREE.Color('#0d3b7d') },
        uMidColor: { value: new THREE.Color('#4286cc') },
        uHorizonColor: { value: this.fogColor.clone() },
        uWarmHorizonColor: { value: new THREE.Color('#f5ddc2') },
        uNadirColor: { value: new THREE.Color('#233f58') },
        uSunColor: { value: new THREE.Color('#fff7e6') },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldDir;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uSunDir;
        uniform vec3 uZenithColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uWarmHorizonColor;
        uniform vec3 uNadirColor;
        uniform vec3 uSunColor;
        varying vec3 vWorldDir;

        void main() {
          vec3 dir = normalize(vWorldDir);
          vec3 sunDir = normalize(uSunDir);
          float h = dir.y;
          float cosTheta = max(dot(dir, sunDir), 0.0);

          // Rayleigh vertical optical gradient (deep cold blue zenith -> icy pale horizon)
          vec3 col;
          if (h >= 0.0) {
            float rayleigh = pow(clamp(1.0 - h, 0.0, 1.0), 3.2);
            float tMid = smoothstep(0.0, 0.34, h);
            float tTop = smoothstep(0.22, 0.92, h);
            col = mix(uHorizonColor, uMidColor, tMid);
            col = mix(col, uZenithColor, tTop);

            // Warm-gold horizon scattering along the sun azimuth
            float horizonBand = exp(-h * 8.5);
            float sunAzimuth = pow(max(dot(normalize(vec3(dir.x, 0.0, dir.z)), normalize(vec3(sunDir.x, 0.0, sunDir.z))), 0.0), 2.8);
            col = mix(col, uWarmHorizonColor, horizonBand * sunAzimuth * 0.48);
            col = mix(col, uHorizonColor, rayleigh * 0.22);
          } else {
            float tn = smoothstep(0.0, -0.35, h);
            col = mix(uHorizonColor, uNadirColor, tn);
          }

          // Mie forward-scattering phase halo around the sun
          float g = 0.78;
          float mie = (1.0 - g * g) / pow(max(1.0 + g * g - 2.0 * g * cosTheta, 0.08), 1.5);
          col += vec3(1.0, 0.89, 0.72) * min(mie * 0.065, 0.48);
          col += vec3(1.0, 0.94, 0.82) * pow(cosTheta, 16.0) * 0.22;

          // Soft solar corona + crisp glowing sun disc
          col += vec3(1.0, 0.97, 0.9) * pow(cosTheta, 180.0) * 0.85;
          float disc = smoothstep(0.9986, 0.99945, cosTheta);
          col = mix(col, uSunColor * 1.65, disc);

          // Subtle crisp horizon haze band matching FogExp2
          float band = exp(-abs(h) * 14.0);
          col = mix(col, mix(uHorizonColor, uWarmHorizonColor, pow(cosTheta, 4.0) * 0.25), band * 0.35);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.skyMesh = new THREE.Mesh(skyGeo, skyMat);
    this.skyMesh.frustumCulled = false;
    scene.add(this.skyMesh);

    // 3. Cold reflective alpine lake water plane with animated procedural normalMap
    this.waterNormalMap = createWaterNormalMap(256);
    const lakeGeo = new THREE.PlaneGeometry(14000, 14000, 1, 1);
    lakeGeo.rotateX(-Math.PI / 2);

    const lakeMat = new THREE.MeshStandardMaterial({
      color: '#114a63',
      metalness: 0.72,
      roughness: 0.12,
      normalMap: this.waterNormalMap,
      normalScale: new THREE.Vector2(0.45, 0.45),
      envMapIntensity: 1.2,
    });
    this.lakeMesh = new THREE.Mesh(lakeGeo, lakeMat);
    this.lakeMesh.position.y = WATER_LEVEL;
    scene.add(this.lakeMesh);

    // 4. Procedural snow-capped alpine terrain & instanced pine forests
    this.terrain = new AlpineTerrain();
    scene.add(this.terrain.group);

    // 5. Scattered wispy alpine clouds weaving near the highest peaks
    this.buildClouds();
    scene.add(this.cloudGroup);
  }

  public getGroundHeight(x: number, z: number): number {
    return Math.max(WATER_LEVEL, getTerrainHeight(x, z));
  }

  private createSeededRandom(seed: number): () => number {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  private createCloudMaterial(opacity: number, seed: number): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: this.cloudMatUniforms.uTime,
        uSunColor: this.cloudMatUniforms.uSunColor,
        uShadeColor: this.cloudMatUniforms.uShadeColor,
        uFogColor: this.cloudMatUniforms.uFogColor,
        uOpacity: { value: opacity },
        uSeed: { value: seed },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying float vDist;
        void main() {
          vUv = uv;
          // Camera-facing billboard oriented right in the vertex shader
          vec4 worldCenter = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          vec4 mvCenter = viewMatrix * worldCenter;
          vDist = -mvCenter.z;
          vec2 scale = vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
          mvCenter.xy += position.xy * scale;
          gl_Position = projectionMatrix * mvCenter;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uSunColor;
        uniform vec3 uShadeColor;
        uniform vec3 uFogColor;
        uniform float uOpacity;
        uniform float uSeed;
        varying vec2 vUv;
        varying float vDist;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          // Wide soft ellipsoid silhouette for alpine cloud banks
          vec2 q = vec2(p.x * 0.96, p.y * 1.18);
          float d = length(q);
          if (d >= 1.0) discard;

          vec2 nUv = vUv * 3.4 + vec2(uSeed * 1.7 + uTime * 0.012, uSeed * 0.9);
          float n = vnoise(nUv) * 0.62 + vnoise(nUv * 2.2 + 4.3) * 0.38;
          float puff = smoothstep(0.96, 0.24, d + (n - 0.5) * 0.36);

          // Warm sunlit top vs cool slate-blue underside shading
          float lightBand = smoothstep(-0.55, 0.65, p.y + (n - 0.45) * 0.35);
          vec3 col = mix(uShadeColor, uSunColor, lightBand);

          // Soft atmospheric fog blend so distant banks dissolve naturally
          float fogFactor = 1.0 - exp(-pow(vDist * 0.000188, 2.0));
          col = mix(col, uFogColor, clamp(fogFactor * 0.92, 0.0, 0.92));

          float alpha = puff * uOpacity * smoothstep(0.0, 0.16, 1.0 - d);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
  }

  private buildClouds(): void {
    const rand = this.createSeededRandom(5513);
    const quadGeo = new THREE.PlaneGeometry(1, 1);

    const layers = [
      // Clustered peak-hugging cloud banks weaving near the highest Sierra ridges
      { banks: 10, puffsPerBank: 3, minY: 740, maxY: 980, minScale: 420, maxScale: 740, opacity: 0.68, wrapRadius: 5600 },
      // Layered volumetric-feeling mid-altitude banks above the valleys
      { banks: 12, puffsPerBank: 3, minY: 1180, maxY: 1580, minScale: 560, maxScale: 960, opacity: 0.66, wrapRadius: 6800 },
      // High wispy sunlit cirrus/stratus veil
      { banks: 8, puffsPerBank: 2, minY: 1860, maxY: 2320, minScale: 840, maxScale: 1420, opacity: 0.44, wrapRadius: 7800 },
    ];

    for (const layer of layers) {
      for (let b = 0; b < layer.banks; b++) {
        const bx = (rand() - 0.5) * layer.wrapRadius * 2;
        const bz = (rand() - 0.5) * layer.wrapRadius * 2;
        const by = layer.minY + rand() * (layer.maxY - layer.minY);
        const speed = 7 + rand() * 11;

        for (let p = 0; p < layer.puffsPerBank; p++) {
          const mat = this.createCloudMaterial(layer.opacity * (0.78 + rand() * 0.28), rand() * 20);
          const mesh = new THREE.Mesh(quadGeo, mat);
          const w = layer.minScale + rand() * (layer.maxScale - layer.minScale);
          const h = w * (0.34 + rand() * 0.14);
          mesh.scale.set(w, h, 1);
          mesh.frustumCulled = false;

          const ox = bx + (p === 0 ? 0 : (rand() - 0.5) * 420);
          const oz = bz + (p === 0 ? 0 : (rand() - 0.5) * 320);
          const py = by + (p === 0 ? 0 : (rand() - 0.5) * 65);
          mesh.position.set(ox, py, oz);
          this.cloudGroup.add(mesh);

          this.clouds.push({
            mesh,
            baseY: py,
            speed,
            offsetX: ox,
            offsetZ: oz,
            wrapRadius: layer.wrapRadius,
            radius: w * 0.34,
          });
        }
      }
    }
  }

  /**
   * Computes smooth [0..1] cloud-mist density at a 3D world position so flying
   * directly through a cloud bank triggers a crisp white screen-edge mist fade.
   */
  public getCloudDensityAt(pos: THREE.Vector3): number {
    let maxDensity = 0;
    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      const dy = Math.abs(pos.y - c.baseY);
      if (dy > c.radius * 0.48) continue;
      const dx = pos.x - c.offsetX;
      const dz = pos.z - c.offsetZ;
      const distSq = dx * dx + dz * dz;
      const rSq = c.radius * c.radius;
      if (distSq < rSq) {
        const horiz = 1 - Math.sqrt(distSq) / c.radius;
        const vert = 1 - dy / (c.radius * 0.48);
        const d = horiz * vert;
        if (d > maxDensity) maxDensity = d;
      }
    }
    return Math.min(1, maxDensity * 1.45);
  }

  public update(dt: number, anchorPosition: THREE.Vector3): void {
    this.cloudTime += dt;
    this.cloudMatUniforms.uTime.value = this.cloudTime;

    // Animate procedural lake ripples seamlessly in world space as the plane follows the player
    const repeat = 36 / 14000;
    this.waterNormalMap.offset.x = (anchorPosition.x * repeat + performance.now() * 0.000028) % 1;
    this.waterNormalMap.offset.y = (-anchorPosition.z * repeat + performance.now() * 0.000019) % 1;

    // Keep sky dome, reflective lake plane, and chunked infinite terrain centered on the player
    this.skyMesh.position.set(anchorPosition.x, 0, anchorPosition.z);
    this.lakeMesh.position.set(anchorPosition.x, WATER_LEVEL, anchorPosition.z);
    this.terrain.update(anchorPosition.x, anchorPosition.z);

    // Infinite cloud recycling around the player on BOTH X and Z axes
    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      c.offsetX += c.speed * dt;
      const r = c.wrapRadius;

      let dx = c.offsetX - anchorPosition.x;
      let dz = c.offsetZ - anchorPosition.z;
      if (dx > r) c.offsetX -= r * 2;
      else if (dx < -r) c.offsetX += r * 2;
      if (dz > r) c.offsetZ -= r * 2;
      else if (dz < -r) c.offsetZ += r * 2;

      c.mesh.position.set(c.offsetX, c.baseY, c.offsetZ);
    }
  }
}
