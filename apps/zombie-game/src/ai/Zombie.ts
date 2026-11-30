/**
 * Zombie entity: physics body (cylinder), FSM behavior, perception (vision,
 * sound, proximity), archetype stats (shambler/runner/crawler/heavy),
 * damage reactions, attack, ragdoll-lite death.
 */
import * as CANNON from 'cannon-es';
import * as THREE from 'three';
import { clamp, SeededRNG } from '../core/MathUtils.js';
import { NavGrid } from './NavGrid.js';
import { World } from '../world/World.js';
import { PhysicsWorld } from '../world/PhysicsWorld.ts';
import type { Engine } from '../core/Engine.js';

export interface ZombieTypeStats {
  label: string;
  speed: number;
  runSpeed: number;
  wanderSpeed: number;
  radius: number;
  height: number;
  health: number;
  damage: number;
  attackRate: number;
  attackRange: number;
  perceptionRadius: number;
  fovDeg: number;
  aggression: number;
  soundSensitivity: number;
}

export const ZOMBIE_TYPES: Record<string, ZombieTypeStats> = {
  shambler: {
    label: 'Shambler', speed: 1.35, runSpeed: 1.9, wanderSpeed: 0.4, radius: 0.36, height: 1.72,
    health: 100, damage: 12, attackRate: 1.6, attackRange: 1.45,
    perceptionRadius: 22, fovDeg: 110, aggression: 0.35, soundSensitivity: 1.0,
  },
  runner: {
    label: 'Runner', speed: 3.0, runSpeed: 4.2, wanderSpeed: 1.0, radius: 0.3, height: 1.68,
    health: 60, damage: 10, attackRate: 1.1, attackRange: 1.3,
    perceptionRadius: 18, fovDeg: 100, aggression: 0.8, soundSensitivity: 1.1,
  },
  crawler: {
    label: 'Crawler', speed: 0.65, runSpeed: 0.95, wanderSpeed: 0.3, radius: 0.35, height: 0.7,
    health: 50, damage: 8, attackRate: 2.2, attackRange: 1.1,
    perceptionRadius: 14, fovDeg: 120, aggression: 0.25, soundSensitivity: 0.9,
  },
  heavy: {
    label: 'Heavy', speed: 0.85, runSpeed: 1.2, wanderSpeed: 0.25, radius: 0.45, height: 2.0,
    health: 300, damage: 25, attackRate: 2.0, attackRange: 1.8,
    perceptionRadius: 16, fovDeg: 90, aggression: 0.55, soundSensitivity: 0.8,
  },
};

type ZombieState =
  | 'IDLE'
  | 'WANDER'
  | 'ALERT'
  | 'PURSUE'
  | 'ATTACK'
  | 'SEARCH'
  | 'RETURN'
  | 'STAGGER'
  | 'FEED'
  | 'BREAK'
  | 'SLEEP'
  | 'DEAD';

interface SoundEvent {
  x: number;
  y: number;
  z: number;
  radius: number;
  intensity: number;
  type: string;
  time: number;
}

interface ZombieOptions {
  x: number;
  y: number;
  z: number;
}

export interface PlayerLike {
    body: { position: { x: number; y: number; z: number }; velocity?: { x: number; y: number; z: number } };
    dead: boolean;
    isMoving?: boolean;
    currentSpeed?: number;
    isCrouched?: boolean;
    getEyePosition(): { x: number; y: number; z: number } | THREE.Vector3;
    takeDamage(amount: number, source: string): void;
    heldWeapon: unknown;
  }

interface EngineLike {
    scene: THREE.Scene;
    physics: PhysicsWorld;
    decals: { project(pos: THREE.Vector3, normal: THREE.Vector3, type: string, size: number): void } | null;
    time: number;
    delta: number;
    addSystem(system: unknown): void;
    zombies: Zombie[];
    soundEvents?: SoundEvent[];
  }

export class Zombie {
  public readonly engine: EngineLike;
  public readonly world: World;
  public readonly nav: NavGrid;
  public readonly floor: number;
  public readonly typeId: string;
  public readonly stats: ZombieTypeStats;
  public readonly body: CANNON.Body;
  public readonly mesh: THREE.Mesh;
  public readonly rng: SeededRNG;

  public health: number;
  public state: ZombieState = 'IDLE';
  public stateTime: number = 0;
  public active: boolean = true;
  public dead: boolean = false;

  public path: { x: number; z: number }[] = [];
  public pathIndex: number = 0;
  public target: THREE.Vector3 | null = null;
  public lastKnownPosition: { x: number; z: number } | null = null;
  public heardPosition: { x: number; z: number } | null = null;
  public wanderTarget: { x: number; z: number } | null = null;
  public wanderTimer: number = 0;
  public attackCooldown: number = 0;
  public staggerUntil: number = 0;
  public _deathTime: number = 0;

  // perception
  public visibleSoundEvents: SoundEvent[] = [];

  constructor(
    engine: EngineLike,
    world: World,
    nav: NavGrid,
    pos: ZombieOptions,
    floor: number,
    typeId: string
  ) {
    this.engine = engine;
    this.world = world;
    this.nav = nav;
    this.floor = floor;
    this.typeId = typeId;
    this.stats = ZOMBIE_TYPES[typeId];
    this.rng = new SeededRNG(`z-${typeId}-${Date.now()}`);

    this.health = this.stats.health;

    // Physics body (cylinder capsule)
    const radius = this.stats.radius;
    const height = this.stats.height;
    const shape = new CANNON.Cylinder(radius, radius, height, 12);
    this.body = new CANNON.Body({
      mass: 80,
      shape,
      material: new CANNON.Material('zombie'),
      fixedRotation: true,
      collisionResponse: true,
    });
    this.body.position.set(pos.x, pos.y + height * 0.5, pos.z);
    this.body.linearDamping = 0.3;
    this.engine.physics.addBody(this.body);

    // Visual mesh
    this.mesh = this._buildVisual();
    this.engine.scene.add(this.mesh);
    this._updateMesh();
  }

  private _buildVisual(): THREE.Mesh {
    const geo = new THREE.CapsuleGeometry(this.stats.radius, this.stats.height - this.stats.radius * 2, 8, 16);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x3a2a2a,
      roughness: 0.9,
      metalness: 0.0,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.position.y = this.stats.height * 0.5;
    return mesh;
  }

  private _updateMesh(): void {
    this.mesh.position.copy(this.body.position as unknown as THREE.Vector3);
    this.mesh.position.y = this.body.position.y;
  }

  update(dt: number, player: PlayerLike): void {
    if (this.dead) return;
    if (!this.active) {
      // still tick perception for wake-up
      this._perceive(player);
      return;
    }

    this.stateTime += dt;
    this.attackCooldown = Math.max(0, this.attackCooldown - dt);

    // perception
    this._perceive(player);

    // FSM
    switch (this.state) {
      case 'IDLE': this._idle(dt); break;
      case 'WANDER': this._wander(dt); break;
      case 'ALERT': this._alert(dt, player); break;
      case 'PURSUE': this._pursue(dt, player); break;
      case 'ATTACK': this._attack(dt, player); break;
      case 'SEARCH': this._search(dt); break;
      case 'RETURN': this._return(dt); break;
      case 'STAGGER': this._stagger(dt); break;
      case 'FEED': this._feed(dt); break;
      case 'BREAK': this._break(dt); break;
      case 'SLEEP': this._sleep(dt); break;
    }

    this._applyMovement(dt);
    this._updateMesh();
  }

  // ---------------- Perception ----------------
  private _perceive(player: PlayerLike): void {
    if (player.dead) return;

    const dx = player.body.position.x - this.body.position.x;
    const dz = player.body.position.z - this.body.position.z;
    const dist2 = dx * dx + dz * dz;
    const dist = Math.sqrt(dist2);

    // sound events
    this.visibleSoundEvents = this.engine.zombies
      .flatMap((z) => z === this ? [] : [])
      .filter(() => false); // manager's sound events are accessed via engine

    // Check manager's sound events
    // We'll access them through a property we'll add to engine
    const sounds = (this.engine as unknown as { soundEvents?: SoundEvent[] }).soundEvents || [];
    for (const s of sounds) {
      const sdx = s.x - this.body.position.x;
      const sdz = s.z - this.body.position.z;
      const sd2 = sdx * sdx + sdz * sdz;
      if (sd2 <= s.radius * s.radius * this.stats.soundSensitivity * this.stats.soundSensitivity) {
        const intensity = s.intensity * (1 - Math.sqrt(sd2) / s.radius);
        if (intensity > 0.15) {
          this.heardPosition = { x: s.x, z: s.z };
          if (this.state === 'IDLE' || this.state === 'WANDER' || this.state === 'SLEEP') {
            this._setState('ALERT');
          }
        }
      }
    }

    // vision
    const inRange = dist < this.stats.perceptionRadius;
    let inFOV = false;
    if (inRange) {
      const forward = new THREE.Vector3(
        Math.sin(this.mesh.rotation.y), 0, Math.cos(this.mesh.rotation.y)
      );
      const toPlayer = new THREE.Vector3(dx, 0, dz).normalize();
      const dot = forward.dot(toPlayer);
      inFOV = dot > Math.cos((this.stats.fovDeg * Math.PI) / 360);
    }

    // occlusion (raycast)
      let los = false;
      if (inRange && inFOV) {
    const from = new CANNON.Vec3(this.body.position.x, this.body.position.y + 1.2, this.body.position.z);
    const to = new CANNON.Vec3(player.body.position.x, player.body.position.y + 1.2, player.body.position.z);
    const direction = new CANNON.Vec3().copy(to).vsub(from);
    const distance = direction.length();
    direction.normalize();
    const result = this.engine.physics.raycastClosest(from, direction, distance, null);
    los = !result || result.body === player.body;
      }

    if (inRange && inFOV && los) {
      this.lastKnownPosition = { x: player.body.position.x, z: player.body.position.z };
      if (this.state === 'IDLE' || this.state === 'WANDER' || this.state === 'ALERT' || this.state === 'SEARCH' || this.state === 'RETURN' || this.state === 'SLEEP') {
        this._setState('PURSUE');
      }
    } else if (this.heardPosition && (this.state === 'IDLE' || this.state === 'WANDER' || this.state === 'SLEEP')) {
      this._setState('ALERT');
    }
  }

  private _soundOcclusion(from: THREE.Vector3, to: THREE.Vector3): boolean {
    // simplified: no occlusion for sounds
    return false;
  }

  // ---------------- FSM ----------------
  private _setState(newState: ZombieState): void {
    if (this.state === newState) return;
    this.state = newState;
    this.stateTime = 0;

    switch (newState) {
      case 'WANDER':
        this._pickWanderTarget();
        break;
      case 'ALERT':
        this.target = this.heardPosition ? new THREE.Vector3(this.heardPosition.x, 0, this.heardPosition.z) : null;
        break;
      case 'PURSUE':
        this._pathToTarget(this.lastKnownPosition!);
        break;
      case 'SEARCH':
        // search around last known
        break;
      case 'RETURN':
        // path back to spawn
        break;
    }
  }

  private _idle(dt: number): void {
    if (this.stateTime > 3 + this.rng.next() * 5) {
      if (this.rng.chance(0.6)) this._setState('WANDER');
      else this.stateTime = 0; // stay idle
    }
  }

  private _pickWanderTarget(): void {
    const cell = this.nav.worldToCell(this.body.position.x, this.body.position.z);
    for (let r = 3; r <= 10; r++) {
      const candidates: { x: number; z: number }[] = [];
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.abs(dx) !== r && Math.abs(dz) !== r) continue;
          const x = cell.x + dx;
          const z = cell.z + dz;
          if (this.nav.isWalkable(x, z)) candidates.push({ x, z });
        }
      }
      if (candidates.length) {
        const pick = candidates[this.rng.int(0, candidates.length - 1)];
        this.wanderTarget = this.nav.cellCenter(pick.x, pick.z);
        return;
      }
    }
    this.wanderTarget = null;
  }

  private _wander(dt: number): void {
    if (!this.wanderTarget) { this._setState('IDLE'); return; }
    this._moveToWorld(this.wanderTarget, this.stats.speed, dt);
    const d = Math.sqrt(
      (this.wanderTarget.x - this.body.position.x) ** 2 +
      (this.wanderTarget.z - this.body.position.z) ** 2
    );
    if (d < 0.8) this._setState('IDLE');
  }

  private _alert(dt: number, player: PlayerLike): void {
    if (!this.target) { this._setState('IDLE'); return; }
    this._moveToWorld({ x: this.target.x, z: this.target.z }, this.stats.speed, dt);
    const d = Math.sqrt(
      (this.target.x - this.body.position.x) ** 2 +
      (this.target.z - this.body.position.z) ** 2
    );
    if (d < 1.0) this._setState('SEARCH');
  }

  private _pathToTarget(target: { x: number; z: number }): void {
    const start = this.nav.worldToCell(this.body.position.x, this.body.position.z);
    const goal = this.nav.worldToCell(target.x, target.z);
    const path = this.nav.findPath(start.x, start.z, goal.x, goal.z);
    if (path && path.length > 1) {
      this.path = path;
      this.pathIndex = 1; // skip current cell
    } else {
      this.path = [];
      this.pathIndex = 0;
    }
  }

  private _pursue(dt: number, player: PlayerLike): void {
    // repath periodically
    if (this.path.length === 0 || this.stateTime > 1.5) {
      this._pathToTarget({ x: player.body.position.x, z: player.body.position.z });
      this.stateTime = 0;
    }

    if (this.path.length > 0 && this.pathIndex < this.path.length) {
      const pt = this.path[this.pathIndex];
      const worldPt = this.nav.cellCenter(pt.x, pt.z);
      const d = Math.sqrt(
        (worldPt.x - this.body.position.x) ** 2 + (worldPt.z - this.body.position.z) ** 2
      );
      if (d < 0.75) this.pathIndex++;
      this._moveToWorld(worldPt, this.stats.runSpeed, dt);
    } else {
      // ran out of path near last known -> search
      this._setState('SEARCH');
    }

    // attack if adjacent
    const dP = Math.sqrt(
      (player.body.position.x - this.body.position.x) ** 2 +
      (player.body.position.z - this.body.position.z) ** 2
    );
    if (dP < this.stats.attackRange) this._setState('ATTACK');
  }

  private _search(dt: number): void {
    const target = this.target || (this.heardPosition ? new THREE.Vector3(this.heardPosition.x, 0, this.heardPosition.z) : null);
    if (!target) { this._setState('IDLE'); return; }
    this._moveToWorld({ x: target.x, z: target.z }, this.stats.speed, dt);
    const d = Math.sqrt(
      (target.x - this.body.position.x) ** 2 + (target.z - this.body.position.z) ** 2
    );
    if (d < 0.9) {
      this._setState('SEARCH');
      this.lastKnownPosition = { x: target.x, z: target.z };
    }
  }

  private _attack(dt: number, player: PlayerLike): void {
    // face player
    const aim = new THREE.Vector3(
      player.body.position.x - this.body.position.x, 0,
      player.body.position.z - this.body.position.z
    );
    if (aim.lengthSq() > 0.0001) {
      aim.normalize();
      const yaw = Math.atan2(aim.x, aim.z);
      this.mesh.rotation.y = yaw;
    }
    if (this.attackCooldown <= 0) {
      const d = Math.sqrt(
        (player.body.position.x - this.body.position.x) ** 2 +
        (player.body.position.z - this.body.position.z) ** 2
      );
      if (d < this.stats.attackRange) {
        this.attackCooldown = this.stats.attackRate;
        player.takeDamage(this.stats.damage, this.typeId);
        const knock = 2.5;
        const nx = (player.body.position.x - this.body.position.x) / d || 0;
        const nz = (player.body.position.z - this.body.position.z) / d || 0;
        if (player.body.velocity) {
          player.body.velocity.x += nx * knock;
          player.body.velocity.z += nz * knock;
        }
        this.engine.decals?.project(
          new THREE.Vector3(player.body.position.x, 1.2, player.body.position.z),
          new THREE.Vector3(0, 1, 0), 'blood', 0.5
        );
      }
    }
    // if player moved away, resume pursue
    const d = Math.sqrt(
      (player.body.position.x - this.body.position.x) ** 2 +
      (player.body.position.z - this.body.position.z) ** 2
    );
    if (d > this.stats.attackRange * 1.6) this._setState('PURSUE');
  }

  private _return(dt: number): void {
    const target = this._spawnCellWorld();
    this._moveToWorld(target, this.stats.wanderSpeed, dt);
    const d = Math.sqrt(
      (target.x - this.body.position.x) ** 2 + (target.z - this.body.position.z) ** 2
    );
    if (d < 0.9) this._setState('IDLE');
  }

  private _spawnCell(): { x: number; z: number } {
    return this.nav.worldToCell(this.body.position.x, this.body.position.z);
  }

  private _spawnCellWorld(): { x: number; z: number } {
    const c = this._spawnCell();
    return this.nav.cellCenter(c.x, c.z);
  }

  private _stagger(dt: number): void {
    // no movement; recover
    if (this.engine.time > this.staggerUntil) {
      this.staggerUntil = 0;
      this._setState('IDLE');
    }
  }

  private _feed(dt: number): void {
    // idle near a corpse; cosmetic
    if (this.stateTime > 4) this._setState('IDLE');
  }

  private _break(dt: number): void {
    // door-breaking handled by damage system; cosmetic delay
    if (this.stateTime > 1.2) this._setState('PURSUE');
  }

  private _sleep(dt: number): void {
    // dormant until player close
  }

  // ---------------- Movement ----------------
  private _moveToWorld(worldPt: { x: number; z: number }, speed: number, dt: number): void {
    const dx = worldPt.x - this.body.position.x;
    const dz = worldPt.z - this.body.position.z;
    const dist = Math.sqrt(dx * dx + dz * dz);
    if (dist < 0.05) return;
    const nx = dx / dist * speed;
    const nz = dz / dist * speed;
    const force = new CANNON.Vec3(
      (nx - this.body.velocity.x) * this.body.mass * 900 * dt,
      0,
      (nz - this.body.velocity.z) * this.body.mass * 900 * dt
    );
    this.body.applyForce(force, this.body.position);
    // speed clamp
    const spd = Math.sqrt(this.body.velocity.x ** 2 + this.body.velocity.z ** 2);
    const cap = speed * 1.3;
    if (spd > cap) {
      const s = cap / spd;
      this.body.velocity.x *= s;
      this.body.velocity.z *= s;
    }
  }

  private _applyMovement(dt: number): void {
    // gravity already in physics world; nothing extra
  }

  /** Take damage. Returns true if killed. */
  takeDamage(amount: number, source: string, hitPoint?: THREE.Vector3, hitNormal?: THREE.Vector3): boolean {
    if (this.dead) return false;
    this.health = Math.max(0, this.health - amount);
    // headshot-ish bonus if hit near head height
    const headBonus = hitPoint && hitPoint.y > this.body.position.y + this.stats.height * 0.65 ? 1.5 : 1.0;
    this.health = Math.max(0, this.health - amount * (headBonus - 1));

    if (this.health <= 0) {
      this.die();
      return true;
    }

    // stagger/flinch
    if (amount > 14 || headBonus > 1) {
      this.staggerUntil = this.engine.time + 0.8;
      this._setState('STAGGER');
    } else if (this.state === 'IDLE' || this.state === 'WANDER') {
      // react to pain: investigate damage source direction
      this._setState('ALERT');
      if (hitPoint) this.lastKnownPosition = { x: hitPoint.x, z: hitPoint.z };
    }
    return false;
  }

  die(): void {
    this.dead = true;
    this.state = 'DEAD';
    this.body.velocity.set(0, 0, 0);
    // slump: lower capsule (ragdoll lite)
    const shape = this.body.shapes[0] as CANNON.Cylinder;
    shape.height = 0.35;
    this.body.position.y = 0.2;
    this.mesh.position.copy(this.body.position);
    this.mesh.visible = false; // could swap to ragdoll mesh later
    // decal pool of blood at feet
    if (this.engine.decals) {
      this.engine.decals.project(
        new THREE.Vector3(this.body.position.x, 0.05, this.body.position.z),
        new THREE.Vector3(0, 1, 0), 'blood', 0.7
      );
    }
  }

  deactivate(): void {
    if (this.body && this.body.world) this.engine.physics.removeBody(this.body);
    if (this.mesh && this.mesh.parent) this.engine.scene.remove(this.mesh);
  }
}