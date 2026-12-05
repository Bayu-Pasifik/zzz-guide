import type { Question } from './questions'

export function scoreAnswers(
  questions: Question[],
  picks: (number | undefined)[],
): [string, number][] {
  const totals: Record<string, number> = {}
  questions.forEach((q, i) => {
    const opt = q.options[picks[i] ?? -1]
    if (!opt) return
    for (const [slug, w] of Object.entries(opt.w)) totals[slug] = (totals[slug] ?? 0) + w
  })
  return Object.entries(totals).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
}
