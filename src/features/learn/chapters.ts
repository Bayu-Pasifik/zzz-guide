import type { ComponentType } from 'react'
import index from '@/content/chapters.index.json'
import type { ChapterFrontmatter } from '@/lib/schema'

export type ChapterMeta = Omit<ChapterFrontmatter, 'quiz'> & { file: string }

export const chapters = index as ChapterMeta[]

export interface ChapterModule {
  default: ComponentType<{ components?: Record<string, ComponentType<never> | string> }>
  frontmatter: ChapterFrontmatter
}

const loaders = import.meta.glob<ChapterModule>('../../content/chapters/*.mdx')

export function getChapterMeta(slug: string, list: ChapterMeta[] = chapters) {
  return list.find((c) => c.slug === slug)
}

export function loadChapter(meta: ChapterMeta): Promise<ChapterModule> {
  const loader = loaders[`../../content/chapters/${meta.file}`]
  if (!loader) return Promise.reject(new Error(`Berkas bab tidak ditemukan: ${meta.file}`))
  return loader()
}

export function neighbours(slug: string, list: ChapterMeta[] = chapters) {
  const i = list.findIndex((c) => c.slug === slug)
  return {
    prev: i > 0 ? list[i - 1] : undefined,
    next: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined,
  }
}
