"use client";

import * as React from "react";

import { useMachine } from "@/components/machine/machine-provider";

/**
 * 4x4 Bayer ordered dithering matrix (normalized 0..15).
 * Produces a 16-bit Macintosh/PC-98 dithered sky and mountain horizon at
 * 192x108 pixels (~2ms draw time), reading every color strictly from CSS tokens.
 */
const BAYER_4X4 = [
  0, 8, 2, 10,
  12, 4, 14, 6,
  3, 11, 1, 9,
  15, 7, 13, 5,
] as const;

type RGB = readonly [number, number, number];

function resolveTokenRgb(
  probeCtx: CanvasRenderingContext2D,
  styles: CSSStyleDeclaration,
  tokenName: string,
  fallback: RGB
): RGB {
  const value = styles.getPropertyValue(tokenName).trim();
  if (!value) return fallback;
  probeCtx.fillStyle = value;
  probeCtx.fillRect(0, 0, 1, 1);
  const px = probeCtx.getImageData(0, 0, 1, 1).data;
  return [px[0] ?? fallback[0], px[1] ?? fallback[1], px[2] ?? fallback[2]];
}

function mountainHeight(x: number, width: number, seedOffset: number, amp: number, base: number): number {
  const nx = x / width;
  const wave =
    Math.sin(nx * 7.5 + seedOffset) * 0.5 +
    Math.sin(nx * 16.0 + seedOffset * 1.9) * 0.3 +
    Math.cos(nx * 31.0 + seedOffset * 0.6) * 0.2;
  return base + wave * amp;
}

export function DitherBackdrop() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const { mode, poweredOn } = useMachine();

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const probe = document.createElement("canvas");
    probe.width = 1;
    probe.height = 1;
    const probeCtx = probe.getContext("2d", { willReadFrequently: true });
    if (!probeCtx) return;

    const styles = getComputedStyle(document.documentElement);
    const palette: readonly RGB[] =
      mode === "phosphor"
        ? [
            resolveTokenRgb(probeCtx, styles, "--pd-shell-desk", [14, 24, 34]),
            resolveTokenRgb(probeCtx, styles, "--pd-shell-crt-surface", [22, 44, 58]),
            resolveTokenRgb(probeCtx, styles, "--card", [36, 56, 72]),
            resolveTokenRgb(probeCtx, styles, "--accent", [72, 62, 118]),
            resolveTokenRgb(probeCtx, styles, "--background", [18, 28, 36]),
            resolveTokenRgb(probeCtx, styles, "--pd-shell-ink", [10, 14, 20]),
          ]
        : [
            resolveTokenRgb(probeCtx, styles, "--pd-shell-horizon-top", [128, 116, 192]),
            resolveTokenRgb(probeCtx, styles, "--pd-shell-crt-active", [166, 148, 224]),
            resolveTokenRgb(probeCtx, styles, "--pd-shell-horizon-mid", [204, 178, 218]),
            resolveTokenRgb(probeCtx, styles, "--pd-shell-horizon-low", [244, 222, 142]),
            resolveTokenRgb(probeCtx, styles, "--pd-shell-ridge-far", [88, 76, 138]),
            resolveTokenRgb(probeCtx, styles, "--pd-shell-ridge-near", [56, 48, 96]),
          ];
    const starRgb = resolveTokenRgb(probeCtx, styles, "--highlight", [248, 228, 132]);

    const w = 192;
    const h = 108;
    canvas.width = w;
    canvas.height = h;

    const img = ctx.createImageData(w, h);
    const data = img.data;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const drawFrame = (phase: number) => {
      for (let y = 0; y < h; y++) {
        const ny = y / h;
        for (let x = 0; x < w; x++) {
          const idx = (y * w + x) * 4;
          const ridgeFar = mountainHeight(x, w, 0.8, 10, h * 0.72);
          const ridgeNear = mountainHeight(x, w, 2.4, 8, h * 0.83);

          let rgb: RGB;
          if (y >= ridgeNear) {
            rgb = palette[5]!;
          } else if (y >= ridgeFar) {
            rgb = palette[4]!;
          } else {
            const t = Math.min(1, Math.max(0, ny / 0.78)) * 3;
            const band = Math.min(2, Math.floor(t));
            const frac = t - band;
            const threshold = (BAYER_4X4[(y & 3) * 4 + (x & 3)]! + 0.5) / 16;
            const chosen = frac > threshold ? band + 1 : band;
            rgb = palette[chosen]!;

            if (ny < 0.42 && ((x * 73856093) ^ (y * 19349663)) % 211 === 0) {
              const twinkle = (x + y + phase) % 4 === 0;
              if (twinkle || reduced) {
                rgb = starRgb;
              }
            }
          }

          data[idx] = rgb[0];
          data[idx + 1] = rgb[1];
          data[idx + 2] = rgb[2];
          data[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };

    drawFrame(0);

    if (reduced || !poweredOn) return;

    let phase = 0;
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      phase = (phase + 1) % 4;
      drawFrame(phase);
    }, 900);

    return () => window.clearInterval(interval);
  }, [mode, poweredOn]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
