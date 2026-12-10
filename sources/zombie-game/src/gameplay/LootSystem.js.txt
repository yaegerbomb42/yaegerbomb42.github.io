/**
 * Context-sensitive loot generation. Rooms/container loot derives from the
 * room archetype's loot categories, scarcity, and the world seed.
 */
import { item, randomCondition, lootForRoom } from './ItemDefs.js';

export class LootSystem {
  constructor(rng) {
    this.rng = rng;
  }

  /** Generate loot items for one container in a room. */
  containerLoot(roomArchetypeKey, containerKind) {
    const spec = lootForRoom(roomArchetypeKey);
    const items = [];
    const [minRolls, maxRolls] = spec.rolls;
    const rolls = Math.floor(this.rng.range(minRolls, maxRolls + 1));
    // Some containers are empty (scarcity)
    if (this.rng.next() < spec.scarcity) return items;

    const categories = spec.categories.slice();
    for (let r = 0; r < rolls; r++) {
      if (categories.length === 0) break;
      const cat = this.rng.pick(categories);
      const table = (() => {
        // imported lazily to avoid circular import weight
        return LOOT_TABLES_BY_CAT[cat] || [];
      })();
      if (!table || table.length === 0) continue;
      const entry = this.rng.weighted(table.map(([id, w]) => ({ value: id, weight: w })));
      const qty = entry.id.startsWith('ammo_') ? this.rng.int(2, 12) : 1;
      items.push(item(entry.id, qty, randomCondition(this.rng)));
    }
    return items;
  }
}

// Circular-safe require of LOOT_TABLES
import { LOOT_TABLES } from './ItemDefs.js';
const LOOT_TABLES_BY_CAT = LOOT_TABLES;
