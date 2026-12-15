import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Badge, ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";
import { pillars, servicesFor } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Energy audits, tariff and HVAC optimisation, solar advice, GHG inventories, monthly monitoring, an energy & carbon portal, and CCTS, CBAM, BRSR and ECBC support for Indian facilities.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="hero-glow relative overflow-hidden">
        <Container className="relative py-20 sm:py-28">
          <SectionHeading
            as="h1"
            eyebrow="Services"
            title="Fixed scopes. Clear deliverables. Results you can verify."
            lead="Every engagement starts from your own data and ends with numbers you can act on — in kWh, ₹ and tCO₂e."
          />
          <nav aria-label="Service groups" className="mt-10 flex flex-wrap gap-2">
            {pillars.map((p) => (
              <a
                key={p.key}
                href={`#${p.key}`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 text-sm font-medium hover:border-fg"
              >
                <Icon name={p.icon} className="h-4 w-4 text-accent" />
                {p.title}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      <Container className="space-y-24 pb-8">
        {pillars.map((p) => (
          <section key={p.key} id={p.key} aria-labelledby={`${p.key}-h`} className="scroll-mt-24">
            <div className="grid gap-6 border-t border-line pt-10 lg:grid-cols-[1fr_2.4fr]">
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-fg text-bg">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <h2 id={`${p.key}-h`} className="mt-5 text-3xl font-semibold tracking-tight">
                  {p.title}
                </h2>
                <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
              </div>
              <ul className="grid gap-5 sm:grid-cols-2">
                {servicesFor(p.key).map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={s.slug === "energy-carbon-portal" ? "/portal" : `/services/${s.slug}`}
                      className="group flex h-full flex-col rounded-2xl border border-line bg-bg-elevated p-7 transition-[border-color,box-shadow] hover:border-fg hover:shadow-[0_20px_50px_-25px_rgba(0,0,0,0.3)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                          <Icon name={s.icon} className="h-5 w-5" />
                        </span>
                        {s.slug === "energy-carbon-portal" && <Badge tone="accent">Early access</Badge>}
                      </div>
                      <h3 className="mt-5 text-xl font-semibold tracking-tight group-hover:text-accent">{s.name}</h3>
                      <p className="mt-2 font-medium">{s.outcome}</p>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{s.tagline}</p>
                      {s.relatedRegimes.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {s.relatedRegimes.map((r) => (
                            <Badge key={r}>{r}</Badge>
                          ))}
                        </div>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </Container>

      <Container className="py-20">
        <div className="flex flex-col items-start gap-6 rounded-3xl border border-line bg-bg-subtle p-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Not sure where to start?</h2>
            <p className="mt-2 text-muted">Run the free Check — it tells you which of these matters most for your facility.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/check">Run the free Check</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Talk to us
            </ButtonLink>
          </div>
        </div>
      </Container>
    </>
  );
}
