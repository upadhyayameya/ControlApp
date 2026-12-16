#!/usr/bin/env node
// Validate every data file the page loads. Run: node tools/validate.cjs
// Loads the <script src="data/..."> files listed in index.html, in order, then checks each project.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");

function loadAll() {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const files = [...html.matchAll(/<script src="(data\/[^"]+)"/g)].map((m) => m[1]);
  const ctx = { window: {} };
  vm.createContext(ctx);
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
  return { files, D: ctx.window.PUBLIC_WORKS_DATA, R: ctx.window.PUBLIC_WORKS_ROUTES || {}, E: ctx.window.PUBLIC_WORKS_ENERGY, TOPICS: { energy: ctx.window.PUBLIC_WORKS_ENERGY, water: ctx.window.PUBLIC_WORKS_WATER, trees: ctx.window.PUBLIC_WORKS_TREES, transport: ctx.window.PUBLIC_WORKS_TRANSPORT, traffic: ctx.window.PUBLIC_WORKS_TRAFFIC } };
}

const STATUSES = ["Completed", "Partially open", "In progress", "Delayed", "Stalled", "Not started"];
const FUNDER_TYPES = ["Central Govt", "State Govt", "Municipal", "Multilateral", "Private / PPP"];
const DATE = /^\d{4}(-\d{2}(-\d{2})?)?$/;

// Energy charts: every number drawn must appear in the claim text of a fact it cites,
// sums and remainders are recomputed, and every number in a chart's text must be a cited or declared figure.
function numsIn(text) {
  return [...String(text).matchAll(/\d[\d,]*(?:\.\d+)?/g)].map((m) => parseFloat(m[0].replace(/,/g, "")));
}
const same = (a, b) => Math.abs(a - b) < 0.005;
function validateEnergyCharts(E, errors, name) {
  name = name || "energy";
  if (!E) return;
  // facts: unique ids, a claim, a real source link, a topic that has a section
  const fids = new Set(), secKeys = new Set((E.sections || []).flatMap((s) => [s.key, ...(s.topics || [])]));
  for (const f of E.facts || []) {
    const fe = (m) => errors.push(`${name} fact ${f.id || "(no id)"}: ${m}`);
    if (!f.id) fe("missing id"); else if (fids.has(f.id)) fe("duplicate id"); fids.add(f.id);
    if (!f.claim) fe("missing claim");
    if (!/^https?:\/\//.test((f.source || {}).url || "")) fe("bad source url");
    if (!secKeys.has(f.topic)) fe(`topic "${f.topic}" has no section`);
  }
  for (const h of E.headline || []) if (!fids.has(h.id)) errors.push(`${name} headline: unknown fact "${h.id}"`);
  if (!E.charts) return;
  const byId = Object.fromEntries((E.facts || []).map((f) => [f.id, f]));
  const sections = new Set((E.sections || []).map((s) => s.key));
  const allClaimNums = (E.facts || []).flatMap((f) => numsIn(f.claim));
  E.charts.forEach((c, ci) => {
    const e = (m) => errors.push(`${name} chart ${ci + 1} "${c.title}": ${m}`);
    if (!sections.has(c.section)) e(`unknown section "${c.section}"`);
    if (!["columns", "bars", "stack"].includes(c.kind)) e(`bad kind "${c.kind}"`);
    for (const id of c.facts || []) if (!byId[id]) e(`unknown fact "${id}"`);
    const derived = [];
    for (const d of c.derived || []) {
      const s = d.sum.reduce((a, b) => a + b, 0);
      if (!same(s, d.value)) e(`derived ${d.value} != sum ${s}`);
      derived.push(d.value, ...d.sum);
    }
    const items = c.kind === "stack" ? (c.bars || []).flatMap((b) => b.segs || []) : c.rows || [];
    if (!items.length) e("no rows");
    for (const r of items) {
      const ids = r.facts || c.facts || [];
      const claimNums = ids.flatMap((id) => (byId[id] ? numsIn(byId[id].claim) : []));
      const need = r.sum ? r.sum : r.total != null ? [r.total, ...r.minus] : [r.value];
      for (const n of need) {
        if (typeof n !== "number" || !isFinite(n)) e(`"${r.label}" has a non-number`);
        else if (!claimNums.some((x) => same(x, n))) e(`"${r.label}": ${n} not found in cited facts ${ids.join(", ")}`);
        else derived.push(n);
      }
      const v = r.sum ? r.sum.reduce((a, b) => a + b, 0) : r.total != null ? r.total - r.minus.reduce((a, b) => a + b, 0) : r.value;
      if (!(v > 0) && !(c.kind === "bars" && v === 0)) e(`"${r.label}" value ${v} not positive`);
      derived.push(Math.round(v * 100) / 100);
    }
    // numbers in titles, labels, tips and notes (years and FY spans ignored)
    const text = [c.title, c.sub, c.note, ...(c.bars || []).map((b) => b.label), ...items.map((r) => r.label + " " + (r.tip || ""))].join(" ")
      .replace(/\bFY ?\d{4}-\d{2}\b/g, " ").replace(/\b\d{2}-\d{2}\b/g, " ").replace(/\b(19|20)\d{2}(-\d{2})?\b/g, " ")
      .replace(/\b(LT|HT|EHT)-[IVX]+(\([a-zA-Z]\))?/g, " ").replace(/\bUnits? \d+( and \d+)?/g, " ");
    for (const n of numsIn(text)) if (!derived.some((x) => same(x, n)) && !allClaimNums.some((x) => same(x, n))) e(`number ${n} in chart text is not in any fact`);
  });
}

function validate({ D, R, E, TOPICS }) {
  const errors = [], warnings = [];
  if (TOPICS) for (const [k, T] of Object.entries(TOPICS)) validateEnergyCharts(T, errors, k); else validateEnergyCharts(E, errors);
  const consts = new Set(D.mlas.map((m) => m.constituency));
  const ids = new Set();
  for (const p of D.projects) {
    const e = (msg) => errors.push(`${p.id || "(no id)"}: ${msg}`);
    const w = (msg) => warnings.push(`${p.id}: ${msg}`);
    if (!p.id) e("missing id");
    if (ids.has(p.id)) e("duplicate id");
    ids.add(p.id);
    if (!p.name) e("missing name");
    if (!STATUSES.includes(p.status)) e(`bad status "${p.status}"`);
    if (p.progress != null && !(p.progress >= 0 && p.progress <= 100)) e(`bad progress ${p.progress}`);
    if (!p.agency) e("missing agency");
    if (!p.cost || typeof p.cost !== "object") e("missing cost object");
    for (const k of ["startDate", "targetDate", "revisedTargetDate", "completedDate"])
      if (p[k] != null && !DATE.test(p[k])) e(`${k} not ISO: "${p[k]}"`);
    if (p.status === "Completed" && !p.completedDate) w("completed but no completedDate");
    for (const f of p.funders || []) if (!FUNDER_TYPES.includes(f.type)) e(`funder "${f.name}" bad type "${f.type}"`);
    for (const c of p.constituencies || []) if (!consts.has(c)) e(`unknown constituency "${c}"`);
    if (!(p.sources || []).length) e("no sources");
    for (const s of p.sources || []) if (!/^https?:\/\//.test(s.url || "")) e(`bad source url "${s.url}"`);
    if (!p.citywide && !R[p.id] && !p.location) w("no map points (won't appear on map or in wards)");
    for (const path of R[p.id] || []) for (const pt of path)
      if (!(pt[0] > 18.85 && pt[0] < 19.5 && pt[1] > 72.7 && pt[1] < 73.2)) w(`point "${pt[2]}" far from Mumbai: ${pt[0]},${pt[1]}`);
  }
  // Staleness: statuses go out of date. Flag records not re-checked recently (default 180 days).
  const staleDays = Number((process.argv.find(a => a.startsWith("--stale-days=")) || "").split("=")[1]) || 180;
  const now = Date.now(), stale = [];
  for (const p of D.projects) {
    const t = Date.parse(p.lastVerified || "");
    if (!t || (now - t) / 864e5 > staleDays) stale.push(p.id);
  }
  if (stale.length) warnings.push(`${stale.length} projects not re-checked in ${staleDays} days: ${stale.slice(0, 20).join(", ")}${stale.length > 20 ? " ..." : ""}`);
  return { errors, warnings, stale };
}

if (require.main === module) {
  const all = loadAll();
  const { errors, warnings } = validate(all);
  console.log(`${all.D.projects.length} projects from ${all.files.length} data files`);
  warnings.forEach((m) => console.log("warn  " + m));
  errors.forEach((m) => console.log("ERROR " + m));
  process.exit(errors.length ? 1 : 0);
}
module.exports = { loadAll, validate };
