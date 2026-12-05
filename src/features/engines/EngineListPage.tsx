import { Link, useSearchParams } from 'react-router-dom'
import Art from '@/components/Art'
import { RarityBadge, SpecialtyBadge } from '@/components/Badges'
import { SPECIALTY_LABEL, agents } from '@/features/agents/agents'
import { engines, filterEngines } from './engines'

export default function EngineListPage() {
  const [params, setParams] = useSearchParams()
  const f = {
    q: params.get('q') ?? '',
    rarity: params.get('rarity') ?? '',
    specialty: params.get('specialty') ?? '',
  }
  const set = (k: string, v: string) => {
    const next = new URLSearchParams(params)
    if (v) next.set(k, v)
    else next.delete(k)
    setParams(next, { replace: true })
  }
  const shown = filterEngines(engines, f)
  const recommended = new Set(agents.flatMap((a) => a.detail?.engines ?? []))

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-4xl uppercase">Database W-Engine</h1>
        <p className="text-muted mt-1">
          Cocokkan spesialisasi engine dengan Agent. Tanda bintang berarti direkomendasikan untuk
          salah satu Agent pemula.
        </p>
      </header>
      <form
        role="search"
        aria-label="Filter W-Engine"
        className="grid grid-cols-3 gap-3"
        onSubmit={(e) => e.preventDefault()}
      >
        <label className="col-span-3 flex flex-col gap-1 text-sm sm:col-span-1">
          <span className="text-muted">Cari nama</span>
          <input
            type="search"
            value={f.q}
            onChange={(e) => set('q', e.target.value)}
            className="border-border bg-surface rounded-sm border px-2 py-2"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-muted">Rarity</span>
          <select
            value={f.rarity}
            onChange={(e) => set('rarity', e.target.value)}
            className="border-border bg-surface rounded-sm border px-2 py-2"
          >
            <option value="">Semua</option>
            {['S', 'A', 'B'].map((r) => (
              <option key={r} value={r}>
                Rank {r}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-muted">Spesialisasi</span>
          <select
            value={f.specialty}
            onChange={(e) => set('specialty', e.target.value)}
            className="border-border bg-surface rounded-sm border px-2 py-2"
          >
            <option value="">Semua</option>
            {Object.entries(SPECIALTY_LABEL).map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
      </form>
      <p aria-live="polite" className="text-muted text-sm">
        {shown.length} dari {engines.length} W-Engine
      </p>
      {shown.length === 0 ? (
        <p className="border-border rounded-md border p-6 text-center">
          Tidak ada W-Engine yang cocok.
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {shown.map((e) => (
            <li key={e.slug}>
              <Link
                to={`/w-engine/${e.slug}`}
                className="border-border bg-surface hover:border-accent block h-full space-y-1.5 rounded-md border p-3"
              >
                <Art group="engines" slug={e.slug} name={e.name} size={64} />
                <span className="font-display block text-xl leading-none">
                  {e.name}
                  {recommended.has(e.slug) && (
                    <span
                      className="text-lumiflux ml-1"
                      title="Direkomendasikan untuk Agent pemula"
                    >
                      <span aria-hidden="true">★</span>
                      <span className="sr-only"> direkomendasikan</span>
                    </span>
                  )}
                </span>
                <span className="flex flex-wrap gap-1.5">
                  <RarityBadge rarity={e.rarity} />
                  <SpecialtyBadge specialty={e.specialty} />
                </span>
                {e.secondaryStat && (
                  <span className="text-muted block text-xs">Stat sekunder: {e.secondaryStat}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
