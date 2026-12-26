import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";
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
        <div
          className={cn(
            "mt-6 flex justify-center",
            !showViewAll && "sm:hidden",
          )}
        >
          <Link
            href="/projects"
            transitionTypes={["projects-expand"]}
            className="group inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium tracking-[-0.015em] text-muted transition-colors duration-200 hover:bg-secondary hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
          >
            View all
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.6}
              stroke="currentColor"
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 12h15m0 0-5.25-5.25M19.5 12l-5.25 5.25"
              />
            </svg>
          </Link>
        </div>
      ) : null}
    </section>
  );
}
