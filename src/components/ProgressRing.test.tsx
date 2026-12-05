import { render, screen } from '@testing-library/react'
import ProgressRing from './ProgressRing'

test('menampilkan nilai dan atribut ARIA progressbar', () => {
  render(<ProgressRing value={2} total={6} label="Bab selesai" />)
  const bar = screen.getByRole('progressbar', { name: 'Bab selesai' })
  expect(bar).toHaveAttribute('aria-valuenow', '2')
  expect(bar).toHaveAttribute('aria-valuemax', '6')
  expect(bar).toHaveAttribute('aria-valuetext', '2 dari 6')
})

test('total nol tidak membagi dengan nol', () => {
  render(<ProgressRing value={0} total={0} label="x" />)
  expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0')
})
