import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import agents from '../src/data/agents.json' with { type: 'json' }
import bangboo from '../src/data/bangboo.json' with { type: 'json' }
import chapters from '../src/content/chapters.index.json' with { type: 'json' }
import discs from '../src/data/discs.json' with { type: 'json' }
import engines from '../src/data/engines.json' with { type: 'json' }

export const ORIGIN = 'https://bayu-pasifik.github.io/zzz-guide/'

export function sitemapPaths(): string[] {
  return [
    '',
    'mulai',
    'glosarium',
    'agent',
    'w-engine',
    'drive-disc',
    'bangboo',
    'alat/agent-pertama',
    'alat/checklist',
    'alat/kalkulator-pull',
    'tentang',
    ...chapters.map((c) => `mulai/${c.slug}`),
    ...agents.map((a) => `agent/${a.slug}`),
    ...engines.map((e) => `w-engine/${e.slug}`),
    ...discs.map((d) => `drive-disc/${d.slug}`),
    ...bangboo.map((b) => `bangboo/${b.slug}`),
  ]
}

/** Aplikasi memakai rute hash, jadi alamat memakai "#/" agar tiap halaman bisa dibuka langsung. */
export function sitemapXml(date: string): string {
  const urls = sitemapPaths()
    .map((p) => `  <url><loc>${ORIGIN}#/${p}</loc><lastmod>${date}</lastmod></url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

if (process.argv[1] && import.meta.filename === resolve(process.argv[1])) {
  writeFileSync(
    resolve(import.meta.dirname, '../public/sitemap.xml'),
    sitemapXml(new Date().toISOString().slice(0, 10)),
  )
  console.log(`sitemap: ${sitemapPaths().length} URL`)
}
