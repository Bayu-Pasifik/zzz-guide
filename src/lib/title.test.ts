import { resolveMeta } from './title'

test('halaman statis', () => {
  expect(resolveMeta('/').title).toBe('Panduan Pemula ZZZ')
  expect(resolveMeta('/glosarium').title).toBe('Glosarium · Panduan Pemula ZZZ')
})

test('bab dan Agent memakai nama dari data', () => {
  expect(resolveMeta('/mulai/combat-dasar').title).toBe('Combat dasar · Panduan Pemula ZZZ')
  expect(resolveMeta('/agent/nicole').title).toContain('Nicole')
  expect(resolveMeta('/agent/nicole/').title).toContain('Nicole')
})

test('slug tak dikenal jatuh ke judul 404 tanpa melempar', () => {
  expect(resolveMeta('/agent/xxx').title).toMatch(/tidak ditemukan/)
  expect(resolveMeta('/entah/apa').title).toMatch(/tidak ditemukan/)
})

test('semua deskripsi cukup informatif dan tidak terlalu panjang', () => {
  for (const p of [
    '/',
    '/mulai',
    '/agent',
    '/w-engine/the-vault',
    '/drive-disc/swing-jazz',
    '/bangboo/sharkboo',
    '/mulai/rutinitas',
  ]) {
    const d = resolveMeta(p).description
    expect(d.length).toBeGreaterThan(30)
    expect(d.length).toBeLessThanOrEqual(200)
  }
})
