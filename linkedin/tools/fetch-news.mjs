// Pulls energy headlines into data/news.js: direct publisher RSS feeds plus Google News
// topic searches per theme (config.json). Only headline, source, date and link are kept:
// articles are never copied. A feed that fails is logged and skipped.
import { get, writeDataJs, readDataJs, config, today } from "./lib.mjs";

const decode = (s = "") =>
  s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/\s+/g, " ").trim();
const tag = (xml, t) => { const m = xml.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)); return m ? decode(m[1]) : ""; };

export function parseRss(xml) {
  return [...xml.matchAll(/<item[\s>][\s\S]*?<\/item>/g)].map(([it]) => ({
    title: tag(it, "title"),
    link: tag(it, "link") || (it.match(/<link[^>]*href="([^"]+)"/) || [])[1] || "",
    date: tag(it, "pubDate") || tag(it, "dc:date") || tag(it, "updated"),
    source: tag(it, "source"),
    snippet: tag(it, "description").slice(0, 300),
  }));
}

const norm = (t) => t.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").slice(0, 70);

export async function fetchNews() {
  const { lookbackDays, perThemeMax, feeds, themes, exclude = [], excludeSources = [] } = config.news;
  const cutoff = Date.now() - lookbackDays * 86400000;
  const must = Object.fromEntries(themes.map((t) => [t.id, new RegExp(t.must.join("|"), "i")]));
  const bad = exclude.length ? new RegExp(exclude.join("|"), "i") : null;
  const energy = new RegExp(config.news.energy, "i");
  const own = new Set(themes.filter((t) => t.ownFilter).map((t) => t.id));
  const jobs = [
    ...feeds.map((f) => ({ name: f.name, theme: null, url: f.url, gn: false })),
    ...themes.flatMap((t) => t.queries.map((q) => ({
      name: `Google News: ${q}`, theme: t.id, gn: true,
      url: `https://news.google.com/rss/search?q=${encodeURIComponent(q)}+when:${lookbackDays}d&hl=en-IN&gl=IN&ceid=IN:en`,
    }))),
  ];
  // Google News rate-limits bursts: query it one at a time, publisher feeds in parallel.
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));
  const fetchOne = (j) => get(j.url, { timeout: 20000 }).then(parseRss);
  const direct = Promise.allSettled(jobs.filter((j) => !j.gn).map(fetchOne));
  const gn = [];
  for (const j of jobs.filter((j) => j.gn)) {
    gn.push(await fetchOne(j).then((v) => ({ status: "fulfilled", value: v }), (e) => ({ status: "rejected", reason: e })));
    await pause(1200);
  }
  const results = [...(await direct), ...gn];
  const seen = new Set(), byTheme = {}, failures = [];
  results.forEach((r, i) => {
    const j = jobs[i];
    if (r.status === "rejected") { failures.push(`${j.name}: ${r.reason.message}`); return; }
    for (const it of r.value) {
      const when = Date.parse(it.date);
      if (!it.title || !it.link || !Number.isFinite(when) || when < cutoff) continue;
      let title = it.title, source = it.source || j.name;
      if (j.gn) { const k = title.lastIndexOf(" - "); if (k > 0) { source = it.source || title.slice(k + 3); title = title.slice(0, k); } }
      if (/linkedin|youtube|facebook|instagram/i.test(source) || excludeSources.includes(source)) continue;
      if (bad && bad.test(title)) continue;
      // Themes with ownFilter (water, cities) rely on their own must test, not the energy one.
      if (!energy.test(title) && !(j.theme && own.has(j.theme))) continue;
      // A headline must name its theme's subject in the title itself; publisher-feed items
      // go to the first theme whose test they pass, and are dropped if none.
      const theme = j.theme ? (must[j.theme].test(title) ? j.theme : null) : themes.find((t) => must[t.id].test(title))?.id;
      if (!theme) continue;
      const key = norm(title);
      if (seen.has(key)) continue;
      seen.add(key);
      (byTheme[theme] ??= []).push({ title, source, url: it.link, date: new Date(when).toISOString().slice(0, 10), theme });
    }
  });
  const items = themes.flatMap((t) => {
    const perSource = {};
    return (byTheme[t.id] || [])
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter((x) => (perSource[x.source] = (perSource[x.source] || 0) + 1) <= 3)
      .slice(0, perThemeMax);
  });
  for (const f of failures) console.warn("⚠ skipped", f);
  return { fetched: today(), themes: themes.map(({ id, label }) => ({ id, label })), items, failures };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const n = await fetchNews();
  if (!n.items.length && readDataJs("news", "NEWS")) { console.warn("No headlines fetched: keeping the previous news file."); process.exit(0); }
  console.log(`news: ${n.items.length} headlines ->`, writeDataJs("news", "NEWS", n));
}
