/**
 * Loot container component attached to furniture (cabinet, counter, fridge,
 * desk drawer). Holds generated loot; open/close state; transfer items to
 * and from the player inventory.
 */
import { SeededRNG } from '../core/MathUtils.ts';
import { LootSystem } from './LootSystem.js';
import { itemDef } from './ItemDefs.js';

const CONTAINER_SLOTS = { cabinet: 8, counter: 6, fridge: 10, desk: 4 };
const CONTAINER_KINDS = new Set(['cabinet', 'counter', 'fridge', 'desk']);

export class Container {
  constructor(mesh, kind, roomKey, seed) {
    this.mesh = mesh;
    this.kind = kind;
    this.roomKey = roomKey;
    this.seed = seed;
    this.open = false;
    this.items = []; // item objects
    this.maxSlots = CONTAINER_SLOTS[kind] || 6;
    this.lootGenerated = false;
    this._rng = new SeededRNG(seed);
    this._lootSys = new LootSystem(this._rng);
  }

  isContainer() {
    return CONTAINER_KINDS.has(this.kind);
  }

  generateLoot() {
    if (this.lootGenerated) return this.items;
    this.lootGenerated = true;
    this.items = this._lootSys.containerLoot(this.roomKey, this.kind);
    return this.items;
  }

  ensureLoot() {
    if (!this.lootGenerated) this.generateLoot();
    return this.items;
  }

  toggle() {
    this.open = !this.open;
    if (this.open && !this.lootGenerated) this.generateLoot();
    return this.open;
  }

  /** Take an item from the container into the player inventory. Returns taken item or null. */
  take(itemIndex, playerInv) {
    const it = this.items[itemIndex];
    if (!it) return null;
    const def = itemDef(it.id);
    const leftover = playerInv.add(it.id, it.qty, it.condition); // amount that did NOT fit
    if (leftover >= it.qty) return null; // inventory full: nothing taken
    const took = it.qty - leftover;
    if (took >= it.qty) {
      this.items.splice(itemIndex, 1);
    } else {
      it.qty = leftover;
    }
    return { id: it.id, qty: took, label: def.label };
  }

  /** Put qty of itemId from player inventory into container. */
  put(playerInv, itemId, qty = 1) {
    if (this.items.length >= this.maxSlots) return { ok: false, reason: 'container_full' };
    const invIt = playerInv.items.find((i) => i.id === itemId);
    if (!invIt || invIt.qty < 1) return { ok: false, reason: 'not_owned' };
    const def = itemDef(itemId);
    const take = Math.min(qty, invIt.qty);
    // stack into existing stack
    if (def.stackable !== false) {
      const existing = this.items.find((i) => i.id === itemId && i.qty < def.maxStack);
      if (existing) {
        const space = def.maxStack - existing.qty;
        const t = Math.min(take, space);
        existing.qty += t;
        playerInv.remove(itemId, t);
        return { ok: true, qty: t };
      }
    }
    const moved = { ...invIt, qty: take };
    this.items.push(moved);
    playerInv.remove(itemId, take);
    return { ok: true, qty: take };
  }
}
