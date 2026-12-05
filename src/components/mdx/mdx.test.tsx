import { render, screen } from '@testing-library/react'
import Contoh, { frontmatter } from '@/content/__fixtures__/contoh.mdx'
import { mdxComponents } from '.'

test('MDX dirender dengan komponen Callout dan frontmatter terbaca', () => {
  render(<Contoh components={mdxComponents} />)
  expect(screen.getByRole('heading', { level: 1, name: 'Judul bab' })).toBeInTheDocument()
  expect(screen.getByText('Tip uji')).toBeInTheDocument()
  expect(frontmatter).toMatchObject({ title: 'Contoh', order: 0 })
})
