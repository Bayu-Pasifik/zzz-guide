import { z } from 'zod'

export const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug harus kebab-case')

export const Attribute = z.enum([
  'physical',
  'fire',
  'ice',
  'electric',
  'ether',
  'wind',
  'lumiflux',
  /** atribut belum jelas di sumber (mis. nama berkas ikon); wajib diverifikasi */
  'unknown',
])
export const Specialty = z.enum([
  'attack',
  'stun',
  'anomaly',
  'support',
  'defense',
  'rupture',
  'armorer',
])
export const Rarity2 = z.enum(['S', 'A'])
export const Rarity3 = z.enum(['S', 'A', 'B'])
export const Confidence = z.enum(['terverifikasi', 'perlu-verifikasi'])

/** Metadata yang melekat pada setiap entri data (PRD bagian 9). */
export const Meta = z.object({
  patch: z.string().regex(/^\d+\.\d+$/, 'patch format "3.4"'),
  verifiedAt: z.iso.date(),
  confidence: Confidence,
  sources: z.array(z.url()).min(1),
})

export const AgentDetail = z.object({
  beginnerScore: z.number().int().min(1).max(5),
  beginnerReason: z.string().min(10),
  role: z.string().min(5),
  pros: z.array(z.string()).min(1),
  cons: z.array(z.string()).min(1),
  coreSkill: z.object({ name: z.string(), summary: z.string() }),
  additionalAbility: z.object({ name: z.string().optional(), summary: z.string() }),
  engines: z.array(slug).min(1),
  discSets: z.array(slug).min(1),
  synergy: z.array(z.string()),
  tips: z.array(z.string()).default([]),
  free: z.string().optional(),
})

export const Agent = z
  .object({
    slug,
    name: z.string().min(1),
    rarity: z.enum(['S', 'A', 'U']),
    attribute: Attribute,
    specialty: Specialty.nullable(),
    faction: z.string().optional(),
    attackType: z.enum(['slash', 'pierce', 'strike']).optional(),
    note: z.string().optional(),
    detail: AgentDetail.optional(),
  })
  .extend(Meta.shape)

export const Engine = z
  .object({
    slug,
    name: z.string().min(1),
    rarity: Rarity3,
    specialty: Specialty,
    secondaryStat: z.string().optional(),
    summary: z.string().optional(),
  })
  .extend(Meta.shape)

export const DiscSet = z
  .object({
    slug,
    name: z.string().min(1),
    twoPiece: z.string().min(1),
    fourPiece: z.string().min(1),
    bestFor: z.array(Specialty).default([]),
  })
  .extend(Meta.shape)

const BangbooSkill = z.object({ name: z.string(), summary: z.string() })
export const Bangboo = z
  .object({
    slug,
    name: z.string().min(1),
    rarity: Rarity2,
    active: BangbooSkill.optional(),
    passive: BangbooSkill.extend({ condition: z.string().optional() }).optional(),
    chain: BangbooSkill.optional(),
  })
  .extend(Meta.shape)

export const GlossaryCategory = z.enum([
  'dasar',
  'combat',
  'karakter',
  'perlengkapan',
  'gacha',
  'mode',
  'ekonomi',
])
export const GlossaryTerm = z.object({
  id: slug,
  term: z.string().min(1),
  aliases: z.array(z.string()).default([]),
  short: z.string().min(5).max(200),
  long: z.string().optional(),
  category: GlossaryCategory,
  related: z.array(slug).default([]),
})

export const QuizQuestion = z.object({
  q: z.string().min(5),
  options: z.array(z.string()).min(2).max(5),
  answer: z.number().int().min(0),
  explain: z.string().min(5),
})

export const ChapterFrontmatter = z
  .object({
    slug,
    order: z.number().int().min(1),
    title: z.string().min(3),
    summary: z.string().min(10),
    readMinutes: z.number().int().min(1),
    patch: Meta.shape.patch,
    verifiedAt: Meta.shape.verifiedAt,
    confidence: Confidence,
    quiz: z.array(QuizQuestion).min(3),
  })
  .refine((c) => c.quiz.every((q) => q.answer < q.options.length), {
    message: 'indeks jawaban kuis di luar jumlah opsi',
    path: ['quiz'],
  })

export type Attribute = z.infer<typeof Attribute>
export type Specialty = z.infer<typeof Specialty>
export type Agent = z.infer<typeof Agent>
export type Engine = z.infer<typeof Engine>
export type DiscSet = z.infer<typeof DiscSet>
export type Bangboo = z.infer<typeof Bangboo>
export type GlossaryTerm = z.infer<typeof GlossaryTerm>
export type ChapterFrontmatter = z.infer<typeof ChapterFrontmatter>

export const AgentList = z.array(Agent)
export const EngineList = z.array(Engine)
export const DiscSetList = z.array(DiscSet)
export const BangbooList = z.array(Bangboo)
export const GlossaryList = z.array(GlossaryTerm)

export type Confidence = z.infer<typeof Confidence>
