import { Practice, type Source } from "@/components/cem/Practice";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { getDomain } from "@/data/cem/domains";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "CEM Practice Questions",
  description:
    "Practice questions for the AEE Certified Energy Manager exam, with explanations, filtered by Body of Knowledge section. Track what you got wrong and review it.",
  path: "/cem/practice",
});

const SOURCES: Source[] = ["all", "unseen", "missed"];

export default async function PracticePage({ searchParams }: PageProps<"/cem/practice">) {
  const sp = await searchParams;
  const domainParam = typeof sp.domain === "string" ? sp.domain : null;
  const sourceParam = typeof sp.source === "string" ? sp.source : "";
  const domain = domainParam && getDomain(domainParam) ? domainParam : null;
  const source = (SOURCES as string[]).includes(sourceParam) ? (sourceParam as Source) : "all";

  return (
    <>
      <Container className="pb-8 pt-12 sm:pt-16">
        <SectionHeading
          as="h1"
          eyebrow="CEM prep"
          title="Practice questions"
          lead="Answer, check and read why. The option order is shuffled every time, so you learn the concept rather than the letter."
        />
      </Container>
      <Container className="pb-8">
        {/* key resets the session when the URL filter changes */}
        <Practice key={`${domain}-${source}`} initialDomain={domain} initialSource={source} />
      </Container>
    </>
  );
}
