import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { routes } from './app/router'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
}

test('beranda menampilkan judul', async () => {
  renderAt('/')
  expect(
    await screen.findByRole('heading', { name: /panduan pemula dari nol/i }),
  ).toBeInTheDocument()
})

test('rute tidak dikenal menampilkan 404', async () => {
  renderAt('/tidak-ada')
  expect(await screen.findByRole('heading', { name: '404' })).toBeInTheDocument()
})

test('ada tautan lewati ke konten', async () => {
  renderAt('/')
  expect(await screen.findByRole('link', { name: /lewati ke konten/i })).toHaveAttribute(
    'href',
    '#konten',
  )
})
