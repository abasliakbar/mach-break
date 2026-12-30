import * as THREE from 'three';
import type { InputState } from '../engine/InputManager';
import { WATER_LEVEL, getTerrainHeight } from '../engine/Terrain';
import { Contrail } from './Contrail';
import { buildFighterJet, type JetVisualRig } from './JetModel';
import { JET_SPECS, type JetId, type JetSpec } from './JetSpecs';

export interface PlayerTelemetry {
  jetName: string;
  speedKmh: number;
  mach: number;
  altitudeM: number;
  throttle: number;
  afterburner: boolean;
  airbrake: boolean;
  headingDeg: number;
  pitchDeg: number;
  rollDeg: number;
  gForce: number;
  agl: number;
  lowAltitudeWarning: boolean;
  gpwsWarning: boolean;
  supersonic: boolean;
  justBrokeMach1: boolean;
  cobraActive: boolean;
  canCobra: boolean;
  cannonHeat: number;       // 0..1
  cannonOverheated: boolean;
  missiles: number;
  maxMissiles: number;
  flares: number;
  maxFlares: number;
  hp: number;
  score: number;
  kills: number;
  wave: number;
}

const KMH_TO_WORLD_MPS = 0.24;

/**
 * Player fighter jet featuring smooth War Thunder-style Mouse-Aim ("Instructor")
 * flight controls, swappable 4-aircraft specs, and weapon/countermeasure state.
 */
export class PlayerJet {
  public jetId: JetId;
  public spec: JetSpec;
  public rig: JetVisualRig;
  public readonly position = new THREE.Vector3(0, 620, 600);
  public readonly quaternion = new THREE.Quaternion();
  public readonly forward = new THREE.Vector3(0, 0, -1);
  public readonly up = new THREE.Vector3(0, 1, 0);
  public readonly right = new THREE.Vector3(1, 0, 0);
  public readonly velocity = new THREE.Vector3(0, 0, -1);

  public readonly leftContrail: Contrail;
  public readonly rightContrail: Contrail;

  public speedKmh = 920;
  public throttle = 0.62;
  public afterburner = false;
  public airbrake = false;
  public gForce = 1.0;

  // Carrier landing state
  public gearDown = false;
  public arrested = false;
  public mach = 0.75;
  public cobraActive = false;
  private cobraTimer = 0;
  private cobraCooldown = 0;
  private wasSupersonic = false;

  // Combat & weapons state
  public cannonHeat = 0;
  public cannonOverheated = false;
  public cannonCooldownTimer = 0;
  public missiles = 6;
  public readonly maxMissiles = 6;
  public flares = 10;
  public readonly maxFlares = 10;
  public hp = 100;
  public score = 0;
  public kills = 0;
  public wave = 1;
  private missileRegenTimer = 0;

  private readonly scene: THREE.Scene;
  private yawRate = 0;
  private pitchRate = 0;
  private rollRate = 0;
  private prevForward = new THREE.Vector3(0, 0, -1);
  private smoothedG = 1.0;
  private time = 0;

  private readonly tmpVec1 = new THREE.Vector3();
  private readonly tmpVec2 = new THREE.Vector3();
  private readonly tmpVec3 = new THREE.Vector3();
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly tmpInvQuat = new THREE.Quaternion();
  private readonly tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  private readonly worldUp = new THREE.Vector3(0, 1, 0);

  constructor(scene: THREE.Scene, jetId: JetId = 'f22') {
    this.scene = scene;
    this.jetId = jetId;
    this.spec = JET_SPECS[jetId];

    this.rig = buildFighterJet(jetId);
    scene.add(this.rig.root);

    this.leftContrail = new Contrail(68, 0.14, '#eef7ff');
    this.rightContrail = new Contrail(68, 0.14, '#eef7ff');
    scene.add(this.leftContrail.mesh);
    scene.add(this.rightContrail.mesh);

    this.reset();
  }

  public setJetModel(jetId: JetId): void {
    if (this.jetId === jetId) return;
    this.scene.remove(this.rig.root);
    this.jetId = jetId;
    this.spec = JET_SPECS[jetId];
    this.rig = buildFighterJet(jetId);
    this.rig.root.position.copy(this.position);
    this.rig.root.quaternion.copy(this.quaternion);
    this.scene.add(this.rig.root);
    this.leftContrail.reset();
    this.rightContrail.reset();
  }

  public reset(fullReset = false): void {
    this.position.set(0, 620, 600);
    this.quaternion.identity();
    this.speedKmh = 940;
    this.throttle = 0.62;
    this.afterburner = false;
    this.airbrake = false;
    this.yawRate = 0;
    this.pitchRate = 0;
    this.rollRate = 0;
    this.smoothedG = 1.0;
    this.gForce = 1.0;
    this.mach = 0.75;
    this.wasSupersonic = false;
    this.cobraActive = false;
    this.cobraTimer = 0;
    this.cobraCooldown = 0;
    this.cannonHeat = 0;
    this.cannonOverheated = false;
    this.cannonCooldownTimer = 0;
    this.hp = 100;

    if (fullReset) {
      this.missiles = this.maxMissiles;
      this.flares = this.maxFlares;
      this.score = 0;
      this.kills = 0;
      this.wave = 1;
    }

    this.syncBasis();
    this.prevForward.copy(this.forward);
    this.rig.root.position.copy(this.position);
    this.rig.root.quaternion.copy(this.quaternion);
    this.leftContrail.reset();
    this.rightContrail.reset();
  }

  public resupplyWave(): void {
    this.missiles = Math.min(this.maxMissiles, this.missiles + 3);
    this.flares = Math.min(this.maxFlares, this.flares + 4);
    this.hp = Math.min(100, this.hp + 30);
  }

  public addCannonHeat(amount: number): void {
    this.cannonHeat = Math.min(1, this.cannonHeat + amount);
    if (this.cannonHeat >= 1) {
      this.cannonOverheated = true;
      this.cannonCooldownTimer = 1.8;
    }
  }

  public consumeMissile(): boolean {
    if (this.missiles <= 0) return false;
    this.missiles--;
    return true;
  }

  public consumeFlare(): boolean {
    if (this.flares <= 0) return false;
    this.flares--;
    return true;
  }

  public canPerformCobra(): boolean {
    return (
      (this.jetId === 'su57' || this.jetId === 'f22') &&
      this.speedKmh < 1120 &&
      !this.cobraActive &&
      this.cobraCooldown <= 0
    );
  }

  public triggerCobra(): boolean {
    if (!this.canPerformCobra()) return false;
    this.cobraActive = true;
    this.cobraTimer = 0;
    this.cobraCooldown = 3.2;
    return true;
  }

  public toggleLandingGear(): boolean {
    this.gearDown = !this.gearDown;
    return this.gearDown;
  }

  /**
   * Pin the jet to the carrier deck, aligned to the carrier heading.
   * `deckPos` is the world position to park at (deck surface height).
   */
  public arrest(deckPos: THREE.Vector3, deckHeading: THREE.Vector3): void {
    this.arrested = true;
    this.position.copy(deckPos);
    this.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), deckHeading);
    this.syncBasis();
    this.speedKmh = 0;
    this.velocity.set(0, 0, 0);
    this.throttle = 0;
    this.afterburner = false;
    this.airbrake = false;
  }

  /**
   * Launch back into the fight from the deck.
   */
  public relaunch(launchDir: THREE.Vector3): void {
    this.arrested = false;
    this.throttle = 0.7;
    this.afterburner = true;
    this.speedKmh = this.spec.minSpeedKmh;
    this.velocity.copy(launchDir).multiplyScalar(this.speedKmh * KMH_TO_WORLD_MPS);
    this.position.addScaledVector(new THREE.Vector3(0, 1, 0), 20);
    this.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), launchDir);
    this.syncBasis();
  }

  public syncBasis(): void {
    this.forward.set(0, 0, -1).applyQuaternion(this.quaternion).normalize();
    this.up.set(0, 1, 0).applyQuaternion(this.quaternion).normalize();
    this.right.set(1, 0, 0).applyQuaternion(this.quaternion).normalize();
  }

  public update(dt: number, input: InputState, desiredWorldDir: THREE.Vector3, isCockpit: boolean): PlayerTelemetry {
    this.time += dt;
    this.cobraCooldown = Math.max(0, this.cobraCooldown - dt);

    // Cannon heat cooling
    if (this.cannonOverheated) {
      this.cannonCooldownTimer -= dt;
      this.cannonHeat = Math.max(0, this.cannonHeat - dt * 0.48);
      if (this.cannonCooldownTimer <= 0 || this.cannonHeat <= 0.15) {
        this.cannonOverheated = false;
      }
    } else if (!input.fireCannon) {
      this.cannonHeat = Math.max(0, this.cannonHeat - dt * 0.36);
    }

    // Gentle passive missile trickle regen if depleted
    if (this.missiles < this.maxMissiles && input.active) {
      this.missileRegenTimer += dt;
      if (this.missileRegenTimer >= 16) {
        this.missileRegenTimer = 0;
        this.missiles++;
      }
    } else {
      this.missileRegenTimer = 0;
    }

    let speedNorm = 0;
    let exactGround = Math.max(WATER_LEVEL, getTerrainHeight(this.position.x, this.position.z));
    let supersonic = false;
    let justBrokeMach1 = false;

    // 1. Throttle, afterburner & airbrake (skipped while arrested on the carrier deck)
    if (!this.arrested) {
      if (input.active) {
      if (input.throttleUp) {
        this.throttle = Math.min(1, this.throttle + dt * 0.68);
      }
      if (input.throttleDown) {
        this.throttle = Math.max(0.05, this.throttle - dt * 0.72);
      }
      this.airbrake = input.airbrake;
      this.afterburner = input.afterburner && !this.airbrake;
      if (this.afterburner) {
        this.throttle = Math.max(this.throttle, 0.92);
      }
    } else {
      this.airbrake = false;
      this.afterburner = false;
      this.throttle += (0.58 - this.throttle) * dt * 2;
    }

    // 2. Airspeed simulation using selected jet's flight envelope
    const { minSpeedKmh, maxMilSpeedKmh, maxAbSpeedKmh, accelMultiplier, abAccelMultiplier } = this.spec;
    const targetSpeed = this.afterburner
      ? maxAbSpeedKmh
      : minSpeedKmh + (maxMilSpeedKmh - minSpeedKmh) * this.throttle;

    let accel = (targetSpeed - this.speedKmh) * (this.afterburner ? 1.02 * abAccelMultiplier : 0.74 * accelMultiplier);
    if (this.airbrake) {
      accel -= 480;
    }
    accel -= this.forward.y * 185;
    accel -= Math.max(0, (this.smoothedG - 1.5) * 24);

    this.speedKmh = Math.max(minSpeedKmh, Math.min(maxAbSpeedKmh, this.speedKmh + accel * dt));

    // 3. War Thunder Mouse-Aim ("Instructor") guidance in jet local space
    this.tmpInvQuat.copy(this.quaternion).invert();
    const localTarget = this.tmpVec1.copy(desiredWorldDir).normalize().applyQuaternion(this.tmpInvQuat);

    // Local angular errors relative to jet nose (-Z forward, +Y up, +X right):
    // yawErr   > 0 => target is LEFT  (needs +Y yaw, +Z roll)
    // yawErr   < 0 => target is RIGHT (needs -Y yaw, -Z roll)
    // pitchErr > 0 => target is UP    (needs +X pitch)
    const forwardDist = Math.max(0.0001, -localTarget.z > 0.001 ? -localTarget.z : Math.hypot(localTarget.x, localTarget.z));
    const rawYawErr = Math.atan2(-localTarget.x, forwardDist);
    const rawPitchErr = Math.atan2(localTarget.y, forwardDist);

    // Smooth angular deadzone (~1.5° = 0.026 rad) so tiny residual errors stop hunting/wobbling
    const deadzoneRad = THREE.MathUtils.degToRad(1.5);
    const applyDeadzone = (err: number, dz: number): number => {
      const absErr = Math.abs(err);
      if (absErr <= dz) return 0;
      return Math.sign(err) * (absErr - dz);
    };

    const yawErr = applyDeadzone(rawYawErr, deadzoneRad);
    const pitchErr = applyDeadzone(rawPitchErr, deadzoneRad);

    // Current bank angle (+ = wings rolled LEFT, - = wings rolled RIGHT)
    // Right-hand rule around +Z (tail): rolling LEFT (+Z) moves worldUp into +X local space.
    const localWorldUp = this.tmpVec2.copy(this.worldUp).applyQuaternion(this.tmpInvQuat);
    const currentBank = Math.atan2(localWorldUp.x, localWorldUp.y);

    // Gate auto-banking when nearly straight vertical to avoid erratic gimbal-like flips
    const horizonFactor = Math.max(0, Math.min(1, (0.92 - Math.abs(this.forward.y)) / 0.25));

    // Bank smoothly INTO the horizontal turn direction; gently auto-level when near center
    // or moving purely vertically (small |yawErr|)
    const absYaw = Math.abs(rawYawErr);
    const maxBankRad = THREE.MathUtils.degToRad(68);
    let desiredBank = 0;
    if (input.active && absYaw > THREE.MathUtils.degToRad(2.2)) {
      const bankStrength = Math.min(1, (absYaw - THREE.MathUtils.degToRad(2.2)) / THREE.MathUtils.degToRad(26));
      const easedBank = bankStrength * (2 - bankStrength); // Smooth ease-out curve
      desiredBank = Math.sign(rawYawErr) * easedBank * maxBankRad * horizonFactor;
    }

    let bankError = desiredBank - currentBank;
    while (bankError > Math.PI) bankError -= Math.PI * 2;
    while (bankError < -Math.PI) bankError += Math.PI * 2;

    // Small roll deadzone so wings settle solidly on the horizon with zero micro-jitter
    if (Math.abs(bankError) < THREE.MathUtils.degToRad(1.2)) {
      bankError = 0;
    }

    // Manual keyboard overrides
    const manualRoll = (input.rollLeft ? 1 : 0) - (input.rollRight ? 1 : 0);
    const manualYaw = (input.yawLeft ? 1 : 0) - (input.yawRight ? 1 : 0);

    speedNorm = (this.speedKmh - minSpeedKmh) / (maxAbSpeedKmh - minSpeedKmh);
    const agility = 0.92 + Math.sin(Math.min(1, speedNorm * 1.3) * Math.PI * 0.5) * 0.32;

    const maxRoll = this.spec.rollRate;
    const maxPitch = this.spec.pitchRate;
    const maxYaw = this.spec.yawRate;

    // Smooth PD-style target rates (snappy far from reticle, settles firmly with zero overshoot)
    const softRate = (err: number, gain: number, maxRate: number): number => {
      if (err === 0) return 0;
      const raw = err * gain;
      return Math.max(-maxRate, Math.min(maxRate, raw));
    };

    const targetRollRate = manualRoll !== 0
      ? manualRoll * maxRoll
      : input.active
        ? softRate(bankError, 3.6, maxRoll)
        : softRate(-currentBank, 2.2, maxRoll * 0.6);

    const targetPitchRate = input.active
      ? softRate(pitchErr, 2.85 * agility, maxPitch)
      : Math.cos(this.time * 0.2) * 0.012;

    // Coordinated rudder only assists when there's meaningful yaw error (no phantom drift when centered)
    const autoYawRate = absYaw > deadzoneRad
      ? softRate(yawErr, 1.95 * agility, maxYaw * 0.72)
      : 0;
    const targetYawRate = manualYaw !== 0
      ? manualYaw * maxYaw
      : input.active
        ? autoYawRate
        : 0;

    // Critically-damped exponential interpolation (frame-rate independent via THREE.MathUtils.damp)
    const rollLambda = manualRoll !== 0 ? 11.5 : 9.5;
    const pitchLambda = targetPitchRate === 0 ? 11.0 : 8.5;
    const yawLambda = targetYawRate === 0 ? 12.0 : 8.2;

    if (this.cobraActive) {
      // Dramatic post-stall Pugachev's Cobra: rapid nose-up snap, sharp airspeed bleed, clean recovery
      this.cobraTimer += dt;
      this.pitchRate = this.cobraTimer < 0.42 ? 3.2 : -1.85;
      this.rollRate = THREE.MathUtils.damp(this.rollRate, 0, 8, dt);
      this.yawRate = THREE.MathUtils.damp(this.yawRate, 0, 8, dt);
      this.speedKmh = Math.max(this.spec.minSpeedKmh, this.speedKmh - 560 * dt);
      if (this.cobraTimer >= 1.12) {
        this.cobraActive = false;
        this.cobraTimer = 0;
      }
    } else {
      this.rollRate = THREE.MathUtils.damp(this.rollRate, targetRollRate, rollLambda, dt);
      this.pitchRate = THREE.MathUtils.damp(this.pitchRate, targetPitchRate, pitchLambda, dt);
      this.yawRate = THREE.MathUtils.damp(this.yawRate, targetYawRate, yawLambda, dt);
    }

    // Clamp microscopic residual angular velocities to exact zero
    if (targetRollRate === 0 && Math.abs(this.rollRate) < 0.002) this.rollRate = 0;
    if (targetPitchRate === 0 && Math.abs(this.pitchRate) < 0.002) this.pitchRate = 0;
    if (targetYawRate === 0 && Math.abs(this.yawRate) < 0.002) this.yawRate = 0;

    // Soft low-altitude terrain / canyon pull-up cushion (matches exact alpine heightmap)
    const groundHere = Math.max(WATER_LEVEL, getTerrainHeight(this.position.x, this.position.z));
    // Look slightly ahead along flight path so steep Sierra ridges trigger smooth pull-up in time
    const aheadX = this.position.x + this.forward.x * 160;
    const aheadZ = this.position.z + this.forward.z * 160;
    const groundAhead = Math.max(WATER_LEVEL, getTerrainHeight(aheadX, aheadZ));
    const effectiveGround = Math.max(groundHere, groundAhead);
    const agl = this.position.y - effectiveGround;
    const minClearance = 24;

    if (agl < 115 && this.forward.y < 0.08) {
      const pullFactor = Math.max(0, (115 - agl) / 90);
      this.pitchRate = Math.max(this.pitchRate, pullFactor * 1.9);
    }

    this.tmpEuler.set(this.pitchRate * dt, this.yawRate * dt, this.rollRate * dt, 'YXZ');
    this.tmpQuat.setFromEuler(this.tmpEuler);
    this.quaternion.multiply(this.tmpQuat).normalize();
    this.syncBasis();

    // 4. Advance position
    const worldSpeed = this.speedKmh * KMH_TO_WORLD_MPS;
    this.velocity.copy(this.forward).multiplyScalar(worldSpeed);
    this.position.addScaledVector(this.velocity, dt);

    // Exact terrain & lake surface floor safety (never clip through mountain ridges)
    exactGround = Math.max(WATER_LEVEL, getTerrainHeight(this.position.x, this.position.z));
    const minAltitude = exactGround + minClearance;
    if (this.position.y < minAltitude) {
      this.position.y = minAltitude;
      if (this.forward.y < 0.04) {
        this.tmpQuat.setFromAxisAngle(this.right, 0.16);
        this.quaternion.premultiply(this.tmpQuat).normalize();
        this.syncBasis();
      }
    }
    if (this.position.y > 4200) {
      this.position.y = 4200;
    }

    // 5. Altitude-based speed of sound & true Mach number + sonic boom detection
    const speedOfSoundKmh = 1225 - Math.min(this.position.y, 11000) * 0.014;
    this.mach = this.speedKmh / speedOfSoundKmh;
    supersonic = this.mach >= 1.0;
    justBrokeMach1 = supersonic && !this.wasSupersonic && input.active;
    this.wasSupersonic = supersonic;

    // 6. G-force calculation (negative G spike during sudden nose-down push / Cobra recovery)
    const turnAngle = this.prevForward.angleTo(this.forward);
    const omega = dt > 0.0001 ? turnAngle / dt : 0;
    let instantG = Math.max(0.2, Math.min(9.8, 1.0 + (omega * (this.speedKmh / 3.6)) / 24.0));
    if (this.cobraActive && this.cobraTimer < 0.42) instantG = 9.2;
    else if (this.pitchRate < -0.95) instantG = -1.6;
    this.smoothedG += (instantG - this.smoothedG) * Math.min(1, dt * 6);
    this.gForce = this.smoothedG;
    this.prevForward.copy(this.forward);
    } // end if (!this.arrested)

    if (this.arrested) {
      this.speedKmh = 0;
      this.mach = 0;
      this.gForce = 1.0;
      this.smoothedG = 1.0;
    }

    // 7. Update visuals, Mach cone, over-wing vapor & contrails
    const aoaVapor = Math.min(
      1.0,
      Math.max(0, (this.gForce - 2.3) * 0.24) + (this.cobraActive ? 0.95 : 0) + (this.mach > 0.94 ? 0.25 : 0)
    );
    this.rig.root.position.copy(this.position);
    this.rig.root.quaternion.copy(this.quaternion);
    this.rig.airframe.visible = !isCockpit;
    this.rig.cockpitFrame.visible = isCockpit;
    this.rig.updateEffects(this.time, this.throttle, this.afterburner, dt, this.mach, aoaVapor);

    const contrailIntensity = Math.min(
      0.9,
      Math.max(0, (speedNorm - 0.14) * 0.48) + Math.max(0, (this.gForce - 1.9) * 0.22) + (this.afterburner ? 0.26 : 0) + (this.cobraActive ? 0.45 : 0)
    );
    this.rig.leftWingtipAnchor.getWorldPosition(this.tmpVec1);
    this.rig.rightWingtipAnchor.getWorldPosition(this.tmpVec3);
    this.leftContrail.update(dt, this.tmpVec1, this.right, contrailIntensity);
    this.rightContrail.update(dt, this.tmpVec3, this.right, contrailIntensity);

    this.tmpEuler.setFromQuaternion(this.quaternion, 'YXZ');
    let headingDeg = (-THREE.MathUtils.radToDeg(this.tmpEuler.y)) % 360;
    if (headingDeg < 0) headingDeg += 360;

    const currentAgl = Math.max(0, this.position.y - exactGround);
    const gpwsWarning = currentAgl < 90 && this.velocity.y < -6.0;

    return {
      jetName: this.spec.name,
      speedKmh: this.speedKmh,
      mach: this.mach,
      altitudeM: this.position.y,
      throttle: this.throttle,
      afterburner: this.afterburner,
      airbrake: this.airbrake,
      headingDeg,
      pitchDeg: THREE.MathUtils.radToDeg(this.tmpEuler.x),
      rollDeg: THREE.MathUtils.radToDeg(this.tmpEuler.z),
      gForce: this.gForce,
      agl: currentAgl,
      lowAltitudeWarning: currentAgl < 125 && this.forward.y < 0.02,
      gpwsWarning,
      supersonic,
      justBrokeMach1,
      cobraActive: this.cobraActive,
      canCobra: this.canPerformCobra(),
      cannonHeat: this.cannonHeat,
      cannonOverheated: this.cannonOverheated,
      missiles: this.missiles,
      maxMissiles: this.maxMissiles,
      flares: this.flares,
      maxFlares: this.maxFlares,
      hp: this.hp,
      score: this.score,
      kills: this.kills,
      wave: this.wave,
    };
  }
}
