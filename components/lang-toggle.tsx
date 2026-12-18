'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { useI18n } from '@/components/lang-provider'
import { LANG_COOKIE, LANGS, type Lang } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function LangToggle() {
  const { lang, t } = useI18n()
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  const choose = (next: Lang) => {
    if (next === lang) return
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`
    startTransition(() => router.refresh())
  }

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      aria-busy={pending}
      className="flex items-center gap-1.5 text-[12px] tracking-wider"
    >
      {LANGS.map((code, i) => (
        <span key={code} className="flex items-center gap-1.5">
          {i > 0 && (
            <span aria-hidden="true" className="text-muted-foreground/50">
              |
            </span>
          )}
          <button
            type="button"
            lang={code}
            onClick={() => choose(code)}
            aria-pressed={lang === code}
            className={cn(
              'uppercase transition-colors duration-300 hover:text-foreground',
              lang === code ? 'text-foreground' : 'text-muted-foreground',
            )}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  )
}
