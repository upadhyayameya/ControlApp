// Pulls Our World in Data's energy dataset (Ember + Energy Institute + EIA, yearly)
// and writes data/stats.js: time series for the configured countries plus
// "data nuggets" - ready-to-post facts computed straight from the numbers.
import { get, writeDataJs, config, today } from "./lib.mjs";

const SRC = "https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-data.csv";
const SRC_PAGE = "https://github.com/owid/energy-data";

export const METRICS = {
  renewables_share_elec: { label: "Renewables share of electricity", unit: "%", digits: 1 },
  solar_share_elec: { label: "Solar share of electricity", unit: "%", digits: 1 },
  wind_share_elec: { label: "Wind share of electricity", unit: "%", digits: 1 },
  coal_share_elec: { label: "Coal share of electricity", unit: "%", digits: 1 },
  low_carbon_share_elec: { label: "Low-carbon share of electricity", unit: "%", digits: 1 },
  fossil_share_energy: { label: "Fossil share of primary energy", unit: "%", digits: 1 },
  carbon_intensity_elec: { label: "Grid carbon intensity", unit: "gCO₂/kWh", digits: 0 },
  solar_electricity: { label: "Solar generation", unit: "TWh", digits: 0 },
  wind_electricity: { label: "Wind generation", unit: "TWh", digits: 0 },
  coal_electricity: { label: "Coal generation", unit: "TWh", digits: 0 },
  electricity_demand: { label: "Electricity demand", unit: "TWh", digits: 0 },
  per_capita_electricity: { label: "Electricity generation per person", unit: "kWh", digits: 0 },
  energy_per_capita: { label: "Primary energy per person", unit: "kWh", digits: 0 },
  energy_per_gdp: { label: "Energy intensity of GDP", unit: "kWh per $", digits: 2 },
};

function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter(Boolean);
  const head = lines[0].split(",");
  return lines.slice(1).map((l) => {
    // OWID's energy CSV has no quoted fields except a few country names; handle quotes simply.
    const cells = l.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, "").replace(/^"|"$/g, ""));
    return Object.fromEntries(head.map((h, i) => [h, cells[i]]));
  });
}

const fmt = (v, d) => Number(v).toLocaleString("en-IN", { maximumFractionDigits: d, minimumFractionDigits: d });
const last = (s) => s[s.length - 1];
const at = (s, y) => s.find((p) => p[0] === y)?.[1];

function nuggets(series) {
  const out = [];
  const I = series.India, W = series.World;
  if (!I || !W) return out;
  const add = (id, text, metric, countries) => out.push({ id, text, metric, countries });
  const L = (m) => last(I[m] || []);
  const yr = L("solar_electricity")?.[0];
  if (!yr) return out;
  const solarNow = at(I.solar_electricity, yr), solar5 = at(I.solar_electricity, yr - 5);
  if (solarNow && solar5) add("india-solar-5y", `India generated ${fmt(solarNow, 0)} TWh of solar power in ${yr}, ${fmt(solarNow / solar5, 1)}× what it generated in ${yr - 5}.`, "solar_electricity", ["India"]);
  const sNow = at(I.solar_share_elec, yr), sPrev = at(I.solar_share_elec, yr - 1);
  if (sNow && sPrev) add("india-solar-share", `Solar's share of India's electricity rose from ${fmt(sPrev, 1)}% in ${yr - 1} to ${fmt(sNow, 1)}% in ${yr}. World: ${fmt(at(W.solar_share_elec, yr), 1)}%.`, "solar_share_elec", ["India", "World"]);
  const cNow = at(I.coal_share_elec, yr), cW = at(W.coal_share_elec, yr);
  if (cNow && cW) add("india-coal", `Coal still made ${fmt(cNow, 1)}% of India's electricity in ${yr}, against a world average of ${fmt(cW, 1)}%.`, "coal_share_elec", ["India", "World"]);
  const ciI = at(I.carbon_intensity_elec, yr), ciW = at(W.carbon_intensity_elec, yr), ci10 = at(I.carbon_intensity_elec, yr - 10);
  if (ciI && ciW) add("india-grid-ci", `Every kWh on India's grid emitted about ${fmt(ciI, 0)} g of CO₂ in ${yr}${ci10 ? ` (${fmt(ci10, 0)} g in ${yr - 10})` : ""}; the world average was ${fmt(ciW, 0)} g. A kWh saved in India avoids ~${fmt(ciI / ciW, 1)}× the CO₂ of an average kWh worldwide.`, "carbon_intensity_elec", ["India", "World"]);
  const dNow = at(I.electricity_demand, yr), d10 = at(I.electricity_demand, yr - 10);
  if (dNow && d10) add("india-demand-10y", `India's electricity demand reached ${fmt(dNow, 0)} TWh in ${yr}, up ${fmt((dNow / d10 - 1) * 100, 0)}% in ten years (a compound ${fmt((Math.pow(dNow / d10, 0.1) - 1) * 100, 1)}% a year).`, "electricity_demand", ["India"]);
  const pcI = at(I.per_capita_electricity, yr), pcW = at(W.per_capita_electricity, yr), pcUS = at(series["United States"]?.per_capita_electricity || [], yr);
  if (pcI && pcW) add("india-per-capita", `India generated ~${fmt(pcI, 0)} kWh of electricity per person in ${yr}: ${fmt(pcI / pcW * 100, 0)}% of the world average${pcUS ? ` and ${fmt(pcI / pcUS * 100, 0)}% of the US figure` : ""}. Most of India's demand growth is still ahead.`, "per_capita_electricity", ["India", "World", "United States"].filter((c) => series[c]));
  const rNow = at(I.renewables_share_elec, yr), rW = at(W.renewables_share_elec, yr);
  if (rNow && rW) add("india-re-share", `Renewables (incl. hydro) supplied ${fmt(rNow, 1)}% of India's electricity in ${yr}; world: ${fmt(rW, 1)}%.`, "renewables_share_elec", ["India", "World"]);
  const wsI = at(I.wind_electricity, yr), ssI = solarNow;
  if (wsI && ssI) add("india-solar-vs-wind", `In ${yr} India's solar output (${fmt(ssI, 0)} TWh) was ${fmt(ssI / wsI, 1)}× its wind output (${fmt(wsI, 0)} TWh).`, "solar_electricity", ["India"]);
  return out;
}

export async function fetchStats() {
  const rows = parseCsv(await get(SRC, { timeout: 120000 }));
  const series = {};
  let latestYear = 0;
  for (const r of rows) {
    if (!config.countries.includes(r.country)) continue;
    const y = Number(r.year);
    if (y < config.statsFromYear) continue;
    for (const m of Object.keys(METRICS)) {
      if (r[m] === "" || r[m] == null) continue;
      ((series[r.country] ??= {})[m] ??= []).push([y, Number(r[m])]);
      if (y > latestYear) latestYear = y;
    }
  }
  for (const c of Object.values(series)) for (const s of Object.values(c)) s.sort((a, b) => a[0] - b[0]);
  const stats = {
    fetched: today(),
    latestYear,
    source: { name: "Our World in Data – Energy dataset (Ember, Energy Institute, EIA)", url: SRC_PAGE },
    metrics: METRICS,
    series,
    nuggets: nuggets(series),
  };
  return stats;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const s = await fetchStats();
  console.log(`stats: ${Object.keys(s.series).length} countries, latest ${s.latestYear}, ${s.nuggets.length} nuggets ->`, writeDataJs("stats", "STATS", s));
}
