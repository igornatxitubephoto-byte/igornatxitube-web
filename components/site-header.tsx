'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { IndexOverlay, type IndexChapter } from '@/components/index-overlay'
import { useI18n } from '@/components/lang-provider'
import { LangToggle } from '@/components/lang-toggle'

const SECTION_KEYS = ['proyectos', 'portfolio', 'viajes'] as const

export function SiteHeader({ chapters }: { chapters: IndexChapter[] }) {
  const pathname = usePathname()
  const { t } = useI18n()
  const LINKS = SECTION_KEYS.map((key) => ({ href: `/${key}`, label: t.sections[key] }))
  const [indexOpen, setIndexOpen] = useState(false)

  const linkClass = (active: boolean) =>
    cn(
      'transition-colors duration-300 hover:text-foreground',
      active ? 'text-foreground' : 'text-muted-foreground',
    )

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-screen-2xl flex-col gap-3 px-5 py-4 text-[13px] tracking-wide sm:flex-row sm:items-center sm:justify-between md:px-10">
          <Link href="/" className="font-medium uppercase tracking-[0.2em] text-foreground">
            Igor Natxitube
          </Link>
          <nav aria-label={t.nav.main}>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 md:gap-x-8">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={pathname.startsWith(link.href) ? 'page' : undefined}
                    className={linkClass(pathname.startsWith(link.href))}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setIndexOpen(true)}
                  aria-haspopup="dialog"
                  aria-expanded={indexOpen}
                  className={linkClass(indexOpen)}
                >
                  {t.nav.index}
                </button>
              </li>
              <li>
                <Link
                  href="/bio"
                  aria-current={pathname === '/bio' ? 'page' : undefined}
                  className={linkClass(pathname === '/bio')}
                >
                  {t.nav.bio}
                </Link>
              </li>
              <li className="md:pl-2">
                <LangToggle />
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <IndexOverlay open={indexOpen} onClose={() => setIndexOpen(false)} chapters={chapters} />
    </>
  )
}
