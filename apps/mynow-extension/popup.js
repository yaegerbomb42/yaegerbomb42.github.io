// Ripe Chrome Extension Popup Controller
const API_BASE = "https://ripe-api.yaeger-james42.workers.dev";
// Standard 5-minute anti-abuse cooldown (300,000 ms)
const COOLDOWN_MS = 5 * 60 * 1000;

const elBtnYes = document.getElementById("btnYes");
const elBtnNo = document.getElementById("btnNo");
const elCooldownBanner = document.getElementById("cooldownBanner");
const elCooldownMsg = document.getElementById("cooldownMsg");
const elVerdictBadge = document.getElementById("verdictBadge");
const elPctNum = document.getElementById("pctNum");
const elVerdictDesc = document.getElementById("verdictDesc");
const elHourFilings = document.getElementById("hourFilings");
const elHourBreakdown = document.getElementById("hourBreakdown");
const elDayPct = document.getElementById("dayPct");
const elDayTotal = document.getElementById("dayTotal");
const elLastUpdated = document.getElementById("lastUpdated");
const elSparklineLine = document.getElementById("sparklineLine");
const elSparklineArea = document.getElementById("sparklineArea");

let cooldownTimer = null;

// Check stored cooldown from chrome.storage.local
async function checkCooldown() {
  const data = await chrome.storage.local.get(["mn_last_submit"]);
  const last = Number(data.mn_last_submit || 0);
  const now = Date.now();
  const elapsed = now - last;

  if (elapsed < COOLDOWN_MS) {
    const remainingSec = Math.ceil((COOLDOWN_MS - elapsed) / 1000);
    startCooldown(remainingSec);
  } else {
    clearCooldown();
  }
}

function startCooldown(remainingSec) {
  elBtnYes.disabled = true;
  elBtnNo.disabled = true;
  elCooldownBanner.classList.remove("hidden");

  const updateMsg = (sec) => {
    const min = Math.ceil(sec / 60);
    elCooldownMsg.textContent = `Report recorded. Cooldown: ${min}m (${sec}s remaining)`;
  };

  updateMsg(remainingSec);
  if (cooldownTimer) clearInterval(cooldownTimer);

  let currentSec = remainingSec;
  cooldownTimer = setInterval(() => {
    currentSec--;
    if (currentSec <= 0) {
      clearCooldown();
    } else {
      updateMsg(currentSec);
    }
  }, 1000);
}

function clearCooldown() {
  if (cooldownTimer) clearInterval(cooldownTimer);
  cooldownTimer = null;
  elBtnYes.disabled = false;
  elBtnNo.disabled = false;
  elCooldownBanner.classList.add("hidden");
}

function renderSparkline(buckets) {
  if (!buckets || buckets.length < 2) return;
  const w = 320;
  const h = 60;
  const pad = 4;
  const n = buckets.length;

  const points = buckets.map((b, i) => {
    const x = pad + (i / (n - 1)) * (w - 2 * pad);
    const pct = b.yesPct !== null && b.yesPct !== undefined ? b.yesPct : 50;
    const y = pad + (1 - pct / 100) * (h - 2 * pad);
    return { x, y };
  });

  let linePath = `M${points[0].x.toFixed(1)},${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    linePath += ` L${points[i].x.toFixed(1)},${points[i].y.toFixed(1)}`;
  }

  const areaPath = `${linePath} L${points[points.length - 1].x.toFixed(1)},${h} L${points[0].x.toFixed(1)},${h} Z`;

  elSparklineLine.setAttribute("d", linePath);
  elSparklineArea.setAttribute("d", areaPath);
}

// Variable to track optimistic vote state so background interval doesn't overwrite it immediately
let lastVotedTime = 0;

function applyStats(data, force = false) {
  // If user just voted in the last 15 seconds, don't let background poll overwrite unless force=true
  if (!force && (Date.now() - lastVotedTime < 15000)) {
    return;
  }
  const lh = data.lastHour || { yes: 0, no: 0, total: 0, yesPct: null };
  const totals = data.totals || { yes: 0, no: 0, total: 0, yesPct: null };
  const hourTotal = lh.total || 0;

  let rounded = 50.0;

  if (hourTotal === 0 || lh.yesPct === null || lh.yesPct === undefined) {
    // Zero activity in the past hour: Baseline 50.0%
    rounded = 50.0;
    elPctNum.textContent = "50.0";
    elVerdictBadge.textContent = "MIXED / RIPENING";
    elVerdictBadge.className = "verdict-badge badge-mixed";
    elVerdictDesc.innerHTML = `No filings in past hour. Baseline centered at <strong>50.0%</strong>. Submit a report to update consensus.`;
  } else {
    const activePct = lh.yesPct;
    rounded = Math.round(activePct * 10) / 10;

    // Numerical display
    elPctNum.textContent = rounded.toFixed(1);

    // Verdict Badge & Dynamic Styling
    if (rounded > 55) {
      elVerdictBadge.textContent = "TASKS AVAILABLE";
      elVerdictBadge.className = "verdict-badge badge-yes";
      elVerdictDesc.innerHTML = `<strong>${rounded.toFixed(1)}%</strong> of reports say tasks are available. Green consensus.`;
    } else if (rounded >= 45 && rounded <= 55) {
      elVerdictBadge.textContent = "MIXED / RIPENING";
      elVerdictBadge.className = "verdict-badge badge-mixed";
      elVerdictDesc.innerHTML = `Consensus is split at <strong>${rounded.toFixed(1)}%</strong>. Tasks are flowing intermittently.`;
    } else {
      elVerdictBadge.textContent = "NO TASKS / DRY";
      elVerdictBadge.className = "verdict-badge badge-no";
      elVerdictDesc.innerHTML = `Only <strong>${rounded.toFixed(1)}%</strong> have tasks. Majority report no tasks available right now.`;
    }
  }

  // Grid details
  elHourFilings.textContent = (lh.total || 0).toLocaleString();
  elHourBreakdown.textContent = `${lh.yes || 0} with · ${lh.no || 0} without`;

  const totalPctVal = totals.yesPct !== null && totals.yesPct !== undefined ? totals.yesPct.toFixed(1) : "50.0";
  elDayPct.textContent = `${totalPctVal}%`;
  elDayTotal.textContent = `${(totals.total || 0).toLocaleString()} total reports`;

  // Timestamp
  const d = new Date();
  elLastUpdated.textContent = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;

  // Render 24h mini ribbon chart
  if (data.buckets) {
    renderSparkline(data.buckets);
  }
}

async function fetchStats() {
  try {
    const res = await fetch(`${API_BASE}/api/stats`, { cache: "no-store" });
    if (!res.ok) throw new Error("Stats request failed");
    const data = await res.json();
    applyStats(data);
  } catch (err) {
    elVerdictDesc.textContent = "Unable to connect to live radar. Retrying...";
  }
}

async function submitReport(hasTasks) {
  // Immediately enforce UI disabled & start local cooldown
  elBtnYes.disabled = true;
  elBtnNo.disabled = true;
  const now = Date.now();
  lastVotedTime = now;

  // Persist cooldown immediately so popup closing & reopening retains cooldown state
  await chrome.storage.local.set({ mn_last_submit: now });
  startCooldown(COOLDOWN_MS / 1000);

  // Track current counts from UI for optimistic immediate feedback
  const breakdownText = elHourBreakdown.textContent || "0 with · 0 without";
  const match = breakdownText.match(/(\d+)\s+with\s+·\s+(\d+)\s+without/);
  let currentYes = match ? parseInt(match[1], 10) : 0;
  let currentNo = match ? parseInt(match[2], 10) : 0;

  if (hasTasks) currentYes++;
  else currentNo++;

  const newTotal = currentYes + currentNo;
  const newPct = Math.round((currentYes / newTotal) * 100);

  // Apply running average immediately
  applyStats({
    lastHour: {
      yes: currentYes,
      no: currentNo,
      total: newTotal,
      yesPct: newPct,
    },
    totals: {
      yes: currentYes,
      no: currentNo,
      total: newTotal,
      yesPct: newPct,
    },
  }, true);

  // Send message to swap toolbar mango icon based on running average
  let variant = "default";
  if (newPct > 55) variant = "green";
  else if (newPct < 45) variant = "red";
  chrome.runtime.sendMessage({ action: "setImmediateIcon", variant }).catch(() => {});

  try {
    const res = await fetch(`${API_BASE}/api/report`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ hasTasks }),
    });

    const body = await res.json().catch(() => ({}));

    if (res.status === 429) {
      const wait = body.waitSeconds || 300;
      await chrome.storage.local.set({ mn_last_submit: Date.now() - (COOLDOWN_MS - wait * 1000) });
      startCooldown(wait);
      return;
    }

    if (!res.ok) {
      alert(body.error || "Failed to submit filing.");
      await chrome.storage.local.remove(["mn_last_submit"]);
      clearCooldown();
      return;
    }

    // Refresh telemetry and trigger badge check
    chrome.runtime.sendMessage({ action: "refreshBadge" }).catch(() => {});
  } catch (err) {
    // Fail gracefully while keeping local cooldown
  }
}

elBtnYes.addEventListener("click", () => submitReport(true));
elBtnNo.addEventListener("click", () => submitReport(false));

// Init
checkCooldown();
fetchStats();
// Auto poll every 4 seconds while popup is open
setInterval(fetchStats, 4000);
