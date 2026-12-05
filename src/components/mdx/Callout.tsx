import type { ReactNode } from 'react'

export type CalloutKind = 'tip' | 'warn' | 'info' | 'patch'

const STYLE: Record<CalloutKind, { label: string; icon: string; bar: string }> = {
  tip: { label: 'Tip', icon: '★', bar: 'border-accent' },
  warn: { label: 'Awas', icon: '!', bar: 'border-accent-2' },
  info: { label: 'Info', icon: 'i', bar: 'border-electric' },
  patch: { label: 'Bisa berubah per patch', icon: '↻', bar: 'border-lumiflux' },
}

export default function Callout({
  kind = 'info',
  title,
  children,
}: {
  kind?: CalloutKind
  title?: string
  children: ReactNode
}) {
  const s = STYLE[kind]
  return (
    <aside className={`bg-surface my-5 rounded-md border-l-4 p-4 ${s.bar}`} data-callout={kind}>
      <p className="mb-1 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide">
        <span aria-hidden="true">{s.icon}</span>
        {title ?? s.label}
      </p>
      <div className="text-text [&>p]:my-1">{children}</div>
    </aside>
  )
}
