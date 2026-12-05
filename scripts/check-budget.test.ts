import { gzipKB, initialScripts } from './check-budget'

test('mengambil script dan modulepreload tanpa duplikat', () => {
  const html = `<script type="module" crossorigin src="/a/index-1.js"></script>
  <link rel="modulepreload" crossorigin href="/a/vendor-2.js">
  <link rel="modulepreload" href="/a/index-1.js"><link rel="stylesheet" href="/a/x.css">`
  expect(initialScripts(html)).toEqual(['/a/index-1.js', '/a/vendor-2.js'])
})

test('gzipKB mengecil untuk teks berulang', () => {
  expect(gzipKB(Buffer.from('a'.repeat(10_000)))).toBeLessThan(1)
})
