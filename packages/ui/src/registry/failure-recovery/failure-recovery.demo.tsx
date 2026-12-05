"use client";

import * as React from "react";

import {
  FAILURE_PATTERNS,
  FailureRecovery,
  type FailurePattern,
} from "@/registry/failure-recovery/failure-recovery";
import { cn } from "@/lib/utils";

const PATTERNS = Object.keys(FAILURE_PATTERNS) as FailurePattern[];

export default function FailureRecoveryDemo() {
  const [pattern, setPattern] = React.useState<FailurePattern>("cartridge-tilt");
  const [statusNote, setStatusNote] = React.useState<string | null>(null);

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Failure pattern">
        {PATTERNS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={pattern === item}
            onClick={() => {
              setPattern(item);
              setStatusNote(null);
            }}
            className={cn(
              "rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors duration-[var(--pd-duration-instant)]",
              pattern === item
                ? "border-foreground bg-accent text-foreground"
                : "bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            {FAILURE_PATTERNS[item].title}
          </button>
        ))}
      </div>

      <FailureRecovery
        pattern={pattern}
        onPrimaryAction={() =>
          setStatusNote(`Triggered "${FAILURE_PATTERNS[pattern].primaryAction}" — resuming from saved checkpoint.`)
        }
      />

      {statusNote && (
        <p className="rounded-md border bg-muted/50 px-3 py-2 font-mono text-xs text-foreground">
          {statusNote}
        </p>
      )}
    </div>
  );
}
