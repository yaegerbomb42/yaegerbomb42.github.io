/**
 * Procedural geometry kit for architectural interiors.
 * Real-world proportions: 0.25m walls, 3m ceilings, 0.9m doors, 1.2m windows.
 */
import * as THREE from 'three';

const WALL_THICKNESS = 0.25;
const CEILING_HEIGHT = 3.0;
const DOOR_WIDTH = 0.9;
const DOOR_HEIGHT = 2.1;
const WINDOW_WIDTH = 1.2;
const WINDOW_HEIGHT = 1.4;

export class ProceduralGeometry {
  static wallSegment(x, y, z, width, height, thickness = WALL_THICKNESS, orientation = 'x') {
    // wall is a box centered at x,y,z spanning width along orientation axis
    const geo = new THREE.BoxGeometry(width, height, thickness);
    const mesh = new THREE.Mesh(geo);
    mesh.position.set(x, y + height / 2, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.type = 'wall';
    mesh.userData.orientation = orientation;
    return mesh;
  }

  static floor(x, y, z, w, d) {
    const geo = new THREE.BoxGeometry(w, 0.12, d); // floor slab
    const mesh = new THREE.Mesh(geo);
    mesh.position.set(x, y, z);
    mesh.receiveShadow = true;
    mesh.userData.type = 'floor';
    return mesh;
  }

  static ceiling(x, y, z, w, d) {
    const geo = new THREE.BoxGeometry(w, 0.12, d);
    const mesh = new THREE.Mesh(geo);
    mesh.position.set(x, y + CEILING_HEIGHT - 0.12, z);
    mesh.receiveShadow = true;
    mesh.userData.type = 'ceiling';
    return mesh;
  }

  /**
   * Build a rectangular room shell: floor, ceiling, perimeter walls with a
   * door opening gap (gapCenter, gapWidth along the wall at index doorWall).
   * doorWall: 0=-x, 1=+x, 2=-z, 3=+z side of the room.
   */
  static roomShell(cx, cy, cz, width, depth, opts = {}) {
    const h = opts.height ?? CEILING_HEIGHT;
    const th = opts.wallThickness ?? WALL_THICKNESS;
    const group = new THREE.Group();
    group.position.set(cx, cy, cz);

    const hw = width / 2;
    const hd = depth / 2;

    // Floor slab (extends slightly beyond walls)
    group.add(this.floor(0, 0, 0, width + th * 2, depth + th * 2));

    // Ceiling
    group.add(this.ceiling(0, 0, 0, width + th * 2, depth + th * 2));

    const wallOpts = [
      { pos: [-hw, 0, 0], size: [th, h, depth], rotY: 0 }, // -x wall
      { pos: [hw, 0, 0], size: [th, h, depth], rotY: 0 },  // +x wall
      { pos: [0, 0, -hd], size: [width, h, th], rotY: 0 }, // -z wall
      { pos: [0, 0, hd], size: [width, h, th], rotY: 0 },  // +z wall
    ];

    const doorWall = opts.doorWall ?? 3;
    const gapCenter = opts.doorGapCenter ?? 0;
    const gapWidth = opts.doorGapWidth ?? DOOR_WIDTH;

    wallOpts.forEach((w, i) => {
      const [wth, hh, wlen] = w.size;
      if (i === doorWall && gapWidth > 0) {
      // split wall into two segments around the gap
        const halfSeg = (wlen - gapWidth - 0.02) / 2;
        if (halfSeg > 0.2) {
          const off = gapWidth / 2 + halfSeg + 0.01;
          const seg1 = this.wallSegment(
            w.pos[0] + (i === 0 || i === 1 ? (w.pos[0] < 0 ? -off : off) : 0),
            0,
            w.pos[2] + (i === 2 || i === 3 ? (w.pos[2] < 0 ? -off : off) : 0),
            i === 0 || i === 1 ? halfSeg : wth,
            hh,
            i === 0 || i === 1 ? wth : halfSeg,
            i === 0 || i === 1 ? 'z' : 'x'
          );
          group.add(seg1);
          const seg2 = this.wallSegment(
            w.pos[0] + (i === 0 || i === 1 ? (w.pos[0] < 0 ? off : -off) : 0),
            0,
            w.pos[2] + (i === 2 || i === 3 ? (w.pos[2] < 0 ? off : -off) : 0),
            i === 0 || i === 1 ? halfSeg : wth,
            hh,
            i === 0 || i === 1 ? wth : halfSeg,
            i === 0 || i === 1 ? 'z' : 'x'
          );
          group.add(seg2);
        }
        // door header above opening
        const header = this.wallSegment(w.pos[0], h - th / 2, w.pos[2], gapWidth, th, wlen, i === 0 || i === 1 ? 'z' : 'x');
        header.position.y = h / 2 - th / 2;
        group.add(header);
      } else {
        const mesh = this.wallSegment(w.pos[0], 0, w.pos[2], wth, hh, wlen, i === 0 || i === 1 ? 'z' : 'x');
        group.add(mesh);
      }
    });

    group.userData = { type: 'room', width, depth, height: h };
    return group;
  }

  static door(x, y, z, width = DOOR_WIDTH, height = DOOR_HEIGHT, thickness = 0.04, swingAxis = 'z') {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    const slab = new THREE.Mesh(new THREE.BoxGeometry(width, height, thickness));
    slab.position.set(0, height / 2, swingAxis === 'z' ? -thickness / 2 : 0);
    slab.rotation.y = swingAxis === 'z' ? 0 : Math.PI / 2;
    slab.castShadow = true;
    slab.receiveShadow = true;
    slab.userData = { type: 'door', open: false, swingAxis, width, height, thickness };
    group.add(slab);
    // knob
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8));
    knob.position.set(width / 2 - 0.12, height * 0.55, swingAxis === 'z' ? -thickness : 0);
    knob.userData = { type: 'doorKnob' };
    group.add(knob);
    return group;
  }

  static window(x, y, z, width = WINDOW_WIDTH, height = WINDOW_HEIGHT, thickness = 0.08) {
    const geo = new THREE.PlaneGeometry(width, height);
    const mesh = new THREE.Mesh(geo);
    mesh.position.set(x, y + height / 2, z);
    mesh.userData = { type: 'window' };
    return mesh;
  }

  static stairs(x, y, z, width = 1.0, stepCount = 10, rise = 0.18, run = 0.28, direction = 'z') {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    for (let i = 0; i < stepCount; i++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(width, rise, run));
      const yy = i * rise;
      const zz = i * run;
      step.position.set(0, yy + rise / 2, direction === 'z' ? zz : 0);
      step.position.x = direction === 'x' ? zz : 0;
      step.receiveShadow = true;
      step.castShadow = true;
      step.userData = { type: 'stair' };
      group.add(step);
    }
    return group;
  }

  static pillar(x, y, z, size = 0.4, height = CEILING_HEIGHT) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(size, height, size));
    mesh.position.set(x, y + height / 2, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { type: 'pillar' };
    return mesh;
  }

  static simpleFurniture(kind, x, y, z, opts = {}) {
    // returns a Group with a basic box representation; later replaced by real assets
    const group = new THREE.Group();
    group.position.set(x, y, z);
    let mesh;
    const color = opts.color ?? 0x5a4a3a;
    switch (kind) {
      case 'table':
        mesh = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.75, 0.7));
        mesh.position.y = 0.75 / 2;
        break;
      case 'desk':
        mesh = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.75, 0.7));
        mesh.position.y = 0.75 / 2;
        break;
      case 'chair':
        mesh = new THREE.Group();
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.05, 0.45));
        seat.position.y = 0.47;
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.5, 0.05));
        back.position.set(0, 0.47 + 0.27, -0.22);
        mesh.add(seat);
        mesh.add(back);
        break;
      case 'bed':
        mesh = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 2.0));
        mesh.position.y = 0.25;
        break;
      case 'sofa':
        mesh = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.85, 0.9));
        mesh.position.y = 0.45;
        break;
      case 'cabinet':
        mesh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.85, 0.5));
        mesh.position.y = 0.85 / 2;
        break;
      case 'fridge':
        mesh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.8, 0.8));
        mesh.position.y = 0.9;
        break;
      case 'counter':
        mesh = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.92, 0.65));
        mesh.position.y = 0.46;
        break;
      default:
        mesh = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6));
        mesh.position.y = 0.3;
    }
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { type: 'furniture', kind };
    group.add(mesh);
    return group;
  }
}

export { WALL_THICKNESS, CEILING_HEIGHT, DOOR_WIDTH, DOOR_HEIGHT, WINDOW_WIDTH, WINDOW_HEIGHT };
