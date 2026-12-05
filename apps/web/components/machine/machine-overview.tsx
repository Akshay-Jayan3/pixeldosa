"use client";

import * as React from "react";
import Link from "next/link";
import {
  AutonomyControl,
  Button,
  ConfidenceMeter,
  FailureRecovery,
  GameDialog,
  IntentPreview,
  PixelBot,
  SteppedProgress,
  ThinkingExperience,
  type AgentState,
  type AutonomyLevel,
  type PixelBotState,
  type SteppedProgressStep,
} from "@pixeldosa/ui";
import { PIXEL_BOT_STATES } from "@pixeldosa/ui/registry/pixel-bot/pixel-bot";

import { useMachine } from "@/components/machine/machine-provider";
import { usePixelSound } from "@/components/machine/sound-provider";
import { cn } from "@/lib/utils";

const RAIL_STATES: PixelBotState[] = [
  "idle",
  "working",
  "thinking",
  "waiting",
  "blocked",
  "completed",
];

const INITIAL_STEPS: SteppedProgressStep[] = [
  { id: "goals", label: "Analyse project goals", status: "done" },
  { id: "setup", label: "Setup project structure", status: "done" },
  { id: "build", label: "Build components...", status: "active" },
  { id: "a11y", label: "Verify focus & ARIA", status: "pending" },
  { id: "ship", label: "Prepare checkpoint", status: "pending" },
];

const RUN_PREVIEW_STATES: { state: AgentState; label: string }[] = [
  { state: "queued", label: "Ready" },
  { state: "working", label: "Working" },
  { state: "asking", label: "Needs input" },
  { state: "awaitingApproval", label: "Approval" },
  { state: "done", label: "Complete" },
];

const RUN_PREVIEW_STATUS: Partial<Record<AgentState, string>> = {
  queued: "Ready to start",
  working: "Checking invoice records",
  asking: "I need one detail to continue",
  awaitingApproval: "Waiting for your approval",
  done: "Reconciliation complete",
  cancelled: "Run stopped",
};

export function MachineOverview() {
  const { agentState, setAgentState } = useMachine();
  const { play } = usePixelSound();

  const [stepCount, setStepCount] = React.useState<number>(3);
  const [paused, setPaused] = React.useState<boolean>(false);
  const [autonomy, setAutonomy] = React.useState<AutonomyLevel>("balanced");
  const [alwaysAsk, setAlwaysAsk] = React.useState<string[]>(["publish"]);
  const [intentNote, setIntentNote] = React.useState<string | null>(null);
  const [failureNote, setFailureNote] = React.useState<string | null>(null);
  const [copiedCli, setCopiedCli] = React.useState(false);
  const [runPreviewState, setRunPreviewState] = React.useState<AgentState>("queued");

  const computedSteps = React.useMemo<SteppedProgressStep[]>(() => {
    return INITIAL_STEPS.map((item, idx) => {
      if (agentState === "completed" || idx < stepCount - 1) {
        return { ...item, status: "done" };
      }
      if (idx === stepCount - 1) {
        return {
          ...item,
          status: agentState === "blocked" ? "blocked" : "active",
        };
      }
      return { ...item, status: "pending" };
    });
  }, [agentState, stepCount]);

  const progressTone =
    agentState === "blocked"
      ? "blocked"
      : agentState === "waiting"
        ? "waiting"
        : agentState === "completed"
          ? "done"
          : "working";

  const installCmd = "npx shadcn@latest add @pixeldosa/pixeldosa-theme";

  const copyCli = () => {
    play("accepted");
    void navigator.clipboard?.writeText(installCmd);
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1600);
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 p-4 sm:p-6 lg:p-8">
      {/* ─── Hero Marketing Presentation ──────────────────────────────────────────── */}
      <section aria-label="Introduction" className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div className="flex flex-col items-start gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-sm border border-foreground bg-[var(--highlight)] px-2.5 py-0.5 font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-[var(--highlight-foreground)]">
              Open Source · Free
            </span>
            <span className="rounded-sm border bg-card px-2.5 py-0.5 font-mono text-[0.6875rem] text-muted-foreground">
              v0.1.0 · shadcn Registry
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-balance sm:text-5xl">
            A friendly machine for human-centered AI UI.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground text-pretty">
            PixelDosa UI pairs classic Macintosh tactility with modern, accessible React components
            for human-in-the-loop AI—built around honest states, quantized progress, and clear
            recovery. Install any component directly into your codebase without importing the machine shell.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild variant="hardware" size="lg" onClick={() => play("accepted")}>
              <Link href="/docs/components">Explore Components →</Link>
            </Button>
            <Button asChild variant="secondary" size="lg" onClick={() => play("press")}>
              <Link href="/docs">Read Documentation</Link>
            </Button>
          </div>

          <div className="flex w-full max-w-md items-center justify-between gap-2 rounded-lg border bg-card px-3 py-2 font-mono text-xs shadow-[0_2px_0_0_var(--border)]">
            <code className="truncate text-foreground">{installCmd}</code>
            <button
              type="button"
              onClick={copyCli}
              className="shrink-0 rounded-sm border bg-background px-2 py-1 text-[0.6875rem] font-semibold text-foreground hover:bg-accent"
            >
              {copiedCli ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        {/* Live Hero Product Specimen (real PixelBot + SteppedProgress + ConfidenceMeter + Button) */}
        <div className="pd-tactile-card flex flex-col gap-4 rounded-xl border bg-card p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 border-b pb-3">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
              Live Specimen · PD-01
            </span>
            <ConfidenceMeter confidence="high" provenance="design-tokens.ts" />
          </div>

          <div className="pd-preview-stage rounded-lg border p-4">
            <div className="flex items-center gap-4">
              <div className="shrink-0 rounded-lg border bg-card p-2.5">
                <PixelBot state={agentState} size="md" hideLabel />
              </div>
              <div className="min-w-0">
                <span className="inline-block rounded-sm border bg-card px-2 py-0.5 font-mono text-[0.6875rem] font-semibold">
                  {PIXEL_BOT_STATES[agentState].label}
                </span>
                <p className="mt-1.5 text-sm font-medium text-foreground">
                  {PIXEL_BOT_STATES[agentState].message}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <SteppedProgress
                value={agentState === "completed" ? 5 : stepCount}
                total={5}
                tone={progressTone}
                label={`Step ${agentState === "completed" ? 5 : stepCount} of 5`}
                meta={agentState === "completed" ? "Done" : "Est. 1 min"}
                steps={computedSteps}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="hardware"
                size="sm"
                onClick={() => {
                  setPaused(false);
                  setFailureNote(null);
                  setAgentState("working");
                  play("accepted");
                  setStepCount((prev) => (prev >= 5 ? 1 : prev + 1));
                }}
              >
                ▶ {stepCount >= 5 ? "Restart Run" : "Step Forward"}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  const next = !paused;
                  setPaused(next);
                  setAgentState(next ? "idle" : "working");
                }}
              >
                {paused ? "Resume" : "Pause"}
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => {
                  setPaused(true);
                  setAgentState("waiting");
                }}
              >
                ■ Stop
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Agent Workbench: one composed run, not isolated component samples ──── */}
      <section aria-label="Agent workbench preview" className="space-y-4 border-t pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              01 · Agent Workbench · Sample Run
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Follow one task from request to result.
            </h2>
          </div>
          <span className="font-mono text-xs text-muted-foreground">Preview the run states</span>
        </div>

        <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
          <div className="pd-tactile-card flex flex-col gap-4 rounded-lg border bg-card p-4">
            <div className="flex items-center justify-between gap-3 border-b pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
                Work Order · 001
              </span>
              <span className="rounded-sm border border-foreground/25 bg-muted px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-wide text-muted-foreground">
                Sample data
              </span>
            </div>

            <p className="text-sm leading-relaxed text-foreground">
              Reconcile five flagged invoices, explain the duplicate-payment warning, and prepare a summary for review.
            </p>

            <SteppedProgress
              value={runPreviewState === "done" ? 4 : runPreviewState === "awaitingApproval" ? 3 : runPreviewState === "asking" ? 2 : runPreviewState === "working" ? 1 : 0}
              total={4}
              label={runPreviewState === "awaitingApproval" ? "Paused at approval" : "Run sequence"}
              tone={runPreviewState === "done" ? "done" : runPreviewState === "awaitingApproval" || runPreviewState === "asking" ? "waiting" : "working"}
              steps={[
                { id: "read", label: "Read invoices", status: runPreviewState === "queued" ? "pending" : "done" },
                { id: "match", label: "Match contacts", status: runPreviewState === "working" ? "active" : runPreviewState === "queued" ? "pending" : "done" },
                { id: "explain", label: "Explain cause", status: runPreviewState === "asking" ? "active" : runPreviewState === "queued" || runPreviewState === "working" ? "pending" : "done" },
                { id: "approve", label: "Review send", status: runPreviewState === "awaitingApproval" ? "active" : runPreviewState === "done" ? "done" : "pending" },
              ]}
            />

            <div className="border-t pt-3">
              <p className="mb-2 font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-muted-foreground">
                Inspect a state
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Preview agent run states">
                {RUN_PREVIEW_STATES.map(({ state, label }) => (
                  <button
                    key={state}
                    type="button"
                    aria-pressed={runPreviewState === state}
                    onClick={() => setRunPreviewState(state)}
                    className={cn(
                      "min-h-11 rounded-md border px-3 py-2 font-mono text-[0.6875rem] font-semibold transition-colors duration-[var(--pd-duration-instant)]",
                      "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40",
                      runPreviewState === state
                        ? "border-foreground bg-[var(--pd-shell-crt-active)] text-[var(--pd-shell-crt-active-ink)] shadow-[0_2px_0_0_var(--foreground)]"
                        : "border-border bg-background text-muted-foreground shadow-[0_2px_0_0_var(--border)] hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <ThinkingExperience
            state={runPreviewState}
            status={RUN_PREVIEW_STATUS[runPreviewState] ?? "Preparing the reconciliation"}
            detail={runPreviewState === "working" ? "ledger/august-import.json" : undefined}
            reasoning={[
              "Reading the five flagged invoices.",
              "Comparing billing contacts across the import batch.",
              "Preparing a concise explanation for the review.",
            ]}
            expression="full"
            onCancel={() => setRunPreviewState("cancelled")}
            ask={{
              source: "Invoice assistant",
              question: "Which dataset should I use for the final comparison?",
              explanation: "Two matching datasets differ by $4,200.",
              fields: [{
                name: "dataset",
                type: "select",
                label: "Choose a dataset",
                required: true,
                options: [
                  { value: "final", label: "Q3 Revenue Final.xlsx", hint: "Edited 3 days ago" },
                  { value: "draft", label: "Q3 Revenue.xlsx", hint: "Edited 6 weeks ago" },
                ],
              }],
              onRespond: () => setRunPreviewState("working"),
              onDecline: () => setRunPreviewState("working"),
              onCancel: () => setRunPreviewState("cancelled"),
            }}
            approval={{
              action: "Send the reconciliation summary to the finance team",
              risk: "medium",
              reversible: true,
              impact: [
                { label: "Recipients", value: "3" },
                { label: "Attachments", value: "1" },
              ],
              confidence: "high",
              provenance: "Q3 Revenue Final.xlsx",
              explanation: "Three flagged invoices share the same billing contact.",
              onApprove: () => setRunPreviewState("done"),
              onReject: () => setRunPreviewState("cancelled"),
            }}
            result={
              <div className="rounded-md border bg-background p-3">
                <p className="font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-[var(--agent-done)]">
                  Checkpoint saved
                </p>
                <p className="mt-1 text-sm text-foreground">
                  Five invoices reconciled. Three matched the same billing contact in the August import.
                </p>
              </div>
            }
          />
        </div>
      </section>

      {/* ─── Pillar 1: Expressive States (PixelBot) ───────────────────────────────── */}
      <section aria-label="Agent states" className="space-y-4 border-t pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              01 · Turn-Taking Grammar
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Motion means the machine is busy. Stillness means it&apos;s your turn.
            </h2>
          </div>
          <Link
            href="/docs/components/pixel-bot"
            className="font-mono text-xs font-semibold underline underline-offset-4 hover:text-foreground"
          >
            PixelBot docs →
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {RAIL_STATES.map((state) => {
            const info = PIXEL_BOT_STATES[state];
            const active = agentState === state;
            return (
              <button
                key={state}
                type="button"
                onClick={() => setAgentState(state)}
                aria-pressed={active}
                className={cn(
                  "pd-tactile-card flex items-center gap-3 rounded-lg border p-3.5 text-left transition-colors duration-[var(--pd-duration-instant)]",
                  "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40",
                  active
                    ? "border-foreground bg-[var(--pd-shell-crt-active)] text-[var(--pd-shell-crt-active-ink)]"
                    : "bg-card hover:bg-accent/50"
                )}
              >
                <PixelBot state={state} size="sm" hideLabel />
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-sm font-bold">{info.label}</span>
                  <span
                    className={cn(
                      "block truncate text-xs",
                      active ? "opacity-85" : "text-muted-foreground"
                    )}
                  >
                    {info.message}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ─── Pillar 2: Agree & Steer Before Execution ─────────────────────────────── */}
      <section aria-label="Before execution" className="space-y-4 border-t pt-8">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            02 · Three Moments of Trust
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Agree before it runs. Steer while it works.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                IntentPreview
              </span>
              <Link
                href="/docs/components/intent-preview"
                className="font-mono text-xs underline underline-offset-4 hover:text-foreground"
              >
                Docs →
              </Link>
            </div>
            <IntentPreview
              interpretation="Scaffold the landing page using PixelDosa tokens and run accessibility checks."
              assumptions={[
                { id: "theme", label: "Display Mode", value: "Mac Paper OS", options: ["Mac Paper OS", "Phosphor CRT"] },
                { id: "scope", label: "Output", value: "Components + Docs", options: ["Components + Docs", "Registry JSON only"] },
              ]}
              boundaries={["Will not overwrite existing tokens without review"]}
              onStart={() => {
                play("accepted");
                setAgentState("working");
                setIntentNote("Intent confirmed — agent started.");
              }}
            />
            {intentNote && (
              <p className="font-mono text-xs text-[var(--agent-done)]">{intentNote}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                AutonomyControl
              </span>
              <Link
                href="/docs/components/autonomy-control"
                className="font-mono text-xs underline underline-offset-4 hover:text-foreground"
              >
                Docs →
              </Link>
            </div>
            <AutonomyControl
              level={autonomy}
              onLevelChange={(next) => {
                setAutonomy(next);
                play("press");
              }}
              actions={[
                { id: "read", label: "Read component files", risk: "low" },
                { id: "edit", label: "Update theme CSS variables", risk: "medium" },
                { id: "publish", label: "Publish registry build", risk: "high" },
              ]}
              alwaysAsk={alwaysAsk}
              onAlwaysAskChange={setAlwaysAsk}
            />
          </div>
        </div>
      </section>

      {/* ─── Pillar 3: Failure Recovery & Handover ────────────────────────────────── */}
      <section aria-label="Failure recovery and handover" className="space-y-4 border-t pt-8">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            03 · Honest Recovery &amp; Handover
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Clear machine failures, preserved work, and crisp approvals.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                FailureRecovery
              </span>
              <Link
                href="/docs/components/failure-recovery"
                className="font-mono text-xs underline underline-offset-4 hover:text-foreground"
              >
                Docs →
              </Link>
            </div>
            <FailureRecovery
              pattern="cartridge-tilt"
              onPrimaryAction={() => {
                play("recovery");
                setAgentState("recovering", { silent: true });
                setFailureNote("Retrying step from saved checkpoint...");
              }}
            />
            {failureNote && (
              <p className="font-mono text-xs text-[var(--agent-done)]">{failureNote}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                GameDialog
              </span>
              <Link
                href="/docs/components/game-dialog"
                className="font-mono text-xs underline underline-offset-4 hover:text-foreground"
              >
                Docs →
              </Link>
            </div>
            <GameDialog
              variant="quest"
              title="Ready to build?"
              badge="MIT LICENSE"
              botState="completed"
              message="Browse 70+ open-source components, inspect props & tokens, or test the Sound and Failure labs."
              primaryLabel="Browse Components"
              secondaryLabel="Open Labs"
              onPrimaryAction={() => {
                play("accepted");
                window.location.assign("/docs/components");
              }}
              onSecondaryAction={() => {
                play("press");
                window.location.assign("/labs");
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
