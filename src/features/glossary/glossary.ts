import raw from '@/data/glossary.json'
import { GlossaryList, type GlossaryTerm } from '@/lib/schema'

export const glossary: GlossaryTerm[] = GlossaryList.parse(raw).sort((a, b) =>
  a.term.localeCompare(b.term, 'id'),
)

export const CATEGORY_LABEL: Record<GlossaryTerm['category'], string> = {
  dasar: 'Dasar',
  combat: 'Combat',
  karakter: 'Karakter',
  perlengkapan: 'Perlengkapan',
  gacha: 'Gacha',
  mode: 'Mode game',
  ekonomi: 'Ekonomi',
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()

export function getTerm(id: string, list: GlossaryTerm[] = glossary) {
  return list.find((t) => t.id === id)
}

export function filterTerms(
  list: GlossaryTerm[],
  query: string,
  category?: GlossaryTerm['category'],
): GlossaryTerm[] {
  const q = norm(query)
  return list.filter((t) => {
    if (category && t.category !== category) return false
    if (!q) return true
    return [t.term, ...t.aliases, t.short].some((s) => norm(s).includes(q))
  })
}
