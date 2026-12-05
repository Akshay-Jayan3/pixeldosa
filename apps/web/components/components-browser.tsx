"use client";

import * as React from "react";
import Link from "next/link";
import { Button, GameDialog, SteppedProgress } from "@pixeldosa/ui";

import { usePixelSound } from "@/components/machine/sound-provider";
import { cn } from "@/lib/utils";

export type ComponentBrowserItem = {
  name: string;
  title: string;
  summary: string;
  group: string;
  category: string;
  isNew: boolean;
  installCmd: string;
};

const FILTERS = [
  { id: "all", label: "All" },
  { id: "ai-assisted", label: "Agent" },
  { id: "actions", label: "Inputs" },
  { id: "feedback", label: "Feedback" },
  { id: "overlays", label: "Navigation" },
  { id: "content", label: "Surface" },
  { id: "blocks", label: "Blocks" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

export function ComponentsBrowser({ items }: { items: ComponentBrowserItem[] }) {
  const { play } = usePixelSound();
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState<FilterId>("all");
  const [copiedName, setCopiedName] = React.useState<string | null>(null);
  const [toggleDemo, setToggleDemo] = React.useState(true);
  const [sizeDemo, setSizeDemo] = React.useState<"sm" | "default" | "lg">("default");

  const counts = React.useMemo(() => {
    const map: Record<FilterId, number> = {
      all: items.length,
      "ai-assisted": 0,
      actions: 0,
      feedback: 0,
      overlays: 0,
      content: 0,
      blocks: 0,
    };
    for (const item of items) {
      if (item.group === "blocks") map.blocks++;
      if (item.category === "ai-assisted") map["ai-assisted"]++;
      else if (item.category === "actions" || item.category === "forms") map.actions++;
      else if (item.category === "feedback") map.feedback++;
      else if (item.category === "overlays") map.overlays++;
      else if (item.category === "content") map.content++;
    }
    return map;
  }, [items]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesFilter =
        filter === "all" ||
        (filter === "blocks" && item.group === "blocks") ||
        (filter === "actions" && (item.category === "actions" || item.category === "forms")) ||
        item.category === filter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [items, filter, query]);

  const copyInstall = (name: string, cmd: string) => {
    play("accepted");
    void navigator.clipboard?.writeText(cmd);
    setCopiedName(name);
    window.setTimeout(() => setCopiedName((c) => (c === name ? null : c)), 1600);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-6 p-2 sm:p-3">
      {/* Header matching Image 5 */}
      <header className="pd-neu-panel flex flex-col gap-4 rounded-xl border-b p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            &gt; Components
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            UI Library ✨
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground">
            Tactile, accessible, and agent-ready components built with semantic tokens and the
            shadcn registry protocol.
          </p>
        </div>

        <div className="w-full sm:w-64">
          <label htmlFor="pd-comp-search" className="sr-only">
            Search components
          </label>
          <input
            id="pd-comp-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search components..."
            className="h-10 w-full rounded-md border border-input bg-background px-3 font-mono text-xs text-foreground shadow-[inset_2px_2px_4px_color-mix(in_oklab,var(--foreground)_10%,transparent),inset_-1px_-1px_3px_color-mix(in_oklab,var(--background)_70%,white)] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
          />
        </div>
      </header>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Component categories">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setFilter(f.id);
                play("press");
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-all duration-[var(--pd-duration-instant)]",
                active
                  ? "border-foreground bg-[var(--pd-shell-crt-active)] text-[var(--pd-shell-crt-active-ink)] shadow-[inset_2px_2px_4px_color-mix(in_oklab,var(--foreground)_18%,transparent),inset_-1px_-1px_2px_color-mix(in_oklab,var(--background)_55%,white)]"
                  : "bg-card text-muted-foreground shadow-[2px_2px_5px_color-mix(in_oklab,var(--foreground)_10%,transparent),-2px_-2px_5px_color-mix(in_oklab,var(--background)_55%,white)] hover:bg-accent hover:text-foreground"
              )}
            >
              <span>{f.label}</span>
              <span className="font-mono text-[0.6875rem] tabular-nums opacity-75">
                {counts[f.id]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Tactile Specimen Strip (inspired by Image 5's Bento) */}
      {filter === "all" && !query && (
        <section
          aria-label="Interactive component highlights"
          className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
        >
          {/* Button + Toggle Tile */}
          <div className="pd-tactile-card flex flex-col justify-between gap-4 rounded-lg border bg-card p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold">Button &amp; Size</span>
              <Link
                href="/docs/components/button"
                className="font-mono text-[0.6875rem] text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Open
              </Link>
            </div>
            <div className="pd-preview-stage flex flex-wrap items-center justify-center gap-2 rounded-md border p-4">
              <Button variant="hardware" size={sizeDemo} onClick={() => play("accepted")}>
                ▶ Run Agent
              </Button>
              <Button variant="secondary" size={sizeDemo} onClick={() => play("press")}>
                Secondary
              </Button>
              <Button variant="ghost" size={sizeDemo} onClick={() => play("press")}>
                Ghost
              </Button>
            </div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1">
                {(["sm", "default", "lg"] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => {
                      setSizeDemo(sz);
                      play("press");
                    }}
                    className={cn(
                      "rounded-sm border px-2 py-0.5 font-mono text-[0.6875rem] uppercase",
                      sizeDemo === sz
                        ? "border-foreground bg-[var(--pd-shell-crt-active)] text-[var(--pd-shell-crt-active-ink)]"
                        : "bg-background text-muted-foreground"
                    )}
                  >
                    {sz === "default" ? "M" : sz}
                  </button>
                ))}
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={toggleDemo}
                onClick={() => {
                  setToggleDemo((v) => !v);
                  play("press");
                }}
                className="inline-flex items-center gap-2 font-mono text-[0.6875rem]"
              >
                <span>Sound</span>
                <span
                  className={cn(
                    "inline-flex h-5 w-9 items-center rounded-full border border-foreground p-0.5 transition-colors",
                    toggleDemo ? "bg-[var(--pd-shell-crt-active)] justify-end" : "bg-muted justify-start"
                  )}
                >
                  <span className="size-3.5 rounded-full border border-foreground bg-card" />
                </span>
              </button>
            </div>
          </div>

          {/* Stepped Progress Tile */}
          <div className="pd-tactile-card flex flex-col justify-between gap-4 rounded-lg border bg-card p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold">Stepped Progress</span>
              <Link
                href="/docs/components/stepped-progress"
                className="font-mono text-[0.6875rem] text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Open
              </Link>
            </div>
            <SteppedProgress
              value={3}
              total={5}
              label="Step 3 of 5"
              meta="72%"
              steps={[
                { id: "1", label: "Parse tokens", status: "done" },
                { id: "2", label: "Build primitives", status: "done" },
                { id: "3", label: "Verify a11y", status: "active" },
              ]}
            />
          </div>

          {/* Agent Kit / Game Dialog Tile */}
          <div className="pd-tactile-card flex flex-col justify-between gap-3 rounded-lg border bg-card p-4 md:col-span-2 xl:col-span-1">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold">Game Dialog</span>
              <Link
                href="/docs/components/game-dialog"
                className="font-mono text-[0.6875rem] text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Open
              </Link>
            </div>
            <GameDialog
              variant="quest"
              title="Agent Kit"
              botState="idle"
              message="Prebuilt agent UI components ready for your product."
              primaryLabel="Explore →"
              onPrimaryAction={() => {
                play("accepted");
                setFilter("ai-assisted");
              }}
            />
          </div>
        </section>
      )}

      {/* Searchable Component Registry Grid */}
      <section aria-label="All components" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.name}
            className="pd-tactile-card group flex flex-col justify-between gap-3 rounded-lg border bg-card p-4 transition-transform duration-[var(--pd-duration-instant)] hover:-translate-y-0.5"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <Link
                  href={`/docs/components/${item.name}`}
                  onClick={() => play("press")}
                  className="font-display text-base font-bold tracking-tight text-foreground hover:underline"
                >
                  {item.title}
                </Link>
                <div className="flex items-center gap-1.5">
                  {item.isNew && (
                    <span className="pd-retro-jiggle rounded-sm border border-foreground bg-[var(--pd-shell-crt-active)] px-1.5 py-0.5 font-mono text-[0.625rem] font-semibold uppercase text-[var(--pd-shell-crt-active-ink)]">
                      New
                    </span>
                  )}
                  <span className="rounded-sm border bg-muted px-1.5 py-0.5 font-mono text-[0.625rem] uppercase text-muted-foreground">
                    {item.group === "blocks" ? "Block" : item.category}
                  </span>
                </div>
              </div>
              <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 border-t pt-2.5">
              <Link
                href={`/docs/components/${item.name}`}
                onClick={() => play("press")}
                className="font-mono text-xs font-semibold text-foreground underline underline-offset-4"
              >
                Preview &amp; Docs →
              </Link>
              <button
                type="button"
                onClick={() => copyInstall(item.name, item.installCmd)}
                className="rounded-sm border bg-background px-2 py-1 font-mono text-[0.6875rem] text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                {copiedName === item.name ? "Copied!" : "Copy CLI"}
              </button>
            </div>
          </div>
        ))}
      </section>

      {filtered.length === 0 && (
        <div className="rounded-lg border border-dashed bg-card p-8 text-center">
          <p className="font-display text-lg font-semibold">No components match &ldquo;{query}&rdquo;</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Try clearing the search query or switching to the All tab.
          </p>
        </div>
      )}
    </div>
  );
}
