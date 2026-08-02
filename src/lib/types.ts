export type ProjectStatus = "pending" | "processing" | "complete" | "failed";

export interface Project {
  id: string;
  ownerId: string;
  name: string;
  status: ProjectStatus;
  floorPlanUrl: string;
  floorPlanPath: string;
  renderUrl: string | null;
  renderPath: string | null;
  style: string;
  errorMessage: string | null;
  createdAt: number;
  updatedAt: number;
}

export const RENDER_STYLES = [
  "Modern minimalist",
  "Scandinavian",
  "Industrial loft",
  "Mid-century modern",
  "Coastal contemporary",
] as const;
