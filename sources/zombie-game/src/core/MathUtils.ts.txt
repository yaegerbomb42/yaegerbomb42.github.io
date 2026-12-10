import seedrandom, { PRNG } from 'seedrandom';

/**
 * Seeded PRNG wrapper. Same seed => identical sequence => reproducible worlds.
 */
export class SeededRNG {
  public seed: string;
  private _rng: PRNG;

  constructor(seed: string | number = 'deadzone') {
    this.seed = String(seed);
    this._rng = seedrandom(this.seed, { state: false });
  }

  reset(seed?: string | number): void {
    this.seed = String(seed ?? this.seed);
    this._rng = seedrandom(this.seed, { state: false });
  }

  /** Returns [0, 1) float */
  next(): number {
    return this._rng();
  }

  /** Returns integer in [min, max] inclusive */
  int(min: number, max: number): number {
    return Math.floor(this._rng() * (max - min + 1)) + min;
  }

  /** Returns float in [min, max) */
  range(min: number, max: number): number {
    return this._rng() * (max - min) + min;
  }

  /** Picks a random element from array */
  pick<T>(arr: readonly T[]): T {
    return arr[this.int(0, arr.length - 1)];
  }

  /** Weighted random pick: array of objects with {value, weight} */
  weighted<T>(items: readonly { value: T; weight: number }[]): T {
    const total = items.reduce((sum, it) => sum + it.weight, 0);
    let r = this._rng() * total;
    for (const it of items) {
      r -= it.weight;
      if (r <= 0) return it.value;
    }
    return items[items.length - 1].value;
  }

  /** Returns true with given probability [0,1] */
  chance(prob: number): boolean {
    return this._rng() < prob;
  }
}

/** Returns [0, 1) float using global Math.random */
export function random(): number {
  return Math.random();
}

/** Returns integer in [min, max] inclusive */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Returns float in [min, max) */
export function randomRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

/** Picks a random element from array */
export function randomPick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Weighted random pick using global Math.random */
export function randomWeighted<T>(items: readonly T[], weights: readonly number[]): T {
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) {
    r -= weights[i];
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}

/** Returns true with given probability [0,1] */
export function randomChance(prob: number): boolean {
  return Math.random() < prob;
}

/** Linear interpolation */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Clamp value to range [min, max] */
export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/** Normalizes angle to [-PI, PI] */
export function normalizeAngle(a: number): number {
  const d = Math.PI * 2;
  return ((a - Math.PI) % d + d) % d + Math.PI;
}

/** Linear interpolation with wrap for angles */
export function lerpAngle(a: number, b: number, t: number): number {
  const d = normalizeAngle(b - a);
  return a + d * t;
}

/** 2D distance squared */
export function dist2Sq(ax: number, ay: number, bx: number, by: number): number {
  const dx = bx - ax;
  const dy = by - ay;
  return dx * dx + dy * dy;
}

/** 3D distance squared (Float32Array or array-like) */
export function dist3Sq(a: Float32Array | readonly number[], b: Float32Array | readonly number[]): number {
  let sum = 0;
  for (let i = 0; i < 3; i++) {
    const d = b[i] - a[i];
    sum += d * d;
  }
  return sum;
}

/** Returns float in [min, max) wrapping around if needed */
export function wrapRange(v: number, min: number, max: number): number {
  const d = max - min;
  return ((v - min) % d + d) % d + min;
}

/** Ray / AABB intersection, returns entry distance or null if no hit */
export function rayAABB(
  origin: Float32Array | readonly number[],
  dir: Float32Array | readonly number[],
  min: Float32Array | readonly number[],
  max: Float32Array | readonly number[]
): { t: number } | null {
  let tmin = -Infinity;
  let tmax = Infinity;
  for (let i = 0; i < 3; i++) {
    const invD = 1 / dir[i];
    let t1 = (min[i] - origin[i]) * invD;
    let t2 = (max[i] - origin[i]) * invD;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmax < tmin) return null;
  }
  return { t: tmin >= 0 ? tmin : tmax };
}

export const ZERO = new Float32Array([0, 0, 0]);
export const UP = new Float32Array([0, 1, 0]);
export const DEG2RAD = Math.PI / 180;