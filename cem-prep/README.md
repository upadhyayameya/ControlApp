# CEM Prep

A free study platform for the **AEE Certified Energy Manager (CEM®)** exam:

- **Overview** (`/`): progress dashboard (coverage, accuracy, questions to review, last mock, weakest sections), the 14 Body of Knowledge sections with their official exam weights, and exam facts.
- **Study notes** (`/study/[section]`): key points, formulas and worked problems for each of the 14 sections.
- **Practice** (`/practice`): explained multiple-choice questions, filterable by section, unseen or previously missed (`?domain=hvac`, `?source=missed`). Option order is shuffled every time.
- **Mock exam** (`/mock`): 25, 50 or full-bank papers weighted by the official section percentages and timed at the real exam's pace, with a navigator, flagging, auto-submit, per-section results and full review.
- **Worked problems** (`/problems`) and a printable **formula sheet** (`/formulas`) for the open-book binder.

Progress is kept in the browser's `localStorage`. There are no accounts and no server: the site builds to plain static files.

## Running it

Requires Node 20.9+.

```bash
cd cem-prep
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm start          # serve out/ locally
npm run lint && npm run typecheck && npm test
```

## Deploying

`npm run build` writes a fully static site to `out/`. Any static host can serve it:

- **Vercel / Netlify / Cloudflare Pages**: set the project root to `cem-prep`, the build command to `npm run build` and the output directory to `out`.
- Set `NEXT_PUBLIC_SITE_URL` to the production address at build time. Canonical URLs, `sitemap.xml` and `robots.txt` use it.

The product name, tagline and navigation are in `lib/site.ts`, and the colours are the CSS variables in `app/globals.css`.

## Content

| File | What it holds |
|---|---|
| `data/exam.ts` | Exam facts and their source (AEE CEM Candidate Handbook v2.15). Re-check them when AEE publishes a new handbook |
| `data/domains.ts` | The 14 sections with their published weights, key points and formulas |
| `data/questions.ts` | Multiple-choice bank. **Ids are permanent**, because learner progress is keyed on them, so never reuse one |
| `data/numericals.ts` | Worked problems with step-by-step solutions |

To add a question, append `{ id, domain, q, options: [4], answer: 0–3, explanation }` to `data/questions.ts`. Write the correct option in any position, because option order is shuffled at display time. `npm test` checks every entry's structure and spot-checks the arithmetic the explanations rely on.

Mock exams split their questions across sections in proportion to the midpoint of each published weight range, capped by how many questions each section has. The handbook gives the 4-hour limit but not a question count, so the mock timer assumes the commonly cited 130 questions (about 1.85 minutes each).

## Code map

```
app/                 routes: / · study/[domain] · practice · mock · problems · formulas
components/cem/      QuestionCard, Practice, MockExam, ScoreBreakdown, ProgressSummary …
components/site/     Header, Footer, theme toggle
lib/quiz.ts          shuffling, weighted mock builder, scoring (pure, tested)
lib/progress.ts      progress model (pure, tested)
lib/useProgress.ts   localStorage store via useSyncExternalStore
tests/cem.test.ts    content integrity, arithmetic, weighting, scoring, progress
```

CEM® and Certified Energy Manager® are registered marks of the Association of Energy Engineers. This project is independent of AEE, and its questions are original practice material, not AEE exam items.
