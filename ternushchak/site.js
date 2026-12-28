/* Ternushchak Clinic — спільний скрипт */
const SHEET_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRYrmnV18mLo0aex1Rybqr6LXmwWMU8NF7-W2u1xv7T4nGXAUWHQJv9aQ3TEWCI0ccbSerCGlgQLKYI/pub?output=csv"; // посилання на опубліковану Google-таблицю (CSV); порожньо = ціни з сайту
const VIBER_NUM = "+380507778166";

(() => {
const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const h = document.querySelector('header');
addEventListener('scroll', () => h.classList.toggle('sc', scrollY > 20), {passive: true});
document.querySelectorAll('details.dd').forEach(d => d.addEventListener('toggle', () => { if (d.open) h.style.setProperty('--hh', Math.round(h.getBoundingClientRect().bottom + 6) + 'px') }));
document.addEventListener('pointerdown', e => { document.querySelectorAll('details.dd[open]').forEach(d => { if (!d.contains(e.target)) d.open = false }) });

if (!rm) {
  const els = document.querySelectorAll('main h2,.svc,.catcard,.card,.steps li,.stats div,.lead,.prow,.faq details,.hero-txt>*,.hero-side>*,.svc-info>*,.photo,.reel');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target) } }), {rootMargin: '0px 0px -8% 0px'});
  els.forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el) });
  document.querySelectorAll('[data-n]').forEach(el => { const n = +el.dataset.n; const o = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; o.disconnect(); let t0; const st = t => { t0 ??= t; const p = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(st) }; requestAnimationFrame(st) }); o.observe(el) });
}

/* золоті бульбашки на титулці */
const c = document.getElementById('cells');
if (c && !rm) {
  const x = c.getContext('2d'); let W, H, P = []; const dpr = Math.min(2, devicePixelRatio);
  const rs = () => { W = c.width = c.offsetWidth * dpr; H = c.height = c.offsetHeight * dpr; P = Array.from({length: Math.round(W * H / 90000)}, () => ({x: Math.random() * W, y: Math.random() * H, r: (4 + Math.random() * 22) * dpr, vx: (Math.random() - .5) * .25, vy: -.1 - Math.random() * .35, a: .05 + Math.random() * .14})) };
  rs(); addEventListener('resize', rs);
  let mx = -1e4, my = -1e4; c.parentElement.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); mx = (e.clientX - b.left) * dpr; my = (e.clientY - b.top) * dpr });
  const fr = () => { x.clearRect(0, 0, W, H); for (const p of P) { const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy); if (d < 160 * dpr) { p.x += dx / d * 1.2; p.y += dy / d * 1.2 } p.x += p.vx; p.y += p.vy; if (p.y < -p.r) { p.y = H + p.r; p.x = Math.random() * W } if (p.x < -p.r) p.x = W + p.r; if (p.x > W + p.r) p.x = -p.r;
    x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fillStyle = `rgba(214,181,122,${p.a})`; x.fill(); x.lineWidth = dpr; x.strokeStyle = `rgba(232,207,159,${p.a * 1.6})`; x.stroke() } requestAnimationFrame(fr) };
  fr();
}

/* відео До/Після з Facebook: вантажимо тільки після натискання */
document.querySelectorAll('.reel').forEach(b => b.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = b.dataset.src;
  f.title = b.getAttribute('aria-label'); f.allow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share'; f.allowFullscreen = true;
  const w = document.createElement('div'); w.className = 'reel on playing'; w.appendChild(f); b.replaceWith(w);
  const fig = w.closest('.rl'); if (!fig) return; fig.classList.add('on-air');
  const fb = new URL(f.src).searchParams.get('href'), a = document.createElement('a');
  a.className = 'rl-ext'; a.href = fb || f.src.replace('embed/', ''); a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Не грає? Відкрити в ' + (fb ? 'Facebook' : 'Instagram');
  fig.querySelector('figcaption').append(a); if (innerWidth <= 720) fig.scrollIntoView({block: 'nearest', inline: 'start'});
}));

/* прайс: вкладки і пошук */
const tabs = [...document.querySelectorAll('.tabs button')], ps = document.getElementById('ps'), pe = document.getElementById('pe');
let cur = location.hash.slice(1) || (tabs[0] && tabs[0].dataset.t);
function showPrices() {
  if (!ps) return;
  const gs = [...document.querySelectorAll('.pgroup')]; const q = ps.value.trim().toLowerCase(); let any = false;
  gs.forEach(g => { let vis = false;
    if (q) { let lastSub = null, subHit = false; g.querySelectorAll('tr').forEach(r => { if (r.classList.contains('sub')) { lastSub = r; subHit = r.textContent.toLowerCase().includes(q); r.hidden = true; return } const hit = subHit || r.textContent.toLowerCase().includes(q); r.hidden = !hit; if (hit) { vis = true; if (lastSub) lastSub.hidden = false } }) }
    else { g.querySelectorAll('tr').forEach(r => r.hidden = false); vis = g.dataset.g === cur }
    g.hidden = !vis; if (vis) any = true; g.classList.toggle('in', vis) });
  tabs.forEach(t => t.setAttribute('aria-selected', !q && t.dataset.t === cur)); pe.hidden = any;
}
tabs.forEach(t => t.onclick = () => { cur = t.dataset.t; ps.value = ''; history.replaceState(null, '', '#' + cur); showPrices() });
if (ps) { ps.oninput = showPrices; showPrices() }

/* онлайн запис: майстер з кроками -> Viber */
const bk = document.getElementById('bk');
if (bk && window.BK) {
  const D = window.BK, st = {cat: null, svc: new Set(), day: null, time: null, step: 1, hist: []};
  const $ = id => document.getElementById(id);
  const panes = [...bk.querySelectorAll('.bk-pane[data-p]')], steps = [...bk.querySelectorAll('.bk-steps li')];
  const go = n => { if (n !== st.step) st.hist.push(st.step); st.step = n; panes.forEach(p => p.hidden = +p.dataset.p !== n); $('bkok').hidden = true;
    steps.forEach(l => { const k = +l.dataset.s; l.classList.toggle('cur', k === n); l.classList.toggle('ok', k < n) });
    $('bkbar').style.width = (n - 1) / 3 * 100 + '%'; if (n === 4) sum(); bk.scrollIntoView({behavior: rm ? 'auto' : 'smooth', block: 'start'}) };
  $('bkcats').innerHTML = D.map((c, i) => `<button type="button" class="bk-cat" data-i="${i}"><b>${c.cn}</b><small>${c.s.length} послуг</small></button>`).join('');
  const list = () => { const c = D[st.cat]; $('bklist').innerHTML = `<p class="bk-h">${c.cn}</p>` + c.s.map(x => `<label class="bk-opt"><input type="checkbox" value="${x.n.replace(/"/g, '&quot;')}"${st.svc.has(x.n) ? ' checked' : ''}><span>${x.n}</span><small>${x.f}</small></label>`).join('') + `<label class="bk-opt"><input type="checkbox" value="Консультація лікаря"${st.svc.has('Консультація лікаря') ? ' checked' : ''}><span>Ще не знаю, потрібна консультація</span><small>лікар підкаже</small></label>`;
    $('bklist').querySelectorAll('input').forEach(i => i.onchange = () => { i.checked ? st.svc.add(i.value) : st.svc.delete(i.value); $('to3').disabled = !st.svc.size }); $('to3').disabled = !st.svc.size };
  $('bkcats').querySelectorAll('.bk-cat').forEach(b => b.onclick = () => { if (st.cat !== +b.dataset.i) st.svc.clear(); st.cat = +b.dataset.i; $('bkcats').querySelectorAll('.bk-cat').forEach(x => x.classList.toggle('on', x === b)); list(); go(2) });
  const wd = ['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'], mn = ['січ', 'лют', 'бер', 'кві', 'тра', 'чер', 'лип', 'сер', 'вер', 'жов', 'лис', 'гру'];
  const days = []; const t0 = new Date(); for (let i = 0; days.length < 12; i++) { const d = new Date(t0.getFullYear(), t0.getMonth(), t0.getDate() + i); if (d.getDay() === 0) continue; days.push(d) }
  const dl = d => `${wd[d.getDay()]}, ${d.getDate()} ${mn[d.getMonth()]}`;
  $('bkdays').innerHTML = days.map((d, i) => `<button type="button" class="bk-day" data-i="${i}"><small>${i === 0 && d.getDate() === t0.getDate() ? 'сьогодні' : wd[d.getDay()]}</small><b>${d.getDate()}</b><small>${mn[d.getMonth()]}</small></button>`).join('');
  const TIMES = ['Зранку, 8:00–11:00', 'Вдень, 11:00–14:00', 'Після обіду, 14:00–17:00', 'Будь-який час'];
  $('bktimes').innerHTML = TIMES.map(t => `<button type="button" class="bk-time" data-t="${t}">${t}</button>`).join('');
  const satFix = sat => { const bs = [...$('bktimes').querySelectorAll('.bk-time')]; bs[0].textContent = sat ? 'Субота, 9:00–13:00' : TIMES[0]; bs[0].dataset.t = bs[0].textContent; [1, 2].forEach(i => { bs[i].hidden = sat; if (sat && bs[i].classList.contains('on')) { bs[i].classList.remove('on'); st.time = null } }); if (sat && st.time === TIMES[0]) st.time = bs[0].dataset.t; if (!sat && st.time === 'Субота, 9:00–13:00') st.time = TIMES[0] };
  const chk3 = () => { $('to4').disabled = !($('anyday').checked || (st.day !== null && st.time)) };
  $('bkdays').querySelectorAll('.bk-day').forEach(b => b.onclick = () => { st.day = +b.dataset.i; satFix(days[st.day].getDay() === 6); $('anyday').checked = false; $('bkdays').querySelectorAll('.bk-day').forEach(x => x.classList.toggle('on', x === b)); chk3() });
  $('bktimes').querySelectorAll('.bk-time').forEach(b => b.onclick = () => { st.time = b.dataset.t; $('anyday').checked = false; $('bktimes').querySelectorAll('.bk-time').forEach(x => x.classList.toggle('on', x === b)); chk3() });
  $('anyday').onchange = () => { if ($('anyday').checked) { st.day = null; st.time = null; bk.querySelectorAll('.bk-day,.bk-time').forEach(x => x.classList.remove('on')) } chk3() };
  chk3();
  bk.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { if (b.dataset.none) { st.cat = null; st.svc = new Set(['Консультація лікаря']) } go(+b.dataset.go) }));
  bk.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => go(st.cat === null ? 1 : 2)));
  const when = () => $('anyday').checked || st.day === null ? 'будь-який день, найближчий вільний час' : `${dl(days[st.day])}, ${st.time.toLowerCase()}`;
  const what = () => [...st.svc].join(', ') || 'консультація';
  function sum() { $('bksum').innerHTML = `<div><span>Напрямок</span><b>${st.cat === null ? 'консультація лікаря' : D[st.cat].cn}</b></div><div><span>Послуги</span><b>${what()}</b></div><div><span>Коли</span><b>${when()}</b></div>` }
  // переданий ?p=Послуга
  const q = new URLSearchParams(location.search).get('p');
  if (q) { let hit = -1; D.forEach((c, i) => { if (c.cn === q || c.s.some(x => x.n === q || q.startsWith(x.n))) hit = i });
    if (hit >= 0) { st.cat = hit; const sv = D[hit].s.find(x => x.n === q || q.startsWith(x.n)); st.svc.add(sv ? (D[hit].s.some(x => x.n === q) ? q : sv.n) : 'Консультація лікаря'); if (q !== D[hit].cn && !D[hit].s.some(x => x.n === q)) st.svc.add(q); $('bkcats').querySelector(`[data-i="${hit}"]`).classList.add('on'); list(); go(2) }
    else { st.svc.add(q); go(3) } }
  bk.addEventListener('submit', async e => {
    e.preventDefault(); const n = $('bn'), t = $('bt');
    if (!n.value.trim()) { n.reportValidity(); n.focus(); return }
    if (t.value.replace(/\D/g, '').length < 10) { t.setCustomValidity('Вкажіть номер телефону'); t.reportValidity(); t.setCustomValidity(''); return }
    const how = bk.querySelector('input[name=how]:checked').value;
    const txt = `Добрий день! Хочу записатися в Ternushchak Clinic.\nПослуга: ${what()}\nКоли зручно: ${when()}\nІм'я: ${n.value.trim()}\nТелефон: ${t.value.trim()}\nЗв'язатися: ${how}` + ($('bfirst').checked ? '\nУ клініці вперше.' : '') + ($('bc').value.trim() ? `\nКоментар: ${$('bc').value.trim()}` : '');
    try { await navigator.clipboard.writeText(txt) } catch (_) {}
    $('bktxt').textContent = txt; panes.forEach(p => p.hidden = true); $('bkok').hidden = false; $('bkbar').style.width = '100%'; steps.forEach(l => l.classList.add('ok'));
    $('bkcopy').onclick = async () => { try { await navigator.clipboard.writeText(txt); $('bkcopy').textContent = 'Скопійовано' } catch (_) {} };
    location.href = 'viber://chat?number=' + encodeURIComponent(VIBER_NUM) + '&draft=' + encodeURIComponent(txt);
  });
}

/* ціни з Google-таблиці */
function parseCSV(t) { const R = []; let row = [], v = '', q = false; for (let i = 0; i < t.length; i++) { const ch = t[i];
  if (q) { if (ch === '"') { if (t[i + 1] === '"') { v += '"'; i++ } else q = false } else v += ch }
  else if (ch === '"') q = true; else if (ch === ',') { row.push(v); v = '' } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; row.push(v); R.push(row); row = []; v = '' } else v += ch }
  if (v || row.length) { row.push(v); R.push(row) } return R }
const esc = s => s.replace(/[&<>"]/g, m => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[m]));
const num = p => { const m = /([\d\s ]+)\s*грн/.exec(p); return m ? +m[1].replace(/\D/g, '') : null };
const fromP = arr => { const n = arr.map(r => num(r.p)).filter(Boolean); return n.length ? 'від ' + Math.min(...n).toLocaleString('uk-UA').replace(/,/g, ' ') + ' грн' : 'ціна після консультації' };
if (SHEET_CSV && SHEET_CSV.startsWith('https://')) {
  fetch(SHEET_CSV, {cache: 'no-store'}).then(r => r.ok ? r.text() : Promise.reject()).then(t => {
    const rows = parseCSV(t).slice(1).filter(r => r[1] && r[1].trim());
    const by = {}; rows.forEach(r => { const s = (r[3] || '').trim(); (by[s] = by[s] || []).push({n: r[1].trim(), p: (r[2] || '').trim() || 'після консультації', cat: (r[0] || '').trim()}) });
    document.querySelectorAll('.plist[data-slug]').forEach(pl => { const a = by[pl.dataset.slug]; if (!a) return;
      pl.innerHTML = a.map(r => `<div class="prow"><span>${esc(r.n)}</span><b>${esc(r.p)}</b><a href="zapys.html?p=${encodeURIComponent(r.n)}">Записатися</a></div>`).join('');
      const cb = document.querySelector('.cost b'); if (cb) cb.textContent = fromP(a) });
    document.querySelectorAll('table').forEach(tb => tb.querySelectorAll('tr.sub').forEach(sub => {
      const a = sub.querySelector('a'); if (!a) return; const slug = a.getAttribute('href').replace('.html', ''); const arr = by[slug]; if (!arr) return;
      tb.querySelectorAll(`tr[data-slug="${slug}"]`).forEach(x => x.remove());
      let after = sub; arr.forEach(r => { const tr = document.createElement('tr'); tr.dataset.slug = slug; tr.innerHTML = `<td>${esc(r.n)}</td><td class="pr">${esc(r.p)}</td>`; after.after(tr); after = tr }) }));
    document.querySelectorAll('a.svc').forEach(card => { const slug = card.getAttribute('href').replace('.html', ''); const a = by[slug]; const fe = card.querySelector('.from'); if (a && fe) fe.textContent = fromP(a) });
    const extra = by[''] || []; if (extra.length && window.SITE_CATS) extra.forEach(r => { const g = document.querySelector(`.pgroup[data-g="${window.SITE_CATS[r.cat]}"] table`); if (g) { const tr = document.createElement('tr'); tr.innerHTML = `<td>${esc(r.n)}</td><td class="pr">${esc(r.p)}</td>`; g.appendChild(tr) } });
    if (ps) showPrices();
  }).catch(() => {});
}
})();
