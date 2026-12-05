# Static Architecture, Tech Stack & i18n Blueprint

This document evaluates modern static site stacks for **GitHub Pages**, justifies the recommended architecture, and specifies the bilingual (`EN`/`ID`) implementation and repository structure.

---

## 1. Static Tech Stack Comparison (GitHub Pages + Bilingual i18n)

| Criteria | **Astro 5/6 + Tailwind CSS v4 + MDX** | **Next.js (`output: 'export'`) + Tailwind** | **Hugo + Tailwind CSS** |
| :--- | :--- | :--- | :--- |
| **Core Paradigm** | Static-first, Zero-JS HTML output by default (Islands when needed) | React SPA/SSR framework adapted to static export | Go-based pure Static Site Generator |
| **Client JS Payload** | **~0 KB** (pure HTML/CSS + `< 2 KB` utility scripts for theme/copy) | **~85–100+ KB** (ships React runtime on every static page) | **~0 KB** (pure HTML/CSS + vanilla JS) |
| **Static i18n Ergonomics** | **Native** `i18n` config, URL helpers, and dynamic `[lang]` routing | **Manual** (`app/[lang]` + `generateStaticParams`; built-in Next i18n middleware is disabled in `export`) | **Native** (`hugo.toml` languages + `.en.md`/`.id.md` or folder content) |
| **Zero Page Duplication** | **Seamless** (`src/pages/[lang]/...` single `.astro` template tree) | Seamless (`app/[lang]/...` TSX tree) | Go HTML templates (`layouts/_default/`)—steeper templating syntax |
| **Markdown / MDX & Typing** | **Best-in-class** Content Layer + Zod compile-time validation + MDX components | Requires `next-mdx-remote` / third-party wrappers | Fast Goldmark Markdown, but **no MDX** component support & weak schema typing |
| **GitHub Pages Fit** | **Flawless** (`dist/` static folders + official GitHub Pages Actions) | Quirky (requires `images: { unoptimized: true }` & `trailingSlash: true` workarounds) | **Flawless** (instant Go binary builds to `public/`) |

---

## 2. Recommended Stack & Architectural Rationale

### Recommendation: **Astro + Tailwind CSS v4 + TypeScript + MDX**

1. **Zero-JS Performance by Default:** Astro compiles components into static HTML and CSS at build time. Without shipping a heavy client-side hydration runtime, Lighthouse scores reliably hit **98–100** across Performance, Accessibility, Best Practices, and SEO.
2. **Strict No-Duplication i18n:** A single `src/pages/[lang]/` directory generates both `/en/*` and `/id/*` routes via `getStaticPaths()`. Combined with centralized JSON dictionaries (`src/i18n/en.json`, `src/i18n/id.json`) and a typed `useTranslations(lang)` helper, UI copy is never hardcoded or duplicated.
3. **Type-Safe Localized Content Layer:** Astro's Content Layer (`src/content.config.ts`) uses `glob()` loaders and **Zod** schemas to validate frontmatter (`title`, `description`, `date`, `lang`, `translationKey`) at compile time—catching missing fields or broken translations during CI before deployment.
4. **First-Class SEO & Syndication:** Official integrations (`@astrojs/sitemap` with locale mapping, `@astrojs/rss`, `@astrojs/mdx`) generate localized sitemaps, bidirectional `hreflang` tags, and `/en/rss.xml` + `/id/rss.xml` feeds statically.
5. **Base-Path & Domain Portability:** Deploys cleanly to the user domain (`https://wildf20.github.io/`) while respecting `site`, `base`, and `import.meta.env.BASE_URL` if ever relocated to a subpath or custom domain.

---

## 3. Bilingual (`EN` / `ID`) Architecture Specification

### 3.1 `astro.config.mjs` Baseline
```js
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://wildf20.github.io',
  output: 'static',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false, // Controlled explicitly via src/pages/index.astro
    },
  },
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-US',
          id: 'id-ID',
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
```

### 3.2 Centralized UI Dictionaries (`src/i18n/`)
* `src/i18n/en.json` and `src/i18n/id.json` store identical dot-nested keys (e.g., `nav.home`, `nav.projects`, `home.hero.ctaPrimary`, `blog.translationNotice`).
* `t(lang, key)` looks up the value in the active locale dictionary and automatically falls back to `en.json` if a key is missing.
* The repository's [i18n-audit skill](../../.agents/skills/i18n-audit/SKILL.md) verifies 100% key parity and flags hardcoded strings before commits.

### 3.3 Localized Content & Zero-404 Fallback Strategy
* Markdown/MDX files live in `src/content/blog/{en,id}/` and `src/content/projects/{en,id}/`.
* Translated counterparts share a common frontmatter `translationKey` (e.g., `translationKey: "static-i18n-architecture"`), allowing each language to keep natural localized URL slugs:
  * `/en/blog/building-static-i18n/` ↔ `/id/blog/membangun-i18n-statis/`
* **Fallback Rule:** If a post exists only in `en`, `getStaticPaths()` still generates `/id/blog/[slug]/` using the English entry inside the Indonesian layout shell, displaying a `TranslationNotice` banner, setting `lang="en"` on the `<article>` element, and pointing `<link rel="canonical">` to `/en/blog/[slug]/`. Switching languages never produces a `404`.

---

## 4. Proposed Scalable Folder Structure

```text
wildf20.github.io/
├── .agents/                        # Project rules & i18n-audit skill
├── .github/
│   └── workflows/
│       └── deploy.yml              # Automated CI/CD build & GitHub Pages deployment
├── docs/                           # Phase 0 research & PRD documentation
├── public/
│   ├── favicon.svg
│   ├── og-default.png
│   └── resume/                     # Static PDF resume(s)
├── src/
│   ├── assets/                     # Build-optimized images (project covers, avatar)
│   ├── components/
│   │   ├── layout/                 # Header.astro, Footer.astro, ThemeToggle.astro, LanguageSwitcher.astro
│   │   ├── ui/                     # Badge.astro, Button.astro, SectionHeading.astro, CopyButton.astro
│   │   ├── home/                   # Hero.astro, FeaturedProjects.astro, RecentPosts.astro
│   │   ├── projects/               # ProjectCard.astro
│   │   └── blog/                   # PostRow.astro, TableOfContents.astro, TranslationNotice.astro
│   ├── content/
│   │   ├── blog/
│   │   │   ├── en/                 # English MDX/Markdown articles
│   │   │   └── id/                 # Indonesian MDX/Markdown articles
│   │   └── projects/
│   │       ├── en/                 # English project case studies
│   │       └── id/                 # Indonesian project case studies
│   ├── data/
│   │   ├── site.ts                 # Non-translatable constants (social URLs, email, repo URL)
│   │   ├── experience.ts           # Structured career timeline entries (EN/ID keyed)
│   │   └── skills.ts               # Domain-grouped tech stack taxonomy
│   ├── i18n/
│   │   ├── config.ts               # locales = ['en', 'id'], defaultLocale = 'en'
│   │   ├── en.json                 # Centralized English UI dictionary
│   │   ├── id.json                 # Centralized Indonesian UI dictionary
│   │   └── utils.ts                # Typed t(lang, key) + alternate URL resolver
│   ├── layouts/
│   │   ├── BaseLayout.astro        # <html lang>, SEO meta, hreflang, canonical, theme init script
│   │   ├── PostLayout.astro        # Blog article layout + JSON-LD BlogPosting
│   │   └── ProjectLayout.astro     # Case study layout
│   ├── pages/
│   │   ├── index.astro             # Root "/" entry handler
│   │   ├── 404.astro               # Clean bilingual/auto-aware 404 fallback page
│   │   └── [lang]/                 # SINGLE route tree generating /en/* and /id/*
│   │       ├── index.astro         # Home
│   │       ├── about.astro         # About
│   │       ├── contact.astro       # Contact
│   │       ├── rss.xml.ts          # Localized RSS feeds (/en/rss.xml & /id/rss.xml)
│   │       ├── projects/
│   │       │   ├── index.astro     # Projects index
│   │       │   └── [slug].astro    # Project case study detail
│   │       └── blog/
│   │           ├── index.astro     # Blog index
│   │           └── [slug].astro    # Blog post detail
│   ├── styles/
│   │   └── global.css              # Tailwind v4 @import "tailwindcss" + theme tokens
│   └── content.config.ts           # Astro Content Layer glob() loaders & Zod schemas
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## 5. GitHub Pages CI/CD Pipeline (`.github/workflows/deploy.yml`)

```yaml
name: Deploy Portfolio to GitHub Pages

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Typecheck & Content Schema Check
        run: npx astro check

      - name: Build static site
        run: npm run build

      - name: Upload Pages artifact
        if: github.ref == 'refs/heads/main' && github.event_name != 'pull_request'
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    if: github.ref == 'refs/heads/main' && github.event_name != 'pull_request'
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

*Note: In GitHub Repository Settings → **Pages** → **Build and deployment**, set **Source** to **GitHub Actions**.*

---

*Related: [Minimalist Web Design Trends](./01-minimalist-design-trends.md) · [Information Architecture & Layout Strategy](./02-ia-and-layout-strategy.md) · [Product Requirements Document](../prd/product-requirements-document.md)*
