import { chromium } from 'playwright-core'
import http from 'node:http'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createRequire } from 'node:module'
import path from 'node:path'

const here = path.dirname(fileURLToPath(import.meta.url))
const build = path.dirname(createRequire(import.meta.url).resolve('three'))
const files = new Map([
  ['/studio.mjs', fs.readFileSync(path.join(here, 'studio.mjs'))],
  ['/sections.json', fs.readFileSync(path.join(here, '..', 'sections.json'))],
  ...['three.module.js', 'three.core.js'].map((f) => [
    '/three/' + f,
    fs.readFileSync(path.join(build, f)),
  ]),
])
const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.setHeader('Content-Type', 'text/html')
    res.end(
      '<!doctype html><meta charset="utf-8"><link rel="icon" href="data:,"><script type="module" src="/studio.mjs"></script>',
    )
  } else if (files.has(req.url)) {
    res.setHeader('Content-Type', req.url.endsWith('.json') ? 'application/json' : 'text/javascript')
    res.end(files.get(req.url))
  } else {
    res.writeHead(404)
    res.end()
  }
})
await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
let browser, enc
try {
  const engine = process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' }
  browser = await chromium.launch({
    ...engine,
    headless: true,
    args: process.platform === 'darwin' ? ['--use-gl=angle', '--use-angle=metal', '--enable-gpu'] : [],
  })
  const page = await browser.newPage()
  page.on('pageerror', console.error)
  await page.goto('http://127.0.0.1:' + server.address().port)
  await page.waitForFunction(() => typeof window.drawFrame === 'function')
  enc = spawn(
    'ffmpeg',
    [
      '-loglevel',
      'error',
      '-y',
      '-f',
      'image2pipe',
      '-framerate',
      '30',
      '-vcodec',
      'mjpeg',
      '-i',
      '-',
      '-vf',
      'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p',
      '-an',
      '-colorspace',
      'bt709',
      '-color_trc',
      'bt709',
      '-color_primaries',
      'bt709',
      '-c:v',
      'libx264',
      '-crf',
      '14',
      '-preset',
      'fast',
      '-threads',
      '6',
      '-movflags',
      '+faststart',
      'model.mp4',
    ],
    { stdio: ['pipe', 'ignore', 'inherit'] },
  )
  const finished = once(enc, 'close')
  for (let n = 0; n < 900; n++) {
    const jpeg = await page.evaluate((i) => window.drawFrame(i), n)
    if (!enc.stdin.write(Buffer.from(jpeg, 'base64'))) await once(enc.stdin, 'drain')
    if (n % 150 === 0) console.log('Shot', 1 + n / 150, '/ 6')
  }
  enc.stdin.end()
  if ((await finished)[0] !== 0) throw new Error('FFmpeg failed')
  console.log('model.mp4 · 1920 × 1080 · 30 fps · 30 s')
} finally {
  if (enc && enc.exitCode === null) enc.kill()
  await browser?.close()
  server.close()
}
