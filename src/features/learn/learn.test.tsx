import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Contoh from '@/content/__fixtures__/contoh.mdx'
import { useAppStore } from '@/lib/store'
import ChapterView from './ChapterView'
import { neighbours, type ChapterMeta } from './chapters'

const mk = (n: number): ChapterMeta => ({
  slug: `bab-${n}`,
  order: n,
  title: `Bab ${n}`,
  summary: 'ringkasan bab uji',
  readMinutes: 3,
  patch: '3.4',
  verifiedAt: '2026-12-05',
  confidence: 'perlu-verifikasi',
  file: `0${n}.mdx`,
})

beforeEach(() => useAppStore.getState().resetAll())

test('neighbours mengembalikan bab sebelum dan sesudah', () => {
  const list = [mk(1), mk(2), mk(3)]
  expect(neighbours('bab-2', list)).toMatchObject({
    prev: { slug: 'bab-1' },
    next: { slug: 'bab-3' },
  })
  expect(neighbours('bab-1', list).prev).toBeUndefined()
  expect(neighbours('bab-3', list).next).toBeUndefined()
})

test('tombol selesai menyimpan progres', () => {
  render(
    <MemoryRouter>
      <ChapterView meta={mk(2)} Content={Contoh} prev={mk(1)} next={mk(3)} />
    </MemoryRouter>,
  )
  expect(screen.getByRole('link', { name: /Bab 1/ })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /Bab 3/ })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: /tandai bab selesai/i }))
  expect(useAppStore.getState().completed).toContain('bab-2')
  expect(screen.getByRole('button', { pressed: true })).toBeInTheDocument()
})
