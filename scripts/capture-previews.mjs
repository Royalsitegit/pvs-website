import { chromium } from 'playwright'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '..', 'docs', 'design-previews')
const base = 'http://localhost:3000'

const pages = [
  ['a-home', '/preview/a'],
  ['a-product', '/preview/a/worcester-c44'],
  ['b-home', '/preview/b'],
  ['b-product', '/preview/b/worcester-c44'],
  ['c-home', '/preview/c'],
  ['c-product', '/preview/c/worcester-c44'],
]

const browser = await chromium.launch()

for (const [name, route] of pages) {
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await desktop.goto(`${base}${route}`, { waitUntil: 'networkidle' })
  await desktop.screenshot({ path: path.join(outDir, `${name}-desktop.png`), fullPage: false })
  await desktop.close()

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true })
  await mobile.goto(`${base}${route}`, { waitUntil: 'networkidle' })
  await mobile.screenshot({ path: path.join(outDir, `${name}-mobile.png`), fullPage: false })
  await mobile.close()
  console.log('captured', name)
}

await browser.close()
console.log('done', outDir)
