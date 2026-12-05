import { expect, test } from '@playwright/test'

test('alur pemula: beranda, bab 1, kuis, tandai selesai, progres tersimpan setelah reload', async ({
  page,
}) => {
  await page.goto('./')
  await page.getByRole('link', { name: 'Mulai dari nol' }).click()
  await expect(page).toHaveURL(/#\/mulai$/)

  await page
    .getByRole('link', { name: /Apa itu Zenless Zone Zero/ })
    .first()
    .click()
  await expect(page.getByRole('heading', { level: 1, name: /Apa itu/ })).toBeVisible()

  // Istilah glosarium di bab memunculkan tooltip yang bisa dibaca
  await expect(page.getByRole('button', { name: /Hollow/i }).first()).toBeVisible()

  // Kuis: pilih jawaban benar (opsi ke-2, ke-1, ke-2) lalu periksa
  const groups = page.getByRole('group')
  const correct = [1, 0, 1]
  for (let i = 0; i < correct.length; i++) {
    await groups.nth(i).getByRole('radio').nth(correct[i]).check()
  }
  await page.getByRole('button', { name: 'Periksa jawaban' }).click()
  await expect(page.getByText('Skor: 3 / 3')).toBeVisible()

  await page.getByRole('button', { name: 'Tandai bab selesai' }).click()
  await expect(page.getByRole('button', { name: /Bab selesai/ })).toBeVisible()

  await page.reload()
  await expect(page.getByRole('button', { name: /Bab selesai/ })).toBeVisible()

  await page.getByRole('link', { name: /ZZZ Starter/ }).click()
  await expect(page.getByRole('progressbar', { name: 'Bab selesai' })).toHaveAttribute(
    'aria-valuenow',
    '1',
  )
})
