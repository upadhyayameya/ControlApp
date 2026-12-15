import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { NumericalItem } from "@/components/cem/NumericalItem";
import { domains, getDomain } from "@/data/cem/domains";
import { numericals } from "@/data/cem/numericals";
import { questions } from "@/data/cem/questions";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return domains.map((d) => ({ domain: d.id }));
}

export async function generateMetadata({ params }: PageProps<"/cem/study/[domain]">) {
  const d = getDomain((await params).domain);
  if (!d) return {};
  return pageMetadata({
    title: `CEM ${d.number}: ${d.title}`,
    description: `CEM exam study notes for ${d.title} (${d.weight[0]}–${d.weight[1]}% of the exam): ${d.focus}`,
    path: `/cem/study/${d.id}`,
  });
}

export default async function StudyPage({ params }: PageProps<"/cem/study/[domain]">) {
  const d = getDomain((await params).domain);
  if (!d) notFound();
  const i = domains.indexOf(d);
  const prev = domains[i - 1];
  const next = domains[i + 1];
  const qCount = questions.filter((q) => q.domain === d.id).length;
  const problems = numericals.filter((n) => n.domain === d.id);

  return (
    <Container className="py-12 sm:py-16">
      <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Sections" className="hidden lg:block">
          <ol className="sticky top-24 space-y-1 text-sm">
            {domains.map((x) => (
              <li key={x.id}>
                <Link
                  href={`/cem/study/${x.id}`}
                  aria-current={x.id === d.id ? "page" : undefined}
                  className={`block rounded-lg px-3 py-1.5 leading-snug ${x.id === d.id ? "bg-bg-subtle text-fg" : "text-muted hover:text-fg"}`}
                >
                  {x.number}. {x.title}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <article className="min-w-0 max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Section {d.number} of 14 · {d.weight[0]}–{d.weight[1]}% of the exam
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{d.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{d.focus}</p>

          <h2 className="mt-12 text-xl font-semibold tracking-tight">Key points</h2>
          <ul className="mt-4 space-y-3">
            {d.keyPoints.map((k) => (
              <li key={k} className="flex gap-3 leading-relaxed">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{k}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-xl font-semibold tracking-tight">Formulas and rules of thumb</h2>
          <dl className="mt-4 divide-y divide-line rounded-2xl border border-line">
            {d.formulas.map((f) => (
              <div key={f.label} className="grid gap-1 px-5 py-3 sm:grid-cols-[200px_1fr] sm:gap-4">
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="font-mono text-sm leading-relaxed">{f.expr}</dd>
              </div>
            ))}
          </dl>

          {problems.length > 0 && (
            <>
              <h2 className="mt-12 text-xl font-semibold tracking-tight">Worked problems</h2>
              <div className="mt-4 space-y-4">
                {problems.map((n) => (
                  <NumericalItem key={n.id} n={n} />
                ))}
              </div>
            </>
          )}

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <ButtonLink href={`/cem/practice?domain=${d.id}`}>Practise this section ({qCount} questions)</ButtonLink>
          </div>

          <nav aria-label="Previous and next section" className="mt-12 flex justify-between gap-4 border-t border-line pt-6 text-sm">
            {prev ? (
              <Link href={`/cem/study/${prev.id}`} className="hover:text-accent">
                ← {prev.number}. {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={`/cem/study/${next.id}`} className="text-right hover:text-accent">
                {next.number}. {next.title} →
              </Link>
            )}
          </nav>
        </article>
      </div>
    </Container>
  );
}
