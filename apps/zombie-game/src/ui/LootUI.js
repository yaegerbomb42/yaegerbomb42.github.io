/**
 * Loot UI: shown when a container (cabinet/counter/fridge) is open.
 * Two panels: container loot vs player inventory; click to transfer.
 */
import { itemDef } from '../gameplay/ItemDefs.js';

export class LootUI {
  constructor(player, engine) {
    this.player = player;
    this.engine = engine;
    this.container = null;

    this.el = document.createElement('div');
    Object.assign(this.el.style, {
      position: 'fixed', inset: 0, background: 'rgba(6, 5, 6, 0.9)',
      display: 'none', flexDirection: 'column', alignItems: 'center',
      paddingTop: '34px', color: '#e8e8f0', fontFamily: 'ui-monospace, monospace',
      zIndex: 70, pointerEvents: 'none',
    });
    document.body.appendChild(this.el);

    this._title = document.createElement('div');
    this._title.style.marginBottom = '14px';
    this._title.style.fontSize = '1.2rem';
    this._title.style.letterSpacing = '0.18em';
    this.el.appendChild(this._title);

    this._panels = document.createElement('div');
    this._panels.style.display = 'flex';
    this._panels.style.gap = '30px';
    this._panels.style.maxWidth = '900px';
    this._panels.style.pointerEvents = 'auto';
    this.el.appendChild(this._panels);

    this._left = this._panel('CONTAINER');
    this._right = this._panel('INVENTORY');
    this._panels.appendChild(this._left);
    this._panels.appendChild(this._right);

    this._hint = document.createElement('div');
    this._hint.style.marginTop = '18px';
    this._hint.style.fontSize = '0.8rem';
    this._hint.style.color = '#888';
    this._hint.textContent = 'click to transfer  •  E or ESC close  •  weight limit applies';
    this.el.appendChild(this._hint);

    this._bound = this._onKey.bind(this);
    window.addEventListener('keydown', this._bound);
  }

  _panel(label) {
    const wrap = document.createElement('div');
    wrap.style.display = 'flex';
    wrap.style.flexDirection = 'column';
    wrap.style.alignItems = 'center';
    wrap.style.pointerEvents = 'auto';
    const t = document.createElement('div');
    t.textContent = label;
    t.style.marginBottom = '10px';
    t.style.fontSize = '0.8rem';
    t.style.color = '#ffd46a';
    t.style.letterSpacing = '0.1em';
    wrap.appendChild(t);
    const list = document.createElement('div');
    list.style.display = 'grid';
    list.style.gridTemplateColumns = 'repeat(4, 110px)';
    list.style.gap = '10px';
    list.style.pointerEvents = 'auto';
    wrap.appendChild(list);
    return { wrap, list, label };
  }

  setContainer(container) {
    this.container = container;
    container.ensureLoot();
    this.render();
  }

  get visible() { return this.el.style.display !== 'none'; }
  show() { this.el.style.display = 'flex'; document.exitPointerLock(); this.render(); }
  hide() {
    this.el.style.display = 'none';
    this.container = null;
  }

  _onKey(e) {
    if (e.code === 'Escape' || e.code === 'KeyE') {
      e.preventDefault();
      this.hide();
    }
  }

  render() {
    this._title.textContent = this.container ? `SEARCHING — ${this.container.kind.toUpperCase()}` : 'LOOT';
    const inv = this.player.inventory;
    this._renderList(this._left.list, this.container ? this.container.items : [], (it) => {
      const r = this.container.take(this.container.items.indexOf(it), inv);
      if (r) { this.engine.ui.showPrompt(`TOOK ${r.label.toUpperCase()}`, true); setTimeout(() => this.engine.ui.showPrompt('', false), 700); }
      this.render();
    }, true);
    this._renderList(this._right.list, inv.items, (it) => {
      const r = this.container.put(inv, it.id, 1);
      if (r.ok) { this.engine.ui.showPrompt('STASHED', true); setTimeout(() => this.engine.ui.showPrompt('', false), 700); }
      this.render();
    });
  }

  _renderList(list, items, onClick, showQty) {
    list.innerHTML = '';
    items.forEach((it) => {
      const def = itemDef(it.id);
      const card = document.createElement('div');
      Object.assign(card.style, {
        width: '110px', height: '132px', border: '1px solid #444',
        background: '#1a181c', color: '#e8e8f0', display: 'flex',
        flexDirection: 'column', alignItems: 'center', padding: '8px',
        pointerEvents: 'auto', cursor: 'pointer', boxSizing: 'border-box',
      });
      card.onclick = () => onClick(it);
      const stack = def.stackable && it.qty > 1 ? ` ×${it.qty}` : '';
      card.innerHTML = `
        <div style="font-size:1.5rem; margin-bottom:6px">${this._icon(def)}</div>
        <div style="font-weight:700; font-size:0.72rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; text-align:center">${def.label}</div>
        <div style="font-size:0.62rem; color:#ffb3b3; margin-top:4px; text-align:center">${it.condition}${stack}</div>
        <div style="font-size:0.6rem; color:#666; margin-top:2px; text-align:center">${(def.weight * it.qty).toFixed(1)} kg</div>
      `;
      list.appendChild(card);
    });
    if (items.length === 0) {
      list.innerHTML = '<div style="grid-column:1/-1; color:#666; font-size:0.75rem">Empty.</div>';
    }
  }

  _icon(def) {
    const map = { weapon: '🔫', melee: '🔪', medical: '🩹', food: '🥫', ammo: '🔘', tool: '🔦', misc: '📦', security: '🦺' };
    return map[def.category] || '📦';
  }

  destroy() {
    window.removeEventListener('keydown', this._bound);
    if (this.el.parentNode) this.el.parentNode.removeChild(this.el);
  }
}
