import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { CATEGORIES } from './data/categories'

const blogCollection = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
	schema: ({ image }) =>
		z.object({
			heroImage: image().optional(),
			category: z.enum(CATEGORIES),
			description: z.string(),
			pubDate: z.coerce.date(),
			draft: z.boolean().optional(),
			listed: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			title: z.string()
		})
})

export const collections = {
	blog: blogCollection
}


