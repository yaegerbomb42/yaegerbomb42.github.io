// Root promotion (James 2026-12-23): winkit.live/ SERVES the apps/winkit
// dashboard export as the main dashboard; the previous root (SEO landing +
// workspace shell, CEO2 UI territory — untouched in source) is preserved at
// /welcome/. Pure string transforms applied at deploy staging time only
// (ops/scripts/vps.mjs deploy site), so no UI source file is edited here.
//
// Why serve, not redirect:
// - SEO canonical stays https://winkit.live/ (injected below); a redirect
//   would move canonical equity to /apps/winkit/ and add a hop.
// - #pair=<code> links target /#pair=… and the dashboard reads
//   location.hash client-side (Workspace.tsx), so serving at / keeps pair
//   links working verbatim; no redirect can drop the fragment.
// - PWA manifest scope/start_url are already ./ (root), theme #08090b.
// - Dashboard Next assets are absolute (/apps/winkit/_next/…), so the export
//   runs unchanged at / and /apps/winkit/ keeps working as an alias.
export const DASHBOARD_ROOT_MARKERS = Object.freeze([
  "Agents with their own computer.",
  "#08090b",
  "/apps/winkit/_next/",
]);

const WELCOME_MARKERS = Object.freeze(["Start the work. Walk away."]);

function requireMarkers(html, markers, label) {
  const body = String(html || "");
  const missing = markers.filter((m) => !body.includes(m));
  if (missing.length) throw new Error(`${label} markers missing: ${missing.join(", ")} — refusing to stage wrong surface`);
  return body;
}

function injectAfterHead(html, snippet) {
  const m = html.match(/<head[^>]*>/i);
  if (!m) throw new Error("no <head> to inject into");
  return html.slice(0, m.index + m[0].length) + snippet + html.slice(m.index + m[0].length);
}


/**
 * Hosted API routing shim (James live bug 2026-12-23): committed dashboard
 * export calls /api/* (no Next server on winkit.live -> 404) and probes
 * 127.0.0.1:7777 (CORS spam). Daemon is proxied same-origin under /winkit.
 * Rewrite both at runtime until the export is rebuilt from fixed source
 * (apps/winkit/src/lib/apiBase.ts). Localhost untouched (local pairing).
 */
export const API_ROUTING_SCRIPT = "<script>(function(){if(/^(localhost|127\\.)/.test(location.hostname))return;" +
  "function rw(u){try{if(typeof u==='string'){if(u.indexOf('/api/')===0)return '/winkit'+u;" +
  "var m=u.match(/^https?:\\/\\/(127\\.0\\.0\\.1|localhost|\\[::1\\]):7777(\\/.*)?$/);if(m)return '/winkit'+(m[2]||'/');}}catch(e){}return u;}" +
  "var f=window.fetch;window.fetch=function(u,o){return f(rw(u),o);};" +
  "if(navigator.sendBeacon){var b=navigator.sendBeacon.bind(navigator);navigator.sendBeacon=function(u,d){return b(rw(u),d);};}})();</script>";

export function dashboardHtml(dashboardExportHtml) {
  let html = requireMarkers(dashboardExportHtml, DASHBOARD_ROOT_MARKERS, "dashboard");
  if (!html.includes("'/winkit'+u")) html = injectAfterHead(html, API_ROUTING_SCRIPT);
  return html;
}

export const ROOT_TITLE = "Winkit — agents with their own computer";
export const ROOT_DESCRIPTION = "Give your agent a task, not a chat window. Winkit runs it 24/7 on your keys and computer, with checkpoints and a verified receipt.";
export const ROOT_NAV_LINKS = Object.freeze([
  ["/start/", "Start"], ["/stream/", "Stream"], ["/about/", "About"],
  ["/pricing/", "Pricing"], ["/faq/", "FAQ"], ["/byok/", "Bring your own key"],
  ["/local-agent/", "Local agent"], ["/contact/", "Contact"],
  ["/security/", "Security"], ["https://github.com/yaegerbomb42/winkit", "GitHub"],
]);
const ROOT_JSONLD = '<script type="application/ld+json">' + JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": "https://winkit.live/#website", url: "https://winkit.live/", name: "Winkit agent", alternateName: "winkit.live" },
    { "@type": "SoftwareApplication", "@id": "https://winkit.live/#app", name: "Winkit agent", url: "https://winkit.live/",
      applicationCategory: "DeveloperApplication", operatingSystem: "Web", isAccessibleForFree: true,
      description: ROOT_DESCRIPTION, image: "https://winkit.live/assets/og-card.png",
      sameAs: ["https://github.com/yaegerbomb42/winkit"],
      author: { "@type": "Person", name: "James Yaeger", jobTitle: "Solo founder", url: "https://github.com/yaegerbomb42" } },
  ],
}) + "</script>";
const ROOT_FOOTER = '<footer data-winkit-root-nav style="background:#0a0a09;color:#a8a29e;font:13px system-ui,sans-serif;padding:16px;display:flex;flex-wrap:wrap;gap:14px;justify-content:center">' +
  ROOT_NAV_LINKS.map(([href, label]) => `<a href="${href}" style="color:#d6d3d1">${label}</a>`).join("") + "</footer>";

/** Dashboard export -> root document (canonical/OG/schema/nav for / only). */
export function rootDashboardHtml(dashboardExportHtml) {
  let html = dashboardHtml(dashboardExportHtml);
  // Disambiguating title/description (bare "winkit" collides with an existing
  // same-name AI app in search; crawlers saw a JS shell with 0 links).
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${ROOT_TITLE}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*"\/?>/i,
    `<meta name="description" content="${ROOT_DESCRIPTION}"/>`);
  if (!/rel="canonical"/.test(html)) {
    html = injectAfterHead(html,
      '<link rel="canonical" href="https://winkit.live/"/>' +
      '<meta property="og:type" content="website"/>' +
      '<meta property="og:url" content="https://winkit.live/"/>' +
      `<meta property="og:title" content="${ROOT_TITLE}"/>` +
      `<meta property="og:description" content="${ROOT_DESCRIPTION}"/>` +
      '<meta property="og:image" content="https://winkit.live/assets/og-card.png"/>' +
      '<meta name="twitter:card" content="summary_large_image"/>' +
      `<meta name="twitter:title" content="${ROOT_TITLE}"/>` +
      `<meta name="twitter:description" content="${ROOT_DESCRIPTION}"/>` +
      '<meta name="twitter:image" content="https://winkit.live/assets/og-card.png"/>' +
      ROOT_JSONLD);
  }
  if (!html.includes("data-winkit-root-nav")) {
    if (!/<\/body>/i.test(html)) throw new Error("no </body> for root nav");
    html = html.replace(/<\/body>/i, ROOT_FOOTER + "</body>");
  }
  return html;
}

/** Previous root -> /welcome/ document (base href + own canonical). */
export function welcomeHtml(oldRootHtml) {
  let html = requireMarkers(oldRootHtml, WELCOME_MARKERS, "welcome");
  html = html.replace(/<link rel="canonical" href="https:\/\/winkit\.live\/">/,
    '<link rel="canonical" href="https://winkit.live/welcome/"/>');
  html = html.replace(/<meta property="og:url" content="https:\/\/winkit\.live\/">/,
    '<meta property="og:url" content="https://winkit.live/welcome/"/>');
  if (!html.includes('<base href="/"/>')) html = injectAfterHead(html, '<base href="/"/>');
  return html;
}
