import Link from "next/link";
import { Button } from "@pixeldosa/ui";

const LABS = [
  {
    title: "Failure & Recovery",
    href: "/labs/failures",
    badge: "5 Patterns",
    description:
      "Test Cartridge Tilt, Loop Trap, Inventory Full, Checkpoint Continue, and System Overload with real recovery paths.",
  },
  {
    title: "Sound Lab",
    href: "/labs/sound",
    badge: "Web Audio",
    description:
      "Audition mechanical clicks, startup chimes, working ticks, and completion arpeggios with 7-step volume control.",
  },
  {
    title: "Motion Lab",
    href: "/labs/motion",
    badge: "Turn-Taking",
    description:
      "Experiment with the turn-taking grammar, motion tokens, and reduced-motion static fallbacks.",
  },
] as const;

export default function LabsIndexPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <header className="space-y-2 border-b pb-4">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          &gt; Labs
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight">Machine Experiments</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Interactive sandboxes for PixelDosa&apos;s sound engine, motion grammar, and game-inspired
          failure recovery patterns.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        {LABS.map((lab) => (
          <div
            key={lab.href}
            className="pd-tactile-card flex flex-col justify-between gap-4 rounded-lg border bg-card p-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold tracking-tight">{lab.title}</h2>
                <span className="rounded-sm border bg-muted px-1.5 py-0.5 font-mono text-[0.625rem] uppercase text-muted-foreground">
                  {lab.badge}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">{lab.description}</p>
            </div>
            <Button asChild variant="secondary" size="sm">
              <Link href={lab.href}>Open Lab →</Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
