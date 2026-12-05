---
trigger: model_decision
description: Enforce modern, structured EN/ID internationalization standards without duplicating pages. Apply when creating or editing UI components, routes, translation files, or content collections.
---

# i18n Standards (English & Indonesian)

## 1. Routing & Locale Structure
- Use clean, locale-prefixed routing (e.g., `/en/...` and `/id/...`) generated dynamically from a single page template.
- Maintain a clear default locale (`en`) with a predictable fallback if a translation key is missing.
- Ensure `<html lang="...">` and `<link rel="alternate" hreflang="...">` tags are dynamically set per locale.

## 2. UI Strings (Dictionaries)
- Store all UI labels, navigation items, buttons, and metadata in centralized dictionary files (e.g., `src/i18n/en.json` and `src/i18n/id.json`).
- Use consistent, dot-notated nested keys (e.g., `nav.projects`, `home.hero.cta`).
- Never leave hardcoded visible text inside components.

## 3. Localized Content (Blog & Projects)
- Organize Markdown/MDX content by locale folder (e.g., `src/content/blog/en/` and `src/content/blog/id/`).
- Link translated counterparts using a shared `translationKey` or matching slug in frontmatter so the language switcher navigates to the exact equivalent post.
- If a blog post only exists in one language, display a clean notice instead of a 404 error.