import * as THREE from 'three';
import type { AIControlOutput, AIController, AIState, FlightTarget } from './types';

export interface AIScaling {
  agilityScale: number;
  accuracyScale: number;
  wave: number;
}

/**
 * Smart state-machine dogfight AI for aggressor jets:
 * - ENGAGE: Fast head-on/intercept run toward the player to start the merge.
 * - DOGFIGHT/PURSUIT: Actively targets the player's six o'clock (behind their tail)
 *   and fires autocannon bursts or homing missiles when lined up.
 * - EVADE: Triggered whenever a player missile is homing in — executes hard high-G
 *   banking jinks and deploys bright glowing decoy flares.
 * - BREAK: Brief peel-off when overshooting at ultra-close range.
 */
export class DogfightAI implements AIController {
  public state: AIState = 'engage';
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

  constructor(scaling: AIScaling = { agilityScale: 1, accuracyScale: 1, wave: 1 }) {
    this.scaling = scaling;
    this.missileCooldown = Math.max(5.5, 13 - scaling.wave * 0.65) + Math.random() * 8;
    this.gunCooldown = 1.0 + Math.random() * 1.4;
  }

  public reset(): void {
    this.state = 'engage';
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

    // Periodically shift preferred altitude band so enemies dive into canyons, skim lakes, & climb ridges
    this.altitudeShiftTimer -= dt;
    if (this.altitudeShiftTimer <= 0) {
      this.altitudeShiftTimer = 6 + Math.random() * 9;
      const roll = Math.random();
      if (roll < 0.42) {
        this.altitudeBias = -240 - Math.random() * 140; // Low canyon hugger
      } else if (roll < 0.75) {
        this.altitudeBias = (Math.random() - 0.5) * 180; // Co-altitude ridge runner
      } else {
        this.altitudeBias = 220 + Math.random() * 240; // High flanking perch
      }
    }

    const target = targets[0];
    if (!target || !target.isAlive) {
      this.state = 'engage';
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
    this.rightVec.crossVectors(self.forward, this.upVec);
    if (this.rightVec.lengthSq() < 0.001) {
      this.rightVec.set(1, 0, 0);
    } else {
      this.rightVec.normalize();
    }

    let deployFlare = false;
    let throttle = 0.78;
    let afterburner = false;
    let firePrimary = false;
    let fireMissile = false;

    // 1. Highest priority: EVADE incoming player missile
    if (threatDistance !== null && threatDistance < 1450) {
      if (this.state !== 'evade') {
        this.state = 'evade';
        this.phaseTimer = 0;
        this.jinkFlipTimer = 0;
        this.jinkSign = Math.random() < 0.5 ? -1 : 1;
      }
    } else if (this.state === 'evade' && this.phaseTimer > 1.6) {
      this.state = 'pursue';
      this.phaseTimer = 0;
    }

    // 2. Normal combat transitions
    if (this.state !== 'evade') {
      if (dist < 220) {
        if (this.state !== 'break') {
          this.state = 'break';
          this.phaseTimer = 0;
          this.breakSide = Math.random() < 0.5 ? -1 : 1;
        }
      } else if (this.state === 'break' && (this.phaseTimer > 2.6 || dist > 780)) {
        this.state = 'pursue';
        this.phaseTimer = 0;
      } else if (this.state === 'engage' && dist < 1150) {
        this.state = 'pursue';
        this.phaseTimer = 0;
      } else if (this.state === 'pursue' && dist > 2350) {
        this.state = 'engage';
        this.phaseTimer = 0;
      }
    }

    // 3. Execute state behavior
    if (this.state === 'evade') {
      // Flip hard bank direction every ~0.9s to perform crisp defensive jinks
      this.jinkFlipTimer += dt;
      if (this.jinkFlipTimer > 0.9) {
        this.jinkFlipTimer = 0;
        this.jinkSign = -this.jinkSign;
      }
      this.outAim
        .copy(this.rightVec)
        .multiplyScalar(this.jinkSign * 1.15)
        .addScaledVector(this.dirToTarget, -0.35)
        .add(new THREE.Vector3(0, this.jinkSign * 0.35, 0))
        .normalize();

      throttle = 1.0;
      afterburner = true;

      if (threatDistance !== null && threatDistance < 880 && this.flareCooldown <= 0) {
        deployFlare = true;
        this.flareCooldown = 3.8;
      }
    } else if (this.state === 'engage') {
      // Aggressive intercept directly toward player with dynamic altitude variation
      const leadTime = Math.min(dist / 540, 0.75);
      this.outAim
        .copy(target.position)
        .addScaledVector(target.velocity, leadTime * 0.45);
      this.outAim.y += this.altitudeBias * Math.min(1, Math.max(0, (dist - 500) / 1000));
      this.outAim.sub(self.position).normalize();
      throttle = 0.95;
      afterburner = dist > 1300;
    } else if (this.state === 'break') {
      // Peel off cleanly so planes don't clip through each other
      this.outAim
        .copy(this.dirToTarget)
        .negate()
        .addScaledVector(this.rightVec, this.breakSide * 0.9)
        .add(new THREE.Vector3(0, 0.25, 0))
        .normalize();
      throttle = 0.94;
      afterburner = true;
    } else {
      // DOGFIGHT / PURSUIT: Aim behind player's six o'clock until close enough to line up shots
      const behindOffset = Math.min(260, Math.max(85, dist * 0.28));
      const useTailChase = dist > 560 && self.forward.dot(target.forward) < 0.72;
      if (useTailChase) {
        this.tailPoint
          .copy(target.position)
          .addScaledVector(target.forward, -behindOffset);
        this.tailPoint.y += this.altitudeBias * 0.45;
        this.outAim.copy(this.tailPoint).sub(self.position).normalize();
      } else {
        // Predictive gun/missile lead shot
        const leadTime = Math.min(dist / 700, 0.85) * (0.62 + 0.28 * this.scaling.accuracyScale);
        this.outAim
          .copy(target.position)
          .addScaledVector(target.velocity, leadTime)
          .sub(self.position)
          .normalize();
      }

      throttle = dist > 1050 ? 0.9 : 0.74;
      afterburner = dist > 1500;

      // Accuracy scales gently with wave number
      const gunCone = Math.max(0.88, 0.95 - (this.scaling.accuracyScale - 1) * 0.04);
      const gunRange = 980 + Math.min(320, (this.scaling.wave - 1) * 40);
      if (dist < gunRange && dist > 210 && alignment > gunCone && this.gunCooldown <= 0) {
        firePrimary = true;
        this.gunCooldown = Math.max(0.14, 0.28 - (this.scaling.wave - 1) * 0.018) + Math.random() * 0.14;
      }

      const mslCone = Math.max(0.82, 0.9 - (this.scaling.accuracyScale - 1) * 0.03);
      if (dist < 1750 && dist > 480 && alignment > mslCone && this.missileCooldown <= 0) {
        fireMissile = true;
        this.missileCooldown = Math.max(6.5, 13.5 - this.scaling.wave * 0.65) + Math.random() * 8;
      }
    }

    // Keep AI safely above water floor and below high ceiling (terrain mesh look-ahead handled in EnemyJet)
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
      airbrake: false,
      firePrimary,
      fireMissile,
      deployFlare,
    };
  }
}
