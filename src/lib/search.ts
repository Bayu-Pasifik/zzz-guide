import Fuse from 'fuse.js'
import { agents } from '@/features/agents/agents'
import { bangboo } from '@/features/bangboo/bangboo'
import { discs } from '@/features/discs/discs'
import { engines } from '@/features/engines/engines'
import { chapters } from '@/features/learn/chapters'
import glossaryRaw from '@/data/glossary.json'
import { GlossaryList } from '@/lib/schema'

export type SearchKind = 'Bab' | 'Glosarium' | 'Agent' | 'W-Engine' | 'Drive Disc' | 'Bangboo'

export interface SearchDoc {
  id: string
  kind: SearchKind
  title: string
  text: string
  to: string
}

export function buildDocs(): SearchDoc[] {
  const glossary = GlossaryList.parse(glossaryRaw)
  return [
    ...chapters.map((c) => ({
      id: `bab:${c.slug}`,
      kind: 'Bab' as const,
      title: c.title,
      text: c.summary,
      to: `/mulai/${c.slug}`,
    })),
    ...glossary.map((g) => ({
      id: `glo:${g.id}`,
      kind: 'Glosarium' as const,
      title: g.term,
      text: `${g.aliases.join(' ')} ${g.short}`,
      to: `/glosarium#${g.id}`,
    })),
    ...agents.map((a) => ({
      id: `agent:${a.slug}`,
      kind: 'Agent' as const,
      title: a.name,
      text: [a.attribute, a.specialty, a.faction].filter(Boolean).join(' '),
      to: `/agent/${a.slug}`,
    })),
    ...engines.map((e) => ({
      id: `eng:${e.slug}`,
      kind: 'W-Engine' as const,
      title: e.name,
      text: `${e.specialty} ${e.rarity}`,
      to: `/w-engine/${e.slug}`,
    })),
    ...discs.map((d) => ({
      id: `disc:${d.slug}`,
      kind: 'Drive Disc' as const,
      title: d.name,
      text: d.twoPiece,
      to: `/drive-disc/${d.slug}`,
    })),
    ...bangboo.map((b) => ({
      id: `bb:${b.slug}`,
      kind: 'Bangboo' as const,
      title: b.name,
      text: b.rarity,
      to: `/bangboo/${b.slug}`,
    })),
  ]
}

export function createSearch(docs: SearchDoc[] = buildDocs()) {
  const fuse = new Fuse(docs, {
    keys: [
      { name: 'title', weight: 3 },
      { name: 'text', weight: 1 },
    ],
    threshold: 0.3,
    ignoreLocation: true,
    minMatchCharLength: 2,
  })
  return (q: string, limit = 8) =>
    q.trim().length < 2 ? [] : fuse.search(q.trim(), { limit }).map((r) => r.item)
}
