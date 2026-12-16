// Checks every figure the MLA reel states against the dashboard's MLA data; exits on a mismatch.
const fs = require("fs"), path = require("path"), vm = require("vm");
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ["projects.js", "mla-profiles.js"]) vm.runInContext(fs.readFileSync(path.join(__dirname, "../../data", f), "utf8"), ctx);
const M = ctx.window.PUBLIC_WORKS_MLA, D = ctx.window.PUBLIC_WORKS_DATA, bad = [];
const ok = (what, cond) => { if (!cond) bad.push(what); };
const R = Object.entries(M.profiles).map(([no, p]) => { const m = D.mlas.find((x) => String(x.no) === no);
  return { name: m.name, seat: m.constituency, edu: (p.affidavit.education || "").split("—")[0].trim(), score: p.funds.score, rank: p.funds.rank }; });
const S = R.filter((r) => r.score != null).sort((a, b) => a.rank - b.rank), at = (n) => S.find((r) => r.rank === n);
const avg = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length, grad = (r) => /Graduate/.test(r.edu);
ok("33 scored", S.length === 33);
ok("Education 1 mark of 100", /Education 1,/.test(M.notes[1]) && /Attendance 17, Number of questions 28/.test(M.notes[1]));
ok("#1 Amin Patel, Mumbadevi, 10th pass, 82.89", JSON.stringify(at(1)) === JSON.stringify({ name: "Amin Patel", seat: "Mumbadevi", edu: "10th Pass", score: 82.89, rank: 1 }));
ok("#2 Aslam Shaikh, 8th pass, 80.58", at(2).name === "Aslam Shaikh" && at(2).edu === "8th Pass" && at(2).score === 80.58);
ok("#33 Prakash Surve, Magathane, Graduate, 28.49", at(33).name === "Prakash Surve" && at(33).seat === "Magathane" && at(33).edu === "Graduate" && at(33).score === 28.49);
ok("graduates average 53.7", avg(S.filter(grad).map((r) => r.score)).toFixed(1) === "53.7");
ok("non-graduates average 56.0", avg(S.filter((r) => !grad(r)).map((r) => r.score)).toFixed(1) === "56.0");
if (bad.length) { console.error("Reel text no longer matches the data:\n  " + bad.join("\n  ")); process.exit(1); }
console.log("MLA facts ok");
