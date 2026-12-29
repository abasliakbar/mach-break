import * as THREE from 'three';

export interface PostEffectParams {
  radialBlur: number;       // 0..1 (ramps on Afterburner / dives / Mach 1+)
  chromaOffset: number;     // 0..1 (subtle edge chromatic aberration + sonic shockwave)
  gVignette: number;        // 0..1 (tunnel-vision darkening on high positive G)
  negGVignette: number;     // 0..1 (subtle red tint on negative G / hit flash)
  sunGlare: number;         // 0..1 (warm solar bloom wash when looking toward sun)
  sunScreenX: number;       // 0..1 UV X
  sunScreenY: number;       // 0..1 UV Y
  cloudMist: number;        // 0..1 white mist fade when flying through cloud banks
  boomFlash: number;        // 0..1 subtle crisp flash on Mach 1 sonic boom
}

/**
 * Single-pass lightweight GLSL post-processing pipeline (WebGL2-safe with graceful fallback).
 * Renders the main 3D scene into an offscreen WebGLRenderTarget and composites:
 * - Speed-driven radial zoom motion blur
 * - Subtle edge chromatic aberration
 * - Dynamic G-force tunnel-vision / negative-G red vignette
 * - Sun glare / soft solar bloom wash
 * - White cloud-mist screen-edge fade
 * - ACES Filmic tone mapping + sRGB output encoding
 */
export class PostProcessor {
  private readonly renderer: THREE.WebGLRenderer;
  private renderTarget: THREE.WebGLRenderTarget | null = null;
  private readonly quadScene = new THREE.Scene();
  private readonly quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly material: THREE.ShaderMaterial | null = null;
  private enabled = false;

  constructor(renderer: THREE.WebGLRenderer, width: number, height: number) {
    this.renderer = renderer;

    try {
      const pixelRatio = renderer.getPixelRatio();
      const rtW = Math.max(1, Math.floor(width * pixelRatio));
      const rtH = Math.max(1, Math.floor(height * pixelRatio));

      const useHalfFloat =
        renderer.capabilities.isWebGL2 &&
        Boolean(renderer.extensions.get('EXT_color_buffer_float'));

      this.renderTarget = new THREE.WebGLRenderTarget(rtW, rtH, {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
        type: useHalfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType,
        depthBuffer: true,
        stencilBuffer: false,
      });

      this.material = new THREE.ShaderMaterial({
        uniforms: {
          tDiffuse: { value: this.renderTarget.texture },
          uRadialBlur: { value: 0 },
          uChroma: { value: 0 },
          uGVignette: { value: 0 },
          uNegG: { value: 0 },
          uSunGlare: { value: 0 },
          uSunPos: { value: new THREE.Vector2(0.5, 0.5) },
          uCloudMist: { value: 0 },
          uBoomFlash: { value: 0 },
          uExposure: { value: 1.08 },
        },
        depthTest: false,
        depthWrite: false,
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform sampler2D tDiffuse;
          uniform float uRadialBlur;
          uniform float uChroma;
          uniform float uGVignette;
          uniform float uNegG;
          uniform float uSunGlare;
          uniform vec2 uSunPos;
          uniform float uCloudMist;
          uniform float uBoomFlash;
          uniform float uExposure;
          varying vec2 vUv;

          // ACES Filmic approximation (RRT + ODT fit by Stephen Hill / Narkowicz)
          vec3 acesFilmic(vec3 x) {
            const float a = 2.51;
            const float b = 0.03;
            const float c = 2.43;
            const float d = 0.59;
            const float e = 0.14;
            return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
          }

          vec3 linearToSRGB(vec3 c) {
            return pow(max(c, vec3(0.0)), vec3(1.0 / 2.2));
          }

          void main() {
            vec2 center = vec2(0.5);
            vec2 dir = vUv - center;
            float dist = length(dir);

            // 1. Speed-driven radial zoom motion blur (6-tap lightweight sample)
            vec3 col;
            if (uRadialBlur > 0.005) {
              float strength = uRadialBlur * 0.022 * smoothstep(0.14, 0.82, dist);
              vec3 acc = vec3(0.0);
              const float weights[6] = float[6](0.26, 0.22, 0.18, 0.14, 0.11, 0.09);
              for (int i = 0; i < 6; i++) {
                float scale = 1.0 - float(i) * strength;
                vec2 suv = center + dir * scale;
                acc += texture2D(tDiffuse, clamp(suv, 0.001, 0.999)).rgb * weights[i];
              }
              col = acc;
            } else {
              col = texture2D(tDiffuse, vUv).rgb;
            }

            // 2. Subtle edge chromatic aberration (scales with speed & sonic shockwave)
            float caAmt = uChroma * 0.0042 * smoothstep(0.28, 0.88, dist);
            if (caAmt > 0.0001) {
              vec2 shift = dir * caAmt;
              float r = texture2D(tDiffuse, clamp(vUv + shift, 0.001, 0.999)).r;
              float b = texture2D(tDiffuse, clamp(vUv - shift, 0.001, 0.999)).b;
              col.r = mix(col.r, r, 0.65);
              col.b = mix(col.b, b, 0.65);
            }

            // 3. Soft solar glare / bloom wash when looking toward the sun
            if (uSunGlare > 0.005) {
              float sunDist = length(vUv - uSunPos);
              float coreGlow = exp(-sunDist * 4.5);
              float wideWash = exp(-sunDist * 1.9);
              vec3 warmSun = vec3(1.0, 0.91, 0.74);
              col += warmSun * (coreGlow * 0.42 + wideWash * 0.18) * uSunGlare;
            }

            // 4. Subtle crisp Mach 1 sonic boom pressure flash
            if (uBoomFlash > 0.005) {
              float ring = exp(-pow((dist - (0.55 - uBoomFlash * 0.35)) * 10.0, 2.0));
              col += vec3(0.88, 0.95, 1.0) * ring * uBoomFlash * 0.24;
            }

            // 5. Tone mapping & sRGB output
            col = acesFilmic(col * uExposure);
            col = linearToSRGB(col);

            // 6. Dynamic G-force tunnel-vision vignette & negative-G / hit red wash
            float vigEdge = smoothstep(0.32, 0.86, dist);
            col *= 1.0 - vigEdge * uGVignette * 0.72;
            if (uNegG > 0.005) {
              col = mix(col, vec3(0.88, 0.12, 0.1), vigEdge * uNegG * 0.58);
            }

            // 7. White cloud-mist screen overlay when slicing straight through a cloud bank
            if (uCloudMist > 0.005) {
              vec3 mistCol = vec3(0.89, 0.93, 0.98);
              float mistAlpha = uCloudMist * (0.48 + 0.42 * smoothstep(0.08, 0.82, dist));
              col = mix(col, mistCol, clamp(mistAlpha, 0.0, 0.82));
            }

            gl_FragColor = vec4(col, 1.0);
          }
        `,
      });

      const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material);
      quad.frustumCulled = false;
      this.quadScene.add(quad);

      // Disable renderer toneMapping while post-shader handles ACES + sRGB to avoid double encoding
      renderer.toneMapping = THREE.NoToneMapping;
      this.enabled = true;
    } catch {
      this.enabled = false;
      this.renderTarget?.dispose();
      this.renderTarget = null;
    }
  }

  public resize(width: number, height: number): void {
    if (!this.enabled || !this.renderTarget) return;
    const pixelRatio = this.renderer.getPixelRatio();
    this.renderTarget.setSize(
      Math.max(1, Math.floor(width * pixelRatio)),
      Math.max(1, Math.floor(height * pixelRatio))
    );
  }

  public render(scene: THREE.Scene, camera: THREE.Camera, params: PostEffectParams): void {
    if (!this.enabled || !this.renderTarget || !this.material) {
      this.renderer.render(scene, camera);
      return;
    }

    const u = this.material.uniforms;
    u.uRadialBlur.value = params.radialBlur;
    u.uChroma.value = params.chromaOffset;
    u.uGVignette.value = params.gVignette;
    u.uNegG.value = params.negGVignette;
    u.uSunGlare.value = params.sunGlare;
    u.uSunPos.value.set(params.sunScreenX, params.sunScreenY);
    u.uCloudMist.value = params.cloudMist;
    u.uBoomFlash.value = params.boomFlash;

    this.renderer.setRenderTarget(this.renderTarget);
    this.renderer.clear();
    this.renderer.render(scene, camera);

    this.renderer.setRenderTarget(null);
    this.renderer.render(this.quadScene, this.quadCamera);
  }

  public dispose(): void {
    this.renderTarget?.dispose();
    this.material?.dispose();
  }
}
