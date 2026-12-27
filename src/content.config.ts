// Blog posts: Markdown files in src/content/posts, written in the Sveltia CMS editor at /admin
// (or by hand). The file name is the post's URL: /blog/<file-name>.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const day = (d: Date) => d.toISOString().slice(0, 10);

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().nullish().transform((v) => v ?? ''),
    // YAML reads 2026-10-04 as a date; keep it as the plain "YYYY-MM-DD" text
    publishedDate: z.union([z.date(), z.string()]).nullish()
      .transform((v) => (v instanceof Date ? day(v) : (v ?? '').slice(0, 10))),
    pillar: z.enum(['work', 'skill', 'leverage', 'life']).catch('work'),
    coverImage: z.string().nullish().transform((v) => v || null),
    draft: z.boolean().nullish().transform((v) => !!v),
  }),
});

export const collections = { posts };
