/**
 * Item definitions and loot tables. Data-driven: designers can add items
 * here without code changes. Conditions: pristine/used/dirty/damaged.
 */
export const ITEM_CONDITIONS = ['pristine', 'used', 'dirty', 'damaged'];

export const ITEM_DEFS = {
  // ---- AMMMO ----
  ammo_9mm: { id: 'ammo_9mm', label: '9mm Ammo', category: 'ammo', stackable: true, maxStack: 60, weight: 0.02, value: 1 },
  ammo_556: { id: 'ammo_556', label: '5.56mm Ammo', category: 'ammo', stackable: true, maxStack: 60, weight: 0.03, value: 1 },
  ammo_12g: { id: 'ammo_12g', label: '12 Gauge Shells', category: 'ammo', stackable: true, maxStack: 30, weight: 0.06, value: 1 },

  // ---- WEAPONS ----
  pistol_9mm: {
    id: 'pistol_9mm', label: '9mm Pistol', category: 'weapon', stackable: false, weight: 1.1, value: 4,
    ammoType: '9mm', magSize: 7, damage: 24, range: 25, fireRate: 0.32, spread: 0.012, recoil: 0.9,
    headshotMultiplier: 2.0, reloadTime: 2.2,
  },
  shotgun_12g: {
    id: 'shotgun_12g', label: 'Pump Shotgun', category: 'weapon', stackable: false, weight: 3.6, value: 6,
    ammoType: '12g', magSize: 6, damage: 14, range: 12, fireRate: 0.7, spread: 0.18, recoil: 1.6,
    pellets: 8, headshotMultiplier: 1.6, reloadTime: 2.6,
  },
  rifle_556: {
    id: 'rifle_556', label: 'Assault Rifle', category: 'weapon', stackable: false, weight: 3.9, value: 9,
    ammoType: '556', magSize: 30, damage: 19, range: 40, fireRate: 0.1, spread: 0.02, recoil: 0.6,
    headshotMultiplier: 1.8, reloadTime: 2.8,
  },
  crowbar: {
    id: 'crowbar', label: 'Crowbar', category: 'melee', stackable: false, weight: 2.2, value: 2,
    damage: 40, range: 1.9, fireRate: 0.6, spread: 0.0, recoil: 0.0,
  },
  knife: {
    id: 'knife', label: 'Knife', category: 'melee', stackable: false, weight: 0.4, value: 1,
    damage: 28, range: 1.4, fireRate: 0.5, spread: 0.0, recoil: 0.0,
  },

  // ---- MEDICAL ----
  bandage: { id: 'bandage', label: 'Bandage', category: 'medical', stackable: true, maxStack: 10, weight: 0.1, value: 1, heal: 15, useTime: 1.2 },
  medkit: { id: 'medkit', label: 'First Aid Kit', category: 'medical', stackable: true, maxStack: 5, weight: 0.7, value: 3, heal: 60, useTime: 3.0 },
  painkillers: { id: 'painkillers', label: 'Painkillers', category: 'medical', stackable: true, maxStack: 10, weight: 0.1, value: 1, heal: 25, useTime: 1.5 },

  // ---- FOOD / WATER ----
  food_can: { id: 'food_can', label: 'Canned Food', category: 'food', stackable: true, maxStack: 10, weight: 0.4, value: 1, hunger: 20, useTime: 1.5 },
  water_bottle: { id: 'water_bottle', label: 'Water Bottle', category: 'food', stackable: true, maxStack: 6, weight: 0.5, value: 1, thirst: 25, useTime: 1.2 },

  // ---- TOOLS / MISC ----
  flashlight: { id: 'flashlight', label: 'Flashlight', category: 'tool', stackable: false, weight: 0.3, value: 1 },
  batteries: { id: 'batteries', label: 'Batteries', category: 'tool', stackable: true, maxStack: 8, weight: 0.1, value: 1 },
  keys: { id: 'keys', label: 'Keys', category: 'misc', stackable: false, weight: 0.05, value: 0 },
  radio: { id: 'radio', label: 'Emergency Radio', category: 'misc', stackable: false, weight: 0.5, value: 2 },
  crowbar_tool: { id: 'crowbar', label: 'Crowbar', category: 'tool', stackable: false, weight: 2.2, value: 2 },

  // ---- SECURITY ----
  protective_vest: { id: 'protective_vest', label: 'Protective Vest', category: 'security', stackable: false, weight: 2.5, value: 5 },
};

export function itemDef(id) {
  return ITEM_DEFS[id];
}

export function item(id, qty = 1, condition = 'used') {
  const def = ITEM_DEFS[id];
  if (!def) throw new Error(`Unknown item id: ${id}`);
  return { id, qty: Math.max(1, Math.floor(qty)), condition, defId: id, stackable: !!def.stackable };
}

/** Condition multiplier on value/condition visual (0..1) */
export function conditionQuality(condition) {
  const m = { pristine: 1.0, used: 0.85, dirty: 0.7, damaged: 0.5 };
  return m[condition] ?? 0.7;
}

/** Random worn condition for scavenged loot */
export function randomCondition(rng) {
  const roll = rng.next();
  if (roll < 0.25) return 'pristine';
  if (roll < 0.55) return 'used';
  if (roll < 0.8) return 'dirty';
  return 'damaged';
}

/** Loot tables: category -> [[itemId, weight], ...] */
export const LOOT_TABLES = {
  food: [
    ['food_can', 4], ['water_bottle', 3], ['food_can', 2],
  ],
  medical: [
    ['bandage', 5], ['painkillers', 3], ['medkit', 1],
  ],
  tools: [
    ['flashlight', 2], ['batteries', 3], ['keys', 1],
  ],
  misc: [
    ['radio', 1], ['keys', 2], ['batteries', 1],
  ],
  security: [
    ['protective_vest', 1],
  ],
  weapons: [
    ['crowbar', 4], ['pistol_9mm', 1],
  ],
  ammo: [
    ['ammo_9mm', 6], ['ammo_556', 1], ['ammo_12g', 2],
  ],
  personal: [
    ['radio', 1], ['keys', 1], ['medkit', 1],
  ],
};

export const CONTAINER_LOOT = {
  // roomArchetypeKey -> {categories: [...], rolls: [min,max], scarcity: 0..1 (lower = less loot)}
  living: { categories: ['misc', 'food'], rolls: [1, 3], scarcity: 0.55 },
  bedroom: { categories: ['personal', 'misc', 'medical'], rolls: [1, 4], scarcity: 0.5 },
  kitchen: { categories: ['food', 'tools'], rolls: [2, 5], scarcity: 0.45 },
  bathroom: { categories: ['medical', 'misc'], rolls: [0, 2], scarcity: 0.7 },
  office: { categories: ['misc', 'tools'], rolls: [1, 3], scarcity: 0.6 },
  conference: { categories: ['misc'], rolls: [0, 2], scarcity: 0.7 },
  reception: { categories: ['misc', 'security'], rolls: [1, 3], scarcity: 0.5 },
  patient: { categories: ['medical', 'personal'], rolls: [1, 4], scarcity: 0.4 },
  operating: { categories: ['medical', 'security'], rolls: [1, 3], scarcity: 0.3 },
  nursery: { categories: ['medical', 'misc'], rolls: [1, 3], scarcity: 0.45 },
  storage: { categories: ['tools', 'misc', 'food', 'weapons', 'ammo'], rolls: [2, 6], scarcity: 0.4 },
  stairwell: { categories: [], rolls: [0, 0], scarcity: 1 },
};

export function lootForRoom(roomArchetypeKey) {
  return CONTAINER_LOOT[roomArchetypeKey] || { categories: ['misc'], rolls: [0, 1], scarcity: 0.8 };
}
