"use client";

import React, { useEffect, useState } from "react";
import { ARCHIVE, BLOCK_INFO, SeriesItem } from "./archive";
import { Header } from "./header";
import { ProyectosView } from "./proyectos-view";
import { SeriesCard } from "./series-card";
import { Slideshow } from "./slideshow";
import { SubViews } from "./subviews";
import { ViajesView } from "./viajes-view";

export type Lang = "es" | "en";
export type View = "home" | "proyectos" | "portfolio" | "viajes" | "indice" | "bio" | "series";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("es");
  const [view, setView] = useState<View>("home");
  const [activeSeries, setActiveSeries] = useState<SeriesItem | null>(null);
  const [heroPhotos, setHeroPhotos] = useState<string[]>(["/images/portada/01.jpg"]);

  useEffect(() => {
    fetch("/api/photos?folder=portada")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.photos) && data.photos.length > 0) setHeroPhotos(data.photos);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash || hash === "home") {
        setView("home");
        setActiveSeries(null);
      } else if (hash.startsWith("series/")) {
        const found = ARCHIVE.find((s) => s.id === hash.replace("series/", ""));
        if (found) {
          setActiveSeries(found);
          setView("series");
        }
      } else if (hash === "proyectos" || hash.startsWith("proyectos/")) {
        setActiveSeries(null);
        setView("proyectos");
      } else if (hash === "viajes" || hash.startsWith("viajes/")) {
        setActiveSeries(null);
        setView("viajes");
      } else if (["portfolio", "indice", "bio"].includes(hash)) {
        setActiveSeries(null);
        setView(hash as View);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const openSeries = (item: SeriesItem) => {
    setActiveSeries(item);
    setView("series");
    window.location.hash = `series/${item.id}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigate = (nextView: View) => {
    setActiveSeries(null);
    setView(nextView);
    window.location.hash = nextView === "home" ? "" : nextView;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const nextSeries = () => {
    if (!activeSeries) return;
    const idx = ARCHIVE.findIndex((s) => s.id === activeSeries.id);
    openSeries(ARCHIVE[(idx + 1) % ARCHIVE.length]);
  };

  const portfolioItems = ARCHIVE.filter((item) => item.block === "portfolio");

  return (
    <div className="min-h-screen bg-[#0E0E0E] text-[#EDEDED] flex flex-col">
      <Header lang={lang} view={view} onLang={setLang} onNavigate={navigate} />

      <main className="flex-1">
        {view === "home" && (
          <section className="max-w-5xl mx-auto px-6 py-12 md:py-16 flex flex-col items-center justify-center min-h-[calc(100vh-7rem)]">
            <div className="w-full max-w-4xl">
              <Slideshow images={heroPhotos} alt="Igor Natxitube" aspectClass="h-[62vh] md:h-[72vh]" intervalMs={4500} />
            </div>
            <div className="mt-7 text-center space-y-2">
              <p className="text-[13px] text-[#8A8A8A]">
                {lang === "es" ? "Fotografía documental, antropológica y de montaña" : "Documentary, anthropological & mountain photography"}
              </p>
              <div className="pt-2 flex items-center justify-center gap-6">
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
        {view === "viajes" && <ViajesView lang={lang} onOpenSeries={openSeries} />}

        {view === "portfolio" && (
          <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
            <header className="max-w-2xl mb-12 space-y-3">
              <h1 className="text-[20px] font-normal tracking-wide text-[#EDEDED]">{BLOCK_INFO.portfolio.title[lang]}</h1>
              <p className="text-[14px] leading-relaxed text-[#8A8A8A]">{BLOCK_INFO.portfolio.description[lang]}</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
              {portfolioItems.map((item) => (
                <SeriesCard key={item.id} item={item} lang={lang} onClick={() => openSeries(item)} />
              ))}
            </div>
          </section>
        )}

        <SubViews view={view} lang={lang} activeSeries={activeSeries} onOpenSeries={openSeries} onNavigate={navigate} onNextSeries={nextSeries} />
      </main>

      <div className="border-t border-white/[0.06] py-6 px-6 text-[12px] text-[#666666]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Igor Natxitube</span>
          <span>Instagram · @igornatxitube</span>
        </div>
      </div>
    </div>
  );
}
