#!/usr/bin/env node
// Build one real page per project, ward, MLA, corporator, MP and company, so links shared on
// WhatsApp/social media show their own title and summary, and search engines can index them.
// Each page is the full app (same assets, absolute paths) with its own <head> metadata, a
// readable summary for crawlers, and its route preset. Also writes sitemap.xml and robots.txt.
//   node tools/build-pages.cjs <siteDir> [baseUrl]
const fs = require("fs"), path = require("path");
const SITE = process.argv[2], BASE = (process.argv[3] || "https://mumbaipublicworks.in").replace(/\/$/, "");
if (!SITE) { console.error("usage: build-pages.cjs <siteDir> [baseUrl]"); process.exit(2); }
const D = path.join(__dirname, "..", "data");
global.window = {};
fs.readdirSync(D).filter((f) => f.endsWith(".js")).sort((a, b) => (a === "projects.js" ? -1 : b === "projects.js" ? 1 : a.localeCompare(b))).forEach((f) => require(path.join(D, f)));
const W = window, P = W.PUBLIC_WORKS_DATA.projects, MLAS = W.PUBLIC_WORKS_DATA.mlas;
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cut = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s\S*$/, "") + "…" : s; };
const crore = (n) => n == null ? "not published" : "₹" + Number(n).toLocaleString("en-IN") + " crore";
const slug = (x) => String(x || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const wslug = (w) => w.replace("/", "-");
const WARD_LONG = { S: "South", N: "North", E: "East", W: "West", C: "Central" };
const wardTitle = (w) => { const p = w.split("/"); return "Ward " + p[0] + (p[1] ? "/" + WARD_LONG[p[1]] : ""); };
// template: the built index.html with absolute asset paths
let tpl = fs.readFileSync(path.join(SITE, "index.html"), "utf8")
  .replace(/(src|href)="(?!https?:|\/|#|data:)([^"]+)"/g, '$1="/$2"');
const pages = [];
function page(urlPath, route, title, desc, bodyHtml) {
  const url = BASE + urlPath;
  const head = `<title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <link rel="canonical" href="${esc(url)}" />
  <meta property="og:type" content="article" /><meta property="og:site_name" content="Mumbai Public Works" />
  <meta property="og:title" content="${esc(title)}" /><meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${esc(url)}" /><meta property="og:image" content="${BASE}/og.png" />
  <meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <script>if(!location.hash)history.replaceState(null,"",location.pathname+"#${route}");</script>`;
  let html = tpl.replace(/<title>[^<]*<\/title>/, "").replace(/<meta name="description"[^>]*>/, "").replace("</head>", "  " + head + "\n</head>")
    .replace('<main class="wrap" id="app" aria-live="polite"></main>', '<main class="wrap" id="app" aria-live="polite"><article class="seo-summary">' + bodyHtml + '<p><a href="/#' + route + '">Open the full page</a></p></article></main>');
  const dir = path.join(SITE, urlPath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  pages.push(urlPath);
}
const li = (k, v) => (v == null || v === "" ? "" : `<li><b>${esc(k)}:</b> ${esc(v)}</li>`);
// projects
P.forEach((p) => {
  const cost = p.cost ? (p.cost.revised != null ? p.cost.revised : p.cost.original) : null;
  const due = p.completedDate ? "opened " + p.completedDate : p.revisedTargetDate || p.targetDate ? "due " + (p.revisedTargetDate || p.targetDate) : "";
  const title = `${p.shortName || p.name}: ${p.status}${cost != null ? ", " + crore(cost) : ""} | Mumbai Public Works`;
  const desc = cut(`${p.status}${due ? " (" + due + ")" : ""}. Run by ${p.agency}. ${p.summary || ""}`, 200);
  const body = `<h1>${esc(p.name)}</h1><ul>${li("Status", p.status)}${li("Agency", p.agency)}${li("Cost", crore(cost))}${li("Contractor", p.contractor)}${li(p.completedDate ? "Opened" : "Due", p.completedDate || p.revisedTargetDate || p.targetDate)}${li("Areas", (p.areas || []).join(", "))}</ul><p>${esc(p.summary)}</p>${p.delayReason && p.status !== "Completed" ? "<p><b>Why it is late:</b> " + esc(p.delayReason) + "</p>" : ""}<h2>Sources</h2><ul>${(p.sources || []).map((s) => `<li><a href="${esc(s.url)}" rel="nofollow">${esc(s.title || s.url)}</a>${s.date ? " (" + esc(s.date) + ")" : ""}</li>`).join("")}</ul>`;
  page(`/p/${p.id}/`, "p-" + p.id, title, desc, body);
});
// wards
const wi = {}; (W.PUBLIC_WORKS_DATA.wardInfo || []).forEach((w) => { wi[w.ward] = w; });
W.PUBLIC_WORKS_WARDS.features.map((f) => f.properties.ward).forEach((w) => {
  const i = wi[w] || {}, ps = P.filter((p) => (p.areas || []).length && !p.citywide);
  const title = `${wardTitle(w)}${i.localities ? " (" + i.localities.slice(0, 3).join(", ") + ")" : ""}: projects, ward officer, complaints | Mumbai Public Works`;
  const desc = cut(`What is being built in BMC ${wardTitle(w)}, who the ward officer and corporators are, open tenders, complaints and flooding. Localities: ${(i.localities || []).join(", ")}.`, 200);
  page(`/ward/${wslug(w)}/`, "ward-" + wslug(w), title, desc, `<h1>${esc(wardTitle(w))}</h1><ul>${li("Localities", (i.localities || []).join(", "))}${li("Ward officer", i.assistantCommissioner || "not confirmed")}${li("Ward office", i.office)}${li("Phone", i.phone)}</ul>`);
});
// MLAs
const prof = (W.PUBLIC_WORKS_MLA || {}).profiles || {};
MLAS.forEach((m) => {
  const a = (prof[m.no] || {}).affidavit || {}, ps = P.filter((p) => (p.constituencies || []).indexOf(m.constituency) !== -1);
  const title = `${m.name}, MLA for ${m.constituency} (${m.party}) | Mumbai Public Works`;
  const desc = cut(`${m.name} (${m.party}), MLA for ${m.constituency} since ${m.since}. ${ps.length} projects in the constituency. Cases declared pending in the 2024 affidavit: ${a.pendingCases != null ? a.pendingCases : "not on file"}. Work, news and record, each with its source.`, 200);
  page(`/mla/${m.no}/`, "mla-" + m.no, title, desc, `<h1>${esc(m.name)}</h1><ul>${li("Constituency", m.constituency)}${li("Party", m.party)}${li("MLA since", m.since)}${li("Projects in the constituency", ps.length)}${li("Cases declared pending (2024 affidavit)", a.pendingCases)}</ul>`);
});
// corporators
W.PUBLIC_WORKS_CORPORATORS.corporators.forEach((c) => {
  const nm = c.vacant ? `Electoral ward ${c.ward} (seat vacant)` : c.name;
  const title = `${nm}, corporator, BMC ward ${c.ward}${c.area ? " (" + c.area + ")" : ""} | Mumbai Public Works`;
  const desc = cut(`${c.vacant ? "The seat is vacant." : `${c.name} (${c.party || ""}) is the corporator for electoral ward ${c.ward}${c.area ? ", " + c.area : ""}.`} Work, issues raised, controversies and legal matters, each with its source.`, 200);
  page(`/cor/${c.ward}/`, "cor-" + c.ward, title, desc, `<h1>${esc(nm)}</h1><ul>${li("Electoral ward", c.ward)}${li("Area", c.area)}${li("Party", c.party)}${li("BMC ward", c.adminWard)}</ul>`);
});
// MPs
(W.PUBLIC_WORKS_MPS || { mps: [] }).mps.forEach((m) => {
  page(`/mp/${m.id.replace(/^mp-/, "")}/`, m.id.indexOf("mp-") === 0 ? m.id : "mp-" + m.id, `${m.name}, MP for ${m.constituency} (${m.party}) | Mumbai Public Works`,
    cut(`${m.name} (${m.party}), Lok Sabha MP for ${m.constituency}. Declared cases and assets, work and record, each with its source.`, 200), `<h1>${esc(m.name)}</h1><ul>${li("Constituency", m.constituency)}${li("Party", m.party)}</ul>`);
});
// companies
(W.PUBLIC_WORKS_CONTRACTS.companies || []).forEach((c) => {
  const s = slug(c.name);
  page(`/co/${s}/`, "co-" + s, `${c.name}: Mumbai government contracts and record | Mumbai Public Works`,
    cut(`${c.name}: ${(c.mumbaiContracts || []).length} Mumbai government contracts listed, how they turned out, and documented penalties, terminations, investigations or court findings, each with its source.`, 200),
    `<h1>${esc(c.name)}</h1><ul>${(c.mumbaiContracts || []).map((k) => `<li>${esc(k.project)}: ${esc(k.role || "")} (${esc(k.agency || "")}${k.year ? ", " + k.year : ""}) ${esc(k.outcome || "")}</li>`).join("")}</ul>`);
});
// home page metadata
let home = fs.readFileSync(path.join(SITE, "index.html"), "utf8");
if (home.indexOf('property="og:image"') === -1) {
  home = home.replace("</head>", `  <link rel="canonical" href="${BASE}/" />
  <meta property="og:type" content="website" /><meta property="og:site_name" content="Mumbai Public Works" />
  <meta property="og:title" content="Mumbai Public Works: what's being built, who pays, who answers for it" />
  <meta property="og:description" content="Every major government project in Mumbai, your corporator, MLA and MP, contracts and tenders, air quality and city services. Every fact sourced and checked." />
  <meta property="og:url" content="${BASE}/" /><meta property="og:image" content="${BASE}/og.png" />
  <meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta name="twitter:card" content="summary_large_image" />
</head>`);
  fs.writeFileSync(path.join(SITE, "index.html"), home);
}
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(SITE, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` + ["/"].concat(pages).map((u) => `  <url><loc>${BASE}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n") + "\n</urlset>\n");
fs.writeFileSync(path.join(SITE, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${BASE}/sitemap.xml\n`);
console.log(pages.length, "pages + sitemap.xml + robots.txt");
