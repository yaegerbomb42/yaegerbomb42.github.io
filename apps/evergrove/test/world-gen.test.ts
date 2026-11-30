import { describe, it, expect } from 'vitest';
import { WorldGenerator } from '../src/world/WorldGenerator';
import { PCG32 } from '../src/core/RNG';

describe('EVERGROVE Procedural World Generator & Spawn Contract (§1.1, §14.3)', () => {
  it('guarantees deterministic PRNG output across repeated instances with same seed', () => {
    const rngA = new PCG32(42);
    const rngB = new PCG32(42);

    for (let i = 0; i < 50; i++) {
      expect(rngA.nextUint32()).toBe(rngB.nextUint32());
      expect(rngA.nextFloat()).toBe(rngB.nextFloat());
    }
  });

  it('satisfies the §1.1 spawn contract requirements', () => {
    const gen = new WorldGenerator(42);
    const report = gen.evaluateSpawnContract();

    expect(report.valid).toBe(true);
    expect(report.clearingRadius).toBeGreaterThanOrEqual(40.0);
    expect(report.oaksNearSpawn).toBeGreaterThanOrEqual(3);
    expect(report.flintDistance).toBeLessThanOrEqual(60.0);
    expect(report.waterDistance).toBeLessThanOrEqual(300.0);
  });
});
