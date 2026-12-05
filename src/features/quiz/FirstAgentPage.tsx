import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AttributeBadge, SpecialtyBadge } from '@/components/Badges'
import { getAgent } from '@/features/agents/agents'
import { QUESTIONS } from './questions'
import { scoreAnswers } from './score'

export default function FirstAgentPage() {
  const [picks, setPicks] = useState<(number | undefined)[]>([])
  const [done, setDone] = useState(false)
  const answered = QUESTIONS.every((_, i) => picks[i] !== undefined)

  if (done) {
    const top = scoreAnswers(QUESTIONS, picks).slice(0, 3)
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="font-display text-4xl uppercase">Agent yang cocok untukmu</h1>
        <ol className="space-y-3">
          {top.map(([slug, score], i) => {
            const a = getAgent(slug)
            if (!a) return null
            return (
              <li key={slug} className="border-border bg-surface space-y-2 rounded-md border p-4">
                <p className="font-display text-2xl">
                  <span className="text-accent">#{i + 1}</span>{' '}
                  <Link to={`/agent/${slug}`} className="underline">
                    {a.name}
                  </Link>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <AttributeBadge attribute={a.attribute} />
                  {a.specialty && <SpecialtyBadge specialty={a.specialty} />}
                </div>
                {a.detail && <p>{a.detail.beginnerReason}</p>}
                {a.detail?.free && <p className="text-muted text-sm">{a.detail.free}</p>}
                <p className="text-muted text-xs">Skor kecocokan: {score}</p>
              </li>
            )
          })}
        </ol>
        <p className="text-muted text-sm">
          Hasil hanya panduan awal dari jawabanmu, bukan peringkat kekuatan. Agent rilis baru tidak
          termasuk di sini.
        </p>
        <button
          type="button"
          onClick={() => {
            setPicks([])
            setDone(false)
          }}
          className="border-border rounded-sm border px-4 py-2"
        >
          Ulangi kuis
        </button>
      </div>
    )
  }

  return (
    <form
      className="mx-auto max-w-3xl space-y-8"
      onSubmit={(e) => {
        e.preventDefault()
        if (answered) setDone(true)
      }}
    >
      <header>
        <h1 className="font-display text-4xl uppercase">Kuis: Agent pertamaku</h1>
        <p className="text-muted mt-1">
          Lima pertanyaan, tanpa jawaban salah. Hasil merujuk Agent yang sudah dibahas lengkap.
        </p>
      </header>
      {QUESTIONS.map((q, qi) => (
        <fieldset key={q.id} className="space-y-2">
          <legend className="font-semibold">
            {qi + 1}. {q.q}
          </legend>
          {q.options.map((o, oi) => (
            <label
              key={o.label}
              className="border-border bg-surface flex cursor-pointer items-center gap-3 rounded-md border p-3"
            >
              <input
                type="radio"
                name={q.id}
                checked={picks[qi] === oi}
                onChange={() =>
                  setPicks((p) => {
                    const n = [...p]
                    n[qi] = oi
                    return n
                  })
                }
                className="size-5"
              />
              {o.label}
            </label>
          ))}
        </fieldset>
      ))}
      <button
        type="submit"
        disabled={!answered}
        className="bg-accent text-accent-ink rounded-sm px-5 py-3 font-semibold disabled:opacity-50"
      >
        Lihat hasil
      </button>
      {!answered && <p className="text-muted text-sm">Jawab semua pertanyaan dulu.</p>}
    </form>
  )
}
