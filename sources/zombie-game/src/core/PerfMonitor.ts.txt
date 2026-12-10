/**
 * Simple FPS / frame-time / memory monitor written to the debug overlay.
 */
interface PerformanceMemory {
  usedJSHeapSize: number;
  jsHeapSizeLimit: number;
}

interface PerformanceWithMemory extends Performance {
  memory?: PerformanceMemory;
}

export class PerfMonitor {
  public readonly el: HTMLElement;
  private _last: number;
  private _frames: number;
  private _fps: number;
  private _frameTime: number;

  constructor(el: HTMLElement) {
    this.el = el;
    this._last = performance.now();
    this._frames = 0;
    this._fps = 0;
    this._frameTime = 0;
  }

  tick(): number {
    const now = performance.now();
    this._frames++;
    if (now - this._last >= 1000) {
      this._fps = this._frames;
      this._frames = 0;
      this._last = now;
    }
    this._frameTime = now - this._last;
    return this._frameTime;
  }

  frame(dt: number): void {
    this._frameTime = dt * 1000;
  }

  toString(): string {
    const perf = performance as PerformanceWithMemory;
    const mem = perf.memory
      ? `MEM: ${((perf.memory.usedJSHeapSize / 1048576) | 0)}MB / ${((perf.memory.jsHeapSizeLimit / 1048576) | 0)}MB`
      : 'MEM: n/a';
    return `FPS: ${this._fps} | FRAME: ${this._frameTime.toFixed(1)}ms | ${mem}`;
  }
}