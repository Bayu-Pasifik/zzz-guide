import { BANNERS, calculate, validate, type PullInput } from './pull'

const base: PullInput = {
  banner: 'agent',
  tickets: 0,
  polychrome: 0,
  pityCount: 0,
  guaranteed: false,
}

test('konsisten dengan bab 11: Agent 90 per siklus, terburuk 180', () => {
  expect(BANNERS.agent.pity).toBe(90)
  const r = calculate(base)
  expect(r.toNextS).toBe(90)
  expect(r.toFeaturedWorst).toBe(180)
})

test('W-Engine terburuk 160, Bangboo pilihan dijamin 80', () => {
  expect(calculate({ ...base, banner: 'engine' }).toFeaturedWorst).toBe(160)
  expect(calculate({ ...base, banner: 'bangboo' }).toFeaturedWorst).toBe(80)
})

test('status dijamin memangkas terburuk menjadi sisa pity', () => {
  const r = calculate({ ...base, pityCount: 40, guaranteed: true })
  expect(r.toNextS).toBe(50)
  expect(r.toFeaturedWorst).toBe(50)
})

test('160 Polychrome = 1 tarikan, sisa dibuang', () => {
  expect(calculate({ ...base, polychrome: 159 }).available).toBe(0)
  expect(calculate({ ...base, polychrome: 320, tickets: 3 }).available).toBe(5)
})

test('kekurangan dihitung dalam tarikan dan Polychrome', () => {
  const r = calculate({ ...base, tickets: 100 })
  expect(r.nextSReachable).toBe(true)
  expect(r.featuredReachable).toBe(false)
  expect(r.shortfallForFeatured).toBe(80)
  expect(r.shortfallPolychrome).toBe(12800)
})

test('validasi menolak angka negatif, pecahan, dan pity di luar batas', () => {
  expect(validate(base)).toBeNull()
  expect(validate({ ...base, tickets: -1 })).toMatch(/tiket/)
  expect(validate({ ...base, polychrome: 1.5 })).toMatch(/Polychrome/)
  expect(validate({ ...base, pityCount: 90 })).toMatch(/kurang dari 90/)
  expect(validate({ ...base, tickets: NaN })).toMatch(/tiket/)
})
