import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const bilingualText = z.object({
  en: z.string(),
  es: z.string(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: bilingualText,
    tagline: bilingualText,
    year: z.string(),
    status: z.enum(['active', 'shipped', 'delivered', 'archived']).default('active'),
    role: bilingualText,
    icon: z.string().optional(),
    stack: z.array(z.string()),
    impact: z.array(bilingualText),
    architecture: z.array(bilingualText),
    repoUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    world: z.object({
      theme: z.enum(['lab', 'tower', 'studio', 'hq', 'career', 'airlock']).default('lab'),
      label: z.string(),
    }),
    basement: z
      .object({
        label: z.string(),
        title: bilingualText,
        stations: z.array(
          z.object({
            id: z.string(),
            label: z.string(),
            title: bilingualText,
            bullets: z.array(bilingualText),
          })
        ),
      })
      .optional(),
    order: z.number().default(10),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: bilingualText,
    summary: bilingualText,
    date: z.coerce.date(),
    icon: z.string().optional(),
    tags: z.array(z.string()).default([]),
    project: z.string().optional(),
    showcase: z.string().optional(),
  }),
});

export const collections = { projects, notes };
