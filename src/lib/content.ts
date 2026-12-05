import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLocale, locales, type Locale } from '../i18n/config';
import { localePath } from '../i18n/utils';

export type BlogEntry = CollectionEntry<'blog'>;
export type ProjectEntry = CollectionEntry<'projects'>;

export interface LocalizedEntry<T> {
  entry: T;
  slug: string;
  contentLang: Locale;
  isFallback: boolean;
  alternates: Record<Locale, string>;
}

/**
 * Strip leading locale prefix (`en/`, `id/`) and file extension from Content Layer `.id`.
 */
export function getCleanSlug(entryId: string): string {
  return entryId
    .replace(/^(en|id)\//, '')
    .replace(/\.(md|mdx)$/i, '');
}

function sortByDateDesc<T extends { data: { date: Date } }>(items: T[]): T[] {
  return [...items].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/**
 * Resolve all blog entries visible under `targetLang`, including fallback entries
 * from `defaultLocale` when a translation does not yet exist (preventing 404s).
 */
export async function getLocalizedBlogPosts(
  targetLang: Locale,
): Promise<LocalizedEntry<BlogEntry>[]> {
  const allPosts = sortByDateDesc(
    await getCollection('blog', ({ data }) => !data.draft),
  );

  const byTranslationKey = new Map<string, Partial<Record<Locale, BlogEntry>>>();
  for (const post of allPosts) {
    const bucket = byTranslationKey.get(post.data.translationKey) ?? {};
    bucket[post.data.lang] = post;
    byTranslationKey.set(post.data.translationKey, bucket);
  }

  const results: LocalizedEntry<BlogEntry>[] = [];
  for (const bucket of byTranslationKey.values()) {
    const nativeEntry = bucket[targetLang];
    const fallbackEntry = bucket[defaultLocale] ?? Object.values(bucket)[0];
    const chosen = nativeEntry ?? fallbackEntry;
    if (!chosen) continue;

    const chosenSlug = getCleanSlug(chosen.id);
    const alternates = {} as Record<Locale, string>;
    for (const loc of locales) {
      const target = bucket[loc];
      const slugForLocale = target ? getCleanSlug(target.id) : chosenSlug;
      alternates[loc] = localePath(loc, `blog/${slugForLocale}`);
    }

    results.push({
      entry: chosen,
      slug: chosenSlug,
      contentLang: chosen.data.lang,
      isFallback: chosen.data.lang !== targetLang,
      alternates,
    });
  }

  return results.sort(
    (a, b) => b.entry.data.date.getTime() - a.entry.data.date.getTime(),
  );
}

/**
 * Resolve all project entries visible under `targetLang`, including fallback entries
 * if a project write-up has not yet been translated.
 */
export async function getLocalizedProjects(
  targetLang: Locale,
): Promise<LocalizedEntry<ProjectEntry>[]> {
  const allProjects = sortByDateDesc(
    await getCollection('projects', ({ data }) => !data.draft),
  );

  const byTranslationKey = new Map<string, Partial<Record<Locale, ProjectEntry>>>();
  for (const project of allProjects) {
    const bucket = byTranslationKey.get(project.data.translationKey) ?? {};
    bucket[project.data.lang] = project;
    byTranslationKey.set(project.data.translationKey, bucket);
  }

  const results: LocalizedEntry<ProjectEntry>[] = [];
  for (const bucket of byTranslationKey.values()) {
    const nativeEntry = bucket[targetLang];
    const fallbackEntry = bucket[defaultLocale] ?? Object.values(bucket)[0];
    const chosen = nativeEntry ?? fallbackEntry;
    if (!chosen) continue;

    const chosenSlug = getCleanSlug(chosen.id);
    const alternates = {} as Record<Locale, string>;
    for (const loc of locales) {
      const target = bucket[loc];
      const slugForLocale = target ? getCleanSlug(target.id) : chosenSlug;
      alternates[loc] = chosen.data.hasCaseStudy
        ? localePath(loc, `projects/${slugForLocale}`)
        : localePath(loc, 'projects');
    }

    results.push({
      entry: chosen,
      slug: chosenSlug,
      contentLang: chosen.data.lang,
      isFallback: chosen.data.lang !== targetLang,
      alternates,
    });
  }

  return results.sort(
    (a, b) => b.entry.data.date.getTime() - a.entry.data.date.getTime(),
  );
}
