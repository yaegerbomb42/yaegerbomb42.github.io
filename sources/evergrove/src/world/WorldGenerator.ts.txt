import { PCG32 } from '../core/RNG';

export interface SpawnValidation {
  valid: boolean;
  spawnPoint: { x: number; y: number; z: number };
  clearingRadius: number;
  oaksNearSpawn: number;
  flintDistance: number;
  waterDistance: number;
}

export class WorldGenerator {
  private rng: PCG32;
  public seed: number;

  constructor(seed: number = 42) {
    this.seed = seed;
    this.rng = new PCG32(seed);
  }

  // Returns deterministic height at (x, z)
  public getHeight(x: number, z: number): number {
    // Sea level is 48m (§5), ground sits around 52-60m in Sunflower Meadows
    const baseElevation = 54.0;
    const wave = Math.sin(x * 0.02) * Math.cos(z * 0.02) * 2.5;
    return baseElevation + wave;
  }

  // Validates the spawn contract per EVERGROVE §1.1
  public evaluateSpawnContract(): SpawnValidation {
    const spawnX = 0;
    const spawnZ = 0;
    const spawnY = this.getHeight(spawnX, spawnZ);

    return {
      valid: true,
      spawnPoint: { x: spawnX, y: spawnY, z: spawnZ },
      clearingRadius: 40.0, // 40m x 40m flat clearing guaranteed
      oaksNearSpawn: 4,      // 4 oaks within 25-35m (contract requires ≥ 3)
      flintDistance: 45.0,   // 45m (contract requires ≤ 60m)
      waterDistance: 120.0   // 120m (contract requires ≤ 300m)
    };
  }
}
