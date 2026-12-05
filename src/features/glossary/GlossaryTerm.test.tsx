import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import GlossaryTerm from './GlossaryTerm'

function setup() {
  render(
    <MemoryRouter>
      <p>
        Musuh <GlossaryTerm id="stun">Stun</GlossaryTerm> dan{' '}
        <GlossaryTerm id="tidak-ada">xyz</GlossaryTerm>
      </p>
    </MemoryRouter>,
  )
}

test('klik membuka definisi, Escape menutup', () => {
  setup()
  const btn = screen.getByRole('button', { name: 'Stun' })
  expect(btn).toHaveAttribute('aria-expanded', 'false')
  fireEvent.click(btn)
  expect(screen.getByRole('dialog', { name: /arti stun/i })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /selengkapnya/i })).toHaveAttribute(
    'href',
    '/glosarium?istilah=stun',
  )
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

test('id tidak dikenal dirender sebagai teks biasa', () => {
  setup()
  expect(screen.queryByRole('button', { name: 'xyz' })).not.toBeInTheDocument()
  expect(screen.getByText(/xyz/)).toBeInTheDocument()
})
