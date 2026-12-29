"use client";

import React, { useEffect, useState } from "react";
import { ARCHIVE, BLOCK_INFO, SeriesItem } from "./archive";
import { BRANCH_TEXTS } from "./branch-texts";
import { FormattedText } from "./formatted-text";
import { Lang } from "./page";
import { SeriesCard } from "./series-card";

function BranchIntro({ folder, fallback, lang }: { folder: string; fallback: string; lang: Lang }) {
  const [text, setText] = useState(fallback);
  useEffect(() => {
    setText(fallback);
    fetch(`/api/photos?folder=${encodeURIComponent(folder)}&lang=${lang}`)
      .then((r) => r.json())
      .then((d) => {
        if (typeof d.text === "string" && d.text.length > 0) setText(d.text);
      })
      .catch(() => {});
  }, [folder, fallback, lang]);
  return <FormattedText text={text} className="text-[14px] leading-[1.75] text-[#9A9A9A]" />;
}

export function ProyectosView({ lang, onOpenSeries }: { lang: Lang; onOpenSeries: (s: SeriesItem) => void }) {
  const [branch, setBranch] = useState<string | null>(null);
  const [subBranch, setSubBranch] = useState<string | null>(null);
  const [kumbhOpen, setKumbhOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash.startsWith("proyectos")) return;
      const parts = hash.split("/");
      setBranch(parts[1] || null);
      setSubBranch(parts[2] || null);
      setKumbhOpen(parts[3] === "kumbh-mela");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const goPath = (b: string | null, sub: string | null = null, kumbh = false) => {
    setBranch(b);
    setSubBranch(sub);
    setKumbhOpen(kumbh);
    window.location.hash = ["proyectos", b, sub, kumbh ? "kumbh-mela" : null].filter(Boolean).join("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const Wip = () => (
    <span className="text-[10px] uppercase tracking-[0.14em] text-[#A8A8A8] border border-white/15 px-1.5 py-0.5">Work in progress</span>
  );

  const FolderCard = ({ cover, title, subtitle, wip = false, badge, actionLabel, onClick }: {
    cover: string; title: string; subtitle: string; wip?: boolean; badge?: string; actionLabel: string; onClick: () => void;
  }) => (
    <article onClick={onClick} className="group cursor-pointer space-y-3.5">
      <div className="relative bg-[#141414] overflow-hidden border border-white/[0.05]">
        <img src={encodeURI(cover)} alt={title} className="w-full h-auto aspect-[3/2] object-cover group-hover:scale-[1.02] transition duration-500" />
        <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col items-center justify-center p-6 text-center">
          <span className="text-[13px] uppercase tracking-[0.2em] text-white font-normal">{title}</span>
          <span className="mt-2 text-[11px] tracking-widest text-white/75 border-b border-white/40 pb-0.5">{actionLabel}</span>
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
    <SeriesCard key={item.id} item={item} lang={lang} onClick={() => onOpenSeries(item)} />
  );

  const mainBranches = [
    { id: "migraciones", text: BRANCH_TEXTS.migraciones, cover: "/images/proyectos/PORTADA MR.jpg" },
    { id: "vidas-de-sal", text: BRANCH_TEXTS.vidasDeSal, cover: "/images/proyectos/PORTADA VIDAS D SAL.jpg" },
    { id: "potosi", text: BRANCH_TEXTS.potosi, cover: "/images/proyectos/PORTADA PROYECTO POTOSÍ.jpg" },
    { id: "pachamama", text: BRANCH_TEXTS.pachamama, cover: "/images/proyectos/PORTADA PACHAMAMA.jpg" },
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
            <FolderCard key={b.id} cover={b.cover} title={b.text.title[lang]} subtitle={b.text.description[lang]} wip actionLabel={lang === "es" ? "Explorar serie →" : "Explore series →"} onClick={() => goPath(b.id)} />
          ))}
        </div>
      </section>
    );
  }

  if (branch === "migraciones" && !subBranch) {
    return (
      <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
        <header className="max-w-2xl mb-12 space-y-3">
          <button onClick={() => goPath(null)} className="text-[12px] text-[#8A8A8A] hover:text-[#EDEDED] transition">← {BLOCK_INFO.proyectos.title[lang]}</button>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[20px] font-normal text-[#EDEDED]">{BRANCH_TEXTS.migraciones.title[lang]}</h1>
            <Wip />
          </div>
          <BranchIntro folder="proyectos/migraciones_religiosas" fallback={BRANCH_TEXTS.migraciones.description[lang]} lang={lang} />
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          <FolderCard cover="/images/proyectos/migraciones_religiosas/PORTADA HINDUISMO.jpg" title={BRANCH_TEXTS.hinduismo.title[lang]} subtitle={BRANCH_TEXTS.hinduismo.description[lang]} actionLabel={lang === "es" ? "Explorar serie →" : "Explore series →"} onClick={() => goPath("migraciones", "hinduismo")} />
          <FolderCard cover="/images/proyectos/migraciones_religiosas/PORTADA CRISTIANISMO.jpg" title={BRANCH_TEXTS.cristianismo.title[lang]} subtitle={BRANCH_TEXTS.cristianismo.description[lang]} actionLabel={lang === "es" ? "Explorar serie →" : "Explore series →"} onClick={() => goPath("migraciones", "cristianismo")} />
        </div>
      </section>
    );
  }

  if (branch === "migraciones" && subBranch === "hinduismo") {
    const items = kumbhOpen ? ARCHIVE.filter((s) => s.group === "kumbh-mela") : ARCHIVE.filter((s) => s.subBranch === "hinduismo" && !s.group);
    return (
      <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
        <header className="max-w-2xl mb-12 space-y-3">
          <button onClick={() => (kumbhOpen ? goPath("migraciones", "hinduismo", false) : goPath("migraciones"))} className="text-[12px] text-[#8A8A8A] hover:text-[#EDEDED] transition">
            ← {kumbhOpen ? BRANCH_TEXTS.hinduismo.title[lang] : BRANCH_TEXTS.migraciones.title[lang]}
          </button>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[20px] font-normal text-[#EDEDED]">{kumbhOpen ? BRANCH_TEXTS.kumbhMela.title[lang] : BRANCH_TEXTS.hinduismo.title[lang]}</h1>
            <Wip />
          </div>
          <BranchIntro folder={kumbhOpen ? "proyectos/migraciones_religiosas/hinduismo/kmela" : "proyectos/migraciones_religiosas/hinduismo"} fallback={kumbhOpen ? BRANCH_TEXTS.kumbhMela.description[lang] : BRANCH_TEXTS.hinduismo.description[lang]} lang={lang} />
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {!kumbhOpen && (
            <FolderCard cover="/images/proyectos/migraciones_religiosas/hinduismo/PORTADA KMELA.jpg" title={BRANCH_TEXTS.kumbhMela.title[lang]} subtitle="Allahabad · Haridwar · Nashik · Ujjain · Prayagraj" badge="2007 – 2019 (6)" actionLabel={lang === "es" ? "Explorar serie →" : "Explore series →"} onClick={() => goPath("migraciones", "hinduismo", true)} />
          )}
          {items.map(renderSeriesCard)}
        </div>
      </section>
    );
  }

  const branchFolder = subBranch === "cristianismo" ? "proyectos/migraciones_religiosas/cristianismo" : branch === "vidas-de-sal" ? "proyectos/vidas_de_sal" : branch === "potosi" ? "proyectos/potosi" : "proyectos/pachamama";
  const activeText = subBranch === "cristianismo" ? BRANCH_TEXTS.cristianismo : branch === "vidas-de-sal" ? BRANCH_TEXTS.vidasDeSal : branch === "potosi" ? BRANCH_TEXTS.potosi : BRANCH_TEXTS.pachamama;
  const seriesList = subBranch === "cristianismo" ? ARCHIVE.filter((s) => s.subBranch === "cristianismo") : ARCHIVE.filter((s) => s.branch === branch);

  return (
    <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
      <header className="max-w-2xl mb-12 space-y-3">
        <button onClick={() => (subBranch ? goPath("migraciones") : goPath(null))} className="text-[12px] text-[#8A8A8A] hover:text-[#EDEDED] transition">
          ← {subBranch ? BRANCH_TEXTS.migraciones.title[lang] : BLOCK_INFO.proyectos.title[lang]}
        </button>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-[20px] font-normal text-[#EDEDED]">{activeText.title[lang]}</h1>
          <Wip />
        </div>
        <BranchIntro folder={branchFolder} fallback={activeText.description[lang]} lang={lang} />
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">{seriesList.map(renderSeriesCard)}</div>
    </section>
  );
}
