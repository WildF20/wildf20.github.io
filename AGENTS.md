# Project Overview
Personal developer portfolio website hosted on **GitHub Pages (`github.io`)** as a static site.

- **Design Philosophy:** Simple, minimalist, clean typography, generous whitespace, dark/light mode support.
- **Core Pages:** Home, About, Projects, Blog, Contact.
- **Languages:** Bilingual — English (`en`) and Indonesian (`id`).
- **Tech Stack:** `[TBD after PRD — e.g., Astro + Tailwind CSS + MDX]`

## Architecture & Hard Constraints
1. **Static-First (GitHub Pages):**
   - No server-side runtime (SSR) or backend databases.
   - All assets, routes, and feeds must resolve cleanly as static files.
   - Respect base path configuration if deployed to a project subpath.
2. **Modern i18n (No Page Duplication):**
   - NEVER duplicate page files for different languages.
   - Use centralized translation dictionaries (`en` / `id`) for UI strings and localized content collections (Markdown/MDX) for Blog and Projects.
3. **Minimalist UI Discipline:**
   - Avoid unnecessary third-party UI libraries, heavy animations, or decorative bloat.
   - Prioritize readability, accessibility (WCAG AA), and Lighthouse performance (95+ across all metrics).

## Repository Conventions
- Keep components modular, small, and reusable.
- Do not hardcode user-facing copy directly in components; always reference i18n keys.
- Run a static build check before concluding any major feature implementation.