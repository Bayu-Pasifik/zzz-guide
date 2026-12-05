import type { Confidence } from '@/lib/schema'

export default function PatchBadge({
  patch,
  verifiedAt,
  confidence,
}: {
  patch: string
  verifiedAt: string
  confidence: Confidence
}) {
  const ok = confidence === 'terverifikasi'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-xs ${
        ok ? 'border-accent text-accent' : 'border-lumiflux text-lumiflux'
      }`}
      title={`Diperiksa terhadap patch ${patch} pada ${verifiedAt}`}
    >
      <span aria-hidden="true">{ok ? '✔' : '↻'}</span>
      Patch {patch}
      <span className="sr-only">, {ok ? 'terverifikasi' : 'perlu diverifikasi di dalam game'}</span>
      {!ok && <span aria-hidden="true">· cek in-game</span>}
    </span>
  )
}
