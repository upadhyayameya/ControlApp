// Deeper data for the topic briefs, written to data/deep.js:
//  - Ember monthly electricity (India, US, China, EU, World): generation by source, demand, intensity
//  - Ember India state data: capacity and generation by fuel, CO2 intensity (trailing 12 months)
//  - EIA Electric Power Monthly: US retail prices by sector (yearly + monthly) and by state
//  - IEX day-ahead market: 15-minute clearing prices for the latest delivery day
//  - OWID CO2 dataset: CO2 per person and total, yearly
// Each block is fetched independently; a block that fails keeps its previous value.
import { get, writeDataJs, readDataJs, today } from "./lib.mjs";

export function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter(Boolean);
  const split = (l) => {
    if (!l.includes('"')) return l.split(",");
    const out = []; let cur = "", q = false;
    for (let i = 0; i < l.length; i++) {
      const c = l[i];
      if (q) { if (c === '"' && l[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
      else if (c === '"') q = true; else if (c === ",") { out.push(cur); cur = ""; } else cur += c;
    }
    out.push(cur); return out;
  };
  const head = split(lines[0]);
  return lines.slice(1).map((l) => { const c = split(l); const o = {}; head.forEach((h, i) => (o[h] = c[i])); return o; });
}
const num = (v) => (v === "" || v == null || isNaN(+v) ? null : +v);
const r2 = (v, d = 2) => (v == null ? null : +v.toFixed(d));

/* ---------- Ember monthly ---------- */
const EMBER_M = "https://files.ember-energy.org/public-downloads/generation/outputs/release_generation_monthly_global.csv";
const AREAS = { India: "India", "United States": "United States", China: "China", EU: "EU", World: "World" };
const SOURCES = ["Coal", "Gas", "Nuclear", "Hydro", "Wind", "Solar", "Bioenergy", "Other renewables", "Other fossil"];
async function emberMonthly() {
  const rows = parseCsv(await get(EMBER_M, { timeout: 180000 }));
  const out = { source: { name: "Ember – Monthly electricity data", url: "https://ember-energy.org/data/monthly-electricity-data/" }, areas: {} };
  for (const r of rows) {
    const area = AREAS[r.Area]; if (!area || r.Date < "2019-01-01") continue;
    const a = (out.areas[area] ??= { dates: [], gen: {}, share: {}, demand: [], total: [], intensity: [] });
    const m = r.Date.slice(0, 7);
    if (!a.dates.includes(m)) a.dates.push(m);
    const i = a.dates.indexOf(m), src = r["Electricity source"];
    if (SOURCES.includes(src)) { (a.gen[src] ??= [])[i] = r2(num(r["Generation (TWh)"]), 3); (a.share[src] ??= [])[i] = r2(num(r["Share of generation (%)"]), 2); }
    if (src === "Demand") a.demand[i] = r2(num(r["Generation (TWh)"]), 2);
    if (src === "Total generation") { a.total[i] = r2(num(r["Generation (TWh)"]), 2); a.intensity[i] = r2(num(r["Emissions intensity (gCO2e/kWh)"]), 0); }
  }
  for (const a of Object.values(out.areas)) {
    // Ensure dates are sorted (the file is sorted by date, but be safe).
    const ord = a.dates.map((d, i) => [d, i]).sort((x, y) => x[0].localeCompare(y[0])).map((x) => x[1]);
    const re = (arr) => ord.map((i) => arr[i] ?? null);
    a.dates = ord.map((i) => a.dates[i]);
    for (const k of ["demand", "total", "intensity"]) a[k] = re(a[k]);
    for (const g of ["gen", "share"]) for (const s of Object.keys(a[g])) a[g][s] = re(a[g][s]);
  }
  out.latest = out.areas.India?.dates.at(-1);
  return out;
}

/* ---------- Ember India states ---------- */
const EMBER_IN = "https://files.ember-energy.org/public-downloads/india_monthly_full_release_long_format.csv";
const FUELS = ["Coal", "Gas", "Nuclear", "Hydro", "Wind", "Solar", "Bioenergy", "Other Renewables", "Other Fossil"];
async function emberIndia() {
  const rows = parseCsv(await get(EMBER_IN, { timeout: 180000 }));
  const dates = [...new Set(rows.map((r) => r.Date))].sort();
  const last = dates.at(-1), last12 = new Set(dates.slice(-12));
  const states = {}, national = { dates: [], solarMW: [], windMW: [], coalMW: [], totalMW: [] };
  const natIdx = {};
  for (const r of rows) {
    const v = num(r.Value); if (v == null) continue;
    if (r.State === "India Total" && r.Category === "Capacity" && r.Unit === "MW") {
      if (!(r.Date in natIdx)) { natIdx[r.Date] = national.dates.length; national.dates.push(r.Date.slice(0, 7)); }
      const i = natIdx[r.Date];
      if (r.Variable === "Solar") national.solarMW[i] = Math.round(v);
      if (r.Variable === "Wind") national.windMW[i] = Math.round(v);
      if (r.Variable === "Coal") national.coalMW[i] = Math.round(v);
      continue;
    }
    if (r.State === "India Total" || r.State === "Others") continue;
    const s = (states[r.State] ??= { type: r["State type"], genGWh: {}, capMW: {}, totalGWh: 0, totalCO2kt: 0 });
    if (r.Category === "Electricity generation" && r.Subcategory === "Fuel" && r.Unit === "GWh" && last12.has(r.Date)) s.genGWh[r.Variable] = r2((s.genGWh[r.Variable] || 0) + v, 1);
    if (r.Category === "Electricity generation" && r.Subcategory === "Total" && last12.has(r.Date)) s.totalGWh += v;
    if (r.Category === "Power sector emissions" && r.Subcategory === "Total" && last12.has(r.Date)) s.totalCO2kt += v;
    if (r.Category === "Capacity" && r.Subcategory === "Fuel" && r.Date === last) s.capMW[r.Variable] = Math.round(v);
  }
  // Sort national by date; total capacity = sum of fuels where present.
  const ord = national.dates.map((d, i) => [d, i]).sort((a, b) => a[0].localeCompare(b[0])).map((x) => x[1]);
  for (const k of ["solarMW", "windMW", "coalMW"]) national[k] = ord.map((i) => national[k][i] ?? null);
  national.dates = ord.map((i) => national.dates[i]);
  delete national.totalMW;
  const list = Object.entries(states).map(([name, s]) => ({
    name, type: s.type, genGWh: Math.round(s.totalGWh), intensity: s.totalGWh > 0 ? Math.round((s.totalCO2kt * 1e6) / (s.totalGWh * 1e6) * 1000) : null,
    byFuelGWh: s.genGWh, capMW: s.capMW,
  })).filter((s) => s.genGWh > 0 || Object.keys(s.capMW).length);
  return {
    source: { name: "Ember – India electricity data (state level)", url: "https://ember-energy.org/data/india-electricity-data/" },
    period: `${dates[dates.length - 12].slice(0, 7)} to ${last.slice(0, 7)}`, capacityAsOf: last.slice(0, 7), fuels: FUELS, states: list, national,
  };
}

/* ---------- EIA prices ---------- */
const cells = (html) => html.replace(/<[^>]+>/g, "|").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").split("|").map((s) => s.trim()).filter((s) => s);
async function eiaPrices() {
  const t53 = cells(await get("https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_03"));
  const yearly = [];
  let i = t53.indexOf("Annual Totals");
  for (i++; /^\d{4}$/.test(t53[i]); i += 6) yearly.push({ year: +t53[i], res: +t53[i + 1], com: +t53[i + 2], ind: +t53[i + 3], all: +t53[i + 5] });
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "Sept", "September", "October", "November", "December"];
  const monthly = []; let yr = null;
  for (let k = i; k < t53.length; k++) {
    const y = t53[k].match(/^Year (\d{4})$/); if (y) { yr = +y[1]; continue; }
    if (yr && months.includes(t53[k]) && !isNaN(+t53[k + 1])) {
      const mi = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].indexOf(t53[k] === "Sept" ? "September" : t53[k]);
      monthly.push({ month: `${yr}-${String(mi + 1).padStart(2, "0")}`, res: +t53[k + 1], com: +t53[k + 2], ind: +t53[k + 3], all: +t53[k + 5] });
    }
  }
  const t56 = cells(await get("https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_06_a"));
  const title = t56.find((s) => /by State, .* \(Cents per Kilowatthour\)/.test(s)) || "";
  const period = (title.match(/by State, (\w+ \d{4})/) || [])[1] || "";
  const STATES = ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","District of Columbia","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];
  const states = [];
  for (let k = 0; k < t56.length; k++) {
    if (!STATES.includes(t56[k]) || states.some((s) => s.name === t56[k])) continue;
    const v = t56.slice(k + 1, k + 11).map((x) => (x === "--" ? null : +x));
    if (v.some((x) => x !== null && isNaN(x))) continue;
    states.push({ name: t56[k], res: v[0], resPrev: v[1], com: v[2], ind: v[4], all: v[8], allPrev: v[9] });
  }
  if (!yearly.length || states.length < 45) throw new Error(`EIA parse looks wrong (${yearly.length} years, ${states.length} states)`);
  return { source: { name: "US EIA – Electric Power Monthly, tables 5.3 and 5.6.A", url: "https://www.eia.gov/electricity/monthly/" }, unit: "US cents per kWh", yearly, monthly, statesPeriod: period, states };
}

/* ---------- IEX day-ahead ---------- */
async function iexDam() {
  const html = await get("https://www.iexindia.com/market-data/day-ahead-market/market-snapshot", { timeout: 40000 });
  const t = html.replace(/\\"/g, '"');
  const recs = [...t.matchAll(/\{"date":"(\d\d-\d\d-\d{4})","period":"(\d\d:\d\d) - (\d\d:\d\d)","purchase_bid":"([\d.]+)","sell_bid":"([\d.]+)","mcv":"([\d.]+)","final_scheduled_volume":"([\d.]+)","mcp":"([\d.]+)"/g)];
  const seen = new Set(), blocks = [];
  for (const m of recs) { const k = m[1] + m[2]; if (seen.has(k)) continue; seen.add(k); blocks.push({ date: m[1], from: m[2], buy: +m[4], sell: +m[5], mcv: +m[6], mcp: +m[8] }); }
  const day = blocks[0]?.date; const d = blocks.filter((b) => b.date === day);
  if (d.length < 90) throw new Error(`IEX: only ${d.length} blocks parsed`);
  const [dd, mm, yyyy] = day.split("-");
  return { source: { name: "IEX – Day-Ahead Market snapshot", url: "https://www.iexindia.com/market-data/day-ahead-market/market-snapshot" }, deliveryDate: `${yyyy}-${mm}-${dd}`, unit: "₹/MWh", blocks: d.map((b) => [b.from, b.mcp, Math.round(b.mcv), Math.round(b.buy), Math.round(b.sell)]) };
}

/* ---------- OWID CO2 ---------- */
async function owidCo2() {
  const rows = parseCsv(await get("https://raw.githubusercontent.com/owid/co2-data/master/owid-co2-data.csv", { timeout: 120000 }));
  const want = ["India", "United States", "China", "European Union (27)", "World"], cols = ["co2", "co2_per_capita", "cumulative_co2", "share_global_co2"];
  const out = { source: { name: "Our World in Data – CO₂ and greenhouse gas emissions (Global Carbon Project)", url: "https://github.com/owid/co2-data" }, series: {} };
  for (const r of rows) {
    if (!want.includes(r.country) || +r.year < 1990) continue;
    for (const c of cols) { const v = num(r[c]); if (v != null) ((out.series[r.country] ??= {})[c] ??= []).push([+r.year, r2(v, 2)]); }
  }
  return out;
}

export async function fetchDeep() {
  const prev = readDataJs("deep", "DEEP") || {};
  const jobs = { ember: emberMonthly, india: emberIndia, eia: eiaPrices, iex: iexDam, co2: owidCo2 };
  const out = { fetched: today() }, failures = [];
  for (const [k, fn] of Object.entries(jobs)) {
    try { out[k] = await fn(); console.log(`✓ ${k}`); }
    catch (e) { failures.push(`${k}: ${e.message}`); console.warn(`⚠ ${k} kept previous data: ${e.message}`); if (prev[k]) out[k] = prev[k]; }
  }
  return { out, failures };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { out } = await fetchDeep();
  console.log("->", writeDataJs("deep", "DEEP", out));
}
