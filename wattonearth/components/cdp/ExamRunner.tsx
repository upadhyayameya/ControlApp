"use client";

import { useEffect, useRef, useState } from "react";
import { Badge, Button } from "@/components/ui/primitives";
import { domainOfSubdomain, allSubdomains } from "@/data/cdp/blueprint";
import { correctIndex, formatClock, getQuestion, type ExamSession } from "@/lib/cdp/exam";

const LETTERS = ["A", "B", "C", "D"];

export function ExamRunner({
  session,
  onChange,
  onSubmit,
  onExit,
}: {
  session: ExamSession;
  onChange: (s: ExamSession) => void;
  onSubmit: (s: ExamSession) => void;
  onExit: () => void;
}) {
  const [showNav, setShowNav] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const latest = useRef(session);
  const handlers = useRef({ onChange, onSubmit });
  const stemRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    latest.current = session;
    handlers.current = { onChange, onSubmit };
  });

  // One-second clock. Pauses while the tab is hidden; submits when time runs out.
  useEffect(() => {
    const t = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      const s = latest.current;
      const next = { ...s, elapsedSec: s.elapsedSec + 1 };
      if (s.timeLimitSec !== null && next.elapsedSec >= s.timeLimitSec) handlers.current.onSubmit(next);
      else handlers.current.onChange(next);
    }, 1000);
    return () => window.clearInterval(t);
  }, []);

  const i = session.current;
  const item = session.items[i];
  const q = getQuestion(item.qid)!;
  const domain = domainOfSubdomain(q.sub);
  const sub = allSubdomains.find((s) => s.id === q.sub)!;
  const chosen = session.answers[i];
  const revealed = session.instantFeedback && chosen !== null;
  const correct = correctIndex(item);
  const answeredCount = session.answers.filter((a) => a !== null).length;
  const unanswered = session.items.length - answeredCount;
  const remaining = session.timeLimitSec !== null ? session.timeLimitSec - session.elapsedSec : null;

  // Move focus to the question when it changes (not on first load), for keyboard and screen-reader users.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    stemRef.current?.focus();
  }, [i]);

  const update = (patch: Partial<ExamSession>) => onChange({ ...latest.current, ...patch });

  const choose = (idx: number) => {
    const s = latest.current;
    if (s.instantFeedback && s.answers[s.current] !== null) return; // locked once revealed
    const answers = s.answers.slice();
    answers[s.current] = idx;
    onChange({ ...s, answers });
  };
  const go = (to: number) => {
    const s = latest.current;
    if (to < 0 || to >= s.items.length) return;
    update({ current: to });
  };
  const toggleFlag = () => {
    const s = latest.current;
    const flagged = s.flagged.slice();
    flagged[s.current] = !flagged[s.current];
    onChange({ ...s, flagged });
  };

  // Keyboard: 1–4 or A–D answer, ←/→ move, F flags.
  const keyActions = useRef({ choose, go, toggleFlag });
  useEffect(() => {
    keyActions.current = { choose, go, toggleFlag };
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const k = e.key.toLowerCase();
      const a = keyActions.current;
      const idx = ["1", "2", "3", "4"].indexOf(k) >= 0 ? Number(k) - 1 : ["a", "b", "c", "d"].indexOf(k);
      if (idx >= 0) {
        e.preventDefault();
        a.choose(idx);
      } else if (e.key === "ArrowRight") a.go(latest.current.current + 1);
      else if (e.key === "ArrowLeft") a.go(latest.current.current - 1);
      else if (k === "f") a.toggleFlag();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const pct = Math.round((answeredCount / session.items.length) * 100);

  return (
    <div>
      {/* Status bar */}
      <div className="sticky top-16 z-30 -mx-5 border-b border-line bg-bg/95 px-5 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{session.label}</p>
            <p className="text-xs text-muted">
              {answeredCount} of {session.items.length} answered
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`rounded-full border px-3 py-1 font-mono text-sm tabular-nums ${
                remaining !== null && remaining <= 300 ? "border-warn-fg/40 bg-warn-bg text-warn-fg" : "border-line"
              }`}
              aria-label={remaining !== null ? `Time remaining ${formatClock(remaining)}` : `Time elapsed ${formatClock(session.elapsedSec)}`}
            >
              {remaining !== null ? `⏱ ${formatClock(remaining)}` : formatClock(session.elapsedSec)}
            </span>
            <Button variant="secondary" className="px-4! py-1.5!" onClick={() => setShowNav((v) => !v)} aria-expanded={showNav} aria-controls="q-nav">
              Questions
            </Button>
            <Button variant="primary" className="px-4! py-1.5!" onClick={() => setConfirming(true)}>
              Submit
            </Button>
          </div>
        </div>
        <div className="mt-3 h-1 rounded-full bg-bg-subtle" aria-hidden="true">
          <div className="h-1 rounded-full bg-accent transition-[width]" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {showNav && (
        <nav id="q-nav" aria-label="Question navigator" className="mt-6 rounded-2xl border border-line p-5">
          <ol className="grid grid-cols-8 gap-2 sm:grid-cols-12 lg:grid-cols-20">
            {session.items.map((it, n) => {
              const answered = session.answers[n] !== null;
              const flagged = session.flagged[n];
              return (
                <li key={it.qid}>
                  <button
                    type="button"
                    onClick={() => {
                      go(n);
                      setShowNav(false);
                    }}
                    aria-current={n === i ? "step" : undefined}
                    aria-label={`Question ${n + 1}${answered ? ", answered" : ", unanswered"}${flagged ? ", flagged" : ""}`}
                    className={`relative h-9 w-full rounded-lg border font-mono text-xs tabular-nums ${
                      n === i ? "border-fg" : "border-line"
                    } ${answered ? "bg-accent-soft" : ""}`}
                  >
                    {n + 1}
                    {flagged && <span aria-hidden="true" className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-typical" />}
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5"><span aria-hidden="true" className="h-3 w-3 rounded border border-line bg-accent-soft" /> Answered</span>
            <span className="flex items-center gap-1.5"><span aria-hidden="true" className="h-3 w-3 rounded border border-line" /> Unanswered</span>
            <span className="flex items-center gap-1.5"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-typical" /> Flagged</span>
          </p>
        </nav>
      )}

      {/* Question */}
      <article className="mx-auto mt-10 max-w-3xl scroll-mt-40">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="font-mono">
            Question {i + 1} / {session.items.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Domain {domain.n}: {domain.title}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {sub.id} {sub.title}
          </span>
        </div>
        <h2 ref={stemRef} tabIndex={-1} className="mt-4 scroll-mt-48 text-xl font-medium leading-relaxed focus:outline-none sm:text-2xl">
          {q.stem}
        </h2>

        <div role="radiogroup" aria-label="Answer options" className="mt-8 space-y-3">
          {item.order.map((optIdx, j) => {
            const selected = chosen === j;
            const isRight = j === correct;
            let state = "border-line hover:border-fg";
            if (revealed && isRight) state = "border-good bg-bg-subtle";
            else if (revealed && selected) state = "border-poor";
            else if (selected) state = "border-fg bg-bg-subtle";
            return (
              <button
                key={optIdx}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => choose(j)}
                className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left leading-relaxed transition-colors ${state}`}
              >
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-sm ${
                    selected ? "border-fg bg-fg text-bg" : "border-line"
                  }`}
                  aria-hidden="true"
                >
                  {LETTERS[j]}
                </span>
                <span className="flex-1">{q.options[optIdx]}</span>
                {revealed && isRight && <Badge tone="good">Correct answer</Badge>}
                {revealed && selected && !isRight && <Badge tone="poor">Your answer</Badge>}
              </button>
            );
          })}
        </div>

        {revealed && (
          <div role="status" className="mt-6 rounded-xl border border-line bg-bg-elevated p-5">
            <p className="font-medium">{chosen === correct ? "Correct." : `Not quite — the answer is ${LETTERS[correct]}.`}</p>
            <p className="mt-2 leading-relaxed text-muted">{q.explanation}</p>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <Button variant="secondary" onClick={() => go(i - 1)} disabled={i === 0}>
            ← Previous
          </Button>
          <Button variant="ghost" onClick={toggleFlag} aria-pressed={session.flagged[i]}>
            {session.flagged[i] ? "★ Flagged for review" : "☆ Flag for review"}
          </Button>
          {i < session.items.length - 1 ? (
            <Button onClick={() => go(i + 1)}>Next →</Button>
          ) : (
            <Button onClick={() => setConfirming(true)}>Finish</Button>
          )}
        </div>
        <p className="mt-6 hidden text-xs text-muted sm:block">
          Keys: 1–4 or A–D to answer · ← → to move · F to flag. Progress saves in this browser automatically.
        </p>
        <p className="mt-2 text-xs">
          <button type="button" onClick={onExit} className="text-muted underline underline-offset-4 hover:text-fg">
            Save and exit
          </button>
        </p>
      </article>

      {confirming && (
        <div role="dialog" aria-modal="true" aria-labelledby="confirm-title" className="fixed inset-0 z-50 flex items-center justify-center bg-fg/40 p-5">
          <div className="w-full max-w-md rounded-2xl border border-line bg-bg-elevated p-6 shadow-xl">
            <h2 id="confirm-title" className="text-lg font-semibold">
              Submit for scoring?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {unanswered > 0
                ? `You have ${unanswered} unanswered question${unanswered === 1 ? "" : "s"}; they will be marked wrong.`
                : "All questions are answered."}{" "}
              {session.flagged.some(Boolean) && `${session.flagged.filter(Boolean).length} flagged for review.`}
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" autoFocus onClick={() => setConfirming(false)}>
                Keep going
              </Button>
              <Button onClick={() => onSubmit(latest.current)}>Submit</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
