{
const S = window.STATS, D = window.DEEP || {}, N = window.NEWS || { items: [], themes: [] }, E = window.EVERYDAY, T = window.TOPICS || [];
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};
const toast = (msg) => { const t = $("toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 2400); };
async function copy(text, msg) { try { await navigator.clipboard.writeText(text); toast(msg); } catch { toast("Copy was blocked here: select the text and copy it by hand."); } }

/* ---------- numbers ---------- */
function big(n) {
  const a = Math.abs(n);
  const r = (x) => x >= 100 ? Math.round(x).toLocaleString("en-IN") : x >= 10 ? x.toFixed(1).replace(/\.0$/, "") : x.toFixed(2).replace(/\.?0+$/, "");
  if (a >= 1e12) return `${r(n / 1e12)} lakh crore`;
  if (a >= 1e7) return `${r(n / 1e7)} crore`;
  if (a >= 1e5) return `${r(n / 1e5)} lakh`;
  if (a >= 100) return Math.round(n).toLocaleString("en-IN");
  return r(n);
}
const f = (v, d = 1) => v == null ? "–" : Number(v).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (a, b) => (a / b - 1) * 100;
const sgn = (v, d = 1) => `${v >= 0 ? "+" : "−"}${f(Math.abs(v), d)}`;
const lc = (s) => /^[A-Z][A-Z(]/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const mLabel = (ym) => `${MON[+ym.slice(5, 7) - 1]} ${ym.slice(2, 4)}`;
const mLong = (ym) => `${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][+ym.slice(5, 7) - 1]} ${ym.slice(0, 4)}`;

/* ---------- colours: one per entity, fixed ---------- */
const COL = {
  Coal: ["#5f6368", "#9aa0a6"], Gas: ["#f47230", "#e76624"], Nuclear: ["#6a4ce2", "#9887ef"], Wind: ["#00b894", "#00a888"], Hydro: ["#257de0", "#338ced"], Solar: ["#f2a600", "#d28e05"], Other: ["#ee7fac", "#e24d8b"],
  India: ["#257de0", "#338ced"], World: ["#f47230", "#e76624"], China: ["#00b894", "#00a888"], "United States": ["#f2a600", "#d28e05"], EU: ["#ee7fac", "#e24d8b"], "European Union (27)": ["#ee7fac", "#e24d8b"],
  Residential: ["#257de0", "#338ced"], Commercial: ["#f47230", "#e76624"], Industrial: ["#00b894", "#00a888"],
  s1: ["#257de0", "#338ced"], s2: ["#f47230", "#e76624"], s3: ["#00b894", "#00a888"], s4: ["#f2a600", "#d28e05"],
};
const dark = () => { const t = document.documentElement.dataset.theme; return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; };
const col = (k, forceLight) => (COL[k] || COL.s1)[!forceLight && dark() ? 1 : 0];
const SHORT = { "United States": "US", "European Union (27)": "EU-27" };
const nm = (c) => SHORT[c] || c;

/* ---------- data helpers ---------- */
const EM = D.ember?.areas || {};
const yearSum = (area, key, src) => {
  const a = EM[area]; const out = {};
  a.dates.forEach((d, i) => { const v = src ? a[key][src]?.[i] : a[key][i]; if (v == null) return; const y = d.slice(0, 4); (out[y] ??= { s: 0, n: 0 }); out[y].s += v; out[y].n++; });
  return out;
};
const lastN = (arr, n) => arr.slice(Math.max(0, arr.length - n));
const MIX = [["Coal", ["Coal"]], ["Gas", ["Gas", "Other fossil"]], ["Nuclear", ["Nuclear"]], ["Wind", ["Wind"]], ["Hydro", ["Hydro"]], ["Solar", ["Solar"]], ["Other", ["Bioenergy", "Other renewables"]]];
function mixSeries(area, months) {
  const a = EM[area], idx = lastN(a.dates.map((_, i) => i), months);
  return { x: idx.map((i) => mLabel(a.dates[i])), series: MIX.map(([name, srcs]) => ({ name, values: idx.map((i) => srcs.reduce((s, k) => s + (a.gen[k]?.[i] || 0), 0)) })) };
}
const states = () => (D.india?.states || []).filter((s) => s.genGWh > 0);
const sumFuel = (s, k) => (s.byFuelGWh?.[k] || 0);

/* ---------- chart specs: each returns {title, finding, type, unit, ...} ---------- */
const CHARTS = {
  "in-mix": () => {
    const m = mixSeries("India", 24), a = EM.India, i = a.dates.length - 1, d = a.dates[i];
    const coal = a.share.Coal[i], solar = a.share.Solar[i], solarPrev = a.share.Solar[i - 12];
    return { type: "stack", unit: "TWh", ...m, title: `India's electricity by source, monthly (TWh)`,
      finding: `In ${mLong(d)}, coal made ${f(coal)}% of India's electricity and solar ${f(solar)}% (${f(solarPrev)}% a year earlier).`, src: D.ember.source };
  },
  "in-demand": () => {
    const a = EM.India, yrs = [...new Set(a.dates.map((d) => d.slice(0, 4)))].slice(-3);
    const series = yrs.map((y, k) => ({ name: y, key: ["s3", "s2", "s1"][k + 3 - yrs.length], values: MON.map((_, m) => { const i = a.dates.indexOf(`${y}-${String(m + 1).padStart(2, "0")}`); return i < 0 ? null : a.demand[i]; }) }));
    const i = a.dates.length - 1, d = a.dates[i], ch = pct(a.demand[i], a.demand[i - 12]);
    return { type: "line", unit: "TWh", x: MON, series, title: "India's electricity demand by month (TWh)", finding: `India used ${f(a.demand[i], 0)} TWh of electricity in ${mLong(d)}, ${sgn(ch)}% on the same month a year earlier.`, src: D.ember.source, labelEnd: true };
  },
  "in-states": () => {
    const L = states().sort((x, y) => y.genGWh - x.genGWh).slice(0, 12);
    return { type: "hbar", unit: "TWh", rows: L.map((s) => ({ name: s.name, value: s.genGWh / 1000, sub: `${f(sumFuel(s, "Coal") / s.genGWh * 100, 0)}% coal` })), title: `Electricity generated by state, ${D.india.period} (TWh)`,
      finding: `${L[0].name}, ${L[1].name} and ${L[2].name} each generated about ${f(L[2].genGWh / 1000, 0)}–${f(L[0].genGWh / 1000, 0)} TWh in the 12 months to ${mLong(D.india.period.slice(-7))}.`, src: D.india.source };
  },
  "us-price": () => {
    const Y = D.eia.yearly, x = Y.map((r) => String(r.year)), last = Y.at(-1), base = Y.find((r) => r.year === 2020) || Y[0];
    return { type: "line", unit: "¢/kWh", x, series: [["Residential", "res"], ["Commercial", "com"], ["Industrial", "ind"]].map(([n, k]) => ({ name: n, values: Y.map((r) => r[k]) })), labelEnd: true,
      title: "US average electricity price by customer type (US cents per kWh)", finding: `US homes paid an average ${f(last.res, 2)}¢ per kWh in ${last.year}, up ${f(pct(last.res, base.res), 0)}% since ${base.year}.`, src: D.eia.source };
  },
  "us-states": () => {
    const L = D.eia.states.filter((s) => s.all).sort((a, b) => b.all - a.all), top = L.slice(0, 8), bot = L.slice(-4).reverse();
    const nat = D.eia.monthly.at(-1);
    return { type: "hbar", unit: "¢/kWh", rows: [...top, ...bot].map((s, i) => ({ name: s.name, value: s.all, sub: `homes ${f(s.res, 1)}¢`, gapBefore: i === top.length })), title: `Highest and lowest average electricity prices by state, ${D.eia.statesPeriod} (US cents per kWh, all customers)`,
      finding: `In ${D.eia.statesPeriod}, electricity cost ${f(top[0].all, 1)}¢/kWh in ${top[0].name} but ${f(bot[0].all, 1)}¢ in ${bot[0].name}: ${f(top[0].all / bot[0].all, 1)}× apart. US average: ${f(nat.all, 2)}¢.`, src: D.eia.source };
  },
  "us-mix": () => {
    const yrs = Object.entries(yearSum("United States", "total")).filter(([, v]) => v.n === 12).map(([y]) => y);
    const share = (k) => { const g = yearSum("United States", "gen", k), t = yearSum("United States", "total"); return yrs.map((y) => g[y].s / t[y].s * 100); };
    const series = [{ name: "Gas", values: share("Gas") }, { name: "Coal", values: share("Coal") }, { name: "Nuclear", values: share("Nuclear") }, { name: "Wind", values: share("Wind") }, { name: "Solar", values: share("Solar") }];
    const last = yrs.length - 1;
    return { type: "line", unit: "%", x: yrs, series, labelEnd: true, title: "Share of US electricity by source (%)", finding: `In ${yrs[last]}, gas made ${f(series[0].values[last], 0)}% of US electricity; wind and solar together ${f(series[3].values[last] + series[4].values[last], 0)}%, more than coal's ${f(series[1].values[last], 0)}%.`, src: D.ember.source };
  },
  "us-demand": () => {
    const y = Object.entries(yearSum("United States", "demand")).filter(([, v]) => v.n === 12);
    const x = y.map(([k]) => k), v = y.map(([, o]) => o.s);
    return { type: "bars", unit: "TWh", x, values: v, title: "US electricity demand per year (TWh)", finding: `US electricity demand was ${f(v.at(-1), 0)} TWh in ${x.at(-1)}, ${sgn(pct(v.at(-1), v[0]))}% on ${x[0]}.`, src: D.ember.source };
  },
  "w-coal-re": () => {
    const w = S.series.World, yrs = w.renewables_share_elec.map((p) => String(p[0]));
    const series = [{ name: "Coal", values: w.coal_share_elec.map((p) => p[1]) }, { name: "Renewables", key: "Wind", values: w.renewables_share_elec.map((p) => p[1]) }, { name: "Solar", values: w.solar_share_elec.map((p) => p[1]) }];
    const i = yrs.length - 1;
    return { type: "line", unit: "%", x: yrs, series, labelEnd: true, title: "Share of the world's electricity (%)", finding: `In ${yrs[i]}, renewables made ${f(series[1].values[i])}% of the world's electricity and coal ${f(series[0].values[i])}%.`, src: S.source };
  },
  "w-solar": () => {
    const cs = ["China", "United States", "European Union (27)", "India"], yrs = S.series.World.solar_electricity.map((p) => p[0]).filter((y) => y >= 2012).map(String);
    const series = cs.map((c) => ({ name: nm(c), key: c, values: yrs.map((y) => S.series[c]?.solar_electricity?.find((p) => String(p[0]) === y)?.[1] ?? null) }));
    const i = yrs.length - 1;
    return { type: "line", unit: "TWh", x: yrs, series, labelEnd: true, title: "Solar electricity generated (TWh)", finding: `China generated ${f(series[0].values[i], 0)} TWh of solar power in ${yrs[i]}, more than the US, EU and India combined (${f(series[1].values[i] + series[2].values[i] + series[3].values[i], 0)} TWh).`, src: S.source };
  },
  "co2-pc": () => {
    const cs = ["United States", "China", "European Union (27)", "World", "India"], C = D.co2.series, yrs = C.India.co2_per_capita.map((p) => String(p[0]));
    const series = cs.map((c) => ({ name: nm(c), key: c, values: yrs.map((y) => C[c]?.co2_per_capita?.find((p) => String(p[0]) === y)?.[1] ?? null) }));
    const i = yrs.length - 1;
    return { type: "line", unit: "t CO₂ per person", x: yrs, series, labelEnd: true, title: "CO₂ emissions per person, fossil fuels and industry (tonnes)", finding: `The average Indian emitted ${f(series[4].values[i], 1)} t of CO₂ in ${yrs[i]}, against ${f(series[0].values[i], 1)} t for an American and ${f(series[3].values[i], 1)} t worldwide.`, src: D.co2.source };
  },
  "ai-pue": () => {
    const it = 100, h = 8760, rows = [1.2, 1.4, 1.6, 1.8, 2.0].map((p) => ({ name: `PUE ${p.toFixed(1)}`, value: it * p * h / 1000, sub: `${f((p - 1) * it * h / 1000, 0)} GWh overhead` }));
    return { type: "hbar", unit: "GWh a year", rows, title: "A 100 MW IT load, running all year: total facility energy by PUE (GWh)", finding: `Every 0.1 of PUE on a 100 MW data centre is ${f(0.1 * it * h / 1000, 0)} GWh a year: at ₹7 per unit that's about ₹${f(0.1 * it * h * 1000 * 7 / 1e7, 0)} crore.`, src: { name: "Engineering calculation: IT load × PUE × 8,760 h", url: "" } };
  },
  "t-iex": () => {
    const B = D.iex.blocks, x = B.map((b) => b[0]), v = B.map((b) => b[1] / 1000);
    const solar = B.filter((b) => b[0] >= "10:00" && b[0] < "16:00"), eve = B.filter((b) => b[0] >= "18:00" && b[0] < "23:00");
    const avg = (L) => L.reduce((s, b) => s + b[1], 0) / L.length / 1000, mx = Math.max(...v), mn = Math.min(...v);
    return { type: "area", unit: "₹/kWh", x, values: v, title: `IEX day-ahead clearing price for ${new Date(D.iex.deliveryDate + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}, by 15-minute block (₹ per kWh)`,
      finding: `For ${new Date(D.iex.deliveryDate + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" })}, power on India's exchange averages ₹${f(avg(eve), 2)}/kWh from 6 to 11 pm but ₹${f(avg(solar), 2)} from 10 am to 4 pm, ${f(avg(eve) / avg(solar), 1)}× apart (range ₹${f(mn, 2)}–₹${f(mx, 2)}).`,
      src: D.iex.source, extra: { solar: avg(solar), eve: avg(eve), mx, mn } };
  },
  "e-affinity": () => {
    const x = [], cube = [], lin = [];
    for (let s = 50; s <= 100; s += 5) { x.push(`${s}%`); cube.push(Math.pow(s / 100, 3) * 100); lin.push(s); }
    return { type: "line", unit: "% of full power", x, series: [{ name: "Power if it fell in step with speed", key: "Coal", values: lin }, { name: "Actual fan/pump power (cube law)", key: "s1", values: cube }], title: "Fan and pump power vs speed (% of full-speed power)",
      finding: "Slow a fan or pump to 80% speed and it needs only about 51% of full power (0.8³); at 60% speed, about 22%.", src: { name: "Fan and pump affinity laws (ideal; real savings lower due to static head and drive losses)", url: "" } };
  },
  "e-chiller": () => {
    const tr = 500, h = 4000, tariff = 9, rows = [0.55, 0.65, 0.8, 1.0].map((k) => ({ name: `${k.toFixed(2)} kW/TR`, value: tr * k * h * tariff / 1e5, sub: `${f(tr * k * h / 1e5, 1)} lakh kWh` }));
    return { type: "hbar", unit: "₹ lakh a year", rows, title: "Annual running cost of a 500 TR chiller plant by efficiency (₹ lakh, 4,000 h at ₹9/kWh)",
      finding: `Taking a 500 TR plant from 1.0 to 0.65 kW/TR saves ${f(tr * 0.35 * h / 1e5, 0)} lakh units a year: about ₹${f(tr * 0.35 * h * tariff / 1e5, 0)} lakh at ₹9 per unit.`, src: { name: "Engineering calculation: TR × kW/TR × hours × tariff. Assumptions shown in the title; use your own.", url: "" } };
  },
  "c-states": () => {
    const L = states().filter((s) => s.genGWh > 20000 && s.intensity).sort((a, b) => b.intensity - a.intensity);
    return { type: "hbar", unit: "g CO₂/kWh", rows: L.map((s) => ({ name: s.name, value: s.intensity, sub: `${f(s.genGWh / 1000, 0)} TWh` })), title: `Carbon intensity of electricity generated in each state, ${D.india.period} (g CO₂ per kWh, states over 20 TWh)`,
      finding: `A unit generated in ${L[0].name} emitted ${f(L[0].intensity, 0)} g of CO₂; in ${L.at(-1).name}, ${f(L.at(-1).intensity, 0)} g. Same kWh, ${f(L[0].intensity / L.at(-1).intensity, 1)}× the carbon.`, src: D.india.source };
  },
  "c-grid": () => {
    const a = EM.India, idx = lastN(a.dates.map((_, i) => i), 48), x = idx.map((i) => mLabel(a.dates[i])), v = idx.map((i) => a.intensity[i]);
    const lo = Math.min(...v), hi = Math.max(...v), iLo = v.indexOf(lo), iHi = v.indexOf(hi);
    return { type: "line", unit: "g CO₂e/kWh", x, series: [{ name: "India", values: v }], title: "Carbon intensity of India's electricity, monthly (g CO₂e per kWh, lifecycle)",
      finding: `India's grid ranged from ${f(lo, 0)} g CO₂e/kWh (${x[iLo]}) to ${f(hi, 0)} g (${x[iHi]}) over four years: monsoon hydro and wind clean it up each year.`, src: D.ember.source };
  },
  "r-cap": () => {
    const n = D.india.national, idx = n.dates.map((_, i) => i).filter((i) => n.solarMW[i] != null);
    const x = idx.map((i) => mLabel(n.dates[i])), sol = idx.map((i) => n.solarMW[i] / 1000), wind = idx.map((i) => n.windMW[i] / 1000);
    const k = x.length - 1, k12 = k - 12;
    return { type: "line", unit: "GW", x, series: [{ name: "Solar", values: sol }, { name: "Wind", values: wind }], labelEnd: true, title: "India's installed solar and wind capacity (GW)",
      finding: `India had ${f(sol[k], 0)} GW of solar by ${mLong(n.dates[idx[k]])}, up ${f(sol[k] - sol[k12], 0)} GW in a year; wind stood at ${f(wind[k], 0)} GW.`, src: D.india.source };
  },
  "r-states": () => {
    const L = states().filter((s) => s.capMW?.Solar).sort((a, b) => b.capMW.Solar - a.capMW.Solar).slice(0, 10);
    const tot = states().reduce((s, x) => s + (x.capMW?.Solar || 0), 0);
    return { type: "hbar", unit: "GW", rows: L.map((s) => ({ name: s.name, value: s.capMW.Solar / 1000, sub: `wind ${f((s.capMW.Wind || 0) / 1000, 1)} GW` })), title: `Installed solar capacity by state, ${mLong(D.india.capacityAsOf)} (GW)`,
      finding: `${L[0].name} and ${L[1].name} alone hold ${f((L[0].capMW.Solar + L[1].capMW.Solar) / tot * 100, 0)}% of India's solar capacity.`, src: D.india.source };
  },
  "r-share": () => {
    const a = EM.India, idx = lastN(a.dates.map((_, i) => i), 48), x = idx.map((i) => mLabel(a.dates[i]));
    const series = [{ name: "Solar", values: idx.map((i) => a.share.Solar[i]) }, { name: "Wind", values: idx.map((i) => a.share.Wind[i]) }, { name: "Hydro", values: idx.map((i) => a.share.Hydro[i]) }];
    const i = idx.at(-1), best = Math.max(...series[0].values);
    return { type: "line", unit: "%", x, series, labelEnd: true, title: "Share of India's electricity from solar, wind and hydro, monthly (%)", finding: `Solar's best month so far supplied ${f(best)}% of India's electricity; in ${mLong(a.dates[i])} it was ${f(a.share.Solar[i])}%.`, src: D.ember.source };
  },
};
// Charts built from a topic's verified facts (topics.js), e.g. projections or a timeline.
function factChart(t, id) {
  const c = t.factCharts?.find((x) => x.id === id); if (!c) return null;
  return { ...c, src: { name: c.srcName, url: c.srcUrl } };
}
function spec(t, id) { try { return CHARTS[id] ? CHARTS[id]() : factChart(t, id); } catch (e) { console.warn(id, e); return null; } }

/* ---------- SVG drawing (same code for the page and the post image) ---------- */
function ticks(lo, hi) {
  const span = hi - lo || 1, step = Math.pow(10, Math.floor(Math.log10(span)));
  const nice = [1, 2, 2.5, 5, 10].map((k) => k * step).find((s) => span / s <= 5) || step * 10;
  const a = Math.floor(lo / nice) * nice, b = Math.ceil(hi / nice) * nice, out = [];
  for (let v = a; v <= b + 1e-9; v += nice) out.push(+v.toFixed(6));
  return out;
}
const tf = (v) => Math.abs(v) >= 1000 ? Math.round(v).toLocaleString("en-IN") : String(+v.toFixed(2));
function draw(sp, W, H, o = {}) {
  const ink = o.light ? "#12201c" : "var(--ink)", mute = o.light ? "#4d5d58" : "var(--mute)", line = o.light ? "#dfe6e3" : "var(--line)", bg = o.light ? "#fff" : "var(--bg)";
  const fs = o.fs || 13, C = (k) => col(k, o.light);
  const txt = (x, y, s, a = "start", cls = "", w = 400, c = mute) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${cls === "lab" ? fs + 1 : fs}" font-weight="${w}" fill="${c}" ${cls === "lab" ? `paint-order="stroke" stroke="${bg}" stroke-width="${fs / 3}"` : ""}>${esc(s)}</text>`;
  let s = "";
  if (sp.type === "hbar") {
    const rows = sp.rows, labW = Math.min(W * 0.36, fs * 11), valW = fs * (W > 520 && rows.some((r) => r.sub) ? 10 : 4.6), gap = rows.some((r) => r.gapBefore) ? fs * 1.4 : 0;
    const rh = Math.min(fs * 2.6, (H - gap) / rows.length), mx = Math.max(...rows.map((r) => r.value)), bw = W - labW - valW;
    let y = 0;
    rows.forEach((r, i) => {
      if (r.gapBefore) { s += `<line x1="0" x2="${W}" y1="${y + gap / 2}" y2="${y + gap / 2}" stroke="${line}" stroke-dasharray="4 4"/>`; y += gap; }
      const w = Math.max(2, r.value / mx * bw), bh = Math.min(rh * 0.56, fs * 1.4), cy = y + rh / 2;
      s += txt(labW - 8, cy + fs * 0.35, r.name.length > 22 && W < 520 ? r.name.slice(0, 20) + "…" : r.name, "end", "", 500, ink);
      s += `<rect x="${labW}" y="${cy - bh / 2}" width="${w}" height="${bh}" rx="3" fill="${C(sp.key || (i === 0 ? "s1" : "s1"))}"/>`;
      s += txt(labW + w + 6, cy + fs * 0.35, `${tf(r.value)}${r.sub && W > 520 ? "  ·  " + r.sub : ""}`, "start", "", 600, ink);
      y += rh;
    });
    return s;
  }
  if (sp.type === "timeline") {
    const ev = sp.events, d0 = Date.parse(ev[0].date), d1 = Date.parse(ev.at(-1).date), L = fs * 1, R = fs * 1, axY = fs * 2.2;
    const X = (d) => L + (Date.parse(d) - d0) / (d1 - d0 || 1) * (W - L - R);
    s += `<line x1="${L}" x2="${W - R}" y1="${axY}" y2="${axY}" stroke="${mute}" stroke-width="2"/>`;
    const yrs = []; for (let y = new Date(d0).getFullYear(); y <= new Date(d1).getFullYear() + 1; y++) yrs.push(y);
    yrs.forEach((y) => { const x = X(`${y}-01-01`); if (x >= L - 1 && x <= W - R + 1) s += `<line x1="${x}" x2="${x}" y1="${axY - 5}" y2="${axY + 5}" stroke="${mute}"/>` + txt(x, axY - 10, String(y), "middle", "", 600, ink); });
    const rowH = (H - axY - fs) / ev.length;
    ev.forEach((e, i) => {
      const x = X(e.date), y = axY + fs * 1.2 + i * rowH, right = x < W * 0.55;
      s += `<line x1="${x}" x2="${x}" y1="${axY}" y2="${y + fs * 0.3}" stroke="${line}"/><circle cx="${x}" cy="${axY}" r="${fs * 0.4}" fill="${C(e.key || "s1")}"/>`;
      s += `<circle cx="${x}" cy="${y}" r="${fs * 0.3}" fill="${C(e.key || "s1")}"/>`;
      s += txt(right ? x + 8 : x - 8, y + fs * 0.35, `${new Date(e.date + "T00:00").toLocaleDateString("en-IN", { month: "short", year: "numeric" })}: ${e.label}`, right ? "start" : "end", "lab", 500, ink);
    });
    return s;
  }
  // x-axis charts: line, stack, bars, area
  const narrow = W < 520, labelEnd = sp.labelEnd && sp.series, Lm = fs * 3.4, Rm = labelEnd ? Math.min(W * 0.3, fs * (narrow ? 6.5 : 10)) : fs, Tm = fs * 0.6, Bm = fs * 2.2;
  const n = sp.x.length;
  let lo = 0, hi = 0;
  if (sp.type === "stack") hi = Math.max(...sp.x.map((_, i) => sp.series.reduce((a, se) => a + (se.values[i] || 0), 0)));
  else if (sp.series) { const all = sp.series.flatMap((se) => se.values).filter((v) => v != null); hi = Math.max(...all); lo = Math.min(0, ...all); if (sp.unit?.includes("CO₂e") || sp.zoom) lo = Math.min(...all) * 0.9; }
  else hi = Math.max(...sp.values);
  const tk = ticks(lo, hi); lo = tk[0]; hi = tk.at(-1);
  const band = sp.type === "stack" || sp.type === "bars";
  const X = (i) => band ? Lm + (i + 0.5) * (W - Lm - Rm) / n : Lm + i / Math.max(1, n - 1) * (W - Lm - Rm);
  const Y = (v) => Tm + (1 - (v - lo) / (hi - lo || 1)) * (H - Tm - Bm);
  tk.forEach((v) => { s += `<line x1="${Lm}" x2="${W - Rm}" y1="${Y(v)}" y2="${Y(v)}" stroke="${line}"/>` + txt(Lm - 6, Y(v) + fs * 0.35, tf(v), "end"); });
  const every = Math.ceil(n / (narrow ? 5 : 10));
  sp.x.forEach((lab, i) => { if (i % every === 0 || i === n - 1 && n < 14) s += txt(X(i), H - fs * 0.5, lab, "middle"); });
  if (sp.type === "stack") {
    const bw = (W - Lm - Rm) / n * 0.78;
    sp.x.forEach((_, i) => { let acc = 0; sp.series.forEach((se) => { const v = se.values[i] || 0; if (v <= 0) return; const y0 = Y(acc), y1 = Y(acc + v); s += `<rect x="${X(i) - bw / 2}" y="${y1}" width="${bw}" height="${Math.max(0, y0 - y1 - 1)}" fill="${C(se.key || se.name)}"/>`; acc += v; }); });
  } else if (sp.type === "bars") {
    const bw = (W - Lm - Rm) / n * 0.62;
    sp.values.forEach((v, i) => { s += `<rect x="${X(i) - bw / 2}" y="${Y(v)}" width="${bw}" height="${Y(lo) - Y(v)}" rx="3" fill="${C("s1")}"/>`; });
    sp.values.forEach((v, i) => { if (n <= 8 || i === n - 1) s += txt(X(i), Y(v) - 6, tf(v), "middle", "lab", 600, ink); });
  } else if (sp.type === "area") {
    const pts = sp.values.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`);
    s += `<path d="M${X(0)},${Y(lo)} L${pts.join(" L")} L${X(n - 1)},${Y(lo)} Z" fill="${C("s1")}" fill-opacity=".16"/><path d="M${pts.join(" L")}" fill="none" stroke="${C("s1")}" stroke-width="${o.light ? 5 : 2.5}" stroke-linejoin="round"/>`;
    const mi = sp.values.indexOf(Math.max(...sp.values)), ni = sp.values.indexOf(Math.min(...sp.values));
    s += txt(X(mi), Y(sp.values[mi]) - 8, `₹${f(sp.values[mi], 2)} at ${sp.x[mi]}`, mi > n * 0.7 ? "end" : "middle", "lab", 600, ink);
    s += txt(X(ni), Y(sp.values[ni]) + fs * 1.4, `₹${f(sp.values[ni], 2)} at ${sp.x[ni]}`, "middle", "lab", 600, ink);
  } else {
    sp.series.forEach((se) => {
      let d = "", pen = false; se.values.forEach((v, i) => { if (v == null) { pen = false; return; } d += `${pen ? "L" : "M"}${X(i).toFixed(1)},${Y(v).toFixed(1)}`; pen = true; });
      s += `<path d="${d}" fill="none" stroke="${C(se.key || se.name)}" stroke-width="${o.light ? 6 : 2.5}" stroke-linejoin="round" stroke-linecap="round"/>`;
    });
    if (labelEnd) {
      const ends = sp.series.map((se) => { let i = se.values.length - 1; while (i > 0 && se.values[i] == null) i--; return { se, i, y: Y(se.values[i]), v: se.values[i] }; }).sort((a, b) => a.y - b.y);
      for (let k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < fs * 1.25) ends[k].y = ends[k - 1].y + fs * 1.25;
      ends.forEach((e) => { s += `<circle cx="${X(e.i)}" cy="${Y(e.v)}" r="${fs * 0.28}" fill="${C(e.se.key || e.se.name)}"/>` + txt(W - Rm + 8, e.y + fs * 0.35, `${narrow && e.se.name.length > 9 ? e.se.name.slice(0, 8) + "…" : e.se.name} ${tf(e.v)}`, "start", "lab", 600, ink); });
    }
  }
  s += `<rect class="hit" x="${Lm}" y="${Tm}" width="${W - Lm - Rm}" height="${H - Tm - Bm}" fill="transparent"/>`;
  return s;
}
function legend(sp) {
  if (!sp.series || sp.series.length < 2 || (sp.labelEnd && sp.type === "line" && sp.series.length <= 5)) return "";
  return `<div class="legend">${sp.series.map((se) => `<span><i class="sw" style="background:${col(se.key || se.name)}"></i>${esc(se.name)}</span>`).join("")}</div>`;
}
function table(sp) {
  if (sp.type === "hbar") return `<table><thead><tr><th>Name</th><th class="n">${esc(sp.unit)}</th><th>Note</th></tr></thead><tbody>${sp.rows.map((r) => `<tr><td>${esc(r.name)}</td><td class="n">${tf(r.value)}</td><td>${esc(r.sub || "")}</td></tr>`).join("")}</tbody></table>`;
  if (sp.type === "timeline") return `<table><tbody>${sp.events.map((e) => `<tr><td class="n">${esc(e.date)}</td><td>${esc(e.label)}</td></tr>`).join("")}</tbody></table>`;
  const cols = sp.series || [{ name: sp.unit, values: sp.values }];
  return `<table><thead><tr><th></th>${cols.map((c) => `<th class="n">${esc(c.name)}</th>`).join("")}</tr></thead><tbody>${sp.x.map((x, i) => `<tr><td>${esc(x)}</td>${cols.map((c) => `<td class="n">${c.values[i] == null ? "–" : tf(c.values[i])}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

/* ---------- state ---------- */
const st = Object.assign({ topic: T[0]?.id, chart: null, head: null, obj: null, objAuto: true, format: "current", use: {} }, store.get("eps.state.v2", {}));
let draftEdited = store.get("eps.draft.v1", null);
const save = () => store.set("eps.state.v2", st);
const topic = () => T.find((t) => t.id === st.topic) || T[0];
const log = () => store.get("eps.series.v1", []);
$("seriesName").value = store.get("eps.series.name", "Energy in everyday things");
$("seriesName").addEventListener("input", () => { store.set("eps.series.name", $("seriesName").value); renderPost(); });

/* ---------- topic tabs and brief ---------- */
function renderTabs() { $("tabs").innerHTML = T.map((t) => `<button class="tab" data-t="${t.id}" aria-pressed="${t.id === st.topic}">${esc(t.label)}</button>`).join(""); }
$("tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (!b) return; st.topic = b.dataset.t; st.chart = null; st.head = null; st.objAuto = true; draftEdited = null; save(); window.carReset?.(); renderBrief(); });
let cur = null;
function chartId() { const t = topic(); if (!t.charts.includes(st.chart)) st.chart = t.charts[0]; return st.chart; }
function facts() {
  const t = topic(), sp = cur;
  const list = [];
  if (sp) list.push({ id: "chart", text: sp.finding, source: sp.src?.name, url: sp.src?.url, tag: "From the chart" });
  (t.facts || []).forEach((x, i) => list.push({ id: `f${i}`, text: x.text, source: x.source, url: x.url, period: x.period }));
  return list;
}
const used = () => { const u = st.use[st.topic] ?? ["chart", "f0"]; return facts().filter((x) => u.includes(x.id)); };
function renderBrief() {
  const t = topic(); renderTabs();
  $("dek").textContent = t.dek;
  $("chartTabs").innerHTML = t.charts.map((id) => { const sp = spec(t, id); return sp ? `<button class="chip" data-c="${id}" aria-pressed="${id === chartId()}">${esc(sp.short || shortTitle(sp.title))}</button>` : ""; }).join("");
  renderChart(); renderFacts(); renderEng(); renderHeads(); renderObjects(); renderPost();
}
const shortTitle = (s) => s.replace(/\s*\(.*$/, "").replace(/, (monthly|by month).*$/i, "").slice(0, 48);
$("chartTabs").addEventListener("click", (e) => { const b = e.target.closest("[data-c]"); if (!b) return; st.chart = b.dataset.c; draftEdited = null; save(); [...$("chartTabs").children].forEach((c) => c.setAttribute("aria-pressed", c.dataset.c === st.chart)); renderChart(); renderFacts(); renderPost(); });
function renderChart() {
  cur = spec(topic(), chartId());
  if (!cur) { $("finding").textContent = "This chart's data isn't available in the current refresh."; $("chart").innerHTML = ""; return; }
  $("finding").textContent = cur.finding;
  $("chartTitle").textContent = cur.title;
  $("legend").innerHTML = legend(cur);
  $("chartSrc").innerHTML = cur.src?.url ? `Source: <a href="${esc(cur.src.url)}" target="_blank" rel="noopener">${esc(cur.src.name)}</a>` : `Source: ${esc(cur.src?.name || "")}`;
  $("tableView").innerHTML = table(cur);
  $("fig").style.height = cur.type === "hbar" ? `${Math.max(260, cur.rows.length * 30 + (cur.rows.some((r) => r.gapBefore) ? 20 : 0))}px` : cur.type === "timeline" ? `${Math.max(300, cur.events.length * 46 + 50)}px` : "";
  drawNow();
}
function drawNow() { const svg = $("chart"); if (!cur) return; const W = svg.clientWidth, H = svg.clientHeight; if (!W) return; svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.innerHTML = draw(cur, W, H); svg.setAttribute("aria-label", cur.title); }
const ro = new ResizeObserver(() => drawNow()); ro.observe($("fig"));
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", drawNow);
$("chart").addEventListener("pointermove", (e) => {
  if (!cur || !cur.x) return; const svg = $("chart"), r = svg.getBoundingClientRect(), px = e.clientX - r.left, W = r.width;
  const fs = 13, Lm = fs * 3.4, Rm = cur.labelEnd && cur.series ? Math.min(W * 0.3, fs * (W < 520 ? 6.5 : 10)) : fs, n = cur.x.length, band = cur.type === "stack" || cur.type === "bars";
  const i = Math.max(0, Math.min(n - 1, band ? Math.floor((px - Lm) / ((W - Lm - Rm) / n)) : Math.round((px - Lm) / ((W - Lm - Rm) / Math.max(1, n - 1)))));
  if (px < Lm || px > W - Rm) { $("tip").style.display = "none"; return; }
  const rows = cur.series ? cur.series.map((se) => `<div><i class="sw" style="background:${col(se.key || se.name)}"></i>${esc(se.name)}: <b>${se.values[i] == null ? "–" : tf(se.values[i])}</b></div>`).join("") + (cur.type === "stack" ? `<div>Total: <b>${tf(cur.series.reduce((a, se) => a + (se.values[i] || 0), 0))}</b></div>` : "") : `<div><b>${tf(cur.values[i])}</b> ${esc(cur.unit)}</div>`;
  const tip = $("tip"); tip.innerHTML = `<b>${esc(cur.x[i])}</b>${rows}`; tip.style.display = "block";
  tip.style.left = Math.max(0, Math.min(px + 14, r.width - tip.offsetWidth - 4)) + "px"; tip.style.top = "8px";
});
$("chart").addEventListener("pointerleave", () => { $("tip").style.display = "none"; });

/* ---------- post image: 1200 × 1200, light ---------- */
$("makeImg").addEventListener("click", () => {
  if (!cur) return;
  const Z = 1200, P = 70, top = 300, body = draw(cur, Z - 2 * P, Z - top - 150, { light: true, fs: 26 });
  const wrap = (s, n) => { const w = s.split(" "), L = [""]; w.forEach((x) => { if ((L.at(-1) + " " + x).length > n) L.push(x); else L[L.length - 1] = (L.at(-1) + " " + x).trim(); }); return L; };
  const title = wrap(cur.title, 46).slice(0, 3);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Z}" height="${Z}" font-family="Inter, Arial, sans-serif"><rect width="${Z}" height="${Z}" fill="#fff"/><rect width="${Z}" height="${top - 40}" fill="#00463c"/>
    <text x="${P}" y="84" font-size="28" font-weight="600" fill="#e6f5c8">${esc($("seriesName").value.trim() || "Energy in everyday things")} · ${esc(topic().label)}</text>
    ${title.map((l, i) => `<text x="${P}" y="${142 + i * 46}" font-size="40" font-weight="700" fill="#fff">${esc(l)}</text>`).join("")}
    <g transform="translate(${P},${top})">${body}</g>
    <text x="${P}" y="${Z - 60}" font-size="22" fill="#4d5d58">Source: ${esc((cur.src?.name || "").slice(0, 90))}</text></svg>`;
  const img = new Image();
  img.onload = () => { const cv = document.createElement("canvas"); cv.width = Z; cv.height = Z; cv.getContext("2d").drawImage(img, 0, 0); $("imgOut").innerHTML = `<img src="${cv.toDataURL("image/png")}" alt="${esc(cur.title)}"><p class="note">Right-click or long-press to save, then attach it to your post. 1200 × 1200 px.</p>`; };
  img.onerror = () => toast("Couldn't draw the image in this browser");
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
});
$("showTable").addEventListener("click", () => { const tv = $("tableView"); tv.hidden = !tv.hidden; $("showTable").textContent = tv.hidden ? "Show the numbers" : "Hide the numbers"; });

/* ---------- facts, engineering numbers, headlines ---------- */
function renderFacts() {
  const u = st.use[st.topic] ?? ["chart", "f0"];
  $("facts").innerHTML = facts().map((x) => `<li><label><input type="checkbox" data-u="${x.id}" ${u.includes(x.id) ? "checked" : ""}><span>${x.tag ? `<b>${esc(x.tag)}:</b> ` : ""}${esc(x.text)} <small>${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.source)}</a>` : esc(x.source || "")}${x.period ? ` · ${esc(x.period)}` : ""}</small></span></label></li>`).join("");
}
$("facts").addEventListener("change", (e) => { const id = e.target.dataset.u; if (!id) return; const u = new Set(st.use[st.topic] ?? ["chart", "f0"]); e.target.checked ? u.add(id) : u.delete(id); st.use[st.topic] = [...u]; draftEdited = null; save(); renderPost(); });
function engList() {
  const t = topic(), L = [...(t.eng || [])];
  if (t.id === "tariffs" && D.iex) { const x = CHARTS["t-iex"]().extra, mw = 1, h = 4; L.unshift({ q: `Shift 1 MW of flexible load for 4 hours from the evening to solar hours (exchange prices for ${D.iex.deliveryDate})`, sum: `1,000 kW × 4 h × (₹${f(x.eve, 2)} − ₹${f(x.solar, 2)}) per kWh`, a: `≈ ₹${big(mw * 1000 * h * (x.eve - x.solar))} a day` }); }
  return L;
}
function renderEng() { $("eng").innerHTML = engList().map((e) => `<div class="eng"><b>${esc(e.q)}</b><code>${esc(e.sum)}</code><span>${esc(e.a)}</span></div>`).join("") || `<p class="note">No worked numbers for this topic yet.</p>`; }
function renderHeads() {
  const L = N.items.filter((i) => i.theme === topic().theme);
  $("heads").innerHTML = L.length ? L.map((i) => `<button class="pick" data-h="${esc(i.url)}" aria-pressed="${i.url === st.head}">${esc(i.title)}<small>${esc(i.source)} · ${esc(i.date)}</small></button>`).join("") : `<p class="note">No headlines for this topic in the last refresh.</p>`;
  $("headsWhen").textContent = N.fetched ? `last ${10} days, fetched ${N.fetched}` : "";
}
$("heads").addEventListener("click", (e) => { const b = e.target.closest("[data-h]"); if (!b) return; st.head = st.head === b.dataset.h ? null : b.dataset.h; st.objAuto = true; draftEdited = null; save(); renderHeads(); renderObjects(); renderPost(); });
const head = () => N.items.find((i) => i.url === st.head);

/* ---------- everyday objects and formats ---------- */
function ranked() {
  const t = topic(), h = head(), text = `${h?.title || ""} ${t.label} ${t.dek} ${(t.keywords || []).join(" ")}`;
  return E.analogies.map((a) => ({ a, s: a.keywords.reduce((n, k) => n + (new RegExp(k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), /^[A-Z0-9]{2,5}$/.test(k) ? "" : "i").test(text) ? (k.length > 3 ? 2 : 1) : 0), 0) + ((t.objects || []).includes(a.id) ? 5 : 0) })).sort((x, y) => y.s - x.s);
}
function obj() { const r = ranked(); if (st.objAuto || !E.analogies.some((a) => a.id === st.obj)) st.obj = r[0].a.id; return E.analogies.find((a) => a.id === st.obj); }
function renderObjects() { const c = obj().id; $("objects").innerHTML = ranked().map(({ a, s }, i) => `<button class="pick" data-o="${a.id}" aria-pressed="${a.id === c}">${esc(a.object)}${i < 3 && s > 0 ? '<span class="tag">fits</span>' : ""}<small>explains ${esc(a.concept)}</small></button>`).join(""); }
$("objects").addEventListener("click", (e) => { const b = e.target.closest("[data-o]"); if (!b) return; st.obj = b.dataset.o; st.objAuto = false; draftEdited = null; save(); renderObjects(); renderPost(); });
const FORMATS = [
  { id: "current", label: "Current affairs", help: "This week's headline (or the chart's finding), explained with the object, with your facts and your take." },
  { id: "case", label: "Case study", help: "The data as a hook, then a real project of yours: site, problem, what changed, measured result. You fill the numbers." },
  { id: "poll", label: "Poll", help: "Short context with one number, plus a four-option LinkedIn poll (question up to 140 characters, options up to 30)." },
  { id: "post", label: "Data post", help: "Opens with the chart's finding, explains it with the object, lists the facts, ends with a question. Attach the chart image." },
  { id: "thought", label: "Thoughts", help: "Your opinion on the topic. The object makes the argument; the facts keep it honest." },
  { id: "future", label: "Future", help: "Where this is heading: the trend in the chart, what would change it, what you'll watch." },
  { id: "learning", label: "Learning & application", help: "Teach one concept through the object, show a worked number, give one thing to do this week." },
  { id: "compare", label: "Solutions compared", help: "The problem, why it happens, what India is doing, how the US and Europe tackle the same thing, and what each fix costs in energy. Ends with your pick." },
  { id: "carousel", label: "Carousel quiz", help: "A short post that sets up the swipeable carousel below: the quiz question, a nudge to guess in the comments, and your closing question. Attach the carousel PDF as a document." },
  { id: "other", label: "Engineering maths", help: "One worked calculation from the topic, step by step, with the assumptions on show." },
];
function renderFormats() { $("formats").innerHTML = FORMATS.map((x) => `<button class="chip" data-f="${x.id}" aria-pressed="${st.format === x.id}">${esc(x.label)}</button>`).join(""); $("formatHelp").textContent = FORMATS.find((x) => x.id === st.format).help; }
$("formats").addEventListener("click", (e) => { const b = e.target.closest("[data-f]"); if (!b) return; st.format = b.dataset.f; draftEdited = null; save(); renderFormats(); renderPost(); });

/* ---------- the draft ---------- */
function build() {
  const t = topic(), a = obj(), h = head(), F = used(), fm = st.format, eng = engList()[0];
  const name = $("seriesName").value.trim() || "Energy in everyday things", no = log().length + 1, tag = `${name} · #${no}`;
  const src = h ? ` (${h.source}, ${new Date(h.date + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" })})` : "";
  const story = h ? `${h.title}${src}.` : "";
  const lead = F[0]?.text || t.dek;
  const bullets = F.length ? F.map((x) => `→ ${x.text}`).join("\n") : "";
  const sources = [...new Set([...(fm === "carousel" && t.story ? [t.story.quiz.source] : []), ...F.map((x) => x.source)].filter(Boolean))];
  const srcLine = sources.length ? `Sources: ${sources.join("; ")}.` : "";
  const tags = [...(E.themes[t.theme]?.tags || ["#Energy"]), "#EverydayEnergy"].slice(0, 5).join(" ");
  const ask = "What would you add? I read every comment.";
  const P = [];
  if (fm === "current") P.push(tag, story || lead, `The simplest way I know to explain it: ${lc(a.object)}.`, a.line, bullets && `The numbers:\n${bullets}`, "Why it matters for [buildings / plants / your sector]: [your one-line take].", ask);
  if (fm === "case") P.push(`${tag}: a case study`, story || lead, `First, the everyday version. ${a.line}`, "What we found on site:\n• The site: [type of building or plant, city, size]\n• The problem: [what the data showed]\n• What we changed: [the measure, cost]\n• The result: [kWh and ₹ saved per year, how it was measured, over how long]", "The lesson: [one sentence you'd tell a facility manager].", bullets && `For context:\n${bullets}`, "Have you seen the same thing on your sites?");
  if (fm === "poll") P.push(tag, lead, a.line, "Vote below and tell me why in the comments. I'll share the results next week.");
  if (fm === "post") P.push(lead, `Let me put that in terms of ${lc(a.object)}.`, a.line, F.length > 1 && `More numbers:\n${F.slice(1).map((x) => `→ ${x.text}`).join("\n")}`, story && `In the news this week: ${story}`, "(Chart attached.)", ask, tag);
  if (fm === "thought") P.push(`A thought on ${lc(a.concept)}.`, story || lead, `I keep coming back to ${lc(a.object)}. ${a.line}`, "Here's what I think most coverage misses: [your view, in two or three sentences].", bullets && `The numbers support it:\n${bullets}`, "Agree or disagree? I'd like to hear the other side.", tag);
  if (fm === "future") P.push(`Where is ${lc(t.label)} heading?`, lead, story, `Same idea, at home: ${a.line}`, F.length > 1 && F.slice(1).map((x) => `→ ${x.text}`).join("\n"), "Three things I'll watch:\n1. [signal one]\n2. [signal two]\n3. [signal three]", "Where do you think we'll be in 2030?", tag);
  if (fm === "learning") P.push(`${tag}: learning & application`, `Concept of the week: ${a.concept}.`, `The everyday version: ${a.object}. ${a.line}`, eng && `The engineering number: ${eng.q}.\n${eng.sum} ${eng.a}`, `How to apply it this week:\n${a.apply}`, bullets && `Context:\n${bullets}`, "Save this for your next site walk.");
  if (fm === "other") P.push(`${tag}: engineering maths`, eng ? `${eng.q}.` : lead, eng && `${eng.sum}\n${eng.a}`, "Every number above is an assumption you can swap for your own; the method is what matters.", `The everyday version: ${a.line}`, bullets && bullets, ask);
  if (fm === "compare") {
    const c = t.compare || {}, L = (xs, pre = "•") => xs.map((x) => `${pre} ${x}`).join("\n");
    P.push(`${tag}: ${c.title || `${t.label}: what would fix it, here and abroad`}`,
      story || c.problem || lead,
      c.why ? `Why it happens:\n${L(c.why)}` : "Why it happens:\n• [cause one, with a number]\n• [cause two]",
      c.india ? `What's being done here:\n${L(c.india)}` : "What's being done here:\n• [the fix on the table, with its size and date]",
      c.abroad ? `How others handled the same problem:\n${c.abroad.map((x) => `• ${x.where}: ${x.how}`).join("\n")}` : "How the US and Europe handle it:\n• US: [example, with a number]\n• Europe: [example, with a number]",
      c.energy ? `The energy angle most people miss: ${c.energy}` : "The energy angle: [what each option costs in kWh]",
      `The everyday version: ${a.line}`,
      !t.compare && bullets && `The numbers:\n${bullets}`,
      c.take || "My pick for [city/plant]: [the one or two measures you'd do first, and why].",
      c.ask || "What would you do first? I read every comment.");
  }
  if (fm === "carousel" && t.story) {
    const q = t.story.quiz;
    P.push(tag, `Quick quiz before you swipe: ${q.q}`, q.options.map((o, i) => `${"ABCD"[i]}) ${o}`).join("\n"), "Drop your guess in the comments first, then swipe through the carousel for the answer, the maths and the everyday version.", story && `Why now: ${story}`, "[One line on why this matters to you or your clients.]", t.story.ask);
  }
  P.push(tags, srcLine);
  return P.filter(Boolean).join("\n\n");
}
function poll() { const p = E.themes[topic().theme]?.poll || E.themes.world.poll; return { q: p[0], options: p[1] }; }
function renderPost() {
  window.renderCarousel?.();
  $("draft").value = draftEdited ?? build();
  const no = log().length + 1;
  $("postSub").textContent = `${$("seriesName").value.trim() || "Energy in everyday things"} · #${no}`; $("epNo").textContent = `#${no}`;
  if (st.format === "poll") { const p = poll(); $("pollBox").innerHTML = `<div class="poll"><b>${esc(p.q)} <small>${p.q.length}/140</small></b>${p.options.map((o) => `<div>${esc(o)}<small>${o.length}/30</small></div>`).join("")}</div>`; } else $("pollBox").innerHTML = "";
  const h = head(); $("linkBox").innerHTML = h ? `<div class="row"><span class="note">Source link for the first comment</span><button class="btn" id="copyLink">Copy link</button><a href="${esc(h.url)}" target="_blank" rel="noopener">Open the article</a></div>` : "";
  count();
}
function count() {
  const v = $("draft").value, len = [...v].length, b = (v.match(/\[[^\]]+\]/g) || []).length;
  $("count").textContent = `${len.toLocaleString("en-IN")} / 3,000 characters`; $("count").style.color = len > 3000 ? "var(--coral)" : "";
  $("blanks").innerHTML = b ? `<span class="warn">${b} [bracket${b > 1 ? "s" : ""}] left to fill</span>` : `<span class="ok">Ready to post</span>`;
}
$("draft").addEventListener("input", () => { draftEdited = $("draft").value; store.set("eps.draft.v1", draftEdited); count(); });
$("reset").addEventListener("click", () => { draftEdited = null; store.set("eps.draft.v1", null); renderPost(); toast("Draft rebuilt from your choices"); });
$("linkBox").addEventListener("click", (e) => { if (e.target.id === "copyLink") copy(head().url, "Link copied for the first comment"); });
$("copyPost").addEventListener("click", () => { let x = $("draft").value; if (st.format === "poll") { const p = poll(); x += `\n\n---\nPoll question: ${p.q}\nOptions: ${p.options.join(" | ")}`; } copy(x, "Post copied. Paste it into LinkedIn."); });
$("copyPrompt").addEventListener("click", () => {
  const t = topic(), a = obj(), h = head(), F = used(), fm = FORMATS.find((x) => x.id === st.format), eng = engList()[0];
  const brief = `Help me write a LinkedIn post for my series "${$("seriesName").value.trim()}" (#${log().length + 1}). I work in energy efficiency, HVAC/building controls and carbon in India. Audience: facility managers, engineers, sustainability leads, business owners.

Topic: ${t.label}. ${t.dek}
Format: ${fm.label}. ${fm.help}
${h ? `News hook: ${h.title} (${h.source}, ${h.date}) ${h.url}\n` : ""}Chart I'm attaching: ${cur?.title || "none"}

Facts you may use (use no other numbers):
${F.map((x) => `- ${x.text} [${x.source}${x.url ? ", " + x.url : ""}]`).join("\n") || "- none"}
${eng ? `Worked number: ${eng.q}: ${eng.sum} ${eng.a}\n` : ""}
Everyday object: ${a.object} (explains ${a.concept}). My explanation: ${a.line}
${st.format === "poll" ? `Poll: question ≤140 characters, exactly 4 options ≤30 characters. Suggested: ${poll().q} / ${poll().options.join(" / ")}\n` : ""}
My draft:
"""
${$("draft").value}
"""

Rules: only the facts above; leave [brackets] where my own experience is needed and never invent results, clients or quotes. First two lines under 210 characters and worth clicking "see more". Short paragraphs, plain Indian English, ₹ and lakh/crore where relevant. 900–1,500 characters, end with a real question, 3–5 hashtags. No link in the post (it goes in the first comment). Give the final post, then two alternative opening lines.`;
  copy(brief, "Brief copied. Paste it into Claude.");
});
$("save").addEventListener("click", () => {
  const L = log(); L.push({ no: L.length + 1, saved: new Date().toLocaleDateString("en-CA"), format: st.format, topic: head()?.title || topic().label, url: head()?.url || "", object: obj().object, text: $("draft").value, live: false });
  store.set("eps.series.v1", L); draftEdited = null; store.set("eps.draft.v1", null); renderLog(); renderPost(); toast(`Saved as #${L.length}`);
});

/* ---------- series log ---------- */
function renderLog() {
  const L = log();
  $("log").innerHTML = L.length ? L.slice().reverse().map((p) => `<tr><td class="n">${p.no}</td><td>${esc(p.saved)}</td><td>${esc(FORMATS.find((x) => x.id === p.format)?.label || p.format)}</td><td>${esc(p.topic)}</td><td><input type="checkbox" data-live="${p.no}" ${p.live ? "checked" : ""} aria-label="Published"></td><td><button class="btn sm" data-copy="${p.no}">Copy</button></td></tr>`).join("")
    : `<tr><td colspan="6" class="note">Nothing saved yet. Build a draft and press “Save to series”: it becomes #1.</td></tr>`;
  const mx = Math.max(1, ...FORMATS.map((x) => L.filter((p) => p.format === x.id).length));
  $("balance").innerHTML = FORMATS.map((x) => { const c = L.filter((p) => p.format === x.id).length; return `<div class="bar"><span>${esc(x.label)}</span><i style="width:${c / mx * 100}%"></i><b>${c}</b></div>`; }).join("");
}
$("log").addEventListener("change", (e) => { const no = +e.target.dataset.live; if (!no) return; const L = log(); L.find((x) => x.no === no).live = e.target.checked; store.set("eps.series.v1", L); });
$("log").addEventListener("click", (e) => { const no = +e.target.dataset.copy; if (!no) return; copy(log().find((x) => x.no === no).text, `#${no} copied`); });

/* ---------- everyday translator ---------- */
const TR = [["kWh", "energy", 1], ["MWh", "energy", 1e3], ["GWh", "energy", 1e6], ["TWh", "energy", 1e9], ["billion units (BU)", "energy", 1e9], ["kW", "power", 1], ["MW", "power", 1e3], ["GW", "power", 1e6], ["tonnes CO₂", "co2", 1000], ["litres", "water", 1], ["billion litres", "water", 1e9]];
$("trUnit").innerHTML = TR.map((u, i) => `<option value="${i}" ${u[0] === "TWh" ? "selected" : ""}>${esc(u[0])}</option>`).join("");
function renderTr() {
  const v = parseFloat($("trVal").value), u = TR[+$("trUnit").value];
  if (!(v > 0)) { $("trOut").innerHTML = `<p class="note">Enter a positive number.</p>`; return; }
  const tot = v * u[2], key = { energy: "kWh", power: "kW", co2: "kg", water: "L" }[u[1]];
  const rows = (E.equivalents[u[1]] || []).map((o) => ({ ...o, n: tot / o[key] })).filter((o) => o.n >= 1).map((o) => `<div><span>${esc(o.n < 1.5 ? o.one : o.many)}<small>${esc(o.how)}</small></span><b>${big(o.n)}</b></div>`);
  const ci = S?.series?.India?.carbon_intensity_elec?.at(-1);
  if (u[1] === "energy" && ci) rows.push(`<div><span>tonnes of CO₂ on India's grid<small>${f(ci[1], 0)} g per kWh, ${ci[0]}</small></span><b>${big(tot * ci[1] / 1e6)}</b></div>`);
  $("trOut").innerHTML = rows.join("") || `<p class="note">Too small for these objects.</p>`;
}
$("trVal").addEventListener("input", renderTr); $("trUnit").addEventListener("change", renderTr);

/* ---------- boot ---------- */
$("fresh").textContent = `Headlines ${N.fetched || "–"} · monthly data to ${D.ember?.latest ? mLong(D.ember.latest) : "–"}`;
renderFormats(); renderBrief(); renderTr(); renderLog();
// Shared with carousel.js, which loads after this file.
window.EPS = { $, esc, store, toast, log, topic, obj, engList, used, draw, col, lc, get cur() { return cur; } };
}
