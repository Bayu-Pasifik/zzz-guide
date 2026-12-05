import { ATTRIBUTE_LABEL, SPECIALTY_LABEL } from '@/features/agents/agents'
import type { Attribute, Specialty } from '@/lib/schema'

const base = 'inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-xs font-medium'

/** Warna tidak jadi satu-satunya penanda: selalu ada teks label. */
export function AttributeBadge({ attribute }: { attribute: Attribute }) {
  const color = attribute === 'unknown' ? 'var(--muted)' : `var(--attr-${attribute})`
  return (
    <span className={base} style={{ borderColor: color, color }}>
      <span
        aria-hidden="true"
        className="inline-block size-2 rounded-full"
        style={{ background: color }}
      />
      {ATTRIBUTE_LABEL[attribute]}
    </span>
  )
}

export function SpecialtyBadge({ specialty }: { specialty: Specialty }) {
  return <span className={`${base} border-border text-fg`}>{SPECIALTY_LABEL[specialty]}</span>
}

export function RarityBadge({ rarity }: { rarity: 'S' | 'A' | 'B' | 'U' }) {
  const label = rarity === 'U' ? 'Belum pasti' : `Rank ${rarity}`
  const strong = rarity === 'S'
  return (
    <span
      className={`${base} ${strong ? 'border-lumiflux text-lumiflux' : 'border-border text-muted'}`}
    >
      {label}
    </span>
  )
}
