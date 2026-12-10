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
  constructor(w: number, d: number, cellSize = 1);
  w: number;
  d: number;
  cellSize: number;
  cells: Int8Array;
  roomId: Int32Array;
  rooms: Map<number, { id: number; x: number; z: number; w: number; d: number; archetype: string; archetypeKey: string; floor: number; doors: Array<{ side: string; x: number; z: number }> }>;

  idx(x: number, z: number): number;
  valid(x: number, z: number): boolean;
  get(x: number, z: number): number;
  set(x: number, z: number, type: number): void;
  isWalkable(x: number, z: number): boolean;
  carveRect(x: number, z: number, w: number, d: number, type: number): Array<[number, number]>;
  cellCenter(x: number, z: number): { x: number; z: number };
  worldToCell(wx: number, wz: number): { x: number; z: number };
  flood(startX: number, startZ: number): Uint8Array;
  addRoom(id: number, x: number, z: number, w: number, d: number, archetype: string | { key: string; label: string }, floor: number): void;
  addDoor(id: number, side: string, x: number, z: number): void;
}