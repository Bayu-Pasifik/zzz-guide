import { visit } from 'unist-util-visit'
import type { Root, Parent, Text } from 'mdast'

export interface GlossaryEntry {
  id: string
  term: string
  aliases?: string[]
}

const SKIP_PARENTS = new Set([
  'paragraph',
  'listItem',
  'tableCell',
  'emphasis',
  'strong',
  'blockquote',
])
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * Bungkus kemunculan PERTAMA tiap istilah glosarium (peka huruf besar/kecil) dengan
 * <GlossaryTerm id="..."> di teks biasa. Heading, tautan, kode, dan JSX dilewati.
 * Alias di bawah 4 karakter diabaikan agar tidak salah cocok.
 */
export default function remarkGlossary(options: { terms: GlossaryEntry[] }) {
  const pairs: Array<[string, string]> = []
  for (const t of options.terms) {
    pairs.push([t.term, t.id])
    for (const a of t.aliases ?? []) if (a.length >= 4) pairs.push([a, t.id])
  }
  pairs.sort((a, b) => b[0].length - a[0].length)
  const lookup = new Map(pairs)
  const re = new RegExp(
    `(?<![\\p{L}\\p{N}-])(${pairs.map(([s]) => escapeRe(s)).join('|')})(?![\\p{L}\\p{N}-])`,
    'u',
  )

  return (tree: Root) => {
    const used = new Set<string>()
    visit(tree, 'text', (node: Text, index, parent: Parent | undefined) => {
      if (index === undefined || !parent || !SKIP_PARENTS.has(parent.type)) return
      const out: unknown[] = []
      let rest = node.value
      let changed = false
      for (;;) {
        const m = re.exec(rest)
        if (!m) break
        const id = lookup.get(m[1])!
        if (used.has(id)) {
          // lewati kemunculan berikutnya, tapi teruskan mencari istilah lain di sisa teks
          out.push({ type: 'text', value: rest.slice(0, m.index + m[1].length) })
          rest = rest.slice(m.index + m[1].length)
          changed = true
          continue
        }
        used.add(id)
        changed = true
        if (m.index > 0) out.push({ type: 'text', value: rest.slice(0, m.index) })
        out.push({
          type: 'mdxJsxTextElement',
          name: 'GlossaryTerm',
          attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: id }],
          children: [{ type: 'text', value: m[1] }],
        })
        rest = rest.slice(m.index + m[1].length)
      }
      if (!changed) return
      if (rest) out.push({ type: 'text', value: rest })
      parent.children.splice(index, 1, ...(out as Parent['children']))
      return index + out.length
    })
  }
}
