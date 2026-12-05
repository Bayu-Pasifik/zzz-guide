import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import EngineDetailPage from './EngineDetailPage'
import EngineListPage from './EngineListPage'
import { engines, filterEngines, getEngine } from './engines'

test('data engine unik dan 100+ entri', () => {
  expect(engines.length).toBeGreaterThanOrEqual(100)
  expect(new Set(engines.map((e) => e.slug)).size).toBe(engines.length)
})

test('filter rarity dan spesialisasi', () => {
  const r = filterEngines(engines, { q: '', rarity: 'B', specialty: 'stun' })
  expect(r.length).toBeGreaterThan(0)
  expect(r.every((e) => e.rarity === 'B' && e.specialty === 'stun')).toBe(true)
})

test('daftar menampilkan jumlah', () => {
  render(
    <MemoryRouter>
      <EngineListPage />
    </MemoryRouter>,
  )
  expect(
    screen.getByText(new RegExp(`${engines.length} dari ${engines.length} W-Engine`)),
  ).toBeInTheDocument()
})

test('detail menautkan ke Agent yang merekomendasikan', () => {
  render(
    <MemoryRouter initialEntries={['/w-engine/the-vault']}>
      <Routes>
        <Route path="/w-engine/:slug" element={<EngineDetailPage />} />
      </Routes>
    </MemoryRouter>,
  )
  expect(getEngine('the-vault')).toBeDefined()
  expect(screen.getByRole('link', { name: 'Nicole' })).toHaveAttribute('href', '/agent/nicole')
})
