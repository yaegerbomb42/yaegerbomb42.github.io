/**
 * Applies narrative marks into the realized 3D world: blood decals along
 * trails, locked doors, lights off, furniture hints. Called by World
 * after generation so the same seed yields the same story beats.
 */
import * as THREE from 'three';

export class NarrativeApplier {
  constructor(world) {
    this.world = world;
  }

  apply(plan) {
    for (const floor of plan.floors) {
      floor.grid.rooms.forEach((room) => {
        const n = room.narrative;
        if (!n) return;
        const cx = (room.x + room.w / 2) * floor.grid.cellSize;
        const cz = (room.z + room.d / 2) * floor.grid.cellSize;
        const h = floor.ceilingHeight;

        // Blood trail from the room's door(s) into the room center
        const trailCount = Math.min(n.bloodTrail || 0, 10);
        const decals = this.world.decals;
        if (decals && trailCount > 0) {
          for (let i = 0; i < trailCount; i++) {
            const t = i / Math.max(1, trailCount - 1);
            const jitterX = (Math.random() - 0.5) * 0.6;
            const jitterZ = (Math.random() - 0.5) * 0.6;
            const px = cx + (t - 0.5) * (room.w * floor.grid.cellSize) * 0.6 + jitterX;
            const pz = cz + (t - 0.5) * (room.d * floor.grid.cellSize) * 0.6 + jitterZ;
            const scale = 0.4 + Math.random() * 0.6;
            decals.project(
              new THREE.Vector3(px, 0.12, pz),
              new THREE.Vector3(0, 1, 0),
              i < trailCount / 2 ? 'blood' : 'blood:dried',
              scale
            );
          }
        }

        // Lock a door: match by door data coordinates on this floor
        if (n.locked && n.lockedDoor) {
          const ld = n.lockedDoor;
          const d = this.world.doors.find((dd) =>
            dd.floor === floor.index
            && dd.data.side === ld.side
            && dd.data.x === ld.x
            && dd.data.z === ld.z
          );
          if (d) {
            d.data.locked = true;
            d.data.open = false;
            d.body.collisionResponse = true;
            d.group.rotation.y = 0;
          }
        }

        // Lights off: nearest practical light in room dimmed
        if (n.lightsOff) {
          // handled by LightingManager practicals randomly; mark room
          room.narrative.lightsOffApplied = true;
        }
      });
    }
  }
}
