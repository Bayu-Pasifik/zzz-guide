import { Link } from 'react-router-dom'
import type { ChapterMeta } from './chapters'

export default function PrevNext({ prev, next }: { prev?: ChapterMeta; next?: ChapterMeta }) {
  return (
    <nav aria-label="Bab sebelumnya dan berikutnya" className="mt-10 grid gap-3 sm:grid-cols-2">
      {prev ? (
        <Link
          to={`/mulai/${prev.slug}`}
          className="border-border bg-surface hover:border-accent rounded-md border p-4"
        >
          <span className="text-muted block text-xs uppercase">← Sebelumnya</span>
          <span className="font-semibold">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link
          to={`/mulai/${next.slug}`}
          className="border-border bg-surface hover:border-accent rounded-md border p-4 text-right sm:col-start-2"
        >
          <span className="text-muted block text-xs uppercase">Berikutnya →</span>
          <span className="font-semibold">{next.title}</span>
        </Link>
      )}
    </nav>
  )
}
