import * as THREE from 'three';
import { AlpineTerrain, WATER_LEVEL, getTerrainHeight } from './Terrain';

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
  public readonly sunDirection = new THREE.Vector3(0.56, 0.28, -0.78).normalize();
  public readonly sunLight: THREE.DirectionalLight;
  public readonly hemiLight: THREE.HemisphereLight;
  public readonly terrain: AlpineTerrain;

  private readonly skyMesh: THREE.Mesh;
  private readonly lakeMesh: THREE.Mesh;
  private readonly lakeUniforms: {
    uTime: { value: number };
    uSunDir: { value: THREE.Vector3 };
    uFogColor: { value: THREE.Color };
  };
  private readonly cloudGroup = new THREE.Group();
  private readonly clouds: { sprite: THREE.Sprite; baseY: number; speed: number; offsetX: number; offsetZ: number }[] = [];
  private readonly fogColor = new THREE.Color('#c8ddf0');
  private time = 0;

  constructor(scene: THREE.Scene) {
    // Soft icy blue-white atmospheric valley haze tuned so outer terrain chunk edges fade cleanly
    scene.fog = new THREE.FogExp2(this.fogColor.getHex(), 0.000188);

    // 1. Crisp cold high-altitude lighting (warm-white low sun + icy blue valley shadow fill)
    this.hemiLight = new THREE.HemisphereLight('#b9dcff', '#314f6e', 1.05);
    scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#fff4e0', 2.55);
    this.sunLight.position.copy(this.sunDirection).multiplyScalar(2500);
    scene.add(this.sunLight);

    // Subtle cool alpine bounce light from opposite ridge
    const rimLight = new THREE.DirectionalLight('#7db6f0', 0.52);
    rimLight.position.set(-this.sunDirection.x * 1200, 400, -this.sunDirection.z * 1200);
    scene.add(rimLight);

    // 2. Crisp high-altitude cold daylight sky dome
    const skyGeo = new THREE.SphereGeometry(16000, 32, 20);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uSunDir: { value: this.sunDirection.clone() },
        uZenithColor: { value: new THREE.Color('#134894') },
        uMidColor: { value: new THREE.Color('#4d8fd1') },
        uHorizonColor: { value: this.fogColor.clone() },
        uNadirColor: { value: new THREE.Color('#27435c') },
        uSunColor: { value: new THREE.Color('#fff9eb') },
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
        uniform vec3 uNadirColor;
        uniform vec3 uSunColor;
        varying vec3 vWorldDir;

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = dir.y;

          vec3 col;
          if (h >= 0.0) {
            float t1 = smoothstep(0.0, 0.22, h);
            float t2 = smoothstep(0.16, 0.85, h);
            col = mix(uHorizonColor, uMidColor, t1);
            col = mix(col, uZenithColor, t2);
          } else {
            float tn = smoothstep(0.0, -0.35, h);
            col = mix(uHorizonColor, uNadirColor, tn);
          }

          // Crisp cold-day sun scattering & bright disc
          float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
          col += vec3(0.95, 0.90, 0.78) * pow(sunAmt, 12.0) * 0.28;
          col += vec3(1.0, 0.97, 0.90) * pow(sunAmt, 110.0) * 0.62;
          float disc = smoothstep(0.9986, 0.9994, sunAmt);
          col = mix(col, uSunColor * 1.5, disc);

          // Subtle crisp icy horizon mist band
          float band = exp(-abs(h) * 16.0);
          col += vec3(0.12, 0.14, 0.18) * band * 0.42;

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.skyMesh = new THREE.Mesh(skyGeo, skyMat);
    this.skyMesh.frustumCulled = false;
    scene.add(this.skyMesh);

    // 3. Cold reflective alpine lake water plane (Lake Tahoe basin)
    this.lakeUniforms = {
      uTime: { value: 0 },
      uSunDir: { value: this.sunDirection.clone() },
      uFogColor: { value: this.fogColor.clone() },
    };

    const lakeGeo = new THREE.PlaneGeometry(14000, 14000, 32, 32);
    lakeGeo.rotateX(-Math.PI / 2);

    const lakeMat = new THREE.ShaderMaterial({
      uniforms: this.lakeUniforms,
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        varying float vDist;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vec4 mv = viewMatrix * wp;
          vDist = -mv.z;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uFogColor;
        varying vec3 vWorldPos;
        varying float vDist;

        vec3 waveNormal(vec2 p, float t) {
          float w1 = cos(p.x * 0.022 + p.y * 0.011 + t * 0.72);
          float w2 = cos(p.x * 0.016 - p.y * 0.026 + t * 0.58);
          float w3 = cos(p.x * 0.058 + p.y * 0.044 - t * 1.15) * 0.35;
          float dx = (w1 * 0.028 + w2 * 0.022 + w3 * 0.032);
          float dz = (w1 * 0.018 - w2 * 0.032 + w3 * 0.026);
          return normalize(vec3(-dx, 1.0, -dz));
        }

        void main() {
          float detailFade = 1.0 - smoothstep(1400.0, 8200.0, vDist);
          vec3 N = mix(vec3(0.0, 1.0, 0.0), waveNormal(vWorldPos.xz, uTime), 0.28 + 0.72 * detailFade);
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 L = normalize(uSunDir);

          // Cold deep Lake Tahoe blue-teal with crisp icy sky Fresnel reflection
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 4.4);
          vec3 deepLake = vec3(0.025, 0.14, 0.24);
          vec3 tealTint = vec3(0.06, 0.27, 0.36);
          float swirl = 0.5 + 0.5 * sin(vWorldPos.x * 0.0055 + uTime * 0.25) * cos(vWorldPos.z * 0.0045 - uTime * 0.2);
          vec3 baseCol = mix(deepLake, tealTint, swirl * 0.42);
          vec3 skyRefl = vec3(0.55, 0.75, 0.92);
          vec3 col = mix(baseCol, skyRefl, clamp(fresnel * 0.9 + 0.06, 0.0, 0.86));

          // Crisp low-angle sun glint across cold water
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 170.0);
          float broad = pow(max(dot(N, H), 0.0), 22.0);
          col += vec3(1.0, 0.95, 0.84) * spec * 1.45;
          col += vec3(0.85, 0.86, 0.82) * broad * 0.16;

          float fogFactor = 1.0 - exp(-pow(vDist * 0.000188, 2.0));
          col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

          gl_FragColor = vec4(col, 1.0);
        }
      `,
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

  private createWispyCloudTexture(): THREE.CanvasTexture {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, size, size);

    const puffs = [
      { x: 128, y: 128, r: 58, a: 0.42 },
      { x: 76, y: 136, r: 46, a: 0.34 },
      { x: 180, y: 134, r: 48, a: 0.36 },
      { x: 110, y: 112, r: 40, a: 0.32 },
      { x: 154, y: 114, r: 42, a: 0.3 },
      { x: 48, y: 142, r: 30, a: 0.22 },
      { x: 206, y: 140, r: 32, a: 0.24 },
    ];

    for (const p of puffs) {
      const grad = ctx.createRadialGradient(p.x, p.y - p.r * 0.15, p.r * 0.08, p.x, p.y, p.r);
      grad.addColorStop(0, `rgba(255, 255, 255, ${p.a})`);
      grad.addColorStop(0.58, `rgba(232, 242, 252, ${p.a * 0.55})`);
      grad.addColorStop(1, 'rgba(202, 222, 242, 0.0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  private buildClouds(): void {
    const tex = this.createWispyCloudTexture();
    const rand = this.createSeededRandom(5513);

    const layers = [
      // Wispy peak-hugging clouds drifting around the upper Sierra ridges
      { count: 22, minY: 720, maxY: 980, minScale: 380, maxScale: 720, opacity: 0.44, spread: 5800 },
      // Crisp high-altitude cirrus/stratus layer above the valleys
      { count: 24, minY: 1180, maxY: 1620, minScale: 520, maxScale: 960, opacity: 0.48, spread: 7200 },
      { count: 14, minY: 1850, maxY: 2350, minScale: 780, maxScale: 1350, opacity: 0.34, spread: 8600 },
    ];

    for (const layer of layers) {
      for (let i = 0; i < layer.count; i++) {
        const mat = new THREE.SpriteMaterial({
          map: tex,
          transparent: true,
          opacity: layer.opacity * (0.75 + rand() * 0.4),
          depthWrite: false,
          fog: true,
        });
        const sprite = new THREE.Sprite(mat);
        const w = layer.minScale + rand() * (layer.maxScale - layer.minScale);
        const h = w * (0.28 + rand() * 0.14); // Sleek wispy alpine profile
        sprite.scale.set(w, h, 1);

        const ox = (rand() - 0.5) * layer.spread * 2;
        const oz = (rand() - 0.5) * layer.spread * 2;
        const by = layer.minY + rand() * (layer.maxY - layer.minY);
        sprite.position.set(ox, by, oz);
        this.cloudGroup.add(sprite);

        this.clouds.push({
          sprite,
          baseY: by,
          speed: 7 + rand() * 12,
          offsetX: ox,
          offsetZ: oz,
        });
      }
    }
  }

  public update(dt: number, anchorPosition: THREE.Vector3): void {
    this.time += dt;
    this.lakeUniforms.uTime.value = this.time;

    // Keep sky dome, reflective lake plane, and chunked infinite terrain centered on the player
    this.skyMesh.position.set(anchorPosition.x, 0, anchorPosition.z);
    this.lakeMesh.position.set(anchorPosition.x, WATER_LEVEL, anchorPosition.z);
    this.terrain.update(anchorPosition.x, anchorPosition.z);

    // Subtle alpine cloud drift
    const wrapRadius = 7200;
    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      c.offsetX += c.speed * dt;
      if (c.offsetX > wrapRadius) c.offsetX -= wrapRadius * 2;
      c.sprite.position.set(c.offsetX, c.baseY, c.offsetZ);
    }
  }
}
