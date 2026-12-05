import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { vi } from 'vitest'
import { useAppStore } from '@/lib/store'
import ChecklistPage from './ChecklistPage'

const mount = () =>
  render(
    <MemoryRouter>
      <ChecklistPage />
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-05T10:00:00Z'))
  useAppStore.getState().resetAll()
})
afterEach(() => vi.useRealTimers())

test('mencentang item menyimpan kunci periode hari ini', async () => {
  mount()
  await userEvent.click(screen.getByRole('checkbox', { name: /Login dan klaim/ }))
  expect(useAppStore.getState().checklist['d-login']).toBe('2026-12-05')
  expect(screen.getByRole('checkbox', { name: /Login dan klaim/ })).toBeChecked()
})

test('centang hari lalu tidak lagi terhitung setelah reset', () => {
  useAppStore.getState().tick('d-login', '2026-12-04')
  mount()
  expect(screen.getByRole('checkbox', { name: /Login dan klaim/ })).not.toBeChecked()
})

test('mengganti zona waktu mengubah kunci periode', async () => {
  mount()
  await userEvent.selectOptions(screen.getByLabelText('Server'), '-5')
  await userEvent.click(screen.getByRole('checkbox', { name: /Login dan klaim/ }))
  expect(useAppStore.getState().checklist['d-login']).toBe('2026-12-05')
  expect(useAppStore.getState().serverOffset).toBe(-5)
})
