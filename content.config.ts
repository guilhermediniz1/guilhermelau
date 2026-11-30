import { defineContentConfig, defineCollection, z } from '@nuxt/content'

// inglês na raiz (/), português em /pt. posts usam o mesmo slug nos dois idiomas.
const post = z.object({
  title: z.string(),
  description: z.string(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'use o formato aaaa-mm-dd'),
  draft: z.boolean().default(false),
})
const page = z.object({ title: z.string(), description: z.string() })

export default defineContentConfig({
  collections: {
    pages_en: defineCollection({ type: 'page', source: { include: 'en/*.md', prefix: '/' }, schema: page }),
    pages_pt: defineCollection({ type: 'page', source: { include: 'pt/*.md', prefix: '/pt' }, schema: page }),
    posts_en: defineCollection({ type: 'page', source: { include: 'en/blog/*.md', prefix: '/blog' }, schema: post }),
    posts_pt: defineCollection({ type: 'page', source: { include: 'pt/blog/*.md', prefix: '/pt/blog' }, schema: post }),
  },
})
