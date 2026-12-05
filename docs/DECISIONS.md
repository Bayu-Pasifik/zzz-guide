# Keputusan proyek

Tanggal: 2026-12-05

## T0.1 Versi patch acuan
- Patch acuan awal: **3.4** (data diambil dari Prydwen.gg dan Game8 pada 2026-12-05; Game8 menyatakan versi 3.4 berjalan dan 3.5 diumumkan membawa Cecilia dan Hugie).
- Semua entri data membawa `patch` dan `verifiedAt`. Entri yang diambil dari halaman usang (beginner guide Des 2024, gacha Jun 2024, game modes Jan 2025) diberi `patch: "3.4"` dengan `confidence: "perlu-verifikasi"`.

## T0.2 Strategi aset dan lisensi
- skowt.cc adalah arsip aset game (hak cipta HoYoverse). Syarat dan kebijakan hak cipta skowt.cc tidak dibaca penuh dan belum ada izin redistribusi.
- **Keputusan (direvisi 2026-12-05):** pemilik proyek memutuskan memakai aset dari arsip lokal zenless-assets (hasil scrape skowt.cc). Gambar disalin ke `public/assets` lewat `npm run sync-assets`, dilayani dari domain sendiri (tanpa hotlink), dengan atribusi di manifest dan disclaimer fan site. Entri tanpa gambar tetap memakai Monogram. Risiko hak cipta HoYoverse ditanggung pemilik.
- Manifest aset (`src/data/assets.manifest.json`) disiapkan agar gambar resmi bisa ditambahkan nanti jika izin didapat; dengan atribusi.
- Situs mencantumkan disclaimer fan site tidak resmi.

## T0.3 Hosting
- GitHub Pages dari repositori `Bayu-Pasifik/zzz-guide`, deploy lewat GitHub Actions.
- URL: https://bayu-pasifik.github.io/zzz-guide/ (basename `/zzz-guide/`).
- Routing memakai HashRouter agar tidak perlu rewrite server di Pages.

## T0.4 Sumber verifikasi
1. Prydwen.gg (Agent, W-Engine, Disc, Bangboo, panduan).
2. Game8 (roster, jumlah, faksi, versi).
3. HoYoLAB/panduan komunitas (rutinitas harian).
4. In-game sebagai penentu akhir untuk angka (reset, biaya Battery, pity).
Teks sumber tidak disalin; ditulis ulang.

## T0.5 Agent pemula MVP
Gratis: Anby, Nicole, Billy, Ben, Corin, Soukaku.
Populer dan ramah pemula: Ellen, Zhu Yuan, Lycaon, Jane Doe.
Roster 66 entri tetap dimuat penuh (data ringkas), 10 Agent di atas punya halaman detail lengkap.
