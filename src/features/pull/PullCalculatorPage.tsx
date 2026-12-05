import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BANNERS, POLY_PER_PULL, calculate, validate, type Banner } from './pull'

function Num({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-muted">{label}</span>
      <input
        inputMode="numeric"
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/[^\d]/g, ''))}
        className="border-border bg-surface rounded-sm border px-2 py-2"
      />
    </label>
  )
}

export default function PullCalculatorPage() {
  const [banner, setBanner] = useState<Banner>('agent')
  const [tickets, setTickets] = useState('0')
  const [poly, setPoly] = useState('0')
  const [pity, setPity] = useState('0')
  const [guaranteed, setGuaranteed] = useState(false)

  const input = {
    banner,
    tickets: Number(tickets || 0),
    polychrome: Number(poly || 0),
    pityCount: Number(pity || 0),
    guaranteed: BANNERS[banner].featuredGuaranteed ? true : guaranteed,
  }
  const error = validate(input)
  const r = error ? null : calculate(input)

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <h1 className="font-display text-4xl uppercase">Kalkulator tarikan</h1>
        <p className="text-muted mt-1">
          Hitung berapa tarikan yang kamu punya dan berapa yang dibutuhkan untuk garansi. Angka pity
          mengikuti{' '}
          <Link to="/mulai/ekonomi-dan-gacha" className="text-accent underline">
            bab Ekonomi dan gacha
          </Link>
          .
        </p>
      </header>
      <form className="grid gap-3 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-muted">Banner</span>
          <select
            value={banner}
            onChange={(e) => setBanner(e.target.value as Banner)}
            className="border-border bg-surface rounded-sm border px-2 py-2"
          >
            {Object.entries(BANNERS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label} (pity {v.pity})
              </option>
            ))}
          </select>
        </label>
        <Num label="Tiket (Master Tape / Encrypted)" value={tickets} onChange={setTickets} />
        <Num label="Polychrome" value={poly} onChange={setPoly} />
        <Num label="Tarikan sejak S terakhir (pity saat ini)" value={pity} onChange={setPity} />
        {!BANNERS[banner].featuredGuaranteed && (
          <label className="flex items-center gap-3 text-sm sm:col-span-2">
            <input
              type="checkbox"
              checked={guaranteed}
              onChange={(e) => setGuaranteed(e.target.checked)}
              className="size-5"
            />
            S terakhirku meleset dari unggulan (S berikutnya pasti unggulan)
          </label>
        )}
      </form>

      <div aria-live="polite" className="space-y-3">
        {error && (
          <p role="alert" className="border-lumiflux text-lumiflux rounded-md border p-3">
            {error}
          </p>
        )}
        {r && (
          <section className="border-border bg-surface space-y-2 rounded-md border p-4">
            <p>
              Tarikan tersedia: <strong>{r.available}</strong> ({POLY_PER_PULL} Polychrome per
              tarikan).
            </p>
            <p>
              S berikutnya dijamin dalam <strong>{r.toNextS}</strong> tarikan:{' '}
              {r.nextSReachable ? 'cukup.' : `kurang ${r.toNextS - r.available} tarikan.`}
            </p>
            <p>
              Unggulan dijamin paling lama dalam <strong>{r.toFeaturedWorst}</strong> tarikan:{' '}
              {r.featuredReachable
                ? 'cukup, bahkan di kasus terburuk.'
                : `kurang ${r.shortfallForFeatured} tarikan (sekitar ${r.shortfallPolychrome.toLocaleString('id-ID')} Polychrome).`}
            </p>
          </section>
        )}
      </div>
      <p className="text-muted text-sm">
        Ini batas atas garansi, bukan prediksi. Hasil nyata bisa lebih cepat. Peluang sebenarnya cek
        di menu gacha game.
      </p>
    </div>
  )
}
