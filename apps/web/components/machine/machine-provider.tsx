"use client";

import * as React from "react";
import type { PixelBotState } from "@pixeldosa/ui";

import { usePixelSound } from "@/components/machine/sound-provider";

export type DisplayMode = "phosphor" | "paper";

export type QuestId = "exploreComponents" | "testAgentState" | "switchMode";

type MachineContextValue = {
  poweredOn: boolean;
  togglePower: () => void;
  mode: DisplayMode;
  setMode: (mode: DisplayMode) => void;
  toggleMode: () => void;
  scanlines: boolean;
  toggleScanlines: () => void;
  agentState: PixelBotState;
  setAgentState: (state: PixelBotState, options?: { silent?: boolean }) => void;
  quests: Record<QuestId, boolean>;
  completeQuest: (id: QuestId) => void;
  xp: number;
};

const MachineContext = React.createContext<MachineContextValue>({
  poweredOn: true,
  togglePower: () => {},
  mode: "paper",
  setMode: () => {},
  toggleMode: () => {},
  scanlines: true,
  toggleScanlines: () => {},
  agentState: "working",
  setAgentState: () => {},
  quests: { exploreComponents: false, testAgentState: false, switchMode: false },
  completeQuest: () => {},
  xp: 250,
});

export function MachineProvider({ children }: { children: React.ReactNode }) {
  const [poweredOn, setPoweredOn] = React.useState(true);
  const [mode, setModeState] = React.useState<DisplayMode>("paper");
  const [scanlines, setScanlines] = React.useState(true);
  const [agentState, setAgentStateRaw] = React.useState<PixelBotState>("working");
  const [quests, setQuests] = React.useState<Record<QuestId, boolean>>({
    exploreComponents: false,
    testAgentState: false,
    switchMode: false,
  });
  const { play } = usePixelSound();

  React.useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setModeState(isDark ? "phosphor" : "paper");
  }, []);

  const completeQuest = React.useCallback((id: QuestId) => {
    setQuests((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const setMode = React.useCallback(
    (next: DisplayMode) => {
      setModeState(next);
      const isDark = next === "phosphor";
      document.documentElement.classList.toggle("dark", isDark);
      try {
        localStorage.setItem("pd-theme", isDark ? "dark" : "light");
      } catch {
        // Ignore storage errors.
      }
      completeQuest("switchMode");
      play("press");
    },
    [play, completeQuest]
  );

  const toggleMode = React.useCallback(() => {
    setMode(mode === "phosphor" ? "paper" : "phosphor");
  }, [mode, setMode]);

  const togglePower = React.useCallback(() => {
    const next = !poweredOn;
    setPoweredOn(next);
    play(next ? "startup" : "press");
  }, [poweredOn, play]);

  const toggleScanlines = React.useCallback(() => {
    setScanlines((prev) => !prev);
    play("press");
  }, [play]);

  const setAgentState = React.useCallback(
    (next: PixelBotState, options?: { silent?: boolean }) => {
      setAgentStateRaw(next);
      completeQuest("testAgentState");
      if (options?.silent) return;
      switch (next) {
        case "wake":
          play("startup");
          break;
        case "working":
        case "thinking":
          play("working");
          break;
        case "waiting":
          play("approval");
          break;
        case "blocked":
          play("blocked");
          break;
        case "recovering":
          play("recovery");
          break;
        case "completed":
          play("completed");
          break;
        case "idle":
        default:
          play("press");
          break;
      }
    },
    [play, completeQuest]
  );

  const xp = React.useMemo(() => {
    const completedCount = Object.values(quests).filter(Boolean).length;
    return 250 + completedCount * 250;
  }, [quests]);

  const value = React.useMemo<MachineContextValue>(
    () => ({
      poweredOn,
      togglePower,
      mode,
      setMode,
      toggleMode,
      scanlines,
      toggleScanlines,
      agentState,
      setAgentState,
      quests,
      completeQuest,
      xp,
    }),
    [
      poweredOn,
      togglePower,
      mode,
      setMode,
      toggleMode,
      scanlines,
      toggleScanlines,
      agentState,
      setAgentState,
      quests,
      completeQuest,
      xp,
    ]
  );

  return <MachineContext.Provider value={value}>{children}</MachineContext.Provider>;
}

export function useMachine() {
  return React.useContext(MachineContext);
}
