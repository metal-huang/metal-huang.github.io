import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    titleZh: z.string().optional(),
    summary: z.string(),
    summaryZh: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.string().default('Engineering'),
    categoryZh: z.string().optional(),
    relatedUrl: z.string().optional(),
    relatedLabel: z.string().optional(),
    relatedLabelZh: z.string().optional(),
    ogImage: z.string().optional(),
    draft: z.boolean().default(false),
  }),
})

export const collections = { posts }
