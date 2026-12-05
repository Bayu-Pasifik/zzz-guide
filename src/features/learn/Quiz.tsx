import { useId, useState } from 'react'
import { useAppStore } from '@/lib/store'
import type { ChapterFrontmatter } from '@/lib/schema'

type Question = ChapterFrontmatter['quiz'][number]

export default function Quiz({ slug, questions }: { slug: string; questions: Question[] }) {
  const uid = useId()
  const [picked, setPicked] = useState<Record<number, number>>({})
  const [checked, setChecked] = useState(false)
  const record = useAppStore((s) => s.recordQuiz)
  const best = useAppStore((s) => s.quizBest[slug])

  const answered = Object.keys(picked).length
  const score = questions.reduce((n, q, i) => n + (picked[i] === q.answer ? 1 : 0), 0)

  function check() {
    setChecked(true)
    record(slug, score / questions.length)
  }
  function reset() {
    setPicked({})
    setChecked(false)
  }

  return (
    <section
      aria-labelledby={`${uid}-h`}
      className="border-border bg-surface mt-10 rounded-md border p-5"
    >
      <h2 id={`${uid}-h`} className="font-display text-2xl uppercase tracking-wide">
        Kuis mini
      </h2>
      <p className="text-muted text-sm">
        {questions.length} soal.{' '}
        {best !== undefined && `Nilai terbaikmu: ${Math.round(best * 100)}%.`}
      </p>
      <div className="mt-4 space-y-6">
        {questions.map((q, i) => (
          <fieldset key={i} className="space-y-2">
            <legend className="mb-1 font-semibold">
              {i + 1}. {q.q}
            </legend>
            {q.options.map((opt, j) => {
              const isPicked = picked[i] === j
              const state = checked ? (j === q.answer ? 'right' : isPicked ? 'wrong' : '') : ''
              return (
                <label
                  key={j}
                  className={`flex cursor-pointer items-start gap-2 rounded-sm border px-3 py-2 ${
                    state === 'right'
                      ? 'border-accent'
                      : state === 'wrong'
                        ? 'border-accent-2'
                        : 'border-border hover:border-muted'
                  }`}
                >
                  <input
                    type="radio"
                    name={`${uid}-q${i}`}
                    value={j}
                    checked={isPicked}
                    disabled={checked}
                    onChange={() => setPicked((p) => ({ ...p, [i]: j }))}
                    className="mt-1"
                  />
                  <span>
                    {opt}
                    {state === 'right' && <span className="text-accent"> ✔ benar</span>}
                    {state === 'wrong' && <span className="text-accent-2"> ✘ kurang tepat</span>}
                  </span>
                </label>
              )
            })}
            {checked && <p className="text-muted text-sm">Penjelasan: {q.explain}</p>}
          </fieldset>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3" aria-live="polite">
        {!checked ? (
          <button
            type="button"
            onClick={check}
            disabled={answered < questions.length}
            className="bg-accent text-accent-ink rounded-sm px-4 py-2 font-semibold disabled:opacity-50"
          >
            Periksa jawaban
          </button>
        ) : (
          <>
            <p className="font-semibold">
              Skor: {score} / {questions.length}
            </p>
            <button
              type="button"
              onClick={reset}
              className="border-border rounded-sm border px-4 py-2"
            >
              Ulangi kuis
            </button>
          </>
        )}
      </div>
    </section>
  )
}
