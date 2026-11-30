/**
 * Weapon: firearms (hitscan) and melee. Ammo is drawn from the player
 * inventory (ammo_* stacks). Recoil kicks the camera; muzzle flash is a
 * brief emissive quad; impacts spawn bullet-hole decals.
 */
import * as THREE from 'three';
import { itemDef } from './ItemDefs.js';

const FLASH_DURATION = 0.08;

export class Weapon {
  constructor(def, player, engine) {
    this.def = def;
    this.player = player;
    this.engine = engine;
    this.ammo = def.magSize; // rounds in mag
    this.nextFire = 0;
    this.reloading = false;
    this.reloadUntil = 0;
    this.flashUntil = 0;

    // Muzzle flash quad (child of nothing; placed at camera each shot)
    this.flashMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.22, 0.22),
      new THREE.MeshBasicMaterial({ color: 0xfff4e0, transparent: true, depthWrite: false })
    );
    this.flashMesh.visible = false;
    this.engine.camera.add(this.flashMesh);
    this.flashMesh.position.set(0, -0.08, -0.35);
  }

  get category() { return this.def.category; }
  get damage() { return this.def.damage; }
  get range() { return this.def.range; }

  ammoReserve() {
    return this.player.inventory ? this.player.inventory.count(this.def.ammoType) : 0;
  }

  canFire() {
    return !this.reloading && this.engine.time >= this.nextFire;
  }

  reload() {
    if (this.reloading) return false;
    if (this.ammo >= this.def.magSize) return false;
    const reserve = this.ammoReserve();
    if (reserve <= 0) return false;
    this.reloading = true;
    this.reloadUntil = this.engine.time + this.def.reloadTime;
    const needed = this.def.magSize - this.ammo;
    const take = Math.min(needed, reserve);
    this.player.inventory.remove(this.def.ammoType, take);
    this.engine.ui.setAmmo(this.ammo, this.ammoReserve());
    return true;
  }

  finishReload() {
    this.reloading = false;
    const reserve = this.ammoReserve();
    const needed = this.def.magSize - this.ammo;
    const take = Math.min(needed, reserve);
    this.ammo += take;
    this.player.inventory.remove(this.def.ammoType, take);
    this.nextFire = this.engine.time + 0.2;
    this.engine.ui.setAmmo(this.ammo, this.ammoReserve());
  }

  update(dt) {
    if (this.reloading && this.engine.time >= this.reloadUntil) this.finishReload();
    if (this.flashUntil > 0) {
      this.flashUntil -= dt;
      if (this.flashUntil <= 0) this.flashMesh.visible = false;
    }
  }

  fire() {
    const def = this.def;
    if (def.category === 'melee') return this.meleeAttack();
    if (!this.canFire()) return false;
    if (this.ammo <= 0) { this.reload(); return false; }

    this.ammo--;
    this.nextFire = this.engine.time + def.fireRate;
    const kick = def.recoil * 0.0035;
    this.engine.cameraController.recoil(kick);

    const eye = this.player.getEyePosition();
    const aim = this.engine.camera.lookDirection.clone();
    // spread
    const spread = def.spread;
    const rx = (Math.random() - 0.5) * spread;
    const ry = (Math.random() - 0.5) * spread;
    const right = new THREE.Vector3().crossVectors(aim, new THREE.Vector3(0, 1, 0)).normalize();
    const up = new THREE.Vector3().crossVectors(right, aim).normalize();
    aim.add(right.multiplyScalar(rx)).add(up.multiplyScalar(ry)).normalize();

    // muzzle flash
    this.flashMesh.visible = true;
    this.flashUntil = FLASH_DURATION;

    const hit = this.engine.physics.raycastClosest(eye, aim, def.range, this.player.body);
    const result = { hit: null, fired: true, ammo: this.ammo };
    if (hit) {
      result.hit = hit;
      // zombies (Phase 5 registers themselves in engine.zombies)
      const zombie = (this.engine.zombies || []).find((z) => z.body === hit.body);
      if (zombie) {
        const dmg = this._damageForHit(def, zombie, hit);
        this.engine.decals.project(hit.point, hit.normal, 'blood', 0.5);
        zombie.takeDamage(dmg, this.player, hit.point);
      } else {
        this.engine.decals.project(hit.point, hit.normal, 'bullet', 0.7);
      }
    }
    this.engine.ui.setAmmo(this.ammo, this.ammoReserve());
    return result;
  }

  meleeAttack() {
    if (!this.canFire()) return false;
    this.nextFire = this.engine.time + defFireRate(this.def);
    const kick = 0.012;
    this.engine.cameraController.recoil(kick);
    const eye = this.player.getEyePosition();
    const aim = this.engine.camera.lookDirection.clone();
    const hit = this.engine.physics.raycastClosest(eye, aim, this.def.range, this.player.body);
    const result = { hit: null, fired: true };
    if (hit) {
      result.hit = hit;
      const zombie = (this.engine.zombies || []).find((z) => z.body === hit.body);
      if (zombie) {
        zombie.takeDamage(this.def.damage, this.player, hit.point);
        this.engine.decals.project(hit.point, hit.normal, 'blood', 0.6);
      } else {
        this.engine.decals.project(hit.point, hit.normal, 'bullet', 0.5);
      }
      // melee knock sound handled by audio later
    }
    this.engine.ui.setAmmo(this.ammo, this.ammoReserve());
    return result;
  }

  _damageForHit(def, zombie, hit) {
    // crude hit-location: normal points roughly up = torso; we don't have
    // per-part colliders, so use body-relative hit point vs zombie height
    const dmg = def.damage * def.headshotMultiplier;
    return dmg;
  }

  dispose() {
    if (this.flashMesh && this.flashMesh.parent) this.flashMesh.parent.remove(this.flashMesh);
  }
}

function defFireRate(def) { return def.fireRate || 0.5; }
