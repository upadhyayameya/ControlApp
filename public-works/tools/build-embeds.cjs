#!/usr/bin/env node
// Build the embeddable ward widgets: one small, self-contained page per BMC ward at
// /embed/ward/<ward>/ that housing societies, local groups and news sites can put on their
// own websites with an <iframe>. Rebuilt on every publish, so it is as current as the site.
// No scripts, cookies or trackers: plain HTML and inline CSS.
//   node tools/build-embeds.cjs <siteDir> [baseUrl]
const fs = require("fs"), path = require("path");
const SITE = process.argv[2], BASE = (process.argv[3] || "https://mumbaipublicworks.in").replace(/\/$/, "");
if (!SITE) { console.error("usage: build-embeds.cjs <siteDir> [baseUrl]"); process.exit(2); }
const ROOT = path.join(__dirname, "..");
// Load data files in the same order as index.html (later batch files add to routes).
global.window = {};
const idx = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
[...idx.matchAll(/<script src="(data\/[^"]+\.js)"/g)].forEach((m) => require(path.join(ROOT, m[1])));
const W = window, P = W.PUBLIC_WORKS_DATA.projects, ROUTES = W.PUBLIC_WORKS_ROUTES || {}, GEO = W.PUBLIC_WORKS_WARDS.features;
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const WARD_LONG = { S: "South", N: "North", E: "East", W: "West", C: "Central" };
const wardTitle = (w) => { const p = w.split("/"); return "Ward " + p[0] + (p[1] ? "/" + WARD_LONG[p[1]] : ""); };
const wslug = (w) => w.replace("/", "-");
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmtDate = (d) => { if (!d) return ""; const p = String(d).split("-"); return (p[2] ? +p[2] + " " : "") + (p[1] ? MONTHS[+p[1] - 1] + " " : "") + p[0]; };
const IST = new Date(Date.now() + 330 * 60000), TODAY = IST.toISOString().slice(0, 10);

// Same geometry rules as app.js: a project point belongs to the ward containing it, or to the
// nearest ward within 1.2 km (for points just offshore).
function inRing(x, y, r) { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; }
function segDistKm(lat, lng, a, b) {
  const kx = 111.32 * Math.cos((lat * Math.PI) / 180), ky = 110.57;
  const px = lng * kx, py = lat * ky, ax = a[0] * kx, ay = a[1] * ky, bx = b[0] * kx, by = b[1] * ky;
  const dx = bx - ax, dy = by - ay; let t = dx || dy ? ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy) : 0;
  t = Math.max(0, Math.min(1, t)); return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}
function wardAt(lat, lng) {
  let best = null, bestD = 1.2;
  for (const f of GEO) for (const poly of f.geometry.coordinates) {
    if (inRing(lng, lat, poly[0]) && !poly.slice(1).some((h) => inRing(lng, lat, h))) return f.properties.ward;
    const r = poly[0]; for (let s = 1; s < r.length; s++) { const d = segDistKm(lat, lng, r[s - 1], r[s]); if (d < bestD) { bestD = d; best = f.properties.ward; } }
  }
  return best;
}
const parts = {}; // project id -> { ward: [part names] }
P.forEach((p) => { const o = {}; (ROUTES[p.id] || []).forEach((pa) => pa.forEach((pt) => { const w = wardAt(pt[0], pt[1]); if (w) (o[w] = o[w] || []).push(pt[2]); })); parts[p.id] = o; });

const RANK = { Stalled: 0, Delayed: 1, "Not started": 2, "In progress": 3, "Partially open": 4, Completed: 5 };
const COL = { Completed: "#0a7f0a", "Partially open": "#1b8f7a", "In progress": "#2a78d6", Delayed: "#b77400", Stalled: "#c42f2f", "Not started": "#7a8591" };
const PARENT = { "K/N": "K/E", "K/S": "K/E", "P/E": "P/N" };
const tenders = (W.PUBLIC_WORKS_TENDERS || { items: [] }).items.filter((t) => t.closing && t.closing.slice(0, 10) >= TODAY);
const wi = {}; (W.PUBLIC_WORKS_DATA.wardInfo || []).forEach((x) => { wi[x.ward] = x; });
const corps = (W.PUBLIC_WORKS_CORPORATORS || { corporators: [] }).corporators;
const AQI = W.PUBLIC_WORKS_AQI || { stations: [] };
const AQ_COL = { Good: "#00b050", Satisfactory: "#92d050", Moderate: "#e6c700", Poor: "#ff9900", "Very poor": "#ff0000", Severe: "#c00000" };
function centre(w) { const f = GEO.find((g) => g.properties.ward === w); const ring = f.geometry.coordinates.reduce((a, p) => (p[0].length > a.length ? p[0] : a), []); let x = 0, y = 0; ring.forEach((c) => { x += c[0]; y += c[1]; }); return [y / ring.length, x / ring.length]; }

const CSS = `*{box-sizing:border-box}html,body{margin:0}body{font:14px/1.4 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#17212b;background:#fff}
a{color:inherit}.w{border:1px solid #dfe5ea;border-radius:12px;overflow:hidden;max-width:520px}
.h{background:#0e2a3d;color:#f3f6f8;padding:12px 14px}.b{display:inline-block;background:#f4c400;color:#111;font-weight:800;font-size:11px;letter-spacing:.04em;padding:3px 7px;border-radius:3px}
.h h1{font-size:20px;margin:8px 0 2px;line-height:1.15}.h p{margin:0;color:#a9bccb;font-size:12.5px}
.s{display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid #dfe5ea}.s div{padding:10px 12px;border-right:1px solid #dfe5ea}.s div:last-child{border:0}
.s b{display:block;font-size:22px;line-height:1.1}.s span{font-size:11.5px;color:#5b6773}.s .bad b{color:#b77400}
.o{padding:9px 14px;border-bottom:1px solid #dfe5ea;font-size:12.5px}.o b{font-weight:650}
ul{list-style:none;margin:0;padding:4px 0}li{padding:7px 14px;display:flex;gap:10px;justify-content:space-between;align-items:baseline}li+li{border-top:1px solid #eef2f5}
li a{text-decoration:none;font-weight:600}li a:hover{text-decoration:underline}li small{display:block;color:#5b6773;font-weight:400;font-size:11.5px}
.p{flex:none;font-size:11px;font-weight:700;border:1px solid currentColor;border-radius:999px;padding:1px 7px;white-space:nowrap}
.aq{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:4px;vertical-align:0}
.f{padding:9px 14px;background:#f4f6f8;font-size:11.5px;color:#5b6773;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.f a{color:#0b5cad;font-weight:650}
.e{padding:12px 14px;color:#5b6773}
@media (prefers-color-scheme:dark){body{background:#0f1820;color:#e6edf2}.w,.s,.s div,.o{border-color:#2a3a47}li+li{border-color:#22313c}.s span,li small,.e{color:#9fb0bd}.f{background:#16222c;color:#9fb0bd}.f a{color:#7fb7f5}.s .bad b{color:#f2a91e}}`;

let n = 0;
const wards = GEO.map((f) => f.properties.ward);
wards.forEach((w) => {
  const ps = P.filter((p) => !p.citywide && parts[p.id][w]).sort((a, b) => RANK[a.status] - RANK[b.status] || (a.shortName || a.name).localeCompare(b.shortName || b.name));
  const late = ps.filter((p) => p.status === "Delayed" || p.status === "Stalled").length;
  const tn = tenders.filter((t) => t.ward && (PARENT[t.ward] || t.ward) === w).length;
  const info = wi[w] || {};
  const cs = corps.filter((c) => c.adminWard === w || PARENT[c.adminWard] === w);
  const [clat, clng] = centre(w);
  const st = AQI.stations.filter((s) => s.aqi != null).map((s) => ({ s, km: segDistKm(clat, clng, [s.lng, s.lat], [s.lng, s.lat]) })).sort((a, b) => a.km - b.km)[0];
  const aq = st && st.km <= 4 ? st.s : null;
  const page = `${BASE}/ward/${wslug(w)}/`;
  const shown = ps.slice(0, 6);
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(wardTitle(w))}: projects and who answers for them · Mumbai Public Works</title><meta name="robots" content="noindex"><link rel="canonical" href="${page}">
<style>${CSS}</style></head><body><div class="w">
<div class="h"><span class="b">MUMBAI PUBLIC WORKS</span><h1>BMC ${esc(wardTitle(w))}</h1><p>${esc((info.localities || []).slice(0, 5).join(", "))}</p></div>
<div class="s"><div><b>${ps.length}</b><span>government projects here</span></div><div class="${late ? "bad" : ""}"><b>${late}</b><span>delayed or stalled</span></div><div><b>${tn}</b><span>open BMC tenders</span></div></div>
<div class="o">Ward officer: <b>${esc(info.assistantCommissioner || "not confirmed")}</b>${info.phone ? " · " + esc(info.phone) : ""}${cs.length ? `<br>${cs.filter((c) => !c.vacant).length} corporators elected in 2026` : ""}${aq ? `<br><span class="aq" style="background:${AQ_COL[aq.category] || "#999"}"></span>Air quality ${aq.aqi} (${esc(aq.category.toLowerCase())}) at ${esc(aq.name.replace(/, Mumbai.*$/, ""))}, ${esc(fmtDate(String(aq.lastReading || AQI.fetchedAt).slice(0, 10)))}` : ""}</div>
${shown.length ? `<ul>${shown.map((p) => `<li><a href="${BASE}/p/${esc(p.id)}/" target="_blank" rel="noopener">${esc(p.shortName || p.name)}<small>${esc(p.agency)}${p.completedDate ? " · opened " + esc(fmtDate(p.completedDate)) : p.revisedTargetDate || p.targetDate ? ((p.revisedTargetDate || p.targetDate) < TODAY.slice(0, String(p.revisedTargetDate || p.targetDate).length) ? " · was due " : " · due ") + esc(fmtDate(p.revisedTargetDate || p.targetDate)) : ""}</small></a><span class="p" style="color:${COL[p.status] || "#7a8591"}">${esc(p.status)}</span></li>`).join("")}</ul>` : `<p class="e">No mapped government projects in this ward yet.</p>`}
<div class="f"><span>Updated ${esc(fmtDate(TODAY))} · every fact linked to its source</span><a href="${page}" target="_blank" rel="noopener">${ps.length > shown.length ? "All " + ps.length + " projects" : "Full ward page"} →</a></div>
</div></body></html>
`;
  const dir = path.join(SITE, "embed", "ward", wslug(w));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  n++;
});
console.log(n, "ward widgets in /embed/ward/");
