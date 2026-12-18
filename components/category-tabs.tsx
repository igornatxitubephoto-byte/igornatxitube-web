'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { CoverCard, type CoverCardData } from '@/components/cover-card'

const FILTERS = [
  { value: 'todo', label: 'Todo' },
  { value: 'cristianismo', label: 'Cristianismo' },
  { value: 'hinduismo', label: 'Hinduismo' },
] as const

type Filter = (typeof FILTERS)[number]['value']

export function CategoryTabs({ items }: { items: (CoverCardData & { category?: string })[] }) {
  const [filter, setFilter] = useState<Filter>('todo')
  const visible = filter === 'todo' ? items : items.filter((item) => item.category === filter)

  return (
    <div className="flex flex-col gap-10">
      <div role="group" aria-label="Filtrar por creencia" className="flex flex-wrap items-center gap-x-1 text-[13px]">
        {FILTERS.map((f, i) => (
          <span key={f.value} className="flex items-center gap-1">
            {i > 0 && (
              <span aria-hidden="true" className="px-2 text-muted-foreground">
                ·
              </span>
            )}
            <button
              type="button"
              onClick={() => setFilter(f.value)}
              aria-pressed={filter === f.value}
              className={cn(
                'transition-colors hover:text-foreground',
                filter === f.value ? 'text-foreground underline underline-offset-4' : 'text-muted-foreground',
              )}
            >
              {f.label}
            </button>
          </span>
        ))}
      </div>
      <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <li key={item.href}>
            <CoverCard {...item} />
          </li>
        ))}
      </ul>
    </div>
  )
}
