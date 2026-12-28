"use client";

import React, { useEffect, useState } from "react";
import { ARCHIVE, BLOCK_INFO, SeriesItem } from "./archive";
import { FormattedText } from "./formatted-text";
import { Lang } from "./page";
import { SeriesCard } from "./series-card";

function FolderIntro({ folder, fallback, lang }: { folder: string; fallback: string; lang: Lang }) {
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

export function ViajesView({ lang, onOpenSeries }: { lang: Lang; onOpenSeries: (s: SeriesItem) => void }) {
  const [subFolder, setSubFolder] = useState<string | null>(null);
  const [covers, setCovers] = useState<{ incas?: string; nepal?: string }>({});

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash.startsWith("viajes")) return;
      const parts = hash.split("/");
      setSubFolder(parts[1] || null);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    fetch("/api/photos?folder=viajes/valle_incas")
      .then((r) => r.json())
      .then((d) => {
        if (d.cover) setCovers((prev) => ({ ...prev, incas: d.cover }));
      })
      .catch(() => {});
    fetch("/api/photos?folder=viajes/nepal_trekking")
      .then((r) => r.json())
      .then((d) => {
        if (d.cover) setCovers((prev) => ({ ...prev, nepal: d.cover }));
      })
      .catch(() => {});
  }, []);

  const goSub = (next: string | null) => {
    setSubFolder(next);
    window.location.hash = next ? `viajes/${next}` : "viajes";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const FolderCard = ({ cover, title, subtitle, onClick }: {
    cover: string; title: string; subtitle: string; onClick: () => void;
  }) => (
    <article onClick={onClick} className="group cursor-pointer space-y-3.5">
      <div className="relative bg-[#141414] overflow-hidden border border-white/[0.05]">
        <img src={cover} alt={title} className="w-full h-auto aspect-[3/2] object-cover group-hover:scale-[1.02] transition duration-500" />
        <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col items-center justify-center p-6 text-center">
          <span className="text-[13px] uppercase tracking-[0.2em] text-white font-normal">{title}</span>
          <span className="mt-2 text-[11px] tracking-widest text-white/75 border-b border-white/40 pb-0.5">
            {lang === "es" ? "Explorar serie →" : "Explore series →"}
          </span>
        </div>
      </div>
      <div className="space-y-1">
        <h2 className="text-[15px] font-normal text-[#EDEDED] group-hover:opacity-75 transition">{title}</h2>
        <p className="text-[13px] text-[#8A8A8A]">{subtitle}</p>
      </div>
    </article>
  );

  if (subFolder === "valle_incas" || subFolder === "nepal_trekking") {
    const isIncas = subFolder === "valle_incas";
    const items = ARCHIVE.filter((s) =>
      isIncas ? s.id.startsWith("valle-incas-") : s.id.startsWith("nepal-trekking-")
    );
    return (
      <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
        <header className="max-w-2xl mb-12 space-y-3">
          <button onClick={() => goSub(null)} className="text-[12px] text-[#8A8A8A] hover:text-[#EDEDED] transition">
            ← {BLOCK_INFO.viajes.title[lang]}
          </button>
          <h1 className="text-[20px] font-normal text-[#EDEDED]">
            {isIncas
              ? (lang === "es" ? "Valle Sagrado de los Incas - Perú" : "Sacred Valley of the Incas - Peru")
              : (lang === "es" ? "Rutas Trekking en Nepal" : "Trekking Routes in Nepal")}
          </h1>
          <FolderIntro
            folder={`viajes/${subFolder}`}
            fallback={isIncas ? "Cusco, Perú" : "Annapurna · Everest · Langtang, Nepal"}
            lang={lang}
          />
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {items.map((item) => (
            <SeriesCard key={item.id} item={item} lang={lang} onClick={() => onOpenSeries(item)} />
          ))}
        </div>
      </section>
    );
  }

  const standaloneViajes = ARCHIVE.filter(
    (s) => s.block === "viajes" && !s.id.startsWith("valle-incas-") && !s.id.startsWith("nepal-trekking-")
  );

  return (
    <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
      <header className="max-w-2xl mb-12 space-y-3">
        <h1 className="text-[20px] font-normal tracking-wide text-[#EDEDED]">{BLOCK_INFO.viajes.title[lang]}</h1>
        <p className="text-[14px] leading-relaxed text-[#8A8A8A]">{BLOCK_INFO.viajes.description[lang]}</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
        <FolderCard
          cover={covers.incas || "/images/viajes/valle_incas/machupichu/01.jpg"}
          title={lang === "es" ? "Valle Sagrado de los Incas - Perú" : "Sacred Valley of the Incas - Peru"}
          subtitle={lang === "es" ? "Machu Picchu · Urubamba (2 galerías)" : "Machu Picchu · Urubamba (2 galleries)"}
          onClick={() => goSub("valle_incas")}
        />
        <FolderCard
          cover={covers.nepal || "/images/viajes/nepal_trekking/everest/01.jpg"}
          title={lang === "es" ? "Rutas Trekking en Nepal" : "Trekking Routes in Nepal"}
          subtitle="Annapurna · Everest · Langtang (3)"
          onClick={() => goSub("nepal_trekking")}
        />
        {standaloneViajes.map((item) => (
          <SeriesCard key={item.id} item={item} lang={lang} onClick={() => onOpenSeries(item)} />
        ))}
      </div>
    </section>
  );
}
