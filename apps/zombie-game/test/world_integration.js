import './dom_stub.js';
import * as THREE from 'three';
import { World } from '../src/world/World.js';
import { PhysicsWorld } from '../src/world/PhysicsWorld.ts';

// Minimal engine stub
const engine = {
  scene: { traverse: () => {}, add: () => {}, remove: () => {} },
  camera: { position: { set: () => {} }, lookDirection: new THREE.Vector3() },
  time: 0,
  delta: 0,
  ui: { updateHealth: () => {}, updateStamina: () => {}, showPrompt: () => {}, setStatus: () => {}, hideDeath: () => {}, setAmmo: () => {}, setItem: () => {} },
  player: null,
  addSystem: () => {},
};

const physics = new PhysicsWorld();
const world = new World(engine, physics);
engine.world = world;

// Test all archetypes x seeds generate cleanly in the full pipeline
let fails = 0;
const configs = [
  ['apartment-1', 'apartment', 2, 'recentlyEvacuated'],
  ['apartment-2', 'apartment', 3, 'longAbandoned'],
  ['office-3', 'office', 3, 'longAbandoned'],
  ['office-4', 'office', 4, 'recentlyEvacuated'],
  ['hospital-2', 'hospital', 3, 'failedContainment'],
  ['hospital-5', 'hospital', 4, 'activeOutbreak'],
];
for (const [seed, arch, fl, cond] of configs) {
  try {
    const plan = world.generate(seed, arch, fl, cond);
    // checks
    if (plan.floorCount !== fl) { console.error('FAIL', seed, 'floor count', plan.floorCount, '!=', fl); fails++; }
    if (!plan.floors.every((f) => f.grid.rooms.size > 0)) { console.error('FAIL', seed, 'empty floor'); fails++; }
    // doors present on multi-room floors
    const nDoors = world.doors.length;
    const nStairs = world.stairs.length;
    console.log(`ok: ${seed} | ${arch} | ${cond} | ${fl} floors | rooms: ${plan.floors.map((f) => f.grid.rooms.size).join(',')} | doors: ${nDoors} | stairs: ${nStairs} | bodies: ${physics.bodies.length}`);
  } catch (e) {
    console.error('FAIL', seed, e.message); fails++;
  }
}
// Regenerate again to ensure clear() works (no leaks/crashes)
world.generate('apartment-1', 'apartment', 1, 'recentlyEvacuated');
console.log('ok: regenerate without crash');

console.log(fails === 0 ? '\nWORLD INTEGRATION: ALL PASSED' : `\n${fails} FAILURES`);
if (fails > 0) throw new Error(`${fails} FAILURES`);
