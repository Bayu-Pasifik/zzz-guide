import { Link } from 'react-router-dom'
import { useAppStore } from '@/lib/store'
import { chapters } from './chapters'

export default function LearnPage() {
  const completed = useAppStore((s) => s.completed)
  return (
    <section>
      <h1 className="font-display text-4xl uppercase tracking-wide">Jalur Belajar</h1>
      <p className="text-muted mt-2 max-w-prose">
        Ikuti bab berurutan dari nol. Tiap bab punya ringkasan 30 detik, penjelasan, dan kuis mini.
      </p>
      {chapters.length === 0 ? (
        <p className="text-muted mt-6">Bab sedang disiapkan.</p>
      ) : (
        <ol className="mt-6 space-y-3">
          {chapters.map((c) => (
            <li key={c.slug}>
              <Link
                to={`/mulai/${c.slug}`}
                className="border-border bg-surface hover:border-accent block rounded-md border p-4"
              >
                <span className="text-muted text-xs uppercase">
                  Bab {c.order} · {c.readMinutes} menit{' '}
                  {completed.includes(c.slug) && '· ✔ selesai'}
                </span>
                <span className="mt-0.5 block text-lg font-semibold">{c.title}</span>
                <span className="text-muted block text-sm">{c.summary}</span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
