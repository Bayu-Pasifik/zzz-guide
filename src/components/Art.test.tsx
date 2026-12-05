import { render, screen } from '@testing-library/react'
import Art, { initials } from './Art'

test('initials: dua kata memakai huruf depan masing-masing', () => {
  expect(initials('Zhu Yuan')).toBe('ZY')
  expect(initials('Nicole')).toBe('NI')
  expect(initials('Orphie & Magus')).toBe('OM')
})

test('tanpa entri manifest, tampil monogram dengan label aksesibel', () => {
  render(<Art group="agents" slug="tidak-ada" name="Nicole" attribute="ether" size={48} />)
  const el = screen.getByRole('img', { name: 'Nicole' })
  expect(el).toHaveTextContent('NI')
  expect(el).toHaveStyle({ width: '48px', height: '48px' })
})
