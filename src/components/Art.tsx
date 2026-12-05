import { useState } from 'react'
import { getAsset } from '@/lib/assets'

const ATTR_VAR: Record<string, string> = {
  physical: 'var(--attr-physical)',
  fire: 'var(--attr-fire)',
  ice: 'var(--attr-ice)',
  electric: 'var(--attr-electric)',
  ether: 'var(--attr-ether)',
  wind: 'var(--attr-wind)',
  lumiflux: 'var(--attr-lumiflux)',
}

export function initials(name: string) {
  const parts = name
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .trim()
    .split(/\s+/)
  return (parts.length > 1 ? parts[0][0] + parts[1][0] : parts[0].slice(0, 2)).toUpperCase()
}

/** Pengganti gambar: kotak inisial berwarna atribut. Tidak memakai aset game. */
export function Monogram({
  name,
  attribute,
  size = 64,
  className = '',
}: {
  name: string
  attribute?: string
  size?: number
  className?: string
}) {
  const color = (attribute && ATTR_VAR[attribute]) || 'var(--muted)'
  return (
    <span
      role="img"
      aria-label={name}
      className={`font-display inline-flex shrink-0 items-center justify-center rounded-md text-xl select-none ${className}`}
      style={{
        width: size,
        height: size,
        color: 'var(--bg)',
        background: `linear-gradient(135deg, ${color}, color-mix(in srgb, ${color} 55%, var(--surface-2)))`,
        fontSize: size * 0.38,
      }}
    >
      {initials(name)}
    </span>
  )
}

/**
 * Gambar dengan fallback. Bila manifest punya entri, pakai gambar itu; bila gagal
 * dimuat atau tidak ada entri, tampilkan Monogram. Dimensi tetap agar tidak ada CLS.
 */
export default function Art({
  group,
  slug,
  name,
  attribute,
  size = 64,
}: {
  group: 'agents' | 'bangboo' | 'engines'
  slug: string
  name: string
  attribute?: string
  size?: number
}) {
  const entry = getAsset(group, slug)
  const [failed, setFailed] = useState(false)
  if (!entry || failed) return <Monogram name={name} attribute={attribute} size={size} />
  return (
    <img
      src={entry.src}
      alt={name}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="shrink-0 rounded-md object-cover"
    />
  )
}
