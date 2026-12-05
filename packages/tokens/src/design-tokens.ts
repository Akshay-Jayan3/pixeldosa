/**
 * PixelDosa design tokens — the single source of truth for every colour, radius,
 * spacing and type value in the system.
 *
 * Why this file exists rather than per-component Tailwind classes: components are
 * distributed via the shadcn registry, which means they land in codebases we do not
 * control. Anchoring every visual decision to a small set of semantic CSS variables
 * is what lets a PixelDosa component look correct in a host app that has its own
 * theme, and lets us restyle the whole system without touching component source.
 *
 * The CSS custom properties consumed by components are generated from this file by
 * `scripts/build-css.ts`. Never hand-edit the generated CSS.
 */

/**
 * Semantic colour roles. Components reference these roles — never raw palette
 * values — so that light/dark and future themes are a token-layer concern.
 */
export type ColorToken =
  | "background"
  | "foreground"
  | "card"
  | "card-foreground"
  | "popover"
  | "popover-foreground"
  | "illustration-lilac"
  | "illustration-peach"
  | "illustration-butter"
  | "primary"
  | "primary-foreground"
  | "secondary"
  | "secondary-foreground"
  | "muted"
  | "muted-foreground"
  | "accent"
  | "accent-foreground"
  | "highlight"
  | "highlight-foreground"
  | "destructive"
  | "destructive-foreground"
  | "border"
  | "input"
  | "ring"
  | AgentToken;

/**
 * Illustration colors are decorative fills only and never carry interaction or agent
 * status. The four agent markers have status-only meaning. Each marker has one job:
 *  - working: the agent is busy — progress, the step it's on, what it's reading;
 *  - waiting: it needs the person — a question or an approval (the only colour that asks);
 *  - blocked: something failed or is in the way, always shown with a way forward;
 *  - done: a finished result being handed over. Used sparingly.
 * Each has a `-soft` fill for the surface behind it. The strong colour reads as text on
 * the ground, the card and its own soft fill (≥4.5:1 in both themes), so a marker can be
 * a label, not only a dot.
 */
export type AgentToken =
  | "agent-working"
  | "agent-working-soft"
  | "agent-waiting"
  | "agent-waiting-soft"
  | "agent-blocked"
  | "agent-blocked-soft"
  | "agent-done"
  | "agent-done-soft";

export type ColorScale = Record<ColorToken, string>;

/**
 * Warm manual paper (light) and deep phosphor CRT (dark).
 * Neutral contrast stays ≥4.5:1 for secondary text and ≥14:1 for primary ink
 * in both modes so code, controls, and docs remain crisp inside or outside the CRT.
 *
 * Values are OKLCH so lightness steps stay perceptually even between modes.
 */
export const colorsLight: ColorScale = {
  background: "oklch(0.962 0.015 84)",
  foreground: "oklch(0.208 0.016 268)",
  card: "oklch(0.986 0.008 86)",
  "card-foreground": "oklch(0.208 0.016 268)",
  popover: "oklch(0.986 0.008 86)",
  "popover-foreground": "oklch(0.208 0.016 268)",
  "illustration-lilac": "oklch(0.71 0.145 284)",
  "illustration-peach": "oklch(0.84 0.145 84)",
  "illustration-butter": "oklch(0.92 0.065 86)",
  primary: "oklch(0.208 0.016 268)",
  "primary-foreground": "oklch(0.986 0.008 86)",
  secondary: "oklch(0.925 0.022 282)",
  "secondary-foreground": "oklch(0.208 0.016 268)",
  muted: "oklch(0.928 0.016 84)",
  "muted-foreground": "oklch(0.455 0.018 268)",
  "accent": "oklch(0.895 0.055 284)",
  "accent-foreground": "oklch(0.208 0.016 268)",
  highlight: "oklch(0.875 0.165 94)",
  "highlight-foreground": "oklch(0.208 0.016 268)",
  destructive: "oklch(0.55 0.21 26)",
  "destructive-foreground": "oklch(0.985 0.005 24)",
  border: "oklch(0.795 0.020 82)",
  input: "oklch(0.745 0.022 82)",
  ring: "oklch(0.62 0.155 284)",
  "agent-working": "oklch(0.545 0.175 262)",
  "agent-working-soft": "oklch(0.935 0.032 262)",
  "agent-waiting": "oklch(0.545 0.140 88)",
  "agent-waiting-soft": "oklch(0.955 0.060 94)",
  "agent-blocked": "oklch(0.535 0.180 26)",
  "agent-blocked-soft": "oklch(0.934 0.032 26)",
  "agent-done": "oklch(0.525 0.125 154)",
  "agent-done-soft": "oklch(0.938 0.042 154)",
};

export const colorsDark: ColorScale = {
  background: "oklch(0.165 0.018 228)",
  foreground: "oklch(0.948 0.010 90)",
  card: "oklch(0.208 0.020 228)",
  "card-foreground": "oklch(0.948 0.010 90)",
  popover: "oklch(0.208 0.020 228)",
  "popover-foreground": "oklch(0.948 0.010 90)",
  "illustration-lilac": "oklch(0.62 0.13 284)",
  "illustration-peach": "oklch(0.76 0.135 82)",
  "illustration-butter": "oklch(0.36 0.045 86)",
  primary: "oklch(0.948 0.010 90)",
  "primary-foreground": "oklch(0.165 0.018 228)",
  secondary: "oklch(0.265 0.028 262)",
  "secondary-foreground": "oklch(0.948 0.010 90)",
  muted: "oklch(0.248 0.020 228)",
  "muted-foreground": "oklch(0.745 0.018 210)",
  accent: "oklch(0.305 0.065 284)",
  "accent-foreground": "oklch(0.948 0.010 90)",
  highlight: "oklch(0.865 0.165 94)",
  "highlight-foreground": "oklch(0.185 0.018 268)",
  destructive: "oklch(0.658 0.185 25)",
  "destructive-foreground": "oklch(0.16 0.02 24)",
  border: "oklch(0.345 0.026 226)",
  input: "oklch(0.395 0.028 226)",
  ring: "oklch(0.71 0.145 284)",
  "agent-working": "oklch(0.68 0.145 258)",
  "agent-working-soft": "oklch(0.275 0.055 258)",
  "agent-waiting": "oklch(0.855 0.155 94)",
  "agent-waiting-soft": "oklch(0.305 0.052 92)",
  "agent-blocked": "oklch(0.69 0.155 26)",
  "agent-blocked-soft": "oklch(0.285 0.048 26)",
  "agent-done": "oklch(0.73 0.125 156)",
  "agent-done-soft": "oklch(0.285 0.045 156)",
};

/**
 * Radius scale. Tighter hardware geometry (`0.5rem` base) keeps buttons, cards and
 * inputs tactile and crisp without feeling overly rounded.
 */
export const radius = {
  base: "0.5rem",
  sm: "calc(var(--radius) - 4px)",
  md: "calc(var(--radius) - 2px)",
  lg: "var(--radius)",
  xl: "calc(var(--radius) + 4px)",
} as const;

/** 4px-based spacing scale. Keys are the Tailwind-facing step names. */
export const spacing = {
  "0": "0rem",
  px: "1px",
  "1": "0.25rem",
  "2": "0.5rem",
  "3": "0.75rem",
  "4": "1rem",
  "5": "1.25rem",
  "6": "1.5rem",
  "8": "2rem",
  "10": "2.5rem",
  "12": "3rem",
  "16": "4rem",
  "20": "5rem",
  "24": "6rem",
} as const;

/** Type scale: [font-size, line-height]. */
export const fontSize = {
  xs: ["0.75rem", "1rem"],
  sm: ["0.875rem", "1.25rem"],
  base: ["1rem", "1.5rem"],
  lg: ["1.125rem", "1.75rem"],
  xl: ["1.25rem", "1.75rem"],
  "2xl": ["1.5rem", "2rem"],
  "3xl": ["1.875rem", "2.25rem"],
  "4xl": ["2.25rem", "2.5rem"],
  "5xl": ["3rem", "1.1"],
} as const;

export const fontWeight = {
  normal: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
} as const;

export type DesignTokens = {
  colorsLight: ColorScale;
  colorsDark: ColorScale;
  radius: typeof radius;
  spacing: typeof spacing;
  fontSize: typeof fontSize;
  fontWeight: typeof fontWeight;
};
