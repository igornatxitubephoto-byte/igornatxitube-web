"use client";

import React, { useState } from "react";
import { Lang, View } from "./page";

export function Header({
  lang,
  view,
  onLang,
  onNavigate,
}: {
  lang: Lang;
  view: View;
  onLang: (l: Lang) => void;
  onNavigate: (v: View) => void;
}) {
  const [showContact, setShowContact] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#0E0E0E]/90 backdrop-blur-sm border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between text-[13px] tracking-wide">
          <button onClick={() => onNavigate("home")} className="uppercase tracking-[0.22em] text-[#EDEDED] hover:opacity-75 transition font-normal">
            IGOR NATXITUBE
          </button>

          <nav className="flex items-center gap-4 md:gap-6 text-[#8A8A8A]">
            <button onClick={() => onNavigate("proyectos")} className={`hover:text-[#EDEDED] transition ${view === "proyectos" ? "text-[#EDEDED]" : ""}`}>
              {lang === "es" ? "Proyectos" : "Projects"}
            </button>
            <button onClick={() => onNavigate("portfolio")} className={`hover:text-[#EDEDED] transition ${view === "portfolio" ? "text-[#EDEDED]" : ""}`}>
              Portfolio
            </button>
            <button onClick={() => onNavigate("viajes")} className={`hover:text-[#EDEDED] transition ${view === "viajes" ? "text-[#EDEDED]" : ""}`}>
              {lang === "es" ? "Viajes" : "Journeys"}
            </button>
            <button onClick={() => onNavigate("indice")} className={`hover:text-[#EDEDED] transition ${view === "indice" ? "text-[#EDEDED]" : ""}`}>
              {lang === "es" ? "Índice" : "Index"}
            </button>
            <button onClick={() => onNavigate("bio")} className={`hover:text-[#EDEDED] transition ${view === "bio" ? "text-[#EDEDED]" : ""}`}>
              Bio
            </button>

            <div className="pl-3 border-l border-white/10 flex items-center gap-4">
              <button onClick={() => setShowContact(true)} className="text-[#EDEDED] hover:opacity-75 transition text-[12px] tracking-wider">
                {lang === "es" ? "Contacto" : "Contact"}
              </button>
              <div className="flex items-center gap-1.5 text-[11px] tracking-widest">
                <button onClick={() => onLang("es")} className={lang === "es" ? "text-[#EDEDED] font-medium" : "text-[#666666]"}>ES</button>
                <span className="text-[#444444]">|</span>
                <button onClick={() => onLang("en")} className={lang === "en" ? "text-[#EDEDED] font-medium" : "text-[#666666]"}>EN</button>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {showContact && (
        <div onClick={() => setShowContact(false)} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-6">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md bg-[#141414] border border-white/15 p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="text-[14px] uppercase tracking-[0.18em] text-[#EDEDED]">
                {lang === "es" ? "Contacto · Igor Natxitube" : "Contact · Igor Natxitube"}
              </h2>
              <button onClick={() => setShowContact(false)} className="text-[#8A8A8A] hover:text-white text-lg">✕</button>
            </div>
            <div className="space-y-3 text-[14px] text-[#D8D8D8]">
              <p><span className="text-[#8A8A8A]">Email: </span>igornatxitube@gmail.com</p>
              <p><span className="text-[#8A8A8A]">Instagram: </span>@igornatxitube</p>
              <p><span className="text-[#8A8A8A]">{lang === "es" ? "Teléfono: " : "Phone: "}</span>+34 625 254 303</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
