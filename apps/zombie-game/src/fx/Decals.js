/**
 * Decal system: projects stain/impact decals onto surfaces at raycast hit points.
 * Implemented as oriented quads with alpha textures (blood, bullet holes, scuffs,
 * water stains) in a ring buffer; old decals fade out to bound draw cost.
 */
import * as THREE from 'three';
import { DecalTextures } from './DecalTextures.js';

const MAX_DECALS = 160;
const DECAL_LIFE = 12; // seconds before fade

const SIZES = {
  blood: 0.45, 'blood:dried': 0.45, bullet: 0.14, scuff: 0.5, water: 0.9,
};

export class DecalSystem {
  constructor(engine, materials, rng) {
    this.engine = engine;
    this.scene = engine.scene;
    this.materials = materials;
    this.textures = new DecalTextures(rng);
    this.decals = []; // {mesh, born, type, life}
    this._group = new THREE.Group();
    this._group.name = 'decals';
    this.scene.add(this._group);

    const base = new THREE.MeshStandardMaterial({
      transparent: true,
      alphaTest: 0.005,
      depthWrite: false,
      depthTest: true,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    });
    this._baseMaterial = base;
  }

  project(point, normal, type = 'blood', scale = 1.0) {
    if (this.decals.length >= MAX_DECALS) {
      const old = this.decals.shift();
      if (old && old.mesh && old.mesh.parent) this._group.remove(old.mesh);
    }
    const tex = this.textures.get(type);
    const mat = this._baseMaterial.clone();
    mat.alphaMap = tex;
    mat.transparent = true;
    const size = SIZES[type] * scale;
    const geo = new THREE.PlaneGeometry(size, size);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(point);
    // orient quad to face the surface normal
    mesh.lookAt(point.clone().add(normal));
    mesh.rotateAroundWorldNormal? null : null;
    // random roll around normal
    const roll = this.textures.rng.next() * Math.PI * 2;
    mesh.rotateOnWorldAxis(normal, roll);
    mesh.position.addScaledVector(normal, 0.02); // off surface to fight z-fighting
    mesh.userData = { type: 'decal', decalType: type, born: this.engine.time };
    this._group.add(mesh);
    this.decals.push({ mesh, born: this.engine.time, type, life: DECAL_LIFE });
    return mesh;
  }

  update(dt) {
    const now = this.engine.time;
    let changed = false;
    for (let i = this.decals.length - 1; i >= 0; i--) {
      const d = this.decals[i];
      const age = now - d.born;
      if (age > d.life) {
        if (d.mesh.parent) this._group.remove(d.mesh);
        d.mesh.material.dispose();
        d.mesh.geometry.dispose();
        this.decals.splice(i, 1);
        changed = true;
        continue;
      }
      const t = 1 - age / d.life;
      const m = d.mesh.material;
      if (m) m.opacity = Math.max(0, t);
    }
  }

  clear() {
    this.decals.forEach((d) => {
      if (d.mesh.parent) this._group.remove(d.mesh);
      d.mesh.material.dispose();
      d.mesh.geometry.dispose();
    });
    this.decals = [];
  }

  dispose() {
    this.clear();
    if (this._group.parent) this.scene.remove(this._group);
  }
}
