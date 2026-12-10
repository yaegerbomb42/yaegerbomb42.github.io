import { EventBus } from '../core/EventBus';
import { TOOL_DAMAGE_BY_TIER, SWING_CADENCE_SECONDS } from './Economy';

export interface HarvestableEntity {
  id: string;
  type: 'oak' | 'flint_rock' | 'copper_vein';
  x: number;
  y: number;
  z: number;
  currentHp: number;
  maxHp: number;
  dropItemId: string;
  dropCount: number;
}

export class HarvestingSystem {
  public harvestables: Map<string, HarvestableEntity> = new Map();
  private lastSwingTime: number = 0;

  constructor() {
    this.spawnInitialResources();
  }

  private spawnInitialResources(): void {
    // 3 starter Oaks around spawn (§1.1)
    this.addHarvestable('oak_1', 'oak', 16, 54, -18, 100, 'log_oak', 4);
    this.addHarvestable('oak_2', 'oak', -22, 54, 14, 100, 'log_oak', 4);
    this.addHarvestable('oak_3', 'oak', 28, 54, 20, 100, 'log_oak', 4);

    // Starter Flint outcrop within 60m (§1.1)
    this.addHarvestable('flint_1', 'flint_rock', -35, 54, -30, 80, 'flint', 3);
  }

  public addHarvestable(
    id: string,
    type: 'oak' | 'flint_rock' | 'copper_vein',
    x: number,
    y: number,
    z: number,
    hp: number,
    dropItemId: string,
    dropCount: number
  ): void {
    this.harvestables.set(id, {
      id,
      type,
      x,
      y,
      z,
      currentHp: hp,
      maxHp: hp,
      dropItemId,
      dropCount
    });
  }

  // Performs hit-stop swing interaction with 0.9s fixed cadence (§2.1)
  public strikeTarget(targetId: string, toolTier: number, currentTime: number): { hit: boolean; destroyed: boolean; damage: number } {
    if (currentTime - this.lastSwingTime < SWING_CADENCE_SECONDS) {
      return { hit: false, destroyed: false, damage: 0 };
    }

    const target = this.harvestables.get(targetId);
    if (!target) return { hit: false, destroyed: false, damage: 0 };

    this.lastSwingTime = currentTime;
    const damage = TOOL_DAMAGE_BY_TIER[toolTier] || 18;
    target.currentHp = Math.max(0, target.currentHp - damage);

    EventBus.emit('ResourceHit', {
      targetId,
      remainingHp: target.currentHp,
      damage,
      hitStopSeconds: 0.06 // 0.06s hit-stop feel rule (§3)
    });

    if (target.currentHp === 0) {
      this.harvestables.delete(targetId);
      EventBus.emit('ResourceFelled', {
        targetId,
        type: target.type,
        dropItemId: target.dropItemId,
        dropCount: target.dropCount,
        x: target.x,
        y: target.y,
        z: target.z
      });
      return { hit: true, destroyed: true, damage };
    }

    return { hit: true, destroyed: false, damage };
  }
}
