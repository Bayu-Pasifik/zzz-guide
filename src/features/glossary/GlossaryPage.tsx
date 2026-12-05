import { useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { GlossaryTerm } from '@/lib/schema'
import { CATEGORY_LABEL, filterTerms, getTerm, glossary } from './glossary'

export default function GlossaryPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const kategori = (params.get('kategori') ?? undefined) as GlossaryTerm['category'] | undefined
  const fokus = params.get('istilah') ?? undefined

  const list = useMemo(() => filterTerms(glossary, q, kategori), [q, kategori])

  useEffect(() => {
    if (fokus) document.getElementById(`istilah-${fokus}`)?.scrollIntoView({ block: 'center' })
  }, [fokus, list])

  function set(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    next.delete('istilah')
    setParams(next, { replace: true })
  }

  const cats = Object.keys(CATEGORY_LABEL) as GlossaryTerm['category'][]

  return (
    <section className="mx-auto max-w-3xl">
      <h1 className="font-display text-4xl uppercase tracking-wide">Glosarium</h1>
      <p className="text-muted mt-2 max-w-prose">
        Istilah ZZZ dengan arti singkat. {glossary.length} istilah.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
        <label className="block">
          <span className="sr-only">Cari istilah</span>
          <input
            type="search"
            value={q}
            onChange={(e) => set('q', e.target.value)}
            placeholder="Cari istilah, mis. Stun, pity, Quick Assist"
            className="border-border bg-surface w-full rounded-sm border px-3 py-2"
          />
        </label>
        <div role="group" aria-label="Filter kategori" className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={!kategori}
            onClick={() => set('kategori', '')}
            className={`rounded-sm border px-3 py-1.5 text-sm ${!kategori ? 'bg-accent text-accent-ink border-accent' : 'border-border text-muted'}`}
          >
            Semua
          </button>
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={kategori === c}
              onClick={() => set('kategori', kategori === c ? '' : c)}
              className={`rounded-sm border px-3 py-1.5 text-sm ${kategori === c ? 'bg-accent text-accent-ink border-accent' : 'border-border text-muted'}`}
            >
              {CATEGORY_LABEL[c]}
            </button>
          ))}
        </div>
      </div>

      <p className="text-muted mt-4 text-sm" role="status">
        {list.length} istilah ditampilkan
      </p>

      {list.length === 0 ? (
        <p className="mt-6">Tidak ada istilah yang cocok. Coba kata lain.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {list.map((t, i) => {
            const letter = t.term[0].toUpperCase()
            const showLetter = i === 0 || list[i - 1].term[0].toUpperCase() !== letter
            return (
              <li key={t.id}>
                {showLetter && (
                  <p className="font-display text-accent mt-4 text-2xl" aria-hidden="true">
                    {letter}
                  </p>
                )}
                <dl
                  id={`istilah-${t.id}`}
                  className={`border-border bg-surface rounded-md border p-4 ${fokus === t.id ? 'ring-accent ring-2' : ''}`}
                >
                  <dt className="font-semibold">
                    {t.term}{' '}
                    <span className="text-muted text-xs font-normal uppercase">
                      {CATEGORY_LABEL[t.category]}
                    </span>
                  </dt>
                  <dd className="mt-1">
                    {t.short}
                    {t.long && <span className="text-muted mt-1 block text-sm">{t.long}</span>}
                    {t.aliases.length > 0 && (
                      <span className="text-muted mt-1 block text-xs">
                        Juga disebut: {t.aliases.join(', ')}
                      </span>
                    )}
                    {t.related.length > 0 && (
                      <span className="mt-2 block text-sm">
                        Lihat juga:{' '}
                        {t.related.map((r, i) => (
                          <span key={r}>
                            {i > 0 && ', '}
                            <Link to={`/glosarium?istilah=${r}`} className="text-accent underline">
                              {getTerm(r)?.term ?? r}
                            </Link>
                          </span>
                        ))}
                      </span>
                    )}
                  </dd>
                </dl>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
