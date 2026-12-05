import { useSearchParams } from 'react-router-dom'
import AgentCard from './AgentCard'
import { ATTRIBUTE_LABEL, SPECIALTY_LABEL, agents } from './agents'
import { EMPTY_FILTERS, factionsOf, filterAgents, type AgentFilters } from './filter'

const KEYS = Object.keys(EMPTY_FILTERS) as (keyof AgentFilters)[]

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: [string, string][]
}) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-muted">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border-border bg-surface rounded-sm border px-2 py-2"
      >
        <option value="">Semua</option>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  )
}

export default function AgentListPage() {
  const [params, setParams] = useSearchParams()
  const filters = Object.fromEntries(
    KEYS.map((k) => [k, params.get(k) ?? '']),
  ) as unknown as AgentFilters
  const set = (k: keyof AgentFilters, v: string) => {
    const next = new URLSearchParams(params)
    if (v) next.set(k, v)
    else next.delete(k)
    setParams(next, { replace: true })
  }
  const shown = filterAgents(agents, filters)
  const active = KEYS.some((k) => filters[k])

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-4xl uppercase">Database Agent</h1>
        <p className="text-muted mt-1">
          Seluruh roster. Agent dengan skor pemula sudah dibahas lengkap; sisanya baru data dasar.
        </p>
      </header>

      <form
        role="search"
        aria-label="Filter Agent"
        className="grid grid-cols-2 gap-3 md:grid-cols-5"
        onSubmit={(e) => e.preventDefault()}
      >
        <label className="col-span-2 flex flex-col gap-1 text-sm md:col-span-1">
          <span className="text-muted">Cari nama</span>
          <input
            type="search"
            value={filters.q}
            onChange={(e) => set('q', e.target.value)}
            className="border-border bg-surface rounded-sm border px-2 py-2"
          />
        </label>
        <Select
          label="Atribut"
          value={filters.attribute}
          onChange={(v) => set('attribute', v)}
          options={Object.entries(ATTRIBUTE_LABEL).filter(([k]) => k !== 'unknown')}
        />
        <Select
          label="Spesialisasi"
          value={filters.specialty}
          onChange={(v) => set('specialty', v)}
          options={Object.entries(SPECIALTY_LABEL)}
        />
        <Select
          label="Rarity"
          value={filters.rarity}
          onChange={(v) => set('rarity', v)}
          options={[
            ['S', 'Rank S'],
            ['A', 'Rank A'],
          ]}
        />
        <Select
          label="Faksi"
          value={filters.faction}
          onChange={(v) => set('faction', v)}
          options={factionsOf(agents).map((f) => [f, f])}
        />
      </form>

      <p aria-live="polite" className="text-muted text-sm">
        {shown.length} dari {agents.length} Agent
        {active && (
          <button
            type="button"
            onClick={() => setParams({}, { replace: true })}
            className="text-accent ml-3 underline"
          >
            Atur ulang filter
          </button>
        )}
      </p>

      {shown.length === 0 ? (
        <p className="border-border rounded-md border p-6 text-center">
          Tidak ada Agent yang cocok. Coba longgarkan filter.
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {shown.map((a) => (
            <li key={a.slug}>
              <AgentCard agent={a} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
