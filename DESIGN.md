# PixelDosa — DESIGN.md (LOCKED SPEC · PD-01)

A design engineering system for human-centered AI products. This file is the **locked
standing reference** for visual identity, UI/UX rules, and taste — check it before
generating, evolving, or reviewing any component or screen. Where `DESIGN.md` and
`SKILL.md` overlap, `SKILL.md` governs *process* (research → plan → build → QA); this
file governs *what the result looks, sounds, and feels like*.

Format follows the [DESIGN.md convention](https://github.com/voltagent/awesome-design-md)
— machine-readable tokens paired with human-readable rationale.

---

## 1. Identity & Proportions (75 / 15 / 10)

**Vintage machine on the outside. Modern, tactile Macintosh OS software on the inside.**

PixelDosa follows an explicit creative balance across every screen:

- **75% Classic Macintosh Interface:** Warm cream/parchment surfaces (`#F6F1E7`),
  crisp dark ink borders, tactile 3D button bevels (`0 2px 0 0`), clear folder tabs,
  monospace file metadata, and sharp readable typography.
- **15% Pixel-Art Personality:** `Pixel Bot` CRT companion, crisp pixel-grid badges,
  dithered ordered-Bayer horizon wallpapers, and subtle restrained scanlines.
- **10% Game-Inspired Interactions:** Stepped progress meters, exploration XP/levels,
  optional quest checklists, `Game Dialog`, and honest machine failure patterns
  (`Cartridge Tilt`, `Loop Trap`, `Inventory Full`, `Checkpoint Continue`,
  `System Overload`).

PixelDosa has two distinct visual layers:

- **The machine shell (`apps/web`)** is the permanent physical identity: warm vintage
  plastic, graphite bezel, mechanical `POWER` / `SOUND` / `VOL 0–7` / `MODE` / `SCAN`
  controls, status LEDs, and internal OS window scrolling so the hardware stays anchored.
- **The OS display (`packages/ui`)** is the reusable product: crisp, accessible,
  tactile React + Tailwind components that install cleanly via `shadcn add` without
  importing the CRT shell.

Inside the display, **Mac Paper OS** (`oklch(0.962 0.015 84)`) is the default mode,
paired with **Phosphor CRT** (`oklch(0.165 0.018 228)`) via the physical `MODE` switch.
Signature accents stay disciplined: **Periwinkle-Purple** (`illustration-lilac`, `secondary`,
`accent`) marks active selection, secondary tactile pills, and focus rings; **Sunny
Yellow** (`highlight`, `illustration-butter`) marks primary `Run Agent` hardware CTAs and
highlighted machine keys; **Mint** (`agent-done`) marks stable/success feedback; **Blue**
(`agent-working`) marks ongoing work; and **Red** (`agent-blocked`) marks errors.

Creative-coding backdrops (4×4 Bayer ordered-dither canvas horizons) must stay
lightweight (<3 KB, tiny offscreen raster scaled with `pixelated`, paused when hidden
or under `prefers-reduced-motion`) so initial paint remains instant. Hover-only NeoCities
micro-jiggle (`.pd-retro-jiggle`) is permitted strictly on small interactive icons and
badges with `prefers-reduced-motion: reduce` fallback.

---

## 1a. Machine shell

The shell must establish nostalgia without compromising navigation or readability.
It is presentation hardware, not a decorative replacement for the component system.
The component library remains independently reusable and must never require importing
the shell.

### Physical direction

- Use warm beige or slightly yellowed plastic for the hardware face and graphite,
  navy, or charcoal for the deep display bezel.
- Use tactile borders, subtle panel divisions, recessed areas, small screws, and
  restrained hardware labels.
- Use physical-looking power, sound, mode, and status controls.
- Use a seven-step volume control for master audio. It must start quiet and must not
  produce sound before a user interaction allows it.
- Show status with text as well as light, pixels, or colour.
- Use speaker grille patterns and tiny manufacturer-style annotations selectively.
- Keep scanlines, pixel texture, curvature, and CRT effects restrained. Text, code,
  controls, and documentation must remain sharp and usable.

### Hardware controls

Every shell control must perform a real action:

- **POWER** controls the PixelDosa machine experience, not the user's underlying work.
- **SOUND** toggles master audio and opens or updates sound preferences.
- **VOLUME** changes volume in seven discrete steps.
- **MODE** switches between available machine/display modes.
- **STATUS** reports whether the application or relevant agent session is active.

Decorative controls are not allowed. An element that resembles a button or switch must
behave as one. Controls need visible focus, a minimum 44×44px target, and a state
announced by text or ARIA.

### Shell scope

Keep these concerns outside the distributable UI registry packages:

- `PixelDosaMachine`
- `HardwareFrame`
- `BrandPanel`
- `CRTBezel`
- `CRTDisplay`
- `HardwareControls`
- `SoundEngine`

Keep component primitives inside `packages/ui/src/registry`. A developer must be able
to use a PixelDosa component without importing the CRT or web sound engine.

### CRT display navigation

The CRT contains the working application and component system. Suggested navigation:
`Overview`, `Components`, `Agent Experience`, `Game UI`, `Hardware Controls`,
`Failure & Recovery`, `Sound Lab`, `Motion Lab`, `Design Tokens`, and `Documentation`.

Navigation should feel like a compact vintage operating system while remaining keyboard,
screen-reader, pointer, and touch friendly. Component pages keep preview, variants,
states, controls, code, usage, accessibility, and motion behavior easy to discover.

### Responsive behavior

- **Desktop:** show the full machine experience, including visible hardware and controls.
- **Tablet:** simplify the frame while giving the CRT most of the available width.
- **Mobile:** use a compact device-inspired application layout. Prioritize readable
  components over reproducing a miniature desktop CRT.

The shell may become more compact or shed nonessential ornament at smaller widths,
but display controls and application content must remain at least 44px targets and
usable down to 375px.

---

## 2. Design tokens (machine-readable — source of truth is `packages/tokens/src/*.ts`, never hand-edit here)

```yaml
color:
  light:
    background: "oklch(0.962 0.015 84)"
    foreground: "oklch(0.208 0.016 268)"
    card: "oklch(0.986 0.008 86)"
    card-foreground: "oklch(0.208 0.016 268)"
    popover: "oklch(0.986 0.008 86)"
    popover-foreground: "oklch(0.208 0.016 268)"
    illustration-lilac: "oklch(0.71 0.145 284)"
    illustration-peach: "oklch(0.84 0.145 84)"
    illustration-butter: "oklch(0.92 0.065 86)"
    primary: "oklch(0.208 0.016 268)"
    primary-foreground: "oklch(0.986 0.008 86)"
    secondary: "oklch(0.925 0.022 282)"
    secondary-foreground: "oklch(0.208 0.016 268)"
    muted: "oklch(0.928 0.016 84)"
    muted-foreground: "oklch(0.455 0.018 268)"
    accent: "oklch(0.895 0.055 284)"
    accent-foreground: "oklch(0.208 0.016 268)"
    highlight: "oklch(0.875 0.165 94)"
    highlight-foreground: "oklch(0.208 0.016 268)"
    destructive: "oklch(0.55 0.21 26)"
    destructive-foreground: "oklch(0.985 0.005 24)"
    border: "oklch(0.795 0.020 82)"
    input: "oklch(0.745 0.022 82)"
    ring: "oklch(0.62 0.155 284)"
    agent-working: "oklch(0.545 0.175 262)"
    agent-working-soft: "oklch(0.935 0.032 262)"
    agent-waiting: "oklch(0.545 0.140 88)"
    agent-waiting-soft: "oklch(0.955 0.060 94)"
    agent-blocked: "oklch(0.535 0.180 26)"
    agent-blocked-soft: "oklch(0.934 0.032 26)"
    agent-done: "oklch(0.525 0.125 154)"
    agent-done-soft: "oklch(0.938 0.042 154)"
  dark:
    background: "oklch(0.165 0.018 228)"
    foreground: "oklch(0.948 0.010 90)"
    card: "oklch(0.208 0.020 228)"
    card-foreground: "oklch(0.948 0.010 90)"
    popover: "oklch(0.208 0.020 228)"
    popover-foreground: "oklch(0.948 0.010 90)"
    illustration-lilac: "oklch(0.62 0.13 284)"
    illustration-peach: "oklch(0.76 0.135 82)"
    illustration-butter: "oklch(0.36 0.045 86)"
    primary: "oklch(0.948 0.010 90)"
    primary-foreground: "oklch(0.165 0.018 228)"
    secondary: "oklch(0.265 0.028 262)"
    secondary-foreground: "oklch(0.948 0.010 90)"
    muted: "oklch(0.248 0.020 228)"
    muted-foreground: "oklch(0.745 0.018 210)"
    accent: "oklch(0.305 0.065 284)"
    accent-foreground: "oklch(0.948 0.010 90)"
    highlight: "oklch(0.865 0.165 94)"
    highlight-foreground: "oklch(0.185 0.018 268)"
    destructive: "oklch(0.658 0.185 25)"
    destructive-foreground: "oklch(0.16 0.02 24)"
    border: "oklch(0.345 0.026 226)"
    input: "oklch(0.395 0.028 226)"
    ring: "oklch(0.71 0.145 284)"
    agent-working: "oklch(0.68 0.145 258)"
    agent-working-soft: "oklch(0.275 0.055 258)"
    agent-waiting: "oklch(0.855 0.155 94)"
    agent-waiting-soft: "oklch(0.305 0.052 92)"
    agent-blocked: "oklch(0.69 0.155 26)"
    agent-blocked-soft: "oklch(0.285 0.048 26)"
    agent-done: "oklch(0.73 0.125 156)"
    agent-done-soft: "oklch(0.285 0.045 156)"

radius:
  base: 0.5rem   # --radius, everything else derives from this
  sm: "calc(var(--radius) - 4px)"   # 4px
  md: "calc(var(--radius) - 2px)"   # 6px
  lg: "var(--radius)"               # 8px
  xl: "calc(var(--radius) + 4px)"   # 12px

spacing:  # 4px base unit, rem values
  0: 0rem
  px: 1px
  1: 0.25rem
  2: 0.5rem
  3: 0.75rem
  4: 1rem
  5: 1.25rem
  6: 1.5rem
  8: 2rem
  10: 2.5rem
  12: 3rem
  16: 4rem
  20: 5rem
  24: 6rem

typography:
  # [font-size, line-height], rem. 5xl line-height is a unitless ratio, not rem.
  fontSize:
    xs: ["0.75rem", "1rem"]
    sm: ["0.875rem", "1.25rem"]
    base: ["1rem", "1.5rem"]
    lg: ["1.125rem", "1.75rem"]
    xl: ["1.25rem", "1.75rem"]
    2xl: ["1.5rem", "2rem"]
    3xl: ["1.875rem", "2.25rem"]
    4xl: ["2.25rem", "2.5rem"]
    5xl: ["3rem", "1.1"]
  fontWeight:
    normal: 400
    medium: 500
    semibold: 600
    bold: 700
  fontFamily: null  # NOT a token yet -- code uses Tailwind's default font-sans
                     # system stack (no next/font import). Do not invent a webfont.

motion:
  duration:  # seconds
    instant: 0.1   # sub-perceptual: hover tints, press states
    fast: 0.2      # small local changes: icon swaps, row highlights
    base: 0.3      # default for most enter/exit transitions
    slow: 0.5      # layout-affecting changes that need to be followable
    deliberate: 0.8  # attention-directing, use sparingly
  easing:  # cubic-bezier control points
    standard: [0.4, 0, 0.2, 1]     # symmetric -- starts and ends on screen
    decelerate: [0, 0, 0.2, 1]     # entering the viewport
    accelerate: [0.4, 0, 1, 1]     # leaving the viewport
    spring: { stiffness: 300, damping: 20 }  # continuous/interruptible only (drag, cursor tracking)
  stagger:  # seconds between siblings
    tight: 0.03
    base: 0.06
    loose: 0.1
  reducedMotion:
    duration: 0.01  # near-zero, not zero -- must still fire completion callbacks
    easing: standard

shell:
  # Separate machine-shell tokens may be added to packages/tokens/src/*.ts.
  # They must never leak into reusable component primitives.
  surfaces:
    shell-plastic: "warm beige or yellowed vintage plastic"
    shell-graphite: "dark graphite or charcoal hardware"
    crt-bezel: "deep graphite, charcoal, or dark navy"
  controls:
    power: "mechanical; pressed state communicates screen power"
    sound: "toggle; state and label communicate mute"
    volume: "0–7 discrete stepped control"
    mode: "switches display mode, never underlying application state"
  effects:
    scanlines: "restrained; never obscure content"
    curvature: "optional; must not distort text or controls"
    pixelTexture: "selected hardware surfaces only"
```

CSS custom property names (what actually ships in generated `tokens.css`):
`--background`, `--foreground`, `--primary`, `--border` etc. for color;
`--radius`, `--radius-sm/md/lg/xl` for radius; `--text-{key}` /
`--text-{key}--line-height` for type scale; `--pd-duration-*` / `--pd-ease-*` /
`--pd-stagger-*` for motion. **Never hardcode a hex, oklch(), px duration, or bezier
value in a component — reference the token.**

---

## 3. UI/UX rules — check these on every screen, not just every component

1. **Interaction is the value, or it's not on-brand.** Before building or approving
   any surface, ask: is the interaction itself the value, or is this a styled div? A
   card, badge, or layout wrapper that would look identical as a static frame gets
   deprioritized in favour of anything with real state, motion, or manipulation
   (streaming, drag, resize, command, filter, multi-step flow). This is the single
   filter every component in this registry has been checked against.
2. **Colour communicates state sparingly, decoration does the rest.** The token set
   has no "success"/"warning" hue — only `destructive` keeps real chroma. Do not
   invent a green/yellow accent for a confidence score, a diff, or a status. Use
   tiered indicators (filled/unfilled bars), text decoration (strikethrough for
   removed, underline for added), or plain text labels instead. This is a real
   constraint that has already shaped multiple shipped components (`Confidence
   Meter`'s tiered bars, `Diff Accept`'s decoration-not-colour diffing) — it is not a
   workaround, it is the house style, and it is also more accessible than a
   colour-only signal.
3. **Never fabricate "live generation."** If a value already exists in full at
   arrival time, reveal it with a plain fade/height-expansion — never
   character-by-character. A typewriter effect on already-complete content
   misrepresents what happened. This rule has been independently re-derived and
   applied in every AI-tier component so far (Ghost Input, Smart Field, Diff Accept,
   Progressive Reveal) — treat it as non-negotiable, not a per-component judgment
   call.
4. **Motion communicates state change, never decoration.** Every transition must map
   to a specific state change (open/close, loading, selected, arriving) and be
   describable in one sentence. If you can't name what state change a motion
   communicates, cut it.
5. **`prefers-reduced-motion` needs a fallback, not a removal.** Swap to
   `reducedMotion` (near-zero, non-zero duration) rather than deleting the
   transition or the animated element — completion callbacks must still fire, and
   the state change must stay legible without movement.
6. **Compose existing trust primitives instead of reinventing them.** Before
   building a new accept/reject, confidence, or provenance pattern, check whether
   `Diff Accept`, `Confidence Meter`, or `AI Context Surface` already solve it.
   `Selection Actions` composing `Diff Accept` for its Rewrite result (instead of a
   second accept/reject implementation) is the model to follow.
7. **Nothing commits silently.** Every AI-proposed change is a preview until
   explicitly accepted, with a one-step undo after. No auto-apply, no silent
   overwrite of a value the user already has.
8. **Accessibility is shipping criteria, not follow-up.** Keyboard-operable end to
   end, visible focus rings, correct ARIA roles, `aria-live` on state changes that
   aren't otherwise obvious, 44×44px minimum touch targets, responsive down to
   375px. A component that fails any of these is not done.
9. **Density matches `Field`'s existing rhythm.** Don't introduce a new spacing
   scale or padding convention per component — reuse what's already established.
10. **Motion means the machine is busy. Stillness means it's the user's turn.** See
    §3a — this is the system's signature grammar and it overrides any local instinct
    to pulse the thing that wants attention.
11. **Quantize, don't interpolate.** Continuous quantities coming from a model get
    expressed as discrete cells, not smooth bars or percentages. A model does not
    know it is 73.4% confident; cells structurally refuse to claim precision that
    isn't there. Already the shape of `Confidence Meter` (three tiers), `Diff Accept`
    (discrete hunks) and `Progressive Reveal` (one item at a time) — this names it as
    a rule rather than three coincidences.

---

## 3a. The turn-taking grammar (the signature)

Every AI product renders "thinking" and "waiting for your approval" in the same visual
register — something moving, plus a line of text. They are **opposites**. One means
*relax*; the other means *nothing proceeds until you act*.

> **Motion means the machine is busy. Stillness means it's your turn.**

- **Machine states move** — inward, self-contained, dimmed, unhurried. The user is a
  spectator and the motion says so.
- **Hand-off states stop.** The element resolves into a stable, brighter, oriented
  shape and holds *perfectly still*. The absence of motion is the signal.

This inverts the convention deliberately. It is learnable in about three interactions,
after which a user never has to read a word to know whether they're needed — which is
what actually produces confidence. Restraint again doing the work colour would
elsewhere.

**Every state must answer three questions without text:**

1. **Is it my turn or its turn?** → motion vs stillness.
2. **Can I stop it?** → a cancel affordance is visible during *every* machine state,
   never hidden behind a hover or an overflow menu.
3. **Is it safe to look away?** → a queued or long-running state must read differently
   from one about to finish, so the user can leave without anxiety.

**Shimmer the verb, never the content.** A status *verb* — "Thinking", "Reading",
"Generating" — may shimmer while the machine is genuinely working, because the activity
it names really is ongoing. Content, results, reasoning text and field values must never
shimmer: they are already determined, and animating them implies they are still being
composed. That is the same lie as a fake typewriter (§3.3), one layer up. The `pd-shimmer`
utility from the theme exists for exactly this and nothing else — apply it only to a
label describing work in progress, and drop it the moment the state is terminal.

The grammar is an **additional** channel, never the only one: every state still carries
a text label and an `aria-live` announcement (§3.8). A user who cannot perceive motion
loses nothing — under `prefers-reduced-motion` each state holds a *distinct static
configuration*, so the grammar survives with zero animation.

Full vocabulary, protocol mappings, and component set:
`plans/agent-expression-system-plan.md`.

---

## 3b. Agent execution moments

Every agentic interface supports three moments of trust:

1. **Agree — before execution**
   Show intent, plan, permissions, autonomy, and any external or irreversible side
   effect before execution starts. Never hide consequential choices behind a compact icon.
2. **See, steer, stop — during execution**
   Show a concise current action and execution timeline. Keep a visible stop/cancel
   control, preserve completed work, and expose technical logs behind concise summaries.
3. **Review — after execution**
   Preview results, verified facts, citations, diffs, and approval choices. Require
   explicit acceptance for proposed changes. Provide one-step undo after acceptance.

Safe, reversible actions must be visually distinct from external or irreversible
actions. The UI must state the difference and require stronger confirmation for
consequential work.

## 3c. Failure and recovery

Failures are understandable machine events, not playful masking:

- **Cartridge Tilt:** connection or tool timeout. Preserve completed work and offer
  `Retry Step` or `Inspect Error`.
- **Loop Trap:** repeated execution. Stop before wasting work and offer
  `Break Loop` or `Steer Agent`.
- **Inventory Full:** context or memory capacity reached. Offer `Compact Memory` or
  `Review Storage`.
- **Checkpoint Continue:** fatal failure after completed work. Offer
  `Rewind to Checkpoint` and `Review Completed Work`.
- **System Overload:** resource or execution limit. Preserve progress and offer
  `Save Run` or `Adjust Plan`.

Every recovery state must show the real reason for the failure in plain language.
Preserve completed work across failures. Never use a cartoon or animation as the only
error signal.

## 3d. Sound and motion

Sound is optional identity, not required product feedback:

- Generate lightweight mechanical and 8-bit sounds only through event-driven Web Audio.
- Never play sound before user interaction or while the application is silent by choice.
- Respect mute immediately and use a 0–7 volume scale.
- Provide startup, button, accepted, approval, working, blocked, recovery, and completed
  events, but never continuous activity loops or auditory fatigue.
- Always pair sound with text or a visible state signal.

Motion families are:

- **Hardware:** power depression, switches, knobs, cartridge insertion, and screen activation.
- **Display:** window opening, navigation, progress, and component state changes.
- **Agent:** real typing, thinking, troubleshooting, waiting, and completion states.

Motion means the machine is busy. Stillness means the user is in control. Every
transition needs a named state change and a reduced-motion fallback that preserves
legibility and completion callbacks.

---

## 4. Taste — the qualitative layer

- **Premium and timeless over trendy.** No gratuitous gradients, glowing borders,
  particle backgrounds, or glassmorphism. That territory is already well-served by
  Aceternity/Magic UI, and it is not this system's differentiation — see `ROADMAP.md`
  North Star for the full positioning.
- **Quiet until asked for.** Supporting information (provenance, confidence,
  explanation) defaults to collapsed/muted and expands on demand — it should never
  compete with the primary content for attention. `AI Context Surface`'s
  collapsed-by-default disclosure is the reference implementation of this instinct.
- **A confidence score is evidence, not a badge.** Prefer showing the actual source
  or reasoning behind an AI output over a bare number or decoration. If you can't
  show real evidence, say less, not more.
- **Restraint reads as trust.** This system's entire differentiation thesis is "AI
  embedded in ordinary product UI, not a chat product, not a visual-effects
  showcase" — every visual decision should reinforce that a human is still in
  control, never that the AI is putting on a show.
- **When in doubt, ask what Linear, Vercel, Raycast, or Notion would ship** — not
  what would look impressive in a screenshot. Reference points are structural
  inspiration only; never copy an asset.
- **Drawn, not rendered.** Where a state needs a visual presence, draw it: pen lines,
  flat marker fills, a character whose pose maps to a real run state. No glow, glass,
  gradients or 3D. The drawing never pretends to have feelings: "blocked" is a state,
  "sad" is not, and a result pose (`confident`, `probable`, `unsure`) must match the
  system's real confidence. The older orb form of `Agent Presence` is being retired
  for the same reason.
- **States morph, they never cut.** A transition between two agent states is a
  continuous reconfiguration of the same elements, not a swap between two animations.
  This is the hardest thing in the system to fake and the clearest available signal of
  craft — if a transition looks like a cross-fade between two GIFs, it isn't done.

---

## 5. Quick reference — do / don't

| Do | Don't |
|---|---|
| Reference a semantic token (`bg-primary`, `var(--pd-duration-fast)`) | Hardcode a hex, `oklch()`, px duration, or bezier curve |
| Use tiered bars or text decoration for state | Invent a red/yellow/green accent that doesn't exist in the token set |
| Fade/height-expand content that already fully exists | Reveal AI output character-by-character |
| Collapse supporting info by default, expand on demand | Force provenance/explanation into view by default |
| Compose `Diff Accept`/`Confidence Meter`/`AI Context Surface` | Re-implement accept/reject or confidence display from scratch |
| Require an explicit accept before anything commits | Auto-apply an AI-proposed change |
| Map every transition to a named state change | Animate for decoration |
| Provide a `prefers-reduced-motion` fallback that preserves legibility | Delete the animated element under reduced motion |
| Hold an agent state **still** when it's the user's turn | Pulse or animate the thing that wants attention |
| Keep cancel visible during every machine state | Hide cancel behind a hover or overflow menu |
| Quantize model output into discrete cells | Render a smooth bar or a raw percentage for a model's certainty |
| Morph continuously between agent states | Cross-fade between two separate animations |
| Shimmer a status verb while work is genuinely ongoing | Shimmer content, results or a finished state |
| Separate the shell from the CRT component system | Turn every component into a physical computer illustration |
| Keep CRT scanlines and distortion subtle | Make text, code, or controls look or behave like an emulator |
| Make every hardware control functional | Render decorative buttons or switches that do nothing |
| Preserve work and offer recovery on failure | Hide the real error behind retro graphics |
| Treat sound as optional and event-driven | Loop activity audio or play before user interaction |

---

## 5a. Craft checklist — run before calling any component done

Details in this list are individually invisible. Collectively they are the entire
difference between a thoughtful interface and a sloppy one. Nobody audits an interface
detail by detail — they just *feel* whether it was cared about. A missed detail isn't a
bug report, it's the quiet signal that if this got missed, others probably did too.

**Type and numbers**
- [ ] Any number that changes in place uses `tabular-nums` — otherwise `9 → 10` shifts
      the whole line, because `1` and `4` are different widths.
- [ ] Headings that wrap use `text-pretty` (no single word alone on the last line);
      centred headings use `text-balance`.
- [ ] Truncation matches the content: end-truncation for labels, **middle**-truncation
      for filenames and URLs (`Screensho…14.32.08.png` beats `Screenshot 2026-…`).
- [ ] Value+unit never breaks across lines — `10MB`, `Mod+K`, `v1.2` stay glued.
- [ ] Rounding says only what's known: `52.4%`, not `52.3847%`.

**Geometry**
- [ ] Nested radius: `inner = outer − gap`. Equal radii read as too round; if the gap
      exceeds the outer radius, the inner element needs no rounding at all.
- [ ] Optical over mathematical centring — a play triangle nudges right, a checkmark
      nudges down. Perfectly centred is not visually centred.
- [ ] An icon beside multi-line text aligns to the **first line** (`height: 1lh`
      wrapper), not the centre of the block.

**Hit areas**
- [ ] Interactive targets reach ~44×44px. The *visible* control stays small — expand
      the hit area with padding or a pseudo-element instead of inflating the design.
- [ ] 4–8px of separation between adjacent targets, so a near-miss isn't a wrong action.
- [ ] A control's label is part of its hit area, and so is the gap between them — dead
      zones between a checkbox and its label feel broken.

**Invisible defaults**
- [ ] `select-none` on every decorative SVG, icon and drag handle. Stray highlight
      rectangles during a drag or a fast double-click are pure noise.
- [ ] Inputs declare the right keyboard: `type="tel"`, `type="email"`, `inputmode`.
- [ ] Inputs are ≥16px or iOS Safari zooms on focus. Never fix this with
      `maximum-scale=1` — that disables zoom for people who need it.
- [ ] Scrollable regions *show* they scroll: clip the last item, or fade the edge.
      A list that ends flush with its container looks finished when it isn't.

**Motion** (see also §3a and the motion pattern catalog in the skill)
- [ ] Transform origin is meaningful — a popover grows from its trigger, not from the
      centre of the screen.
- [ ] Enter/exit are spatially symmetric: in from the right, out to the right.
- [ ] One primary moving object plus at most one supporting response. Not six.
- [ ] Every animation is interruptible, and the user never waits for one to finish.
- [ ] Each non-trivial animation is explainable in one sentence. "It looks premium" is
      not a reason.

**The hesitation test** — walk the real flow and watch yourself, not the screen:
- [ ] Did you click twice? The first click had no acknowledgement.
- [ ] Did your cursor hover without landing? The target is unclear or too small.
- [ ] Did you reflexively undo? The action gave no feedback about what it did.
- [ ] Did you re-read a label? It's a wording problem, not your attention.

**Break it on purpose** — the ideal case is not the case that matters:
- [ ] Throttle to 3G. Every missing loading state appears at once.
- [ ] Replace placeholders with a 40-character unbroken string and a language with
      longer words.
- [ ] Empty everything. Does it read as *deliberately* empty, or as broken?
- [ ] Fail the request. Is there a recovery path, or just a dead end?
- [ ] Put the mouse away and drive it entirely by keyboard.
- [ ] Resize continuously — not to breakpoints, *between* them.
- [ ] Paste instead of typing: a phone number with spaces, a URL with query params.

When you find something, write down three things or it's worthless in a week: **what
broke**, **what you expected**, and **a one-line direction for the fix**.

---

## 5b. Retro-glyphy component guideline (checklist for evolving every component)

When evolving existing components in `packages/ui/src/registry/*` one by one into the
locked PixelDosa vibe, verify every item below:

1. **Token-only Purple & Yellow palette:**
   - Primary hardware/CTAs use `bg-[var(--highlight)] text-[var(--highlight-foreground)]`.
   - Active selection, secondary tactile pills, switches, and focus rings use
     `bg-secondary` / `bg-accent` / `ring-ring` (periwinkle purple).
   - Agent execution states strictly use `--agent-working`, `--agent-waiting`,
     `--agent-blocked`, and `--agent-done`. Never hardcode hex, `oklch()`, or `rgba()`.
2. **Typography & glyphy alignment:**
   - Display headings and component titles use `font-display` (`Pixelify Sans`).
   - Hardware labels, step counters, file names, badges, and CLI tags use `font-mono`
     (`IBM Plex Mono`) with `tabular-nums`.
   - Interactive body copy and form labels stay crisp in `font-sans`.
3. **Tactile 3D skeuomorphic hardware geometry:**
   - Radius derives from `--radius` (`0.5rem` base).
   - Interactive buttons, tabs, cards, and chips carry crisp borders (`border-border` or
     `border-foreground`), a subtle top inner specular edge (`inset 0 1px 0`), and a
     grounded bottom press lip (`0 2px 0` / `0 3px 0`) with `active:translate-y-[1px]`.
   - Machine hardware surfaces (`.pd-hw-chassis`, `.pd-hw-bezel`, `.pd-hw-key`,
     `.pd-hw-recess`, `.pd-hw-screw`, `.pd-crt-glass-rim`) provide molded vintage depth
     derived purely from `--pd-shell-*` tokens without obscuring content.
4. **Restrained retro personality:**
   - Preview wells use `.pd-preview-stage` (checkerboard in Mac Paper OS, dot matrix in
     Phosphor CRT).
   - Optional hover micro-jiggle (`.pd-retro-jiggle`) applies only to small badges/icons
     on hover with `motion-reduce:animate-none`.
   - Progress and uncertainty remain quantized (discrete cells/tiers, never fake
     continuous percentages).
5. **Shell isolation & accessibility:**
   - Every registry component works standalone via `npx shadcn@latest add @pixeldosa/<name>`
     without importing `PixelDosaMachine` or `SoundProvider`.
   - Keyboard operable, visible `focus-visible` rings, `44×44px` hit areas where
     interactive, and `prefers-reduced-motion` fallbacks preserved.

---

## 6. Where to look for more

- `.agents/skills/pixeldosa-components/SKILL.md` — the full research → plan → build →
  QA process, registry metadata requirements, definition of done.
- `.agents/skills/design-engineering-interaction/SKILL.md` — the deep reference behind
  §3a and §5a: component anatomy, state matrices, the five jobs of motion, the motion
  pattern catalog (`button-to-progress`, `card-expand`, `agent-tool-call`…), AI
  temporal design, and the creative-exploration method. Read it when a component needs
  a motion decision, not a colour decision. Its §102/§103/§164 are written for this
  system specifically.
- `ROADMAP.md` — North Star positioning, niche (AI startups only), what's shipped,
  what's next, and the reconciliation record of what was considered and ruled out.
- `DESIGN-SYSTEM-STRATEGY.md` — how this token architecture benchmarks against
  Material 3, Carbon, Polaris, Spectrum.
- `packages/ui/src/registry/*/registry-item.json` — every shipped component's
  `engineeringNotes`/`motionNotes` are worked examples of §3 and §4 applied to a real
  decision; read a few before making a new one.
