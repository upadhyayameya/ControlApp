/**
 * CDP practice exam engine — pure functions, no browser APIs, so it can be
 * unit-tested and reused server-side later (Stage 2 accounts).
 */
import { allSubdomains, domainOfSubdomain, domains, type SubdomainId } from "@/data/cdp/blueprint";
import { questions, type CdpQuestion } from "@/data/cdp/questions";

export type ExamMode = "full" | "quick" | "domain" | "missed";

export const FULL_EXAM = { questions: 100, minutes: 150 } as const;
/** Our suggested readiness target on mocks — ASHRAE sets the real pass mark. */
export const TARGET_PCT = 75;

export interface ExamItem {
  qid: string;
  /** Permutation of option indices: displayed option j is question.options[order[j]]. */
  order: number[];
}

export interface ExamSession {
  version: 1;
  id: string;
  mode: ExamMode;
  label: string;
  createdAt: string;
  items: ExamItem[];
  /** Displayed option index chosen per item, or null. */
  answers: (number | null)[];
  flagged: boolean[];
  current: number;
  /** Seconds; null means untimed. */
  timeLimitSec: number | null;
  elapsedSec: number;
  /** Show the answer and explanation straight after each response. */
  instantFeedback: boolean;
  submittedAt?: string;
}

const byId = new Map(questions.map((q) => [q.id, q]));

export function getQuestion(id: string): CdpQuestion | undefined {
  return byId.get(id);
}

/** Deterministic PRNG (mulberry32) so a seed reproduces an exam in tests. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(arr: readonly T[], rand: () => number): T[] {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Largest-remainder apportionment with per-item caps; `rand` breaks ties so small items rotate. */
function apportion<K>(items: { key: K; weight: number; cap: number }[], total: number, rand?: () => number): Map<K, number> {
  const target = Math.min(total, items.reduce((n, it) => n + it.cap, 0));
  const weightSum = items.reduce((n, it) => n + it.weight, 0) || 1;
  const out = new Map<K, number>();
  let used = 0;
  const rema = items.map((it) => {
    const exact = (it.weight / weightSum) * target;
    const n = Math.min(Math.floor(exact), it.cap);
    out.set(it.key, n);
    used += n;
    return { it, r: exact - Math.floor(exact), tie: rand ? rand() : 0 };
  });
  rema.sort((a, b) => b.r - a.r || b.tie - a.tie);
  while (used < target) {
    let progressed = false;
    for (const { it } of rema) {
      if (used >= target) break;
      if ((out.get(it.key) ?? 0) < it.cap) {
        out.set(it.key, (out.get(it.key) ?? 0) + 1);
        used++;
        progressed = true;
      }
    }
    if (!progressed) break;
  }
  return out;
}

/**
 * Splits `total` questions in proportion to blueprint weight: first across
 * domains, then across each domain's subdomains, so every domain is represented
 * even in a short quiz. Never asks a subdomain for more than the bank holds.
 */
export function allocate(
  subs: { id: SubdomainId; weight: number }[],
  total: number,
  rand?: () => number,
): Map<SubdomainId, number> {
  const available = (id: SubdomainId) => questions.filter((q) => q.sub === id).length;
  const groups = new Map<number, { id: SubdomainId; weight: number }[]>();
  for (const s of subs) {
    const n = domainOfSubdomain(s.id).n;
    groups.set(n, [...(groups.get(n) ?? []), s]);
  }
  const perDomain = apportion(
    [...groups].map(([n, list]) => ({
      key: n,
      weight: list.reduce((w, s) => w + s.weight, 0),
      cap: list.reduce((c, s) => c + available(s.id), 0),
    })),
    total,
    rand,
  );
  const alloc = new Map<SubdomainId, number>();
  for (const [n, list] of groups) {
    const inner = apportion(list.map((s) => ({ key: s.id, weight: s.weight, cap: available(s.id) })), perDomain.get(n) ?? 0, rand);
    for (const [id, c] of inner) alloc.set(id, c);
  }
  return alloc;
}

export interface BuildOptions {
  mode: ExamMode;
  seed?: number;
  /** Domain slugs for "domain" mode. */
  domainSlugs?: string[];
  /** Question count for quick / domain modes (0 = all available). */
  count?: number;
  /** Question ids for "missed" mode. */
  ids?: string[];
  instantFeedback?: boolean;
  now?: Date;
}

export function buildExam(opts: BuildOptions): ExamSession {
  const seed = opts.seed ?? Math.floor(Math.random() * 2 ** 31);
  const rand = rng(seed);
  let picked: CdpQuestion[] = [];
  let label = "";
  let timeLimitSec: number | null = null;
  let instant = opts.instantFeedback ?? true;

  const pickBy = (alloc: Map<SubdomainId, number>) => {
    const out: CdpQuestion[] = [];
    for (const [sub, n] of alloc) out.push(...shuffle(questions.filter((q) => q.sub === sub), rand).slice(0, n));
    return out;
  };

  switch (opts.mode) {
    case "full": {
      // Exactly the blueprint: weight % of 100 questions = question count per subdomain.
      picked = pickBy(new Map(allSubdomains.map((s) => [s.id, s.weight])));
      label = "Full mock exam";
      timeLimitSec = FULL_EXAM.minutes * 60;
      instant = opts.instantFeedback ?? false;
      break;
    }
    case "quick": {
      picked = pickBy(allocate(allSubdomains, opts.count || 20, rand));
      label = `Quick quiz · ${picked.length} questions`;
      break;
    }
    case "domain": {
      const chosen = domains.filter((d) => opts.domainSlugs?.includes(d.slug));
      if (chosen.length === 0) throw new Error("Pick at least one domain");
      const subs = chosen.flatMap((d) => d.subdomains);
      const pool = questions.filter((q) => subs.some((s) => s.id === q.sub));
      picked = opts.count ? pickBy(allocate(subs, opts.count, rand)) : pool;
      label =
        chosen.length === 1
          ? `Domain ${chosen[0].n} drill · ${chosen[0].title}`
          : `Drill · Domains ${chosen.map((d) => d.n).join(", ")}`;
      break;
    }
    case "missed": {
      picked = (opts.ids ?? []).map((id) => byId.get(id)).filter((q): q is CdpQuestion => Boolean(q));
      if (picked.length === 0) throw new Error("No missed questions to review");
      label = `Review missed · ${picked.length} questions`;
      break;
    }
  }

  picked = shuffle(picked, rand);
  return {
    version: 1,
    id: `${opts.mode}-${seed.toString(36)}`,
    mode: opts.mode,
    label,
    createdAt: (opts.now ?? new Date()).toISOString(),
    items: picked.map((q) => ({ qid: q.id, order: shuffle([0, 1, 2, 3], rand) })),
    answers: picked.map(() => null),
    flagged: picked.map(() => false),
    current: 0,
    timeLimitSec,
    elapsedSec: 0,
    instantFeedback: instant,
  };
}

/** Displayed index of the correct option for an item. */
export function correctIndex(item: ExamItem): number {
  return item.order.indexOf(0);
}

export function isCorrect(session: ExamSession, i: number): boolean {
  const a = session.answers[i];
  return a !== null && a === correctIndex(session.items[i]);
}

export interface DomainScore {
  n: number;
  slug: string;
  title: string;
  correct: number;
  total: number;
}

export interface ExamResult {
  correct: number;
  total: number;
  answered: number;
  pct: number;
  byDomain: DomainScore[];
  missedIds: string[];
  correctIds: string[];
}

export function scoreExam(session: ExamSession): ExamResult {
  const byDomain = new Map<number, DomainScore>();
  const missedIds: string[] = [];
  const correctIds: string[] = [];
  let correct = 0;
  let answered = 0;
  session.items.forEach((item, i) => {
    const q = byId.get(item.qid);
    if (!q) return;
    const d = domainOfSubdomain(q.sub);
    const row = byDomain.get(d.n) ?? { n: d.n, slug: d.slug, title: d.title, correct: 0, total: 0 };
    row.total++;
    if (session.answers[i] !== null) answered++;
    if (isCorrect(session, i)) {
      row.correct++;
      correct++;
      correctIds.push(q.id);
    } else {
      missedIds.push(q.id);
    }
    byDomain.set(d.n, row);
  });
  const total = session.items.length;
  return {
    correct,
    total,
    answered,
    pct: total ? Math.round((correct / total) * 100) : 0,
    byDomain: [...byDomain.values()].sort((a, b) => a.n - b.n),
    missedIds,
    correctIds,
  };
}

/** Summary kept in browser history after each attempt. */
export interface AttemptSummary {
  id: string;
  mode: ExamMode;
  label: string;
  finishedAt: string;
  correct: number;
  total: number;
  pct: number;
  elapsedSec: number;
  byDomain: { n: number; correct: number; total: number }[];
}

export function summarize(session: ExamSession, result: ExamResult, finishedAt: string): AttemptSummary {
  return {
    id: session.id,
    mode: session.mode,
    label: session.label,
    finishedAt,
    correct: result.correct,
    total: result.total,
    pct: result.pct,
    elapsedSec: session.elapsedSec,
    byDomain: result.byDomain.map(({ n, correct, total }) => ({ n, correct, total })),
  };
}

/** Accuracy per domain across all attempts (null where never attempted). */
export function domainStrength(history: AttemptSummary[]): { n: number; title: string; slug: string; pct: number | null; total: number }[] {
  return domains.map((d) => {
    let c = 0;
    let t = 0;
    for (const a of history)
      for (const row of a.byDomain)
        if (row.n === d.n) {
          c += row.correct;
          t += row.total;
        }
    return { n: d.n, title: d.title, slug: d.slug, pct: t ? Math.round((c / t) * 100) : null, total: t };
  });
}

/** Updates the missed-question set after an attempt: add misses, clear ones now answered correctly. */
export function updateMissed(prev: string[], result: ExamResult): string[] {
  const set = new Set(prev);
  for (const id of result.correctIds) set.delete(id);
  for (const id of result.missedIds) set.add(id);
  return [...set].filter((id) => byId.has(id));
}

export function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  const mm = String(m).padStart(h ? 2 : 1, "0");
  return `${h ? `${h}:` : ""}${mm}:${String(ss).padStart(2, "0")}`;
}

/** Guards data read back from localStorage. */
export function isValidSession(x: unknown): x is ExamSession {
  if (!x || typeof x !== "object") return false;
  const s = x as Partial<ExamSession>;
  return (
    s.version === 1 &&
    Array.isArray(s.items) &&
    Array.isArray(s.answers) &&
    s.items.length === s.answers.length &&
    s.items.every((it) => byId.has(it.qid) && Array.isArray(it.order) && it.order.length === 4)
  );
}
