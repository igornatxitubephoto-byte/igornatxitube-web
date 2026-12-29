"use client";

import React from "react";
import { ARCHIVE, BLOCK_INFO, SeriesItem } from "./archive";
import { BRANCH_TEXTS } from "./branch-texts";
import { Lang } from "./page";

export function IndiceView({ lang, onOpenSeries }: { lang: Lang; onOpenSeries: (s: SeriesItem) => void }) {
  const goToHash = (hash: string) => {
    window.location.hash = hash;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderRow = (s: SeriesItem) => (
    <li key={s.id}>
      <button onClick={() => onOpenSeries(s)} className="w-full py-3 flex items-baseline justify-between gap-4 text-left hover:bg-white/[0.03] transition px-1.5">
        <span className="text-[14px] text-[#EDEDED]">{s.title[lang]}</span>
        <span className="text-[12px] text-[#8A8A8A] shrink-0">
          {s.location[lang]}
          {s.years ? ` · ${s.years}` : ""}
        </span>
      </button>
    </li>
  );

  const WipBadge = () => (
    <span className="text-[10px] uppercase tracking-[0.14em] text-[#A8A8A8] border border-white/15 px-1.5 py-0.5">Work in progress</span>
  );

  const renderSubGroup = (title: string, hash: string, items: SeriesItem[]) => (
    <div className="space-y-2 pt-2">
      <button onClick={() => goToHash(hash)} className="text-[14px] font-normal text-[#D4D4D4] hover:text-white transition text-left">
        {title} →
      </button>
      <div className="pl-4 md:pl-6 border-l border-white/10">
        <ul className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">{items.map(renderRow)}</ul>
      </div>
    </div>
  );

  const branches = [
    { key: "vidas-de-sal" as const, text: BRANCH_TEXTS.vidasDeSal },
    { key: "potosi" as const, text: BRANCH_TEXTS.potosi },
    { key: "pachamama" as const, text: BRANCH_TEXTS.pachamama },
  ];

  const standalonePortfolio = ARCHIVE.filter((s) => s.block === "portfolio" && !s.id.startsWith("kawah-ijen-") && !s.id.startsWith("mani-rimdu-"));
  const standaloneViajes = ARCHIVE.filter((s) => s.block === "viajes" && !s.id.startsWith("valle-incas-") && !s.id.startsWith("nepal-trekking-"));

  return (
    <section className="max-w-4xl mx-auto px-6 py-14 md:py-20 space-y-16">
      <header className="space-y-2 border-b border-white/10 pb-6">
        <h1 className="text-[20px] font-normal tracking-wide">{lang === "es" ? "Índice de obra" : "Index of Works"}</h1>
        <p className="text-[14px] text-[#8A8A8A]">
          {lang === "es" ? "Pulsa cualquier rama o galería final para abrirla directamente." : "Click any branch or final gallery to open it directly."}
        </p>
      </header>

      <div className="space-y-12">
        <div className="space-y-1.5">
          <button onClick={() => goToHash("proyectos")} className="text-[17px] font-normal text-[#EDEDED] hover:opacity-75 transition text-left">
            {BLOCK_INFO.proyectos.title[lang]} →
          </button>
          <p className="text-[13px] text-[#8A8A8A]">{BLOCK_INFO.proyectos.description[lang]}</p>
        </div>

        <div className="pl-4 md:pl-6 border-l border-white/15 space-y-7">
          <div className="space-y-2 max-w-[65ch]">
            <div className="flex flex-wrap items-center gap-2.5">
              <button onClick={() => goToHash("proyectos/migraciones")} className="text-[14px] uppercase tracking-[0.14em] text-[#CCCCCC] hover:text-white transition text-left">
                {BRANCH_TEXTS.migraciones.title[lang]} →
              </button>
              <WipBadge />
            </div>
            <p className="text-[13px] leading-relaxed text-[#8A8A8A]">{BRANCH_TEXTS.migraciones.description[lang]}</p>
          </div>

          <div className="pl-4 md:pl-6 border-l border-white/10 space-y-5">
            <div className="space-y-1.5 max-w-[62ch]">
              <button onClick={() => goToHash("proyectos/migraciones/hinduismo")} className="text-[14px] font-normal text-[#D4D4D4] hover:text-white transition text-left">
                {BRANCH_TEXTS.hinduismo.title[lang]} →
              </button>
              <p className="text-[13px] leading-relaxed text-[#7E7E7E]">{BRANCH_TEXTS.hinduismo.description[lang]}</p>
            </div>
            <div className="pl-4 md:pl-6 border-l border-white/10 space-y-3">
              <div className="space-y-1 max-w-[60ch]">
                <button onClick={() => goToHash("proyectos/migraciones/hinduismo/kumbh-mela")} className="text-[13px] font-normal text-[#BDBDBD] hover:text-white transition text-left">
                  {BRANCH_TEXTS.kumbhMela.title[lang]} →
                </button>
                <p className="text-[12px] leading-relaxed text-[#777777]">{BRANCH_TEXTS.kumbhMela.description[lang]}</p>
              </div>
              <ul className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
                {ARCHIVE.filter((s) => s.group === "kumbh-mela").map(renderRow)}
              </ul>
            </div>
            <ul className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
              {ARCHIVE.filter((s) => s.subBranch === "hinduismo" && !s.group).map(renderRow)}
            </ul>
          </div>

          <div className="pl-4 md:pl-6 border-l border-white/10 space-y-3">
            <div className="space-y-1.5 max-w-[62ch]">
              <button onClick={() => goToHash("proyectos/migraciones/cristianismo")} className="text-[14px] font-normal text-[#D4D4D4] hover:text-white transition text-left">
                {BRANCH_TEXTS.cristianismo.title[lang]} →
              </button>
              <p className="text-[13px] leading-relaxed text-[#7E7E7E]">{BRANCH_TEXTS.cristianismo.description[lang]}</p>
            </div>
            <ul className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
              {ARCHIVE.filter((s) => s.subBranch === "cristianismo").map(renderRow)}
            </ul>
          </div>
        </div>

        {branches.map((b) => (
          <div key={b.key} className="pl-4 md:pl-6 border-l border-white/15 space-y-4">
            <div className="space-y-2 max-w-[65ch]">
              <div className="flex flex-wrap items-center gap-2.5">
                <button onClick={() => goToHash(`proyectos/${b.key}`)} className="text-[14px] uppercase tracking-[0.14em] text-[#CCCCCC] hover:text-white transition text-left">
                  {b.text.title[lang]} →
                </button>
                <WipBadge />
              </div>
              <p className="text-[13px] leading-relaxed text-[#8A8A8A]">{b.text.description[lang]}</p>
            </div>
            <ul className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
              {ARCHIVE.filter((s) => s.branch === b.key).map(renderRow)}
            </ul>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <div className="space-y-1.5">
          <button onClick={() => goToHash("portfolio")} className="text-[17px] font-normal text-[#EDEDED] hover:opacity-75 transition text-left">
            {BLOCK_INFO.portfolio.title[lang]} →
          </button>
          <p className="text-[13px] text-[#8A8A8A]">{BLOCK_INFO.portfolio.description[lang]}</p>
        </div>
        <div className="pl-4 md:pl-6 border-l border-white/15 space-y-6">
          {renderSubGroup(
            lang === "es" ? "Esclavos del Kawah Ijen · Java - Indonesia" : "Slaves of Kawah Ijen · Java - Indonesia",
            "portfolio/esclavos_kawahijen",
            ARCHIVE.filter((s) => s.id.startsWith("kawah-ijen-"))
          )}
          {renderSubGroup(
            lang === "es" ? "Mani Rimdu en el Valle de Khumbu - Nepal" : "Mani Rimdu in the Khumbu Valley - Nepal",
            "portfolio/mani_rimdu",
            ARCHIVE.filter((s) => s.id.startsWith("mani-rimdu-"))
          )}
          <ul className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">{standalonePortfolio.map(renderRow)}</ul>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-1.5">
          <button onClick={() => goToHash("viajes")} className="text-[17px] font-normal text-[#EDEDED] hover:opacity-75 transition text-left">
            {BLOCK_INFO.viajes.title[lang]} →
          </button>
          <p className="text-[13px] text-[#8A8A8A]">{BLOCK_INFO.viajes.description[lang]}</p>
        </div>
        <div className="pl-4 md:pl-6 border-l border-white/15 space-y-6">
          {renderSubGroup(
            lang === "es" ? "Valle Sagrado de los Incas - Perú" : "Sacred Valley of the Incas - Peru",
            "viajes/valle_incas",
            ARCHIVE.filter((s) => s.id.startsWith("valle-incas-"))
          )}
          {renderSubGroup(
            lang === "es" ? "Rutas Trekking en Nepal" : "Trekking Routes in Nepal",
            "viajes/nepal_trekking",
            ARCHIVE.filter((s) => s.id.startsWith("nepal-trekking-"))
          )}
          <ul className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">{standaloneViajes.map(renderRow)}</ul>
        </div>
      </div>
    </section>
  );
}
