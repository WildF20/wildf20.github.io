# Documentation Hub — `wildf20.github.io`

This directory contains the Phase 0 architecture, UI/UX research, technical specification, and Product Requirements Document (PRD) for the bilingual (**English** / **Indonesian**) minimalist personal developer portfolio hosted on **GitHub Pages**.

---

## Project Summary

| Attribute | Specification |
| :--- | :--- |
| **Objective** | Personal developer profile, project showcase, and technical blog |
| **Hosting** | GitHub Pages (`https://wildf20.github.io`) — 100% static output |
| **Languages** | English (`en`, default) and Indonesian (`id`) |
| **Design Direction** | *Swiss Technical Editorial* — minimalist, typographic, dual-theme (Light/Dark) |
| **Core Routes** | `Home`, `About`, `Projects`, `Blog`, `Contact` (plus `404` & localized `rss.xml`) |
| **Recommended Stack** | Astro 5/6 + Tailwind CSS v4 + TypeScript + MDX |

---

## Documentation Index

### Research
1. [Minimalist Web Design Trends & Visual Direction](./research/01-minimalist-design-trends.md) — Typography, zinc light/dark palette tokens, whitespace discipline, micro-interactions, language/theme switcher UX, and timeless aesthetic rules.
2. [Information Architecture & Layout Strategy](./research/02-ia-and-layout-strategy.md) — Multi-page vs. single-page evaluation and section-by-section wireframes for `Home`, `About`, `Projects`, `Blog`, and `Contact`.
3. [Static Architecture, Tech Stack & i18n Blueprint](./research/03-static-stack-and-i18n.md) — Framework comparison (Astro vs. Next.js Static Export vs. Hugo), bilingual `EN`/`ID` routing & fallback strategy, scalable folder structure, and GitHub Actions CI/CD pipeline.
4. [Mixed-Media Optional Image UX & Authoring Guide](./research/04-mixed-media-image-ux.md) — UX patterns for mixing image and text-only entries in Blog and Project lists, plus frontmatter and MDX inline image usage.

### Product Requirements
4. [Product Requirements Document (PRD)](./prd/product-requirements-document.md) — Product goals, user personas, functional & non-functional requirements, multilingual SEO spec, phased roadmap, and open decisions.

---

## Repository Governance & Standards

- [Project Overview & Architecture Rules](../AGENTS.md)
- [i18n Standards (EN & ID)](../.agents/rules/i18n-standarts.md)
- [i18n Audit Skill](../.agents/skills/i18n-audit/SKILL.md)

---

## Pre-Implementation Decision Checklist

All 4 pre-implementation decisions have been finalized:

- [x] **Root URL (`/`) Behavior:** Render the default English (`en`) Home page directly at `/` (zero redirect flash, sharing `HomeView.astro`, canonical pointing to `/en/`), with `/en/...` and `/id/...` serving all locale-prefixed routes.
- [x] **Contact Page Mechanism:** Direct channels only (one-click Copy Email + `mailto:` + GitHub/LinkedIn/X/RSS links — no contact form).
- [x] **Domain Setup:** Deploy at `https://wildf20.github.io` initially; build with `Astro.site` and `import.meta.env.BASE_URL` for effortless custom domain (`CNAME`) migration later.
- [x] **Placeholder Identity:** Seed generic developer placeholders (`Alex Morgan — Software Engineer`) centralized in `src/data/` and `src/i18n/` for easy replacement with final content later.
