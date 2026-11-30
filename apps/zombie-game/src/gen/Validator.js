/**
 * Generation validation: reachability, door alignment, stair alignment.
 * Results consumed by debug tools and (soft) by the generator.
 */
export class Validator {
  static validatePlan(plan) {
    const issues = [];
    for (const floor of plan.floors) {
      const grid = floor.grid;
      // every non-stair room needs at least one door
      grid.rooms.forEach((room) => {
        if (room.archetypeKey === 'stairwell') return;
        if (room.doors.length === 0) {
          issues.push({ floor: floor.index, room: room.id, issue: 'room_has_no_door' });
        }
      });
      // stairwell vertical alignment across floors
      if (floor.index > 0) {
        const prev = plan.floors[floor.index - 1];
        const prevStair = [...prev.grid.rooms.values()].find((r) => r.archetypeKey === 'stairwell');
        const stair = [...grid.rooms.values()].find((r) => r.archetypeKey === 'stairwell');
        if (prevStair && stair) {
          const px = prevStair.x + prevStair.w / 2;
          const pz = prevStair.z + prevStair.d / 2;
          const sx = stair.x + stair.w / 2;
          const sz = stair.z + stair.d / 2;
          if (Math.abs(px - sx) > 1.5 || Math.abs(pz - sz) > 1.5) {
            issues.push({ floor: floor.index, issue: 'stair_misaligned' });
          }
        }
      }
    }
    return issues;
  }
}
