import * as THREE from 'three';

/**
 * Lightweight zero-GC ribbon contrail for fighter wingtips.
 * Uses a pre-allocated BufferGeometry updated in place each frame.
 */
export class Contrail {
  public readonly mesh: THREE.Mesh;
  private readonly maxPoints: number;
  private readonly points: THREE.Vector3[] = [];
  private readonly rights: THREE.Vector3[] = [];
  private readonly positions: Float32Array;
  private readonly alphas: Float32Array;
  private readonly geometry: THREE.BufferGeometry;
  private readonly material: THREE.ShaderMaterial;
  private readonly baseWidth: number;
  private head = 0;
  private count = 0;
  private timer = 0;
  private sampleInterval = 0.018;
  private intensity = 0;

  constructor(maxPoints = 64, baseWidth = 0.16, color = '#eef7ff') {
    this.maxPoints = maxPoints;
    this.baseWidth = baseWidth;

    for (let i = 0; i < maxPoints; i++) {
      this.points.push(new THREE.Vector3());
      this.rights.push(new THREE.Vector3(1, 0, 0));
    }

    const vertCount = maxPoints * 2;
    this.positions = new Float32Array(vertCount * 3);
    this.alphas = new Float32Array(vertCount);

    const indices: number[] = [];
    for (let i = 0; i < maxPoints - 1; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    this.geometry.setAttribute('aAlpha', new THREE.BufferAttribute(this.alphas, 1));
    this.geometry.setIndex(indices);
    this.geometry.setDrawRange(0, 0);

    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color(color) },
        uOpacity: { value: 0.65 },
      },
      vertexShader: /* glsl */ `
        attribute float aAlpha;
        varying float vAlpha;
        void main() {
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.005) discard;
          gl_FragColor = vec4(uColor, vAlpha * uOpacity);
        }
      `,
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.frustumCulled = false;
  }

  public reset(): void {
    this.head = 0;
    this.count = 0;
    this.timer = 0;
    this.geometry.setDrawRange(0, 0);
  }

  public update(
    dt: number,
    worldPos: THREE.Vector3,
    worldRight: THREE.Vector3,
    targetIntensity: number
  ): void {
    this.intensity += (targetIntensity - this.intensity) * Math.min(1, dt * 8);
    this.material.uniforms.uOpacity.value = Math.max(0, Math.min(0.82, this.intensity));

    this.timer += dt;
    if (this.timer >= this.sampleInterval) {
      this.timer = 0;
      this.head = (this.head + 1) % this.maxPoints;
      this.points[this.head].copy(worldPos);
      this.rights[this.head].copy(worldRight).normalize();
      if (this.count < this.maxPoints) {
        this.count++;
      }
    } else if (this.count > 0) {
      // Pin newest vertex directly to wingtip to prevent gap at high speeds
      this.points[this.head].copy(worldPos);
      this.rights[this.head].copy(worldRight).normalize();
    }

    if (this.count < 2) {
      this.geometry.setDrawRange(0, 0);
      return;
    }

    // Write ring buffer newest -> oldest into vertex arrays
    for (let i = 0; i < this.count; i++) {
      const idx = (this.head - i + this.maxPoints) % this.maxPoints;
      const p = this.points[idx];
      const r = this.rights[idx];
      const t = 1 - i / (this.count - 1); // 1 at wingtip, 0 at tail
      const halfW = this.baseWidth * (0.35 + (1 - t) * 1.45);

      const vi = i * 6;
      this.positions[vi] = p.x - r.x * halfW;
      this.positions[vi + 1] = p.y - r.y * halfW;
      this.positions[vi + 2] = p.z - r.z * halfW;

      this.positions[vi + 3] = p.x + r.x * halfW;
      this.positions[vi + 4] = p.y + r.y * halfW;
      this.positions[vi + 5] = p.z + r.z * halfW;

      const fade = Math.pow(t, 1.35);
      this.alphas[i * 2] = fade;
      this.alphas[i * 2 + 1] = fade;
    }

    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.aAlpha.needsUpdate = true;
    this.geometry.setDrawRange(0, (this.count - 1) * 6);
  }
}
