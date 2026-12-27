"use client";

import React, { useEffect, useState } from "react";
import { ARCHIVE, BLOCK_INFO, SeriesItem } from "./archive";
import { BRANCH_TEXTS } from "./branch-texts";
import { Lang } from "./page";

export function ProyectosView({ lang, onOpenSeries }: { lang: Lang; onOpenSeries: (s: SeriesItem) => void }) {
  const [branch, setBranch] = useState<string | null>(null);
  const [subBranch, setSubBranch] = useState<string | null>(null);
  const [kumbhOpen, setKumbhOpen] = useState(false);

  useEffect(() => {
    const syncProyectosHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash.startsWith("proyectos")) return;
      const parts = hash.split("/");
      setBranch(parts[1] || null);
      setSubBranch(parts[2] || null);
      setKumbhOpen(parts[3] === "kumbh-mela");
    };

    syncProyectosHash();
    window.addEventListener("hashchange", syncProyectosHash);
    return () => window.removeEventListener("hashchange", syncProyectosHash);
  }, []);

  const goPath = (nextBranch: string | null, nextSub: string | null = null, nextKumbh = false) => {
    setBranch(nextBranch);
    setSubBranch(nextSub);
    setKumbhOpen(nextKumbh);
    const segments = ["proyectos", nextBranch, nextSub, nextKumbh ? "kumbh-mela" : null].filter(Boolean);
    window.location.hash = segments.join("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const Wip = () => (
    <span className="text-[10px] uppercase tracking-[0.14em] text-[#A8A8A8] border border-white/15 px-1.5 py-0.5">
      Work in progress
    </span>
  );

  const renderCard = (item: SeriesItem) => (
    <article key={item.id} onClick={() => onOpenSeries(item)} className="group cursor-pointer space-y-3.5">
      <div className="bg-[#141414] overflow-hidden border border-white/[0.05]">
        <img
          src={item.cover}
          alt={item.title[lang]}
          className="w-full h-auto aspect-[3/2] object-cover group-hover:scale-[1.015] transition duration-500"
        />
      </div>
      <div className="space-y-1">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-[15px] font-normal text-[#EDEDED] group-hover:opacity-75 transition">{item.title[lang]}</h3>
          {item.years && <span className="text-[12px] text-[#6E6E6E] shrink-0">{item.years}</span>}
        </div>
        <p className="text-[13px] text-[#8A8A8A]">{item.location[lang]}</p>
      </div>
    </article>
  );

  const mainBranches = [
    { id: "migraciones", text: BRANCH_TEXTS.migraciones, cover: "/images/proyectos/PORTADA_MR.jpg" },
    { id: "vidas-de-sal", text: BRANCH_TEXTS.vidasDeSal, cover: "/images/proyectos/PORTADA_VIDAS_D_SAL.jpg" },
    { id: "potosi", text: BRANCH_TEXTS.potosi, cover: "/images/proyectos/PORTADA_POTOSI.jpg" },
    { id: "pachamama", text: BRANCH_TEXTS.pachamama, cover: "/images/proyectos/PORTADA_PACHAMAMA.jpg" },
  ];

  if (!branch) {
    return (
      <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
        <header className="max-w-2xl mb-12 space-y-3">
          <h1 className="text-[20px] font-normal tracking-wide text-[#EDEDED]">{BLOCK_INFO.proyectos.title[lang]}</h1>
          <p className="text-[14px] leading-relaxed text-[#8A8A8A]">{BLOCK_INFO.proyectos.description[lang]}</p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {mainBranches.map((b) => (
            <article key={b.id} onClick={() => goPath(b.id)} className="group cursor-pointer space-y-3.5">
              <div className="bg-[#141414] overflow-hidden border border-white/[0.05]">
                <img src={b.cover} alt={b.text.title[lang]} className="w-full h-auto aspect-[3/2] object-cover group-hover:scale-[1.015] transition duration-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[16px] font-normal text-[#EDEDED] group-hover:opacity-75 transition">{b.text.title[lang]}</h2>
                  <Wip />
                </div>
                <p className="text-[13px] leading-relaxed text-[#8A8A8A] line-clamp-2">{b.text.description[lang]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (branch === "migraciones" && !subBranch) {
    const subs = [
      { id: "hinduismo", text: BRANCH_TEXTS.hinduismo, cover: "/images/proyectos/kumbh-mela-2019/01.jpg" },
      { id: "cristianismo", text: BRANCH_TEXTS.cristianismo, cover: "/images/proyectos/qoyllur-riti/01.jpg" },
    ];
    return (
      <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
        <header className="max-w-2xl mb-12 space-y-3">
          <button onClick={() => goPath(null)} className="text-[12px] text-[#8A8A8A] hover:text-[#EDEDED] transition">
            ← {BLOCK_INFO.proyectos.title[lang]}
          </button>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[20px] font-normal text-[#EDEDED]">{BRANCH_TEXTS.migraciones.title[lang]}</h1>
            <Wip />
          </div>
          <p className="text-[14px] leading-relaxed text-[#8A8A8A]">{BRANCH_TEXTS.migraciones.description[lang]}</p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {subs.map((sub) => (
            <article key={sub.id} onClick={() => goPath("migraciones", sub.id)} className="group cursor-pointer space-y-3.5">
              <div className="bg-[#141414] overflow-hidden border border-white/[0.05]">
                <img src={sub.cover} alt={sub.text.title[lang]} className="w-full h-auto aspect-[3/2] object-cover group-hover:scale-[1.015] transition duration-500" />
              </div>
              <div className="space-y-1">
                <h2 className="text-[16px] font-normal text-[#EDEDED] group-hover:opacity-75 transition">{sub.text.title[lang]}</h2>
                <p className="text-[13px] leading-relaxed text-[#8A8A8A]">{sub.text.description[lang]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (branch === "migraciones" && subBranch === "hinduismo") {
    const items = kumbhOpen
      ? ARCHIVE.filter((s) => s.group === "kumbh-mela")
      : ARCHIVE.filter((s) => s.subBranch === "hinduismo" && !s.group);

    return (
      <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
        <header className="max-w-2xl mb-12 space-y-3">
          <button
            onClick={() => (kumbhOpen ? goPath("migraciones", "hinduismo", false) : goPath("migraciones"))}
            className="text-[12px] text-[#8A8A8A] hover:text-[#EDEDED] transition"
          >
            ← {kumbhOpen ? BRANCH_TEXTS.hinduismo.title[lang] : BRANCH_TEXTS.migraciones.title[lang]}
          </button>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[20px] font-normal text-[#EDEDED]">
              {kumbhOpen ? BRANCH_TEXTS.kumbhMela.title[lang] : BRANCH_TEXTS.hinduismo.title[lang]}
            </h1>
            <Wip />
          </div>
          <p className="text-[14px] leading-relaxed text-[#8A8A8A]">
            {kumbhOpen ? BRANCH_TEXTS.kumbhMela.description[lang] : BRANCH_TEXTS.hinduismo.description[lang]}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {!kumbhOpen && (
            <article onClick={() => goPath("migraciones", "hinduismo", true)} className="group cursor-pointer space-y-3.5">
              <div className="bg-[#141414] overflow-hidden border border-white/[0.05]">
                <img src="/images/proyectos/kumbh-mela-2019/01.jpg" alt="Kumbh Mela" className="w-full h-auto aspect-[3/2] object-cover group-hover:scale-[1.015] transition duration-500" />
              </div>
              <div className="space-y-1">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[15px] font-normal text-[#EDEDED] group-hover:opacity-75 transition">{BRANCH_TEXTS.kumbhMela.title[lang]}</h3>
                  <span className="text-[12px] text-[#6E6E6E]">2010 – 2019 (4)</span>
                </div>
                <p className="text-[13px] text-[#8A8A8A]">Haridwar · Nashik · Ujjain · Prayagraj</p>
              </div>
            </article>
          )}
          {items.map(renderCard)}
        </div>
      </section>
    );
  }

  const activeText =
    subBranch === "cristianismo"
      ? BRANCH_TEXTS.cristianismo
      : branch === "vidas-de-sal"
      ? BRANCH_TEXTS.vidasDeSal
      : branch === "potosi"
      ? BRANCH_TEXTS.potosi
      : BRANCH_TEXTS.pachamama;

  const seriesList =
    subBranch === "cristianismo"
      ? ARCHIVE.filter((s) => s.subBranch === "cristianismo")
      : ARCHIVE.filter((s) => s.branch === branch);

  return (
    <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
      <header className="max-w-2xl mb-12 space-y-3">
        <button
          onClick={() => (subBranch ? goPath("migraciones") : goPath(null))}
          className="text-[12px] text-[#8A8A8A] hover:text-[#EDEDED] transition"
        >
          ← {subBranch ? BRANCH_TEXTS.migraciones.title[lang] : BLOCK_INFO.proyectos.title[lang]}
        </button>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-[20px] font-normal text-[#EDEDED]">{activeText.title[lang]}</h1>
          <Wip />
        </div>
        <p className="text-[14px] leading-relaxed text-[#8A8A8A]">{activeText.description[lang]}</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">{seriesList.map(renderCard)}</div>
    </section>
  );
}
