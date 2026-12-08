import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, ButtonLink, Card, Eyebrow } from "@/components/ui/primitives";
import { Container } from "@/components/ui/primitives";
import { blueprintSource, domains, getDomain } from "@/data/cdp/blueprint";
import { questions } from "@/data/cdp/questions";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return domains.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/cdp/domains/[slug]">) {
  const { slug } = await params;
  const d = getDomain(slug);
  if (!d) return {};
  return pageMetadata({
    title: `CDP Domain ${d.n}: ${d.title}`,
    description: `${d.title} (${d.weight}% of the ASHRAE CDP exam): official exam tasks, key concepts, references and practice questions. ${d.summary}`,
    path: `/cdp/domains/${d.slug}`,
  });
}

export default async function CdpDomainPage({ params }: PageProps<"/cdp/domains/[slug]">) {
  const { slug } = await params;
  const d = getDomain(slug);
  if (!d) notFound();
  const idx = domains.findIndex((x) => x.slug === d.slug);
  const prev = domains[idx - 1];
  const next = domains[idx + 1];
  const bankCount = questions.filter((q) => d.subdomains.some((s) => s.id === q.sub)).length;

  return (
    <Container className="py-20 sm:py-28">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/cdp" className="hover:text-fg">
          CDP Exam Prep
        </Link>{" "}
        / <span aria-current="page">Domain {d.n}</span>
      </nav>

      <div className="mt-8 max-w-3xl">
        <Eyebrow>
          Domain {d.n} · {d.weight}% of the exam · {d.weight} questions
        </Eyebrow>
        <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">{d.title}</h1>
        <p className="mt-6 text-xl leading-relaxed text-muted">{d.summary}</p>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-14">
          <section aria-labelledby="tasks">
            <h2 id="tasks" className="text-2xl font-semibold">
              What the exam tests
            </h2>
            <p className="mt-2 text-sm text-muted">
              Subdomains and task statements as worded in the{" "}
              <a href={blueprintSource.url} className="underline underline-offset-4" rel="noopener" target="_blank">
                ASHRAE CDP Exam Blueprint
              </a>
              .
            </p>
            <div className="mt-8 space-y-10">
              {d.subdomains.map((s) => (
                <div key={s.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-3">
                    <h3 className="text-lg font-semibold">
                      <span className="font-mono text-accent">{s.id}</span> {s.title}
                    </h3>
                    <Badge tone="accent">
                      {s.weight}% · {s.weight} {s.weight === 1 ? "question" : "questions"}
                    </Badge>
                  </div>
                  <ol className="mt-4 space-y-3">
                    {s.tasks.map((t, i) => (
                      <li key={t} className="flex gap-4 leading-relaxed">
                        <span className="font-mono text-sm text-muted">{i + 1}.</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="concepts">
            <h2 id="concepts" className="text-2xl font-semibold">
              Key concepts
            </h2>
            <p className="mt-2 text-sm text-muted">Watt on Earth study notes: a starting point, not a substitute for the references.</p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {d.notes.map((n) => (
                <div key={n.term} className="rounded-xl border border-line p-5">
                  <dt className="font-medium">{n.term}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted">{n.detail}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="refs">
            <h2 id="refs" className="text-2xl font-semibold">
              Read next
            </h2>
            <ul className="mt-6 space-y-3">
              {d.references.map((r) => (
                <li key={r} className="flex gap-3 leading-relaxed">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {r}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">
              ASHRAE publishes its own CDP reference list in the Candidate Guidebook. Check it for the editions it cites.
            </p>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Card>
            <h2 className="text-sm font-medium uppercase tracking-[0.15em] text-muted">Practice this domain</h2>
            <p className="mt-3 text-lg font-medium">{bankCount} questions with explanations</p>
            <ButtonLink href={`/cdp/practice?domain=${d.slug}`} className="mt-6 w-full">
              Drill Domain {d.n}
            </ButtonLink>
            <ButtonLink href="/cdp/practice" variant="secondary" className="mt-3 w-full">
              Full mock exam
            </ButtonLink>
          </Card>
          <Card>
            <h2 className="text-sm font-medium uppercase tracking-[0.15em] text-muted">All domains</h2>
            <ol className="mt-4 space-y-2 text-sm">
              {domains.map((x) => (
                <li key={x.slug}>
                  <Link
                    href={`/cdp/domains/${x.slug}`}
                    aria-current={x.slug === d.slug ? "page" : undefined}
                    className={`flex justify-between gap-3 hover:text-fg ${x.slug === d.slug ? "font-medium text-fg" : "text-muted"}`}
                  >
                    <span>
                      {x.n}. {x.title}
                    </span>
                    <span className="font-mono tabular-nums">{x.weight}%</span>
                  </Link>
                </li>
              ))}
            </ol>
          </Card>
        </aside>
      </div>

      <nav aria-label="Domain navigation" className="mt-24 flex flex-wrap justify-between gap-4 border-t border-line pt-10">
        {prev ? (
          <Link href={`/cdp/domains/${prev.slug}`} className="group">
            <span className="text-sm text-muted">← Domain {prev.n}</span>
            <span className="mt-1 block font-medium group-hover:text-accent">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/cdp/domains/${next.slug}`} className="group text-right">
            <span className="text-sm text-muted">Domain {next.n} →</span>
            <span className="mt-1 block font-medium group-hover:text-accent">{next.title}</span>
          </Link>
        ) : (
          <Link href="/cdp/practice" className="group text-right">
            <span className="text-sm text-muted">Ready? →</span>
            <span className="mt-1 block font-medium group-hover:text-accent">Take the full mock exam</span>
          </Link>
        )}
      </nav>
    </Container>
  );
}
