import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type Theme = 'dark' | 'light'
export type FontSize = 'md' | 'lg' | 'xl'

export interface AppState {
  theme: Theme
  fontSize: FontSize
  /** slug bab yang sudah selesai */
  completed: string[]
  /** skor kuis terbaik per bab (0..1) */
  quizBest: Record<string, number>
  /** id item checklist -> kunci periode saat dicentang (mis. "2026-12-05" atau "2026-W49") */
  checklist: Record<string, string>
  /** selisih jam server terhadap UTC (Asia +8, Eropa +1, Amerika -5) */
  serverOffset: number
  /** jam reset harian di waktu server (sumber berbeda: 4 atau 5) */
  resetHour: number
  reduceMotion: boolean
  setServerOffset: (n: number) => void
  setResetHour: (n: number) => void
  setReduceMotion: (v: boolean) => void
  setTheme: (t: Theme) => void
  toggleTheme: () => void
  setFontSize: (f: FontSize) => void
  markChapter: (slug: string) => void
  unmarkChapter: (slug: string) => void
  recordQuiz: (slug: string, ratio: number) => void
  tick: (id: string, period: string) => void
  untick: (id: string) => void
  resetAll: () => void
}

const initial = {
  theme: 'dark' as Theme,
  fontSize: 'md' as FontSize,
  completed: [] as string[],
  quizBest: {} as Record<string, number>,
  checklist: {} as Record<string, string>,
  serverOffset: 8,
  resetHour: 4,
  reduceMotion: false,
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      ...initial,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
      setFontSize: (fontSize) => set({ fontSize }),
      setServerOffset: (serverOffset) => set({ serverOffset }),
      setResetHour: (resetHour) => set({ resetHour }),
      setReduceMotion: (reduceMotion) => set({ reduceMotion }),
      markChapter: (slug) =>
        set((s) => (s.completed.includes(slug) ? s : { completed: [...s.completed, slug] })),
      unmarkChapter: (slug) => set((s) => ({ completed: s.completed.filter((c) => c !== slug) })),
      recordQuiz: (slug, ratio) =>
        set((s) => ({
          quizBest: { ...s.quizBest, [slug]: Math.max(s.quizBest[slug] ?? 0, ratio) },
        })),
      tick: (id, period) => set((s) => ({ checklist: { ...s.checklist, [id]: period } })),
      untick: (id) =>
        set((s) => {
          const next = { ...s.checklist }
          delete next[id]
          return { checklist: next }
        }),
      resetAll: () => set({ ...initial }),
    }),
    {
      name: 'zzz-guide:v1',
      storage: createJSONStorage(() => localStorage),
      version: 1,
      partialize: (s) => ({
        theme: s.theme,
        fontSize: s.fontSize,
        completed: s.completed,
        quizBest: s.quizBest,
        checklist: s.checklist,
        serverOffset: s.serverOffset,
        resetHour: s.resetHour,
        reduceMotion: s.reduceMotion,
      }),
    },
  ),
)

/** Terapkan preferensi ke <html>. Dipanggil sekali saat start dan pada tiap perubahan. */
export function applyPrefs(
  s: Pick<AppState, 'theme' | 'fontSize'> & Partial<Pick<AppState, 'reduceMotion'>>,
  root: HTMLElement = document.documentElement,
) {
  root.dataset.theme = s.theme
  if (s.reduceMotion) root.dataset.motion = 'reduce'
  else delete root.dataset.motion
  if (s.fontSize === 'md') delete root.dataset.font
  else root.dataset.font = s.fontSize
}

export function bindPrefs() {
  applyPrefs(useAppStore.getState())
  return useAppStore.subscribe((s) => applyPrefs(s))
}
