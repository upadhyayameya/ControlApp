"use client";

import { useState } from "react";
import { Badge, Button, ButtonLink, Card } from "@/components/ui/primitives";
import { ScoreBars } from "@/components/cdp/ScoreBars";
import { allSubdomains, domainOfSubdomain } from "@/data/cdp/blueprint";
import { TARGET_PCT, correctIndex, formatClock, getQuestion, isCorrect, type ExamResult, type ExamSession } from "@/lib/cdp/exam";

const LETTERS = ["A", "B", "C", "D"];
type Filter = "incorrect" | "flagged" | "all";

export function Results({
  session,
  result,
  onRetake,
  onDrill,
  onHome,
}: {
  session: ExamSession;
  result: ExamResult;
  onRetake: () => void;
  onDrill: (slug: string) => void;
  onHome: () => void;
}) {
  const [filter, setFilter] = useState<Filter>(result.missedIds.length ? "incorrect" : "all");
  const met = result.pct >= TARGET_PCT;
  const weakest = result.byDomain
    .filter((d) => d.total > 0)
    .sort((a, b) => a.correct / a.total - b.correct / b.total)[0];

  const rows = session.items
    .map((item, i) => ({ item, i, q: getQuestion(item.qid)! }))
    .filter(({ i }) =>
      filter === "all" ? true : filter === "flagged" ? session.flagged[i] : !isCorrect(session, i),
    );

  return (
    <div className="mx-auto max-w-4xl">
      <div className="grid gap-6 sm:grid-cols-3">
        <Card className="sm:col-span-1">
          <p className="text-sm text-muted">Score</p>
          <p className="mt-2 font-mono text-6xl font-semibold tabular-nums">{result.pct}%</p>
          <p className="mt-2 text-sm text-muted">
            {result.correct} of {result.total} correct
          </p>
          <p className="mt-4">
            <Badge tone={met ? "good" : "poor"}>{met ? `At or above ${TARGET_PCT}% target` : `Below ${TARGET_PCT}% target`}</Badge>
          </p>
        </Card>
        <Card className="sm:col-span-2">
          <h2 className="text-sm font-medium uppercase tracking-[0.15em] text-muted">{session.label}</h2>
          <dl className="mt-4 grid grid-cols-3 gap-4 text-sm">
            <div>
              <dt className="text-muted">Answered</dt>
              <dd className="mt-1 font-mono text-lg tabular-nums">
                {result.answered}/{result.total}
              </dd>
            </div>
            <div>
              <dt className="text-muted">Time used</dt>
              <dd className="mt-1 font-mono text-lg tabular-nums">{formatClock(session.elapsedSec)}</dd>
            </div>
            <div>
              <dt className="text-muted">Per question</dt>
              <dd className="mt-1 font-mono text-lg tabular-nums">
                {formatClock(session.elapsedSec / Math.max(1, result.answered))}
              </dd>
            </div>
          </dl>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            The {TARGET_PCT}% target is our readiness guide, not ASHRAE&apos;s pass mark. Real exam pacing is 100 questions in
            150 minutes — 1:30 per question.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button onClick={onRetake}>New attempt</Button>
            {weakest && (
              <Button variant="secondary" onClick={() => onDrill(weakest.slug)}>
                Drill weakest: Domain {weakest.n}
              </Button>
            )}
            <Button variant="ghost" onClick={onHome}>
              Practice home
            </Button>
          </div>
        </Card>
      </div>

      <section aria-labelledby="by-domain" className="mt-12">
        <h2 id="by-domain" className="text-xl font-semibold">
          By domain
        </h2>
        <div className="mt-6">
          <ScoreBars
            caption="Percentage correct by exam domain"
            target={TARGET_PCT}
            rows={result.byDomain.map((d) => ({
              key: d.n,
              label: `${d.n}. ${d.title}`,
              href: `/cdp/domains/${d.slug}`,
              value: Math.round((d.correct / d.total) * 100),
              valueText: `${d.correct}/${d.total} · ${Math.round((d.correct / d.total) * 100)}%`,
            }))}
          />
        </div>
      </section>

      <section aria-labelledby="review" className="mt-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="review" className="text-xl font-semibold">
            Review answers
          </h2>
          <div role="group" aria-label="Filter questions" className="flex gap-2">
            {(
              [
                ["incorrect", `Incorrect (${result.missedIds.length})`],
                ["flagged", `Flagged (${session.flagged.filter(Boolean).length})`],
                ["all", `All (${result.total})`],
              ] as [Filter, string][]
            ).map(([f, label]) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-1.5 text-sm ${filter === f ? "border-fg bg-fg text-bg" : "border-line hover:border-fg"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {rows.length === 0 ? (
          <p className="mt-6 text-muted">Nothing to show for this filter.</p>
        ) : (
          <ol className="mt-6 space-y-5">
            {rows.map(({ item, i, q }) => {
              const chosen = session.answers[i];
              const right = correctIndex(item);
              const ok = chosen === right;
              const d = domainOfSubdomain(q.sub);
              const sub = allSubdomains.find((s) => s.id === q.sub)!;
              return (
                <li key={item.qid} className="rounded-2xl border border-line p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span className="font-mono">Q{i + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {sub.id} {sub.title}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Domain {d.n}</span>
                    <span className="ml-auto">
                      <Badge tone={ok ? "good" : "poor"}>{ok ? "Correct" : chosen === null ? "Unanswered" : "Incorrect"}</Badge>
                    </span>
                  </div>
                  <p className="mt-3 font-medium leading-relaxed">{q.stem}</p>
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {item.order.map((optIdx, j) => (
                      <li
                        key={optIdx}
                        className={`flex gap-3 rounded-lg px-3 py-2 ${j === right ? "bg-bg-subtle" : ""}`}
                      >
                        <span className="font-mono text-muted">{LETTERS[j]}</span>
                        <span className="flex-1">{q.options[optIdx]}</span>
                        {j === right && <span className="text-xs font-medium">✓ Correct</span>}
                        {j === chosen && j !== right && <span className="text-xs font-medium">✗ Your answer</span>}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{q.explanation}</p>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <p className="mt-12 text-center">
        <ButtonLink href="/cdp" variant="ghost">
          Back to the CDP study guide
        </ButtonLink>
      </p>
    </div>
  );
}
