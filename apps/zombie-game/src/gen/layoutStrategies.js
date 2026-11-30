/**
 * Floor layout strategies. Each carves a floor grid into rooms + corridors
 * using a seeded RNG. Returns nothing; mutates grid + registers rooms.
 */
import { CELL } from './Grid.js';
import { roomDimensions, pickRoomArchetype, ROOM_ARCHETYPES } from './RoomArchetypes.js';

const DIRS = [
  { side: 'east', dx: 1, dz: 0, nx: 1, nz: 0, ox: 1, oz: 0 },
  { side: 'west', dx: -1, dz: 0, nx: -1, nz: 0, ox: 0, oz: 0 },
  { side: 'south', dx: 0, dz: 1, nx: 0, nz: 1, ox: 0, oz: 1 },
  { side: 'north', dx: 0, dz: -1, nx: 0, nz: -1, ox: 0, oz: 0 },
];

/**
 * Central corridor: one main hallway runs through the footprint; rooms
 * branch off left/right along it with doors into the corridor.
 */
export function centralCorridor(grid, rng, floor, archetypeConfig) {
  const { w, d } = grid;
  const cx = Math.floor(w / 2);
  const hallW = 2; // cells
  const hallStart = cx - Math.floor(hallW / 2);

  // Carve main corridor full depth (leave 1-cell wall at edges)
  for (let z = 1; z < d - 1; z++) {
    for (let hx = hallStart; hx < hallStart + hallW; hx++) {
      grid.set(hx, z, CELL.CORRIDOR);
    }
  }

  // Cross corridor at ends for connectivity
  for (let hx = 1; hx < w - 1; hx++) {
    grid.set(hx, 1, CELL.CORRIDOR);
    grid.set(hx, d - 2, CELL.CORRIDOR);
  }

  const roomIds = [];
  const palette = archetypeConfig.rooms || ['living', 'bedroom', 'kitchen', 'bathroom'];
  const weights = archetypeConfig.roomWeights || null;

  // Place rooms along both sides of the corridor
  for (let z = 2; z < d - 2; z += 3) {
    for (const side of [-1, 1]) {
      if (rng.chance(0.72)) {
        const arch = pickRoomArchetype(rng, palette, weights);
        const { w: rw, d: rd } = roomDimensions(rng, arch);
        const rx = side === 1 ? hallStart + hallW : hallStart - rw;
        if (rx < 1 || rx + rw > w - 1) continue;
        if (z + rd > d - 2) continue;
        // overlap check
        let overlap = false;
        for (let cz = z; cz < z + rd && !overlap; cz++)
          for (let cx2 = rx; cx2 < rx + rw; cx2++)
            if (grid.get(cx2, cz) !== CELL.EMPTY) overlap = true;
        if (overlap) continue;

        grid.carveRect(rx, z, rw, rd, CELL.ROOM);
        const id = `room-${roomIds.length}`;
        grid.addRoom(id, rx, z, rw, rd, arch, floor);

        // Door into corridor: cell on the room's edge that faces the corridor
        const doorX = side === 1 ? rx : rx + rw - 1;
        const doorZ = z + Math.floor(rd / 2);
        grid.set(doorX, doorZ, CELL.DOOR);
        grid.addDoor(id, side === 1 ? 'west' : 'east', doorX, doorZ);
        roomIds.push(id);
      }
    }
  }

  // Stairwell at a corner
  if (rng.chance(0.9)) {
    const sx = rng.chance(0.5) ? 1 : w - 3;
    const sz = rng.chance(0.5) ? 1 : d - 3;
    const ok = grid.get(sx, sz) === CELL.EMPTY && grid.get(sx + 1, sz) === CELL.EMPTY
      && grid.get(sx, sz + 1) === CELL.EMPTY && grid.get(sx + 1, sz + 1) === CELL.EMPTY;
    if (ok) {
      grid.carveRect(sx, sz, 2, 2, CELL.STAIR);
      const id = `stair-${floor}`;
      grid.addRoom(id, sx, sz, 2, 2, ROOM_ARCHETYPES.stairwell, floor);
      // door from corridor
      const dx = sx, dz = sz;
      if (grid.isWalkable(dx - 1, dz) || grid.isWalkable(dx + 1, dz)
          || grid.isWalkable(dx, dz - 1) || grid.isWalkable(dx, dz + 1)) {
        grid.set(sx, sz, CELL.DOOR);
      }
    }
  }

  return roomIds;
}

/**
 * Perimeter corridor: hallway runs around the edge; rooms face inward.
 */
export function perimeterCorridor(grid, rng, floor, archetypeConfig) {
  const { w, d } = grid;
  const hall = 1;
  // perimeter corridor
  for (let x = 0; x < w; x++) {
    grid.set(x, 0, CELL.CORRIDOR);
    grid.set(x, d - 1, CELL.CORRIDOR);
  }
  for (let z = 0; z < d; z++) {
    grid.set(0, z, CELL.CORRIDOR);
    grid.set(w - 1, z, CELL.CORRIDOR);
  }

  const roomIds = [];
  const palette = archetypeConfig.rooms || ['office', 'conference', 'storage'];

  let placed = 0;
  for (let z = 2; z < d - 2 && placed < 6; z += 3) {
    for (let x = 2; x < w - 2 && placed < 6; x += 3) {
      if (rng.chance(0.65)) {
        const arch = pickRoomArchetype(rng, palette);
        const { w: rw, d: rd } = roomDimensions(rng, arch);
        if (x + rw > w - 2 || z + rd > d - 2) continue;
        let overlap = false;
        for (let cz = z; cz < z + rd && !overlap; cz++)
          for (let cx2 = x; cx2 < x + rw; cx2++)
            if (grid.get(cx2, cz) !== CELL.EMPTY) overlap = true;
        if (overlap) continue;
        grid.carveRect(x, z, rw, rd, CELL.ROOM);
        const id = `room-${placed}`;
        grid.addRoom(id, x, z, rw, rd, arch, floor);
        // door to perimeter corridor: nearest side
        const sides = [];
        if (x === 2) sides.push('west');
        if (x + rw === w - 2) sides.push('east');
        if (z === 2) sides.push('north');
        if (z + rd === d - 2) sides.push('south');
        const side = sides.length ? rng.pick(sides) : 'west';
        // Door sits between the room and the perimeter corridor
        const doorX = side === 'west' ? x - 1 : side === 'east' ? x + rw : x + Math.floor(rw / 2);
        const doorZ = side === 'north' ? z - 1 : side === 'south' ? z + rd : z + Math.floor(rd / 2);
        grid.set(doorX, doorZ, CELL.DOOR);
        grid.addDoor(id, side, doorX, doorZ);
        roomIds.push(id);
        placed++;
      }
    }
  }
  return roomIds;
}

/**
 * Open-plan: few large rooms, minimal corridors.
 */
export function openPlan(grid, rng, floor, archetypeConfig) {
  const { w, d } = grid;
  const roomIds = [];
  const palette = archetypeConfig.rooms || ['office', 'storage'];
  let placed = 0;
  for (let z = 2; z < d - 2 && placed < 4; z += 4) {
    for (let x = 2; x < w - 2 && placed < 4; x += 4) {
      if (rng.chance(0.6)) {
        const arch = pickRoomArchetype(rng, palette);
        const { w: rw, d: rd } = roomDimensions(rng, arch);
        if (x + rw > w - 2 || z + rd > d - 2) continue;
        grid.carveRect(x, z, rw, rd, CELL.ROOM);
        const id = `room-${placed}`;
        grid.addRoom(id, x, z, rw, rd, arch.label, floor);
        const dx = x + Math.floor(rw / 2);
        // Carve a short corridor from the room's north edge to the perimeter,
        // with a door at the room edge and an exit at the map border.
        for (let k = 1; k < z; k++) grid.set(dx, k, CELL.CORRIDOR);
        grid.set(dx, z, CELL.DOOR);
        grid.set(dx, 0, CELL.DOOR); // exterior entrance
        grid.addDoor(id, 'north', dx, z);
        roomIds.push(id);
        placed++;
      }
    }
  }
  return roomIds;
}

export const STRATEGIES = {
  centralCorridor,
  perimeterCorridor,
  openPlan,
};
