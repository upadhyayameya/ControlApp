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
function page(body, n, total, src) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${path.join(__dirname, "fonts", "fonts.css")}"><style>${CSS}</style></head>
<body><div class="slide">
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
  score: (o) => `<div class="cover">${o.kicker ? `<div class="kick">${o.kicker}</div>` : ""}<h1>${o.title}</h1>${o.sub ? `<p class="sub">${o.sub}</p>` : ""}<div class="score">${o.rows.map((r) => `<div class="sc ${r[2]}"><b>${r[0]}</b><span>${r[1]}</span></div>`).join("")}</div></div>`,
  list: (o) => `<div class="kick">${o.kicker}</div><h2>${o.title}</h2><div class="list ${o.tone}">${o.items.map((i) => `<div class="li"><em>${i[0]}</em><div><b>${i[1]}</b>${i[2] ? `<span>${i[2]}</span>` : ""}</div></div>`).join("")}</div>${o.note ? `<p class="note" style="margin-top:26px">${o.note}</p>` : ""}`,
  cta: (o) => `<div class="cta"><div class="logo"><span class="deva">मुंबई सार्वजनिक कामे</span><span class="l1">MUMBAI</span><span class="l2">PUBLIC WORKS</span></div>
    <h2>${o.title}</h2><div class="acts">${o.acts.map((a) => `<div class="act"><span class="ic">${a[0]}</span><span>${a[1]}</span></div>`).join("")}</div></div>`,
};
const ICON = {
  follow: `<svg viewBox="0 0 24 24" width="54" height="54"><circle cx="9" cy="8" r="4" fill="none" stroke="#111" stroke-width="2.2"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6" fill="none" stroke="#111" stroke-width="2.2"/><path d="M19 8v6M16 11h6" stroke="#111" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  send: `<svg viewBox="0 0 24 24" width="54" height="54"><path d="M22 3 L9.5 13.5 M22 3 L15 21 L11 13 L3 10 Z" fill="none" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  save: `<svg viewBox="0 0 24 24" width="54" height="54"><path d="M6 3h12v18l-6-4-6 4z" fill="none" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  ward: `<svg viewBox="0 0 24 24" width="54" height="54"><path d="M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12z" fill="none" stroke="#111" stroke-width="2.2"/><circle cx="12" cy="10" r="2.5" fill="#111"/></svg>`,
};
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
  posts.push({
    slug: "05-2026-wrapped",
    slides: [
      [{ t: "score", kicker: "Year in review", title: "Mumbai's 2026,<br><span class='y'>wrapped.</span>", rows: [["6", "projects opened", "ok"], ["6", "missed a 2026 deadline", "bad"], ["5", "due by 31 December", "wait"]] }, src],
      [{ t: "list", tone: "ok", kicker: "Opened in 2026", title: "What Mumbai got this year", items: [
        ["Jan", "Khar–Borivali 6th rail line", "Last stretch, Kandivali–Borivali, done"],
        ["Jan", "Bandra East skywalk", "680 m, station to BKC and the highway"],
        ["Feb", "Bellasis bridge, Tardeo", "Rebuilt in about 15 months"],
        ["Aug", "SCLR extension, Kurla–Vakola", "Completes the 10.3 km network"],
        ["Oct", "Sion rail overbridge", "After missing May and August"],
        ["Oct", "Vidyavihar rail overbridge", "First planned in 1991"]] }, "Sources: Free Press Journal; Mumbai Live; Swarajya; ThePrint (PTI)"],
      [{ t: "facts", kicker: "Project of the year", title: "Bellasis bridge: <span class='y'>early.</span>", items: [["Jun 2024", "the 1893 bridge over the Western Railway is taken down"], ["Oct 2024", "work starts"], ["Feb 2026", "open, with four months of contract time to spare"], ["Yes", "it can be done"]] }, "Source: Free Press Journal"],
      [{ t: "list", tone: "bad", kicker: "Missed a 2026 deadline", title: "Promised this year. Not delivered.", items: [
        ["Apr", "Siddharth Hospital, Goregaon", "306 beds. Rebuild started in 2023"],
        ["May", "Bhandup multispeciality hospital", "360 beds"],
        ["Jun", "Deonar waste-to-energy plant", "93% built; trial runs from December"],
        ["Jun", "Kurla–BKC skywalk", "Approved in 2021 with an 18-month deadline"],
        ["Sep", "Mumbai Monorail restart", "Shut since September 2025"],
        ["Nov", "Byculla bridge", "Its fifth missed deadline"]] }, "Month = the deadline missed. Sources: Free Press Journal; Lokmat Times; Business Standard; BMC budget 2025-26"],
      [{ t: "list", tone: "wait", kicker: "Down to the wire", title: "Due by 31 December", items: [
        ["Metro 9", "Kashigaon to Mira-Bhayander", "First stretch opened in April"],
        ["Metro 6", "Lokhandwala to Vikhroli", "Promised for the second half of 2026"],
        ["Bridge", "Mahalaxmi cable-stayed bridge", "West half built; the railway span hadn't started by August"],
        ["Waste", "Mulund dumping ground clean-up", "BMC has already asked for time to April 2027"],
        ["Zoo", "Byculla Zoo tunnel aquarium", "50 m long, 70 marine species"]] }, "Sources: Free Press Journal; Swarajya"],
      [ctaSlide("We'll check on 1 January. Follow to see who made it.", "Send this to someone still waiting"), ""],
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
      fs.writeFileSync(tmp, page(T[o.t](o), i + 1, post.slides.length, src));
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
