/**
 * Procedurally generated decal textures (canvas-based, zero external assets):
 * blood splatters, dried blood, bullet holes, scuff marks, water stains.
 * Drawn to canvas then uploaded as Three.js textures.
 */
import * as THREE from 'three';

const size = 512;
const canvas = document.createElement('canvas');
canvas.width = size;
canvas.height = size;
const ctx = canvas.getContext('2d', { willReadFrequently: true });

function clear() {
  ctx.clearRect(0, 0, size, size);
}

function randomRange(rng, min, max) {
  return min + rng.next() * (max - min);
}

function drawBloodSplatter(rng, cx, cy, maxRadius, color) {
  const count = 8 + Math.floor(rng.next() * 12);
  for (let i = 0; i < count; i++) {
    const angle = rng.next() * Math.PI * 2;
    const dist = rng.next() * maxRadius * 0.6;
    const x = cx + Math.cos(angle) * dist;
    const y = cy + Math.sin(angle) * dist;
    const r = randomRange(rng, maxRadius * 0.15, maxRadius * 0.9);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(0.55, 'rgba(90, 15, 20, 0.55)');
    g.addColorStop(1, 'rgba(90, 15, 20, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    // streak tail
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle + Math.PI);
    const grad = ctx.createLinearGradient(0, 0, r * 2, 0);
    grad.addColorStop(0, 'rgba(90, 15, 20, 0.45)');
    grad.addColorStop(1, 'rgba(90, 15, 20, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, -r * 0.35, r * 2.2, r * 0.7);
    ctx.restore();
  }
}

function drawBulletHole(rng, cx, cy, maxRadius) {
  // outer ring
  const rOuter = randomRange(rng, maxRadius * 0.5, maxRadius * 0.85);
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rOuter);
  grad.addColorStop(0, '#1a1a1a');
  grad.addColorStop(0.45, '#3a3a3a');
  grad.addColorStop(0.7, '#5a5a5a');
  grad.addColorStop(1, 'rgba(90, 90, 90, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
  ctx.fill();
  // center crater
  const rInner = randomRange(rng, maxRadius * 0.15, maxRadius * 0.35);
  const g2 = ctx.createRadialGradient(cx, cy, 0, cx, cy, rInner);
  g2.addColorStop(0, '#080808');
  g2.addColorStop(1, '#2a2a2a');
  ctx.fillStyle = g2;
  ctx.beginPath();
  ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
  ctx.fill();
  // cracks
  ctx.strokeStyle = 'rgba(20, 20, 20, 0.7)';
  ctx.lineWidth = randomRange(rng, 1.5, 3);
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const angle = rng.next() * Math.PI * 2;
    const len = randomRange(rng, rInner, rOuter * 1.4);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * rInner, cy + Math.sin(angle) * rInner);
    ctx.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
    ctx.stroke();
  }
}

function drawScuff(rng, cx, cy, maxRadius) {
  const len = randomRange(rng, maxRadius * 0.6, maxRadius * 1.4);
  const angle = rng.next() * Math.PI * 2;
  const grad = ctx.createLinearGradient(
    cx, cy,
    cx + Math.cos(angle) * len, cy + Math.sin(angle) * len
  );
  grad.addColorStop(0, 'rgba(60, 55, 50, 0.5)');
  grad.addColorStop(0.5, 'rgba(120, 110, 100, 0.25)');
  grad.addColorStop(1, 'rgba(60, 55, 50, 0.5)');
  ctx.strokeStyle = grad;
  ctx.lineWidth = randomRange(rng, 2, 6);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
  ctx.stroke();
}

function drawWaterStain(rng, cx, cy, maxRadius) {
  const r = randomRange(rng, maxRadius * 0.5, maxRadius);
  const grad = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r);
  grad.addColorStop(0, 'rgba(120, 130, 140, 0.35)');
  grad.addColorStop(0.7, 'rgba(90, 100, 110, 0.15)');
  grad.addColorStop(1, 'rgba(90, 100, 110, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, r, r * 0.55, rng.next() * Math.PI * 2, 0, Math.PI * 2);
  ctx.fill();
}

export class DecalTextures {
  constructor(rng) {
    this.rng = rng;
    this._cache = new Map();
  }

  get(type) {
    if (this._cache.has(type)) return this._cache.get(type);
    const tex = this._draw(type);
    this._cache.set(type, tex);
    return tex;
  }

  _draw(type) {
    clear();
    const rng = this.rng;
    const cx = size / 2, cy = size / 2;
    const maxRadius = size * 0.42;
    if (type === 'blood') {
      drawBloodSplatter(rng, cx, cy, maxRadius, 'rgba(110, 20, 25, 0.9)');
    } else if (type === 'blood:dried') {
      drawBloodSplatter(rng, cx, cy, maxRadius, 'rgba(70, 10, 12, 0.75)');
    } else if (type === 'bullet') {
      drawBulletHole(rng, cx, cy, maxRadius);
    } else if (type === 'scuff') {
      drawScuff(rng, cx, cy, maxRadius);
    } else if (type === 'water') {
      drawWaterStain(rng, cx, cy, maxRadius);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }
}
