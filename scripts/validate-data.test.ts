import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { extractFrontmatter, validateAll } from './validate-data'

const meta = {
  patch: '3.4',
  verifiedAt: '2026-12-05',
  confidence: 'perlu-verifikasi',
  sources: ['https://www.prydwen.gg/zenless/characters'],
}

function project(files: Record<string, unknown>, chapters: Record<string, string> = {}) {
  const root = mkdtempSync(join(tmpdir(), 'zzz-'))
  mkdirSync(join(root, 'src/data'), { recursive: true })
  mkdirSync(join(root, 'src/content/chapters'), { recursive: true })
  for (const [n, v] of Object.entries(files))
    writeFileSync(join(root, 'src/data', n), JSON.stringify(v))
  for (const [n, v] of Object.entries(chapters))
    writeFileSync(join(root, 'src/content/chapters', n), v)
  return root
}

test('data valid lolos', () => {
  const root = project({
    'agents.json': [
      {
        slug: 'nicole',
        name: 'Nicole',
        rarity: 'A',
        attribute: 'ether',
        specialty: 'support',
        ...meta,
      },
    ],
  })
  expect(validateAll(root)).toEqual([])
})

test('slug ganda dan atribut salah dilaporkan', () => {
  const a = { slug: 'x', name: 'X', rarity: 'S', attribute: 'ether', specialty: 'attack', ...meta }
  const root = project({ 'agents.json': [a, a, { ...a, slug: 'y', attribute: 'cahaya' }] })
  const errs = validateAll(root)
  expect(errs.some((e) => e.includes('attribute'))).toBe(true)
})

test('duplikat slug dilaporkan', () => {
  const a = { slug: 'x', name: 'X', rarity: 'S', attribute: 'ether', specialty: 'attack', ...meta }
  const errs = validateAll(project({ 'agents.json': [a, a] }))
  expect(errs).toContain('agents.json: duplikat x')
})

test('related glosarium yang tidak ada dilaporkan', () => {
  const errs = validateAll(
    project({
      'glossary.json': [
        {
          id: 'stun',
          term: 'Stun',
          short: 'Musuh tak bisa bergerak.',
          category: 'combat',
          related: ['daze'],
        },
      ],
    }),
  )
  expect(errs.some((e) => e.includes('related tidak ada: daze'))).toBe(true)
})

test('frontmatter bab diparse dan divalidasi', () => {
  const fm = extractFrontmatter('---\ntitle: A\n---\nisi')
  expect(fm).toEqual({ title: 'A' })
  const errs = validateAll(project({}, { 'x.mdx': '---\nslug: x\n---\nisi' }))
  expect(errs.length).toBeGreaterThan(0)
})
