// Economy numbers and tool definitions per EVERGROVE §2
export interface ItemDefinition {
  id: string;
  name: string;
  category: 'tool' | 'material' | 'seed' | 'food' | 'building' | 'light';
  stackLimit: number;
  tier?: number;
  description: string;
}

export const ITEMS: Record<string, ItemDefinition> = {
  axe_flint: {
    id: 'axe_flint',
    name: 'Flint Axe',
    category: 'tool',
    stackLimit: 1,
    tier: 1,
    description: 'A primitive hand axe lashed with fiber.'
  },
  pickaxe_flint: {
    id: 'pickaxe_flint',
    name: 'Flint Pickaxe',
    category: 'tool',
    stackLimit: 1,
    tier: 1,
    description: 'Chipped stone pick for dislodging surface flint and stone.'
  },
  hoe_primitive: {
    id: 'hoe_primitive',
    name: 'Simple Hoe',
    category: 'tool',
    stackLimit: 1,
    tier: 1,
    description: 'For tilling rich soil plots.'
  },
  watering_can: {
    id: 'watering_can',
    name: 'Battered Watering Can',
    category: 'tool',
    stackLimit: 1,
    tier: 1,
    description: 'Holds refreshing water for crops.'
  },
  hammer_building: {
    id: 'hammer_building',
    name: 'Building Hammer',
    category: 'tool',
    stackLimit: 1,
    tier: 1,
    description: 'Allows placing foundations, walls, and roofs.'
  },
  log_oak: {
    id: 'log_oak',
    name: 'Oak Log',
    category: 'material',
    stackLimit: 200,
    tier: 1,
    description: 'Heavy and fragrant. Mills into 4 planks.'
  },
  plank: {
    id: 'plank',
    name: 'Wood Plank',
    category: 'material',
    stackLimit: 500,
    tier: 1,
    description: 'The backbone of your first home.'
  },
  fiber: {
    id: 'fiber',
    name: 'Plant Fiber',
    category: 'material',
    stackLimit: 200,
    tier: 1,
    description: 'Spun into rope or woven into a cozy bedroll.'
  },
  rope: {
    id: 'rope',
    name: 'Twined Rope',
    category: 'material',
    stackLimit: 100,
    tier: 1,
    description: 'Strong lashing for primitive carpentry.'
  },
  seed_carrot: {
    id: 'seed_carrot',
    name: 'Carrot Seeds',
    category: 'seed',
    stackLimit: 100,
    description: 'Crisp root vegetable. Loved by rabbits.'
  },
  seed_lettuce: {
    id: 'seed_lettuce',
    name: 'Lettuce Seeds',
    category: 'seed',
    stackLimit: 100,
    description: 'Fast-growing tender greens.'
  },
  torch: {
    id: 'torch',
    name: 'Camp Torch',
    category: 'light',
    stackLimit: 20,
    description: 'Warm, flickering glow.'
  }
};

// Tool damage by tier (§2.1)
export const TOOL_DAMAGE_BY_TIER: Record<number, number> = {
  1: 18, // Flint (6 hits to fell 100 HP Oak)
  2: 29, // Copper (4 hits)
  3: 41, // Iron
  4: 54, // Steel
  5: 72  // Everdium
};

export const SWING_CADENCE_SECONDS = 0.9;
