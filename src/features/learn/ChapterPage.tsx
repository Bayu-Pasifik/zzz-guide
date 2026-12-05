import { Suspense, lazy, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import NotFound from '@/pages/NotFound'
import { getChapterMeta, loadChapter, neighbours } from './chapters'
import ChapterView from './ChapterView'

export default function ChapterPage() {
  const { bab = '' } = useParams()
  const meta = getChapterMeta(bab)
  const Content = useMemo(
    () => (meta ? lazy(async () => ({ default: (await loadChapter(meta)).default })) : null),
    [meta],
  )
  if (!meta || !Content) return <NotFound />
  const { prev, next } = neighbours(meta.slug)
  return (
    <Suspense fallback={<p className="text-muted">Memuat bab…</p>}>
      <ChapterView meta={meta} Content={Content} prev={prev} next={next} />
    </Suspense>
  )
}
