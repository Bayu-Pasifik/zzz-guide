import { Suspense, use } from 'react'
import { useParams } from 'react-router-dom'
import NotFound from '@/pages/NotFound'
import {
  getChapterMeta,
  loadChapter,
  neighbours,
  type ChapterMeta,
  type ChapterModule,
} from './chapters'
import ChapterView from './ChapterView'
import Quiz from './Quiz'

const cache = new Map<string, Promise<ChapterModule>>()
function chapterPromise(meta: ChapterMeta) {
  let p = cache.get(meta.slug)
  if (!p) {
    p = loadChapter(meta)
    cache.set(meta.slug, p)
  }
  return p
}

function Loaded({ meta }: { meta: ChapterMeta }) {
  const mod = use(chapterPromise(meta))
  const { prev, next } = neighbours(meta.slug)
  return (
    <ChapterView
      meta={meta}
      Content={mod.default}
      prev={prev}
      next={next}
      quiz={<Quiz slug={meta.slug} questions={mod.frontmatter.quiz} />}
    />
  )
}

export default function ChapterPage() {
  const { bab = '' } = useParams()
  const meta = getChapterMeta(bab)
  if (!meta) return <NotFound />
  return (
    <Suspense
      fallback={
        <p role="status" className="text-muted min-h-[100vh]">
          Memuat bab…
        </p>
      }
    >
      <Loaded meta={meta} />
    </Suspense>
  )
}
