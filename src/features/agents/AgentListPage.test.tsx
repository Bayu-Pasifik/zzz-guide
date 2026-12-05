import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AgentListPage from './AgentListPage'
import { agents } from './agents'

const setup = (url = '/agent') =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <AgentListPage />
    </MemoryRouter>,
  )

test('menampilkan semua Agent lalu menyaring lewat dropdown', async () => {
  setup()
  const total = agents.length
  expect(screen.getByText(new RegExp(`${total} dari ${total} Agent`))).toBeInTheDocument()
  await userEvent.selectOptions(screen.getByLabelText('Atribut'), 'ice')
  const ice = agents.filter((a) => a.attribute === 'ice').length
  expect(screen.getByText(new RegExp(`${ice} dari ${total} Agent`))).toBeInTheDocument()
})

test('filter dibaca dari URL dan keadaan kosong punya pesan', () => {
  setup('/agent?q=zzzzzz')
  expect(screen.getByText(/Tidak ada Agent yang cocok/)).toBeInTheDocument()
})
