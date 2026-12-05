import raw from '@/data/bangboo.json'
import { BangbooList, type Bangboo } from '@/lib/schema'

export const bangboo: Bangboo[] = BangbooList.parse(raw)

export function getBangboo(slug: string) {
  return bangboo.find((b) => b.slug === slug)
}

export function filterBangboo(list: Bangboo[], f: { q: string; rarity: string }) {
  const q = f.q.trim().toLowerCase()
  return list.filter(
    (b) => (!q || b.name.toLowerCase().includes(q)) && (!f.rarity || b.rarity === f.rarity),
  )
}
