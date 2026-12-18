import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { CategoryTabs } from '@/components/category-tabs'
import { PhotoGallery } from '@/components/photo-gallery'
import { RelatoDrawer } from '@/components/relato-drawer'
import {
  buildTree,
  flattenTree,
  getAllSeries,
  getAncestors,
  isSection,
  SECTIONS,
  seriesHref,
  splitRelato,
} from '@/lib/cms'
import { cn } from '@/lib/utils'

type Params = Promise<{ section: string; slug: string }>

export async function generateStaticParams() {
  const all = await getAllSeries()
  return all.map((e) => ({ section: e.data.section, slug: e.slug }))
}

async function load(params: Params) {
  const { section, slug } = await params
  if (!isSection(section)) return null
  const all = await getAllSeries()
  const entry = all.find((e) => e.slug === slug && e.data.section === section)
  return entry ? { all, entry, section } : null
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const data = await load(params)
  if (!data) return {}
  return { title: data.entry.title, description: splitRelato(data.entry.body).intro.slice(0, 160) }
}

export default async function SeriesPage({ params }: { params: Params }) {
  const data = await load(params)
  if (!data) notFound()
  const { all, entry, section } = data

  const sequence = flattenTree(buildTree(all, section))
  const position = sequence.findIndex((e) => e.slug === entry.slug)
  const nextEntry = sequence.length > 1 ? sequence[(position + 1) % sequence.length] : null

  const ancestors = getAncestors(all, entry)
  const children = all.filter((e) => e.data.parent === entry.slug)
  const siblings = entry.data.parent ? all.filter((e) => e.data.parent === entry.data.parent) : []

  const hasCategoryChildren = children.some((c) => c.data.category)
  const yearGroup =
    children.length > 0 && !hasCategoryChildren
      ? children
      : siblings.length > 0 && !siblings.some((s) => s.data.category)
        ? siblings
        : []
  const yearParent = yearGroup === children ? entry : ancestors.at(-1)

  const { intro, rest } = splitRelato(entry.body)

  return (
    <main className="mx-auto flex max-w-screen-2xl flex-col gap-20 px-5 pb-32 pt-36 md:gap-28 md:px-10 md:pt-40">
      <header className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <nav aria-label="Ruta" className="text-[12px] text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href={`/${section}`} className="transition-colors hover:text-foreground">
                {SECTIONS[section]}
              </Link>
            </li>
            {ancestors.map((a) => (
              <li key={a.slug} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                <Link href={seriesHref(a)} className="transition-colors hover:text-foreground">
                  {a.title}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-light text-balance md:text-2xl">{entry.title}</h1>
          {entry.data.period && (
            <p className="text-[12px] tabular-nums text-muted-foreground">{entry.data.period}</p>
          )}
        </div>

        {yearGroup.length > 0 && yearParent && (
          <nav aria-label="Seleccionar año" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
            <Link
              href={seriesHref(yearParent)}
              aria-current={yearParent.slug === entry.slug ? 'page' : undefined}
              className={cn(
                'transition-colors hover:text-foreground',
                yearParent.slug === entry.slug ? 'text-foreground underline underline-offset-4' : 'text-muted-foreground',
              )}
            >
              Introducción
            </Link>
            {yearGroup.map((y) => (
              <Link
                key={y.slug}
                href={seriesHref(y)}
                aria-current={y.slug === entry.slug ? 'page' : undefined}
                className={cn(
                  'tabular-nums transition-colors hover:text-foreground',
                  y.slug === entry.slug ? 'text-foreground underline underline-offset-4' : 'text-muted-foreground',
                )}
              >
                {y.data.period ?? y.title}
              </Link>
            ))}
          </nav>
        )}

        {intro && (
          <div className="flex flex-col gap-4">
            <Content
              markdown={intro}
              className="relato max-w-[62ch] text-[15px] font-light leading-relaxed text-foreground/85"
            />
            {rest && (
              <RelatoDrawer title={entry.title}>
                <Content markdown={entry.body} />
              </RelatoDrawer>
            )}
          </div>
        )}
      </header>

      {hasCategoryChildren && (
        <section aria-label="Series" className="mx-auto w-full max-w-6xl">
          <CategoryTabs
            items={children.map((c) => ({
              href: seriesHref(c),
              title: c.title,
              cover: c.data.cover,
              coverAlt: c.data.coverAlt,
              period: c.data.period,
              category: c.data.category,
            }))}
          />
        </section>
      )}

      <PhotoGallery photos={entry.data.photos} title={entry.title} />

      {nextEntry && (
        <footer className="mx-auto flex w-full max-w-4xl justify-end border-t border-border pt-8">
          <Link href={seriesHref(nextEntry)} className="group flex flex-col items-end gap-1 text-right">
            <span className="text-[12px] text-muted-foreground">Siguiente serie →</span>
            <span className="text-[15px] font-light text-foreground transition-colors group-hover:underline group-hover:underline-offset-4">
              {nextEntry.title}
            </span>
          </Link>
        </footer>
      )}
    </main>
  )
}
