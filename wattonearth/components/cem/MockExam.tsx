"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { QuestionCard } from "@/components/cem/QuestionCard";
import { ScoreBreakdown } from "@/components/cem/ScoreBreakdown";
import { Button, Card } from "@/components/ui/primitives";
import { MINUTES_PER_QUESTION } from "@/data/cem/exam";
import { questions } from "@/data/cem/questions";
import { recordAnswer, recordMock } from "@/lib/cem/progress";
import { buildMock, isCorrect, percent, scoreAnswers, type PreparedQuestion } from "@/lib/cem/quiz";
import { useProgress } from "@/lib/cem/useProgress";

const LENGTHS = [
  { n: 25, label: "Quick" },
  { n: 50, label: "Half" },
  { n: questions.length, label: "Full bank" },
];

interface Exam {
  items: PreparedQuestion[];
  answers: (number | null)[];
  flagged: boolean[];
  index: number;
  startedAt: number;
  /** null = untimed */
  endsAt: number | null;
}

function formatClock(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${h ? `${h}:` : ""}${String(m).padStart(h ? 2 : 1, "0")}:${String(s).padStart(2, "0")}`;
}

export function MockExam() {
  const { update } = useProgress();
  const [length, setLength] = useState(25);
  const [timed, setTimed] = useState(true);
  const [exam, setExam] = useState<Exam | null>(null);
  const [submittedAt, setSubmittedAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const headingRef = useRef<HTMLHeadingElement>(null);
  const resultsRef = useRef<HTMLHeadingElement>(null);

  const minutesFor = (n: number) => Math.round(n * MINUTES_PER_QUESTION);

  const submit = useCallback(() => {
    if (!exam || submittedAt) return;
    const at = Date.now();
    const score = scoreAnswers(exam.items, exam.answers);
    update((p) => {
      let next = p;
      exam.items.forEach((item, i) => {
        const a = exam.answers[i];
        if (a !== null) next = recordAnswer(next, item.question.id, isCorrect(item, a), at);
      });
      return recordMock(next, { at, total: score.total, correct: score.correct, minutes: Math.round((at - exam.startedAt) / 60000) });
    });
    setSubmittedAt(at);
  }, [exam, submittedAt, update]);

  // Clock tick while a timed exam is running; auto-submit at zero.
  useEffect(() => {
    if (!exam || submittedAt || exam.endsAt === null) return;
    const endsAt = exam.endsAt;
    const t = window.setInterval(() => {
      const ts = Date.now();
      setNow(ts);
      if (ts >= endsAt) submit();
    }, 1000);
    return () => window.clearInterval(t);
  }, [exam, submittedAt, submit]);

  const timeUp = exam?.endsAt != null && now >= exam.endsAt;

  // Warn before leaving mid-exam.
  useEffect(() => {
    if (!exam || submittedAt) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [exam, submittedAt]);

  const questionKey = exam && !submittedAt ? `${exam.startedAt}:${exam.index}` : "";
  useEffect(() => {
    if (questionKey) headingRef.current?.focus();
  }, [questionKey]);
  useEffect(() => {
    if (submittedAt) resultsRef.current?.focus();
  }, [submittedAt]);

  function start() {
    const items = buildMock(length);
    const startedAt = Date.now();
    setExam({
      items,
      answers: items.map(() => null),
      flagged: items.map(() => false),
      index: 0,
      startedAt,
      endsAt: timed ? startedAt + minutesFor(items.length) * 60_000 : null,
    });
    setNow(startedAt);
    setSubmittedAt(null);
  }

  if (!exam) {
    return (
      <Card>
        <h2 className="text-xl font-semibold tracking-tight">Set up a mock exam</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Questions are drawn from all 14 sections in proportion to the official exam weights. Answers stay hidden until you
          submit, as in the real exam. Timed mode gives you the real exam&apos;s pace: about {MINUTES_PER_QUESTION.toFixed(1)}{" "}
          minutes per question.
        </p>
        <fieldset className="mt-6">
          <legend className="mb-2 text-sm font-medium">Length</legend>
          <div className="flex flex-wrap gap-2">
            {LENGTHS.map((l) => (
              <label
                key={l.n}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--focus)] ${
                  length === l.n ? "border-fg bg-fg text-bg" : "border-line hover:border-fg"
                }`}
              >
                <input type="radio" name="mock-length" className="sr-only" checked={length === l.n} onChange={() => setLength(l.n)} />
                {l.label} · {l.n} questions · {minutesFor(l.n)} min
              </label>
            ))}
          </div>
        </fieldset>
        <label className="mt-5 flex items-center gap-2 text-sm">
          <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
          Timed (submits automatically when time runs out)
        </label>
        <div className="mt-6">
          <Button onClick={start}>Start mock exam</Button>
        </div>
      </Card>
    );
  }

  const { items, answers, flagged, index } = exam;

  if (submittedAt) {
    const score = scoreAnswers(items, answers);
    const pct = percent(score.correct, score.total);
    const unanswered = answers.filter((a) => a === null).length;
    return (
      <div className="space-y-8">
        <Card>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">{timeUp ? "Time up: submitted automatically" : "Submitted"}</p>
          <h2 ref={resultsRef} tabIndex={-1} className="mt-2 text-3xl font-semibold tracking-tight focus:outline-none">
            {pct}% · {score.correct} of {score.total} correct
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            {pct >= 75
              ? "That's a strong result. Keep your weakest sections below on rotation."
              : pct >= 60
                ? "You're getting close. Work through the red and amber sections below, then sit another mock."
                : "Go back over the study notes for the sections below, then practise them one at a time."}{" "}
            AEE scores the real exam on its own scale (700 points to pass), so treat a percentage here as a guide and not a prediction.
            {unanswered > 0 && ` You left ${unanswered} unanswered. There's no penalty for guessing on the real exam.`}
          </p>
          <ScoreBreakdown score={score} className="mt-6" />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => setExam(null)}>New mock exam</Button>
          </div>
        </Card>

        <section aria-labelledby="review-heading">
          <h2 id="review-heading" className="text-xl font-semibold tracking-tight">
            Review every question
          </h2>
          <ol className="mt-6 space-y-6">
            {items.map((item, i) => (
              <li key={item.question.id}>
                <Card>
                  <QuestionCard item={item} index={i} count={items.length} selected={answers[i]} revealed />
                </Card>
              </li>
            ))}
          </ol>
        </section>
      </div>
    );
  }

  const answeredCount = answers.filter((a) => a !== null).length;
  const remaining = exam.endsAt === null ? null : exam.endsAt - now;
  const go = (i: number) => setExam((e) => e && { ...e, index: i });

  function confirmSubmit() {
    const left = items.length - answeredCount;
    if (left > 0 && !window.confirm(`You have ${left} unanswered question${left === 1 ? "" : "s"}. Submit anyway?`)) return;
    submit();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <Card>
        <QuestionCard
          item={items[index]}
          index={index}
          count={items.length}
          selected={answers[index]}
          onSelect={(d) => setExam((e) => e && { ...e, answers: e.answers.map((a, i) => (i === e.index ? d : a)) })}
          headingRef={headingRef}
        />
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button variant="secondary" onClick={() => go(index - 1)} disabled={index === 0}>
            ← Previous
          </Button>
          {index + 1 < items.length ? (
            <Button onClick={() => go(index + 1)}>Next →</Button>
          ) : (
            <Button onClick={confirmSubmit}>Submit exam</Button>
          )}
          <label className="ml-auto flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="h-4 w-4 accent-[var(--accent)]"
              checked={flagged[index]}
              onChange={() => setExam((e) => e && { ...e, flagged: e.flagged.map((f, i) => (i === e.index ? !f : f)) })}
            />
            Flag for review
          </label>
        </div>
      </Card>

      <aside aria-label="Exam navigator" className="lg:sticky lg:top-20 lg:self-start">
        <Card className="!p-5">
          {remaining !== null && (
            <p className={`text-2xl font-semibold tabular-nums ${remaining < 5 * 60_000 ? "text-poor" : ""}`} role="timer" aria-label="Time remaining">
              {formatClock(remaining)}
            </p>
          )}
          <p className="mt-1 text-sm text-muted">
            {answeredCount} of {items.length} answered
          </p>
          <ol className="mt-4 grid grid-cols-8 gap-1.5 lg:grid-cols-6">
            {items.map((item, i) => {
              const answered = answers[i] !== null;
              return (
                <li key={item.question.id}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-current={i === index ? "step" : undefined}
                    aria-label={`Question ${i + 1}${answered ? ", answered" : ""}${flagged[i] ? ", flagged" : ""}`}
                    className={`relative flex h-8 w-full items-center justify-center rounded-md border text-xs tabular-nums ${
                      i === index ? "border-fg ring-1 ring-fg" : "border-line"
                    } ${answered ? "bg-fg text-bg" : "hover:border-fg"}`}
                  >
                    {i + 1}
                    {flagged[i] && <span aria-hidden="true" className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-typical" />}
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="mt-3 text-xs text-muted">Filled = answered · dot = flagged</p>
          <Button className="mt-5 w-full" onClick={confirmSubmit}>
            Submit exam
          </Button>
        </Card>
      </aside>
    </div>
  );
}
