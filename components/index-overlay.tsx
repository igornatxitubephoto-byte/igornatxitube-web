'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { useI18n } from '@/components/lang-provider'
import { cn } from '@/lib/utils'

export interface IndexItem {
  title: string
  href: string
  period?: string
  depth: number
}

export interface IndexChapter {
  title: string
  description: string
  href: string
  items: IndexItem[]
}

export function IndexOverlay({
  open,
  onClose,
  chapters,
}: {
  open: boolean
  onClose: () => void
  chapters: IndexChapter[]
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const { t } = useI18n()

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.index.label}
      className="fixed inset-0 z-50 overflow-y-auto bg-overlay animate-in fade-in duration-300"
    >
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-5 py-4 text-[13px] tracking-wide md:px-10">
        <span className="uppercase tracking-[0.2em] text-muted-foreground">{t.nav.index}</span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          {t.index.close}
        </button>
      </div>
      <div className="mx-auto grid max-w-screen-2xl gap-14 px-5 pb-24 pt-10 md:grid-cols-3 md:gap-10 md:px-10">
        {chapters.map((chapter, i) => (
          <section key={chapter.href} aria-labelledby={`block-${i}`} className="flex flex-col gap-6">
            <header className="flex flex-col gap-2">
              <h2 id={`block-${i}`} className="text-[15px]">
                <Link href={chapter.href} onClick={onClose} className="text-foreground hover:underline">
                  {chapter.title}
                </Link>
              </h2>
              <p className="max-w-[44ch] text-[14px] leading-relaxed text-muted-foreground text-pretty">
                {chapter.description}
              </p>
            </header>
            <ul className="flex flex-col border-t border-border">
              {chapter.items.map((item) => (
                <li key={item.href} className="border-b border-border">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-baseline justify-between gap-4 py-2.5 text-[14px] transition-colors"
                    style={{ paddingLeft: `${item.depth * 1}rem` }}
                  >
                    <span
                      className={cn(
                        'text-pretty transition-colors group-hover:text-foreground',
                        item.depth === 0 ? 'text-foreground' : 'text-muted-foreground',
                      )}
                    >
                      {item.title}
                    </span>
                    {item.period && (
                      <span className="shrink-0 text-[12px] tabular-nums text-muted-foreground">{item.period}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
