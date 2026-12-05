import { Link, useParams } from 'react-router-dom'
import Art from '@/components/Art'
import { AttributeBadge, RarityBadge, SpecialtyBadge } from '@/components/Badges'
import PatchBadge from '@/components/PatchBadge'
import { getAgent } from './agents'

const pretty = (slug: string) =>
  slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="font-display text-2xl uppercase">{title}</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </section>
  )
}

export default function AgentDetailPage() {
  const { slug = '' } = useParams()
  const agent = getAgent(slug)

  if (!agent) {
    return (
      <div className="space-y-3">
        <h1 className="font-display text-4xl uppercase">Agent tidak ditemukan</h1>
        <Link to="/agent" className="text-accent underline">
          Kembali ke daftar Agent
        </Link>
      </div>
    )
  }
  const d = agent.detail

  return (
    <article className="mx-auto max-w-5xl space-y-8">
      <nav aria-label="Remah roti" className="text-muted text-sm">
        <Link to="/agent" className="underline">
          Agent
        </Link>{' '}
        / {agent.name}
      </nav>

      <header className="flex items-start gap-4">
        <Art
          group="agents"
          slug={agent.slug}
          name={agent.name}
          attribute={agent.attribute}
          size={96}
        />
        <div className="space-y-2">
          <h1 className="font-display text-5xl leading-none uppercase">{agent.name}</h1>
          <div className="flex flex-wrap gap-1.5">
            <RarityBadge rarity={agent.rarity} />
            <AttributeBadge attribute={agent.attribute} />
            {agent.specialty && <SpecialtyBadge specialty={agent.specialty} />}
          </div>
          {agent.faction && <p className="text-muted text-sm">Faksi: {agent.faction}</p>}
          <PatchBadge
            patch={agent.patch}
            verifiedAt={agent.verifiedAt}
            confidence={agent.confidence}
          />
        </div>
      </header>

      {!d ? (
        <p className="border-border rounded-md border p-4">
          Detail Agent ini belum ditulis. Data dasar di atas berasal dari sumber acuan.
        </p>
      ) : (
        <>
          <section className="border-border bg-surface rounded-md border p-4">
            <h2 className="font-display text-2xl uppercase">
              Cocok untuk pemula? <span className="text-accent">{d.beginnerScore}/5</span>
            </h2>
            <p className="mt-1">{d.beginnerReason}</p>
            {d.free && <p className="text-muted mt-2 text-sm">{d.free}</p>}
          </section>

          <section>
            <h2 className="font-display text-2xl uppercase">Peran di tim</h2>
            <p className="mt-1">{d.role}</p>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <List title="Kelebihan" items={d.pros} />
            <List title="Kekurangan" items={d.cons} />
          </div>

          <section className="space-y-3">
            <h2 className="font-display text-2xl uppercase">Kemampuan pasif</h2>
            <p>
              <strong>Core Passive, {d.coreSkill.name}.</strong> {d.coreSkill.summary}
            </p>
            <p>
              <strong>
                Additional Ability{d.additionalAbility.name ? `, ${d.additionalAbility.name}` : ''}.
              </strong>{' '}
              {d.additionalAbility.summary}
            </p>
          </section>

          <section className="grid gap-6 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl uppercase">W-Engine yang cocok</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {d.engines.map((e) => (
                  <li key={e} className="border-border rounded-sm border px-2 py-1 text-sm">
                    {pretty(e)}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl uppercase">Set Drive Disc</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {d.discSets.map((s) => (
                  <li key={s} className="border-border rounded-sm border px-2 py-1 text-sm">
                    {pretty(s)}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl uppercase">Sinergi tim</h2>
            <p className="mt-1">{d.synergy.join(', ')}</p>
          </section>

          {d.tips.length > 0 && <List title="Tips" items={d.tips} />}
        </>
      )}

      <footer className="text-muted border-border border-t pt-4 text-xs">
        <p>Sumber (ditulis ulang dengan kata sendiri):</p>
        <ul className="mt-1 space-y-0.5">
          {agent.sources.map((s) => (
            <li key={s}>
              <a href={s} target="_blank" rel="noreferrer" className="underline">
                {new URL(s).hostname}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </article>
  )
}
