"use client";

import * as React from "react";

import { SteppedProgress, type SteppedProgressStep } from "@/registry/stepped-progress/stepped-progress";

const STEPS: SteppedProgressStep[] = [
  { id: "goals", label: "Analyse project goals", status: "done" },
  { id: "setup", label: "Setup structure", status: "done" },
  { id: "build", label: "Build components", status: "active" },
  { id: "verify", label: "Verify accessibility", status: "pending" },
  { id: "ship", label: "Checkpoint release", status: "pending" },
];

export default function SteppedProgressDemo() {
  const [step, setStep] = React.useState(3);

  const computedSteps: SteppedProgressStep[] = STEPS.map((item, idx) => ({
    ...item,
    status: idx < step - 1 ? "done" : idx === step - 1 && step <= STEPS.length ? "active" : "pending",
  }));

  return (
    <div className="flex w-full max-w-lg flex-col gap-5 rounded-lg border bg-card p-5">
      <SteppedProgress
        value={step}
        total={5}
        label={`Step ${Math.min(step, 5)} of 5`}
        meta={step >= 5 ? "Complete" : "Est. 1 min"}
        tone={step >= 5 ? "done" : "working"}
        steps={computedSteps}
      />

      <SteppedProgress
        variant="checkpoints"
        value={step}
        total={5}
        label="Checkpoint trail"
        steps={computedSteps}
      />

      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          className="rounded-md border px-2.5 py-1 text-xs font-medium hover:bg-accent"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => setStep((s) => (s >= 5 ? 1 : s + 1))}
          className="rounded-md border bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground hover:bg-primary/90"
        >
          {step >= 5 ? "Reset" : "Advance step"}
        </button>
      </div>
    </div>
  );
}
