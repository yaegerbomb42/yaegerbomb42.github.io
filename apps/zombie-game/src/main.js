import * as THREE from 'three';
import { Engine } from './core/Engine.ts';
import { PhysicsWorld } from './world/PhysicsWorld.ts';
import { World } from './world/World.js';
import { Player } from './gameplay/Player.js';
import { CameraController } from './core/CameraController.ts';
import { HUD } from './gameplay/HUD.js';
import { DustParticles } from './fx/Particles.js';
import { itemDef } from './gameplay/ItemDefs.js';
import { InventoryUI } from './ui/InventoryUI.js';
import { LootUI } from './ui/LootUI.js';
import { PauseUI } from './ui/PauseUI.js';
import { DebugOverlay } from './debug/DebugOverlay.js';
import { ZombieManager } from './ai/ZombieManager.js';
import { SaveSystem } from './save/SaveSystem.ts';

const canvas = document.getElementById('canvas');

const engine = new Engine('canvas');
const physics = new PhysicsWorld();
engine.addSystem(physics);

const world = new World(engine, physics);
engine.world = world;

const hud = new HUD();
engine.ui = hud;

const player = new Player(engine, world);
engine.player = player;

const cameraController = new CameraController(engine.camera, engine.input, player.pivot);
player.bindCameraController(cameraController);

// Flashlight
const flashlight = new THREE.SpotLight(0xfff6e8, 8, 24, Math.PI / 6, 0.5, 1);
flashlight.castShadow = true;
flashlight.shadow.mapSize.width = 512;
flashlight.shadow.mapSize.height = 512;
flashlight.shadow.bias = -0.0005;
world.setFlashlight(flashlight);
player.setFlashlight(flashlight);

// UI
const inventoryUI = new InventoryUI(player, engine);
const lootUI = new LootUI(player, engine);

// Save / load
const saveSystem = new SaveSystem(world, player, zombieManager);
engine.saveSystem = saveSystem;

// Debug overlay
const debugOverlay = new DebugOverlay(engine, world, player, zombieManager);
engine.debugOverlay = debugOverlay;

let pauseUI = null;
function ensurePauseUI() {
  if (!pauseUI) {
    pauseUI = new PauseUI(player, engine, world, saveSystem, zombieManager, () => {
      pauseUI.hide();
      startGame(world.seed, world.archetypeId, world.plan.floorCount, world.condition);
    });
  }
  return pauseUI;
}

// Dust
const dust = new DustParticles(engine, 600);
world.setDust(dust);

// Zombie AI
const zombieManager = new ZombieManager(engine, world);
engine.zombieManager = zombieManager;
engine.zombies = zombieManager.zombies;

// Sound emission (for zombie perception)
let _footstepTimer = 0;
function emitFootstep() {
  if (player.dead) return;
  const moving = player.isMoving && player.currentSpeed > 4;
  const crouch = player.isCrouched;
  if (!moving) return;
  _footstepTimer -= engine.delta;
  if (_footstepTimer <= 0) {
    _footstepTimer = crouch ? 0.5 : 0.32;
    const radius = crouch ? 5 : 9;
    zombieManager.emitSound(player.getEyePosition(), 0.5, radius, 0.4, 'footstep');
  }
}

// ---- Generation ----
function startGame(seed = 'apartment-01', archetype = 'apartment', floors, condition = 'recentlyEvacuated') {
  zombieManager.populate(world.plan, condition);
  const plan = world.generate(seed, archetype, floors, condition);
  const spawn = world.playerSpawn;
  player.body.position.set(spawn.x, spawn.y, spawn.z);
  player.body.velocity.set(0, 0, 0);
  player.health = player.maxHealth;
  player.dead = false;
  player.flashlightOn = true;
  player._updateFlashlight();
  player._selectWeapon(null);
  hud.hideDeath();
  inventoryUI.hide();
  lootUI.hide();
  hud.setStatus(world.seed, world.archetypeId, world.currentFloor + 1, world.condition);
  // mouse look releases while UI is open
  if (inventoryUI.visible || lootUI.visible) {
    document.exitPointerLock();
  } else {
    canvas.requestPointerLock().catch(() => {});
  }
  cameraController.yaw = 0;
  cameraController.pitch = 0;
  hud.setAmmo('--', '--');
  hud.setItem('Flashlight');
  console.log('[DEADZONE] Generated', plan.archetypeId, '|', condition, '| seed', plan.seed, '| floors', plan.floorCount);
  return plan;
}

startGame();

// ---- Input / interaction ----
let interactCooldown = 0;

function handleInput(dt) {
  const { input } = engine;
  const just = input.consumeJust();

  // UI input priority
  if (pauseUI && pauseUI.visible) return;
  if (inventoryUI.visible) {
    if (just.interact) inventoryUI.toggle();
    return;
  }
  if (lootUI.visible) {
    if (just.interact) lootUI.hide();
    return;
  }

  if (just.flashlight) {
    const on = player.toggleFlashlight();
    hud.showPrompt(on ? 'FLASHLIGHT ON' : 'FLASHLIGHT OFF', true);
    setTimeout(() => hud.showPrompt('', false), 900);
  }

  // Quick weapon slots
  if (just.interact === false) {
    // handled below per key
  }
  if (input.keys['Digit1']) { _equipBySlot(0); input.keys['Digit1'] = false; }
  if (input.keys['Digit2']) { _equipBySlot(1); input.keys['Digit2'] = false; }
  if (input.keys['Digit3']) { _equipBySlot(2); input.keys['Digit3'] = false; }

  if (input.keys['KeyR'] && player.heldWeapon && !player.heldWeapon.reloading) {
    player.heldWeapon.reload();
  }
  input.keys['KeyR'] = false;

  if (just.leftClick && player.heldWeapon) {
    const result = player.heldWeapon.fire();
    if (result && result.fired) {
      const def = player.heldWeapon.def;
      const radius = def.category === 'melee' ? 7 : 26;
      zombieManager.emitSound(player.getEyePosition(), 1.0, radius, 1.2, def.category === 'melee' ? 'melee' : 'gunshot');
    }
  }

  if (just.interact && interactCooldown <= 0 && !player.dead) {
    interactCooldown = 0.4;
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(new THREE.Vector2(0, 0), engine.camera);

    // 1. Containers (loot)
    const containerHits = raycaster.intersectObjects(
      world.containers.map((c) => c.mesh), true
    );
    if (containerHits.length) {
      const mesh = containerHits[0].object;
      // find container owning this mesh
      let container = null;
      let node = mesh;
      while (node && !container) {
        if (node.userData.container) container = node.userData.container;
        node = node.parent;
      }
      if (container) {
        container.toggle();
        if (container.open) lootUI.setContainer(container);
        else lootUI.hide();
        hud.showPrompt(container.open ? 'SEARCH' : 'CLOSE', true);
        setTimeout(() => hud.showPrompt('', false), 700);
        return;
      }
    }

    // 2. Doors
    const doorHits = raycaster.intersectObjects(world.doors.map((d) => d.group), true);
    if (doorHits.length) {
      const hit = doorHits[0];
      const door = world.doors.find((d) => d.group === hit.object || d.group === hit.object.parent);
      if (door && door.data) {
        if (door.data.locked) {
          hud.showPrompt('LOCKED', true);
          setTimeout(() => hud.showPrompt('', false), 800);
          return;
        }
        const opening = world.toggleDoor(door);
        zombieManager.emitSound(door.group.position, 0.6, 10, 0.5, 'door');
        hud.showPrompt(opening ? 'DOOR OPEN' : 'DOOR CLOSED', true);
        setTimeout(() => hud.showPrompt('', false), 700);
        return;
      }
    }

    // 3. Light bulbs (toggle practical)
    const bulbHits = raycaster.intersectObjects(world.lightBulbs, true);
    if (bulbHits.length) {
      const bulb = bulbHits[0].object;
      if (bulb.userData.light) {
        const light = bulb.userData.light;
        light.enabled = !light.enabled;
        bulb.material.emissive = light.enabled ? new THREE.Color(0xfff4e0) : new THREE.Color(0x2a221a);
        hud.showPrompt(light.enabled ? 'LIGHT ON' : 'LIGHT OFF', true);
        setTimeout(() => hud.showPrompt('', false), 700);
        return;
      }
    }

    // 4. Stairs
    const stairHits = raycaster.intersectObjects(world.stairs.map((s) => s.mesh), true);
    if (stairHits.length) {
      const target = world.currentFloor + 1;
      let ok = world.goToFloor(target, player);
      if (!ok) ok = world.goToFloor(0, player);
      if (ok) {
        hud.showPrompt(`FLOOR ${world.currentFloor + 1}`, true);
        setTimeout(() => hud.showPrompt('', false), 900);
        hud.setStatus(world.seed, world.archetypeId, world.currentFloor + 1, world.condition);
      }
      return;
    }

    hud.showPrompt('NOTHING HERE', true);
    setTimeout(() => hud.showPrompt('', false), 700);
  }

  if (interactCooldown > 0) interactCooldown = Math.max(0, interactCooldown - dt);
}

function _equipBySlot(index) {
  if (player.dead) return;
  const weapons = player.inventory.items.filter(
    (i) => itemDef(i.id).category === 'weapon' || itemDef(i.id).category === 'melee'
  );
  const w = weapons[index];
  if (w) player._selectWeapon(w.id);
  else if (index === 0) player._selectWeapon(null);
}

function updateDoors(dt) {
  world.doors.forEach((d) => {
    const slab = d.group;
    const targetYaw = d.data.open ? -Math.PI / 2 : 0;
    slab.rotation.y += (targetYaw - slab.rotation.y) * dt * 5;
  });
}

engine.onPlayerDamaged = (health, amount, source) => {
  hud.showPrompt(`DAMAGED ${Math.round(amount)}  HEALTH ${Math.round(health)}`, true);
  setTimeout(() => hud.showPrompt('', false), 1000);
};

const _animate = () => {
  const dt = engine.delta;
  ensurePauseUI();
  handleInput(dt);
  emitFootstep();
  player.update(dt);
  player.updateWeapon(dt);
  cameraController.update(dt, player);
  updateDoors(dt);
  world.update(dt);
  zombieManager.update(dt, player);
  debugOverlay.update();
  hud.updateStamina(player.stamina / player.maxStamina);
  if (player.heldWeapon) hud.setItem(player.heldWeapon.def.label);
  if (zombieManager.zombies.length) hud.setAmmo(
    player.heldWeapon ? `${player.heldWeapon.ammo}` : '--',
    player.heldWeapon ? `${player.heldWeapon.ammoReserve()}` : `--  Z:${zombieManager.zombies.length}`
  );
};

engine.addSystem({
  update(dt) {
    _animate();
  },
});

window.addEventListener('beforeunload', () => {
  engine.dispose();
  inventoryUI.destroy();
  lootUI.destroy();
  if (pauseUI) pauseUI.destroy();
  debugOverlay.destroy();
});

engine.start();
console.log('[DEADZONE] Engine started.');
