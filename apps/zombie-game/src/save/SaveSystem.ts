import * as THREE from 'three';
import type { World } from '../world/World.d.ts';
import type { Player } from '../gameplay/Player.js';
import type { ZombieManager } from '../ai/ZombieManager.ts';

/**
 * Compact world-delta persistence (localStorage).
 * Saves: seed/archetype/condition, floor, player state (pos, health,
 * stamina, inventory, equipped), and world deltas (door states, container
 * contents/looted state, dead zombies, light states).
 * Regenerates the building deterministically on load, then applies deltas.
 */
const PREFIX = 'deadzone_save_';

export interface SaveData {
    version: number;
    ts: number;
    seed: string;
    archetypeId: string;
    condition: string;
    currentFloor: number;
  player: {
    x: number;
    z: number;
    health: number;
    stamina: number;
    flashlightOn: boolean;
    inventory: Array<{ id: string; qty: number; condition: string }>;
    equipped: string | null;
  };
  worldDelta: {
    doors: Record<string, boolean>;
    containers: Record<number, {
      kind: string;
      roomKey: string;
      open: boolean;
      lootGenerated: boolean;
      items: Array<{ id: string; qty: number; condition: string }>;
    }>;
    deadZombies: Array<{ type: string; x: number; z: number; floor: number }>;
    lights: Record<number, boolean>;
  };
}

export class SaveSystem {
  private world: World;
  private player: Player;
  private zombieManager: ZombieManager;

  constructor(world: World, player: Player, zombieManager: ZombieManager) {
    this.world = world;
    this.player = player;
    this.zombieManager = zombieManager;
  }

  slotKey(slot: string): string {
    return PREFIX + slot;
  }

  availableSlots(): string[] {
    const out: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(PREFIX)) out.push(k.slice(PREFIX.length));
    }
    return out;
  }

  save(slot: string): SaveData {
        const world = this.world;
        const player = this.player;
        const zm = this.zombieManager;

        const doors: Record<string, boolean> = {};
        world.doors.forEach((d, i) => {
          doors[`f${d.data.floor}-i${i}`] = d.data.open;
        });

        const containers: Record<number, {
          kind: string;
          roomKey: string;
          open: boolean;
          lootGenerated: boolean;
          items: Array<{ id: string; qty: number; condition: string }>;
        }> = {};
        world.containers.forEach((c, i) => {
          containers[i] = {
            kind: c.kind,
            roomKey: c.roomKey,
            open: c.open,
            lootGenerated: c.lootGenerated,
            items: c.items.map((it: { id: string; qty: number; condition: string }) => ({ id: it.id, qty: it.qty, condition: it.condition })),
          };
        });

        const deadZombies = zm.zombies
          .filter((z) => z.dead)
          .map((z) => ({
            type: z.typeId,
            x: z.body.position.x,
            z: z.body.position.z,
            floor: world.currentFloor,
          }));

        const lights: Record<number, boolean> = {};
        world.lightBulbs.forEach((b, i) => {
          const light = b.userData.light;
          lights[i] = light ? light.enabled : true;
        });

        const save: SaveData = {
          version: 1,
          ts: Date.now(),
          seed: world.seed,
          archetypeId: world.archetypeId,
          condition: world.condition,
          currentFloor: world.currentFloor,
          player: {
            x: player.body.position.x,
            z: player.body.position.z,
            health: player.health,
            stamina: player.stamina,
            flashlightOn: player.flashlightOn,
            inventory: player.inventory.items.map((it: { id: string; qty: number; condition: string }) => ({
              id: it.id, qty: it.qty, condition: it.condition,
            })),
            equipped: player._weaponEquipId || null,
          },
          worldDelta: { doors, containers, deadZombies, lights },
        };
        localStorage.setItem(this.slotKey(slot), JSON.stringify(save));
        return save;
      }

  load(slot: string): SaveData | null {
    const raw = localStorage.getItem(this.slotKey(slot));
    if (!raw) return null;
    const save = JSON.parse(raw);
    if (!save || save.version !== 1) return null;
    return save as SaveData;
  }

  /** Apply a loaded save to a freshly generated world. Returns the save. */
  apply(save: SaveData, player: Player): SaveData {
    const world = this.world;

    // Player state
    player.body.position.set(save.player.x, 0.6, save.player.z);
    player.body.velocity.set(0, 0, 0);
    player.health = save.player.health;
    player.stamina = save.player.stamina;
    player.flashlightOn = save.player.flashlightOn !== false;
    player._updateFlashlight();

    // Inventory
    player.inventory.items = [];
    player.inventory._weaponEquipId = null;
    player.heldWeapon = null;
    (save.player.inventory || []).forEach((it) => {
      player.inventory.items.push({ id: it.id, qty: it.qty, condition: it.condition });
    });
    player.inventory._emit();
    if (save.player.equipped) player._selectWeapon(save.player.equipped);

    // Floor
    world.currentFloor = save.currentFloor;

    // Door states
          world.doors.forEach((d, i) => {
            const key = `f${d.data.floor}-i${i}`;
            if (save.worldDelta.doors[key] !== undefined) {
              d.data.open = save.worldDelta.doors[key];
              d.body.collisionResponse = !d.data.open;
              // snap visual
              d.group.rotation.y = d.data.open ? -Math.PI / 2 : 0;
            }
          });

    // Container states
    world.containers.forEach((c, i) => {
      const s = save.worldDelta.containers[i];
      if (s) {
        c.open = s.open;
        c.lootGenerated = s.lootGenerated;
        c.items = (s.items || []).map((it) => ({ id: it.id, qty: it.qty, condition: it.condition }));
      }
    });

    // Dead zombies: record positions so they don't respawn
    world._deadZombies = (save.worldDelta.deadZombies || []).map((z) => ({
      type: z.type, x: z.x, z: z.z,
    }));

    // Light states
          world.lightBulbs.forEach((b, i) => {
            const s = save.worldDelta.lights;
            if (s[i] !== undefined && b.userData.light) {
              b.userData.light.enabled = s[i];
              if (b.material && 'emissive' in b.material) {
                (b.material as THREE.MeshStandardMaterial).emissive = s[i] ? new THREE.Color(0xfff4e0) : new THREE.Color(0x2a221a);
              }
            }
          });

    // Teleport player to correct floor height
          if (world.plan) {
            const floorH = world.plan.floors[world.currentFloor].ceilingHeight;
            player.body.position.y = floorH * 0.6;
          }

    return save;
  }

  clear(slot: string): void {
    localStorage.removeItem(this.slotKey(slot));
  }
}