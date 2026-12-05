import type { Metadata } from "next";

import { ComponentsBrowser, type ComponentBrowserItem } from "@/components/components-browser";
import { groupFor } from "@/lib/component-groups";
import { getNewComponents } from "@/lib/changelog";
import { getComponentDoc } from "@/lib/docs";
import { getComponents, installCommand } from "@/lib/registry";

export const metadata: Metadata = {
  title: "Components",
  description: "Every PixelDosa UI component, browsable with a live preview.",
};

export default function ComponentsIndexPage() {
  const recent = getNewComponents();
  const items: ComponentBrowserItem[] = getComponents().map((item) => ({
    name: item.name,
    title: item.title,
    summary: getComponentDoc(item.name)?.frontmatter.description || item.description,
    group: groupFor(item),
    category: item.categories?.[0] ?? "content",
    isNew: recent.has(item.name),
    installCmd: installCommand(item.name),
  }));

  return <ComponentsBrowser items={items} />;
}
