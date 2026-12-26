import { ViewTransition } from "react";
import type { Metadata } from "next";
import Container from "@/components/container";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects · Avinoor Singh",
};

export default function ProjectsPage() {
  return (
    <ViewTransition
      enter={{ "projects-expand": "projects-enter", default: "none" }}
      exit={{ "projects-collapse": "projects-exit", default: "none" }}
      default="none"
    >
      <Container className="pb-16">
        <div className="pt-4">
          <h1 className="text-[28px] font-bold tracking-[-0.03em] text-foreground sm:text-[32px]">
            Projects
          </h1>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </Container>
    </ViewTransition>
  );
}
