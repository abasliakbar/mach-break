export type JetId = 'f22' | 'f35' | 'su57' | 'j20';

export interface JetSpec {
  id: JetId;
  name: string;
  role: string;
  tagline: string;
  minSpeedKmh: number;
  maxMilSpeedKmh: number;
  maxAbSpeedKmh: number;
  accelMultiplier: number;
  abAccelMultiplier: number;
  pitchRate: number;
  rollRate: number;
  yawRate: number;
  lockRange: number;     // World units
  lockTime: number;      // Seconds to full lock
  lockConeDeg: number;   // Half-angle in degrees
  armorMultiplier: number; // Damage multiplier (lower = tougher armor)
  primaryColor: string;
  accentColor: string;
  trimColor: string;
  stripeColor: string;
  // Normalized 0..100 display stats for aircraft selection UI
  stats: {
    speed: number;
    agility: number;
    lock: number;
    armor: number;
  };
}

export const JET_SPECS: Record<JetId, JetSpec> = {
  f22: {
    id: 'f22',
    name: 'F-22 Raptor',
    role: 'Air Dominance',
    tagline: 'Balanced stealth, twin canted tails, high agility & speed',
    minSpeedKmh: 300,
    maxMilSpeedKmh: 1680,
    maxAbSpeedKmh: 2420,
    accelMultiplier: 1.0,
    abAccelMultiplier: 1.15,
    pitchRate: 1.72,
    rollRate: 2.75,
    yawRate: 1.25,
    lockRange: 2100,
    lockTime: 1.45,
    lockConeDeg: 18,
    armorMultiplier: 0.9,
    primaryColor: '#6f7c8a',
    accentColor: '#9fb0c2',
    trimColor: '#363f4a',
    stripeColor: '#e85d2a',
    stats: { speed: 88, agility: 88, lock: 80, armor: 86 },
  },
  f35: {
    id: 'f35',
    name: 'F-35 Lightning II',
    role: 'Sensor Strike',
    tagline: 'Single engine, longest missile lock range & fastest lock',
    minSpeedKmh: 280,
    maxMilSpeedKmh: 1520,
    maxAbSpeedKmh: 2180,
    accelMultiplier: 0.94,
    abAccelMultiplier: 1.05,
    pitchRate: 1.56,
    rollRate: 2.55,
    yawRate: 1.18,
    lockRange: 2950,
    lockTime: 0.95,
    lockConeDeg: 24,
    armorMultiplier: 0.82,
    primaryColor: '#586470',
    accentColor: '#7c8b99',
    trimColor: '#2c343d',
    stripeColor: '#38bdf8',
    stats: { speed: 74, agility: 76, lock: 100, armor: 96 },
  },
  su57: {
    id: 'su57',
    name: 'Su-57 Felon',
    role: 'Supermaneuverable',
    tagline: 'Blended wing-body, wide-set twin engines, highest turn rate',
    minSpeedKmh: 270,
    maxMilSpeedKmh: 1640,
    maxAbSpeedKmh: 2380,
    accelMultiplier: 1.02,
    abAccelMultiplier: 1.14,
    pitchRate: 2.15,
    rollRate: 3.15,
    yawRate: 1.52,
    lockRange: 2050,
    lockTime: 1.55,
    lockConeDeg: 19,
    armorMultiplier: 0.96,
    primaryColor: '#4f6478',
    accentColor: '#7f9bb3',
    trimColor: '#26323d',
    stripeColor: '#f59e0b',
    stats: { speed: 84, agility: 100, lock: 76, armor: 80 },
  },
  j20: {
    id: 'j20',
    name: 'J-20 Mighty Dragon',
    role: 'Interceptor',
    tagline: 'Canard-delta silhouette, highest top speed & AB acceleration',
    minSpeedKmh: 320,
    maxMilSpeedKmh: 1820,
    maxAbSpeedKmh: 2680,
    accelMultiplier: 1.18,
    abAccelMultiplier: 1.42,
    pitchRate: 1.62,
    rollRate: 2.6,
    yawRate: 1.2,
    lockRange: 2250,
    lockTime: 1.38,
    lockConeDeg: 18,
    armorMultiplier: 1.0,
    primaryColor: '#464d56',
    accentColor: '#6d7785',
    trimColor: '#23282e',
    stripeColor: '#ef4444',
    stats: { speed: 100, agility: 80, lock: 84, armor: 76 },
  },
};

export const JET_ORDER: JetId[] = ['f22', 'f35', 'su57', 'j20'];
