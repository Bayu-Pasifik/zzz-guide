import { Link, useParams } from 'react-router-dom'
import Art from '@/components/Art'
import { RarityBadge } from '@/components/Badges'
import PatchBadge from '@/components/PatchBadge'
import { getBangboo } from './bangboo'

export default function BangbooDetailPage() {
  const { slug = '' } = useParams()
  const b = getBangboo(slug)
  if (!b) {
    return (
      <div className="space-y-3">
        <h1 className="font-display text-4xl uppercase">Bangboo tidak ditemukan</h1>
        <Link to="/bangboo" className="text-accent underline">
          Kembali ke daftar Bangboo
        </Link>
      </div>
    )
  }
  return (
    <article className="mx-auto max-w-5xl space-y-6">
      <nav aria-label="Remah roti" className="text-muted text-sm">
        <Link to="/bangboo" className="underline">
          Bangboo
        </Link>{' '}
        / {b.name}
      </nav>
      <header className="flex items-start gap-4">
        <Art group="bangboo" slug={b.slug} name={b.name} size={80} />
        <div className="space-y-2">
          <h1 className="font-display text-5xl leading-none uppercase">{b.name}</h1>
          <RarityBadge rarity={b.rarity} />
          <div>
            <PatchBadge patch={b.patch} verifiedAt={b.verifiedAt} confidence={b.confidence} />
          </div>
        </div>
      </header>
      {!b.active ? (
        <p className="border-border rounded-md border p-4">
          Skill Bangboo ini belum terbaca dari sumber kami. Cek di layar Bangboo dalam game.
        </p>
      ) : (
        <dl className="space-y-4">
          <div className="border-border bg-surface rounded-md border p-4">
            <dt className="font-display text-2xl uppercase">Skill A (aktif otomatis)</dt>
            <dd className="mt-1">{b.active.summary}</dd>
          </div>
          {b.passive && (
            <div className="border-border bg-surface rounded-md border p-4">
              <dt className="font-display text-2xl uppercase">Skill B (pasif bersyarat)</dt>
              <dd className="mt-1">{b.passive.summary}</dd>
              {b.passive.condition && (
                <dd className="text-muted mt-1 text-sm">Syarat: {b.passive.condition}</dd>
              )}
            </div>
          )}
          {b.chain && (
            <div className="border-border bg-surface rounded-md border p-4">
              <dt className="font-display text-2xl uppercase">Skill C (Chain Attack)</dt>
              <dd className="mt-1">{b.chain.summary}</dd>
            </div>
          )}
        </dl>
      )}
      <footer className="text-muted border-border border-t pt-4 text-xs">
        Sumber:{' '}
        {b.sources.map((s) => (
          <a key={s} href={s} target="_blank" rel="noreferrer" className="underline">
            {new URL(s).hostname}
          </a>
        ))}
        . Ringkasan ditulis ulang; angka bisa naik per level.
      </footer>
    </article>
  )
}
