"use client";

import React, { useEffect, useState } from "react";

export function Slideshow({
  images,
  alt,
  aspectClass = "max-h-[70vh]",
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
    <div className="relative group w-full bg-[#141414] border border-white/[0.06] overflow-hidden flex items-center justify-center">
      <img
        key={images[index]}
        src={images[index]}
        alt={`${alt} — ${index + 1}`}
        className={`w-full h-auto ${aspectClass} object-contain mx-auto block transition-opacity duration-700`}
      />
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/45 px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Foto ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-4 bg-white" : "w-1.5 bg-white/40 hover:bg-white/75"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
