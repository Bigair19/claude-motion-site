(() => {
const D = window.MONO, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const fine = matchMedia('(pointer:fine)').matches;
const img = k => `img/${k}.jpg`;
const pad = n => String(n).padStart(2, '0');

/* simple client glyphs (original marks) */
const G = [
  '<svg class="glyph" viewBox="0 0 40 40" fill="currentColor"><path d="M4 30 20 4l16 26h-8L20 17l-8 13z"/><rect x="4" y="33" width="32" height="4" rx="2"/></svg>',
  '<svg class="glyph" viewBox="0 0 40 40" fill="currentColor"><circle cx="13" cy="20" r="9"/><path d="M24 11h12v18H24a9 9 0 0 0 0-18z"/></svg>',
  '<svg class="glyph" viewBox="0 0 40 40" fill="currentColor"><path d="M6 6h12l16 28H22z"/><path d="M6 20h8l8 14H6z" opacity=".6"/></svg>'
];

/* ---- render ---- */
$('#wgrid').innerHTML = D.work.map((w, i) => `<article class="wc${w.wide ? ' wide' : ''}">
  <div class="lz"><img src="${img(w.img)}" alt="${w.name} campaign"></div>
  <div class="wt"><div class="top"><p>${w.text}</p><span>${w.year}</span></div>
  <div class="bot"><h3>${w.name}</h3><span class="mono tg">${w.tag}</span>${G[i % 3]}</div></div></article>`).join('');

$('#slist').innerHTML = D.services.map((s, i) => `<div class="sv"><div class="n">${pad(i + 1)}</div>
  <div><h3>${s.t}</h3><p>${s.d}</p></div><figure class="lz"><img src="${img(s.img)}" alt="${s.t}"></figure></div>`).join('');

$('#cgrid').innerHTML = D.clients.map((c, i) => `<div class="cl">${i % 2 ? G[(i >> 1) % 3] : c}</div>`).join('');

$('#tlist').innerHTML = D.team.map((t, i) => `<div class="trow${i ? '' : ' op'}"><span class="mono">${pad(i + 1)}</span>
  <span class="nm">${t.n}</span><span class="rl">${t.r}</span><span class="tx">${t.d}</span><svg class="mk2" aria-hidden="true"><use href="#lgm"/></svg>
  <div class="tp"><figure class="lz"><img src="${img(t.img)}" alt="${t.n}, ${t.r}"></figure></div><span class="sp">✦</span></div>`).join('');

$('#plans').innerHTML = D.plans.map(p => `<div class="pl${p.dark ? ' dk' : ''}"><div class="pi">
  <div class="pt mono"><span>${p.n}</span><span>${p.tag}</span></div><h3>${p.t}</h3><p class="pd">${p.d}</p>
  <div class="pp">${p.p}<small>${p.u}</small></div><h4>Includes:</h4><ul>${p.inc.map(x => `<li>${x}</li>`).join('')}</ul></div>
  <div class="pimg lz"><img src="${img(p.img)}" alt=""><a href="#contact" class="pill light sm"><span>${p.cta}</span><i>›</i></a></div></div>`).join('');

const P = D.posts;
$('#jgrid').innerHTML = `<a href="#journal" class="jb big1 lz"><img src="${img(P[0].img)}" alt=""><div class="jt"><div class="mono"><span>${P[0].tag}</span><span>${P[0].min}</span></div><div><h3>${P[0].t}</h3><p>${P[0].d}</p></div></div><span class="jgo">→</span></a>
  <a href="#journal" class="jb lz"><img src="img/s3.jpg" alt=""></a>
  <a href="#journal" class="jb tx c1"><div class="mono"><span>${P[1].tag}</span><span>${P[1].min}</span></div><h3>${P[1].t}</h3><span class="jgo">→</span></a>
  <a href="#journal" class="jb lz"><img src="img/s4.jpg" alt=""></a>
  <a href="#journal" class="jb tx c2"><div class="mono"><span>${P[2].tag}</span><span>${P[2].min}</span></div><h3>${P[2].t}</h3><span class="jgo">→</span></a>`;

$('#acc').innerHTML = D.faq.map((f, i) => `<div class="ai${i ? '' : ' op'}"><button><span class="mono">${pad(i + 1)}</span><span>${f.q}</span><span class="pm">+</span></button><div class="aa"><p>${f.a}</p></div></div>`).join('');
const mail = $('#mail'); mail.textContent = D.email; mail.href = 'mailto:' + D.email;

/* ---- colour lens ---- */
const lens = $('#lensc');
$$('.lz').forEach(z => {
  if (z.classList.contains('on')) return;
  const src = z.querySelector('img'); const c = document.createElement('div'); c.className = 'lc';
  const cl = src.cloneNode(); cl.alt = ''; c.appendChild(cl); src.after(c);
  if (fine) {
    z.addEventListener('pointermove', e => { const r = z.getBoundingClientRect(); z.style.setProperty('--x', (e.clientX - r.left) + 'px'); z.style.setProperty('--y', (e.clientY - r.top) + 'px'); });
    z.addEventListener('pointerenter', () => { z.classList.add('hot'); lens.classList.add('on'); });
    z.addEventListener('pointerleave', () => { z.classList.remove('hot'); lens.classList.remove('on'); });
  }
});
if (fine) addEventListener('pointermove', e => { lens.style.transform = ''; lens.style.left = e.clientX + 'px'; lens.style.top = e.clientY + 'px'; }, { passive: true });
/* images bloom into colour when they reach the centre of the screen */
const cio = new IntersectionObserver(es => es.forEach(e => {
  const z = e.target; if (e.isIntersecting) { const r = z.getBoundingClientRect(); z.style.setProperty('--x', '50%'); z.style.setProperty('--y', '50%'); z.classList.add('full'); } else z.classList.remove('full');
}), { rootMargin: '-38% 0px -38% 0px' });
$$('.lz:not(.on)').forEach(z => cio.observe(z));

/* ---- reveals & counters ---- */
const count = el => {
  const to = +el.dataset.to, suf = el.dataset.suf || '', t0 = performance.now(), dur = 1600;
  const step = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = v + suf; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const t = e.target; t.classList.add('in');
  if (t.classList.contains('cnt')) count(t); io.unobserve(t);
}), { rootMargin: '0px 0px -12% 0px' });
$$('.rv,.blur,.cnt,.huge').forEach(x => io.observe(x));

/* ---- nav label + progress ---- */
const lbl = $('#nowlbl'); let cur = '';
const setL = t => { if (t === cur) return; cur = t; lbl.classList.add('sw'); setTimeout(() => { lbl.textContent = t; lbl.classList.remove('sw'); }, 220); };
const lio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setL(e.target.dataset.lbl); }), { rootMargin: '-45% 0px -54% 0px' });
$('#hero').dataset.lbl = 'monotone studio';
$$('[data-lbl]').forEach(s => s.tagName !== 'DIV' && lio.observe(s));

/* ---- menu ---- */
const nav = $('#nav');
$('#burger').addEventListener('click', () => { nav.classList.toggle('open'); if (nav.classList.contains('open')) dotsStart(); });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); nav.classList.remove('open');
  const h = a.getAttribute('href'), el = h === '#top' ? 0 : $(h);
  lenis ? lenis.scrollTo(el, { offset: h === '#top' ? 0 : -20 }) : (el ? el.scrollIntoView({ behavior: 'smooth' }) : scrollTo({ top: 0, behavior: 'smooth' }));
});

/* halftone figure in the menu (made from the hero photo) */
const cv = $('#dots'), cx = cv.getContext('2d'); let pts = [], mx = -999, my = -999, dRun = false;
const im = new Image(); im.src = 'img/hero.jpg';
function dotsBuild() {
  const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h || !im.complete) return;
  const dpr = Math.min(2, devicePixelRatio); cv.width = w * dpr; cv.height = h * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const g = 7, cols = Math.floor(w / g), rows = Math.floor(h / g), t = document.createElement('canvas'); t.width = cols; t.height = rows;
  const tc = t.getContext('2d'); const s = Math.min(cols / im.width, rows / im.height) * 1.15; tc.drawImage(im, (cols - im.width * s) / 2, (rows - im.height * s) / 2, im.width * s, im.height * s);
  const d = tc.getImageData(0, 0, cols, rows).data; pts = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const i = (y * cols + x) * 4, l = 1 - (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255; if (l > .12) pts.push([x * g + g / 2, y * g + g / 2, l]); }
}
function dotsDraw() {
  if (!nav.classList.contains('open')) { dRun = false; return; }
  const w = cv.clientWidth, h = cv.clientHeight; cx.clearRect(0, 0, w, h);
  for (const [x, y, l] of pts) { const dx = x - mx, dy = y - my, dd = Math.hypot(dx, dy), k = dd < 90 ? (1 - dd / 90) : 0;
    cx.fillStyle = k > .05 ? `rgba(229,38,31,${.5 + k * .5})` : `rgba(255,255,255,${.25 + l * .7})`;
    cx.beginPath(); cx.arc(x + (dx / (dd || 1)) * k * 14, y + (dy / (dd || 1)) * k * 14, l * 2.6 + k * 1.2, 0, 6.283); cx.fill(); }
  requestAnimationFrame(dotsDraw);
}
function dotsStart() { setTimeout(() => { dotsBuild(); if (!dRun) { dRun = true; dotsDraw(); } }, 380); }
cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
cv.addEventListener('pointerleave', () => { mx = my = -999; });

/* ---- team ---- */
const openRow = r => { $$('.trow').forEach(x => { const on = x === r; x.classList.toggle('op', on); const tp = x.querySelector('.tp'); tp.style.height = on ? tp.scrollHeight + 'px' : '0px'; }); };
$$('.trow').forEach(r => { r.addEventListener('click', () => openRow(r)); if (fine) r.addEventListener('mouseenter', () => openRow(r)); });

/* ---- faq ---- */
const openA = a => $$('.ai').forEach(x => { const on = x === a && !x.classList.contains('op'); x.classList.toggle('op', on); const aa = x.querySelector('.aa'); aa.style.height = on ? aa.scrollHeight + 'px' : '0px'; });
$$('.ai').forEach(a => a.querySelector('button').addEventListener('click', () => openA(a)));

/* ---- notes slider ---- */
const N = D.notes; let ni = 0, ntimer;
$('#ntags').innerHTML = N.map(n => `<span>${n.tag}</span>`).join('');
$('#ntot').textContent = pad(N.length);
const showN = (i, anim) => {
  ni = (i + N.length) % N.length; const n = N[ni], card = $('#ncard');
  const put = () => { $('#nq').textContent = '“' + n.q + '”'; $('#nn').textContent = n.n; $('#nr').textContent = n.r; $('#nav2').textContent = n.r.split(',').pop().trim().slice(0, 1);
    $('#nidx').textContent = pad(ni + 1) + ' / client note'; $('#ntag').textContent = n.tag; $('#ncur').textContent = pad(ni + 1);
    $$('#ntags span').forEach((s, j) => s.classList.toggle('on', j === ni)); const tg = $('#ntags'), on = tg.children[ni];
    if (tg.scrollHeight > tg.clientHeight) tg.scrollTo({ top: on.offsetTop - tg.clientHeight / 2 + on.clientHeight / 2, behavior: 'smooth' }); card.classList.remove('sw'); };
  if (anim) { card.classList.add('sw'); setTimeout(put, 320); } else put();
  clearInterval(ntimer); ntimer = setInterval(() => showN(ni + 1, true), 6500);
};
$('#nprev').onclick = () => showN(ni - 1, true); $('#nnext').onclick = () => showN(ni + 1, true);

/* ---- stickers drag ---- */
$$('.stk').forEach(s => {
  let sx, sy, ox = 0, oy = 0, drag = false;
  s.addEventListener('pointerdown', e => { drag = true; sx = e.clientX - ox; sy = e.clientY - oy; s.setPointerCapture(e.pointerId); s.style.zIndex = 5; });
  s.addEventListener('pointermove', e => { if (!drag) return; ox = e.clientX - sx; oy = e.clientY - sy; s.style.translate = `${ox}px ${oy}px`; s.style.rotate = (ox * .02) + 'deg'; });
  s.addEventListener('pointerup', () => { drag = false; s.style.zIndex = 2; });
});

/* ---- scroll effects ---- */
let lenis = null;
if (window.Lenis && !matchMedia('(prefers-reduced-motion:reduce)').matches) { lenis = new Lenis({ lerp: .075, wheelMultiplier: .9, smoothWheel: true, syncTouch: true, syncTouchLerp: .085, touchInertiaExponent: 1.6 }); lenis.stop(); const f = t => { lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f); }
const hwm = $('#hwm span'), orb = $('.stbox .orb'), stb = $('.stbox'), fw = $('#fword'), bar = $('#progbar'), svs = $$('.sv'), pxs = $$('.hmain,.hside,.crowd,.wc .lz,.sv figure,.b-wide,.nc-c,.jb.big1,.fhero,.cbg,.fbg,.pimg');
pxs.forEach(z => z.classList.add('px'));
function fx() {
  const y = scrollY, vh = innerHeight, H = document.documentElement.scrollHeight - vh;
  bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`;
  const k = Math.min(1, y / (vh * .8)); hwm.style.transform = `translateY(${k * 18}%) scale(${1 - k * .04})`; hwm.style.letterSpacing = (-0.065 + k * .05) + 'em';
  const sr = stb.getBoundingClientRect(), sp = Math.min(1, Math.max(0, (vh - sr.top) / (vh + sr.height * .2)));
  orb.style.setProperty('--w', (14 + sp * 56) + '%');
  const fr = fw.getBoundingClientRect(), fp = Math.min(1, Math.max(0, (vh - fr.top) / (fr.height * .8)));
  fw.style.setProperty('--fy', (40 - fp * 40) + '%'); fw.style.setProperty('--fb', (14 - fp * 14) + 'px'); fw.style.setProperty('--fo', .3 + fp * .7);
  pxs.forEach(z => { const r = z.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return; const c = (r.top + r.height / 2 - vh / 2) / (vh + r.height); z.style.setProperty('--py', (c * -14).toFixed(2) + '%'); });
  let act = 0; svs.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * .45) act = i; }); svs.forEach((s, i) => s.classList.toggle('act', i === act));
}
lenis && lenis.on('scroll', fx); addEventListener('scroll', fx, { passive: true }); addEventListener('resize', fx);

/* ---- loader ---- */
const words = $$('.lw span'), pct = $('#lpct'), DUR = 2300, t0 = performance.now();
words[0].classList.add('on');
const tick = t => {
  const k = Math.min(1, (t - t0) / DUR); pct.textContent = Math.round(k * 100);
  const wi = Math.min(2, Math.floor(k * 3)); words.forEach((w, i) => { w.classList.toggle('on', i === wi); w.classList.toggle('gone', i < wi); });
  if (k < 1) requestAnimationFrame(tick); else setTimeout(() => { $('#loader').classList.add('out'); document.body.classList.remove('loading'); document.body.classList.add('ready'); lenis && lenis.start(); fx(); }, 450);
};
requestAnimationFrame(tick);
showN(0); openA($('.ai')); $('.ai').classList.add('op'); { const aa = $('.ai .aa'); aa.style.height = aa.scrollHeight + 'px'; }
openRow($('.trow')); fx();
addEventListener('load', () => { openRow($('.trow.op')); const a = $('.ai.op .aa'); if (a) a.style.height = a.scrollHeight + 'px'; });
})();
