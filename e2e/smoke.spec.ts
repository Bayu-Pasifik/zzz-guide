import { expect, test } from '@playwright/test'
import { expectNoA11yViolations } from './a11y'

test('beranda dimuat dan lolos cek aksesibilitas', async ({ page }) => {
  await page.goto('./')
  await expect(
    page.getByRole('heading', { level: 1, name: /panduan pemula dari nol/i }),
  ).toBeVisible()
  await expectNoA11yViolations(page)
})

test('navigasi ke halaman tidak dikenal menampilkan 404', async ({ page }) => {
  await page.goto('./#/tidak-ada')
  await expect(page.getByRole('heading', { name: '404' })).toBeVisible()
})
