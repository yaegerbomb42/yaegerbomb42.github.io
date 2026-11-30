/**
 * Player declaration file
 */
import * as CANNON from 'cannon-es';
import * as THREE from 'three';
import { Inventory } from '../gameplay/Inventory.js';
import { Weapon } from '../gameplay/Weapon.js';

export interface Player {
  engine: unknown;
  world: unknown;
  input: unknown;
  radius: number;
  heightStand: number;
  heightCrouch: number;
  _targetHeight: number;
  _currentHeight: number;
  body: CANNON.Body;
  pivot: THREE.Object3D;
  speedWalk: number;
  speedRun: number;
  speedCrouch: number;
  currentSpeed: number;
  isCrouched: boolean;
  isMoving: boolean;
  health: number;
  maxHealth: number;
  stamina: number;
  maxStamina: number;
  flashlightOn: boolean;
  flashlight: THREE.SpotLight | null;
  inventory: Inventory;
  heldWeapon: Weapon | null;
  _weaponEquipId: string | null;
  currentFloor: number;
  
  bindCameraController(cameraController: unknown): void;
  setFlashlight(enabled: boolean): void;
  toggleFlashlight(): void;
  _updateFlashlight(): void;
  getEyePosition(): THREE.Vector3;
  _selectWeapon(slotId: string): void;
  takeDamage(amount: number, source?: string): void;
}