import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Button } from "@pixeldosa/ui";

import { CodeBlock } from "@/components/code-block";
import { ExamplePreview } from "@/components/example-preview";
import { demoExamples } from "@/components/registry-demos";
import { SketchRule } from "@/components/sketch";
import {
  DOCUMENTED_TYPES,
  getComponents,
  getExampleExtras,
  getExampleSource,
  getRegistryItem,
  installCommand,
} from "@/lib/registry";

type Params = { params: Promise<{ name: string; example: string }> };

export function generateStaticParams() {
  return getComponents().flatMap((item) =>
    (demoExamples[item.name] ?? []).map((example) => ({ name: item.name, example: example.slug }))
  );
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { name, example: slug } = await params;
  const item = getRegistryItem(name);
  const example = demoExamples[name]?.find((candidate) => candidate.slug === slug);
  if (!item || !example) return {};

  return { title: `${example.title} — ${item.title}`, description: example.description };
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-4">
      <path
        d="M19 12H5m0 0 7-7m-7 7 7 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default async function ExampleDocPage({ params }: Params) {
  const { name, example: slug } = await params;
  const item = getRegistryItem(name);
  const examples = demoExamples[name] ?? [];
  const index = examples.findIndex((candidate) => candidate.slug === slug);

  if (!item || !DOCUMENTED_TYPES.includes(item.type) || index === -1) notFound();

  const example = examples[index]!;
  const source = getExampleSource(name, slug);
  const Render = example.render;
  const prev = index > 0 ? examples[index - 1] : null;
  const next = index < examples.length - 1 ? examples[index + 1] : null;

  return (
    <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-x-8 gap-y-8 xl:grid-cols-[minmax(0,1fr)_minmax(360px,42%)]">
      <div className="min-w-0">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href={`/docs/components/${name}`}>
            <ArrowIcon />
            {item.title}
          </Link>
        </Button>

        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{example.title}</h1>
        <SketchRule className="mt-2" />
        <p className="mt-3 max-w-xl text-muted-foreground text-pretty">{example.description}</p>

      </div>

      <aside
        aria-label="Example preview and code"
        className="min-w-0 xl:sticky xl:top-3 xl:row-span-2 xl:h-[calc(100dvh-7rem)] xl:min-h-0 xl:overflow-y-auto"
      >
        <ExamplePreview title={example.title} preview={<Render />} source={source} fillHeight />
      </aside>

      <section className="min-w-0 max-w-3xl xl:row-start-2">
        <h2 className="text-xl font-medium tracking-tight">Install</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This example composes <code className="font-mono">{item.title}</code> — install the
          primitive, then copy the example below.
        </p>
        <div className="mt-3">
          <CodeBlock code={installCommand([name, ...getExampleExtras(name, slug)])} language="bash" />
        </div>
      </section>

      {prev || next ? (
        <div className="mt-12 flex items-center justify-between border-t pt-6">
          {prev ? (
            <Button asChild variant="ghost">
              <Link href={`/docs/components/${name}/${prev.slug}`}>← {prev.title}</Link>
            </Button>
          ) : (
            <span />
          )}
          {next ? (
            <Button asChild variant="ghost">
              <Link href={`/docs/components/${name}/${next.slug}`}>{next.title} →</Link>
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
