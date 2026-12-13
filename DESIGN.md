---
version: 1.0
name: Jerome Lau Editorial System
description: Warm editorial monograph meets Lakers purple-and-gold discipline (60-30-10 ratio, Purple 50–950 scale, JL v6 symbolic brand identity, 5-state interactions, zero-reload horizontal shelves, and tabular/balanced typography) — shared visual identity for Jerome Lau's personal portfolio (jeromelau.vercel.app) and NotionNext blog (JeromeBlog / jerome824.vercel.app).
---

## Overview

A warm, tactile **Editorial Monograph** paired with **Mamba Discipline** — an academic researcher's printed notebook meets a Lakers-inspired signature accent system. The audience is fellow researchers, thoughtful readers, and collaborators arriving at either the portfolio (`jeromelau.vercel.app`) or the long-form blog (`jerome824.vercel.app`).

The design rejects cold `#FFFFFF` SaaS templates, neon dark-mode defaults, and generic gradient cards. Instead, it follows a disciplined **60-30-10 color hierarchy**: 60% warm archival paper (`#FAF7F2`) and elevated white cards (`#FFFFFF`), 30% warm editorial ink and stone-tinted neutrals (`#1B1917`, `#635F56`, `#F3EFE6`, `#E6E1D5`), and 10% Lakers Purple & Gold accents—where Purple (`50–950`, anchored at `700: #461D6E`) is strictly reserved for **clickable actions, links, focus rings, and active states**, while bright Gold (`#FDB927`) acts as a 1% razor-thin indicator or badge on deep purple.

### Dual-Site Architecture

This `DESIGN.md` is the single visual source of truth shared across two synchronized repositories:

- **Personal Portfolio (`personal_website` → `https://jeromelau.vercel.app/`)**: Static multi-page editorial showcase with in-place EN/ZH switching (`site-i18n.js`). Canonical copy lives at `personal_website/DESIGN.md`.
- **NotionNext Blog (`Notionnext-website` → `https://jerome824.vercel.app/`, title `JeromeBlog`)**: Next.js + Tailwind CSS using the customized `matery` theme, supporting both the warm paper light mode and desaturated deep plum-charcoal dark mode. Mirrored at `Notionnext-website/DESIGN.md`.

## Colors

```yaml
colors:
  primary: "#461D6E"
  on-primary: "#FFFFFF"
  purple-50: "#F7F3FB"
  purple-100: "#ECE3F5"
  purple-200: "#D8C5EE"
  purple-300: "#C49BF2"
  purple-400: "#A36CE0"
  purple-500: "#8249C2"
  purple-600: "#632D9B"
  purple-700: "#461D6E"
  purple-800: "#341553"
  purple-900: "#230D3A"
  purple-950: "#160726"
  secondary: "#FDB927"
  secondary-deep: "#B45309"
  brand-mark-purple: "#552583"
  brand-mark-amber: "#B87B00"
  brand-mark-meteor: "#9A72C4"
  tertiary: "#264639"
  alpine-indigo: "#274D6E"
  canvas: "#FAF7F2"
  surface: "#FFFFFF"
  surface-alt: "#F3EFE6"
  footer-bg: "#F5F2EB"
  ink: "#1B1917"
  ink-soft: "#635F56"
  ink-muted: "#726C62"
  line: "#E6E1D5"
  dark-canvas: "#0E0D12"
  dark-surface: "#16141C"
  dark-line: "#2A2633"
  dark-ink: "#E7E5E4"
  dark-ink-soft: "#A8A29E"
  dark-purple: "#C49BF2"
  dark-gold: "#EAB949"
```

The palette implements **60-30-10 restraint**, a unified **Purple 50–950 tonal scale**, and **One Color for Clickable Things**:

- **60% Dominant Paper (`{colors.canvas}` / `{colors.surface}`):** Archival `#FAF7F2` page ground and `#FFFFFF` cards keep long-form reading effortless.
- **30% Secondary Neutrals (`{colors.ink}`, `{colors.ink-soft}`, `{colors.ink-muted}`, `{colors.surface-alt}`, `{colors.footer-bg}`, `{colors.line}`):** Warm ink (`#1B1917`, 16.4:1 on canvas), secondary prose (`#635F56`, 5.95:1), and accessible metadata (`#726C62`, 4.87:1 — never legacy `#989284`). **Non-clickable decorative kickers, numbered labels, and eyebrows use these warm neutrals rather than interactive purple.**
- **10% Lakers Purple & Gold (9% Purple Scale + 1% Gold):**
  - **Purple 50–950 (`{colors.purple-50}`..`{colors.purple-950}`):** Replaces all ad-hoc purple variants (`#2A1042`, `#30134C`, `#351454`, `#572488`, `#5A278C`, `#5c2a8c`, `#6f35a8`). Soft surface tints use `purple-50` (`#F7F3FB`) / `purple-100` (`#ECE3F5`); default primary actions use `purple-700` (`#461D6E`, 12.64:1 with white); hover shifts one step to `purple-800` (`#341553`); pressed (`:active`) shifts to `purple-900` (`#230D3A`).
  - **Gold (`{colors.secondary}` `#FDB927`):** Strictly 1% accent — `2px` nav underlines, `3px` progress indicator, borders, and high-contrast highlights on dark surfaces (`purple-700`/`800`/`900`, `#0E0D12`, or `ink`). On light warm-paper surfaces, editorial amber text uses `{colors.secondary-deep}` (`#B45309`, 4.7:1) and brand-mark gold iconography uses `{colors.brand-mark-amber}` (`#B87B00`, ~3.45:1) paired with `{colors.brand-mark-purple}` (`#552583`) so icons stay crisp on white and light browser tabs.
- **Domain Accents:** `{colors.tertiary}` (`#264639`, Deep Evergreen) and `{colors.alpine-indigo}` (`#274D6E`, Fuji Indigo) appear solely as restrained semantic badges (DAC/LCA and Travel), never competing with primary clickable purple.
- **Tuned Blog Dark Mode (`matery` `.dark`):** Never simply invert light mode or place high-saturation `#FDB927` glare on `#0E0D12`. Use `{colors.dark-canvas}` (`#0E0D12`), `{colors.dark-surface}` (`#16141C`), `{colors.dark-line}` (`#2A2633`), `{colors.dark-ink}` (`#E7E5E4`, 15.42:1), `{colors.dark-ink-soft}` (`#A8A29E`, 7.23:1), lightened `{colors.dark-purple}` (`#C49BF2`, 8.59:1), and desaturated `{colors.dark-gold}` (`#EAB949`, 10.63:1).

## Typography

```yaml
typography:
  display-xl:
    fontFamily: "Newsreader, Noto Serif SC, Georgia, serif"
    fontSize: 48px
    fontWeight: "400"
    lineHeight: 1.08
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: "Newsreader, Noto Serif SC, Georgia, serif"
    fontSize: 36px
    fontWeight: "500"
    lineHeight: 1.15
    letterSpacing: -0.015em
  headline-md:
    fontFamily: "Newsreader, Noto Serif SC, Georgia, serif"
    fontSize: 24px
    fontWeight: "500"
    lineHeight: 1.25
    letterSpacing: -0.01em
  body-lg:
    fontFamily: "Plus Jakarta Sans, Noto Sans SC, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 1.65
    letterSpacing: -0.005em
  body-md:
    fontFamily: "Plus Jakarta Sans, Noto Sans SC, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 1.65
    letterSpacing: 0em
  body-sm:
    fontFamily: "Plus Jakarta Sans, Noto Sans SC, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 1.6
    letterSpacing: 0em
  label-mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: 12px
    fontWeight: "600"
    lineHeight: 1.2
    letterSpacing: 0.10em
  brand-sig:
    fontFamily: "Permanent Marker, cursive"
    fontSize: 24px
    fontWeight: "400"
    lineHeight: 1.0
    letterSpacing: 0.01em
  brand-sans:
    fontFamily: "Oswald, sans-serif"
    fontSize: 13px
    fontWeight: "700"
    lineHeight: 1.0
    letterSpacing: 0.18em
```

Five purposeful font families carry distinct editorial roles with strict modular sizing (`1rem` body minimum) and typographic discipline:

- **Three Core Weights (`400 / 500–600 / 700`):** Body and lead paragraphs use crisp `400` Regular (never weak `300` on light paper); labels and interactive UI use `500–600`; strong headings and condensed wordmark tags use `700` (never unloaded `800`).
- **Editorial Serif (`Newsreader` + `Noto Serif SC`):** Headlines (`h1`, `h2`, `.editorial-display`) with `font-optical-sizing: auto` and `text-wrap: balance` to eliminate single-word widows.
- **Humanist Sans (`Plus Jakarta Sans` + `Noto Sans SC`):** Body prose constrained to a comfortable **`45–75ch` (`max-width: 65ch`) measure**, left-aligned (`text-align: left`, never `justify` on web abstracts), with `text-wrap: pretty` and Sentence-case CTAs (e.g., `Send message`).
- **Technical Monospace (`JetBrains Mono`):** Kickers, dates, DOIs, counters, and tables using `font-variant-numeric: tabular-nums` and disciplined `0.10em` caps tracking so columns align cleanly.
- **Hanging Punctuation & Rock-Editorial Wordmark Lockup (W3):** `blockquote` enables `hanging-punctuation: first allow-end`; **`Permanent Marker`** (`Jerome`) paired with uppercase condensed **`Oswald`** (`LAU` on portfolio / `BLOG` on blog) expresses rock-inspired freedom while staying anchored beside the `32×32px` `JL v6` icon.

## Brand Identity & Symbolic Mark (`JL v6`)

A two-tier responsive identity unites inner depth with outer rock-and-exploration energy:

- **Scalable Primary SVG (`JL v6 · Meteor Polaris + Kobe 4`, `viewBox="0 0 120 120"`, `32×32px` navbar/footer lockup):**
  1. **Shared `15°` Slanted Spine → Acoustic Guitar Neck:** Pointed hexagonal headstock, 3×2 tuning pegs, nut gap, and 5 parallel segmented fretboard blocks.
  2. **Bottom-Left `J` Hook → Heart:** Flowing purple open heart loop cradling a centered, plump Burnished Amber Gold inner heart.
  3. **Bottom-Right `L` Foot → Unbranded Kobe 4 Low-Top:** Aerodynamic low-top basketball sneaker silhouette with Flywire rib accents and gold midsole line (**strictly zero Nike Swoosh or third-party marks**).
  4. **Upper-Right Sky → Fuller 8-Ray Polaris North Star & `45°` Meteor Shower:** Radiant astronomical compass star framed by 3 diagonal shooting-star trails.
- **Adaptive Light/Dark Color Policy:** Light surfaces and light browser tabs render `{colors.brand-mark-purple}` (`#552583`) + `{colors.brand-mark-amber}` (`#B87B00`) + `{colors.brand-mark-meteor}` (`#9A72C4`); transparent hero navbars, blog dark mode, and dark browser tabs automatically switch to `#C49BF2` + `#FDB927` + `#D4B6FA` (via `@media (prefers-color-scheme: dark)` in `favicon.svg?v=3` and reactive classes in `Logo.js`).
- **Brand Kit & Large Emblem Archive:** Master SVGs (`jl-v6-meteor-{light,dark,mono}.svg`) and the detailed flat-vector large emblem **6B** (`jl-v6-badge-6b-kobe4.jpg`, 4-point sparkle meteor tips) live in `personal_website/assets/brand/`. Legacy geometric Branch 2 concepts remain archived in `personal_website/assets/brand-archive/`.

## Layout & Spacing

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  nav-height: 74px
  section: 96px
  container-max: 1200px
```

Content sits in centered reading containers (`max-width: 1140px–1200px`, long-form prose measure `65ch`) with generous horizontal breathing room (`clamp(1.25rem, 4.5vw, 4rem)`) and fluid vertical section rhythm (`clamp(4rem, 7vw, 6rem)`).

- **Fixed Top Navigation:** Standardized across all `personal_website` pages at `{spacing.nav-height}` (`74px`), frosted glass `rgba(250, 247, 242, 0.92)` with `backdrop-filter: blur(14px)` and a `1px` `{colors.line}` bottom rule.
- **Blog TOC Clearance (`1280px+`):** `CatalogWrapper` sizes the floating sidebar to `xl:w-56 xl:-mr-60` / `2xl:w-64 2xl:-mr-72` so it never clips at `1280×800`.

## Elevation & Depth

Depth relies on **Warm Paper Stacking + Tinted Shadows** (never pure-black `rgba(0, 0, 0, ...)` drop shadows):

1. **Ground (`{colors.canvas}`):** Archival `#FAF7F2` with subtle grain overlay (`opacity: 0.025`).
2. **Surface (`{colors.surface}`):** `#FFFFFF` cards separated by `1px solid` `{colors.line}` (`#E6E1D5`) and warm-ink tinted resting shadows (`rgba(27, 25, 23, 0.04)`).
3. **Interactive Hover Lift:** Interactive cards lift `-2px` to `-4px` on hover, shifting border to `{colors.purple-700}` (`#461D6E`) and casting a purple-tinted shadow (`rgba(42, 16, 66, 0.10)`).

## Shapes

```yaml
rounded:
  none: 0px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 20px
  2xl: 28px
  pill: 9999px
```

Corner radii follow semantic container weight: `{rounded.md}` (`8px`) for blog cards/dispatches, `{rounded.lg}` (`10px`) for paper cards, `{rounded.2xl}` (`28px`) / `{rounded.xl}` (`20px`) for hero showcase frames, `{rounded.sm}` (`6px`) for static credential chips, and `{rounded.pill}` (`9999px`) for interactive buttons, pills, and search inputs.

## Motion & Micro-interaction

```yaml
motion:
  fast:
    duration: 160ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  base:
    duration: 240ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  slow:
    duration: 420ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  drawer:
    duration: 300ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.32, 0.72, 0, 1)"
```

Every interactive control implements **complete five-state feedback**:

1. **Default:** Crisp border/surface contrast (`>= 4.5:1`).
2. **Hover:** One tonal step shift (`purple-700` → `purple-800`, or `purple-50` → `purple-100`) with tinted shadow lift.
3. **Pressed (`:active`):** Tactile damping (`transform: scale(0.98)`) and deeper step (`purple-900`).
4. **Focused (`:focus-visible`):** `2px` solid `{colors.purple-700}` ring in light mode (`{colors.dark-gold}` `#EAB949` in dark mode) plus `3px` offset/soft halo (`rgba(70, 29, 110, 0.12)`).
5. **Disabled & Error:** Reduced opacity (`0.55`), `cursor: not-allowed`, and explicit icon + descriptive message (never color alone).

## Voice & Content Strategy

- **Bilingual Parity (EN / ZH):** `personal_website` uses in-place DOM switching via `site-i18n.js`; `Notionnext-website` uses `themes/matery/utils/bilingual.js`. Both languages preserve parallel editorial dignity and `45–75ch` reading width.
- **No Synthetic Filler:** Every metric, quote, book note, and citation traces back to Jerome's real papers, Notion `Second Brain`, or `Personal Website / Jerome` entries.

## Components

```yaml
components:
  page-shell:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: "{spacing.lg}"
  nav-link:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-sm}"
    padding: "{spacing.sm}"
  nav-cta:
    backgroundColor: "{colors.purple-50}"
    textColor: "{colors.purple-700}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "{spacing.sm}"
  nav-cta-hover:
    backgroundColor: "{colors.purple-100}"
    textColor: "{colors.purple-700}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "{spacing.sm}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "{spacing.md}"
  button-primary-hover:
    backgroundColor: "{colors.purple-800}"
    textColor: "{colors.secondary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "{spacing.md}"
  button-primary-active:
    backgroundColor: "{colors.purple-900}"
    textColor: "{colors.secondary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "{spacing.md}"
  button-soft:
    backgroundColor: "{colors.purple-600}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "{spacing.md}"
  button-mid:
    backgroundColor: "{colors.purple-500}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "{spacing.md}"
  pill-tint:
    backgroundColor: "{colors.purple-200}"
    textColor: "{colors.purple-900}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.pill}"
    padding: "{spacing.xs}"
  pill-deep-contrast:
    backgroundColor: "{colors.purple-950}"
    textColor: "{colors.purple-300}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.pill}"
    padding: "{spacing.xs}"
  badge-light-purple:
    backgroundColor: "{colors.purple-400}"
    textColor: "{colors.purple-950}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  badge-gold:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.ink}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.pill}"
    padding: "{spacing.xs}"
  highlight-accent-text:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.secondary-deep}"
    typography: "{typography.headline-md}"
    padding: "{spacing.xs}"
  badge-research:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.tertiary}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  badge-travel:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.alpine-indigo}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  card-editorial:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.xl}"
  card-callout:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  site-footer:
    backgroundColor: "{colors.footer-bg}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-sm}"
    padding: "{spacing.2xl}"
  metadata-caption:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label-mono}"
    padding: "{spacing.xs}"
  divider-rule:
    backgroundColor: "{colors.line}"
    height: 1px
  dark-page-shell:
    backgroundColor: "{colors.dark-canvas}"
    textColor: "{colors.dark-ink}"
    typography: "{typography.body-md}"
    padding: "{spacing.lg}"
  dark-card-editorial:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.dark-ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  dark-metadata-caption:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.dark-ink-soft}"
    typography: "{typography.label-mono}"
    padding: "{spacing.xs}"
  dark-link:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.dark-purple}"
    typography: "{typography.body-sm}"
    padding: "{spacing.xs}"
  dark-accent-gold:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.dark-gold}"
    typography: "{typography.label-mono}"
    padding: "{spacing.xs}"
  dark-divider-rule:
    backgroundColor: "{colors.dark-line}"
    height: 1px
```

### Dual-Site Component Mapping

- **Navbar, Brand Lockup & Language Toggle:** `personal_website` `.site-nav` (`74px`, `theme.css?v=5`) and `Notionnext-website` `Header.js` / `Logo.js` / `LangSwitcher.js` share the frosted `#FAF7F2` bar, `32×32px` `JL v6` icon + `Permanent Marker` / `Oswald` wordmark, `2px` `#FDB927` active underline, unified **`CN` / `EN`** globe toggle pill, and `purple-50` → `purple-700` → `purple-800` → `purple-900` interactive states.
- **Horizontal Smooth-Scroll Shelves (Zero-Reload Pattern):** Both sites share the Google-Blog-inspired horizontal scroll bar control pattern — left-aligned circular `<` / `>` buttons (`40×40px`, disabled at bounds) paired with a `3px → 5–6px` hover/drag purple scrollbar synced at 60fps via `scrollLeft` (no snap-back, no page reload):
  - `personal_website/about.html` Section 4 (`4. Interests & Passions`): 8 horizontal cards (`01 / 08`–`08 / 08`, including `Snowboarding` & `Bungee Jumping`).
  - `Notionnext-website` homepage (`BlogPostListPage.js` `HorizontalPostShelf` fed by `allHomePosts` in `pages/index.js`): 2-row desktop (6 cards visible at once) / 1-row mobile horizontal scrolling archive across all published posts with live `tabular-nums` range readout (`01–06 / 76`).
- **Structured Grids & Cards:** `about.html` Section 3 (`Technical Skills & Toolkit`) uses a balanced 2×2 `.skills-grid`. Post, Dispatch & Paper cards share `{colors.surface}`, `1px` `{colors.line}` border, tinted resting/hover shadows, and purple hover border; non-clickable eyebrows stay neutral (`ink-soft`/`ink-muted`).
- **Footer:** Both sites anchor on `{colors.footer-bg}` (`#F5F2EB`) with `{colors.line}` divider and cross-site navigation (`Portfolio ↗` / `JeromeBlog`).

## Do's and Don'ts

### Do
- **Do** enforce the **60-30-10** split (`#FAF7F2`/`#FFFFFF` 60%, warm neutrals 30%, Purple `50–950` + 1% Gold 10%).
- **Do** keep Purple (`purple-700`/`800`/`900`) strictly for **clickable/interactive elements and active states**; non-clickable kickers and labels stay in warm neutral ink.
- **Do** use the unified **Purple 50–950** scale everywhere instead of inventing ad-hoc purple hexes (`#30134C`, `#351454`, `#572488`, `#5c2a8c`, `#6f35a8`).
- **Do** tint all card/button shadows with warm ink (`27 25 23`) or deep purple (`42 16 66`), and desaturate dark-mode highlights (`#EAB949`, `#C49BF2`).
- **Do** keep `400 / 500–600 / 700` weights, `65ch` prose measure, left-aligned abstracts, `tabular-nums`, and `text-wrap: balance`.

### Don't
- **Don't** place `#FDB927` text on `#FAF7F2` or `#FFFFFF` (1.62:1 contrast), or use glaring `#FDB927` for long text in dark mode (use `#EAB949`).
- **Don't** use pure-black `rgba(0, 0, 0, ...)` drop shadows on warm paper cards or inputs.
- **Don't** use `text-align: justify` on web abstracts or `font-weight: 800` / weak `300` on reading prose.
- **Don't** rely on color alone for form errors or chart meaning—pair with explicit icons and labels.
- **Don't** place pure `#FDB927` icon strokes/fills on light `#FAF7F2`/`#FFFFFF` surfaces (use `#B87B00` on light and reserve `#FDB927` for dark/transparent surfaces), and never add third-party trademarks (e.g., Nike Swoosh) onto the `JL v6` Kobe 4 sneaker silhouette.
- **Don't** replace Blog `Hero.js`'s full-screen cover photo or break `HorizontalPostShelf`'s `disableAos` prop (off-screen horizontal cards would otherwise stay hidden at `opacity: 0`).
