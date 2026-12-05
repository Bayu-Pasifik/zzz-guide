import { Link, useParams } from 'react-router-dom'
import { RarityBadge, SpecialtyBadge } from '@/components/Badges'
import Art from '@/components/Art'
import PatchBadge from '@/components/PatchBadge'
import { agents } from '@/features/agents/agents'
import { getEngine } from './engines'

export default function EngineDetailPage() {
  const { slug = '' } = useParams()
  const engine = getEngine(slug)
  if (!engine) {
    return (
      <div className="space-y-3">
        <h1 className="font-display text-4xl uppercase">W-Engine tidak ditemukan</h1>
        <Link to="/w-engine" className="text-accent underline">
          Kembali ke daftar W-Engine
        </Link>
      </div>
    )
  }
  const users = agents.filter((a) => a.detail?.engines.includes(engine.slug))
  return (
    <article className="mx-auto max-w-5xl space-y-6">
      <nav aria-label="Remah roti" className="text-muted text-sm">
        <Link to="/w-engine" className="underline">
          W-Engine
        </Link>{' '}
        / {engine.name}
      </nav>
      <header className="space-y-2">
        <Art group="engines" slug={engine.slug} name={engine.name} size={96} />
        <h1 className="font-display text-5xl leading-none uppercase">{engine.name}</h1>
        <div className="flex flex-wrap gap-1.5">
          <RarityBadge rarity={engine.rarity} />
          <SpecialtyBadge specialty={engine.specialty} />
        </div>
        <PatchBadge
          patch={engine.patch}
          verifiedAt={engine.verifiedAt}
          confidence={engine.confidence}
        />
      </header>
      <section>
        <h2 className="font-display text-2xl uppercase">Ringkasan</h2>
        <p className="mt-1">
          {engine.secondaryStat ? `Stat sekunder pada level 60: ${engine.secondaryStat}. ` : ''}
          Pasif engine ini hanya optimal untuk Agent dengan spesialisasi yang sama. Deskripsi pasif
          lengkap belum ditulis; cek di layar W-Engine dalam game.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl uppercase">Direkomendasikan untuk</h2>
        {users.length === 0 ? (
          <p className="text-muted mt-1">
            Belum ada Agent pemula yang merekomendasikan engine ini.
          </p>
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
        {engine.sources.map((s) => (
          <a key={s} href={s} target="_blank" rel="noreferrer" className="underline">
            {new URL(s).hostname}
          </a>
        ))}
      </footer>
    </article>
  )
}
