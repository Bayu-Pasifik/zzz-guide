import { useRef, type ComponentType, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import PatchBadge from '@/components/PatchBadge'
import { mdxComponents } from '@/components/mdx'
import { useAppStore } from '@/lib/store'
import type { ChapterMeta } from './chapters'
import PrevNext from './PrevNext'
import Toc from './Toc'

export interface ChapterViewProps {
  meta: ChapterMeta
  Content: ComponentType<{ components?: Record<string, ComponentType<never> | string> }>
  prev?: ChapterMeta
  next?: ChapterMeta
  /** slot untuk kuis mini (T2.2) */
  quiz?: ReactNode
}

export default function ChapterView({ meta, Content, prev, next, quiz }: ChapterViewProps) {
  const ref = useRef<HTMLElement>(null)
  const done = useAppStore((s) => s.completed.includes(meta.slug))
  const mark = useAppStore((s) => s.markChapter)
  const unmark = useAppStore((s) => s.unmarkChapter)

  return (
    <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_16rem]">
      <article ref={ref} className="min-w-0">
        <p className="text-muted text-sm">
          <Link to="/mulai" className="hover:text-text underline">
            Jalur Belajar
          </Link>{' '}
          / Bab {meta.order}
        </p>
        <h1 className="font-display mt-1 text-4xl uppercase tracking-wide">{meta.title}</h1>
        <p className="text-muted mt-2 flex flex-wrap items-center gap-3 text-sm">
          <span>{meta.readMinutes} menit baca</span>
          <PatchBadge
            patch={meta.patch}
            verifiedAt={meta.verifiedAt}
            confidence={meta.confidence as 'terverifikasi' | 'perlu-verifikasi'}
          />
        </p>
        <div className="prose-zzz mt-6">
          <Content components={mdxComponents} />
        </div>
        {quiz}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => (done ? unmark(meta.slug) : mark(meta.slug))}
            aria-pressed={done}
            className={`rounded-sm border px-4 py-2 font-semibold ${
              done ? 'border-accent text-accent' : 'bg-accent text-accent-ink border-accent'
            }`}
          >
            {done ? '✔ Bab selesai (klik untuk batalkan)' : 'Tandai bab selesai'}
          </button>
        </div>
        <PrevNext prev={prev} next={next} />
      </article>
      <aside className="hidden lg:block">
        <div className="sticky top-20">
          <Toc container={ref} />
        </div>
      </aside>
    </div>
  )
}
