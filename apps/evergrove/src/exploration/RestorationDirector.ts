// EVERGROVE §8: Lore, The 12 Restoration Sites & The Bloom
export interface RestorationSite {
  id: number;
  name: string;
  biome: string;
  challengeDescription: string;
  isRestored: boolean;
  bloomRadiusMeters: number;
}

export type WakingArcStage = 'Quiet' | 'Stirring' | 'Waking' | 'Blooming' | 'Everbloom';

export class RestorationDirector {
  public sites: RestorationSite[] = [
    { id: 1, name: 'Hearth Circle', biome: 'Sunflower Meadows', challengeDescription: 'Relight dormant hearthstone with campfire', isRestored: false, bloomRadiusMeters: 150 },
    { id: 2, name: "Wardens' Mill", biome: 'Greenwood Forest', challengeDescription: 'Rebuild waterwheel and chute', isRestored: false, bloomRadiusMeters: 150 },
    { id: 3, name: 'Observatory Stair', biome: 'Crystal Mountains', challengeDescription: 'Spiral stair on a scenic vista', isRestored: false, bloomRadiusMeters: 150 },
    { id: 4, name: 'Glasshouse', biome: 'Blossom Hills', challengeDescription: 'First glazed conservatory greenhouse', isRestored: false, bloomRadiusMeters: 150 },
    { id: 5, name: 'Seasons Shrine', biome: 'Pine Highlands', challengeDescription: 'Four stone pillars, one per season', isRestored: false, bloomRadiusMeters: 150 },
    { id: 6, name: 'Lantern Bridge', biome: 'Willow Wetlands', challengeDescription: 'Span river channel with hanging lanterns', isRestored: false, bloomRadiusMeters: 150 },
    { id: 7, name: 'Beacon Light', biome: 'Coastal Shores', challengeDescription: 'Lighthouse tower with glowing beacon lamp', isRestored: false, bloomRadiusMeters: 150 },
    { id: 8, name: 'Orchard Terraces', biome: 'Autumn Valley', challengeDescription: 'Terrace walls and 6 fruit trees', isRestored: false, bloomRadiusMeters: 150 },
    { id: 9, name: 'Spore Library', biome: 'Mushroom Hollow', challengeDescription: 'Shelves and glowcap lamps', isRestored: false, bloomRadiusMeters: 150 },
    { id: 10, name: 'Tidal Steps', biome: 'Mist Archipelago', challengeDescription: 'Stepping piers between islets', isRestored: false, bloomRadiusMeters: 150 },
    { id: 11, name: 'Drowned Gate', biome: 'Sunken Grove', challengeDescription: 'Raise stone archway above water', isRestored: false, bloomRadiusMeters: 150 },
    { id: 12, name: 'Heartwood Dais', biome: 'Deep Forest', challengeDescription: 'Ring of 12 lanterns around the great tree', isRestored: false, bloomRadiusMeters: 150 }
  ];

  // Restores a site when player achieves ≥80% matching blueprint tolerance (§8)
  public restoreSite(siteId: number): { success: boolean; triggeredBloom: boolean; currentArcStage: WakingArcStage } {
    const site = this.sites.find(s => s.id === siteId);
    if (!site || site.isRestored) {
      return { success: false, triggeredBloom: false, currentArcStage: this.getCurrentArcStage() };
    }

    site.isRestored = true;
    return {
      success: true,
      triggeredBloom: true,
      currentArcStage: this.getCurrentArcStage()
    };
  }

  // Returns the overarching Waking Arc progress (§8)
  public getCurrentArcStage(): WakingArcStage {
    const count = this.sites.filter(s => s.isRestored).length;
    if (count === 0) return 'Quiet';
    if (count <= 3) return 'Stirring';
    if (count <= 7) return 'Waking';
    if (count <= 11) return 'Blooming';
    return 'Everbloom'; // All 12 restored
  }
}
