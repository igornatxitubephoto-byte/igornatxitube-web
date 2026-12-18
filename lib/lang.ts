import { cookies } from 'next/headers'
import { getDictionary, isLang, LANG_COOKIE, type Lang } from '@/lib/i18n'

export async function getLang(): Promise<Lang> {
  const value = (await cookies()).get(LANG_COOKIE)?.value
  return isLang(value) ? value : 'es'
}

export async function getI18n() {
  const lang = await getLang()
  return { lang, t: getDictionary(lang) }
}
