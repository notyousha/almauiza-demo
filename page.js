/*! Copyright (c) 2026 Al Mau'iza. All rights reserved. This design, its text, pictures and code may not be copied, reused or republished without written permission. */
(() => {
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)].filter((e) => !e.closest('.warm'))
  const D = window.MZ, still = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
  root.classList.add('js')
  let lang = 'en', T = WORDS.en, gl = null
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e }
  const digits = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]), end = (n) => el('span', 'n', '\u06DD' + digits(n))
  const name = (id) => T.sheikh + D.names[id][lang === 'ar' ? 1 : 0]
  const btn = (text, cls, on) => { const b = el('button', cls, text); b.type = 'button'; b.onclick = on; return b }

  // ---- one player for the whole page
  const a = new Audio(); a.preload = 'none'
  let now = null, raf = 0, tries = [] // now: { key, title(), sub(), tick?, stop? }
  const paint = () => {
    const on = !!now && !a.paused
    $('#player').hidden = !now; $('#pp').classList.toggle('playing', on); $('#pp').setAttribute('aria-label', on ? T.pause : T.example)
    if (now) { $('#pt').textContent = now.title(); $('#ps').textContent = now.sub() }
    $$('[data-key]').forEach((b) => b.classList.toggle('playing', on && b.dataset.key === now.key))
    labels(); cassette()
  }
  const tick = () => { now?.tick?.(a.currentTime); $('#pb').style.transform = `scaleX(${a.duration ? a.currentTime / a.duration : 0})`; if (now && !a.paused) raf = requestAnimationFrame(tick) }
  const stop = () => { const n = now; now = null; tries = []; a.pause(); cancelAnimationFrame(raf); n?.stop?.(); paint() }
  const go = () => a.play().catch((e) => { if (e.name === 'NotAllowedError') paint() })
  // `srcs` are tried in order; `sorry` is where a failure is told.
  function play(item, srcs, sorry) {
    if (now?.key === item.key) return a.paused ? go() : a.pause()
    now?.stop?.(); now = item; now.sorry = sorry; if (sorry) sorry.textContent = ''
    tries = srcs.filter(Boolean); a.src = tries.shift(); go(); paint()
  }
  a.onplay = () => { paint(); cancelAnimationFrame(raf); tick() }; a.onpause = paint; a.onended = stop
  a.onerror = () => { if (!now) return; if (tries.length) { a.src = tries.shift(); go() } else { const s = now.sorry; stop(); if (s) s.textContent = T.fail } }
  $('#pp').onclick = () => (a.paused ? go() : a.pause()); $('#px').onclick = stop

  // ---- a glass selector: the app's liquid glass (app.js) carries the pill to the chosen button; arrow keys move it
  function seg(box, attr, pick) {
    const bs = [...box.querySelectorAll('button')], pill = box.classList.contains('seg') && el('span', 'lens-on')
    if (pill) { pill.dataset.glassHighlight = ''; pill.setAttribute('aria-hidden', 'true'); box.dataset.glassHost = '' }
    const place = () => { const b = bs.find((x) => x.getAttribute(attr) === 'true'); if (pill && b) { b.prepend(pill); box.lens?.({ value: bs.indexOf(b) }) } bs.forEach((x) => (x.tabIndex = x === b ? 0 : -1)) }
    const set = (b, quiet) => { bs.forEach((x) => x.setAttribute(attr, x === b)); place(); if (!quiet) pick(b) }
    bs.forEach((b, i) => { b.onclick = () => set(b); b.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = bs[(i + (root.dir === 'rtl' && e.key.includes('t') && /Left|Right/.test(e.key) ? -d : d) + bs.length) % bs.length]; n.focus(); set(n) } })
    segs.push(place); return set
  }
  const segs = []

  // ---- tajweed: letters are coloured in place, never split, so their joining is untouched
  const HL = typeof Highlight !== 'undefined' && CSS.highlights
  const kinds = ['g', 'q', 'k', 'd', 'b', 'm'], hue = { g: '#0a7a40', q: '#c8102e', k: '#876400', d: '#b04a12', b: '#7b2ea8', m: '#1f5fd0' }
  const sets = {}; if (HL) for (const k of kinds) CSS.highlights.set('tj-' + k, (sets[k] = new Highlight()))
  const range = (word, s) => { const r = new Range(); r.setStart(word.firstChild, s[1]); r.setEnd(word.firstChild, Math.min(s[2], word.firstChild.length)); return r }

  // ---- try it
  const words = [], at = [], spots = []
  $('#sname').textContent = 'سُورَةُ ' + D.sn[96][0]; $('#bas').textContent = D.bas
  D.qadr.forEach((v, i) => { v.w.forEach((w, k) => { const e = el('span', 'w', w); words.push(e); at.push(v.t[k] / 1000); $('#ayat').append(e, ' '); D.qt[i][k].forEach((s) => spots.push([s[0], range(e, s)])) }); $('#ayat').append(end(i + 1), ' ') })
  D.qe.forEach((t, i) => $('#tr').append(el('span', '', `${i + 1}. ${t} `))); $('#tr').append(el('small', '', 'Saheeh International'))
  const leaf = $('#leaf'); let mode = 'read', size = 1, tj = false, tr = false
  const light = (i) => words.forEach((w, k) => { w.classList.toggle('now', k === i); if (mode === 'recite') w.classList.toggle('seen', k <= i) })
  const qadr = { key: 'qadr', title: () => T.qadr, sub: () => T.sheikh + (lang === 'ar' ? 'ياسر الدوسري' : 'Yasser Al-Dosari'), tick: (t) => { let i = -1; while (i + 1 < at.length && at[i + 1] <= t) i++; light(i) }, stop: () => { light(-1); if (mode === 'recite') words.forEach((w) => w.classList.add('seen')) } }
  const showTj = () => { if (HL) spots.forEach(([k, r]) => (tj && mode === 'read' ? sets[k].add(r) : sets[k].delete(r))) }
  // The page's text size: the app's own slider. Its white knob turns to glass while it is held (app.js).
  const sizer = el('div', 'gr-row'); { const g = el('label', 'gr'), t = el('span', 'gr-track'), d = el('span', 'gr-dots'), k = el('b', 'gr-knob'), r = el('input'); g.dataset.inset = 18; t.dataset.track = ''; k.dataset.knob = ''; t.append(el('i')); for (let n = 0; n < 5; n++) { const u = el('u'); u.style.left = n * 25 + '%'; d.append(u) }
    Object.assign(r, { type: 'range', min: 0, max: 4, step: 1, value: 2 }); r.oninput = () => { size = 0.76 + 0.12 * r.value; g.style.setProperty('--p', r.value / 4); leaf.style.setProperty('--k', size) }
    g.append(t, d, k, r); const s = el('span', 'gr-s', 'A'), b = el('span', 'gr-b', 'A'); s.ariaHidden = b.ariaHidden = 'true'; sizer.append(s, g, b) }
  function tools() {
    const box = $('#tools'); box.replaceChildren(); $('#hint').textContent = T['h' + mode]
    leaf.classList.toggle('hid', mode === 'memo' || mode === 'recite'); $('#tr').hidden = !(tr && mode === 'read'); showTj()
    if (mode === 'read') {
      for (const [p, c] of [['white', '#fff'], ['cream', '#f7eed9'], ['black', '#060607']]) { const b = btn('', 'dot', () => { leaf.dataset.page = p; tools() }); b.style.setProperty('--c', c); b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', (leaf.dataset.page || 'white') === p); b.setAttribute('aria-label', T[p]); box.append(b) }
      const m = btn(T.meaning, '', () => { tr = !tr; tools() }); m.setAttribute('aria-pressed', tr); box.append(m)
      if (HL) { const j = btn(T.tajweed, '', () => { tj = !tj; tools() }); j.setAttribute('aria-pressed', tj); box.append(j) }
      sizer.querySelector('input').setAttribute('aria-label', T.size); box.append(sizer)
    } else if (mode === 'memo') box.append(btn(T.hideall, '', () => words.forEach((w) => w.classList.remove('seen'))), btn(T.showall, '', () => words.forEach((w) => w.classList.add('seen'))))
    else { const b = btn('', 'main', () => { if (mode === 'recite' && now?.key !== 'qadr') words.forEach((w) => w.classList.remove('seen')); play(qadr, [D.voices[0][3]], $('#hint')) }); b.dataset.key = 'qadr'; b.append(el('span', 'ic'), el('span')); box.append(b); paint() }
  }
  words.forEach((w) => (w.onclick = () => mode === 'memo' && w.classList.toggle('seen')))
  const setTab = seg($('#tabs'), 'aria-selected', (b) => { if (now?.key === 'qadr') stop(); mode = b.dataset.m; words.forEach((w) => w.classList.remove('seen', 'now')); tools() })

  // ---- aeroplane mode
  const plane = $('#plane'); let mine = false
  const fly = (on) => { if ((plane.getAttribute('aria-checked') === 'true') === on && $('#airt').textContent) return; plane.setAttribute('aria-checked', on); airt(true)
    if (still) return // the aeroplane leaves its window and comes back in on the new heading
    const out = on ? 'translate(170%,-150%) rotate(38deg) scale(.7)' : 'translate(190%,20%) rotate(96deg) scale(.7)', back = on ? 'translate(-190%,60%) rotate(62deg) scale(.7)' : 'translate(-170%,-130%) rotate(128deg) scale(.7)', rest = (o) => `rotate(${o ? 90 : 45}deg)`
    $('#plane svg').getAnimations().forEach((x) => x.cancel()); $('#plane svg').animate([{ transform: rest(!on), easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: `rotate(${on ? 30 : 100}deg) translate(-6%,6%)`, offset: 0.18, easing: 'cubic-bezier(.5,0,.9,.4)' }, { transform: out, offset: 0.48, easing: 'steps(1)' }, { transform: back, offset: 0.5, easing: 'cubic-bezier(.12,.8,.2,1)' }, { transform: rest(on) }], 1500) }
  // The line under it: the old words dissolve, the new ones come in on the wind, one after another. Both share one place, so nothing below moves.
  function airt(move) {
    const p = $('#airt'), on = plane.getAttribute('aria-checked') === 'true', n = el('span', move && !still ? 'new' : ''); n.append(...(on ? T.airon : T.airoff).split(' ').flatMap((x, i) => { const w = el('span', 'w2', x); w.style.setProperty('--i', i); return [w, ' '] }))
    if (!move || still) return p.replaceChildren(n)
    ;[...p.children].forEach((o) => { o.className = 'old'; o.setAttribute('aria-hidden', 'true'); setTimeout(() => o.remove(), 420) }); p.append(n)
  }
  plane.onclick = () => { mine = true; fly(plane.getAttribute('aria-checked') !== 'true') }

  // ---- the radio
  let band = 'makkah', yi = 0, turn = 0, scene = null
  const world = () => (band === 'madinah' ? 'md' : 'mk'), onAir = () => !!now && /^(makkah|madinah)-/.test(now.key) && !a.paused
  const list = () => D.years[band], knob = $('#knob')
  function tune(i, spin = true) {
    yi = clamp(i, 0, list().length - 1); const [y, ce, im] = list()[yi], n = (y - 1400) / 50
    $('#radio').style.setProperty('--n', n); if (spin) { turn = (y - 1430) * 9; $('#radio').style.setProperty('--a', turn + 'deg') }
    $('#year').textContent = y; $('#ce').textContent = ce ? `${T.ram}, ${ce}` : T.ram
    $('#who').textContent = im.length ? T.led + im.map((x, k) => (k && k === im.length - 1 ? T.and : k ? (lang === 'ar' ? '، ' : ', ') : '') + name(x)).join('') : T.noled
    knob.setAttribute('aria-valuemin', list()[0][0]); knob.setAttribute('aria-valuemax', list().at(-1)[0]); knob.setAttribute('aria-valuenow', y); knob.setAttribute('aria-valuetext', `${T[band]}, ${T.ram} ${y}`)
    $('#tplay').dataset.key = band + '-' + y; $('#tnote').textContent = ''; paint()
  }
  const nearest = (y) => { let b = 0; list().forEach((v, i) => { if (Math.abs(v[0] - y) < Math.abs(list()[b][0] - y)) b = i }); return b }
  const setBand = seg($('#bands'), 'aria-checked', (b) => { const y = list()[yi][0]; band = b.dataset.b; tune(nearest(y)); scene?.setWorld(world()); gl?.kick() })
  const radio = () => { const [y, ce] = list()[yi], b = band, k = b + '-' + y; const it = b === 'makkah' ? (y === 1443 ? 'MakkahTaraweeh1443' : 'Mecca' + y) : 'Nabawi' + y
    play({ key: k, title: () => `${T.qadr}`, sub: () => `${T[b]}, ${T.ram} ${y}${ce ? ' / ' + ce : ''}` }, [b === 'madinah' && y === 1446 ? 'https://mushaf-audio.mushaftarteel.workers.dev/nabawi/1446/97.mp3' : `https://archive.org/download/${it}/097.mp3`], $('#tnote')) }
  $('#tplay').onclick = radio
  const retune = (i) => { if (i === yi) return; const was = onAir(); tune(i, false); if (was) { clearTimeout(retune.t); retune.t = setTimeout(radio, 350) } } // a playing radio follows the needle
  { let last = null, sum = 0
    const ang = (e) => { const r = knob.getBoundingClientRect(); return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI }
    knob.onpointerdown = (e) => { knob.setPointerCapture(e.pointerId); last = ang(e); sum = list()[yi][0] }
    knob.onpointermove = (e) => { if (last == null) return; const n = ang(e); let d = n - last; if (d > 180) d -= 360; if (d < -180) d += 360; last = n; const lo = list()[0][0], hi = list().at(-1)[0], w = clamp(sum + d / 9, lo, hi); turn += (w - sum) * 9; sum = w; $('#radio').style.setProperty('--a', turn + 'deg'); retune(nearest(sum)) }
    knob.onpointerup = knob.onpointercancel = () => { last = null; tune(yi) }
    knob.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, Home: -99, End: 99 }[e.key]; if (d) { e.preventDefault(); retune(clamp(yi + d, 0, list().length - 1)); tune(yi) } }
    const dial = $('#dial'), to = (e) => { const r = $('#radio').getBoundingClientRect(); retune(nearest(1400 + (((e.clientX - r.left) / r.width - 0.1584) / 0.676) * 50)); tune(yi) }
    dial.onpointerdown = (e) => { dial.setPointerCapture(e.pointerId); to(e) }; dial.onpointermove = (e) => { if (dial.hasPointerCapture(e.pointerId)) to(e) } }
  $('#share').onclick = async () => { const u = `https://www.almauiza.app/#${band}-${list()[yi][0]}`; try { await navigator.clipboard.writeText(u); $('#share').textContent = T.copied; setTimeout(() => ($('#share').textContent = T.share || 'Copy link'), 1800) } catch { $('#tnote').textContent = T.copyno + u } }
  function fromLink() { const m = location.hash.match(/^#(makkah|madinah)-(\d{4})$/); if (!m) return; band = m[1]; setBand($(`#bands [data-b=${band}]`), true); scene?.setWorld(world()); tune(nearest(+m[2])); $('#haramain').scrollIntoView({ behavior: 'instant' }) }

  // ---- the challenge
  let hard = 0, seen = []
  const keys = Object.keys(D.juz)
  function ask() {
    let s, i, v, w, tryN = 0
    do { s = keys[(Math.random() * keys.length) | 0]; v = D.juz[s]; i = (Math.random() * (v.length - (hard === 2 ? 1 : 0))) | 0; w = v[i].split(' ') } while (++tryN < 200 && (seen.includes(s + ':' + i) || w.length < (hard === 2 ? 3 : hard ? 6 : 4) || w.length > 11 || (hard === 2 && v[i + 1].split(' ').length > 11)))
    seen = [...seen.slice(-40), s + ':' + i]
    const p = $('#thread'); p.replaceChildren()
    const from = hard === 2 ? w.length : hard ? Math.floor(w.length / 2) : w.length - 1
    const put = (t, gap) => { const e = el('span', gap ? 'gap' : '', t); if (gap) e.onclick = () => e.classList.add('seen'); p.append(e, ' ') }
    w.forEach((t, k) => put(t, k >= from)); p.append(end(i + 1), ' ')
    if (hard === 2) { v[i + 1].split(' ').forEach((t) => put(t, true)); p.append(end(i + 2)) }
    const label = () => `${T.surah}${D.sn[s - 1][lang === 'ar' ? 0 : 1]}${lang === 'ar' ? '،' : ','}${T.ayah}${i + 1}. ${hard === 2 ? T.ask2 : T.wordn}`
    ask.label = () => ($('#cref').textContent = label()); ask.label()
  }
  $('#reveal').onclick = () => $$('#thread .gap').forEach((e, k) => setTimeout(() => e.classList.add('seen'), still ? 0 : k * 90)); $('#next').onclick = ask
  const setHard = seg($('#level'), 'aria-checked', (b) => { hard = +b.dataset.d; ask() })

  // ---- the letters under the glass
  const marks = [], box = $('#lbox'), loupe = $('#loupe'); let only = null, lx = 0, ly = 0, tx = 0, ty = 0, held = -1e9, lraf = 0
  D.taj.v.forEach((v, q) => { v.w.forEach((w, k) => { const e = el('span', '', w); $('#taj').append(e, ' '); v.t[k].forEach((s) => marks.push({ k: s[0], r: range(e, s), w: e })) }); $('#taj').append(end(D.taj.from + q)) })
  const measure = () => { const b = box.getBoundingClientRect(); marks.forEach((m) => { const r = m.r.getBoundingClientRect(); m.x = r.left + r.width / 2 - b.left; m.y = r.top + r.height / 2 - b.top }); measure.w = b.width; measure.h = b.height }
  const colour = () => { const R = loupe.offsetWidth / 2; marks.forEach((m) => { const on = only ? m.k === only : Math.hypot(m.x - lx, m.y - ly) < R; if (on !== m.on) { m.on = on; if (HL) sets[m.k][on ? 'add' : 'delete'](m.r); else m.w.style.color = on ? hue[m.k] : '' } }) }
  function drift(ms) {
    lraf = 0; const b = box.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) return
    if (ms - held > 2600 && !still) { tx = measure.w * (0.5 + 0.36 * Math.cos(ms / 2600)); ty = measure.h * (0.5 + 0.2 * Math.sin(ms / 1900)) }
    lx += (tx - lx) * 0.16; ly += (ty - ly) * 0.16; loupe.style.transform = `translate3d(${lx}px,${ly}px,0)`; colour(); lraf = requestAnimationFrame(drift)
  }
  box.onpointermove = box.onpointerdown = (e) => { const b = box.getBoundingClientRect(); tx = e.clientX - b.left; ty = e.clientY - b.top; held = performance.now(); if (only) { only = null; rules() } }
  function rules() { $('#rules').replaceChildren(...kinds.map((k) => { const b = btn(T.rules[k][0], '', () => { only = only === k ? null : k; rules(); colour() }); b.style.setProperty('--c', hue[k]); b.setAttribute('aria-pressed', only === k); return b })); $('#rnote').textContent = only ? T.rules[only][1] : T.rhint; loupe.style.opacity = only ? 0 : 1 }

  // ---- looks, voices, questions
  const looks = [['p-page', '#fff'], ['p-page-dark', '#0a0a0b'], ['p-rose', '#f3d9da'], ['p-violetdark', '#6f4fc0']]; let look = 0
  $('#looks').append(...looks.map(([f, c], i) => { const b = el('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', !i); b.style.setProperty('--c', c); return b }))
  // A phone's picture changes once the new one is ready to draw; only the last one asked for is shown.
  const swap = (host, f, ws, alt) => { const old = host.querySelector('img:last-child'), im = new Image(old.width, old.height), ask = (host.ask = {}); im.alt = alt; im.sizes = old.sizes; im.srcset = ws.map((w) => `${f}${w === ws.at(-1) || w === 660 ? (w === 1320 ? '-1320' : '') : '-' + w}.webp ${w}w`).join(); im.src = f + '.webp'
    Promise.race([im.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]).then(() => { if (host.ask !== ask) return; host.append(im); setTimeout(() => [...host.querySelectorAll('img')].slice(0, -1).forEach((x) => x.remove()), 520) }) }
  seg($('#looks'), 'aria-checked', (b) => { look = [...b.parentNode.children].indexOf(b); swap($('#phc'), 'i/' + looks[look][0], [440, 660, 1320], $('#phc img:last-child').alt) })
  seg($('#news'), 'aria-checked', (b) => { $$('#about p').forEach((p) => p.classList.toggle('on', p.id === b.getAttribute('aria-describedby'))); swap($('#phn'), 'i/n-' + b.dataset.n, [440, 786], b.textContent.trim()) })
  // The app's record button in each of its colours, moving as it does at the height of a speaking voice (as in the app's own settings). It opens no microphone.
  const silks = [['mauiza', '#1a150d 35%,#dba940'], ['emerald', '#0f8a66,#f0cb6e'], ['gold', '#a8721c,#f7dc97'], ['rose', '#c84f7c,#ffc58a'], ['night', '#2457b8,#63d0cf']]; let silk = 0
  $('#silks').append(...silks.map(([, c], i) => { const b = el('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', !i); b.style.setProperty('--c', `linear-gradient(120deg,${c})`); return b }))
  seg($('#silks'), 'aria-checked', (b) => { silk = [...b.parentNode.children].indexOf(b); $('#silk').dataset.silk = silks[silk][0]; $('#silkn').textContent = T.silks[silk] })
  $('#names').append(...D.voices.map(([id, en, ar, url]) => { const li = el('li'), b = btn('', '', () => play({ key: 'v-' + id, title: () => T.sheikh + (lang === 'ar' ? ar : en), sub: () => T.qadr }, [url], $('#player') && $('.voices .note'))); b.dataset.key = 'v-' + id; b.append(el('span', 'ic'), el('span')); b.lastChild.dataset.v = id; li.append(b); return li }))
  $('#yunus').textContent = D.yunus; $('#yunus').append(' ', end(57))

  // ---- the cassette: its label is the voice playing, and the tape moves across as it plays
  const isVoice = () => now?.key.startsWith('v-'); let side = D.voices[0][0]
  function cassette() { if (isVoice()) side = now.key.slice(2); const v = D.voices.find((x) => x[0] === side); $('#tname').textContent = T.sheikh + v[lang === 'ar' ? 2 : 1]; $('#tsub').textContent = T.qadr; $('#tape').classList.toggle('playing', !!isVoice() && !a.paused) }

  // ---- the words that light up inside the loop, as if someone were reciting them
  const fw = D.qadr.slice(0, 2).flatMap((v, i) => { const w = v.w.map((x) => el('span', '', x)); $('#follow').append(...w.flatMap((e) => [e, ' ']), end(i + 1), ' '); return w })
  let fi = 0; if (still) fw.forEach((e) => e.classList.add('on'))
  else setInterval(() => { if (document.hidden || !$('.air').classList.contains('in') || plane.getAttribute('aria-checked') !== 'true') return; fi = (fi + 1) % (fw.length + 4); fw.forEach((e, k) => e.classList.toggle('on', k < fi)) }, 560)

  // ---- the language
  const EN = {}; $$('[data-t]').forEach((e) => (EN[e.dataset.t] ??= e.dataset.t === 'all' ? [...e.children].map((x) => x.textContent) : e.textContent))
  const enL = {}; $$('[data-l]').forEach((e) => (enL[e.dataset.l] = e.getAttribute('aria-label')))
  let sw = []
  function labels() { const q = $('#tools .main'); if (q) q.lastChild.textContent = q.classList.contains('playing') ? T.pause : mode === 'recite' ? T.example : T.playq; const t = $('#tplay'); t.lastElementChild.textContent = t.classList.contains('playing') ? T.pause : T.tplay }
  function speak(l) {
    lang = l; T = WORDS[l]; const w = l === 'ar' ? T : EN
    root.lang = l === 'ar' ? 'ar' : 'en-GB'; root.dir = l === 'ar' ? 'rtl' : 'ltr'; $('#lang').textContent = l === 'ar' ? 'English' : 'العربية'; $('#lang').lang = l === 'ar' ? 'en' : 'ar'
    $$('[data-t]').forEach((e) => { const v = w[e.dataset.t]; if (e.dataset.t === 'all') [...e.children].forEach((x, i) => (x.textContent = v[i])); else e.textContent = v })
    $$('[data-l]').forEach((e) => e.setAttribute('aria-label', (T.labels || enL)[e.dataset.l]))
    $$('h2[data-t],.zero h2 [data-t]').forEach((h) => h.replaceChildren(...h.textContent.split(' ').flatMap((x, i) => { const k = el('span', 'k', x); k.style.setProperty('--i', i); return [k, ' '] })))
    { const ks = $$('.air h2 .k'), n = ks.findIndex((k) => /[.!?]$/.test(k.textContent)); ks.forEach((k, i) => k.classList.toggle('late', i > n)) } // the second sentence lights up when the signal goes
    cassette()
    const say = $('#say'); sw = say.textContent.split(' ').map((x) => el('span', '', x)); say.replaceChildren(...sw.flatMap((e) => [e, ' ']))
    $('#yen').hidden = l === 'ar'; $('#yen').replaceChildren(D.yunusEn, el('small', '', 'Surah Yunus 10:57, Saheeh International'))
    $('#tref').textContent = `${T.surah}${D.sn[49][l === 'ar' ? 0 : 1]} 50:9`; $$('#names [data-v]').forEach((e) => { const v = D.voices.find((x) => x[0] === e.dataset.v); e.textContent = T.sheikh + v[l === 'ar' ? 2 : 1] })
    $$('#looks button').forEach((b, i) => b.setAttribute('aria-label', T.looks[i])); $$('#silks button').forEach((b, i) => b.setAttribute('aria-label', T.silks[i])); $('#silkn').textContent = T.silks[silk]
    $('#faq').replaceChildren(...(T.faqs || T.faq).map(([q, x]) => { const d = el('details'); d.name = 'q'; d.append(el('summary', '', q), el('p', '', x)); return d }))
    airt()
    tools(); tune(yi); rules(); ask.label?.(); paint(); requestAnimationFrame(() => { segs.forEach((f) => f()); measure(); scrolled() }); gl?.redo()
  }
  $('#lang').onclick = () => { speak(lang === 'en' ? 'ar' : 'en'); try { localStorage.mzLang = lang } catch {} if (/\/ar$/.test(location.pathname)) history.replaceState(null, '', './' + location.hash) }

  // ---- what scrolling does to the page itself; the canvas has its own clock
  const secs = $$('main > .s'), nav = $('.nav')
  const prog = (s) => { const r = s.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)) }
  function scrolled() {
    secs.forEach((s) => { if (still || s.getBoundingClientRect().top < innerHeight * 0.62) s.classList.add('in') })
    if (!still) { const n = Math.ceil(clamp((innerHeight * 0.75 - $('.say').getBoundingClientRect().top) / (innerHeight * 0.7)) * sw.length); sw.forEach((e, i) => e.classList.toggle('on', i < n)); const r = $('.yours').getBoundingClientRect(); const k = 1 - Math.pow(1 - clamp((innerHeight * 0.7 - r.top) / (innerHeight * 0.9)), 3); $('#row').style.setProperty('--k', k); $('#row').classList.toggle('set-down', k > 0.999) }
    if (!shown && !still && $('.try').getBoundingClientRect().top < 40) { shown = true; setTimeout(() => { if (!touched && mode === 'read') setTab($('#tabs [data-m=listen]')) }, 1100) } // the pill shows once that it moves: to Listen
    const p = prog($('.air')); if (p <= 0) mine = false; if (!mine) fly(p > 0.3)
    const mid = secs.find((s) => { const r = s.getBoundingClientRect(); return r.top <= 60 && r.bottom > 60 }); nav.classList.toggle('on-light', !!mid?.classList.contains('light'))
    if (!lraf) { const b = box.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) lraf = requestAnimationFrame(drift) }
  }
  let due = false, shown = false, touched = false
  for (const e of ['click', 'keydown', 'pointerdown']) $('#try').addEventListener(e, () => (touched = true), true)
  addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(() => { due = false; scrolled() }) } }, { passive: true })
  addEventListener('resize', () => { segs.forEach((f) => f()); measure(); scrolled() }); addEventListener('hashchange', fromLink)

  tune(0); ask()
  let first = root.lang; if (first !== 'ar') try { first = localStorage.mzLang || first } catch {} // /ar is always Arabic
  speak(first === 'ar' ? 'ar' : 'en')

  // ---- the ribbon. Without WebGL2 the page still reads: plain grounds and a real headline.
  const plain = () => { root.classList.remove('gl', 'lens'); $('#gl').style.display = 'none'; const g = ['#070709', '#0a0908', '#f5f5f7', '#06142e', '#340f15', '#f6f1e7', '#fafafa', '#f0ecf9', '#0c0c0e', '#04100d', '#000', '#211710', '#0e0b09', '#070709']; secs.forEach((s, i) => (s.style.background = g[i])) }
  // Every section is drawn once, unseen and one at a time, while the ribbon loads: a browser stops for up to a second the first time it draws a new kind of picture. It waits whenever the page is moving.
  const rehearse = async () => {
    let moved = -1e4; const on = () => (moved = performance.now()), nap = (t) => new Promise((r) => setTimeout(r, t)); addEventListener('scroll', on, { passive: true })
    for (const s of secs.slice(1)) {
      if (s.matches('.faq')) continue
      while (performance.now() - moved < 500) await nap(150)
      const c = s.cloneNode(true); c.classList.add('in', 'warm'); c.inert = true; c.setAttribute('aria-hidden', 'true'); c.querySelector('#haram')?.remove(); document.body.append(c)
      await Promise.race([nap(2500), Promise.all([...c.querySelectorAll('img')].map((i) => i.decode().catch(() => {})))])
      for (let n = 0; n < 2; n++) await new Promise(requestAnimationFrame)
      c.remove()
    }
    removeEventListener('scroll', on)
  }
  const face = document.fonts.load('600 80px Figtree'), arabic = document.fonts.load('600 80px PlexAr', 'أقرب'), fonts = Promise.all([face, arabic, document.fonts.load('40px Quran', 'بسم')]).catch(() => {}), app = new Promise((r) => (window.MzApp ? r() : $('script[src="app.js"]').addEventListener('load', r)))
  fonts.then(() => { segs.forEach((f) => f()); measure(); scrolled() })
  // The ribbon comes first: it waits for the headline's own letters and for nothing else. The glass, the mosques and the rehearsal follow it.
  ;(lang === 'ar' ? arabic : face).catch(() => {}).then(async () => {
    fromLink() // before the canvas: a shared link must not wait for it
    const clear = !still && !matchMedia('(prefers-reduced-transparency: reduce), (prefers-contrast: more)').matches
    try { const r = await Ribbon.mount($('#gl'), D, { sections: secs, headline: still ? null : $('#headline'), still, onLost: plain, band: () => (band === 'madinah' ? 1 : 0), level: () => (now && !a.paused ? 1 : 0), wind: () => (isVoice() && a.duration ? a.currentTime / a.duration : 0), boxes: { 8: $('#tape') }, panels: $$('main .glass,.plane').map((el) => ({ el, on: 0, frost: el.id === 'tape' ? 0.12 : 1, r: parseFloat(getComputedStyle(el).borderTopLeftRadius) * (getComputedStyle(el).borderTopLeftRadius.endsWith('rem') ? 16 : 1) })) }); root.classList.toggle('lens', r.ok); if (r.ok && !still) root.classList.add('gl'); // the headline moves to the canvas, under the lens; a still page keeps its own
      if (r.ok) gl = r; else plain() } catch (e) { console.error(e); plain() }
    await Promise.all([app, fonts, new Promise((r) => setTimeout(r, still ? 0 : 1300))]) // the opening has the processor to itself
    if (!still) rehearse()
    // The app's own drawing of Makkah and Madinah, made shortly before it is reached.
    { const near = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; near.disconnect(); try { scene = MzApp.mountAbove($('#haram'), { world: world(), still, playing: onAir }) } catch (e) { console.error(e) } }, { rootMargin: '150% 0px' }); near.observe($('#haram')) }
    // The glass pills and the slider's glass knob, once their shader has been built out of the way.
    if (clear) { await MzApp.prepareGlassEngine(); $$('.seg').forEach((s) => (s.lens = MzApp.lens(s))); MzApp.scrub(sizer.querySelector('.gr')); segs.forEach((f) => f()) }
  })
})()
