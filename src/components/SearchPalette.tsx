import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
type SearchFn = ReturnType<typeof import('@/lib/search').createSearch>

export default function SearchPalette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const openerRef = useRef<HTMLButtonElement>(null)
  const navigate = useNavigate()
  const [search, setSearch] = useState<SearchFn | null>(null)
  const results = search ? search(q) : []

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  // Indeks (Fuse + semua data) dimuat saat pertama dibuka agar tidak membebani muatan awal.
  useEffect(() => {
    if (!open || search) return
    let cancelled = false
    void import('@/lib/search').then((m) => {
      if (!cancelled) setSearch(() => m.createSearch())
    })
    return () => {
      cancelled = true
    }
  }, [open, search])

  const close = () => {
    setOpen(false)
    setQ('')
    setActive(0)
    openerRef.current?.focus()
  }
  const go = (to: string) => {
    close()
    navigate(to)
  }

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-keyshortcuts="Control+K"
        aria-haspopup="dialog"
        className="border-border text-muted hover:text-text rounded-sm border px-3 py-2 text-sm"
      >
        Cari <kbd className="ml-1 hidden text-xs sm:inline">Ctrl K</kbd>
      </button>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-[15vh]"
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Pencarian"
            className="border-border bg-surface w-full max-w-lg rounded-md border shadow-xl"
            onKeyDown={(e) => {
              if (e.key === 'Escape') close()
              else if (e.key === 'ArrowDown') {
                e.preventDefault()
                setActive((a) => Math.min(a + 1, results.length - 1))
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setActive((a) => Math.max(a - 1, 0))
              } else if (e.key === 'Enter' && results[active]) go(results[active].to)
            }}
          >
            <input
              ref={inputRef}
              type="search"
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls="search-results"
              aria-activedescendant={results[active] ? `sr-${active}` : undefined}
              aria-label="Cari bab, istilah, Agent, W-Engine, Drive Disc, Bangboo"
              placeholder="Cari bab, istilah, Agent…"
              value={q}
              onChange={(e) => {
                setQ(e.target.value)
                setActive(0)
              }}
              className="border-border w-full border-b bg-transparent px-4 py-3 outline-none"
            />
            <ul
              id="search-results"
              role="listbox"
              aria-label="Hasil"
              className="max-h-80 overflow-y-auto p-1"
            >
              {results.map((r, i) => (
                <li
                  key={r.id}
                  id={`sr-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r.to)}
                  className={`flex cursor-pointer items-baseline justify-between gap-3 rounded-sm px-3 py-2 ${
                    i === active ? 'bg-accent text-accent-ink' : ''
                  }`}
                >
                  <span>{r.title}</span>
                  <span className="text-xs opacity-70">{r.kind}</span>
                </li>
              ))}
            </ul>
            {q.trim().length >= 2 && results.length === 0 && (
              <p className="text-muted px-4 py-3 text-sm">Tidak ada hasil untuk “{q}”.</p>
            )}
            <p className="text-muted border-border border-t px-4 py-2 text-xs">
              ↑↓ pilih · Enter buka · Esc tutup
            </p>
          </div>
        </div>
      )}
    </>
  )
}
