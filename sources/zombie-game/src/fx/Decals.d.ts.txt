/**
 * Decal system: projects stain/impact decals onto surfaces at raycast hit points.
 * Implemented as oriented quads with alpha textures (blood, bullet holes, scuffs,
 * water stains) in a ring buffer; old decals fade out to bound draw cost.
 */
import * as THREE from 'three';
import { DecalTextures } from './DecalTextures.js';

export class DecalSystem {
  constructor(engine: { scene: THREE.Scene; time: number }, materials: unknown, rng: { next(): number });
  engine: { scene: THREE.Scene; time: number };
  scene: THREE.Scene;
  materials: unknown;
  textures: DecalTextures;
  decals: Array<{ mesh: THREE.Mesh; born: number; type: string; life: number }>;
  _group: THREE.Group;
  _baseMaterial: THREE.MeshStandardMaterial;

  project(point: THREE.Vector3, normal: THREE.Vector3, type?: string, scale?: number): THREE.Mesh | null;
  update(dt: number): void;
  clear(): void;
  dispose(): void;
}