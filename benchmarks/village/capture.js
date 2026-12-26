import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'

const browser = await chromium.launch({ args: ['--allow-file-access-from-files', '--enable-unsafe-swiftshader'] })
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 540 } })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
  await page.goto(new URL('index.html?capture', import.meta.url).href)
  await mkdir('captures', { recursive: true })
  async function step(key, dt, name) {
    if (key) await page.keyboard.down(key)
    const state = await page.evaluate(dt => window.tick(dt), dt)
    if (key) await page.keyboard.up(key)
    if (name) await page.screenshot({ path: 'captures/' + name + '.png' })
    return state
  }
  await step(null, 0, 'approach')
  await step('w', 3, 'bridge')
  await step('ArrowRight', 1.4, 'river')
  await step('ArrowLeft', 2.5, 'bank')
  await step('ArrowRight', 1.1)
  for (let i = 0; i < 12; i++) await step('w', 1 / 30, 'walk-' + String(i).padStart(2, '0'))
  assert.equal((await step('w', 3, 'inn')).z, -6)
  assert.match(await page.locator('output').innerText(), /Welcome/)
  assert.equal((await step('s', 1)).z, -2)
  assert.equal((await step('r', 0)).z, 12)
  assert.deepEqual(errors, [])
  console.log('Route passed')
} finally {
  await browser.close()
}
