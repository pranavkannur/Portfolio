---
name: Pranav Developer Portfolio
description: Dark-zinc architectural grid and interactive AI terminal workbench in calibrated sky-cyan telemetry.
colors:
  void-canvas: "#09090B"
  carbon-console: "#121215"
  graphite-surface: "#161619"
  slate-elevated: "#1C1C21"
  hairline-iron: "#27272A"
  steel-hover: "#3F3F46"
  ash-muted: "#94949E"
  pewter-ink: "#A1A1AA"
  silver-ink: "#D4D4D8"
  alabaster-ink: "#E4E4E7"
  chalk-white: "#FAFAFA"
  abyssal-cyan: "#0B1D2C"
  cyan-hover-well: "#0E202E"
  oceanic-border: "#2A6F93"
  cerulean-metric: "#56B6E6"
  glacier-cyan: "#5CC8FA"
  sky-telemetry: "#38BDF8"
  mist-cyan: "#7DD3FC"
  ice-cyan: "#E0F2FE"
  mint-window: "#86EFAC"
  crimson-well: "#2A1416"
  rose-alert: "#FCA5A5"
typography:
  display:
    fontFamily: "Assistant, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "50px"
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Assistant, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Assistant, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body-lead:
    fontFamily: "Assistant, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Assistant, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Assistant, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    letterSpacing: "-0.015em"
  mono-terminal:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.62
  mono-tag:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 400
rounded:
  xs: "2px"
  sm: "4px"
  badge: "5px"
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "16px"
  lg: "20px"
  xl: "32px"
  2xl: "40px"
  gutter: "64px"
components:
  button-primary:
    backgroundColor: "{colors.chalk-white}"
    textColor: "{colors.void-canvas}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.alabaster-ink}"
  button-outline-cyan:
    backgroundColor: "{colors.void-canvas}"
    textColor: "{colors.glacier-cyan}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: "38px"
    width: "158px"
  button-outline-cyan-hover:
    backgroundColor: "{colors.cyan-hover-well}"
    textColor: "{colors.ice-cyan}"
  button-abort:
    backgroundColor: "{colors.crimson-well}"
    textColor: "{colors.rose-alert}"
    typography: "{typography.mono-tag}"
    rounded: "{rounded.sm}"
    padding: "2px 10px"
  chip-quick-prompt:
    backgroundColor: "{colors.graphite-surface}"
    textColor: "{colors.silver-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    height: "30px"
    padding: "0 16px"
  chip-quick-prompt-hover:
    backgroundColor: "{colors.slate-elevated}"
    textColor: "{colors.chalk-white}"
  badge-impact:
    backgroundColor: "{colors.abyssal-cyan}"
    textColor: "{colors.cerulean-metric}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    height: "24px"
    padding: "0 14px"
  tag-tech:
    backgroundColor: "{colors.carbon-console}"
    textColor: "{colors.silver-ink}"
    typography: "{typography.mono-tag}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  nav-header:
    backgroundColor: "{colors.void-canvas}"
    textColor: "{colors.chalk-white}"
    height: "78px"
    padding: "0 64px"
  card-project-cell:
    backgroundColor: "{colors.void-canvas}"
    textColor: "{colors.pewter-ink}"
    typography: "{typography.body}"
    padding: "35px 30px 40px"
  terminal-workbench:
    backgroundColor: "{colors.carbon-console}"
    textColor: "{colors.alabaster-ink}"
    typography: "{typography.mono-terminal}"
    rounded: "{rounded.lg}"
    height: "474px"
  terminal-titlebar:
    backgroundColor: "{colors.graphite-surface}"
    textColor: "{colors.pewter-ink}"
    typography: "{typography.mono-tag}"
    height: "46px"
    padding: "0 20px"
  input-terminal-prompt:
    backgroundColor: "{colors.carbon-console}"
    textColor: "{colors.chalk-white}"
    typography: "{typography.mono-terminal}"
    rounded: "{rounded.xs}"
---

# Design System: Pranav Developer Portfolio

## Overview
**Creative North Star: "The Architectural Terminal Grid"**

Executed in the quiet, disciplined dark-zinc tradition of Linear and Raycast, this design system anchors an interactive command console inside a continuous 1px architectural grid on an obsidian canvas (#09090B). Surfaces stay strictly planar and razor-sharp, letting high-contrast typography, exact structural partitions, and monospace code output establish authority without ornament.

Visual restraint governs every chromatic and spatial decision. Charcoal planes (#121215, #161619) step up by narrow tonal increments inside hairline borders (#27272A), while calibrated sky-cyan (#38BDF8, #5CC8FA) illuminates only active focus boundaries, terminal cursor cues, telemetry badges, and interactive links. Generic glowing gradient cards, ambient drop shadows, decorative skill-percentage bars, and neon hacker CRT tropes are explicitly excluded.

Motion reinforces physical precision while staying nearly invisible: sub-200ms decelerating eases (cubic-bezier(0.23, 1, 0.32, 1)), subtle button press compression (scale(0.97)), and crisp transcript entries—all cleanly neutralized when reduced-motion preferences are active.

**Key Characteristics:**
- Continuous 1px #27272A hairline grid dividing all structural zones across a centered 1440px maximum frame
- Three-step dark zinc tonal layering (#09090B canvas, #121215 console, #161619 elevated bar/chips) with zero drop shadows on surfaces
- Dual-voice typography pairing geometric sans-serif (Assistant) for headlines and prose with JetBrains Mono for console dialogue and technical tags
- Strictly rationed sky-cyan telemetry accent (#38BDF8) reserved for focus rings, prompt cursors, pulse indicators, and active links
- Fluid desktop scaling above 1024px via --u: min(100vw, 1440px) anchored to a 1344px reference canvas

## Colors
An obsidian-to-graphite grayscale establishes crisp editorial contrast while calibrated cyan and muted GNOME window indicators signal interactivity and live state without chromatic noise.

### Primary
- **Sky Telemetry** (`#38BDF8`): Core interactive telemetry accent (`--accent-cyan`) applied to terminal block cursors, text carets, global `2px` focus-visible outlines, `35%` focus-within terminal rings, markdown links, streaming pulse dots, and outline button hover borders.
- **Glacier Cyan** (`#5CC8FA`): High-legibility interactive cyan ink used on `Download Resume` and `Resume PDF` outline CTAs, `Live Demo` links, and terminal cross-reference anchors.
- **Cerulean Metric** (`#56B6E6`): Calibrated cyan text paired exclusively with deep tinted badge fills for project impact pills.
- **Abyssal Cyan** (`#0B1D2C`): Deep cyan-tinted pill fill behind project impact metrics (paired with `#0B1720` resting fill on the footer `Resume PDF` control).
- **Oceanic Border** (`#2A6F93`): Resting `1px` hairline border framing cyan-outlined download actions.
- **Cyan Hover Well** (`#0E202E`): Subtle dark cyan background shift on hover for outline resume CTAs.
- **Mist Cyan** (`#7DD3FC`): Light cyan accent for inline terminal markdown `<code>` tokens and hovered terminal markdown links.
- **Ice Cyan** (`#E0F2FE`): Crisp near-white cyan ink applied on hover over outline resume CTAs and `Live Demo` links.

### Tertiary & Semantic
- **Mint Window** (`#86EFAC`): Light-shade green terminal control dot rendered at `80%` opacity with a subtle `10%` white hairline ring in the terminal titlebar.
- **Rose Alert** (`#FCA5A5`): Light-shade red terminal control dot rendered at `80%` opacity in the titlebar, as well as inline terminal error text and the `Stop (Esc)` stream-abort ink and hover border.
- **Crimson Well** (`#2A1416`): Compact dark crimson surface behind the `Stop (Esc)` stream-abort button (deepening to `#3A1A1D` on hover with a `45%` `#FCA5A5` border).

### Neutral
- **Void Canvas** (`#09090B`): Root page background (`--bg-canvas`), sticky navigation bar backdrop (`95%` opacity with subtle blur), header outline CTA fill, and primary button dark ink.
- **Carbon Console** (`#121215`): Terminal workbench bay, quick-prompt dock surface, project tech-stack tags, and skill matrix pills (`--bg-console`).
- **Graphite Surface** (`#161619`): Terminal titlebar and resting quick-prompt chip background (`--bg-surface`).
- **Slate Elevated** (`#1C1C21`): Quick-prompt chip hover fill (`1px` tonal lift from `#161619`), paired with `#1E1E24` for inline markdown code backgrounds.
- **Hairline Iron** (`#27272A`): Continuous `1px` architectural grid dividers, section rules, chip/tag outlines, and custom scrollbar thumbs (`--border-hairline`).
- **Steel Hover** (`#3F3F46`): Interactive border lift on hovered quick-prompt chips, scrollbar thumbs on hover, and secondary copy glyphs.
- **Ash Muted** (`#94949E`): Low-emphasis monospace terminal hints, character counter, list bullet markers, streaming wait labels, and footer captions (`--ink-muted`).
- **Pewter Ink** (`#A1A1AA`): Secondary prose ink across hero summary, navigation links, project summaries, social anchors, and terminal prompt prefixes (`--ink-secondary`).
- **Silver Ink** (`#D4D4D8`): Readable zinc ink for project tech tags, resting quick-prompt chips, and terminal markdown body paragraphs.
- **Alabaster Ink** (`#E4E4E7`): Solid primary button hover surface, base terminal transcript text, and skill matrix pill labels.
- **Chalk White** (`#FAFAFA`): Primary display and section headings, solid CTA button fill, active command echo/input text, markdown `<strong>` emphasis, and link hover state (`--ink-primary`).

### Named Rules
**The Rationed Telemetry Rule.** Reserve sky-cyan (#38BDF8, #5CC8FA, #56B6E6) exclusively for active focus indicators, terminal cursor/links, outline action CTAs, and project metric pills; never flood structural surfaces or body copy with saturated cyan.

**The Chalk-and-Pewter Hierarchy Rule.** Pair stark chalk-white (#FAFAFA) strictly with primary headings, solid CTA surfaces, and active command echoes while setting all supporting descriptions, nav links, and command prompts in pewter (#A1A1AA) or ash (#94949E) so focal hierarchy reads instantaneously.

## Typography
**Display / Body / Label-Mono Fonts:** Self-hosted `Assistant` variable WOFF2 (`200–800`, Latin and Latin-Extended, fallback `ui-sans-serif, system-ui, -apple-system, sans-serif`) for editorial headlines and UI controls, paired with self-hosted `JetBrains Mono` variable WOFF2 (`100–800`, fallback `ui-monospace, SFMono-Regular, Menlo, monospace`) for live terminal sessions and stack metadata. Global `tabular-nums` alignment and antialiased font smoothing keep metric badges, counters, and aligned columns visually crisp.

### Hierarchy
- **Display** (`800` weight, `50px` desktop reference scaling from `38px` mobile and `46px` tablet via `calc(var(--u) * 50 / 1344)`, `1.03` line-height, `-0.03em` tracking): Reserved strictly for the primary hero `h1` headline.
- **Headline** (`700` weight, `28px`, `-0.02em` tracking): Section titles (`Technical Stack` and footer contact header).
- **Title** (`700` weight, `22px` desktop scaling from `21px` mobile, `1.15` line-height, `-0.025em` tracking): Project card headings; paired with `22px–23px` (`800` weight, `-0.025em`) for the sticky navigation brand mark and `18px` (`700` weight, `-0.015em`) for skill category headings.
- **Body Lead** (`500` weight, `19px` desktop scaling from `17.5px` mobile, `1.4` line-height, `-0.015em` tracking, `444px` max measure): Hero summary paragraph and `15.5px–16px` (`1.36` line-height) project short descriptions.
- **Body** (`400` weight, `16px` at `1.5` line-height for section/footer copy up to `60ch`; `15px` at `1.6` line-height for detailed project narratives): Supporting architectural and portfolio copy.
- **Label** (`600` weight at `15px` / `-0.015em` tracking for outline CTAs; `700` weight at `14.5px–15px` for solid primary buttons; `500` weight at `15.5px` for nav/social links; `500` weight at `14px–14.5px` / `leading-none` / `0.005em` tracking for badges and quick-prompt chips): Action controls and compact metadata labels.
- **Mono Terminal** (`400` weight, `13.5px`, `1.62` transcript line-height and `1.65` markdown paragraph line-height): Terminal command echoes, active `<input>`, and markdown answers.
- **Mono Tag** (`400` weight, `12px` for project tech tags and footer template note; `12.5px` for inline terminal code and idle prompt hint; `13px` at `500` weight / `-0.01em` for terminal titlebar and `13px` for skill matrix pills): Technical stack inventory and console metadata.

### Named Rules
**The Dual-Voice Boundary Rule.** Set editorial headings, narrative copy, and primary UI buttons in Assistant with tight negative tracking (-0.015em to -0.03em), and isolate JetBrains Mono strictly to terminal dialogue, technical stack tags, and code tokens—always enforcing tabular numerals globally.

## Layout
All page bands live inside a single centered container capped at `1440px` (`max-w-[1440px]`), using `--u: min(100vw, 1440px)` above `1024px` to scale spatial proportions seamlessly from a `1344px` reference canvas while snapping to generous `4.76%` (`64px` at `1344px`) outer horizontal gutters.

- **Sticky Header & Anchor Clearance:** Top navigation spans `72px` height on mobile and fluid `78px` (`calc(var(--u) * 78 / 1344)`) on desktop (`sticky top-0 z-40`), enforcing `scroll-margin-top: 86px` across `#terminal`, `#projects`, `#skills`, and `#contact` so anchor jumps never tuck under the sticky bar.
- **Asymmetric Split Hero Rail:** Stacks vertically below `1024px`; above `lg`, locks into a two-column split grid (`44.8%` left dossier / `55.2%` right terminal workbench) at `534px` proportional height (`calc(var(--u) * 534 / 1344)`), bisected by a `1px` vertical `#27272A` rail.
- **Three-Column Architectural Strips:** Both Featured Projects and Technical Stack render single-column stacks with horizontal `1px` dividers below `768px` (`md`), transitioning at `768px` to equal three-column grids (`grid-cols-3`) separated by continuous `1px` vertical `#27272A` dividers with asymmetric `64px` outer edge padding and `30px–40px` inner gutters.
- **Breakpoints & Rhythm:** Responsive shifts occur cleanly at `640px` (`sm`: reveals inline top nav links and desktop shortcut hint), `768px` (`md`: enables 3-column Projects and Skills grids), and `1024px` (`lg`: engages the asymmetric split hero and `--u` proportional scaling), maintaining a consistent `8px` (`1.5x` `6px` micro-step) to `40px` vertical spacing rhythm.

## Elevation & Depth
This system rejects ambient drop shadows on surfaces, cards, and panels altogether. Spatial hierarchy relies exclusively on subtle dark tonal stepping across three adjacent zinc planes (`#09090B` canvas -> `#121215` console bay -> `#161619` header/chips) bounded by crisp `1px` `#27272A` hairlines.

- **Shadow & Ring Vocabulary:**
  - **Terminal Focus Ring** (`0 0 0 1px rgba(56, 189, 248, 0.35)` paired with `70%` `#38BDF8` border): Applied via `:focus-within` on the terminal workbench frame to highlight active typing state without glowing bloom.
  - **Control Dot Rim** (`0 0 0 1px rgba(250, 250, 250, 0.1)`): Hairline light ring framing the `10px` green and red terminal titlebar dots.
  - **Live Pulse Halo** (`0 0 0 0 rgba(56, 189, 248, 0.45)` expanding to `0 0 0 4px rgba(56, 189, 248, 0)` over `2.8s`): Subtle telemetry beacon on active streaming indicators.
  - **Keyboard Focus Outline** (`2px solid #38BDF8` with `2px` offset): Enforced globally on `a:focus-visible`, `button:focus-visible`, and `input:focus-visible`.
  - **Sticky Bar Backdrop Blur** (`backdrop-filter: blur(4px)` over `rgba(9, 9, 11, 0.95)`): Softens scrolled content passing beneath the fixed navigation strip.

### Named Rules
**The Hairline Partition Rule.** Separate adjacent columns, sections, and controls using continuous 1px #27272A borders and subtle tonal surface stepping (#09090B to #121215 to #161619) instead of drop shadows, reserving box-shadow rings solely for interactive focus and active stream pulse states.

## Shapes
Every geometric boundary is tight, rectangular, and disciplined—never bubbly or overly rounded:

- **Input Focus Frame (`2px`):** Minimal corner relief on the active inline terminal text input.
- **Micro Tech Tags & Inline Abort (`4px`):** Crisp corner step for monospace project tech tags, inline markdown `<code>` spans, and the `Stop (Esc)` abort button.
- **Metrics, Skill Pills & Quick Prompts (`5px`):** Tightly calibrated badge radius unifying impact badges, skill matrix pills, and docked terminal prompt buttons.
- **Action Buttons (`6px`):** Signature interactive radius shared by `Get in Touch`, `Download Resume`, `Email Copy`, and `Resume PDF` controls.
- **Terminal Workbench Shell (`8px`):** Subtle frame rounding distinguishing the embedded console window from the flat `0px` architectural grid cells around it.
- **Full Circles (`9999px`):** Restricted strictly to micro status indicators (`8px` streaming dot), `10px` GNOME-style titlebar dots (paired with a `10px × 2px` minimize bar), and the `6px` custom scrollbar thumb.

## Components
- **Primary Action Button (`button-primary`):** High-contrast conversion trigger (`Get in Touch` and footer direct email copy). `6px` rounded rectangle (`44px` height, `148px` fixed hero width or `20px` horizontal padding in footer), solid `#FAFAFA` fill with `#09090B` bold label and `16px` Lucide copy/check/mail icon. Shifts to `#E4E4E7` on hover, compresses gently (`scale(0.97)` over `150ms`) on active press, and renders a `2px solid #38BDF8` focus-visible outline.
- **Outline Cyan Action Button (`button-outline-cyan`):** Secondary high-intent download CTA (`Download Resume` in header at `38px × 158px`; `Resume PDF` in footer at `44px` height, `16px` horizontal padding). `6px` rounded, `1px solid #2A6F93` border, `#09090B` (or `#0B1720` in footer) fill, `#5CC8FA` semibold ink; transitions to `#0E202E` fill, `#38BDF8` border, and `#E0F2FE` text on hover with tactile press scale.
- **Stream Abort Button (`button-abort`):** Compact inline terminal interrupt trigger (`Stop (Esc)`), visible only while streaming. `4px` rounded, `1px solid rgba(252, 165, 165, 0.45)`, `#2A1416` background, `#FCA5A5` monospace text (`2px 10px` padding); deepens to `#3A1A1D` fill and solid `#FCA5A5` border on hover.
- **Quick-Prompt Chip (`chip-quick-prompt`):** Docked single-click query triggers along the terminal footer. `5px` rounded, `30px` height (`16px` horizontal padding mobile, scaled `18px` desktop), `1px solid #27272A`, `#161619` fill, `#D4D4D8` medium text; lifts to `#1C1C21` fill, `#3F3F46` border, and `#FAFAFA` text on hover, and dims to `50%` opacity with `not-allowed` cursor while streaming.
- **Project Impact Badge (`badge-impact`):** Compact telemetry pill paired inline beside project headings. `5px` rounded, `24px` height, `14px` horizontal padding, `#0B1D2C` fill, `#56B6E6` medium label with `leading-none`.
- **Monospace Stack Tag (`tag-tech`):** Non-interactive technical inventory label rendered in `JetBrains Mono` inside `#121215` fill and `1px solid #27272A` borders (`4px` radius, `4px 10px` padding, `12px` `#D4D4D8` on project cards; `5px` radius, `6px 12px` padding, `13px` `#E4E4E7` in the skills matrix).
- **Sticky Navigation Bar (`nav-header`):** Full-width frosted `#09090B` (`95%` opacity, `4px` backdrop blur) header bounded by a bottom `1px solid #27272A` rule (`72px` mobile / `78px` scaled desktop). Pairs an extrabold brand anchor (`#FAFAFA`), `15.5px` `#A1A1AA` anchor links (`hover: #FAFAFA`), and a right-aligned `Download Resume` outline CTA.
- **Featured Project Grid Cell (`card-project-cell`):** Borderless architectural cell inside the 3-column hairline grid (`#27272A` dividers), aligning header + `badge-impact`, short summary, full prose description, bottom `1px` hairline rule (`70%` `#27272A`), `tag-tech` wrap, and external `Live Demo` (`#5CC8FA` -> `#E0F2FE`) + `GitHub Repo` (`#A1A1AA` -> `#FAFAFA`) icon links.
- **Terminal Command Input (`input-terminal-prompt`):** Inline CLI prompt row pairing the `#A1A1AA` prompt label (`pranav@portfolio:~$`) with a transparent `13.5px` monospace `<input>` (`#FAFAFA` ink, `#38BDF8` caret, `2px` focus frame), an unfocused `9px × 17px` `#38BDF8` block cursor with `#94949E` keyboard hint, and a dynamic character counter above 380 chars.
- **Interactive Terminal Workbench (`terminal-workbench`):** Signature framed CLI panel (`8px` radius, `1px solid #27272A`, `#121215` bay, `430px–560px` mobile / `474px` scaled desktop height, focusing to `#38BDF8/70` border and `1px rgba(56,189,248,0.35)` ring). Contains: (1) a `44px–46px` `#161619` titlebar with monospace label left and GNOME-style `#52525B` minimize dash plus `#86EFAC` green and `#FCA5A5` red dots on the right; (2) a custom-scrollbar (`6px` `#27272A` thumb) transcript supporting markdown paragraphs, bold chalk-white emphasis, `#38BDF8` underlined links, `#1E1E24`/`#7DD3FC` inline code, `180ms` `msg-enter` reveals, and `#FCA5A5` error feedback; (3) the `input-terminal-prompt` command bar; and (4) the `1px` top-bordered quick-prompt dock.

## Do's and Don'ts
### Do:
- **Do** anchor all structural borders, grid cell dividers, and resting tag outlines to 1px solid #27272A on dark #09090B or #121215 planes.
- **Do** enforce 2px solid #38BDF8 focus-visible outlines with 2px offset across links, buttons, and terminal inputs, plus the 1px rgba(56, 189, 248, 0.35) focus-within ring on the terminal shell.
- **Do** apply the .btn-tactile press micro-interaction (150ms cubic-bezier(0.23, 1, 0.32, 1), scale(0.97) active state) on action buttons and quick-prompt chips, respecting prefers-reduced-motion.
- **Do** maintain Assistant for display/narrative copy and JetBrains Mono exclusively for terminal transcript, inline code (#1E1E24 / #7DD3FC), and technical stack pills (#121215).
- **Do** scale desktop hero, nav, and project grid metrics fluidly from --u: min(100vw, 1440px) relative to the 1344px reference grid above 1024px while locking crisp pixel floors on mobile.

### Don't:
- **Don't** introduce ambient drop shadows, glowing radial backdrops, or gradient card fills onto project cells, skill columns, or navigation bars.
- **Don't** place pill-shaped eyebrow status badges above display headlines or invent undocumented dark surface hexes outside #09090B, #121215, #161619, and #1C1C21.
- **Don't** render decorative skill percentage bars, progress meters, or neon CRT scanlines anywhere in the technical stack or terminal bay.
- **Don't** apply cyan accents (#38BDF8 / #5CC8FA) to large background containers or multi-sentence prose; limit cyan fills to subtle dark-tinted pills (#0B1D2C) and hover wells (#0E202E).
- **Don't** bypass the 86px scroll-margin-top anchor offset on section targets or omit focus-visible contrast rings on dark controls.
