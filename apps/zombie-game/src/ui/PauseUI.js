/**
 * Pause menu: resume, save, load, restart, settings stub.
 */
export class PauseUI {
  constructor(player, engine, world, saveSystem, zombieManager, onRestart) {
    this.player = player;
    this.engine = engine;
    this.world = world;
    this.saveSystem = saveSystem;
    this.zombieManager = zombieManager;
    this.onRestart = onRestart;

    this.el = document.createElement('div');
    Object.assign(this.el.style, {
      position: 'fixed', inset: 0, background: 'rgba(4, 3, 4, 0.8)',
      display: 'none', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', color: '#e8e8f0',
      fontFamily: 'ui-monospace, monospace', zIndex: 80, pointerEvents: 'auto',
    });
    document.body.appendChild(this.el);

    this._title = document.createElement('div');
    this._title.textContent = 'PAUSED';
    this._title.style.fontSize = '2rem';
    this._title.style.letterSpacing = '0.3em';
    this._title.style.marginBottom = '30px';
    this._title.style.color = '#ffd46a';
    this.el.appendChild(this._title);

    this._msg = document.createElement('div');
    this._msg.style.marginBottom = '22px';
    this._msg.style.fontSize = '0.85rem';
    this._msg.style.color = '#aaa';
    this.el.appendChild(this._msg);

    this._list = document.createElement('div');
    this._list.style.display = 'flex';
    this._list.style.flexDirection = 'column';
    this._list.style.alignItems = 'center';
    this.el.appendChild(this._list);

    this._btn('RESUME', () => this.hide());
    this._btn('SAVE GAME', () => this._doSave('slot1'));
    this._btn('LOAD GAME', () => this._doLoad('slot1'));
    this._btn('RESTART BUILDING', () => { this.hide(); this.onRestart(); });
    this._btn('QUIT TO DESKTOP', () => {
      if (confirm('Quit Project Deadzone?')) window.close();
    });

    this._bound = this._onKey.bind(this);
    window.addEventListener('keydown', this._bound);
  }

  _btn(label, onClick) {
    const b = document.createElement('button');
    b.textContent = label;
    Object.assign(b.style, {
      margin: '8px 0', padding: '10px 26px', fontSize: '1rem',
      fontFamily: 'inherit', letterSpacing: '0.15em',
      background: '#1a181c', color: '#e8e8f0', border: '1px solid #555',
      borderRadius: '4px', cursor: 'pointer', minWidth: '220px',
    });
    b.onclick = onClick;
    this._list.appendChild(b);
    return b;
  }

  _doSave(slot) {
    const save = this.saveSystem.save(slot);
    this._flash(`Saved (${this.world.archetypeId}, floor ${this.world.currentFloor + 1})`);
  }

  _doLoad(slot) {
    const save = this.saveSystem.load(slot);
    if (!save) { this._flash('No save found.'); return; }
    this.hide();
    this.saveSystem.apply(save, this.player);
    // regenerate building to match save seed
    this.world.generate(save.seed, save.archetypeId, this.world.plan.floorCount, save.condition);
    this.saveSystem.apply(save, this.player); // re-apply after regen (doors/containers)
    this.player.body.position.set(save.player.x, 0.6, save.player.z);
    this.world.streamer.setCurrent(this.world.currentFloor);
    this.engine.camera.position.set(save.player.x, 1.65, save.player.z);
    this._flash('Loaded.');
  }

  _flash(text) {
    this._msg.textContent = text;
    setTimeout(() => { if (this._msg) this._msg.textContent = ''; }, 1500);
  }

  get visible() { return this.el.style.display !== 'none'; }
  show() { this.el.style.display = 'flex'; document.exitPointerLock(); }
  hide() { this.el.style.display = 'none'; }

  _onKey(e) {
    if (e.code === 'Escape') {
      e.preventDefault();
      this.visible ? this.hide() : this.show();
    }
  }

  destroy() {
    window.removeEventListener('keydown', this._bound);
    if (this.el.parentNode) this.el.parentNode.removeChild(this.el);
  }
}
