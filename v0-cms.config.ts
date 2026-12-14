import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Selected work',
      schema: defaultSchema.extend({
        tagline: fields.textarea(),
        year: fields.text(),
        category: fields.text(),
        stack: fields.tags(),
        liveUrl: fields.url().optional(),
        sourceUrl: fields.url().optional(),
        featured: z.boolean().default(false),
      }),
    }),
  },
})
