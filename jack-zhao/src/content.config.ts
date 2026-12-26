import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

export const collections = {
  blog: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
    schema: z.object({
      title: z.string(),
      date: z.string(),
      lang: z.enum(['en','zh']),
      path: z.string(),
      tags: z.string(),
      draft: z.boolean().default(false),
    })
  })
}
