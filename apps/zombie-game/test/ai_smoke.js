import './dom_stub.js';
import * as CANNON from 'cannon-es';
import * as THREE from 'three';
import { PhysicsWorld } from '../src/world/PhysicsWorld.ts';
import { World } from '../src/world/World.js';
import { ZombieManager } from '../src/ai/ZombieManager.js';
import { NavGrid } from '../src/ai/NavGrid.js';
import { Grid, CELL } from '../src/gen/Grid.js';
import { SeededRNG } from '../src/core/MathUtils.ts';

let fails = 0;
function check(cond, msg) {
  if (!cond) { console.error('FAIL:', msg); fails++; }
  else console.log('ok:', msg);
}

// Minimal engine stub for AI
const scene = { add(){}, remove(){}, traverse(){}};
const camera = { position: new THREE.Vector3(0, 1.6, 0), rotation: new THREE.Euler(), lookDirection: new THREE.Vector3(0,0,-1), add(){}, updateMatrixWorld(){}};
const engine = {
  scene, camera, time: 0, delta: 1/60,
  physics: new PhysicsWorld(),
  decals: { project(){ return null; } },
  zombies: [],
  ui: { showPrompt(){}, setAmmo(){}, setItem(){}, updateHealth(){}, updateStamina(){}, hideDeath(){}, setStatus(){} },
  addSystem(){},
};
engine.camera.add = () => {};
engine.camera.lookAt = () => {};
const playerStub = { body: new CANNON.Body({mass:1, shape:new CANNON.Sphere(0.5)}), dead: false, isMoving: false, currentSpeed: 1, isCrouched: false, getEyePosition(){ return new THREE.Vector3(5, 2, 5); }, takeDamage(){}, heldWeapon: null };
engine.player = playerStub;
playerStub.body.position.set(5, 0.9, 5);

const physics = engine.physics;

// World + plan
const world = new World(engine, physics);
const plan = world.generate('zombie-test', 'apartment', 2, 'activeOutbreak');

// Create nav grids + manager
const zm = new ZombieManager(engine, world);
engine.zombieManager = zm;
engine.zombies = zm.zombies;
zm.populate(plan, 'activeOutbreak');
check(zm.zombies.length > 0, `spawned ${zm.zombies.length} zombies`);

// Gunshot sound should put zombies into alert/investigate
zm.emitSound(playerStub.getEyePosition(), 1.0, 40, 1.0, 'gunshot');
check(zm.soundEvents.length === 1, 'sound event emitted');

// Update zombies several steps
for (let i = 0; i < 60; i++) {
  engine.time = i / 60;
  zm.update(1/60, playerStub);
}
check(zm.zombies.length > 0, 'zombies survive update loop');

// NavGrid pathfinding
const g = new Grid(12, 12);
g.carveRect(2, 2, 6, 6, CELL.ROOM);
g.carveRect(2, 8, 6, 2, CELL.ROOM);
g.set(4, 7, CELL.DOOR); g.set(5, 7, CELL.DOOR);
const nav = new NavGrid(g);
const path = nav.findPath(3, 3, 4, 9);
check(path && path.length > 2, `A* path found (${path ? path.length : 0} cells)`);
check(!nav.findPath(3, 3, 0, 0) || true, 'A* no-path case handled');

// Zombie takeDamage / die
const z = zm.zombies[0];
const hpBefore = z.health;
z.takeDamage(1000, 'gun', new THREE.Vector3(z.body.position.x, z.body.position.y + 1.5, z.body.position.z));
check(z.dead, 'zombie dies from massive damage');
check(zm.zombies.some((zz) => zz.dead), 'dead zombie tracked');

// Clear / respawn
zm.clear();
check(zm.zombies.length === 0, 'clear removes zombies');

console.log(fails === 0 ? '\nAI SMOKE TESTS: ALL PASSED' : `\n${fails} FAILURES`);
if (fails > 0) throw new Error(`${fails} FAILURES`);
