# Personal Website Guardrails (`jeromelau.vercel.app`)

These invariants apply whenever modifying the static personal site (`D:\ProgramData\Personal\personal_website`).

## Domain, Redirects & Metadata
- **Canonical domain**: `https://jeromelau.vercel.app/` (Vercel project `jeromelau`). Never expose `jeromesan.vercel.app` or `jeromesan-website.vercel.app` as primary links.
- **307 Redirect preservation**: Keep host-based 307 redirects in `vercel.json` mapping `jeromesan.vercel.app` and `jeromesan-website.vercel.app` (`/(.*)`) to `https://jeromelau.vercel.app/$1` so legacy book-review and external links never 404.
- **Tab title & favicon**: Keep `<link rel="icon" type="image/svg+xml" href="favicon.svg">` in every `.html` page `<head>`, and preserve `<title>Jerome Lau · Keep Going On</title>` in `index.html`.

## In-Place Bilingual Architecture
- Keep language switching **in-place** via `site-i18n.js` (caching original English DOM and syncing `localStorage` keys `jerome_site_lang` / `jerome_topics_lang` plus `?lang=`). Never revert to separate translated HTML pages; keep `index-zh.html` strictly as a lightweight redirect shim.
- Ensure every page includes paired desktop + mobile drawer `.nav-lang-btn` controls aligned horizontally inside `.nav-right-tools`.

## Content Authenticity & Sync Resilience
- Never ship generic placeholder copy on topic, project, or blog summary sections; ground text in Jerome's real Notion `Second Brain` / `Jerome` data.
- Keep `blog-sync.js` querying canonical bucket sizes (`limit=6` or `limit=200`) against `https://jerome824.vercel.app/api/posts` with resilient `sessionStorage`/`localStorage` TTL fallback so temporary network blips never leave empty lists or spike Vercel quota.

## Visual Design System
- Follow `DESIGN.md` as the visual source of truth (`#FAF7F2` / `#461D6E` / `#FDB927`, WCAG AA+ contrast, EN/ZH font parity). Keep shared `:root` tokens, `.site-nav` (`74px`), and `.site-footer` styles centralized in `theme.css` (loaded after `scrollcraft.css`) rather than duplicating inline `<style>:root` blocks in individual HTML pages.
