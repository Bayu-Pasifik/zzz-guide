import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { formatDuration, dayKey, msUntilDailyReset, weekKey } from '@/lib/reset'
import { useAppStore } from '@/lib/store'
import { ITEMS, type ChecklistItem } from './items'

const SERVERS: [string, number][] = [
  ['Asia (UTC+8)', 8],
  ['Eropa (UTC+1)', 1],
  ['Amerika (UTC-5)', -5],
]

function useNow(intervalMs = 30_000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
  return now
}

export default function ChecklistPage() {
  const { checklist, tick, untick, serverOffset, resetHour, setServerOffset, setResetHour } =
    useAppStore()
  const now = useNow()
  const keys = {
    daily: dayKey(now, serverOffset, resetHour),
    weekly: weekKey(now, serverOffset, resetHour),
  }
  const done = (it: ChecklistItem) => checklist[it.id] === keys[it.period]
  const toggle = (it: ChecklistItem) => (done(it) ? untick(it.id) : tick(it.id, keys[it.period]))

  const section = (period: 'daily' | 'weekly', title: string) => {
    const items = ITEMS.filter((i) => i.period === period)
    const core = items.filter((i) => !i.optional)
    const doneCore = core.filter(done).length
    return (
      <section aria-labelledby={`h-${period}`} className="space-y-3">
        <h2 id={`h-${period}`} className="font-display text-3xl uppercase">
          {title}{' '}
          <span className="text-accent text-xl">
            {doneCore}/{core.length}
          </span>
        </h2>
        <ul className="space-y-2">
          {items.map((it) => (
            <li key={it.id}>
              <label className="border-border bg-surface flex cursor-pointer items-start gap-3 rounded-md border p-3">
                <input
                  type="checkbox"
                  checked={done(it)}
                  onChange={() => toggle(it)}
                  className="mt-1 size-5"
                />
                <span>
                  <span className={done(it) ? 'text-muted line-through' : ''}>{it.label}</span>
                  {it.optional && <span className="text-muted ml-2 text-xs">(opsional)</span>}
                  {it.hint && <span className="text-muted block text-sm">{it.hint}</span>}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </section>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="font-display text-4xl uppercase">Checklist hari ini</h1>
        <p className="text-muted mt-1">
          Centang tersimpan di perangkatmu dan otomatis kosong lagi saat reset server. Reset harian
          berikutnya dalam{' '}
          <strong>{formatDuration(msUntilDailyReset(now, serverOffset, resetHour))}</strong>.
        </p>
      </header>

      <fieldset className="border-border grid gap-3 rounded-md border p-4 sm:grid-cols-2">
        <legend className="px-2 text-sm">Zona waktu server</legend>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-muted">Server</span>
          <select
            value={serverOffset}
            onChange={(e) => setServerOffset(Number(e.target.value))}
            className="border-border bg-surface rounded-sm border px-2 py-2"
          >
            {SERVERS.map(([l, v]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-muted">Jam reset (waktu server)</span>
          <select
            value={resetHour}
            onChange={(e) => setResetHour(Number(e.target.value))}
            className="border-border bg-surface rounded-sm border px-2 py-2"
          >
            <option value={4}>04:00</option>
            <option value={5}>05:00</option>
          </select>
        </label>
        <p className="text-muted text-xs sm:col-span-2">
          Sumber berbeda menyebut 04:00 atau 05:00. Cocokkan dengan jam reset di layar Errand dalam
          game. Pemain Indonesia umumnya memakai server Asia.
        </p>
      </fieldset>

      {section('daily', 'Harian')}
      {section('weekly', 'Mingguan (reset Senin)')}

      <p className="text-muted text-sm">
        Penjelasan tiap tugas ada di{' '}
        <Link to="/mulai/rutinitas" className="text-accent underline">
          bab Rutinitas
        </Link>
        .
      </p>
    </div>
  )
}
