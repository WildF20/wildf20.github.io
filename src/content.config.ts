import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '**/*.{md,mdx}',
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      lang: z.enum(['en', 'id']),
      translationKey: z.string(),
      tags: z.array(z.string()).default([]),
      coverImage: image().optional(),
      coverAlt: z.string().optional(),
      coverCaption: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({
    base: './src/content/projects',
    pattern: '**/*.{md,mdx}',
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      year: z.string(),
      lang: z.enum(['en', 'id']),
      translationKey: z.string(),
      role: z.string(),
      featured: z.boolean().default(false),
      hasCaseStudy: z.boolean().default(true),
      stack: z.array(z.string()).default([]),
      repoUrl: z.url().optional(),
      liveUrl: z.url().optional(),
      coverImage: image().optional(),
      coverAlt: z.string().optional(),
      coverCaption: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog, projects };
