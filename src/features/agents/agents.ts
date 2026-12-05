import raw from '@/data/agents.json'
import { AgentList, type Agent, type Attribute, type Specialty } from '@/lib/schema'

export const agents: Agent[] = AgentList.parse(raw)

export const ATTRIBUTE_LABEL: Record<Attribute, string> = {
  physical: 'Physical',
  fire: 'Fire',
  ice: 'Ice',
  electric: 'Electric',
  ether: 'Ether',
  wind: 'Wind',
  lumiflux: 'Lumiflux',
  unknown: 'Belum pasti',
}

export const SPECIALTY_LABEL: Record<Specialty, string> = {
  attack: 'Attack',
  stun: 'Stun',
  anomaly: 'Anomaly',
  support: 'Support',
  defense: 'Defense',
  rupture: 'Rupture',
  armorer: 'Armorer',
}

export function getAgent(slug: string, list: Agent[] = agents) {
  return list.find((a) => a.slug === slug)
}
