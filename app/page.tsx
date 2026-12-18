import Link from 'next/link'
import { getPortada } from '@/lib/cms'
import { getI18n } from '@/lib/lang'

export default async function HomePage() {
  const [portada, { lang, t }] = await Promise.all([getPortada(), getI18n()])
  const en = lang === 'en'
  const alt = portada ? (en && portada.data.masterAltEn) || portada.data.masterAlt : ''
  const caption = portada ? (en && portada.data.captionEn) || portada.data.caption : ''

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-10 px-6 pb-16 pt-32 md:px-16">
      <h1 className="sr-only">{t.home.heading}</h1>
      {portada && (
        <figure className="reveal flex flex-col items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element -- master image keeps its original ratio */}
          <img
            src={portada.data.masterImage || '/placeholder.svg'}
            alt={alt}
            fetchPriority="high"
            className="h-auto max-h-[68vh] w-auto max-w-full"
          />
          {caption && <figcaption className="text-[12px] text-muted-foreground">{caption}</figcaption>}
        </figure>
      )}
      <div className="reveal flex flex-col items-center gap-3 text-center [animation-delay:400ms]">
        <p className="text-[13px] font-light text-muted-foreground">{t.home.tagline}</p>
        <Link
          href="/proyectos"
          className="text-[13px] text-foreground underline-offset-4 transition-colors hover:underline"
        >
          {t.home.enter}
        </Link>
      </div>
    </main>
  )
}
