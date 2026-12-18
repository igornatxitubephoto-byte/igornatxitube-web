import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    series: defineCollection({
      label: 'Series',
      sortBy: 'order',
      sortOrder: 'asc',
      schema: z.object({
        title: z.string().min(1),
        section: z.enum(['proyectos', 'portfolio', 'viajes']),
        parent: fields.reference('series').optional(),
        category: z.enum(['cristianismo', 'hinduismo']).optional(),
        period: z.string().optional(),
        order: z.number().default(0),
        status: z.enum(['draft', 'published']).default('published'),
        cover: fields.image(),
        coverAlt: z.string().default(''),
        photos: z
          .array(
            z.object({
              src: fields.image(),
              alt: z.string().default(''),
              altEn: z.string().optional(),
              caption: z.string().optional(),
              captionEn: z.string().optional(),
            }),
          )
          .default([]),
        titleEn: z.string().optional(),
        coverAltEn: z.string().optional(),
        bodyEn: fields.markdown().optional(),
      }),
    }),
    bio: defineCollection({
      label: 'Bio & Contacto',
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        portrait: fields.image(),
        portraitAlt: z.string().default(''),
        exhibitions: fields.markdown().optional(),
        publications: fields.markdown().optional(),
        portraitAltEn: z.string().optional(),
        bodyEn: fields.markdown().optional(),
        exhibitionsEn: fields.markdown().optional(),
        publicationsEn: fields.markdown().optional(),
        instagram: z.string().default('igornatxitube'),
        email: fields.email(),
        phone: z.string().optional(),
      }),
    }),
    ajustes: defineCollection({
      label: 'Portada',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        masterImage: fields.image(),
        masterAlt: z.string().default(''),
        caption: z.string().optional(),
        masterAltEn: z.string().optional(),
        captionEn: z.string().optional(),
      }),
    }),
  },
})
