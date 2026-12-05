import { Link, useSearchParams } from 'react-router-dom'
import Art from '@/components/Art'
import { RarityBadge } from '@/components/Badges'
import { bangboo, filterBangboo } from './bangboo'

export default function BangbooListPage() {
  const [params, setParams] = useSearchParams()
  const f = { q: params.get('q') ?? '', rarity: params.get('rarity') ?? '' }
  const set = (k: string, v: string) => {
    const next = new URLSearchParams(params)
    if (v) next.set(k, v)
    else next.delete(k)
    setParams(next, { replace: true })
  }
  const shown = filterBangboo(bangboo, f)
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-4xl uppercase">Database Bangboo</h1>
        <p className="text-muted mt-1">
          Rekan keempat tim. Ringkasan skill A, B, dan C tiap Bangboo.
        </p>
      </header>
      <form
        role="search"
        aria-label="Filter Bangboo"
        className="grid max-w-md grid-cols-2 gap-3"
        onSubmit={(e) => e.preventDefault()}
      >
        <label className="flex flex-col gap-1 text-sm">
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
            <option value="S">Rank S</option>
            <option value="A">Rank A</option>
          </select>
        </label>
      </form>
      <p aria-live="polite" className="text-muted text-sm">
        {shown.length} dari {bangboo.length} Bangboo
      </p>
      {shown.length === 0 ? (
        <p className="border-border rounded-md border p-6 text-center">
          Tidak ada Bangboo yang cocok.
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {shown.map((b) => (
            <li key={b.slug}>
              <Link
                to={`/bangboo/${b.slug}`}
                className="border-border bg-surface hover:border-accent flex h-full items-center gap-3 rounded-md border p-3"
              >
                <Art group="bangboo" slug={b.slug} name={b.name} size={48} />
                <span className="space-y-1">
                  <span className="font-display block text-xl leading-none">{b.name}</span>
                  <span className="flex items-center gap-2">
                    <RarityBadge rarity={b.rarity} />
                    {!b.active && <span className="text-muted text-xs">skill belum lengkap</span>}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
