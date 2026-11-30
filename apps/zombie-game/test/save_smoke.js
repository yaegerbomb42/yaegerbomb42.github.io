import './dom_stub.js';
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { PhysicsWorld } from '../src/world/PhysicsWorld.ts';
import { World } from '../src/world/World.js';
import { ZombieManager } from '../src/ai/ZombieManager.js';
import { SaveSystem } from '../src/save/SaveSystem.ts';

let fails = 0;
function check(cond, msg) {
  if (!cond) { console.error('FAIL:', msg); fails++; }
  else console.log('ok:', msg);
}

// Minimal engine stub
const scene = { add(){}, remove(){}, traverse(){}};
const camera = { position: new THREE.Vector3(0, 1.6, 0), rotation: new THREE.Euler(), add(){}, updateMatrixWorld(){}, lookAt(){}};
const engine = {
  scene, camera, time: 0, delta: 1/60,
  physics: new PhysicsWorld(),
  decals: { project(){ return null; } },
  zombies: [],
  ui: { showPrompt(){}, setAmmo(){}, setItem(){}, updateHealth(){}, updateStamina(){}, hideDeath(){}, setStatus(){} },
  addSystem(){},
};
const playerBody = new CANNON.Body({mass: 65, shape: new CANNON.Cylinder(0.34, 0.34, 1.78, 12)});
playerBody.position.set(0, 0.9, 0);
const player = {
  body: playerBody,
  dead: false, health: 100, stamina: 100, flashlightOn: true,
  _weaponEquipId: null, heldWeapon: null,
  getEyePosition(){ return new THREE.Vector3(0, 1.6, 0); },
  takeDamage(){}, heal(){}, _updateFlashlight(){},
  _selectWeapon(id){ this._weaponEquipId = id; this.heldWeapon = id ? {def:{category:'weapon'}} : null; },
  inventory: { items: [], _emit(){}, add(){return 0;}, remove(){return 1;} },
};
engine.player = player;

const world = new World(engine, engine.physics);
engine.world = world;
world.generate('save-test', 'apartment', 2, 'recentlyEvacuated');

// Open first door
if (world.doors.length) {
  world.doors[0].data.open = true;
  world.doors[0].body.collisionResponse = false;
}

// Damage player
player.health = 40;

// Save
const saveSystem = new SaveSystem(world, player, { zombies: [] });
const saved = saveSystem.save('slot1');
check(saved.seed === 'save-test', 'save contains seed');
check(saved.currentFloor === 0, 'save contains floor');
check(saved.player.health === 40, 'save contains health');
check(Object.keys(saved.worldDelta.doors).length > 0, 'door states saved');

// Regenerate as if new game (door resets to closed)
world.generate('save-test', 'apartment', 2, 'recentlyEvacuated');
check(world.doors[0].data.open === false, 'regen resets door to closed');

// Load save
const loaded = saveSystem.load('slot1');
check(!!loaded, 'load returns save');
saveSystem.apply(loaded, player);
check(player.health === 40, 'health restored');
check(world.doors[0].data.open === true, 'door state restored from save');

// Container items persist: add an item to container 0, save, regen, load, check
if (world.containers.length) {
  const c = world.containers[0];
  c.items = [{ id: 'medkit', qty: 1, condition: 'used' }];
  c.lootGenerated = true;
  saveSystem.save('slot1');
  world.generate('save-test', 'apartment', 2, 'recentlyEvacuated');
  const loaded2 = saveSystem.load('slot1');
  saveSystem.apply(loaded2, player);
  const c2 = world.containers[0];
  check(c2.items.length === 1 && c2.items[0].id === 'medkit', 'container items persist in save');
}

saveSystem.clear('slot1');
check(saveSystem.load('slot1') === null, 'clear removes save');

console.log(fails === 0 ? '\nSAVE/LOAD SMOKE TESTS: ALL PASSED' : `\n${fails} FAILURES`);
if (fails > 0) throw new Error(`${fails} FAILURES`);
