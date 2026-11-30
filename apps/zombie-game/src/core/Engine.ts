import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { Input } from './Input.ts';
import { PerfMonitor } from './PerfMonitor.ts';
import { DEG2RAD } from './MathUtils.ts';

export interface EngineOptions {
  canvasId?: string;
  width?: number;
  height?: number;
  pixelRatio?: number;
  enableBloom?: boolean;
}

export interface System {
  update(dt: number): void;
}

export interface Renderable {
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
}

/**
 * Core engine: Three.js renderer, camera, input, game loop, and system registry.
 * Systems registered via addSystem() receive update(dt) each frame.
 */
export class Engine {
  public readonly canvas: HTMLCanvasElement;
  public readonly renderer: THREE.WebGLRenderer;
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly input: Input;
  public readonly perf: PerfMonitor;

  private composer: EffectComposer | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private systems: System[] = [];
  private renderables: Renderable[] = [];
  private lastTime: number = 0;
  private running: boolean = false;
  private animationId: number | null = null;
  private readonly _onResize: () => void;

  constructor(options: EngineOptions = {}) {
    const {
      canvasId = 'game-canvas',
      width = window.innerWidth,
      height = window.innerHeight,
      pixelRatio = Math.min(window.devicePixelRatio, 2),
      enableBloom = true,
    } = options;

    const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
    if (!canvas) throw new Error(`Engine: canvas #${canvasId} not found`);
    this.canvas = canvas;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(pixelRatio);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x111111);

    this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 500);
    this.camera.position.set(0, 1.6, 0);

    this.input = new Input(canvas);
    this.perf = new PerfMonitor(document.createElement('div'));

    if (enableBloom) {
      this.composer = new EffectComposer(this.renderer);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.5, 0.4, 0.85);
      this.composer.addPass(this.bloomPass);
    }

    this._onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      if (this.composer) this.composer.setSize(w, h);
    };
    window.addEventListener('resize', this._onResize);
  }

  /** Register a system that receives update(dt) each frame. */
  addSystem(system: System): void {
    this.systems.push(system);
  }

  /** Remove a previously registered system. */
  removeSystem(system: System): void {
    const idx = this.systems.indexOf(system);
    if (idx !== -1) this.systems.splice(idx, 1);
  }

  /** Register a custom render pass (called after scene render, before post-processing). */
  addRenderable(renderable: Renderable): void {
    this.renderables.push(renderable);
  }

  /** Remove a previously registered renderable. */
  removeRenderable(renderable: Renderable): void {
    const idx = this.renderables.indexOf(renderable);
    if (idx !== -1) this.renderables.splice(idx, 1);
  }

  /** Start the game loop. */
  start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this._animate();
  }

  /** Stop the game loop. */
  stop(): void {
    this.running = false;
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  /** Update all systems and render one frame. */
  private _animate = (): void => {
    if (!this.running) return;
    this.animationId = requestAnimationFrame(this._animate);

    const now = performance.now();
    const dt = Math.min((now - this.lastTime) / 1000, 0.1); // clamp to 100ms max step
    this.lastTime = now;

    this.perf.tick();
    this.perf.frame(dt);
    this.input.consumeMouseDelta();

    for (const sys of this.systems) sys.update(dt);

    if (this.composer) {
      this.composer.render(dt);
    } else {
      this.renderer.render(this.scene, this.camera);
    }

    for (const r of this.renderables) r.render(this.renderer, this.scene, this.camera);

    this._drawDebug();
  };

  private _drawDebug(): void {
    this.perf.el.textContent = this.perf.toString();
  }

  /** Convenience: world-space ray from camera center (for hitscan weapons / interaction). */
  getCenterRay(): THREE.Ray {
    const center = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(center, this.camera);
    return raycaster.ray;
  }

  dispose(): void {
    this.stop();
    window.removeEventListener('resize', this._onResize);
    this.input.destroy();
    if (this.composer) this.composer.dispose();
    this.renderer.dispose();
  }
}