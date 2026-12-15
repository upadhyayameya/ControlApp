import { test } from "node:test";
import assert from "node:assert/strict";
import { allSubdomains, domains } from "@/data/cdp/blueprint";
import { questions, questionsFor } from "@/data/cdp/questions";
import {
  allocate,
  buildExam,
  correctIndex,
  domainStrength,
  formatClock,
  isValidSession,
  scoreExam,
  summarize,
  updateMissed,
} from "@/lib/cdp/exam";

test("blueprint weights add up to 100 and each domain equals its subdomains", () => {
  assert.equal(domains.length, 8);
  assert.equal(domains.reduce((n, d) => n + d.weight, 0), 100);
  for (const d of domains) {
    assert.equal(d.subdomains.reduce((n, s) => n + s.weight, 0), d.weight, `Domain ${d.n}`);
    assert.ok(d.subdomains.every((s) => s.tasks.length > 0));
  }
  assert.equal(allSubdomains.length, 32);
});

test("question bank is well-formed", () => {
  const ids = new Set<string>();
  for (const q of questions) {
    assert.ok(!ids.has(q.id), `duplicate id ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options).size, 4, `duplicate options in ${q.id}`);
    assert.ok(q.stem.length > 10 && q.explanation.length > 20, q.id);
    assert.ok(!/(all|none) of the above/i.test(q.options.join(" ")), `${q.id} uses all/none of the above`);
  }
});

test("every subdomain has enough questions for a full mock", () => {
  for (const s of allSubdomains) {
    assert.ok(questionsFor(s.id).length >= s.weight, `${s.id} has ${questionsFor(s.id).length}, needs ${s.weight}`);
  }
});

test("full mock follows the blueprint exactly", () => {
  const exam = buildExam({ mode: "full", seed: 42 });
  assert.equal(exam.items.length, 100);
  assert.equal(exam.timeLimitSec, 150 * 60);
  assert.equal(exam.instantFeedback, false);
  assert.equal(new Set(exam.items.map((i) => i.qid)).size, 100);
  const perSub = new Map<string, number>();
  for (const it of exam.items) {
    const sub = it.qid.split("-")[0];
    perSub.set(sub, (perSub.get(sub) ?? 0) + 1);
  }
  for (const s of allSubdomains) assert.equal(perSub.get(s.id), s.weight, s.id);
});

test("exams are reproducible by seed and shuffle answer positions", () => {
  const a = buildExam({ mode: "full", seed: 7 });
  const b = buildExam({ mode: "full", seed: 7 });
  assert.deepEqual(a.items, b.items);
  const positions = new Set(a.items.map(correctIndex));
  assert.equal(positions.size, 4, "correct answer should not always sit in one position");
});

test("allocate respects totals and availability", () => {
  const alloc = allocate(allSubdomains, 20);
  assert.equal([...alloc.values()].reduce((n, v) => n + v, 0), 20);
  // Every domain appears in a 20-question quiz (Domain 8 has only small subdomains).
  for (const d of domains) {
    const n = d.subdomains.reduce((c, s) => c + (alloc.get(s.id) ?? 0), 0);
    assert.ok(n >= 1, `Domain ${d.n} missing from a 20-question quiz`);
  }
  const d8 = domains[7].subdomains;
  const all = allocate(d8, 999);
  assert.equal([...all.values()].reduce((n, v) => n + v, 0), d8.reduce((n, s) => n + questionsFor(s.id).length, 0));
});

test("domain drill only draws from chosen domains", () => {
  const exam = buildExam({ mode: "domain", domainSlugs: ["passive-efficiency"], seed: 3 });
  assert.ok(exam.items.every((i) => i.qid.startsWith("5.")));
  assert.equal(exam.items.length, questions.filter((q) => q.sub.startsWith("5.")).length);
  assert.throws(() => buildExam({ mode: "domain", domainSlugs: [] }));
});

test("scoring, history and missed tracking", () => {
  const exam = buildExam({ mode: "quick", count: 10, seed: 11 });
  assert.equal(exam.items.length, 10);
  // Answer the first 6 correctly, the next 2 wrongly, leave 2 blank.
  exam.items.forEach((it, i) => {
    if (i < 6) exam.answers[i] = correctIndex(it);
    else if (i < 8) exam.answers[i] = (correctIndex(it) + 1) % 4;
  });
  const r = scoreExam(exam);
  assert.equal(r.correct, 6);
  assert.equal(r.answered, 8);
  assert.equal(r.pct, 60);
  assert.equal(r.missedIds.length, 4);
  assert.equal(r.byDomain.reduce((n, d) => n + d.total, 0), 10);

  const missed = updateMissed(["1.1-1", ...r.correctIds.slice(0, 1)], r);
  assert.ok(missed.includes("1.1-1"));
  assert.ok(!missed.includes(r.correctIds[0]));
  assert.equal(new Set(missed).size, missed.length);

  const strength = domainStrength([summarize(exam, r, "2026-12-08T00:00:00Z")]);
  assert.equal(strength.length, 8);
  assert.equal(strength.reduce((n, d) => n + d.total, 0), 10);
});

test("session validation and clock formatting", () => {
  assert.ok(isValidSession(buildExam({ mode: "quick", seed: 1 })));
  assert.ok(!isValidSession({ version: 1, items: [{ qid: "nope", order: [0, 1, 2, 3] }], answers: [null] }));
  assert.ok(!isValidSession(null));
  assert.equal(formatClock(9000), "2:30:00");
  assert.equal(formatClock(65), "1:05");
});
