import { agents } from './agents'
import { EMPTY_FILTERS, factionsOf, filterAgents } from './filter'

test('tanpa filter mengembalikan semua', () => {
  expect(filterAgents(agents, EMPTY_FILTERS)).toHaveLength(agents.length)
})

test('filter atribut dan spesialisasi digabung (AND)', () => {
  const r = filterAgents(agents, { ...EMPTY_FILTERS, attribute: 'ice', specialty: 'stun' })
  expect(r.map((a) => a.slug)).toEqual(['lycaon'])
})

test('pencarian nama tidak peka huruf besar', () => {
  expect(filterAgents(agents, { ...EMPTY_FILTERS, q: 'ZHU' }).map((a) => a.slug)).toEqual([
    'zhu-yuan',
  ])
})

test('hasil kosong untuk kombinasi mustahil', () => {
  expect(filterAgents(agents, { ...EMPTY_FILTERS, attribute: 'wind' })).toEqual([])
})

test('factionsOf unik dan terurut', () => {
  const f = factionsOf(agents)
  expect(f).toEqual([...new Set(f)].sort())
  expect(f).toContain('Cunning Hares')
})
