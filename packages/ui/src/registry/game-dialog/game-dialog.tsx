"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { PixelBot, type PixelBotState } from "@/registry/pixel-bot/pixel-bot";
import { cn } from "@/lib/utils";

export const gameDialogVariants = cva(
  "flex w-full flex-col overflow-hidden rounded-lg border border-foreground/80 bg-card text-card-foreground shadow-[0_3px_0_0_var(--border)]",
  {
    variants: {
      variant: {
        os: "",
        quest: "bg-[var(--illustration-butter)]/35",
      },
    },
    defaultVariants: {
      variant: "os",
    },
  }
);

export interface GameDialogProps
  extends React.ComponentPropsWithoutRef<"section">,
    VariantProps<typeof gameDialogVariants> {
  /** Window or dialog title shown in the retro title bar. */
  title: string;
  /** Main prompt or milestone message inside the dialog body. */
  message: string;
  /** Optional eyebrow or badge shown next to the title. */
  badge?: string;
  /** PixelBot state displayed alongside the message. */
  botState?: PixelBotState;
  /** Primary action button label. */
  primaryLabel?: string;
  /** Optional secondary action button label. */
  secondaryLabel?: string;
  /** Callback fired when the primary action is clicked. */
  onPrimaryAction?: () => void;
  /** Callback fired when the secondary action or close control is clicked. */
  onSecondaryAction?: () => void;
  /** Optional close button callback in the title bar. */
  onClose?: () => void;
}

/**
 * Vintage OS / RPG-inspired milestone and confirmation panel. Combines a crisp
 * System-7-style title bar with an expressive PixelBot companion and clear
 * primary/secondary actions.
 */
const GameDialog = React.forwardRef<HTMLElement, GameDialogProps>(function GameDialog(
  {
    title,
    message,
    badge,
    botState = "completed",
    variant = "os",
    primaryLabel = "View Result",
    secondaryLabel,
    onPrimaryAction,
    onSecondaryAction,
    onClose,
    className,
    children,
    ...props
  },
  ref
) {
  return (
    <section
      ref={ref}
      data-slot="game-dialog"
      data-variant={variant}
      role="dialog"
      aria-label={title}
      className={cn(gameDialogVariants({ variant }), className)}
      {...props}
    >
      <header className="flex items-center justify-between gap-3 border-b border-foreground/25 bg-muted/70 px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="size-2.5 shrink-0 rounded-[2px] border border-foreground/60 bg-[var(--highlight)]"
          />
          <span className="truncate font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
            {title}
          </span>
          {badge && (
            <span className="rounded-sm border bg-background px-1.5 py-0.5 font-mono text-[0.625rem] text-muted-foreground">
              {badge}
            </span>
          )}
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="flex size-6 items-center justify-center rounded-sm border bg-background font-mono text-xs text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
          >
            ×
          </button>
        )}
      </header>

      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="shrink-0 rounded-md border bg-background p-2">
            <PixelBot state={botState} size="md" hideLabel />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium leading-relaxed text-foreground">{message}</p>
            {children && <div className="mt-2">{children}</div>}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-stretch">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="inline-flex h-9 items-center justify-center rounded-md border border-foreground bg-[var(--highlight)] px-4 text-xs font-semibold text-[var(--highlight-foreground)] shadow-[0_2px_0_0_var(--foreground)] transition-transform duration-[var(--pd-duration-instant)] hover:brightness-95 active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
          >
            {primaryLabel}
          </button>
          {secondaryLabel && (
            <button
              type="button"
              onClick={onSecondaryAction}
              className="inline-flex h-9 items-center justify-center rounded-md border bg-background px-4 text-xs font-medium text-foreground transition-colors duration-[var(--pd-duration-instant)] hover:bg-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
            >
              {secondaryLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
});

GameDialog.displayName = "GameDialog";

export { GameDialog };
