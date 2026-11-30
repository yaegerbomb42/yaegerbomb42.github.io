/**
 * Places furniture and clutter inside rooms based on archetype prop lists.
 * Rejects placements that overlap walls/doors using a simple grid occupancy map.
 */
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { ProceduralGeometry } from '../assets/ProceduralGeometry.js';
import { MaterialLibrary } from '../assets/MaterialLibrary.js';
import { ROOM_ARCHETYPES } from '../gen/RoomArchetypes.js';

const PROP_SIZE = {
  sofa: [2.0, 0.85, 0.9], table: [1.2, 0.75, 0.7], chair: [0.45, 0.8, 0.45],
  bed: [1.4, 0.5, 2.0], cabinet: [0.9, 0.85, 0.5], desk: [1.4, 0.75, 0.7],
  counter: [2.4, 0.92, 0.65], fridge: [0.9, 1.8, 0.8],
};

export class FurniturePlacer {
  constructor(engine, physics, materials, rng) {
    this.engine = engine;
    this.physics = physics;
    this.materials = materials || new MaterialLibrary();
    this.rng = rng;
    this.placed = []; // {mesh, body, roomId}
  }

  placeRoom(room, grid, cellSize) {
    const arch = ROOM_ARCHETYPES[room.archetypeKey] || ROOM_ARCHETYPES.storage;
    const props = [];
    const propList = (() => {
      // expand weighted list: repeat entries by density chance
      const out = [];
      // deterministic shuffle of archetype props
      const pool = [...arch.props];
      this.rng.range(0, 1); // consume rng to keep stream deterministic per room
      pool.sort(() => this.rng.next() - 0.5);
      for (const p of pool) if (this.rng.chance(arch.propDensity || 0.5)) out.push(p);
      return out;
    })();

    const placedProps = [];
    const attempts = 40;
    const occupy = (wx, wz, sx, sz) => {
      // check against grid: cell must be room interior (ROOM type) and not too close to walls
      const cx = Math.floor(wx / cellSize), cz = Math.floor(wz / cellSize);
      if (grid.get(cx, cz) !== 2) return false; // CELL.ROOM
      return true;
    };

    for (const kind of propList) {
      const [pw, ph, pd] = PROP_SIZE[kind] || [0.7, 0.7, 0.7];
      let placed = false;
      for (let a = 0; a < attempts && !placed; a++) {
        const rx = this.rng.range(room.x * cellSize + pw / 2 + 0.25, (room.x + room.w) * cellSize - pw / 2 - 0.25);
        const rz = this.rng.range(room.z * cellSize + pd / 2 + 0.25, (room.z + room.d) * cellSize - pd / 2 - 0.25);
        if (!occupy(rx, rz, pw, pd)) continue;
        // overlap with previously placed props in this room
        let hit = false;
        for (const prev of placedProps) {
          if (Math.abs(rx - prev.x) < (pw + prev.sx) / 2 + 0.15
              && Math.abs(rz - prev.z) < (pd + prev.sz) / 2 + 0.15) { hit = true; break; }
        }
        if (hit) continue;
        placed = true;
        const angle = this.rng.range(0, 6.283);
        const f = ProceduralGeometry.simpleFurniture(kind, rx, 0, rz);
        f.rotation.y = angle;
        f.position.y = 0;
        f.updateMatrixWorld();
        const mesh = f.children[0] || f;
        mesh.material = this.materials.get('wood:dark');
        const box = new THREE.Box3().setFromObject(mesh);
        const size = new THREE.Vector3();
        box.getSize(size);
        const c = new THREE.Vector3(); box.getCenter(c);
        const wc = c.clone().applyMatrix4(mesh.matrixWorld);
        const shape = new CANNON.Box(new CANNON.Vec3(size.x / 2, size.y / 2, size.z / 2));
        const body = new CANNON.Body({ mass: 20, shape, linearDamping: 0.9, angularDamping: 0.9 });
        body.position.copy(wc);
        body.quaternion.copy(mesh.quaternion);
        this.physics.addBody(body);
        this.engine.scene.add(f);
        placedProps.push({ x: rx, z: rz, sx: pw, sz: pd, kind });
        this.placed.push({ mesh: f, body, roomId: room.id, kind });
      }
    }
    return placedProps.length;
  }

  clear() {
    this.placed.forEach((p) => {
      this.engine.scene.remove(p.mesh);
      this.physics.removeBody(p.body);
    });
    this.placed = [];
  }
}
