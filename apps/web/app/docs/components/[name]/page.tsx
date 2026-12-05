import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

import { Button } from "@pixeldosa/ui";

import { CodeBlock } from "@/components/code-block";
import { CopyMarkdownButton } from "@/components/copy-markdown-button";
import { ExamplePreview } from "@/components/example-preview";
import { demoExamples } from "@/components/registry-demos";
import { buildComponentMarkdown, getComponentDoc } from "@/lib/docs";
import {
  DOCUMENTED_TYPES,
  getAdjacentComponents,
  getComponents,
  getExampleExtras,
  getExampleSource,
  getRegistryItem,
  installCommand,
  isPro,
  PRO_REGISTRY_CONFIG,
  type RegistryItem,
} from "@/lib/registry";
import { mdxComponents } from "@/components/mdx-components";
import { SketchRule } from "@/components/sketch";

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-4">
      <path
        d={direction === "left" ? "M19 12H5m0 0 7-7m-7 7 7 7" : "M5 12h14m0 0-7-7m7 7-7 7"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Steps to the neighbouring component in the sidebar's title-sorted order. */
function NavArrow({ item, direction }: { item: RegistryItem | null; direction: "left" | "right" }) {
  const label = direction === "left" ? "Previous component" : "Next component";

  if (!item) {
    return (
      <Button variant="ghost" size="icon" disabled aria-label={label}>
        <ArrowIcon direction={direction} />
      </Button>
    );
  }

  return (
    <Button asChild variant="ghost" size="icon" aria-label={`${label}: ${item.title}`}>
      <Link href={`/docs/components/${item.name}`}>
        <ArrowIcon direction={direction} />
      </Link>
    </Button>
  );
}

type Params = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return getComponents().map((item) => ({ name: item.name }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { name } = await params;
  const item = getRegistryItem(name);
  if (!item) return {};

  return { title: item.title, description: item.description };
}

export default async function ComponentDocPage({ params }: Params) {
  const { name } = await params;
  const item = getRegistryItem(name);
  const doc = getComponentDoc(name);

  if (!item || !DOCUMENTED_TYPES.includes(item.type)) notFound();

  const { prev, next } = getAdjacentComponents(name);
  const markdown = buildComponentMarkdown(item, doc);
  const examples = demoExamples[name] ?? [];
  const exampleExtras = [...new Set(examples.flatMap((example) => getExampleExtras(name, example.slug)))].sort();

  return (
    <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-x-8 gap-y-8 xl:grid-cols-[minmax(0,1fr)_minmax(360px,42%)]">
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <Link href="/docs/components" className="hover:text-foreground">
              &gt; Components
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-foreground">{item.title}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-sm border border-[var(--agent-done)]/50 bg-[var(--agent-done-soft)] px-2 py-0.5 font-mono text-[0.6875rem] font-medium text-[var(--agent-done)]">
              Stable
            </span>
            <span className="rounded-sm border bg-card px-2 py-0.5 font-mono text-[0.6875rem] text-muted-foreground">
              v0.1.0
            </span>
            <div className="flex items-center gap-1">
              <NavArrow item={prev} direction="left" />
              <NavArrow item={next} direction="right" />
            </div>
          </div>
        </div>

        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {item.title}
        </h1>
        <SketchRule className="mt-2" />
        <p className="mt-3 max-w-xl text-muted-foreground text-pretty">
          {doc?.frontmatter.description || item.description}
        </p>

        <div className="mt-5">
          <CopyMarkdownButton markdown={markdown} />
        </div>

      </div>

      <aside
        aria-label="Component preview and code"
        className="min-w-0 xl:sticky xl:top-3 xl:row-span-2 xl:h-[calc(100dvh-7rem)] xl:min-h-0 xl:overflow-y-auto"
      >
        {examples.length > 0 ? (
          <div className="flex flex-col gap-4">
            {examples.map((example) => {
              const Render = example.render;
              return (
                <ExamplePreview
                  key={example.slug}
                  title={examples.length > 1 ? example.title : null}
                  preview={<Render />}
                  source={getExampleSource(name, example.slug)}
                  fillHeight={examples.length === 1}
                />
              );
            })}
          </div>
        ) : (
          <ExamplePreview
            title={null}
            preview={(
              <p className="max-w-xs text-center text-sm text-muted-foreground">
                This component does not have a live example yet.
              </p>
            )}
            source={null}
            fillHeight
          />
        )}
      </aside>

        <article className="mt-0 min-w-0 max-w-3xl xl:row-start-2">
          {/* 2. Install */}
          <section>
            <h2 id="installation" className="scroll-mt-20 text-xl font-medium tracking-tight">
              Installation
            </h2>
            <div className="mt-3">
              <CodeBlock code={installCommand(item.name)} language="bash" />
            </div>
            {isPro(item) ? (
              <div className="mt-4 flex flex-col gap-2">
                <p className="text-sm text-muted-foreground text-pretty">
                  A PixelDosa UI Pro component, so it installs with a licence key. Add both registries
                  to <code className="font-mono">components.json</code>, and put your key in{" "}
                  <code className="font-mono">.env.local</code> as{" "}
                  <code className="font-mono">PIXELDOSA_PRO_KEY</code>.
                </p>
                <CodeBlock code={PRO_REGISTRY_CONFIG} language="json" />
              </div>
            ) : null}
            {exampleExtras.length > 0 ? (
              <div className="mt-4 flex flex-col gap-2">
                <p className="text-sm text-muted-foreground text-pretty">
                  The example above also uses{" "}
                  {exampleExtras.map((extra, index) => (
                    <span key={extra}>
                      {index > 0 ? (index === exampleExtras.length - 1 ? " and " : ", ") : null}
                      <Link href={`/docs/components/${extra}`} className="text-foreground underline underline-offset-4">
                        {getRegistryItem(extra)?.title ?? extra}
                      </Link>
                    </span>
                  ))}
                  . To copy it as-is, install everything it needs:
                </p>
                <CodeBlock code={installCommand([item.name, ...exampleExtras])} language="bash" />
              </div>
            ) : null}
            {item.docs ? (
              <p className="mt-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground text-pretty">
                {item.docs}
              </p>
            ) : null}
          </section>

          {/* 3 + 4. Usage and props, authored in MDX */}
          {doc ? (
            <section className="mt-10">
              <MDXRemote
                source={doc.body}
                components={mdxComponents}
                options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
              />
            </section>
          ) : null}

          {/* 5. Engineering Notes — sourced from meta.engineeringNotes, never retyped */}
          {item.meta?.engineeringNotes ? (
            <section className="pd-reveal mt-12 rounded-xl border border-dashed bg-card p-6">
              <p className="font-hand text-base text-muted-foreground">why it's built this way</p>
              <h2 id="engineering-notes" className="scroll-mt-20 text-xl font-medium tracking-tight">
                Engineering Notes
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                {item.meta.engineeringNotes}
              </p>
            </section>
          ) : null}

          {/* 6. Motion Notes */}
          {item.meta?.motionNotes ? (
            <section className="pd-reveal mt-4 rounded-xl border border-dashed bg-card p-6">
              <p className="font-hand text-base text-muted-foreground">how it moves, and when it doesn't</p>
              <h2 id="motion-notes" className="scroll-mt-20 text-xl font-medium tracking-tight">
                Motion Notes
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                {item.meta.motionNotes}
              </p>
            </section>
          ) : null}
        </article>
    </div>
  );
}
