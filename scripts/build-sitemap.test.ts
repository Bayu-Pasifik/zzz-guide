import { sitemapPaths, sitemapXml } from './build-sitemap'

test('sitemap memuat bab, Agent, dan halaman utama tanpa duplikat', () => {
  const p = sitemapPaths()
  expect(p).toContain('mulai/apa-itu-zzz')
  expect(p).toContain('agent/nicole')
  expect(new Set(p).size).toBe(p.length)
})

test('XML valid dasar dan memakai alamat hash', () => {
  const x = sitemapXml('2026-12-05')
  expect(x.startsWith('<?xml')).toBe(true)
  expect(x).toContain('https://bayu-pasifik.github.io/zzz-guide/#/agent/nicole')
  expect((x.match(/<url>/g) ?? []).length).toBe(sitemapPaths().length)
})
