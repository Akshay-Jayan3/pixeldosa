"use client";

import * as React from "react";

import {
  SOUND_EVENT_META,
  synthesizePixelSound,
  type SoundCategory,
  type SoundEvent,
  type VolumeStep,
} from "@/lib/pixel-sound";

export type SoundPreferences = {
  muted: boolean;
  volume: VolumeStep;
  categories: Record<SoundCategory, boolean>;
};

const DEFAULT_PREFS: SoundPreferences = {
  muted: false,
  volume: 3,
  categories: {
    click: true,
    working: true,
    chime: true,
    error: true,
  },
};

const STORAGE_KEY = "pd-sound-prefs-v1";

type SoundContextValue = {
  muted: boolean;
  volume: VolumeStep;
  categories: Record<SoundCategory, boolean>;
  lastEvent: SoundEvent | null;
  setMuted: (muted: boolean) => void;
  toggleMute: () => void;
  setVolume: (volume: VolumeStep) => void;
  toggleCategory: (category: SoundCategory) => void;
  play: (event: SoundEvent) => void;
};

const SoundContext = React.createContext<SoundContextValue>({
  muted: false,
  volume: 3,
  categories: DEFAULT_PREFS.categories,
  lastEvent: null,
  setMuted: () => {},
  toggleMute: () => {},
  setVolume: () => {},
  toggleCategory: () => {},
  play: () => {},
});

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = React.useState<SoundPreferences>(DEFAULT_PREFS);
  const [lastEvent, setLastEvent] = React.useState<SoundEvent | null>(null);
  const hasInteracted = React.useRef(false);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SoundPreferences>;
        setPrefs((prev) => ({
          muted: typeof parsed.muted === "boolean" ? parsed.muted : prev.muted,
          volume:
            typeof parsed.volume === "number" && parsed.volume >= 0 && parsed.volume <= 7
              ? (parsed.volume as VolumeStep)
              : prev.volume,
          categories: { ...prev.categories, ...(parsed.categories ?? {}) },
        }));
      }
    } catch {
      // Ignore storage errors in private browsing.
    }

    const markInteracted = () => {
      hasInteracted.current = true;
    };
    window.addEventListener("pointerdown", markInteracted, { passive: true, once: true });
    window.addEventListener("keydown", markInteracted, { passive: true, once: true });
    return () => {
      window.removeEventListener("pointerdown", markInteracted);
      window.removeEventListener("keydown", markInteracted);
    };
  }, []);

  const persist = React.useCallback((updater: (prev: SoundPreferences) => SoundPreferences) => {
    setPrefs((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }, []);

  const setMuted = React.useCallback(
    (muted: boolean) => persist((prev) => ({ ...prev, muted })),
    [persist]
  );

  const toggleMute = React.useCallback(() => {
    hasInteracted.current = true;
    persist((prev) => {
      const nextMuted = !prev.muted;
      if (!nextMuted && prev.volume > 0) {
        synthesizePixelSound("press", prev.volume);
      }
      return { ...prev, muted: nextMuted };
    });
  }, [persist]);

  const setVolume = React.useCallback(
    (volume: VolumeStep) => {
      hasInteracted.current = true;
      persist((prev) => {
        if (!prev.muted && volume > 0) {
          synthesizePixelSound("press", volume);
        }
        return { ...prev, volume, muted: volume === 0 ? true : prev.muted && volume > 0 ? false : prev.muted };
      });
    },
    [persist]
  );

  const toggleCategory = React.useCallback(
    (category: SoundCategory) => {
      hasInteracted.current = true;
      persist((prev) => ({
        ...prev,
        categories: { ...prev.categories, [category]: !prev.categories[category] },
      }));
    },
    [persist]
  );

  const play = React.useCallback(
    (event: SoundEvent) => {
      if (!hasInteracted.current) return;
      if (prefs.muted || prefs.volume === 0) return;
      const category = SOUND_EVENT_META[event].category;
      if (!prefs.categories[category]) return;
      setLastEvent(event);
      synthesizePixelSound(event, prefs.volume);
    },
    [prefs]
  );

  const value = React.useMemo<SoundContextValue>(
    () => ({
      muted: prefs.muted,
      volume: prefs.volume,
      categories: prefs.categories,
      lastEvent,
      setMuted,
      toggleMute,
      setVolume,
      toggleCategory,
      play,
    }),
    [prefs, lastEvent, setMuted, toggleMute, setVolume, toggleCategory, play]
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function usePixelSound() {
  return React.useContext(SoundContext);
}
