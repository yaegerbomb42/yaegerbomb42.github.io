/**
 * Dust mote particle system: floats a volume of motes around the camera.
 * Motes catch light (flashlight / practicals) so beams of light reveal dust.
 * No textures - sprite-like points with circular fallback via shader is overkill;
 * we use a Points mesh with a small canvas circle texture.
 */
import * as THREE from 'three';

export class DustParticles {
  constructor(engine, count = 500, radius = 14, height = 10) {
    this.engine = engine;
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(240, 235, 220, 0.9)');
    grad.addColorStop(0.45, 'rgba(240, 235, 220, 0.35)');
    grad.addColorStop(1, 'rgba(240, 235, 220, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(canvas);

    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const life = new Float32Array(count);
    const rng = () => Math.random();
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rng() - 0.5) * radius;
      positions[i * 3 + 1] = (rng() - 0.5) * height;
      positions[i * 3 + 2] = (rng() - 0.5) * radius;
      velocities[i * 3] = (rng() - 0.5) * 0.08;
      velocities[i * 3 + 1] = (rng() - 0.5) * 0.05;
      velocities[i * 3 + 2] = (rng() - 0.5) * 0.08;
      sizes[i] = rng() * 0.06 + 0.02;
      life[i] = rng();
    }
    this.tex = tex;
    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    this.geometry.setAttribute('life', new THREE.BufferAttribute(life, 1));
    this._velocities = velocities;
    this._count = count;
    this._radius = radius;
    this._height = height;

    this.material = new THREE.PointsMaterial({
      size: 0.15,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      alphaTest: 0.01,
      color: 0xe8e3d0,
    });
    this.material.map = tex;
    this.mesh = new THREE.Points(this.geometry, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.name = 'dust';
    engine.scene.add(this.mesh);
  }

  update(dt, camera) {
    // Re-center the particle cloud on the camera each frame (local space = camera space)
    const positions = this.geometry.attributes.position.array;
    const velocities = this._velocities;
    const sizes = this.geometry.attributes.size.array;
    const life = this.geometry.attributes.life.array;
    const count = this._count;

    // camera-relative: keep cloud centered on camera
    const cx = camera.position.x;
    const cy = camera.position.y;
    const cz = camera.position.z;

    // flashlight direction for light reception (simple dot)
    const dir = new THREE.Vector3(0, 0, -1);
    dir.applyEuler(camera.rotation);

    for (let i = 0; i < count; i++) {
      positions[i * 3] += velocities[i * 3] * dt * 8;
      positions[i * 3 + 1] += velocities[i * 3 + 1] * dt * 8;
      positions[i * 3 + 2] += velocities[i * 3 + 2] * dt * 8;
      // drift back toward center
      positions[i * 3] -= velocities[i * 3] * dt * 2;
      positions[i * 3 + 1] -= velocities[i * 3 + 1] * dt * 2;
      positions[i * 3 + 2] -= velocities[i * 3 + 2] * dt * 2;
      // wrap if outside cloud
      if (Math.abs(positions[i * 3]) > this._radius / 2) positions[i * 3] = (cx - this._radius / 2) + Math.random() * this._radius;
      if (Math.abs(positions[i * 3 + 1]) > this._height / 2) positions[i * 3 + 1] = (cy - this._height / 2) + Math.random() * this._height;
      if (Math.abs(positions[i * 3 + 2]) > this._radius / 2) positions[i * 3 + 2] = (cz - this._radius / 2) + Math.random() * this._radius;
      // tint by proximity to flashlight beam (fake): brighter near camera look axis
      const rel = new THREE.Vector3(
        positions[i * 3] - cx,
        positions[i * 3 + 1] - cy,
        positions[i * 3 + 2] - cz
      );
      const relLen = rel.length() || 1;
      rel.divideScalar(relLen);
      const dot = Math.max(0, rel.dot(dir));
      const nearCam = relLen < 3 ? 1 : Math.max(0, 1 - relLen / 14);
      this.material.color.setHex(0xe8e3d0);
      // opacity: catch light when in beam and close
      const opacity = (0.15 + dot * 0.5) * nearCam;
      sizes[i] = THREE.MathUtils.lerp(sizes[i], 0.04 + dot * 0.12, dt * 2);
    }
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.size.needsUpdate = true;
    this.mesh.position.set(cx, cy, cz);
    this.mesh.rotation.copy(camera.rotation);
    this.mesh.visible = camera.position.y > 0; // always on while playing
  }
}
