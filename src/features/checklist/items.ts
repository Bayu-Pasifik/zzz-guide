export interface ChecklistItem {
  id: string
  label: string
  hint?: string
  period: 'daily' | 'weekly'
  /** item opsional: hanya jika sempat */
  optional?: boolean
}

export const ITEMS: ChecklistItem[] = [
  { id: 'd-login', period: 'daily', label: 'Login dan klaim hadiah' },
  { id: 'd-coffee', period: 'daily', label: 'Minum kopi di kafe', hint: 'Memulihkan 60 Battery' },
  { id: 'd-scratch', period: 'daily', label: 'Kartu gosok di kios Howl' },
  { id: 'd-video', period: 'daily', label: 'Video Store (bicara dengan Bangboo 18)' },
  { id: 'd-battery', period: 'daily', label: 'Habiskan Battery sebelum penuh (240)' },
  { id: 'd-engagement', period: 'daily', label: 'Klaim Engagement sampai 400 poin' },
  {
    id: 'd-trust',
    period: 'daily',
    optional: true,
    label: 'Trust Invitation lewat Knock Knock',
    hint: 'Hingga 3 Agent per hari',
  },
  { id: 'd-hoyolab', period: 'daily', optional: true, label: 'Check-in HoYoLAB' },
  { id: 'w-hunt', period: 'weekly', label: 'Notorious Hunt (3 run gratis)' },
  {
    id: 'w-shiyu',
    period: 'weekly',
    label: 'Shiyu Defense',
    hint: 'Polychrome besar per stage 3 bintang',
  },
  { id: 'w-hollow', period: 'weekly', label: 'Tantangan mingguan Hollow Zero' },
  { id: 'w-pass', period: 'weekly', label: 'Tugas mingguan City Fund' },
  { id: 'w-deadly', period: 'weekly', optional: true, label: 'Deadly Assault bila sedang buka' },
]
