import { test } from "node:test";
import assert from "node:assert/strict";
import { domains, domainShare } from "@/data/cem/domains";
import { questions } from "@/data/cem/questions";
import { numericals } from "@/data/cem/numericals";
import {
  allocateByWeight,
  buildMock,
  correctDisplayIndex,
  isCorrect,
  prepare,
  scoreAnswers,
  shuffle,
} from "@/lib/cem/quiz";
import { domainProgress, emptyProgress, missedIds, parseProgress, recordAnswer, recordMock, MAX_MOCKS } from "@/lib/cem/progress";

/** Deterministic PRNG (mulberry32) so shuffles are reproducible in tests. */
function seeded(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

test("14 domains with published weights that bracket 100%", () => {
  assert.equal(domains.length, 14);
  assert.deepEqual(domains.map((d) => d.number), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
  assert.equal(new Set(domains.map((d) => d.id)).size, 14);
  const min = domains.reduce((s, d) => s + d.weight[0], 0);
  const max = domains.reduce((s, d) => s + d.weight[1], 0);
  assert.ok(min <= 100 && max >= 100, `weights ${min}–${max}% should bracket 100%`);
  for (const d of domains) {
    assert.ok(d.keyPoints.length >= 4, `${d.id} needs key points`);
    assert.ok(d.formulas.length >= 1, `${d.id} needs formulas`);
  }
});

test("every question is well formed", () => {
  const ids = new Set<string>();
  const domainIds = new Set(domains.map((d) => d.id));
  for (const q of questions) {
    assert.ok(!ids.has(q.id), `duplicate id ${q.id}`);
    ids.add(q.id);
    assert.ok(domainIds.has(q.domain), `${q.id}: unknown domain ${q.domain}`);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options).size, 4, `${q.id}: duplicate options`);
    assert.ok([0, 1, 2, 3].includes(q.answer), q.id);
    assert.ok(q.q.trim() && q.explanation.trim(), `${q.id}: empty text`);
  }
});

test("every domain has at least 6 questions, HVAC the most", () => {
  const counts = Object.fromEntries(domains.map((d) => [d.id, questions.filter((q) => q.domain === d.id).length]));
  for (const [id, n] of Object.entries(counts)) assert.ok(n >= 6, `${id} has only ${n}`);
  assert.equal(Math.max(...Object.values(counts)), counts.hvac);
});

test("numericals reference real domains and have steps", () => {
  const domainIds = new Set(domains.map((d) => d.id));
  assert.equal(new Set(numericals.map((n) => n.id)).size, numericals.length);
  for (const n of numericals) {
    assert.ok(domainIds.has(n.domain), n.id);
    assert.ok(n.steps.length >= 1 && n.answer.trim(), n.id);
  }
});

test("worked numbers in the bank are arithmetically right", () => {
  // Spot-check the calculations the explanations rely on.
  const pa = (i: number, n: number) => ((1 + i) ** n - 1) / (i * (1 + i) ** n);
  assert.equal(Math.round(10000 / 1.08 ** 5), 6806);
  assert.equal(Math.round(10000 * pa(0.1, 10)), 61446);
  assert.equal(Math.round(15000 * pa(0.08, 10) - 80000), 20651);
  assert.equal(Math.round(Math.sqrt(3) * 480 * 100 * 0.85) / 1000, 70.668);
  assert.equal(Math.round(50000 * (1 - 78 / 82)), 2439);
  assert.equal(Math.round(400 * (Math.tan(Math.acos(0.75)) - Math.tan(Math.acos(0.95)))), 221);
  assert.equal(Math.round(((2e6 * 3412) / 1e6 + 5000) * 1000 / 200000 * 10) / 10, 59.1);
  assert.equal(Math.round(((100 * 0.746 * 0.75 * (1 / 0.91 - 1 / 0.954)) * 6000) / 1000), 17);
});

test("prepare shuffles options but keeps the right answer findable", () => {
  const rand = seeded(42);
  for (const q of questions) {
    const p = prepare(q, rand);
    assert.deepEqual([...p.order].sort(), [0, 1, 2, 3]);
    const right = correctDisplayIndex(p);
    assert.ok(isCorrect(p, right));
    assert.equal([0, 1, 2, 3].filter((i) => isCorrect(p, i)).length, 1);
  }
});

test("shuffle is a permutation", () => {
  const xs = Array.from({ length: 50 }, (_, i) => i);
  const out = shuffle(xs, seeded(7));
  assert.deepEqual([...out].sort((a, b) => a - b), xs);
  assert.notDeepEqual(out, xs);
});

test("allocateByWeight honours totals, caps and weights", () => {
  const available = Object.fromEntries(domains.map((d) => [d.id, 100]));
  const a = allocateByWeight(130, available);
  assert.equal(Object.values(a).reduce((s, n) => s + n, 0), 130);
  assert.ok(a.hvac > a.storage, "HVAC (10–16%) should get more than storage (3–5%)");
  for (const d of domains) {
    const expected = (130 * domainShare(d)) / domains.reduce((s, x) => s + domainShare(x), 0);
    assert.ok(Math.abs(a[d.id] - expected) <= 1, `${d.id}: ${a[d.id]} vs ${expected.toFixed(2)}`);
  }

  // Capacity-limited: shortfall moves to other domains, never over-allocated.
  const tight = { ...available, hvac: 3 };
  const b = allocateByWeight(130, tight);
  assert.equal(b.hvac, 3);
  assert.equal(Object.values(b).reduce((s, n) => s + n, 0), 130);

  // Asking for more than exists returns everything.
  const small = Object.fromEntries(domains.map((d) => [d.id, 2]));
  assert.equal(Object.values(allocateByWeight(500, small)).reduce((s, n) => s + n, 0), 28);
});

test("buildMock draws unique questions in weighted proportion", () => {
  const mock = buildMock(50, seeded(1));
  assert.equal(mock.length, 50);
  assert.equal(new Set(mock.map((m) => m.question.id)).size, 50);
  const full = buildMock(10_000, seeded(2));
  assert.equal(full.length, questions.length);
});

test("scoreAnswers counts by domain and treats blanks as wrong", () => {
  const items = buildMock(20, seeded(3));
  const answers = items.map((p, i) => (i % 2 === 0 ? correctDisplayIndex(p) : null));
  const s = scoreAnswers(items, answers);
  assert.equal(s.total, 20);
  assert.equal(s.correct, 10);
  assert.equal(Object.values(s.byDomain).reduce((n, d) => n + d.total, 0), 20);
});

test("progress records answers, misses and mocks", () => {
  let p = emptyProgress();
  p = recordAnswer(p, "hvac-01", false, 1);
  p = recordAnswer(p, "hvac-01", true, 2);
  p = recordAnswer(p, "hvac-02", false, 3);
  assert.deepEqual(p.questions["hvac-01"], { seen: 2, correct: 1, lastCorrect: true, at: 2 });
  assert.deepEqual([...missedIds(p)], ["hvac-02"]);
  const hvac = domainProgress(p).find((d) => d.domainId === "hvac")!;
  assert.equal(hvac.attempted, 2);
  assert.equal(hvac.mastered, 1);
  assert.equal(hvac.accuracy, 0.5);

  for (let i = 0; i < MAX_MOCKS + 5; i++) p = recordMock(p, { at: i, total: 10, correct: i % 10, minutes: 5 });
  assert.equal(p.mocks.length, MAX_MOCKS);
  assert.equal(p.mocks.at(-1)!.at, MAX_MOCKS + 4);
});

test("parseProgress survives junk", () => {
  assert.deepEqual(parseProgress(null), emptyProgress());
  assert.deepEqual(parseProgress("not json"), emptyProgress());
  assert.deepEqual(parseProgress('{"v":2}'), emptyProgress());
  const ok = parseProgress(JSON.stringify({ v: 1, questions: { a: { seen: 1, correct: 1, lastCorrect: true, at: 0 } } }));
  assert.equal(ok.mocks.length, 0);
  assert.ok(ok.questions.a);
});
