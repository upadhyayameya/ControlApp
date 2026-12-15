"use client";

import Link from "next/link";
import { Button, ButtonLink } from "@/components/ui/primitives";
import { getDomain } from "@/data/cem/domains";
import { questions } from "@/data/cem/questions";
import { domainProgress, missedIds, weakDomains } from "@/lib/cem/progress";
import { percent } from "@/lib/cem/quiz";
import { useProgress } from "@/lib/cem/useProgress";

export function ProgressSummary() {
  const { state, reset } = useProgress();
  const rows = domainProgress(state);
  const attempted = rows.reduce((s, r) => s + r.attempted, 0);
  const mastered = rows.reduce((s, r) => s + r.mastered, 0);
  const missed = missedIds(state).size;
  const weak = weakDomains(state);
  const lastMock = state.mocks.at(-1);

  if (attempted === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line p-6 text-sm leading-relaxed text-muted sm:p-8">
        <p className="font-medium text-fg">No progress yet.</p>
        <p className="mt-2">
          Answer a few practice questions and your coverage and accuracy for each section will appear here. Everything is saved in
          this browser only: there&apos;s no account and nothing leaves your device.
        </p>
        <ButtonLink href="/cem/practice" className="mt-5">
          Start practising
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Questions attempted", value: `${attempted}/${questions.length}` },
          { label: "Right on latest try", value: `${percent(mastered, attempted)}%` },
          { label: "To review", value: String(missed) },
          { label: "Last mock", value: lastMock ? `${percent(lastMock.correct, lastMock.total)}%` : "—" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-line bg-bg-elevated p-5">
            <dt className="text-xs text-muted">{s.label}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>

      {weak.length > 0 && (
        <div className="rounded-2xl border border-warn-fg/30 bg-warn-bg p-5 text-sm text-warn-fg">
          <p className="font-medium">Focus next on:</p>
          <ul className="mt-2 space-y-1">
            {weak.slice(0, 4).map((w) => {
              const d = getDomain(w.domainId)!;
              return (
                <li key={w.domainId}>
                  <Link href={`/cem/practice?domain=${d.id}`} className="underline underline-offset-2">
                    {d.number}. {d.title}
                  </Link>{" "}
                  ({percent(w.mastered, w.attempted)}% right)
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        {missed > 0 && <ButtonLink href="/cem/practice?source=missed">Review {missed} missed</ButtonLink>}
        <Button
          variant="secondary"
          onClick={() => {
            if (window.confirm("Clear all saved CEM progress in this browser?")) reset();
          }}
        >
          Reset progress
        </Button>
      </div>
    </div>
  );
}

/** Small per-section coverage bar for the syllabus table. Renders nothing until there is progress. */
export function DomainCoverage({ domainId }: { domainId: string }) {
  const { state } = useProgress();
  const row = domainProgress(state).find((r) => r.domainId === domainId);
  if (!row || row.attempted === 0) return <span className="text-xs text-muted">Not started</span>;
  const pct = percent(row.mastered, row.attempted);
  return (
    <span className="text-xs tabular-nums text-muted">
      {row.attempted}/{row.bank} tried · {pct}% right
    </span>
  );
}
