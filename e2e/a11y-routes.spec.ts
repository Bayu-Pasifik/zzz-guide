import { test } from '@playwright/test'
import { expectNoA11yViolations } from './a11y'

const ROUTES = [
  '#/',
  '#/mulai',
  '#/mulai/apa-itu-zzz',
  '#/mulai/combat-dasar',
  '#/mulai/ekonomi-dan-gacha',
  '#/glosarium',
  '#/agent',
  '#/agent/nicole',
  '#/w-engine',
  '#/w-engine/the-vault',
  '#/drive-disc',
  '#/drive-disc/swing-jazz',
  '#/bangboo',
  '#/bangboo/sharkboo',
  '#/alat/agent-pertama',
  '#/alat/checklist',
  '#/alat/kalkulator-pull',
  '#/pengaturan',
]

for (const theme of ['dark', 'light'] as const) {
  for (const route of ROUTES) {
    test(`axe ${theme} ${route}`, async ({ page }) => {
      await page.addInitScript((t) => {
        localStorage.setItem('zzz-guide:v1', JSON.stringify({ state: { theme: t }, version: 1 }))
      }, theme)
      await page.goto(`./${route}`)
      await page.waitForLoadState('networkidle')
      await expectNoA11yViolations(page)
    })
  }
}
