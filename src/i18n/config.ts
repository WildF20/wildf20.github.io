export const locales = ['en', 'id'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeLabels: Record<Locale, string> = {
  en: 'EN',
  id: 'ID',
};

export const localeNames: Record<Locale, string> = {
  en: 'English',
  id: 'Bahasa Indonesia',
};

export const ogLocales: Record<Locale, string> = {
  en: 'en_US',
  id: 'id_ID',
};

export const dateLocales: Record<Locale, string> = {
  en: 'en-US',
  id: 'id-ID',
};
