// EVERGROVE §11: Biome Content Bible & Color Palette Matrix
export interface BiomeDefinition {
  id: string;
  name: string;
  foliageColor: number; // Hex color for ground & leaf tint
  fogColor: number;     // Hex color for ambient atmospheric fog
  sunTint: number;      // Hex color for directional sunlight
  temperature: number;  // 0.0 (Arctic) to 1.0 (Tropical)
  moisture: number;     // 0.0 (Arid) to 1.0 (Rainforest)
  signatureFlora: string[];
  signatureFauna: string[];
  ambientAudioCue: string;
}

export const BIOMES: Record<string, BiomeDefinition> = {
  greenwood: {
    id: 'greenwood',
    name: 'Greenwood Forest',
    foliageColor: 0x2e6f3e,
    fogColor: 0xa9cbb5,
    sunTint: 0xffe9b8,
    temperature: 0.55,
    moisture: 0.65,
    signatureFlora: ['Giant Oak', 'Wood Fern', 'Foxglove'],
    signatureFauna: ['Deer', 'Fox', 'Barn Owl', 'Red Squirrel'],
    ambientAudioCue: 'canopy_wind_cello'
  },
  sunflower_meadows: {
    id: 'sunflower_meadows',
    name: 'Sunflower Meadows',
    foliageColor: 0x8db63c,
    fogColor: 0xe6e2b0,
    sunTint: 0xfff0c0,
    temperature: 0.65,
    moisture: 0.50,
    signatureFlora: ['Giant Sunflower', 'White Clover', 'Field Poppy'],
    signatureFauna: ['Cottontail Rabbit', 'Honeybee', 'Swallowtail Butterfly'],
    ambientAudioCue: 'cicadas_guitar'
  },
  pine_highlands: {
    id: 'pine_highlands',
    name: 'Pine Highlands',
    foliageColor: 0x2c5e54,
    fogColor: 0xb5ccd2,
    sunTint: 0xf2f0e6,
    temperature: 0.35,
    moisture: 0.45,
    signatureFlora: ['Balsam Pine', 'Juniper Bush', 'Highland Heather'],
    signatureFauna: ['Highland Fox', 'Red-Tailed Hawk', 'Mountain Goat'],
    ambientAudioCue: 'needle_wind_hawk'
  },
  crystal_mountains: {
    id: 'crystal_mountains',
    name: 'Crystal Mountains',
    foliageColor: 0x6f8fa0,
    fogColor: 0xc9dceb,
    sunTint: 0xe3eeff,
    temperature: 0.20,
    moisture: 0.30,
    signatureFlora: ['Everdium Crystal Cluster', 'Alpine Moss', 'Edelweiss'],
    signatureFauna: ['Wild Mountain Goat', 'Golden Eagle'],
    ambientAudioCue: 'thin_wind_crystal_resonance'
  },
  willow_wetlands: {
    id: 'willow_wetlands',
    name: 'Willow Wetlands',
    foliageColor: 0x6b8a5a,
    fogColor: 0xb9c4a8,
    sunTint: 0xf0e7c5,
    temperature: 0.60,
    moisture: 0.90,
    signatureFlora: ['Weeping Willow', 'Cattail', 'Water Lily'],
    signatureFauna: ['Bullfrog', 'Blue Heron', 'Emerald Dragonfly', 'Mallard Duck'],
    ambientAudioCue: 'frog_chorus_water_drops'
  },
  coastal_shores: {
    id: 'coastal_shores',
    name: 'Coastal Shores',
    foliageColor: 0x7fb27e,
    fogColor: 0xd8e6ea,
    sunTint: 0xfff4d6,
    temperature: 0.58,
    moisture: 0.80,
    signatureFlora: ['Dune Grass', 'Weathered Driftwood', 'Sea Thrift'],
    signatureFauna: ['Rock Crab', 'Herring Gull', 'River Otter', 'Harbor Seal'],
    ambientAudioCue: 'surf_waves_buoy'
  },
  autumn_valley: {
    id: 'autumn_valley',
    name: 'Autumn Valley',
    foliageColor: 0xd2742b,
    fogColor: 0xe8cba4,
    sunTint: 0xffd59a,
    temperature: 0.48,
    moisture: 0.55,
    signatureFlora: ['Sugar Maple', 'Bracket Fungi', 'Amber Grass'],
    signatureFauna: ['White-Tailed Deer', 'Grey Squirrel', 'Canada Goose'],
    ambientAudioCue: 'leaf_rustle_warm_cello'
  },
  deep_forest: {
    id: 'deep_forest',
    name: 'Deep Forest',
    foliageColor: 0x1f4a33,
    fogColor: 0x8fa89b,
    sunTint: 0xd8e8c8,
    temperature: 0.50,
    moisture: 0.75,
    signatureFlora: ['Ancient Heartwood', 'Bioluminescent Moss', 'Ostrich Fern'],
    signatureFauna: ['Great Horned Owl', 'Luna Moth', 'Wandering Wisps'],
    ambientAudioCue: 'deep_forest_hush'
  },
  blossom_hills: {
    id: 'blossom_hills',
    name: 'Blossom Hills',
    foliageColor: 0xf1a7c0,
    fogColor: 0xf3dce3,
    sunTint: 0xffe4ea,
    temperature: 0.62,
    moisture: 0.60,
    signatureFlora: ['Cherry Blossom', 'Plum Blossom', 'Pink Peony'],
    signatureFauna: ['Songbird', 'Bumblebee'],
    ambientAudioCue: 'wind_chimes_flute'
  },
  mushroom_hollow: {
    id: 'mushroom_hollow',
    name: 'Mushroom Hollow',
    foliageColor: 0x5b4b8a,
    fogColor: 0xb4a7d1,
    sunTint: 0xe2d4ff,
    temperature: 0.52,
    moisture: 0.88,
    signatureFlora: ['Giant Sporecap', 'Bioluminescent Glowcap', 'Spore Pod'],
    signatureFauna: ['Tree Frog', 'Moon Moth'],
    ambientAudioCue: 'glass_harmonica_bubbling'
  },
  mist_archipelago: {
    id: 'mist_archipelago',
    name: 'Mist Archipelago',
    foliageColor: 0x5e8f8a,
    fogColor: 0xced9dc,
    sunTint: 0xeaf2f4,
    temperature: 0.45,
    moisture: 0.85,
    signatureFlora: ['Giant Kelp', 'Sea Thrift', 'Saltmarsh Grass'],
    signatureFauna: ['Pelican', 'Leopard Seal', 'Silver Salmon'],
    ambientAudioCue: 'lapping_waves_buoy_bell'
  },
  sunken_grove: {
    id: 'sunken_grove',
    name: 'Sunken Grove',
    foliageColor: 0x3f7f6b,
    fogColor: 0xa3c2b8,
    sunTint: 0xe6f0d0,
    temperature: 0.60,
    moisture: 0.95,
    signatureFlora: ['Sacred Lotus', 'Submerged Oak', 'Hanging Vine'],
    signatureFauna: ['Nishikigoi Carp', 'Green Heron', 'Spring Peeper'],
    ambientAudioCue: 'deep_water_drops_reverb'
  }
};
