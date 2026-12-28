import { ViewTransition } from "react";
import type { Metadata } from "next";
import Container from "@/components/container";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/projects";
import { routeRiseEnter, routeRiseExit } from "@/lib/route-transition";
import { shareMetadata, siteDescription } from "@/lib/share";

export const metadata: Metadata = shareMetadata({
  title: "Projects · Avinoor Singh",
  description: siteDescription,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <ViewTransition
      enter={routeRiseEnter}
      exit={routeRiseExit}
      default="none"
    >
      <Container className="pb-16">
        <Reveal when="mount" y={10}>
          <div className="pt-4">
            <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-[32px]">
              Projects
            </h1>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </ViewTransition>
  );
}
