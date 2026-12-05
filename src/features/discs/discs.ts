import raw from '@/data/discs.json'
import { DiscSetList, type DiscSet } from '@/lib/schema'

export const discs: DiscSet[] = DiscSetList.parse(raw)

export function getDisc(slug: string) {
  return discs.find((d) => d.slug === slug)
}

export function filterDiscs(list: DiscSet[], q: string) {
  const s = q.trim().toLowerCase()
  return s ? list.filter((d) => d.name.toLowerCase().includes(s)) : list
}
