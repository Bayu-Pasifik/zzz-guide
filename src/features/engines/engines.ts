import raw from '@/data/engines.json'
import { EngineList, type Engine } from '@/lib/schema'

export const engines: Engine[] = EngineList.parse(raw)

export function getEngine(slug: string) {
  return engines.find((e) => e.slug === slug)
}

export function filterEngines(list: Engine[], f: { q: string; rarity: string; specialty: string }) {
  const q = f.q.trim().toLowerCase()
  return list.filter(
    (e) =>
      (!q || e.name.toLowerCase().includes(q)) &&
      (!f.rarity || e.rarity === f.rarity) &&
      (!f.specialty || e.specialty === f.specialty),
  )
}
