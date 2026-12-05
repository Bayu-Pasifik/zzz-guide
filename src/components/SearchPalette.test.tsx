import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import SearchPalette from './SearchPalette'

const mount = () =>
  render(
    <MemoryRouter>
      <SearchPalette />
      <Routes>
        <Route path="*" element={<p>halaman</p>} />
      </Routes>
    </MemoryRouter>,
  )

test('Ctrl+K membuka dialog dan memfokuskan input', async () => {
  mount()
  await userEvent.keyboard('{Control>}k{/Control}')
  expect(screen.getByRole('dialog', { name: 'Pencarian' })).toBeInTheDocument()
  expect(screen.getByRole('combobox')).toHaveFocus()
})

test('mengetik menampilkan hasil dan Esc menutup serta mengembalikan fokus', async () => {
  mount()
  await userEvent.click(screen.getByRole('button', { name: /Cari/ }))
  await userEvent.type(screen.getByRole('combobox'), 'nicole')
  expect(await screen.findByRole('option', { name: /Nicole/ })).toBeInTheDocument()
  await userEvent.keyboard('{Escape}')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: /Cari/ })).toHaveFocus()
})

test('pesan kosong bila tak ada hasil', async () => {
  mount()
  await userEvent.click(screen.getByRole('button', { name: /Cari/ }))
  await userEvent.type(screen.getByRole('combobox'), 'qqqzzzxxx')
  expect(await screen.findByText(/Tidak ada hasil/)).toBeInTheDocument()
})
