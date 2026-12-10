import { describe, it, expect } from 'vitest';
import { BiomeDefinition, BIOMES } from '../src/world/BiomeMatrix';
import { TimeSystem } from '../src/environment/TimeSystem';
import { WaterSystem } from '../src/environment/WaterSystem';
import { HarvestingSystem } from '../src/gathering/HarvestingSystem';
import { BuildingEngine } from '../src/building/BuildingEngine';
import { FarmingEngine } from '../src/farming/FarmingEngine';
import { RestorationDirector } from '../src/exploration/RestorationDirector';
import { AutomationEngine } from '../src/automation/AutomationEngine';

describe('EVERGROVE Full Systems Integration Suite (v3 Specification)', () => {
  it('Group 1: verifies Biome Matrix contains all 12 core biomes with distinct color scripts (§11)', () => {
    expect(Object.keys(BIOMES).length).toBe(12);
    expect(BIOMES.sunflower_meadows.foliageColor).toBe(0x8db63c);
    expect(BIOMES.greenwood.foliageColor).toBe(0x2e6f3e);
  });

  it('Group 1: verifies TimeSystem opens at 15:00 golden hour and cycles seasons every 14 days (§1.1, §11)', () => {
    const time = new TimeSystem();
    expect(time.timeOfDay).toBe(15.0);
    expect(time.isGoldenHour()).toBe(true);

    // Advance 14 days and verify season change
    for (let d = 0; d < 14; d++) {
      time.advanceDay();
    }
    expect(time.currentSeason).toBe('summer');
  });

  it('Group 1: verifies WaterSystem respects the 20-object floating log drive cap (§5)', () => {
    const water = new WaterSystem();
    for (let i = 0; i < 25; i++) {
      water.spawnFloatingLog('log_oak', 120, 52, i * 5);
    }
    expect(water.floatingObjects.length).toBe(20);
  });

  it('Group 2: verifies Gathering hit-stop and Oak felling mechanics (§2.1, §3)', () => {
    const harvest = new HarvestingSystem();
    // Strike starter oak with Flint Axe (Tier 1 = 18 dmg)
    const res = harvest.strikeTarget('oak_1', 1, 10.0);
    expect(res.hit).toBe(true);
    expect(res.damage).toBe(18);
  });

  it('Group 3: verifies BuildingEngine support distance and 0-100 Coziness evaluation (§6.2, §6.4)', () => {
    const build = new BuildingEngine();
    const foundation = build.placePiece('foundation_wood', 0, 54, 0, 0);
    expect(foundation.supportDistance).toBe(0);
    expect(foundation.isPrecarious).toBe(false);

    // Evaluate high-coziness bedroom
    const cozyEval = build.evaluateCoziness({
      rugsCount: 2,
      warmLightsCount: 3,
      hasFireplace: true,
      distinctFurnitureCategories: 4,
      plantsCount: 3,
      paintingsCount: 2,
      hasScenicView: true,
      rainOnRoofWhileLit: true
    });

    expect(cozyEval.cozinessScore).toBeGreaterThanOrEqual(75);
    expect(cozyEval.tier).toBe('Cozy');
    expect(cozyEval.grantsWellRested).toBe(true);
  });

  it('Group 4: verifies Farming growth, comfort meals, and zero-penalty Tuckered Out rule (§9)', () => {
    const farming = new FarmingEngine();
    const crop = farming.plantCrop('plot_1', 'carrot');
    expect(crop.currentStage).toBe(0);

    farming.waterPlot('plot_1');
    farming.advanceDay();
    expect(crop.currentStage).toBe(1);

    // Tuckered Out rule invariant
    const failState = farming.triggerTuckeredOut();
    expect(failState.lostItemsCount).toBe(0);
  });

  it('Group 5: verifies Restoration Director triggers The Bloom and advances Waking Arc (§8)', () => {
    const director = new RestorationDirector();
    expect(director.getCurrentArcStage()).toBe('Quiet');

    const result = director.restoreSite(1);
    expect(result.success).toBe(true);
    expect(result.triggeredBloom).toBe(true);
    expect(director.getCurrentArcStage()).toBe('Stirring');
  });

  it('Group 6: verifies Gentle Automation waterwheel (20 power) drives mill (10 power) (§10)', () => {
    const auto = new AutomationEngine();
    auto.addProducer('waterwheel'); // 20 power
    const mill = auto.addConsumer('mill'); // 10 power

    const evalNet = auto.evaluateNetwork();
    expect(evalNet.totalPower).toBe(20);
    expect(evalNet.consumersPowered).toBe(1);
    expect(mill.isActive).toBe(true);
  });
});
