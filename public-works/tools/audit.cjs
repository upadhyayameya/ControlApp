#!/usr/bin/env node
// Completeness and consistency audit of every data file. Prints problems; exit 1 if any are errors.
//   node public-works/tools/audit.cjs [--links out.json]   (--links also collects every source URL)
const fs = require("fs"), path = require("path");
const D = path.join(__dirname, "..", "data");
global.window = {};
const files = fs.readdirSync(D).filter((x) => x.endsWith(".js")).sort((a, b) => (a === "projects.js" ? -1 : b === "projects.js" ? 1 : a.localeCompare(b)));
for (const f of files) { try { require(path.join(D, f)); } catch (e) { console.log("ERROR cannot load", f, e.message); } }
const W = window, errs = [], warns = [];
const E = (m) => errs.push(m), Wn = (m) => warns.push(m);
const P = W.PUBLIC_WORKS_DATA.projects, MLAS = W.PUBLIC_WORKS_DATA.mlas;
const WARDS = W.PUBLIC_WORKS_WARDS.features.map((f) => f.properties.ward);
const isDate = (d) => d == null || /^\d{4}(-\d{2}(-\d{2})?)?$/.test(String(d));
const today = "2026-12-09";
const urls = new Map(); // url -> [where]
function walk(o, where) {
  if (Array.isArray(o)) return o.forEach((x, i) => walk(x, where + "[" + i + "]"));
  if (o && typeof o === "object") {
    for (const [k, v] of Object.entries(o)) {
      if ((k === "url" || k === "sourceUrl" || k === "mynetaUrl" || /Url$/.test(k)) && typeof v === "string" && /^https?:/.test(v)) { if (!urls.has(v)) urls.set(v, []); urls.get(v).push(where); }
      if (/date$|Date$|^asOf$|^verified$|^recheckedAt$/.test(k) && typeof v === "string" && !isDate(v) && !/[a-z]/i.test(v.slice(0, 4))) Wn("odd date " + where + "." + k + "=" + v);
      if (/date$|Date$/.test(k) && typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && v > today && !/target|due|deadline|revised|closing|opening/i.test(k)) Wn("future date " + where + "." + k + "=" + v);
      walk(v, where + "." + k);
    }
  }
}
// projects
const ids = new Set();
P.forEach((p) => {
  if (ids.has(p.id)) E("duplicate project id " + p.id); ids.add(p.id);
  if (!(p.sources || []).length) E("project without source " + p.id);
  if (!p.recheckedAt) E("project not re-checked " + p.id);
  if (!p.evidence) Wn("project without evidence label " + p.id);
  if (p.status === "Completed" && !p.completedDate) Wn("completed without date " + p.id);
  (p.constituencies || []).forEach((c) => { if (!MLAS.some((m) => m.constituency === c)) E("project " + p.id + " unknown constituency " + c); });
});
walk(P, "projects");
// MLAs and profiles
if (MLAS.length !== 36) E("MLA count " + MLAS.length);
const prof = (W.PUBLIC_WORKS_MLA || {}).profiles || {};
MLAS.forEach((m) => { const pr = prof[m.no]; if (!pr) E("no profile for MLA " + m.no + " " + m.name); else { if (!pr.affidavit) E("no affidavit for MLA " + m.no); if (!pr.funds) Wn("no funds block for MLA " + m.no); } });
walk(W.PUBLIC_WORKS_MLA, "mla");
// elections
const el = ((W.PUBLIC_WORKS_CIVIC || {}).elections || {}).constituencies || [];
if (el.length !== 36) E("elections cover " + el.length + " of 36");
MLAS.forEach((m) => { const e = el.find((x) => x.no === m.no); if (!e) E("no election record for " + m.constituency); else if (e.r2024 && e.r2024.winner && !e.r2024.winner.toLowerCase().split(/\s+/).some((t) => t.length > 2 && m.name.toLowerCase().includes(t))) Wn("2024 winner name differs from MLA list: " + m.constituency + ": " + e.r2024.winner + " vs " + m.name); });
// corporators
const C = W.PUBLIC_WORKS_CORPORATORS;
const cw = new Set(C.corporators.map((c) => c.ward));
for (let i = 1; i <= 227; i++) if (!cw.has(i)) E("missing corporator ward " + i);
C.corporators.forEach((c) => { if (!c.vacant && !c.name) E("corporator ward " + c.ward + " has no name"); if (c.adminWard && WARDS.indexOf(c.adminWard) === -1) E("corporator " + c.ward + " bad admin ward " + c.adminWard); });
if (C.boundaries.features.length !== 227) Wn("electoral ward boundaries: " + C.boundaries.features.length);
const R = W.PUBLIC_WORKS_RECORDS.people;
let rc = 0; for (let i = 1; i <= 227; i++) if (R["cor-" + i]) rc++; if (rc < 227) Wn("corporator records researched: " + rc + " of 227");
walk(R, "records");
// MPs
const MP = W.PUBLIC_WORKS_MPS.mps; if (MP.length !== 6) E("MP count " + MP.length);
MP.forEach((m) => { if (!R[m.id] && !R["mp-" + m.id]) Wn("no record for MP " + m.id); });
// wards: every ward-level dataset covers all wards
const wi = W.PUBLIC_WORKS_DATA.wardInfo.map((w) => w.ward); WARDS.forEach((w) => { if (wi.indexOf(w) === -1) E("ward " + w + " missing wardInfo"); });
W.PUBLIC_WORKS_DATA.wardInfo.forEach((w) => { if (!w.assistantCommissioner) Wn("ward " + w.ward + " officer not confirmed"); if (!w.phone) Wn("ward " + w.ward + " no phone"); });
const civ = W.PUBLIC_WORKS_CIVIC || {};
WARDS.forEach((w) => { if (!civ.complaints || !civ.complaints.wards[w]) E("complaints missing ward " + w); });
const pul = W.PUBLIC_WORKS_PULSE || {}; const c11 = (((pul.people || {}).population || {}).census2011 || {}).wards || {};
WARDS.forEach((w) => { if (!c11[w]) E("census missing ward " + w); else if (!c11[w].areaKm2) E("area missing ward " + w); });
const fac = (civ.facilities || {}).clinicsByWard || {}; WARDS.forEach((w) => { if (!fac[w]) Wn("clinics missing ward " + w); });
walk(civ, "civic"); walk(pul, "pulse");
// constituency mapping
const wac = W.PUBLIC_WORKS_WARD_AC || {}; for (let i = 1; i <= 227; i++) { const a = wac[i] || wac[String(i)]; if (!a) E("ward->MLA mapping missing for electoral ward " + i); else a.forEach((x) => { if (!MLAS.some((m) => m.constituency === x[0])) E("ward " + i + " maps to unknown constituency " + x[0]); }); }
// contracts, delays, schemes, tenders, aqi, construction, history
const slug = (x) => String(x || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const CO = W.PUBLIC_WORKS_CONTRACTS; CO.companies.forEach((c) => { c.slug = slug(c.name); }); CO.companies.forEach((c) => { (c.mumbaiContracts || []).forEach((k) => { if (k.projectId && !ids.has(k.projectId)) E("contract " + c.name + " -> unknown project " + k.projectId); }); (c.events || []).forEach((e, i) => { if (!e.verified) E("company event not re-checked " + c.name + "[" + i + "]"); if (!(e.sources || []).length && !e.source) E("company event without source " + c.name + "[" + i + "]"); }); });
walk(CO, "contracts");
const DL = W.PUBLIC_WORKS_DELAYS; Object.keys(DL).forEach((id) => { if (!ids.has(id)) E("delay panel for unknown project " + id); });
P.filter((p) => p.status === "Delayed" || p.status === "Stalled").forEach((p) => { if (!DL[p.id]) Wn("delayed/stalled project without delay panel " + p.id + " " + (p.shortName || p.name)); });
walk(DL, "delays");
walk(W.PUBLIC_WORKS_YOJANAS, "schemes");
(civ.audits && civ.audits.findings || []).forEach((f, i) => { if (f.projectId && !ids.has(f.projectId)) E("audit " + i + " unknown project " + f.projectId); if (f.companySlug && !CO.companies.some((c) => c.slug === f.companySlug)) E("audit " + i + " unknown company " + f.companySlug); });
const T = W.PUBLIC_WORKS_TENDERS; const tAge = (Date.parse(today) - Date.parse(T.fetchedAt)) / 864e5; if (tAge > 3) Wn("tenders are " + Math.round(tAge) + " days old (fetched " + T.fetchedAt + ")");
const A = W.PUBLIC_WORKS_AQI; Wn("air quality fetched " + A.fetchedAt + " (" + A.stations.length + " stations)");
const CS = W.PUBLIC_WORKS_CONSTRUCTION; const cAge = (Date.parse(today) - Date.parse(CS.fetchedAt)) / 864e5; if (cAge > 10) Wn("construction sites are " + Math.round(cAge) + " days old");
// output
console.log("ERRORS (" + errs.length + ")"); errs.forEach((x) => console.log("  " + x));
console.log("WARNINGS (" + warns.length + ")"); warns.forEach((x) => console.log("  " + x));
console.log("source URLs:", urls.size);
const li = process.argv.indexOf("--links"); if (li > 0) fs.writeFileSync(process.argv[li + 1], JSON.stringify([...urls].map(([u, w]) => ({ url: u, where: w.slice(0, 3), n: w.length }))));
process.exit(errs.length ? 1 : 0);
