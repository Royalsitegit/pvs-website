import { chromium } from 'playwright'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '..', 'public', 'preview-shots')
const docsDir = path.join(__dirname, '..', 'docs', 'design-previews')
fs.mkdirSync(outDir, { recursive: true })
fs.mkdirSync(docsDir, { recursive: true })

const base = 'http://localhost:3000/preview/launch?shot=1'
const browser = await chromium.launch()

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await desktop.goto(base, { waitUntil: 'networkidle' })
await desktop.waitForTimeout(500)
const desktopPath = path.join(outDir, 'launch-desktop.png')
const desktopFullPath = path.join(outDir, 'launch-desktop-full.png')
await desktop.screenshot({ path: desktopPath, fullPage: false })
await desktop.screenshot({ path: desktopFullPath, fullPage: true })
await desktop.close()

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true })
await mobile.goto(base, { waitUntil: 'networkidle' })
await mobile.waitForTimeout(500)
const mobilePath = path.join(outDir, 'launch-mobile.png')
const mobileFullPath = path.join(outDir, 'launch-mobile-full.png')
await mobile.screenshot({ path: mobilePath, fullPage: false })
await mobile.screenshot({ path: mobileFullPath, fullPage: true })
await mobile.close()

for (const file of [
  'launch-desktop.png',
  'launch-mobile.png',
  'launch-desktop-full.png',
  'launch-mobile-full.png',
]) {
  fs.copyFileSync(path.join(outDir, file), path.join(docsDir, file))
}

const desktopData = fs.readFileSync(desktopPath).toString('base64')
const mobileData = fs.readFileSync(mobilePath).toString('base64')

const board = await browser.newPage({ viewport: { width: 1680, height: 1020 } })
await board.setContent(`<!doctype html>
<html><body style="margin:0;background:#e8e8e6;font-family:system-ui,sans-serif;color:#1c2128">
  <div style="display:grid;grid-template-columns:1.55fr 0.42fr;gap:28px;padding:28px;align-items:start">
    <figure style="margin:0">
      <figcaption style="font-weight:700;margin-bottom:10px;font-size:14px">Desktop · 1440px</figcaption>
      <img src="data:image/png;base64,${desktopData}" style="width:100%;border:1px solid #cfd5dc;background:#fff;display:block" />
    </figure>
    <figure style="margin:0">
      <figcaption style="font-weight:700;margin-bottom:10px;font-size:14px">Mobile · 390px</figcaption>
      <img src="data:image/png;base64,${mobileData}" style="width:100%;border:1px solid #cfd5dc;background:#fff;display:block" />
    </figure>
  </div>
</body></html>`)
await board.waitForTimeout(200)
await board.screenshot({
  path: path.join(docsDir, 'launch-side-by-side.png'),
  fullPage: true,
})
await board.close()
await browser.close()
console.log('saved launch screenshots')
