/**
 * Per-floor navigation grid + A* pathfinding for zombies.
 * Built from the floor Grid (walkable cells). Zombies move cell-to-cell;
 * steering between path corners is handled by the Zombie controller.
 */
import { CELL, Grid } from '../gen/Grid.js';

interface CellCoord {
  x: number;
  z: number;
}

interface DirCoord {
  dx: number;
  dz: number;
}

interface HeapNode {
  x: number;
  z: number;
  f: number;
  g: number;
}

interface PathResult {
  x: number;
  z: number;
}

const DIRS: DirCoord[] = [
  { dx: 1, dz: 0 }, { dx: -1, dz: 0 }, { dx: 0, dz: 1 }, { dx: 0, dz: -1 },
  { dx: 1, dz: 1 }, { dx: 1, dz: -1 }, { dx: -1, dz: 1 }, { dx: -1, dz: -1 },
];

function push(heap: HeapNode[], node: HeapNode): void {
  heap.push(node);
  let i = heap.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (heap[p].f <= heap[i].f) break;
    [heap[p], heap[i]] = [heap[i], heap[p]];
    i = p;
  }
}

function popBest(heap: HeapNode[]): HeapNode | undefined {
  const top = heap[0];
  const end = heap.pop();
  if (heap.length && end) {
    heap[0] = end;
    let i = 0;
    while (true) {
      const l = i * 2 + 1;
      const r = l + 1;
      let smallest = i;
      if (l < heap.length && heap[l].f < heap[smallest].f) smallest = l;
      if (r < heap.length && heap[r].f < heap[smallest].f) smallest = r;
      if (smallest === i) break;
      [heap[i], heap[smallest]] = [heap[smallest], heap[i]];
      i = smallest;
    }
  }
  return top;
}

function heuristic(ax: number, az: number, bx: number, bz: number): number {
  // Octile distance
  const dx = Math.abs(ax - bx);
  const dz = Math.abs(az - bz);
  return Math.max(dx, dz) + (Math.SQRT2 - 1) * Math.min(dx, dz);
}

export class NavGrid {
  private grid: Grid;
  private w: number;
  private d: number;
  private walkable: Uint8Array;

  constructor(grid: Grid) {
    this.grid = grid;
    this.w = grid.w;
    this.d = grid.d;
    this.walkable = new Uint8Array(this.w * this.d);
    this.rebuild();
  }

  rebuild(): void {
    for (let z = 0; z < this.d; z++) {
      for (let x = 0; x < this.w; x++) {
        this.walkable[z * this.w + x] = this.grid.isWalkable(x, z) ? 1 : 0;
      }
    }
  }

  isWalkable(x: number, z: number): boolean {
    if (x < 0 || x >= this.w || z < 0 || z >= this.d) return false;
    return this.walkable[z * this.w + x] === 1;
  }

  cellCenter(x: number, z: number): { x: number; z: number } {
    return this.grid.cellCenter(x, z);
  }

  worldToCell(wx: number, wz: number): CellCoord {
    return this.grid.worldToCell(wx, wz);
  }

  findPath(sx: number, sz: number, gx: number, gz: number): PathResult[] | null {
    if (!this.isWalkable(sx, sz) || !this.isWalkable(gx, gz)) {
      const alt = this._nearestWalkable(gx, gz);
      if (!alt) return null;
      gx = alt.x;
      gz = alt.z;
    }

    const open: HeapNode[] = [];
    const gScore = new Float32Array(this.w * this.d).fill(Infinity);
    const parent = new Int32Array(this.w * this.d).fill(-1);
    const inOpen = new Uint8Array(this.w * this.d);
    const inClosed = new Uint8Array(this.w * this.d);

    const startIdx = sz * this.w + sx;
    const goalIdx = gz * this.w + gx;

    gScore[startIdx] = 0;
    push(open, { x: sx, z: sz, f: heuristic(sx, sz, gx, gz), g: 0 });
    inOpen[startIdx] = 1;

    while (open.length) {
      const cur = popBest(open)!;
      const ci = cur.z * this.w + cur.x;
      inOpen[ci] = 0;
      inClosed[ci] = 1;

      if (ci === goalIdx) {
        // reconstruct
        const path: PathResult[] = [];
        let p = ci;
        while (p !== -1) {
          path.push({ x: p % this.w, z: Math.floor(p / this.w) });
          p = parent[p];
        }
        path.reverse();
        return path;
      }

      const cg = cur.g;
      for (const dir of DIRS) {
        const nx = cur.x + dir.dx;
        const nz = cur.z + dir.dz;
        if (nx < 0 || nx >= this.w || nz < 0 || nz >= this.d) continue;
        if (!this.isWalkable(nx, nz)) continue;
        const ni = nz * this.w + nx;
        if (inClosed[ni]) continue;

        const stepCost = (dir.dx !== 0 && dir.dz !== 0) ? Math.SQRT2 : 1;
        const ng = cg + stepCost;
        if (ng < gScore[ni]) {
          gScore[ni] = ng;
          parent[ni] = ci;
          const nf = ng + heuristic(nx, nz, gx, gz);
          if (!inOpen[ni]) {
            push(open, { x: nx, z: nz, f: nf, g: ng });
            inOpen[ni] = 1;
          }
        }
      }
    }
    return null;
  }

  private _nearestWalkable(sx: number, sz: number): CellCoord | null {
    // spiral search
    for (let r = 1; r <= 6; r++) {
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.abs(dx) !== r && Math.abs(dz) !== r) continue;
          const x = sx + dx;
          const z = sz + dz;
          if (this.isWalkable(x, z)) return { x, z };
        }
      }
    }
    return null;
  }
}