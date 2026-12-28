"use client";

import React from "react";

export function FormattedText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  // Si el texto original ya tiene saltos de línea, los respeta; si es un bloque largo seguido, lo divide visualmente en párrafos cada 3 frases sin tocar una letra.
  const rawParagraphs = text.split(/\n+/).map((p) => p.trim()).filter(Boolean);

  const paragraphs: string[] = [];
  for (const p of rawParagraphs) {
    if (p.length > 420 && !text.includes("\n")) {
      const sentences = p.match(/[^.!?]+[.!?]+(?:\s+|$)/g) || [p];
      for (let i = 0; i < sentences.length; i += 3) {
        paragraphs.push(sentences.slice(i, i + 3).join("").trim());
      }
    } else {
      paragraphs.push(p);
    }
  }

  return (
    <div lang="es" className={`space-y-4 text-justify hyphens-auto ${className}`}>
      {paragraphs.map((paragraph, idx) => (
        <p key={idx}>{paragraph}</p>
      ))}
    </div>
  );
}
