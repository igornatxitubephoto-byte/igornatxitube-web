'use client'

import { createContext, useContext } from 'react'
import { getDictionary, type Lang } from '@/lib/i18n'

const LangContext = createContext<Lang>('es')

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>
}

export function useI18n() {
  const lang = useContext(LangContext)
  return { lang, t: getDictionary(lang) }
}
