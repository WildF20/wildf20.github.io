import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { siteConfig } from '../../data/site';
import { locales, type Locale } from '../../i18n/config';
import { localePath, t } from '../../i18n/utils';
import { getLocalizedBlogPosts } from '../../lib/content';

export function getStaticPaths() {
  return locales.map((lang) => ({
    params: { lang },
  }));
}

export async function GET(context: APIContext) {
  const lang = context.params.lang as Locale;
  const posts = (await getLocalizedBlogPosts(lang)).filter(
    (item) => item.contentLang === lang,
  );

  return rss({
    title: t(lang, 'rss.title', {
      name: siteConfig.author,
      lang: lang.toUpperCase(),
    }),
    description: t(lang, 'rss.description'),
    site: context.site ?? siteConfig.siteUrl,
    items: posts.map((item) => ({
      title: item.entry.data.title,
      description: item.entry.data.description,
      pubDate: item.entry.data.date,
      link: localePath(lang, `blog/${item.slug}`),
      categories: item.entry.data.tags,
    })),
    customData: `<language>${lang}</language>`,
  });
}
