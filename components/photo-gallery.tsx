'use client'

import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

export interface Photo {
  src: string
  alt: string
  caption?: string
}

export function PhotoGallery({ photos, title }: { photos: Photo[]; title: string }) {
  const [active, setActive] = useState<number | null>(null)
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([])

  const close = useCallback(() => {
    setActive((current) => {
      if (current !== null) triggerRefs.current[current]?.focus()
      return null
    })
  }, [])

  if (photos.length === 0) return null

  return (
    <>
      <ol className="mx-auto flex w-full max-w-4xl flex-col gap-16 md:gap-28" aria-label={`Fotografías de ${title}`}>
        {photos.map((photo, i) => (
          <li key={`${photo.src}-${i}`} className="flex flex-col items-center gap-3">
            <button
              ref={(el) => {
                triggerRefs.current[i] = el
              }}
              type="button"
              onClick={() => setActive(i)}
              className="block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4"
              aria-label={`Ver a pantalla completa: ${photo.alt || `fotografía ${i + 1}`}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- native sizing keeps each photo's original ratio */}
              <img
                src={photo.src || '/placeholder.svg'}
                alt={photo.alt}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="h-auto max-h-[85vh] w-auto max-w-full"
              />
            </button>
            {photo.caption && <p className="text-[12px] text-muted-foreground">{photo.caption}</p>}
          </li>
        ))}
      </ol>
      {active !== null && (
        <Lightbox photos={photos} index={active} onChange={setActive} onClose={close} />
      )}
    </>
  )
}

function Lightbox({
  photos,
  index,
  onChange,
  onClose,
}: {
  photos: Photo[]
  index: number
  onChange: (i: number) => void
  onClose: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const photo = photos[index]
  const prev = () => onChange((index - 1 + photos.length) % photos.length)
  const next = () => onChange((index + 1) % photos.length)

  useEffect(() => {
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onChange((index - 1 + photos.length) % photos.length)
      if (e.key === 'ArrowRight') onChange((index + 1) % photos.length)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [index, photos.length, onChange, onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Visor de fotografías"
      className="fixed inset-0 z-50 flex flex-col bg-background animate-in fade-in duration-300"
    >
      <div className="flex items-center justify-between px-5 py-4 text-[13px] text-muted-foreground md:px-10">
        <span className="tabular-nums" aria-live="polite">
          {`${index + 1} / ${photos.length}`}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex items-center gap-2 transition-colors hover:text-foreground"
        >
          Cerrar <X className="size-4" aria-hidden="true" />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-5 pb-8 md:px-24">
        {/* eslint-disable-next-line @next/next/no-img-element -- full-screen viewer shows the original file */}
        <img
          key={photo.src + index}
          src={photo.src || '/placeholder.svg'}
          alt={photo.alt}
          className="max-h-full max-w-full object-contain animate-in fade-in duration-500"
        />
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Fotografía anterior"
              className="absolute inset-y-0 left-0 flex w-1/3 items-center justify-start pl-3 text-muted-foreground transition-colors hover:text-foreground md:pl-8"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Fotografía siguiente"
              className="absolute inset-y-0 right-0 flex w-1/3 items-center justify-end pr-3 text-muted-foreground transition-colors hover:text-foreground md:pr-8"
            >
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>
      {photo.caption && (
        <p className="px-5 pb-6 text-center text-[12px] text-muted-foreground">{photo.caption}</p>
      )}
    </div>
  )
}
