import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ChapterFrontmatter } from '../src/lib/schema'
import { extractFrontmatter } from './validate-data'

export interface ChapterIndexEntry {
  slug: string
  order: number
  title: string
  summary: string
  readMinutes: number
  patch: string
  verifiedAt: string
  confidence: string
  file: string
}

/** Baca semua bab MDX dan hasilkan indeks ringan (tanpa kuis) untuk daftar bab dan pencarian. */
export function buildChapterIndex(root: string): ChapterIndexEntry[] {
  const dir = join(root, 'src/content/chapters')
  let files: string[]
  try {
    files = readdirSync(dir).filter((f) => f.endsWith('.mdx'))
  } catch {
    return []
  }
  const entries = files.map((file) => {
    const fm = ChapterFrontmatter.parse(extractFrontmatter(readFileSync(join(dir, file), 'utf8')))
    const { quiz, ...rest } = fm
    void quiz
    return { ...rest, file }
  })
  return entries.sort((a, b) => a.order - b.order)
}

export function writeChapterIndex(root: string) {
  const out = join(root, 'src/content/chapters.index.json')
  mkdirSync(join(root, 'src/content'), { recursive: true })
  writeFileSync(out, JSON.stringify(buildChapterIndex(root), null, 2) + '\n')
  return out
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isMain) {
  const out = writeChapterIndex(resolve(process.cwd()))
  console.log('Indeks bab ditulis ke', out)
}
