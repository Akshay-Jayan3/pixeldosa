"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PixelBot } from "@pixeldosa/ui";
import { PIXEL_BOT_STATES } from "@pixeldosa/ui/registry/pixel-bot/pixel-bot";

import { DitherBackdrop } from "@/components/machine/dither-backdrop";
import { useMachine } from "@/components/machine/machine-provider";
import { usePixelSound } from "@/components/machine/sound-provider";
import type { VolumeStep } from "@/lib/pixel-sound";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
  match: (pathname: string) => boolean;
};

function NavGlyph({ kind }: { kind: string }) {
  switch (kind) {
    case "overview":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5 shrink-0">
          <path d="M2 7.5 8 2l6 5.5V14H9.5v-4h-3v4H2V7.5Z" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "components":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5 shrink-0">
          <rect x="2" y="2" width="5" height="5" stroke="currentColor" strokeWidth="1.4" />
          <rect x="9" y="2" width="5" height="5" stroke="currentColor" strokeWidth="1.4" />
          <rect x="2" y="9" width="5" height="5" stroke="currentColor" strokeWidth="1.4" />
          <rect x="9" y="9" width="5" height="5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "agent":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5 shrink-0">
          <rect x="3" y="4" width="10" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M6 8h1M9 8h1M8 2v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
        </svg>
      );
    case "failure":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5 shrink-0">
          <path d="M8 2 14 13H2L8 2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M8 6.5v3M8 11.2v.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
        </svg>
      );
    case "sound":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5 shrink-0">
          <path d="M2.5 6h2.5l3.5-3v10L5 10H2.5V6Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M11 5.5a3.5 3.5 0 0 1 0 5M13 3.8a6 6 0 0 1 0 8.4" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "motion":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5 shrink-0">
          <path d="M9 1.5 3.5 9H8l-1 5.5L12.5 7H8l1-5.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case "tokens":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5 shrink-0">
          <circle cx="5.5" cy="5.5" r="2.5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="10.5" cy="10.5" r="2.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M10.5 3.5v3M3.5 10.5h3" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5 shrink-0">
          <path d="M3 2.5h10v11H3zM5.5 5.5h5M5.5 8h5M5.5 10.5h3" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
  }
}

const CRT_NAV: NavItem[] = [
  {
    label: "Overview",
    href: "/",
    icon: <NavGlyph kind="overview" />,
    match: (p) => p === "/",
  },
  {
    label: "Components",
    href: "/docs/components",
    icon: <NavGlyph kind="components" />,
    match: (p) => p.startsWith("/docs/components"),
  },
  {
    label: "Agent UX",
    href: "/docs/ai",
    icon: <NavGlyph kind="agent" />,
    match: (p) => p.startsWith("/docs/ai"),
  },
  {
    label: "Sound Lab",
    href: "/labs/sound",
    icon: <NavGlyph kind="sound" />,
    match: (p) => p.startsWith("/labs/sound"),
  },
  {
    label: "Design Tokens",
    href: "/docs/tokens",
    icon: <NavGlyph kind="tokens" />,
    match: (p) => p.startsWith("/docs/tokens"),
  },
  {
    label: "Documentation",
    href: "/docs",
    icon: <NavGlyph kind="docs" />,
    match: (p) => p === "/docs" || p.startsWith("/changelog"),
  },
];

const CRT_FOLDERS = CRT_NAV.slice(1).map((item) => ({
  label: item.label,
  items: [item],
}));

function FolderGlyph() {
  return (
    <svg viewBox="0 0 24 20" fill="none" aria-hidden="true" className="size-7 shrink-0">
      <path
        className="group-open/folder:hidden"
        d="M2 5.25A2.25 2.25 0 0 1 4.25 3h4l2 2h9.5A2.25 2.25 0 0 1 22 7.25v8.5A2.25 2.25 0 0 1 19.75 18h-15A2.75 2.75 0 0 1 2 15.25v-10Z"
        fill="var(--pd-shell-key-yellow)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        className="hidden group-open/folder:block"
        d="M2 7h20l-2.1 8.9A2.75 2.75 0 0 1 17.2 18H4.8a2.75 2.75 0 0 1-2.7-2.2L2 7Zm0 0V5.25A2.25 2.25 0 0 1 4.25 3h4l2 2h6.5"
        fill="var(--pd-shell-key-yellow)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M2.5 8h19" stroke="currentColor" strokeOpacity=".35" strokeWidth="1" />
    </svg>
  );
}

function FolderNavigation({
  pathname,
  onNavigate,
  layout,
}: {
  pathname: string;
  onNavigate: () => void;
  layout: "desktop" | "mobile";
}) {
  const desktop = layout === "desktop";
  const overview = CRT_NAV[0];
  const [openFolder, setOpenFolder] = React.useState<string | null>(null);
  const navRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    setOpenFolder(null);
  }, [pathname]);

  React.useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenFolder(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenFolder(null);
    };

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className={desktop ? "hidden w-[4.5rem] shrink-0 flex-col gap-3 lg:flex" : "grid grid-cols-2 gap-2 p-2"}
    >
      <Link
        href={overview.href}
        title="Overview"
        aria-current={overview.match(pathname) ? "page" : undefined}
        onClick={onNavigate}
        className={cn(
          "flex items-center rounded-md border border-foreground/30 bg-card/95 text-foreground",
          "shadow-[inset_0_1px_0_color-mix(in_oklab,var(--background)_75%,white),0_3px_0_0_var(--border)]",
          "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40",
          desktop
            ? "min-h-[4.25rem] flex-col justify-center gap-1 px-1 py-2 text-[0.625rem] font-semibold"
            : "min-h-12 gap-2 px-3 py-2 text-xs font-semibold",
          overview.match(pathname) && "border-foreground/50 bg-[var(--pd-shell-crt-active)] text-[var(--pd-shell-crt-active-ink)]"
        )}
      >
        <PixelBot state="idle" variant="mark" size="sm" hideLabel />
        <span>{desktop ? "Home" : "Overview"}</span>
      </Link>

      {CRT_FOLDERS.map((folder) => {
        const active = folder.items.some((item) => item.match(pathname));
        return (
          <details
            key={folder.label}
            open={openFolder === folder.label}
            onToggle={(event) => {
              const isOpen = event.currentTarget.open;
              setOpenFolder((current) =>
                isOpen ? folder.label : current === folder.label ? null : current
              );
            }}
            className={cn("group/folder relative", !desktop && "rounded-md border border-border bg-card/90 shadow-[0_2px_0_0_var(--border)]")}
          >
            <summary
              onClick={onNavigate}
              className={cn(
                "flex cursor-pointer list-none items-center text-foreground outline-none [&::-webkit-details-marker]:hidden",
                "focus-visible:ring-[3px] focus-visible:ring-ring/40",
                desktop
                  ? "min-h-[4.25rem] flex-col justify-center gap-1 rounded-md border border-transparent px-1 py-2 text-[0.625rem] font-semibold hover:border-foreground/25 hover:bg-card/80"
                  : "min-h-12 gap-2 px-3 py-2 text-xs font-semibold",
                active && "border-foreground/70 bg-[var(--pd-shell-crt-active)] text-[var(--pd-shell-crt-active-ink)] shadow-[inset_2px_2px_4px_color-mix(in_oklab,var(--foreground)_20%,transparent),2px_2px_5px_color-mix(in_oklab,var(--foreground)_15%,transparent)] ring-1 ring-foreground/40"
              )}
            >
              <FolderGlyph />
              <span className="max-w-full text-center leading-tight">
                {folder.label === "Documentation" ? "Docs" : folder.label}
              </span>
            </summary>

            <div
              className={cn(
                "z-40 rounded-md border-2 border-foreground/30 bg-card p-1.5 text-foreground",
                "shadow-[inset_0_1px_0_color-mix(in_oklab,var(--background)_70%,white),3px_3px_0_0_var(--pd-shell-ink)]",
                desktop
                  ? "absolute left-full top-0 ml-2 w-48"
                  : "mx-2 mb-2 flex flex-col gap-1 border bg-background"
              )}
            >
              <div className="flex items-center gap-2 border-b border-foreground/15 px-2 py-1.5 font-mono text-[0.625rem] font-bold uppercase tracking-wide text-muted-foreground">
                <FolderGlyph />
                <span>{folder.label}</span>
              </div>
              {folder.items.map((item) => {
                const itemActive = item.match(pathname);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      onNavigate();
                      setOpenFolder(null);
                    }}
                    aria-current={itemActive ? "page" : undefined}
                    className={cn(
                      "flex min-h-9 items-center gap-2 rounded-sm px-2.5 py-1.5 text-xs font-medium",
                      "focus-visible:outline-none focus-visible:ring-[2px] focus-visible:ring-ring/50",
                      itemActive
                        ? "bg-[var(--pd-shell-crt-active)] text-[var(--pd-shell-crt-active-ink)]"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                  >
                    {item.icon}
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </details>
        );
      })}
    </nav>
  );
}

const VOLUME_STEPS: VolumeStep[] = [1, 2, 3, 4, 5, 6, 7];

function statusLedColor(state: keyof typeof PIXEL_BOT_STATES): string {
  switch (state) {
    case "working":
    case "thinking":
    case "wake":
    case "recovering":
      return "bg-[var(--agent-working)]";
    case "waiting":
      return "bg-[var(--agent-waiting)]";
    case "blocked":
      return "bg-[var(--agent-blocked)]";
    case "completed":
      return "bg-[var(--agent-done)]";
    default:
      return "bg-muted-foreground";
  }
}

function activeFileLabel(pathname: string): string {
  if (pathname === "/") return "Overview.tsx";
  if (pathname.startsWith("/docs/components/")) {
    const seg = pathname.split("/")[3] ?? "Component";
    return `${seg}.tsx`;
  }
  if (pathname.startsWith("/docs/components")) return "RegistryIndex.tsx";
  if (pathname.startsWith("/labs/sound")) return "usePixelSound.ts";
  if (pathname.startsWith("/labs/motion")) return "motion-tokens.ts";
  if (pathname.startsWith("/labs/failures")) return "failure-recovery.tsx";
  if (pathname.startsWith("/docs/tokens")) return "design-tokens.ts";
  if (pathname.startsWith("/docs/ai")) return "agent-ux.mdx";
  return "documentation.mdx";
}

function ChassisScrew() {
  return (
    <span
      aria-hidden="true"
      className="pd-hw-screw relative inline-flex size-3.5 shrink-0 items-center justify-center rounded-full border border-[var(--pd-shell-ink)]"
    >
      <span className="h-[1.5px] w-2 rotate-45 bg-[var(--pd-shell-ink)]/65" />
    </span>
  );
}

export function PixelDosaMachine({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    poweredOn,
    togglePower,
    mode,
    toggleMode,
    scanlines,
    toggleScanlines,
    agentState,
    completeQuest,
    xp,
  } = useMachine();
  const { muted, toggleMute, volume, setVolume, play } = usePixelSound();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [windowMinimized, setWindowMinimized] = React.useState(false);
  const scrollViewportRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setMobileMenuOpen(false);
    setWindowMinimized(false);
    if (scrollViewportRef.current) {
      scrollViewportRef.current.scrollTop = 0;
    }
    if (pathname.startsWith("/docs/components")) {
      completeQuest("exploreComponents");
    }
  }, [pathname, completeQuest]);

  const activeMeta = PIXEL_BOT_STATES[agentState];
  const level = Math.min(5, Math.floor(xp / 250) + 1);

  return (
    <div className="min-h-svh bg-[var(--pd-shell-plastic)] md:h-dvh md:overflow-hidden">
      {/* Outer Vintage Machine Chassis (PD-01) */}
      <div
        className={cn(
          "flex min-h-svh w-full flex-col",
          "md:pd-hw-chassis md:h-full md:min-h-0 md:border-0 md:p-1.5 lg:p-2"
        )}
      >
        {/* Top Physical Chassis Header Strip */}
        <div className="hidden items-center justify-between gap-4 px-2 pb-2 md:flex">
          <div className="flex items-center gap-3">
            <ChassisScrew />
            <div className="flex items-center gap-2.5">
              <span className="pd-hw-recess rounded-sm border border-[var(--pd-shell-ink)] px-2.5 py-0.5 font-mono text-[0.6875rem] font-bold tracking-widest text-[var(--pd-shell-ink)]">
                PIXELDOSA // PD-01
              </span>
              <span className="font-mono text-[0.6875rem] uppercase tracking-wider text-[var(--pd-shell-ink)]/75">
                Human-AI Component Computer
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="pd-hw-recess flex items-center gap-2 rounded-sm border border-[var(--pd-shell-ink)] px-2.5 py-0.5">
              <span
                aria-hidden="true"
                className={cn(
                  "size-2.5 rounded-full border border-[var(--pd-shell-ink)] shadow-[inset_0_1px_1px_white,0_0_6px_currentColor]",
                  poweredOn ? statusLedColor(agentState) : "bg-muted-foreground shadow-none"
                )}
              />
              <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-[var(--pd-shell-ink)]">
                STATUS: {poweredOn ? activeMeta.label : "STANDBY"}
              </span>
            </div>
            <div aria-hidden="true" className="hidden items-center gap-1 lg:flex">
              {Array.from({ length: 6 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-3.5 w-1.5 rounded-full border border-[var(--pd-shell-ink)]/40 bg-[var(--pd-shell-ink)]/35 shadow-[inset_0_1px_1px_var(--pd-shell-ink),0_1px_0_var(--pd-shell-plastic-highlight)]"
                />
              ))}
            </div>
            <ChassisScrew />
          </div>
        </div>

        {/* Recessed CRT bezel */}
        <div
          className={cn(
            "flex min-h-0 flex-1 flex-col overflow-hidden",
            "md:pd-hw-bezel md:rounded-lg md:border-2 md:border-[var(--pd-shell-ink)] md:p-1.5 lg:p-2"
          )}
        >
          {/* Layer B: The CRT Display */}
          <div
            className={cn(
              "relative flex min-h-0 flex-1 flex-col overflow-hidden bg-background text-foreground",
              "md:rounded-lg md:border-2 md:border-[var(--pd-shell-ink)]"
            )}
          >
            {poweredOn && (
              <div
                aria-hidden="true"
                className="pd-crt-glass-rim pointer-events-none absolute inset-0 z-30"
              />
            )}
            {poweredOn && scanlines && (
              <div
                aria-hidden="true"
                className="pd-crt-scanlines pointer-events-none absolute inset-0 z-30 opacity-35"
              />
            )}

            {/* Classic Macintosh System Top Bar (brand + machine audio/mode indicators only) */}
            <header
              className={cn(
                "sticky top-0 z-20 flex h-10 shrink-0 items-center justify-between gap-3 border-b px-3 sm:px-4",
                "bg-[var(--pd-shell-plastic-highlight)] text-[var(--pd-shell-ink)]",
                "dark:bg-[var(--pd-shell-crt-menubar)] dark:text-[var(--pd-shell-crt-menubar-ink)]"
              )}
            >
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    play("press");
                    setMobileMenuOpen((v) => !v);
                  }}
                  aria-expanded={mobileMenuOpen}
                  aria-label="Toggle machine navigation"
                  className="inline-flex size-8 items-center justify-center rounded-sm border border-current/30 bg-black/5 lg:hidden focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
                >
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
                    <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
                  </svg>
                </button>

                <Link
                  href="/"
                  onClick={() => {
                    setWindowMinimized(false);
                    play("press");
                  }}
                  className="flex items-center gap-2 font-display text-sm font-bold tracking-tight"
                >
                  <PixelBot state={agentState} variant="mark" size="sm" hideLabel />
                  <span className="truncate">PixelDosa</span>
                </Link>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute machine audio" : "Mute machine audio"}
                  className="inline-flex h-7 items-center gap-1.5 rounded-sm border border-current/25 bg-black/10 px-2 font-mono text-[0.6875rem] font-semibold focus-visible:outline-none focus-visible:ring-[2px] focus-visible:ring-current"
                >
                  <span>{muted || volume === 0 ? "MUTE" : "VOL"}</span>
                  <span aria-hidden="true" className="flex items-end gap-0.5">
                    {VOLUME_STEPS.slice(0, 5).map((step) => (
                      <span
                        key={step}
                        className={cn(
                          "w-1 rounded-[1px]",
                          step === 1 ? "h-1.5" : step === 2 ? "h-2" : step === 3 ? "h-2.5" : step === 4 ? "h-3" : "h-3.5",
                          !muted && volume >= step ? "bg-current" : "bg-current/25"
                        )}
                      />
                    ))}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={toggleMode}
                  aria-label={`Switch display mode (currently ${mode})`}
                  className="inline-flex h-7 items-center rounded-sm border border-current/25 bg-black/10 px-2.5 font-mono text-[0.6875rem] font-semibold uppercase focus-visible:outline-none focus-visible:ring-[2px] focus-visible:ring-current"
                >
                  {mode === "phosphor" ? "PHOSPHOR" : "MAC OS"}
                </button>
              </div>
            </header>

            {mobileMenuOpen && (
              <div className="border-b bg-card p-2 lg:hidden">
                <FolderNavigation
                  pathname={pathname}
                  onNavigate={() => play("press")}
                  layout="mobile"
                />
              </div>
            )}

            {!poweredOn ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 bg-background p-8 text-center">
                <PixelBot state="idle" size="lg" hideLabel />
                <div className="max-w-md space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    PD-01 // Standby Mode
                  </p>
                  <h1 className="font-display text-2xl font-semibold tracking-tight">
                    Display is powered down
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    Your navigation state and component examples remain preserved. Press Power to boot the display back on.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={togglePower}
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-foreground bg-[var(--agent-done)] px-5 text-sm font-semibold text-primary-foreground shadow-[0_2px_0_0_var(--foreground)] active:translate-y-[1px]"
                >
                  Power On PD-01
                </button>
              </div>
            ) : (
              /* Dithered Horizon Desktop + Single Clean OS Window */
              <div className="pd-os-desktop relative flex min-h-0 flex-1 flex-col overflow-hidden p-0 sm:p-3 lg:p-4">
                <DitherBackdrop />

                <div className="relative z-10 flex min-h-0 flex-1 gap-3">
                  <FolderNavigation
                    pathname={pathname}
                    onNavigate={() => play("press")}
                    layout="desktop"
                  />

                  {windowMinimized ? (
                    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
                      <div className="rounded-lg border-2 border-foreground bg-card p-6 shadow-[4px_4px_0_0_var(--pd-shell-ink)]">
                        <PixelBot state="idle" size="md" showMessage layout="stacked" />
                        <button
                          type="button"
                          onClick={() => {
                            setWindowMinimized(false);
                            play("accepted");
                          }}
                          className="mt-4 inline-flex h-9 items-center rounded-md border border-foreground bg-[var(--highlight)] px-4 text-xs font-semibold text-[var(--highlight-foreground)] shadow-[0_2px_0_0_var(--foreground)]"
                        >
                          Reopen PixelDosa Window
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="pd-os-window relative flex min-h-0 flex-1 flex-col overflow-hidden bg-background sm:rounded-lg sm:border-2 sm:border-foreground">
                      {/* Classic Mac Title Bar with Traffic-Light Window Controls */}
                      <div className="pd-os-titlebar hidden items-center justify-between gap-3 border-b border-foreground/30 px-3 py-1.5 text-[var(--pd-shell-ink)] dark:text-foreground sm:flex">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setWindowMinimized(true);
                              play("press");
                            }}
                            aria-label="Minimize window"
                            className="size-3 rounded-full border border-foreground/60 bg-[var(--agent-blocked)] transition-transform hover:scale-110"
                          />
                          <button
                            type="button"
                            onClick={toggleMode}
                            aria-label="Toggle Phosphor CRT or Mac Paper OS mode"
                            className="size-3 rounded-full border border-foreground/60 bg-[var(--highlight)] transition-transform hover:scale-110"
                          />
                          <span
                            aria-hidden="true"
                            className="size-3 rounded-full border border-foreground/60 bg-[var(--agent-done)]"
                          />
                        </div>

                        <span className="truncate font-mono text-xs font-semibold tracking-wide">
                          PixelDosa UI — The Agentic Component System
                        </span>

                        <span className="font-mono text-[0.6875rem] opacity-70">v0.1.0</span>
                      </div>

                      {/* The docs keep their own component sidebar; machine navigation lives above. */}
                      <div
                        ref={scrollViewportRef}
                        className="min-h-0 min-w-0 flex-1 overflow-x-hidden md:overflow-y-auto"
                      >
                        {children}
                      </div>

                      {/* OS Window Status Bar */}
                      <div className="hidden items-center justify-between border-t bg-muted/60 px-3 py-1 font-mono text-[0.6875rem] text-muted-foreground sm:flex">
                        <span>{activeFileLabel(pathname)}</span>
                        <div className="flex items-center gap-3">
                          <span className="font-mono tabular-nums">Lv. {level} · {xp}/1,000 XP</span>
                          <span>React · TypeScript</span>
                          <span className="flex items-center gap-1.5 text-foreground">
                            <span className={cn("size-2 rounded-full", statusLedColor(agentState))} />
                            {activeMeta.label}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Physical Hardware Control Deck */}
        <footer
          aria-label="Hardware machine controls"
          className="hidden flex-wrap items-center justify-between gap-3 px-2 pt-2.5 md:flex"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <ChassisScrew />
            <button
              type="button"
              onClick={togglePower}
              aria-pressed={poweredOn}
              className={cn(
                "pd-hw-key inline-flex h-11 items-center gap-2 rounded-md border-2 border-[var(--pd-shell-ink)] px-3 font-mono text-xs font-bold uppercase tracking-wider text-[var(--pd-shell-ink)] transition-transform",
                "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
                !poweredOn && "opacity-75"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "size-2.5 rounded-full border border-[var(--pd-shell-ink)] shadow-[inset_0_1px_1px_white]",
                  poweredOn ? "bg-[var(--agent-done)]" : "bg-[var(--agent-blocked)]"
                )}
              />
              POWER {poweredOn ? "ON" : "OFF"}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-pressed={!muted}
              className="pd-hw-key inline-flex h-11 items-center gap-2 rounded-md border-2 border-[var(--pd-shell-ink)] px-3 font-mono text-xs font-bold uppercase tracking-wider text-[var(--pd-shell-ink)] transition-transform focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
            >
              SOUND: {muted || volume === 0 ? "MUTED" : "ON"}
            </button>

            <div
              role="group"
              aria-label="Master volume (0 to 7)"
              className="pd-hw-recess flex h-11 items-center gap-1.5 rounded-md border-2 border-[var(--pd-shell-ink)] px-2.5"
            >
              <span className="font-mono text-[0.6875rem] font-bold uppercase text-[var(--pd-shell-ink)]">
                VOL
              </span>
              <div className="flex items-center gap-1">
                {VOLUME_STEPS.map((step) => {
                  const active = !muted && volume >= step;
                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={() => setVolume(step)}
                      aria-label={`Set volume to ${step} of 7`}
                      aria-pressed={volume === step && !muted}
                      className={cn(
                        "h-6 w-2.5 rounded-[2px] border border-[var(--pd-shell-ink)] transition-colors",
                        active
                          ? "bg-[var(--pd-shell-key-yellow)] shadow-[inset_0_1px_0_white,0_1px_0_var(--pd-shell-ink)]"
                          : "bg-[var(--pd-shell-plastic)] shadow-inner"
                      )}
                    />
                  );
                })}
              </div>
              <span className="ml-1 font-mono text-[0.6875rem] font-bold tabular-nums text-[var(--pd-shell-ink)]">
                {muted ? 0 : volume}/7
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleMode}
              className="pd-hw-key inline-flex h-11 items-center gap-2 rounded-md border-2 border-[var(--pd-shell-ink)] px-3 font-mono text-xs font-bold uppercase tracking-wider text-[var(--pd-shell-ink)] transition-transform focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
            >
              MODE: {mode === "phosphor" ? "PHOSPHOR" : "MAC OS"}
            </button>

            <button
              type="button"
              onClick={toggleScanlines}
              aria-pressed={scanlines}
              className="pd-hw-key inline-flex h-11 items-center gap-2 rounded-md border-2 border-[var(--pd-shell-ink)] px-3 font-mono text-xs font-bold uppercase tracking-wider text-[var(--pd-shell-ink)] transition-transform focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
            >
              SCAN: {scanlines ? "ON" : "OFF"}
            </button>
            <ChassisScrew />
          </div>
        </footer>
      </div>
    </div>
  );
}
