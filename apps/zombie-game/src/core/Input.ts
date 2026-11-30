/**
 * Input handling: keyboard state + pointer-lock mouse look.
 */
export interface InputState {
  keys: Record<string, boolean>;
  mouse: {
    dx: number;
    dy: number;
    locked: boolean;
  };
}

export class Input {
  public readonly canvas: HTMLCanvasElement;
  public readonly keys: Record<string, boolean> = {};
  public readonly mouse = { dx: 0, dy: 0, locked: false };

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;

    window.addEventListener('keydown', this._onKeyDown.bind(this));
    window.addEventListener('keyup', this._onKeyUp.bind(this));
    window.addEventListener('mousemove', this._onMouseMove.bind(this));
    this.canvas.addEventListener('click', this._onClick.bind(this));
  }

  private _onKeyDown(e: KeyboardEvent): void {
    this.keys[e.code] = true;
  }

  private _onKeyUp(e: KeyboardEvent): void {
    this.keys[e.code] = false;
  }

  private _onMouseMove(e: MouseEvent): void {
    if (this.mouse.locked) {
      this.mouse.dx += e.movementX;
      this.mouse.dy += e.movementY;
    }
  }

  private _onClick(): void {
    this.canvas.requestPointerLock().catch(() => {
      console.warn('Pointer lock failed - click the canvas to focus.');
    });
  }

  /** Consume and reset mouse delta since last frame. */
  consumeMouseDelta(): { dx: number; dy: number } {
    const d = { dx: this.mouse.dx, dy: this.mouse.dy };
    this.mouse.dx = 0;
    this.mouse.dy = 0;
    return d;
  }

  /** Returns true once per key press (edge-triggered). */
  consumeJust(code: string): boolean {
    if (this.keys[code]) {
      this.keys[code] = false;
      return true;
    }
    return false;
  }

  isPressed(code: string): boolean {
    return !!this.keys[code];
  }

  isAnyPressed(codes: string[]): boolean {
    return codes.some(c => this.keys[c]);
  }

  destroy(): void {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('mousemove', this._onMouseMove);
    this.canvas.removeEventListener('click', this._onClick);
  }
}