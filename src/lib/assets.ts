import manifest from '@/data/assets.manifest.json'

export interface AssetEntry {
  src: string
  license: string
  attribution: string
}

type Group = 'agents' | 'bangboo' | 'engines'

export function getAsset(group: Group, slug: string): AssetEntry | undefined {
  const entries = manifest[group] as Record<string, AssetEntry>
  return entries[slug]
}
