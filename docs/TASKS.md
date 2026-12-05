# TASKS: Panduan Pemula ZZZ

Legenda: [ ] belum, [~] sebagian, [x] selesai. Estimasi: S (<=0,5 hari), M (1 hari), L (2-3 hari).
Acuan: PRD.md, DESIGN.md.

## Fase 0: Keputusan dan persiapan

- [x] T0.1 Tentukan versi patch acuan dan catat di `docs/DECISIONS.md` (S)
- [x] T0.2 Cek terms/copyright skowt.cc dan kebijakan fan content HoYoverse; putuskan strategi aset (hotlink / simpan lokal / placeholder) (S)
- [x] T0.3 Pilih hosting dan domain (S)
- [x] T0.4 Tentukan 2-3 sumber verifikasi data (wiki komunitas, in-game, situs resmi) (S)
- [x] T0.5 Susun daftar Agent pemula MVP (mis. 8-10 Agent: agent awal/gratis + populer) (S)

## Fase 1: Fondasi proyek (M1)

- [x] T1.1 Init Vite + React + TS strict, ESLint, Prettier, Husky (S)
- [x] T1.2 Tailwind + token desain (CSS variables, gelap/terang) (S)
- [x] T1.3 React Router, `AppShell`, `Header`, `BottomTabs`, halaman 404 (M)
- [x] T1.4 Zustand store (tema, progres, checklist) dengan persist (S)
- [x] T1.5 Setup MDX + frontmatter + komponen `Callout` (M)
- [x] T1.6 Setup Zod schema dan `scripts/validate-data.ts` (M)
- [x] T1.7 Setup Vitest, Testing Library, Playwright + axe (M)
- [x] T1.8 CI GitHub Actions: lint, tsc, test, validate-data, build (S)
- [x] T1.9 Deploy awal (halaman kosong) dan cek URL publik (S)

## Fase 2: Konten inti dan Jalur Belajar (M1)

- [x] T2.1 Layout `ChapterLayout`, `Toc`, prev/next, simpan progres (M)
- [x] T2.2 Komponen `Quiz` (pilihan ganda, umpan balik, skor tersimpan) (M)
- [x] T2.3 Glosarium: data + halaman + pencarian/filter (M)
- [x] T2.4 `GlossaryTerm` tooltip (desktop) dan bottom sheet (mobile) + auto-link istilah di MDX (M)
- [x] T2.5 Bab 1 Apa itu ZZZ (M)
- [x] T2.6 Bab 2 Memulai: akun, platform, pengaturan, kontrol (M)
- [x] T2.7 Bab 3 Combat dasar: dodge, Perfect Dodge, parry, EX Special, Chain Attack, Ultimate, Decibel Rush, Stun (L)
- [x] T2.8 Bab 4 Atribut dan Spesialisasi (M)
- [x] T2.9 Bab 5 Anomaly dan Disorder (M)
- [x] T2.10 Bab 6 Tim dan sinergi: Quick Assist, Defensive Assist, faction (M)
- [x] T2.11 Beranda + halaman daftar bab + progres ring (M)
- [x] T2.12 Isi glosarium minimal 60 istilah (L)
- [~] T2.13 Verifikasi akurasi bab 1-6 di in-game, isi `patch` dan `verifiedAt` (M). Sebagian: dicek silang ke 3 sumber (Prydwen, Game8, HoYoLAB); verifikasi in-game tidak bisa dilakukan dari sini, jadi `confidence` tetap `perlu-verifikasi`

## Fase 3: Database Agent (M1-M2)

- [x] T3.1 Skema dan data Agent MVP (8-10 Agent) + sumber (L)
- [x] T3.2 Manifest aset gambar + komponen `Image` dengan fallback (M)
- [x] T3.3 `AgentCard`, `AttributeBadge`, `SpecialtyBadge`, `RarityBadge`, `PatchBadge` (M)
- [x] T3.4 Halaman daftar Agent + `FilterBar` (atribut, spesialisasi, rarity, faction) (M)
- [x] T3.5 Halaman detail Agent (skor pemula, peran, tips, rekomendasi) (L)
- [~] T3.6 Lengkapi seluruh roster (bertahap, 66+ Agent) (L, berulang). Sebagian: 66 entri data dasar ada; detail 64 Agent (Kafka dan The Storyteller belum, sumber belum merilis kit); faksi baru 10 (sisanya perlu scraping tambahan)

## Fase 4: Bab lanjutan dan database pendukung (M2)

- [x] T4.1 Bab 7 Progres Agent: level, Core Skill, skill, Mindscape, Ascension (M)
- [x] T4.2 Bab 8 W-Engine dan Drive Disc: slot, set, main/sub stat (L)
- [x] T4.3 Bab 9 Bangboo (M)
- [x] T4.4 Bab 10 Mode game: Story, Hollow Zero, Shiyu Defense, Deadly Assault, Notorious Hunt (L)
- [x] T4.5 Bab 11 Ekonomi dan Gacha: mata uang, pity, banner, strategi hemat (L)
- [x] T4.6 Bab 12 Rutinitas harian dan mingguan (M)
- [x] T4.7 Bab 13 Kesalahan umum pemula (S)
- [x] T4.8 Data + halaman W-Engine (list, detail) (L)
- [x] T4.9 Data + halaman Drive Disc (list, detail) (L)
- [x] T4.10 Data + halaman Bangboo (list, detail) (M)
- [~] T4.11 Verifikasi bab 7-13 dan data di in-game; catat patch (M). Sebagian: dicek silang ke sumber web; verifikasi in-game tidak bisa dilakukan dari sini, `confidence` tetap `perlu-verifikasi`

## Fase 5: Alat dan pencarian (M2-M3)

- [x] T5.1 Checklist harian/mingguan + reset otomatis sesuai zona waktu server (M)
- [x] T5.2 Pencarian global: build indeks (Fuse.js), `SearchPalette` Ctrl+K (M)
- [x] T5.3 Kuis "Agent pertama": bank pertanyaan, logika skor, halaman hasil (M)
- [x] T5.4 Kalkulator pull: input pull/sumber daya, estimasi pity, validasi angka vs bab 11 (M)
- [x] T5.5 Pengaturan: ukuran font, kurangi animasi (S)

## Fase 6: Kualitas, SEO, PWA (M3)

- [~] T6.1 Audit aksesibilitas (axe + manual keyboard + screen reader) dan perbaikan (M). Sebagian: axe otomatis dan e2e keyboard lulus; uji screen reader manual belum dilakukan
- [x] T6.2 Optimasi gambar (WebP/AVIF, srcset, lazy), cek CLS (M). Catatan: situs belum memakai gambar raster (lihat DECISIONS T0.2), jadi konversi WebP/AVIF tidak berlaku; `Art` sudah lazy dengan dimensi tetap dan CLS diuji < 0,1
- [x] T6.3 Code-splitting per rute, budget JS < 150 KB gzip (M)
- [~] T6.4 SEO: meta per halaman, sitemap, robots, prerender bab (M). Sebagian: meta per halaman, sitemap (alamat hash), robots, OG selesai; prerender bab belum karena router berbasis hash (butuh router riwayat + 404.html untuk Pages)
- [x] T6.5 PWA: manifest, service worker, offline baca (M)
- [x] T6.6 Lighthouse CI di pipeline (mobile >= 90 Performance, >= 95 A11y) (S)
- [x] T6.7 e2e: alur pemula (beranda > bab 1 > kuis > progres tersimpan) (M)
- [~] T6.8 Uji manual di HP (Android/iOS) dan browser utama (S). Sebagian: emulasi Pixel 7 (Chrome) lolos e2e, tanpa overflow horizontal, tangkapan layar diperiksa; uji di perangkat Android/iOS asli dan Safari/Firefox belum
- [x] T6.9 Halaman Tentang: sumber, atribusi, disclaimer fan site (S)

## Fase 7: Peluncuran dan pemeliharaan (M4)

- [ ] T7.1 Uji pengguna dengan 3-5 pemula nyata; catat titik bingung (M). Belum: butuh pemain pemula sungguhan, tidak bisa dikerjakan dari sini
- [ ] T7.2 Perbaiki konten berdasarkan umpan balik (M). Belum: menunggu hasil T7.1
- [x] T7.3 Dokumen proses update per patch (checklist: data, bab, lencana, validasi) (S)
- [ ] T7.4 Rilis publik dan monitor error (S)
- [ ] T7.5 i18n Inggris (opsional) (L). Belum: opsional, ditunda
- [ ] T7.6 Ulangi siklus update tiap patch baru (berulang). Berulang: ikuti docs/UPDATE-PROCESS.md tiap patch

## Urutan kerja disarankan

T0.x > T1.1-T1.9 > T2.1-T2.4 > T2.5-T2.11 (tulis bab sambil jalan) > T3.x > Fase 4 > Fase 5 > Fase 6 > Fase 7.

## Definition of Done (per tugas)

- Lint, tsc, test hijau; data lolos validasi Zod.
- Dicek keyboard dan layar 360 px.
- Konten: diverifikasi ke minimal 2 sumber atau in-game, ada `patch` dan `verifiedAt`.
