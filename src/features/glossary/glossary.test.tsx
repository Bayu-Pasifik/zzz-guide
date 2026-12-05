import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { filterTerms, glossary } from './glossary'
import GlossaryPage from './GlossaryPage'

test('data glosarium terisi dan unik', () => {
  expect(glossary.length).toBeGreaterThanOrEqual(30)
  expect(new Set(glossary.map((g) => g.id)).size).toBe(glossary.length)
})

test('filterTerms mencari lewat istilah, alias dan penjelasan, tanpa peduli huruf besar', () => {
  expect(filterTerms(glossary, 'stagger').map((t) => t.id)).toContain('stun')
  expect(filterTerms(glossary, 'QUICK ASSIST').map((t) => t.id)).toContain('quick-assist')
  expect(filterTerms(glossary, 'zzzzz')).toEqual([])
  expect(filterTerms(glossary, '', 'combat').every((t) => t.category === 'combat')).toBe(true)
})

test('halaman glosarium menyaring saat mengetik', () => {
  render(
    <MemoryRouter>
      <GlossaryPage />
    </MemoryRouter>,
  )
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'decibel' } })
  expect(screen.getAllByText('Decibel Rating').length).toBeGreaterThan(0)
  expect(screen.queryByText('New Eridu')).not.toBeInTheDocument()
})
