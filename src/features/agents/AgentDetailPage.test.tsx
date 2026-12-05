import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AgentDetailPage from './AgentDetailPage'

const at = (slug: string) =>
  render(
    <MemoryRouter initialEntries={[`/agent/${slug}`]}>
      <Routes>
        <Route path="/agent/:slug" element={<AgentDetailPage />} />
      </Routes>
    </MemoryRouter>,
  )

test('detail menampilkan skor pemula, peran, dan sumber', () => {
  at('anby')
  expect(screen.getByRole('heading', { level: 1, name: 'Anby' })).toBeInTheDocument()
  expect(screen.getByText('5/5')).toBeInTheDocument()
  expect(screen.getByText(/Fluctuating Voltage/)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'www.prydwen.gg' })).toBeInTheDocument()
})

test('slug tak dikenal menampilkan pesan dan tautan kembali', () => {
  at('tidak-ada')
  expect(screen.getByText('Agent tidak ditemukan')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /Kembali/ })).toHaveAttribute('href', '/agent')
})
