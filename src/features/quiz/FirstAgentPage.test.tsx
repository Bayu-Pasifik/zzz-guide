import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import FirstAgentPage from './FirstAgentPage'

test('tombol hasil nonaktif sampai semua dijawab, lalu menampilkan 3 rekomendasi', async () => {
  render(
    <MemoryRouter>
      <FirstAgentPage />
    </MemoryRouter>,
  )
  const btn = screen.getByRole('button', { name: 'Lihat hasil' })
  expect(btn).toBeDisabled()
  for (const g of screen.getAllByRole('group'))
    await userEvent.click(g.querySelectorAll('input')[0])
  expect(btn).toBeEnabled()
  await userEvent.click(btn)
  expect(screen.getAllByRole('listitem')).toHaveLength(3)
  await userEvent.click(screen.getByRole('button', { name: 'Ulangi kuis' }))
  expect(screen.getByRole('button', { name: 'Lihat hasil' })).toBeDisabled()
})
