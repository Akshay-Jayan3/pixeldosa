"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { PixelBot } from "@/registry/pixel-bot/pixel-bot";
import { cn } from "@/lib/utils";

export type FailurePattern =
  | "cartridge-tilt"
  | "loop-trap"
  | "inventory-full"
  | "checkpoint-continue"
  | "system-overload";

export const FAILURE_PATTERNS: Record<
  FailurePattern,
  {
    title: string;
    code: string;
    message: string;
    primaryAction: string;
    secondaryAction: string;
    defaultReason: string;
  }
> = {
  "cartridge-tilt": {
    title: "Cartridge Tilt!",
    code: "ERR_TIMEOUT",
    message: "Oops! I lost connection while working on this step. I've kept everything completed so far.",
    primaryAction: "Retry Step",
    secondaryAction: "Inspect Error",
    defaultReason: "Tool request `fetch_repo_index` timed out after 15,000ms.",
  },
  "loop-trap": {
    title: "Loop Trap",
    code: "ERR_LOOP_DETECTED",
    message: "I think I'm going in circles. Let me stop here so I don't waste your time.",
    primaryAction: "Break Loop",
    secondaryAction: "Steer Agent",
    defaultReason: "Repeated identical `search_docs` call 4 times without new facts.",
  },
  "inventory-full": {
    title: "Inventory Full",
    code: "ERR_CONTEXT_CAP",
    message: "I'm running out of workspace. I can organise older information before continuing.",
    primaryAction: "Compact Memory",
    secondaryAction: "Review Storage",
    defaultReason: "Context window reached 94% capacity (118k / 128k tokens used).",
  },
  "checkpoint-continue": {
    title: "Checkpoint Continue",
    code: "ERR_CHECKPOINT",
    message: "I couldn't finish this run, but I saved the last successful checkpoint. We can continue from there.",
    primaryAction: "Rewind to Checkpoint",
    secondaryAction: "Review Completed Work",
    defaultReason: "Step 4 failed validation; Steps 1–3 are safely persisted.",
  },
  "system-overload": {
    title: "System Overload",
    code: "ERR_RATE_LIMIT",
    message: "I've reached a limit on this run. Your existing progress is preserved. Here's what we can do next.",
    primaryAction: "Save Run",
    secondaryAction: "Adjust Plan",
    defaultReason: "Provider token-per-minute quota reached for this workspace.",
  },
};

export const failureRecoveryVariants = cva(
  "flex w-full flex-col gap-4 rounded-lg border bg-card p-4 text-card-foreground",
  {
    variants: {
      severity: {
        blocked: "border-[var(--agent-blocked)]/50",
        warning: "border-[var(--agent-waiting)]/50",
      },
    },
    defaultVariants: {
      severity: "blocked",
    },
  }
);

export interface FailureRecoveryProps
  extends React.ComponentPropsWithoutRef<"section">,
    VariantProps<typeof failureRecoveryVariants> {
  /** Game-inspired failure pattern communicating the root problem. */
  pattern: FailurePattern;
  /** Plain-language technical reason (never hidden behind retro graphics). */
  reason?: string;
  /** Summary of completed work preserved across the failure. */
  preservedWork?: string;
  /** Optional override for the primary recovery button label. */
  primaryLabel?: string;
  /** Optional override for the secondary inspection button label. */
  secondaryLabel?: string;
  /** Callback when the primary recovery action is clicked. */
  onPrimaryAction?: () => void;
  /** Callback when the secondary action is clicked. */
  onSecondaryAction?: () => void;
}

function PatternGlyph({ pattern }: { pattern: FailurePattern }) {
  return (
    <svg
      aria-hidden="true"
      data-pd-decorative=""
      viewBox="0 0 32 32"
      shapeRendering="crispEdges"
      className="size-10 shrink-0"
    >
      {pattern === "cartridge-tilt" && (
        <g transform="rotate(-8 16 16)">
          <rect x="6" y="4" width="20" height="24" rx="2" fill="var(--secondary)" stroke="var(--foreground)" strokeWidth="1.5" />
          <rect x="9" y="8" width="14" height="8" fill="var(--agent-blocked-soft)" stroke="var(--agent-blocked)" strokeWidth="1" />
          <rect x="10" y="21" width="12" height="3" fill="var(--foreground)" />
        </g>
      )}
      {pattern === "loop-trap" && (
        <g>
          <rect x="4" y="4" width="24" height="24" rx="3" fill="var(--agent-waiting-soft)" stroke="var(--agent-waiting)" strokeWidth="1.5" />
          <path d="M10 14a6 6 0 1 1 2 5" fill="none" stroke="var(--agent-waiting)" strokeWidth="2.5" strokeLinecap="square" />
          <rect x="8" y="12" width="4" height="4" fill="var(--agent-waiting)" />
        </g>
      )}
      {pattern === "inventory-full" && (
        <g>
          <rect x="4" y="6" width="24" height="20" rx="2" fill="var(--secondary)" stroke="var(--foreground)" strokeWidth="1.5" />
          <rect x="7" y="10" width="5" height="5" fill="var(--agent-waiting)" />
          <rect x="13.5" y="10" width="5" height="5" fill="var(--agent-waiting)" />
          <rect x="20" y="10" width="5" height="5" fill="var(--agent-blocked)" />
          <rect x="7" y="17" width="5" height="5" fill="var(--agent-waiting)" />
          <rect x="13.5" y="17" width="5" height="5" fill="var(--agent-waiting)" />
          <rect x="20" y="17" width="5" height="5" fill="var(--agent-blocked)" />
        </g>
      )}
      {pattern === "checkpoint-continue" && (
        <g>
          <rect x="7" y="4" width="3" height="24" fill="var(--foreground)" />
          <rect x="10" y="6" width="15" height="10" fill="var(--agent-done)" stroke="var(--foreground)" strokeWidth="1.2" />
          <rect x="4" y="26" width="12" height="3" fill="var(--foreground)" />
        </g>
      )}
      {pattern === "system-overload" && (
        <g>
          <rect x="4" y="6" width="24" height="20" rx="2" fill="var(--agent-blocked-soft)" stroke="var(--agent-blocked)" strokeWidth="1.5" />
          <rect x="8" y="18" width="4" height="4" fill="var(--agent-done)" />
          <rect x="14" y="14" width="4" height="8" fill="var(--agent-waiting)" />
          <rect x="20" y="10" width="4" height="12" fill="var(--agent-blocked)" />
        </g>
      )}
    </svg>
  );
}

/**
 * Game-inspired failure and recovery card. Expresses failures as clear machine
 * events while always exposing the real error reason, preserved work, and
 * concrete recovery actions.
 */
const FailureRecovery = React.forwardRef<HTMLElement, FailureRecoveryProps>(
  function FailureRecovery(
    {
      pattern,
      reason,
      preservedWork = "Completed steps remain saved and ready to resume.",
      primaryLabel,
      secondaryLabel,
      onPrimaryAction,
      onSecondaryAction,
      severity,
      className,
      ...props
    },
    ref
  ) {
    const meta = FAILURE_PATTERNS[pattern];
    const [showDetails, setShowDetails] = React.useState(false);
    const effectiveSeverity =
      severity ??
      (pattern === "loop-trap" || pattern === "inventory-full" ? "warning" : "blocked");

    return (
      <section
        ref={ref}
        data-slot="failure-recovery"
        data-pattern={pattern}
        role="alert"
        className={cn(failureRecoveryVariants({ severity: effectiveSeverity }), className)}
        {...props}
      >
        <div className="flex items-start gap-3">
          <div className="flex shrink-0 items-center gap-2 rounded-md border bg-background p-2">
            <PixelBot state="blocked" variant="mark" size="sm" hideLabel />
            <PatternGlyph pattern={pattern} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className={cn(
                  "font-display text-base font-semibold tracking-tight",
                  effectiveSeverity === "warning"
                    ? "text-[var(--agent-waiting)]"
                    : "text-[var(--agent-blocked)]"
                )}
              >
                {meta.title}
              </h3>
              <span className="rounded-sm border bg-muted px-1.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-wider text-muted-foreground">
                {meta.code}
              </span>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-foreground">{meta.message}</p>
          </div>
        </div>

        <div className="rounded-md border bg-background px-3 py-2 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="font-medium text-foreground">Preserved:</strong> {preservedWork}
            </span>
            <button
              type="button"
              onClick={() => setShowDetails((v) => !v)}
              aria-expanded={showDetails}
              className="font-mono text-[0.6875rem] underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
            >
              {showDetails ? "Hide details" : "Details"}
            </button>
          </div>
          {showDetails && (
            <p className="mt-2 border-t pt-2 font-mono text-[0.75rem] text-foreground">
              {reason ?? meta.defaultReason}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="inline-flex h-9 items-center justify-center rounded-md border border-foreground bg-[var(--highlight)] px-3.5 text-xs font-semibold text-[var(--highlight-foreground)] shadow-[0_2px_0_0_var(--foreground)] transition-transform duration-[var(--pd-duration-instant)] hover:brightness-95 active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
          >
            {primaryLabel ?? meta.primaryAction}
          </button>
          <button
            type="button"
            onClick={onSecondaryAction ?? (() => setShowDetails((v) => !v))}
            className="inline-flex h-9 items-center justify-center rounded-md border bg-secondary px-3.5 text-xs font-medium text-secondary-foreground transition-colors duration-[var(--pd-duration-instant)] hover:bg-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
          >
            {secondaryLabel ?? meta.secondaryAction}
          </button>
        </div>
      </section>
    );
  }
);

FailureRecovery.displayName = "FailureRecovery";

export { FailureRecovery };
