import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { ProjectCard } from "../components/ProjectCard";
import { UploadDialog } from "../components/UploadDialog";
import { useAuth } from "../lib/useAuth";
import { createProject, subscribeToProjects } from "../lib/projects";
import type { Project } from "../lib/types";

export function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    if (!user) return;
    const unsubscribe = subscribeToProjects(
      user.uid,
      setProjects,
      (error) => {
        console.error("Failed to load projects:", error);
        setLoadError("Couldn't load your projects. Try refreshing the page.");
      },
    );
    return unsubscribe;
  }, [user]);

  const handleCreate = async ({
    name,
    style,
    file,
  }: {
    name: string;
    style: string;
    file: File;
  }) => {
    if (!user) return;
    const projectId = await createProject({ userId: user.uid, name, style, floorPlanFile: file });
    setDialogOpen(false);
    navigate(`/projects/${projectId}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            Welcome{user?.displayName ? `, ${user.displayName}` : ""}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Your floor plans and renders.</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus size={16} aria-hidden="true" />
          New project
        </Button>
      </div>

      {loadError ? (
        <div className="mt-16 flex justify-center">
          <span className="text-sm text-destructive">{loadError}</span>
        </div>
      ) : projects === null ? (
        <div className="mt-16 flex justify-center">
          <span className="text-sm text-muted-foreground">Loading projects…</span>
        </div>
      ) : projects.length === 0 ? (
        <div className="mt-16 flex flex-col items-center rounded-xl border border-dashed border-border py-20 text-center">
          <h2 className="text-lg font-semibold">No projects yet</h2>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Upload your first floor plan to generate a photorealistic render.
          </p>
          <Button onClick={() => setDialogOpen(true)} className="mt-6">
            <Plus size={16} aria-hidden="true" />
            New project
          </Button>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}

      {dialogOpen && <UploadDialog onClose={() => setDialogOpen(false)} onSubmit={handleCreate} />}
    </div>
  );
}
