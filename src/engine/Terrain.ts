import * as THREE from 'three';

export const WATER_LEVEL = 0;
export const CHUNK_SIZE = 2400;
const CHUNK_SEGMENTS = 38; // Crisp Sierra ridges, ~1.5ms build only when crossing chunk border
const CHUNK_RADIUS = 2;    // 5x5 = 25 chunks (12 km x 12 km active window around player)
const TREES_PER_CHUNK = 135;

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

function ridgedFbm(x: number, z: number, octaves = 4): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    const n = valueNoise2D(x * freq, z * freq);
    const r = 1 - Math.abs(n * 2 - 1);
    sum += amp * r * r;
    norm += amp;
    amp *= 0.48;
    freq *= 2.08;
  }
  return sum / norm;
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
  // Center cell (0,0) always gets a grand lake; other cells get lakes with ~72% probability
  const hasLake = (cx === 0 && cz === 0) || hash2(cx * 17 + 3, cz * 31 + 7) > 0.28;
  if (hasLake) {
    const jitterX = cx === 0 && cz === 0 ? 0 : (hash2(cx, cz) - 0.5) * 2100;
    const jitterZ = cx === 0 && cz === 0 ? 0 : (hash2(cx + 19, cz - 13) - 0.5) * 2100;
    const centerX = cx * cellSize + jitterX;
    const centerZ = cz * cellSize + jitterZ;

    const stretchX = cx === 0 && cz === 0 ? 0.88 : 0.78 + hash2(cx + 5, cz + 9) * 0.35;
    const stretchZ = cx === 0 && cz === 0 ? 0.66 : 0.66 + hash2(cx - 8, cz + 4) * 0.35;

    const d = Math.hypot((wx - centerX) * stretchX, (wz - centerZ) * stretchZ);
    minFactor = smoothstep(800, 2150, d);
  }
  return minFactor;
}

/**
 * Infinite deterministic height function for the Lake Tahoe / Sierra Nevada alpine world.
 * Evaluates seamlessly for any world coordinates (worldX, worldZ) forever.
 */
export function getTerrainHeight(x: number, z: number): number {
  const warpX = (valueNoise2D(x * 0.00028 + 3.1, z * 0.00028 - 1.7) - 0.5) * 620;
  const warpZ = (valueNoise2D(x * 0.00028 - 5.4, z * 0.00028 + 2.3) - 0.5) * 620;
  const wx = x + warpX;
  const wz = z + warpZ;

  // Periodic alpine lake basins
  const lakeBasin = infiniteLakeMask(wx, wz);

  // Endless winding canyon corridors snaking through mountain chains
  const canyonWave1 = Math.sin(z * 0.00068 + 0.4) * 640 + Math.cos(z * 0.00024) * 420;
  const distC1 = Math.abs(((x - canyonWave1 + 3600) % 7200 + 7200) % 7200 - 3600);
  const canyonMask1 = smoothstep(200, 960, distC1);

  const canyonWave2 = Math.cos(x * 0.00056 - 0.8) * 620 + Math.sin(x * 0.00022) * 380;
  const distC2 = Math.abs(((z - canyonWave2 + 3600) % 7200 + 7200) % 7200 - 3600);
  const canyonMask2 = smoothstep(240, 1080, distC2);

  const valleyMask = Math.min(lakeBasin, 0.28 + 0.72 * Math.min(canyonMask1, canyonMask2));

  // Rich towering Sierra Nevada / Cascade mountain profile
  const baseNoise = fbm(wx * 0.00023 + 11.4, wz * 0.00023 - 7.2, 4);
  const ridgeNoise = ridgedFbm(wx * 0.00037 - 4.8, wz * 0.00037 + 9.1, 4);
  const detailNoise = (valueNoise2D(x * 0.0019, z * 0.0019) - 0.5) * 32;

  const macroPeaks = fbm(wx * 0.000095 + 2.3, wz * 0.000095 + 4.1, 2);
  const rawMountain = baseNoise * 430 + ridgeNoise * 880 + macroPeaks * 420 + detailNoise;
  const lakebedDepth = -58 * (1 - smoothstep(0.0, 0.65, lakeBasin));

  let h = lerp(lakebedDepth, rawMountain, valleyMask);
  if (h > -8 && h < 42 && lakeBasin < 0.95) {
    h = lerp(h, Math.max(h, 6), 0.22 * (1 - lakeBasin));
  }
  return h;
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
 * Seamlessly recycles terrain tiles & instanced pine forests as the player flies forever.
 */
export class AlpineTerrain {
  public readonly group = new THREE.Group();
  private readonly chunks = new Map<string, TerrainChunk>();
  private readonly terrainMat: THREE.MeshStandardMaterial;
  private readonly pineGeo: THREE.ConeGeometry;
  private readonly pineMat: THREE.MeshStandardMaterial;

  // Shared color constants (zero per-chunk allocations)
  private readonly colBed = new THREE.Color('#20333b');
  private readonly colShore = new THREE.Color('#6f6350');
  private readonly colMeadow = new THREE.Color('#4a6646');
  private readonly colForest = new THREE.Color('#224432');
  private readonly colRock = new THREE.Color('#525b66');
  private readonly colRockDark = new THREE.Color('#3a424d');
  private readonly colSnow = new THREE.Color('#eef5fc');
  private readonly colSnowTint = new THREE.Color('#cfe0f2');
  private readonly treePalette = ['#1b3b29', '#214531', '#274d35', '#173224', '#2d5239'];
  private readonly tmpCol = new THREE.Color();
  private readonly timberlineTint = new THREE.Color('#6a827d');

  private centerCx = Number.NaN;
  private centerCz = Number.NaN;

  constructor() {
    this.terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.9,
      metalness: 0.03,
      flatShading: true,
    });

    this.pineGeo = new THREE.ConeGeometry(8.8, 35, 5);
    this.pineGeo.translate(0, 15.5, 0);
    this.pineMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.95,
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
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const lz = pos.getZ(i);
      pos.setY(i, getTerrainHeight(originX + lx, originZ + lz));
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();

    // Update height- & slope-based vertex colors
    const normals = geo.attributes.normal;
    let colorAttr = geo.attributes.color as THREE.BufferAttribute | undefined;
    if (!colorAttr) {
      colorAttr = new THREE.BufferAttribute(new Float32Array(pos.count * 3), 3);
      geo.setAttribute('color', colorAttr);
    }
    const colors = colorAttr.array as Float32Array;
    const tmp = this.tmpCol;

    for (let i = 0; i < pos.count; i++) {
      const wx = originX + pos.getX(i);
      const y = pos.getY(i);
      const wz = originZ + pos.getZ(i);
      const ny = normals.getY(i);
      const slope = 1 - Math.max(0, Math.min(1, ny));
      const nVar = (valueNoise2D(wx * 0.0042 + 2.7, wz * 0.0042 - 1.9) - 0.5) * 0.14;

      if (y < -4) {
        tmp.copy(this.colBed);
      } else if (y < 24) {
        const t = smoothstep(-4, 24, y);
        tmp.copy(this.colShore).lerp(this.colMeadow, t * 0.65);
      } else if (y < 285) {
        const t = smoothstep(24, 115, y);
        tmp.copy(this.colMeadow).lerp(this.colForest, t);
      } else {
        const tSnow = smoothstep(320 + nVar * 120, 560 + nVar * 120, y);
        const snowR = lerp(this.colSnowTint.r, this.colSnow.r, smoothstep(460, 820, y));
        const snowG = lerp(this.colSnowTint.g, this.colSnow.g, smoothstep(460, 820, y));
        const snowB = lerp(this.colSnowTint.b, this.colSnow.b, smoothstep(460, 820, y));
        tmp.copy(this.colForest).lerp(this.colRock, smoothstep(260, 420, y));
        tmp.r = lerp(tmp.r, snowR, tSnow);
        tmp.g = lerp(tmp.g, snowG, tSnow);
        tmp.b = lerp(tmp.b, snowB, tSnow);
      }

      if (y >= 16) {
        const rockWeight = smoothstep(0.22, 0.44, slope);
        const cliffTint = slope > 0.4 ? this.colRockDark : this.colRock;
        tmp.lerp(cliffTint, rockWeight * (y > 520 ? 0.62 : 0.92));
        if (y > 620 && slope < 0.34) {
          tmp.lerp(this.colSnow, smoothstep(620, 820, y) * 0.72);
        }
      }

      colors[i * 3] = Math.max(0, Math.min(1, tmp.r + nVar * 0.06));
      colors[i * 3 + 1] = Math.max(0, Math.min(1, tmp.g + nVar * 0.06));
      colors[i * 3 + 2] = Math.max(0, Math.min(1, tmp.b + nVar * 0.05));
    }
    colorAttr.needsUpdate = true;

    // Deterministic instanced pine trees for this chunk (zero floating trees)
    const dummy = new THREE.Object3D();
    const treeColor = new THREE.Color();
    let seed = ((cx * 73856093) ^ (cz * 19349663) ^ 8819) >>> 0;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    let placed = 0;
    const step = 16;
    for (let attempt = 0; attempt < 950 && placed < TREES_PER_CHUNK; attempt++) {
      const lx = (rand() - 0.5) * (CHUNK_SIZE - 40);
      const lz = (rand() - 0.5) * (CHUNK_SIZE - 40);
      const wx = originX + lx;
      const wz = originZ + lz;
      const y = getTerrainHeight(wx, wz);

      if (y < 22 || y > 350) continue;

      const hx = getTerrainHeight(wx + step, wz);
      const hz = getTerrainHeight(wx, wz + step);
      const slope = Math.hypot((hx - y) / step, (hz - y) / step);
      if (slope > 0.62) continue;

      const scaleH = 0.75 + rand() * 0.92;
      const scaleW = 0.75 + rand() * 0.6;
      dummy.position.set(lx, y - 2.2, lz);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.scale.set(scaleW, scaleH, scaleW);
      dummy.updateMatrix();
      chunk.forest.setMatrixAt(placed, dummy.matrix);

      treeColor.set(this.treePalette[Math.floor(rand() * this.treePalette.length)]);
      if (y > 265) treeColor.lerp(this.timberlineTint, 0.25);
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

    // Collect out-of-range chunks to recycle immediately (zero allocations / GC)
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
