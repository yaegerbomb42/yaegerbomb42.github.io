/**
 * World streamer: activates/deactivates floors by proximity so only the
 * current floor (+ neighbors for stair visuals) are in the scene and
 * physics simulation. Doors/stairs remain the seamless transition points.
 */
export class Streamer {
  constructor(engine, physics) {
    this.engine = engine;
    this.physics = physics;
    this.floors = new Map(); // index -> {group, bodies:[], active:bool}
    this.activeIndexes = new Set();
    this.range = 1; // floors within range of current stay active
  }

  register(index, group, bodies = []) {
    this.floors.set(index, { group, bodies: [...bodies], active: false });
  }

  setCurrent(currentIndex, keepAboveBelow = true) {
    const wanted = new Set([currentIndex]);
    if (keepAboveBelow) {
      wanted.add(currentIndex - 1);
      wanted.add(currentIndex + 1);
    }
    // activate
    for (const idx of wanted) {
      const f = this.floors.get(idx);
      if (f && !f.active) {
        this.engine.scene.add(f.group);
        f.bodies.forEach((b) => this.physics.addBody(b));
        f.active = true;
        this.activeIndexes.add(idx);
      }
    }
    // deactivate
    for (const idx of this.activeIndexes) {
      if (!wanted.has(idx)) {
        const f = this.floors.get(idx);
        if (f && f.active) {
          this.engine.scene.remove(f.group);
          f.bodies.forEach((b) => this.physics.removeBody(b));
          f.active = false;
          this.activeIndexes.delete(idx);
        }
      }
    }
  }

  getActive() {
    return [...this.activeIndexes];
  }

  dispose() {
    for (const idx of this.activeIndexes) {
      const f = this.floors.get(idx);
      if (f) {
        this.engine.scene.remove(f.group);
        f.bodies.forEach((b) => this.physics.removeBody(b));
      }
    }
    this.floors.clear();
    this.activeIndexes.clear();
  }
}
