import { Suspense } from "react";
import Link from "next/link";
import { PracticeApp } from "@/components/cdp/PracticeApp";
import { Container } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "CDP Practice Test",
  description:
    "Free ASHRAE CDP practice test: a timed 100-question mock weighted to the official blueprint, quick quizzes, domain drills and explanations for every answer.",
  path: "/cdp/practice",
});

export default function CdpPracticePage() {
  return (
    <Container className="py-12 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/cdp" className="hover:text-fg">
          CDP Exam Prep
        </Link>{" "}
        / <span aria-current="page">Practice test</span>
      </nav>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">CDP practice test</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
        Original questions written to the ASHRAE CDP exam blueprint, each with an explanation. They are not ASHRAE exam
        questions, but they cover the same tasks at the same weightings.
      </p>
      <div className="mt-12">
        <Suspense fallback={<p className="py-20 text-center text-muted">Loading practice test…</p>}>
          <PracticeApp />
        </Suspense>
      </div>
    </Container>
  );
}
