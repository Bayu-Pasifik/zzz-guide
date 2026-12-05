import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import DiscDetailPage from './DiscDetailPage'
import DiscListPage from './DiscListPage'
import { discs, filterDiscs } from './discs'

test('32 set unik', () => {
  expect(discs).toHaveLength(32)
  expect(new Set(discs.map((d) => d.slug)).size).toBe(32)
})

test('pencarian set', () => {
  expect(filterDiscs(discs, 'jazz').map((d) => d.slug)).toContain('swing-jazz')
})

test('daftar dan detail dirender', () => {
  render(
    <MemoryRouter initialEntries={['/drive-disc/swing-jazz']}>
      <Routes>
        <Route path="/drive-disc" element={<DiscListPage />} />
        <Route path="/drive-disc/:slug" element={<DiscDetailPage />} />
      </Routes>
    </MemoryRouter>,
  )
  expect(screen.getByRole('heading', { level: 1, name: 'Swing Jazz' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Nicole' })).toBeInTheDocument()
})
