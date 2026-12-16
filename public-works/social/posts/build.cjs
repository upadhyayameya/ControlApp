#!/usr/bin/env node
// Instagram carousel posts for Mumbai Public Works, built from the dashboard data.
// Run: node public-works/social/posts/build.cjs [outDir]
// Every figure is read from public-works/data; `expect()` stops the build if the data no longer
// says what the slide text says, so a post can't drift from the dashboard.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..", "..");
const OUT = path.resolve(process.argv[2] || path.join(__dirname, "out"));

// ---------- data ----------
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of [...html.matchAll(/<script src="(data\/[^"]+)"/g)].map((m) => m[1]))
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const D = ctx.window.PUBLIC_WORKS_DATA, DL = ctx.window.PUBLIC_WORKS_DELAYS;
const P = (id) => { const p = D.projects.find((x) => x.id === id); if (!p) throw new Error("no project " + id); return p; };
const problems = [];
const expect = (what, got, want) => { if (got !== want) problems.push(`${what}: data has ${JSON.stringify(got)}, post says ${JSON.stringify(want)}`); };

const inr = (n) => Math.round(n).toLocaleString("en-IN");
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const when = (d) => { if (!d) return ""; const [y, m] = d.split("-"); return m ? `${MON[+m - 1]} ${y}` : y; };
const pct = (a, b) => Math.round((b / a - 1) * 100);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

// ---------- slide templates (1080 × 1350) ----------
const CSS = fs.readFileSync(path.join(__dirname, "slides.css"), "utf8");
function page(body, n, total, src, theme, ghost) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${path.join(__dirname, "fonts", "fonts.css")}"><style>${CSS}</style></head>
<body><div class="slide ${theme ? "t-" + theme : ""}">${ghost ? `<div class="ghost" style="${ghost.style}">${ghost.text}</div>` : ""}
<header><span class="deva">मुंबई सार्वजनिक कामे</span><span class="lat">MUMBAI PUBLIC WORKS</span></header>
${total > 1 ? `<div class="count">${n}/${total}</div>` : ""}
<main>${body}</main>
${src ? `<footer>${esc(src)}</footer>` : ""}
${total > 1 && n < total ? `<div class="swipe">Swipe →</div>` : ""}
</div></body></html>`;
}
const T = {
  cover: (o) => `<div class="cover">${o.kicker ? `<div class="kick">${o.kicker}</div>` : ""}<h1>${o.title}</h1>${o.sub ? `<p class="sub">${o.sub}</p>` : ""}${o.big ? `<div class="huge ${o.bigClass || ""}">${o.big}</div>` : ""}</div>`,
  missed: (o) => `<div class="kick">${o.kicker}</div><h2>${o.name}</h2>
    <div class="dates">${o.dates.map((d, i) => `<div class="d ${i < o.dates.length - 1 || o.lastMissed ? "x" : "now"}"><em>${d[0]}</em><b>${d[1]}</b></div>`).join("")}</div>
    <div class="now-box"><em>Where it stands</em><p>${o.now}</p></div>`,
  cost: (o) => {
    const w1 = Math.max(60, Math.round(900 * o.from / o.to));
    return `<div class="kick">${o.kicker}</div><h2>${o.name}</h2>
    <div class="cost"><em>${o.fromLabel}</em><b>₹${inr(o.from)} cr</b><i style="width:${w1}px"></i></div>
    <div class="cost new"><em>${o.toLabel}</em><b>₹${inr(o.to)} cr${o.plus ? "+" : ""}</b><i style="width:900px"></i></div>
    <div class="stamp">${o.stamp}</div>${o.note ? `<p class="note">${o.note}</p>` : ""}`;
  },
  bars: (o) => {
    const max = Math.max(...o.rows.map((r) => r[1]));
    return `<div class="kick">${o.kicker}</div><h2>${o.title}</h2><div class="bars">${o.rows.map((r) =>
      `<div class="bar"><span class="lbl">${r[0]}</span><span class="track"><i style="width:${Math.round(100 * r[1] / max)}%;background:${r[2]}"></i></span><b>${r[1]}</b></div>`).join("")}</div>${o.note ? `<p class="note">${o.note}</p>` : ""}`;
  },
  facts: (o) => `<div class="kick">${o.kicker}</div><h2>${o.title}</h2><ul class="facts">${o.items.map((i) => `<li><b>${i[0]}</b><span>${i[1]}</span></li>`).join("")}</ul>`,
  steps: (o) => `<div class="kick">${o.kicker}</div><h2>${o.title}</h2><div class="steps">${o.items.map((i, k) =>
    `<div class="step ${k === o.items.length - 1 ? "last" : ""}"><em>${i[0]}</em><b>₹${inr(i[1])} cr</b></div>`).join('<div class="arrow">↓</div>')}</div>${o.note ? `<p class="note">${o.note}</p>` : ""}`,
  progress: (o) => `<div class="kick">${o.kicker}</div><h2>${o.title}</h2><div class="prog">${o.items.map((i) =>
    `<div class="pr"><div class="pl"><span>${i[0]}</span><b>${i[1]}%</b></div><span class="track"><i style="width:${i[1]}%"></i></span></div>`).join("")}</div>${o.note ? `<p class="note">${o.note}</p>` : ""}`,
  wcover: (o) => `<div class="wc"><svg class="map" viewBox="0 0 ${MAP.W} ${MAP.H}" preserveAspectRatio="xMaxYMax meet">${MAP.wards}${o.dots.map((d) => { const [x, y] = MAP.xy(d[0]); return `<circle cx="${x}" cy="${y}" r="17" fill="${{ ok: "#1f9d46", bad: "#e5372f", wait: "#fff" }[d[1]]}" stroke="#111" stroke-width="5"/>`; }).join("")}</svg>
    <div class="pre">Mumbai's</div><div class="yr">2026</div><div class="wr">WRAPPED</div>
    <div class="stats">${o.rows.map((r) => `<div class="st ${r[2]}"><b>${r[0]}</b><span>${r[1]}</span></div>`).join("")}</div></div>`,
  wlist: (o) => `<div class="wl"><div class="wk">${o.kicker}</div><div class="wt">${o.title}</div><div class="rowsx">${o.items.map((i) =>
    `<div class="rx ${o.w3 ? "w3" : ""}"><div class="lft ${i.c ? "c-" + i.c : ""}">${i.left}${i.small ? `<small>${i.small}</small>` : ""}</div><div><b>${i.name}</b><span>${i.note}</span></div><span class="ic">${ICO[i.icon]}</span></div>`).join("")}</div></div>`,
  whero: (o) => `<div class="hero"><div class="medal"><i>★</i>${o.kicker}</div><h2>${o.title}</h2><div class="big"><b>${o.big}</b><span>${o.bigLabel}</span></div>
    <div class="tl"><div class="rail"></div><div class="used" style="width:${o.usedPct}%"></div><div class="spare" style="left:${o.usedPct}%;width:${100 - o.usedPct}%"></div><div class="sp">${o.spareLabel}</div>
    ${o.nodes.map((n) => `<div class="node ${n.cls || ""}" style="left:${n.at}%"></div>${n.when ? `<div class="lab ${n.r ? "r" : ""} ${n.cls === "g" ? "g" : ""}" style="left:${n.at}%"><em>${n.when}</em><span>${n.what}</span></div>` : ""}`).join("")}</div>
    <p class="note">${o.note}</p></div>`,
  wdue: (o) => `<div class="dh"><div><div class="wk">${o.kicker}</div><div class="wt">${o.title}</div></div><div class="cal"><div class="m">DEC</div><div class="d">31</div><div class="y">2026</div></div></div>
    <div class="rowsx">${o.items.map((i) => `<div class="rx"><span class="ic">${ICO[i.icon]}</span><div><b>${i.name}</b><span>${i.note}</span></div></div>`).join("")}</div>`,
  wcta: (o) => `<div class="wcta">${o.noCal ? "" : `<div class="cal"><div class="m">JAN</div><div class="d">1</div><div class="y">2027</div></div>`}<div class="wt">${o.title}</div><p>${o.sub}</p>
    <div class="acts">${o.acts.map((a) => `<div class="act"><span class="ic">${a[0]}</span><span>${a[1]}</span></div>`).join("")}</div></div>`,
  acover: (o) => `<div class="ac"><svg class="map" viewBox="0 0 ${MAP.W} ${MAP.H}" preserveAspectRatio="xMaxYMax meet">${MAP.highlight(o.ward)}</svg>
    <div class="wk">${o.kicker}</div><div class="nm">${o.name}</div><div class="deva">${o.deva}</div><p class="lede">${o.lede}</p>
    <div class="stats">${o.rows.map((r) => `<div class="st ${r[2]}"><b>${r[0]}</b><span>${r[1]}</span></div>`).join("")}</div></div>`,
  acost: (o) => `<div class="cs"><div class="wk">${o.kicker}</div><h2>${o.title}</h2>
    <div class="money"><span class="from">₹${inr(o.from)}</span><span class="arr">→</span><span class="to">₹${inr(o.to)}</span></div><div class="unit">CRORE · ${o.unitNote}</div>
    <div class="stamp2">${o.stamp}</div>
    ${o.missed.length ? `<div class="dl"><em>Deadlines missed</em>${o.missed.map((d) => `<b>${d}</b>`).join("")}</div>` : ""}
    <div class="box"><em>${o.nowLabel}</em><p>${o.now}</p></div></div>`,
  twocost: (o) => `<div class="tc"><div class="wk">${o.kicker}</div><div class="wt">${o.title}</div>${o.items.map((i) =>
    `<div class="cb"><div class="hd"><h3>${i.name}</h3><span class="pc2">+${pct(i.from, i.to)}%</span></div><div class="mn"><s>₹${inr(i.from)}</s><i>→</i><b>₹${inr(i.to)}</b><em>CRORE</em></div><p>${i.note}</p></div>`).join("")}</div>`,
  who: (o) => `<div class="who"><div class="wk">${o.kicker}</div><div class="wt">${o.title}</div>
    <div class="big2">${o.top.map((p) => `<div class="pc"><em>${p[0]}</em><b>${p[1]}</b><span>${p[2]}</span></div>`).join("")}</div>
    <div class="sub2">${o.corpLabel}</div><div class="cg">${o.corps.map((c) => `<div class="cp"><i>${c.ward}</i><div><b>${c.name}</b><span>${c.area}</span></div></div>`).join("")}</div>
    <p class="fine">${o.fine}</p></div>`,
  pcover: (o) => `<div class="pcv"><div class="wk">${o.kicker}</div><div class="pbig">${o.big}</div><div class="ptl">${o.title}</div><p class="psub">${o.sub}</p><span class="pic">${ICO[o.icon]}</span></div>`,
  pvs: (o) => { const max = Math.max(o.a.value, o.b.value); const bar = (x) => `<div class="vb ${x.cls}"><em>${x.label}</em><div class="vrow"><i style="width:${Math.max(8, Math.round(100 * x.value / max))}%"></i><b>${inr(x.value)}</b></div><span>${x.unit}</span></div>`;
    return `<div class="pvs"><div class="wk">${o.kicker}</div><div class="wt">${o.title}</div>${bar(o.a)}${bar(o.b)}<div class="stamp3">${o.stamp}</div><p class="pn">${o.note}</p></div>`; },
  hbars: (o) => { const max = Math.max(...o.rows.map((r) => r[1]));
    return `<div class="hb"><div class="wk">${o.kicker}</div><div class="wt">${o.title}</div>${o.rows.map((r) => `<div class="hr ${r[2] || ""}"><span class="hl">${r[0]}</span><span class="ht"><i style="width:${Math.round(100 * r[1] / max)}%"></i></span><b>${r[1]}<small>${o.unit}</small></b></div>`).join("")}<p class="pn">${o.note}</p></div>`; },
  ppair: (o) => `<div class="pp"><div class="wk">${o.kicker}</div><div class="wt">${o.title}</div><div class="pair">${o.items.map((i) => `<div class="pi ${i.cls || ""}"><em>${i.label}</em><b>${i.big}</b><span>${i.note}</span></div>`).join("")}</div><p class="pn">${o.note}</p></div>`,
  cta: (o) => `<div class="cta"><div class="logo"><span class="deva">मुंबई सार्वजनिक कामे</span><span class="l1">MUMBAI</span><span class="l2">PUBLIC WORKS</span></div>
    <h2>${o.title}</h2><div class="acts">${o.acts.map((a) => `<div class="act"><span class="ic">${a[0]}</span><span>${a[1]}</span></div>`).join("")}</div></div>`,
};
const ICON = {
  follow: `<svg viewBox="0 0 24 24" width="54" height="54"><circle cx="9" cy="8" r="4" fill="none" stroke="#111" stroke-width="2.2"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6" fill="none" stroke="#111" stroke-width="2.2"/><path d="M19 8v6M16 11h6" stroke="#111" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  send: `<svg viewBox="0 0 24 24" width="54" height="54"><path d="M22 3 L9.5 13.5 M22 3 L15 21 L11 13 L3 10 Z" fill="none" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  save: `<svg viewBox="0 0 24 24" width="54" height="54"><path d="M6 3h12v18l-6-4-6 4z" fill="none" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  ward: `<svg viewBox="0 0 24 24" width="54" height="54"><path d="M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12z" fill="none" stroke="#111" stroke-width="2.2"/><circle cx="12" cy="10" r="2.5" fill="#111"/></svg>`,
};

// line icons for the wrap cards (24×24, currentColor)
const ic = (d) => `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICO = {
  train: ic(`<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l1.5-4M15 21l-1.5-4"/><circle cx="9" cy="14" r=".8" fill="currentColor"/><circle cx="15" cy="14" r=".8" fill="currentColor"/>`),
  bridge: ic(`<path d="M2 16h20M4 16V9M20 16V9M4 9c4 5 12 5 16 0M8 16v-3.5M12 16v-2.8M16 16v-3.5M2 20h20"/>`),
  road: ic(`<path d="M8 3 5 21M16 3l3 18M12 4v3M12 10.5v3M12 17v3"/>`),
  walk: ic(`<circle cx="13" cy="4" r="1.8"/><path d="m9 21 2.5-6.5L14 17v4M11.5 14.5 12.5 9l-3 1.5L8 13M12.5 9l2.5 3 3 1"/>`),
  hospital: ic(`<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M12 8v7M8.5 11.5h7"/>`),
  waste: ic(`<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>`),
  fish: ic(`<path d="M3 12c4-6 11-6 15 0-4 6-11 6-15 0zM18 12l3-3v6z"/><circle cx="8" cy="11" r=".9" fill="currentColor"/>`),
  arch: ic(`<path d="M3 21h18M4 21V9h16v12M4 9l1-3h14l1 3M9 21v-5a3 3 0 0 1 6 0v5M7 12v2M17 12v2"/>`),
  drop: ic(`<path d="M12 3c3.5 4.5 6 8 6 11a6 6 0 0 1-12 0c0-3 2.5-6.5 6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>`),
  tap: ic(`<path d="M3 9h9a3 3 0 0 1 3 3v2M3 6v6M15 14h3M9 9V6h4"/><path d="M16.5 17c.8 1 1.2 1.7 1.2 2.3a1.2 1.2 0 0 1-2.4 0c0-.6.4-1.3 1.2-2.3z"/>`),
  pipe: ic(`<path d="M3 8h7v8H3M14 8h7v8h-7M10 10h4M10 14h4"/><path d="M6.5 18.5c.5.7.8 1.2.8 1.6a.8.8 0 0 1-1.6 0c0-.4.3-.9.8-1.6z"/>`),
  rupee: ic(`<path d="M7 5h10M7 9h10M7 5c5 0 7 1.5 7 4s-2 4-7 4l7 7"/>`),
  dam: ic(`<path d="M3 20h18M5 20 7 6h10l2 14M9 10h6M8.5 14h7"/>`),
  cap: ic(`<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>`),
  mic: ic(`<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>`),
  people: ic(`<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.2c3 .3 5 2.6 5 5.8"/>`),
  tick: ic(`<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 12 3 3 5-6"/>`),
  mono: ic(`<path d="M3 5h18M7 5v3M17 5v3"/><rect x="4" y="8" width="16" height="9" rx="3"/><path d="M4 12h16M9 21l3-4 3 4"/>`),
};

// Mumbai ward outlines for the wrap cover
const MAP = (() => {
  const W = ctx.window.PUBLIC_WORKS_WARDS, pts = [];
  W.features.forEach((f) => f.geometry.coordinates.forEach((poly) => poly.forEach((ring) => ring.forEach((c) => pts.push(c)))));
  const lo = Math.min(...pts.map((c) => c[0])), hi = Math.max(...pts.map((c) => c[0])), la = Math.min(...pts.map((c) => c[1])), lb = Math.max(...pts.map((c) => c[1]));
  const kx = Math.cos(((la + lb) / 2) * Math.PI / 180), k = 1000 / (lb - la);
  const xy = (q) => [+(((q.lng ?? q[0]) - lo) * kx * k + 10).toFixed(1), +((lb - (q.lat ?? q[1])) * k + 10).toFixed(1)];
  const list = W.features.map((f) => ({ ward: f.properties.ward, d: f.geometry.coordinates.map((poly) => poly.map((ring) => "M" + ring.map((c) => xy(c).join(",")).join("L") + "Z").join("")).join("") }));
  const wards = list.map((w) => `<path d="${w.d}"/>`).join("");
  const highlight = (codes) => list.map((w) => `<path class="${[].concat(codes).includes(w.ward) ? "hl" : ""}" d="${w.d}"/>`).join("");
  return { W: Math.ceil((hi - lo) * kx * k + 20), H: 1020, xy, wards, highlight };
})();
const ctaSlide = (title, share) => ({ t: "cta", title, acts: [[ICON.ward, "Find your ward: link in bio"], [ICON.send, share], [ICON.save, "Save this for later"], [ICON.follow, "Follow for more"]] });

// ---------- posts ----------
const posts = [];

// 1. Missed deadlines, twice
{
  const ss = P("STATE-04"), ck = P("CENT-01"), bh = P("BMCS-01"), by = P("BMCI-08"), mo = P("STATE-02");
  expect("Shiv Smarak status", ss.status, "Stalled"); expect("Shiv Smarak target", ss.targetDate, "2021-10-18"); expect("Shiv Smarak revised", ss.revisedTargetDate, "2022-10-18"); expect("Shiv Smarak cost", ss.cost.original, 3600);
  expect("CSMT–Kurla target", ck.targetDate, "2021-03"); expect("CSMT–Kurla revised", ck.revisedTargetDate, "2025-12"); expect("CSMT–Kurla status", ck.status, "Delayed");
  expect("Bhagwati target", bh.targetDate, "2022-10"); expect("Bhagwati revised", bh.revisedTargetDate, "2025-11"); expect("Bhagwati progress", bh.progress, 85);
  expect("Byculla target", by.targetDate, "2023-10"); expect("Byculla revised", by.revisedTargetDate, "2026-11"); expect("Byculla status", by.status, "Delayed");
  expect("Monorail target", mo.targetDate, "2026-05"); expect("Monorail revised", mo.revisedTargetDate, "2026-09"); expect("Monorail status", mo.status, "Delayed");
  posts.push({
    slug: "01-missed-twice",
    slides: [
      [{ t: "cover", kicker: "Mumbai public works", title: "Missed the deadline.<br><span class='y'>Then missed the new one.</span>", sub: "5 Mumbai projects that slipped past a revised deadline too", big: "5", bigClass: "red" }, "Status as of our last check, Nov–Dec 2026. Sources on each slide."],
      [{ t: "missed", kicker: "Memorial · PWD Maharashtra", name: "Shiv Smarak, off Girgaum Chowpatty", dates: [["Due", when(ss.targetDate)], ["Extended to", when(ss.revisedTargetDate)]], lastMissed: true,
        now: `Work stopped in January 2019 after a Supreme Court order. No report of the stay being lifted. Estimated cost ₹${inr(ss.cost.original)} cr.` }, "Sources: Mumbai Live (Jan 2019, Oct 2021); Business Standard/PTI (Mar 2018); FPJ (Oct 2024)"],
      [{ t: "missed", kicker: "Rail · Central Railway", name: "CSMT–Kurla 5th & 6th lines", dates: [["Due", when(ck.targetDate)], ["Then", "Mar 2024"], ["Then (Phase 1)", when(ck.revisedTargetDate)]], lastMissed: true,
        now: `Sanctioned in 2008. Land acquisition only finished in January 2026. A tender for the remaining Vidyavihar–Parel track work came out in July 2026: 24 months once a contractor is chosen.` }, "Sources: Free Press Journal (Apr 2025, Apr 2026, Jul 2026); CAG audit via FPJ"],
      [{ t: "missed", kicker: "Health · BMC", name: "Bhagwati Hospital, Borivali", dates: [["Due", when(bh.targetDate)], ["Then", when(bh.revisedTargetDate)]], lastMissed: true,
        now: `The 490-bed building was ${bh.progress}% complete (Jul 2026) but is not open. Opening now waits on a disputed plan to hand it to a private operator for 30 years.` }, "Sources: Free Press Journal (Oct 2025, Jul 2026, Nov 2026)"],
      [{ t: "missed", kicker: "Bridge · MahaRail for BMC", name: "Byculla cable-stayed bridge", dates: [["Due", when(by.targetDate)], ["Then", "Jul 2024"], ["Then", "Oct 2025"], ["Then", "May 2026"], ["Now expected", when(by.revisedTargetDate)]], lastMissed: false,
        now: `All 40 stay cables were up by May 2026. It replaces a 103-year-old bridge. No opening reported as of 20 Nov 2026.` }, "Sources: Free Press Journal (May 2026); Lokmat Times (Apr 2026)"],
      [{ t: "missed", kicker: "Transit · MMRDA", name: "Mumbai Monorail", dates: [["Shut for upgrade", "Sep 2025"], ["Restart due", when(mo.targetDate)], ["Then", when(mo.revisedTargetDate)]], lastMissed: true,
        now: `Still suspended. MMRDA is reviewing IIT-Bombay safety advice on gaps between the guideways. Unlikely to restart before the end of 2026; no new date.` }, "Sources: Free Press Journal (May, Aug, Nov 2026); Business Standard (Sep 2025)"],
      [ctaSlide("Is a late project on your street?", "Send this to someone who uses one of these"), ""],
    ],
    caption: `Missed the deadline. Then missed the new one. 🗓️❌

5 Mumbai projects that slipped past a revised deadline too:

🏛️ Shiv Smarak: due ${when(ss.targetDate)}, extended to ${when(ss.revisedTargetDate)}. Stopped since 2019 by a Supreme Court order.
🚆 CSMT–Kurla 5th/6th lines: due ${when(ck.targetDate)}, then Mar 2024, then end-2025. Sanctioned in 2008.
🏥 Bhagwati Hospital, Borivali: due ${when(bh.targetDate)}, then ${when(bh.revisedTargetDate)}. ${bh.progress}% built, still shut.
🌉 Byculla bridge: due ${when(by.targetDate)}, then Jul 2024, Oct 2025 and May 2026. Now expected ${when(by.revisedTargetDate)}; no opening reported as of 20 Nov.
🚝 Monorail: shut since Sep 2025. Restart targets of May and Sep 2026 both missed.

Status as of our last check (Nov–Dec 2026). Every claim links to its source on the site.

Which one affects you? Tell us in the comments 👇
📍 Find your ward: link in bio
🔁 Send this to someone who's still waiting

#mumbai #mumbaiinfrastructure #bmc #mmrda #mumbaimonorail #byculla #borivali #centralrailway #mumbaikar #civictech #opendata #mumbainews`,
  });
}

// 2. Cost overruns
{
  const vb = P("MUM-014"), m3 = P("MUM-004"), cr = P("MUM-025"), co = P("MUM-001"), ck = P("CENT-01");
  expect("VBSL cost", [vb.cost.original, vb.cost.revised].join(), "7502,18120.96");
  expect("Metro 3 cost", [m3.cost.original, m3.cost.revised].join(), "23136,37276");
  expect("Concrete roads cost", [cr.cost.original, cr.cost.revised].join(), "12000,17000");
  expect("Coastal Road cost", [co.cost.original, co.cost.revised].join(), "12721,14977");
  expect("CSMT–Kurla cost", [ck.cost.original, ck.cost.revised].join(), "115,1337");
  const r = (p) => [p.cost.original, p.cost.revised];
  posts.push({
    slug: "02-bigger-bill",
    slides: [
      [{ t: "cover", kicker: "Mumbai public works", title: "Same project.<br><span class='y'>Bigger bill.</span>", sub: "How much 5 big Mumbai projects now cost, against what they were meant to cost", big: `+₹${inr([vb, m3, cr, co, ck].reduce((s, p) => s + p.cost.revised - p.cost.original, 0))} cr`, bigClass: "red small" }, "Total of the five increases. Sources on each slide."],
      [{ t: "cost", kicker: "Sea bridge · MSRDC", name: "Versova–Bandra Sea Link", from: r(vb)[0], to: r(vb)[1], fromLabel: "2017 estimate", toLabel: "2024 cost", stamp: `+${pct(...r(vb))}%`, note: `${vb.progress}% of civil work done by April 2026. Due May 2028.` }, "Source: ThePrint (Feb 2026); Free Press Journal (Apr 2026)"],
      [{ t: "cost", kicker: "Metro · MMRCL", name: "Metro 3 (Aqua line)", from: r(m3)[0], to: r(m3)[1], fromLabel: "Original cost", toLabel: "Revised, approved Feb 2024", stamp: `+${pct(...r(m3))}%`, note: "Fully open since October 2025. Meant to open in 2021–22." }, "Sources: MMRCL / GoI sanction order (Feb 2024); FPJ (Aug 2022, Oct 2025)"],
      [{ t: "cost", kicker: "Roads · BMC", name: "Concrete roads, all 24 wards", from: r(cr)[0], to: r(cr)[1], plus: true, fromLabel: "Original", toLabel: "Now (\"over ₹17,000 cr\")", stamp: `+${pct(...r(cr))}%`, note: `${cr.progress}% of about 700 km done. A further ₹8,614 cr Phase III was tendered in Nov 2026.` }, "Sources: ThePrint (Jun 2026); Free Press Journal (Jul, Nov 2026)"],
      [{ t: "cost", kicker: "Road · BMC", name: "Coastal Road (south)", from: r(co)[0], to: r(co)[1], fromLabel: "Original", toLabel: "After 7 revisions", stamp: `+${pct(...r(co))}%`, note: "Fully open since August 2025." }, "Sources: Free Press Journal (Apr 2026); Swarajya (Apr 2026)"],
      [{ t: "cost", kicker: "Rail · Central Railway", name: "CSMT–Kurla 5th & 6th lines", from: r(ck)[0], to: r(ck)[1], fromLabel: "Sanction estimate, 2008-09", toLabel: "Revised cost", stamp: `${(r(ck)[1] / r(ck)[0]).toFixed(1)}×`, note: "A 2014 estimate put it at ₹890.89 cr. Still not built." }, "Sources: Free Press Journal (Sep 2024, Apr 2025, Jul 2026); CAG audit"],
      [ctaSlide("Who's paying for your street?", "Send this to someone who pays Mumbai taxes"), ""],
    ],
    caption: `Same project. Bigger bill. 💸

What 5 big Mumbai projects were meant to cost, and what they cost now:

🌉 Versova–Bandra Sea Link: ₹${inr(vb.cost.original)} cr → ₹${inr(vb.cost.revised)} cr (+${pct(...r(vb))}%)
🚇 Metro 3: ₹${inr(m3.cost.original)} cr → ₹${inr(m3.cost.revised)} cr (+${pct(...r(m3))}%)
🛣️ Concrete roads: ₹${inr(cr.cost.original)} cr → over ₹${inr(cr.cost.revised)} cr (+${pct(...r(cr))}%)
🌊 Coastal Road (south): ₹${inr(co.cost.original)} cr → ₹${inr(co.cost.revised)} cr after 7 revisions (+${pct(...r(co))}%)
🚆 CSMT–Kurla 5th/6th lines: ₹${inr(ck.cost.original)} cr at sanction (2008-09) → ₹${inr(ck.cost.revised)} cr

Every number links to its source on the site. Nothing is estimated by us.

Which one surprised you most? 👇
📍 Find your ward: link in bio
🔁 Send this to someone who pays Mumbai taxes

#mumbai #mumbaiinfrastructure #mumbaimetro #coastalroad #sealink #bmc #msrdc #mumbaikar #civictech #opendata #mumbainews`,
  });
}

// 3. Where 164 projects stand
{
  const st = {}; D.projects.forEach((p) => (st[p.status] = (st[p.status] || 0) + 1));
  const n = D.projects.length;
  expect("project count", n, 164);
  const rows = [["Completed", st["Completed"], "#3fb950"], ["Partly open", st["Partially open"], "#2fb7a0"], ["In progress", st["In progress"], "#4f8ff7"], ["Delayed", st["Delayed"], "#f0a500"], ["Stalled", st["Stalled"], "#ff4545"], ["Not started", st["Not started"], "#8a96a3"]];
  const sec = {}; D.projects.forEach((p) => (sec[p.sector] = (sec[p.sector] || 0) + 1));
  const secRows = Object.entries(sec).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([k, v]) => [k, v, "#f4c300"]);
  posts.push({
    slug: "03-where-they-stand",
    slides: [
      [{ t: "cover", kicker: "Mumbai public works", title: `We track <span class='y'>${n}</span> projects.<br>Here's where they stand.`, sub: `Only ${st["Completed"]} are finished.`, big: `${st["Completed"]}/${n}`, bigClass: "small" }, `Status as of Nov–Dec 2026, from official records and news reports`],
      [{ t: "bars", kicker: `All ${n} projects`, title: "By status", rows, note: `${st["Delayed"] + st["Stalled"]} are delayed or stalled. ${st["Not started"]} haven't started.` }, "Mumbai Public Works dashboard, every status linked to a source"],
      [{ t: "bars", kicker: `All ${n} projects`, title: "What's being built", rows: secRows }, "Mumbai Public Works dashboard"],
      [ctaSlide("What's being built near you?", "Send this to a Mumbaikar"), ""],
    ],
    caption: `We track ${n} public works across Mumbai. Only ${st["Completed"]} are finished. 🏗️

✅ Completed: ${st["Completed"]}
🟢 Partly open: ${st["Partially open"]}
🔵 In progress: ${st["In progress"]}
🟠 Delayed: ${st["Delayed"]}
🔴 Stalled: ${st["Stalled"]}
⚪ Not started: ${st["Not started"]}

Metros, bridges, roads, hospitals, sewage plants and more, with cost, funders, deadlines and the MLAs for each area. Every status links to its source.

What should we look into next? 👇
📍 Find your ward: link in bio
🔁 Send this to a Mumbaikar

#mumbai #mumbaiinfrastructure #bmc #mmrda #mumbaimetro #mumbaikar #civictech #opendata #mumbainews #maharashtra`,
  });
}

// 4. Spotlight: Versova–Bandra Sea Link
{
  const vb = P("MUM-014"), d = DL["MUM-014"];
  expect("VBSL progress", vb.progress, 32); expect("VBSL due", vb.revisedTargetDate, "2028-05"); expect("VBSL first due", vb.targetDate, "2025");
  expect("VBSL latest update date", d.latest.date, "2026-11-19");
  posts.push({
    slug: "04-spotlight-versova-bandra-sea-link",
    slides: [
      [{ t: "cover", kicker: "Project spotlight", title: "Versova–Bandra<br><span class='y'>Sea Link</span>", sub: `9.8 km over the sea. Meant for ${vb.targetDate}. Now ${when(vb.revisedTargetDate)}.`, big: `${vb.progress}%`, bigClass: "red" }, "Civil work done by April 2026. Source: Free Press Journal (Apr 2026)"],
      [{ t: "facts", kicker: "What it is", title: "A second sea bridge up the west coast", items: [["9.8 km", "sea bridge from Bandra to Versova"], ["17.17 km", "including four connector roads on land"], ["MSRDC", "builds it for the state government"], ["Webuild–APCO", "the contractors; Reliance Infra left the JV in 2022"]] }, "Sources: ThePrint (Feb 2026); Free Press Journal (Apr 2026)"],
      [{ t: "steps", kicker: "The cost", title: "Up 2.4× since 2017", items: [["2017 estimate", 7502], ["2018, after bids", 11332.8], ["2024", vb.cost.revised]] }, "Source: ThePrint (Feb 2026)"],
      [{ t: "progress", kicker: "Progress, April 2026", title: "Seven years in, a third done", items: [["Civil work", vb.progress], ["Piling", 46.73], ["Pre-cast segments", 24.8]], note: "Marine work stops every monsoon." }, "Source: Free Press Journal (Apr 2026)"],
      [{ t: "facts", kicker: "Why it's late", title: "What slowed it down", items: [["COVID-19", "slowed the early work"], ["Design changes", "after fishing-community objections: new Juhu exit, shifted navigation span"], ["Casting yard", "moved from Juhu to Malad"], ["The sea", "slow piling in open water; no marine work in the monsoon"]] }, "Sources: ThePrint (Feb 2026); Free Press Journal (Apr 2026)"],
      [{ t: "facts", kicker: "What's next", title: `Due ${when(vb.revisedTargetDate)}`, items: [["Nov 2026", "four steel deck sections being fabricated in China"], ["Before 2027 monsoon", "deck sections to be launched"], [when(vb.revisedTargetDate), "target to open"], ["Warning", "officials say the date could slip by a few months"]] }, "Source: Free Press Journal (19 Nov 2026)"],
      [ctaSlide("Do you live along the route?", "Send this to someone in Bandra, Juhu or Versova"), ""],
    ],
    caption: `Versova–Bandra Sea Link: where it stands 🌉

📏 9.8 km sea bridge (17.17 km with connectors) from Bandra to Versova
💸 ₹${inr(vb.cost.original)} cr in 2017 → ₹${inr(vb.cost.revised)} cr in 2024
🏗️ ${vb.progress}% of civil work done by April 2026
🗓️ Meant for ${vb.targetDate}. Now due ${when(vb.revisedTargetDate)}, and officials say it could slip

Why it's late: COVID, design changes after fishing-community objections, a casting yard that had to move, and the sea itself.

Every number links to its source on the site.

Do you live along the route? 👇
📍 Find your ward: link in bio
🔁 Send this to someone in Bandra, Juhu or Versova

#mumbai #versova #bandra #juhu #sealink #msrdc #mumbaiinfrastructure #mumbaikar #civictech #mumbainews`,
  });
}

// 5. 2026, wrapped (status as of the data's last check; post in the last week of December)
{
  const done = D.projects.filter((p) => /^2026/.test(p.completedDate || "")).map((p) => p.id).sort();
  expect("projects completed in 2026", done.join(), "BMCI-02,BMCI-07,CENT-06,MORE-26,MUM-020,STATE-09");
  const due = (id, date, status) => { const p = P(id); expect(`${id} current deadline`, p.revisedTargetDate || p.targetDate, date); expect(`${id} status`, p.status, status); return p; };
  // Deadline in 2026 already passed, not finished
  due("BMCS-02", "2026-04", "Delayed"); due("BMCS-10", "2026-05", "Delayed"); due("BMCS-15", "2026-06", "Delayed");
  due("MORE-27", "2026-06", "Delayed"); due("STATE-02", "2026-09", "Delayed"); due("BMCI-08", "2026-11", "Delayed");
  // Due by 31 December 2026
  due("MUM-008", "2026-12", "Partially open"); due("MUM-007", "2026", "Delayed"); due("BMCI-03", "2026-12-31", "Delayed");
  due("BMCS-17", "2026-12", "Delayed"); due("MORE-07", "2026-12", "In progress");
  expect("Deonar progress note", P("BMCS-15").summary.includes("93% complete"), true);
  expect("Mahalaxmi August status", /western deck was done/.test(P("BMCI-03").summary) && /165 m eastern span on railway land has not started/.test(DL["BMCI-03"].latest.what), true);
  const src = "Status as of our last check (Nov–Dec 2026). Sources for every project on the site.";
  const missed = ["BMCS-02", "BMCS-10", "BMCS-15", "MORE-27", "STATE-02", "BMCI-08"], wire = ["MUM-008", "MUM-007", "BMCI-03", "BMCS-17", "MORE-07"];
  const AS_OF = [2026, 12];
  const overdue = (d) => { const [y, m] = d.split("-").map(Number); return (AS_OF[0] - y) * 12 + AS_OF[1] - m; };
  const MISSED = {
    "BMCS-02": { icon: "hospital", name: "Siddharth Hospital, Goregaon", note: "306 beds" },
    "BMCS-10": { icon: "hospital", name: "Bhandup hospital", note: "360 beds" },
    "BMCS-15": { icon: "waste", name: "Deonar waste-to-energy", note: "93% built" },
    "MORE-27": { icon: "walk", name: "Kurla–BKC skywalk", note: "Approved in 2021" },
    "STATE-02": { icon: "mono", name: "Monorail restart", note: "Shut since Sep 2025" },
    "BMCI-08": { icon: "bridge", name: "Byculla bridge", note: "Fifth missed deadline" },
  };
  posts.push({
    slug: "05-2026-wrapped",
    slides: [
      [{ t: "wcover", theme: "yellow",
        dots: [...["BMCI-02", "BMCI-07", "CENT-06", "MORE-26", "MUM-020", "STATE-09"].map((id) => [P(id).location, "ok"]), ...missed.map((id) => [P(id).location, "bad"]), ...wire.map((id) => [P(id).location, "wait"])],
        rows: [["6", "projects opened", "ok"], ["6", "missed a 2026 deadline", "bad"], ["5", "due by 31 December", "wait"]] }, src],
      [{ t: "wlist", theme: "green", ghost: { text: "6", style: "right:10px;top:300px;font-size:1000px;color:rgba(126,226,154,.09)" }, kicker: "Opened in 2026", title: "What Mumbai got", items: [
        { left: "Jan", icon: "train", name: "Khar–Borivali 6th line", note: "Last stretch, Kandivali–Borivali" },
        { left: "Jan", icon: "walk", name: "Bandra East skywalk", note: "680 m, station to BKC and the highway" },
        { left: "Feb", icon: "bridge", name: "Bellasis bridge, Tardeo", note: "Rebuilt in about 15 months" },
        { left: "Aug", icon: "road", name: "SCLR extension", note: "Kurla–Vakola arm completes 10.3 km" },
        { left: "Oct", icon: "bridge", name: "Sion rail overbridge", note: "After missing May and August" },
        { left: "Oct", icon: "bridge", name: "Vidyavihar overbridge", note: "First planned in 1991" }] }, "Sources: Free Press Journal; Mumbai Live; Swarajya; ThePrint (PTI)"],
      [{ t: "whero", theme: "cream", kicker: "Project of the year", title: "Bellasis bridge,<br>Tardeo", big: "4", bigLabel: "MONTHS<br>EARLY", usedPct: 79, spareLabel: "4 months to spare ↓",
        nodes: [{ at: 0, when: "Oct 2024", what: "Work starts on the new bridge" }, { at: 79, when: "Feb 2026", what: "Open, in about 15 months", cls: "g", r: true }, { at: 100, cls: "end" }],
        note: "Proof it can be done." }, "Source: Free Press Journal"],
      [{ t: "wlist", theme: "red", ghost: { text: "6", style: "right:10px;top:300px;font-size:1000px;color:rgba(255,255,255,.08)" }, kicker: "Missed a 2026 deadline", title: "Promised. Not delivered.",
        items: missed.map((id) => { const d = P(id).revisedTargetDate || P(id).targetDate, n = overdue(d); return { ...MISSED[id], left: n, small: (n === 1 ? "MONTH" : "MONTHS") + " LATE", note: `Due ${when(d)} · ${MISSED[id].note}` }; }) },
        "Months overdue as of 15 Dec 2026. Sources: Free Press Journal; Lokmat Times; Business Standard; BMC budget 2025-26"],
      [{ t: "wdue", theme: "black", kicker: "Down to the wire", title: "Due by<br>31 December", items: [
        { icon: "train", name: "Metro 9 to Mira-Bhayander", note: "First stretch opened in April" },
        { icon: "train", name: "Metro 6, Lokhandwala–Vikhroli", note: "Promised for the second half of 2026" },
        { icon: "bridge", name: "Mahalaxmi cable-stayed bridge", note: "Railway span hadn't started by August" },
        { icon: "waste", name: "Mulund dumping ground clean-up", note: "BMC has asked for time to April 2027" },
        { icon: "fish", name: "Byculla Zoo tunnel aquarium", note: "50 m long, 70 marine species" }] }, "Sources: Free Press Journal; Swarajya"],
      [{ t: "wcta", theme: "yellow", title: "We'll check who made it.", sub: "Follow so you don't miss the 1 January update.", acts: [[ICON.follow, "Follow for the update"], [ICON.send, "Send this to someone still waiting"], [ICON.ward, "Find your ward: link in bio"]] }, ""],
    ],
    caption: `Mumbai's 2026, wrapped 🗓️

✅ 6 projects opened
❌ 6 missed a 2026 deadline
⏳ 5 are due by 31 December

OPENED
🚆 Khar–Borivali 6th line (Jan)
🚶 Bandra East skywalk (Jan)
🌉 Bellasis bridge (Feb), finished with four months to spare 👏
🛣️ SCLR extension, Kurla–Vakola (Aug)
🌉 Sion rail overbridge (Oct), after missing May and August
🌉 Vidyavihar rail overbridge (Oct), first planned in 1991

MISSED (deadline in brackets)
🏥 Siddharth Hospital, Goregaon (Apr)
🏥 Bhandup multispeciality hospital (May)
♻️ Deonar waste-to-energy plant (Jun)
🚶 Kurla–BKC skywalk (Jun)
🚝 Monorail restart (Sep)
🌉 Byculla bridge (Nov)

DUE BY 31 DECEMBER
🚇 Metro 9 to Mira-Bhayander · 🚇 Metro 6 · 🌉 Mahalaxmi bridge · ♻️ Mulund dumping ground · 🐠 Byculla Zoo aquarium

We'll check on 1 January. Follow to see who made it.

Status as of our last check (Nov–Dec 2026). Every claim links to its source on the site.

Which one are you waiting for? 👇
📍 Find your ward: link in bio
🔁 Send this to someone still waiting

#mumbai #mumbai2026 #yearinreview #mumbaiinfrastructure #bmc #mmrda #mumbaimetro #mumbaimonorail #mumbaikar #civictech #opendata #mumbainews`,
  });
}

// 6. Your area: Byculla
{
  const K = "Byculla", here = D.projects.filter((p) => (p.constituencies || []).includes(K));
  const st = {}; here.forEach((p) => (st[p.status] = (st[p.status] || 0) + 1));
  expect("Byculla project count", here.length, 17);
  expect("Byculla statuses", JSON.stringify(st), JSON.stringify({ "In progress": 4, "Not started": 2, Delayed: 4, Completed: 5, "Partially open": 2 }));
  const mla = D.mlas.find((m) => m.constituency === K), mp = ctx.window.PUBLIC_WORKS_MPS.mps.find((m) => m.segments.includes(K));
  expect("Byculla MLA", `${mla.name} since ${mla.since}`, "Manoj Jamsutkar since 2024");
  expect("Byculla MP", `${mp.name}, ${mp.constituency}`, "Arvind Sawant, Mumbai South");
  const corps = ctx.window.PUBLIC_WORKS_CORPORATORS.corporators.filter((c) => c.ward >= 207 && c.ward <= 212);
  expect("Byculla corporator wards are in E ward", corps.every((c) => c.adminWard === "E"), true);
  expect("Wards 207-212 map to Byculla", [207, 208, 209, 210, 211, 212].every((w) => ctx.window.PUBLIC_WORKS_WARD_AC[w][0][0] === K), true);
  const jj = P("STATE-08");
  expect("JJ cost", [jj.cost.original, jj.cost.revised].join(), "407.16,778.75"); expect("JJ dates", [jj.targetDate, jj.revisedTargetDate, jj.status].join(), "2023-07,2025-03-30,Delayed");
  expect("Reay Road", [P("BMCI-04").revisedTargetDate, P("BMCI-04").completedDate].join(), "2025-01-26,2025-05-13");
  expect("Hancock", P("BMCI-05").status, "Partially open");
  expect("Coming dates", ["MORE-07", "BMCS-11", "MUM-012", "STATE-01", "CENT-27"].map((id) => P(id).revisedTargetDate || P(id).targetDate).join(), "2026-12,2027,2028-12,2032-08,2047");
  posts.push({
    slug: "06-your-area-byculla",
    slides: [
      [{ t: "acover", theme: "yellow", ward: "E", kicker: "Your area", name: "Byculla", deva: "भायखळा",
        lede: "Every public work we track that runs through your constituency, and who answers for it.",
        rows: [[here.length, "projects", "all"], [st["Completed"], "finished", "ok"], [st["Delayed"], "delayed", "bad"], [st["In progress"] + st["Partially open"], "under way", "run"]] },
        "Byculla Assembly constituency. Map shows BMC's E ward. Status as of our last check (Nov–Dec 2026)."],
      [{ t: "wlist", theme: "black", w3: true, kicker: "Byculla's bridges", title: "Five bridges. Five stories.", items: [
        { left: "Open", c: "ok", icon: "bridge", name: "Reay Road bridge", note: "Mumbai's first cable-stayed rail bridge on land. Opened May 2025, four months late" },
        { left: "Open", c: "ok", icon: "bridge", name: "Bellasis bridge", note: "Rebuilt in about 15 months, four months early (Feb 2026)" },
        { left: "Half", c: "wait", icon: "bridge", name: "Hancock bridge", note: "Open since 2022. Both approach roads still unfinished" },
        { left: "Late", c: "bad", icon: "bridge", name: "Byculla bridge", note: "80% built. Missed its November 2026 date, the latest of several" },
        { left: "Due", c: "wait", icon: "bridge", name: "Mahalaxmi bridge", note: "Due 31 Dec 2026. Railway span hadn't started by August" }] },
        "Sources: Free Press Journal; ThePrint (PTI); Mumbai Live; Swarajya; Lokmat Times"],
      [{ t: "acost", theme: "cream", kicker: "Health · Maharashtra govt", title: "JJ Hospital's new<br>super-speciality wing", from: jj.cost.original, to: jj.cost.revised,
        unitNote: "ORIGINAL BUDGET → REVISED", stamp: `+${pct(jj.cost.original, jj.cost.revised)}%`, missed: [when(jj.targetDate), when(jj.revisedTargetDate)],
        nowLabel: "October 2026", now: "Still not in use. Lifts and escalators not installed, fire-safety clearances pending, no occupation certificate. No new date." },
        "Sources: Free Press Journal (Sep 2023, Jul 2025); Medical Dialogues citing Hindustan Times (Oct 2026)"],
      [{ t: "wlist", theme: "black", w3: true, kicker: "What's coming", title: "On the way, eventually", items: [
        { left: "Dec 26", c: "wait", icon: "fish", name: "Byculla Zoo tunnel aquarium", note: "50 m long, 70 marine species" },
        { left: "2027", c: "wait", icon: "hospital", name: "Nair Hospital cancer centre", note: "Seven storeys. In its final stage in May 2026" },
        { left: "2028", c: "wait", icon: "road", name: "Orange Gate–Marine Drive tunnel", note: "Twin road tunnel. Boring started Feb 2026" },
        { left: "2032", c: "wait", icon: "train", name: "Metro 11, Wadala–Gateway", note: "Underground. Construction not yet started" },
        { left: "2047", c: "mute", icon: "walk", name: "Eastern Waterfront", note: "Port plan: promenade, ferry terminal, offices" },
        { left: "??", c: "bad", icon: "mono", name: "Monorail", note: "Shut since Sep 2025. No restart date" }] },
        "Target dates as officially given. Sources: Free Press Journal; ThePrint; Mumbai Port Authority"],
      [{ t: "who", theme: "cream", kicker: "Who answers for Byculla", title: "Your representatives", top: [["MLA", mla.name, `Byculla, since ${mla.since}`], ["MP", mp.name, mp.constituency]],
        corpLabel: "BMC corporators, wards 207–212", corps: corps.map((c) => ({ ward: c.ward, name: c.name, area: c.area })),
        fine: "Not sure of your ward? Look it up on the site: link in bio." }, "Sources: ADR/myneta (2024 Assembly and Lok Sabha results); BMC election results (Jan 2026)"],
      [{ t: "wcta", theme: "yellow", noCal: true, title: "Live in Byculla?", sub: "Send this to your building group. Which area should we do next? Comment below.",
        acts: [[ICON.send, "Send to your building group"], [ICON.follow, "Follow for your area"], [ICON.ward, "Find your ward: link in bio"]] }, ""],
    ],
    caption: `Byculla, this one's for you. 📍

Five bridges. One finished early, one opened late, one is still missing its approach roads, one blew past its November deadline, and one is due in two weeks. 🌉

And JJ Hospital's new wing? The budget went from ₹407 cr to ₹779 cr, and it's still not open. 🏥

Swipe to see what else is coming, and who answers for it.

Which area should we do next? 👇

#byculla #mumbai #mumbaikar #bmc #jjhospital #bycullazoo #southmumbai #mumbaiinfrastructure #civictech`,
  });
}

// Your-area helper: cover, representatives and CTA come from the data; the middle slides are written per area
function areaPost({ K, slug, deva, wards, mapNote, corpWards, middle, caption }) {
  const here = D.projects.filter((p) => (p.constituencies || []).includes(K));
  const st = {}; here.forEach((p) => (st[p.status] = (st[p.status] || 0) + 1));
  const n = (k) => st[k] || 0;
  const mla = D.mlas.find((m) => m.constituency === K), mp = ctx.window.PUBLIC_WORKS_MPS.mps.find((m) => m.segments.includes(K));
  const WAC = ctx.window.PUBLIC_WORKS_WARD_AC;
  expect(`${K} corporator wards`, corpWards.join(), Object.keys(WAC).filter((w) => WAC[w][0][0] === K).join());
  const corps = ctx.window.PUBLIC_WORKS_CORPORATORS.corporators.filter((c) => corpWards.includes(c.ward));
  return { here, st, mla, mp, post: {
    slug,
    slides: [
      [{ t: "acover", theme: "yellow", ward: wards, kicker: "Your area", name: K, deva,
        lede: "Every public work we track that runs through your constituency, and who answers for it.",
        rows: [[here.length, "projects", "all"], [n("Completed"), "finished", "ok"], [n("Delayed") + n("Stalled"), n("Stalled") ? "delayed or stalled" : "delayed", "bad"], [n("In progress") + n("Partially open"), "under way", "run"]] },
        `${K} Assembly constituency. ${mapNote} Status as of our last check (Nov–Dec 2026).`],
      ...middle,
      [{ t: "who", theme: "cream", kicker: `Who answers for ${K}`, title: "Your representatives", top: [["MLA", mla.name, `${K}, since ${mla.since}`], ["MP", mp.name, mp.constituency]],
        corpLabel: `BMC corporators, wards ${corpWards.join(", ")}`, corps: corps.map((c) => ({ ward: c.ward, name: c.name, area: c.area })),
        fine: "Not sure of your ward? Look it up on the site: link in bio." }, "Sources: ADR/myneta (2024 Assembly and Lok Sabha results); BMC election results (Jan 2026)"],
      [{ t: "wcta", theme: "yellow", noCal: true, title: `Live in ${K}?`, sub: "Send this to your building group. Which area should we do next? Comment below.",
        acts: [[ICON.send, "Send to your building group"], [ICON.follow, "Follow for your area"], [ICON.ward, "Find your ward: link in bio"]] }, ""],
    ],
    caption,
  } };
}

// 7. Your area: Colaba
{
  const chk = (id, want) => { const p = P(id); expect(`${id}`, [p.status, p.targetDate, p.revisedTargetDate, p.completedDate, p.cost && p.cost.original, p.cost && p.cost.revised, p.progress].join("|"), want); };
  chk("MORE-14", "Delayed|2025-02|||7||30"); chk("MORE-17", "In progress|2026-07|||5.63||");
  chk("STATE-06", "Delayed|2026-05|2027-12||229||"); chk("MORE-20", "Not started||||||"); chk("MORE-19", "Stalled||||69.54||");
  chk("NEW-11", "Not started||||284.55|588|"); chk("STATE-18", "In progress|2027|||853|1266|20");
  chk("MUM-001", "Completed|||2025-08-15|12721|14977|100"); chk("MUM-004", "Completed|2022-06||2025-10-08|23136|37276|100"); chk("CENT-25", "Completed|||2025-04|556||100");
  chk("MUM-024", "Delayed|2026|2028||2450||21.5"); chk("MUM-012", "In progress|2028-12||||8056|"); chk("CENT-26", "In progress|2029-01|||450|470|"); chk("STATE-01", "Not started|2032-08|||23487.51||");
  const A = areaPost({
    K: "Colaba", slug: "07-your-area-colaba", deva: "कोलाबा", wards: ["A"], mapNote: "Map shows BMC's A ward, the core of the constituency.", corpWards: [222, 224, 225, 226, 227],
    middle: [
      [{ t: "wlist", theme: "black", w3: true, kicker: "Colaba's landmarks", title: "Icons, on hold", items: [
        { left: "Late", c: "bad", icon: "arch", name: "Gateway of India restoration", note: "₹7 cr, begun 2023. Was due Feb 2025; no completion reported" },
        { left: "Late", c: "bad", icon: "arch", name: "Asiatic Library repairs", note: "₹5.63 cr. Was due July 2026; no completion reported" },
        { left: "Late", c: "bad", icon: "fish", name: "Radio Club jetty", note: "Contractor replaced. Now due December 2027" },
        { left: "Stuck", c: "bad", icon: "road", name: "Hutatma Chowk robotic parking", note: "Ground broken March 2025, in limbo since July 2025" },
        { left: "Wait", c: "mute", icon: "arch", name: "Kala Ghoda Phase 2", note: "Plaza and parking approved Sep 2025. No work order yet" }] },
        "Sources: Mumbai Live; Free Press Journal (Mar & Jul 2025, Sep 2025, Feb–Jul 2026)"],
      [{ t: "twocost", theme: "red", kicker: "Bills that grew", title: "Before a brick was laid", items: [
        { name: "Nariman Point–Cuffe Parade sea bridge", from: P("NEW-11").cost.original, to: P("NEW-11").cost.revised, note: "Proposed in 2008. Contractor appointed 2022, then stalled. Revived July 2026, still needs fresh coastal clearance." },
        { name: "Manora MLA hostel, Nariman Point", from: P("STATE-18").cost.original, to: P("STATE-18").cost.revised, note: "Cost rose before construction began in 2023. Two towers, 28 and 35 floors. Due around mid-2027." }] },
        "Sources: Free Press Journal (Aug 2023, Jun 2025, Jul & Dec 2026)"],
      [{ t: "wlist", theme: "black", w3: true, kicker: "Done, and coming", title: "What Colaba got, and gets", items: [
        { left: "Done", c: "ok", icon: "road", name: "Coastal Road (south)", note: "Fully open since August 2025" },
        { left: "Done", c: "ok", icon: "train", name: "Metro 3 (Aqua line)", note: "Fully open since October 2025, three years late" },
        { left: "Done", c: "ok", icon: "fish", name: "Cruise terminal, Ballard Pier", note: "₹556 cr. Operating since April 2025" },
        { left: "2028", c: "wait", icon: "train", name: "CSMT station redevelopment", note: "21.5% done in April 2026; first due 2026" },
        { left: "2029", c: "wait", icon: "fish", name: "Mumbai Marina, Princes Dock", note: "Yacht marina, about 424 berths in phase one" },
        { left: "2032", c: "wait", icon: "train", name: "Metro 11 to Gateway", note: "Underground. Construction not yet started" }] },
        "Target dates as officially given. Sources: Free Press Journal; The Week; Swarajya; Business Today"],
    ],
    caption: `Colaba, this one's for you. 📍

The Gateway of India's restoration was due in Feb 2025. The Asiatic Library's repairs were due in July. Neither has been reported done. 🏛️

A 1.6 km bridge to Cuffe Parade has been "coming" since 2008, and its cost has doubled to ₹588 cr without a pillar in the water. 🌉

Swipe for what's on hold, what got done, and who answers for it.

Which area should we do next? 👇

#colaba #mumbai #southmumbai #gatewayofindia #kalaghoda #narimanpoint #cuffeparade #bmc #mumbaikar #civictech`,
  });
  expect("Colaba project count", A.here.length, 15);
  expect("Colaba MLA", A.mla.name, "Rahul Narwekar");
  posts.push(A.post);
}

{ // ---------- 08: Mumbai problems — water leaks ----------
  const WF = (id) => ctx.window.PUBLIC_WORKS_WATER.facts.find((f) => f.id === id);
  const v = (id) => WF(id).value;
  expect("Water lost (FPJ Nov)", v("losses-41"), 34);
  expect("Supply MLD", v("supply-1"), 4100);
  expect("Shortfall wording", /deficit of about 500 MLD/.test(WF("supply-1").claim), true);
  expect("May cut", v("cuts-1"), 10);
  expect("June industrial cut", v("cuts-2"), 20);
  expect("Sep lake stock", v("cuts-4"), 96.54);
  expect("Cut still on 29 Nov", WF("cuts-8").period === "as of 2026-11-29" && /still in place/.test(WF("cuts-8").claim), true);
  expect("Nov lake stock", /74\.48%/.test(WF("stock-24").claim), true);
  expect("City avg hours", v("supply-38"), 5.37);
  expect("Zones up to 4 hours", /205 \(71%\)/.test(WF("supply-39").claim), true);
  expect("Slum lpcd", v("supply-41"), 45);
  expect("Tanker cost", /Rs 736 a month against Rs 26/.test(WF("supply-10").claim), true);
  expect("Illegal connections", v("losses-5"), 31683);
  expect("Illegal cut", /30,302 were cut/.test(WF("losses-5").claim), true);
  expect("Pipes replaced", v("losses-3"), 182.693);
  expect("Last dam", v("plans-28"), 2014);
  expect("Gargai target", /May 2029/.test(WF("plans-18").period), true);
  const HRS = [["C", "Kalbadevi", "supply-16", "low"], ["B", "Dongri", "supply-15", "low"], ["K/W", "Andheri W", "supply-26", "low"],
    ["City", "average", "supply-38", "avg"], ["N", "Ghatkopar", "supply-30", "high"], ["S", "Bhandup", "supply-36", "high"], ["T", "Mulund", "supply-37", "high"]];
  for (const h of HRS) if (h[0] !== "City") expect(`Ward ${h[0]} hours`, new RegExp(`^Ward ${h[0]} had`).test(WF(h[2]).claim), true);
  const lost = Math.round(0.34 * v("supply-1"));
  posts.push({
    slug: "08-problem-water-leaks",
    slides: [
      [{ t: "pcover", theme: "blue", kicker: "Mumbai's water", big: "1 in 3", title: "litres never<br>reach a tap", icon: "tap",
        sub: "BMC says about 34% of the city's daily water is lost to leaks, illegal connections and theft." }, "Source: Free Press Journal, 13 Nov and 29 Sep 2026, citing BMC"],
      [{ t: "pvs", theme: "red", kicker: "Do the maths", title: "We lose more than<br>we're short of",
        a: { label: "Lost every day", value: lost, unit: "million litres (34% of 4,100)", cls: "bad" },
        b: { label: "Daily shortfall", value: 500, unit: "million litres (4,600 needed, 4,100 supplied)", cls: "ok" },
        stamp: `~${(lost / 500).toFixed(1)}× the shortfall`, note: "Fix the leaks and the gap is covered, on paper." }, "Our calculation from BMC figures in Free Press Journal, 29 Sep and 13 Nov 2026"],
      [{ t: "wlist", theme: "yellow", kicker: "Meanwhile, at your tap", title: "The cut that never left", items: [
        { left: "15", small: "MAY", icon: "drop", name: "10% water cut, citywide", note: "Lakes running low, weak monsoon forecast" },
        { left: "17", small: "JUN", icon: "pipe", name: "20% cut for industry and shops", note: "New construction sites and pools cut off" },
        { left: "29", small: "SEP", icon: "dam", name: "Lakes 96.54% full", note: "The 10% cut stays" },
        { left: "29", small: "NOV", icon: "tap", name: "Still in place", note: "Lakes at 74.48%, against 87.76% a year ago" }] }, "Sources: Lokmat Times; Deccan Herald; Free Press Journal"],
      [{ t: "hbars", theme: "black", kicker: "Hours a day, 2024", title: "How long your tap runs", unit: "h",
        rows: HRS.map((h) => [`<u>${h[0]}</u>${h[1]}`, v(h[2]), h[3]]),
        note: "205 of Mumbai's 287 supply zones get 4 hours or less." }, "Source: Praja Foundation (BMC RTI data), May 2025"],
      [{ t: "ppair", theme: "cream", kicker: "Who pays for the gap", title: "Same water.<br>Different bill.", items: [
        { label: "In a slum", big: "₹736", note: "a month, buying from tankers · 45 litres a day", cls: "bad" },
        { label: "In a building", big: "₹26", note: "a month, for the same water · 135 litres a day", cls: "ok" }],
        note: "About 40% of Mumbai lives in slums." }, "Source: Praja Foundation, 2025 and 2026"],
      [{ t: "wlist", theme: "green", kicker: "What BMC is doing", title: "Fixes, and how far", items: [
        { left: "31.7k", icon: "pipe", name: "Illegal connections found", note: "2017–25 · 30,302 cut" },
        { left: "183", small: "KM", icon: "pipe", name: "Pipes replaced in 2024-25", note: "324 km planned for 2025-26" },
        { left: "2014", icon: "dam", name: "Last new dam", note: "Gargai is targeted for May 2029" }] }, "Sources: Free Press Journal; BMC environment status report 2024-25"],
      [{ t: "wcta", theme: "yellow", noCal: true, title: "How long does your tap run?", sub: "Check your ward's water hours: link in bio. Tell us in the comments.",
        acts: [[ICON.follow, "Follow for the next Mumbai problem"], [ICON.send, "Send this to your society group"], [ICON.save, "Save it for the next water cut"]] }, ""],
    ],
    caption: `1 in 3 litres of Mumbai's water never reaches a tap 💧

BMC says ~34% is lost to leaks, illegal connections and theft. That's more than the city's entire shortfall.

And the 10% water cut? Still on. 🚱

How many hours does your tap run? Comment your area 👇

#mumbai #mumbaiwater #watercut #bmc #mumbaikar #mumbaiproblems #civictech`,
  });
}

{ // ---------- 09: Mumbai problems — does a degree make a better MLA? ----------
  const M = ctx.window.PUBLIC_WORKS_MLA;
  const R = Object.entries(M.profiles).map(([no, p]) => { const m = D.mlas.find((x) => String(x.no) === no);
    return { name: m.name, seat: m.constituency, party: m.party, edu: (p.affidavit.education || "").split("—")[0].trim(), score: p.funds.score, rank: p.funds.rank, }; });
  const S = R.filter((r) => r.score != null).sort((a, b) => a.rank - b.rank);
  expect("MLAs profiled", R.length, 36);
  expect("MLAs scored by Praja", S.length, 33);
  expect("Praja source", M.reportSource.url, "https://www.praja.org/praja_docs/praja_downloads/Mumbai%20MLA%20Card_2026.pdf");
  expect("Scoring scheme", /Attendance 17, Number of questions 28 \(group percentile rank\), Quality of questions 37, LAD fund utilisation 5, Education 1, Income tax\/PAN 2, Criminal record 10/.test(M.notes[1]), true);
  const EDU = { "8th Pass": "8th pass", "10th Pass": "10th pass", "12th Pass": "12th pass", "Graduate": "Graduate", "Graduate Professional": "Professional degree", "Post Graduate": "Postgraduate" };
  const row = (r) => ({ left: r.score.toFixed(1), small: "OUT OF 100", icon: "cap", name: EDU[r.edu], note: `Ranked #${r.rank} of 33` });
  const top = S.slice(0, 5), bottom = S.slice(-5).reverse();
  expect("Top MLA", `${top[0].name} ${top[0].score} ${top[0].edu}`, "Amin Patel 82.89 10th Pass");
  expect("Bottom MLA", `${bottom[0].name} ${bottom[0].score}`, "Prakash Surve 28.49");
  const avg = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const byEdu = Object.keys(EDU).map((k) => { const xs = S.filter((r) => r.edu === k).map((r) => r.score); return [k, xs.length, avg(xs)]; });
  expect("Education groups cover every scored MLA", byEdu.reduce((a, g) => a + g[1], 0), 33);
  const isGrad = (e) => /Graduate/.test(e);
  const grad = avg(S.filter((r) => isGrad(r.edu)).map((r) => r.score)), non = avg(S.filter((r) => !isGrad(r.edu)).map((r) => r.score));
  expect("Graduate average", grad.toFixed(1), "53.7");
  expect("Non-graduate average", non.toFixed(1), "56.0");
  expect("12th Mumbai MLA card, 33 of 36 scored", /12th Mumbai MLA card\. It evaluates 33 of 36 Mumbai MLAs \(those attending at least 2 of 3 sessions\)/.test(M.notes[0]), true);
  expect("Period and release", /Winter Session 2024 to Monsoon Session 2025/.test(M.reportSource.name) && /^2026-08/.test(M.reportSource.releaseDate), true);
  const src = "Source: Praja Foundation, Mumbai MLA Report Card 2026";
  posts.push({
    slug: "09-problem-mla-degree",
    slides: [
      [{ t: "pcover", theme: "yellow", kicker: "Praja MLA Report Card 2026", big: "10th", title: "pass. Mumbai's<br>top-rated MLA.", icon: "cap",
        sub: "Praja scored 33 of Mumbai's MLAs in 2026. The highest score, 82.9 out of 100, went to an MLA who passed 10th. So does a degree make a better MLA?" }, src],
      [{ t: "wlist", theme: "cream", kicker: "First, what is it?", title: "Praja's MLA report card", items: [
        { left: "12th", small: "EDITION", icon: "cap", name: "Report card on Mumbai's MLAs", note: "By Praja Foundation; this edition came out in August 2026" },
        { left: "3", small: "SESSIONS", icon: "mic", name: "What it covers", note: "Assembly sessions from winter 2024 to monsoon 2025" },
        { left: "33", small: "OF 36", icon: "people", name: "MLAs it scores", note: "The Speaker and two ministers aren't scored" },
        { left: "100", small: "MARKS", icon: "tick", name: "What it scores", note: "Mostly work in the Assembly: attending, and asking questions" }] }, src],
      [{ t: "hbars", theme: "black", kicker: "How Praja scores an MLA", title: "Education: 1 mark of 100", unit: "",
        rows: [["Quality of questions", 37, "high"], ["Number of questions", 28, "high"], ["Attendance", 17, "high"], ["Criminal record", 10, "avg"], ["Using their fund", 5, "avg"], ["Tax and PAN", 2, "avg"], ["Education", 1, "low"]],
        note: "What counts is what they do in the Assembly: showing up and asking questions." }, src + ", pp. 64-65"],
      [{ t: "wlist", theme: "green", w3: true, kicker: "The top 5 scores", title: "Their education", items: top.map(row) }, src],
      [{ t: "wlist", theme: "red", w3: true, kicker: "The bottom 5 scores", title: "Their education", items: bottom.map(row) }, src + ". Not scored: the Speaker and two ministers"],
      [{ t: "hbars", theme: "black", kicker: "Average score, by education", title: "No clear link", unit: "",
        rows: byEdu.map(([k, n, a]) => [`${EDU[k]} <small style="opacity:.6">(${n})</small>`, +a.toFixed(1), isGrad(k) ? "high" : "avg"]),
        note: `Non-graduates average ${non.toFixed(1)}. Graduates average ${grad.toFixed(1)}.` }, src + "; education from 2024 election affidavits (ADR)"],
      [{ t: "wcta", theme: "yellow", noCal: true, title: "How did your MLA score?", sub: "Every Mumbai MLA's report card, with sources: link in bio. Do you think education matters? Tell us below.",
        acts: [[ICON.follow, "Follow for the next Mumbai problem"], [ICON.send, "Send this to your society group"], [ICON.ward, "Find your MLA: link in bio"]] }, ""],
    ],
    caption: `Mumbai's top-rated MLA passed 10th. 🎓

Praja scored 33 Mumbai MLAs on attendance and the questions they raise in the Assembly. Education is worth 1 mark of 100.

Non-graduates averaged 56. Graduates averaged 54.

Does education matter for an MLA? Tell us below 👇

#mumbai #mla #praja #mumbaikar #maharashtra #mumbaiproblems #civictech`,
  });
}

if (problems.length) { console.error("Data no longer matches the post text:\n  " + problems.join("\n  ")); process.exit(1); }

// ---------- render ----------
(async () => {
  const { chromium } = require("playwright");
  const browser = await chromium.launch();
  const pg = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  const only = process.argv[3];
  for (const post of posts.filter((p) => !only || p.slug.startsWith(only))) {
    const dir = path.join(OUT, post.slug); fs.mkdirSync(dir, { recursive: true });
    for (const f of fs.readdirSync(dir)) fs.unlinkSync(path.join(dir, f));
    const tmp = path.join(dir, "_slide.html");
    for (let i = 0; i < post.slides.length; i++) {
      const [o, src] = post.slides[i];
      fs.writeFileSync(tmp, page(T[o.t](o), i + 1, post.slides.length, src, o.theme, o.ghost));
      await pg.goto("file://" + tmp); await pg.evaluate(() => document.fonts.ready);
      const over = await pg.evaluate(() => { const m = document.querySelector("main"); return m.scrollHeight > m.clientHeight + 2; });
      if (over) console.warn(`  ! ${post.slug} slide ${i + 1}: content overflows`);
      await pg.screenshot({ path: path.join(dir, `${String(i + 1).padStart(2, "0")}.jpg`), type: "jpeg", quality: 93 });
    }
    fs.unlinkSync(tmp);
    fs.writeFileSync(path.join(dir, "caption.txt"), post.caption + "\n");
    console.log(`${post.slug}: ${post.slides.length} slides`);
  }
  await browser.close();
})();
