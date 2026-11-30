/**
 * Realizes a BuildingPlan into Three.js geometry + Cannon bodies.
 * Merges walls/floors/ceilings per floor for draw-call efficiency.
 * Doors, stairs and furniture remain individual meshes (animated/interactive).
 */
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { ProceduralGeometry } from '../assets/ProceduralGeometry.js';
import { MaterialLibrary } from '../assets/MaterialLibrary.js';
import { CELL } from './Grid.js';

const WALL_H = 2.9; // default per-floor wall height (overridden by plan)

export class Realizer {
  constructor(engine, physics, materials, rng) {
    this.engine = engine;
    this.physics = physics;
    this.materials = materials || new MaterialLibrary();
    this.rng = rng;
    this.floorMeshes = new Map(); // floor index -> group of meshes
    this.floorBodies = []; // static bodies per floor for easy removal
    this.doors = []; // {group, slab, data, floor}
    this.stairs = [];
  }

  realize(plan) {
    this.clear();
    for (const floor of plan.floors) {
      this.realizeFloor(plan, floor);
    }
  }

  realizeFloor(plan, floor) {
    const { grid, index, width, depth, ceilingHeight } = floor;
    const cs = grid.cellSize;
    const h = ceilingHeight;
    const group = new THREE.Group();
    group.name = `floor-${index}`;
    const startBodyCount = this.floorBodies.length;

    const walkable = (x, z) => grid.isWalkable(x, z);

    // Floor material by building archetype
    const floorMatName = (() => {
      const a = plan.archetypeId;
      if (a === 'hospital') return 'tile';
      if (a === 'office') return 'laminate';
      return 'carpet';
    })();

    const floorGeom = new THREE.BufferGeometry();
    let floorVerts = 0;
    // one box per walkable cell merged would be many; instead build one big
    // slab covering the walkable bounding region per contiguous region.
    // Simpler & robust: one slab per walkable cell, merged via BufferGeometryUtils-style merge.
    // Three.js r187: Geometry.merge is gone; use BufferGeometry merge manually.
    const floorBoxes = [];
    for (let z = 0; z < depth; z++) {
      for (let x = 0; x < width; x++) {
        if (walkable(x, z)) floorBoxes.push([x, z]);
      }
    }
    const floorMesh = this._mergeBoxes(floorBoxes, cs, 0, 0.12, (x, z) => this.materials.get(floorMatName));
    if (floorMesh) { group.add(floorMesh); this._addBody(floorMesh, 0); }

    // ---- Ceiling slab ----
    const ceilBoxes = [];
    for (let z = 0; z < depth; z++) {
      for (let x = 0; x < width; x++) {
        if (walkable(x, z)) ceilBoxes.push([x, z]);
      }
    }
    const ceilMesh = this._mergeBoxes(ceilBoxes, cs, h - 0.12, 0.12, (x, z) => this.materials.get('ceiling'));
    if (ceilMesh) { group.add(ceilMesh); this._addBody(ceilMesh, 0); }

    // ---- Walls: between walkable and non-walkable cells (excluding doors) ----
    const wallBoxes = [];
    for (let z = 0; z < depth; z++) {
      for (let x = 0; x < width; x++) {
        if (!walkable(x, z)) continue;
        for (const [dx, dz] of [[1, 0], [0, 1]]) {
          const nx = x + dx, nz = z + dz;
          const neighborWalkable = walkable(nx, nz);
          const neighborIsDoor = grid.get(nx, nz) === CELL.DOOR;
          if (!neighborWalkable && !neighborIsDoor) {
            wallBoxes.push([x, z, dx, dz]);
          }
        }
      }
    }
    // exterior perimeter walls: walkable cell at grid edge
    for (let z = 0; z < depth; z++) {
      for (let x = 0; x < width; x++) {
        if (!walkable(x, z)) continue;
        if (x === 0 || x === width - 1 || z === 0 || z === depth - 1) {
          wallBoxes.push([x, z, 0, 0]); // marker: full perimeter wall for that cell edge
        }
      }
    }
    const wallMesh = this._buildWallMesh(wallBoxes, cs, h);
    if (wallMesh) { group.add(wallMesh); this._addBody(wallMesh, 0); }

    // ---- Perimeter windows (daylight fakes) ----
    this._addPerimeterWindows(group, grid, walkable, cs, width, depth, h);

    // ---- Doors ----
    const doorBoxes = [];
    grid.rooms.forEach((room) => {
      room.doors.forEach((d) => {
        const { x, z, side } = d;
        const slab = ProceduralGeometry.door(
          (x + (side === 'east' ? 1 : side === 'west' ? 0 : 0.5)) * cs,
          0,
          (z + (side === 'south' ? 1 : side === 'north' ? 0 : 0.5)) * cs,
          0.9, h - 0.1, 0.04,
          side === 'east' || side === 'west' ? 'x' : 'z'
        );
        slab.userData = { type: 'door', floor: index, room: room.id, side, open: false, locked: false };
        group.add(slab);
        // physics body for door slab (dynamic, kinematic when closed)
        const body = this._meshToBody(slab, 5);
        body.collisionResponse = false; // closed door blocks via wall mesh instead; door mesh is visual
        this.physics.addBody(body);
        this.floorBodies.push(body);
        this.doors.push({ group: slab, body, data: slab.userData, floor: index });
      });
    });

    // ---- Stairs ----
    grid.rooms.forEach((room) => {
      if (room.archetypeKey === 'stairwell') return;
      const sx = (room.x + 0.5) * cs;
      const sz = (room.z + 0.5) * cs;
      const stairMesh = ProceduralGeometry.stairs(sx, 0, sz, 2, 10, 0.18, 0.28);
      stairMesh.userData = { type: 'stairwell', floor: index };
      group.add(stairMesh);
      this._addBody(stairMesh, 0);
      this.stairs.push({ mesh: stairMesh, floor: index, x: sx, z: sz });
    });

    const floorBodies = this.floorBodies.slice(startBodyCount);
    this.floorMeshes.set(index, group);
    this.floorBodies.push(group);
    this.engine.scene.add(group);
    return { group, bodies: floorBodies };
  }

  _addPerimeterWindows(group, grid, walkable, cs, width, depth, h) {
    const mat = this.materials.get('glass');
    mat.emissive = new THREE.Color(0x6a93c0);
    mat.emissiveIntensity = 0.5;
    const wGeo = new THREE.PlaneGeometry(1.0, 1.4);
    const placed = new Set();
    const tryWindow = (wx, wz, rotY) => {
      const key = `${Math.round(wx * 100)},${Math.round(wz * 100)}`;
      if (placed.has(key)) return;
      if (this.rng.chance(0.4)) {
        placed.add(key);
        const mesh = new THREE.Mesh(wGeo, mat);
        mesh.position.set(wx, 1.75, wz);
        mesh.rotation.y = rotY;
        mesh.userData = { type: 'window' };
        group.add(mesh);
      }
    };

    for (let z = 0; z < depth; z++) {
      for (let x = 0; x < width; x++) {
        if (!walkable(x, z)) continue;
        const wx = (x + 0.5) * cs;
        const wz = (z + 0.5) * cs;
        if (z === 0) tryWindow(wx, -0.18, Math.PI); // south edge
        if (z === depth - 1) tryWindow(wx, depth * cs + 0.18, 0); // north edge
        if (x === 0) tryWindow(-0.18, wz, -Math.PI / 2); // west edge
        if (x === width - 1) tryWindow(width * cs + 0.18, wz, Math.PI / 2); // east edge
      }
    }
  }

  /** Merge many identical boxes into one mesh. */
  _mergeBoxes(cells, cs, y, thickness, materialFn) {
    if (cells.length === 0) return null;
    const geo = new THREE.BufferGeometry();
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    let vi = 0;
    const mat = materialFn(0, 0);
    for (const [x, z] of cells) {
      const bx = x * cs;
      const bz = z * cs;
      // unit cube scaled
      const sx = cs, sy = thickness, sz = cs;
      const px = bx + cs / 2, py = y + thickness / 2, pz = bz + cs / 2;
      const vs = [
        [-sx/2, -sy/2, -sz/2], [sx/2, -sy/2, -sz/2], [sx/2, sy/2, -sz/2], [-sx/2, sy/2, -sz/2],
        [-sx/2, -sy/2, sz/2], [sx/2, -sy/2, sz/2], [sx/2, sy/2, sz/2], [-sx/2, sy/2, sz/2],
      ];
      const ns = [
        [0,0,-1],[0,0,-1],[0,0,-1],[0,0,-1],
        [0,0,1],[0,0,1],[0,0,1],[0,0,1],
        [0,-1,0],[0,-1,0],[0,-1,0],[0,-1,0],
        [0,1,0],[0,1,0],[0,1,0],[0,1,0],
        [-1,0,0],[-1,0,0],[-1,0,0],[-1,0,0],
        [1,0,0],[1,0,0],[1,0,0],[1,0,0],
      ];
      const faces = [
        [0,1,2],[0,2,3],[4,5,6],[4,6,7],
        [0,4,5],[0,5,1],[1,5,6],[1,6,2],
        [2,6,7],[2,7,3],[3,7,0],[3,0,4],
      ];
      for (const f of faces) {
        for (const vi_ of f) {
          positions.push(vs[vi_][0] + px, vs[vi_][1] + py, vs[vi_][2] + pz);
          normals.push(...ns[vi_]);
          uvs.push(vi_ % 2 === 0 ? 0 : 1, Math.floor(vi_ / 2) % 2 === 0 ? 0 : 1);
        }
      }
      const quad = [0,1,2,0,2,3];
      for (let q = 0; q < 6; q++) {
        const face = faces[q];
        indices.push(face[0] + vi, face[1] + vi, face[2] + vi);
      }
      vi += 8;
    }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  _buildWallMesh(boxes, cs, h) {
    const th = 0.25;
    const geo = new THREE.BufferGeometry();
    const positions = [], normals = [], uvs = [], indices = [];
    let vi = 0;
    const mat = this.materials.get('drywall');

    const addBox = (px, py, pz, sx, sy, sz, faceUv = 0) => {
      const vs = [
        [-sx/2, -sy/2, -sz/2], [sx/2, -sy/2, -sz/2], [sx/2, sy/2, -sz/2], [-sx/2, sy/2, -sz/2],
        [-sx/2, -sy/2, sz/2], [sx/2, -sy/2, sz/2], [sx/2, sy/2, sz/2], [-sx/2, sy/2, sz/2],
      ];
      const ns = [
        [0,0,-1],[0,0,-1],[0,0,-1],[0,0,-1],
        [0,0,1],[0,0,1],[0,0,1],[0,0,1],
        [0,-1,0],[0,-1,0],[0,-1,0],[0,-1,0],
        [0,1,0],[0,1,0],[0,1,0],[0,1,0],
        [-1,0,0],[-1,0,0],[-1,0,0],[-1,0,0],
        [1,0,0],[1,0,0],[1,0,0],[1,0,0],
      ];
      const faces = [
        [0,1,2],[0,2,3],[4,5,6],[4,6,7],
        [0,4,5],[0,5,1],[1,5,6],[1,6,2],
        [2,6,7],[2,7,3],[3,7,0],[3,0,4],
      ];
      for (const f of faces) {
        for (const v of f) {
          positions.push(vs[v][0] + px, vs[v][1] + py, vs[v][2] + pz);
          normals.push(...ns[v]);
          uvs.push(v % 2 === 0 ? 0 : 1, Math.floor(v / 2) % 2 === 0 ? 0 : 1);
        }
      }
      const quads = [[0,1,2],[0,2,3],[4,5,6],[4,6,7],[0,4,5],[0,5,1],[1,5,6],[1,6,2],[2,6,7],[2,7,3],[3,7,0],[3,0,4]];
      for (const face of quads) indices.push(face[0] + vi, face[1] + vi, face[2] + vi);
      vi += 8;
    };

    for (const [x, z, dx, dz] of boxes) {
      if (dx === 0 && dz === 0) {
        // perimeter wall: build walls on all exterior edges of this cell
        addBox((x + 0.5) * cs, h / 2, (z + 0.5) * cs - cs / 2 - th / 2, cs, h, th); // south edge
        addBox((x + 0.5) * cs, h / 2, (z + 0.5) * cs + cs / 2 + th / 2, cs, h, th); // north edge
        addBox((x + 0.5) * cs - cs / 2 - th / 2, h / 2, (z + 0.5) * cs, th, h, cs); // west edge
        addBox((x + 0.5) * cs + cs / 2 + th / 2, h / 2, (z + 0.5) * cs, th, h, cs); // east edge
      } else if (dx === 1) {
        addBox((x + 1) * cs - th / 2, h / 2, (z + 0.5) * cs, th, h, cs);
      } else if (dz === 1) {
        addBox((x + 0.5) * cs, h / 2, (z + 1) * cs - th / 2, cs, h, th);
      }
    }

    if (positions.length === 0) return null;
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  _addBody(mesh, mass = 0) {
    const box = new THREE.Box3().setFromObject(mesh);
    const size = new THREE.Vector3();
    box.getSize(size);
    const center = new THREE.Vector3();
    box.getCenter(center);
    const worldCenter = center.clone().applyMatrix4(mesh.matrixWorld);
    const shape = new CANNON.Box(new CANNON.Vec3(size.x / 2, size.y / 2, size.z / 2));
    const body = new CANNON.Body({ mass, shape, material: new CANNON.Material('static') });
    body.position.copy(worldCenter);
    body.quaternion.copy(mesh.quaternion);
    this.physics.addBody(body);
    this.floorBodies.push(body);
    return body;
  }

  _meshToBody(mesh, mass = 0) {
    const box = new THREE.Box3().setFromObject(mesh);
    const size = new THREE.Vector3();
    box.getSize(size);
    const center = new THREE.Vector3();
    box.getCenter(center);
    const worldCenter = center.clone().applyMatrix4(mesh.matrixWorld);
    const shape = new CANNON.Box(new CANNON.Vec3(size.x / 2, size.y / 2, size.z / 2));
    const body = new CANNON.Body({ mass, shape });
    body.position.copy(worldCenter);
    body.quaternion.copy(mesh.quaternion);
    return body;
  }

  clear() {
    this.floorMeshes.forEach((g) => this.engine.scene.remove(g));
    this.floorMeshes.clear();
    this.doors.forEach((d) => this.engine.scene.remove(d.group));
    this.doors = [];
    this.stairs = [];
    this.floorBodies.forEach((b) => this.physics.removeBody(b));
    this.floorBodies = [];
  }

  dispose() {
    this.clear();
  }
}
