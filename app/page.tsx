```tsx
"use client";

import React, { useState } from "react";
import { ARCHIVE, BLOCK_INFO, SeriesItem } from "./archive";

type Lang = "es" | "en";
type View = "home" | "proyectos" | "portfolio" | "viajes" | "indice" | "bio" | "series";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("es");
  const [view, setView] = useState<View>("home");
  const [activeSeries, setActiveSeries] = useState<SeriesItem | null>(null);
  const [projectFilter, setProjectFilter] = useState<"all" | "cristianismo" | "hinduismo">("all");
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [expandedText, setExpandedText] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openSeries = (item: SeriesItem) => {
    setActiveSeries(item);
    setSelectedYear("all");
    setExpandedText(false);
    setView("series");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigate = (nextView: View) => {
    setActiveSeries(null);
    setExpandedText(false);
    setProjectFilter("all");
    setView(nextView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const nextSeries = () => {
    if (!activeSeries) return;
    const idx = ARCHIVE.findIndex((s) => s.id === activeSeries.id);
    openSeries(ARCHIVE[(idx + 1) % ARCHIVE.length]);
  };

  const visibleItems = ARCHIVE.filter((item) => {
    if (item.block !== view) return false;
    if (view === "proyectos" && projectFilter !== "all") {
      return item.subCategory === projectFilter;
    }
    return true;
  });

  const visiblePhotos =
    activeSeries?.photos.filter((p) => {
      if (!activeSeries.yearTabs || selectedYear === "all") return true;
      return !p.year || p.year === selectedYear;
    }) || [];

  return (
    <div className="min-h-screen bg-[#0E0E0E] text-[#EDEDED] flex flex-col">
      <header className="sticky top-0 z-40 bg-[#0E0E0E]/90 backdrop-blur-sm border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between text-[13px] tracking-wide">
          <button
            onClick={() => navigate("home")}
            className="uppercase tracking-[0.22em] text-[#EDEDED] hover:opacity-75 transition font-normal text-left"
          >
            IGOR NATXITUBE
          </button>

          <nav className="flex items-center gap-4 md:gap-7 text-[#8A8A8A]">
            <button onClick={() => navigate("proyectos")} className={`hover:text-[#EDEDED] transition ${view === "proyectos" ? "text-[#EDEDED]" : ""}`}>
              {lang === "es" ? "Proyectos" : "Projects"}
            </button>
            <button onClick={() => navigate("portfolio")} className={`hover:text-[#EDEDED] transition ${view === "portfolio" ? "text-[#EDEDED]" : ""}`}>
              Portfolio
            </button>
            <button onClick={() => navigate("viajes")} className={`hover:text-[#EDEDED] transition ${view === "viajes" ? "text-[#EDEDED]" : ""}`}>
              {lang === "es" ? "Viajes" : "Journeys"}
            </button>
            <button onClick={() => navigate("indice")} className={`hover:text-[#EDEDED] transition ${view === "indice" ? "text-[#EDEDED]" : ""}`}>
              {lang === "es" ? "Índice" : "Index"}
            </button>
            <button onClick={() => navigate("bio")} className={`hover:text-[#EDEDED] transition ${view === "bio" ? "text-[#EDEDED]" : ""}`}>
              Bio
            </button>

            <div className="pl-3 border-l border-white/10 flex items-center gap-1.5 text-[11px] tracking-widest">
              <button onClick={() => setLang("es")} className={lang === "es" ? "text-[#EDEDED] font-medium" : "text-[#666666] hover:text-[#AAAAAA]"}>
                ES
              </button>
              <span className="text-[#444444]">|</span>
              <button onClick={() => setLang("en")} className={lang === "en" ? "text-[#EDEDED] font-medium" : "text-[#666666] hover:text-[#AAAAAA]"}>
                EN
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {view === "home" && (
          <section className="max-w-5xl mx-auto px-6 py-14 md:py-20 flex flex-col items-center justify-center min-h-[calc(100vh-7rem)]">
            <div className="w-full max-w-3xl bg-[#141414] border border-white/[0.06] overflow-hidden">
              <img
                src="/images/portada.jpg"
                alt="Igor Natxitube"
                className="w-full h-auto max-h-[68vh] object-contain mx-auto block"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80";
                }}
              />
            </div>

            <div className="mt-8 text-center space-y-2">
              <p className="text-[13px] tracking-[0.2em] uppercase text-[#EDEDED]">Igor Natxitube</p>
              <p className="text-[13px] text-[#8A8A8A]">
                {lang === "es"
                  ? "Fotografía documental, antropológica y de montaña"
                  : "Documentary, anthropological & mountain photography"}
              </p>
              <div className="pt-3 flex items-center justify-center gap-6">
                <button onClick={() => navigate("proyectos")} className="text-[13px] text-[#EDEDED] border-b border-white/30 pb-0.5 hover:border-white transition">
                  {lang === "es" ? "Entrar al archivo →" : "Enter archive →"}
                </button>
                <button onClick={() => navigate("indice")} className="text-[13px] text-[#8A8A8A] hover:text-[#EDEDED] transition">
                  {lang === "es" ? "Índice completo" : "Full index"}
                </button>
              </div>
            </div>
          </section>
        )}

        {(view === "proyectos" || view === "portfolio" || view === "viajes") && (
          <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
            <header className="max-w-2xl mb-12 space-y-3">
              <h1 className="text-[20px] font-normal tracking-wide text-[#EDEDED]">{BLOCK_INFO[view].title[lang]}</h1>
              <p className="text-[14px] leading-relaxed text-[#8A8A8A]">{BLOCK_INFO[view].description[lang]}</p>

              {view === "proyectos" && (
                <div className="pt-3 flex flex-wrap gap-4 text-[12px] text-[#8A8A8A]">
                  <button onClick={() => setProjectFilter("all")} className={projectFilter === "all" ? "text-[#EDEDED] border-b border-white/40 pb-0.5" : "hover:text-[#CCCCCC]"}>
                    {lang === "es" ? "Todos (9)" : "All (9)"}
                  </button>
                  <button onClick={() => setProjectFilter("hinduismo")} className={projectFilter === "hinduismo" ? "text-[#EDEDED] border-b border-white/40 pb-0.5" : "hover:text-[#CCCCCC]"}>
                    {lang === "es" ? "Migraciones: Hinduismo" : "Migrations: Hinduism"}
                  </button>
                  <button onClick={() => setProjectFilter("cristianismo")} className={projectFilter === "cristianismo" ? "text-[#EDEDED] border-b border-white/40 pb-0.5" : "hover:text-[#CCCCCC]"}>
                    {lang === "es" ? "Migraciones: Cristianismo" : "Migrations: Christianity"}
                  </button>
                </div>
              )}
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
              {visibleItems.map((item) => (
                <article key={item.id} onClick={() => openSeries(item)} className="group cursor-pointer space-y-3.5">
                  <div className="bg-[#141414] overflow-hidden border border-white/[0.05]">
                    <img
                      src={item.cover}
                      alt={item.title[lang]}
                      className="w-full h-auto aspect-[3/2] object-cover group-hover:scale-[1.015] transition duration-500"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80";
                      }}
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="text-[15px] font-normal text-[#EDEDED] group-hover:opacity-75 transition">{item.title[lang]}</h2>
                      {item.years && <span className="text-[12px] text-[#6E6E6E] shrink-0">{item.years}</span>}
                    </div>
                    <p className="text-[13px] text-[#8A8A8A]">{item.location[lang]}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {view === "indice" && (
          <section className="max-w-4xl mx-auto px-6 py-14 md:py-20 space-y-14">
            <header className="space-y-2 border-b border-white/10 pb-6">
              <h1 className="text-[20px] font-normal tracking-wide">{lang === "es" ? "Índice de obra" : "Index of Works"}</h1>
              <p className="text-[14px] text-[#8A8A8A]">
                {lang === "es"
                  ? "Sumario completo organizado en tres bloques independientes. Pulsa cualquier serie para abrirla."
                  : "Complete summary organized into three independent sections. Click any series to open."}
              </p>
            </header>

            {(["proyectos", "portfolio", "viajes"] as const).map((blockKey) => (
{BLOCK_INFO[blockKey].title[lang]}
{BLOCK_INFO[blockKey].description[lang]}
{ARCHIVE.filter((s) => s.block === blockKey).map((s) => ())}
))}
)}
{view === "series" && activeSeries && (
<button onClick={() => navigate(activeSeries.block)} className="text-[12px] text-[#8A8A8A] hover:text-[#EDEDED] transition">
← {BLOCK_INFO[activeSeries.block].title[lang]}
{activeSeries.title[lang]}
{activeSeries.location[lang]}
{activeSeries.years ?  · ${activeSeries.years} : ""}
{expandedText ? activeSeries.fullText[lang] : activeSeries.intro[lang]}
<button onClick={() => setExpandedText(!expandedText)} className="text-[13px] text-[#8A8A8A] hover:text-[#EDEDED] transition">
{expandedText
? lang === "es" ? "Cerrar texto −" : "Close text −"
: lang === "es" ? "Leer relato completo +" : "Read full story +"}
{activeSeries.yearTabs && (

<button
onClick={() => setSelectedYear("all")}
className={selectedYear === "all" ? "text-[#EDEDED] border-b border-white/40 pb-0.5" : "hover:text-[#CCCCCC]"}
>
{lang === "es" ? "Todos los años" : "All years"}

{activeSeries.yearTabs.map((yr) => (
<button
key={yr}
onClick={() => setSelectedYear(yr)}
className={selectedYear === yr ? "text-[#EDEDED] border-b border-white/40 pb-0.5" : "hover:text-[#CCCCCC]"}
>
{yr}

))}

)}
{visiblePhotos.map((photo, index) => (
<figure key={index} onClick={() => setLightboxIndex(index)} className="cursor-zoom-in flex flex-col items-center">
<img
src={photo.src}
alt={${activeSeries.title[lang]} — ${index + 1}}
className="max-w-full max-h-[82vh] w-auto h-auto object-contain"
onError={(e) => {
(e.currentTarget as HTMLImageElement).src =
"unsplash.com";
}}
/>

))}
<button onClick={() => navigate("indice")} className="text-[#8A8A8A] hover:text-[#EDEDED] transition">
{lang === "es" ? "Ver índice completo" : "View full index"}


{lang === "es" ? "Siguiente serie →" : "Next series →"}



)}
{view === "bio" && (
<img
src="/images/igor-retrato.jpg"
alt="Igor Natxitube"
className="w-full h-auto object-cover"
onError={(e) => {
(e.currentTarget as HTMLImageElement).src =
"unsplash.com";
}}
/>
Igor Natxitube
{lang === "es" ? (
<>
Descubrí el mundo de la fotografía a través de la montaña, el alpinismo y la escalada junto a mi padre, uniendo la aventura con la naturaleza. Tras un viaje a India en 1995, despertó mi fascinación por el ser humano, enfocando mi trayectoria hacia una «fotografía antropológica» centrada en el homo sapiens.
Como viajero de largo recorrido y observador de rostros, utilizo la fotografía como herramienta para contar historias y como filosofía de vida para transformar paisajes imaginarios en fotogramas reales.
</>
) : (
<>
I discovered the world of photography through mountains, mountaineering, and rock climbing alongside my father, uniting adventure with nature. Following a journey to India in 1995, a deep fascination with human beings awakened, focusing my path on an “anthropological photography” centered on homo sapiens.
As a long-haul traveler and observer of faces, I use photography as a tool to tell stories and as a philosophy of life to transform imaginary landscapes into real frames.
</>
)}
{lang === "es" ? "Contacto editorial y prensa" : "Editorial & Press Contact"}
)}
{lightboxIndex !== null && activeSeries && (
<div onClick={() => setLightboxIndex(null)} className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-10 cursor-zoom-out">

<button
onClick={(e) => {
e.stopPropagation();
setLightboxIndex((lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length);
}}
className="fixed left-5 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-2xl px-3 py-2"
>
‹

<button
onClick={(e) => {
e.stopPropagation();
setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length);
}}
className="fixed right-5 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-2xl px-3 py-2"
>
›


)}
© {new Date().getFullYear()} Igor Natxitube

Instagram · @igornatxitube




);
}
