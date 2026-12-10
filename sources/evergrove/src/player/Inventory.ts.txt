import { ITEMS } from '../gathering/Economy';

export interface ItemStack {
  itemId: string;
  count: number;
}

export class Inventory {
  public hotbar: (ItemStack | null)[] = new Array(10).fill(null);
  public backpack: (ItemStack | null)[] = new Array(30).fill(null);

  // Give starter satchel contents per EVERGROVE §1.2
  public loadStarterSatchel(): void {
    this.addItem('axe_flint', 1);
    this.addItem('pickaxe_flint', 1);
    this.addItem('hoe_primitive', 1);
    this.addItem('watering_can', 1);
    this.addItem('seed_carrot', 8);
    this.addItem('seed_lettuce', 8);
    this.addItem('torch', 2);
  }

  public addItem(itemId: string, count: number): number {
    const itemDef = ITEMS[itemId];
    if (!itemDef) throw new Error(`Unknown item: ${itemId}`);

    let remaining = count;

    // 1. Try filling existing stacks in hotbar
    for (let i = 0; i < this.hotbar.length && remaining > 0; i++) {
      const slot = this.hotbar[i];
      if (slot && slot.itemId === itemId && slot.count < itemDef.stackLimit) {
        const canAdd = Math.min(remaining, itemDef.stackLimit - slot.count);
        slot.count += canAdd;
        remaining -= canAdd;
      }
    }

    // 2. Try filling existing stacks in backpack
    for (let i = 0; i < this.backpack.length && remaining > 0; i++) {
      const slot = this.backpack[i];
      if (slot && slot.itemId === itemId && slot.count < itemDef.stackLimit) {
        const canAdd = Math.min(remaining, itemDef.stackLimit - slot.count);
        slot.count += canAdd;
        remaining -= canAdd;
      }
    }

    // 3. Put in empty hotbar slot
    for (let i = 0; i < this.hotbar.length && remaining > 0; i++) {
      if (!this.hotbar[i]) {
        const canAdd = Math.min(remaining, itemDef.stackLimit);
        this.hotbar[i] = { itemId, count: canAdd };
        remaining -= canAdd;
      }
    }

    // 4. Put in empty backpack slot
    for (let i = 0; i < this.backpack.length && remaining > 0; i++) {
      if (!this.backpack[i]) {
        const canAdd = Math.min(remaining, itemDef.stackLimit);
        this.backpack[i] = { itemId, count: canAdd };
        remaining -= canAdd;
      }
    }

    return remaining; // 0 if all added
  }

  public countItem(itemId: string): number {
    let total = 0;
    for (const slot of this.hotbar) {
      if (slot && slot.itemId === itemId) total += slot.count;
    }
    for (const slot of this.backpack) {
      if (slot && slot.itemId === itemId) total += slot.count;
    }
    return total;
  }

  public removeItem(itemId: string, count: number): boolean {
    if (this.countItem(itemId) < count) return false;
    let needed = count;

    for (let i = 0; i < this.backpack.length && needed > 0; i++) {
      const slot = this.backpack[i];
      if (slot && slot.itemId === itemId) {
        const take = Math.min(needed, slot.count);
        slot.count -= take;
        needed -= take;
        if (slot.count === 0) this.backpack[i] = null;
      }
    }

    for (let i = 0; i < this.hotbar.length && needed > 0; i++) {
      const slot = this.hotbar[i];
      if (slot && slot.itemId === itemId) {
        const take = Math.min(needed, slot.count);
        slot.count -= take;
        needed -= take;
        if (slot.count === 0) this.hotbar[i] = null;
      }
    }

    return true;
  }
}
