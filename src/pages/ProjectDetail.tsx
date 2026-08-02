import { ArrowLeft, ImageOff } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { StatusBadge } from "../components/StatusBadge";
import { useAuth } from "../lib/useAuth";
import { subscribeToProject } from "../lib/projects";
import type { Project } from "../lib/types";

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [project, setProject] = useState<Project | null | undefined>(undefined);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const unsubscribe = subscribeToProject(id, setProject, (error) => {
      console.error(`Failed to load project ${id}:`, error);
      setLoadError("Couldn't load this project. Try refreshing the page.");
    });
    return unsubscribe;
  }, [id]);

  if (loadError) {
    return (
      <div className="flex min-h-[60svh] items-center justify-center">
        <span className="text-sm text-destructive">{loadError}</span>
      </div>
    );
  }

  if (project === undefined) {
    return (
      <div className="flex min-h-[60svh] items-center justify-center">
        <span className="text-sm text-muted-foreground">Loading…</span>
      </div>
    );
  }

  if (project === null || (user && project.ownerId !== user.uid)) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to dashboard
      </Link>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">{project.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{project.style}</p>
        </div>
        <StatusBadge status={project.status} />
      </div>

      {project.status === "failed" && project.errorMessage && (
        <div className="mt-6 rounded-lg border border-destructive/20 bg-red-50 px-4 py-3 text-sm text-destructive">
          Generation failed: {project.errorMessage}
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <figure className="overflow-hidden rounded-xl border border-border">
          <figcaption className="border-b border-border bg-muted px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Floor plan
          </figcaption>
          <img
            src={project.floorPlanUrl}
            alt={`Floor plan for ${project.name}`}
            className="w-full object-contain"
          />
        </figure>

        <figure className="overflow-hidden rounded-xl border border-border">
          <figcaption className="border-b border-border bg-muted px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            3D render
          </figcaption>
          {project.renderUrl ? (
            <img
              src={project.renderUrl}
              alt={`Generated 3D render of ${project.name}`}
              className="w-full object-contain"
            />
          ) : (
            <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 text-muted-foreground">
              <ImageOff size={28} aria-hidden="true" />
              <span className="text-sm">
                {project.status === "failed" ? "Generation failed" : "Render in progress…"}
              </span>
            </div>
          )}
        </figure>
      </div>
    </div>
  );
}
