"use client";

import * as React from "react";

import { GameDialog } from "@/registry/game-dialog/game-dialog";

export default function GameDialogDemo() {
  const [variant, setVariant] = React.useState<"os" | "quest">("quest");
  const [acknowledged, setAcknowledged] = React.useState(false);

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setVariant("quest")}
          className={`rounded-md border px-2.5 py-1 text-xs font-medium ${variant === "quest" ? "border-foreground bg-accent" : "bg-card text-muted-foreground"}`}
        >
          Quest banner
        </button>
        <button
          type="button"
          onClick={() => setVariant("os")}
          className={`rounded-md border px-2.5 py-1 text-xs font-medium ${variant === "os" ? "border-foreground bg-accent" : "bg-card text-muted-foreground"}`}
        >
          OS window
        </button>
      </div>

      <GameDialog
        variant={variant}
        title="Great!"
        badge="PD-01"
        botState="completed"
        message="Your landing page is ready. All accessibility and token checks passed."
        primaryLabel={acknowledged ? "Result Opened" : "View Result"}
        secondaryLabel="Export"
        onPrimaryAction={() => setAcknowledged(true)}
      />
    </div>
  );
}
