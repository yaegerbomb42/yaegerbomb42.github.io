// EVERGROVE §16: Save System, Chunk Deltas & Persistence
export interface WorldSaveData {
  saveVersion: number;
  worldSeed: number;
  timeOfDay: number;
  dayCount: number;
  season: string;
  playerData: {
    x: number;
    y: number;
    z: number;
    hotbar: any[];
    backpack: any[];
  };
  chunkDeltas: Record<string, any>;
  restorationSites: number[];
}

export class PersistenceManager {
  private static readonly STORAGE_KEY = 'evergrove_save_v1';

  public static saveWorld(data: WorldSaveData): boolean {
    try {
      const serialized = JSON.stringify(data);
      localStorage.setItem(this.STORAGE_KEY, serialized);
      return true;
    } catch {
      return false;
    }
  }

  public static loadWorld(): WorldSaveData | null {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as WorldSaveData;
    } catch {
      return null;
    }
  }

  public static hasSave(): boolean {
    return localStorage.getItem(this.STORAGE_KEY) !== null;
  }
}
