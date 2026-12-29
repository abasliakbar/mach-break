import type * as THREE from 'three';

/**
 * Phase 3 state-machine AI states:
 * - engage: Fast intercept toward player to start the merge
 * - pursue: Maneuver behind player's tail (six o'clock) & fire bursts/missiles
 * - evade: Hard high-G banking turns & flare deployment when missile is homing in
 * - break: Short peel-off after overshoot so planes don't collide
 */
export type AIState = 'engage' | 'pursue' | 'evade' | 'break';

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
