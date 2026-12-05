import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { getTerm } from './glossary'

/** Istilah inline: tombol bergaris titik; membuka popover (desktop) atau bottom sheet (mobile). */
export default function GlossaryTerm({ id, children }: { id: string; children?: ReactNode }) {
  const term = getTerm(id)
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const wrap = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('touchstart', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('touchstart', onDown)
    }
  }, [open])

  if (!term) return <>{children}</>
  return (
    <span ref={wrap} className="relative inline">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="text-text decoration-accent cursor-help underline decoration-dotted underline-offset-4"
      >
        {children ?? term.term}
      </button>
      {open && (
        <span
          id={panelId}
          role="dialog"
          aria-label={`Arti ${term.term}`}
          className="bg-surface border-border fixed inset-x-0 bottom-0 z-50 block rounded-t-md border p-4 text-sm shadow-xl md:absolute md:inset-x-auto md:top-full md:bottom-auto md:left-0 md:mt-2 md:w-72 md:rounded-md"
        >
          <span className="block font-semibold">{term.term}</span>
          <span className="mt-1 block">{term.short}</span>
          <Link
            to={`/glosarium?istilah=${term.id}`}
            className="text-accent mt-2 inline-block underline"
          >
            Selengkapnya
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-muted ml-4 inline-block underline"
          >
            Tutup
          </button>
        </span>
      )}
    </span>
  )
}
