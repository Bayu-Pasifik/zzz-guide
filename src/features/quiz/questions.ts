export interface Option {
  label: string
  /** bobot per slug Agent */
  w: Record<string, number>
}
export interface Question {
  id: string
  q: string
  options: Option[]
}

export const QUESTIONS: Question[] = [
  {
    id: 'style',
    q: 'Gaya main seperti apa yang kamu suka?',
    options: [
      { label: 'Serangan beruntun, tembak dari jarak', w: { 'zhu-yuan': 3, billy: 2 } },
      { label: 'Dekat dan lincah, banyak kombo', w: { ellen: 3, corin: 2, billy: 1 } },
      { label: 'Cepat bikin musuh Stun lalu minggir', w: { anby: 3, lycaon: 3 } },
      { label: 'Membantu tim dari belakang', w: { nicole: 3, soukaku: 2 } },
    ],
  },
  {
    id: 'difficulty',
    q: 'Seberapa mau kamu belajar mekanik rumit?',
    options: [
      { label: 'Yang gampang saja dulu', w: { anby: 3, nicole: 3, billy: 1 } },
      { label: 'Sedang, asal tetap seru', w: { 'zhu-yuan': 2, lycaon: 2, soukaku: 1 } },
      { label: 'Suka tantangan dan kombo panjang', w: { ellen: 2, corin: 2, 'jane-doe': 3 } },
    ],
  },
  {
    id: 'role',
    q: 'Peran apa yang paling kamu butuhkan sekarang?',
    options: [
      { label: 'Penghasil damage utama (DPS)', w: { 'zhu-yuan': 3, ellen: 3, billy: 2, corin: 1 } },
      { label: 'Pembuka Stun (Stunner)', w: { anby: 3, lycaon: 3 } },
      { label: 'Pendukung (Support)', w: { nicole: 3, soukaku: 3 } },
      { label: 'Tank atau pelindung', w: { ben: 3 } },
    ],
  },
  {
    id: 'element',
    q: 'Atribut mana yang kamu suka?',
    options: [
      { label: 'Es atau Elektrik', w: { ellen: 2, lycaon: 2, soukaku: 2, anby: 2 } },
      { label: 'Ether', w: { 'zhu-yuan': 2, nicole: 2 } },
      { label: 'Physical', w: { billy: 2, corin: 2, 'jane-doe': 2 } },
      { label: 'Api', w: { ben: 3 } },
      { label: 'Bebas', w: {} },
    ],
  },
  {
    id: 'budget',
    q: 'Bagaimana dengan gacha?',
    options: [
      {
        label: 'Tidak mau keluar uang, hanya pakai yang gratis',
        w: { anby: 3, nicole: 3, billy: 3, ben: 2, corin: 2, soukaku: 2 },
      },
      { label: 'Boleh tarik sedikit', w: { 'zhu-yuan': 2, lycaon: 2 } },
      { label: 'Siap mengejar Agent kuat', w: { ellen: 2, 'jane-doe': 2, 'zhu-yuan': 1 } },
    ],
  },
]
