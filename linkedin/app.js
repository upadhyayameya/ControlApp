{
const S = window.STATS, N = window.NEWS || { items: [], themes: [] }, E = window.EVERYDAY;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable: keep going */ } },
};
const toast = (msg) => { const t = $("toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 2200); };
async function copy(text, msg) {
  try { await navigator.clipboard.writeText(text); toast(msg); }
  catch { toast("Copy was blocked here: select the text and copy it by hand."); }
}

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
const lc = (s) => /^[A-Z][A-Z(]/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
const fmtV = (v, d) => Number(v).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });

/* ---------- formats ---------- */
const FORMATS = [
  { id: "current", label: "Current affairs", help: "This week's headline, explained with the object, one data point and your take." },
  { id: "case", label: "Case study", help: "The news as a hook, then a real project of yours: situation, what changed, measured result. You fill the numbers." },
  { id: "poll", label: "Poll", help: "Short context plus a four-option LinkedIn poll (question up to 140 characters, options up to 30)." },
  { id: "post", label: "Post", help: "Data-led: opens with the number, explains it with the object, ends with a question." },
  { id: "thought", label: "Thoughts", help: "Your opinion on the story. The object makes the argument; the data keeps it honest." },
  { id: "future", label: "Future", help: "Where this is heading: a simple trend line from the data desk projected to 2030, clearly labelled as a trend." },
  { id: "learning", label: "Learning & application", help: "Teach one concept through the object, then one thing readers can do this week." },
  { id: "other", label: "Everyday maths", help: "Shows the sum: turn the headline's number into kettles, ACs and phone charges, step by step." },
];

/* ---------- state ---------- */
const st = Object.assign({ theme: "all", newsUrl: null, own: null, obj: null, objAuto: true, format: "current", nug: null, nugAuto: true, metric: "solar_electricity", countries: ["India", "World"], trend: null }, store.get("eps.state.v1", {}));
let draftEdited = store.get("eps.draft.v1", null);
const saveState = () => store.set("eps.state.v1", st);
$("seriesName").value = store.get("eps.series.name", "Energy in everyday things");
$("seriesName").addEventListener("input", () => { store.set("eps.series.name", $("seriesName").value); rebuild(); });
const log = () => store.get("eps.series.v1", []);

/* ---------- topic ---------- */
const themeLabel = (id) => N.themes.find((t) => t.id === id)?.label || "Your topic";
function topic() {
  if (st.own) return { title: st.own.title, url: st.own.url, source: "", date: "", theme: guessTheme(st.own.title) };
  return N.items.find((i) => i.url === st.newsUrl) || N.items[0] || { title: "Write your own topic", url: "", source: "", date: "", theme: "global" };
}
function guessTheme(t) {
  const s = t.toLowerCase();
  if (/cbam|carbon|ccts|brsr|emission/.test(s)) return "carbon";
  if (/data cent|server|ai\b/.test(s)) return "datacenters";
  if (/chiller|hvac|cooling|building|bms/.test(s)) return "hvac";
  if (/solar|wind|battery|storage|hydrogen/.test(s)) return "renewables";
  if (/audit|efficien|bee\b/.test(s)) return "efficiency";
  if (/india|discom|grid|demand|coal/.test(s)) return "india-power";
  return "global";
}
function renderThemes() {
  const list = [{ id: "all", label: "All" }, ...N.themes];
  $("themes").innerHTML = list.map((t) => `<button class="chip" data-t="${esc(t.id)}" aria-pressed="${st.theme === t.id}">${esc(t.label)}</button>`).join("");
}
function renderNews() {
  const items = N.items.filter((i) => st.theme === "all" || i.theme === st.theme);
  $("news").innerHTML = items.length ? items.map((i) => `<button class="pick" role="listitem" data-u="${esc(i.url)}" aria-pressed="${!st.own && i.url === topic().url}">${esc(i.title)}<small>${esc(i.source)} · ${esc(i.date)} · ${esc(themeLabel(i.theme))}</small></button>`).join("")
    : `<p class="note">No headlines for this theme in the last fetch. Run the refresh, or write your own topic below.</p>`;
}
$("themes").addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (!b) return; st.theme = b.dataset.t; saveState(); renderThemes(); renderNews(); });
$("news").addEventListener("click", (e) => {
  const b = e.target.closest("[data-u]"); if (!b) return;
  st.newsUrl = b.dataset.u; st.own = null; st.objAuto = true; st.nugAuto = true; draftEdited = null; saveState(); renderAll();
});
$("useOwn").addEventListener("click", () => {
  const title = $("ownTitle").value.trim(); if (!title) { $("ownTitle").focus(); return; }
  st.own = { title, url: $("ownUrl").value.trim() }; st.objAuto = true; st.nugAuto = true; draftEdited = null; saveState(); renderAll();
});

/* ---------- objects ---------- */
function scoreObj(a, t) {
  const s = `${t.title} ${themeLabel(t.theme)}`;
  return a.keywords.reduce((n, k) => n + (new RegExp(k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), /^[A-Z0-9]{2,5}$/.test(k) ? "" : "i").test(s) ? (k.length > 3 ? 2 : 1) : 0), 0);
}
function ranked() { const t = topic(); return E.analogies.map((a) => ({ a, s: scoreObj(a, t) })).sort((x, y) => y.s - x.s); }
function obj() {
  const r = ranked();
  if (st.objAuto || !E.analogies.some((a) => a.id === st.obj)) st.obj = r[0].a.id;
  return E.analogies.find((a) => a.id === st.obj);
}
function renderObjects() {
  const cur = obj().id;
  $("objects").innerHTML = ranked().map(({ a, s }, i) => `<button class="pick" data-o="${a.id}" aria-pressed="${a.id === cur}">${esc(a.object)}${i < 3 && s > 0 ? '<span class="tag">fits</span>' : ""}<small>explains ${esc(a.concept)}</small></button>`).join("");
}
$("objects").addEventListener("click", (e) => { const b = e.target.closest("[data-o]"); if (!b) return; st.obj = b.dataset.o; st.objAuto = false; draftEdited = null; saveState(); renderObjects(); rebuild(); });

/* ---------- formats ---------- */
function renderFormats() {
  $("formats").innerHTML = FORMATS.map((f) => `<button class="chip" data-f="${f.id}" aria-pressed="${st.format === f.id}">${esc(f.label)}</button>`).join("");
  $("formatHelp").textContent = FORMATS.find((f) => f.id === st.format).help;
}
$("formats").addEventListener("click", (e) => { const b = e.target.closest("[data-f]"); if (!b) return; st.format = b.dataset.f; draftEdited = null; saveState(); renderFormats(); rebuild(); });

/* ---------- data points ---------- */
const THEME_NUG = { "india-power": "india-demand-10y", renewables: "india-solar-5y", carbon: "india-grid-ci", efficiency: "india-grid-ci", hvac: "india-per-capita", datacenters: "india-demand-10y", global: "india-re-share" };
function nug() {
  const list = S?.nuggets || [];
  if (st.nugAuto || !list.some((n) => n.id === st.nug)) st.nug = (list.find((n) => n.id === THEME_NUG[topic().theme]) || list[0])?.id || null;
  return list.find((n) => n.id === st.nug);
}
function renderNugSelect() {
  const list = S?.nuggets || [];
  const cur = nug()?.id;
  $("nugget").innerHTML = `<option value="">No data point</option>` + list.map((n) => `<option value="${n.id}" ${n.id === cur ? "selected" : ""}>${esc(n.text.slice(0, 90))}${n.text.length > 90 ? "…" : ""}</option>`).join("");
  $("nugs").innerHTML = list.map((n) => `<button class="pick" data-n="${n.id}" aria-pressed="${n.id === cur}">${esc(n.text)}<small>${esc(S.metrics[n.metric].label)} · ${esc(n.countries.join(", "))}</small></button>`).join("");
}
$("nugget").addEventListener("change", () => { st.nug = $("nugget").value || "none"; st.nugAuto = false; draftEdited = null; saveState(); renderNugSelect(); rebuild(); });
$("nugs").addEventListener("click", (e) => {
  const b = e.target.closest("[data-n]"); if (!b) return;
  const n = S.nuggets.find((x) => x.id === b.dataset.n);
  st.nug = n.id; st.nugAuto = false; st.metric = n.metric; st.countries = n.countries.slice(0, 4); draftEdited = null; saveState();
  renderNugSelect(); renderMetric(); drawChart(); rebuild(); toast("Data point added to the draft");
});

/* ---------- headline number → everyday equivalents ---------- */
const MULT = { thousand: 1e3, lakh: 1e5, million: 1e6, mn: 1e6, crore: 1e7, billion: 1e9, bn: 1e9, "lakh crore": 1e12 };
const UNIT = { twh: ["energy", 1e9], gwh: ["energy", 1e6], mwh: ["energy", 1e3], kwh: ["energy", 1], units: ["energy", 1], bu: ["energy", 1e9], gw: ["power", 1e6], mw: ["power", 1e3], kw: ["power", 1], litres: ["water", 1], liters: ["water", 1], tonnes: ["co2", 1000], tons: ["co2", 1000], tco2: ["co2", 1000], mt: ["co2", 1e9] };
function parseQty(title) {
  const re = /(\d[\d,]*(?:\.\d+)?)\s*(lakh crore|thousand|lakh|million|mn|crore|billion|bn)?\s*(TWh|GWh|MWh|kWh|GW|MW|kW|units|BU|litres|liters|tonnes|tons|tCO2|mt)\b/i;
  const m = title.match(re); if (!m) return null;
  const unit = m[3].toLowerCase(); const [kind, f] = UNIT[unit];
  if (kind === "co2" && !/co2|co₂|carbon|emission|ghg/i.test(title)) return null; // e.g. tonnes of coal: no fair equivalent
  const v = parseFloat(m[1].replace(/,/g, "")) * (MULT[(m[2] || "").toLowerCase()] || 1) * f;
  return { kind, value: v, text: m[0] };
}
function equivalents(kind, v) {
  const key = { energy: "kWh", power: "kW", co2: "kg", water: "L" }[kind];
  return (E.equivalents[kind] || []).map((o) => ({ ...o, n: v / o[key] })).filter((o) => o.n >= 1);
}
const gridCI = () => { const s = S?.series?.India?.carbon_intensity_elec; return s ? s[s.length - 1] : null; };
function eqLines(q) {
  if (!q) return [];
  let list = equivalents(q.kind, q.value);
  const pref = q.kind === "energy" ? (q.value >= 1e5 ? ["homeyear", "phone", "ac"] : ["phone", "kettle", "fan"]) : null;
  if (pref) list = pref.map((id) => list.find((o) => o.id === id)).filter(Boolean);
  const out = list.slice(0, 3).map((o) => `${big(o.n)} ${o.n < 1.5 ? o.one : o.many} (${o.how})`);
  const ci = gridCI();
  if (q.kind === "energy" && ci) out.push(`about ${big(q.value * ci[1] / 1e6)} tonnes of CO₂ at India's ${ci[0]} grid average of ${fmtV(ci[1], 0)} g per kWh`);
  return out;
}
function renderEq() {
  const q = parseQty(topic().title);
  $("eqBox").innerHTML = q ? `<div class="ok"><b>${esc(q.text)}</b> in the headline is about:<ul style="margin:6px 0 0;padding-left:18px">${eqLines(q).map((l) => `<li>${esc(l)}</li>`).join("")}</ul></div>`
    : `<p class="note">No energy, power, water or CO₂ quantity in this headline. Use the translator in the data desk to convert any number.</p>`;
}

/* ---------- trend projection ---------- */
function trend(metric, country = "India") {
  const s = S?.series?.[country]?.[metric]; if (!s || s.length < 6) return null;
  const [y1, v1] = s[s.length - 1], [y0, v0] = s[s.length - 6];
  if (v0 <= 0 || v1 <= 0) return null;
  const cagr = Math.pow(v1 / v0, 1 / (y1 - y0)) - 1, to = 2030;
  const m = S.metrics[metric], proj = v1 * Math.pow(1 + cagr, to - y1);
  if (m.unit === "%" && proj > 100) return null;
  return { text: `${country}'s ${m.label.toLowerCase()} moved from ${fmtV(v0, m.digits)} ${m.unit} in ${y0} to ${fmtV(v1, m.digits)} ${m.unit} in ${y1}, ${cagr >= 0 ? "a compound growth" : "a compound fall"} of ${fmtV(Math.abs(cagr) * 100, 1)}% a year. If that ${y0}–${y1} trend simply continued, it would be about ${fmtV(proj, m.digits)} ${m.unit} by ${to}. That's a trend line, not a forecast.`, metric, country };
}

/* ---------- the draft ---------- */
function hashtags(t) { return [...(E.themes[t.theme]?.tags || ["#Energy"]), "#EverydayEnergy"].slice(0, 5).join(" "); }
function build() {
  const t = topic(), a = obj(), n = nug(), f = st.format, q = parseQty(t.title), eqs = eqLines(q);
  const name = $("seriesName").value.trim() || "Energy in everyday things", no = log().length + 1;
  const head = `${name} · #${no}`;
  const src = t.source ? ` (${t.source}${t.date ? ", " + new Date(t.date + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : ""})` : "";
  const data = n ? n.text : "";
  const dataSrc = n ? `Data: ${S.source.name}.` : "";
  const eqBlock = eqs.length ? `In everyday terms, ${q.text} is roughly:\n${eqs.map((l) => `• ${l}`).join("\n")}` : "";
  const ask = "What would you add? I read every comment.";
  const tr = st.trend && st.trend.metric ? trend(st.trend.metric, st.trend.country) : trend(n?.metric || "solar_electricity");
  const P = [];
  if (f === "current") P.push(head, `${t.title}${src}.`, `Here's the simplest way I know to explain it: ${lc(a.object)}.`, a.line, eqBlock, data && `The data behind it: ${data}`, "Why this matters for [buildings / plants / your sector]: [your one-line take].", ask);
  if (f === "case") P.push(`${head}: a case study`, `${t.title}${src}. It reminded me of a project of ours.`, `First, the everyday version. ${a.line}`, "What we found on site:\n• The site: [type of building or plant, city, size]\n• The problem: [what the data showed]\n• What we changed: [the measure, cost]\n• The result: [kWh and ₹ saved per year, how it was measured, over how long]", "The lesson: [one sentence you'd tell a facility manager].", data && `For scale: ${data}`, "Have you seen the same thing on your sites?");
  if (f === "poll") P.push(head, `${t.title}${src}.`, a.line, data && `One number to keep in mind: ${data}`, "Vote below and tell me in the comments why. I'll share the results next week.");
  if (f === "post") P.push(data ? data : `${t.title}.`, `Let me put that in terms of ${lc(a.object)}.`, a.line, eqBlock, data ? `This week's news makes it timely: ${t.title}${src}.` : "", ask, head);
  if (f === "thought") P.push(`A thought on ${lc(a.concept)}, prompted by this week's news.`, `${t.title}${src}.`, `I keep coming back to ${lc(a.object)}. ${a.line}`, "Here's what I think most coverage misses: [your view, in two or three sentences].", data && `The numbers support it: ${data}`, "Agree or disagree? I'd like to hear the other side.", head);
  if (f === "future") P.push(`Where is ${lc(a.concept)} heading?`, `${t.title}${src}.`, tr ? tr.text : (data || ""), `Same idea, at home: ${a.line}`, "Three things I'll watch:\n1. [signal one]\n2. [signal two]\n3. [signal three]", "Where do you think we'll be in 2030?", head);
  if (f === "learning") P.push(`${head}: learning & application`, `Concept of the week: ${a.concept}.`, `The everyday version: ${a.object}. ${a.line}`, `Why it's in the news: ${t.title}${src}.`, `How to apply it this week:\n${a.apply}`, data && `Context: ${data}`, "Save this for your next site walk.");
  if (f === "other") P.push(`${head}: everyday maths`, `${t.title}${src}.`, eqBlock || "Big energy numbers are hard to picture, so let's translate one.\n[Add the number from the story, then use the translator to convert it.]", "How I worked it out: each line above shows its own sum, using typical Indian household figures. Change the assumption and the answer moves, which is the point.", `The everyday idea behind the story: ${a.line}`, data, ask);
  P.push(hashtags(t), f !== "poll" ? dataSrc : "");
  return P.filter(Boolean).join("\n\n").trim();
}
function pollData() {
  const t = topic(); const p = E.themes[t.theme]?.poll || E.themes.global.poll;
  return { q: p[0], options: p[1] };
}
function renderPost() {
  const t = topic();
  const text = draftEdited ?? build();
  $("draft").value = text;
  $("postSub").textContent = `${$("seriesName").value.trim() || "Energy in everyday things"} · #${log().length + 1}`;
  $("epNo").textContent = `#${log().length + 1}`;
  if (st.format === "poll") {
    const p = pollData();
    $("pollBox").innerHTML = `<div class="poll"><b style="font-size:14px">${esc(p.q)} <small style="font-weight:400;color:var(--mute)">${p.q.length}/140</small></b>${p.options.map((o) => `<div>${esc(o)}<small>${o.length}/30</small></div>`).join("")}</div>`;
  } else $("pollBox").innerHTML = "";
  $("linkBox").innerHTML = t.url ? `<div class="row" style="justify-content:space-between;font-size:14px"><span class="note">Source link, for the first comment:</span><button class="btn" id="copyLink">Copy link</button> <a href="${esc(t.url)}" target="_blank" rel="noopener">Open the article</a></div>` : "";
  updateCount();
}
function updateCount() {
  const v = $("draft").value, len = [...v].length;
  $("count").textContent = `${len.toLocaleString("en-IN")} / 3,000 characters`;
  $("count").style.color = len > 3000 ? "var(--coral)" : "";
  const blanks = (v.match(/\[[^\]]+\]/g) || []).length;
  $("blanks").innerHTML = blanks ? `<span class="warn">${blanks} [bracket${blanks > 1 ? "s" : ""}] left to fill</span>` : `<span class="ok">Ready to post</span>`;
}
function rebuild() { renderPost(); renderEq(); }
$("draft").addEventListener("input", () => { draftEdited = $("draft").value; store.set("eps.draft.v1", draftEdited); updateCount(); });
$("reset").addEventListener("click", () => { draftEdited = null; store.set("eps.draft.v1", null); renderPost(); toast("Draft rebuilt from your choices"); });
$("copyPost").addEventListener("click", () => {
  let txt = $("draft").value;
  if (st.format === "poll") { const p = pollData(); txt += `\n\n---\nPoll question: ${p.q}\nOptions: ${p.options.join(" | ")}`; }
  copy(txt, "Post copied. Paste it into LinkedIn.");
});
$("linkBox").addEventListener("click", (e) => { if (e.target.id === "copyLink") copy(topic().url, "Link copied for the first comment"); });
$("copyPrompt").addEventListener("click", () => {
  const t = topic(), a = obj(), n = nug(), q = parseQty(t.title), f = FORMATS.find((x) => x.id === st.format);
  const tr = trend(n?.metric || "solar_electricity");
  const brief = `You are helping me write a LinkedIn post for my series "${$("seriesName").value.trim()}" (post #${log().length + 1}). I work in energy efficiency, HVAC/building controls and carbon in India. Audience: facility managers, engineers, sustainability leads and business owners.

Format: ${f.label}. ${f.help}

Topic (from the news): ${t.title}${t.source ? `\nSource: ${t.source}, ${t.date}` : ""}${t.url ? `\nLink: ${t.url}` : ""}

Everyday object to explain it with: ${a.object}, which explains ${a.concept}.
My explanation: ${a.line}
How readers can apply it: ${a.apply}

Data you may use (do not add other numbers):
${[n && `- ${n.text} (Source: ${S.source.name}, ${S.source.url})`, ...eqLines(q).map((l) => `- ${l}`), tr && `- ${tr.text}`].filter(Boolean).join("\n") || "- none"}
${st.format === "poll" ? `\nPoll: question up to 140 characters, exactly 4 options up to 30 characters each. Suggested: ${pollData().q} / ${pollData().options.join(" / ")}` : ""}

My current draft (keep what works):
"""
${$("draft").value}
"""

Rules:
- Only use facts from the headline and the data above. Where my own experience is needed, leave a [bracket] for me to fill; never invent results, clients or quotes.
- The first 2 lines must make people click "see more" (under 210 characters).
- Short paragraphs, plain Indian English, ₹ and lakh/crore where relevant, no jargon without a one-line explanation.
- 900 to 1,500 characters, end with a genuine question, 3–5 hashtags at the end.
- Don't put the link in the post; I'll add it as the first comment.
Give me the final post, then two alternative opening lines.`;
  copy(brief, "Brief copied. Paste it into Claude.");
});
$("save").addEventListener("click", () => {
  const t = topic(), a = obj(), L = log();
  L.push({ no: L.length + 1, saved: new Date().toLocaleDateString("en-CA"), format: st.format, topic: t.title, url: t.url, object: a.object, text: $("draft").value, live: false });
  store.set("eps.series.v1", L); draftEdited = null; store.set("eps.draft.v1", null);
  renderLog(); renderPost(); toast(`Saved as #${L.length}`);
});

/* ---------- series log ---------- */
function renderLog() {
  const L = log();
  $("log").innerHTML = L.length ? L.slice().reverse().map((p) => `<tr><td class="n">${p.no}</td><td>${esc(p.saved)}</td><td>${esc(FORMATS.find((f) => f.id === p.format)?.label || p.format)}</td><td>${esc(p.topic)}</td><td>${esc(p.object)}</td><td><input type="checkbox" data-live="${p.no}" ${p.live ? "checked" : ""} aria-label="Published"></td><td><button class="btn" data-copy="${p.no}" style="min-height:36px;padding:6px 10px">Copy</button></td></tr>`).join("")
    : `<tr><td colspan="7" class="note">Nothing saved yet. Build a draft above and press “Save to series”: it becomes #1.</td></tr>`;
  const max = Math.max(1, ...FORMATS.map((f) => L.filter((p) => p.format === f.id).length));
  $("balance").innerHTML = FORMATS.map((f) => { const c = L.filter((p) => p.format === f.id).length; return `<div class="bar"><span>${esc(f.label)}</span><i style="width:${c ? (c / max) * 100 : 0}%"></i><b style="text-align:right">${c}</b></div>`; }).join("");
}
$("log").addEventListener("change", (e) => { const no = +e.target.dataset.live; if (!no) return; const L = log(); const p = L.find((x) => x.no === no); p.live = e.target.checked; store.set("eps.series.v1", L); });
$("log").addEventListener("click", (e) => { const no = +e.target.dataset.copy; if (!no) return; copy(log().find((x) => x.no === no).text, `#${no} copied`); });

/* ---------- data desk chart ---------- */
const CCOL = { India: "--s1", World: "--s2", China: "--s3", "United States": "--s4", "European Union (27)": "--s5" };
const SHORT = { "United States": "US", "European Union (27)": "EU-27" };
function renderMetric() {
  $("metric").innerHTML = Object.entries(S.metrics).map(([k, m]) => `<option value="${k}" ${k === st.metric ? "selected" : ""}>${esc(m.label)} (${esc(m.unit)})</option>`).join("");
  $("countries").innerHTML = Object.keys(S.series).map((c) => `<label><input type="checkbox" data-c="${esc(c)}" ${st.countries.includes(c) ? "checked" : ""}><span class="sw" style="background:var(${CCOL[c] || "--mute"})"></span>${esc(SHORT[c] || c)}</label>`).join("");
}
$("metric").addEventListener("change", () => { st.metric = $("metric").value; saveState(); drawChart(); });
$("countries").addEventListener("change", (e) => {
  const c = e.target.dataset.c; if (!c) return;
  if (e.target.checked) { if (st.countries.length >= 4) { e.target.checked = false; toast("Four countries at most keeps the chart readable"); return; } st.countries.push(c); }
  else st.countries = st.countries.filter((x) => x !== c);
  saveState(); drawChart();
});
function seriesFor() { return st.countries.map((c) => ({ c, pts: S.series[c]?.[st.metric] || [] })).filter((s) => s.pts.length); }
function scale(all) {
  let lo = Math.min(0, ...all), hi = Math.max(...all);
  const step = Math.pow(10, Math.floor(Math.log10(hi - lo || 1))); const nice = [1, 2, 2.5, 5, 10].map((k) => k * step).find((s) => (hi - lo) / s <= 6) || step * 10;
  hi = Math.ceil(hi / nice) * nice; lo = Math.floor(lo / nice) * nice;
  const ticks = []; for (let v = lo; v <= hi + 1e-9; v += nice) ticks.push(+v.toFixed(6));
  return { lo, hi, ticks };
}
let geo = null;
function drawChart() {
  const svg = $("chart"), W = svg.clientWidth, H = svg.clientHeight, m = S.metrics[st.metric], ser = seriesFor();
  $("chartTitle").textContent = `${m.label}, ${ser.map((s) => SHORT[s.c] || s.c).join(" vs ")} (${m.unit})`;
  $("chartSrc").innerHTML = `Source: <a href="${esc(S.source.url)}" target="_blank" rel="noopener">${esc(S.source.name)}</a>, yearly, to ${S.latestYear}. Fetched ${esc(S.fetched)}.`;
  svg.setAttribute("aria-label", $("chartTitle").textContent);
  if (!ser.length || !W) { svg.innerHTML = ""; return; }
  const yrs = ser.flatMap((s) => s.pts.map((p) => p[0])), x0 = Math.min(...yrs), x1 = Math.max(...yrs);
  const sc = scale(ser.flatMap((s) => s.pts.map((p) => p[1])));
  const narrow = W < 520, L = 48, R = narrow ? 56 : 96, T = 12, B = 28;
  const X = (y) => L + (y - x0) / (x1 - x0 || 1) * (W - L - R), Y = (v) => T + (1 - (v - sc.lo) / (sc.hi - sc.lo || 1)) * (H - T - B);
  geo = { X, Y, x0, x1, ser, L, R, W, H, T, B };
  const xt = []; const every = narrow ? 10 : 5; for (let y = Math.ceil(x0 / every) * every; y <= x1; y += every) xt.push(y);
  let out = sc.ticks.map((v) => `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${v.toLocaleString("en-IN")}</text>`).join("");
  out += xt.map((y) => `<text x="${X(y)}" y="${H - 8}" text-anchor="middle">${y}</text>`).join("");
  const ends = ser.map((s) => { const p = s.pts[s.pts.length - 1]; return { c: s.c, y: Y(p[1]), v: p[1] }; }).sort((a, b) => a.y - b.y);
  for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 16) ends[i].y = ends[i - 1].y + 16;
  out += ser.map((s) => `<path d="${s.pts.map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join("")}" fill="none" stroke="var(${CCOL[s.c]})" stroke-width="2.5" stroke-linejoin="round"/>`).join("");
  out += ends.map((e) => `<text class="lab" x="${W - R + 6}" y="${e.y + 4}">${esc(SHORT[e.c] || e.c)} ${fmtV(e.v, m.digits)}</text>`).join("");
  out += `<line id="xh" y1="${T}" y2="${H - B}" stroke="var(--mute)" stroke-width="1" visibility="hidden"/><rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}" fill="transparent" id="hit"/>`;
  svg.innerHTML = out;
}
$("chart").addEventListener("pointermove", (e) => {
  if (!geo) return; const r = $("chart").getBoundingClientRect(), px = e.clientX - r.left;
  if (px < geo.L || px > geo.W - geo.R) { $("tip").style.display = "none"; return; }
  const yr = Math.round(geo.x0 + (px - geo.L) / (geo.W - geo.L - geo.R) * (geo.x1 - geo.x0)), m = S.metrics[st.metric];
  const xh = $("xh"); xh.setAttribute("x1", geo.X(yr)); xh.setAttribute("x2", geo.X(yr)); xh.setAttribute("visibility", "visible");
  const rows = geo.ser.map((s) => { const p = s.pts.find((q) => q[0] === yr); return p ? `<div><span class="sw" style="display:inline-block;background:var(${CCOL[s.c]})"></span> ${esc(SHORT[s.c] || s.c)}: <b>${fmtV(p[1], m.digits)}</b> ${esc(m.unit)}</div>` : ""; }).join("");
  const tip = $("tip"); tip.innerHTML = `<b>${yr}</b>${rows}`; tip.style.display = "block";
  tip.style.left = Math.min(px + 12, r.width - tip.offsetWidth - 4) + "px"; tip.style.top = "10px";
});
$("chart").addEventListener("pointerleave", () => { $("tip").style.display = "none"; $("xh")?.setAttribute("visibility", "hidden"); });
const ro = new ResizeObserver(() => drawChart()); ro.observe($("fig"));
$("useTrend").addEventListener("click", () => {
  const c = st.countries.includes("India") ? "India" : st.countries[0];
  const t = trend(st.metric, c); if (!t) { toast("Not enough data for a trend on this metric"); return; }
  st.trend = { metric: st.metric, country: c }; st.format = "future"; draftEdited = null; saveState(); renderFormats(); rebuild();
  $("draft").scrollIntoView({ behavior: "smooth", block: "center" }); toast("Trend added: format set to Future");
});

/* ---------- post image (1200 × 1200, light, for the feed) ---------- */
$("makeImg").addEventListener("click", () => {
  const ser = seriesFor(); if (!ser.length) return;
  const m = S.metrics[st.metric], cv = document.createElement("canvas"), Z = 1200; cv.width = Z; cv.height = Z;
  const g = cv.getContext("2d"), col = { India: "#257de0", World: "#f47230", China: "#00b894", "United States": "#f2a600", "European Union (27)": "#ee7fac" };
  g.fillStyle = "#00463c"; g.fillRect(0, 0, Z, 250); g.fillStyle = "#fff"; g.fillRect(0, 250, Z, Z - 250);
  g.fillStyle = "#e6f5c8"; g.font = "600 30px Inter, sans-serif"; g.fillText($("seriesName").value.trim() || "Energy in everyday things", 70, 90);
  g.fillStyle = "#ffffff"; g.font = "700 54px 'Inter Tight', Inter, sans-serif";
  const title = `${m.label}`; g.fillText(title.length > 34 ? title.slice(0, 33) + "…" : title, 70, 165);
  g.font = "400 30px Inter, sans-serif"; g.fillStyle = "#cfe3dc"; g.fillText(`${m.unit}, ${ser[0].pts[0][0]}–${S.latestYear}`, 70, 215);
  const yrs = ser.flatMap((s) => s.pts.map((p) => p[0])), x0 = Math.min(...yrs), x1 = Math.max(...yrs), sc = scale(ser.flatMap((s) => s.pts.map((p) => p[1])));
  const L = 140, R = 250, T = 320, B = 1060, X = (y) => L + (y - x0) / (x1 - x0) * (Z - L - R), Y = (v) => B - (v - sc.lo) / (sc.hi - sc.lo) * (B - T);
  g.font = "400 26px Inter, sans-serif"; g.textAlign = "right";
  sc.ticks.forEach((v) => { g.strokeStyle = "#e3e8e6"; g.lineWidth = 2; g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(Z - R, Y(v)); g.stroke(); g.fillStyle = "#4d5d58"; g.fillText(v.toLocaleString("en-IN"), L - 16, Y(v) + 9); });
  g.textAlign = "center"; for (let y = Math.ceil(x0 / 5) * 5; y <= x1; y += 5) g.fillText(String(y), X(y), B + 44);
  const ends = [];
  ser.forEach((s) => { g.strokeStyle = col[s.c]; g.lineWidth = 7; g.lineJoin = "round"; g.beginPath(); s.pts.forEach((p, i) => (i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])))); g.stroke(); const p = s.pts[s.pts.length - 1]; ends.push({ c: s.c, y: Y(p[1]), v: p[1], x: X(p[0]) }); });
  ends.sort((a, b) => a.y - b.y); for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 64) ends[i].y = ends[i - 1].y + 64;
  g.textAlign = "left"; ends.forEach((e) => { g.fillStyle = "#12201c"; g.font = "700 30px Inter, sans-serif"; g.fillText(SHORT[e.c] || e.c, e.x + 18, e.y); g.font = "400 28px Inter, sans-serif"; g.fillStyle = "#4d5d58"; g.fillText(fmtV(e.v, m.digits), e.x + 18, e.y + 32); });
  g.font = "400 24px Inter, sans-serif"; g.fillStyle = "#4d5d58"; g.fillText("Source: Our World in Data energy dataset (Ember, Energy Institute, EIA)", 70, 1150);
  const url = cv.toDataURL("image/png");
  $("imgOut").innerHTML = `<img src="${url}" alt="${esc(title)} chart for LinkedIn"><p class="note" style="margin-top:6px">Right-click or long-press the image to save it, then add it to your post. 1200 × 1200 px, the square size LinkedIn shows in full.</p>`;
});

/* ---------- translator ---------- */
const TR_UNITS = [["kWh", "energy", 1], ["MWh", "energy", 1e3], ["GWh", "energy", 1e6], ["TWh", "energy", 1e9], ["billion units (BU)", "energy", 1e9], ["kW", "power", 1], ["MW", "power", 1e3], ["GW", "power", 1e6], ["tonnes CO₂", "co2", 1000], ["litres", "water", 1], ["billion litres", "water", 1e9]];
$("trUnit").innerHTML = TR_UNITS.map((u, i) => `<option value="${i}" ${u[0] === "TWh" ? "selected" : ""}>${esc(u[0])}</option>`).join("");
function renderTr() {
  const v = parseFloat($("trVal").value), u = TR_UNITS[+$("trUnit").value];
  if (!(v > 0)) { $("trOut").innerHTML = `<p class="note">Enter a positive number.</p>`; return; }
  const total = v * u[2], list = equivalents(u[1], total);
  const ci = gridCI();
  const rows = list.map((o) => `<div><span>${esc(o.n < 1.5 ? o.one : o.many)}<br><small class="note">${esc(o.how)}</small></span><b>${big(o.n)}</b></div>`);
  if (u[1] === "energy" && ci) rows.push(`<div><span>tonnes of CO₂ on India's grid<br><small class="note">${fmtV(ci[1], 0)} g per kWh, ${ci[0]}</small></span><b>${big(total * ci[1] / 1e6)}</b></div>`);
  $("trOut").innerHTML = rows.join("") || `<p class="note">Too small for these objects.</p>`;
}
$("trVal").addEventListener("input", renderTr); $("trUnit").addEventListener("change", renderTr);

/* ---------- boot ---------- */
function renderAll() { renderThemes(); renderNews(); renderObjects(); renderFormats(); renderNugSelect(); rebuild(); }
$("fresh").textContent = `News ${N.fetched || "not fetched"} · data to ${S?.latestYear || "–"}`;
$("dataLead").textContent = `Yearly electricity and energy data for India, the world, China, the US and the EU, to ${S.latestYear}. Pick a metric, compare up to four, hover for values, and turn any chart into a square image for your post.`;
renderAll(); renderMetric(); drawChart(); renderTr(); renderLog();
}
