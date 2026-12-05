import type { Agent } from '@/lib/schema'

export interface AgentFilters {
  q: string
  attribute: string
  specialty: string
  rarity: string
  faction: string
}

export const EMPTY_FILTERS: AgentFilters = {
  q: '',
  attribute: '',
  specialty: '',
  rarity: '',
  faction: '',
}

export function filterAgents(list: Agent[], f: AgentFilters): Agent[] {
  const q = f.q.trim().toLowerCase()
  return list.filter(
    (a) =>
      (!q || a.name.toLowerCase().includes(q)) &&
      (!f.attribute || a.attribute === f.attribute) &&
      (!f.specialty || a.specialty === f.specialty) &&
      (!f.rarity || a.rarity === f.rarity) &&
      (!f.faction || a.faction === f.faction),
  )
}

export function factionsOf(list: Agent[]): string[] {
  return [...new Set(list.map((a) => a.faction).filter((x): x is string => !!x))].sort()
}
