import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Igor Natxitube | Fotografía Documental y de Montaña",
  description:
    "Archivo fotográfico de Igor Natxitube: proyectos documentales, fotografía antropológica, alpinismo y viajes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-[#0E0E0E] text-[#EDEDED] antialiased selection:bg-white/20">
        {children}
      </body>
    </html>
  );
}
