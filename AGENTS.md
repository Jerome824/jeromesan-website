# Personal Website Guardrails (`jeromelau.vercel.app`)

These invariants apply whenever modifying the static personal site (`D:\ProgramData\Personal\personal_website`).

## Domain, Redirects & Metadata
- **Canonical domain**: `https://jeromelau.vercel.app/` (Vercel project `jeromelau`). Never expose `jeromesan.vercel.app` or `jeromesan-website.vercel.app` as primary links.
- **307 Redirect preservation**: Keep host-based 307 redirects in `vercel.json` mapping `jeromesan.vercel.app` and `jeromesan-website.vercel.app` (`/(.*)`) to `https://jeromelau.vercel.app/$1` so legacy book-review and external links never 404.
- **Tab title, favicon & brand lockup**: Keep `<link rel="icon" type="image/svg+xml" href="favicon.svg?v=3">` (adaptive light/dark `JL v6` meteor-Polaris Kobe 4 mark), `favicon.ico?v=3`, and `apple-touch-icon.png?v=3` in every active `.html` page `<head>`, preserve `<title>Jerome Lau · Keep Going On</title>` in `index.html`, and keep header/footer `.brand-mini-mark` (`32×32px`) synchronized with `assets/brand/jl-v6-meteor-light.svg` (large emblem **6B** archived at `assets/brand/jl-v6-badge-6b-kobe4.jpg`).

## In-Place Bilingual Architecture
- Keep language switching **in-place** via `site-i18n.js` (caching original English DOM and syncing `localStorage` keys `jerome_site_lang` / `jerome_topics_lang` plus `?lang=`). Never revert to separate translated HTML pages; keep `index-zh.html` strictly as a lightweight redirect shim.
- Ensure every page includes paired desktop + mobile drawer `.nav-lang-btn` (`CN` / `EN`) controls aligned horizontally inside `.nav-right-tools`, and keep `about.html`'s 8-card `4. Interests & Passions` horizontal carousel (`01 / 08`–`08 / 08`) synchronized with `hobbyZh` (length 8) in `site-i18n.js`.

## Content Authenticity & Sync Resilience
- Never ship generic placeholder copy on topic, project, or blog summary sections; ground text in Jerome's real Notion `Second Brain` / `Jerome` data.
- Keep `blog-sync.js` querying canonical bucket sizes (`limit=6` or `limit=200`) against `https://jerome824.vercel.app/api/posts` with resilient `sessionStorage`/`localStorage` TTL fallback so temporary network blips never leave empty lists or spike Vercel quota.

## Visual Design System
- Follow `DESIGN.md` (v1.0) as the visual source of truth (`#FAF7F2` / `#461D6E` / `#FDB927`, light-surface brand amber `#B87B00`, `Permanent Marker` + `Oswald` W3 wordmark, WCAG AA+ contrast, EN/ZH font parity). Keep shared `:root` tokens, `.site-nav` (`74px`), `.brand-mini-mark` (`32×32px`), and `.site-footer` styles centralized in `theme.css?v=5` (loaded after `scrollcraft.css`) rather than duplicating inline `<style>:root` blocks in individual HTML pages. Keep `index.html` Hero Lego image (`assets/jeromesan-hero.jpg`) untouched unless explicitly requested.
