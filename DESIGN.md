---
version: alpha
name: Jerome Lau Editorial System
description: Warm editorial monograph meets Lakers purple-and-gold discipline — shared visual identity for Jerome Lau's personal portfolio (jeromelau.vercel.app) and NotionNext blog (JeromeBlog / jerome824.vercel.app).
---

## Overview

A warm, tactile **Editorial Monograph** paired with **Mamba Discipline** — an academic researcher's printed notebook meets a Lakers-inspired signature accent system. The audience is fellow researchers, thoughtful readers, and collaborators arriving at either the portfolio (`jeromelau.vercel.app`) or the long-form blog (`jerome824.vercel.app`).

The design rejects cold `#FFFFFF` SaaS templates, neon dark-mode defaults, and generic gradient cards. Instead, every page sits on warm archival paper (`#FAF7F2`), speaks in `Newsreader` serif headlines and `Plus Jakarta Sans` prose (with `Noto Serif SC` / `Noto Sans SC` for Simplified Chinese), and uses Lakers Purple (`#461D6E`) and Gold (`#FDB927`) with strict restraint: purple carries primary interactive commitment, while gold acts as a razor-thin indicator or high-contrast badge against deep purple—never as low-contrast body text on light paper.

### Dual-Site Architecture

This `DESIGN.md` is the single visual source of truth shared across two synchronized repositories:

- **Personal Portfolio (`personal_website` → `https://jeromelau.vercel.app/`)**: Static multi-page editorial showcase with in-place EN/ZH switching (`site-i18n.js`). Canonical copy of this file lives at `personal_website/DESIGN.md`.
- **NotionNext Blog (`Notionnext-website` → `https://jerome824.vercel.app/`, title `JeromeBlog`)**: Next.js + Tailwind CSS using the customized `matery` theme, supporting both the warm paper light mode and deep plum-charcoal dark mode. Mirrored at `Notionnext-website/DESIGN.md`.

## Colors

```yaml
colors:
  primary: "#461D6E"
  on-primary: "#FFFFFF"
  primary-deep: "#2A1042"
  primary-soft: "#F4EFF9"
  secondary: "#FDB927"
  secondary-deep: "#B45309"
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
  dark-ink: "#E7E5E4"
  dark-ink-soft: "#A8A29E"
```

The palette layers warm archival neutrals underneath disciplined Lakers Purple & Gold, plus two domain-specific semantic accents:

- **Warm Paper Foundation:** `{colors.canvas}` (`#FAF7F2`) is the universal light-mode page ground; `{colors.surface}` (`#FFFFFF`) is reserved for elevated cards and inputs; `{colors.surface-alt}` (`#F3EFE6`) and `{colors.footer-bg}` (`#F5F2EB`) create subtle recessed zones (callouts, copyright blocks, footer).
- **Editorial Ink:** `{colors.ink}` (`#1B1917`) carries headlines and primary copy (16.4:1 contrast on canvas); `{colors.ink-soft}` (`#635F56`) handles secondary descriptions and nav links (5.95:1 on canvas); `{colors.ink-muted}` (`#726C62`) is the minimum accessible tone for timestamps and captions (4.87:1 on canvas — replacing legacy `#989284` which drops to 2.9:1).
- **Lakers Purple & Gold:** `{colors.primary}` (`#461D6E`) drives primary CTAs, active tags, scrollbar thumbs, and card hover borders. `{colors.primary-deep}` (`#2A1042`) handles deep hover/gradient anchors. `{colors.secondary}` (`#FDB927`) is **bright gold** (1.62:1 on light canvas — unreadable as light-mode text!), reserved strictly for 2px nav underlines, 3px scroll-progress bar, borders, text on `{colors.primary}`/`{colors.primary-deep}` (7.31:1 / 9.71:1), dark ink badges (`#1B1917` on `#FDB927`, 10.14:1), and dark-mode highlights (`#FDB927` on `#0E0D12`, 11.19:1). When an amber/gold text highlight is needed on light paper, use `{colors.secondary-deep}` (`#B45309`, 4.7:1).
- **Domain Accents:** `{colors.tertiary}` (`#264639`, Deep Evergreen) signals Direct Air Capture (DAC), Life Cycle Assessment (LCA), and engineering research sections; `{colors.alpine-indigo}` (`#274D6E`, Fuji Indigo) signals travel dispatches and contemplative essays.
- **Blog Dark Mode (`matery` `.dark`):** `{colors.dark-canvas}` (`#0E0D12`) paired with `{colors.dark-surface}` (`#16141C`), `{colors.dark-ink}` (`#E7E5E4`, 15.42:1), and `{colors.dark-ink-soft}` (`#A8A29E`, 7.23:1). In dark mode, `{colors.secondary}` (`#FDB927`) becomes the primary accessible link/hover highlight.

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
    fontWeight: "300"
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
    letterSpacing: 0.12em
  brand-sig:
    fontFamily: "Caveat, cursive"
    fontSize: 34px
    fontWeight: "700"
    lineHeight: 1.0
    letterSpacing: 0em
  brand-sans:
    fontFamily: "Plus Jakarta Sans, Noto Sans SC, sans-serif"
    fontSize: 13px
    fontWeight: "800"
    lineHeight: 1.0
    letterSpacing: 0.16em
```

Four purposeful font families carry distinct editorial roles:

- **Editorial Serif (`Newsreader` + `Noto Serif SC`):** Headlines (`h1`, `h2`, card titles, `.editorial-display`). Regular/Medium weights (`400`–`500`) preserve broadsheet elegance; italicized `Newsreader` carries emotional or academic emphasis. Fluid desktop scaling uses `clamp(2.8rem, 5.4vw, 4.8rem)` for the hero display title.
- **Humanist Sans (`Plus Jakarta Sans` + `Noto Sans SC`):** Body prose, navigation links, lead paragraphs (weight `300` at `1.05rem–1.35rem`), and UI controls. Every page in `personal_website` and the blog must load `Noto Serif SC` and `Noto Sans SC` alongside Latin fonts so in-place ZH/EN switching never falls back to raw system Song/Hei fonts.
- **Technical Monospace (`JetBrains Mono`):** Kickers (`01 / ...`), timestamps, DOIs, reading-time badges, tag counts, and live-sync status pills. Typically uppercase with `0.12em` tracking and tabular numerals (`font-variant-numeric: tabular-nums`).
- **Signature Script (`Caveat`):** Reserved exclusively for the handwritten `Jerome` / `JL` signature mark paired with uppercase `LAU` in `{typography.brand-sans}`. Never use `Caveat` for body text or section headings.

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

Content sits in centered reading containers (`max-width: 1140px–1200px`, prose measure `62ch`) with generous horizontal breathing room (`clamp(1.25rem, 4.5vw, 4rem)`) and fluid vertical section rhythm (`clamp(4rem, 7vw, 6rem)`).

- **Fixed Top Navigation:** Standardized across all `personal_website` pages at `{spacing.nav-height}` (`74px`, replacing the `80px` drift on paper subpages), frosted glass `rgba(250, 247, 242, 0.90)` with `backdrop-filter: blur(14px)` and a `1px` `{colors.line}` bottom rule.
- **Responsive Breakpoints:** Mobile-first collapse at `860px` (static site nav drawer) and `720px` / `960px` / `1140px` (`Notionnext-website` Tailwind breakpoints). On mobile, hero/article grids stack cleanly to a single column with zero horizontal overflow (`overflow-x: clip`).

## Elevation & Depth

Depth relies on **Warm Paper Stacking + Hairline Definition**, not heavy drop shadows:

1. **Ground (`{colors.canvas}`):** Archival `#FAF7F2` with an ultra-subtle fixed noise grain overlay (`opacity: 0.025` on static pages).
2. **Surface (`{colors.surface}`):** Crisp `#FFFFFF` cards separated by a `1px solid` `{colors.line}` (`#E6E1D5`) hairline border and whisper-quiet resting shadow (`0 4px 18px rgba(0, 0, 0, 0.02)`).
3. **Interactive Hover Lift:** Cards elevate by `-3px` to `-4px` on hover, shifting border to `{colors.primary}` (`#461D6E`) and casting a subtle purple-tinted shadow (`0 12px 28px rgba(70, 29, 110, 0.08)`).
4. **Sticky Chrome:** Fixed navbar and sticky topic filter bar use frosted warm paper (`backdrop-filter: blur(14px)`) rather than opaque dark bars.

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

Corner radii follow semantic container weight:

- **Editorial & Blog Cards:** `{rounded.md}` (`8px`) for blog post cards and dispatches; `{rounded.lg}` (`10px`) for academic paper cards.
- **Featured Hero Showcase Frame:** `{rounded.2xl}` (`28px`) outer container with `{rounded.xl}` (`20px`) nested photo frames (e.g., Contact hero card).
- **Badges & Micro-Chips:** `{rounded.sm}` (`6px`) for structured technical/credential hero badges; `{rounded.pill}` (`9999px`) for interactive filter pills, tag capsules, search inputs, language toggle buttons, and floating action buttons.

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

Transitions feel poised, tactile, and mechanical—never bouncy or theatrical:

- **Nav Underline Sweep:** `2px` `{colors.secondary}` (`#FDB927`) underline expands smoothly from `width: 0` (or `scaleX(0)`) to `100%` over `{motion.base}` (`240ms`).
- **Scroll Progress Indicator:** A `3px` fixed top bar in `{colors.secondary}` (`#FDB927`) tracks reading depth cleanly across long monographs.
- **Accessibility:** Always honor `@media (prefers-reduced-motion: reduce)` by collapsing smooth scrolling and transition durations.

## Voice & Content Strategy

- **Bilingual Parity (EN / ZH):** `personal_website` uses in-place DOM switching via `site-i18n.js`; `Notionnext-website` uses `themes/matery/utils/bilingual.js` (`translateLabel`). Copy in both languages must keep parallel editorial dignity—academic precision on DAC/LCA project pages, warm personal candor on `About`, `Topics`, and `Blog` dispatches.
- **No Synthetic Filler:** Never use Lorem Ipsum or generic AI-portfolio slogans. Every metric, quote, book note, and citation traces back to Jerome's real papers, Notion `Second Brain`, or `Personal Website / Jerome` entries.
- **Editorial Kicker Pattern:** Major sections open with a short uppercase `JetBrains Mono` kicker prefixed by a `18px × 1px` `{colors.secondary}` gold hairline rule.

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
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary}"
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
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.secondary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "{spacing.md}"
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
```

### Dual-Site Component Mapping

- **Navbar & Language Toggle:** In `personal_website`, `.site-nav` (`74px` height) houses `.brand-signature-mark` on the left, `.nav-center-menu` in the center, and `.nav-right-tools` (search input, paired `.nav-lang-btn`, and `.nav-cta-btn`) on the right. In `Notionnext-website`, `themes/matery/components/Header.js` and `LangSwitcher.js` mirror the same translucent `#FAF7F2` bar, `2px` `#FDB927` menu underline, and purple pill language toggle.
- **Post & Paper Cards:** `personal_website` `.blog-card` / `.dispatch-row` / `.paper-card` and `Notionnext-website` `BlogPostCard.js` share `{colors.surface}` (`#FFFFFF`), `1px` `{colors.line}` (`#E6E1D5`) border, `{rounded.md}` (`8px`)–`{rounded.lg}` (`10px`) corners, and the purple-border + purple-shadow hover lift.
- **Tags & Domain Pills:** Default pills use `{colors.primary-soft}` tint (`rgba(70, 29, 110, 0.06–0.08)`) with `{colors.primary}` text; active/selected pills switch to solid `{colors.primary}` background with `{colors.secondary}` gold text (`7.31:1` contrast).
- **Footer:** Both sites anchor on `{colors.footer-bg}` (`#F5F2EB`) with a `1px` `{colors.line}` top border, `{colors.ink-soft}` copy, and cross-site navigation (`Portfolio ↗` / `JeromeBlog`).

## Do's and Don'ts

### Do
- **Do** keep `#FAF7F2` (`{colors.canvas}`) as the universal light-mode background and `#0E0D12` (`{colors.dark-canvas}`) for blog dark mode.
- **Do** reserve `#FDB927` (`{colors.secondary}`) for hairlines, `2px` active/hover underlines, borders, dark-mode accents, or text paired with `#461D6E`/`#2A1042`/`#1B1917`.
- **Do** include `Noto Serif SC` and `Noto Sans SC` in every page/theme font stack so Chinese translations never degrade to unstyled OS fallback fonts.
- **Do** keep `AGENTS.md` guardrails intact alongside this file (`personal_website/AGENTS.md` and `Notionnext-website/AGENTS.md` govern domains, CORS, and Notion sync).
- **Do** centralize `:root` tokens into a shared CSS layer in `personal_website` and Tailwind theme extensions in `Notionnext-website` rather than duplicating inline `<style>:root` blocks or hardcoding `bg-[#461D6E]` across new components.

### Don't
- **Don't** place `#FDB927` text directly on `#FAF7F2` or `#FFFFFF` backgrounds (1.62:1 contrast — fails WCAG AA). Use `#B45309` (`{colors.secondary-deep}`) or `#461D6E` (`{colors.primary}`) instead.
- **Don't** use `#989284` for readable text or timestamps on `#FAF7F2` (2.9:1 contrast); use `#726C62` (`{colors.ink-muted}`, 4.87:1) or `#635F56` (`{colors.ink-soft}`, 5.95:1).
- **Don't** introduce unrelated template colors (such as NotionNext's default `#3758F9` blue or `scrollcraft.css`'s un-overridden `#08090b` / `#d8ff3e` neon defaults) into user-facing surfaces.
- **Don't** mix `74px` and `80px` navbar heights across pages, or leave duplicate footer CSS systems (`.mel-footer` + `.site-footer`) in the same stylesheet.
- **Don't** re-enable `WIDGET_PET` or `ENABLE_RSS` in the blog, or add unrequested neon glows, glassmorphism cards over complex photography, or generic placeholder copy.
