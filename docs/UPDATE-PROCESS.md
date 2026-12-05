# Proses update tiap patch

Dipakai setiap kali ZZZ merilis versi baru (kira-kira tiap enam pekan). Tujuannya: konten tetap benar, dan pembaca tahu seberapa baru tiap halaman.

## 1. Kumpulkan perubahan (sebelum menulis)

- Baca catatan patch resmi dan ringkasan dari dua sumber acuan (Prydwen, Game8). Catat: Agent, W-Engine, Drive Disc, Bangboo baru; perubahan mekanik; perubahan mode dan hadiah; perubahan jam reset.
- Simpan catatan mentah di `docs/data-research/` dengan tanggal dan URL sumber. Tulis ulang dengan kata sendiri; jangan menyalin teks.
- Bila halaman sumber terlihat lebih lama dari patch, catat tanggalnya. Jangan menganggapnya terkini.

## 2. Perbarui data

1. Tambah atau ubah entri di `src/data/agents.json`, `engines.json`, `discs.json`, `bangboo.json`, dan `glossary.json`.
2. Setiap entri baru wajib punya `patch`, `verifiedAt` (tanggal hari ini), `confidence`, dan `sources`.
3. Jalankan `npm run validate-data`. Perbaiki semua galat (slug ganda, referensi putus, kolom wajib).
4. Entri yang belum dicek di game tetap `confidence: "perlu-verifikasi"`.

## 3. Perbarui bab

- Telusuri bab yang menyebut angka (Battery, pity, biaya stage, hadiah). Bandingkan dengan catatan patch.
- Ubah isi, lalu perbarui `patch` dan `verifiedAt` di frontmatter. Kuis ikut diperiksa bila jawabannya berubah.
- Bab yang tidak berubah tidak perlu diubah tanggalnya kecuali sudah dicek ulang.
- Perbarui angka di `src/features/pull/pull.ts` bila pity atau peluang gacha berubah. Tes `pull.test.ts` memastikan konsistensi dengan bab 11.

## 4. Lencana dan teks patch

- Ganti "patch 3.4" di `Footer.tsx`, `src/lib/title.ts` (bila ada), dan bab yang menyebutnya.
- Cari sisa nomor lama: `grep -rn "3\.4" src docs/PRD.md`.

## 5. Verifikasi

```bash
npm run validate-data
npx tsc --noEmit
npm run lint
npm test
npm run build && npm run check-budget
npx playwright test
```

Lalu jalankan `npx @lhci/cli autorun` bila ada perubahan besar pada halaman.

## 6. Rilis

- Satu PR (atau commit) per kelompok perubahan: data, bab, kode. Pesan commit memuat nomor patch.
- Setelah masuk ke `main`, CI dan Pages berjalan otomatis. Buka situs live dan periksa beranda, satu bab, dan satu halaman Agent.
- Bila ada koreksi pembaca, tangani lewat isu GitHub dan catat di pesan commit.

## Daftar cek singkat

- [ ] Catatan patch dibaca dan disimpan di `docs/data-research/`
- [ ] Data baru dan berubah masuk, `validate-data` hijau
- [ ] Bab dengan angka berubah diperbarui, `patch` dan `verifiedAt` diganti
- [ ] `pull.ts`, jam reset checklist, dan teks footer dicek
- [ ] Lint, tsc, tes, build, anggaran JS, dan e2e hijau
- [ ] Situs live diperiksa setelah deploy
