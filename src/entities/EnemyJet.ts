import * as THREE from 'three';
import { DogfightAI, type AIScaling } from '../ai/DogfightAI';
import type { AIControlOutput } from '../ai/types';
import { WATER_LEVEL, getTerrainHeight } from '../engine/Terrain';
import { Contrail } from './Contrail';
import { buildFighterJet, type JetVisualRig } from './JetModel';
import type { JetId } from './JetSpecs';

/**
 * Hostile aggressor fighter jet (randomized mix of F-22, F-35, Su-57, J-20
 * with dark/red markings), wingtip vapor trails, and wave-scaled maneuvering.
 */
export class EnemyJet {
  public readonly id: number;
  public readonly jetType: JetId;
  public readonly callsign: string;
  public rig: JetVisualRig;
  public readonly position = new THREE.Vector3();
  public readonly quaternion = new THREE.Quaternion();
  public readonly forward = new THREE.Vector3(0, 0, -1);
  public readonly up = new THREE.Vector3(0, 1, 0);
  public readonly right = new THREE.Vector3(1, 0, 0);
  public readonly velocity = new THREE.Vector3();
  public readonly ai: DogfightAI;

  public readonly leftContrail: Contrail;
  public readonly rightContrail: Contrail;

  public alive = true;
  public hp = 100;
  public readonly maxHp = 100;
  public speedKmh = 840;

  private readonly scene: THREE.Scene;
  private readonly scaling: AIScaling;
  private rollRate = 0;
  private pitchRate = 0;
  private yawRate = 0;
  private time = 0;

  private readonly tmpInvQuat = new THREE.Quaternion();
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  private readonly tmpVec1 = new THREE.Vector3();
  private readonly tmpVec2 = new THREE.Vector3();
  private readonly worldUp = new THREE.Vector3(0, 1, 0);

  constructor(
    scene: THREE.Scene,
    id: number,
    jetType: JetId,
    spawnPos: THREE.Vector3,
    callsign: string,
    scaling: AIScaling = { agilityScale: 1, accuracyScale: 1, wave: 1 }
  ) {
    this.scene = scene;
    this.id = id;
    this.jetType = jetType;
    this.callsign = callsign;
    this.scaling = scaling;
    this.ai = new DogfightAI(scaling);

    // Dark/red aggressor squadron markings for instant visual contrast
    this.rig = buildFighterJet(jetType, {
      primaryColor: '#2d3138',
      accentColor: '#474c57',
      trimColor: '#191b20',
      stripeColor: '#ff2f2f',
    });

    this.position.copy(spawnPos);
    this.rig.root.position.copy(spawnPos);
    scene.add(this.rig.root);

    this.leftContrail = new Contrail(48, 0.13, '#ffe9e6');
    this.rightContrail = new Contrail(48, 0.13, '#ffe9e6');
    scene.add(this.leftContrail.mesh);
    scene.add(this.rightContrail.mesh);

    this.syncBasis();
  }

  private syncBasis(): void {
    this.forward.set(0, 0, -1).applyQuaternion(this.quaternion).normalize();
    this.up.set(0, 1, 0).applyQuaternion(this.quaternion).normalize();
    this.right.set(1, 0, 0).applyQuaternion(this.quaternion).normalize();
  }

  public applyDamage(amount: number): boolean {
    if (!this.alive) return false;
    this.hp -= amount;
    if (this.hp <= 0) {
      this.hp = 0;
      this.destroy();
      return true;
    }
    return false;
  }

  public destroy(): void {
    this.alive = false;
    this.rig.root.visible = false;
    this.leftContrail.mesh.visible = false;
    this.rightContrail.mesh.visible = false;
  }

  public update(
    dt: number,
    playerPos: THREE.Vector3,
    playerVel: THREE.Vector3,
    playerFwd: THREE.Vector3,
    threatDistance: number | null,
    carrierPos: THREE.Vector3 | null = null,
    playerArrested = false
  ): AIControlOutput | null {
    if (!this.alive) return null;
    this.time += dt;

    const cmd = this.ai.update(
      dt,
      { position: this.position, velocity: this.velocity, forward: this.forward, isAlive: true },
      [{ position: playerPos, velocity: playerVel, forward: playerFwd, isAlive: true }],
      threatDistance
    );

    // When the player is parked on the carrier deck, ignore them entirely:
    // wander away from the carrier and hold fire.
    let aimX = cmd.aimDirection.x;
    let aimY = cmd.aimDirection.y;
    let aimZ = cmd.aimDirection.z;
    if (playerArrested) {
      aimX = Math.cos(this.time * 0.2);
      aimY = 0;
      aimZ = Math.sin(this.time * 0.2);
      cmd.firePrimary = false;
      cmd.fireMissile = false;
    }

    // Carrier repulsion: steer clear of the flight deck so aggressors
    // never fly into the carrier or camp the landing zone.
    if (carrierPos) {
      this.tmpVec1.copy(this.position).sub(carrierPos);
      const distToCarrier = this.tmpVec1.length();
      const repelRange = 1100;
      if (distToCarrier > 0 && distToCarrier < repelRange) {
        this.tmpVec1.normalize();
        const strength = (1 - distToCarrier / repelRange) * 1.5;
        aimX += this.tmpVec1.x * strength;
        aimY += this.tmpVec1.y * strength;
        aimZ += this.tmpVec1.z * strength;
        const len = Math.sqrt(aimX * aimX + aimY * aimY + aimZ * aimZ);
        if (len > 0) {
          aimX /= len;
          aimY /= len;
          aimZ /= len;
        }
      }
    }

    this.tmpInvQuat.copy(this.quaternion).invert();
    this.tmpVec1.set(aimX, aimY, aimZ);
    const localTarget = this.tmpVec1.applyQuaternion(this.tmpInvQuat);

    const speedBonus = Math.min(260, (this.scaling.wave - 1) * 35);
    const targetSpeed = (cmd.afterburner ? 1360 : 660 + cmd.throttle * 520) + speedBonus;
    this.speedKmh += (targetSpeed - this.speedKmh) * Math.min(1, dt * 0.85);

    const yawErr = Math.atan2(-localTarget.x, -localTarget.z);
    const horiz = Math.hypot(localTarget.x, localTarget.z);
    const pitchErr = Math.atan2(localTarget.y, Math.max(0.0001, -localTarget.z > 0 ? -localTarget.z : horiz));

    const worldLocalUp = this.tmpVec2.copy(this.worldUp).applyQuaternion(this.tmpInvQuat);
    const currentBank = Math.atan2(worldLocalUp.x, worldLocalUp.y);
    const isEvading = this.ai.state === 'EVADE_MISSILE' || this.ai.state === 'SCISSORS';
    const desiredBank = Math.max(-1, Math.min(1, yawErr * 2.9)) * (isEvading ? 1.38 : 1.18);

    let bankErr = desiredBank - currentBank;
    while (bankErr > Math.PI) bankErr -= Math.PI * 2;
    while (bankErr < -Math.PI) bankErr += Math.PI * 2;

    const ag = this.scaling.agilityScale * (isEvading ? 1.28 : 1.0);
    const maxRoll = 1.95 * ag;
    const maxPitch = 1.15 * ag;
    const maxYaw = 0.62 * ag;

    this.rollRate += (Math.max(-maxRoll, Math.min(maxRoll, bankErr * 3.2)) - this.rollRate) * Math.min(1, dt * 5.8);
    this.pitchRate += (Math.max(-maxPitch, Math.min(maxPitch, pitchErr * 2.6)) - this.pitchRate) * Math.min(1, dt * 5.5);
    this.yawRate += (Math.max(-maxYaw, Math.min(maxYaw, yawErr * 1.65)) - this.yawRate) * Math.min(1, dt * 5.2);

    // Terrain & canyon clearance look-ahead so aggressor jets never clip through mountain ridges
    const groundHere = Math.max(WATER_LEVEL, getTerrainHeight(this.position.x, this.position.z));
    const groundAhead = Math.max(
      WATER_LEVEL,
      getTerrainHeight(this.position.x + this.forward.x * 180, this.position.z + this.forward.z * 180)
    );
    const agl = this.position.y - Math.max(groundHere, groundAhead);
    if (agl < 135 && this.forward.y < 0.12) {
      this.pitchRate = Math.max(this.pitchRate, Math.max(0, (135 - agl) / 95) * 1.9);
    }

    this.tmpEuler.set(this.pitchRate * dt, this.yawRate * dt, this.rollRate * dt, 'YXZ');
    this.tmpQuat.setFromEuler(this.tmpEuler);
    this.quaternion.multiply(this.tmpQuat).normalize();
    this.syncBasis();

    const worldSpeed = this.speedKmh * 0.22;
    this.velocity.copy(this.forward).multiplyScalar(worldSpeed);
    this.position.addScaledVector(this.velocity, dt);

    const exactGround = Math.max(WATER_LEVEL, getTerrainHeight(this.position.x, this.position.z));
    if (this.position.y < exactGround + 60) {
      this.position.y = exactGround + 60;
      if (this.forward.y < 0.08) {
        this.tmpQuat.setFromAxisAngle(this.right, 0.18);
        this.quaternion.premultiply(this.tmpQuat).normalize();
        this.syncBasis();
      }
    }

    this.rig.root.position.copy(this.position);
    this.rig.root.quaternion.copy(this.quaternion);
    this.rig.updateEffects(this.time, cmd.throttle, cmd.afterburner, dt);

    this.rig.leftWingtipAnchor.getWorldPosition(this.tmpVec1);
    this.rig.rightWingtipAnchor.getWorldPosition(this.tmpVec2);
    const contrailVal = isEvading ? 0.78 : cmd.afterburner ? 0.56 : 0.24;
    this.leftContrail.update(dt, this.tmpVec1, this.right, contrailVal);
    this.rightContrail.update(dt, this.tmpVec2, this.right, contrailVal);

    return cmd;
  }

  public dispose(): void {
    this.scene.remove(this.rig.root);
    this.scene.remove(this.leftContrail.mesh);
    this.scene.remove(this.rightContrail.mesh);
  }

}
