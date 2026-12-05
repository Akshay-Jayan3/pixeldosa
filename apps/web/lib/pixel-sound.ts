/**
 * Pixel Sound Engine — lightweight event-driven Web Audio synthesizer.
 *
 * Rules from DESIGN.md §3d:
 *  - Never play audio before a user interaction unlocks AudioContext.
 *  - Respect mute immediately and scale gain via the 0–7 stepped volume.
 *  - No continuous looping audio; every sound is brief and event-driven.
 */

export type SoundEvent =
  | "press"
  | "accepted"
  | "startup"
  | "working"
  | "type"
  | "approval"
  | "blocked"
  | "recovery"
  | "completed";

export type SoundCategory = "click" | "working" | "chime" | "error";

export const SOUND_EVENT_META: Record<
  SoundEvent,
  { label: string; description: string; category: SoundCategory }
> = {
  press: {
    label: "Button Press",
    description: "Short mechanical switch click",
    category: "click",
  },
  accepted: {
    label: "Task Accepted",
    description: "Crisp confirmation beep",
    category: "chime",
  },
  startup: {
    label: "Machine Startup",
    description: "Vintage boot chime sequence",
    category: "chime",
  },
  working: {
    label: "Working Tick",
    description: "Quiet mechanical relay tick",
    category: "working",
  },
  type: {
    label: "Text Generation",
    description: "Sparse soft key feedback",
    category: "working",
  },
  approval: {
    label: "Approval Requested",
    description: "Warm two-tone attention chime",
    category: "chime",
  },
  blocked: {
    label: "Blocked / Tilt",
    description: "Muted descending error tone",
    category: "error",
  },
  recovery: {
    label: "Recovery Ping",
    description: "Clear checkpoint recovery ping",
    category: "chime",
  },
  completed: {
    label: "Run Completed",
    description: "Three-note ascending arpeggio",
    category: "chime",
  },
};

export type VolumeStep = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedCtx) {
    sharedCtx = new Ctor();
  }
  if (sharedCtx.state === "suspended") {
    void sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone(
  ctx: AudioContext,
  options: {
    type?: OscillatorType;
    freq: number;
    endFreq?: number;
    startOffset?: number;
    duration: number;
    gain: number;
  }
) {
  const now = ctx.currentTime + (options.startOffset ?? 0);
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = options.type ?? "triangle";
  osc.frequency.setValueAtTime(options.freq, now);
  if (options.endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, options.endFreq), now + options.duration);
  }
  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.exponentialRampToValueAtTime(Math.max(0.0002, options.gain), now + 0.008);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + options.duration);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + options.duration + 0.015);
}

/**
 * Synthesizes a single PixelDosa machine sound event.
 * Scales smoothly across volume steps 0–7 and stays gentle to prevent fatigue.
 */
export function synthesizePixelSound(event: SoundEvent, volume: VolumeStep): void {
  if (volume <= 0) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  // Keep master ceiling restrained (~0.16 max) so 8-bit tones stay pleasant.
  const master = (volume / 7) * 0.14;

  switch (event) {
    case "press":
      playTone(ctx, { type: "triangle", freq: 520, endFreq: 210, duration: 0.032, gain: master * 0.7 });
      break;
    case "accepted":
      playTone(ctx, { type: "square", freq: 660, duration: 0.055, gain: master * 0.35 });
      playTone(ctx, { type: "triangle", freq: 880, startOffset: 0.05, duration: 0.08, gain: master * 0.55 });
      break;
    case "startup":
      playTone(ctx, { type: "sine", freq: 110, endFreq: 146, duration: 0.16, gain: master * 0.65 });
      playTone(ctx, { type: "triangle", freq: 392, startOffset: 0.08, duration: 0.18, gain: master * 0.5 });
      playTone(ctx, { type: "triangle", freq: 523.25, startOffset: 0.17, duration: 0.22, gain: master * 0.55 });
      playTone(ctx, { type: "sine", freq: 783.99, startOffset: 0.26, duration: 0.32, gain: master * 0.6 });
      break;
    case "working":
      playTone(ctx, { type: "sine", freq: 340, endFreq: 260, duration: 0.022, gain: master * 0.32 });
      break;
    case "type":
      playTone(ctx, { type: "triangle", freq: 680, endFreq: 420, duration: 0.018, gain: master * 0.25 });
      break;
    case "approval":
      playTone(ctx, { type: "triangle", freq: 523.25, duration: 0.12, gain: master * 0.55 });
      playTone(ctx, { type: "triangle", freq: 659.25, startOffset: 0.11, duration: 0.18, gain: master * 0.6 });
      break;
    case "blocked":
      playTone(ctx, { type: "sawtooth", freq: 310, endFreq: 220, duration: 0.12, gain: master * 0.3 });
      playTone(ctx, { type: "triangle", freq: 196, endFreq: 145, startOffset: 0.11, duration: 0.18, gain: master * 0.45 });
      break;
    case "recovery":
      playTone(ctx, { type: "triangle", freq: 440, duration: 0.08, gain: master * 0.5 });
      playTone(ctx, { type: "sine", freq: 659.25, startOffset: 0.075, duration: 0.14, gain: master * 0.55 });
      break;
    case "completed":
      playTone(ctx, { type: "triangle", freq: 523.25, duration: 0.09, gain: master * 0.5 });
      playTone(ctx, { type: "triangle", freq: 659.25, startOffset: 0.08, duration: 0.09, gain: master * 0.55 });
      playTone(ctx, { type: "triangle", freq: 783.99, startOffset: 0.16, duration: 0.22, gain: master * 0.65 });
      break;
  }
}
