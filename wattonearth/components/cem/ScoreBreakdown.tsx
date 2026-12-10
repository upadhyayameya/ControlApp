import Link from "next/link";
import { domains } from "@/data/cem/domains";
import { percent, type Score } from "@/lib/cem/quiz";

/** Per-section results table, in Body of Knowledge order, with links to the study notes. */
export function ScoreBreakdown({ score, className = "" }: { score: Score; className?: string }) {
  const rows = domains.filter((d) => score.byDomain[d.id]);
  return (
    <div className={`relative overflow-x-auto ${className}`}>
      <table className="w-full min-w-[480px] text-left text-sm">
        <caption className="sr-only">Score by section</caption>
        <thead>
          <tr className="border-b border-line text-xs uppercase tracking-wider text-muted">
            <th scope="col" className="py-2 pr-3 font-medium">Section</th>
            <th scope="col" className="py-2 pr-3 text-right font-medium">Correct</th>
            <th scope="col" className="w-1/3 py-2 font-medium">
              <span className="sr-only">Bar</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((d) => {
            const s = score.byDomain[d.id];
            const pct = percent(s.correct, s.total);
            return (
              <tr key={d.id} className="border-b border-line">
                <th scope="row" className="py-2.5 pr-3 font-normal">
                  <Link href={`/cem/study/${d.id}`} className="hover:text-accent hover:underline">
                    {d.number}. {d.title}
                  </Link>
                </th>
                <td className="py-2.5 pr-3 text-right tabular-nums">
                  {s.correct}/{s.total} <span className="text-muted">({pct}%)</span>
                </td>
                <td className="py-2.5">
                  <div className="h-2 overflow-hidden rounded-full bg-bg-subtle" aria-hidden="true">
                    <div className={`h-full ${pct >= 70 ? "bg-good" : pct >= 50 ? "bg-typical" : "bg-poor"}`} style={{ width: `${pct}%` }} />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
