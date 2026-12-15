import Link from "next/link";
import { NumericalItem } from "@/components/cem/NumericalItem";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { domains } from "@/data/cem/domains";
import { numericals } from "@/data/cem/numericals";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "CEM Worked Problems",
  description:
    "Step-by-step CEM exam calculations: NPV and IRR, power-factor correction, motor and lighting retrofits, chiller tons, boiler efficiency, compressed-air leaks and IPMVP savings.",
  path: "/cem/problems",
});

export default function ProblemsPage() {
  const groups = domains.map((d) => ({ d, items: numericals.filter((n) => n.domain === d.id) })).filter((g) => g.items.length);
  return (
    <Container className="py-12 sm:py-16">
      <SectionHeading
        as="h1"
        eyebrow="CEM prep"
        title="Worked problems"
        lead="The exam rewards fast, accurate arithmetic. Work each problem with your calculator before opening the solution."
      />
      <div className="mt-12 space-y-14">
        {groups.map(({ d, items }) => (
          <section key={d.id} aria-labelledby={`grp-${d.id}`}>
            <h2 id={`grp-${d.id}`} className="text-xl font-semibold tracking-tight">
              <Link href={`/cem/study/${d.id}`} className="hover:text-accent">
                {d.number}. {d.title}
              </Link>
            </h2>
            <div className="mt-5 space-y-4">
              {items.map((n) => (
                <NumericalItem key={n.id} n={n} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}
