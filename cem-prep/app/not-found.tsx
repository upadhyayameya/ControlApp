import { ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <Container className="py-24">
      <SectionHeading as="h1" eyebrow="404" title="Page not found" lead="That page doesn't exist. Head back to the overview." />
      <ButtonLink href="/" className="mt-8">Overview</ButtonLink>
    </Container>
  );
}
