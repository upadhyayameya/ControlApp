import Link from "next/link";
import { PortalAccessForm } from "@/components/forms/PortalAccessForm";
import { PortalPreview } from "@/components/portal/PortalPreview";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import type { IconName } from "@/lib/types";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Energy & Carbon Portal",
  description:
    "One place for your facilities' energy, cost and Scope 1 & 2 emissions: monthly dashboards, benchmarks, anomaly alerts and reporting-ready data. Now taking early-access sites.",
  path: "/portal",
});

const features: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "chart",
    title: "Energy, cost and EPI",
    body: "Monthly kWh, ₹ and Energy Performance Index for every site and meter, against your own baseline.",
  },
  {
    icon: "co2",
    title: "Scope 1 & 2 emissions",
    body: "Grid electricity, diesel, LPG and PNG converted to tCO₂e with emission factors that are listed and sourced.",
  },
  {
    icon: "bolt",
    title: "Alerts that matter",
    body: "Unusual consumption, demand spikes, power-factor penalties and billing anomalies flagged as soon as data arrives.",
  },
  {
    icon: "building",
    title: "Portfolio view",
    body: "Compare hotels, offices or plants side by side, normalised for size, climate zone and production.",
  },
  {
    icon: "shield",
    title: "Reporting-ready",
    body: "Exports for management reviews, BRSR disclosures and customer questionnaires, with the method documented.",
  },
  {
    icon: "person",
    title: "An engineer, not just software",
    body: "Every quarter an energy engineer reviews the numbers with you and turns them into a short list of actions.",
  },
];

const steps = [
  { title: "Tell us about your sites", body: "Sector, location, floor area or production, and the data you already have." },
  { title: "We set up your baseline", body: "Upload 12–24 months of bills, or connect meter and BMS exports. We build and check the baseline." },
  { title: "Track every month", body: "New data updates your dashboards and alerts. Quarterly reviews keep the actions moving." },
];

export default function PortalPage() {
  return (
    <>
      <section className="hero-glow relative overflow-hidden">
        <Container className="relative grid items-center gap-14 pb-20 pt-16 sm:pt-24 grid-cols-1 lg:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
          <div>
            <Eyebrow>Energy &amp; Carbon Portal · early access</Eyebrow>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
              Your energy and carbon, measured every month.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              One place for every site&apos;s energy, cost and emissions — benchmarked, checked for anomalies and ready
              for reporting. We are onboarding a small number of early-access sites now.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="#early-access">Request early access</ButtonLink>
              <ButtonLink href="/check" variant="secondary">
                Try the free Check first
              </ButtonLink>
            </div>
          </div>
          <PortalPreview />
        </Container>
      </section>

      <section aria-labelledby="features-heading" className="border-t border-line">
        <Container className="py-24 sm:py-28">
          <SectionHeading
            eyebrow="What it does"
            title={<span id="features-heading">From bills on a shared drive to decisions every month</span>}
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="bg-bg p-8">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon name={f.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="steps-heading" className="bg-bg-subtle">
        <Container className="py-24 sm:py-28">
          <SectionHeading eyebrow="How it works" title={<span id="steps-heading">Live in three steps</span>} />
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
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

      <section id="early-access" aria-labelledby="access-heading" className="scroll-mt-20">
        <Container className="grid gap-12 py-24 sm:py-28 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading
              eyebrow="Early access"
              title={<span id="access-heading">Bring your sites onto the portal</span>}
              lead="Early-access sites help shape the portal and get set-up support from our engineers. Pricing is a monthly subscription, sized to the number of sites and meters, and agreed before you start."
            />
            <p className="mt-8 text-sm text-muted">
              Prefer to talk first?{" "}
              <Link href="/contact?service=energy-carbon-portal" className="underline underline-offset-4">
                Send us a message
              </Link>
              .
            </p>
          </div>
          <PortalAccessForm />
        </Container>
      </section>
    </>
  );
}
