"use client";

import React, { useEffect, useState } from "react";
import { SeriesItem } from "./archive";
import { Lang } from "./page";

export function SeriesCard({
  item,
  lang,
  onClick,
}: {
  item: SeriesItem;
  lang: Lang;
  onClick: () => void;
}) {
  const [coverSrc, setCoverSrc] = useState(item.cover);

  useEffect(() => {
    const folder = item.cover.replace(/^\/images\//, "").replace(/\/[^/]+$/, "");
    fetch(`/api/photos?folder=${encodeURIComponent(folder)}`)
      .then((res) => res.json())
      .then((data) => {
        if (typeof data.cover === "string" && data.cover.length > 0) {
          setCoverSrc(data.cover);
        }
      })
      .catch(() => {});
  }, [item.cover]);

  return (
    <article onClick={onClick} className="group cursor-pointer space-y-3.5">
      <div className="relative bg-[#141414] overflow-hidden border border-white/[0.05]">
        <img
          src={coverSrc}
          alt={item.title[lang]}
          className="w-full h-auto aspect-[3/2] object-cover group-hover:scale-[1.02] transition duration-500"
        />
        <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col items-center justify-center p-6 text-center">
          <span className="text-[13px] uppercase tracking-[0.2em] text-white font-normal">
            {item.title[lang]}
          </span>
          <span className="mt-2 text-[11px] tracking-widest text-white/75 border-b border-white/40 pb-0.5">
            {lang === "es" ? "Ver galería →" : "View gallery →"}
          </span>
        </div>
      </div>
      <div className="space-y-1">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-[15px] font-normal text-[#EDEDED] group-hover:opacity-75 transition">
            {item.title[lang]}
          </h2>
          {item.years && <span className="text-[12px] text-[#6E6E6E] shrink-0">{item.years}</span>}
        </div>
        <p className="text-[13px] text-[#8A8A8A]">{item.location[lang]}</p>
      </div>
    </article>
  );
}
