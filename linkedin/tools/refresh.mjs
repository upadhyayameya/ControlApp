// Refreshes everything the studio reads, then rebuilds dist/index.html.
//   node linkedin/tools/refresh.mjs            # yearly stats, monthly/state/price data, news; then build
//   node linkedin/tools/refresh.mjs --news     # news only (the yearly stats change rarely)
import { writeDataJs, readDataJs } from "./lib.mjs";
import { fetchStats } from "./fetch-stats.mjs";
import { fetchNews } from "./fetch-news.mjs";
import { fetchDeep } from "./fetch-deep.mjs";

const newsOnly = process.argv.includes("--news");
let failed = 0;
if (!newsOnly) {
  try { const s = await fetchStats(); writeDataJs("stats", "STATS", s); console.log(`stats: data to ${s.latestYear}, ${s.nuggets.length} data points`); }
  catch (e) { failed++; console.warn(`⚠ stats not refreshed, keeping the previous file: ${e.message}`); }
}
if (!newsOnly) {
  const { out, failures } = await fetchDeep(); writeDataJs("deep", "DEEP", out); failed += failures.length;
}
try {
  const n = await fetchNews();
  if (n.items.length) { writeDataJs("news", "NEWS", n); console.log(`news: ${n.items.length} headlines`); }
  else { failed++; console.warn("⚠ no headlines fetched, keeping the previous file"); }
} catch (e) { failed++; console.warn(`⚠ news not refreshed: ${e.message}`); }
if (!readDataJs("stats", "STATS") || !readDataJs("news", "NEWS") || !readDataJs("deep", "DEEP")) { console.error("A data file is missing."); process.exit(1); }
await import("./build.mjs");
if (failed) console.warn(`${failed} source(s) kept their previous data.`);
