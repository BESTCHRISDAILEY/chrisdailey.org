import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // product: shown on the home page. other: shown on Other work.
      // unlisted: has its own page but isn't linked from the menu.
      group: z.enum(['product', 'other', 'unlisted']),
      order: z.number(),
      year: z.string().optional(),
      link: z.object({ label: z.string(), url: z.string().url() }).optional(),
      thumbnail: image(),
      images: z.array(image()).default([]),
    }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/case-studies' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      thumbnail: image(),
    }),
});

export const collections = { projects, 'case-studies': caseStudies };
