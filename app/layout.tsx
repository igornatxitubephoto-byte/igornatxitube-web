import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { LangProvider } from '@/components/lang-provider'
import { buildTree, getAllSeries, localizeSeries, SECTIONS, seriesHref, type Section, type SeriesNode } from '@/lib/cms'
import type { IndexChapter, IndexItem } from '@/components/index-overlay'
import type { Lang } from '@/lib/i18n'
import { getI18n } from '@/lib/lang'
import './globals.css'

const _inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Igor Natxitube — Fotografía antropológica',
    template: '%s — Igor Natxitube',
  },
  description:
    'Archivo fotográfico de Igor Natxitube: peregrinaciones, rituales y rostros del homo sapiens. Proyectos, portfolio y viajes.',
  generator: 'v0.app',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0e0e0e',
}

function toItems(nodes: SeriesNode[], lang: Lang, depth = 0): IndexItem[] {
  return nodes.flatMap((n) => {
    const { title, period } = localizeSeries(n.entry, lang)
    return [{ title, href: seriesHref(n.entry), period, depth }, ...toItems(n.children, lang, depth + 1)]
  })
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [all, { lang, t }] = await Promise.all([getAllSeries(), getI18n()])
  const chapters: IndexChapter[] = (Object.keys(SECTIONS) as Section[]).map((section) => ({
    title: t.sections[section],
    description: t.sectionDescriptions[section],
    href: `/${section}`,
    items: toItems(buildTree(all, section), lang),
  }))

  return (
    <html lang={lang} className="bg-background">
      <body className="font-sans antialiased">
        <LangProvider lang={lang}>
          <SiteHeader chapters={chapters} />
          {children}
        </LangProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
