import { domains, domainShare } from "@/data/cem/domains";
import { questions } from "@/data/cem/questions";
import type { Question } from "@/data/cem/types";

export type Rand = () => number;

/** Fisher–Yates shuffle into a new array. */
export function shuffle<T>(items: readonly T[], rand: Rand = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** A question as shown to the learner, with its options in a shuffled order. */
export interface PreparedQuestion {
  question: Question;
  /** order[displayIndex] = index into question.options. */
  order: number[];
}

/** Shuffles option order so the correct letter is not predictable. */
export function prepare(question: Question, rand: Rand = Math.random): PreparedQuestion {
  return { question, order: shuffle([0, 1, 2, 3], rand) };
}

export function isCorrect(p: PreparedQuestion, displayIndex: number): boolean {
  return p.order[displayIndex] === p.question.answer;
}

/** Display index of the correct option. */
export function correctDisplayIndex(p: PreparedQuestion): number {
  return p.order.indexOf(p.question.answer);
}

export function questionsFor(domainId: string | null, pool: readonly Question[] = questions): Question[] {
  return domainId ? pool.filter((q) => q.domain === domainId) : [...pool];
}

/**
 * Splits `total` questions across domains in proportion to their exam weight (largest-remainder
 * method), never asking a domain for more questions than it has. Any shortfall goes to domains
 * with spare questions, again by weight.
 */
export function allocateByWeight(total: number, available: Record<string, number>): Record<string, number> {
  const ids = domains.map((d) => d.id).filter((id) => (available[id] ?? 0) > 0);
  const capacity = ids.reduce((s, id) => s + available[id], 0);
  let remaining = Math.min(total, capacity);
  const alloc: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));

  while (remaining > 0) {
    const open = ids.filter((id) => alloc[id] < available[id]);
    const shareSum = open.reduce((s, id) => s + domainShare(domains.find((d) => d.id === id)!), 0);
    const exact = open.map((id) => ({ id, x: (remaining * domainShare(domains.find((d) => d.id === id)!)) / shareSum }));
    let given = 0;
    for (const e of exact) {
      const add = Math.min(Math.floor(e.x), available[e.id] - alloc[e.id]);
      alloc[e.id] += add;
      given += add;
    }
    // Hand out what flooring left behind, largest fractional part first.
    const byRemainder = exact
      .filter((e) => alloc[e.id] < available[e.id])
      .sort((a, b) => b.x - Math.floor(b.x) - (a.x - Math.floor(a.x)));
    for (const e of byRemainder) {
      if (given >= remaining) break;
      alloc[e.id] += 1;
      given += 1;
    }
    if (given === 0) break; // defensive: nothing left to give
    remaining -= given;
  }
  return alloc;
}

/** Builds a weighted mock exam: questions are drawn per domain, then the whole paper is shuffled. */
export function buildMock(total: number, rand: Rand = Math.random, pool: readonly Question[] = questions): PreparedQuestion[] {
  const byDomain = new Map<string, Question[]>();
  for (const q of pool) byDomain.set(q.domain, [...(byDomain.get(q.domain) ?? []), q]);
  const available = Object.fromEntries([...byDomain].map(([id, qs]) => [id, qs.length]));
  const alloc = allocateByWeight(total, available);
  const picked = Object.entries(alloc).flatMap(([id, n]) => shuffle(byDomain.get(id) ?? [], rand).slice(0, n));
  return shuffle(picked, rand).map((q) => prepare(q, rand));
}

export interface DomainScore {
  correct: number;
  total: number;
}

export interface Score {
  correct: number;
  total: number;
  byDomain: Record<string, DomainScore>;
}

/** Scores a set of answers. `answers[i]` is the chosen display index, or null if unanswered. */
export function scoreAnswers(items: readonly PreparedQuestion[], answers: readonly (number | null)[]): Score {
  const byDomain: Record<string, DomainScore> = {};
  let correct = 0;
  items.forEach((p, i) => {
    const d = (byDomain[p.question.domain] ??= { correct: 0, total: 0 });
    d.total += 1;
    const a = answers[i];
    if (a !== null && a !== undefined && isCorrect(p, a)) {
      d.correct += 1;
      correct += 1;
    }
  });
  return { correct, total: items.length, byDomain };
}

export function percent(correct: number, total: number): number {
  return total === 0 ? 0 : Math.round((correct / total) * 100);
}

export const OPTION_LETTERS = ["A", "B", "C", "D"] as const;
