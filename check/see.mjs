import { chromium, webkit } from 'playwright'
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'
const view = process.argv[2], [kind, lang] = view.split('-'), phone = !/desk|laptop/.test(kind)
const size = { desk: [1440, 900], laptop: [1280, 640], phone: [390, 844], safari: [390, 844], small: [360, 640] }[kind]
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2' }
const srv = http.createServer((q, r) => { let f = '.' + decodeURIComponent(q.url.split('?')[0]); if (f === './') f = './index.html'; if (f === './ar') f = './ar.html'; fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(b) }) }).listen(4000)
fs.mkdirSync('seen'); let bad = 0; const say = (ok, m) => { console.log(ok ? 'ok  ' : 'FAIL', m); if (!ok) bad++ }, wait = (t) => new Promise((r) => setTimeout(r, t))
const b = await (kind === 'safari' ? webkit.launch() : chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }))
const p = await (await b.newContext({ viewport: { width: size[0], height: size[1] }, deviceScaleFactor: 1, hasTouch: phone, ...(kind === 'safari' ? {} : { isMobile: phone }) })).newPage()
p.on('pageerror', (e) => say(false, 'error ' + e.message)); p.on('response', (r) => r.status() >= 400 && r.url().includes('4000') && !/\/a\//.test(r.url()) && say(false, r.status() + ' ' + r.url()))
await p.goto('http://localhost:4000/' + (lang === 'ar' ? 'ar' : '')); await wait(9000)
const go = (n, f = 0) => p.evaluate(([n, f]) => { const e = document.querySelectorAll('main > .s')[n], r = e.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * f, behavior: 'instant' }) }, [n, f])
const at = (q) => p.evaluate((q) => scrollTo({ top: scrollY + document.querySelector(q).getBoundingClientRect().top, behavior: 'instant' }), q)
const shot = (n) => p.screenshot({ path: `seen/${view}-${n}.png`, timeout: 60000 })
await shot('top')
say(await p.evaluate(() => document.querySelectorAll('main > .s')[9].id === 'new'), 'the new section stands tenth')
await go(9); await wait(5000); await shot('new')
const all = await p.locator('#news button').count(); say(all === 8, all + ' features')
for (let i = 0; i < all; i++) {
  await p.locator('#news button').nth(i).click(); await wait(2600)
  const s = await p.evaluate((i) => { const b = document.querySelectorAll('#news button')[i], on = [...document.querySelectorAll('#about p')].filter((x) => getComputedStyle(x).visibility === 'visible'), im = [...document.querySelectorAll('#phn img')]; return { on: on.length, own: on[0]?.id === b.getAttribute('aria-describedby'), n: im.length, src: im.at(-1).currentSrc.split('/').pop(), ok: im.at(-1).naturalWidth > 0 && im.at(-1).src.includes('n-' + b.dataset.n + '.'), alt: im.at(-1).alt, text: b.textContent.trim(), checked: document.querySelectorAll('#news [aria-checked=true]').length } }, i)
  say(s.on === 1 && s.own && s.n === 1 && s.ok && s.alt === s.text && s.checked === 1, JSON.stringify(s))
  if (!phone) await shot('new-' + i); else if (i === 1) { await go(9, 1); await wait(1500); await shot('new-end'); await go(9) }
}
await p.locator('#news button').nth(0).focus(); await p.keyboard.press('ArrowDown'); await wait(300); say(await p.evaluate(() => document.activeElement === document.querySelectorAll('#news button')[1]), 'arrow keys move the choice')
await p.locator('#looks button').nth(2).click({ timeout: 8000 }); await wait(2500); say(await p.evaluate(() => { const i = [...document.querySelectorAll('#phc img')]; return i.length === 1 && i[0].src.includes('p-rose') && i[0].naturalWidth > 0 }), 'the looks still change the phone')
say(await p.evaluate(() => !MZ.shapes && !MZ.n), 'no dotted data is sent')
await at('#haramain'); await wait(4000)
for (const [i, c] of [[0, 'makkah'], [1, 'madinah']]) {
  await p.locator(`#bands [data-b=${c}]`).click(); await at('#haramain'); await wait(kind === 'safari' ? 3500 : 7000); await shot('haram-' + c)
  const m = await p.evaluate(() => { const c = document.querySelector('#haram canvas'); if (!c?.width) return [0, 0, 255]; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0, l = 0, e = 0; for (let i = 3; i < d.length; i += 4) { n += d[i] > 200; l += d[i] > 200 && d[i - 3] + d[i - 2] + d[i - 1] > 300 } for (let x = 0; x < c.width; x++) e = Math.max(e, d[x * 4 + 3]); return [n, l, e] }); say(m[0] > 3000 && m[1] > 300 && m[2] < 12, c + ' is drawn from above, with a soft edge ' + m)
}
say(await p.evaluate(() => { const t = document.querySelector('#tape').getBoundingClientRect(), h = document.querySelector('.voices h2').getBoundingClientRect(); return h.top >= t.bottom || h.right <= t.left || h.left >= t.right }), 'the cassette and its title stand apart')
for (const n of [7, 8, 10, 11, 13]) { await go(n); await wait(phone ? 3500 : 4500); await shot('s' + n) }
await go(12); await wait(2500); await p.evaluate(() => document.querySelectorAll('#faq details').forEach((d) => { d.name = ''; d.open = true })); await wait(400); say((await p.locator('#faq details').count()) === 9, 'nine questions'); await p.locator('#faq').screenshot({ path: `seen/${view}-faq.png` })
const clash = await p.evaluate(() => { const q = (s) => document.querySelector(s).getBoundingClientRect(), a = q('.new .copy'), f = q('#phn'), s = q('#new'); return { over: document.documentElement.scrollWidth - innerWidth, clash: !(a.right <= f.left || f.right <= a.left || a.bottom <= f.top || f.bottom <= a.top), inside: a.top >= s.top && f.bottom <= s.bottom + 1 && f.top >= s.top, nav: [...document.querySelectorAll('.nav a,.nav button')].filter((x) => x.offsetWidth).map((x) => x.textContent.trim()), navw: document.querySelector('.nav').offsetWidth, w: innerWidth } })
say(clash.over <= 0 && !clash.clash && clash.inside && clash.navw < clash.w, JSON.stringify(clash))
if (lang === 'en') { await p.locator('#lang').click(); await wait(800); say(await p.evaluate(() => document.dir === 'rtl' && document.querySelector('#new h2').textContent.includes('الجديد')), 'the language button turns it Arabic') }
await b.close(); srv.close(); process.exit(bad ? 1 : 0)
