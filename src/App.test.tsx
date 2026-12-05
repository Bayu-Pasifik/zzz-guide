import { render, screen } from '@testing-library/react'
import App from './App'

test('menampilkan judul', () => {
  render(<App />)
  expect(screen.getByRole('heading', { name: /panduan pemula zzz/i })).toBeInTheDocument()
})
