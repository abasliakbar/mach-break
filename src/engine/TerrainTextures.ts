import * as THREE from 'three';

/**
 * Seamless tileable 2D value noise helper using integer modular wrapping
 * so CanvasTextures tile cleanly with zero visible seams.
 */
function hashTile(ix: number, iy: number, period: number, seed: number): number {
  const x = ((ix % period) + period) % period;
  const y = ((iy % period) + period) % period;
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function tileNoise(u: number, v: number, period: number, seed: number): number {
  const x = u * period;
  const y = v * period;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);

  const a = hashTile(ix, iy, period, seed);
  const b = hashTile(ix + 1, iy, period, seed);
  const c = hashTile(ix, iy + 1, period, seed);
  const d = hashTile(ix + 1, iy + 1, period, seed);

  return (a * (1 - sx) + b * sx) * (1 - sy) + (c * (1 - sx) + d * sx) * sy;
}

function tileFbm(u: number, v: number, basePeriod: number, octaves: number, seed: number): number {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let period = basePeriod;
  for (let i = 0; i < octaves; i++) {
    sum += tileNoise(u, v, period, seed + i * 31) * amp;
    norm += amp;
    amp *= 0.5;
    period *= 2;
  }
  return sum / norm;
}

function configureTileTexture(canvas: HTMLCanvasElement, isColor: boolean, anisotropy = 4): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a normal map CanvasTexture from a seamless scalar height array [0..1].
 */
function buildNormalMapFromHeight(heights: Float32Array, size: number, strength: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const data = img.data;

  for (let y = 0; y < size; y++) {
    const yU = (y - 1 + size) % size;
    const yD = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const xL = (x - 1 + size) % size;
      const xR = (x + 1) % size;

      const hL = heights[y * size + xL];
      const hR = heights[y * size + xR];
      const hU = heights[yU * size + x];
      const hD = heights[yD * size + x];

      let nx = (hL - hR) * strength;
      let ny = (hU - hD) * strength;
      const nz = 1.0;
      const invLen = 1 / Math.hypot(nx, ny, nz);
      nx *= invLen;
      ny *= invLen;
      const nzN = nz * invLen;

      const idx = (y * size + x) * 4;
      data[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round((nzN * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return configureTileTexture(canvas, false);
}

export interface TerrainTextureSet {
  snowMap: THREE.CanvasTexture;
  snowRoughnessMap: THREE.CanvasTexture;
  rockMap: THREE.CanvasTexture;
  rockNormalMap: THREE.CanvasTexture;
  forestMap: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates compact (256x256) seamless procedural PBR textures for the alpine terrain:
 * - Snow (crisp white + subtle blue micro-sparkle / grain roughness)
 * - Granite/Slate Rock (layered jagged strata + normalMap for sharp cliff relief)
 * - Forest Floor (dark mossy pine ground noise)
 */
export function createTerrainTextures(size = 256): TerrainTextureSet {
  // 1. Snow albedo & micro-sparkle roughness grain
  const snowCanvas = document.createElement('canvas');
  snowCanvas.width = size;
  snowCanvas.height = size;
  const sCtx = snowCanvas.getContext('2d')!;
  const sImg = sCtx.createImageData(size, size);

  const snowRoughCanvas = document.createElement('canvas');
  snowRoughCanvas.width = size;
  snowRoughCanvas.height = size;
  const srCtx = snowRoughCanvas.getContext('2d')!;
  const srImg = srCtx.createImageData(size, size);

  // 2. Granite/Slate Rock albedo & height buffer for normalMap
  const rockCanvas = document.createElement('canvas');
  rockCanvas.width = size;
  rockCanvas.height = size;
  const rCtx = rockCanvas.getContext('2d')!;
  const rImg = rCtx.createImageData(size, size);
  const rockHeights = new Float32Array(size * size);

  // 3. Forest Floor / Mossy Alpine Ground
  const forestCanvas = document.createElement('canvas');
  forestCanvas.width = size;
  forestCanvas.height = size;
  const fCtx = forestCanvas.getContext('2d')!;
  const fImg = fCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const idx = (y * size + x) * 4;

      // Snow: wind-rippled grain + crisp icy-blue undertone + occasional sparkle
      const sDrift = tileFbm(u * 1.0, v * 2.0, 6, 3, 101);
      const sGrain = tileNoise(u, v, 48, 203);
      const sparkle = hashTile(x, y, size, 307) > 0.992 ? 0.14 : 0;
      const sVal = 0.86 + sDrift * 0.1 + sGrain * 0.04;
      sImg.data[idx] = Math.min(255, Math.round((sVal * 0.94 + sparkle) * 255));
      sImg.data[idx + 1] = Math.min(255, Math.round((sVal * 0.97 + sparkle) * 255));
      sImg.data[idx + 2] = Math.min(255, Math.round((sVal * 1.02 + sparkle) * 255));
      sImg.data[idx + 3] = 255;

      const sRough = Math.max(20, Math.min(255, Math.round((0.68 + sDrift * 0.24 - sparkle * 3.5) * 255)));
      srImg.data[idx] = sRough;
      srImg.data[idx + 1] = sRough;
      srImg.data[idx + 2] = sRough;
      srImg.data[idx + 3] = 255;

      // Rock: jagged layered granite strata with fissures
      const warp = tileFbm(u, v, 6, 3, 409) * 0.28;
      const strata = 0.5 + 0.5 * Math.sin((v * 8.0 + warp * 12.0) * Math.PI * 2);
      const crag = tileFbm(u, v, 8, 4, 521);
      const crack = 1.0 - Math.abs(tileNoise(u, v, 14, 613) * 2.0 - 1.0);
      const rockH = strata * 0.34 + crag * 0.46 + crack * crack * 0.2;
      rockHeights[y * size + x] = rockH;

      const tone = 0.46 + rockH * 0.48;
      rImg.data[idx] = Math.min(255, Math.round(tone * 0.95 * 255));
      rImg.data[idx + 1] = Math.min(255, Math.round(tone * 0.98 * 255));
      rImg.data[idx + 2] = Math.min(255, Math.round(tone * 1.04 * 255));
      rImg.data[idx + 3] = 255;

      // Forest floor: mossy dark green + earthy pine needle variation
      const fMacro = tileFbm(u, v, 6, 3, 733);
      const fMicro = tileNoise(u, v, 32, 857);
      const mossMix = fMacro * 0.65 + fMicro * 0.35;
      fImg.data[idx] = Math.round((0.28 + mossMix * 0.22) * 255);
      fImg.data[idx + 1] = Math.round((0.36 + mossMix * 0.28) * 255);
      fImg.data[idx + 2] = Math.round((0.25 + mossMix * 0.16) * 255);
      fImg.data[idx + 3] = 255;
    }
  }

  sCtx.putImageData(sImg, 0, 0);
  srCtx.putImageData(srImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  fCtx.putImageData(fImg, 0, 0);

  const snowMap = configureTileTexture(snowCanvas, true);
  const snowRoughnessMap = configureTileTexture(snowRoughCanvas, false);
  const rockMap = configureTileTexture(rockCanvas, true);
  const rockNormalMap = buildNormalMapFromHeight(rockHeights, size, 4.8);
  const forestMap = configureTileTexture(forestCanvas, true);

  return {
    snowMap,
    snowRoughnessMap,
    rockMap,
    rockNormalMap,
    forestMap,
    dispose: () => {
      snowMap.dispose();
      snowRoughnessMap.dispose();
      rockMap.dispose();
      rockNormalMap.dispose();
      forestMap.dispose();
    },
  };
}

/**
 * Generates a compact (256x256) seamless animated normal map for the cold alpine lake.
 */
export function createWaterNormalMap(size = 256): THREE.CanvasTexture {
  const heights = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const w1 = tileFbm(u, v, 5, 3, 911);
      const w2 = tileFbm(u * 2.0 + 0.3, v * 1.0 - 0.2, 6, 3, 977);
      heights[y * size + x] = w1 * 0.58 + w2 * 0.42;
    }
  }
  const tex = buildNormalMapFromHeight(heights, size, 2.4);
  tex.repeat.set(36, 36);
  return tex;
}

export interface JetSurfaceMaps {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

let cachedJetMaps: JetSurfaceMaps | null = null;

/**
 * Shared singleton brushed-metal + stealth panel-line bump & roughness maps
 * for all fighter jet fuselages and wings (zero duplicate GPU memory).
 */
export function getJetSurfaceMaps(size = 256): JetSurfaceMaps {
  if (cachedJetMaps) return cachedJetMaps;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  // Base brushed metallic grain (subtle horizontal streaks)
  const bImg = bCtx.createImageData(size, size);
  const rImg = rCtx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    const rowStreak = (hashTile(0, y, size, 1201) - 0.5) * 14;
    for (let x = 0; x < size; x++) {
      const micro = (hashTile(x, y, size, 1303) - 0.5) * 8;
      const bVal = Math.max(0, Math.min(255, Math.round(138 + rowStreak + micro)));
      const rVal = Math.max(0, Math.min(255, Math.round(88 + rowStreak * 0.8 + micro)));
      const idx = (y * size + x) * 4;
      bImg.data[idx] = bVal;
      bImg.data[idx + 1] = bVal;
      bImg.data[idx + 2] = bVal;
      bImg.data[idx + 3] = 255;

      rImg.data[idx] = rVal;
      rImg.data[idx + 1] = rVal;
      rImg.data[idx + 2] = rVal;
      rImg.data[idx + 3] = 255;
    }
  }
  bCtx.putImageData(bImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  // Subtle stealth panel-line grid seams
  bCtx.strokeStyle = 'rgba(42, 48, 56, 0.42)';
  bCtx.lineWidth = 1.5;
  rCtx.strokeStyle = 'rgba(175, 175, 175, 0.45)';
  rCtx.lineWidth = 1.5;

  const gridLines = [0, 64, 128, 192];
  for (const g of gridLines) {
    bCtx.beginPath();
    bCtx.moveTo(g, 0);
    bCtx.lineTo(g, size);
    bCtx.stroke();
    bCtx.beginPath();
    bCtx.moveTo(0, g);
    bCtx.lineTo(size, g);
    bCtx.stroke();

    rCtx.beginPath();
    rCtx.moveTo(g, 0);
    rCtx.lineTo(g, size);
    rCtx.stroke();
    rCtx.beginPath();
    rCtx.moveTo(0, g);
    rCtx.lineTo(size, g);
    rCtx.stroke();
  }

  // Subtle angled stealth seam line across panel
  bCtx.beginPath();
  bCtx.moveTo(0, 64);
  bCtx.lineTo(128, 192);
  bCtx.lineTo(256, 128);
  bCtx.stroke();

  const bumpMap = configureTileTexture(bumpCanvas, false);
  const roughnessMap = configureTileTexture(roughCanvas, false);
  bumpMap.repeat.set(2, 2);
  roughnessMap.repeat.set(2, 2);

  cachedJetMaps = {
    bumpMap,
    roughnessMap,
    dispose: () => {
      bumpMap.dispose();
      roughnessMap.dispose();
      cachedJetMaps = null;
    },
  };
  return cachedJetMaps;
}
