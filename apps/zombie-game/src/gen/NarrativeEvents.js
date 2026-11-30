/**
 * Procedural narrative events: templates that mark rooms with story
 * evidence (blood trails, locked doors, notes, lighting) so the
 * environment tells a story without cutscenes. Applied deterministically
 * from the world seed so the same seed tells the same story.
 */
export const NARRATIVE_EVENTS = {
  evacuation: {
    label: 'Emergency evacuation',
    weight: 1.0,
    apply(room, rng, building) {
      const marks = {
        type: 'evacuation',
        bloodTrail: 4, // number of decals from door into room
        locked: rng.chance(0.4),
        note: 'evac',
        lightsOff: rng.chance(0.3),
      };
      if (marks.locked && room.doors && room.doors[0]) marks.lockedDoor = room.doors[0];
      return marks;
    },
  },
  barricaded: {
    label: 'Barricaded survivor',
    weight: 0.7,
    apply(room, rng, building) {
      const marks = {
        type: 'barricaded',
        bloodTrail: 2,
        locked: true,
        note: 'barricade',
        lightsOff: false,
      };
      if (room.doors && room.doors[0]) marks.lockedDoor = room.doors[0];
      return marks;
    },
  },
  medicalFailure: {
    label: 'Medical containment failure',
    weight: 0.9,
    apply(room, rng, building) {
      return {
        type: 'medicalFailure',
        bloodTrail: 8,
        locked: false,
        note: 'medfail',
        lightsOff: rng.chance(0.5),
      };
    },
  },
  lastStand: {
    label: 'Defensive last stand',
    weight: 0.5,
    apply(room, rng, building) {
      return {
        type: 'lastStand',
        bloodTrail: 6,
        locked: rng.chance(0.3),
        note: 'laststand',
        lightsOff: false,
      };
    },
  },
  abandonedDaily: {
    label: 'Interrupted daily activities',
    weight: 1.2,
    apply(room, rng, building) {
      return {
        type: 'abandonedDaily',
        bloodTrail: 0,
        locked: false,
        note: 'daily',
        lightsOff: rng.chance(0.4),
      };
    },
  },
};

const EVENT_LIST = Object.entries(NARRATIVE_EVENTS);

/**
 * Assign narrative events to rooms of a building plan. Mutates plan.floors
 * rooms by adding .narrative (marks object). Returns list of applied events
 * for debug.
 */
export function assignNarrative(plan, rng) {
  const applied = [];
  const condition = plan.archetypeId;
  const eventPool = EVENT_LIST.filter(([, ev]) => {
    // hospitals lean into medical/outbreak stories
    if (plan.archetypeId === 'hospital' && ev.label.includes('Medical')) return true;
    if (plan.archetypeId === 'hospital' && ev.label === 'Emergency evacuation') return true;
    return true;
  });

  for (const floor of plan.floors) {
    const rooms = [...floor.grid.rooms.values()].filter(
      (r) => r.archetypeKey !== 'stairwell'
    );
    const eventCount = rng.chance(0.6) ? 1 : rng.chance(0.35) ? 2 : 0;
    const targets = rooms.slice().sort(() => rng.next() - 0.5).slice(0, eventCount);
    for (const room of targets) {
      const totalWeight = eventPool.reduce((s, [, ev]) => s + ev.weight, 0);
      let roll = rng.next() * totalWeight;
      let picked = eventPool[0][1];
      for (const [name, ev] of eventPool) {
        roll -= ev.weight;
        if (roll <= 0) { picked = ev; break; }
      }
      const marks = picked.apply(room, rng, plan);
      room.narrative = { ...marks, event: picked.label, floor: floor.index };
      applied.push({ floor: floor.index, room: room.id, event: picked.label, marks });
    }
  }
  return applied;
}

export function narrativeFor(room) {
  return room.narrative || null;
}
