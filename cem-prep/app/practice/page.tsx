import { Suspense } from "react";
import { PracticeFromUrl } from "@/components/cem/PracticeFromUrl";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Practice questions",
  description:
    "Practice questions for the AEE Certified Energy Manager exam, with explanations, filtered by Body of Knowledge section. Track what you got wrong and review it.",
  path: "/practice",
});

export default function PracticePage() {
  return (
    <>
      <Container className="pb-8 pt-12 sm:pt-16">
        <SectionHeading
          as="h1"
          eyebrow="Practice"
          title="Practice questions"
          lead="Answer, check and read why. The option order is shuffled every time, so you learn the concept rather than the letter."
        />
      </Container>
      <Container className="pb-8">
        {/* Filters come from the URL on the client, so the page stays fully static. */}
        <Suspense>
          <PracticeFromUrl />
        </Suspense>
      </Container>
    </>
  );
}
