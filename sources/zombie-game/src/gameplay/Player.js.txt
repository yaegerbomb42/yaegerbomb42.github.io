import * as CANNON from 'cannon-es';
import * as THREE from 'three';
import { lerp, clamp } from '../core/MathUtils.ts';
import { itemDef } from './ItemDefs.js';
import { Weapon } from './Weapon.js';

/**
 * First-person player: physics body (cylinder), movement (walk/run/crouch),
 * stamina, health, flashlight, interaction range.
 */
export class Player {
  constructor(engine, world) {
    this.engine = engine;
    this.world = world;
    this.input = engine.input;

    // --- Physics body (capsule approximated by cylinder) ---
    this.radius = 0.34;
    this.heightStand = 1.78;
    this.heightCrouch = 1.28;
    this._targetHeight = this.heightStand;
    this._currentHeight = this.heightStand;

    const shape = new CANNON.Cylinder(this.radius, this.radius, this.heightStand, 12);
    this.body = new CANNON.Body({
      mass: 65,
      shape,
      linearDamping: 0.35,
      angularDamping: 0.9,
      allowSleep: false,
    });
    this.body.position.set(0, this.heightStand / 2, 0);
    this.body.fixedRotation = true;
    this.body.collisionResponse = true;

    if (world && world.physics) world.physics.addBody(this.body);

    // --- Camera pivot (physics-synced; CameraController renders offsets into it) ---
    this.pivot = new THREE.Object3D();
    this.pivot.position.copy(this.body.position);
    this.engine.scene.add(this.pivot);

    // --- Stats ---
    this.speedWalk = 2.6;
    this.speedRun = 5.4;
    this.speedCrouch = 1.5;
    this.currentSpeed = this.speedWalk;
    this.isCrouched = false;
    this.isMoving = false;

    this.stamina = 100;
    this.maxStamina = 100;
    this.staminaRegenDelay = 0.6;
    this._staminaTimer = 0;

    this.health = 100;
    this.maxHealth = 100;
    this.dead = false;
    this.bleeding = 0;

    this.flashlightOn = true;
    this.flashlight = null;
    this.interactRange = 3.2;

    this.heldWeapon = null;
    this.inventory = null;
    this._weaponEquipId = null;
    this.cameraController = null;

    // initial ui
    this._updateHUD();
  }

  bindCameraController(controller) {
    this.cameraController = controller;
  }

  setFlashlight(light) {
    this.flashlight = light;
    this._updateFlashlight();
  }

  toggleFlashlight() {
    this.flashlightOn = !this.flashlightOn;
    this._updateFlashlight();
    return this.flashlightOn;
  }

  _updateFlashlight() {
    if (this.flashlight) this.flashlight.visible = this.flashlightOn;
  }

  getEyePosition() {
    const h = this.cameraController ? this.cameraController._currentEyeHeight : this.heightStand / 2;
    return new THREE.Vector3(this.body.position.x, this.body.position.y + h, this.body.position.z);
  }

  _selectWeapon(id) {
    if (this._weaponEquipId === id) return;
    if (this.heldWeapon) {
      this.heldWeapon.dispose();
      this.heldWeapon = null;
    }
    this._weaponEquipId = null;
    if (!id) return;
    const def = itemDef(id);
    if (def.category === 'weapon' || def.category === 'melee') {
      this.heldWeapon = new Weapon(def, this, this.engine);
      this._weaponEquipId = id;
    }
    if (this.engine.ui) this.engine.ui.setAmmo(
      this.heldWeapon ? this.heldWeapon.ammo : '--',
      this.heldWeapon ? this.heldWeapon.ammoReserve() : '--'
    );
  }

  takeDamage(amount, source = 'unknown') {
    if (this.dead) return;
    this.health = clamp(this.health - amount, 0, this.maxHealth);
    if (amount > 12) this.bleeding = 5;
    this._updateHUD();
    if (this.health <= 0) this.die();
    if (this.engine.onPlayerDamaged) this.engine.onPlayerDamaged(this.health, amount, source);
  }

  die() {
    this.dead = true;
    this.body.velocity.set(0, 0, 0);
    this.body.angularVelocity.set(0, 0, 0);
    if (this.engine.ui) this.engine.ui.showDeath();
  }

  heal(amount) {
    this.health = clamp(this.health + amount, 0, this.maxHealth);
    this._updateHUD();
  }

  _updateHUD() {
    if (this.engine.ui) {
      this.engine.ui.updateHealth(this.health / this.maxHealth);
      this.engine.ui.updateStamina(this.stamina / this.maxStamina);
    }
  }

  update(dt) {
    if (this.dead) {
      this.body.velocity.set(0, 0, 0);
      if (this.cameraController) {
        this.cameraController.update(dt, this);
      }
      return;
    }

    const input = this.input;
    const moveForward = (input.isPressed('KeyW') ? 1 : 0) - (input.isPressed('KeyS') ? 1 : 0);
    const moveRight = (input.isPressed('KeyD') ? 1 : 0) - (input.isPressed('KeyA') ? 1 : 0);
    const sprint = (input.isPressed('ShiftLeft') || input.isPressed('ShiftRight'));
    const crouch = (input.isPressed('ControlLeft') || input.isPressed('ControlRight'));

    if (crouch !== this.isCrouched) {
      this.isCrouched = crouch;
      this._targetHeight = this.isCrouched ? this.heightCrouch : this.heightStand;
    }
    this._currentHeight = lerp(this._currentHeight, this._targetHeight, dt * 7);

    let desired = this.speedWalk;
    if (this.isCrouched) desired = this.speedCrouch;
    else if (sprint) desired = this.speedRun;
    this.currentSpeed = lerp(this.currentSpeed, desired, dt * 10);

    // Wish direction in world space from camera yaw
    const yaw = this.cameraController ? this.cameraController.yaw : 0;
    const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
    const right = new THREE.Vector3(Math.cos(yaw), 0, Math.sin(yaw));
    const wish = new THREE.Vector3(
      forward.x * moveForward + right.x * moveRight,
      0,
      forward.z * moveForward + right.z * moveRight
    );
    if (wish.lengthSq() > 0) wish.normalize();

    this.isMoving = wish.lengthSq() > 0.01;

    // Velocity-based movement force
    const wishVel = wish.multiplyScalar(this.currentSpeed);
    const curVel = new CANNON.Vec3(this.body.velocity.x, 0, this.body.velocity.z);
    const accel = 1500;
    const force = new CANNON.Vec3(
      (wishVel.x - curVel.x) * this.body.mass * accel * dt,
      0,
      (wishVel.z - curVel.z) * this.body.mass * accel * dt
    );
    this.body.applyForce(force, this.body.position);

    // Speed clamp
    const spd = Math.sqrt(this.body.velocity.x ** 2 + this.body.velocity.z ** 2);
    const maxSpd = this.currentSpeed * 1.2;
    if (spd > maxSpd) {
      const s = maxSpd / spd;
      this.body.velocity.x *= s;
      this.body.velocity.z *= s;
    }

    // Stamina
    const sprinting = sprint && this.isMoving && this.stamina > 0 && !this.isCrouched && this.currentSpeed > 4;
    if (sprinting) {
      this.stamina = Math.max(0, this.stamina - dt * 38);
      this._staminaTimer = this.staminaRegenDelay;
    } else {
      if (this._staminaTimer > 0) this._staminaTimer -= dt;
      else if (this.stamina < this.maxStamina) {
        this.stamina = Math.min(this.maxStamina, this.stamina + dt * 24);
      }
    }

    // Bleed
    if (this.bleeding > 0) {
      this.bleeding = Math.max(0, this.bleeding - dt);
      this.takeDamage(dt * 1.2, 'bleed');
    }

    // Sync pivot + camera
    this.pivot.position.lerp(this.body.position, dt * 14);
    this.pivot.position.y = this.body.position.y;
    this.pivot.position.x = this.body.position.x;
    this.pivot.position.z = this.body.position.z;

    if (this.cameraController) {
      this.cameraController.update(dt, this);
    }

    // Flashlight follows eye
    if (this.flashlight) {
      const eye = this.getEyePosition();
      this.flashlight.position.copy(eye);
      const target = eye.clone().add(this.engine.camera.lookDirection.clone().multiplyScalar(10));
      this.flashlight.target.position.copy(target);
      this.flashlight.target.updateMatrixWorld();
      this.flashlight.visible = this.flashlightOn;
    }

    this._updateHUD();
  }

  updateWeapon(dt) {
    if (this.heldWeapon) this.heldWeapon.update(dt);
  }
}
