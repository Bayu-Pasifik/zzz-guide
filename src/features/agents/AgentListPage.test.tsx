import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AgentListPage from './AgentListPage'

const setup = (url = '/agent') =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <AgentListPage />
    </MemoryRouter>,
  )

test('menampilkan semua Agent lalu menyaring lewat dropdown', async () => {
  setup()
  expect(screen.getByText(/10 dari 10 Agent/)).toBeInTheDocument()
  await userEvent.selectOptions(screen.getByLabelText('Atribut'), 'ice')
  expect(screen.getByText(/3 dari 10 Agent/)).toBeInTheDocument()
})

test('filter dibaca dari URL dan keadaan kosong punya pesan', () => {
  setup('/agent?attribute=wind')
  expect(screen.getByText(/Tidak ada Agent yang cocok/)).toBeInTheDocument()
})
