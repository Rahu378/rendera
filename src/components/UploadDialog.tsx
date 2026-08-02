import { FileImage, Upload, X } from "lucide-react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "./Button";
import { FormField } from "./AuthCard";
import { RENDER_STYLES } from "../lib/types";

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/webp"];

export function UploadDialog({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (data: { name: string; style: string; file: File }) => Promise<void>;
}) {
  const [name, setName] = useState("");
  const [style, setStyle] = useState<string>(RENDER_STYLES[0]);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    if (!ACCEPTED_TYPES.includes(selected.type)) {
      setError("Upload a PNG, JPG, or WebP image.");
      return;
    }
    if (selected.size > MAX_FILE_BYTES) {
      setError("File must be under 10MB.");
      return;
    }
    setError(null);
    setFile(selected);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Choose a floor plan image to upload.");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({ name: name.trim() || "Untitled project", style, file });
    } catch {
      setError("Upload failed. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-2xl bg-background p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between">
          <h2 id="upload-dialog-title" className="font-display text-2xl font-semibold">
            New project
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-muted"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <FormField
            label="Project name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Lakeview apartment"
          />

          <div>
            <label htmlFor="style" className="mb-1.5 block text-sm font-medium text-foreground">
              Render style
            </label>
            <select
              id="style"
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full cursor-pointer rounded-lg border border-border px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
            >
              {RENDER_STYLES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-medium text-foreground">Floor plan image</span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-border px-4 py-8 text-center transition-colors duration-150 hover:border-primary"
            >
              {file ? (
                <>
                  <FileImage className="text-accent" size={28} aria-hidden="true" />
                  <span className="text-sm font-medium text-foreground">{file.name}</span>
                  <span className="text-xs text-muted-foreground">Click to choose a different file</span>
                </>
              ) : (
                <>
                  <Upload className="text-muted-foreground" size={28} aria-hidden="true" />
                  <span className="text-sm font-medium text-foreground">Click to upload</span>
                  <span className="text-xs text-muted-foreground">PNG, JPG, or WebP — up to 10MB</span>
                </>
              )}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept={ACCEPTED_TYPES.join(",")}
              onChange={handleFileChange}
              className="sr-only"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <Button type="submit" disabled={submitting} className="mt-2 w-full">
            {submitting ? "Uploading…" : "Create project"}
          </Button>
        </form>
      </div>
    </div>
  );
}
