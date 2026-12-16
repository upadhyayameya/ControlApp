# Instagram carousel posts

Seven carousels (1080×1350 slides) in the same look as the intro reel, built from the dashboard data:

| post | slides | what |
|---|---|---|
| `01-missed-twice` | 7 | Projects that slipped past a revised deadline too |
| `02-bigger-bill` | 7 | Five cost overruns, original vs current |
| `03-where-they-stand` | 4 | All projects by status and by sector |
| `04-spotlight-versova-bandra-sea-link` | 7 | One project in depth |
| `06-your-area-byculla` | 6 | Your-area series: one constituency's projects and representatives |
| `07-your-area-colaba` | 6 | Your-area series: Colaba (built with `areaPost()`) |
| `08-problem-water-leaks` | 7 | Mumbai-problems series: water lost to leaks, the water cut, tap hours by ward, tanker costs, BMC fixes |
| `09-problem-mla-degree` | 7 | Mumbai-problems series: Praja MLA scores against education, top and bottom 5, pending cases and assets |
| `05-2026-wrapped` | 6 | The year: what opened, what missed a 2026 deadline, what's due by 31 Dec |

```bash
node public-works/social/posts/build.cjs [outDir] [slugPrefix]   # e.g. … out 05; default: public-works/social/posts/out (git-ignored)
```

Each post folder gets `01.jpg`… and `caption.txt`. Figures are read from `public-works/data`, and the
build stops if the data no longer says what a slide says (`expect()` in `build.cjs`). After a data
update, fix the text and the expectation together. Statuses describe the data's last check
(`lastVerified`), so say "as of" on anything time-sensitive.

Needs Node 20+ and Playwright. Styles are in `slides.css`; fonts are local in `fonts/`.
