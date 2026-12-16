// Writes geo.js: ward outlines and the 2026 Wrapped project dots, projected to an 801-wide box.
// Also checks every fact the narration states against the dashboard data; stops on a mismatch.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..", "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of [...html.matchAll(/<script src="(data\/[^"]+)"/g)].map((m) => m[1]))
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const D = ctx.window.PUBLIC_WORKS_DATA, WARDS = ctx.window.PUBLIC_WORKS_WARDS;
const P = (id) => D.projects.find((x) => x.id === id);
const bad = [];
const expect = (what, got, want) => { if (got !== want) bad.push(`${what}: data has ${JSON.stringify(got)}, reel says ${JSON.stringify(want)}`); };

const opened = ["BMCI-02", "BMCI-07", "CENT-06", "MORE-26", "MUM-020", "STATE-09"];
const missed = ["BMCS-02", "BMCS-10", "BMCS-15", "MORE-27", "STATE-02", "BMCI-08"];
const due = ["MUM-008", "MUM-007", "BMCI-03", "BMCS-17", "MORE-07"];
expect("opened in 2026", D.projects.filter((p) => /^2026/.test(p.completedDate || "")).map((p) => p.id).sort().join(), opened.join());
missed.forEach((id) => { const p = P(id), d = p.revisedTargetDate || p.targetDate; expect(`${id} missed`, /^2026-(0\d|1[01])/.test(d) && !p.completedDate, true); });
due.forEach((id) => { const p = P(id), d = p.revisedTargetDate || p.targetDate; expect(`${id} due`, /^2026(-12)?/.test(d) && !/^2026-(0\d|1[01])/.test(d) && !p.completedDate, true); });
expect("Bellasis four months spare", /four months of contract time to spare/.test(P("BMCI-02").summary), true);
expect("Vidyavihar planned 1991", /first planned in 1991/.test(P("BMCI-07").summary) && P("BMCI-07").completedDate.slice(0, 4), "2026");
expect("two hospitals among missed", ["BMCS-02", "BMCS-10"].every((id) => /hospital/i.test(P(id).name)), true);
expect("Monorail restart missed", [P("STATE-02").revisedTargetDate, P("STATE-02").status].join(), "2026-09,Delayed");
expect("Byculla bridge missed Nov", [P("BMCI-08").revisedTargetDate, P("BMCI-08").status].join(), "2026-11,Delayed");
expect("two metro lines due", ["MUM-008", "MUM-007"].every((id) => /^Metro/.test(P(id).shortName)), true);
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }

// projection
const polys = WARDS.features.flatMap((f) => (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates).map((c) => ({ ward: f.properties.ward, c })));
let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
polys.forEach((p) => p.c[0].forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }));
const k = Math.cos((19.07 * Math.PI) / 180), W = 801, s = W / ((x1 - x0) * k), H = Math.round((y1 - y0) * s);
const pr = ([x, y]) => [+((x - x0) * k * s).toFixed(1), +((y1 - y) * s).toFixed(1)];
const wards = polys.map((p) => ({ ward: p.ward, d: p.c.map((r) => "M" + r.map(pr).map((q) => q.join(",")).join("L") + "Z").join("") }));
const dot = (id, kind) => { const [x, y] = pr([P(id).location.lng, P(id).location.lat]); return { id, kind, x, y }; };
const pts = [...opened.map((id) => dot(id, "ok")), ...missed.map((id) => dot(id, "bad")), ...due.map((id) => dot(id, "wait"))];
fs.writeFileSync(path.resolve(process.argv[2] || __dirname, "geo.js"), "window.GEO=" + JSON.stringify({ W, H, wards, pts }) + ";\n");
console.log("facts ok; map", W, "x", H, "; dots", pts.length);
