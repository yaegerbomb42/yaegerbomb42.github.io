// EVERGROVE §9: Farming, Crops, Comfort Food & The Tuckered Out Rule
export interface CropData {
  id: string;
  name: string;
  growthDays: number;
  currentStage: number; // 0 to maxStages
  maxStages: number;
  moisture: number;     // 0 to 100
  fertilityCost: number;
  yieldRange: [number, number];
}

export interface ActiveBuff {
  mealId: string;
  name: string;
  statBoost: string;
  durationRemainingMinutes: number;
}

export class FarmingEngine {
  public tilledPlots: Map<string, CropData> = new Map();
  public activeBuffs: ActiveBuff[] = [];

  public plantCrop(plotId: string, cropType: 'carrot' | 'lettuce' | 'wheat' | 'strawberry'): CropData {
    const crop: CropData = {
      id: plotId,
      name: cropType,
      growthDays: cropType === 'lettuce' ? 2 : 4,
      currentStage: 0,
      maxStages: 4,
      moisture: 60, // Freshly tilled starting moisture
      fertilityCost: 8,
      yieldRange: [2, 4]
    };
    this.tilledPlots.set(plotId, crop);
    return crop;
  }

  public waterPlot(plotId: string): void {
    const crop = this.tilledPlots.get(plotId);
    if (crop) {
      crop.moisture = 100;
    }
  }

  // Daily growth advance step
  public advanceDay(): void {
    for (const crop of this.tilledPlots.values()) {
      if (crop.moisture > 20) {
        crop.currentStage = Math.min(crop.maxStages, crop.currentStage + 1);
        crop.moisture = Math.max(0, crop.moisture - 25);
      }
    }
  }

  // Consume comfort food (§9) — Max 2 active simultaneously, zero negative effects
  public consumeMeal(mealId: 'carrot_soup' | 'hearty_stew' | 'berry_tart'): ActiveBuff {
    if (this.activeBuffs.length >= 2) {
      this.activeBuffs.shift(); // Replace oldest buff
    }

    let buff: ActiveBuff;
    switch (mealId) {
      case 'carrot_soup':
        buff = { mealId, name: 'Carrot Soup', statBoost: '+15% Stamina Regen', durationRemainingMinutes: 20 };
        break;
      case 'hearty_stew':
        buff = { mealId, name: 'Hearty Stew', statBoost: '+25 Max Stamina', durationRemainingMinutes: 20 };
        break;
      case 'berry_tart':
        buff = { mealId, name: 'Berry Tart', statBoost: '+8% Sprint Speed', durationRemainingMinutes: 20 };
        break;
    }

    this.activeBuffs.push(buff);
    return buff;
  }

  // Handles the §9 "Tuckered Out" rule: 0 HP wakes up at bed with zero lost inventory
  public triggerTuckeredOut(): { respawnLocation: string; lostItemsCount: number } {
    return {
      respawnLocation: 'Finished Cabin Bedroll',
      lostItemsCount: 0 // Invariant: Zero lost items, zero corpse runs
    };
  }
}
