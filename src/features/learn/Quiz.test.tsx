import { fireEvent, render, screen } from '@testing-library/react'
import { useAppStore } from '@/lib/store'
import Quiz from './Quiz'

const questions = [
  {
    q: 'Apa itu Stun?',
    options: ['Musuh lumpuh', 'Item', 'Mata uang'],
    answer: 0,
    explain: 'Daze 100% membuat musuh stun.',
  },
  { q: 'Batas Battery?', options: ['120', '240', '480'], answer: 1, explain: 'Batas simpan 240.' },
  { q: 'Pity W-Engine?', options: ['60', '80', '90'], answer: 1, explain: 'Pity W-Engine 80.' },
]

beforeEach(() => useAppStore.getState().resetAll())

test('tombol periksa nonaktif sampai semua soal dijawab, lalu skor ditampilkan dan disimpan', () => {
  render(<Quiz slug="uji" questions={questions} />)
  const check = screen.getByRole('button', { name: /periksa jawaban/i })
  expect(check).toBeDisabled()
  fireEvent.click(screen.getByLabelText('Musuh lumpuh'))
  fireEvent.click(screen.getByLabelText('240'))
  fireEvent.click(screen.getByLabelText('60'))
  expect(check).toBeEnabled()
  fireEvent.click(check)
  expect(screen.getByText('Skor: 2 / 3')).toBeInTheDocument()
  expect(screen.getByText(/Pity W-Engine 80/)).toBeInTheDocument()
  expect(useAppStore.getState().quizBest.uji).toBeCloseTo(2 / 3)
  fireEvent.click(screen.getByRole('button', { name: /ulangi kuis/i }))
  expect(screen.getByRole('button', { name: /periksa jawaban/i })).toBeDisabled()
})
