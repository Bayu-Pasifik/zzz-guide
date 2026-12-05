import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import PullCalculatorPage from './PullCalculatorPage'

const mount = () =>
  render(
    <MemoryRouter>
      <PullCalculatorPage />
    </MemoryRouter>,
  )

test('menghitung tarikan dari tiket dan Polychrome', async () => {
  mount()
  await userEvent.clear(screen.getByLabelText(/Tiket/))
  await userEvent.type(screen.getByLabelText(/Tiket/), '10')
  await userEvent.clear(screen.getByLabelText('Polychrome'))
  await userEvent.type(screen.getByLabelText('Polychrome'), '320')
  expect(screen.getByText(/Tarikan tersedia/)).toHaveTextContent('12')
})

test('pity di luar batas menampilkan pesan galat', async () => {
  mount()
  await userEvent.clear(screen.getByLabelText(/pity saat ini/))
  await userEvent.type(screen.getByLabelText(/pity saat ini/), '95')
  expect(screen.getByRole('alert')).toHaveTextContent(/kurang dari 90/)
})

test('Bangboo menyembunyikan opsi status meleset', async () => {
  mount()
  expect(screen.getByRole('checkbox')).toBeInTheDocument()
  await userEvent.selectOptions(screen.getByLabelText('Banner'), 'bangboo')
  expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
})
