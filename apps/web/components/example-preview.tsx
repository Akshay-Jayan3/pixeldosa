"use client";

import * as React from "react";

import { CodeBlock } from "@/components/code-block";
import { cn } from "@/lib/utils";

const TABS = ["preview", "code"] as const;
type Tab = (typeof TABS)[number];

type ExamplePreviewProps = {
  /**
   * Only set when a component has more than one example, where the label is
   * what tells them apart. A single example needs no title — "Overview" above
   * the one and only preview is noise.
   */
  title: string | null;
  /**
   * Already-rendered JSX, not a component reference — the page that calls
   * this renders the demo itself (it can, since demos are server-renderable)
   * and hands down the element. A component reference can't cross the
   * server/client boundary as a prop, but a rendered element can.
   */
  preview: React.ReactNode;
  source: string | null;
  /** Fill the available desktop workspace height rather than stopping at content height. */
  fillHeight?: boolean;
};

/**
 * Preview/Code tabs for a single example. Component docs place this panel in
 * the right workspace rail so the example stays beside the guidance while the
 * reader explores installation, props, and design notes.
 */
export function ExamplePreview({ title, preview, source, fillHeight = false }: ExamplePreviewProps) {
  const [tab, setTab] = React.useState<Tab>("preview");
  const id = React.useId();
  const tabRefs = React.useRef<Record<Tab, HTMLButtonElement | null>>({
    preview: null,
    code: null,
  });

  const tabId = (value: Tab) => `${id}-tab-${value}`;
  const panelId = `${id}-panel`;

  // Arrow keys move between tabs, which is what `role="tablist"` promises a
  // screen reader user. Without this the roles would be a lie.
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (!source) return;
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (step === 0) return;

    event.preventDefault();
    const next = TABS[(TABS.indexOf(tab) + step + TABS.length) % TABS.length]!;
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className={cn("overflow-hidden rounded-xl border-2 border-foreground/25 bg-card shadow-[inset_0_1px_0_color-mix(in_oklab,var(--background)_70%,white),0_4px_0_0_var(--border)]", fillHeight && "xl:flex xl:h-full xl:min-h-0 xl:flex-col")}>
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-foreground/20 bg-muted/40 px-3">
        <div
          role="tablist"
          aria-label={title ? `${title} view` : "Example view"}
          onKeyDown={onKeyDown}
          className="flex items-center gap-1 py-2 text-xs"
        >
          {TABS.map((value) => (
            <button
              key={value}
              type="button"
              role="tab"
              id={tabId(value)}
              aria-selected={tab === value}
              aria-controls={panelId}
              tabIndex={tab === value ? 0 : -1}
              disabled={value === "code" && !source}
              ref={(node) => {
                tabRefs.current[value] = node;
              }}
              onClick={() => setTab(value)}
              className={cn(
                "relative -mb-[1px] rounded-t-md border border-b-0 px-3 py-2 font-medium capitalize transition-[color,background-color,transform,box-shadow] duration-[var(--pd-duration-instant)]",
                "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-40",
                tab === value
                  ? "border-foreground/30 bg-card text-foreground shadow-[inset_0_1px_0_color-mix(in_oklab,var(--background)_75%,white),0_2px_0_0_var(--border)]"
                  : "border-transparent bg-transparent text-muted-foreground hover:bg-background/70 hover:text-foreground"
              )}
            >
              {value}
            </button>
          ))}
        </div>

        {title ? (
          <span className="truncate py-2.5 text-xs text-muted-foreground">{title}</span>
        ) : null}
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(tab)}
        tabIndex={-1}
        className={cn(fillHeight && "xl:flex xl:min-h-0 xl:flex-1 xl:flex-col")}
      >
        {tab === "preview" ? (
          <div className={cn("pd-preview-stage flex min-h-64 items-center justify-center overflow-auto p-6 sm:p-8", fillHeight && "xl:h-full xl:min-h-0 xl:flex-1")}>
            {preview}
          </div>
        ) : source ? (
          <CodeBlock code={source} fillHeight={fillHeight} className="rounded-none border-0" />
        ) : (
          <p className="p-5 text-sm text-muted-foreground">Code is not available for this example yet.</p>
        )}
      </div>
    </div>
  );
}
