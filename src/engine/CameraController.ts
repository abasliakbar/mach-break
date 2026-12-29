import * as THREE from 'three';
import type { PlayerJet } from '../entities/PlayerJet';

export type CameraMode = 'chase' | 'cockpit';

/**
 * Dual-mode Ace Combat / War Thunder camera controller:
 * - 'chase': Smooth 3rd-person spring chase camera with dynamic FOV boost,
 *   turn lag, slight roll banking, and subtle high-speed/afterburner rumble.
 * - 'cockpit': Crisp 1st-person canopy camera locked to the pilot seat.
 */
export class CameraController {
  public readonly camera: THREE.PerspectiveCamera;
  public mode: CameraMode = 'chase';

  private readonly chasePos = new THREE.Vector3();
  private readonly chaseLookAt = new THREE.Vector3();
  private readonly chaseUp = new THREE.Vector3(0, 1, 0);
  private currentFov = 62;
  private initialized = false;
  private shakeTime = 0;
  private orbitAngle = 0.65;
  private shockwaveTimer = 0;
  private shockwaveStrength = 0;

  // Scratch vectors
  private readonly tmpTargetPos = new THREE.Vector3();
  private readonly tmpLookTarget = new THREE.Vector3();
  private readonly tmpUpTarget = new THREE.Vector3();
  private readonly worldUp = new THREE.Vector3(0, 1, 0);

  constructor(aspect: number) {
    this.camera = new THREE.PerspectiveCamera(62, aspect, 0.3, 22000);
  }

  public toggleMode(): CameraMode {
    this.mode = this.mode === 'chase' ? 'cockpit' : 'chase';
    return this.mode;
  }

  public setAspect(aspect: number): void {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  public triggerShockwave(strength = 1.0): void {
    this.shockwaveStrength = Math.max(this.shockwaveStrength, strength);
    this.shockwaveTimer = 0.42;
  }

  public reset(jet: PlayerJet): void {
    this.initialized = false;
    this.shockwaveTimer = 0;
    this.shockwaveStrength = 0;
    this.update(0.016, jet, false);
  }

  /**
   * Computes a world-space aim direction ray from normalized screen-space
   * mouse reticle coordinates (War Thunder Mouse-Aim target projection).
   */
  public getAimWorldDirection(aimX: number, aimY: number, out: THREE.Vector3): THREE.Vector3 {
    out.set(aimX, aimY, 0.5).unproject(this.camera).sub(this.camera.position).normalize();
    return out;
  }

  public updateOrbit(dt: number, jet: PlayerJet): void {
    this.orbitAngle += dt * 0.24;
    const radius = 19.5;
    const height = 4.6 + Math.sin(this.orbitAngle * 1.4) * 1.4;

    this.camera.fov = 52;
    this.camera.updateProjectionMatrix();

    this.tmpTargetPos
      .copy(jet.position)
      .addScaledVector(jet.right, Math.sin(this.orbitAngle) * radius)
      .addScaledVector(jet.forward, -Math.cos(this.orbitAngle) * radius)
      .addScaledVector(this.worldUp, height);

    this.camera.position.copy(this.tmpTargetPos);
    this.camera.up.copy(this.worldUp);
    this.tmpLookTarget.copy(jet.position).addScaledVector(this.worldUp, -1.2);
    this.camera.lookAt(this.tmpLookTarget);

    // Keep chase cache primed so transition into flight is seamless
    this.initialized = false;
  }

  public update(dt: number, jet: PlayerJet, isActive: boolean): void {
    this.shakeTime += dt;
    if (this.shockwaveTimer > 0) {
      this.shockwaveTimer = Math.max(0, this.shockwaveTimer - dt);
    }
    const shockRatio = this.shockwaveTimer / 0.42;
    const speedNorm = Math.max(0, Math.min(1, (jet.speedKmh - 300) / 2380));

    // Dynamic FOV boost during high speed, afterburner & sonic boom shockwave kick
    const baseFov = this.mode === 'cockpit' ? 72 : 60;
    const shockFovKick = shockRatio * 6.5 * this.shockwaveStrength;
    const targetFov = baseFov + speedNorm * 8.5 + (jet.afterburner ? 10 : 0) - (jet.airbrake ? 3.5 : 0) + shockFovKick;
    this.currentFov = THREE.MathUtils.damp(this.currentFov, targetFov, 7.2, dt);
    this.camera.fov = this.currentFov;
    this.camera.updateProjectionMatrix();

    if (this.mode === 'cockpit') {
      // Pilot eye position inside canopy frame
      this.tmpTargetPos
        .copy(jet.position)
        .addScaledVector(jet.up, 0.72)
        .addScaledVector(jet.forward, 1.85);

      this.camera.position.copy(this.tmpTargetPos);
      this.camera.quaternion.copy(jet.quaternion);

      // Subtle micro vibration on afterburner
      if (jet.afterburner && isActive) {
        const s = 0.008;
        this.camera.position.x += Math.sin(this.shakeTime * 57) * s;
        this.camera.position.y += Math.cos(this.shakeTime * 63) * s;
      }

      // Keep chase cache warmed up for instant seamless toggle back
      this.chasePos
        .copy(jet.position)
        .addScaledVector(jet.forward, -19.5)
        .addScaledVector(jet.up, 5.2);
      this.chaseLookAt.copy(jet.position).addScaledVector(jet.forward, 60);
      this.chaseUp.copy(jet.up);
      return;
    }

    // 3rd-person Chase Camera with dynamic distance & subtle turn lag
    const followDist = 18.8 + speedNorm * 3.4 + (jet.afterburner ? 2.6 : 0) - (jet.airbrake ? 1.8 : 0);
    const followHeight = 5.1 + speedNorm * 0.6;

    this.tmpTargetPos
      .copy(jet.position)
      .addScaledVector(jet.forward, -followDist)
      .addScaledVector(jet.up, followHeight);

    this.tmpLookTarget
      .copy(jet.position)
      .addScaledVector(jet.forward, 58)
      .addScaledVector(jet.up, 1.4);

    // Blend jet up strongly with world up so War Thunder mouse-aim stays rock-steady and horizon-anchored
    this.tmpUpTarget.copy(jet.up).lerp(this.worldUp, 0.58).normalize();

    if (!this.initialized) {
      this.chasePos.copy(this.tmpTargetPos);
      this.chaseLookAt.copy(this.tmpLookTarget);
      this.chaseUp.copy(this.tmpUpTarget);
      this.initialized = true;
    } else {
      const posAlpha = 1 - Math.exp(-10.5 * dt);
      const lookAlpha = 1 - Math.exp(-15.0 * dt);
      const upAlpha = 1 - Math.exp(-7.5 * dt);

      this.chasePos.lerp(this.tmpTargetPos, posAlpha);
      this.chaseLookAt.lerp(this.tmpLookTarget, lookAlpha);
      this.chaseUp.lerp(this.tmpUpTarget, upAlpha).normalize();
    }

    this.camera.position.copy(this.chasePos);

    // Subtle high-speed / afterburner / sonic-boom camera shake
    if (isActive && (jet.afterburner || jet.gForce > 4.2 || shockRatio > 0.01)) {
      const amp =
        (jet.afterburner ? 0.14 : 0) +
        Math.max(0, (jet.gForce - 4.2) * 0.035) +
        shockRatio * 0.55 * this.shockwaveStrength;
      this.camera.position.x += Math.sin(this.shakeTime * 51) * amp;
      this.camera.position.y += Math.cos(this.shakeTime * 67) * amp;
    }

    this.camera.up.copy(this.chaseUp);
    this.camera.lookAt(this.chaseLookAt);
  }
}
