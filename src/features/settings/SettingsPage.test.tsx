import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { applyPrefs, useAppStore } from '@/lib/store'
import SettingsPage from './SettingsPage'

beforeEach(() => useAppStore.getState().resetAll())

test('mengubah ukuran teks memperbarui store', async () => {
  render(<SettingsPage />)
  await userEvent.click(screen.getByRole('radio', { name: 'Besar' }))
  expect(useAppStore.getState().fontSize).toBe('lg')
})

test('kurangi animasi menyetel atribut data-motion', async () => {
  render(<SettingsPage />)
  await userEvent.click(screen.getByRole('checkbox', { name: /Kurangi animasi/ }))
  const root = document.createElement('div')
  applyPrefs(useAppStore.getState(), root)
  expect(root.dataset.motion).toBe('reduce')
  applyPrefs({ theme: 'dark', fontSize: 'md', reduceMotion: false }, root)
  expect(root.dataset.motion).toBeUndefined()
})

test('hapus progres meminta konfirmasi dan bisa dibatalkan', async () => {
  useAppStore.getState().markChapter('apa-itu-zzz')
  render(<SettingsPage />)
  await userEvent.click(screen.getByRole('button', { name: 'Hapus semua progres' }))
  await userEvent.click(screen.getByRole('button', { name: 'Batal' }))
  expect(useAppStore.getState().completed).toHaveLength(1)
  await userEvent.click(screen.getByRole('button', { name: 'Hapus semua progres' }))
  await userEvent.click(screen.getByRole('button', { name: 'Ya, hapus' }))
  expect(useAppStore.getState().completed).toHaveLength(0)
})
