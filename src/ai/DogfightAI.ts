import * as THREE from 'three';
import type { AIControlOutput, AIController, AIState, FlightTarget } from './types';

export interface AIScaling {
  agilityScale: number;
  accuracyScale: number;
  wave: number;
}

/**
 * Tactical Top Gun-style state-machine dogfight AI:
 * - MERGE: Aggressive intercept toward player with valley/ridge altitude bias
 * - LAG_PURSUIT: Targets player's six o'clock & leads autocannon bursts / missiles
 * - SCISSORS: Rolling high-G weave when tangled inside close-range merge
 * - EXTEND: Afterburner peel-off to rebuild speed & re-enter the fight
 * - EVADE_MISSILE: Defensive banking jinks + flare dumps when locked by player missile
 */
export class DogfightAI implements AIController {
  public state: AIState = 'MERGE';
  private phaseTimer = 0;
  private missileCooldown: number;
  private gunCooldown: number;
  private flareCooldown = 0;
  private breakSide = Math.random() < 0.5 ? -1 : 1;
  private jinkSign = Math.random() < 0.5 ? -1 : 1;
  private jinkFlipTimer = 0;
  private altitudeBias = (Math.random() - 0.5) * 320;
  private altitudeShiftTimer = 5 + Math.random() * 8;
  private readonly scaling: AIScaling;

  private readonly toTarget = new THREE.Vector3();
  private readonly tailPoint = new THREE.Vector3();
  private readonly rightVec = new THREE.Vector3();
  private readonly dirToTarget = new THREE.Vector3();
  private readonly upVec = new THREE.Vector3(0, 1, 0);
  private readonly outAim = new THREE.Vector3(0, 0, -1);
  private readonly tmpOffset = new THREE.Vector3();

  constructor(scaling: AIScaling = { agilityScale: 1, accuracyScale: 1, wave: 1 }) {
    this.scaling = scaling;
    this.missileCooldown = Math.max(5.5, 13 - scaling.wave * 0.65) + Math.random() * 8;
    this.gunCooldown = 1.0 + Math.random() * 1.4;
  }

  public reset(): void {
    this.state = 'MERGE';
    this.phaseTimer = 0;
    this.flareCooldown = 0;
    this.missileCooldown = Math.max(5.5, 13 - this.scaling.wave * 0.65) + Math.random() * 8;
    this.gunCooldown = 1.0 + Math.random() * 1.4;
    this.breakSide = Math.random() < 0.5 ? -1 : 1;
  }

  public update(
    dt: number,
    self: FlightTarget,
    targets: FlightTarget[],
    threatDistance: number | null
  ): AIControlOutput {
    this.phaseTimer += dt;
    this.missileCooldown = Math.max(0, this.missileCooldown - dt);
    this.gunCooldown = Math.max(0, this.gunCooldown - dt);
    this.flareCooldown = Math.max(0, this.flareCooldown - dt);

    // Periodically shift altitude band so AI dives into valleys, hugs lakes, & climbs over ridges
    this.altitudeShiftTimer -= dt;
    if (this.altitudeShiftTimer <= 0) {
      this.altitudeShiftTimer = 6 + Math.random() * 9;
      const roll = Math.random();
      if (roll < 0.44) {
        this.altitudeBias = -260 - Math.random() * 160; // Valley / lake skimmer
      } else if (roll < 0.76) {
        this.altitudeBias = (Math.random() - 0.5) * 180; // Co-altitude ridge runner
      } else {
        this.altitudeBias = 220 + Math.random() * 260; // High perch flanker
      }
    }

    const target = targets[0];
    if (!target || !target.isAlive) {
      this.state = 'MERGE';
      const angle = this.phaseTimer * 0.25;
      this.outAim.set(Math.cos(angle), 0, Math.sin(angle)).normalize();
      return {
        aimDirection: this.outAim,
        throttle: 0.68,
        afterburner: false,
        airbrake: false,
        firePrimary: false,
        fireMissile: false,
        deployFlare: false,
      };
    }

    this.toTarget.copy(target.position).sub(self.position);
    const dist = this.toTarget.length();
    this.dirToTarget.copy(this.toTarget).normalize();
    const alignment = self.forward.dot(this.dirToTarget);
    const playerAimingAtMe = target.forward.dot(this.dirToTarget) < -0.82;

    this.rightVec.crossVectors(self.forward, this.upVec);
    if (this.rightVec.lengthSq() < 0.001) {
      this.rightVec.set(1, 0, 0);
    } else {
      this.rightVec.normalize();
    }

    let deployFlare = false;
    let throttle = 0.78;
    let afterburner = false;
    let airbrake = false;
    let firePrimary = false;
    let fireMissile = false;

    // 1. Highest priority: EVADE_MISSILE
    if (threatDistance !== null && threatDistance < 1500) {
      if (this.state !== 'EVADE_MISSILE') {
        this.state = 'EVADE_MISSILE';
        this.phaseTimer = 0;
        this.jinkFlipTimer = 0;
        this.jinkSign = Math.random() < 0.5 ? -1 : 1;
      }
    } else if (this.state === 'EVADE_MISSILE' && this.phaseTimer > 1.7) {
      this.state = 'LAG_PURSUIT';
      this.phaseTimer = 0;
    }

    // 2. Tactical state transitions
    if (this.state !== 'EVADE_MISSILE') {
      if (dist < 230) {
        if (this.state !== 'EXTEND') {
          this.state = 'EXTEND';
          this.phaseTimer = 0;
          this.breakSide = Math.random() < 0.5 ? -1 : 1;
        }
      } else if (this.state === 'EXTEND' && (this.phaseTimer > 2.8 || dist > 860)) {
        this.state = 'LAG_PURSUIT';
        this.phaseTimer = 0;
      } else if (dist < 560 && playerAimingAtMe && this.state !== 'SCISSORS' && this.state !== 'EXTEND') {
        this.state = 'SCISSORS';
        this.phaseTimer = 0;
        this.jinkFlipTimer = 0;
      } else if (this.state === 'SCISSORS' && (this.phaseTimer > 3.6 || dist > 780)) {
        this.state = dist < 420 ? 'EXTEND' : 'LAG_PURSUIT';
        this.phaseTimer = 0;
      } else if (this.state === 'MERGE' && dist < 1180) {
        this.state = 'LAG_PURSUIT';
        this.phaseTimer = 0;
      } else if (this.state === 'LAG_PURSUIT' && dist > 2350) {
        this.state = 'MERGE';
        this.phaseTimer = 0;
      }
    }

    // 3. Execute tactical state
    if (this.state === 'EVADE_MISSILE') {
      this.jinkFlipTimer += dt;
      if (this.jinkFlipTimer > 0.85) {
        this.jinkFlipTimer = 0;
        this.jinkSign = -this.jinkSign;
      }
      this.outAim
        .copy(this.rightVec)
        .multiplyScalar(this.jinkSign * 1.18)
        .addScaledVector(this.dirToTarget, -0.32)
        .add(this.tmpOffset.set(0, this.jinkSign * 0.34, 0))
        .normalize();
      throttle = 1.0;
      afterburner = true;

      if (threatDistance !== null && threatDistance < 920 && this.flareCooldown <= 0) {
        deployFlare = true;
        this.flareCooldown = 3.6;
      }
    } else if (this.state === 'SCISSORS') {
      // High-G rolling scissors weaving across player's flight path
      this.jinkFlipTimer += dt;
      if (this.jinkFlipTimer > 1.1) {
        this.jinkFlipTimer = 0;
        this.jinkSign = -this.jinkSign;
      }
      this.outAim
        .copy(this.dirToTarget)
        .multiplyScalar(0.55)
        .addScaledVector(this.rightVec, this.jinkSign * 0.95)
        .add(this.tmpOffset.set(0, Math.sin(this.phaseTimer * 2.2) * 0.32, 0))
        .normalize();
      throttle = 0.62;
      airbrake = dist < 440;
    } else if (this.state === 'MERGE') {
      const leadTime = Math.min(dist / 540, 0.75);
      this.outAim
        .copy(target.position)
        .addScaledVector(target.velocity, leadTime * 0.45);
      this.outAim.y += this.altitudeBias * Math.min(1, Math.max(0, (dist - 500) / 1000));
      this.outAim.sub(self.position).normalize();
      throttle = 0.95;
      afterburner = dist > 1280;
    } else if (this.state === 'EXTEND') {
      // Afterburner extension out of overshoot before re-engaging
      this.outAim
        .copy(this.dirToTarget)
        .negate()
        .addScaledVector(this.rightVec, this.breakSide * 0.85)
        .add(this.tmpOffset.set(0, 0.22, 0))
        .normalize();
      throttle = 0.98;
      afterburner = true;
    } else {
      // LAG_PURSUIT: Aim behind player's six o'clock until inside firing envelope
      const behindOffset = Math.min(260, Math.max(85, dist * 0.28));
      const useTailChase = dist > 560 && self.forward.dot(target.forward) < 0.72;
      if (useTailChase) {
        this.tailPoint
          .copy(target.position)
          .addScaledVector(target.forward, -behindOffset);
        this.tailPoint.y += this.altitudeBias * 0.45;
        this.outAim.copy(this.tailPoint).sub(self.position).normalize();
      } else {
        const leadTime = Math.min(dist / 700, 0.85) * (0.64 + 0.26 * this.scaling.accuracyScale);
        this.outAim
          .copy(target.position)
          .addScaledVector(target.velocity, leadTime)
          .sub(self.position)
          .normalize();
      }

      throttle = dist > 1050 ? 0.92 : 0.74;
      afterburner = dist > 1520;

      const gunCone = Math.max(0.88, 0.95 - (this.scaling.accuracyScale - 1) * 0.04);
      const gunRange = 1020 + Math.min(320, (this.scaling.wave - 1) * 40);
      if (dist < gunRange && dist > 210 && alignment > gunCone && this.gunCooldown <= 0) {
        firePrimary = true;
        this.gunCooldown = Math.max(0.14, 0.26 - (this.scaling.wave - 1) * 0.016) + Math.random() * 0.14;
      }

      const mslCone = Math.max(0.82, 0.9 - (this.scaling.accuracyScale - 1) * 0.03);
      if (dist < 1780 && dist > 480 && alignment > mslCone && this.missileCooldown <= 0) {
        fireMissile = true;
        this.missileCooldown = Math.max(6.5, 13.5 - this.scaling.wave * 0.65) + Math.random() * 8;
      }
    }

    if (self.position.y < 110) {
      this.outAim.y = Math.max(this.outAim.y, 0.42);
      this.outAim.normalize();
    } else if (self.position.y > 2200) {
      this.outAim.y = Math.min(this.outAim.y, -0.35);
      this.outAim.normalize();
    }

    return {
      aimDirection: this.outAim,
      throttle,
      afterburner,
      airbrake,
      firePrimary,
      fireMissile,
      deployFlare,
    };
  }
}
