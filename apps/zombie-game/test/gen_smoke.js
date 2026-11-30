import { BuildingGenerator } from '../src/gen/BuildingGenerator.js';
import { Validator } from '../src/gen/Validator.js';
import { Grid, CELL } from '../src/gen/Grid.js';
import { centralCorridor, perimeterCorridor, openPlan } from '../src/gen/layoutStrategies.js';
import { SeededRNG } from '../src/core/MathUtils.ts';

let failures = 0;
function check(cond, msg) {
  if (!cond) { console.error('FAIL:', msg); failures++; }
  else console.log('ok:', msg);
}

// 1. Generator produces valid buildings across seeds/archetypes
for (const arch of ['apartment', 'office', 'hospital']) {
  for (let s = 1; s <= 6; s++) {
    const seed = `${arch}-${s}`;
    const plan = new BuildingGenerator().generate(seed, arch);
    check(plan.floorCount >= 1, `${seed}: floorCount ${plan.floorCount}`);
    check(plan.floors.every((f) => f.grid.rooms.size > 0), `${seed}: every floor has rooms`);
    check(!plan.validationIssues || plan.validationIssues.unreachable.length === 0,
      `${seed}: no unreachable rooms (${plan.validationIssues ? plan.validationIssues.unreachable.length : 'n/a'})`);
    // stair alignment on multi-floor
    if (plan.floorCount > 1) {
      const issues = Validator.validatePlan(plan);
      const stairIssues = issues.filter((i) => i.issue === 'stair_misaligned');
      check(stairIssues.length === 0, `${seed}: stairs aligned (${stairIssues.length} issues)`);
    }
    console.log(`   ${seed}: ${plan.floorCount} floors, ` +
      plan.floors.map((f) => `${f.grid.rooms.size} rooms`).join(', '));
  }
}

// 2. Determinism: same seed => identical plan shape
const p1 = new BuildingGenerator().generate('det-test', 'apartment');
const p2 = new BuildingGenerator().generate('det-test', 'apartment');
check(p1.floorCount === p2.floorCount, 'determinism: floor count');
check(
  p1.floors.every((f, i) => {
    const g2 = p2.floors[i].grid;
    for (let z = 0; z < f.grid.d; z++)
      for (let x = 0; x < f.grid.w; x++)
        if (f.grid.get(x, z) !== g2.get(x, z)) return false;
    return true;
  }),
  'determinism: grid identical'
);

// 3. Grid flood-fill reachability
const g = new Grid(10, 10);
g.carveRect(2, 2, 4, 4, CELL.ROOM);
g.carveRect(2, 7, 4, 2, CELL.ROOM);
g.set(3, 6, CELL.DOOR);
g.set(4, 6, CELL.DOOR);
const seen = g.flood(3, 3);
check(seen[g.idx(3, 8)] === 1, 'flood reach through door');
check(seen[g.idx(5, 5)] === 1, 'flood within room');

// 4. Layout strategies don't crash and produce corridors
for (const [name, fn] of [['central', centralCorridor], ['perimeter', perimeterCorridor], ['open', openPlan]]) {
  const gg = new Grid(14, 14);
  fn(gg, new SeededRNG('strat'), 0, { rooms: ['living', 'bedroom'], roomWeights: null });
  const halls = [...gg.cells].filter((t) => t === CELL.CORRIDOR).length;
  check(halls > 0, `${name} corridor: ${halls} corridor cells`);
}

console.log(failures === 0 ? '\nALL SMOKE TESTS PASSED' : `\n${failures} FAILURES`);
if (failures > 0) throw new Error(`${failures} FAILURES`);
