import { Badge } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { sampleHotelInput, SAMPLE_LABEL } from "@/data/sample";
import { runCheck } from "@/lib/check/calc";
import { formatInr, formatKwh, formatMonth, formatNumber, formatTco2e } from "@/lib/format";
import type { MonthlyReading } from "@/lib/types";

/**
 * Illustrative preview of the Energy & Carbon Portal. Every number is computed
 * from the fictional sample hotel (the same data as the Check's sample report)
 * with the same calculations the Check uses — nothing here is a real client.
 */
const SAMPLE_MONTHS: MonthlyReading[] = [
  ["2024-04", 418000, 4598000],
  ["2024-05", 462000, 5082000],
  ["2024-06", 431000, 4741000],
  ["2024-07", 396000, 4356000],
  ["2024-08", 389000, 4279000],
  ["2024-09", 402000, 4422000],
  ["2024-10", 414000, 4554000],
  ["2024-11", 381000, 4191000],
  ["2024-12", 372000, 4092000],
  ["2025-01", 356000, 3916000],
  ["2025-02", 361000, 5415000],
  ["2025-03", 598000, 6578000],
].map(([month, kwh, amountInr]) => ({ month: String(month), kwh: Number(kwh), amountInr: Number(amountInr) }));

const bandText = { good: "Good", typical: "Typical", poor: "Poor" } as const;

export function PortalPreview({ className = "" }: { className?: string }) {
  const r = runCheck({ ...sampleHotelInput, months: SAMPLE_MONTHS });
  const max = Math.max(...SAMPLE_MONTHS.map((m) => m.kwh));
  const sorted = [...SAMPLE_MONTHS.map((m) => m.kwh)].sort((a, b) => a - b);
  const median = (sorted[5] + sorted[6]) / 2;
  const flagged = new Set(r.monthFlags.map((f) => f.month));
  const alert = r.monthFlags.find((f) => !f.reason.includes("rate")) ?? r.monthFlags[0];

  const W = 300;
  const H = 120;
  const gap = 6;
  const bw = (W - gap * 11) / 12;
  const y = (v: number) => H - (v / max) * (H - 8);

  return (
    <figure
      className={`min-w-0 overflow-hidden rounded-2xl border border-line bg-bg-elevated text-left shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)] ${className}`}
    >
      {/* Window bar */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        <span className="min-w-0 truncate text-xs font-medium text-muted">Energy &amp; Carbon Portal · Sample hotel, Mumbai</span>
        <Badge>Illustrative</Badge>
      </div>

      <div className="space-y-5 p-5">
        {/* KPIs */}
        <dl className="grid grid-cols-3 gap-3">
          {[
            { k: "Grid energy", v: formatKwh(r.annualGridKwh), s: "last 12 months" },
            { k: "Spend", v: r.annualBillInr !== null ? formatInr(r.annualBillInr) : "—", s: "from bills" },
            { k: "Emissions", v: formatTco2e(r.emissions.total), s: "Scope 1 + 2" },
          ].map((x) => (
            <div key={x.k} className="rounded-xl bg-bg-subtle p-3">
              <dt className="text-[11px] text-muted">{x.k}</dt>
              <dd className="mt-1 text-sm font-semibold tabular-nums sm:text-base">{x.v}</dd>
              <dd className="text-[10px] text-muted">{x.s}</dd>
            </div>
          ))}
        </dl>

        {/* Monthly chart */}
        <div>
          <div className="flex items-baseline justify-between text-xs">
            <span className="font-medium">Monthly electricity, kWh</span>
            <span className="flex items-center gap-1.5 text-muted">
              <span aria-hidden="true" className="inline-block w-4 border-t border-dashed border-muted" />
              typical month
            </span>
          </div>
          <svg viewBox={`0 0 ${W} ${H + 16}`} className="mt-2 w-full" role="img" aria-label="Illustrative monthly electricity use for a sample hotel, with one unusual month highlighted.">
            {SAMPLE_MONTHS.map((m, i) => {
              const x = i * (bw + gap);
              const hot = flagged.has(m.month) && !r.monthFlags.find((f) => f.month === m.month)?.reason.includes("rate");
              return (
                <g key={m.month}>
                  <rect
                    x={x}
                    y={y(m.kwh)}
                    width={bw}
                    height={H - y(m.kwh)}
                    rx={3}
                    fill={hot ? "var(--typical)" : "var(--accent)"}
                    opacity={hot ? 1 : 0.75}
                  />
                  <text x={x + bw / 2} y={H + 12} textAnchor="middle" fontSize="8" fill="var(--muted)">
                    {formatMonth(m.month, true).slice(0, 1)}
                  </text>
                </g>
              );
            })}
            <line x1={0} x2={W} y1={y(median)} y2={y(median)} stroke="var(--muted)" strokeDasharray="4 3" strokeWidth={1} />
          </svg>
        </div>

        {/* EPI + alert */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-line p-3">
            <p className="text-[11px] text-muted">Energy Performance Index</p>
            <p className="mt-1 flex items-center gap-2 text-sm">
              <span className="font-semibold tabular-nums">{formatNumber(r.metricValue)}</span>
              <span className="text-muted">kWh/m²/yr</span>
              {r.band && <Badge tone={r.band}>{bandText[r.band]}</Badge>}
            </p>
          </div>
          {alert && (
            <div className="flex gap-2.5 rounded-xl border border-line p-3">
              <Icon name="bolt" className="mt-0.5 h-4 w-4 shrink-0 text-typical" />
              <p className="text-[11px] leading-snug text-muted">
                <span className="font-medium text-fg">Alert · </span>
                {alert.reason.split(" — ")[0]}
              </p>
            </div>
          )}
        </div>
      </div>
      <figcaption className="border-t border-line px-5 py-2.5 text-[10px] text-muted">{SAMPLE_LABEL}. Fictional data.</figcaption>
    </figure>
  );
}
