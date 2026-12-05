import { dateLocales, defaultLocale, locales, type Locale } from './config';
import en from './en.json';
import id from './id.json';

type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  en,
  id,
};

export function isValidLocale(value: string | undefined): value is Locale {
  return Boolean(value && locales.includes(value as Locale));
}

function resolveKey(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, segment) => {
    if (acc && typeof acc === 'object' && segment in acc) {
      return (acc as Record<string, unknown>)[segment];
    }
    return undefined;
  }, obj);
}

/**
 * Look up a localized UI string by dot-notated key, falling back to English
 * if a key is missing in the target dictionary.
 */
export function t(
  lang: Locale,
  key: string,
  vars?: Record<string, string | number>,
): string {
  const localized = resolveKey(dictionaries[lang], key);
  const fallback = resolveKey(dictionaries[defaultLocale], key);
  const raw = typeof localized === 'string' ? localized : typeof fallback === 'string' ? fallback : key;

  if (!vars) return raw;
  return Object.entries(vars).reduce(
    (acc, [token, val]) => acc.replaceAll(`{${token}}`, String(val)),
    raw,
  );
}

/**
 * Resolve an array of localized paragraphs (e.g. about.bio.paragraphs).
 */
export function tArray(lang: Locale, key: string): string[] {
  const localized = resolveKey(dictionaries[lang], key);
  const fallback = resolveKey(dictionaries[defaultLocale], key);
  const raw = Array.isArray(localized) ? localized : Array.isArray(fallback) ? fallback : [];
  return raw.filter((item): item is string => typeof item === 'string');
}

/**
 * Prefix any public asset or route path with Astro's BASE_URL safely.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${cleanPath}`;
}

/**
 * Build a normalized locale-prefixed URL path (appends trailing slash to page
 * routes while keeping file paths such as `/en/rss.xml` intact).
 */
export function localePath(lang: Locale, route = '/'): string {
  const cleanRoute = route.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!cleanRoute) {
    return withBase(`${lang}/`);
  }
  const hasFileExtension = /\.[a-z0-9]+$/i.test(cleanRoute);
  return withBase(hasFileExtension ? `${lang}/${cleanRoute}` : `${lang}/${cleanRoute}/`);
}

export function formatDate(
  date: Date,
  lang: Locale,
  style: 'short' | 'long' = 'long',
): string {
  return new Intl.DateTimeFormat(dateLocales[lang], {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatMonthDay(date: Date): string {
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${month}-${day}`;
}

export function estimateReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const plainText = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#>*_~\-\[\]()]/g, ' ');
  const words = plainText.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
