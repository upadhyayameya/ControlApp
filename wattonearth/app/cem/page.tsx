import Link from "next/link";
import { DomainCoverage, ProgressSummary } from "@/components/cem/ProgressSummary";
import { ButtonLink, Card, Container, SectionHeading } from "@/components/ui/primitives";
import { domains } from "@/data/cem/domains";
import { cemExam } from "@/data/cem/exam";
import { numericals } from "@/data/cem/numericals";
import { questions } from "@/data/cem/questions";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "CEM Exam Prep",
  description:
    "Free prep for the AEE Certified Energy Manager (CEM®) exam: study notes for all 14 Body of Knowledge sections, a practice question bank, weighted timed mock exams, worked problems and a printable formula sheet.",
  path: "/cem",
});

const modes = [
  {
    href: "/cem/study/policy",
    title: "Study notes",
    body: "Key points, formulas and rules of thumb for each of the 14 sections.",
  },
  {
    href: "/cem/practice",
    title: "Practice questions",
    body: `${questions.length} questions with explanations. Filter by section, or go back over the ones you got wrong.`,
  },
  {
    href: "/cem/mock",
    title: "Mock exam",
    body: "Timed, with questions weighted like the real exam and a score for each section at the end.",
  },
  {
    href: "/cem/problems",
    title: "Worked problems",
    body: `${numericals.length} step-by-step calculations: NPV, kVAR, chiller tons, boiler fuel, leaks, M&V.`,
  },
  {
    href: "/cem/formulas",
    title: "Formula sheet",
    body: "Every formula and conversion on one printable page, ready for your open-book binder.",
  },
];

export default function CemHubPage() {
  return (
    <>
      <Container className="pb-12 pt-16 sm:pt-24">
        <SectionHeading
          as="h1"
          eyebrow="Free · Certified Energy Manager®"
          title="Prepare for the CEM exam"
          lead="Study the AEE Body of Knowledge section by section, practise with explained questions and sit timed mock exams weighted like the real one. Your progress is saved in this browser, and you don't need an account."
        />
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/cem/practice">Start practising</ButtonLink>
          <ButtonLink href="/cem/mock" variant="secondary">
            Take a mock exam
          </ButtonLink>
        </div>
      </Container>

      <Container className="pb-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {modes.map((m) => (
            <li key={m.href}>
              <Link href={m.href} className="group block h-full rounded-2xl border border-line bg-bg-elevated p-5 transition-colors hover:border-fg">
                <h2 className="font-semibold group-hover:text-accent">{m.title} →</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{m.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="pb-16">
        <h2 className="text-2xl font-semibold tracking-tight">Your progress</h2>
        <div className="mt-6">
          <ProgressSummary />
        </div>
      </Container>

      <Container className="pb-16">
        <h2 className="text-2xl font-semibold tracking-tight">The 14 sections and their exam weights</h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">
          Weights are from the {cemExam.source}. HVAC and the building envelope carry the most, at 10–16% of the exam.
        </p>
        <div className="relative mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">CEM Body of Knowledge sections, exam weights and your progress</caption>
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wider text-muted">
                <th scope="col" className="py-2 pr-3 font-medium">#</th>
                <th scope="col" className="py-2 pr-3 font-medium">Section</th>
                <th scope="col" className="py-2 pr-3 font-medium">Weight</th>
                <th scope="col" className="py-2 pr-3 font-medium">Your progress</th>
                <th scope="col" className="py-2 font-medium">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {domains.map((d) => (
                <tr key={d.id} className="border-b border-line align-top">
                  <td className="py-3 pr-3 tabular-nums text-muted">{d.number}</td>
                  <th scope="row" className="py-3 pr-3 font-normal">
                    <Link href={`/cem/study/${d.id}`} className="font-medium hover:text-accent hover:underline">
                      {d.title}
                    </Link>
                  </th>
                  <td className="py-3 pr-3 tabular-nums">
                    {d.weight[0]}–{d.weight[1]}%
                  </td>
                  <td className="py-3 pr-3">
                    <DomainCoverage domainId={d.id} />
                  </td>
                  <td className="py-3 text-right">
                    <Link href={`/cem/practice?domain=${d.id}`} className="text-sm underline underline-offset-4 hover:text-accent">
                      Practise<span className="sr-only"> {d.title}</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>

      <Container>
        <Card>
          <h2 className="text-xl font-semibold tracking-tight">About the exam</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
            {cemExam.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-muted">
            Source:{" "}
            <a href={cemExam.sourceUrl} target="_blank" rel="noopener" className="underline underline-offset-2">
              {cemExam.source}
            </a>
            , checked {cemExam.lastChecked}. Rules and eligibility change, so confirm them with AEE before you apply. CEM® and
            Certified Energy Manager® are registered marks of the Association of Energy Engineers. Watt on Earth is not affiliated
            with or endorsed by AEE. The questions here are original practice material, not AEE exam items.
          </p>
        </Card>
      </Container>
    </>
  );
}
