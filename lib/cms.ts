import { cache } from 'react'
import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'
import type { Lang } from '@/lib/i18n'

export const cms = createCms({ config })

export const SECTIONS = {
  proyectos: 'Proyectos',
  portfolio: 'Portfolio',
  viajes: 'Viajes',
} as const

export type Section = keyof typeof SECTIONS

export const SECTION_DESCRIPTIONS: Record<Section, string> = {
  proyectos:
    'Investigaciones documentales y antropológicas de largo recorrido desarrolladas durante años (Work in progress).',
  portfolio: 'Reportajes monográficos y ensayos fotográficos cerrados en torno a una historia o comunidad concreta.',
  viajes: 'Crónicas visuales, cuadernos de ruta y mirada personal sobre territorios y paisajes.',
}

export function isSection(value: string): value is Section {
  return value in SECTIONS
}

export const getAllSeries = cache(async () => {
  const entries = await cms.getEntries('series')
  return entries.filter((e) => e.data.status === 'published')
})

export type Series = Awaited<ReturnType<typeof getAllSeries>>[number]

export interface SeriesNode {
  entry: Series
  children: SeriesNode[]
}

export function buildTree(all: Series[], section: Section): SeriesNode[] {
  const inSection = all.filter((e) => e.data.section === section)
  const slugs = new Set(inSection.map((e) => e.slug))
  const byParent = new Map<string, Series[]>()
  for (const e of inSection) {
    const key = e.data.parent && slugs.has(e.data.parent) ? e.data.parent : ''
    byParent.set(key, [...(byParent.get(key) ?? []), e])
  }
  const walk = (key: string): SeriesNode[] =>
    (byParent.get(key) ?? []).map((entry) => ({ entry, children: walk(entry.slug) }))
  return walk('')
}

export function flattenTree(nodes: SeriesNode[]): Series[] {
  return nodes.flatMap((n) => [n.entry, ...flattenTree(n.children)])
}

export function getAncestors(all: Series[], entry: Series): Series[] {
  const chain: Series[] = []
  let current = entry
  while (current.data.parent) {
    const parent = all.find((e) => e.slug === current.data.parent)
    if (!parent || chain.includes(parent)) break
    chain.unshift(parent)
    current = parent
  }
  return chain
}

export function localizePeriod(period: string | undefined, lang: Lang) {
  if (!period || lang === 'es') return period
  return period.replace('en curso', 'ongoing')
}

export function localizeSeries(entry: Series, lang: Lang) {
  const en = lang === 'en'
  return {
    title: (en && entry.data.titleEn) || entry.title,
    body: (en && entry.data.bodyEn) || entry.body,
    coverAlt: (en && entry.data.coverAltEn) || entry.data.coverAlt,
    period: localizePeriod(entry.data.period, lang),
    photos: entry.data.photos.map((p) => ({
      src: p.src,
      alt: (en && p.altEn) || p.alt,
      caption: (en && p.captionEn) || p.caption,
    })),
  }
}

export function seriesHref(entry: Series) {
  return `/${entry.data.section}/${entry.slug}`
}

export function splitRelato(body: string) {
  const blocks = body.trim().split(/\n\s*\n/)
  return { intro: blocks[0] ?? '', rest: blocks.slice(1).join('\n\n') }
}

export const getBio = cache(async () => {
  const [bio] = await cms.getEntries('bio')
  return bio ?? null
})

export const getPortada = cache(async () => {
  const [portada] = await cms.getEntries('ajustes')
  return portada ?? null
})
