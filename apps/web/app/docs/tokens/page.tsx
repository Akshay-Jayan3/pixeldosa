import {
  colorsDark,
  colorsLight,
  radius,
  shellColors,
  spacing,
} from "@pixeldosa/tokens";

export default function DesignTokensPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 p-4 sm:p-6 lg:p-8">
      <header className="space-y-2 border-b pb-4">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          &gt; Docs / Design Tokens
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight">Design Tokens</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Semantic OKLCH tokens generated from{" "}
          <code className="rounded-sm border bg-muted px-1 py-0.5 font-mono text-xs">
            packages/tokens/src/
          </code>
          . Reusable components consume semantic colour, radius, spacing, and motion tokens;
          machine-shell tokens stay isolated to the presentation housing.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Agent Status Markers
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: "agent-working", role: "Working / Busy", css: "var(--agent-working)" },
            { name: "agent-waiting", role: "Needs You / Approval", css: "var(--agent-waiting)" },
            { name: "agent-blocked", role: "Blocked / Error", css: "var(--agent-blocked)" },
            { name: "agent-done", role: "Completed / Handover", css: "var(--agent-done)" },
          ].map((marker) => (
            <div key={marker.name} className="rounded-lg border bg-card p-3">
              <div
                className="h-12 w-full rounded-md border"
                style={{ backgroundColor: marker.css }}
              />
              <p className="mt-2 font-mono text-xs font-semibold">--{marker.name}</p>
              <p className="text-xs text-muted-foreground">{marker.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Semantic Surface &amp; Ink Tokens (Phosphor Dark vs Paper Light)
        </h2>
        <div className="overflow-x-auto rounded-lg border bg-card">
          <table className="w-full text-left text-xs">
            <thead className="border-b bg-muted/60 font-mono uppercase text-muted-foreground">
              <tr>
                <th className="px-3 py-2">Token</th>
                <th className="px-3 py-2">Light (Paper OS)</th>
                <th className="px-3 py-2">Dark (Phosphor CRT)</th>
              </tr>
            </thead>
            <tbody className="divide-y font-mono">
              {Object.keys(colorsLight).map((key) => {
                const k = key as keyof typeof colorsLight;
                return (
                  <tr key={key}>
                    <td className="px-3 py-2 font-semibold text-foreground">--{key}</td>
                    <td className="px-3 py-2 text-muted-foreground">{colorsLight[k]}</td>
                    <td className="px-3 py-2 text-muted-foreground">{colorsDark[k]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border bg-card p-4">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Hardware Shell Tokens (Isolated)
          </h2>
          <div className="mt-3 space-y-2">
            {Object.entries(shellColors).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className="size-4 shrink-0 rounded-xs border"
                    style={{ backgroundColor: value }}
                  />
                  <code className="font-mono">--pd-{key}</code>
                </div>
                <span className="truncate font-mono text-[0.6875rem] text-muted-foreground">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border bg-card p-4">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Radius Scale
            </h2>
            <div className="mt-3 space-y-1.5 font-mono text-xs">
              {Object.entries(radius).map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <span className="text-muted-foreground">{k}</span>
                  <span>{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border bg-card p-4">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
              4px Spacing Base
            </h2>
            <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-xs">
              {Object.entries(spacing).map(([k, v]) => (
                <div key={k} className="rounded-sm border bg-background px-2 py-1">
                  <span className="text-muted-foreground">{k}:</span> {v}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
