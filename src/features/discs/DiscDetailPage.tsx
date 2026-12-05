import { Link, useParams } from 'react-router-dom'
import PatchBadge from '@/components/PatchBadge'
import { agents } from '@/features/agents/agents'
import { getDisc } from './discs'

export default function DiscDetailPage() {
  const { slug = '' } = useParams()
  const disc = getDisc(slug)
  if (!disc) {
    return (
      <div className="space-y-3">
        <h1 className="font-display text-4xl uppercase">Set tidak ditemukan</h1>
        <Link to="/drive-disc" className="text-accent underline">
          Kembali ke daftar Drive Disc
        </Link>
      </div>
    )
  }
  const users = agents.filter((a) => a.detail?.discSets.includes(disc.slug))
  return (
    <article className="mx-auto max-w-5xl space-y-6">
      <nav aria-label="Remah roti" className="text-muted text-sm">
        <Link to="/drive-disc" className="underline">
          Drive Disc
        </Link>{' '}
        / {disc.name}
      </nav>
      <header className="space-y-2">
        <h1 className="font-display text-5xl leading-none uppercase">{disc.name}</h1>
        <PatchBadge patch={disc.patch} verifiedAt={disc.verifiedAt} confidence={disc.confidence} />
      </header>
      <section className="grid gap-4 md:grid-cols-2">
        <div className="border-border bg-surface rounded-md border p-4">
          <h2 className="font-display text-2xl uppercase">Bonus 2pc</h2>
          <p className="mt-1">{disc.twoPiece}</p>
        </div>
        <div className="border-border bg-surface rounded-md border p-4">
          <h2 className="font-display text-2xl uppercase">Bonus 4pc (ringkas)</h2>
          <p className="mt-1">{disc.fourPiece}</p>
        </div>
      </section>
      <section>
        <h2 className="font-display text-2xl uppercase">Direkomendasikan untuk</h2>
        {users.length === 0 ? (
          <p className="text-muted mt-1">Belum ada Agent pemula yang merekomendasikan set ini.</p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-2">
            {users.map((a) => (
              <li key={a.slug}>
                <Link
                  to={`/agent/${a.slug}`}
                  className="border-border hover:border-accent rounded-sm border px-2 py-1 text-sm"
                >
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
      <footer className="text-muted border-border border-t pt-4 text-xs">
        Sumber:{' '}
        {disc.sources.map((s) => (
          <a key={s} href={s} target="_blank" rel="noreferrer" className="underline">
            {new URL(s).hostname}
          </a>
        ))}
        . Efek ditulis ulang ringkas; cek angka tepat di game.
      </footer>
    </article>
  )
}
