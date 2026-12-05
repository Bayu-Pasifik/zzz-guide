import { buildDocs, createSearch } from './search'

const search = createSearch()

test('indeks mencakup semua jenis konten', () => {
  const kinds = new Set(buildDocs().map((d) => d.kind))
  expect([...kinds].sort()).toEqual([
    'Agent',
    'Bab',
    'Bangboo',
    'Drive Disc',
    'Glosarium',
    'W-Engine',
  ])
})

test('mencari Agent berdasarkan nama', () => {
  expect(search('nicole')[0]).toMatchObject({ kind: 'Agent', to: '/agent/nicole' })
})

test('mencari istilah glosarium lewat alias', () => {
  expect(search('pity').some((d) => d.kind === 'Glosarium')).toBe(true)
})

test('kueri terlalu pendek atau tanpa hasil mengembalikan kosong', () => {
  expect(search('a')).toEqual([])
  expect(search('qqqzzzxxx')).toEqual([])
})

test('toleran terhadap salah ketik kecil', () => {
  expect(search('nicolle').some((d) => d.to === '/agent/nicole')).toBe(true)
})
