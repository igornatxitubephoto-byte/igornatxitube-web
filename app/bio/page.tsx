import type { Metadata } from 'next'
import { Content } from 'v0-cms/react'
import { getBio } from '@/lib/cms'
import { getI18n } from '@/lib/lang'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n()
  return { title: t.bio.title, description: t.bio.description }
}

export default async function BioPage() {
  const [bio, { lang, t }] = await Promise.all([getBio(), getI18n()])
  if (!bio) return null
  const { data } = bio
  const en = lang === 'en'
  const body = (en && data.bodyEn) || bio.body
  const portraitAlt = (en && data.portraitAltEn) || data.portraitAlt
  const exhibitions = (en && data.exhibitionsEn) || data.exhibitions
  const publications = (en && data.publicationsEn) || data.publications

  return (
    <main className="mx-auto grid max-w-screen-xl gap-14 px-5 pb-32 pt-36 md:grid-cols-12 md:gap-10 md:px-10 md:pt-40">
      <div className="md:col-span-5">
        {/* eslint-disable-next-line @next/next/no-img-element -- portrait keeps its original ratio */}
        <img src={data.portrait || '/placeholder.svg'} alt={portraitAlt} className="h-auto w-full max-w-md" />
      </div>

      <div className="flex flex-col gap-14 md:col-span-6 md:col-start-7">
        <section className="flex flex-col gap-6">
          <h1 className="text-xl font-light">{data.name}</h1>
          <Content
            markdown={body}
            className="relato max-w-[62ch] text-[15px] font-light leading-relaxed text-foreground/85"
          />
        </section>

        {exhibitions && (
          <section className="flex flex-col gap-4 border-t border-border pt-8">
            <h2 className="text-[13px] uppercase tracking-[0.2em] text-muted-foreground">{t.bio.exhibitions}</h2>
            <Content markdown={exhibitions} className="relato text-[14px] font-light leading-relaxed" />
          </section>
        )}

        {publications && (
          <section className="flex flex-col gap-4 border-t border-border pt-8">
            <h2 className="text-[13px] uppercase tracking-[0.2em] text-muted-foreground">{t.bio.publications}</h2>
            <Content markdown={publications} className="relato text-[14px] font-light leading-relaxed" />
          </section>
        )}

        <section className="flex flex-col gap-4 border-t border-border pt-8">
          <h2 className="text-[13px] uppercase tracking-[0.2em] text-muted-foreground">{t.bio.contact}</h2>
          <ul className="flex flex-col gap-2 text-[14px] font-light">
            <li>
              <a href={`mailto:${data.email}`} className="underline-offset-4 hover:underline">
                {data.email}
              </a>
            </li>
            {data.phone && (
              <li>
                <a href={`tel:${data.phone.replace(/\s/g, '')}`} className="tabular-nums underline-offset-4 hover:underline">
                  {data.phone}
                </a>
              </li>
            )}
            <li>
              <a
                href={`https://instagram.com/${data.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                {`Instagram @${data.instagram}`}
              </a>
            </li>
          </ul>
        </section>
      </div>
    </main>
  )
}
