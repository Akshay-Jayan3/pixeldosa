/**
 * Machine-shell tokens for PixelDosa's physical device presentation layer
 * (`PixelDosaMachine`, `DitherBackdrop`, `HardwareControls`).
 *
 * Kept separate from `design-tokens.ts` (`ColorScale`) so shell plastic, bezel
 * and desktop horizon values never leak into `theme-cssvars.json` or consumer apps
 * installing `@pixeldosa/ui` primitives.
 */

export const shellColors = {
  /** Outer desk / ambient housing backdrop behind the vintage machine. */
  "shell-desk": "oklch(0.145 0.022 272)",
  /** Warm Macintosh-era cream/beige plastic chassis. */
  "shell-plastic": "oklch(0.895 0.026 86)",
  /** Slightly deeper recessed plastic for vents, grooves, and secondary panels. */
  "shell-plastic-recessed": "oklch(0.835 0.030 84)",
  /** Warm plastic highlight bevel along top/left edges. */
  "shell-plastic-highlight": "oklch(0.948 0.016 86)",
  /** Tactile dark ink/graphite outline around hardware seams and keys. */
  "shell-ink": "oklch(0.21 0.018 268)",
  /** Dark graphite inner monitor bezel framing the CRT glass. */
  "shell-bezel": "oklch(0.24 0.020 268)",
  /** Deep CRT phosphor glass surface. */
  "shell-crt-surface": "oklch(0.155 0.022 228)",
  /** Top Mac System-6/7-inspired mint phosphor menu bar inside dark CRT mode. */
  "shell-crt-menubar": "oklch(0.82 0.075 162)",
  "shell-crt-menubar-ink": "oklch(0.19 0.03 185)",
  /** Active CRT sidebar selection pill (periwinkle purple accent). */
  "shell-crt-active": "oklch(0.74 0.145 284)",
  "shell-crt-active-ink": "oklch(0.18 0.025 275)",
  /** Tactile sunny yellow hardware action key (volume steps & primary machine key). */
  "shell-key-yellow": "oklch(0.875 0.165 94)",
  "shell-key-yellow-ink": "oklch(0.20 0.025 80)",
  /** Hardware parchment / RPG dialog surface for Game UI showcase. */
  "shell-parchment": "oklch(0.935 0.065 92)",
  "shell-parchment-ink": "oklch(0.22 0.025 75)",
  /** Bayer ordered-dither horizon tokens (Mac OS purple-to-yellow twilight). */
  "shell-horizon-top": "oklch(0.60 0.115 284)",
  "shell-horizon-mid": "oklch(0.76 0.095 292)",
  "shell-horizon-low": "oklch(0.89 0.115 92)",
  "shell-ridge-far": "oklch(0.42 0.095 280)",
  "shell-ridge-near": "oklch(0.30 0.075 276)",
} as const;

export type ShellColorToken = keyof typeof shellColors;
