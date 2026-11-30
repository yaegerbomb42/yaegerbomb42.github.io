/**
 * Inventory UI: DOM grid overlay. TAB toggles. Shows equipped weapon,
 * stacked ammo/consumables, and lets the player equip/use/drop items.
 */
import { itemDef } from '../gameplay/ItemDefs.js';

export class InventoryUI {
  constructor(player, engine) {
    this.player = player;
    this.engine = engine;
    this.el = document.createElement('div');
    this.el.id = 'inventory-ui';
    Object.assign(this.el.style, {
      position: 'fixed', inset: 0, background: 'rgba(8, 6, 7, 0.85)',
      display: 'none', flexDirection: 'column', alignItems: 'center',
      paddingTop: '40px', color: '#e8e8f0', fontFamily: 'ui-monospace, monospace',
      zIndex: 60, pointerEvents: 'none',
    });
    document.body.appendChild(this.el);

    this._title = document.createElement('div');
    this._title.style.marginBottom = '16px';
    this._title.style.fontSize = '1.25rem';
    this._title.style.letterSpacing = '0.2em';
    this._title.textContent = 'INVENTORY';
    this.el.appendChild(this._title);

    this._weight = document.createElement('div');
    this._weight.style.marginBottom = '16px';
    this._weight.style.fontSize = '0.85rem';
    this._weight.style.color = '#aaaaaa';
    this.el.appendChild(this._weight);

    this._grid = document.createElement('div');
    this._grid.style.display = 'grid';
    this._grid.style.gridTemplateColumns = 'repeat(6, 96px)';
    this._grid.style.gap = '12px';
    this._grid.style.maxWidth = '700px';
    this._grid.style.pointerEvents = 'auto';
    this.el.appendChild(this._grid);

    this._hint = document.createElement('div');
    this._hint.style.marginTop = '22px';
    this._hint.style.fontSize = '0.8rem';
    this._hint.style.color = '#888';
    this._hint.textContent = 'TAB close  •  click to equip/use  •  drag-weight shown';
    this.el.appendChild(this._hint);

    this._bound = this._onKey.bind(this);
    window.addEventListener('keydown', this._bound);
  }

  _onKey(e) {
    if (e.code === 'Tab') {
      e.preventDefault();
      this.toggle();
    }
    if (this.visible && e.code === 'Escape') this.hide();
    if (e.code === 'Digit1') this.player.inventory.equip && this._quickEquip(0);
    if (e.code === 'Digit2') this.player.inventory.equip && this._quickEquip(1);
    if (e.code === 'Digit3') this.player.inventory.equip && this._quickEquip(2);
  }

  _quickEquip(index) {
    const weapons = this.player.inventory.items.filter((i) => itemDef(i.id).category === 'weapon' || itemDef(i.id).category === 'melee');
    const w = weapons[index];
    if (w) {
      this.player.inventory.equip(w.id);
      this.engine.player._selectWeapon(w.id);
      this.render();
    }
  }

  get visible() { return this.el.style.display !== 'none'; }

  toggle() { this.visible ? this.hide() : this.show(); }
  show() { this.el.style.display = 'flex'; document.exitPointerLock(); this.render(); }
  hide() { this.el.style.display = 'none'; }

  render() {
    const inv = this.player.inventory;
    this._weight.textContent = `WEIGHT ${inv.totalWeight().toFixed(1)}/${inv.maxWeight} kg   SLOTS ${inv.items.length}/${inv.slots}`;
    const equipped = inv.weaponSlot;
    this._grid.innerHTML = '';
    inv.forEach((it) => {
      const def = itemDef(it.id);
      const card = document.createElement('div');
      Object.assign(card.style, {
        width: '96px', height: '120px', border: '1px solid #444',
        background: equipped === it.id ? '#3a2a2a' : '#1a181c',
        color: '#e8e8f0', display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '8px', pointerEvents: 'auto', cursor: 'pointer',
        boxSizing: 'border-box', fontSize: '0.75rem', lineHeight: '1.25',
      });
      card.title = `${def.label}\n${it.condition}  qty ${it.qty}`;
      card.onclick = () => this._use(it);
      const stack = def.stackable && it.qty > 1 ? ` ×${it.qty}` : '';
      card.innerHTML = `
        <div style="font-size:1.6rem; margin-bottom:6px">${this._icon(def)}</div>
        <div style="font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis">${def.label}</div>
        <div style="font-size:0.65rem; color:#ffb3b3; margin-top:4px">${it.condition}${stack}</div>
        <div style="font-size:0.6rem; color:#666; margin-top:2px">${def.category}</div>
        ${equipped === it.id ? '<div style="margin-top:6px; color:#ffd46a; font-size:0.65rem">EQUIPPED</div>' : ''}
      `;
      this._grid.appendChild(card);
    });
    if (inv.items.length === 0) {
      this._grid.innerHTML = '<div style="grid-column:1/-1; color:#666">Empty.</div>';
    }
  }

  _icon(def) {
    const map = { weapon: '🔫', melee: '🔪', medical: '🩹', food: '🥫', ammo: '🔘', tool: '🔦', misc: '📦', security: '🦺' };
    return map[def.category] || '📦';
  }

  _use(it) {
    const def = itemDef(it.id);
    const p = this.player;
    if (def.category === 'weapon' || def.category === 'melee') {
      p.inventory.equip(it.id);
      p._selectWeapon(it.id);
    } else if (def.category === 'medical' && p.health < p.maxHealth) {
      const healed = Math.min(def.heal, p.maxHealth - p.health);
      p.heal(healed);
      p.inventory.remove(it.id, 1);
    } else if (def.category === 'food') {
      p.inventory.remove(it.id, 1);
    }
    this.render();
  }

  destroy() {
    window.removeEventListener('keydown', this._bound);
    if (this.el.parentNode) this.el.parentNode.removeChild(this.el);
  }
}
