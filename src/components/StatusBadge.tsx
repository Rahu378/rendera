import { clsx } from "clsx";
import { CheckCircle2, CircleAlert, Clock, Loader2 } from "lucide-react";
import type { ProjectStatus } from "../lib/types";

const config: Record<ProjectStatus, { label: string; icon: typeof Clock; className: string }> = {
  pending: { label: "Queued", icon: Clock, className: "bg-muted text-muted-foreground" },
  processing: { label: "Generating", icon: Loader2, className: "bg-amber-50 text-amber-700" },
  complete: { label: "Complete", icon: CheckCircle2, className: "bg-emerald-50 text-emerald-700" },
  failed: { label: "Failed", icon: CircleAlert, className: "bg-red-50 text-destructive" },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const { label, icon: Icon, className } = config[status];
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        className,
      )}
    >
      <Icon size={12} className={status === "processing" ? "animate-spin" : ""} aria-hidden="true" />
      {label}
    </span>
  );
}
