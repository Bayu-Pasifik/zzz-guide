import { agents, getAgent } from './agents'

test('data Agent valid dan unik', () => {
  expect(agents.length).toBeGreaterThanOrEqual(10)
  expect(new Set(agents.map((a) => a.slug)).size).toBe(agents.length)
})

test('10 Agent pemula punya detail lengkap dan sumber', () => {
  const detailed = agents.filter((a) => a.detail)
  expect(detailed.length).toBeGreaterThanOrEqual(10)
  for (const a of detailed) {
    expect(a.sources.length).toBeGreaterThan(0)
    expect(a.detail!.engines.length).toBeGreaterThan(0)
    expect(a.detail!.beginnerScore).toBeGreaterThanOrEqual(1)
  }
})

test('getAgent mengembalikan Agent atau undefined', () => {
  expect(getAgent('nicole')?.name).toBe('Nicole')
  expect(getAgent('tidak-ada')).toBeUndefined()
})
