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

export function PortfolioView({ lang, onOpenSeries }: { lang: Lang; onOpenSeries: (s: SeriesItem) => void }) {
  const [subFolder, setSubFolder] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash.startsWith("portfolio")) return;
      const parts = hash.split("/");
      setSubFolder(parts[1] || null);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const goSub = (next: string | null) => {
    setSubFolder(next);
    window.location.hash = next ? `portfolio/${next}` : "portfolio";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (subFolder === "mani_rimdu") {
    const items = ARCHIVE.filter((s) => s.id.startsWith("mani-rimdu-"));
    return (
      <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
        <header className="max-w-2xl mb-12 space-y-3">
          <button onClick={() => goSub(null)} className="text-[12px] text-[#8A8A8A] hover:text-[#EDEDED] transition">
            ← {BLOCK_INFO.portfolio.title[lang]}
          </button>
          <h1 className="text-[20px] font-normal text-[#EDEDED]">
            {lang === "es" ? "Mani Rimdu en el Valle de Khumbu - Nepal" : "Mani Rimdu in the Khumbu Valley - Nepal"}
          </h1>
          <FolderIntro
            folder="portfolio/mani_rimdu"
            fallback="Tengboche · Thami, Nepal"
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

  const standalonePortfolio = ARCHIVE.filter(
    (s) => s.block === "portfolio" && !s.id.startsWith("mani-rimdu-")
  );

  return (
    <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
      <header className="max-w-2xl mb-12 space-y-3">
        <h1 className="text-[20px] font-normal tracking-wide text-[#EDEDED]">{BLOCK_INFO.portfolio.title[lang]}</h1>
        <p className="text-[14px] leading-relaxed text-[#8A8A8A]">{BLOCK_INFO.portfolio.description[lang]}</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
        <article onClick={() => goSub("mani_rimdu")} className="group cursor-pointer space-y-3.5">
          <div className="relative bg-[#141414] overflow-hidden border border-white/[0.05]">
            <img
              src={encodeURI("/images/portfolio/PORTADA MANI RIMDU.jpg")}
              alt="Mani Rimdu"
              className="w-full h-auto aspect-[3/2] object-cover group-hover:scale-[1.02] transition duration-500"
            />
            <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col items-center justify-center p-6 text-center">
              <span className="text-[13px] uppercase tracking-[0.2em] text-white font-normal">
                {lang === "es" ? "Mani Rimdu · Nepal" : "Mani Rimdu · Nepal"}
              </span>
              <span className="mt-2 text-[11px] tracking-widest text-white/75 border-b border-white/40 pb-0.5">
                {lang === "es" ? "Explorar serie →" : "Explore series →"}
              </span>
            </div>
          </div>
          <div className="space-y-1">
            <h2 className="text-[15px] font-normal text-[#EDEDED] group-hover:opacity-75 transition">
              {lang === "es" ? "Mani Rimdu en el Valle de Khumbu - Nepal" : "Mani Rimdu in the Khumbu Valley - Nepal"}
            </h2>
            <p className="text-[13px] text-[#8A8A8A]">Tengboche · Thami (2)</p>
          </div>
        </article>

        {standalonePortfolio.map((item) => (
          <SeriesCard key={item.id} item={item} lang={lang} onClick={() => onOpenSeries(item)} />
        ))}
      </div>
    </section>
  );
}
