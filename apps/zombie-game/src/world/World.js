/**
 * World: ties together BuildingGenerator, Realizer, FurniturePlacer, the
 * LightingManager, DecalSystem and particle systems. Manages the active
 * building, floor transitions (stairs), doors, and regeneration.
 */
import * as THREE from 'three';
import { SeededRNG } from '../core/MathUtils.ts';
import { BuildingGenerator } from '../gen/BuildingGenerator.js';
import { Realizer } from '../gen/Realizer.js';
import { FurniturePlacer } from '../gen/FurniturePlacer.js';
import { MaterialLibrary } from '../assets/MaterialLibrary.js';
import { LightingManager } from '../lighting/LightingManager.js';
import { DecalSystem } from '../fx/Decals.js';
import { DustParticles } from '../fx/Particles.js';
import { Container } from '../gameplay/Container.js';
import { Streamer } from './Streamer.js';
import { assignNarrative } from '../gen/NarrativeEvents.js';
import { NarrativeApplier } from '../gen/NarrativeApplier.js';

export class World {
  constructor(engine, physics) {
    this.engine = engine;
    this.physics = physics;
    this.materials = new MaterialLibrary();

    this.seed = 'apartment-01';
    this.archetypeId = 'apartment';
    this.condition = 'recentlyEvacuated';
    this.plan = null;
    this.currentFloor = 0;

    this.realizer = new Realizer(engine, physics, this.materials);
    this.placers = []; // one FurniturePlacer per floor
    this.doors = []; // synced with realizer.doors
    this.stairs = []; // {mesh, floor, x, z}

    this.lighting = new LightingManager(engine, this);
    this.decals = new DecalSystem(engine, this.materials, new SeededRNG(''));
    this.containers = [];
    this.lightBulbs = [];
    this.streamer = new Streamer(engine, physics);
    this._deadZombies = [];
    this.dust = null; // created once engine + camera exist (set by main)

    this.playerSpawn = null; // {x, y, z}
  }

  setDust(particles) {
    this.dust = particles;
  }

  /**
   * Generate a full building from seed + archetype, realize all floors,
   * place furniture, set up lighting, and spawn the player at the entrance.
   */
  generate(seed, archetypeId = 'apartment', floorCount, condition = 'recentlyEvacuated') {
    this.clear();
    this.seed = seed;
    this.archetypeId = archetypeId;
    this.condition = condition;

    const generator = new BuildingGenerator();
    this.plan = generator.generate(seed, archetypeId, floorCount);

    // Realize all floors into the scene (needs a seeded rng for window placement)
    const wrng = new SeededRNG(`${seed}:realize`);
    this.realizer = new Realizer(this.engine, this.physics, this.materials, wrng);
    for (let fi = 0; fi < this.plan.floors.length; fi++) {
      const floor = this.plan.floors[fi];
      this.realizer.realizeFloor(this.plan, floor);
      const realized = this.realizer.realizeFloor(this.plan, floor);
      this.streamer.register(fi, realized.group, realized.bodies);
    }
    this.doors = [...this.realizer.doors];
    this.stairs = [...this.realizer.stairs];

    // Procedural narrative events (deterministic from seed)
    const narrative = assignNarrative(this.plan, new SeededRNG(`${this.seed}:narrative`));
    new NarrativeApplier(this).apply(this.plan);
    console.log('[NARRATIVE]', narrative.map((a) => `${a.event}@f${a.floor}`).join(', ') || 'none');

    // Furniture per floor with a deterministic sub-seed
    this.placers = [];
    this.containers = [];
    for (const floor of this.plan.floors) {
      const floorRng = new SeededRNG(`${this.seed}:f${floor.index}`);
      const placer = new FurniturePlacer(this.engine, this.physics, this.materials, floorRng);
      floor.grid.rooms.forEach((room) => placer.placeRoom(room, floor.grid, floor.grid.cellSize));
      this.placers.push(placer);
      // Attach loot containers to container-kind furniture
      placer.placed.forEach((p) => {
        if (p.kind === 'cabinet' || p.kind === 'counter' || p.kind === 'fridge' || p.kind === 'desk') {
          const c = new Container(p.mesh, p.kind, p.roomId, `${this.seed}:f${floor.index}:${p.roomId}:${p.kind}`);
          this.containers.push(c);
          p.mesh.userData.container = c;
          p.mesh.userData.interactable = 'container';
        }
      });
    }

    // Player spawn at entrance of floor 0
    const ent = this.plan.entrance;
    const f0 = this.plan.floors[0];
    if (ent) {
      const c = f0.grid.cellCenter(ent.x, ent.z);
      this.playerSpawn = { x: c.x, y: 0.6, z: c.z };
    } else {
      const c = f0.grid.cellCenter(Math.floor(f0.width / 2), Math.floor(f0.depth / 2));
      this.playerSpawn = { x: c.x, y: 0.6, z: c.z };
    }

    // Lighting
    this._setupBuildingLighting();

    // Decal system reseeded per building
    this.decals = new DecalSystem(this.engine, this.materials, new SeededRNG(`${seed}:decals`));

    // Activate current floor (+ neighbors) in streamer
    this.streamer.setCurrent(this.currentFloor);

    return this.plan;
  }

  /** Door interaction honors locked state. */
  toggleDoor(door) {
    if (!door) return;
    if (door.data.locked) return false; // cannot open locked without key
    door.data.open = !door.data.open;
    door.body.collisionResponse = !door.data.open;
    return door.data.open;
  }

  _setupBuildingLighting() {
    const scene = this.engine.scene;
    const { plan } = this;
    const abandoned = this.condition === 'longAbandoned' || this.condition === 'failedContainment';
    const outbreak = this.condition === 'activeOutbreak';

    // Daylight (directional) + ambient
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.0);
    dirLight.position.set(20, 25, 15);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 60;
    dirLight.shadow.camera.left = -30;
    dirLight.shadow.camera.right = 30;
    dirLight.shadow.camera.top = 30;
    dirLight.shadow.camera.bottom = -30;
    dirLight.shadow.bias = -0.0005;
    dirLight.userData.genLight = true;
    scene.add(dirLight);
    this.lighting.setDaylight(dirLight);

    const ambient = new THREE.AmbientLight(0xffffff, abandoned ? 0.12 : 0.25);
    ambient.userData.genLight = true;
    scene.add(ambient);
    this.lighting.ambient = ambient;

    // Practical ceiling lights per room; some flicker in abandoned buildings
    plan.floors.forEach((floor) => {
      floor.grid.rooms.forEach((room) => {
        const cx = (room.x + room.w / 2) * floor.grid.cellSize;
        const cz = (room.z + room.d / 2) * floor.grid.cellSize;
        const flicker = abandoned && Math.random() < 0.5;
        const fixture = new THREE.PointLight(0xffe8cc, 0, 7, 1.0);
        fixture.position.set(cx, floor.ceilingHeight - 0.2, cz);
        fixture.castShadow = true;
        fixture.shadow.mapSize.width = 256;
        fixture.shadow.mapSize.height = 256;
        fixture.userData.genLight = true;
        scene.add(fixture);
        this.lighting.addPractical(fixture, flicker);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10));
        bulb.position.copy(fixture.position);
        bulb.material = new THREE.MeshBasicMaterial({ color: 0xfff4e0 });
        bulb.userData.genLight = true;
        bulb.userData.lightBulb = true;
        bulb.userData.light = fixture;
        scene.add(bulb);
        this.lightBulbs.push(bulb);
      });

      // Emergency red lighting in a few rooms (hospitals / outbreak)
      if ((abandoned || outbreak) && floor.index % 2 === 0) {
        const room = [...floor.grid.rooms.values()][Math.floor(Math.random() * floor.grid.rooms.size)];
        if (room) {
          const cx = (room.x + room.w / 2) * floor.grid.cellSize;
          const cz = (room.z + room.d / 2) * floor.grid.cellSize;
          const em = new THREE.PointLight(0xff2211, 0, 6, 1.0);
          em.position.set(cx, floor.ceilingHeight - 0.5, cz);
          em.userData.genLight = true;
          scene.add(em);
          this.lighting.addEmergency(em);
        }
      }
    });

    if (abandoned || outbreak) this.lighting.setEmergency(true);
    this.lighting.setPower(this.condition !== 'urbanBlackout');
  }

  /** Move player to a floor (stairs). Teleports player to the stairwell on target floor. */
  goToFloor(targetFloor, player) {
    if (!this.plan) return false;
    if (targetFloor < 0 || targetFloor >= this.plan.floors.length) return false;
    const stair = this.stairs.find((s) => s.floor === targetFloor);
    const pos = stair ? { x: stair.x, z: stair.z } : this.playerSpawn;
    const floorH = this.plan.floors[targetFloor].ceilingHeight;
    this.currentFloor = targetFloor;
    this.streamer.setCurrent(targetFloor);
    if (player) {
      player.body.position.set(pos.x, floorH * 0.6, pos.z);
      player.body.velocity.set(0, 0, 0);
      player.body.angularVelocity.set(0, 0, 0);
      player.isCrouched = false;
      player._targetHeight = player.heightStand;
      player._currentHeight = player.heightStand;
    }
    return true;
  }

  /** Find door near world position (used by interaction raycast). */
  doorAt(position, maxDist = 2.5) {
    let best = null;
    let bestD = maxDist;
    for (const d of this.doors) {
      const slab = d.group;
      const ddx = slab.position.x - position.x;
      const ddz = slab.position.z - position.z;
      const dist = Math.sqrt(ddx * ddx + ddz * ddz);
      if (dist < bestD) { bestD = dist; best = d; }
    }
    return best;
  }

  toggleDoor(door) {
    if (!door) return;
    door.data.open = !door.data.open;
    door.body.collisionResponse = !door.data.open; // open = no collision
    return door.data.open;
  }

  getFloorGrid(floor) {
    if (!this.plan || floor < 0 || floor >= this.plan.floors.length) return null;
    return this.plan.floors[floor].grid || null;
  }

  update(dt) {
    this.lighting.update(dt);
    this.decals.update(dt);
    if (this.dust) this.dust.update(dt, this.engine.camera);
  }

  clear() {
    this.realizer.clear();
    this.placers.forEach((p) => p.clear());
    this.placers = [];
    this.doors = [];
    this.stairs = [];
    this.plan = null;
    this.currentFloor = 0;
    this.lighting.practicals = [];
    this.lighting.emergency = [];
    this.containers = [];
    this.lightBulbs = [];
    this._deadZombies = [];
    this.streamer.dispose();
    this.streamer = new Streamer(this.engine, this.physics);
    this.engine.scene.traverse((o) => {
      if ((o.isLight || o.isMesh) && o.userData.genLight) this.engine.scene.remove(o);
    });
    this.decals.clear();
    if (this.dust) { this.engine.scene.remove(this.dust.mesh); this.dust = null; }
  }

  dispose() {
    this.clear();
  }
}
