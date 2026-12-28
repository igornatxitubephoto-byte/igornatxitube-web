"use client";

import React, { useEffect, useState } from "react";
import { BLOCK_INFO, SeriesItem } from "./archive";
import { BioView } from "./bio";
import { FormattedText } from "./formatted-text";
import { IndiceView } from "./indice-view";
import { Lightbox } from "./lightbox";
import { Lang, View } from "./page";

export function SubViews({
  view,
  lang,
  activeSeries,
  onOpenSeries,
  onNavigate,
  onNextSeries,
}: {
  view: View;
  lang: Lang;
  activeSeries: SeriesItem | null;
  onOpenSeries: (s: SeriesItem) => void;
  onNavigate: (v: View) => void;
  onNextSeries: () => void;
}) {
  const [expandedText, setExpandedText] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [autoPhotos, setAutoPhotos] = useState<{ src: string }[]>([]);
  const [autoText, setAutoText] = useState<string | null>(null);

  useEffect(() => {
    if (!activeSeries) return;
    setAutoPhotos(activeSeries.photos);
    setAutoText(null);
    const folder = activeSeries.cover.replace(/^\/images\//, "").replace(/\/[^/]+$/, "");
    fetch(`/api/photos?folder=${encodeURIComponent(folder)}&lang=${lang}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.photos) && data.photos.length > 0) {
          setAutoPhotos(data.photos.map((src: string) => ({ src })));
        }
        if (typeof data.text === "string" && data.text.length > 0) {
          setAutoText(data.text);
        }
      })
      .catch(() => {});
  }, [activeSeries, lang]);

  if (view === "indice") return <IndiceView lang={lang} onOpenSeries={onOpenSeries} />;

  if (view === "series" && activeSeries) {
    const photos = autoPhotos.length > 0 ? autoPhotos : activeSeries.photos;
    const fullStory = autoText || activeSeries.fullText[lang];
    const introStory = autoText ? autoText.slice(0, 320) + (autoText.length > 320 ? "..." : "") : activeSeries.intro[lang];

    return (
      <article className="max-w-4xl mx-auto px-6 py-14 md:py-20 space-y-12">
        <header className="max-w-[65ch] space-y-5">
          <button onClick={() => onNavigate(activeSeries.block)} className="text-[12px] text-[#8A8A8A] hover:text-[#EDEDED] transition">
            ← {BLOCK_INFO[activeSeries.block].title[lang]}
          </button>
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-[20px] font-normal text-[#EDEDED]">{activeSeries.title[lang]}</h1>
              {activeSeries.wip && (
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#A8A8A8] border border-white/15 px-1.5 py-0.5">Work in progress</span>
              )}
            </div>
            <p className="text-[13px] text-[#8A8A8A]">
              {activeSeries.location[lang]}
              {activeSeries.years ? ` · ${activeSeries.years}` : ""}
            </p>
          </div>
          <FormattedText
            text={expandedText ? fullStory : introStory}
            className="text-[15px] leading-[1.75] text-[#CCCCCC] font-light"
          />
          <button onClick={() => setExpandedText(!expandedText)} className="text-[13px] text-[#8A8A8A] hover:text-[#EDEDED] transition">
            {expandedText ? (lang === "es" ? "Cerrar texto −" : "Close text −") : (lang === "es" ? "Leer relato completo +" : "Read full story +")}
          </button>
        </header>

        <div className="space-y-14 pt-4">
          {photos.map((photo, index) => (
            <figure key={index} onClick={() => setLightboxIndex(index)} className="cursor-zoom-in flex flex-col items-center">
              <img src={photo.src} alt={`${activeSeries.title[lang]} — ${index + 1}`} className="max-w-full max-h-[82vh] w-auto h-auto object-contain" />
            </figure>
          ))}
        </div>

        <footer className="pt-10 border-t border-white/10 flex items-center justify-between text-[13px]">
          <button onClick={() => onNavigate("indice")} className="text-[#8A8A8A] hover:text-[#EDEDED] transition">
            {lang === "es" ? "Ver índice completo" : "View full index"}
          </button>
          <button onClick={() => { setExpandedText(false); onNextSeries(); }} className="text-[#EDEDED] hover:opacity-75 transition">
            {lang === "es" ? "Siguiente serie →" : "Next series →"}
          </button>
        </footer>

        <Lightbox
          photos={photos}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((lightboxIndex! - 1 + photos.length) % photos.length)}
          onNext={() => setLightboxIndex((lightboxIndex! + 1) % photos.length)}
        />
      </article>
    );
  }

  return view === "bio" ? <BioView lang={lang} /> : null;
}
