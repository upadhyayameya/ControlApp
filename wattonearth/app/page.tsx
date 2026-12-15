import Link from "next/link";
import { Countdown } from "@/components/site/Countdown";
import { NewsCard } from "@/components/news/NewsCard";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { PortalPreview } from "@/components/portal/PortalPreview";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { principles, sectors } from "@/data/sectors";
import { getService, pillars, servicesFor } from "@/data/services";
import { getVisiblePosts } from "@/lib/news";
import { nextConfirmedMilestone, trackerHref } from "@/lib/regulations";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

// Re-evaluate the countdown target hourly so a passed milestone rolls over.
export const revalidate = 3600;

export const metadata = pageMetadata({
  title: "Energy & carbon advisory for Indian buildings and industry",
  description: site.description,
  path: "/",
});

const steps = [
  {
    title: "Upload",
    body: "Share 12 months of electricity bills, fuel records and, if you have them, meter or BMS exports.",
  },
  {
    title: "Analyse",
    body: "We benchmark your facility, find anomalies in the data and quantify where energy, money and emissions are going.",
  },
  {
    title: "Act",
    body: "You get a ranked list of measures with savings in ₹ and kWh, simple payback and the regulatory context that matters to you.",
  },
  {
    title: "Verify",
    body: "We track results against a normalised baseline every month, so savings are measured — and your emissions data is ready to report.",
  },
];

export default function HomePage() {
  const milestone = nextConfirmedMilestone("CCTS");
  const latest = getVisiblePosts().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="hero-glow relative overflow-hidden">
        <Container className="relative grid items-center gap-14 pb-20 pt-14 sm:pt-20 grid-cols-1 lg:grid-cols-[1.15fr_1fr] [&>*]:min-w-0 lg:pb-28 lg:pt-24">
          <div>
            <Eyebrow>Energy &amp; carbon advisory · India</Eyebrow>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
              Measure.
              <br />
              Reduce.
              <br />
              <span className="text-accent">Verify.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              We help Indian hotels, commercial buildings and manufacturers cut energy costs and emissions — and get
              ready for{" "}
              <Link href={trackerHref("CCTS")} className="text-fg underline underline-offset-4">CCTS</Link>,{" "}
              <Link href={trackerHref("CBAM")} className="text-fg underline underline-offset-4">CBAM</Link>,{" "}
              <Link href={trackerHref("BRSR")} className="text-fg underline underline-offset-4">BRSR</Link> and{" "}
              <Link href={trackerHref("ECBC")} className="text-fg underline underline-offset-4">ECBC</Link>.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/check">Run the free Energy &amp; Carbon Check</ButtonLink>
              <ButtonLink href="/portal" variant="secondary">
                See the portal
              </ButtonLink>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {["Energy audits", "Carbon accounting", "Monthly monitoring", "Compliance data"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <PortalPreview className="relative lg:rotate-[0.6deg]" />
          </div>
        </Container>
      </section>

      {/* Principles */}
      <section aria-label="How we work" className="border-y border-line bg-bg-subtle">
        <Container className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <div key={p.title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Icon name={p.icon} className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-semibold">{p.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      {/* Services by pillar */}
      <section aria-labelledby="pillars-heading">
        <Container className="py-24 sm:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="What we do"
              title={<span id="pillars-heading">From your bills to verified, reportable results</span>}
              lead="Engineering-grade analysis, priced so that the savings pay for the work."
            />
            <Link href="/services" className="text-sm font-medium underline underline-offset-4">
              All services →
            </Link>
          </div>
          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <div key={p.key} className="flex flex-col rounded-2xl border border-line bg-bg-elevated p-7 transition-shadow hover:shadow-[0_20px_50px_-25px_rgba(0,0,0,0.3)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-fg text-bg">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-2xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm">
                  {servicesFor(p.key).map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="group flex items-center gap-2.5">
                        <Icon name={s.icon} className="h-4 w-4 shrink-0 text-accent" />
                        <span className="underline-offset-4 group-hover:underline">{s.shortName}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Portal */}
      <section aria-labelledby="portal-heading" className="bg-fg text-bg">
        <Container className="grid items-center gap-14 py-24 sm:py-28 grid-cols-1 lg:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] opacity-70">Energy &amp; Carbon Portal · early access</p>
            <h2 id="portal-heading" className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Every site, every month, one screen.
            </h2>
            <p className="mt-5 max-w-xl text-lg opacity-80">
              Upload bills or connect meters and your BMS. The portal tracks energy, cost and Scope 1 &amp; 2 emissions
              against your baseline, flags anomalies and keeps your reporting data ready — with an engineer who reviews
              it with you.
            </p>
            <Link
              href="/portal"
              className="mt-10 inline-flex rounded-full bg-bg px-6 py-3 text-sm font-medium text-fg transition-opacity hover:opacity-90"
            >
              Join early access
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: "chart" as const, t: "Benchmarks", b: "EPI and cost per site against your baseline and similar facilities." },
              { icon: "bolt" as const, t: "Alerts", b: "Unusual months, demand spikes and billing anomalies flagged early." },
              { icon: "co2" as const, t: "Emissions", b: "Scope 1 & 2 by fuel, with every emission factor sourced." },
              { icon: "person" as const, t: "Engineer review", b: "A quarterly call that turns the numbers into a short action list." },
            ].map((f) => (
              <li key={f.t} className="rounded-2xl border border-bg/15 bg-bg/5 p-6">
                <Icon name={f.icon} className="h-6 w-6 opacity-90" />
                <h3 className="mt-4 text-lg font-semibold">{f.t}</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-75">{f.b}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Sectors */}
      <section aria-labelledby="sectors-heading">
        <Container className="py-24 sm:py-32">
          <SectionHeading
            eyebrow="Who we work with"
            title={<span id="sectors-heading">Built for how Indian facilities actually use energy</span>}
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {sectors.map((sec) => (
              <div key={sec.key} className="flex flex-col rounded-2xl border border-line p-6">
                <Icon name={sec.icon} className="h-7 w-7 text-accent" />
                <h3 className="mt-5 text-lg font-semibold">{sec.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{sec.need}</p>
                <ul className="mt-5 space-y-1.5 text-sm">
                  {sec.services.map((slug) => {
                    const sv = getService(slug);
                    return sv ? (
                      <li key={slug}>
                        <Link href={`/services/${slug}`} className="underline-offset-4 hover:underline">
                          {sv.shortName} →
                        </Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CCTS countdown */}
      <section aria-labelledby="ccts-heading" className="border-y border-line bg-bg-subtle">
        <Container className="flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <Eyebrow>Carbon Credit Trading Scheme</Eyebrow>
            <h2 id="ccts-heading" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              {milestone ? milestone.milestone : "Key CCTS dates are being confirmed"}
            </h2>
            <p className="mt-3 text-muted">
              {milestone ? (
                <>
                  {new Date(`${milestone.date}T00:00:00+05:30`).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "Asia/Kolkata",
                  })}{" "}
                  · Applies to: {milestone.appliesTo}.{" "}
                  <a href={milestone.officialSourceUrl} className="underline underline-offset-4" rel="noopener" target="_blank">
                    Official source
                  </a>
                </>
              ) : (
                <>We only show a countdown once a date is confirmed in an official notification.</>
              )}
            </p>
          </div>
          <div className="flex flex-col items-start gap-5">
            {milestone ? <Countdown date={milestone.date} /> : null}
            <Link href={trackerHref("CCTS")} className="text-sm font-medium underline underline-offset-4">
              See every milestone in the Regulation Tracker →
            </Link>
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-heading" className="bg-bg-subtle">
        <Container className="py-24 sm:py-32">
          <SectionHeading eyebrow="How it works" title={<span id="how-heading">Upload → Analyse → Act → Verify</span>} />
          <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="font-mono text-sm text-accent">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Check CTA */}
      <section aria-labelledby="check-heading">
        <Container className="py-24 sm:py-32">
          <div className="rounded-3xl bg-fg px-8 py-14 text-bg sm:px-14 sm:py-20">
            <p className="text-xs font-medium uppercase tracking-[0.2em] opacity-70">Free · 5 minutes · runs in your browser</p>
            <h2 id="check-heading" className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
              How does your facility compare?
            </h2>
            <p className="mt-5 max-w-xl text-lg opacity-80">
              Enter 12 months of electricity use and get your EPI, a benchmark band, an estimated savings range in ₹,
              your Scope 1 &amp; 2 emissions and the regulations likely to apply to you.
            </p>
            <Link
              href="/check"
              className="mt-10 inline-flex rounded-full bg-bg px-6 py-3 text-sm font-medium text-fg transition-opacity hover:opacity-90"
            >
              Start the Energy &amp; Carbon Check
            </Link>
          </div>
        </Container>
      </section>

      {/* Latest news */}
      <section aria-labelledby="news-heading">
        <Container className="pb-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="News" title={<span id="news-heading">What changed this week</span>} />
            <Link href="/news" className="text-sm font-medium underline underline-offset-4">
              All news →
            </Link>
          </div>
          {latest.length > 0 ? (
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {latest.map((p) => (
                <NewsCard key={p.slug} post={p} />
              ))}
            </div>
          ) : (
            <p className="mt-10 text-muted">Our first briefings are on the way. Subscribe below to get them.</p>
          )}
        </Container>
      </section>

      {/* Newsletter */}
      <section aria-labelledby="newsletter-heading" className="border-t border-line">
        <Container className="grid gap-10 py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 id="newsletter-heading" className="text-3xl font-semibold tracking-tight">
              One email a week. Only what matters.
            </h2>
            <p className="mt-3 text-muted">
              A short briefing on Indian energy prices, carbon markets and compliance — with a line on what each item
              means for hotels, commercial buildings, manufacturers and exporters.
            </p>
          </div>
          <NewsletterForm context="home" />
        </Container>
      </section>
    </>
  );
}
