import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse as parseYaml } from 'yaml'
import type { ZodType } from 'zod'
import {
  AgentList,
  BangbooList,
  ChapterFrontmatter,
  DiscSetList,
  EngineList,
  GlossaryList,
} from '../src/lib/schema'

type Row = Record<string, unknown> & { slug?: string; id?: string }

const FILES: Array<[string, ZodType]> = [
  ['agents.json', AgentList],
  ['engines.json', EngineList],
  ['discs.json', DiscSetList],
  ['bangboo.json', BangbooList],
  ['glossary.json', GlossaryList],
]

function readJson(path: string): unknown {
  return JSON.parse(readFileSync(path, 'utf8'))
}

function dupes(rows: Row[], key: 'slug' | 'id'): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  for (const r of rows) {
    const v = r[key] as string | undefined
    if (!v) continue
    if (seen.has(v)) out.push(v)
    seen.add(v)
  }
  return out
}

export function extractFrontmatter(src: string): unknown {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) throw new Error('frontmatter tidak ditemukan')
  return parseYaml(m[1])
}

/** Validasi semua data di `root` (folder proyek). Mengembalikan daftar pesan galat. */
export function validateAll(root: string): string[] {
  const errors: string[] = []
  const dataDir = join(root, 'src/data')
  const loaded: Record<string, Row[]> = {}

  for (const [file, schema] of FILES) {
    const path = join(dataDir, file)
    if (!existsSync(path)) continue
    const res = schema.safeParse(readJson(path))
    if (!res.success) {
      for (const issue of res.error.issues) {
        errors.push(`${file}: ${issue.path.join('.')} ${issue.message}`)
      }
      continue
    }
    const rows = res.data as Row[]
    loaded[file] = rows
    for (const d of dupes(rows, file === 'glossary.json' ? 'id' : 'slug')) {
      errors.push(`${file}: duplikat ${d}`)
    }
  }

  // referensi silang: Agent -> engine/disc
  const engineSlugs = new Set((loaded['engines.json'] ?? []).map((e) => e.slug))
  const discSlugs = new Set((loaded['discs.json'] ?? []).map((d) => d.slug))
  for (const a of loaded['agents.json'] ?? []) {
    const detail = a.detail as { engines: string[]; discSets: string[] } | undefined
    if (!detail) continue
    for (const e of detail.engines) {
      if (engineSlugs.size && !engineSlugs.has(e))
        errors.push(`agents.json: ${a.slug} merujuk engine tidak ada: ${e}`)
    }
    for (const d of detail.discSets) {
      if (discSlugs.size && !discSlugs.has(d))
        errors.push(`agents.json: ${a.slug} merujuk disc tidak ada: ${d}`)
    }
  }
  // referensi silang: glosarium related
  const gIds = new Set((loaded['glossary.json'] ?? []).map((g) => g.id))
  for (const g of loaded['glossary.json'] ?? []) {
    for (const r of (g.related as string[] | undefined) ?? []) {
      if (!gIds.has(r)) errors.push(`glossary.json: ${g.id} related tidak ada: ${r}`)
    }
  }

  // bab MDX
  const chDir = join(root, 'src/content/chapters')
  if (existsSync(chDir)) {
    const slugs = new Set<string>()
    const orders = new Set<number>()
    for (const f of readdirSync(chDir).filter((n) => n.endsWith('.mdx'))) {
      try {
        const fm = extractFrontmatter(readFileSync(join(chDir, f), 'utf8'))
        const res = ChapterFrontmatter.safeParse(fm)
        if (!res.success) {
          for (const issue of res.error.issues)
            errors.push(`chapters/${f}: ${issue.path.join('.')} ${issue.message}`)
          continue
        }
        if (slugs.has(res.data.slug)) errors.push(`chapters/${f}: slug duplikat ${res.data.slug}`)
        if (orders.has(res.data.order))
          errors.push(`chapters/${f}: order duplikat ${res.data.order}`)
        slugs.add(res.data.slug)
        orders.add(res.data.order)
      } catch (e) {
        errors.push(`chapters/${f}: ${(e as Error).message}`)
      }
    }
  }
  return errors
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isMain) {
  const errors = validateAll(resolve(process.cwd()))
  if (errors.length) {
    console.error(`Validasi data gagal (${errors.length} galat):`)
    for (const e of errors) console.error(' - ' + e)
    process.exit(1)
  }
  console.log('Validasi data OK')
}
