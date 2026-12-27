"use client";

import React, { useState } from "react";
import { ARCHIVE, BLOCK_INFO, SeriesItem } from "./archive";
import { BioView } from "./bio";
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

  const renderSeriesRow = (s: SeriesItem) => (
    <li key={s.id}>
      <button
        onClick={() => {
          setSelectedYear("all");
          setExpandedText(false);
          onOpenSeries(s);
        }}
        className="w-full py-3 flex items-baseline justify-between gap-4 text-left hover:bg-white/[0.03] transition px-1.5"
      >
        <span className="text-[14px] text-[#EDEDED]">{s.title[lang]}</span>
        <span className="text-[12px] text-[#8A8A8A] shrink-0">
          {s.location[lang]}
          {s.years ? ` · ${s.years}` : ""}
        </span>
      </button>
    </li>
  );

  if (view === "indice") {
    const hinduismo = ARCHIVE.filter((s) => s.block === "proyectos" && s.subCategory === "hinduismo");
    const cristianismo = ARCHIVE.filter((s) => s.block === "proyectos" && s.subCategory === "cristianismo");
    const otrosProyectos = ARCHIVE.filter((s) => s.block === "proyectos" && !s.subCategory);

    return (
      <section className="max-w-4xl mx-auto px-6 py-14 md:py-20 space-y-16">
        <header className="space-y-2 border-b border-white/10 pb-6">
          <h1 className="text-[20px] font-normal tracking-wide">{lang === "es" ? "Índice de obra" : "Index of Works"}</h1>
          <p className="text-[14px] text-[#8A8A8A]">
            {lang === "es"
              ? "Mapa completo del archivo organizado por bloques, ramas temáticas y años. Pulsa cualquier serie para abrirla."
              : "Complete archive map organized by sections, thematic branches, and years. Click any series to open."}
          </p>
        </header>

        <div className="space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-[17px] font-normal text-[#EDEDED]">{BLOCK_INFO.proyectos.title[lang]}</h2>
            <p className="text-[13px] text-[#8A8A8A]">{BLOCK_INFO.proyectos.description[lang]}</p>
          </div>

          <div className="pl-4 md:pl-6 border-l border-white/15 space-y-6">
            <div className="space-y-1">
              <h3 className="text-[14px] uppercase tracking-[0.14em] text-[#CCCCCC]">
                {lang === "es" ? "Migraciones religiosas" : "Religious Migrations"}
              </h3>
              <p className="text-[12px] text-[#777777]">
                {lang === "es"
                  ? "Investigación documental sobre peregrinaciones, fe y desplazamiento humano."
                  : "Documentary research on pilgrimages, faith, and human displacement."}
              </p>
            </div>

            <div className="pl-4 md:pl-6 border-l border-white/10 space-y-2.5">
              <h4 className="text-[13px] font-normal text-[#A8A8A8]">
                {lang === "es" ? "Hinduismo" : "Hinduism"}
              </h4>
              <ul className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
                {hinduismo.map(renderSeriesRow)}
              </ul>
            </div>

            <div className="pl-4 md:pl-6 border-l border-white/10 space-y-2.5">
              <h4 className="text-[13px] font-normal text-[#A8A8A8]">
                {lang === "es" ? "Cristianismo" : "Christianity"}
              </h4>
              <ul className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
                {cristianismo.map(renderSeriesRow)}
              </ul>
            </div>
          </div>

          {otrosProyectos.length > 0 && (
            <div className="pl-4 md:pl-6 border-l border-white/15 space-y-2.5 pt-2">
              <h3 className="text-[14px] uppercase tracking-[0.14em] text-[#CCCCCC]">
                {lang === "es" ? "Otros proyectos documentales" : "Other Documentary Projects"}
              </h3>
              <ul className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
                {otrosProyectos.map(renderSeriesRow)}
              </ul>
            </div>
          )}
        </div>

        {(["portfolio", "viajes"] as const).map((blockKey) => (
          <div key={blockKey} className="space-y-5">
            <div className="space-y-1.5">
              <h2 className="text-[17px] font-normal text-[#EDEDED]">{BLOCK_INFO[blockKey].title[lang]}</h2>
              <p className="text-[13px] text-[#8A8A8A]">{BLOCK_INFO[blockKey].description[lang]}</p>
            </div>
            <div className="pl-4 md:pl-6 border-l border-white/15">
              <ul className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
                {ARCHIVE.filter((s) => s.block === blockKey).map(renderSeriesRow)}
              </ul>
            </div>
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
    return <BioView lang={lang} />;
  }

  return null;
}
