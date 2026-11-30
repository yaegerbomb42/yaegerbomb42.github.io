/**
 * Room archetype definitions: dimensions, props, lighting, loot,
 * damage profile, zombie suitability. Data-driven so designers can extend
 * without touching generation code.
 */
export const ROOM_ARCHETYPES = {
  // ---- RESIDENTIAL ----
  living: {
    key: "living",
    label: 'Living Room', minW: 3, maxW: 5, minD: 3, maxD: 5,
    props: ['sofa', 'table', 'chair', 'cabinet'],
    propDensity: 0.5, lighting: 'ceiling', loot: ['food', 'medical', 'misc'],
    zombieSuitability: 0.6, windowPreference: 'exterior',
  },
  bedroom: {
    key: "bedroom",
    label: 'Bedroom', minW: 3, maxW: 4, minD: 3, maxD: 4,
    props: ['bed', 'cabinet', 'chair'],
    propDensity: 0.6, lighting: 'ceiling', loot: ['medical', 'misc', 'personal'],
    zombieSuitability: 0.8, windowPreference: 'exterior',
  },
  kitchen: {
    key: "kitchen",
    label: 'Kitchen', minW: 3, maxW: 4, minD: 3, maxD: 4,
    props: ['counter', 'cabinet', 'table', 'chair'],
    propDensity: 0.7, lighting: 'ceiling', loot: ['food', 'misc'],
    zombieSuitability: 0.5, windowPreference: 'exterior',
  },
  bathroom: {
    key: "bathroom",
    label: 'Bathroom', minW: 2, maxW: 3, minD: 2, maxD: 3,
    props: ['cabinet'],
    propDensity: 0.3, lighting: 'ceiling', loot: ['medical'],
    zombieSuitability: 0.3, windowPreference: 'none',
  },
  // ---- OFFICE ----
  office: {
    key: "office",
    label: 'Office', minW: 3, maxW: 4, minD: 3, maxD: 4,
    props: ['desk', 'chair', 'cabinet'],
    propDensity: 0.6, lighting: 'fluorescent', loot: ['misc', 'personal'],
    zombieSuitability: 0.5, windowPreference: 'exterior',
  },
  conference: {
    key: "conference",
    label: 'Conference Room', minW: 4, maxW: 6, minD: 4, maxD: 6,
    props: ['table', 'chair', 'chair', 'chair', 'cabinet'],
    propDensity: 0.5, lighting: 'fluorescent', loot: ['misc'],
    zombieSuitability: 0.4, windowPreference: 'either',
  },
  reception: {
    key: "reception",
    label: 'Reception', minW: 3, maxW: 5, minD: 3, maxD: 5,
    props: ['counter', 'chair', 'cabinet'],
    propDensity: 0.5, lighting: 'ceiling', loot: ['misc', 'security'],
    zombieSuitability: 0.6, windowPreference: 'exterior',
  },
  // ---- HOSPITAL ----
  patient: {
    key: "patient",
    label: 'Patient Room', minW: 3, maxW: 4, minD: 3, maxD: 4,
    props: ['bed', 'cabinet', 'chair'],
    propDensity: 0.5, lighting: 'fluorescent', loot: ['medical', 'personal'],
    zombieSuitability: 0.9, windowPreference: 'corridor',
  },
  operating: {
    key: "operating",
    label: 'Operating Theater', minW: 5, maxW: 7, minD: 5, maxD: 7,
    props: ['cabinet', 'cabinet'],
    propDensity: 0.4, lighting: 'surgical', loot: ['medical', 'surgical'],
    zombieSuitability: 0.7, windowPreference: 'none',
  },
  nursery: {
    key: "nursery",
    label: 'Nurse Station', minW: 3, maxW: 4, minD: 3, maxD: 4,
    props: ['counter', 'cabinet'],
    propDensity: 0.6, lighting: 'fluorescent', loot: ['medical', 'security'],
    zombieSuitability: 0.6, windowPreference: 'corridor',
  },
  // ---- GENERIC ----
  storage: {
    key: "storage",
    label: 'Storage', minW: 2, maxW: 3, minD: 2, maxD: 3,
    props: ['cabinet', 'cabinet'],
    propDensity: 0.8, lighting: 'ceiling', loot: ['misc', 'tools'],
    zombieSuitability: 0.2, windowPreference: 'none',
  },
  stairwell: {
    key: "stairwell",
    label: 'Stairwell', minW: 2, maxW: 2, minD: 2, maxD: 2,
    props: [], propDensity: 0, lighting: 'emergency', loot: [],
    zombieSuitability: 0.1, windowPreference: 'none',
  },
};

export const PROP_GROUPS = {
  residential: ['living', 'bedroom', 'kitchen', 'bathroom'],
  office: ['office', 'conference', 'reception', 'storage'],
  hospital: ['patient', 'operating', 'nursery', 'storage'],
};

export function pickRoomArchetype(rng, allowed, weights = null) {
  const items = allowed.map((a) => ({ value: a, weight: weights ? (weights[a] ?? 1) : 1 }));
  const name = rng.weighted(items);
  return ROOM_ARCHETYPES[name];
}

export function roomDimensions(rng, arch) {
  const w = rng.int(arch.minW, arch.maxW);
  const d = rng.int(arch.minD, arch.maxD);
  return { w, d };
}
