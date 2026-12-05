import { useAppStore } from '@/lib/store'

export default function ThemeToggle() {
  const theme = useAppStore((s) => s.theme)
  const toggle = useAppStore((s) => s.toggleTheme)
  const next = theme === 'dark' ? 'terang' : 'gelap'
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Ganti ke tema ${next}`}
      title={`Tema ${next}`}
      className="border-border text-muted hover:text-text rounded-sm border px-2.5 py-1.5 text-sm"
    >
      <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
    </button>
  )
}
