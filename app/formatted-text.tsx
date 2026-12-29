"use client";

import React, { useState } from "react";
import { Lang } from "./page";

export function FormattedText({
  text,
  className = "",
  lang = "es",
  collapsible = true,
  previewChars = 320,
}: {
  text: string;
  className?: string;
  lang?: Lang;
  collapsible?: boolean;
  previewChars?: number;
}) {
  const [expanded, setExpanded] = useState(false);

  const isLong = collapsible && text.length > previewChars;
  const visibleText = isLong && !expanded ? text.slice(0, previewChars).trimEnd() + "..." : text;

  const rawParagraphs = visibleText.split(/\n+/).map((p) => p.trim()).filter(Boolean);
  const paragraphs: string[] = [];

  for (const p of rawParagraphs) {
    if (p.length > 420 && !visibleText.includes("\n")) {
      const sentences = p.match(/[^.!?]+[.!?]+(?:\s+|$)/g) || [p];
      for (let i = 0; i < sentences.length; i += 3) {
        paragraphs.push(sentences.slice(i, i + 3).join("").trim());
      }
    } else {
      paragraphs.push(p);
    }
  }

  return (
    <div className="space-y-4">
      <div lang={lang} className={`space-y-4 text-justify hyphens-auto ${className}`}>
        {paragraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-[13px] text-[#8A8A8A] hover:text-[#EDEDED] transition"
        >
          {expanded
            ? lang === "es"
              ? "Cerrar texto −"
              : "Close text −"
            : lang === "es"
            ? "Leer relato completo +"
            : "Read full story +"}
        </button>
      )}
    </div>
  );
}
