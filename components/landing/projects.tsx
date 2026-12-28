import { ProjectCard } from "@/components/projects/project-card";
import { ViewAllLink } from "@/components/common/view-all-link";
import { projects } from "@/config/Projects";
import { cn } from "@/lib/utils";

const previewViewAll = true;

export function Projects() {
  const showViewAll = previewViewAll || projects.length > 4;
  const showMobileViewAll = projects.length > 2;

  return (
    <section className="flex w-full flex-col">
      <span className="block pb-4 text-xs font-semibold tracking-tight text-muted">
        PROJECTS
      </span>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className={index >= 2 ? "max-sm:hidden" : undefined}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
      {showViewAll || showMobileViewAll ? (
        <div className={cn(!showViewAll && "sm:hidden")}>
          <ViewAllLink href="/projects" transitionTypes={["projects-expand"]} />
        </div>
      ) : null}
    </section>
  );
}
