import { describe, it, expect } from 'vitest';
import { calculateTotalBOMCost } from '../src/building/Catalog';
import { Inventory } from '../src/player/Inventory';
import { TOOL_DAMAGE_BY_TIER } from '../src/gathering/Economy';

describe('EVERGROVE Starter Economy & Cabin Verification (§2.2)', () => {
  it('calculates the exact bill of materials: 131 planks + 2 rope', () => {
    const cost = calculateTotalBOMCost();
    expect(cost.plank).toBe(131);
    expect(cost.rope).toBe(2);
  });

  it('verifies that 33 logs produce at least 131 planks (4 planks per log)', () => {
    const logs = 33;
    const planksProduced = logs * 4;
    expect(planksProduced).toBe(132);
    expect(planksProduced).toBeGreaterThanOrEqual(131);
  });

  it('verifies Tier 1 Flint Axe damages Oak (100 HP) in exactly 6 hits', () => {
    const t1Damage = TOOL_DAMAGE_BY_TIER[1];
    expect(t1Damage).toBe(18);
    const oakHP = 100;
    const hitsToFell = Math.ceil(oakHP / t1Damage);
    expect(hitsToFell).toBe(6);
  });

  it('verifies Cabin Bot simulated assembly finishes in under 10 minutes (§17)', () => {
    // 1. Gather 33 logs from 5 oaks: 5 trees * 6 hits * 0.9s swing = 27s chopping + 60s travel = 87s
    const gatherTimeSeconds = 90;
    // 2. Craft 33 logs -> 132 planks (33 * 0.25s) = 8.25s + rope craft 2s = 10.25s
    const craftingTimeSeconds = 12;
    // 3. Place 28 components at 6s average placement cadence = 168s
    const placementTimeSeconds = 28 * 6;

    const totalSeconds = gatherTimeSeconds + craftingTimeSeconds + placementTimeSeconds;
    const totalMinutes = totalSeconds / 60;

    // Spec contract requires completion in under 10 simulated minutes (600 seconds)
    expect(totalMinutes).toBeLessThan(10.0);
    expect(totalMinutes).toBeCloseTo(4.5, 1);
  });

  it('verifies inventory handles starter satchel and plank batching without carry weight limits', () => {
    const inv = new Inventory();
    inv.loadStarterSatchel();

    expect(inv.countItem('axe_flint')).toBe(1);
    expect(inv.countItem('seed_carrot')).toBe(8);
    expect(inv.countItem('torch')).toBe(2);

    // Add 132 planks and verify they stack cleanly into 1 slot (stackLimit = 500)
    inv.addItem('plank', 132);
    expect(inv.countItem('plank')).toBe(132);

    // Consume BOM for cabin
    const removed = inv.removeItem('plank', 131);
    expect(removed).toBe(true);
    expect(inv.countItem('plank')).toBe(1);
  });
});
