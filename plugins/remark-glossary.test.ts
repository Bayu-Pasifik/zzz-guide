import { compile } from '@mdx-js/mdx'
import remarkGlossary from './remark-glossary'

const terms = [
  { id: 'stun', term: 'Stun', aliases: ['Stagger'] },
  { id: 'chain-attack', term: 'Chain Attack', aliases: [] },
]

async function run(src: string) {
  return String(await compile(src, { remarkPlugins: [[remarkGlossary, { terms }]] }))
}

test('membungkus kemunculan pertama saja', async () => {
  const out = await run('Musuh Stun lalu Stun lagi.')
  expect(out.split('id: "stun"').length - 1).toBe(1)
})

test('tidak menyentuh heading, kode, dan tautan', async () => {
  const out = await run('# Stun\n\n`Stun`\n\n[Stun](/x)\n')
  expect(out).not.toContain('GlossaryTerm')
})

test('istilah terpanjang menang dan alias dipetakan ke id', async () => {
  const out = await run('Lakukan Chain Attack saat Stagger.')
  expect(out).toContain('id: "chain-attack"')
  expect(out).toContain('id: "stun"')
})
