import { ViewTransition } from "react";
import type { Metadata } from "next";
import Container from "@/components/common/container";
import { Reveal } from "@/components/common/reveal";
import { ProjectList } from "@/components/projects/project-list";
import { generateMetadata as getMetadata } from "@/config/Meta";
import { routeRiseEnter, routeRiseExit } from "@/lib/route-transition";

export const metadata: Metadata = getMetadata("/projects");

export default function ProjectsPage() {
  return (
    <ViewTransition
      enter={routeRiseEnter}
      exit={routeRiseExit}
      default="none"
    >
      <Container className="pb-16">
        <Reveal when="mount" y={10} fadeOut={false}>
          <div className="pt-4">
            <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-[32px]">
              Projects
            </h1>
            <ProjectList />
          </div>
        </Reveal>
      </Container>
    </ViewTransition>
  );
}
