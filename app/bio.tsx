"use client";

import React from "react";
import { Lang } from "./page";

export function BioView({ lang }: { lang: Lang }) {
  return (
    <section className="max-w-4xl mx-auto px-6 py-14 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
        <div className="md:col-span-4 bg-[#141414] border border-white/[0.06]">
          <img src="/images/igor-retrato.jpg" alt="Igor Natxitube" className="w-full h-auto object-cover" />
        </div>
        <div className="md:col-span-8 space-y-8 text-[15px] leading-relaxed font-light text-[#D8D8D8]">
          <div className="space-y-4">
            <h1 className="text-[20px] font-normal text-[#EDEDED]">Igor Natxitube</h1>
            {lang === "es" ? (
              <>
                <p>
                  Descubrí el mundo de la fotografía a través de la montaña, el alpinismo y la escalada junto a mi
                  padre, uniendo la aventura con la naturaleza. Tras un viaje a India en 1995, despertó mi fascinación
                  por el ser humano, enfocando mi trayectoria hacia una «fotografía antropológica» centrada en el{" "}
                  <em>homo sapiens</em>.
                </p>
                <p>
                  Como viajero de largo recorrido y observador de rostros, utilizo la fotografía como herramienta para
                  contar historias y como filosofía de vida para transformar paisajes imaginarios en fotogramas reales.
                </p>
              </>
            ) : (
              <>
                <p>
                  I discovered the world of photography through mountains, mountaineering, and rock climbing alongside
                  my father, uniting adventure with nature. Following a journey to India in 1995, a deep fascination
                  with human beings awakened, focusing my path on an “anthropological photography” centered on{" "}
                  <em>homo sapiens</em>.
                </p>
                <p>
                  As a long-haul traveler and observer of faces, I use photography as a tool to tell stories and as a
                  philosophy of life to transform imaginary landscapes into real frames.
                </p>
              </>
            )}
          </div>
          <div className="pt-6 border-t border-white/10 space-y-2.5 text-[14px]">
            <h2 className="text-[12px] uppercase tracking-[0.18em] text-[#8A8A8A]">
              {lang === "es" ? "Contacto editorial y prensa" : "Editorial & Press Contact"}
            </h2>
            <p className="text-[#EDEDED]">Email: igornatxitube@gmail.com</p>
            <p className="text-[#EDEDED]">Instagram: @igornatxitube</p>
          </div>
        </div>
      </div>
    </section>
  );
}
