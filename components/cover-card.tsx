import Link from 'next/link'

export interface CoverCardData {
  href: string
  title: string
  cover: string
  coverAlt: string
  period?: string
}

export function CoverCard({ href, title, cover, coverAlt, period }: CoverCardData) {
  return (
    <Link href={href} className="group flex flex-col gap-3">
      <div className="aspect-[4/5] overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element -- covers are CMS uploads of unknown size */}
        <img
          src={cover || '/placeholder.svg'}
          alt={coverAlt}
          loading="lazy"
          className="size-full object-cover opacity-90 transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.02] group-hover:opacity-100"
        />
      </div>
      <div className="flex items-baseline justify-between gap-4 text-[14px]">
        <span className="text-pretty text-foreground">{title}</span>
        {period && <span className="shrink-0 text-[12px] tabular-nums text-muted-foreground">{period}</span>}
      </div>
    </Link>
  )
}
