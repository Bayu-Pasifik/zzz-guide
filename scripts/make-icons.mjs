// Menghasilkan ikon PWA dari public/favicon.svg dengan Chromium milik Playwright.
// Jalankan: node scripts/make-icons.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { chromium } from '@playwright/test'

const svg = readFileSync(new URL('../public/favicon.svg', import.meta.url), 'utf8')
const browser = await chromium.launch()
const page = await browser.newPage()
for (const size of [192, 512]) {
  await page.setViewportSize({ width: size, height: size })
  await page.setContent(
    `<body style="margin:0;background:#0b0c10"><img style="width:${size}px;height:${size}px" src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}"></body>`,
  )
  const buf = await page.screenshot({ type: 'png' })
  writeFileSync(new URL(`../public/icon-${size}.png`, import.meta.url), buf)
}
await browser.close()
console.log('ikon dibuat')
