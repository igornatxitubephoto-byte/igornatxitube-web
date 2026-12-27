"use client";

import React, { useState } from "react";
import { ARCHIVE, BLOCK_INFO, SeriesItem } from "./archive";
import { Lang, View } from "./page";

export function SubViews({
  view,
  lang,
  activeSeries,
  onOpenSeries,
  onNavigate,
  onNextSeries,
}: {
  view: View;
  lang: Lang;
  activeSeries: SeriesItem | null;
  onOpenSeries: (s: SeriesItem) => void;
  onNavigate: (v: View) => void;
  onNextSeries: () => void;
}) {
  const [selectedYear, setSelectedYear] = useState("all");
  const [expandedText, setExpandedText] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (view === "indice") {
    return (
      <section className="max-w-4xl mx-auto px-6 py-14 md:py-20 space-y-14">
        <header className="space-y-2 border-b border-white/10 pb-6">
          <h1 className="text-[20px] font-normal tracking-wide">{lang === "es" ? "Índice de obra" : "Index of Works"}</h1>
          <p className="text-[14px] text-[#8A8A8A]">
            {lang === "es"
              ? "Sumario completo en tres bloques independientes. Pulsa cualquier serie para abrirla."
              : "Complete summary in three independent sections. Click any series to open."}
          </p>
        </header>
        {(["proyectos", "portfolio", "viajes"] as const).map((blockKey) => (
          <div key={blockKey} className="space-y-5">
            <div className="space-y-1.5">
              <h2 className="text-[16px] font-normal text-[#EDEDED]">{BLOCK_INFO[blockKey].title[lang]}</h2>
              <p className="text-[13px] text-[#8A8A8A]">{BLOCK_INFO[blockKey].description[lang]}</p>
            </div>
            <ul className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
              {ARCHIVE.filter((s) => s.block === blockKey).map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => {
                      setSelectedYear("all");
                      setExpandedText(false);
                      onOpenSeries(s);
                    }}
                    className="w-full py-3.5 flex items-baseline justify-between gap-4 text-left hover:bg-white/[0.03] transition px-1"
                  >
                    <span className="text-[14px] text-[#EDEDED]">{s.title[lang]}</span>
                    <span className="text-[12px] text-[#777777]">
                      {s.location[lang]}
                      {s.years ? ` · ${s.years}` : ""}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    );
  }

  if (view === "series" && activeSeries) {
    const photos = activeSeries.photos.filter(
      (p) => !activeSeries.yearTabs || selectedYear === "all" || !p.year || p.year === selectedYear
    );
    return (
      <article className="max-w-4xl mx-auto px-6 py-14 md:py-20 space-y-12">
        <header className="max-w-[62ch] space-y-4">
          <button onClick={() => onNavigate(activeSeries.block)} className="text-[12px] text-[#8A8A8A] hover:text-[#EDEDED] transition">
            ← {BLOCK_INFO[activeSeries.block].title[lang]}
          </button>
          <div className="space-y-1">
            <h1 className="text-[20px] font-normal text-[#EDEDED]">{activeSeries.title[lang]}</h1>
            <p className="text-[13px] text-[#8A8A8A]">
              {activeSeries.location[lang]}
              {activeSeries.years ? ` · ${activeSeries.years}` : ""}
            </p>
          </div>
          <p className="text-[15px] leading-relaxed text-[#CCCCCC] font-light">
            {expandedText ? activeSeries.fullText[lang] : activeSeries.intro[lang]}
          </p>
          <button onClick={() => setExpandedText(!expandedText)} className="text-[13px] text-[#8A8A8A] hover:text-[#EDEDED] transition">
            {expandedText
              ? lang === "es" ? "Cerrar texto −" : "Close text −"
              : lang === "es" ? "Leer relato completo +" : "Read full story +"}
          </button>
          {activeSeries.yearTabs && (
            <div className="pt-2 flex flex-wrap gap-4 text-[12px] text-[#8A8A8A]">
              <button onClick={() => setSelectedYear("all")} className={selectedYear === "all" ? "text-[#EDEDED] border-b border-white/40 pb-0.5" : "hover:text-[#CCCCCC]"}>
                {lang === "es" ? "Todos los años" : "All years"}
              </button>
              {activeSeries.yearTabs.map((yr) => (
                <button key={yr} onClick={() => setSelectedYear(yr)} className={selectedYear === yr ? "text-[#EDEDED] border-b border-white/40 pb-0.5" : "hover:text-[#CCCCCC]"}>
                  {yr}
                </button>
              ))}
            </div>
          )}
        </header>

        <div className="space-y-14 pt-4">
          {photos.map((photo, index) => (
            <figure key={index} onClick={() => setLightboxIndex(index)} className="cursor-zoom-in flex flex-col items-center">
              <img
                src={photo.src}
                alt={`${activeSeries.title[lang]} — ${index + 1}`}
                className="max-w-full max-h-[82vh] w-auto h-auto object-contain"
              />
            </figure>
          ))}
        </div>

        <footer className="pt-10 border-t border-white/10 flex items-center justify-between text-[13px]">
          <button onClick={() => onNavigate("indice")} className="text-[#8A8A8A] hover:text-[#EDEDED] transition">
            {lang === "es" ? "Ver índice completo" : "View full index"}
          </button>
          <button
            onClick={() => {
              setSelectedYear("all");
              setExpandedText(false);
              onNextSeries();
            }}
            className="text-[#EDEDED] hover:opacity-75 transition"
          >
            {lang === "es" ? "Siguiente serie →" : "Next series →"}
          </button>
        </footer>

        {lightboxIndex !== null && (
          <div onClick={() => setLightboxIndex(null)} className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-10 cursor-zoom-out">
            <img src={photos[lightboxIndex].src} alt="" className="max-w-full max-h-full object-contain" />
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length);
              }}
              className="fixed left-5 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-2xl px-3 py-2"
            >
              ‹
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % photos.length);
              }}
              className="fixed right-5 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-2xl px-3 py-2"
            >
              ›
            </button>
          </div>
        )}
      </article>
    );
  }

  if (view === "bio") {
    return (
      <section className="max-w-4xl mx-auto px-6 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          <div className="md:col-span-4 bg-[#141414] border border-white/[0.06]">
            <img src="/images/igor-retrato.jpg" alt="Igor Natxitube" className="w-full h-auto object-cover" />
          </div>
          <div className="md:col-span-8 space-y-8 text-[15px] leading-relaxed font-light text-[#D8D8D8]">
            <div className="space-y-4">
              <h1 className="text-[20px] font-normal text-[#EDEDED]">Igor Natxitube</h1>
              {lang === "es" ? (
                <>
                  <p>
                    Descubrí el mundo de la fotografía a través de la montaña, el alpinismo y la escalada junto a mi
                    padre, uniendo la aventura con la naturaleza. Tras un viaje a India en 1995, despertó mi fascinación
                    por el ser humano, enfocando mi trayectoria hacia una «fotografía antropológica» centrada en el{" "}
                    <em>homo sapiens</em>.
                  </p>
                  <p>
                    Como viajero de largo recorrido y observador de rostros, utilizo la fotografía como herramienta para
                    contar historias y como filosofía de vida para transformar paisajes imaginarios en fotogramas reales.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    I discovered the world of photography through mountains, mountaineering, and rock climbing alongside
                    my father, uniting adventure with nature. Following a journey to India in 1995, a deep fascination
                    with human beings awakened, focusing my path on an “anthropological photography” centered on{" "}
                    <em>homo sapiens</em>.
                  </p>
                  <p>
                    As a long-haul traveler and observer of faces, I use photography as a tool to tell stories and as a
                    philosophy of life to transform imaginary landscapes into real frames.
                  </p>
                </>
              )}
            </div>
            <div className="pt-6 border-t border-white/10 space-y-2.5 text-[14px]">
              <h2 className="text-[12px] uppercase tracking-[0.18em] text-[#8A8A8A]">
                {lang === "es" ? "Contacto editorial y prensa" : "Editorial & Press Contact"}
              </h2>
              <p className="text-[#EDEDED]">Email: igornatxitube@gmail.com</p>
              <p className="text-[#EDEDED]">Instagram: @igornatxitube</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return null;
}
