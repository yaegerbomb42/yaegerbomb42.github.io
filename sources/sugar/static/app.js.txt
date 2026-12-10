/* ─────────────────────────────────────────────────────────────
   Sugar Tracker · sugar.yaeger.info
   Vanilla JS SPA — login, tracking (search/QR), leaderboard.
   ─────────────────────────────────────────────────────────── */

(() => {
  "use strict";

  const API = "";
const USERS = ["alex", "julie", "jimmy", "christine", "gregg", "tom", "valentina"];
const AVATARS = ["avatar-0", "avatar-1", "avatar-2", "avatar-3", "avatar-4", "avatar-5", "avatar-6"];

  const app = document.getElementById("app");

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  const state = {
    token: localStorage.getItem("sugar_token") || "",
    user: localStorage.getItem("sugar_user") || "",
    lastUser: localStorage.getItem("sugar_last_user") || "",
    tab: "track",
    me: null,
    leaderboard: null,
    weekOffset: 0,          // 0 = current week (Mon–Sun); 1 = last week; …
    weekData: null,         // /api/weeks/{week_start} payload
    weeksList: null,        // string[] of week_start dates, newest first
    pendingQuery: "",
    matches: [],
    autofillOpen: false,
    isEstimating: false,
    qrScanner: null,
    qrActive: false,
  };

  const CAT_EMOJI = { drink: "🥤", food: "🍔", sweet: "🍬", fruit: "🍎", cereal: "🥣", dessert: "🍰" };
  const catEmoji = (c) => CAT_EMOJI[c] || "🍽️";
  const fmt = (n) => { const x = Number(n || 0); return Number.isInteger(x) ? String(x) : x.toFixed(1); };
  const sugarClass = (g) => { g = Number(g) || 0; return g === 0 ? "low" : g < 15 ? "low" : g < 30 ? "med" : "high"; };
  const avatarFor = (idx) => AVATARS[((idx % AVATARS.length) + AVATARS.length) % AVATARS.length];
  const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : "");
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

  // ── Nutrient metric config (fallback limit defaults) ────
  const LIMITS = { sugar: 50, protein: 50, calories: 2000, caffeine: 400 };
  const METRICS = [
    { k: "sugar",    label: "Sugar",    emoji: "🩸", unit: "g",   color: "#fb7185", dir: "limit",  today: (m) => m.today_total,    t: (t) => t.sugar_limit_g },
    { k: "protein",  label: "Protein",  emoji: "💪", unit: "g",   color: "#fbbf24", dir: "goal",   today: (m) => m.today_protein,  t: (t) => t.protein_g },
    { k: "calories", label: "Calories", emoji: "🔥", unit: "kcal",color: "#60a5fa", dir: "goal",   today: (m) => m.today_calories, t: (t) => t.calories_kcal },
    { k: "caffeine", label: "Caffeine", emoji: "⚡", unit: "mg",  color: "#a78bfa", dir: "limit",  today: (m) => m.today_caffeine, t: (t) => t.caffeine_mg },
  ];
  const num = (v) => { const x = Number(v); return isNaN(x) ? 0 : x; };
  const targetFor = (metricKey, targetsArg) => {
    const src = targetsArg || (state.me && state.me.targets) || {};
    const m = METRICS.find((x) => x.k === metricKey);
    return num(m.t(src)) || LIMITS[metricKey];
  };
  const limitTone = (dir, ratio) => (dir === "goal" ? "" : ratio < 0.6 ? "good" : ratio <= 1 ? "warn" : "over");
  const nutrientLine = (obj) => {
    const p = num(obj.protein_g ?? obj.protein_grams), c = num(obj.calories_kcal), cf = num(obj.caffeine_mg);
    const parts = [];
    if (p > 0) parts.push(`${fmt(p)}g p`);
    if (c > 0) parts.push(`${fmt(c)} kcal`);
    if (cf > 0) parts.push(`${fmt(cf)}mg`);
    return parts.join(" · ");
  };

  // ── API helper ─────────────────────────────────────────────
  async function api(path, opts = {}) {
    const headers = { ...(opts.headers || {}) };
    if (state.token) headers["Authorization"] = `Bearer ${state.token}`;
    if (opts.body !== undefined) headers["Content-Type"] = "application/json";
    const res = await fetch(API + path, {
      ...opts,
      headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
    });
    if (res.status === 401 && path !== "/api/login") {
      logout();
      throw new Error("Session expired — please log in again");
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || data.message || `HTTP ${res.status}`);
    return data;
  }

  // ── Toast ──────────────────────────────────────────────────
  let toastTimer = null;
  function toast(msg, isError = false) {
    if (toastTimer) clearTimeout(toastTimer);
    let t = document.querySelector(".toast");
    if (!t) { t = el("div", "toast"); document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.toggle("error", !!isError);
    requestAnimationFrame(() => t.classList.add("show"));
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // ── User picker ────────────────────────────────────────────
  // New / unrecognized devices always land here — never auto-log a default
  // user. The pick is remembered in localStorage so the device keeps logging
  // for the same person until they explicitly switch.

  function renderUserPicker() {
    app.innerHTML = `
      <div class="picker-wrap">
        <div class="picker-card">
          <div class="picker-logo">🍬</div>
          <h1>Who's on this device?</h1>
          <p class="picker-sub">This device will remember your pick until you switch.</p>
          <div class="picker-grid">
            ${USERS.map((u) => `
              <button class="picker-btn" data-user="${u}">
                <span class="picker-avatar ${avatarFor(USERS.indexOf(u))}">${esc(u[0]).toUpperCase()}</span>
                <span class="picker-name">${esc(cap(u))}</span>
                ${u === state.lastUser ? '<span class="picker-last">last on this device</span>' : ""}
              </button>`).join("")}
          </div>
        </div>
      </div>`;
    app.querySelectorAll(".picker-btn").forEach((b) =>
      b.addEventListener("click", () => login(b.dataset.user, { silent: true }))
    );
  }

  async function login(name, opts = {}) {
    try {
      const data = await api("/api/login", { method: "POST", body: { name } });
      state.token = data.token;
      state.user = data.user;
      state.lastUser = data.user;
      localStorage.setItem("sugar_token", data.token);
      localStorage.setItem("sugar_user", data.user);
      localStorage.setItem("sugar_last_user", data.user);
      if (!opts.silent) toast(`Now logging for: ${cap(data.user)}`);
      await loadInitial();
      renderApp();
    } catch (e) {
      toast(e.message, true);
      renderUserPicker();
    }
  }

  function logout() {
    if (state.token) api("/api/logout", { method: "POST" }).catch(() => {});
    state.token = "";
    state.user = "";
    state.me = null;
    state.leaderboard = null;
    localStorage.removeItem("sugar_token");
    localStorage.removeItem("sugar_user");
    renderUserPicker(); // back to explicit pick — never fall back to a default user
  }

  // ── Data loading ───────────────────────────────────────────
  async function loadInitial() {
    const [me, lb, wl] = await Promise.all([
      api("/api/me").catch(() => ({ user: state.user, today_total: 0, all_time_total: 0, entries: [] })),
      api("/api/leaderboard").catch(() => ({ active: [], inactive: [], me: state.user })),
      api("/api/weeks/list").catch(() => ({ weeks: [] })),
    ]);
    state.me = me;
    state.leaderboard = lb;
    state.weeksList = wl.weeks || [];
    await loadWeek(state.weekOffset);
  }

  async function loadWeek(offset) {
    const weeks = state.weeksList || [];
    if (!weeks.length) {
      // No entries yet — still show the current week label, strip disabled.
      const m = new Date();
      m.setDate(m.getDate() - ((m.getDay() + 6) % 7));
      state.weekData = {
        week_start: m.toISOString().slice(0, 10),
        week_end: new Date(m.getTime() + 6 * 864e5).toISOString().slice(0, 10),
        today: new Date().toISOString().slice(0, 10),
        is_current: true, complete: false, winner: null, users: [], targets: {},
      };
      state.weekOffset = 0;
      return;
    }
    state.weekOffset = clamp(offset, 0, weeks.length - 1);
    const ws = weeks[state.weekOffset];
    try {
      state.weekData = await api(`/api/weeks/${ws}`);
    } catch (e) {
      state.weekData = null;
      toast(e.message || "Could not load week", true);
    }
  }

  // ── Main app shell ─────────────────────────────────────────
  function renderApp() {
    const me = state.me || { user: state.user, today_total: 0, all_time_total: 0, entries: [] };
    const uIdx = USERS.indexOf(me.user.toLowerCase());
    const uname = me.user || state.user;

    app.innerHTML = `
      <div class="topbar">
        <div class="brand">
          <span class="brand-emoji">🍬</span>
          <span class="brand-name">Sugar Tracker<small>yaeger.info</small></span>
        </div>
        <div class="user-chip">
          <span class="chip-avatar ${avatarFor(uIdx)}">${esc(uname[0] || "?").toUpperCase()}</span>
          <span class="chip-name">${esc(cap(uname))}</span>
          <button class="logout-btn" id="logout-btn" title="Switch user">⇄</button>
        </div>
      </div>

      <div id="view"></div>
    `;

    document.getElementById("logout-btn").addEventListener("click", logout);
    document.removeEventListener("click", onDocClick);
    document.addEventListener("click", onDocClick);

    renderTrack();
    maybeOnboard();

    // Dismiss onboarding banner
    const obDismiss = document.getElementById("ob-dismiss");
    if (obDismiss) {
      obDismiss.addEventListener("click", () => {
        localStorage.setItem("sugar_onboarding_seen", "1");
        document.getElementById("onboarding-banner").remove();
      });
    }
  }

  // ── Nutrient summary rings (donut progress) ──────────────
  function onboardingBanner() {
    if (localStorage.getItem("sugar_onboarding_seen")) return "";
    return `
      <div class="onboarding-banner" id="onboarding-banner">
        <div class="ob-content">
          <strong>Welcome!</strong>
          <p>Type a food name below and use <b>+ Add</b> (or press Enter) to log your sugar. The AI will try to auto-estimate if it's a new food — <b>just type what you ate.</b></p>
          <p>Click any family row to switch who you're logging for. <b>The highlighted banner at the top shows the active user.</b> This device remembers your pick.</p>
          <button class="btn btn-ghost ob-dismiss" id="ob-dismiss">Got it ✕</button>
        </div>
      </div>`;
  }
  function summaryRows() {
    const me0 = state.me || { today_total: 0, today_protein: 0, today_calories: 0, today_caffeine: 0 };
    return METRICS.map((m) => {
      const value = num(m.today(me0));
      const target = targetFor(m.k);
      return { ...m, value, target, ratio: target ? value / target : 0 };
    });
  }

  function ringTile(s) {
    const tone = limitTone(s.dir, s.ratio);
    const isOver = s.dir === "limit" && s.ratio > 1;
    const r = 33, c = 2 * Math.PI * r;
    const fill = clamp(s.ratio, 0, 1) * c;
    const center = isOver ? `+${fmt(s.value - s.target)}` : `${Math.round(s.ratio * 100)}%`;
    return `
      <div class="ring-tile ${tone}${isOver ? " over" : ""}">
        <div class="ring-emoji">${s.emoji}</div>
        <svg viewBox="0 0 76 76" aria-hidden="true">
          <circle class="rbg" cx="38" cy="38" r="${r}" />
          <circle class="rfil" cx="38" cy="38" r="${r}" stroke="${s.color}" stroke-dasharray="${fill.toFixed(2)} ${(c - fill).toFixed(2)}" />
        </svg>
        <div class="ring-center" style="color:${s.color}">${center}</div>
        <div class="ring-label">${s.label}${isOver ? `<span class="over-tag">over</span>` : ""}</div>
        <div class="ring-val">${fmt(s.value)}/${fmt(s.target)} ${s.unit}</div>
        <div class="nbar"><i style="width:${Math.round(clamp(s.ratio, 0, 1) * 100)}%;background:${s.color}"></i></div>
      </div>`;
  }

  // ── Track view ─────────────────────────────────────────────
  function renderTrack() {
    const me = state.me || { user: state.user, today_total: 0, all_time_total: 0, entries: [] };
    const entries = me.entries || [];

    document.getElementById("view").innerHTML = `
      ${onboardingBanner()}

      <div class="active-banner ${avatarFor(USERS.indexOf(me.user))}">
        <span class="ab-avatar">${esc((me.user || "?")[0]).toUpperCase()}</span>
        <div class="ab-text">
          <div class="ab-label">Logging as</div>
          <div class="ab-name">${esc(cap(me.user))}</div>
        </div>
        <button class="ab-switch" id="ab-switch" title="Switch user">⇄ switch</button>
      </div>

      <section class="card week-card">
        <div class="week-card-head">
          <h2>👥 Family · weekly sugar</h2>
          ${weekStrip()}
        </div>
        ${state.weekOffset === 0
          ? `<p class="section-hint">Click any row to start logging entries for that person.</p>
             ${currentWeekBanner()}
             ${familyRanking()}`
          : weekArchive()}
      </section>

      <section class="card summary-card">
        <div class="summary-head">
          <h2>Today · ${esc(me.user)}</h2>
          <button class="btn btn-ghost" id="targets-btn" title="Edit daily targets">⚙ Targets</button>
        </div>
        <div class="rings-grid">
          ${summaryRows().map(ringTile).join("")}
        </div>
        <p class="summary-caption">natural sugars not counted; added sugar only · ${entries.length} item${entries.length === 1 ? "" : "s"} logged</p>
      </section>

      <section class="card">
        <h2>🍩 Add food or drink for ${esc(cap(me.user))}</h2>
        <div class="search-shell">
          <div class="search-row">
            <input class="search-input" id="q" placeholder="Type a food name, then press Enter or click + Add…" autocomplete="off" />
            <button class="btn btn-scan ${state.qrActive ? "on" : ""}" id="scan-btn" title="Scan QR code">⊞</button>
            <button class="btn btn-primary" id="add-btn">+ Add</button>
          </div>
          <div class="autofill hidden" id="autofill"></div>
        </div>
        <div id="scanner-wrap" class="scanner-wrap hidden"></div>
        <div class="estimate-copy hidden" id="estimate-copy"></div>
      </section>

      <section class="card">
        <h2>📅 All entries · ${esc(me.user)}</h2>
        <ul class="entry-list" id="entry-list">
          ${
            entries.length
              ? entries.map(entryHTML).join("")
              : `<li class="entry-item"><div class="empty-state" style="width:100%"><span class="big">🌱</span>Nothing logged today — add your first item above</div></li>`
          }
        </ul>
      </section>
    `;

    document.getElementById("targets-btn").addEventListener("click", () => openTargetsModal(state.user));
    document.getElementById("ab-switch").addEventListener("click", renderUserPicker);
    const wPrev = document.getElementById("week-prev");
    const wNext = document.getElementById("week-next");
    const wCur = document.getElementById("week-current");
    if (wPrev) wPrev.addEventListener("click", async () => { await loadWeek(state.weekOffset + 1); renderTrack(); });
    if (wNext) wNext.addEventListener("click", async () => { await loadWeek(state.weekOffset - 1); renderTrack(); });
    if (wCur) wCur.addEventListener("click", async () => { await loadWeek(0); renderTrack(); });

    const qInput = document.getElementById("q");
    qInput.value = state.pendingQuery;
    qInput.addEventListener("input", () => onQueryInput(qInput.value));
    qInput.addEventListener("keydown", (e) => onQueryKeydown(e, qInput.value));
    document.getElementById("add-btn").addEventListener("click", () => onAdd(qInput.value));
    document.getElementById("scan-btn").addEventListener("click", toggleScanner);
    document.querySelectorAll(".rank-row").forEach((r) =>
      r.addEventListener("click", () => {
        const clickedUser = r.dataset.user;
        if (clickedUser === state.user) {
          openTargetsModal(clickedUser); // already active — edit targets
        } else if (window.confirm(`Switch to logging as ${cap(clickedUser)} on this device?`)) {
          login(clickedUser);
        }
      })
    );
    document.querySelectorAll(".rank-targets").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.stopPropagation(); // don't also trigger row click
        openTargetsModal(btn.dataset.targets);
      })
    );
    setupEntryDeletes();
    qInput.focus();
    if (state.pendingQuery) renderAutofill(state.pendingQuery);
  }

  const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const weekLabel = (ws, we) => {
    const s = new Date(ws + "T00:00:00"), e = new Date(we + "T00:00:00");
    const mo = (d) => d.toLocaleString(undefined, { month: "short" });
    return `${mo(s)} ${s.getDate()} – ${mo(e)} ${e.getDate()}`;
  };

  function weekStrip() {
    const weeks = state.weeksList || [];
    const wd = state.weekData;
    const canPrev = state.weekOffset < weeks.length - 1;
    const canNext = state.weekOffset > 0;
    const cur = wd
      ? `<span class="week-strip-label">${state.weekOffset === 0 ? "This week" : weekLabel(wd.week_start, wd.week_end)}${state.weekOffset > 0 ? ` · Wk ${weeks.length - state.weekOffset}` : ""}</span>`
      : `<span class="week-strip-label">…</span>`;
    return `
      <div class="week-strip">
        <button class="week-nav" id="week-prev" ${canPrev ? "" : "disabled"} title="Older week">←</button>
        ${cur}
        <button class="week-nav" id="week-next" ${canNext ? "" : "disabled"} title="Newer week">→</button>
        ${state.weekOffset > 0 ? `<button class="week-nav week-jump" id="week-current" title="Jump to current week">Today</button>` : ""}
      </div>`;
  }

  function currentWeekBanner() {
    const wd = state.weekData;
    if (!wd || !wd.users) return "";
    const lead = wd.users.find((u) => u.days_logged > 0);
    if (!lead) return "";
    return `<div class="week-banner live">🏆 Currently leading: <strong>${esc(cap(lead.name))}</strong> · ${fmt(lead.total)}g so far</div>`;
  }

  function weekArchive() {
    const wd = state.weekData;
    if (!wd || !wd.users) return `<div class="empty-state"><span class="big">📦</span>No data for this week</div>`;
    const tmap = wd.targets || {};
    const today = wd.today;
    const banner = wd.complete
      ? (wd.winner
          ? `<div class="week-banner winner">🏆 Winner: <strong>${esc(cap(wd.winner.name))}</strong> · ${fmt(wd.winner.total)}g sugar over ${wd.winner.days_logged} logged day${wd.winner.days_logged === 1 ? "" : "s"}</div>`
          : `<div class="week-banner none">No entries logged this week — no winner</div>`)
      : currentWeekBanner();
    const head = `<div class="warc-row warc-head">
        <span class="warc-name"></span>
        ${wd.dates.map((d, i) => `<span class="warc-day ${d === today ? "today" : ""}">${DOW[i]}<small>${d.slice(8)}</small></span>`).join("")}
        <span class="warc-total">Total</span>
      </div>`;
    const rows = wd.users.map((u, ri) => {
      const uIdx = USERS.indexOf(u.name);
      const tgt = (tmap[u.name] && num(tmap[u.name].sugar_limit_g)) || LIMITS.sugar;
      const isWinnerRow = wd.winner && wd.winner.name === u.name;
      const cells = wd.dates.map((d, i) => {
        const v = num(u.days[i]);
        const future = d > today;
        const ratio = v / tgt;
        const tone = v === 0 ? "" : ratio < 0.6 ? "good" : ratio <= 1 ? "warn" : "over";
        return `<span class="warc-cell ${tone} ${future ? "future" : ""}">${future ? "·" : fmt(v)}</span>`;
      }).join("");
      return `<div class="warc-row ${isWinnerRow ? "winner-row" : ""}">
        <span class="warc-name">
          <span class="rank-avatar ${avatarFor(uIdx)}">${esc(u.name[0] || "?").toUpperCase()}</span>
          ${esc(cap(u.name))}${isWinnerRow ? ' <span class="warc-crown">🏆</span>' : ""}
        </span>
        ${cells}
        <span class="warc-total ${u.days_logged ? "" : "none"}">${u.days_logged ? fmt(u.total) + "g" : "—"}</span>
      </div>`;
    }).join("");
    return `${banner}<div class="warc">${head}${rows}</div>`;
  }

  function familyRanking() {
    const lb = state.leaderboard || {};
    const act = lb.active || [];
    const tmap = lb.targets || {};
    const activeUser = state.user;
    const inactive = lb.inactive || [];

    // Merge active + inactive, sorted: active by rank (least sugar first), inactive alphabetically
    const all = [
      ...act,
      ...inactive.map((n) => ({ name: n, rank: "-", day_sugar: 0, week_sugar: 0, entry_count: 0, day_entries: 0, is_me: false })),
    ];

    return `
      <div class="ranking-list">
        ${all.map((a) => {
          const isMe = a.name === activeUser;
          const tgt = (tmap[a.name] && num(tmap[a.name].sugar_limit_g)) || LIMITS.sugar;
          const dayVal = num(a.day_sugar || 0), weekVal = num(a.week_sugar || 0);
          const dayRatio = dayVal / tgt, weekRatio = weekVal / (tgt * 7);
          const medal = (a.rank >= 1 && a.rank <= 3 ? ["🥇","🥈","🥉"][a.rank - 1] : "");
          const uIdx = USERS.indexOf(a.name);
          const hasEntries = dayVal > 0 || weekVal > 0 || a.entry_count > 0;
          return `
            <div class="rank-row ${isMe ? "active-user" : ""} ${!hasEntries ? "inactive" : ""}" data-user="${a.name}" title="Click to log entries for ${esc(cap(a.name))}">
              <span class="rank-pos">${medal || a.rank}</span>
              <button class="rank-targets" data-targets="${a.name}" title="Edit ${esc(cap(a.name))}'s targets" aria-label="Edit ${esc(cap(a.name))}'s targets">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.14.31.22.65.22 1v.09c0 .66.39 1.26 1 1.51h.09a2 2 0 1 1 0 4h-.09c-.61.25-1.07.81-1.22 1.4z"/></svg>
              </button>
              <span class="rank-avatar ${avatarFor(uIdx)}">${esc(a.name[0] || "?").toUpperCase()}</span>
              <div class="rank-name-col">
                <span class="rank-name">${esc(cap(a.name))}${isMe ? ' <span class="active-badge">⚡ active</span>' : ""}</span>
              </div>
              <div class="rank-bars">
                <div class="rank-bar-wrap">
                  <div class="rank-bar-label">today</div>
                  <div class="rank-bar-track">
                    <div class="rank-bar-fill" style="width:${Math.round(clamp(dayRatio, 0, 1) * 100)}%"></div>
                    <div class="rank-bar-thresh" style="left:${Math.round(clamp(1, 0, 1) * 100)}%"></div>
                  </div>
                  <div class="rank-bar-val">${fmt(dayVal)}/${fmt(tgt)}g sugar</div>
                </div>
                <div class="rank-bar-wrap">
                  <div class="rank-bar-label">week</div>
                  <div class="rank-bar-track">
                    <div class="rank-bar-fill" style="width:${Math.round(clamp(weekRatio, 0, 1) * 100)}%"></div>
                    <div class="rank-bar-thresh" style="left:100%"></div>
                  </div>
                  <div class="rank-bar-val">${fmt(weekVal)}/${fmt(tgt * 7)}g sugar</div>
                </div>
              </div>
            </div>`;
        }).join("")}
      </div>`;
  }

  function entryHTML(e) {
    const nutr = nutrientLine(e);
    return `
      <li class="entry-item" data-entry="${e.id}" data-food="${esc(e.food_item)}" data-sugar="${e.sugar_grams}" data-serving="${esc(e.serving || "")}"
          data-protein="${e.protein_grams ?? 0}" data-calories="${e.calories_kcal ?? 0}" data-caffeine="${e.caffeine_mg ?? 0}">
        <span class="entry-emoji">${catEmoji(e.category)}</span>
        <div class="entry-main">
          <div class="entry-name">${esc(e.food_item)}</div>
          <div class="entry-sub">${e.serving ? esc(e.serving) : ""}${e.source ? ` · ${esc(e.source)}` : ""}</div>
          ${nutr ? `<div class="entry-nutrients">${nutr}</div>` : ""}
        </div>
        <span class="entry-sugar sugar-badge-${sugarClass(e.sugar_grams)}">+${fmt(e.sugar_grams)}g sugar</span>
        <button class="entry-edit" data-edit="${e.id}" title="Edit">✏️</button>
        <button class="entry-del" data-del="${e.id}" title="Delete">🗑</button>
      </li>`;
  }

  function entryEditHTML(li) {
    const { food, sugar, serving, protein, calories, caffeine } = li.dataset;
    li.classList.add("editing");
    li.innerHTML = `
      <div class="entry-edit-form">
        <input class="ee-food" type="text" value="${food}" placeholder="Food item" />
        <div class="ee-row">
          <input class="ee-sugar" type="number" min="0" max="500" step="0.1" value="${sugar}" placeholder="sugar g" />
          <span class="ee-unit">g</span>
          <input class="ee-serving" type="text" value="${serving}" placeholder="serving (e.g. 1 can)" />
        </div>
        <div class="ee-row ee-nutrients">
          <input class="ee-protein" type="number" min="0" max="500" step="0.1" value="${protein || 0}" placeholder="protein g" />
          <input class="ee-calories" type="number" min="0" max="5000" step="1" value="${calories || 0}" placeholder="kcal" />
          <input class="ee-caffeine" type="number" min="0" max="1000" step="1" value="${caffeine || 0}" placeholder="mg caf" />
        </div>
        <div class="ee-actions">
          <button class="btn btn-primary ee-save">Save</button>
          <button class="btn btn-ghost ee-cancel">Cancel</button>
        </div>
      </div>`;
    li.querySelector(".ee-save").addEventListener("click", () => saveEdit(li));
    li.querySelector(".ee-cancel").addEventListener("click", () => refreshAll());
    li.querySelectorAll("input").forEach((inp) =>
      inp.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") saveEdit(li);
        if (ev.key === "Escape") refreshAll();
      })
    );
    li.querySelector(".ee-food").focus();
  }

  async function saveEdit(li) {
    const id = li.dataset.entry;
    const food = li.querySelector(".ee-food").value.trim();
    const sugar = parseFloat(li.querySelector(".ee-sugar").value);
    const serving = li.querySelector(".ee-serving").value.trim();
    const protein = parseFloat(li.querySelector(".ee-protein").value) || 0;
    const calories = parseFloat(li.querySelector(".ee-calories").value) || 0;
    const caffeine = parseFloat(li.querySelector(".ee-caffeine").value) || 0;
    if (!food) { toast("Food name required", true); return; }
    if (isNaN(sugar) || sugar < 0) { toast("Sugar grams must be ≥ 0", true); return; }
    if (protein < 0 || calories < 0 || caffeine < 0) { toast("Nutrient values must be ≥ 0", true); return; }
    try {
      await api("/api/entries/" + id, {
        method: "PATCH",
        body: {
          food_item: food, sugar_grams: sugar, serving: serving || null,
          protein_grams: protein, calories_kcal: calories, caffeine_mg: caffeine,
        },
      });
      toast("Updated ✓");
      await refreshAll();
    } catch (e) { toast(e.message, true); }
  }

  function setupEntryDeletes() {
    app.querySelectorAll(".entry-del").forEach((b) =>
      b.addEventListener("click", async () => {
        const li = b.closest(".entry-item");
        if (li) li.style.opacity = "0.4"; // optimistic feedback
        try {
          await api("/api/entries/" + b.dataset.del, { method: "DELETE" });
          toast("Entry removed 🗑");
          if (li) li.remove(); // remove from DOM immediately
          await refreshAll();
        } catch (e) { toast(e.message, true); if (li) li.style.opacity = "1"; }
      })
    );
    app.querySelectorAll(".entry-edit").forEach((b) =>
      b.addEventListener("click", () => {
        const li = b.closest(".entry-item");
        if (li) entryEditHTML(li);
      })
    );
  }

  async function refreshAll() {
    try {
      const [me, lb, wl] = await Promise.all([
        api("/api/me"),
        api("/api/leaderboard"),
        api("/api/weeks/list").catch(() => ({ weeks: state.weeksList || [] })),
      ]);
      state.me = me;
      state.leaderboard = lb;
      state.weeksList = wl.weeks || [];
      await loadWeek(state.weekOffset);
      renderTrack();
    } catch (e) {
      toast(e.message, true);
    }
  }

// ── Autofill search ────────────────────────────────────────
  let searchTimeout = null;

  function onQueryInput(value) {
    state.pendingQuery = value;
    if (searchTimeout) clearTimeout(searchTimeout);
    if (!value.trim()) {
      hideAutofill();
      return;
    }
    searchTimeout = setTimeout(() => renderAutofill(value), 180);
  }

  function renderAutofill(query) {
    const box = document.getElementById("autofill");
    if (!box) return;
    if (!query.trim()) { hideAutofill(); return; }
    // AI-on-demand: just the "Add with AI" row — no background LLM calls.
    box.innerHTML = customRowHTML(query);
    box.classList.remove("hidden");
    state.autofillOpen = true;
    bindCustomRow(box);
  }

  function customRowHTML(query) {
    const q = query.trim();
    return `
      <div class="autofill-item autofill-custom" data-custom="1">
        <div>
          <div class="f-name">✨ Add “${esc(q)}” with AI</div>
          <div class="f-meta"><span class="f-cat">custom · AI estimates nutrients</span></div>
        </div>
        <span class="autofill-custom-chip">AI</span>
      </div>`;
  }

  function bindCustomRow(box) {
    const row = box.querySelector(".autofill-custom");
    if (row) row.addEventListener("click", (e) => {
      e.stopPropagation();
      const input = document.getElementById("q");
      const text = ((input && input.value) || "").trim();
      if (!text) { toast("Type a food or drink first", true); return; }
      hideAutofill();
      onAdd(text, undefined, true);
    });
  }

  function hideAutofill() {
    const box = document.getElementById("autofill");
    if (box) box.classList.add("hidden");
    state.autofillOpen = false;
  }

  function onQueryKeydown(ev, value) {
    if (ev.key === "Enter") {
      ev.preventDefault();
      hideAutofill();
      onAdd(value); // free-text: process with AI
    } else if (ev.key === "Escape") {
      hideAutofill();
    }
  }

  function onDocClick(ev) {
    if (!ev.target.closest(".search-shell")) hideAutofill();
  }

  // ── Add flow (with AI estimate) ───────────────────────────
  async function onAdd(rawName, suggestion, forceLLM = false) {
    const name = (rawName || "").trim();
    if (!name) { toast("Type a food or drink name first", true); return; }
    const addBtn = document.getElementById("add-btn");
    const copy = document.getElementById("estimate-copy");
    addBtn.disabled = true;

    copy.innerHTML = "";
    copy.classList.remove("hidden");

    const spin = el("span", "spinner");
    copy.appendChild(spin);
    copy.appendChild(document.createTextNode(" Asking AI for an estimate…"));

    const payload = { food_item: name };
    if (suggestion && suggestion.sugar_grams !== undefined) {
      payload.sugar_grams = suggestion.sugar_grams;
      payload.protein_grams = suggestion.protein_grams ?? suggestion.protein ?? 0;
      payload.calories_kcal = suggestion.calories_kcal ?? suggestion.calories ?? 0;
      payload.caffeine_mg = suggestion.caffeine_mg ?? suggestion.caffeine ?? 0;
    }
    if (suggestion && suggestion.serving) payload.serving = suggestion.serving;
    if (suggestion && suggestion.category) payload.category = suggestion.category;
    if (forceLLM) payload.source = "llm";
    if (copy.querySelector(".estimate-tag")) copy.querySelector(".estimate-tag").remove();

    try {
      const res = await api("/api/entries", { method: "POST", body: payload });
      copy.innerHTML = "";
      const nutr = nutrientLine(res);
      if (res.sugar_grams > 0) {
        copy.textContent = `✅ ${res.food_item} · +${fmt(res.sugar_grams)}g sugar${nutr ? " · " + nutr : ""} (${res.source || "manual"})`;
      } else {
        copy.textContent = `✅ ${res.food_item} · 0g sugar — nice!${nutr ? " · " + nutr : ""} (${res.source || "manual"})`;
      }
      toast(`Logged +${fmt(res.sugar_grams)}g ${res.food_item}`);
      state.pendingQuery = "";
      state.matches = [];
      hideAutofill();
      await refreshAll();
      setTimeout(() => copy.classList.add("hidden"), 3500);
    } catch (e) {
      copy.classList.add("hidden");
      toast(e.message, true);
    } finally {
      addBtn.disabled = false;
    }
  }
// ── QR scanning ────────────────────────────────────────────
  async function toggleScanner() {
    if (state.qrActive) {
      stopScanner();
      renderApp();
      return;
    }
    const wrap = document.getElementById("scanner-wrap");
    const btn = document.getElementById("scan-btn");
    if (!wrap) return;
    wrap.innerHTML = "";
    wrap.classList.remove("hidden");

    const frame = el("div", "scanner-frame");
    frame.id = "qr-reader";
    frame.textContent = "Initializing camera…";
    const stopBtn = el("button", "btn btn-ghost scanner-stop", "✕ Stop scanning");
    stopBtn.addEventListener("click", stopScanner);
    wrap.appendChild(frame);
    wrap.appendChild(stopBtn);

    if (typeof Html5Qrcode === "undefined") {
      frame.textContent = "QR scanner library failed to load — check the CDN link.";
      return;
    }

    const qr = new Html5Qrcode("qr-reader");
    state.qrScanner = qr;
    state.qrActive = true;
    if (btn) btn.classList.add("on");
    btn.textContent = "✕";

    try {
      await qr.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 240, height: 240 } },
        (decoded) => onQrDecoded(decoded, qr),
        () => {}
      );
    } catch (err) {
      frame.textContent = "Could not start camera: " + (err.message || err);
      state.qrActive = false;
      state.qrScanner = null;
      if (btn) { btn.classList.remove("on"); btn.textContent = "⊞"; }
    }
  }

  function stopScanner() {
    if (state.qrScanner) {
      try { state.qrScanner.stop().then(() => state.qrScanner.clear()).catch(() => {}); } catch (e) { /* noop */ }
      state.qrScanner = null;
    }
    state.qrActive = false;
    const wrap = document.getElementById("scanner-wrap");
    if (wrap) { wrap.innerHTML = ""; wrap.classList.add("hidden"); }
    const btn = document.getElementById("scan-btn");
    if (btn) { btn.classList.remove("on"); btn.textContent = "⊞"; }
  }

  async function onQrDecoded(decodedData, qr) {
    stopScanner();
    // Support plain food names, URLs like https://food.example/can?name=Coca-Cola, etc.
    let name = decodedData;
    try {
      const u = new URL(decodedData);
      name = u.searchParams.get("name") || u.searchParams.get("q") || u.searchParams.get("item")
        || decodeURIComponent(u.pathname.split("/").filter(Boolean).pop() || decodedData);
    } catch (e) { /* not a URL — use raw text */ }
    name = decodeURIComponent(String(name)).trim();
    if (!name) { toast("Could not read food name from QR", true); return; }

    toast(`Scanned: ${name} — auto-adding…`);
    renderApp();
    const qInput = document.getElementById("q");
    if (qInput) {
      qInput.value = name;
      state.pendingQuery = name;
    }
    await onAdd(name);
    if (qInput) qInput.focus();
  }

  // ── Leaderboard view ──────────────────────────────────────
  // ── Leaderboard charts (SVG, no library) ──────────────────
  // ── Onboarding / targets editor modal ─────────────────────
  function calcTargetsJS(o) {
    const t = { ...LIMITS };
    t.sugar = LIMITS.sugar; t.protein = LIMITS.protein; t.calories = LIMITS.calories; t.caffeine = LIMITS.caffeine;
    const sex = (o.sex || "other").toLowerCase();
    const ACTIVITY = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9 };
    const factor = ACTIVITY[(o.activity || "moderate").toLowerCase()] || 1.55;
    const goal = (o.goal || "maintain").toLowerCase();
    const age = num(o.age), w = num(o.weight_kg), h = num(o.height_cm);
    if (w) t.protein = Math.round(Math.max(w * ({ lose: 1.0, maintain: 0.9, gain: 1.6 }[goal] || 0.9), 30) * 10) / 10;
    if (age && w && h) {
      const base = 10 * w + 6.25 * h - 5 * age;
      const bmr = base + (sex === "male" ? 5 : sex === "female" ? -161 : -78);
      const tdee = bmr * factor;
      t.calories = Math.round(Math.max(tdee + ({ lose: -450, maintain: 0, gain: 300 }[goal] || 0), sex === "female" ? 1200 : 1500));
      t.sugar = Math.round(Math.max(t.calories * 0.05 / 4, 25) * 10) / 10;
    }
    if (age && age < 18 && w) t.caffeine = Math.round(Math.min(w * 3.0, LIMITS.caffeine));
    return { sugar_limit_g: t.sugar, protein_g: t.protein, calories_kcal: t.calories, caffeine_mg: t.caffeine };
  }

  function maybeOnboard() {
    if (state.me && state.me.onboarded === false && !sessionStorage.getItem("targets_skipped")) {
      openTargetsModal(state.user);
    }
  }

  async function openTargetsModal(targetUser) {
    closeTargetsModal();
    targetUser = targetUser || state.user;
    let pf = null, tgt = { sugar_limit_g: LIMITS.sugar, protein_g: LIMITS.protein, calories_kcal: LIMITS.calories, caffeine_mg: LIMITS.caffeine };
    try {
      const d = await api("/api/profile/" + encodeURIComponent(targetUser));
      pf = d.profile; tgt = d.targets;
    } catch (e) {
      tgt = (targetUser === state.user && state.me && state.me.targets)
        || (state.leaderboard && state.leaderboard.targets && state.leaderboard.targets[targetUser])
        || { sugar_limit_g: LIMITS.sugar, protein_g: LIMITS.protein, calories_kcal: LIMITS.calories, caffeine_mg: LIMITS.caffeine };
    }
    const method = (pf && pf.method) || "calc";
    const wrap = el("div", "modal");
    wrap.id = "targets-modal";
    wrap.innerHTML = `
      <div class="modal-card">
        <h3>Set daily targets${targetUser !== state.user ? ` · ${esc(targetUser)}` : ""}</h3>
        <p class="modal-sub">Pick one (you can change anytime):</p>
        <div class="method-grid">
          <label class="method-card"><input type="radio" name="tmethod" value="calc" ${method === "calc" ? "checked" : ""}><span><strong>Auto-calculate</strong><small>from my body</small></span></label>
          <label class="method-card"><input type="radio" name="tmethod" value="manual" ${method === "manual" ? "checked" : ""}><span><strong>Custom targets</strong><small>enter by hand</small></span></label>
          <label class="method-card"><input type="radio" name="tmethod" value="generic" ${method === "generic" ? "checked" : ""}><span><strong>Use generic</strong><small>50g · 50g · 2000 · 400mg</small></span></label>
        </div>

        <div class="tform" id="tform-calc">
          <div class="tf-grid">
            <label>Age<input type="number" class="tf-age" min="3" max="120" value="${pf && pf.age_years ? pf.age_years : ""}"></label>
            <label>Sex<select class="tf-sex"><option value="male" ${pf && pf.sex === "male" ? "selected" : ""}>male</option><option value="female" ${pf && pf.sex === "female" ? "selected" : ""}>female</option><option value="other" ${pf && pf.sex === "other" ? "selected" : ""}>other</option></select></label>
            <label>Height cm<input type="number" class="tf-height" min="60" max="250" step="0.5" value="${pf && pf.height_cm ? pf.height_cm : ""}"></label>
            <label>Weight kg<input type="number" class="tf-weight" min="15" max="300" step="0.1" value="${pf && pf.weight_kg ? pf.weight_kg : ""}"></label>
            <label>Activity<select class="tf-activity">${["sedentary","light","moderate","active","very_active"].map((a) => `<option value="${a}" ${pf && pf.activity === a ? "selected" : a === "moderate" && !pf ? "selected" : ""}>${a.replace("_"," ")}</option>`).join("")}</select></label>
            <label>Goal<select class="tf-goal">${["lose","maintain","gain"].map((g) => `<option value="${g}" ${pf && pf.goal === g ? "selected" : ""}>${g}</option>`).join("")}</select></label>
          </div>
          <div class="target-preview" id="target-preview"></div>
        </div>

        <div class="tform" id="tform-manual">
          <div class="tf-grid">
            <label>Sugar g<input type="number" class="tm-sugar" min="0" step="0.5" value="${fmt(tgt.sugar_limit_g)}" placeholder="${fmt(tgt.sugar_limit_g)}"></label>
            <label>Protein g<input type="number" class="tm-protein" min="0" step="0.5" value="${fmt(tgt.protein_g)}" placeholder="${fmt(tgt.protein_g)}"></label>
            <label>Cal kcal<input type="number" class="tm-calories" min="0" step="10" value="${fmt(tgt.calories_kcal)}" placeholder="${fmt(tgt.calories_kcal)}"></label>
            <label>Caffeine mg<input type="number" class="tm-caffeine" min="0" step="10" value="${fmt(tgt.caffeine_mg)}" placeholder="${fmt(tgt.caffeine_mg)}"></label>
          </div>
        </div>

        <div class="tform" id="tform-generic"><p class="modal-note">WHO-informed defaults: ≤50g added sugar, 50g protein, 2000 kcal, ≤400mg caffeine.</p></div>

        <div class="modal-actions">
          <button class="btn btn-primary" id="tsave">Save targets</button>
          <button class="btn btn-ghost" id="tskip">Skip for now</button>
        </div>
      </div>`;
    document.body.appendChild(wrap);

    const showForm = (m) => { $$(".tform", wrap).forEach((f) => f.classList.toggle("on", f.id === "tform-" + m)); };
    const curMethod = () => (wrap.querySelector("input[name=tmethod]:checked") || {}).value || "calc";
    showForm(curMethod());
    $$("input[name=tmethod]", wrap).forEach((r) => r.addEventListener("change", () => showForm(curMethod())));

    const autoFields = { age: ".tf-age", sex: ".tf-sex", height_cm: ".tf-height", weight_kg: ".tf-weight", activity: ".tf-activity", goal: ".tf-goal" };
    const readAuto = () => Object.fromEntries(Object.entries(autoFields).map(([k, sel]) => [k, wrap.querySelector(sel).value]));
    const preview = () => {
      const t = calcTargetsJS(readAuto());
      const elx = wrap.querySelector("#target-preview");
      if (elx) elx.textContent = `→ sugar ≤${fmt(t.sugar_limit_g)}g · protein ${fmt(t.protein_g)}g · ${fmt(t.calories_kcal)} kcal · caffeine ≤${fmt(t.caffeine_mg)}mg`;
    };
    preview();
    $$("#tform-calc input, #tform-calc select", wrap).forEach((i) => i.addEventListener("input", preview));

    wrap.addEventListener("click", (e) => { if (e.target === wrap) closeTargetsModal(); });
    wrap.querySelector("#tskip").addEventListener("click", () => {
      sessionStorage.setItem("targets_skipped", "1");
      closeTargetsModal();
    });
    wrap.querySelector("#tsave").addEventListener("click", async () => {
      const m = curMethod();
      const body = { user: targetUser, method: m };
      if (m === "calc") {
        const a = readAuto();
        body.age = num(a.age) || null;
        body.sex = a.sex || "other";
        body.height_cm = num(a.height_cm) || null;
        body.weight_kg = num(a.weight_kg) || null;
        body.activity = a.activity || "moderate";
        body.goal = a.goal || "maintain";
      } else if (m === "manual") {
        body.manual = {
          sugar_limit_g: num(wrap.querySelector(".tm-sugar").value) || null,
          protein_g: num(wrap.querySelector(".tm-protein").value) || null,
          calories_kcal: num(wrap.querySelector(".tm-calories").value) || null,
          caffeine_mg: num(wrap.querySelector(".tm-caffeine").value) || null,
        };
      }
      try {
        await api("/api/profile", { method: "POST", body });
        sessionStorage.removeItem("targets_skipped");
        closeTargetsModal();
        toast("Targets updated ✓");
        await refreshAll();
      } catch (e) { toast(e.message, true); }
    });
  }

  function closeTargetsModal() {
    const m = document.getElementById("targets-modal");
    if (m) m.remove();
  }

  // ── Boot ──────────────────────────────────────────────────
  (async function boot() {
    if (state.token && state.user && USERS.includes(state.user.toLowerCase())) {
      try {
        await loadInitial();
        renderApp();
        return;
      } catch (e) { /* stale session — fall through to picker */ }
    }
    state.token = "";
    state.user = "";
    localStorage.removeItem("sugar_token");
    localStorage.removeItem("sugar_user");
    renderUserPicker(); // always require an explicit pick on an unknown device
  })();

})();