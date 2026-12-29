import type * as THREE from 'three';

/**
 * Tactical dogfight AI states:
 * - MERGE: High-speed head-on intercept into the merge
 * - LAG_PURSUIT: Manuever behind player's six o'clock & fire predictive bursts/missiles
 * - SCISSORS: Tight oscillating high-G turns when locked in close-quarters merge
 * - EXTEND: Afterburner peel-away to rebuild energy & spacing
 * - EVADE_MISSILE: Hard high-G banking jinks & decoy flare dump
 */
export type AIState = 'MERGE' | 'LAG_PURSUIT' | 'SCISSORS' | 'EXTEND' | 'EVADE_MISSILE';

export interface FlightTarget {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  forward: THREE.Vector3;
  isAlive: boolean;
}

export interface AIControlOutput {
  aimDirection: THREE.Vector3;
  throttle: number;
  afterburner: boolean;
  airbrake: boolean;
  firePrimary: boolean;
  fireMissile: boolean;
  deployFlare: boolean;
}

export interface AIController {
  readonly state: AIState;
  update(
    dt: number,
    self: FlightTarget,
    targets: FlightTarget[],
    threatDistance: number | null
  ): AIControlOutput;
  reset(): void;
}
