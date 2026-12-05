# Information Architecture & Layout Strategy

This document defines the structural topology of the site and the section-level layout blueprint for each of the 5 core routes (`Home`, `About`, `Projects`, `Blog`, `Contact`).

---

## 1. Site Topology: Multi-Page vs. Hybrid Single-Page

| Architecture Option | Pros | Cons | Verdict |
| :--- | :--- | :--- | :--- |
| **Pure Single-Page** | Zero page transitions; fast to scaffold initially. | Poor per-topic SEO; becomes cluttered as projects/posts grow; no clean deep-linking for `About` or `Projects`. | **Reject** |
| **Single-Page + Blog Sub-Pages** | Easy casual scrolling on landing page. | `About` and `Projects` lack dedicated canonical & `hreflang` URLs; long landing page dilutes recruiter scan speed. | **Suboptimal** |
| **Structured Multi-Page + Curated Home Previews** | Dedicated canonical/`hreflang` URLs per section; tiny per-page HTML payloads; scales indefinitely; `Home` still serves as an executive summary. | Requires consistent persistent navigation across 5 routes. | **Recommended** |

### Rationale
A **Structured Multi-Page** architecture gives international and local recruiters direct entry points (`/en/projects/`, `/id/about/`), isolates long-form technical writing from portfolio summaries, and pairs naturally with static `hreflang` SEO on GitHub Pages.

---

## 2. Page-by-Page Layout Blueprint

### 2.1 `Home` (`/[lang]/`)
Acts as a high-signal executive summary designed to communicate engineering credibility in under 10 seconds.

1. **Hero Section:**
   * Developer name & role positioning (1–2 crisp sentences explaining what you build and your core engineering focus).
   * Subtle availability status indicator (e.g., *"Available for full-time roles & select consulting"*).
   * Primary CTA (*View Projects*) + Secondary CTA (*Read Blog* or *About Me*).
2. **Selected Projects (Top 2–3):**
   * High-signal cards driven by `featured: true` frontmatter.
   * Each card displays: **Title**, **1-line outcome summary**, **3–4 core tech stack pills**, and direct links (**Case Study**, **GitHub**, **Live Demo**).
   * Footer link: *"View all projects →"*.
3. **Recent Writing (Latest 3):**
   * Compact date-aligned row list (`YYYY-MM-DD` in tabular monospace | Article Title | Reading Time).
   * Footer link: *"Read all articles →"*.
4. **Compact Bottom CTA:**
   * Concise invitation to collaborate or get in touch, linking directly to `/[lang]/contact/`.

---

### 2.2 `About` (`/[lang]/about/`)
Structured for hiring managers and engineering leads evaluating background, depth, and fit.

1. **Narrative Bio:**
   * Engineering philosophy, core problem domains, and career trajectory (`60–70ch` readable prose column).
2. **Experience Timeline:**
   * Chronological vertical rail showing `Role · Company`, `Start – End` (`tabular-nums`), location/type, and 2–3 concise impact-focused bullet points per role.
3. **Capabilities / Tech Stack:**
   * Clean domain-grouped lists (*Languages*, *Frontend*, *Backend & Data*, *DevOps & Tooling*)—explicitly avoiding progress bars or star ratings.
4. **Education & Resume:**
   * Academic summary / certifications and a clean static **Download Resume (PDF)** button.

---

### 2.3 `Projects` (`/[lang]/projects/` & `/[lang]/projects/[slug]/`)
Separates deep architectural case studies from lightweight open-source utilities.

* **Projects Index (`/[lang]/projects/`):**
  * **Tier 1 — Featured Case Studies:** 2-column (desktop) / 1-column (mobile) minimal cards linking to full case study pages (`/[lang]/projects/[slug]/`).
  * **Tier 2 — Open Source & Experiments:** Compact table/list showing project name, 1-line summary, year, stack, and direct external links (`Repo ↗`, `Demo ↗`).
  * Optional progressive-enhancement tag filter (functions cleanly without blocking static rendering).
* **Case Study Detail (`/[lang]/projects/[slug]/`):**
  * Header metadata (Role, Year, Stack, Repo/Live URLs).
  * Structured narrative: **Context / Problem** → **Architecture & Key Decisions** → **Outcomes & Learnings**.
  * Optimized screenshots or clean architecture diagrams (with `alt` text localized per language).

---

### 2.4 `Blog` (`/[lang]/blog/` & `/[lang]/blog/[slug]/`)
Engineered for fast discovery and distraction-free long-form technical reading.

* **Blog Index (`/[lang]/blog/`):**
  * Chronological list grouped by year (`2026`, `2025`, ...).
  * Each row displays `Date` (`MM-DD`), `Title`, `Reading Time`, and subtle topic `Tags` (plus an unobtrusive `[EN only]` / `[ID only]` badge when a post has not yet been translated into the active locale).
* **Article Reader (`/[lang]/blog/[slug]/`):**
  * **Header:** Title, publish/updated date, reading time, tags, and a subtle `TranslationNotice` banner if viewing an untranslated fallback.
  * **Table of Contents (TOC):** Sticky right-side TOC on wide viewports; clean collapsible `<details>` TOC above the body on mobile.
  * **MDX Body:** Styled typography (`60–70ch`), heading anchor links, dual-theme Shiki syntax highlighting, and one-click code copy button.
  * **Post Footer:** Next / Previous article links and RSS feed subscribe link.

---

### 2.5 `Contact` (`/[lang]/contact/`)
Frictionless, spam-resilient, and 100% compatible with static GitHub Pages hosting.

1. **Direct Channels (Primary):**
   * Prominent **One-Click Copy Email** button (with accessible `aria-live="polite"` `"Copied!"` toast) paired with a standard `mailto:` fallback link.
   * Clean list of professional profiles: **GitHub**, **LinkedIn**, **X / Twitter**, and **RSS Feeds** (`/en/rss.xml` & `/id/rss.xml`).
2. **Optional Static Async Form:**
   * If enabled, uses standard HTML `<form method="POST">` wired to a static-compatible form endpoint (e.g., Formspree or Web3Forms) with a hidden honeypot field for spam filtering—requiring zero backend runtime and avoiding intrusive CAPTCHAs.

---

*Related: [Minimalist Web Design Trends](./01-minimalist-design-trends.md) · [Static Architecture, Tech Stack & i18n Blueprint](./03-static-stack-and-i18n.md) · [Documentation Hub](../README.md)*
