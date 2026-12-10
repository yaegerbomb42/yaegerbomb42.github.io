/**
 * ZombieManager: spawns zombies into generated buildings, holds the active
 * zombie list, broadcasts sound events for perception, distance-culls
 * inactive zombies, and cleans up dead ones.
 */
import { Zombie, PlayerLike } from './Zombie.js';
import { NavGrid } from './NavGrid.js';
import { SeededRNG } from '../core/MathUtils.js';
import { World } from '../world/World.js';
import { Grid } from '../gen/Grid.js';
import type { Engine } from '../core/Engine.js';
import type { PhysicsWorld } from '../world/PhysicsWorld.js';
import type { DecalSystem } from '../fx/Decals.js';
import * as CANNON from 'cannon-es';
import * as THREE from 'three';

interface EngineLike extends Engine {
  physics: PhysicsWorld;
  decals: DecalSystem | null;
  time: number;
  delta: number;
  zombies: Zombie[];
  world: World;
  player: { body: CANNON.Body; dead: boolean; getEyePosition(): THREE.Vector3; takeDamage(amount: number, source: string): void; heldWeapon: unknown; isMoving?: boolean; currentSpeed?: number; isCrouched?: boolean };
  ui: { showPrompt(): void; setAmmo(): void; setItem(): void; updateHealth(): void; updateStamina(): void; hideDeath(): void; setStatus(): void };
  soundEvents?: SoundEvent[];
}

interface ZombieTypeConfig {
  health: number;
  speed: number;
  wanderSpeed: number;
  damage: number;
  attackRate: number;
  attackRange: number;
  height: number;
  radius: number;
  perception: number;
  aggression: number;
}

interface SoundEvent {
  x: number;
  y: number;
  z: number;
  radius: number;
  intensity: number;
  type: string;
  time: number;
}

interface SpawnPoint {
  x: number;
  z: number;
  floor: number;
}

const ZOMBIE_TYPES: Record<string, ZombieTypeConfig> = {
  shambler: {
    health: 100, speed: 1.0, wanderSpeed: 0.4, damage: 10, attackRate: 1.8, attackRange: 1.4,
    height: 1.8, radius: 0.35, perception: 22, aggression: 0.4,
  },
  runner: {
    health: 60, speed: 3.2, wanderSpeed: 1.0, damage: 8, attackRate: 1.2, attackRange: 1.3,
    height: 1.7, radius: 0.3, perception: 18, aggression: 0.85,
  },
  crawler: {
    health: 50, speed: 0.6, wanderSpeed: 0.3, damage: 6, attackRate: 2.5, attackRange: 1.1,
    height: 0.7, radius: 0.35, perception: 14, aggression: 0.3,
  },
  heavy: {
    health: 280, speed: 0.7, wanderSpeed: 0.25, damage: 22, attackRate: 2.2, attackRange: 1.8,
    height: 2.0, radius: 0.45, perception: 16, aggression: 0.6,
  },
};

const TYPE_DIST: Record<string, Record<string, number>> = {
  recentlyEvacuated: { shambler: 0.7, runner: 0.05, crawler: 0.05, heavy: 0.0 },
  longAbandoned: { shambler: 0.6, runner: 0.1, crawler: 0.15, heavy: 0.05 },
  activeOutbreak: { shambler: 0.4, runner: 0.3, crawler: 0.1, heavy: 0.15 },
  militaryLockdown: { shambler: 0.2, runner: 0.15, crawler: 0.1, heavy: 0.5 },
};

function isDeadPos(world: World, x: number, z: number, floor: number): boolean {
  const grid = world.getFloorGrid(floor);
  if (!grid) return true;
  if (!grid.isWalkable(x, z)) return true;
  // avoid stairs/elevators as spawn points
  const t = grid.get(x, z);
  return t === 5 || t === 6; // STAIR or ELEVATOR
}

export class ZombieManager {
  public zombies: Zombie[] = [];
  public soundEvents: SoundEvent[] = [];
  public navGrids: NavGrid[] = [];
  private engine: EngineLike;
  private world: World;
  private rng: SeededRNG;

  constructor(engine: EngineLike, world: World) {
    this.engine = engine;
    this.world = world;
    this.rng = new SeededRNG('zmgr');
  }

  populate(plan: { floors: Array<{ grid: Grid }> }, narrative: string): void {
    this.clear();
    this.navGrids = [];
    for (let i = 0; i < plan.floors.length; i++) {
      const fg = plan.floors[i];
      if (fg.grid) {
        this.navGrids[i] = new NavGrid(fg.grid);
        const spawns = this._pickSpawnPoints(fg.grid, 6);
        for (const sp of spawns) {
          this.spawn(sp.x, sp.z, i, narrative);
        }
      }
    }
  }

  private _pickSpawnPoints(grid: Grid, count: number): SpawnPoint[] {
    const points: SpawnPoint[] = [];
    const attempts = 100;
    for (let a = 0; a < attempts && points.length < count; a++) {
      const x = this.rng.int(2, grid.w - 3);
      const z = this.rng.int(2, grid.d - 3);
      if (!isDeadPos(this.world, x, z, 0)) {
        points.push({ x, z, floor: 0 });
      }
    }
    return points;
  }

  private _pickType(narrative: string): string {
    const dist = TYPE_DIST[narrative] || TYPE_DIST.recentlyEvacuated;
    const roll = this.rng.next();
    let acc = 0;
    for (const [type, weight] of Object.entries(dist)) {
      acc += weight;
      if (roll < acc) return type;
    }
    return 'shambler';
  }

  spawn(x: number, z: number, floor: number, narrative: string): Zombie {
    const type = this._pickType(narrative);
    const nav = this.navGrids[floor];
    if (!nav) {
      throw new Error(`No NavGrid for floor ${floor}`);
    }
    const worldPos = nav.cellCenter(x, z);
    const zombie = new Zombie(this.engine, this.world, nav, {
      x: worldPos.x,
      y: 0,
      z: worldPos.z,
    }, floor, type);
    this.zombies.push(zombie);
    return zombie;
  }

  emitSound(x: number, y: number, z: number, intensity: number, radius: number, type: string): void {
    this.soundEvents.push({ x, y, z, radius, intensity, type, time: this.engine.time });
  }

  update(dt: number, player: PlayerLike): Zombie[] {
    // update sound events (decay)
    this.soundEvents = this.soundEvents.filter((s) => this.engine.time - s.time < 10);

    // update zombies
    const active: Zombie[] = [];
    for (let i = this.zombies.length - 1; i >= 0; i--) {
      const z = this.zombies[i];
      if (z.dead && this.engine.time - (z._deathTime || 0) > 20) {
        z.deactivate();
        this.zombies.splice(i, 1);
      }
      if (z.dead) z._deathTime = z._deathTime || this.engine.time;
      else active.push(z);
    }

    for (const z of active) {
      z.update(dt, player);
    }

    // distance cull: deactivate far zombies (but keep in list)
    const px = player.body.position.x;
    const pz = player.body.position.z;
    for (const z of active) {
      const dx = z.body.position.x - px;
      const dz = z.body.position.z - pz;
      const dist2 = dx * dx + dz * dz;
      if (dist2 > 120 * 120 && z.state !== 'PURSUE' && z.state !== 'ATTACK') {
        z.active = false;
      } else {
        z.active = true;
      }
    }

    return active;
  }

  clear(): void {
    this.zombies.forEach((z) => z.deactivate());
    this.zombies = [];
    this.soundEvents = [];
  }

  dispose(): void {
    this.clear();
  }
}