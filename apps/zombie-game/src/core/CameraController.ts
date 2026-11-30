/**
 * First-person camera: yaw/pitch from mouse, head bob while moving,
 * crouch height transition, idle sway. Driven off a pivot owned by the Player.
 */
import * as THREE from 'three';
import type { Input } from '../core/Input.ts';
import type { Player } from '../gameplay/Player.js';
import { lerp, clamp, DEG2RAD } from '../core/MathUtils.ts';

export class CameraController {
  public camera: THREE.Camera;
  public input: Input;
  public pivot: THREE.Object3D | null;

  public yaw: number = 0;
  public pitch: number = 0;

  public sensitivity: number = 0.0026;
  public pitchMin: number = -82 * DEG2RAD;
  public pitchMax: number = 55 * DEG2RAD;

  // Head bob
  public bobEnabled: boolean = true;
  public bobSpeed: number = 14;
  public bobAmountWalk: number = 0.012;
  public bobAmountRun: number = 0.022;
  private _bobTime: number = 0;

  // Stance
  public eyeHeightStand: number = 1.62;
  public eyeHeightCrouch: number = 1.12;
  private _targetEyeHeight: number;
  private _currentEyeHeight: number;

  // Idle sway
  public swayAmount: number = 0.012;
  public swaySpeed: number = 1.8;
  private _time: number = 0;
  private _recoil: number = 0;

  constructor(camera: THREE.Camera, input: Input, pivot: THREE.Object3D | null) {
    this.camera = camera;
    this.input = input;
    this.pivot = pivot; // THREE.Object3D synced with physics body by Player

    this._targetEyeHeight = this.eyeHeightStand;
    this._currentEyeHeight = this.eyeHeightStand;

    this.camera.rotation.order = 'YXZ';
    if (this.pivot) this.pivot.rotation.order = 'YXZ';
  }

  update(dt: number, player: Player | null): void {
    const d = this.input.consumeMouseDelta();
    const moveSpeed = player ? player.currentSpeed : 0;
    const isMoving = player ? player.isMoving : false;
    const isCrouched = player ? player.isCrouched : false;

    // Rotation
    this.yaw -= d.dx * this.sensitivity;
    this.pitch = clamp(this.pitch + d.dy * this.sensitivity, this.pitchMin, this.pitchMax);

    if (this.pivot) {
      this.pivot.rotation.y = -this.yaw;
      this.pivot.rotation.x = this.pitch;
    }
    this.camera.rotation.y = -this.yaw;
    this.camera.rotation.x = this.pitch + this._recoil;
    this._recoil *= Math.exp(-dt * 12);

    // Stance height (smooth)
    this._targetEyeHeight = isCrouched ? this.eyeHeightCrouch : this.eyeHeightStand;
    this._currentEyeHeight = lerp(this._currentEyeHeight, this._targetEyeHeight, dt * 10);

    // Base position from pivot (physics-synced)
    if (this.pivot) {
      this.camera.position.copy(this.pivot.position);
    }
    this.camera.position.y += this._currentEyeHeight;

    // Head bob
    if (this.bobEnabled && isMoving && moveSpeed > 0.05) {
      const amt = moveSpeed > 4 ? this.bobAmountRun : this.bobAmountWalk;
      this._bobTime += dt * (this.bobSpeed * (moveSpeed > 4 ? 1.3 : 1));
      const bob = Math.sin(this._bobTime) * amt * (moveSpeed / 5);
      const lean = Math.cos(this._bobTime * 2) * amt * 0.35 * (moveSpeed / 5);
      this.camera.position.y += bob;
      this.camera.position.z += lean; // roll-ish offset (camera is not rolled, just shifted)
    }

    // Idle breathing sway
    this._time += dt;
    const sway = Math.sin(this._time * this.swaySpeed) * this.swayAmount * 0.6;
    const swayZ = Math.cos(this._time * this.swaySpeed) * this.swayAmount * 0.3;
    this.camera.position.x += sway;
    this.camera.position.z += swayZ;

    this.camera.updateMatrixWorld();
  }

  recoil(amount: number): void {
    this._recoil += amount;
  }

  get lookDirection(): THREE.Vector3 {
    const dir = new THREE.Vector3(0, 0, -1);
    dir.applyEuler(this.camera.rotation);
    return dir;
  }
}