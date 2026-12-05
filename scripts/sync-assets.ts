// Salin aset dari repo zenless-assets ke public/assets dan isi src/data/assets.manifest.json.
// Pakai: ASSETS_DIR="D:/Coding/Web/zenless-assets" npm run sync-assets
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'

const SRC = path.join(process.env.ASSETS_DIR ?? 'D:/Coding/Web/zenless-assets', 'data/images')
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
const ATTR = 'Aset game © HoYoverse; fan site tidak resmi. Arsip: skowt.cc'

type Item = { slug: string; name: string }
const load = (f: string): Item[] => JSON.parse(readFileSync(`src/data/${f}.json`, 'utf8'))

function index(dir: string, strip = (n: string) => n) {
  const map = new Map<string, string>()
  for (const f of readdirSync(dir)) map.set(norm(strip(f.replace(/\.webp$/, ''))), f)
  return map
}

const manifest: Record<string, Record<string, unknown>> = { agents: {}, bangboo: {}, engines: {} }
const missing: string[] = []

function put(group: string, it: Item, from: string) {
  const out = `public/assets/${group}`
  mkdirSync(out, { recursive: true })
  copyFileSync(from, `${out}/${it.slug}.webp`)
  manifest[group][it.slug] = {
    src: `/zzz-guide/assets/${group}/${it.slug}.webp`,
    license: 'HoYoverse (hak cipta pemilik game)',
    attribution: ATTR,
  }
}

const ALIAS: Record<string, string> = {
  'jane-doe': 'Jane',
  'anby-demara-soldier-0': 'Soldier 0 - Anby',
  'billy-starlight': 'Starlight - Billy',
  sunbringer: 'Sunbringer',
}
const iconDirs = ['character-icons', 'head-icons'].map((d) => ({
  d,
  map: index(path.join(SRC, d)),
}))
for (const it of load('agents')) {
  const keys = [norm(ALIAS[it.slug] ?? it.name), norm(it.name.split(' ')[0])]
  let f: string | undefined
  for (const { d, map } of iconDirs) {
    for (const k of keys) {
      const dir = map.get(k)
      const p = dir && path.join(SRC, d, dir, 'Icon.webp')
      if (p && existsSync(p)) {
        f = p
        break
      }
    }
    if (f) break
  }
  if (f) put('agents', it, f)
  else missing.push('agents/' + it.slug)
}

const cards = index(path.join(SRC, 'card'), (n) => n.replace(/^CardBangboo/, ''))
for (const it of load('bangboo')) {
  const f = cards.get(norm(it.name))
  if (f) put('bangboo', it, path.join(SRC, 'card', f))
  else missing.push(`bangboo/${it.slug}`)
}

const weap = index(path.join(SRC, 'weapons'))
for (const it of load('engines')) {
  const f = weap.get(norm(it.name))
  if (f) put('engines', it, path.join(SRC, 'weapons', f))
  else missing.push(`engines/${it.slug}`)
}

writeFileSync('src/data/assets.manifest.json', JSON.stringify(manifest, null, 2) + '\n')
for (const g of Object.keys(manifest)) console.log(g, Object.keys(manifest[g]).length)
console.log('tanpa gambar:', missing.join(', ') || '-')
