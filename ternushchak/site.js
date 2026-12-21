/* Ternushchak Clinic — спільний скрипт */
const SHEET_CSV = ""; // посилання на опубліковану Google-таблицю (CSV); порожньо = ціни з сайту
const VIBER_NUM = "+380507778166";

(() => {
const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const h = document.querySelector('header');
addEventListener('scroll', () => h.classList.toggle('sc', scrollY > 20), {passive: true});
document.addEventListener('click', e => { document.querySelectorAll('details.dd[open]').forEach(d => { if (!d.contains(e.target)) d.open = false }) });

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
  f.src = 'https://www.facebook.com/plugins/video.php?href=' + encodeURIComponent('https://www.facebook.com/reel/' + b.dataset.id + '/') + '&show_text=false&autoplay=true&width=360';
  f.title = b.getAttribute('aria-label'); f.allow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share'; f.allowFullscreen = true;
  const w = document.createElement('div'); w.className = 'reel on playing'; w.appendChild(f); b.replaceWith(w);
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

/* онлайн запис -> Viber */
const f = document.getElementById('f');
if (f) {
  const q = new URLSearchParams(location.search).get('p'); const sel = document.getElementById('p');
  if (q) { let o = [...sel.options].find(x => x.text === q); if (!o) { o = new Option(q, q); sel.add(o, 1) } sel.value = o.value || o.text }
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (!f.n.value.trim() || f.t.value.replace(/\D/g, '').length < 10) { f.t.setCustomValidity(f.t.value.replace(/\D/g, '').length < 10 ? 'Вкажіть номер телефону' : ''); f.reportValidity(); f.t.setCustomValidity(''); return }
    const txt = `Добрий день! Хочу записатися.\nІм'я: ${f.n.value.trim()}\nТелефон: ${f.t.value.trim()}\nПослуга: ${sel.value || 'консультація'}` + (f.c.value.trim() ? `\nКоментар: ${f.c.value.trim()}` : '');
    try { await navigator.clipboard.writeText(txt) } catch (_) {}
    document.getElementById('ok').hidden = false;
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
