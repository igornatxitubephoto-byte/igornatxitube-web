"use client";

import React, { useEffect, useState } from "react";

export function Slideshow({
  images,
  alt,
  aspectClass = "h-[60vh] md:h-[70vh]",
  intervalMs = 4500,
}: {
  images: string[];
  alt: string;
  aspectClass?: string;
  intervalMs?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [images.length, intervalMs]);

  return (
    <div
      className={`relative group w-full ${aspectClass} bg-[#0E0E0E] overflow-hidden flex items-center justify-center`}
    >
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${alt} — ${i + 1}`}
          className={`max-w-full max-h-full w-auto h-auto object-contain ${
            i === index ? "block" : "hidden"
          }`}
        />
      ))}

      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-black/50 px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Foto ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-4 bg-white" : "w-1.5 bg-white/40 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
