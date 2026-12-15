import Link from "next/link";
import { ScoreBars } from "@/components/cdp/ScoreBars";
import { Badge, ButtonLink, Card, Container, SectionHeading } from "@/components/ui/primitives";
import { allSubdomains, blueprintSource, domains, examFacts, officialLinks } from "@/data/cdp/blueprint";
import { questions } from "@/data/cdp/questions";
import { FULL_EXAM } from "@/lib/cdp/exam";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "ASHRAE CDP Exam Prep",
  description:
    "Free prep for the ASHRAE Certified Decarbonization Professional (CDP) exam: the official blueprint broken down by domain, study notes, an 8-week plan and a 100-question practice test.",
  path: "/cdp",
});

const plan = [
  { week: 1, focus: "Orientation + Domain 1", detail: "Read the Candidate Guidebook and blueprint. Take a 20-question quick quiz as a baseline. Study Decarbonization Drivers." },
  { week: 2, focus: "Domain 2 — Project Planning", detail: "Standard 211 audit levels, IPMVP options, Guideline 14, life-cycle costing, roadmaps." },
  { week: 3, focus: "Domain 3 — Project Development", detail: "EN 15978 modules, EPDs, energy modelling (90.1 Appendix G), IPD and BIM." },
  { week: 4, focus: "Domain 4 — Construction and Renovation", detail: "The heaviest domain (15%). Reuse, low-carbon concrete and steel, refrigerant classes (Standards 15/34), commissioning (Standard 202)." },
  { week: 5, focus: "Domain 5 + start Domain 6", detail: "Envelope metrics, thermal bridging, natural ventilation, then HVAC&R selection and electrification." },
  { week: 6, focus: "Finish Domain 6 + Domain 7", detail: "Controls (Guideline 36, BACnet), lighting, water, IEQ, refrigerant management, RCx and OCx." },
  { week: 7, focus: "Domain 8 + first full mock", detail: "Emission factors, storage, EV charging, demand flexibility, PPAs and RECs. Sit a timed 100-question mock." },
  { week: 8, focus: "Close the gaps", detail: "Drill domains below target, clear your missed-question list, take a second mock. Confirm exam logistics." },
];

const tips = [
  "Pace at 1:30 per question. Flag anything that takes longer than 2 minutes and come back to it.",
  "Answer every question — there is no reason to leave one blank.",
  "Read for the qualifier: MOST, FIRST, BEST, PRIMARILY. Several options are often true, but only one answers the question.",
  "When a question pits carbon savings against health or safety, health, safety and code minimums win.",
  "Think in sequence: reduce loads → electrify → renewables → procurement. Many questions test the order.",
];

export default function CdpPage() {
  return (
    <>
      <Container className="py-20 sm:py-28">
        <SectionHeading
          as="h1"
          eyebrow="ASHRAE CDP exam prep"
          title="Prepare for the Certified Decarbonization Professional exam."
          lead={`A free study portal built on ASHRAE's official blueprint: every domain and task, study notes, an 8-week plan and ${questions.length} practice questions with explanations.`}
        />
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/cdp/practice">Start the practice test</ButtonLink>
          <ButtonLink href="#blueprint" variant="secondary">
            See the blueprint
          </ButtonLink>
        </div>

        <section aria-labelledby="glance" className="mt-20">
          <h2 id="glance" className="text-2xl font-semibold">
            The exam at a glance
          </h2>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {examFacts.map((f) => (
              <div key={f.label} className="border-t border-line pt-4">
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="mt-1 font-medium">{f.value}</dd>
                <dd className="mt-2 text-xs text-muted">
                  {f.verified ? `Source: ${f.source}` : <Badge tone="warn">{f.source}</Badge>}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">
            Eligibility combines education with decarbonization-related work experience (ASHRAE lists several pathways),
            agreement to a code of conduct, and passing the exam. Check the current pathways, fees and renewal
            requirements in the{" "}
            <a href={officialLinks[1].href} className="underline underline-offset-4" target="_blank" rel="noopener">
              CDP Candidate Guidebook
            </a>{" "}
            before you apply. They change, and ASHRAE is the authority.
          </p>
        </section>
      </Container>

      <section id="blueprint" aria-labelledby="bp" className="scroll-mt-20 border-y border-line bg-bg-subtle/50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="The blueprint"
            title={<span id="bp">8 domains, 32 subdomains, 100 questions.</span>}
            lead="Each percentage is also the number of questions on the exam. Spend your time in the same proportion."
          />
          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <ScoreBars
                caption="Exam weighting by domain"
                max={15}
                rows={domains.map((d) => ({
                  key: d.n,
                  label: `${d.n}. ${d.title}`,
                  href: `/cdp/domains/${d.slug}`,
                  value: d.weight,
                  valueText: `${d.weight}%`,
                }))}
              />
              <p className="mt-6 text-xs text-muted">
                Source:{" "}
                <a href={blueprintSource.url} className="underline underline-offset-4" target="_blank" rel="noopener">
                  {blueprintSource.title}
                </a>
                , checked {blueprintSource.lastChecked}.
              </p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {domains.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/cdp/domains/${d.slug}`}
                    className="block h-full rounded-2xl border border-line bg-bg-elevated p-5 transition-colors hover:border-fg"
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-sm text-accent">Domain {d.n}</span>
                      <span className="font-mono text-sm tabular-nums text-muted">{d.weight}%</span>
                    </span>
                    <span className="mt-2 block font-semibold">{d.title}</span>
                    <span className="mt-2 block text-sm text-muted">
                      {d.subdomains.map((s) => s.title).join(" · ")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Container className="py-20 sm:py-28">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">
          <section aria-labelledby="plan">
            <h2 id="plan" className="text-2xl font-semibold">
              An 8-week study plan
            </h2>
            <p className="mt-2 text-muted">About 6–8 hours a week. Time per domain follows its exam weight.</p>
            <ol className="mt-8 space-y-6">
              {plan.map((p) => (
                <li key={p.week} className="flex gap-5">
                  <span className="font-mono text-sm text-accent">W{p.week}</span>
                  <div>
                    <p className="font-medium">{p.focus}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{p.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <div className="space-y-6">
            <Card>
              <h2 className="text-xl font-semibold">Practice test</h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                <li>· Full mock: {FULL_EXAM.questions} questions in {FULL_EXAM.minutes} minutes, drawn to the blueprint</li>
                <li>· 20- or 50-question quick quizzes with instant feedback</li>
                <li>· Drills for any domain, covering all {allSubdomains.length} subdomains</li>
                <li>· Explanations, scores by domain, and a missed-question review</li>
              </ul>
              <ButtonLink href="/cdp/practice" className="mt-6 w-full">
                Start practising
              </ButtonLink>
            </Card>
            <Card>
              <h2 className="text-xl font-semibold">Exam-day tactics</h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                {tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        <section aria-labelledby="official" className="mt-20 border-t border-line pt-12">
          <h2 id="official" className="text-xl font-semibold">
            Official ASHRAE sources
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {officialLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener" className="font-medium underline underline-offset-4 hover:text-accent">
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted">
            Watt on Earth is not affiliated with or endorsed by ASHRAE. ASHRAE and CDP are trademarks of ASHRAE. Our
            practice questions and notes are original study material, not ASHRAE exam content, and do not guarantee any
            exam result.
          </p>
        </section>
      </Container>
    </>
  );
}
