import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const journal = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/journal' }), schema: z.object({ title: z.string(), description: z.string(), published: z.boolean().default(false), date: z.coerce.date().optional(), cover: z.object({ src:z.string(),alt:z.string(),width:z.number(),height:z.number() }).optional() }) });
export const collections = { journal };
