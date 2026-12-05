"use client";

import * as React from "react";

import { AIActionToolbar } from "@/registry/ai-action-toolbar/ai-action-toolbar";
import { AIContextSurface, type ProvenanceSource } from "@/registry/ai-context-surface/ai-context-surface";
import { ConfidenceMeter, type ConfidenceTier } from "@/registry/confidence-meter/confidence-meter";
import { cn } from "@/lib/utils";

export type ApprovalRisk = "low" | "medium" | "high";

/** One measurable fact about the action's blast radius. */
export type ApprovalImpact = { label: string; value: string };

export interface AIApprovalGateProps extends React.ComponentPropsWithoutRef<"section"> {
  /** Level of the title heading, so it fits the outline of the page it's placed in. Defaults to 3. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /**
   * What will happen, in consequence terms the user can evaluate — "Send the Q3
   * summary to 243 contacts", never "Execute send_email".
   */
  action: string;
  /** One-line scope or consequence detail, e.g. "Sends to customers outside the team". */
  summary?: string;
  /** The system or person proposing this action, e.g. "Growth agent". */
  actor?: string;
  /** The kind of proposed action, e.g. "Message" or "File change". */
  actionType?: string;
  /** Caller-formatted time or event label, e.g. "just now" or "1m ago". */
  timestamp?: string;
  /** Exact content or change under review. Render a domain-specific email, diff, or summary. */
  preview?: React.ReactNode;
  /** Optional label above the payload preview. */
  previewLabel?: string;
  risk?: ApprovalRisk;
  /**
   * Whether this can be taken back. Stated plainly because it is the single most
   * decision-relevant fact on the surface, and almost nothing surfaces it.
   */
  reversible: boolean;
  /** The blast radius as countable facts. This is what makes the action reviewable. */
  impact?: ApprovalImpact[];
  confidence?: ConfidenceTier;
  provenance?: string;
  /** Passed through to AI Context Surface — why the agent proposed this. */
  explanation?: string;
  sources?: ProvenanceSource[];
  onApprove: () => void;
  onReject: () => void;
  /** Offer only when the action's payload is genuinely editable before it runs. */
  onEdit?: () => void;
  /** Label for the correction action. Defaults to "Edit". */
  editLabel?: string;
  /** Which action is in flight, owned by the caller as everywhere else in this system. */
  busy?: "approve" | "reject" | null;
}

const RISK_LABEL: Record<ApprovalRisk, string> = {
  low: "Low risk",
  medium: "Medium risk",
  high: "High risk",
};

function WarningIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-3.5 shrink-0">
      <path d="M12 8v5m0 3h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * A checkpoint before a consequential agent action — the `awaitingApproval` state made
 * real. Composes the trust primitives this system already ships rather than
 * re-deriving them: Confidence Meter for certainty, AI Context Surface for reasoning,
 * AI Action Toolbar for the decision strip.
 *
 * Holds perfectly still: it is the user's turn, and nothing proceeds without them
 * (DESIGN.md §3a, §3.7).
 */
function AIApprovalGate({
  action,
  summary,
  actor,
  actionType,
  timestamp,
  preview,
  previewLabel,
  risk = "medium",
  reversible,
  impact,
  confidence,
  provenance,
  explanation,
  sources,
  onApprove,
  onReject,
  onEdit,
  editLabel = "Edit",
  busy,
  headingLevel = 3,
  className,
  ...props
}: AIApprovalGateProps) {
  const Heading = `h${headingLevel}` as "h3";
  const headingId = React.useId();

  const identity = [actor, actionType, timestamp].filter(Boolean).join(" · ");

  return (
    <section
      aria-labelledby={headingId}
      className={cn("flex flex-col gap-4 rounded-lg border bg-card p-4 shadow-sm", className)}
      {...props}
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            {actor ? (
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-md border bg-background text-xs font-semibold text-muted-foreground"
              >
                {actor.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase()}
              </span>
            ) : null}
            <div className="min-w-0">
              {identity ? <p className="text-sm text-muted-foreground">{identity}</p> : null}
              <Heading id={headingId} className="mt-0.5 text-base font-medium text-foreground text-pretty">
                {action}
              </Heading>
              {summary ? <p className="mt-1 text-sm text-muted-foreground text-pretty">{summary}</p> : null}
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
            <span
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-1 rounded-md border border-agent-waiting bg-agent-waiting-soft px-2 py-1 text-xs font-medium text-agent-waiting"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-3.5">
                <rect x="5" y="10" width="14" height="11" rx="2" stroke="currentColor" strokeWidth="1.8" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              Blocking
            </span>
            <span
              className={cn(
                "rounded-md border px-2 py-1 text-xs font-medium",
                risk === "high" ? "border-destructive/40 text-destructive" : "border-input text-muted-foreground"
              )}
            >
              {RISK_LABEL[risk]}
            </span>
          </div>
        </div>
      </div>

      {preview ? (
        <div className="flex flex-col gap-1.5">
          {previewLabel ? (
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{previewLabel}</p>
          ) : null}
          <div className="max-h-72 overflow-auto rounded-md border bg-muted/50 p-3">{preview}</div>
        </div>
      ) : null}

      {/* The blast radius, as countable facts. An approval without a scope is a
          yes/no question with the information removed. */}
      {impact && impact.length > 0 ? (
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-xs">
          {impact.map((item) => (
            <React.Fragment key={item.label}>
              <dt className="text-muted-foreground">{item.label}</dt>
              <dd className="font-medium text-foreground tabular-nums">{item.value}</dd>
            </React.Fragment>
          ))}
        </dl>
      ) : null}

      {/* Reversibility, stated plainly. Almost nothing surfaces this, and it is the
          fact that actually determines how carefully someone should read the rest. */}
      <p
        className={cn(
          "flex items-center gap-1.5 text-xs",
          reversible ? "text-muted-foreground" : "text-destructive"
        )}
      >
        {reversible ? null : <WarningIcon />}
        {reversible ? "This can be undone afterwards." : "This cannot be undone."}
      </p>

      {confidence || explanation || (sources && sources.length > 0) ? (
        <AIContextSurface
          triggerLabel="Full context"
          explanation={explanation}
          sources={sources}
          className="border-t pt-3"
        >
          {confidence ? <ConfidenceMeter confidence={confidence} provenance={provenance} /> : null}
        </AIContextSurface>
      ) : null}

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t pt-3">
        {onEdit ? (
          <AIActionToolbar
            size="lg"
            label={`Correction options: ${action}`}
            actions={[{ id: "edit", label: editLabel, intent: "quiet", disabled: Boolean(busy) }]}
            onAction={() => onEdit()}
          />
        ) : (
          <span />
        )}
        <AIActionToolbar
          size="lg"
          label={`Approval decision: ${action}`}
          actions={[
            { id: "reject", label: "Reject", intent: "secondary", busy: busy === "reject" },
            { id: "approve", label: "Approve", intent: "primary", busy: busy === "approve" },
          ]}
          onAction={(id) => {
            if (id === "approve") onApprove();
            if (id === "reject") onReject();
          }}
        />
      </footer>
    </section>
  );
}

export { AIApprovalGate };
