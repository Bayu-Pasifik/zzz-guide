import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { filterTerms, glossary } from './glossary'
import GlossaryPage from './GlossaryPage'

test('data glosarium terisi dan unik', () => {
  expect(glossary.length).toBeGreaterThanOrEqual(60)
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

test('tidak ada istilah atau alias yang bentrok antar entri', () => {
  const seen = new Map<string, string>()
  for (const t of glossary) {
    for (const name of [t.term, ...t.aliases]) {
      const key = name.toLowerCase()
      expect(seen.get(key) ?? t.id, `bentrok: "${name}"`).toBe(t.id)
      seen.set(key, t.id)
    }
  }
})
