"use client";

import React, { useEffect, useState } from "react";
import { ARCHIVE, BLOCK_INFO, SeriesItem } from "./archive";
import { ProyectosView } from "./proyectos-view";
import { Slideshow } from "./slideshow";
import { SubViews } from "./subviews";

export type Lang = "es" | "en";
export type View = "home" | "proyectos" | "portfolio" | "viajes" | "indice" | "bio" | "series";

const HERO_PHOTOS = Array.from({ length: 25 }, (_, i) => `/images/portada/${String(i + 1).padStart(2, "0")}.jpg`);

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("es");
  const [view, setView] = useState<View>("home");
  const [activeSeries, setActiveSeries] = useState<SeriesItem | null>(null);
  const [showContactModal, setShowContactModal] = useState(false);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash || hash === "home") {
        setView("home");
        setActiveSeries(null);
      } else if (hash.startsWith("series/")) {
        const id = hash.replace("series/", "");
        const found = ARCHIVE.find((s) => s.id === id);
        if (found) {
          setActiveSeries(found);
          setView("series");
        }
      } else if (hash === "proyectos" || hash.startsWith("proyectos/")) {
        setActiveSeries(null);
        setView("proyectos");
      } else if (["portfolio", "viajes", "indice", "bio"].includes(hash)) {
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

  const visibleItems = ARCHIVE.filter((item) => item.block === view);

  return (
    <div className="min-h-screen bg-[#0E0E0E] text-[#EDEDED] flex flex-col">
      <header className="sticky top-0 z-40 bg-[#0E0E0E]/90 backdrop-blur-sm border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between text-[13px] tracking-wide">
          <button onClick={() => navigate("home")} className="uppercase tracking-[0.22em] text-[#EDEDED] hover:opacity-75 transition font-normal">
            IGOR NATXITUBE
          </button>

          <nav className="flex items-center gap-4 md:gap-6 text-[#8A8A8A]">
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

            <div className="pl-3 border-l border-white/10 flex items-center gap-4">
              <button onClick={() => setShowContactModal(true)} className="text-[#EDEDED] hover:opacity-75 transition text-[12px] tracking-wider">
                {lang === "es" ? "Contacto" : "Contact"}
              </button>
              <div className="flex items-center gap-1.5 text-[11px] tracking-widest">
                <button onClick={() => setLang("es")} className={lang === "es" ? "text-[#EDEDED] font-medium" : "text-[#666666]"}>ES</button>
                <span className="text-[#444444]">|</span>
                <button onClick={() => setLang("en")} className={lang === "en" ? "text-[#EDEDED] font-medium" : "text-[#666666]"}>EN</button>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {view === "home" && (
          <section className="max-w-5xl mx-auto px-6 py-12 md:py-16 flex flex-col items-center justify-center min-h-[calc(100vh-7rem)]">
            <div className="w-full max-w-4xl">
              <Slideshow images={HERO_PHOTOS} alt="Igor Natxitube" aspectClass="max-h-[72vh]" intervalMs={4500} />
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

        {(view === "portfolio" || view === "viajes") && (
          <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
            <header className="max-w-2xl mb-12 space-y-3">
              <h1 className="text-[20px] font-normal tracking-wide text-[#EDEDED]">{BLOCK_INFO[view].title[lang]}</h1>
              <p className="text-[14px] leading-relaxed text-[#8A8A8A]">{BLOCK_INFO[view].description[lang]}</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
              {visibleItems.map((item) => (
                <article key={item.id} onClick={() => openSeries(item)} className="group cursor-pointer space-y-3.5">
                  <div className="relative bg-[#141414] overflow-hidden border border-white/[0.05]">
                    <img src={item.cover} alt={item.title[lang]} className="w-full h-auto aspect-[3/2] object-cover group-hover:scale-[1.02] transition duration-500" />
                    <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col items-center justify-center p-6 text-center">
                      <span className="text-[13px] uppercase tracking-[0.2em] text-white font-normal">{item.title[lang]}</span>
                      <span className="mt-2 text-[11px] tracking-widest text-white/75 border-b border-white/40 pb-0.5">
                        {lang === "es" ? "Ver galería →" : "View gallery →"}
                      </span>
                    </div>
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

      {showContactModal && (
        <div onClick={() => setShowContactModal(false)} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-6">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md bg-[#141414] border border-white/15 p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="text-[14px] uppercase tracking-[0.18em] text-[#EDEDED]">
                {lang === "es" ? "Contacto · Igor Natxitube" : "Contact · Igor Natxitube"}
              </h2>
              <button onClick={() => setShowContactModal(false)} className="text-[#8A8A8A] hover:text-white text-lg">✕</button>
            </div>
            <div className="space-y-3 text-[14px] text-[#D8D8D8]">
              <p><span className="text-[#8A8A8A]">Email: </span>igornatxitube@gmail.com</p>
              <p><span className="text-[#8A8A8A]">Instagram: </span>@igornatxitube</p>
              <p><span className="text-[#8A8A8A]">{lang === "es" ? "Teléfono: " : "Phone: "}</span>+34 625 254 303</p>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t border-white/[0.06] py-6 px-6 text-[12px] text-[#666666]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Igor Natxitube</span>

          <span>Instagram · @igornatxitube</span>
        </div>
      </footer>
    </div>
  );
}
