# PRD: Panduan Pemula Zenless Zone Zero (ZZZ Starter Guide)

Versi: 1.0 | Tanggal: 2026-12-05 | Stack: React + TypeScript + Vite

## 1. Ringkasan

Situs panduan interaktif berbahasa Indonesia untuk pemain yang baru pertama kali main Zenless Zone Zero. Pemain dipandu dari nol: apa itu game ini, istilah dasar, kontrol dan combat, cara memilih dan membangun Agent, sistem gacha, rutinitas harian, sampai mode endgame. Tujuan akhir: pemula tidak perlu buka banyak sumber lain.

## 2. Temuan penting tentang sumber data (skowt.cc)

Halaman https://skowt.cc/games/zenless-zone-zero sudah dicek. Isinya **database aset visual** (ikon, portrait, splash art, model 3D, namecard), bukan panduan.

- 4.535 file, 26 section: 3D Models, Scene, Icon, Card, Head Icons, Character Icons, Weapons (254), Monsters (216), Mindscapes, Portraits, Items, Equip (57), Gacha, Splash Art, Food, dll.
- Roster 66 karakter (/roster/<slug>), NPC 2 (Wise, Belle).
- Per item hanya ada: thumbnail, nama, tipe aset. **Tidak ada** rarity, elemen, role, stat, skill, tier list, atau teks panduan.
- Tidak ditemukan API/JSON publik. Gambar di host `pack.skowt.cc`.
- Tidak ada section Bangboo, Drive Disc, W-Engine berlabel jelas (kemungkinan tersebar di Weapons/Equip/Items).

Pembaruan 2026-12-05: data panduan sudah dikumpulkan dari Prydwen.gg dan Game8 (lewat Playwright; fetch biasa kena 403/402). Hasil mentah ada di `docs/data-research/`: roster 66 Agent, 106 W-Engine, 32 set Drive Disc, 42 Bangboo, dan catatan beginner/gacha. Versi game saat pengambilan: 3.4 (3.5 diumumkan). Beberapa halaman Prydwen usang (beginner guide Des 2024, gacha Jun 2024), jadi wajib diverifikasi ke in-game sebelum dipublikasikan.

Konsekuensi:
1. **Konten panduan (teks, data stat, role, elemen) harus ditulis sendiri** dan diverifikasi ke sumber resmi / in-game / wiki komunitas.
2. skowt.cc hanya dipakai sebagai **referensi visual** (ikon dan portrait).
3. Aset adalah hak cipta HoYoverse. Cek /terms, /copyright, /legal skowt.cc dan kebijakan fan content HoYoverse sebelum hotlink atau redistribusi. Default aman: simpan aset sendiri hanya jika diizinkan, dan beri atribusi; kalau ragu, pakai placeholder ilustrasi sendiri.

## 3. Target pengguna

- Persona utama: pemain baru total (belum pernah main gacha action game), usia 15-30, berbahasa Indonesia, akses mayoritas dari HP.
- Persona sekunder: pemain gacha lain (Genshin/HSR) yang butuh pemetaan istilah.

## 4. Masalah yang diselesaikan

- Banyak istilah asing (Anomaly, Disorder, Stun, Chain Attack, Quick Assist, Decibel, Hollow, Bangboo, Drive Disc).
- Panduan yang ada tersebar, berbahasa Inggris, dan mengasumsikan pengetahuan awal.
- Pemula bingung: pakai pull ke mana, build apa, harus ngapain tiap hari.

## 5. Tujuan dan metrik

| Tujuan | Metrik |
|---|---|
| Pemula paham dasar dalam 15 menit | Rata-rata selesai Jalur Cepat >= 70% |
| Konten mudah dicari | Pencarian istilah menghasilkan hasil relevan di top 3 |
| Cepat di HP | Lighthouse Performance >= 90 mobile, LCP < 2,5 s |
| Aksesibel | Lighthouse A11y >= 95 |
| Dipakai ulang | Pengguna kembali >= 30% (checklist harian tersimpan) |

## 6. Ruang lingkup

### 6.1 Masuk (MVP)

1. **Beranda**: pengantar, tombol "Mulai dari Nol", progres belajar.
2. **Jalur Belajar (Learning Path)** berurutan, tiap bab ada kuis mini:
   1. Apa itu ZZZ (premis, Hollow, Proxy, Inter-Knot, Victoria Housekeeping dll.)
   2. Memulai (akun, unduh, platform, pengaturan awal, kontrol)
   3. Combat dasar (serangan biasa, dodge, Perfect Dodge, parry, special skill EX, Chain Attack, Ultimate, Decibel Rush, Stun)
   4. Atribut dan Spesialisasi (Physical, Fire, Ice, Electric, Ether; Attack, Stun, Anomaly, Support, Defense, Rupture)
   5. Anomaly dan Disorder (buildup, efek per atribut)
   6. Tim dan sinergi (komposisi 3 Agent, Quick Assist, Defensive Assist, Faction)
   7. Progres Agent (level, Core Skill, skill, Mindscape, Ascension)
   8. W-Engine dan Drive Disc (slot 1-6, set 2pc/4pc, main stat, sub stat)
   9. Bangboo
   10. Mode game (Story, Hollow Zero, Shiyu Defense, Deadly Assault, Notorious Hunt, dll.)
   11. Ekonomi dan Gacha (mata uang, pity, banner, strategi hemat)
   12. Rutinitas harian dan mingguan
   13. Kesalahan umum pemula
3. **Glosarium** (cari, filter huruf/kategori, tooltip inline di seluruh teks).
4. **Database Agent** (daftar, filter atribut/spesialisasi/rarity/faction, halaman detail ringkas: peran, kelebihan, tim cocok, rekomendasi W-Engine dan set Disc, level kesulitan untuk pemula).
5. **Database W-Engine, Drive Disc, Bangboo** (daftar dan detail ringkas).
6. **Rekomendasi "Siapa Agent pertamamu?"** (kuis 5 pertanyaan, hasil berupa saran).
7. **Checklist harian/mingguan** tersimpan di localStorage.
8. **Kalkulator pull sederhana** (estimasi pity, jumlah Polychrome/Film).
9. **Pencarian global** (Ctrl+K).
10. Tema gelap/terang, responsif, PWA basic (offline baca).
11. Lencana "Diverifikasi patch X.Y" di tiap bab dan halaman data.

### 6.2 Tidak masuk (nanti)

- Akun login, sinkron lintas perangkat.
- Import data akun game (UID) / scanner.
- Build optimizer / damage calculator penuh.
- Multi-bahasa selain Indonesia (siapkan i18n, isi bahasa Inggris belakangan).
- Komentar komunitas.

## 7. Kebutuhan fungsional (ringkas)

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F1 | Jalur belajar berurutan, status selesai tersimpan | P0 |
| F2 | Tiap bab: ringkasan 30 detik, penjelasan detail, contoh, kesalahan umum, kuis mini | P0 |
| F3 | Glosarium dengan tooltip otomatis pada istilah | P0 |
| F4 | Daftar dan detail Agent dengan filter | P0 |
| F5 | Daftar W-Engine, Drive Disc, Bangboo | P1 |
| F6 | Kuis "Agent pertama" | P1 |
| F7 | Checklist harian/mingguan, reset otomatis per zona waktu server | P1 |
| F8 | Kalkulator pull | P2 |
| F9 | Pencarian global | P1 |
| F10 | Mode gelap/terang, ukuran font | P1 |
| F11 | PWA offline | P2 |
| F12 | Lencana versi patch dan tanggal verifikasi | P0 |

## 8. Kebutuhan non-fungsional

- Performa: code-splitting per rute, gambar WebP/AVIF, lazy load, LCP < 2,5 s di 4G.
- Aksesibilitas: WCAG 2.2 AA, navigasi keyboard, kontras, `prefers-reduced-motion`, alt text.
- SEO: judul/meta per halaman, sitemap, prerender statis (SSG) untuk bab.
- Maintainability: konten dipisah dari kode (MDX + JSON), skema tervalidasi (Zod).
- Privasi: tanpa pelacak pihak ketiga; analitik opsional dan anonim.
- Legal: disclaimer "fan site tidak resmi, tidak berafiliasi dengan HoYoverse", atribusi sumber aset dan data.

## 9. Sumber data dan strategi konten

| Kebutuhan | Sumber | Catatan |
|---|---|---|
| Ikon/portrait Agent, Bangboo, item | skowt.cc (cek lisensi) | Hanya visual |
| Stat, skill, rarity, atribut, role | Wiki komunitas (mis. Fandom/Game8/Prydwen), in-game, situs resmi | Verifikasi silang minimal 2 sumber |
| Mekanik, istilah | In-game tutorial + wiki | Tulis ulang dengan kata sendiri |
| Tier/rekomendasi | Penilaian editorial, ditandai subjektif | Tanggal revisi wajib |

Model data (JSON/Zod) didefinisikan di DESIGN.md. Karena patch mengubah data, tiap entri punya `patch` dan `verifiedAt`.

## 10. Risiko

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Lisensi aset | Takedown | Cek terms, atribusi, fallback placeholder, folder aset terpisah mudah dihapus |
| Data cepat usang tiap patch | Info salah | Lencana patch, skrip validasi, proses update per patch |
| Beban menulis konten besar | Jadwal molor | Rilis bertahap per bab, MVP 6 bab dulu |
| Akurasi mekanik/gacha | Menyesatkan pemain | Verifikasi in-game, tandai angka yang bisa berubah |
| Tidak ada API skowt | Tidak bisa sinkron otomatis | Data kurasi manual |

## 11. Rilis

- **M1 (MVP inti)**: kerangka, bab 1-6, glosarium, Agent list/detail untuk Agent pemula, deploy.
- **M2**: bab 7-13, W-Engine/Disc/Bangboo, checklist, pencarian.
- **M3**: kuis Agent pertama, kalkulator pull, PWA, polish A11y/performa.
- **M4**: update per patch, i18n Inggris.

## 12. Pertanyaan terbuka

1. Boleh hotlink/simpan aset skowt.cc? (cek terms; mungkin hubungi pemilik)
2. Hosting target (Vercel/Netlify/GitHub Pages)?
3. Siapa yang menulis dan memverifikasi konten tiap patch?
4. Perlu mode Inggris dari awal?
5. Versi patch acuan awal (mis. 2.x) harus dikunci sebelum menulis data.
