import type { Metadata } from "next";
import { BackLink } from "@/components/common/back-link";
import Container from "@/components/common/container";
import { PageTransition } from "@/components/common/page-transition";
import { Reveal } from "@/components/common/reveal";
import { generateMetadata as getMetadata } from "@/config/Meta";
import { homeCollapse } from "@/lib/route-transition";

export const metadata: Metadata = getMetadata("/resume");

export default function ResumePage() {
  return (
    <PageTransition>
      <Container className="pb-16">
        <Reveal when="mount" y={10}>
          <div className="pt-4">
            <div className="flex items-center gap-1">
              <BackLink href="/" label="Back to home" transitionTypes={homeCollapse} />
              <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-[32px]">
                Resume
              </h1>
            </div>
            <p className="mt-6 text-[15px] tracking-[-0.015em] text-muted">
              Work In Progress
            </p>
          </div>
        </Reveal>
      </Container>
    </PageTransition>
  );
}
