import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const topicSchema = z.object({
  title: z.string(),
  domain: z.string(),
  tags: z.array(z.string()).default([]),
  created: z.string(),
  updated: z.string(),
  sources: z.array(z.string()).default([]),
  connections: z.array(z.string()).default([]),
  status: z.enum(['draft', 'reviewed', 'validated']).default('draft'),
});

const topics = defineCollection({
  loader: glob({ pattern: '**/article.{md,mdx}', base: './kb/topics' }),
  schema: topicSchema,
});

const topicsVi = defineCollection({
  loader: glob({ pattern: '**/article.vi.mdx', base: './kb/topics' }),
  schema: topicSchema,
});

const lessons = defineCollection({
  loader: glob({ pattern: '**/lesson.mdx', base: './kb/topics' }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    domain: z.string(),
  }),
});

export const collections = { topics, topicsVi, lessons };
