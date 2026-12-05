import { expect, test } from '@playwright/test'

test('manifest valid dan bab bisa dibaca saat offline', async ({ page, context }) => {
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  const manifest = await page.evaluate(async () => {
    const href = document.querySelector<HTMLLinkElement>('link[rel="manifest"]')?.href
    return href ? (await fetch(href)).json() : null
  })
  expect(manifest).toMatchObject({ short_name: 'ZZZ Starter', display: 'standalone', lang: 'id' })
  expect(manifest.icons.length).toBeGreaterThanOrEqual(2)

  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  // Muat bab sekali agar chunk-nya masuk cache sebelum offline
  await page.goto('./#/mulai/apa-itu-zzz')
  await expect(page.getByRole('heading', { level: 1, name: /Apa itu/ })).toBeVisible()

  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('heading', { level: 1, name: /Apa itu/ })).toBeVisible()
})
