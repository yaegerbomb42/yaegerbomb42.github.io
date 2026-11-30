/**
 * Minimal HUD: health/stamina bars, ammo, item, status line, death screen.
 * DOM-driven so it sits over the canvas without WebGL canvas-text overhead.
 */
export class HUD {
  constructor() {
    this.healthEl = document.getElementById('healthFill');
    this.staminaEl = document.getElementById('staminaFill');
    this.ammoEl = document.getElementById('ammoLine');
    this.itemEl = document.getElementById('itemLine');
    this.statusEl = document.getElementById('statsLine');
    this.promptEl = document.getElementById('prompt');
    this.deathEl = document.getElementById('death');
    this.deathMsgEl = document.getElementById('deathMsg');
    this.restartBtn = document.getElementById('restartBtn');
    this._onRestart = null;
  }

  setRestartHandler(fn) {
    this._onRestart = fn;
    this.restartBtn.addEventListener('click', () => {
      if (this._onRestart) this._onRestart();
    });
  }

  updateHealth(ratio) {
    if (this.healthEl) this.healthEl.style.width = `${Math.max(0, Math.min(1, ratio)) * 100}%`;
    if (ratio < 0.3) this.healthEl.style.background = '#7a1212';
    else this.healthEl.style.background = 'linear-gradient(90deg, #e43, #ff6b6b)';
  }

  updateStamina(ratio) {
    if (this.staminaEl) this.staminaEl.style.width = `${Math.max(0, Math.min(1, ratio)) * 100}%`;
    if (ratio < 0.2) this.staminaEl.style.opacity = '0.5';
    else this.staminaEl.style.opacity = '0.9';
  }

  setAmmo(current, total) {
    if (this.ammoEl) this.ammoEl.textContent = `${current} / ${total}`;
  }

  setItem(label) {
    if (this.itemEl) this.itemEl.textContent = label;
  }

  setStatus(seed, building, floor, condition) {
    if (this.statusEl) {
      this.statusEl.textContent = `PROJECT DEADZONE  |  SEED: ${seed}  |  ${building.toUpperCase()}  |  FLOOR ${floor}  |  ${condition.toUpperCase()}`;
    }
  }

  showPrompt(text, visible) {
    if (!this.promptEl) return;
    this.promptEl.textContent = text || '[E] INTERACT';
    this.promptEl.classList.toggle('visible', !!visible);
  }

  showDeath(msg = 'The infection spreads.') {
    if (this.deathEl) {
      this.deathEl.style.display = 'flex';
      if (this.deathMsgEl) this.deathMsgEl.textContent = msg;
    }
  }

  hideDeath() {
    if (this.deathEl) this.deathEl.style.display = 'none';
  }
}
