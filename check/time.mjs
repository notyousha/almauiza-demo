// When is the gold ribbon first seen, and when has it formed? The old site (old/) and the new one in turn, on a slow line, from film.
import { chromium } from 'playwright'
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2' }
http.createServer((q, r) => { let f = '.' + decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end() } const t = T[path.extname(f)] || 'application/octet-stream', z = /html|java|css/.test(t); r.writeHead(200, { 'content-type': t, ...(z ? { 'content-encoding': 'gzip' } : {}) }); r.end(z ? zlib.gzipSync(b) : b) }) }).listen(4000)
fs.mkdirSync('seen', { recursive: true })
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), eye = await b.newPage()
const gold = (d) => eye.evaluate(async (d) => { const i = new Image(); i.src = 'data:image/jpeg;base64,' + d; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); const p = g.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 0; k < p.length; k += 4) n += p[k] > 120 && p[k] - p[k + 2] > 60; return n / (p.length / 4) }, d)
const all = { old: [], new: [] }
for (let round = 0; round < 3; round++) for (const which of ['old', 'new']) {
  const c = await b.newContext({ viewport: { width: 360, height: 640 } }), p = await c.newPage(), cdp = await c.newCDPSession(p), film = []
  await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 80, downloadThroughput: 500e3, uploadThroughput: 200e3 })
  cdp.on('Page.screencastFrame', (f) => { film.push([f.metadata.timestamp * 1000, f.data]); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}) })
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 70 })
  const t0 = Date.now(); await p.goto('http://localhost:4000/' + (which === 'old' ? 'old/' : ''), { waitUntil: 'commit' }); await p.waitForTimeout(7000); await cdp.send('Page.stopScreencast')
  const v = []; for (const [t, d] of film) v.push([Math.round(t - t0), await gold(d)])
  const last = v.at(-1)[1], first = v.find((x) => x[1] > 0.004)?.[0], formed = v.find((x, i) => v.slice(i, i + 4).every((y) => y[1] > last * 0.85))?.[0]
  all[which].push([first, formed]); console.log(which, 'first gold', first, 'ms; formed', formed, 'ms; frames', film.length, 'gold', last.toFixed(3))
  if (!round) for (const t of [600, 1000, 1500, 2000, 3000, 6500]) { const f = film.filter((x) => x[0] - t0 <= t).at(-1); if (f) fs.writeFileSync(`seen/${which}-${t}.jpg`, Buffer.from(f[1], 'base64')) }
  await c.close()
}
const mid = (w, k) => all[w].map((x) => x[k] ?? 1e9).sort((a, b) => a - b)[1]
console.log('MIDDLE old', mid('old', 0), mid('old', 1), 'new', mid('new', 0), mid('new', 1))
process.exit(mid('new', 0) < mid('old', 0) && mid('new', 1) < mid('old', 1) ? 0 : 1)
