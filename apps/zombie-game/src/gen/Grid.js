/**
 * 2D cellular grid for one floor of a building.
 * Cell types: 0=empty(exterior), 1=wall(implied), 2=room, 3=corridor,
 * 4=door, 5=stairwell, 6=elevator.
 * Coordinates are in cells; world = cell * cellSize.
 */
export const CELL = {
  EMPTY: 0, ROOM: 2, CORRIDOR: 3, DOOR: 4, STAIR: 5, ELEVATOR: 6,
};

export class Grid {
  constructor(w, d, cellSize = 1) {
    this.w = w;
    this.d = d;
    this.cellSize = cellSize;
    this.cells = new Int8Array(w * d).fill(CELL.EMPTY);
    this.roomId = new Int32Array(w * d).fill(-1);
    this.rooms = new Map(); // id -> {x,z,w,d,archetype,floor,doors:[{side,x,z}]}
  }

  idx(x, z) {
    return z * this.w + x;
  }

  valid(x, z) {
    return x >= 0 && x < this.w && z >= 0 && z < this.d;
  }

  get(x, z) {
    return this.valid(x, z) ? this.cells[this.idx(x, z)] : CELL.EMPTY;
  }

  set(x, z, type) {
    if (this.valid(x, z)) this.cells[this.idx(x, z)] = type;
  }

  isWalkable(x, z) {
    const t = this.get(x, z);
    return t === CELL.ROOM || t === CELL.CORRIDOR || t === CELL.DOOR || t === CELL.STAIR || t === CELL.ELEVATOR;
  }

  // Carve a rectangle of cells to a type. Returns list of [x,z].
  carveRect(x, z, w, d, type) {
    const cells = [];
    for (let cz = z; cz < z + d; cz++) {
      for (let cx = x; cx < x + w; cx++) {
        if (this.valid(cx, cz)) {
          this.cells[this.idx(cx, cz)] = type;
          cells.push([cx, cz]);
        }
      }
    }
    return cells;
  }

  // World-space center of a cell
  cellCenter(x, z) {
    return { x: (x + 0.5) * this.cellSize, z: (z + 0.5) * this.cellSize };
  }

  worldToCell(wx, wz) {
    return { x: Math.floor(wx / this.cellSize), z: Math.floor(wz / this.cellSize) };
  }

  // BFS flood fill from a walkable cell; returns set of reachable cell indices
  flood(startX, startZ) {
    const seen = new Uint8Array(this.w * this.d);
    const stack = [[startX, startZ]];
    if (!this.isWalkable(startX, startZ)) return seen;
    seen[this.idx(startX, startZ)] = 1;
    while (stack.length) {
      const [x, z] = stack.pop();
      for (const [dx, dz] of [[1,0],[-1,0],[0,1],[0,-1]]) {
        const nx = x + dx, nz = z + dz;
        if (this.valid(nx, nz) && !seen[this.idx(nx, nz)] && this.isWalkable(nx, nz)) {
          seen[this.idx(nx, nz)] = 1;
          stack.push([nx, nz]);
        }
      }
    }
    return seen;
  }

  addRoom(id, x, z, w, d, archetype, floor) {
    const key = archetype.key !== undefined ? archetype.key : archetype;
    const label = archetype.label !== undefined ? archetype.label : archetype;
    this.rooms.set(id, { id, x, z, w, d, archetype: label, archetypeKey: key, floor, doors: [] });
    for (let cz = z; cz < z + d; cz++)
      for (let cx = x; cx < x + w; cx++)
        if (this.valid(cx, cz)) this.roomId[this.idx(cx, cz)] = id;
  }

  addDoor(id, side, x, z) {
    const room = this.rooms.get(id);
    if (room) room.doors.push({ side, x, z });
  }
}
