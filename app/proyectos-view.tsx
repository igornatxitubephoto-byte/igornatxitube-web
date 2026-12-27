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

  const FolderCard = ({
    cover,
    title,
    subtitle,
    wip = false,
    badge,
    onClick,
  }: {
    cover: string;
    title: string;
    subtitle: string;
    wip?: boolean;
    badge?: string;
    onClick: () => void;
  }) => (
    <article onClick={onClick} className="group cursor-pointer space-y-3.5">
      <div className="relative bg-[#141414] overflow-hidden border border-white/[0.05]">
        <img
          src={cover}
          alt={title}
          className="w-full h-auto aspect-[3/2] object-cover group-hover:scale-[1.02] transition duration-500"
        />
        <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col items-center justify-center p-6 text-center">
          <span className="text-[13px] uppercase tracking-[0.22em] text-white font-normal">{title}</span>
          <span className="mt-2 text-[11px] tracking-widest text-white/75 border-b border-white/40 pb-0.5">
            {lang === "es" ? "Explorar serie →" : "Explore series →"}
          </span>
        </div>
      </div>
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[16px] font-normal text-[#EDEDED] group-hover:opacity-75 transition">{title}</h2>
          {wip && <Wip />}
          {badge && <span className="text-[12px] text-[#6E6E6E]">{badge}</span>}
        </div>
        <p className="text-[13px] leading-relaxed text-[#8A8A8A] line-clamp-2">{subtitle}</p>
      </div>
    </article>
  );

  const renderSeriesCard = (item: SeriesItem) => (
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
            <FolderCard
              key={b.id}
              cover={b.cover}
              title={b.text.title[lang]}
              subtitle={b.text.description[lang]}
              wip
              onClick={() => goPath(b.id)}
            />
          ))}
        </div>
      </section>
    );
  }

  if (branch === "migraciones" && !subBranch) {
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
          <FolderCard
            cover="/images/proyectos/PORTADA_HINDUISMO.jpg"
            title={BRANCH_TEXTS.hinduismo.title[lang]}
            subtitle={BRANCH_TEXTS.hinduismo.description[lang]}
            onClick={() => goPath("migraciones", "hinduismo")}
          />
          <FolderCard
            cover="/images/proyectos/PORTADA_CRISTIANISMO.jpg"
            title={BRANCH_TEXTS.cristianismo.title[lang]}
            subtitle={BRANCH_TEXTS.cristianismo.description[lang]}
            onClick={() => goPath("migraciones", "cristianismo")}
          />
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
            <FolderCard
              cover="/images/proyectos/PORTADA_HINDUISMO.jpg"
              title={BRANCH_TEXTS.kumbhMela.title[lang]}
              subtitle="Haridwar · Nashik · Ujjain · Prayagraj"
              badge="2010 – 2019 (4)"
              onClick={() => goPath("migraciones", "hinduismo", true)}
            />
          )}
          {items.map(renderSeriesCard)}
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">{seriesList.map(renderSeriesCard)}</div>
    </section>
  );
}
