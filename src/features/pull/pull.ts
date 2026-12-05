export type Banner = 'agent' | 'engine' | 'bangboo'

export const POLY_PER_PULL = 160

/** Angka dari bab 11 (sumber Jun 2024; cek ulang di game). */
export const BANNERS: Record<Banner, { label: string; pity: number; featuredGuaranteed: boolean }> =
  {
    agent: { label: 'Banner Agent', pity: 90, featuredGuaranteed: false },
    engine: { label: 'Banner W-Engine', pity: 80, featuredGuaranteed: false },
    bangboo: { label: 'Banner Bangboo', pity: 80, featuredGuaranteed: true },
  }

export interface PullInput {
  banner: Banner
  tickets: number
  polychrome: number
  /** tarikan sejak S terakhir (0..pity-1) */
  pityCount: number
  /** true bila S terakhir meleset dari unggulan, jadi S berikutnya pasti unggulan */
  guaranteed: boolean
}

export interface PullResult {
  available: number
  toNextS: number
  toFeaturedWorst: number
  nextSReachable: boolean
  featuredReachable: boolean
  shortfallForFeatured: number
  shortfallPolychrome: number
}

export function validate(i: PullInput): string | null {
  const { pity } = BANNERS[i.banner]
  for (const [k, v] of [
    ['tiket', i.tickets],
    ['Polychrome', i.polychrome],
    ['pity saat ini', i.pityCount],
  ] as const) {
    if (!Number.isFinite(v) || !Number.isInteger(v) || v < 0)
      return `Nilai ${k} harus bilangan bulat 0 atau lebih.`
  }
  if (i.pityCount >= pity) return `Pity saat ini harus kurang dari ${pity} untuk banner ini.`
  return null
}

export function calculate(i: PullInput): PullResult {
  const { pity, featuredGuaranteed } = BANNERS[i.banner]
  const available = i.tickets + Math.floor(i.polychrome / POLY_PER_PULL)
  const toNextS = pity - i.pityCount
  const toFeaturedWorst = featuredGuaranteed || i.guaranteed ? toNextS : toNextS + pity
  const shortfallForFeatured = Math.max(0, toFeaturedWorst - available)
  return {
    available,
    toNextS,
    toFeaturedWorst,
    nextSReachable: available >= toNextS,
    featuredReachable: available >= toFeaturedWorst,
    shortfallForFeatured,
    shortfallPolychrome: shortfallForFeatured * POLY_PER_PULL,
  }
}
