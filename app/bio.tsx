"use client";

import React, { useEffect, useState } from "react";
import { Lang } from "./page";
import { Slideshow } from "./slideshow";

export function BioView({ lang }: { lang: Lang }) {
  const [bioPhotos, setBioPhotos] = useState<string[]>(["/images/bio/01.jpg"]);

  useEffect(() => {
    fetch("/api/photos?folder=bio")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.photos) && data.photos.length > 0) {
          setBioPhotos(data.photos);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section className="max-w-4xl mx-auto px-6 py-14 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
        <div className="md:col-span-5">
          <Slideshow images={bioPhotos} alt="Igor Natxitube" aspectClass="h-[52vh] md:h-[58vh]" intervalMs={4000} />
        </div>
        <div className="md:col-span-7 space-y-8 text-[15px] leading-relaxed font-light text-[#D8D8D8]">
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
          <div id="contacto" className="pt-6 border-t border-white/10 space-y-2.5 text-[14px]">
            <h2 className="text-[12px] uppercase tracking-[0.18em] text-[#8A8A8A]">
              {lang === "es" ? "Contacto editorial y prensa" : "Editorial & Press Contact"}
            </h2>
            <p className="text-[#EDEDED]">Email: igornatxitube@gmail.com</p>
            <p className="text-[#EDEDED]">Instagram: @igornatxitube</p>
            <p className="text-[#EDEDED]">{lang === "es" ? "Teléfono: +34 625 254 303" : "Phone: +34 625 254 303"}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
