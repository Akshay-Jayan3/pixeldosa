"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const steppedProgressVariants = cva(
  "flex w-full flex-col gap-2.5",
  {
    variants: {
      variant: {
        meter: "",
        checkpoints: "",
      },
      tone: {
        working: "",
        waiting: "",
        blocked: "",
        done: "",
      },
    },
    defaultVariants: {
      variant: "meter",
      tone: "working",
    },
  }
);

export interface SteppedProgressStep {
  id: string;
  label: string;
  status: "done" | "active" | "pending" | "blocked";
}

export interface SteppedProgressProps
  extends React.ComponentPropsWithoutRef<"div">,
    VariantProps<typeof steppedProgressVariants> {
  /** Number of completed steps/segments. */
  value: number;
  /** Total number of discrete segments (e.g. 5, 8, 10, 12). */
  total?: number;
  /** Current stage heading shown above the meter. */
  label?: string;
  /** Optional right-hand estimate or ratio text (uses tabular-nums). */
  meta?: string;
  /** Optional discrete steps rendered either as a checklist or checkpoint nodes. */
  steps?: readonly SteppedProgressStep[];
}

function toneFill(tone: NonNullable<SteppedProgressProps["tone"]>): string {
  switch (tone) {
    case "waiting":
      return "bg-[var(--agent-waiting)]";
    case "blocked":
      return "bg-[var(--agent-blocked)]";
    case "done":
      return "bg-[var(--agent-done)]";
    case "working":
    default:
      return "bg-[var(--agent-working)]";
  }
}

/**
 * Quantized segmented progress meter and optional checkpoint trail.
 * Follows DESIGN.md §3.11 ("Quantize, don't interpolate"): communicates discrete
 * execution stages rather than smoothed continuous percentages.
 */
const SteppedProgress = React.forwardRef<HTMLDivElement, SteppedProgressProps>(
  function SteppedProgress(
    {
      value,
      total = 10,
      label,
      meta,
      steps,
      variant = "meter",
      tone = "working",
      className,
      ...props
    },
    ref
  ) {
    const safeTotal = Math.max(1, total);
    const clamped = Math.max(0, Math.min(safeTotal, value));
    const fillClass = toneFill(tone ?? "working");

    return (
      <div
        ref={ref}
        data-slot="stepped-progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={safeTotal}
        aria-valuenow={clamped}
        aria-label={label ?? "Execution progress"}
        className={cn(steppedProgressVariants({ variant, tone }), className)}
        {...props}
      >
        {(label || meta) && (
          <div className="flex items-baseline justify-between gap-3 text-xs">
            <span className="font-medium text-foreground">{label}</span>
            {meta ? (
              <span className="shrink-0 font-mono tabular-nums text-muted-foreground">{meta}</span>
            ) : (
              <span className="shrink-0 font-mono tabular-nums text-muted-foreground">
                {clamped}/{safeTotal}
              </span>
            )}
          </div>
        )}

        {variant === "checkpoints" && steps && steps.length > 0 ? (
          <ol className="flex items-center justify-between gap-2 rounded-md border bg-background px-3 py-3">
            {steps.map((step, index) => {
              const isDone = step.status === "done";
              const isActive = step.status === "active";
              const isBlocked = step.status === "blocked";
              return (
                <li key={step.id} className="flex min-w-0 flex-1 items-center gap-2">
                  <div className="flex flex-col items-center gap-1">
                    <span
                      className={cn(
                        "flex size-6 shrink-0 items-center justify-center rounded-sm border font-mono text-[0.6875rem] font-semibold tabular-nums transition-colors duration-[var(--pd-duration-fast)]",
                        isDone && "border-foreground bg-[var(--agent-done)] text-primary-foreground",
                        isActive && "border-foreground bg-[var(--agent-working)] text-primary-foreground",
                        isBlocked && "border-foreground bg-[var(--agent-blocked)] text-destructive-foreground",
                        step.status === "pending" && "bg-muted text-muted-foreground"
                      )}
                      aria-current={isActive ? "step" : undefined}
                    >
                      {isDone ? "✓" : isBlocked ? "!" : index + 1}
                    </span>
                    <span className="max-w-[5.5rem] truncate text-[0.6875rem] text-muted-foreground">
                      {step.label}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mb-4 h-0.5 flex-1",
                        isDone ? "bg-[var(--agent-done)]" : "bg-border"
                      )}
                    />
                  )}
                </li>
              );
            })}
          </ol>
        ) : (
          <div
            className="grid gap-1 rounded-md border bg-background p-1"
            style={{ gridTemplateColumns: `repeat(${safeTotal}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: safeTotal }).map((_, index) => {
              const filled = index < clamped;
              const frontier = index === clamped && clamped < safeTotal && tone === "working";
              return (
                <span
                  key={index}
                  aria-hidden="true"
                  className={cn(
                    "h-2.5 rounded-[2px] transition-colors duration-[var(--pd-duration-fast)]",
                    filled
                      ? fillClass
                      : frontier
                        ? "bg-muted-foreground/35 motion-safe:animate-[pd-cell-pulse-opacity_1.4s_ease-in-out_infinite]"
                        : "bg-muted"
                  )}
                />
              );
            })}
          </div>
        )}

        {variant === "meter" && steps && steps.length > 0 && (
          <ul className="mt-1 flex flex-col gap-1.5">
            {steps.map((step) => (
              <li key={step.id} className="flex items-center gap-2 text-xs">
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-4 shrink-0 items-center justify-center rounded-[3px] border font-mono text-[0.625rem]",
                    step.status === "done" && "border-foreground bg-[var(--agent-done)] text-primary-foreground",
                    step.status === "active" && "border-foreground bg-[var(--agent-working)] text-primary-foreground",
                    step.status === "blocked" && "border-foreground bg-[var(--agent-blocked)] text-destructive-foreground",
                    step.status === "pending" && "bg-muted text-muted-foreground"
                  )}
                >
                  {step.status === "done" ? "✓" : step.status === "active" ? "•" : step.status === "blocked" ? "!" : ""}
                </span>
                <span
                  className={cn(
                    "truncate",
                    step.status === "pending" ? "text-muted-foreground" : "text-foreground",
                    step.status === "active" && "pd-shimmer font-medium"
                  )}
                >
                  {step.label}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);

SteppedProgress.displayName = "SteppedProgress";

export { SteppedProgress };
