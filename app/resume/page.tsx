import Container from "@/components/container";
import { PageTransition } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";

export default function ResumePage() {
  return (
    <PageTransition>
      <Container>
        <Reveal when="mount" y={10}>
          Work In Progress
        </Reveal>
      </Container>
    </PageTransition>
  );
}
