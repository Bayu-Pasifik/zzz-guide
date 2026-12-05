# DESIGN: Panduan Pemula ZZZ

Versi: 1.0 | Acuan: PRD.md

## 1. Arah visual

Nuansa: urban futuristik ala ZZZ (neon di atas latar gelap, aksen kuning-hijau lime, tipografi tegas, elemen "kaset/TV"). Tetap ramah baca untuk teks panjang.

- Mode gelap default, mode terang tersedia.
- Prinsip: satu ide per layar, teks pendek, istilah selalu bisa disentuh untuk arti.
- Hindari tampilan template: pakai grid asimetris, panel bergaya monitor, label ala kaset.

### Token desain

| Token | Gelap | Terang |
|---|---|---|
| `--bg` | #0B0C10 | #F4F4EF |
| `--surface` | #15171E | #FFFFFF |
| `--surface-2` | #1E212B | #ECECE4 |
| `--text` | #ECECEC | #14161C |
| `--muted` | #9AA0AE | #5B6070 |
| `--accent` (lime) | #D7FF3A | #6B8E00 |
| `--accent-2` (merah neon) | #FF3B5C | #C4163A |
| `--border` | #2A2E3B | #D4D4CA |

Warna atribut (selalu disertai ikon dan label teks, jangan warna saja):
Physical #E8C07A, Fire #FF6A3D, Ice #6FD6FF, Electric #4D7CFF, Ether #C25BFF.

Tipografi: judul display tebal condensed (mis. Anton / Bebas Neue), isi Inter atau Noto Sans, kode/angka mono. Skala 1.25, isi minimal 16 px, line-height 1.6.
Spasi: kelipatan 4 px. Radius 4/8 px. Motion 150-250 ms, hormati `prefers-reduced-motion`.

## 2. Arsitektur informasi

```
/                      Beranda
/mulai                 Jalur Belajar (daftar bab + progres)
/mulai/:bab            Bab (MDX) + kuis mini + prev/next
/glosarium             Glosarium
/agent                 Daftar Agent (filter)
/agent/:slug           Detail Agent
/w-engine, /w-engine/:slug
/drive-disc, /drive-disc/:slug
/bangboo, /bangboo/:slug
/alat/agent-pertama    Kuis rekomendasi
/alat/checklist        Checklist harian/mingguan
/alat/kalkulator-pull  Kalkulator pull
/tentang               Sumber, atribusi, disclaimer
*                      404
```

Navigasi: header (logo, Mulai, Database, Alat, Cari Ctrl+K, tema). Mobile: bottom tab bar (Mulai, Database, Alat, Cari).

## 3. Layout halaman utama

### Beranda
1. Hero: judul, satu kalimat nilai, tombol "Mulai dari nol" dan "Lewati ke Agent".
2. Progres belajar (ring + bab lanjutan).
3. "Kamu baru? Mulai 3 hal ini" (3 kartu).
4. Pintasan: Glosarium, Checklist hari ini, Kuis Agent pertama.
5. Footer: disclaimer, atribusi, versi patch acuan.

### Bab
- Kiri (desktop): daftar isi bab dan progres. Kanan: konten.
- Struktur tetap: **Ringkasan 30 detik** > **Penjelasan** > **Contoh/Gambar** > **Kesalahan umum** > **Kuis mini (3 soal)** > Prev/Next.
- Istilah glosarium berupa teks bergaris titik dengan tooltip/popover (di mobile: bottom sheet).
- Callout: Tip, Awas, Info angka bisa berubah.

### Detail Agent
Header (portrait, nama, atribut, spesialisasi, rarity, faction) > "Cocok untuk pemula?" (skor 1-5 + alasan) > Peran dalam tim > Skill singkat > W-Engine dan Disc rekomendasi > Tim contoh > Tips bermain > Lencana patch.

## 4. Komponen UI

`AppShell`, `Header`, `BottomTabs`, `ThemeToggle`, `SearchPalette`, `ChapterLayout`, `Toc`, `Callout`, `GlossaryTerm`, `Quiz`, `ProgressRing`, `AgentCard`, `FilterBar`, `AttributeBadge`, `SpecialtyBadge`, `RarityBadge`, `PatchBadge`, `StatTable`, `TeamBuilderCard`, `ChecklistItem`, `PullCalculator`, `EmptyState`, `ErrorBoundary`, `Skeleton`.

Semua komponen: dapat difokus keyboard, label ARIA, state loading/kosong/error.

## 5. Arsitektur teknis

- **Build**: Vite + React 18 + TypeScript (strict).
- **Routing**: React Router (data router), lazy per rute.
- **State**: Zustand untuk progres, tema, checklist (persist localStorage). Tidak perlu server state.
- **Konten bab**: MDX (`@mdx-js/rollup`) dengan frontmatter; komponen MDX: `Callout`, `GlossaryTerm`, `Quiz`.
- **Data database**: JSON di `src/data/*.json`, divalidasi Zod saat build (`scripts/validate-data.ts`).
- **Pencarian**: Fuse.js (indeks dibangun saat build dari bab, glosarium, Agent).
- **Gaya**: Tailwind CSS + CSS variables untuk token; tanpa library komponen berat.
- **Animasi**: CSS dan Motion ringan, nonaktif jika reduced motion.
- **PWA**: vite-plugin-pwa (precache bab dan data, aset gambar runtime cache).
- **Prerender/SEO**: vite-ssg atau prerender statis rute bab; meta via react-helmet-async.
- **Test**: Vitest + Testing Library (unit), Playwright (e2e + axe a11y).
- **Kualitas**: ESLint, Prettier, Husky + lint-staged, CI GitHub Actions (lint, type, test, validate-data, build, Lighthouse CI).

### Struktur folder

```
zzz-guide/
  docs/                 PRD, DESIGN, TASKS
  public/
  src/
    app/                router, providers, AppShell
    components/         UI umum
    features/
      learn/            bab, quiz, progres
      glossary/
      agents/ engines/ discs/ bangboo/
      tools/            checklist, pull-calc, agent-quiz
      search/
    content/chapters/   *.mdx
    data/               agents.json, engines.json, discs.json, bangboo.json, glossary.json
    lib/                schema (zod), store, utils, i18n
    styles/
  scripts/              validate-data, build-search-index, fetch-assets (manual)
```

## 6. Model data (Zod, ringkas)

```ts
const Attribute = z.enum(['physical','fire','ice','electric','ether']);
const Specialty = z.enum(['attack','stun','anomaly','support','defense','rupture']);

Agent = {
  slug, name, rarity: 'S'|'A', attribute, specialty, faction,
  attackType?: 'slash'|'pierce'|'strike',
  beginnerScore: 1-5, beginnerReason: string,
  role: string, pros: string[], cons: string[],
  recommended: { engines: slug[], discSets: slug[], teams: slug[][] },
  image: { icon, portrait }, // sumber + atribusi
  patch: string, verifiedAt: ISODate, sources: url[]
}
Engine = { slug, name, rarity, specialty, baseStat, effect, patch, ... }
DiscSet = { slug, name, twoPiece, fourPiece, bestFor: Specialty[], patch, ... }
Bangboo = { slug, name, rarity, attribute?, role, patch, ... }
GlossaryTerm = { id, term, aliases[], short, long, category, related[] }
Chapter(frontmatter) = { slug, order, title, summary, readMinutes, patch, quiz[] }
```

Aset gambar: dipetakan lewat `assets.manifest.json` (slug > URL/berkas + lisensi + atribusi) supaya mudah diganti atau dihapus.

## 7. Aksesibilitas dan performa

- Kontras >= 4.5:1, fokus terlihat, skip link, landmark semantik.
- Info atribut tidak bergantung warna saja.
- Gambar WebP/AVIF responsif (`srcset`), `loading="lazy"`, dimensi tetap (cegah CLS).
- Budget JS awal < 150 KB gzip; font subset dan `font-display: swap`.

## 8. Konten: gaya penulisan

- Bahasa Indonesia santai, kalimat pendek, istilah game dipertahankan dalam bahasa Inggris dengan penjelasan saat pertama muncul.
- Tiap bab mulai dengan "Setelah bab ini kamu bisa...".
- Angka yang bisa berubah per patch ditandai ikon info.
- Tidak menyalin teks dari wiki; tulis ulang dan cantumkan sumber.
