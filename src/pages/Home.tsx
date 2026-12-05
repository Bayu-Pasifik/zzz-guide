import { Link } from 'react-router-dom'
import ProgressRing from '@/components/ProgressRing'
import { chapters } from '@/features/learn/chapters'
import { useAppStore } from '@/lib/store'

const FIRST_THREE = [
  {
    title: 'Pahami alurnya',
    body: 'Pukul musuh sampai Stun, lalu Chain Attack. Itu inti combat.',
    to: '/mulai/combat-dasar',
  },
  {
    title: 'Jangan buang Battery',
    body: 'Stamina penuh di 240. Habiskan untuk bahan Agent.',
    to: '/mulai/memulai',
  },
  {
    title: 'Bangun tim 3 peran',
    body: 'DPS utama, Stunner, Support. Mulai dari Agent gratis.',
    to: '/mulai/tim-dan-sinergi',
  },
]

const SHORTCUTS = [
  { to: '/glosarium', label: 'Glosarium' },
  { to: '/alat/checklist', label: 'Checklist hari ini' },
  { to: '/alat/agent-pertama', label: 'Kuis: Agent pertamaku' },
  { to: '/agent', label: 'Database Agent' },
]

export default function Home() {
  const completed = useAppStore((s) => s.completed)
  const done = chapters.filter((c) => completed.includes(c.slug)).length
  const next = chapters.find((c) => !completed.includes(c.slug))

  return (
    <div className="space-y-12">
      <section className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-accent text-sm font-semibold uppercase tracking-widest">
            Zenless Zone Zero
          </p>
          <h1 className="font-display mt-2 text-5xl leading-none uppercase sm:text-6xl">
            Panduan <span className="text-accent">pemula</span> dari nol
          </h1>
          <p className="text-muted mt-4 max-w-prose">
            Belajar combat, Agent, W-Engine, Drive Disc, gacha, dan rutinitas harian dalam bahasa
            Indonesia. Pendek, berurutan, dan bisa dipakai di HP.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/mulai"
              className="bg-accent text-accent-ink rounded-sm px-5 py-3 font-semibold"
            >
              Mulai dari nol
            </Link>
            <Link to="/agent" className="border-border rounded-sm border px-5 py-3 font-semibold">
              Lewati ke Agent
            </Link>
          </div>
        </div>
        <div className="border-border bg-surface rounded-md border p-5">
          <h2 className="font-semibold">Progres belajarmu</h2>
          <div className="mt-3 flex items-center gap-4">
            <ProgressRing value={done} total={chapters.length} label="Bab selesai" />
            <div className="text-sm">
              {next ? (
                <>
                  <p className="text-muted">Lanjutkan:</p>
                  <Link to={`/mulai/${next.slug}`} className="text-accent font-semibold underline">
                    Bab {next.order}: {next.title}
                  </Link>
                </>
              ) : chapters.length > 0 ? (
                <p>Semua bab selesai. Lanjutkan ke Database.</p>
              ) : (
                <p className="text-muted">Bab sedang disiapkan.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="tiga-hal">
        <h2 id="tiga-hal" className="font-display text-3xl uppercase">
          Kamu baru? Mulai 3 hal ini
        </h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {FIRST_THREE.map((c, i) => (
            <li key={c.to}>
              <Link
                to={c.to}
                className="border-border bg-surface hover:border-accent block h-full rounded-md border p-4"
              >
                <span className="font-display text-accent text-3xl" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="mt-1 block font-semibold">{c.title}</span>
                <span className="text-muted block text-sm">{c.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pintasan">
        <h2 id="pintasan" className="font-display text-3xl uppercase">
          Pintasan
        </h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {SHORTCUTS.map((s) => (
            <li key={s.to}>
              <Link
                to={s.to}
                className="border-border hover:border-accent rounded-sm border px-4 py-2"
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
