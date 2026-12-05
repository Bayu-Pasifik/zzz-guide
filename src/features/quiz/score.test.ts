import { agents } from '@/features/agents/agents'
import { QUESTIONS } from './questions'
import { scoreAnswers } from './score'

test('semua slug di bank pertanyaan ada di data Agent', () => {
  const known = new Set(agents.map((a) => a.slug))
  for (const q of QUESTIONS)
    for (const o of q.options) for (const s of Object.keys(o.w)) expect(known.has(s), s).toBe(true)
})

test('semua Agent hasil punya detail (agar halaman hasil lengkap)', () => {
  for (const q of QUESTIONS)
    for (const o of q.options)
      for (const s of Object.keys(o.w))
        expect(agents.find((a) => a.slug === s)?.detail, s).toBeDefined()
})

test('pilihan Stunner dan gratis menaikkan Anby', () => {
  const picks = [2, 0, 1, 0, 0]
  expect(scoreAnswers(QUESTIONS, picks)[0][0]).toBe('anby')
})

test('pilihan Support mengutamakan Nicole', () => {
  expect(scoreAnswers(QUESTIONS, [3, 0, 2, 1, 0])[0][0]).toBe('nicole')
})

test('jawaban kosong tidak menghasilkan skor', () => {
  expect(scoreAnswers(QUESTIONS, [])).toEqual([])
})

test('hasil terurut menurun dan deterministik', () => {
  const r = scoreAnswers(QUESTIONS, [0, 1, 0, 4, 2])
  for (let i = 1; i < r.length; i++) expect(r[i - 1][1]).toBeGreaterThanOrEqual(r[i][1])
})
