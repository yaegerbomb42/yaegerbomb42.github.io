// Spider Connect — Clean Top-Down 2D Radar & Intelligent Pathing
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

let S = null;
let SIM = null;

// ============ Top-Down 2D Radar Canvas & Hybrid Wall / Human Classifier ============
const canvas2d = $('topDownCanvas');
const ctx2d = canvas2d ? canvas2d.getContext('2d') : null;
const tooltip2d = $('canvasTooltip');

let centerLock = true;
let zoom2d = 1.8; // pixels per cm
let pan2d = { x: 0, y: 0 };
let activePath = []; // Array of {x, y} waypoints from A* planner

// Wall Memory: key "x,y" => { gx, gy, hits, lastSeen, firstSeen, isHuman, label, permanent }
const wallPoints = new Map();
const GRID_RES = 10; // 10cm grid cells for line synthesis and pathing
const DECAY_TIME_MS = 6000; // Human / dynamic objects decay after 6s if not re-observed
const PERM_THRESHOLD_MS = 4000; // Observed steadily for >4s without human label => Permanent Wall

const DYNAMIC_YOLO_CLASSES = new Set([
  'person', 'cat', 'dog', 'bird', 'horse', 'sheep', 'cow', 
  'sports ball', 'frisbee', 'backpack', 'umbrella', 'handbag',
  'cell phone', 'remote', 'toy'
]);

let liveVisionDetections = [];

// Free-space ray tracing: clear any previously marked walls if ultrasonic beam now sees beyond them
function clearFreeSpaceRay(startX, startY, endX, endY, clearDistCm) {
  const dx = endX - startX;
  const dy = endY - startY;
  const steps = Math.floor(clearDistCm / GRID_RES);
  for (let s = 1; s < steps; s++) {
    const rx = startX + (dx * s) / steps;
    const ry = startY + (dy * s) / steps;
    const gx = Math.round(rx / GRID_RES) * GRID_RES;
    const gy = Math.round(ry / GRID_RES) * GRID_RES;
    const key = `${gx},${gy}`;
    const p = wallPoints.get(key);
    if (p) {
      p.hits -= 1.5;
      if (p.hits <= 0) {
        wallPoints.delete(key);
      }
    }
  }
}

function registerObstacleObservation(worldX, worldY, distCm, sensorAngleRad, robotX, robotY) {
  const gx = Math.round(worldX / GRID_RES) * GRID_RES;
  const gy = Math.round(worldY / GRID_RES) * GRID_RES;
  const key = `${gx},${gy}`;
  const now = Date.now();

  // Carve free space between robot and detected obstacle (or out to beam range)
  if (robotX != null && robotY != null) {
    clearFreeSpaceRay(robotX, robotY, worldX, worldY, distCm);
  }

  let isDynamicVision = false;
  let visionLabel = '';
  if (S) {
    for (const d of liveVisionDetections) {
      if (now - d.timestamp < 3000) {
        const angleDiff = Math.abs(sensorAngleRad - d.worldAngle);
        if (angleDiff < 0.35) {
          isDynamicVision = true;
          visionLabel = d.label || d.class;
          break;
        }
      }
    }
  }

  let pt = wallPoints.get(key);
  if (!pt) {
    pt = {
      gx, gy,
      hits: 1,
      firstSeen: now,
      lastSeen: now,
      isHuman: isDynamicVision,
      label: visionLabel,
      permanent: false
    };
    wallPoints.set(key, pt);
  } else {
    pt.hits++;
    pt.lastSeen = now;
    if (isDynamicVision) {
      pt.isHuman = true;
      pt.label = visionLabel;
    }
    if (!pt.isHuman && (now - pt.firstSeen) > PERM_THRESHOLD_MS && pt.hits >= 4) {
      pt.permanent = true;
    }
  }
}

// Simple fast A* Grid Pathfinding avoiding mapped obstacles
function planAStarPath(startX, startY, targetX, targetY) {
  let sx = Math.round(startX / GRID_RES);
  let sy = Math.round(startY / GRID_RES);
  let tx = Math.round(targetX / GRID_RES);
  let ty = Math.round(targetY / GRID_RES);

  const blocked = new Set();
  const now = Date.now();
  for (const [k, p] of wallPoints.entries()) {
    if (p.permanent || (p.isHuman && now - p.lastSeen < DECAY_TIME_MS) || (!p.isHuman && now - p.lastSeen < DECAY_TIME_MS * 2)) {
      const bx = Math.round(p.gx / GRID_RES);
      const by = Math.round(p.gy / GRID_RES);
      for (let dx = -2; dx <= 2; dx++) {
        for (let dy = -2; dy <= 2; dy++) {
          blocked.add(`${bx + dx},${by + dy}`);
        }
      }
    }
  }

  const startKey = `${sx},${sy}`;
  let targetKey = `${tx},${ty}`;
  if (blocked.has(targetKey)) {
    let foundFree = false;
    for (let r = 1; r <= 3; r++) {
      for (let dx = -r; dx <= r; dx++) {
        for (let dy = -r; dy <= r; dy++) {
          const altKey = `${tx + dx},${ty + dy}`;
          if (!blocked.has(altKey)) {
            tx = tx + dx; ty = ty + dy; targetKey = altKey; foundFree = true; break;
          }
        }
        if (foundFree) break;
      }
      if (foundFree) break;
    }
  }

  const openSet = new Map();
  const cameFrom = new Map();
  const gScore = new Map();
  const fScore = new Map();
  const h = (x, y) => Math.hypot(x - tx, y - ty);

  gScore.set(startKey, 0);
  fScore.set(startKey, h(sx, sy));
  openSet.set(startKey, { x: sx, y: sy, f: h(sx, sy) });

  let iterations = 0;
  while (openSet.size > 0 && iterations < 800) {
    iterations++;
    let currentKey = null, lowestF = Infinity, cur = null;
    for (const [k, item] of openSet.entries()) {
      if (item.f < lowestF) { lowestF = item.f; currentKey = k; cur = item; }
    }

    if (cur.x === tx && cur.y === ty) {
      const path = [];
      let temp = currentKey;
      while (cameFrom.has(temp)) {
        const [px, py] = temp.split(',').map(Number);
        path.unshift({ x: px * GRID_RES, y: py * GRID_RES });
        temp = cameFrom.get(temp);
      }
      path.push({ x: tx * GRID_RES, y: ty * GRID_RES });
      const pruned = [];
      for (let i = 0; i < path.length; i += 2) pruned.push(path[i]);
      if (pruned[pruned.length - 1] !== path[path.length - 1]) pruned.push(path[path.length - 1]);
      return pruned;
    }

    openSet.delete(currentKey);

    const neighbors = [
      { x: cur.x + 1, y: cur.y }, { x: cur.x - 1, y: cur.y },
      { x: cur.x, y: cur.y + 1 }, { x: cur.x, y: cur.y - 1 },
      { x: cur.x + 1, y: cur.y + 1 }, { x: cur.x - 1, y: cur.y + 1 },
      { x: cur.x + 1, y: cur.y - 1 }, { x: cur.x - 1, y: cur.y - 1 },
    ];

    for (const nb of neighbors) {
      const nbKey = `${nb.x},${nb.y}`;
      if (blocked.has(nbKey)) continue;

      const stepCost = (nb.x !== cur.x && nb.y !== cur.y) ? 1.414 : 1.0;
      const tentativeG = (gScore.get(currentKey) || 0) + stepCost;

      if (tentativeG < (gScore.get(nbKey) ?? Infinity)) {
        cameFrom.set(nbKey, currentKey);
        gScore.set(nbKey, tentativeG);
        const f = tentativeG + h(nb.x, nb.y);
        fScore.set(nbKey, f);
        openSet.set(nbKey, { x: nb.x, y: nb.y, f });
      }
    }
  }
  return [{ x: targetX, y: targetY }];
}

function worldToCanvas(wx, wy) {
  if (!canvas2d) return { cx: 0, cy: 0 };
  const W = canvas2d.width;
  const H = canvas2d.height;
  const rx = centerLock && S ? S.pose.x : pan2d.x;
  const ry = centerLock && S ? S.pose.y : pan2d.y;
  const cx = W / 2 + (wx - rx) * zoom2d;
  const cy = H / 2 - (wy - ry) * zoom2d;
  return { cx, cy };
}

function canvasToWorld(cx, cy) {
  if (!canvas2d) return { wx: 0, wy: 0 };
  const W = canvas2d.width;
  const H = canvas2d.height;
  const rx = centerLock && S ? S.pose.x : pan2d.x;
  const ry = centerLock && S ? S.pose.y : pan2d.y;
  const wx = rx + (cx - W / 2) / zoom2d;
  const wy = ry - (cy - H / 2) / zoom2d;
  return { wx, wy };
}

function render2dRadarCanvas() {
  if (!canvas2d || !ctx2d) return;
  const W = canvas2d.clientWidth;
  const H = canvas2d.clientHeight;
  if (canvas2d.width !== W || canvas2d.height !== H) {
    canvas2d.width = W; canvas2d.height = H;
  }

  const now = Date.now();

  // Background
  ctx2d.fillStyle = '#020617';
  ctx2d.fillRect(0, 0, W, H);

  const center = worldToCanvas(S ? S.pose.x : 0, S ? S.pose.y : 0);

  // Concentric Radar Rings
  ctx2d.save();
  ctx2d.strokeStyle = 'rgba(14, 165, 233, 0.12)';
  ctx2d.lineWidth = 1;
  for (let rCm = 50; rCm <= 400; rCm += 50) {
    const pxRadius = rCm * zoom2d;
    ctx2d.beginPath();
    ctx2d.arc(center.cx, center.cy, pxRadius, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(56, 189, 248, 0.35)';
    ctx2d.font = '10px "JetBrains Mono", monospace';
    ctx2d.fillText(`${rCm}cm`, center.cx + 5, center.cy - pxRadius + 12);
  }

  // Crosshair
  ctx2d.beginPath();
  ctx2d.moveTo(center.cx, 0); ctx2d.lineTo(center.cx, H);
  ctx2d.moveTo(0, center.cy); ctx2d.lineTo(W, center.cy);
  ctx2d.strokeStyle = 'rgba(14, 165, 233, 0.15)';
  ctx2d.stroke();
  ctx2d.restore();

  // Simulation walls if any
  if (SIM?.wall) {
    const nw = worldToCanvas(-SIM.wall, SIM.wall);
    const se = worldToCanvas(SIM.wall, -SIM.wall);
    ctx2d.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(nw.cx, nw.cy, se.cx - nw.cx, se.cy - nw.cy);
  }

  // Wall Points and Barricade Lines
  const sortedPoints = [];
  for (const [k, p] of wallPoints.entries()) {
    const age = now - p.lastSeen;
    if (p.isHuman && age > DECAY_TIME_MS) { wallPoints.delete(k); continue; }
    if (!p.isHuman && !p.permanent && age > DECAY_TIME_MS * 3) { wallPoints.delete(k); continue; }
    sortedPoints.push(p);
  }

  if ($('wallCountVal')) $('wallCountVal').textContent = `${sortedPoints.length} pts`;

  ctx2d.save();
  for (let i = 0; i < sortedPoints.length; i++) {
    const p1 = sortedPoints[i];
    const c1 = worldToCanvas(p1.gx, p1.gy);
    const isDynamic = p1.isHuman;
    const isPerm = p1.permanent;

    if (isDynamic) {
      ctx2d.fillStyle = 'rgba(245, 158, 11, 0.85)';
      ctx2d.shadowColor = '#f59e0b';
      ctx2d.shadowBlur = 10;
      ctx2d.beginPath();
      ctx2d.arc(c1.cx, c1.cy, Math.max(5, GRID_RES * zoom2d * 0.6), 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#fef3c7';
      ctx2d.font = 'bold 9px sans-serif';
      ctx2d.fillText(p1.label || 'HUMAN', c1.cx + 8, c1.cy - 4);
    } else {
      ctx2d.fillStyle = isPerm ? '#0ea5e9' : '#38bdf8';
      ctx2d.shadowColor = '#0ea5e9';
      ctx2d.shadowBlur = isPerm ? 8 : 4;
      ctx2d.fillRect(c1.cx - 3, c1.cy - 3, 6, 6);
    }

    for (let j = i + 1; j < sortedPoints.length; j++) {
      const p2 = sortedPoints[j];
      const dist = Math.hypot(p1.gx - p2.gx, p1.gy - p2.gy);
      if (dist <= GRID_RES * 1.5) {
        const c2 = worldToCanvas(p2.gx, p2.gy);
        ctx2d.beginPath();
        ctx2d.moveTo(c1.cx, c1.cy);
        ctx2d.lineTo(c2.cx, c2.cy);
        ctx2d.strokeStyle = isDynamic ? 'rgba(245, 158, 11, 0.7)' : (isPerm ? 'rgba(14, 165, 233, 0.95)' : 'rgba(56, 189, 248, 0.6)');
        ctx2d.lineWidth = isDynamic ? 3 : (isPerm ? 3.5 : 2);
        ctx2d.stroke();
      }
    }
  }
  ctx2d.restore();

  // Active Ultrasonic Whisker Ray
  if (S && S.sonic != null && S.sonic > 0 && S.sonic < 300) {
    const headAngle = S.pose.heading - ((S.head.pan - 90) * Math.PI) / 180;
    const hitX = S.pose.x + Math.sin(headAngle) * S.sonic;
    const hitY = S.pose.y + Math.cos(headAngle) * S.sonic;
    const hitC = worldToCanvas(hitX, hitY);

    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(center.cx, center.cy);
    ctx2d.lineTo(hitC.cx, hitC.cy);
    ctx2d.strokeStyle = '#38bdf8';
    ctx2d.lineWidth = 1.5;
    ctx2d.setLineDash([3, 3]);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(hitC.cx, hitC.cy, 5, 0, Math.PI * 2);
    ctx2d.fillStyle = '#22c55e';
    ctx2d.shadowColor = '#22c55e';
    ctx2d.shadowBlur = 8;
    ctx2d.fill();
    ctx2d.restore();
  }

  // Draw Planned Path (A* Waypoints)
  if (activePath.length > 0) {
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(center.cx, center.cy);
    for (const wp of activePath) {
      const c = worldToCanvas(wp.x, wp.y);
      ctx2d.lineTo(c.cx, c.cy);
    }
    ctx2d.strokeStyle = '#22c55e';
    ctx2d.lineWidth = 2.5;
    ctx2d.setLineDash([6, 4]);
    ctx2d.shadowColor = '#22c55e';
    ctx2d.shadowBlur = 6;
    ctx2d.stroke();

    for (let i = 0; i < activePath.length; i++) {
      const c = worldToCanvas(activePath[i].x, activePath[i].y);
      ctx2d.beginPath();
      ctx2d.arc(c.cx, c.cy, i === activePath.length - 1 ? 6 : 4, 0, Math.PI * 2);
      ctx2d.fillStyle = i === activePath.length - 1 ? '#eab308' : '#22c55e';
      ctx2d.fill();
      ctx2d.strokeStyle = '#fff';
      ctx2d.lineWidth = 1.5;
      ctx2d.stroke();
    }
    ctx2d.restore();
  }

  // Draw Robot Hexapod in the Center
  if (S) {
    ctx2d.save();
    ctx2d.translate(center.cx, center.cy);
    ctx2d.rotate(S.pose.heading);

    const hr = 16;
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * 60 - 90) * Math.PI / 180;
      const x = Math.cos(a) * hr;
      const y = -Math.sin(a) * hr;
      if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(14, 165, 233, 0.4)';
    ctx2d.strokeStyle = '#38bdf8';
    ctx2d.lineWidth = 2.5;
    ctx2d.shadowColor = '#0ea5e9';
    ctx2d.shadowBlur = 12;
    ctx2d.fill();
    ctx2d.stroke();

    // 6 Articulated Legs
    for (let i = 0; i < 6; i++) {
      const a = (i * 60 - 90) * Math.PI / 180;
      const x1 = Math.cos(a) * hr;
      const y1 = -Math.sin(a) * hr;
      const x2 = Math.cos(a) * (hr + 12);
      const y2 = -Math.sin(a) * (hr + 12);
      ctx2d.beginPath();
      ctx2d.moveTo(x1, y1); ctx2d.lineTo(x2, y2);
      ctx2d.strokeStyle = '#22c55e';
      ctx2d.lineWidth = 2.2;
      ctx2d.stroke();
    }

    // Directional Pointer Arrow (North / Heading forward)
    ctx2d.beginPath();
    ctx2d.moveTo(0, -hr - 6);
    ctx2d.lineTo(-6, -hr + 4);
    ctx2d.lineTo(6, -hr + 4);
    ctx2d.closePath();
    ctx2d.fillStyle = '#22c55e';
    ctx2d.shadowColor = '#22c55e';
    ctx2d.shadowBlur = 8;
    ctx2d.fill();

    // Center Core Dot
    ctx2d.beginPath();
    ctx2d.arc(0, 0, 4, 0, Math.PI * 2);
    ctx2d.fillStyle = '#f8fafc';
    ctx2d.fill();
    ctx2d.restore();
  }
}

// Click anywhere on the 2D Top-Down Canvas to Move & Avoid Walls
if (canvas2d) {
  canvas2d.addEventListener('click', (e) => {
    const rect = canvas2d.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    const target = canvasToWorld(cx, cy);

    if (!S) return;
    const startX = S.pose.x;
    const startY = S.pose.y;

    const path = planAStarPath(startX, startY, target.wx, target.wy);
    activePath = path;

    console.log('[Pathing] Generated A* Waypoints:', path);

    tx({
      t: 'goto',
      path: path.map(p => ({ x: p.x, y: p.y })),
      queue: e.shiftKey
    });

    if (tooltip2d) {
      tooltip2d.style.display = 'block';
      tooltip2d.style.left = `${cx + 12}px`;
      tooltip2d.style.top = `${cy + 12}px`;
      tooltip2d.textContent = `A* Path → (${Math.round(target.wx)}, ${Math.round(target.wy)})`;
      setTimeout(() => { if (tooltip2d) tooltip2d.style.display = 'none'; }, 2000);
    }
  });

  canvas2d.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (e.deltaY < 0) zoom2d = Math.min(4.0, zoom2d * 1.15);
    else zoom2d = Math.max(0.5, zoom2d / 1.15);
  });
}

// UI Buttons
if ($('zoomInBtn')) $('zoomInBtn').onclick = () => zoom2d = Math.min(4.0, zoom2d * 1.25);
if ($('zoomOutBtn')) $('zoomOutBtn').onclick = () => zoom2d = Math.max(0.5, zoom2d / 1.25);
if ($('btnRecenter')) $('btnRecenter').onclick = () => { centerLock = !centerLock; };
if ($('btnClearMap')) $('btnClearMap').onclick = () => { wallPoints.clear(); activePath = []; };
if ($('estopBtn')) $('estopBtn').onclick = () => { tx({ t: 'stop' }); activePath = []; };

// Walking Style & Method Selectors
let activeGait = 1;
if ($('gaitTripodBtn')) {
  $('gaitTripodBtn').onclick = () => {
    activeGait = 1;
    tx({ t: 'gait', v: 1 });
    $('gaitTripodBtn').classList.add('active');
    if ($('gaitWaveBtn')) $('gaitWaveBtn').classList.remove('active');
    if ($('gaitRoamBtn')) $('gaitRoamBtn').classList.remove('active');
  };
}
if ($('gaitWaveBtn')) {
  $('gaitWaveBtn').onclick = () => {
    activeGait = 2;
    tx({ t: 'gait', v: 2 });
    $('gaitWaveBtn').classList.add('active');
    if ($('gaitTripodBtn')) $('gaitTripodBtn').classList.remove('active');
    if ($('gaitRoamBtn')) $('gaitRoamBtn').classList.remove('active');
  };
}
if ($('gaitRoamBtn')) {
  $('gaitRoamBtn').onclick = () => {
    tx({ t: 'roam', v: 1 });
    $('gaitRoamBtn').classList.toggle('active');
  };
}

// Lighting Controls
if ($('btnLedWhite')) {
  $('btnLedWhite').onclick = () => {
    tx({ t: 'cmd', cmd: 'CMD_LED_MOD', args: [1] });
    tx({ t: 'cmd', cmd: 'CMD_LED', args: [255, 255, 255] });
  };
}
if ($('btnLedCyan')) {
  $('btnLedCyan').onclick = () => {
    tx({ t: 'cmd', cmd: 'CMD_LED_MOD', args: [1] });
    tx({ t: 'cmd', cmd: 'CMD_LED', args: [0, 255, 255] });
  };
}
if ($('btnLedOff')) {
  $('btnLedOff').onclick = () => {
    tx({ t: 'cmd', cmd: 'CMD_LED_MOD', args: [0] });
    tx({ t: 'cmd', cmd: 'CMD_LED', args: [0, 0, 0] });
  };
}
if ($('btnCenterHead')) {
  $('btnCenterHead').onclick = () => {
    tx({ t: 'cmd', cmd: 'CMD_HEAD', args: [0, 90] });
    tx({ t: 'cmd', cmd: 'CMD_HEAD', args: [1, 90] });
  };
}

// Manual D-pad controls
if ($('btnFwd')) $('btnFwd').onclick = () => tx({ t: 'move', gait: activeGait, x: 0, y: 35, speed: 10, angle: 0 });
if ($('btnBack')) $('btnBack').onclick = () => tx({ t: 'move', gait: activeGait, x: 0, y: -35, speed: 10, angle: 0 });
if ($('btnLeft')) $('btnLeft').onclick = () => tx({ t: 'move', gait: activeGait, x: 0, y: 0, speed: 10, angle: -10 });
if ($('btnRight')) $('btnRight').onclick = () => tx({ t: 'move', gait: activeGait, x: 0, y: 0, speed: 10, angle: 10 });
if ($('btnStop')) $('btnStop').onclick = () => tx({ t: 'stop' });

// ============ WebSocket Link ============
let ws = null;
function connectWS() {
  ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws`);
  ws.onmessage = (e) => {
    try {
      const m = JSON.parse(e.data);
      if (m.t === 'state') {
        S = m.s;
        SIM = m.sim;
        syncStateUI();
        if (!S.nav && activePath.length > 0) activePath = [];
      } else if (m.t === 'sonar' && Array.isArray(m.points)) {
        m.points.forEach(p => registerObstacleObservation(p.x, p.y, p.d, p.angle, p.robotX ?? S?.pose?.x, p.robotY ?? S?.pose?.y));
      }
    } catch {}
  };
  ws.onclose = () => setTimeout(connectWS, 1500);
}
const tx = (msg) => ws?.readyState === 1 && ws.send(JSON.stringify(msg));

function syncStateUI() {
  if (!S) return;
  const linkText = $('linkStatusText');
  if (linkText) linkText.textContent = S.link === 'robot' ? 'Robot Live' : 'Sim Mode';

  if ($('battText') && S.battery?.load) $('battText').textContent = `${S.battery.load.toFixed(1)}V`;
  if ($('sonarRange') && S.sonic != null) $('sonarRange').textContent = `${(S.sonic).toFixed(0)} cm`;
  if ($('hudCoords')) {
    const deg = Math.round((S.pose.heading * 180 / Math.PI) % 360);
    $('hudCoords').textContent = `ROBOT: (${Math.round(S.pose.x)}, ${Math.round(S.pose.y)}) · ${deg < 0 ? deg + 360 : deg}°`;
  }
}

// Background poll vision detection
async function pollVisionClassification() {
  try {
    const resp = await fetch('/api/vision/detect', { method: 'POST' });
    if (resp.ok) {
      const data = await resp.json();
      if (Array.isArray(data.detections)) {
        const now = Date.now();
        liveVisionDetections = data.detections.map(det => {
          const isDyn = DYNAMIC_YOLO_CLASSES.has(det.class?.toLowerCase());
          const panAngle = S ? S.head.pan : 90;
          const worldAngle = S ? (S.pose.heading - ((panAngle - 90) * Math.PI) / 180) : 0;
          return { class: det.class, label: det.class, isDynamic: isDyn, worldAngle, timestamp: now };
        });
      }
    }
  } catch {}
}
setInterval(pollVisionClassification, 1200);

// Animation Loop
function loop() {
  requestAnimationFrame(loop);
  render2dRadarCanvas();
}

connectWS();
loop();
