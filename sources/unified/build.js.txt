'use strict';
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const dist = path.join(root, 'dist');

// Recreate dist/ cleanly
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

// Copy all static client assets into dist/
const files = [
  'index.html',
  'style.css',
  'app.js',
  'audio.js',
  'earth.js',
  'lattice.js',
  'music.js',
  'particles.js',
  'reality.html',
  'rose.js',
  'shred.html',
  'telemetry.js',
  'topo.js',
  'README.md',
  'AGENT_CARD.md'
];

for (const file of files) {
  const input = path.join(root, file);
  if (fs.existsSync(input)) {
    fs.copyFileSync(input, path.join(dist, file));
  }
}

// Copy vendor directory if exists
const vendorDir = path.join(root, 'vendor');
if (fs.existsSync(vendorDir)) {
  fs.cpSync(vendorDir, path.join(dist, 'vendor'), { recursive: true });
}

console.log(`UNIFIED built: production assets synced -> ${path.relative(root, dist)}/`);
