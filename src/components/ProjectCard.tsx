import { Link } from "react-router-dom";
import type { Project } from "../lib/types";
import { StatusBadge } from "./StatusBadge";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="group block overflow-hidden rounded-xl border border-border transition-shadow duration-200 hover:shadow-md"
    >
      <div className="relative aspect-[4/3] w-full bg-muted">
        <img
          src={project.renderUrl ?? project.floorPlanUrl}
          alt={project.renderUrl ? `Render of ${project.name}` : `Floor plan for ${project.name}`}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute left-3 top-3">
          <StatusBadge status={project.status} />
        </div>
      </div>
      <div className="p-4">
        <h3 className="truncate text-sm font-semibold text-foreground group-hover:text-accent">
          {project.name}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">{project.style}</p>
      </div>
    </Link>
  );
}
