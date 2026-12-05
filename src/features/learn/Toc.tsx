import { useEffect, useState } from 'react'

interface Heading {
  id: string
  text: string
  level: number
}

/** Daftar isi dari h2/h3 di dalam `containerRef`; sorot bagian yang sedang dibaca. */
export default function Toc({ container }: { container: React.RefObject<HTMLElement | null> }) {
  const [items, setItems] = useState<Heading[]>([])
  const [active, setActive] = useState<string>()

  useEffect(() => {
    const el = container.current
    if (!el) return
    const hs = [...el.querySelectorAll<HTMLElement>('h2[id], h3[id]')]
    const frame = requestAnimationFrame(() =>
      setItems(
        hs.map((h) => ({ id: h.id, text: h.textContent ?? '', level: Number(h.tagName[1]) })),
      ),
    )
    if (typeof IntersectionObserver === 'undefined') return () => cancelAnimationFrame(frame)
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.find((e) => e.isIntersecting)
        if (vis) setActive(vis.target.id)
      },
      { rootMargin: '-80px 0px -70% 0px' },
    )
    hs.forEach((h) => io.observe(h))
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
    }
  }, [container])

  if (items.length < 2) return null
  return (
    <nav aria-label="Daftar isi bab" className="text-sm">
      <p className="text-muted mb-2 font-semibold uppercase tracking-wide">Di halaman ini</p>
      <ul className="border-border space-y-1 border-l">
        {items.map((h) => (
          <li key={h.id} className={h.level === 3 ? 'pl-5' : 'pl-3'}>
            <a
              href={`#${h.id}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(h.id)?.scrollIntoView({ block: 'start' })
              }}
              aria-current={active === h.id ? 'location' : undefined}
              className={
                active === h.id ? 'text-accent font-semibold' : 'text-muted hover:text-text'
              }
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
