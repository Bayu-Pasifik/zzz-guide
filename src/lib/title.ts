import { agents } from '@/features/agents/agents'
import { bangboo } from '@/features/bangboo/bangboo'
import { discs } from '@/features/discs/discs'
import { engines } from '@/features/engines/engines'
import { chapters } from '@/features/learn/chapters'

const SITE = 'Panduan Pemula ZZZ'

const STATIC: Record<string, [string, string]> = {
  '/': [
    SITE,
    'Panduan pemula Zenless Zone Zero dalam bahasa Indonesia: combat, Agent, W-Engine, Drive Disc, gacha, dan rutinitas harian.',
  ],
  '/mulai': [
    'Belajar dari nol',
    'Daftar bab panduan pemula ZZZ, berurutan dari dasar sampai kebiasaan harian.',
  ],
  '/glosarium': [
    'Glosarium',
    'Arti istilah Zenless Zone Zero dalam bahasa Indonesia: Daze, Stun, Chain Attack, pity, dan lainnya.',
  ],
  '/agent': [
    'Database Agent',
    'Daftar seluruh Agent ZZZ dengan filter atribut, spesialisasi, rarity, dan faksi.',
  ],
  '/w-engine': ['Database W-Engine', 'Daftar W-Engine ZZZ berdasarkan rarity dan spesialisasi.'],
  '/drive-disc': ['Database Drive Disc', 'Daftar set Drive Disc ZZZ beserta bonus 2pc dan 4pc.'],
  '/bangboo': ['Database Bangboo', 'Daftar Bangboo ZZZ beserta ringkasan skill A, B, dan C.'],
  '/alat/agent-pertama': [
    'Kuis: Agent pertamaku',
    'Jawab lima pertanyaan untuk tahu Agent mana yang cocok dengan gaya mainmu.',
  ],
  '/alat/checklist': [
    'Checklist harian dan mingguan',
    'Checklist tugas harian dan mingguan ZZZ dengan reset otomatis sesuai zona waktu server.',
  ],
  '/alat/kalkulator-pull': [
    'Kalkulator tarikan',
    'Hitung tarikan yang kamu punya terhadap pity banner Agent, W-Engine, dan Bangboo.',
  ],
  '/pengaturan': ['Pengaturan', 'Ukuran teks, tema, dan pengaturan animasi.'],
  '/tentang': ['Tentang situs', 'Sumber data, atribusi, dan disclaimer situs penggemar ini.'],
}

export function resolveMeta(pathname: string): { title: string; description: string } {
  const path = pathname.replace(/\/+$/, '') || '/'
  const s = STATIC[path]
  if (s) return { title: s[0] === SITE ? SITE : `${s[0]} · ${SITE}`, description: s[1] }

  const [, section, slug] = path.split('/')
  const pick = <T extends { slug: string; name?: string; title?: string; summary?: string }>(
    list: T[],
    desc: (x: T) => string,
  ) => {
    const x = list.find((i) => i.slug === slug)
    return x ? { title: `${x.name ?? x.title} · ${SITE}`, description: desc(x) } : null
  }
  const found =
    section === 'mulai'
      ? pick(chapters, (c) => c.summary)
      : section === 'agent'
        ? pick(
            agents,
            (a) =>
              `Profil Agent ${a.name} di Zenless Zone Zero: peran, kelebihan, kekurangan, dan W-Engine yang cocok.`,
          )
        : section === 'w-engine'
          ? pick(
              engines,
              (e) =>
                `W-Engine ${e.name} di Zenless Zone Zero: rarity, spesialisasi, dan Agent yang cocok.`,
            )
          : section === 'drive-disc'
            ? pick(
                discs,
                (d) => `Set Drive Disc ${d.name} di Zenless Zone Zero: bonus 2pc dan 4pc.`,
              )
            : section === 'bangboo'
              ? pick(bangboo, (b) => `Bangboo ${b.name} di Zenless Zone Zero: skill A, B, dan C.`)
              : null
  return found ?? { title: `Halaman tidak ditemukan · ${SITE}`, description: STATIC['/'][1] }
}
