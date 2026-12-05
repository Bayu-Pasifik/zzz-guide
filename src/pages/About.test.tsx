import { render, screen } from '@testing-library/react'
import About from './About'

test('memuat disclaimer, sumber, dan tautan koreksi', () => {
  render(<About />)
  expect(screen.getByText(/tidak resmi dan tidak berafiliasi/)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Prydwen.gg' })).toHaveAttribute(
    'href',
    expect.stringContaining('prydwen.gg'),
  )
  expect(screen.getByRole('link', { name: 'repositori GitHub' })).toBeInTheDocument()
})
