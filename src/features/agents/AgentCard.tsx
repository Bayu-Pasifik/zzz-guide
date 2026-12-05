import { Link } from 'react-router-dom'
import Art from '@/components/Art'
import { AttributeBadge, RarityBadge, SpecialtyBadge } from '@/components/Badges'
import type { Agent } from '@/lib/schema'

export default function AgentCard({ agent }: { agent: Agent }) {
  return (
    <Link
      to={`/agent/${agent.slug}`}
      className="border-border bg-surface hover:border-accent flex h-full gap-3 rounded-md border p-3"
    >
      <Art
        group="agents"
        slug={agent.slug}
        name={agent.name}
        attribute={agent.attribute}
        size={56}
      />
      <span className="min-w-0 space-y-1.5">
        <span className="font-display block text-xl leading-none">{agent.name}</span>
        <span className="flex flex-wrap gap-1.5">
          <RarityBadge rarity={agent.rarity} />
          <AttributeBadge attribute={agent.attribute} />
          {agent.specialty && <SpecialtyBadge specialty={agent.specialty} />}
        </span>
        {agent.detail && (
          <span className="text-muted block text-xs">
            Skor pemula: {agent.detail.beginnerScore}/5
          </span>
        )}
      </span>
    </Link>
  )
}
