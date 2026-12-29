import * as THREE from 'three';

/**
 * GPU-accelerated THREE.Points particle systems (zero per-frame JS allocations):
 * - Wind-shear streaks flying past the camera (scales with airspeed & Mach)
 * - Afterburner shock-diamond sparks trailing from exhaust nozzles
 * - Flak / hit debris bursts & glowing flare spark trails
 */
export class ParticleSystems {
  private readonly windPoints: THREE.Points;
  private readonly windPos: Float32Array;
  private readonly windCount = 190;
  private readonly windSpan = 135;

  private readonly abPoints: THREE.Points;
  private readonly abPos: Float32Array;
  private readonly abVel: Float32Array;
  private readonly abLife: Float32Array;
  private readonly abMaxLife: Float32Array;
  private readonly abCount = 160;
  private abCursor = 0;

  private readonly debrisPoints: THREE.Points;
  private readonly debrisPos: Float32Array;
  private readonly debrisVel: Float32Array;
  private readonly debrisLife: Float32Array;
  private readonly debrisMaxLife: Float32Array;
  private readonly debrisCount = 240;
  private debrisCursor = 0;

  private readonly tmpVec = new THREE.Vector3();

  constructor(scene: THREE.Scene) {
    // 1. Wind-shear streaks rushing past camera
    this.windPos = new Float32Array(this.windCount * 3);
    for (let i = 0; i < this.windCount; i++) {
      this.windPos[i * 3] = (Math.random() - 0.5) * this.windSpan;
      this.windPos[i * 3 + 1] = (Math.random() - 0.5) * this.windSpan * 0.65;
      this.windPos[i * 3 + 2] = (Math.random() - 0.5) * this.windSpan;
    }
    const windGeo = new THREE.BufferGeometry();
    windGeo.setAttribute('position', new THREE.BufferAttribute(this.windPos, 3));
    const windMat = new THREE.PointsMaterial({
      color: '#eaf4ff',
      size: 0.48,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    this.windPoints = new THREE.Points(windGeo, windMat);
    this.windPoints.frustumCulled = false;
    scene.add(this.windPoints);

    // 2. Afterburner shock-diamond sparks
    this.abPos = new Float32Array(this.abCount * 3);
    this.abVel = new Float32Array(this.abCount * 3);
    this.abLife = new Float32Array(this.abCount);
    this.abMaxLife = new Float32Array(this.abCount);
    for (let i = 0; i < this.abCount; i++) {
      this.abPos[i * 3 + 1] = -99999;
      this.abLife[i] = 99;
      this.abMaxLife[i] = 0.2;
    }
    const abGeo = new THREE.BufferGeometry();
    abGeo.setAttribute('position', new THREE.BufferAttribute(this.abPos, 3));
    const abMat = new THREE.PointsMaterial({
      color: '#ffd699',
      size: 0.68,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.abPoints = new THREE.Points(abGeo, abMat);
    this.abPoints.frustumCulled = false;
    scene.add(this.abPoints);

    // 3. Flak / hit debris & flare embers
    this.debrisPos = new Float32Array(this.debrisCount * 3);
    this.debrisVel = new Float32Array(this.debrisCount * 3);
    this.debrisLife = new Float32Array(this.debrisCount);
    this.debrisMaxLife = new Float32Array(this.debrisCount);
    for (let i = 0; i < this.debrisCount; i++) {
      this.debrisPos[i * 3 + 1] = -99999;
      this.debrisLife[i] = 99;
      this.debrisMaxLife[i] = 0.6;
    }
    const debrisGeo = new THREE.BufferGeometry();
    debrisGeo.setAttribute('position', new THREE.BufferAttribute(this.debrisPos, 3));
    const debrisMat = new THREE.PointsMaterial({
      color: '#ffae52',
      size: 0.95,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.debrisPoints = new THREE.Points(debrisGeo, debrisMat);
    this.debrisPoints.frustumCulled = false;
    scene.add(this.debrisPoints);
  }

  public emitAfterburnerSpark(origin: THREE.Vector3, backwardDir: THREE.Vector3, speed: number): void {
    const i = this.abCursor;
    this.abCursor = (this.abCursor + 1) % this.abCount;
    const i3 = i * 3;
    this.abPos[i3] = origin.x + (Math.random() - 0.5) * 0.45;
    this.abPos[i3 + 1] = origin.y + (Math.random() - 0.5) * 0.45;
    this.abPos[i3 + 2] = origin.z + (Math.random() - 0.5) * 0.45;

    const s = speed * (0.45 + Math.random() * 0.35);
    this.abVel[i3] = backwardDir.x * s + (Math.random() - 0.5) * 8;
    this.abVel[i3 + 1] = backwardDir.y * s + (Math.random() - 0.5) * 8;
    this.abVel[i3 + 2] = backwardDir.z * s + (Math.random() - 0.5) * 8;
    this.abLife[i] = 0;
    this.abMaxLife[i] = 0.16 + Math.random() * 0.16;
  }

  public emitDebrisBurst(origin: THREE.Vector3, count: number, spreadSpeed = 65): void {
    for (let k = 0; k < count; k++) {
      const i = this.debrisCursor;
      this.debrisCursor = (this.debrisCursor + 1) % this.debrisCount;
      const i3 = i * 3;
      this.debrisPos[i3] = origin.x;
      this.debrisPos[i3 + 1] = origin.y;
      this.debrisPos[i3 + 2] = origin.z;

      this.tmpVec
        .set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1)
        .normalize()
        .multiplyScalar(spreadSpeed * (0.35 + Math.random() * 0.85));

      this.debrisVel[i3] = this.tmpVec.x;
      this.debrisVel[i3 + 1] = this.tmpVec.y;
      this.debrisVel[i3 + 2] = this.tmpVec.z;
      this.debrisLife[i] = 0;
      this.debrisMaxLife[i] = 0.4 + Math.random() * 0.65;
    }
  }

  public update(
    dt: number,
    camPos: THREE.Vector3,
    playerVel: THREE.Vector3,
    playerPos: THREE.Vector3,
    playerFwd: THREE.Vector3,
    playerRight: THREE.Vector3,
    speedNorm: number,
    afterburner: boolean
  ): void {
    // 1. Update wind-shear particles wrapping around camera box
    const halfSpan = this.windSpan * 0.5;
    const windMat = this.windPoints.material as THREE.PointsMaterial;
    const targetOpacity = Math.max(0, Math.min(0.62, (speedNorm - 0.18) * 0.65 + (afterburner ? 0.2 : 0)));
    windMat.opacity += (targetOpacity - windMat.opacity) * Math.min(1, dt * 8);

    const vx = playerVel.x * 0.18;
    const vy = playerVel.y * 0.18;
    const vz = playerVel.z * 0.18;

    for (let i = 0; i < this.windCount; i++) {
      const i3 = i * 3;
      this.windPos[i3] -= vx * dt;
      this.windPos[i3 + 1] -= vy * dt;
      this.windPos[i3 + 2] -= vz * dt;

      let dx = this.windPos[i3] - camPos.x;
      let dy = this.windPos[i3 + 1] - camPos.y;
      let dz = this.windPos[i3 + 2] - camPos.z;
      if (dx > halfSpan) this.windPos[i3] -= this.windSpan;
      else if (dx < -halfSpan) this.windPos[i3] += this.windSpan;
      if (dy > halfSpan * 0.65) this.windPos[i3 + 1] -= this.windSpan * 0.65;
      else if (dy < -halfSpan * 0.65) this.windPos[i3 + 1] += this.windSpan * 0.65;
      if (dz > halfSpan) this.windPos[i3 + 2] -= this.windSpan;
      else if (dz < -halfSpan) this.windPos[i3 + 2] += this.windSpan;
    }
    this.windPoints.geometry.attributes.position.needsUpdate = true;

    // 2. Emit afterburner shock-diamond sparks when AB is active
    if (afterburner) {
      this.tmpVec.copy(playerFwd).multiplyScalar(-1);
      for (let s = 0; s < 3; s++) {
        const side = s % 2 === 0 ? -0.68 : 0.68;
        const origin = this.abPosTemp(playerPos, playerFwd, playerRight, side);
        this.emitAfterburnerSpark(origin, this.tmpVec, 95 + speedNorm * 80);
      }
    }

    for (let i = 0; i < this.abCount; i++) {
      if (this.abLife[i] >= this.abMaxLife[i]) continue;
      this.abLife[i] += dt;
      const i3 = i * 3;
      if (this.abLife[i] >= this.abMaxLife[i]) {
        this.abPos[i3 + 1] = -99999;
      } else {
        this.abPos[i3] += this.abVel[i3] * dt;
        this.abPos[i3 + 1] += this.abVel[i3 + 1] * dt;
        this.abPos[i3 + 2] += this.abVel[i3 + 2] * dt;
      }
    }
    this.abPoints.geometry.attributes.position.needsUpdate = true;

    // 3. Flak / hit debris & embers
    const drag = Math.pow(0.45, dt);
    for (let i = 0; i < this.debrisCount; i++) {
      if (this.debrisLife[i] >= this.debrisMaxLife[i]) continue;
      this.debrisLife[i] += dt;
      const i3 = i * 3;
      if (this.debrisLife[i] >= this.debrisMaxLife[i]) {
        this.debrisPos[i3 + 1] = -99999;
      } else {
        this.debrisVel[i3] *= drag;
        this.debrisVel[i3 + 1] = this.debrisVel[i3 + 1] * drag - 12 * dt;
        this.debrisVel[i3 + 2] *= drag;
        this.debrisPos[i3] += this.debrisVel[i3] * dt;
        this.debrisPos[i3 + 1] += this.debrisVel[i3 + 1] * dt;
        this.debrisPos[i3 + 2] += this.debrisVel[i3 + 2] * dt;
      }
    }
    this.debrisPoints.geometry.attributes.position.needsUpdate = true;
  }

  private readonly abOriginScratch = new THREE.Vector3();
  private abPosTemp(
    playerPos: THREE.Vector3,
    playerFwd: THREE.Vector3,
    playerRight: THREE.Vector3,
    side: number
  ): THREE.Vector3 {
    return this.abOriginScratch
      .copy(playerPos)
      .addScaledVector(playerFwd, -6.2)
      .addScaledVector(playerRight, side);
  }

  public clear(): void {
    for (let i = 0; i < this.abCount; i++) {
      this.abLife[i] = 99;
      this.abPos[i * 3 + 1] = -99999;
    }
    for (let i = 0; i < this.debrisCount; i++) {
      this.debrisLife[i] = 99;
      this.debrisPos[i * 3 + 1] = -99999;
    }
    this.abPoints.geometry.attributes.position.needsUpdate = true;
    this.debrisPoints.geometry.attributes.position.needsUpdate = true;
  }
}
