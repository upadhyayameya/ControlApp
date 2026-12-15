import type { Numerical } from "@/data/cem/types";

/** A worked problem with the solution hidden behind a native disclosure (works without JS). */
export function NumericalItem({ n }: { n: Numerical }) {
  return (
    <div id={n.id} className="scroll-mt-24 rounded-2xl border border-line bg-bg-elevated p-5 sm:p-6">
      <h3 className="font-semibold">{n.title}</h3>
      <p className="mt-2 leading-relaxed text-muted">{n.problem}</p>
      <details className="group mt-4">
        <summary className="cursor-pointer text-sm font-medium text-accent">
          <span className="group-open:hidden">Try it, then show the solution</span>
          <span className="hidden group-open:inline">Hide the solution</span>
        </summary>
        <ol className="mt-4 list-decimal space-y-2 pl-5 font-mono text-sm leading-relaxed">
          {n.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <p className="mt-4 rounded-xl bg-bg-subtle px-4 py-3 text-sm leading-relaxed">
          <strong>Answer:</strong> {n.answer}
        </p>
      </details>
    </div>
  );
}
