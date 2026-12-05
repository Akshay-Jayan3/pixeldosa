"use client";

import * as React from "react";
import { Button, PixelBot, SteppedProgress, type PixelBotState } from "@pixeldosa/ui";
import { duration, easing, stagger } from "@pixeldosa/tokens";

import { usePixelSound } from "@/components/machine/sound-provider";
import { cn } from "@/lib/utils";

const MOTION_STATES: PixelBotState[] = ["working", "thinking", "waiting", "completed"];

export default function MotionLabPage() {
  const { play } = usePixelSound();
  const [activeState, setActiveState] = React.useState<PixelBotState>("working");
  const [stillOverride, setStillOverride] = React.useState(false);

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <header className="space-y-2 border-b pb-4">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          &gt; Labs / Motion Lab
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight">Motion Language</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Motion means the machine is busy. Stillness means it is the user&apos;s turn. Shimmer
          status verbs, never completed content, and always provide a reduced-motion fallback.
        </p>
      </header>

      <section className="space-y-4 rounded-xl border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Turn-Taking Grammar Playground
          </h2>
          <button
            type="button"
            onClick={() => {
              setStillOverride((v) => !v);
              play("press");
            }}
            aria-pressed={stillOverride}
            className={cn(
              "rounded-md border px-3 py-1.5 font-mono text-xs font-semibold",
              stillOverride ? "border-foreground bg-accent" : "bg-background text-muted-foreground"
            )}
          >
            Simulate Reduced Motion: {stillOverride ? "ON" : "OFF"}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {MOTION_STATES.map((state) => (
            <Button
              key={state}
              size="sm"
              variant={activeState === state ? "hardware" : "outline"}
              onClick={() => {
                setActiveState(state);
                play("press");
              }}
            >
              {state}
            </Button>
          ))}
        </div>

        <div className="pd-preview-stage flex flex-col items-start justify-between gap-4 rounded-lg border p-5 sm:flex-row sm:items-center">
          <PixelBot state={activeState} size="lg" showMessage still={stillOverride} />
          <div className="w-full max-w-xs">
            <SteppedProgress
              value={activeState === "completed" ? 5 : activeState === "waiting" ? 3 : 2}
              total={5}
              tone={
                activeState === "completed"
                  ? "done"
                  : activeState === "waiting"
                    ? "waiting"
                    : "working"
              }
              label={
                activeState === "working" || activeState === "thinking"
                  ? "Machine working..."
                  : "Waiting on you"
              }
            />
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border bg-card p-4">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider">Durations</h3>
          <dl className="mt-3 space-y-1.5 font-mono text-xs">
            {Object.entries(duration).map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-border/60 pb-1">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="tabular-nums text-foreground">{v}s</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider">Stagger</h3>
          <dl className="mt-3 space-y-1.5 font-mono text-xs">
            {Object.entries(stagger).map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-border/60 pb-1">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="tabular-nums text-foreground">{v}s</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider">Easing</h3>
          <dl className="mt-3 space-y-1.5 font-mono text-xs">
            {Object.entries(easing).map(([k, v]) => (
              <div key={k} className="flex flex-col border-b border-border/60 pb-1">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="truncate tabular-nums text-foreground">{JSON.stringify(v)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
