// Checks every figure the water reel states against the dashboard's water data; exits on a mismatch.
const fs = require("fs"), path = require("path"), vm = require("vm");
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../../data/water.js"), "utf8"), ctx);
const F = (id) => ctx.window.PUBLIC_WORKS_WATER.facts.find((f) => f.id === id), bad = [];
const ok = (what, cond) => { if (!cond) bad.push(what); };
ok("34% lost", F("losses-41").value === 34);
ok("4,100 MLD supplied", F("supply-1").value === 4100 && /deficit of about 500 MLD/.test(F("supply-1").claim));
ok("~1,394 MLD lost (34% of 4,100)", Math.round(0.34 * 4100) === 1394);
ok("10% cut from 15 May", F("cuts-1").value === 10 && F("cuts-1").period === "from 2026-05-15");
ok("lakes 96.54% on 29 Sep, cut kept", F("cuts-4").value === 96.54);
ok("cut still on 29 Nov", /still in place/.test(F("cuts-8").claim));
ok("Ward C 1.53 h", /^Ward C had/.test(F("supply-16").claim) && F("supply-16").value === 1.53);
ok("Ward T 24 h", /^Ward T had/.test(F("supply-37").claim) && F("supply-37").value === 24);
ok("city avg 5.37 h", F("supply-38").value === 5.37);
ok("Rs 736 vs Rs 26", /Rs 736 a month against Rs 26/.test(F("supply-10").claim));
if (bad.length) { console.error("Reel text no longer matches the data:\n  " + bad.join("\n  ")); process.exit(1); }
console.log("water facts ok");
