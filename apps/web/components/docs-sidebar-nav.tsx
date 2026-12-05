"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

type SidebarExample = { slug: string; title: string };

type SidebarItem = {
  name: string;
  title: string;
  isNew?: boolean;
  isPro?: boolean;
  examples: SidebarExample[];
};

export type SidebarCategory = {
  id: string;
  label: string;
  items: SidebarItem[];
  emptyMessage?: string;
};

export type SidebarGroup = {
  id: string;
  label: string;
  items: SidebarItem[];
  categories: SidebarCategory[];
  emptyMessage?: string;
};

/** Quiet by design: a sidebar with ten loud badges stops meaning anything. */
function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="shrink-0 rounded-sm border border-border px-1 text-[0.625rem] font-medium uppercase leading-4 tracking-wide text-muted-foreground">
      {children}
    </span>
  );
}

function ItemBadges({ item }: { item: SidebarItem }) {
  return (
    <>
      {item.isPro ? <Badge>Pro</Badge> : null}
      {item.isNew ? <Badge>New</Badge> : null}
    </>
  );
}

function ChevronIcon({
  direction = "down",
}: {
  direction?: "down" | "right" | "group";
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn(
        "size-3.5 shrink-0 transition-transform duration-(--pd-duration-instant)",
        direction === "right"
          ? "-rotate-90 group-open/category:rotate-0"
          : direction === "group"
            ? "group-open/group:rotate-180"
            : "group-open/example:rotate-180",
      )}
    >
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "block rounded-md px-3 py-1.5 text-sm transition-all duration-(--pd-duration-instant)",
        active
          ? "bg-accent text-accent-foreground shadow-[inset_2px_2px_4px_color-mix(in_oklab,var(--foreground)_16%,transparent),inset_-1px_-1px_2px_color-mix(in_oklab,var(--background)_65%,white)]"
          : "text-muted-foreground hover:bg-card hover:text-accent-foreground hover:shadow-[2px_2px_5px_color-mix(in_oklab,var(--foreground)_10%,transparent),-2px_-2px_5px_color-mix(in_oklab,var(--background)_60%,white)]",
      )}
    >
      {children}
    </Link>
  );
}

/**
 * Client component for pathname-based active-state highlighting.
 * Group and category data is supplied by the server-side DocsLayout.
 */
export function DocsSidebarNav({
  groups,
}: {
  groups: SidebarGroup[];
}) {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const isComponentCatalog = pathname.startsWith("/docs/components");

  useEffect(() => {
    if (!isComponentCatalog) return;
    const nav = navRef.current;
    if (!nav) return;
    const activeItem = nav.querySelector<HTMLElement>('[aria-current="page"]');
    if (activeItem) activeItem.scrollIntoView({ block: "nearest" });
  }, [isComponentCatalog, pathname]);

  // The catalog rail belongs to component pages. Showing it beside Agent UX,
  // tokens, or general docs made the component list look like the active page.
  if (!isComponentCatalog) return null;

  return (
    <aside aria-label="Component navigation" className="sticky top-3 hidden w-56 shrink-0 self-start md:block">
      <nav ref={navRef} aria-label="Components" className="pd-neu-panel max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain rounded-xl p-3">
        <div className="mb-3 flex items-center gap-2 border-b border-border/70 px-2 pb-3">
          <span className="grid size-7 place-items-center rounded-md border border-border bg-card text-accent-foreground shadow-[inset_1px_1px_0_color-mix(in_oklab,var(--background)_80%,white),2px_2px_4px_color-mix(in_oklab,var(--foreground)_12%,transparent)]" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="currentColor" className="size-3.5">
              <path d="M2 2h4.5v4.5H2zM9.5 2H14v4.5H9.5zM2 9.5h4.5V14H2zM9.5 9.5H14V14H9.5z" />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block font-mono text-[0.625rem] font-bold uppercase tracking-wider text-muted-foreground">Library</span>
            <span className="block truncate text-xs font-semibold text-foreground">Components</span>
          </span>
        </div>
      {/* Sidebar groups (component & block catalog) */}
      {groups.map((group) => (
        <section key={group.id} className="mt-3">
          <details open className="group/group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-md px-2 py-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-foreground hover:bg-muted/60 [&::-webkit-details-marker]:hidden">
              <span className="flex min-w-0 items-center gap-2">
                <span aria-hidden="true" className="text-muted-foreground">
                  {group.id === "components" ? (
                    <svg
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      className="size-3.5"
                    >
                      <path d="M2 2h4.5v4.5H2zM9.5 2H14v4.5H9.5zM2 9.5h4.5V14H2zM9.5 9.5H14V14H9.5z" />
                    </svg>
                  ) : group.id !== "templates" ? (
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="size-3.5"
                    >
                      <path d="m8 1.75 6 3.1-6 3.1-6-3.1 6-3.1Z" />
                      <path d="m2 7.8 6 3.1 6-3.1M2 10.75l6 3.1 6-3.1" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="size-3.5"
                    >
                      <rect
                        x="2"
                        y="2.5"
                        width="12"
                        height="11"
                        rx="1.5"
                      />
                      <path d="M2 5.5h12M5 5.5v8" />
                    </svg>
                  )}
                </span>

                <h2
                  id={`sidebar-${group.id}`}
                  className="truncate"
                >
                  {group.label}
                </h2>
              </span>

              <ChevronIcon direction="group" />
            </summary>

            {/* Categories */}
            <ul className="mt-0.5 space-y-0.5">
              {group.items.map((item) => {
                const href = `/docs/components/${item.name}`;
                const active =
                  pathname === href ||
                  pathname.startsWith(`${href}/`);

                return (
                  <li key={item.name}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                      "flex items-center justify-between gap-2 rounded-md border border-transparent py-1.5 pl-3 pr-1 text-sm transition-all duration-(--pd-duration-instant)",
                        active
                          ? "border-border/80 bg-accent font-semibold text-accent-foreground shadow-[inset_2px_2px_4px_color-mix(in_oklab,var(--foreground)_16%,transparent),inset_-1px_-1px_2px_color-mix(in_oklab,var(--background)_65%,white)]"
                          : "text-muted-foreground hover:bg-card hover:text-accent-foreground hover:shadow-[2px_2px_5px_color-mix(in_oklab,var(--foreground)_10%,transparent)]",
                      )}
                    >
                      <span className="truncate">{item.title}</span>
                      {item.isNew || item.isPro ? (
                        <span className="flex shrink-0 items-center gap-1.5">
                          <ItemBadges item={item} />
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
              {group.categories.map((category) => (
                <li key={category.id}>
                  <details open className="group/category">
                    <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-card/80 [&::-webkit-details-marker]:hidden">
                      <ChevronIcon direction="right" />
                      <span className="truncate">{category.label}</span>
                    </summary>

                    {/* One link per component */}
                    <ul className="ml-3 mt-0.5 space-y-0.5 border-l border-border/70 pl-2">
                      {category.items.map((item) => {
                        const href = `/docs/components/${item.name}`;
                        const active =
                          pathname === href ||
                          pathname.startsWith(`${href}/`);

                        return (
                          <li key={item.name}>
                            <Link
                              href={href}
                              aria-current={active ? "page" : undefined}
                              className={cn(
                                "flex items-center justify-between gap-2 rounded-md border border-transparent py-1.5 pl-2 pr-1 text-sm transition-all duration-(--pd-duration-instant)",
                                active
                                  ? "border-border/80 bg-accent font-semibold text-accent-foreground shadow-[inset_2px_2px_4px_color-mix(in_oklab,var(--foreground)_16%,transparent),inset_-1px_-1px_2px_color-mix(in_oklab,var(--background)_65%,white)]"
                                  : "text-muted-foreground hover:bg-card hover:text-accent-foreground hover:shadow-[2px_2px_5px_color-mix(in_oklab,var(--foreground)_10%,transparent)]",
                              )}
                            >
                              <span className="truncate">{item.title}</span>

                              {item.isNew || item.isPro ? (
                                <span className="flex shrink-0 items-center gap-1.5">
                                  <ItemBadges item={item} />
                                </span>
                              ) : null}
                            </Link>
                          </li>
                        );
                      })}
                      {category.emptyMessage ? (
                        <li className="px-2 py-1.5 text-xs text-muted-foreground">
                          {category.emptyMessage}
                        </li>
                      ) : null}
                    </ul>
                  </details>
                </li>
              ))}
            </ul>

            {group.emptyMessage ? (
              <p className="px-2 py-1 text-xs text-muted-foreground">
                {group.emptyMessage}
              </p>
            ) : null}
          </details>
        </section>
      ))}
      </nav>
    </aside>
  );
}
