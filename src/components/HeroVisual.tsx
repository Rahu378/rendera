import { ArrowRight } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="relative flex w-full items-center justify-center gap-3 sm:gap-6">
      <div className="flex-1 rounded-xl border border-border bg-muted p-4 sm:p-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Floor plan
        </p>
        <svg viewBox="0 0 200 160" className="h-auto w-full text-foreground" aria-hidden="true">
          <rect x="4" y="4" width="192" height="152" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="4" y1="80" x2="110" y2="80" stroke="currentColor" strokeWidth="2" />
          <line x1="110" y1="4" x2="110" y2="156" stroke="currentColor" strokeWidth="2" />
          <line x1="150" y1="80" x2="150" y2="156" stroke="currentColor" strokeWidth="2" />
          <rect x="40" y="70" width="24" height="2" fill="currentColor" opacity="0.4" />
          <rect x="130" y="4" width="2" height="24" fill="currentColor" opacity="0.4" />
          <text x="20" y="45" fontSize="10" fill="currentColor" opacity="0.6">
            Bedroom
          </text>
          <text x="125" y="45" fontSize="10" fill="currentColor" opacity="0.6">
            Kitchen
          </text>
          <text x="20" y="125" fontSize="10" fill="currentColor" opacity="0.6">
            Living
          </text>
          <text x="160" y="125" fontSize="10" fill="currentColor" opacity="0.6">
            Bath
          </text>
        </svg>
      </div>

      <div
        className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary sm:flex"
        aria-hidden="true"
      >
        <ArrowRight size={20} />
      </div>

      <div className="flex-1 overflow-hidden rounded-xl border border-border">
        <p className="border-b border-border bg-muted px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:px-6">
          3D render
        </p>
        <div className="relative aspect-[5/4] w-full bg-gradient-to-br from-stone-200 via-stone-100 to-amber-50">
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-stone-300/70 to-transparent" />
          <div className="absolute bottom-6 left-1/2 h-16 w-24 -translate-x-1/2 rounded-t-md bg-amber-800/30" />
          <div className="absolute bottom-6 left-6 h-24 w-10 rounded-sm bg-stone-400/40" />
          <div className="absolute bottom-6 right-6 h-20 w-16 rounded-sm bg-stone-400/30" />
          <div className="absolute right-6 top-6 h-14 w-20 rounded-sm bg-sky-200/50" />
        </div>
      </div>
    </div>
  );
}
