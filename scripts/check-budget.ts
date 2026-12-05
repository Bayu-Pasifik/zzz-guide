import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { gzipSync } from 'node:zlib'

export const BUDGET_KB = 150

/** Jalur berkas JS yang dimuat awal (script + modulepreload) dari index.html. */
export function initialScripts(html: string): string[] {
  const out: string[] = []
  for (const m of html.matchAll(
    /<(?:script[^>]*src|link[^>]*rel="modulepreload"[^>]*href)="([^"]+\.js)"/g,
  )) {
    out.push(m[1])
  }
  return [...new Set(out)]
}

export function gzipKB(buf: Buffer) {
  return gzipSync(buf).length / 1024
}

function main() {
  const dist = resolve(import.meta.dirname, '../dist')
  const base = '/zzz-guide/'
  const html = readFileSync(join(dist, 'index.html'), 'utf8')
  let total = 0
  for (const src of initialScripts(html)) {
    const kb = gzipKB(readFileSync(join(dist, src.replace(base, ''))))
    console.log(`${src}: ${kb.toFixed(1)} KB gzip`)
    total += kb
  }
  console.log(`Total JS awal: ${total.toFixed(1)} KB gzip (anggaran ${BUDGET_KB} KB)`)
  if (total > BUDGET_KB) {
    console.error('Melebihi anggaran JS awal.')
    process.exit(1)
  }
}

if (process.argv[1] && import.meta.filename === resolve(process.argv[1])) main()
