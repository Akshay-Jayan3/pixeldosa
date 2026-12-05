"use client";

import * as React from "react";
import { Button } from "@pixeldosa/ui";

import { usePixelSound } from "@/components/machine/sound-provider";
import { SOUND_EVENT_META, type SoundCategory, type SoundEvent, type VolumeStep } from "@/lib/pixel-sound";
import { cn } from "@/lib/utils";

const EVENTS = Object.keys(SOUND_EVENT_META) as SoundEvent[];
const VOLUMES: VolumeStep[] = [0, 1, 2, 3, 4, 5, 6, 7];
const CATEGORIES: { key: SoundCategory; label: string }[] = [
  { key: "click", label: "Mechanical Clicks" },
  { key: "working", label: "Working Ticks & Typing" },
  { key: "chime", label: "Confirmations & Chimes" },
  { key: "error", label: "Blocked / Error Tones" },
];

export default function SoundLabPage() {
  const { muted, toggleMute, volume, setVolume, categories, toggleCategory, lastEvent, play } =
    usePixelSound();

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <header className="space-y-2 border-b pb-4">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          &gt; Labs / Sound Lab
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight">Pixel Sound Engine</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Event-driven Web Audio synthesis with zero external audio assets. Respects browser
          autoplay restrictions, provides seven-step volume, and honours mute immediately.
        </p>
      </header>

      <section className="grid gap-4 rounded-xl border bg-card p-5 sm:grid-cols-2">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">
              Master Volume ({muted ? 0 : volume}/7)
            </span>
            <button
              type="button"
              onClick={toggleMute}
              className={cn(
                "rounded-md border px-3 py-1 font-mono text-xs font-semibold",
                muted ? "bg-muted text-muted-foreground" : "bg-[var(--agent-done)] text-primary-foreground"
              )}
            >
              {muted ? "MUTED" : "AUDIO ON"}
            </button>
          </div>
          <div className="grid grid-cols-8 gap-1.5">
            {VOLUMES.map((step) => (
              <button
                key={step}
                type="button"
                onClick={() => setVolume(step)}
                aria-pressed={!muted && volume === step}
                className={cn(
                  "h-9 rounded-sm border font-mono text-xs font-semibold tabular-nums",
                  !muted && volume >= step && step > 0
                    ? "border-foreground bg-[var(--highlight)] text-[var(--highlight-foreground)]"
                    : "bg-background text-muted-foreground hover:text-foreground"
                )}
              >
                {step}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider">
            Event Channels
          </p>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.map((cat) => (
              <label
                key={cat.key}
                className="flex cursor-pointer items-center gap-2 rounded-md border bg-background px-2.5 py-2 text-xs"
              >
                <input
                  type="checkbox"
                  checked={categories[cat.key]}
                  onChange={() => toggleCategory(cat.key)}
                  className="accent-[var(--pd-shell-crt-active)]"
                />
                <span>{cat.label}</span>
              </label>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Trigger Sound Events
          </h2>
          {lastEvent && (
            <span className="font-mono text-xs text-[var(--agent-done)]">
              Last played: {lastEvent}
            </span>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map((ev) => {
            const meta = SOUND_EVENT_META[ev];
            return (
              <div
                key={ev}
                className="flex flex-col justify-between gap-3 rounded-lg border bg-card p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold">{meta.label}</h3>
                    <span className="rounded-sm border bg-muted px-1.5 py-0.5 font-mono text-[0.625rem] uppercase text-muted-foreground">
                      {ev}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{meta.description}</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => play(ev)}>
                  ▶ Play {ev}
                </Button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-lg border bg-card p-4">
        <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Hook Usage
        </h2>
        <pre className="mt-2 overflow-x-auto rounded-md border bg-background p-3 font-mono text-xs text-foreground">
          <code>{`import { usePixelSound } from "@/components/machine/sound-provider";

const { play, muted, volume, setVolume } = usePixelSound();
play("accepted"); // Short confirmation beep`}</code>
        </pre>
      </section>
    </div>
  );
}
