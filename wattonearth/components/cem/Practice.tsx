"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { QuestionCard } from "@/components/cem/QuestionCard";
import { ScoreBreakdown } from "@/components/cem/ScoreBreakdown";
import { Button, Card, Field, inputClass } from "@/components/ui/primitives";
import { domains } from "@/data/cem/domains";
import { missedIds, recordAnswer } from "@/lib/cem/progress";
import { isCorrect, percent, prepare, questionsFor, scoreAnswers, shuffle, type PreparedQuestion } from "@/lib/cem/quiz";
import { useProgress } from "@/lib/cem/useProgress";

export type Source = "all" | "unseen" | "missed";
const COUNTS = [10, 20, 0] as const; // 0 = all matching

interface Session {
  id: number;
  items: PreparedQuestion[];
  answers: (number | null)[];
  index: number;
  revealed: boolean;
}

export function Practice({ initialDomain, initialSource = "all" }: { initialDomain: string | null; initialSource?: Source }) {
  const { state: progress, update } = useProgress();
  const [domainId, setDomainId] = useState<string>(initialDomain ?? "");
  const [source, setSource] = useState<Source>(initialSource);
  const [count, setCount] = useState<number>(10);
  const [session, setSession] = useState<Session | null>(null);
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const resultsRef = useRef<HTMLHeadingElement>(null);

  const missed = missedIds(progress);
  const pool = questionsFor(domainId || null).filter((q) =>
    source === "unseen" ? !progress.questions[q.id] : source === "missed" ? missed.has(q.id) : true,
  );

  // Move focus to each new question (not on every answer selection).
  const questionKey = session ? `${session.id}:${session.index}` : "";
  useEffect(() => {
    if (questionKey && !done) headingRef.current?.focus();
  }, [questionKey, done]);

  useEffect(() => {
    if (done) resultsRef.current?.focus();
  }, [done]);

  function start(from = pool) {
    const picked = shuffle(from);
    const items = (count ? picked.slice(0, count) : picked).map((q) => prepare(q));
    if (!items.length) return;
    setSession({ id: Date.now(), items, answers: items.map(() => null), index: 0, revealed: false });
    setDone(false);
  }

  if (!session) {
    return (
      <Card>
        <h2 className="text-xl font-semibold tracking-tight">Set up a practice session</h2>
        <p className="mt-2 text-sm text-muted">
          You see the answer and explanation after every question. Your results are saved in this browser.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <Field label="Section" htmlFor="pr-domain">
            <select id="pr-domain" className={inputClass} value={domainId} onChange={(e) => setDomainId(e.target.value)}>
              <option value="">All 14 sections</option>
              {domains.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.number}. {d.title}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Questions" htmlFor="pr-source">
            <select id="pr-source" className={inputClass} value={source} onChange={(e) => setSource(e.target.value as Source)}>
              <option value="all">All questions</option>
              <option value="unseen">Not yet attempted</option>
              <option value="missed">Ones I got wrong last time</option>
            </select>
          </Field>
          <Field label="Length" htmlFor="pr-count">
            <select id="pr-count" className={inputClass} value={count} onChange={(e) => setCount(Number(e.target.value))}>
              {COUNTS.map((c) => (
                <option key={c} value={c}>
                  {c ? `${c} questions` : "Every matching question"}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button onClick={() => start()} disabled={pool.length === 0}>
            Start practice
          </Button>
          <p className="text-sm text-muted" aria-live="polite">
            {pool.length === 0
              ? source === "missed"
                ? "Nothing to review here: you have no wrong answers in this selection."
                : "You have attempted every question in this selection."
              : `${pool.length} matching question${pool.length === 1 ? "" : "s"}.`}
          </p>
        </div>
      </Card>
    );
  }

  const { items, answers, index, revealed } = session;

  if (done) {
    const score = scoreAnswers(items, answers);
    const wrong = items.filter((p, i) => answers[i] === null || !isCorrect(p, answers[i]!)).map((p) => p.question);
    return (
      <Card>
        <h2 ref={resultsRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight focus:outline-none">
          {score.correct} of {score.total} correct ({percent(score.correct, score.total)}%)
        </h2>
        <ScoreBreakdown score={score} className="mt-6" />
        <div className="mt-8 flex flex-wrap gap-3">
          {wrong.length > 0 && <Button onClick={() => start(wrong)}>Retry the {wrong.length} I missed</Button>}
          <Button variant="secondary" onClick={() => setSession(null)}>
            New session
          </Button>
          <Link href="/cem" className="self-center text-sm underline underline-offset-4">
            Back to my progress
          </Link>
        </div>
      </Card>
    );
  }

  const item = items[index];
  const selected = answers[index];

  function choose(displayIndex: number) {
    setSession((s) => s && { ...s, answers: s.answers.map((a, i) => (i === s.index ? displayIndex : a)) });
  }

  function check() {
    if (selected === null) return;
    update((p) => recordAnswer(p, item.question.id, isCorrect(item, selected)));
    setSession((s) => s && { ...s, revealed: true });
  }

  function next() {
    if (index + 1 >= items.length) {
      setDone(true);
      return;
    }
    setSession((s) => s && { ...s, index: s.index + 1, revealed: false });
  }

  function endEarly() {
    const answered = index + (revealed ? 1 : 0);
    if (answered === 0) {
      setSession(null);
      return;
    }
    setSession((s) => s && { ...s, items: s.items.slice(0, answered), answers: s.answers.slice(0, answered) });
    setDone(true);
  }

  return (
    <Card>
      <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-bg-subtle" aria-hidden="true">
        <div className="h-full bg-accent transition-all" style={{ width: `${((index + (revealed ? 1 : 0)) / items.length) * 100}%` }} />
      </div>
      <QuestionCard item={item} index={index} count={items.length} selected={selected} onSelect={choose} revealed={revealed} headingRef={headingRef} />
      <div className="mt-8 flex flex-wrap items-center gap-3">
        {revealed ? (
          <Button onClick={next}>{index + 1 >= items.length ? "See results" : "Next question"}</Button>
        ) : (
          <Button onClick={check} disabled={selected === null}>
            Check answer
          </Button>
        )}
        <Button variant="secondary" onClick={endEarly}>
          End session
        </Button>
      </div>
    </Card>
  );
}
