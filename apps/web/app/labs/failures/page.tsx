"use client";

import * as React from "react";
import {
  FailureRecovery,
  type FailurePattern,
} from "@pixeldosa/ui";
import { FAILURE_PATTERNS } from "@pixeldosa/ui/registry/failure-recovery/failure-recovery";

import { useMachine } from "@/components/machine/machine-provider";
import { usePixelSound } from "@/components/machine/sound-provider";
import { cn } from "@/lib/utils";

const PATTERNS = Object.keys(FAILURE_PATTERNS) as FailurePattern[];

export default function FailuresLabPage() {
  const { setAgentState } = useMachine();
  const { play } = usePixelSound();
  const [selected, setSelected] = React.useState<FailurePattern>("cartridge-tilt");
  const [log, setLog] = React.useState<string | null>(null);

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <header className="space-y-2 border-b pb-4">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          &gt; Labs / Failure &amp; Recovery
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight">Failure &amp; Recovery</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Failures are understandable machine events, never dead ends. Every pattern preserves
          completed work, exposes the real plain-language cause, and provides an immediate way forward.
        </p>
      </header>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Failure pattern simulator">
        {PATTERNS.map((pattern) => (
          <button
            key={pattern}
            type="button"
            role="tab"
            aria-selected={selected === pattern}
            onClick={() => {
              setSelected(pattern);
              setLog(null);
              setAgentState("blocked", { silent: true });
              play("blocked");
            }}
            className={cn(
              "rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors",
              selected === pattern
                ? "border-foreground bg-accent text-foreground"
                : "bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            {FAILURE_PATTERNS[pattern].title}
          </button>
        ))}
      </div>

      <FailureRecovery
        pattern={selected}
        onPrimaryAction={() => {
          play("recovery");
          setAgentState("recovering", { silent: true });
          setLog(`Recovery triggered: "${FAILURE_PATTERNS[selected].primaryAction}". Completed steps restored.`);
        }}
      />

      {log && (
        <div className="rounded-md border bg-card px-4 py-3 font-mono text-xs text-[var(--agent-done)]">
          {log}
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        {PATTERNS.map((pattern) => (
          <div key={pattern} className="rounded-lg border bg-card p-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">{FAILURE_PATTERNS[pattern].title}</h2>
              <span className="font-mono text-[0.6875rem] text-muted-foreground">
                {FAILURE_PATTERNS[pattern].code}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{FAILURE_PATTERNS[pattern].defaultReason}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
