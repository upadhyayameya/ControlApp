import Link from "next/link";
import { Badge } from "@/components/ui/primitives";

export interface BarRow {
  key: string | number;
  label: string;
  href?: string;
  /** 0–100 */
  value: number | null;
  /** Text shown at the end of the row, e.g. "13 questions" or "8 / 11". */
  valueText: string;
  sub?: string;
}

/**
 * Horizontal single-series bars: one accent hue, values as text (never colour
 * alone), optional target tick. Rows below `target` get a labelled status badge.
 */
export function ScoreBars({
  rows,
  max = 100,
  target,
  caption,
}: {
  rows: BarRow[];
  max?: number;
  target?: number;
  caption: string;
}) {
  return (
    <figure>
      <figcaption className="sr-only">{caption}</figcaption>
      {target !== undefined && (
        <p className="mb-3 flex items-center gap-2 text-xs text-muted">
          <span aria-hidden="true" className="inline-block h-3 w-0.5 bg-fg" /> Target {target}%
        </p>
      )}
      <ul className="space-y-4">
        {rows.map((r) => {
          const w = r.value === null ? 0 : Math.max(0, Math.min(100, (r.value / max) * 100));
          const below = target !== undefined && r.value !== null && r.value < target;
          return (
            <li key={r.key} title={`${r.label}: ${r.valueText}`}>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="min-w-0">
                  {r.href ? (
                    <Link href={r.href} className="font-medium hover:text-accent">
                      {r.label}
                    </Link>
                  ) : (
                    <span className="font-medium">{r.label}</span>
                  )}
                  {r.sub && <span className="ml-2 text-muted">{r.sub}</span>}
                </span>
                <span className="flex shrink-0 items-center gap-2 font-mono tabular-nums">
                  {below && <Badge tone="poor">Focus</Badge>}
                  {r.valueText}
                </span>
              </div>
              <div className="relative mt-2 h-2 rounded-full bg-bg-subtle">
                {w > 0 && <div className="h-2 rounded-full bg-accent" style={{ width: `${w}%` }} />}
                {target !== undefined && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 h-4 w-0.5 bg-fg"
                    style={{ left: `${(target / max) * 100}%` }}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
