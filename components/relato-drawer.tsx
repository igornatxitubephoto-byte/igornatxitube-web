'use client'

import { useEffect, useRef, useState } from 'react'

export function RelatoDrawer({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="relato-panel"
        className="self-start text-[13px] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
      >
        Leer relato completo +
      </button>
      {open && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={close}
            className="absolute inset-0 cursor-default bg-background/60 animate-in fade-in duration-300"
          />
          <aside
            id="relato-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`Relato: ${title}`}
            className="absolute inset-y-0 right-0 flex w-full max-w-xl flex-col overflow-y-auto border-l border-border bg-card animate-in slide-in-from-right duration-500"
          >
            <div className="flex items-center justify-between px-6 py-4 text-[13px] text-muted-foreground md:px-10">
              <span className="uppercase tracking-[0.2em]">Relato</span>
              <button ref={closeRef} type="button" onClick={close} className="transition-colors hover:text-foreground">
                Cerrar −
              </button>
            </div>
            <div className="flex flex-col gap-6 px-6 pb-16 pt-6 md:px-10">
              <h2 className="text-xl font-light text-balance">{title}</h2>
              <div className="relato max-w-[62ch] text-[15px] font-light leading-relaxed text-foreground/85">
                {children}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
