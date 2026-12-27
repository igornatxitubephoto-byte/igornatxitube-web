import { PORTFOLIO_DATA } from "./data-portfolio";
import { PROYECTOS_DATA } from "./data-proyectos";
import { PROYECTOS_DATA_2 } from "./data-proyectos-2";
import { VIAJES_DATA } from "./data-viajes";

export interface PhotoItem {
  src: string;
  year?: string;
}

export interface SeriesItem {
  id: string;
  block: "proyectos" | "portfolio" | "viajes";
  branch?: "migraciones" | "vidas-de-sal" | "potosi" | "pachamama";
  subBranch?: "hinduismo" | "cristianismo";
  group?: "kumbh-mela";
  title: { es: string; en: string };
  location: { es: string; en: string };
  years?: string;
  wip?: boolean;
  cover: string;
  intro: { es: string; en: string };
  fullText: { es: string; en: string };
  photos: PhotoItem[];
}

export const BLOCK_INFO = {
  proyectos: {
    title: { es: "Proyectos", en: "Projects" },
    description: {
      es: "Investigaciones documentales y antropológicas de largo recorrido, estructuradas por ramas temáticas y en progreso.",
      en: "Long-term documentary and anthropological investigations, structured by thematic branches and currently in progress.",
    },
  },
  portfolio: {
    title: { es: "Portfolio", en: "Portfolio" },
    description: {
      es: "Reportajes documentales individuales sobre culturas, ritos y territorios.",
      en: "Individual documentary essays on cultures, rituals, and territories.",
    },
  },
  viajes: {
    title: { es: "Viajes", en: "Journeys" },
    description: {
      es: "Cuadernos de viaje y exploración geográfica y patrimonial.",
      en: "Travel notebooks and geographic and heritage exploration.",
    },
  },
};

export const ARCHIVE: SeriesItem[] = [
  ...PROYECTOS_DATA,
  ...PROYECTOS_DATA_2,
  ...PORTFOLIO_DATA,
  ...VIAJES_DATA,
];
