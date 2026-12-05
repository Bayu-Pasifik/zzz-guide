import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import BangbooDetailPage from './BangbooDetailPage'
import BangbooListPage from './BangbooListPage'
import { bangboo, filterBangboo } from './bangboo'

test('42 Bangboo unik, 35 dengan skill terbaca', () => {
  expect(bangboo).toHaveLength(42)
  expect(new Set(bangboo.map((b) => b.slug)).size).toBe(42)
  expect(bangboo.filter((b) => b.active)).toHaveLength(35)
})

test('filter rarity', () => {
  expect(filterBangboo(bangboo, { q: '', rarity: 'S' }).every((b) => b.rarity === 'S')).toBe(true)
})

test('detail memuat skill dan yang belum lengkap memuat pesan', () => {
  const at = (slug: string) =>
    render(
      <MemoryRouter initialEntries={[`/bangboo/${slug}`]}>
        <Routes>
          <Route path="/bangboo" element={<BangbooListPage />} />
          <Route path="/bangboo/:slug" element={<BangbooDetailPage />} />
        </Routes>
      </MemoryRouter>,
    )
  const first = at('sharkboo')
  expect(screen.getByText(/Skill A/)).toBeInTheDocument()
  first.unmount()
  at('avocaboo')
  expect(screen.getByText(/belum terbaca/)).toBeInTheDocument()
})
