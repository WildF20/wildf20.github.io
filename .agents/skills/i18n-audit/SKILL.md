---
name: i18n-audit
description: Audit the codebase for hardcoded UI strings, missing EN/ID translation keys, and broken localized content links before committing.
---

# i18n Audit Workflow

Execute the following steps in order and present a concise report:

## Step 1: Compare Translation Dictionaries
1. Locate the `en` and `id` UI translation files (e.g., `src/i18n/en.json` and `src/i18n/id.json`).
2. Compare all keys recursively:
   - List any keys present in `en` but missing in `id`.
   - List any keys present in `id` but missing in `en`.
   - Flag any empty string values or untouched placeholder text.

## Step 2: Scan for Hardcoded UI Text
1. Inspect component and layout files inside `src/components/` and `src/pages/`.
2. Identify any user-facing strings (headings, buttons, aria-labels, placeholders) that are hardcoded instead of using the i18n helper function.
3. Ignore code comments, CSS classes, technical identifiers, and proper nouns (e.g., GitHub, LinkedIn).

## Step 3: Verify Content Collections (Blog & Projects)
1. Check `en` and `id` content directories for matching frontmatter fields (`title`, `description`, `date`, `lang`).
2. List any posts that exist in only one language so the author knows which translations are pending.

## Step 4: Output & Fix Proposal
- Output a structured summary table of findings (Status: Pass / Needs Fix).
- Ask for confirmation before automatically adding missing keys or refactoring hardcoded strings.