import { MockExam } from "@/components/cem/MockExam";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "CEM Mock Exam",
  description:
    "Timed mock exams for the AEE Certified Energy Manager exam, with questions weighted by the official Body of Knowledge percentages and a score for each section.",
  path: "/cem/mock",
});

export default function MockPage() {
  return (
    <>
      <Container className="pb-8 pt-12 sm:pt-16">
        <SectionHeading
          as="h1"
          eyebrow="CEM prep"
          title="Mock exam"
          lead="Sit it like the real thing: keep your calculator and binder at hand, answer every question, and come back to the ones you flagged before you submit."
        />
      </Container>
      <Container className="pb-8">
        <MockExam />
      </Container>
    </>
  );
}
