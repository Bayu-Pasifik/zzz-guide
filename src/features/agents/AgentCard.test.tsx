import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AgentCard from './AgentCard'
import { getAgent } from './agents'

test('kartu menampilkan nama, badge bertuliskan teks, dan tautan detail', () => {
  render(
    <MemoryRouter>
      <AgentCard agent={getAgent('nicole')!} />
    </MemoryRouter>,
  )
  expect(screen.getByRole('link')).toHaveAttribute('href', '/agent/nicole')
  expect(screen.getByText('Ether')).toBeInTheDocument()
  expect(screen.getByText('Support')).toBeInTheDocument()
  expect(screen.getByText('Rank A')).toBeInTheDocument()
})
