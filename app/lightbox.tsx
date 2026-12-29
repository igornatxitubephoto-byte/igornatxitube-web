"use client";

import React from "react";
import { ProtectedPhoto } from "./protected-photo";

export function Lightbox({
  photos,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  photos: { src: string }[];
  index: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  if (index === null) return null;
  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-10 cursor-zoom-out">
     <ProtectedPhoto
      src={photos[index].src}
      alt=""
      className="max-w-full max-h-full object-contain"
      />

      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="fixed left-5 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-2xl px-3 py-2"
      >
        ‹
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="fixed right-5 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-2xl px-3 py-2"
      >
        ›
      </button>
    </div>
  );
}
