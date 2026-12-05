# Mixed-Media Optional Image UX & Authoring Guide

This research note documents how the portfolio handles **optional cover images** and **in-between-text images** across **Blog** and **Projects**—ensuring lists look intentional and balanced even when some entries include images and others are text-only.

---

## 1. The Mixed-Media List Problem

When `coverImage` is optional in a content collection, naive layouts degrade quickly:

1. **Equal-Height Multi-Column Grids Break:** In a 2-column grid of top-banner cards, a text-only card sitting next to an image card leaves an awkward blank whitespace canyon beneath its short description (or creates jagged, uneven rows).
2. **Left-Aligned Thumbnails Break Vertical Alignment:** Putting optional thumbnails on the *left* shifts titles horizontally between rows with images vs. rows without images, ruining the clean left typographic rail that makes minimalist lists easy to scan.
3. **Empty Placeholder Boxes Look Unfinished:** Rendering gray "No Image" boxes creates visual clutter and treats text-only engineering notes as second-class entries.

---

## 2. Selected Minimalist UX Patterns

### 2.1 Blog List (`PostRow.astro`): Asymmetric Fluid Editorial Rows
Used on both `Home` (Recent Writing) and `/[lang]/blog/` (Year-grouped Index):

* **Locked Left Typographic Rail:** Every entry keeps `Date · Reading Time · Tags` → `Title` → `2-line Excerpt` flush along the exact same left axis—whether or not an image is present.
* **Optional Right-Side `16:10` Thumbnail:** When `coverImage` is provided, a compact `w-26 h-18 sm:w-36 sm:h-22` (`rounded-lg`, `object-cover`) thumbnail appears on the right. When omitted, the row skips the media element completely and lets the text occupy the container cleanly (`max-w-3xl` measure).

```text
[With Image]
2026-12-01 · 3 min read · backend          ┌────────────────┐
Reliable Webhook Ingestion Pipelines       │ 16:10 Cover    │
Designing idempotent queues with Redis...  └────────────────┘

[Without Image]
2026-11-18 · 2 min read · architecture
Why Static-First Architecture Still Wins for Personal Publishing
Notes on shipping zero-JavaScript HTML by default...
```

---

### 2.2 Project Showcase (`ProjectCard.astro` & `/[lang]/projects/`): Stacked Horizontal Split Cards
Used on `Home` (Selected Projects) and `/[lang]/projects/` (Featured Case Studies & Archive):

* **Stacked Vertical Rhythm (`space-y-4`):** Replacing a rigid 2-column grid with stacked single-column cards eliminates cross-column height mismatches completely.
* **Adaptive Split Grid:**
  * **With `coverImage`:** On desktop (`md:`), renders a `1fr / 260px` horizontal split (`[Title + Description + Stack + Links | 16:10 Preview Image]`); on mobile, stacks the `16:10` image cleanly above the text (`order-first md:order-last`).
  * **Without `coverImage`:** Collapses the media column completely so the project details breathe cleanly inside a `max-w-2xl` measure with zero placeholder boxes.
* **Archive Rows:** Optionally render a compact right-side `h-16 w-24` thumbnail only if `coverImage` is present.

---

### 2.3 Headline Cover & In-Between-Text Images (`PostLayout` & `ProjectLayout`)
* **Headline Cover Images (`16:9` Blog / `16:10` Project):** Rendered conditionally below the title/metadata header using Astro's build-time `<Image />` optimizer (generating responsive `.webp` variants and `og:image` / `twitter:image` metadata automatically).
* **In-Between-Text Blog Images:** Supported via two native mechanisms inside `.mdx` / `.md`:
  1. Standard Markdown images (`![alt](../../../assets/blog/diagram.png)`), styled automatically by `.prose :where(img)`.
  2. The `<Figure />` MDX component (`src/components/blog/Figure.astro`) for responsive `<Image />` optimization + optional centered monospace `<figcaption>`.

---

## 3. Authoring Reference

### Adding an Optional Cover Image (Blog or Project Frontmatter)
Store local images inside `src/assets/blog/` or `src/assets/projects/` and reference them relative to the `.mdx` file:

```yaml
---
title: "My Article or Project Title"
description: "Short summary shown in lists and SEO meta."
date: 2026-12-01
lang: en
translationKey: "my-article-key"
coverImage: "../../../assets/blog/my-cover.png"
coverAlt: "Accessible description of the cover image"
coverCaption: "Optional caption displayed below the headline image"
---
```

To publish a **text-only** post or project, simply omit `coverImage`, `coverAlt`, and `coverCaption`.

### Embedding an Image In-Between Paragraphs in MDX
```mdx
import Figure from '../../../components/blog/Figure.astro';
import flowDiagram from '../../../assets/blog/idempotency-cache-flow.png';

First paragraph explaining the system context...

<Figure
  src={flowDiagram}
  alt="Idempotency check and Redis lock flow"
  caption="Figure 1: Request deduplication before database commit."
/>

Second paragraph continuing the walkthrough...
```

*(Standard Markdown syntax `![Alt text](../../../assets/blog/idempotency-cache-flow.png)` also works out of the box.)*

---

*Related: [Information Architecture & Layout Strategy](./02-ia-and-layout-strategy.md) · [Documentation Hub](../README.md)*
