import { expect, test } from '@playwright/test'

test('pencarian bisa dipakai penuh dengan keyboard', async ({ page }) => {
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.keyboard.press('Control+k')
  const box = page.getByRole('combobox')
  await expect(box).toBeFocused()
  await box.fill('nicole')
  await expect(page.getByRole('option', { name: /Nicole/ }).first()).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#\/agent\/nicole/)
  await expect(page.getByRole('heading', { level: 1, name: 'Nicole' })).toBeVisible()
})

test('Esc menutup pencarian dan fokus kembali ke tombol', async ({ page }) => {
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.getByRole('button', { name: /Cari/ }).click()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.getByRole('button', { name: /Cari/ })).toBeFocused()
})

test('fokus terlihat pada elemen interaktif pertama', async ({ page }) => {
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.keyboard.press('Tab')
  const outline = await page.evaluate(() => {
    const el = document.activeElement as HTMLElement
    const s = getComputedStyle(el)
    return { tag: el.tagName, width: s.outlineWidth, style: s.outlineStyle }
  })
  expect(outline.style).not.toBe('none')
  expect(parseFloat(outline.width)).toBeGreaterThanOrEqual(2)
})

test('judul dokumen mengikuti halaman dan tautan lewati-ke-konten tidak merusak rute', async ({
  page,
}) => {
  await page.goto('./#/agent/nicole')
  await expect(page.getByRole('heading', { level: 1, name: 'Nicole' })).toBeVisible()
  await expect(page).toHaveTitle(/Nicole/)
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Lewati ke konten' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  await expect(page).toHaveURL(/#\/agent\/nicole/)
})
