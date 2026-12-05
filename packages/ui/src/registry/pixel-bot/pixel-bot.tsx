"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Operational states for PixelBot. Every state maps to a real machine or agent
 * phase — never decorative moods.
 */
export type PixelBotState =
  | "idle"
  | "wake"
  | "working"
  | "thinking"
  | "waiting"
  | "blocked"
  | "recovering"
  | "completed";

type TurnOwner = "machine" | "user";

export const PIXEL_BOT_STATES: Record<
  PixelBotState,
  { label: string; message: string; turn: TurnOwner }
> = {
  idle: {
    label: "Idle",
    message: "I'm here whenever you're ready.",
    turn: "user",
  },
  wake: {
    label: "Wake Up",
    message: "Alright! Let's get this started.",
    turn: "machine",
  },
  working: {
    label: "Working",
    message: "I'm putting the pieces together.",
    turn: "machine",
  },
  thinking: {
    label: "Thinking",
    message: "Let me check something before I continue.",
    turn: "machine",
  },
  waiting: {
    label: "Needs You",
    message: "I need your help with one decision.",
    turn: "user",
  },
  blocked: {
    label: "Trouble",
    message: "Oops! Something interrupted me. Let's see what happened.",
    turn: "user",
  },
  recovering: {
    label: "Recovering",
    message: "Let's try another way.",
    turn: "machine",
  },
  completed: {
    label: "Success",
    message: "All done! Here's what I've made for you.",
    turn: "user",
  },
};

export const pixelBotVariants = cva(
  "inline-flex items-center gap-3 select-none",
  {
    variants: {
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
      },
      layout: {
        inline: "flex-row",
        stacked: "flex-col text-center",
      },
    },
    defaultVariants: {
      size: "md",
      layout: "inline",
    },
  }
);

const PIXEL_SIZES = {
  sm: 40,
  md: 64,
  lg: 96,
} as const;

export interface PixelBotProps
  extends Omit<React.ComponentPropsWithoutRef<"span">, "children">,
    VariantProps<typeof pixelBotVariants> {
  /** Real machine or agent execution state driving the robot's face and posture. */
  state?: PixelBotState;
  /** Render only the CRT head mark (for headers, badges, and compact rows). */
  variant?: "figure" | "mark";
  /** Optional custom status label overriding the state's default short label. */
  label?: string;
  /** Optional speech line shown beneath or beside the label. */
  showMessage?: boolean;
  /** Hide the text label beside the sprite (keeps accessible aria-label). */
  hideLabel?: boolean;
  /** Announce state transitions politely via an aria-live region. */
  announce?: boolean;
  /** Hold all machine-turn motion still. */
  still?: boolean;
}

function stateAccentVar(state: PixelBotState): string {
  switch (state) {
    case "wake":
    case "working":
    case "thinking":
    case "recovering":
      return "var(--agent-working)";
    case "waiting":
      return "var(--agent-waiting)";
    case "blocked":
      return "var(--agent-blocked)";
    case "completed":
      return "var(--agent-done)";
    case "idle":
    default:
      return "var(--foreground)";
  }
}

/**
 * Friendly pixel-art CRT companion representing PixelDosa's machine personality.
 * Motion strictly follows the turn-taking grammar: machine states animate gently
 * in stepped ticks; user-turn states (`idle`, `waiting`, `blocked`, `completed`)
 * hold completely still.
 */
const PixelBot = React.forwardRef<HTMLSpanElement, PixelBotProps>(function PixelBot(
  {
    state = "idle",
    variant = "figure",
    size = "md",
    layout = "inline",
    label,
    showMessage = false,
    hideLabel = false,
    announce = false,
    still = false,
    className,
    ...props
  },
  ref
) {
  const meta = PIXEL_BOT_STATES[state];
  const displayLabel = label ?? meta.label;
  const px = PIXEL_SIZES[size ?? "md"];
  const busy = meta.turn === "machine" && !still;
  const accent = stateAccentVar(state);

  return (
    <span
      ref={ref}
      data-slot="pixel-bot"
      data-state={state}
      data-busy={busy ? "true" : "false"}
      role="img"
      aria-label={`${displayLabel}: ${meta.message}`}
      className={cn(pixelBotVariants({ size, layout }), className)}
      {...props}
    >
      <svg
        aria-hidden="true"
        data-pd-decorative=""
        width={variant === "mark" ? Math.round(px * 0.65) : px}
        height={variant === "mark" ? Math.round(px * 0.65) : px}
        viewBox={variant === "mark" ? "0 0 24 22" : "0 0 28 28"}
        shapeRendering="crispEdges"
        className={cn(
          "shrink-0 transition-transform duration-[var(--pd-duration-fast)] ease-[var(--pd-ease-standard)]",
          busy && "motion-safe:animate-[pd-status-swap_var(--pd-duration-slow)_steps(2,end)_infinite_alternate]"
        )}
      >
        {/* Top status badge above CRT head */}
        {state === "thinking" && (
          <g fill="var(--agent-waiting)">
            <rect x="13" y="0" width="2" height="2" />
            <rect x="12" y="1" width="4" height="2" />
            <rect x="13" y="3" width="2" height="1" />
          </g>
        )}
        {state === "waiting" && (
          <g fill="var(--agent-waiting)">
            <rect x="13" y="0" width="2" height="3" />
            <rect x="13" y="4" width="2" height="1" />
          </g>
        )}
        {state === "blocked" && (
          <g fill="var(--agent-blocked)">
            <rect x="12" y="0" width="1" height="1" />
            <rect x="15" y="0" width="1" height="1" />
            <rect x="13" y="1" width="2" height="1" />
            <rect x="12" y="2" width="1" height="1" />
            <rect x="15" y="2" width="1" height="1" />
          </g>
        )}
        {state === "completed" && (
          <g fill="var(--agent-done)">
            <rect x="15" y="0" width="1" height="1" />
            <rect x="14" y="1" width="1" height="1" />
            <rect x="12" y="2" width="2" height="1" />
            <rect x="11" y="1" width="1" height="1" />
          </g>
        )}

        {/* Antenna / Headphones */}
        <rect x={variant === "mark" ? 1 : 3} y={variant === "mark" ? 7 : 9} width="2" height="5" fill="var(--illustration-peach)" stroke="var(--foreground)" strokeWidth="0.6" />
        <rect x={variant === "mark" ? 21 : 23} y={variant === "mark" ? 7 : 9} width="2" height="5" fill="var(--illustration-peach)" stroke="var(--foreground)" strokeWidth="0.6" />

        {/* Outer vintage cream CRT head shell */}
        <rect
          x={variant === "mark" ? 3 : 5}
          y={variant === "mark" ? 3 : 5}
          width="18"
          height="13"
          rx="2"
          fill="var(--illustration-butter)"
          stroke="var(--foreground)"
          strokeWidth="1.2"
        />

        {/* Inner dark CRT face */}
        <rect
          x={variant === "mark" ? 5 : 7}
          y={variant === "mark" ? 5 : 7}
          width="14"
          height="9"
          rx="1"
          fill="var(--card-foreground)"
        />

        {/* Pixel Eyes & Mouth */}
        {(() => {
          const ox = variant === "mark" ? 5 : 7;
          const oy = variant === "mark" ? 5 : 7;
          if (state === "blocked") {
            return (
              <g fill="var(--agent-blocked)">
                <rect x={ox + 2} y={oy + 2} width="1" height="1" />
                <rect x={ox + 4} y={oy + 2} width="1" height="1" />
                <rect x={ox + 3} y={oy + 3} width="1" height="1" />
                <rect x={ox + 2} y={oy + 4} width="1" height="1" />
                <rect x={ox + 4} y={oy + 4} width="1" height="1" />
                <rect x={ox + 9} y={oy + 2} width="1" height="1" />
                <rect x={ox + 11} y={oy + 2} width="1" height="1" />
                <rect x={ox + 10} y={oy + 3} width="1" height="1" />
                <rect x={ox + 9} y={oy + 4} width="1" height="1" />
                <rect x={ox + 11} y={oy + 4} width="1" height="1" />
                <rect x={ox + 5} y={oy + 6} width="4" height="1" />
              </g>
            );
          }
          if (state === "completed") {
            return (
              <g fill="var(--agent-done)">
                <rect x={ox + 2} y={oy + 3} width="3" height="1" />
                <rect x={ox + 3} y={oy + 2} width="1" height="1" />
                <rect x={ox + 9} y={oy + 3} width="3" height="1" />
                <rect x={ox + 10} y={oy + 2} width="1" height="1" />
                <rect x={ox + 5} y={oy + 6} width="4" height="1" />
                <rect x={ox + 4} y={oy + 5} width="1" height="1" />
                <rect x={ox + 9} y={oy + 5} width="1" height="1" />
              </g>
            );
          }
          if (state === "thinking") {
            return (
              <g fill="var(--card)">
                <rect x={ox + 3} y={oy + 2} width="2" height="2" />
                <rect x={ox + 9} y={oy + 2} width="2" height="2" />
                <rect x={ox + 6} y={oy + 6} width="3" height="1" fill={accent} />
              </g>
            );
          }
          return (
            <g fill="var(--card)">
              <rect x={ox + 3} y={oy + 2} width="2" height="3" />
              <rect x={ox + 9} y={oy + 2} width="2" height="3" />
              {/* Friendly smile or attentive dot */}
              {state === "waiting" ? (
                <rect x={ox + 6} y={oy + 6} width="2" height="1" fill={accent} />
              ) : (
                <>
                  <rect x={ox + 5} y={oy + 6} width="4" height="1" fill={accent} />
                  <rect x={ox + 4} y={oy + 5} width="1" height="1" fill={accent} />
                  <rect x={ox + 9} y={oy + 5} width="1" height="1" fill={accent} />
                </>
              )}
            </g>
          );
        })()}

        {/* Full body + props for figure variant */}
        {variant === "figure" && (
          <g>
            {/* Torso */}
            <rect
              x="8"
              y="18"
              width="12"
              height="7"
              rx="1"
              fill="var(--secondary)"
              stroke="var(--foreground)"
              strokeWidth="1.2"
            />
            {/* Chest status indicator */}
            <rect x="12" y="20" width="4" height="2" fill={accent} />
            {/* Left / Right arms */}
            {state === "completed" || state === "wake" ? (
              <>
                <rect x="4" y="15" width="3" height="4" fill="var(--secondary)" stroke="var(--foreground)" strokeWidth="1" />
                <rect x="21" y="15" width="3" height="4" fill="var(--secondary)" stroke="var(--foreground)" strokeWidth="1" />
              </>
            ) : (
              <>
                <rect x="5" y="19" width="3" height="4" fill="var(--secondary)" stroke="var(--foreground)" strokeWidth="1" />
                <rect x="20" y="19" width="3" height="4" fill="var(--secondary)" stroke="var(--foreground)" strokeWidth="1" />
              </>
            )}
            {/* Prop: mug on idle, mini laptop on working, wrench on recovering/blocked */}
            {state === "idle" && (
              <g>
                <rect x="22" y="20" width="4" height="4" fill="var(--illustration-peach)" stroke="var(--foreground)" strokeWidth="0.8" />
                <rect x="23" y="18" width="1" height="1" fill="var(--muted-foreground)" />
              </g>
            )}
            {state === "working" && (
              <g>
                <rect x="19" y="21" width="6" height="4" fill="var(--card)" stroke="var(--foreground)" strokeWidth="0.9" />
                <rect x="20" y="22" width="4" height="2" fill="var(--agent-working)" />
              </g>
            )}
            {/* Feet */}
            <rect x="9" y="25" width="3" height="2" fill="var(--foreground)" />
            <rect x="16" y="25" width="3" height="2" fill="var(--foreground)" />
          </g>
        )}
      </svg>

      {!hideLabel && (
        <span className="flex min-w-0 flex-col">
          <span
            className={cn(
              "font-medium leading-tight text-foreground",
              busy && "pd-shimmer"
            )}
          >
            {displayLabel}
          </span>
          {showMessage && (
            <span className="text-xs leading-snug text-muted-foreground">
              {meta.message}
            </span>
          )}
        </span>
      )}

      {announce && (
        <span className="sr-only" aria-live="polite">
          {displayLabel}: {meta.message}
        </span>
      )}
    </span>
  );
});

PixelBot.displayName = "PixelBot";

export { PixelBot };
