export const LANGS = ['es', 'en'] as const
export type Lang = (typeof LANGS)[number]
export const LANG_COOKIE = 'lang'

export function isLang(value: unknown): value is Lang {
  return value === 'es' || value === 'en'
}

const es = {
  sections: { proyectos: 'Proyectos', portfolio: 'Portfolio', viajes: 'Viajes' },
  sectionDescriptions: {
    proyectos:
      'Investigaciones documentales y antropológicas de largo recorrido desarrolladas durante años (Work in progress).',
    portfolio: 'Reportajes monográficos y ensayos fotográficos cerrados en torno a una historia o comunidad concreta.',
    viajes: 'Crónicas visuales, cuadernos de ruta y mirada personal sobre territorios y paisajes.',
  },
  nav: { main: 'Principal', index: 'Índice', bio: 'Bio', language: 'Idioma' },
  index: { label: 'Índice del archivo', close: 'Cerrar' },
  home: {
    heading: 'Igor Natxitube — Fotografía antropológica',
    tagline: 'Fotografía antropológica · homo sapiens',
    enter: 'Entrar al archivo →',
  },
  series: {
    breadcrumb: 'Ruta',
    selectYear: 'Seleccionar año',
    introduction: 'Introducción',
    next: 'Siguiente serie →',
    seriesLabel: 'Series',
    ongoing: 'en curso',
    workInProgress: 'Work in progress',
  },
  relato: { open: 'Leer relato completo +', label: 'Relato', close: 'Cerrar −' },
  filters: { label: 'Filtrar por creencia', todo: 'Todo', cristianismo: 'Cristianismo', hinduismo: 'Hinduismo' },
  gallery: {
    photosOf: (title: string) => `Fotografías de ${title}`,
    viewFull: (alt: string) => `Ver a pantalla completa: ${alt}`,
    photo: (n: number) => `fotografía ${n}`,
    viewer: 'Visor de fotografías',
    close: 'Cerrar',
    prev: 'Fotografía anterior',
    next: 'Fotografía siguiente',
  },
  bio: {
    title: 'Bio & Contacto',
    description: 'Biografía, exposiciones, publicaciones y contacto de Igor Natxitube.',
    exhibitions: 'Exposiciones',
    publications: 'Publicaciones',
    contact: 'Contacto',
  },
}

export type Dictionary = typeof es

const en: Dictionary = {
  sections: { proyectos: 'Projects', portfolio: 'Portfolio', viajes: 'Travels' },
  sectionDescriptions: {
    proyectos: 'Long-term documentary and anthropological investigations developed over many years (Work in progress).',
    portfolio: 'Monographic reportage and finished photographic essays centred on a single story or community.',
    viajes: 'Visual chronicles, travel notebooks and a personal gaze on territories and landscapes.',
  },
  nav: { main: 'Main', index: 'Index', bio: 'Bio', language: 'Language' },
  index: { label: 'Archive index', close: 'Close' },
  home: {
    heading: 'Igor Natxitube — Anthropological photography',
    tagline: 'Anthropological photography · homo sapiens',
    enter: 'Enter the archive →',
  },
  series: {
    breadcrumb: 'Breadcrumb',
    selectYear: 'Select year',
    introduction: 'Introduction',
    next: 'Next series →',
    seriesLabel: 'Series',
    ongoing: 'ongoing',
    workInProgress: 'Work in progress',
  },
  relato: { open: 'Read the full story +', label: 'Story', close: 'Close −' },
  filters: { label: 'Filter by faith', todo: 'All', cristianismo: 'Christianity', hinduismo: 'Hinduism' },
  gallery: {
    photosOf: (title: string) => `Photographs from ${title}`,
    viewFull: (alt: string) => `View full screen: ${alt}`,
    photo: (n: number) => `photograph ${n}`,
    viewer: 'Photo viewer',
    close: 'Close',
    prev: 'Previous photograph',
    next: 'Next photograph',
  },
  bio: {
    title: 'Bio & Contact',
    description: 'Biography, exhibitions, publications and contact details for Igor Natxitube.',
    exhibitions: 'Exhibitions',
    publications: 'Publications',
    contact: 'Contact',
  },
}

const dictionaries: Record<Lang, Dictionary> = { es, en }

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang]
}
