import { applyPrefs, useAppStore } from './store'

beforeEach(() => {
  localStorage.clear()
  useAppStore.getState().resetAll()
})

test('toggle tema bolak-balik', () => {
  const { toggleTheme } = useAppStore.getState()
  toggleTheme()
  expect(useAppStore.getState().theme).toBe('light')
  toggleTheme()
  expect(useAppStore.getState().theme).toBe('dark')
})

test('bab selesai tidak ganda dan bisa dibatalkan', () => {
  const s = useAppStore.getState()
  s.markChapter('apa-itu-zzz')
  s.markChapter('apa-itu-zzz')
  expect(useAppStore.getState().completed).toEqual(['apa-itu-zzz'])
  s.unmarkChapter('apa-itu-zzz')
  expect(useAppStore.getState().completed).toEqual([])
})

test('skor kuis menyimpan nilai terbaik', () => {
  const s = useAppStore.getState()
  s.recordQuiz('combat', 0.6)
  s.recordQuiz('combat', 0.3)
  s.recordQuiz('combat', 1)
  expect(useAppStore.getState().quizBest.combat).toBe(1)
})

test('checklist tick dan untick', () => {
  const s = useAppStore.getState()
  s.tick('login', '2026-12-05')
  expect(useAppStore.getState().checklist.login).toBe('2026-12-05')
  s.untick('login')
  expect(useAppStore.getState().checklist.login).toBeUndefined()
})

test('applyPrefs menulis atribut ke elemen', () => {
  const el = document.createElement('html')
  applyPrefs({ theme: 'light', fontSize: 'lg' }, el)
  expect(el.dataset.theme).toBe('light')
  expect(el.dataset.font).toBe('lg')
  applyPrefs({ theme: 'dark', fontSize: 'md' }, el)
  expect(el.dataset.font).toBeUndefined()
})

test('state tersimpan ke localStorage', () => {
  useAppStore.getState().setFontSize('xl')
  const raw = localStorage.getItem('zzz-guide:v1')
  expect(raw).toContain('"fontSize":"xl"')
})
