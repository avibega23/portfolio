import type { Metadata } from "next";
import Container from "@/components/common/container";
import { PageTransition } from "@/components/common/page-transition";
import { Reveal } from "@/components/common/reveal";
import { ResumeViewer } from "@/components/resume/resume-viewer";
import { generateMetadata as getMetadata } from "@/config/Meta";

export const metadata: Metadata = getMetadata("/resume");

export default function ResumePage() {
  return (
    <PageTransition>
      <Container className="pb-16">
        <Reveal when="mount" y={10} fadeOut={false}>
          <div className="pt-4">
            <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-[32px]">
              Resume
            </h1>
            <ResumeViewer />
          </div>
        </Reveal>
      </Container>
    </PageTransition>
  );
}
