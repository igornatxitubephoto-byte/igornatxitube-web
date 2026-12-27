import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500"] });

export const metadata: Metadata = {
  title: "Igor Natxitube — Fotografía Documental y Antropológica",
  description:
    "Archivo documental, antropológico y de montaña de Igor Natxitube. Proyectos editoriales, reportajes monográficos y crónicas visuales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${inter.className} bg-[#0E0E0E] text-[#EDEDED] antialiased selection:bg-white/20 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}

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
