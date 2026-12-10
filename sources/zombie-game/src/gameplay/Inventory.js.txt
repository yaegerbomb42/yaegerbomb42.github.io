/**
 * Player inventory: slot grid + weight limit, stacking, condition tracking.
 * Emits 'change' listeners so the UI can react.
 */
import { itemDef } from './ItemDefs.js';

export class Inventory {
  constructor(slots = 24, maxWeight = 24) {
    this.slots = slots;
    this.maxWeight = maxWeight;
    this.items = []; // {slot, id, qty, condition}
    this.weaponSlot = null; // equipped weapon item id (or null)
    this._listeners = [];
  }

  onChange(fn) { this._listeners.push(fn); }
  _emit() { this._listeners.forEach((fn) => fn()); }

  totalWeight() {
    return this.items.reduce((s, it) => {
      const d = itemDef(it.id);
      return s + d.weight * it.qty;
    }, 0);
  }

  totalItems() {
    return this.items.reduce((s, it) => s + it.qty, 0);
  }

  findSlot(id) {
    return this.items.find((it) => it.id === id && it.stackable !== false && it.qty < itemDef(it.id).maxStack);
  }

  count(id) {
    const it = this.items.find((i) => i.id === id);
    return it ? it.qty : 0;
  }

  canAdd(id, qty = 1) {
    const d = itemDef(id);
    const stack = this.findSlot(id);
    const needSlots = stack ? 0 : 1;
    if (this.items.length + needSlots > this.slots) return { ok: false, reason: 'inventory_full' };
    const w = this.totalWeight() + d.weight * qty;
    if (w > this.maxWeight) return { ok: false, reason: 'overweight' };
    return { ok: true };
  }

  add(id, qty = 1, condition = 'used') {
    const d = itemDef(id);
    let remaining = qty;
    // fill existing stack
    const stack = this.findSlot(id);
    if (stack) {
      const space = d.maxStack - stack.qty;
      const take = Math.min(remaining, space);
      stack.qty += take;
      remaining -= take;
    }
    // new stacks
    while (remaining > 0) {
      const res = this.canAdd(id, 1);
      if (!res.ok) break;
      this.items.push({ slot: this.items.length, id, qty: Math.min(remaining, d.maxStack), condition });
      remaining -= this.items[this.items.length - 1].qty;
    }
    this._emit();
    return remaining; // leftover that didn't fit
  }

  remove(id, qty = 1) {
    const it = this.items.find((i) => i.id === id);
    if (!it) return 0;
    const take = Math.min(qty, it.qty);
    it.qty -= take;
    if (it.qty <= 0) {
      this.items = this.items.filter((i) => i !== it);
    }
    if (this.weaponSlot === id && this.count(id) === 0) this.weaponSlot = null;
    this._emit();
    return take;
  }

  equip(id) {
    if (!this.items.some((i) => i.id === id)) return false;
    this.weaponSlot = id;
    this._emit();
    return true;
  }

  unequip() {
    const prev = this.weaponSlot;
    this.weaponSlot = null;
    this._emit();
    return prev;
  }

  drop(id, qty = 1) {
    return this.remove(id, qty);
  }

  forEach(fn) { this.items.forEach(fn); }
}
