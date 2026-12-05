import { Link, useSearchParams } from 'react-router-dom'
import { agents } from '@/features/agents/agents'
import { discs, filterDiscs } from './discs'

export default function DiscListPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const shown = filterDiscs(discs, q)
  const recommended = new Set(agents.flatMap((a) => a.detail?.discSets ?? []))
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-4xl uppercase">Database Drive Disc</h1>
        <p className="text-muted mt-1">
          Set Drive Disc dengan bonus 2pc dan ringkasan 4pc. Bintang berarti direkomendasikan untuk
          Agent pemula.
        </p>
      </header>
      <label className="flex max-w-sm flex-col gap-1 text-sm">
        <span className="text-muted">Cari set</span>
        <input
          type="search"
          value={q}
          onChange={(e) => {
            const next = new URLSearchParams(params)
            if (e.target.value) next.set('q', e.target.value)
            else next.delete('q')
            setParams(next, { replace: true })
          }}
          className="border-border bg-surface rounded-sm border px-2 py-2"
        />
      </label>
      <p aria-live="polite" className="text-muted text-sm">
        {shown.length} dari {discs.length} set
      </p>
      {shown.length === 0 ? (
        <p className="border-border rounded-md border p-6 text-center">Tidak ada set yang cocok.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {shown.map((d) => (
            <li key={d.slug}>
              <Link
                to={`/drive-disc/${d.slug}`}
                className="border-border bg-surface hover:border-accent block h-full space-y-1 rounded-md border p-3"
              >
                <span className="font-display block text-xl leading-none">
                  {d.name}
                  {recommended.has(d.slug) && (
                    <span className="text-lumiflux ml-1">
                      <span aria-hidden="true">★</span>
                      <span className="sr-only"> direkomendasikan</span>
                    </span>
                  )}
                </span>
                <span className="text-muted block text-sm">2pc: {d.twoPiece}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
