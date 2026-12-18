import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CoverCard } from '@/components/cover-card'
import { buildTree, getAllSeries, isSection, localizeSeries, SECTIONS, seriesHref, splitRelato } from '@/lib/cms'
import { getI18n } from '@/lib/lang'

export function generateStaticParams() {
  return Object.keys(SECTIONS).map((section) => ({ section }))
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params
  if (!isSection(section)) return {}
  const { t } = await getI18n()
  return { title: t.sections[section], description: t.sectionDescriptions[section] }
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  if (!isSection(section)) notFound()
  const [all, { lang, t }] = await Promise.all([getAllSeries(), getI18n()])
  const roots = buildTree(all, section).map((n) => n.entry)

  return (
    <main className="mx-auto flex max-w-screen-2xl flex-col gap-16 px-5 pb-32 pt-36 md:px-10 md:pt-40">
      <header className="flex flex-col gap-3">
        <h1 className="text-[13px] uppercase tracking-[0.2em] text-muted-foreground">{t.sections[section]}</h1>
        <p className="max-w-[56ch] text-[14px] leading-relaxed text-muted-foreground text-pretty">
          {t.sectionDescriptions[section]}
        </p>
      </header>

      {section === 'proyectos' ? (
        <ol className="flex flex-col">
          {roots.map((entry, i) => {
            const local = localizeSeries(entry, lang)
            const inProgress = entry.data.period?.includes('en curso')
            return (
              <li key={entry.slug} className="border-t border-border py-12 first:border-t-0 first:pt-0 md:py-20">
                <Link href={seriesHref(entry)} className="group grid gap-8 md:grid-cols-12 md:gap-10">
                  <div className="overflow-hidden bg-muted md:col-span-7">
                    {/* eslint-disable-next-line @next/next/no-img-element -- covers are CMS uploads of unknown size */}
                    <img
                      src={entry.data.cover || '/placeholder.svg'}
                      alt={local.coverAlt}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      className="aspect-[3/2] w-full object-cover opacity-90 transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.015] group-hover:opacity-100"
                    />
                  </div>
                  <div className="flex flex-col justify-end gap-4 md:col-span-4 md:col-start-9">
                    <h2 className="text-xl font-light text-balance text-foreground">{local.title}</h2>
                    <p className="max-w-[48ch] text-[14px] font-light leading-relaxed text-muted-foreground text-pretty">
                      {splitRelato(local.body).intro}
                    </p>
                    <p className="flex items-center gap-3 text-[12px] text-muted-foreground">
                      {entry.data.period && (
                        <span className="tabular-nums">{entry.data.period.replace(' — en curso', '')}</span>
                      )}
                      {inProgress && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="italic">{t.series.workInProgress}</span>
                        </>
                      )}
                    </p>
                  </div>
                </Link>
              </li>
            )
          })}
        </ol>
      ) : (
        <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {roots.map((entry) => {
            const local = localizeSeries(entry, lang)
            return (
              <li key={entry.slug}>
                <CoverCard
                  href={seriesHref(entry)}
                  title={local.title}
                  cover={entry.data.cover}
                  coverAlt={local.coverAlt}
                  period={local.period}
                />
              </li>
            )
          })}
        </ul>
      )}
    </main>
  )
}
