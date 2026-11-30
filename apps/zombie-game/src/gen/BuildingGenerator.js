/**
 * Building-level generator. Produces a BuildingPlan: a graph of floors,
 * each floor a grid of rooms/corridors/doors/stairs, all seeded and
 * validated before any geometry is built.
 */
import { SeededRNG } from '../core/MathUtils.ts';
import { Grid, CELL } from './Grid.js';
import { STRATEGIES } from './layoutStrategies.js';
import { ROOM_ARCHETYPES, pickRoomArchetype } from './RoomArchetypes.js';

export const BUILDING_ARCHETYPES = {
  apartment: {
    label: 'Apartment',
    footprint: { w: [10, 16], d: [10, 16] },
    floors: [1, 3],
    strategy: 'centralCorridor',
    rooms: ['living', 'bedroom', 'kitchen', 'bathroom'],
    roomWeights: { living: 1, bedroom: 2, kitchen: 1, bathroom: 2 },
    ceilingHeight: 2.8,
    conditionPresets: ['recentlyEvacuated', 'longAbandoned'],
  },
  office: {
    label: 'Office Building',
    footprint: { w: [14, 24], d: [14, 24] },
    floors: [2, 5],
    strategy: 'perimeterCorridor',
    rooms: ['office', 'conference', 'reception', 'storage'],
    roomWeights: { office: 3, conference: 1, reception: 1, storage: 2 },
    ceilingHeight: 3.2,
    conditionPresets: ['longAbandoned', 'recentlyEvacuated'],
  },
  hospital: {
    label: 'Hospital',
    footprint: { w: [20, 32], d: [20, 32] },
    floors: [3, 6],
    strategy: 'centralCorridor',
    rooms: ['patient', 'operating', 'nursery', 'storage'],
    roomWeights: { patient: 4, nursery: 2, operating: 1, storage: 2 },
    ceilingHeight: 3.4,
    conditionPresets: ['failedContainment', 'activeOutbreak'],
  },
};

export class BuildingPlan {
  constructor(seed, archetypeId) {
    this.seed = seed;
    this.archetypeId = archetypeId;
    this.archetype = BUILDING_ARCHETYPES[archetypeId];
    this.floorCount = 0;
    this.floors = []; // {grid, floorIndex, rooms:[], stairs:[], elevators[]}
    this.entrance = null; // {floor, x, z}
  }
}

export class BuildingGenerator {
  generate(seed, archetypeId = 'apartment', floorCountOverride) {
    const rng = new SeededRNG(seed);
    const arch = BUILDING_ARCHETYPES[archetypeId];
    if (!arch) throw new Error(`Unknown building archetype: ${archetypeId}`);

    const plan = new BuildingPlan(seed, archetypeId);
    const [fwMin, fwMax] = arch.footprint.w;
    const [fdMin, fdMax] = arch.footprint.d;
    const width = rng.int(fwMin, fwMax);
    const depth = rng.int(fdMin, fdMax);

    const minFloors = arch.floors[0];
    const maxFloors = arch.floors[1];
    plan.floorCount = floorCountOverride
      ? Math.max(1, Math.floor(floorCountOverride))
      : rng.int(minFloors, maxFloors);

    // Stairwell position fixed on floor 0, then aligned vertically
    let stairPos = null;

    for (let f = 0; f < plan.floorCount; f++) {
      const grid = new Grid(width, depth);
      const strategy = STRATEGIES[arch.strategy] || STRATEGIES.centralCorridor;
      strategy(grid, rng, f, arch);

      // Ensure first floor has an entrance door on perimeter
      if (f === 0) this._addEntrance(grid, rng, plan);

      const floor = {
        index: f,
        grid,
        width,
        depth,
        ceilingHeight: arch.ceilingHeight,
        rooms: [...grid.rooms.values()],
      };
      plan.floors.push(floor);

      // Record stairwell location for vertical alignment
      const stair = grid.rooms.get(`stair-0`) || [...grid.rooms.values()].find((r) => r.archetypeKey === 'stairwell');
      if (stair && !stairPos) stairPos = { x: Math.floor((stair.x + stair.x + stair.w) / 2), z: Math.floor((stair.z + stair.z + stair.d) / 2) };
    }

    // Align stairwells vertically across floors: on floors > 0, carve a stair
    // at the same x,z as floor 0's stairwell if space allows
    if (stairPos) {
      for (let f = 1; f < plan.floorCount; f++) {
        const grid = plan.floors[f].grid;
        const { x, z } = stairPos;
        const clear =
          grid.get(x, z) === CELL.EMPTY && grid.get(x + 1, z) === CELL.EMPTY
          && grid.get(x, z + 1) === CELL.EMPTY && grid.get(x + 1, z + 1) === CELL.EMPTY;
        if (clear) {
          grid.carveRect(x, z, 2, 2, CELL.STAIR);
          const id = `stair-${f}`;
          grid.addRoom(id, x, z, 2, 2, 'Stairwell', f);
          plan.floors[f].rooms.push(grid.rooms.get(id));
        }
      }
    }

    // Guarantee connectivity: every room reachable from the floor entry
    for (let f = 0; f < plan.floorCount; f++) {
      this._ensureFloorConnected(plan.floors[f], f === 0 ? plan.entrance : null);
    }

    // Validation
    const issues = Validator.validate(plan);
    plan.validationIssues = issues.unreachable.length ? issues : null;

    return plan;
  }

  /**
   * Carves corridors so every room on a floor is reachable from the entry
   * point (entrance on floor 0, stairwells on upper floors).
   */
  _ensureFloorConnected(floor, entrance) {
    const grid = floor.grid;
    const start = [];
    if (entrance) start.push([entrance.x, entrance.z]);
    else {
      grid.rooms.forEach((r) => {
        if (r.archetypeKey === 'stairwell') {
          for (let cz = r.z; cz < r.z + r.d; cz++)
            for (let cx = r.x; cx < r.x + r.w; cx++) start.push([cx, cz]);
        }
      });
    }
    if (start.length === 0) {
      // fallback: any corridor cell
      for (let z = 0; z < grid.d; z++)
        for (let x = 0; x < grid.w; x++)
          if (grid.get(x, z) === CELL.CORRIDOR) { start.push([x, z]); break; }
    }

    // multi-source flood from all starts
    const allSeen = new Uint8Array(grid.w * grid.d);
    const stack = [...start];
    for (const [x, z] of start) {
      if (grid.isWalkable(x, z)) allSeen[grid.idx(x, z)] = 1;
    }
    while (stack.length) {
      const [x, z] = stack.pop();
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, nz = z + dz;
        if (grid.valid(nx, nz) && !allSeen[grid.idx(nx, nz)] && grid.isWalkable(nx, nz)) {
          allSeen[grid.idx(nx, nz)] = 1;
          stack.push([nx, nz]);
        }
      }
    }

    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const encode = (x, z) => z * grid.w + x;

    // Iterate: connect one unreached room at a time until all reached
    for (let attempt = 0; attempt < 50; attempt++) {
      let targetRoom = null;
      grid.rooms.forEach((r) => {
        if (r.archetypeKey === 'stairwell') return;
        let any = false;
        for (let cz = r.z; cz < r.z + r.d && !any; cz++)
          for (let cx = r.x; cx < r.x + r.w && !any; cx++)
            if (allSeen[encode(cx, cz)]) any = true;
        if (!any) targetRoom = r;
      });
      if (!targetRoom) break;

      // BFS from room's empty neighbors through EMPTY cells to any walkable reached cell
      const visited = new Uint8Array(grid.w * grid.d);
      const parent = new Int32Array(grid.w * grid.d).fill(-1);
      const q = [];
      const roomCells = new Uint8Array(grid.w * grid.d);
      for (let cz = targetRoom.z; cz < targetRoom.z + targetRoom.d; cz++)
        for (let cx = targetRoom.x; cx < targetRoom.x + targetRoom.w; cx++)
          if (grid.valid(cx, cz)) roomCells[encode(cx, cz)] = 1;

      const addQ = (x, z, px, pz) => {
        if (!grid.valid(x, z)) return;
        if (grid.get(x, z) !== CELL.EMPTY) return; // only carve through empty
        const i = encode(x, z);
        if (visited[i]) return;
        visited[i] = 1;
        parent[i] = encode(px, pz);
        q.push([x, z]);
      };

      for (let cz = targetRoom.z; cz < targetRoom.z + targetRoom.d; cz++)
        for (let cx = targetRoom.x; cx < targetRoom.x + targetRoom.w; cx++)
          for (const [dx, dz] of dirs) addQ(cx + dx, cz + dz, cx, cz);

      let found = null;
      while (q.length && !found) {
        const [x, z] = q.shift();
        for (const [dx, dz] of dirs) {
          const nx = x + dx, nz = z + dz;
          if (grid.valid(nx, nz) && allSeen[encode(nx, nz)]) { found = [x, z]; break; }
        }
        for (const [dx, dz] of dirs) addQ(x + dx, z + dz, x, z);
      }

      if (!found) continue; // cannot connect (shouldn't happen)

      // Carve path back to the room
      let cx = found[0], cz = found[1];
      let doorSet = false;
      while (true) {
        const p = parent[encode(cx, cz)];
        if (p < 0) break;
        const px = p % grid.w, pz = Math.floor(p / grid.w);
        if (roomCells[p]) {
          // cell adjacent to room: door
          grid.set(cx, cz, CELL.DOOR);
          targetRoom.doors.push({ side: 'auto', x: cx, z: cz });
          doorSet = true;
          break;
        }
        grid.set(cx, cz, CELL.CORRIDOR);
        cx = px; cz = pz;
      }
      // update reachability
      const newSeen = grid.flood(found[0], found[1]);
      for (let i = 0; i < allSeen.length; i++) if (newSeen[i]) allSeen[i] = 1;
    }
  }

  _addEntrance(grid, rng, plan) {
    const { w, d } = grid;
    // Pick a perimeter cell open to exterior, adjacent to an interior corridor cell
    const candidates = [];
    for (let x = 0; x < w; x++) {
      if (grid.get(x, 1) === CELL.CORRIDOR) candidates.push({ x, z: 0, side: 'south' });
      if (grid.get(x, d - 2) === CELL.CORRIDOR) candidates.push({ x, z: d - 1, side: 'north' });
    }
    for (let z = 0; z < d; z++) {
      if (grid.get(1, z) === CELL.CORRIDOR) candidates.push({ x: 0, z, side: 'west' });
      if (grid.get(w - 2, z) === CELL.CORRIDOR) candidates.push({ x: w - 1, z, side: 'east' });
    }
    if (candidates.length) {
      const e = rng.pick(candidates);
      grid.set(e.x, e.z, CELL.DOOR);
      plan.entrance = { floor: 0, x: e.x, z: e.z, side: e.side };
    }
  }
}

export class Validator {
  static validate(plan) {
    const unreachable = [];
    const doorIssues = [];
    const floor0 = plan.floors[0];
    if (!floor0) return { unreachable, doorIssues };

    // Reachability from entrance on floor 0 (within floor)
    const grid = floor0.grid;
    const ex = plan.entrance ? plan.entrance.x : Math.floor(grid.w / 2);
    const ez = plan.entrance ? plan.entrance.z : Math.floor(grid.d / 2);
    const start = grid.isWalkable(ex, ez) ? { x: ex, z: ez } : grid.flood(0, 0) ? null : null;

    // Find any walkable cell adjacent to entrance
    let sx = ex, sz = ez;
    if (!grid.isWalkable(sx, sz)) {
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (const [dx, dz] of dirs) {
        if (grid.isWalkable(ex + dx, ez + dz)) { sx = ex + dx; sz = ez + dz; break; }
      }
    }
    const reached = grid.flood(sx, sz);

    grid.rooms.forEach((room) => {
      if (room.archetypeKey === 'stairwell') return;
      let anyReached = false;
      for (let cz = room.z; cz < room.z + room.d && !anyReached; cz++) {
        for (let cx = room.x; cx < room.x + room.w && !anyReached; cx++) {
          if (reached[grid.idx(cx, cz)]) anyReached = true;
        }
      }
      if (!anyReached) unreachable.push({ floor: 0, room: room.id, archetype: room.archetype });
    });

    return { unreachable, doorIssues };
  }
}
