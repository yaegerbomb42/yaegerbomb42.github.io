/**
 * World generation and management
 */
import { Grid } from '../gen/Grid.js';
import { NavGrid } from '../ai/NavGrid.js';
import type { Engine } from '../core/Engine.js';
import { PhysicsWorld } from './PhysicsWorld.ts';
import { DecalSystem } from '../fx/Decals.js';
import { LightingManager } from '../lighting/LightingManager.js';
import * as THREE from 'three';
import * as CANNON from 'cannon-es';

interface DoorData {
  open: boolean;
  floor: number;
  roomId: number;
  side: string;
  x: number;
  z: number;
  locked: boolean;
}

interface Door {
  data: DoorData;
  body: CANNON.Body;
  group: THREE.Group;
}

interface ContainerData {
  kind: string;
  roomKey: string;
  open: boolean;
  lootGenerated: boolean;
  items: Array<{ id: string; qty: number; condition: string }>;
}

interface FloorPlan {
  index: number;
  grid: Grid;
  nav: NavGrid;
  ceilingHeight: number;
  width: number;
  depth: number;
}

interface BuildingPlan {
  floors: FloorPlan[];
  seed: string;
  archetypeId: string;
  condition: string;
  entrance: { x: number; z: number } | null;
}

export class World {
  constructor(engine: Engine, physics: PhysicsWorld);
  engine: Engine;
  physics: PhysicsWorld;
  decals: DecalSystem;
  lighting: LightingManager;
  seed: string;
  archetypeId: string;
  condition: string;
  plan: BuildingPlan | null;
  currentFloor: number;
  doors: Door[];
  containers: ContainerData[];
  lightBulbs: Array<{
      userData: {
        light: { enabled: boolean } | null;
        lightBulb: boolean;
      };
      material?: THREE.Material | THREE.Material[];
      position: THREE.Vector3;
    }>;
  stairs: Array<{ mesh: THREE.Mesh; floor: number; x: number; z: number }>;
  _deadZombies: Array<{ type: string; x: number; z: number }>;
  playerSpawn: { x: number; y: number; z: number } | null;
  dust: unknown;

  generate(seed: string, archetypeId: string, floorCount: number, condition?: string): BuildingPlan;
  getFloorGrid(floor: number): Grid | null;
  goToFloor(floor: number, player?: unknown): boolean;
  toggleDoor(door: Door): void;
  doorAt(position: THREE.Vector3, maxDist?: number): Door | null;
  setDust(particles: unknown): void;
  update(dt: number): void;
  clear(): void;
  dispose(): void;
  _setupBuildingLighting(): void;
}