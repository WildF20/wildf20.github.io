# Product Requirements Document (PRD): Personal Developer Portfolio

| Field | Detail |
| :--- | :--- |
| **Project** | `wildf20.github.io` — Personal Developer Portfolio & Technical Blog |
| **Document Status** | Approved — In Implementation |
| **Target Host** | GitHub Pages (`https://wildf20.github.io`) — Static Site |
| **Languages** | English (`en`, default) & Indonesian (`id`) |
| **Recommended Stack** | Astro 5/6, Tailwind CSS v4, TypeScript, MDX |

---

## 1. Project Overview & Goals

### 1.1 Product Vision
Create a fast, accessible, minimalist bilingual (`EN`/`ID`) developer portfolio and technical writing platform deployed statically on GitHub Pages, built on a clean, zero-duplication codebase.

### 1.2 Core Goals & Success Criteria
1. **Immediate Engineering Credibility:** Communicate developer identity, core capabilities, and top projects within 10 seconds of landing.
2. **Bilingual Parity Without Duplication:** Serve global (`en`) and Indonesian (`id`) audiences from one shared template tree, centralized UI dictionaries, and type-safe localized Markdown/MDX collections.
3. **Frictionless Content Publishing:** Adding a new project case study or technical blog post requires only committing an `.md`/`.mdx` file—no UI code edits or manual HTML updates.
4. **Top-Tier Static Performance:** Achieve Lighthouse scores of **≥ 95** across Performance, Accessibility, Best Practices, and SEO.

---

## 2. Target Audience & Personas

| Persona | Primary Language | Primary Journey | What They Value |
| :--- | :--- | :--- | :--- |
| **International Recruiters & Hiring Managers** | `EN` | `Home` → `About` → `Projects` → Resume PDF | Clear role fit, production experience, architectural clarity, fast load. |
| **Indonesian Tech Leads, Clients & Recruiters** | `ID` / `EN` | `Home` → `Projects` → `Contact` | Clear communication in Bahasa Indonesia/English, concrete deliverables, easy contact. |
| **Fellow Developers & Technical Readers** | `EN` / `ID` | Search / Social → `Blog [slug]` / Open Source | Readable prose (`60–70ch`), clean syntax-highlighted code blocks, dark mode, RSS feeds. |

---

## 3. Functional Requirements

### 3.1 FR-1: Routing & Internationalization (`en` / `id`)
* **FR-1.1 Single Route Tree:** All core routes (`Home`, `About`, `Projects`, `Blog`, `Contact`) must be generated dynamically for `/en/...` and `/id/...` from a single `src/pages/[lang]/` template hierarchy—never duplicating page files per language.
* **FR-1.2 Centralized UI Dictionaries:** All visible UI strings (navigation, buttons, labels, section headings, `aria-label` attributes, meta descriptions) must live in `src/i18n/en.json` and `src/i18n/id.json` with identical dot-notated keys.
* **FR-1.3 Dictionary Fallback:** `t(lang, key)` must resolve from the active locale and gracefully fall back to `en.json` if a key is temporarily missing, while pre-commit audits ([i18n-audit](../../.agents/skills/i18n-audit/SKILL.md)) enforce 100% key parity.
* **FR-1.4 Smart Language Switcher:**
  * On static pages (`/en/about/` ↔ `/id/about/`), navigates to the equivalent localized path.
  * On content pages (`/en/blog/[slug]/` or `/en/projects/[slug]/`), resolves the counterpart entry matching the same frontmatter `translationKey` so translated slugs map accurately.
* **FR-1.5 Zero-404 Untranslated Content Fallback:**
  * If a blog post or project case study exists in only one language (e.g., `en` only), the alternate route (`/id/blog/[slug]/`) must still render statically using the available content inside the `/id/` UI shell.
  * Must display a prominent, accessible `TranslationNotice` banner (e.g., *"Artikel ini belum tersedia dalam Bahasa Indonesia. Menampilkan versi Bahasa Inggris."*), set `lang="en"` on the `<article>` element, and point `<link rel="canonical">` to the primary language URL.

### 3.2 FR-2: Core Page & Component Features
* **FR-2.1 Global Shell:**
  * Responsive sticky/clean header with brand name, 5 route links (`Home`, `About`, `Projects`, `Blog`, `Contact`), `EN | ID` switcher, and `ThemeToggle`.
  * Progressive-enhancement mobile navigation menu (lightweight/accessible).
  * Minimal footer with copyright, social links, and localized RSS feed links.
* **FR-2.2 `Home` (`/[lang]/`):**
  * Hero section (name, positioning statement, availability pill, primary/secondary CTAs).
  * Featured Projects preview (top 2–3 entries where `featured: true`).
  * Recent Writing preview (3 latest non-draft blog posts).
  * Bottom Contact CTA.
* **FR-2.3 `About` (`/[lang]/about/`):**
  * Localized bio narrative, chronological experience timeline, domain-grouped tech stack matrix (no percentage bars), and static Resume PDF download.
* **FR-2.4 `Projects` (`/[lang]/projects/` & `/[lang]/projects/[slug]/`):**
  * Index divided into **Featured Case Studies** (internal detail routes) and **Open Source / Experiments** (compact list with external Repo/Demo links).
  * Case Study pages rendered from MDX/Markdown with role, period, stack, problem/architecture/outcome sections, and optimized visuals.
* **FR-2.5 `Blog` & MDX Content Engine (`/[lang]/blog/` & `/[lang]/blog/[slug]/`):**
  * Year-grouped chronological post list showing date, title, reading time, tags, and single-language badge if untranslated.
  * Zod-validated frontmatter schema: `title`, `description`, `date`, `updatedDate?`, `lang` (`'en' | 'id'`), `translationKey`, `tags` (`string[]`), `draft` (`boolean`, default `false`).
  * Article features: automated reading time, heading anchor links, Table of Contents (TOC), dual-theme Shiki syntax highlighting, code block copy button, and Next/Prev navigation.
  * Localized RSS feeds generated statically at `/en/rss.xml` and `/id/rss.xml`.
* **FR-2.6 `Contact` (`/[lang]/contact/`):**
  * One-click **Copy Email** button with accessible status announcement (`aria-live="polite"`) + `mailto:` link.
  * Direct links to GitHub, LinkedIn, X/Twitter, and RSS.
  * *(Optional — deferred)* Static HTML `<form>` excluded per finalized decision to use direct channels only.
* **FR-2.7 `404` (`404.astro`):**
  * Clean static 404 page providing bilingual navigation links back to `/en/` and `/id/`.

### 3.3 FR-3: Theme Management
* Support **System Default**, **Light**, and **Dark** themes.
* Include a synchronous inline `<head>` script (`< 300 bytes`) to apply the theme class prior to first paint (eliminating Flash of Unstyled Content / FOUC) and persist explicit user selection in `localStorage`.

---

## 4. Non-Functional Requirements

| Category | Requirement & Target |
| :--- | :--- |
| **Performance** | Lighthouse **≥ 95** (aiming 98–100) across Performance, Accessibility, Best Practices, SEO on Mobile & Desktop; LCP `< 1.2s`; CLS `= 0`; critical CSS + HTML `< 35 KB` gzipped. |
| **Accessibility** | **WCAG 2.1 Level AA** compliance: ≥ `4.5:1` text contrast and ≥ `3:1` UI/border contrast in both themes; full keyboard navigation; visible `:focus-visible` states; "Skip to main content" link; localized `aria-label`s. |
| **Responsiveness** | Fluid, zero-horizontal-overflow layout from `320px` (mobile) up to `1440px+` (desktop). |
| **Multilingual SEO** | Dynamic `<html lang="en\|id">`; bidirectional `<link rel="alternate" hreflang="en">`, `hreflang="id"`, `hreflang="x-default"`; localized `<title>`, meta descriptions, OpenGraph (`og:locale`), JSON-LD (`Person`, `BlogPosting`), and `sitemap-index.xml`. |
| **Static Portability** | Zero SSR adapters or server dependencies; all asset and route paths respect `import.meta.env.BASE_URL`. |

---

## 5. Tech Stack & Deployment Pipeline

* **Framework:** Astro (Static Output)
* **Styling:** Tailwind CSS v4 (CSS-first `@theme` tokens)
* **Language:** TypeScript (strict mode)
* **Content:** Astro Content Layer (`glob()` loader + Zod) + MDX + Shiki
* **CI/CD:** GitHub Actions workflow (`.github/workflows/deploy.yml`) running `npm ci` → `npx astro check` → `npm run build` → `actions/upload-pages-artifact@v3` → `actions/deploy-pages@v4`.

*(Full configuration and directory layout detailed in [Static Architecture, Tech Stack & i18n Blueprint](../research/03-static-stack-and-i18n.md).)*

---

## 6. Phased Development Roadmap

| Phase | Milestone | Key Deliverables & Exit Criteria |
| :--- | :--- | :--- |
| **Phase 1** | **Foundation & Tooling** | Initialize Astro + Tailwind v4 + TypeScript; configure `astro.config.mjs`; add `.github/workflows/deploy.yml`; archive legacy root `index.html` placeholder; verify clean initial build. |
| **Phase 2** | **i18n Engine & Design System** | Create `src/i18n/en.json` & `id.json`, typed `t()` helper, alternate URL resolver, CSS light/dark tokens, `BaseLayout.astro` (SEO + `hreflang` + FOUC-free theme toggle + `LanguageSwitcher`). |
| **Phase 3** | **Content Layer & Schemas** | Define `src/content.config.ts` (`blog` & `projects` Zod schemas); seed realistic EN/ID placeholder MDX entries (including 1 paired translated post and 1 single-language post to verify fallback). |
| **Phase 4** | **Core Pages & Layouts** | Build `[lang]/index`, `about`, `projects` (+ `[slug]`), `blog` (+ `[slug]` with TOC, Shiki, copy-code, `TranslationNotice`), `contact`, `rss.xml.ts`, and `404.astro`. |
| **Phase 5** | **Audit, Polish & Verification** | Run `i18n-audit`, `npx astro check`, and `npm run build`; verify responsive breakpoints, keyboard navigation, light/dark contrast, RSS XML output, and GitHub Pages link resolution. |

---

## 7. Finalized Architecture Decisions

1. **Root URL (`/`) Behavior:** Render the default English (`en`) Home view directly at `/` (zero redirect flash, sharing `HomeView.astro` so zero markup is duplicated, with `<link rel="canonical" href="https://wildf20.github.io/en/">`), while `/en/...` and `/id/...` serve all locale-prefixed routes.
2. **Contact Page Mechanism:** Direct channels only — one-click Copy Email button (`aria-live="polite"`), `mailto:` link, and GitHub/LinkedIn/X/RSS links (no contact form or third-party form services).
3. **Domain Setup:** Configured initially for `https://wildf20.github.io`. All URLs and assets resolve via `Astro.site` and `import.meta.env.BASE_URL` so adding a custom domain (`public/CNAME` + updating `site`) later requires minimal change.
4. **Placeholder Identity:** Generic developer placeholders (`Alex Morgan — Software Engineer`) centralized in `src/data/` and `src/i18n/` for effortless content replacement later.
