import { Clock, FolderKanban, ScanLine, Sparkles, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { HeroVisual } from "../components/HeroVisual";
import { useAuth } from "../lib/useAuth";

const steps = [
  {
    icon: Upload,
    title: "Upload your floor plan",
    description: "Drop in a 2D floor plan image — a scan, an export from CAD, or a rough sketch.",
  },
  {
    icon: ScanLine,
    title: "AI reads the layout",
    description: "Rooms, walls, and openings are interpreted and turned into a structured render prompt.",
  },
  {
    icon: Sparkles,
    title: "Get a photorealistic render",
    description: "A finished 3D interior render is generated and saved to your project in minutes.",
  },
];

const features = [
  {
    icon: FolderKanban,
    title: "Every project, organized",
    description: "Each upload becomes a project with its floor plan, render, and generation status tracked together.",
  },
  {
    icon: Clock,
    title: "Minutes, not days",
    description: "Skip the manual 3D modeling pass — get a first-look render while the idea is still fresh.",
  },
  {
    icon: Sparkles,
    title: "Built on Gemini",
    description: "Image generation runs on Google's Gemini models, tuned with an architecture-specific prompt.",
  },
];

export function Home() {
  const { user } = useAuth();

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles size={14} className="text-accent" aria-hidden="true" />
            2D floor plans, rendered in 3D
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Turn floor plans into photorealistic renders
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Upload a 2D floor plan and get an AI-generated 3D interior render back
            &mdash; built for architects, interior designers, and anyone visualizing a space
            before it's built.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to={user ? "/dashboard" : "/signup"}>
              <Button size="lg">{user ? "Go to dashboard" : "Start free"}</Button>
            </Link>
            <a href="#how-it-works">
              <Button variant="secondary" size="lg">
                See how it works
              </Button>
            </a>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-4xl">
          <HeroVisual />
        </div>
      </section>

      <section id="how-it-works" className="border-t border-border bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              How it works
            </h2>
            <p className="mt-4 text-muted-foreground">Three steps from floor plan to render.</p>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {steps.map((step, i) => (
              <div key={step.title} className="relative rounded-xl border border-border bg-background p-6">
                <span className="font-display text-4xl font-semibold text-border" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <step.icon className="mt-4 text-accent" size={28} aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Built for the way you already work
          </h2>
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-xl p-6">
              <feature.icon className="text-primary" size={24} aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to see your plan rendered?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            Create a free account and generate your first render today.
          </p>
          <div className="mt-8">
            <Link to={user ? "/dashboard" : "/signup"}>
              <Button variant="accent" size="lg">
                {user ? "Go to dashboard" : "Get started — it's free"}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
