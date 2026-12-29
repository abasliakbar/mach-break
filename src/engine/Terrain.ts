import * as THREE from 'three';
import { createTerrainTextures, type TerrainTextureSet } from './TerrainTextures';

export const WATER_LEVEL = 0;
export const CHUNK_SIZE = 2400;
const CHUNK_SEGMENTS = 36; // Crisp Sierra ridges with zero chunk-edge seams at 60 FPS
const CHUNK_RADIUS = 2;    // 5x5 = 25 chunks (12 km x 12 km active window around player)
const TREES_PER_CHUNK = 125;

/**
 * Deterministic 2D hash & value noise helpers for crisp endless procedural terrain.
 */
function hash2(ix: number, iz: number): number {
  let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function fade(t: number): number {
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function valueNoise2D(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = fade(x - ix);
  const fz = fade(z - iz);

  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);

  return lerp(lerp(a, b, fx), lerp(c, d, fx), fz);
}

function fbm(x: number, z: number, octaves = 4): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise2D(x * freq, z * freq);
    norm += amp;
    amp *= 0.5;
    freq *= 2.04;
  }
  return sum / norm;
}

/**
 * Weighted Ridged Multifractal noise (Musgrave / Sierra Nevada style):
 * Sharpens ridge crests and creates eroded chutes & jagged alpine spines
 * while keeping lower valleys naturally softer.
 */
function ridgedMultifractal(x: number, z: number, octaves = 5): number {
  let sum = 0;
  let amp = 0.54;
  let freq = 1.0;
  let weight = 1.0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    let signal = 1.0 - Math.abs(valueNoise2D(x * freq, z * freq) * 2.0 - 1.0);
    // Sharpen crest profile
    signal *= signal;
    // Feedback weighting amplifies ridges along high-elevation spines
    signal *= weight;
    weight = Math.max(0.0, Math.min(1.0, signal * 1.85));
    sum += signal * amp;
    norm += amp;
    freq *= 2.12;
    amp *= 0.48;
  }
  return norm > 0 ? sum / norm : 0;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Computes periodic alpine lake basin carving across an infinite grid.
 * Cell (0,0) places a grand Lake Tahoe basin right beneath spawn.
 */
function infiniteLakeMask(wx: number, wz: number): number {
  const cellSize = 7600;
  const cx = Math.floor((wx + cellSize * 0.5) / cellSize);
  const cz = Math.floor((wz + cellSize * 0.5) / cellSize);

  let minFactor = 1.0;
  const hasLake = (cx === 0 && cz === 0) || hash2(cx * 17 + 3, cz * 31 + 7) > 0.28;
  if (hasLake) {
    const jitterX = cx === 0 && cz === 0 ? 0 : (hash2(cx, cz) - 0.5) * 2100;
    const jitterZ = cx === 0 && cz === 0 ? 0 : (hash2(cx + 19, cz - 13) - 0.5) * 2100;
    const centerX = cx * cellSize + jitterX;
    const centerZ = cz * cellSize + jitterZ;

    const stretchX = cx === 0 && cz === 0 ? 0.88 : 0.78 + hash2(cx + 5, cz + 9) * 0.35;
    const stretchZ = cx === 0 && cz === 0 ? 0.66 : 0.66 + hash2(cx - 8, cz + 4) * 0.35;

    const d = Math.hypot((wx - centerX) * stretchX, (wz - centerZ) * stretchZ);
    minFactor = smoothstep(820, 2020, d);
  }
  return minFactor;
}

/**
 * Infinite deterministic height function for the Lake Tahoe / Sierra Nevada alpine world.
 * Uses multi-octave Domain-Warped fBm + Weighted Ridged Multifractal noise so peaks
 * form sharp jagged alpine ridges instead of rounded hills.
 */
export function getTerrainHeight(x: number, z: number): number {
  // Stage 1 domain warp: large-scale geological fold distortion
  const qx = fbm(x * 0.00018 + 3.1, z * 0.00018 - 1.7, 2) - 0.5;
  const qz = fbm(x * 0.00018 - 5.4, z * 0.00018 + 2.3, 2) - 0.5;

  // Stage 2 domain warp: secondary twist for natural sweeping ridge spurs
  const rx = valueNoise2D((x + qx * 920) * 0.00038 + 8.3, (z + qz * 920) * 0.00038 + 1.1) - 0.5;
  const rz = valueNoise2D((x + qx * 920) * 0.00038 - 2.9, (z + qz * 920) * 0.00038 - 4.7) - 0.5;

  const wx = x + qx * 780 + rx * 280;
  const wz = z + qz * 780 + rz * 280;

  // Periodic flat alpine lake basins with crisp shoreline rise
  const lakeBasin = infiniteLakeMask(wx, wz);

  // Endless winding canyon corridors snaking through Sierra walls
  const canyonWave1 = Math.sin(z * 0.00068 + 0.4) * 640 + Math.cos(z * 0.00024) * 420;
  const distC1 = Math.abs(((x - canyonWave1 + 3600) % 7200 + 7200) % 7200 - 3600);
  const canyonMask1 = smoothstep(180, 880, distC1);

  const canyonWave2 = Math.cos(x * 0.00056 - 0.8) * 620 + Math.sin(x * 0.00022) * 380;
  const distC2 = Math.abs(((z - canyonWave2 + 3600) % 7200 + 7200) % 7200 - 3600);
  const canyonMask2 = smoothstep(220, 1020, distC2);

  const valleyMask = Math.min(lakeBasin, 0.24 + 0.76 * Math.min(canyonMask1, canyonMask2));

  // Domain-warped ridged multifractal peaks + granite massifs
  const massif = fbm(wx * 0.00016 + 11.4, wz * 0.00016 - 7.2, 4);
  const sharpRidges = ridgedMultifractal(wx * 0.00036 - 4.8, wz * 0.00036 + 9.1, 5);
  const secondarySpurs = ridgedMultifractal(wx * 0.00078 + 2.1, wz * 0.00078 - 6.3, 3);
  const cragDetail = (valueNoise2D(x * 0.0024, z * 0.0024) - 0.5) * 26;

  // Combine so high massifs erupt into sharp jagged Sierra Nevada / Cascade spires
  const ridgeBlend = massif * 300 + Math.pow(sharpRidges, 1.08) * 1020 + secondarySpurs * 210 * (0.35 + massif * 0.65);
  const rawMountain = ridgeBlend + cragDetail;

  // Flat alpine lakebed curving sharply upward into crisp shorelines
  const lakebedDepth = -62 * (1 - smoothstep(0.0, 0.42, lakeBasin));
  let h = lerp(lakebedDepth, rawMountain, smoothstep(0.0, 0.92, valleyMask));

  // Crisp rocky shoreline transition around lakes
  if (lakeBasin < 0.75 && h > -6 && h < 34) {
    h = lerp(h, Math.max(h, 4.5), 0.32 * (1 - smoothstep(0.15, 0.75, lakeBasin)));
  }

  return h;
}

/**
 * Merges multiple BufferGeometries (converted to non-indexed) with per-part vertex colors
 * into a single lightweight BufferGeometry for 1-draw-call instanced rendering.
 */
function mergeColoredParts(parts: { geo: THREE.BufferGeometry; color: THREE.Color }[]): THREE.BufferGeometry {
  let totalVerts = 0;
  const nonIndexed = parts.map((p) => {
    const g = p.geo.index ? p.geo.toNonIndexed() : p.geo;
    if (!g.attributes.normal) g.computeVertexNormals();
    totalVerts += g.attributes.position.count;
    return { g, color: p.color };
  });

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const colors = new Float32Array(totalVerts * 3);

  let offset = 0;
  for (const { g, color } of nonIndexed) {
    const pArr = g.attributes.position.array as Float32Array;
    const nArr = g.attributes.normal.array as Float32Array;
    const count = g.attributes.position.count;

    positions.set(pArr, offset * 3);
    normals.set(nArr, offset * 3);

    for (let i = 0; i < count; i++) {
      const ci = (offset + i) * 3;
      // Subtle vertical shading within each tier for crisp conifer depth
      const py = pArr[i * 3 + 1];
      const shade = 0.84 + Math.min(0.28, Math.max(0, (py / 36) * 0.28));
      colors[ci] = Math.min(1, color.r * shade);
      colors[ci + 1] = Math.min(1, color.g * shade);
      colors[ci + 2] = Math.min(1, color.b * shade);
    }

    offset += count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return merged;
}

/**
 * Builds a stylized multi-tiered alpine conifer silhouette:
 * 3 slightly overlapping tapered foliage tiers + short trunk merged into 1 BufferGeometry.
 */
function createConiferGeometry(): THREE.BufferGeometry {
  const trunk = new THREE.CylinderGeometry(1.05, 1.75, 10, 5, 1);
  trunk.translate(0, 4.5, 0);

  const tier1 = new THREE.ConeGeometry(9.4, 16, 6, 1);
  tier1.translate(0, 14.0, 0);

  const tier2 = new THREE.ConeGeometry(7.2, 14.5, 6, 1);
  tier2.rotateY(0.52); // Slight rotational twist breaks silhouette repetition
  tier2.translate(0, 22.0, 0);

  const tier3 = new THREE.ConeGeometry(4.7, 13.0, 6, 1);
  tier3.rotateY(1.05);
  tier3.translate(0, 29.8, 0);

  return mergeColoredParts([
    { geo: trunk, color: new THREE.Color('#3f2d21') },
    { geo: tier1, color: new THREE.Color('#b6ccb8') }, // Multiplied by instance foliage color
    { geo: tier2, color: new THREE.Color('#cde0ce') },
    { geo: tier3, color: new THREE.Color('#e2f0e3') },
  ]);
}

interface TerrainChunk {
  cx: number;
  cz: number;
  group: THREE.Group;
  mesh: THREE.Mesh;
  forest: THREE.InstancedMesh;
}

/**
 * Infinite sliding chunked alpine terrain system centered around the player.
 * Seamlessly recycles terrain tiles & multi-tiered instanced pine forests as the player flies forever.
 */
export class AlpineTerrain {
  public readonly group = new THREE.Group();
  private readonly chunks = new Map<string, TerrainChunk>();
  private readonly terrainMat: THREE.MeshStandardMaterial;
  private readonly textures: TerrainTextureSet;
  private readonly pineGeo: THREE.BufferGeometry;
  private readonly pineMat: THREE.MeshStandardMaterial;

  // Shared color constants (zero per-chunk allocations)
  private readonly colBed = new THREE.Color('#1d3038');
  private readonly colShore = new THREE.Color('#736552');
  private readonly colMeadow = new THREE.Color('#4a6646');
  private readonly colForest = new THREE.Color('#214231');
  private readonly colRock = new THREE.Color('#545d69');
  private readonly colRockDark = new THREE.Color('#38404b');
  private readonly colSnow = new THREE.Color('#f1f7fd');
  private readonly colSnowTint = new THREE.Color('#cde0f4');
  private readonly treePalette = ['#1d422d', '#244d35', '#2a563b', '#193827', '#305c40'];
  private readonly tmpCol = new THREE.Color();
  private readonly tmpTreeCol = new THREE.Color();
  private readonly tmpDummy = new THREE.Object3D();
  private readonly timberlineTint = new THREE.Color('#7a948f');

  private centerCx = Number.NaN;
  private centerCz = Number.NaN;

  constructor() {
    this.textures = createTerrainTextures(256);

    // Smooth vertex normals + lightweight world-space tri-planar procedural PBR blending
    this.terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.88,
      metalness: 0.03,
      flatShading: false,
    });

    this.terrainMat.onBeforeCompile = (shader) => {
      shader.uniforms.uSnowMap = { value: this.textures.snowMap };
      shader.uniforms.uSnowRough = { value: this.textures.snowRoughnessMap };
      shader.uniforms.uRockMap = { value: this.textures.rockMap };
      shader.uniforms.uRockNormal = { value: this.textures.rockNormalMap };
      shader.uniforms.uForestMap = { value: this.textures.forestMap };

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
          varying vec3 vTerrainWorldPos;
          varying vec3 vTerrainWorldNormal;`
        )
        .replace(
          '#include <worldpos_vertex>',
          `#include <worldpos_vertex>
          vec4 terrainWp = modelMatrix * vec4(transformed, 1.0);
          vTerrainWorldPos = terrainWp.xyz;
          vTerrainWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform sampler2D uSnowMap;
          uniform sampler2D uSnowRough;
          uniform sampler2D uRockMap;
          uniform sampler2D uRockNormal;
          uniform sampler2D uForestMap;
          varying vec3 vTerrainWorldPos;
          varying vec3 vTerrainWorldNormal;`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          vec3 triW = abs(vTerrainWorldNormal);
          triW = pow(triW, vec3(4.0));
          triW /= max(triW.x + triW.y + triW.z, 0.0001);

          float tileScale = 0.0045;
          vec2 uvX = vTerrainWorldPos.zy * tileScale;
          vec2 uvY = vTerrainWorldPos.xz * tileScale;
          vec2 uvZ = vTerrainWorldPos.xy * tileScale;

          vec3 rockTex = texture2D(uRockMap, uvX).rgb * triW.x
                       + texture2D(uRockMap, uvY).rgb * triW.y
                       + texture2D(uRockMap, uvZ).rgb * triW.z;
          vec3 forestTex = texture2D(uForestMap, uvY * 1.4).rgb;
          vec3 snowTex = texture2D(uSnowMap, uvY * 1.25).rgb;

          float slopeAmt = smoothstep(0.18, 0.42, 1.0 - max(0.0, vTerrainWorldNormal.y));
          float snowAmt = smoothstep(320.0, 560.0, vTerrainWorldPos.y) * (1.0 - slopeAmt * 0.72);
          float forestAmt = smoothstep(20.0, 120.0, vTerrainWorldPos.y) * (1.0 - smoothstep(250.0, 360.0, vTerrainWorldPos.y));

          vec3 detailTex = mix(vec3(0.92), forestTex * 1.35, forestAmt * 0.55);
          detailTex = mix(detailTex, rockTex * 1.18, slopeAmt * 0.72);
          detailTex = mix(detailTex, snowTex * 1.04, snowAmt * 0.68);
          diffuseColor.rgb *= mix(vec3(1.0), detailTex, 0.78);`
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
          float rSlope = smoothstep(0.18, 0.42, 1.0 - max(0.0, vTerrainWorldNormal.y));
          float rSnow = smoothstep(320.0, 560.0, vTerrainWorldPos.y) * (1.0 - rSlope * 0.72);
          float sGrainR = texture2D(uSnowRough, vTerrainWorldPos.xz * 0.0056).g;
          roughnessFactor = mix(roughnessFactor, 0.94, rSlope);
          roughnessFactor = mix(roughnessFactor, mix(0.62, 0.92, sGrainR), rSnow * 0.85);`
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
          float bSlope = smoothstep(0.16, 0.44, 1.0 - max(0.0, vTerrainWorldNormal.y));
          if (bSlope > 0.02) {
            vec3 bTriW = abs(vTerrainWorldNormal);
            bTriW = pow(bTriW, vec3(4.0));
            bTriW /= max(bTriW.x + bTriW.y + bTriW.z, 0.0001);
            float bScale = 0.0055;
            vec3 nX = texture2D(uRockNormal, vTerrainWorldPos.zy * bScale).xyz * 2.0 - 1.0;
            vec3 nY = texture2D(uRockNormal, vTerrainWorldPos.xz * bScale).xyz * 2.0 - 1.0;
            vec3 nZ = texture2D(uRockNormal, vTerrainWorldPos.xy * bScale).xyz * 2.0 - 1.0;
            vec3 rBump = normalize(nX * bTriW.x + nY * bTriW.y + nZ * bTriW.z);
            normal = normalize(normal + rBump * bSlope * 0.28);
          }`
        );
    };

    this.pineGeo = createConiferGeometry();
    this.pineMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.92,
      metalness: 0.0,
      flatShading: true,
    });

    // Build initial 5x5 grid centered on origin
    this.update(0, 0);
  }

  private chunkKey(cx: number, cz: number): string {
    return `${cx},${cz}`;
  }

  private populateChunk(chunk: TerrainChunk, cx: number, cz: number): void {
    chunk.cx = cx;
    chunk.cz = cz;
    const originX = cx * CHUNK_SIZE;
    const originZ = cz * CHUNK_SIZE;
    chunk.group.position.set(originX, 0, originZ);

    const geo = chunk.mesh.geometry as THREE.PlaneGeometry;
    const pos = geo.attributes.position;
    let normAttr = geo.attributes.normal as THREE.BufferAttribute | undefined;
    if (!normAttr) {
      normAttr = new THREE.BufferAttribute(new Float32Array(pos.count * 3), 3);
      geo.setAttribute('normal', normAttr);
    }
    const normals = normAttr.array as Float32Array;

    let colorAttr = geo.attributes.color as THREE.BufferAttribute | undefined;
    if (!colorAttr) {
      colorAttr = new THREE.BufferAttribute(new Float32Array(pos.count * 3), 3);
      geo.setAttribute('color', colorAttr);
    }
    const colors = colorAttr.array as Float32Array;
    const tmp = this.tmpCol;

    // World-space finite-difference step for seamless normals across chunk borders
    const eps = 24;
    const invTwoEps = 1 / (2 * eps);

    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const lz = pos.getZ(i);
      const wx = originX + lx;
      const wz = originZ + lz;
      const y = getTerrainHeight(wx, wz);
      pos.setY(i, y);

      // Seamless smooth world-space normal from heightmap gradient
      const hL = getTerrainHeight(wx - eps, wz);
      const hR = getTerrainHeight(wx + eps, wz);
      const hD = getTerrainHeight(wx, wz - eps);
      const hU = getTerrainHeight(wx, wz + eps);
      const nx = (hL - hR) * invTwoEps;
      const nz = (hD - hU) * invTwoEps;
      const len = Math.hypot(nx, 1.0, nz);
      const snx = nx / len;
      const sny = 1.0 / len;
      const snz = nz / len;

      normals[i * 3] = snx;
      normals[i * 3 + 1] = sny;
      normals[i * 3 + 2] = snz;

      const slope = 1 - Math.max(0, Math.min(1, sny));
      const nVar = (valueNoise2D(wx * 0.0042 + 2.7, wz * 0.0042 - 1.9) - 0.5) * 0.14;

      if (y < -3) {
        tmp.copy(this.colBed);
      } else if (y < 24) {
        const t = smoothstep(-3, 24, y);
        tmp.copy(this.colShore).lerp(this.colMeadow, t * 0.65);
      } else if (y < 275) {
        const t = smoothstep(24, 115, y);
        tmp.copy(this.colMeadow).lerp(this.colForest, t);
      } else {
        const tSnow = smoothstep(310 + nVar * 120, 520 + nVar * 120, y);
        const snowR = lerp(this.colSnowTint.r, this.colSnow.r, smoothstep(450, 800, y));
        const snowG = lerp(this.colSnowTint.g, this.colSnow.g, smoothstep(450, 800, y));
        const snowB = lerp(this.colSnowTint.b, this.colSnow.b, smoothstep(450, 800, y));
        tmp.copy(this.colForest).lerp(this.colRock, smoothstep(250, 390, y));
        tmp.r = lerp(tmp.r, snowR, tSnow);
        tmp.g = lerp(tmp.g, snowG, tSnow);
        tmp.b = lerp(tmp.b, snowB, tSnow);
      }

      if (y >= 16) {
        const rockWeight = smoothstep(0.18, 0.38, slope);
        const cliffTint = slope > 0.36 ? this.colRockDark : this.colRock;
        tmp.lerp(cliffTint, rockWeight * (y > 540 ? 0.58 : 0.94));
        // Snow clings to high ridges and flatter alpine benches
        if (y > 580 && slope < 0.36) {
          tmp.lerp(this.colSnow, smoothstep(580, 780, y) * 0.78);
        }
      }

      colors[i * 3] = Math.max(0, Math.min(1, tmp.r + nVar * 0.06));
      colors[i * 3 + 1] = Math.max(0, Math.min(1, tmp.g + nVar * 0.06));
      colors[i * 3 + 2] = Math.max(0, Math.min(1, tmp.b + nVar * 0.05));
    }

    pos.needsUpdate = true;
    normAttr.needsUpdate = true;
    colorAttr.needsUpdate = true;

    // Noise-clustered multi-tiered pine groves (dense mid-slopes, thinning at shores, cliffs & snowline)
    const dummy = this.tmpDummy;
    const treeColor = this.tmpTreeCol;
    let seed = ((cx * 73856093) ^ (cz * 19349663) ^ 8819) >>> 0;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    let placed = 0;
    const step = 16;
    for (let attempt = 0; attempt < 1150 && placed < TREES_PER_CHUNK; attempt++) {
      const lx = (rand() - 0.5) * (CHUNK_SIZE - 40);
      const lz = (rand() - 0.5) * (CHUNK_SIZE - 40);
      const wx = originX + lx;
      const wz = originZ + lz;
      const y = getTerrainHeight(wx, wz);

      // Strict elevation band (above shoreline, below snowline)
      if (y < 20 || y > 365) continue;

      const hx = getTerrainHeight(wx + step, wz);
      const hz = getTerrainHeight(wx, wz + step);
      const slope = Math.hypot((hx - y) / step, (hz - y) / step);
      if (slope > 0.6) continue;

      // Noise density mask clusters trees into natural alpine groves with meadow clearings
      const groveNoise = fbm(wx * 0.0014 + 4.2, wz * 0.0014 - 3.7, 2);
      const shoreFade = smoothstep(20, 58, y);
      const snowlineFade = 1 - smoothstep(255, 365, y);
      const slopeFade = 1 - smoothstep(0.32, 0.6, slope);
      const density = smoothstep(0.28, 0.72, groveNoise) * shoreFade * snowlineFade * slopeFade;
      if (rand() > density) continue;

      const scaleH = 0.72 + rand() * 0.98;
      const scaleW = 0.72 + rand() * 0.64;
      dummy.position.set(lx, y - 2.4, lz);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.scale.set(scaleW, scaleH, scaleW);
      dummy.updateMatrix();
      chunk.forest.setMatrixAt(placed, dummy.matrix);

      treeColor.set(this.treePalette[Math.floor(rand() * this.treePalette.length)]);
      if (y > 260) {
        treeColor.lerp(this.timberlineTint, smoothstep(260, 355, y) * 0.34);
      }
      chunk.forest.setColorAt(placed, treeColor);
      placed++;
    }
    chunk.forest.count = placed;
    chunk.forest.instanceMatrix.needsUpdate = true;
    if (chunk.forest.instanceColor) chunk.forest.instanceColor.needsUpdate = true;
    chunk.mesh.geometry.computeBoundingSphere();
  }

  private createChunk(): TerrainChunk {
    const geo = new THREE.PlaneGeometry(CHUNK_SIZE, CHUNK_SIZE, CHUNK_SEGMENTS, CHUNK_SEGMENTS);
    geo.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, this.terrainMat);
    mesh.receiveShadow = false;
    mesh.castShadow = false;

    const forest = new THREE.InstancedMesh(this.pineGeo, this.pineMat, TREES_PER_CHUNK);
    forest.frustumCulled = false;

    const group = new THREE.Group();
    group.add(mesh);
    group.add(forest);
    this.group.add(group);

    return { cx: 0, cz: 0, group, mesh, forest };
  }

  /**
   * Streams/recycles chunks around the player's world coordinates seamlessly.
   * Only rebuilds edge chunks when crossing a CHUNK_SIZE boundary.
   */
  public update(playerX: number, playerZ: number): void {
    const pcx = Math.floor((playerX + CHUNK_SIZE * 0.5) / CHUNK_SIZE);
    const pcz = Math.floor((playerZ + CHUNK_SIZE * 0.5) / CHUNK_SIZE);

    if (pcx === this.centerCx && pcz === this.centerCz) return;
    this.centerCx = pcx;
    this.centerCz = pcz;

    const needed = new Set<string>();
    const missing: { cx: number; cz: number; key: string }[] = [];

    for (let dz = -CHUNK_RADIUS; dz <= CHUNK_RADIUS; dz++) {
      for (let dx = -CHUNK_RADIUS; dx <= CHUNK_RADIUS; dx++) {
        const cx = pcx + dx;
        const cz = pcz + dz;
        const key = this.chunkKey(cx, cz);
        needed.add(key);
        if (!this.chunks.has(key)) {
          missing.push({ cx, cz, key });
        }
      }
    }

    const recyclePool: TerrainChunk[] = [];
    for (const [key, chunk] of this.chunks.entries()) {
      if (!needed.has(key)) {
        recyclePool.push(chunk);
        this.chunks.delete(key);
      }
    }

    for (const m of missing) {
      const chunk = recyclePool.pop() ?? this.createChunk();
      this.populateChunk(chunk, m.cx, m.cz);
      this.chunks.set(m.key, chunk);
    }
  }
}
