/**
 * Debug overlay: F1 toggle. Shows perf stats, generation info (seed,
 * archetype, floors, rooms, doors, zombies), and toggles debug rendering
 * (nav grid, collision bounds) when systems expose them.
 */
export class DebugOverlay {
  constructor(engine, world, player, zombieManager) {
    this.engine = engine;
    this.world = world;
    this.player = player;
    this.zombieManager = zombieManager;
    this.visible = false;

    this.el = document.createElement('div');
    Object.assign(this.el.style, {
      position: 'fixed', left: '10px', top: '10px', width: '330px',
      background: 'rgba(8, 6, 7, 0.75)', color: '#0f0', fontFamily: 'ui-monospace, monospace',
      fontSize: '0.72rem', lineHeight: '1.5', padding: '10px', borderRadius: '6px',
      border: '1px solid #333', display: 'none', pointerEvents: 'none', zIndex: 90,
      textShadow: '0 0 6px #000',
    });
    document.body.appendChild(this.el);

    this._bound = this._onKey.bind(this);
    window.addEventListener('keydown', this._bound);
  }

  _onKey(e) {
    if (e.code === 'F1') {
      e.preventDefault();
      this.setVisible(!this.visible);
    }
  }

  setVisible(v) { this.visible = v; this.el.style.display = v ? 'block' : 'none'; }

  update() {
    if (!this.visible) return;
    const p = this.player;
    const w = this.world;
    const zm = this.zombieManager;
    const active = zm ? zm.zombies.filter((z) => !z.dead).length : 0;
    const lines = [
      `PROJECT DEADZONE — DEBUG`,
      `SEED: ${w.seed || '—'}  |  ${(w.archetypeId || '—').toUpperCase()}  |  COND: ${(w.condition || '—')}`,
      `FLOOR: ${(w.currentFloor + 1)}/${(w.plan ? w.plan.floorCount : 0)}  POS: ${p.body.position.x.toFixed(1)},${p.body.position.z.toFixed(1)}`,
      `ROOMS: ${w.plan ? w.plan.floors.reduce((s, f) => s + f.grid.rooms.size, 0) : 0}  DOORS: ${w.doors ? w.doors.length : 0}`,
      `ZOMBIES: ${active} / ${zm ? zm.zombies.length : 0}  SOUNDS: ${zm ? zm.soundEvents.length : 0}`,
      `PLAYER HP: ${Math.round(p.health)}  STAM: ${Math.round(p.stamina)}`,
      `BODIES: ${w.physics ? w.physics.bodies.length : 0}`,
      '',
      this.engine.perf ? this.engine.perf.toString() : 'perf n/a',
      '',
      'F1 toggle debug  •  TAB inventory  •  ESC pause',
    ];
    this.el.textContent = lines.join('\n');
  }

  destroy() {
    window.removeEventListener('keydown', this._bound);
    if (this.el.parentNode) this.el.parentNode.removeChild(this.el);
  }
}
