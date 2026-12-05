import { useState } from 'react'
import { useAppStore, type FontSize } from '@/lib/store'

const SIZES: [FontSize, string][] = [
  ['md', 'Normal'],
  ['lg', 'Besar'],
  ['xl', 'Sangat besar'],
]

export default function SettingsPage() {
  const s = useAppStore()
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <h1 className="font-display text-4xl uppercase">Pengaturan</h1>

      <fieldset className="space-y-2">
        <legend className="font-display text-2xl uppercase">Ukuran teks</legend>
        {SIZES.map(([v, l]) => (
          <label
            key={v}
            className="border-border bg-surface flex cursor-pointer items-center gap-3 rounded-md border p-3"
          >
            <input
              type="radio"
              name="font"
              checked={s.fontSize === v}
              onChange={() => s.setFontSize(v)}
              className="size-5"
            />
            {l}
          </label>
        ))}
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="font-display text-2xl uppercase">Tema</legend>
        {(['dark', 'light'] as const).map((t) => (
          <label
            key={t}
            className="border-border bg-surface flex cursor-pointer items-center gap-3 rounded-md border p-3"
          >
            <input
              type="radio"
              name="theme"
              checked={s.theme === t}
              onChange={() => s.setTheme(t)}
              className="size-5"
            />
            {t === 'dark' ? 'Gelap' : 'Terang'}
          </label>
        ))}
      </fieldset>

      <label className="border-border bg-surface flex cursor-pointer items-start gap-3 rounded-md border p-3">
        <input
          type="checkbox"
          checked={s.reduceMotion}
          onChange={(e) => s.setReduceMotion(e.target.checked)}
          className="mt-1 size-5"
        />
        <span>
          Kurangi animasi
          <span className="text-muted block text-sm">
            Mematikan transisi dan gerakan di seluruh situs.
          </span>
        </span>
      </label>

      <section className="space-y-3">
        <h2 className="font-display text-2xl uppercase">Data di perangkat ini</h2>
        <p className="text-muted text-sm">
          Progres bab, skor kuis, dan checklist tersimpan hanya di browsermu. Tidak ada akun dan
          tidak ada data yang dikirim.
        </p>
        {!confirming ? (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="border-border rounded-sm border px-4 py-2"
          >
            Hapus semua progres
          </button>
        ) : (
          <div role="alert" className="border-lumiflux space-y-3 rounded-md border p-4">
            <p>
              Semua progres bab, skor kuis, checklist, dan pengaturan akan dihapus dan tidak bisa
              dikembalikan.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  s.resetAll()
                  setConfirming(false)
                }}
                className="bg-accent text-accent-ink rounded-sm px-4 py-2 font-semibold"
              >
                Ya, hapus
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="border-border rounded-sm border px-4 py-2"
              >
                Batal
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
