import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/config/Projects";

export function ProjectList() {
  return (
    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
