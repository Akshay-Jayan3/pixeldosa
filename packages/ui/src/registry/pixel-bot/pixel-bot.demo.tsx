"use client";

import * as React from "react";

import { PixelBot, PIXEL_BOT_STATES, type PixelBotState } from "@/registry/pixel-bot/pixel-bot";
import { cn } from "@/lib/utils";

const ALL_STATES = Object.keys(PIXEL_BOT_STATES) as PixelBotState[];

export default function PixelBotDemo() {
  const [state, setState] = React.useState<PixelBotState>("working");

  return (
    <div className="flex w-full max-w-xl flex-col gap-5 rounded-lg border bg-card p-5">
      <div className="flex items-center justify-between gap-4 border-b pb-4">
        <PixelBot state={state} size="lg" showMessage />
        <span className="rounded-md border px-2 py-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {PIXEL_BOT_STATES[state].turn === "machine" ? "Machine turn" : "Your turn"}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {ALL_STATES.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setState(item)}
            aria-pressed={state === item}
            className={cn(
              "flex items-center gap-2 rounded-md border px-2.5 py-2 text-left text-xs font-medium transition-colors duration-[var(--pd-duration-instant)]",
              "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40",
              state === item
                ? "border-foreground bg-accent text-foreground"
                : "bg-background text-muted-foreground hover:bg-accent/60 hover:text-foreground"
            )}
          >
            <PixelBot state={item} variant="mark" size="sm" hideLabel />
            <span className="truncate">{PIXEL_BOT_STATES[item].label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
