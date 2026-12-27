"use client";

import React, { useState } from "react";
import { ARCHIVE, BLOCK_INFO, SeriesItem } from "./archive";
import { ProyectosView } from "./proyectos-view";
import { SubViews } from "./subviews";

export type Lang = "es" | "en";
export type View = "home" | "proyectos" | "portfolio" | "viajes" | "indice" | "bio" | "series";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("es");
  const [view, setView] = useState<View>("home");
  const [activeSeries, setActiveSeries] = useState<SeriesItem | null>(null);

  const openSeries = (item: SeriesItem) => {
    setActiveSeries(item);
    setView("series");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigate = (nextView: View) => {
    setActiveSeries(null);
    setView(nextView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const nextSeries = () => {
    if (!activeSeries) return;
    const idx = ARCHIVE.findIndex((s) => s.id === activeSeries.id);
    openSeries(ARCHIVE[(idx + 1) % ARCHIVE.length]);
  };

  const visibleItems = ARCHIVE.filter((item) => item.block === view);

  return (
    <div className="min-h-screen bg-[#0E0E0E] text-[#EDEDED] flex flex-col">
      <header className="sticky top-0 z-40 bg-[#0E0E0E]/90 backdrop-blur-sm border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between text-[13px] tracking-wide">
          <button onClick={() => navigate("home")} className="uppercase tracking-[0.22em] text-[#EDEDED] hover:opacity-75 transition font-normal">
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
              <button onClick={() => setLang("es")} className={lang === "es" ? "text-[#EDEDED] font-medium" : "text-[#666666]"}>ES</button>
              <span className="text-[#444444]">|</span>
              <button onClick={() => setLang("en")} className={lang === "en" ? "text-[#EDEDED] font-medium" : "text-[#666666]"}>EN</button>
            </div>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {view === "home" && (
          <section className="max-w-5xl mx-auto px-6 py-14 md:py-20 flex flex-col items-center justify-center min-h-[calc(100vh-7rem)]">
            <div className="w-full max-w-3xl bg-[#141414] border border-white/[0.06] overflow-hidden">
              <img src="/images/portada.jpg" alt="Igor Natxitube" className="w-full h-auto max-h-[68vh] object-contain mx-auto block" />
            </div>
            <div className="mt-8 text-center space-y-2">
              <p className="text-[13px] tracking-[0.2em] uppercase text-[#EDEDED]">Igor Natxitube</p>
              <p className="text-[13px] text-[#8A8A8A]">
                {lang === "es" ? "Fotografía documental, antropológica y de montaña" : "Documentary, anthropological & mountain photography"}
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

        {view === "proyectos" && <ProyectosView lang={lang} onOpenSeries={openSeries} />}

        {(view === "portfolio" || view === "viajes") && (
          <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
            <header className="max-w-2xl mb-12 space-y-3">
              <h1 className="text-[20px] font-normal tracking-wide text-[#EDEDED]">{BLOCK_INFO[view].title[lang]}</h1>
              <p className="text-[14px] leading-relaxed text-[#8A8A8A]">{BLOCK_INFO[view].description[lang]}</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
              {visibleItems.map((item) => (
                <article key={item.id} onClick={() => openSeries(item)} className="group cursor-pointer space-y-3.5">
                  <div className="bg-[#141414] overflow-hidden border border-white/[0.05]">
                    <img src={item.cover} alt={item.title[lang]} className="w-full h-auto aspect-[3/2] object-cover group-hover:scale-[1.015] transition duration-500" />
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

        <SubViews view={view} lang={lang} activeSeries={activeSeries} onOpenSeries={openSeries} onNavigate={navigate} onNextSeries={nextSeries} />
      </main>

      <footer className="border-t border-white/[0.06] py-6 px-6 text-[12px] text-[#666666]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Igor Natxitube</span>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#AAAAAA] transition">
            Instagram · @igornatxitube
          </a>
        </div>
      </footer>
    </div>
  );
}
