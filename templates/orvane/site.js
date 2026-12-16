(() => {
const D = window.ORV, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const img = k => `img/${k}.jpg`, n3 = i => String(i + 1).padStart(3, '0'), n2 = i => String(i + 1).padStart(2, '0');
const W = D.works, N = W.length, fine = matchMedia('(pointer:fine)').matches;
let lenis = null;

/* clock */
const clk = $('#clock'); $('#city').textContent = D.city; $('#wcount').textContent = `[${N}]`;
const tick = () => { const d = new Date(), t = d.toLocaleTimeString('en-GB', { timeZone: D.tz, hour12: false });
  const off = new Date(d.toLocaleString('en-US', { timeZone: D.tz })) - new Date(d.toLocaleString('en-US', { timeZone: 'UTC' }));
  clk.textContent = `${t} GMT${off >= 0 ? '+' : '-'}${Math.round(Math.abs(off) / 36e5)}`; };
tick(); setInterval(tick, 1000);

/* ---- hero fan: drag / scroll / tilt, negatives develop into prints at the front ---- */
const fan = $('#fan'), stage = $('#stage'), step = 360 / N;
fan.innerHTML = W.map((w, i) => `<div class="card" data-i="${i}" style="transform:rotateY(${i * step}deg)"><img src="${img(w.img)}" alt="${w.n}" draggable="false"></div>`).join('');
const cards = $$('.card'); let ry = 0, v = 0, fdr = false, lx0 = 0, moved = 0, front = -1, tx = -12, tz = -8, ttx = -12, ttz = -8, lastY = scrollY, heroVis = true;
const norm = a => ((a % 360) + 540) % 360 - 180;
stage.addEventListener('pointerdown', e => { fdr = true; moved = 0; lx0 = e.clientX; v = 0; stage.classList.add('drag'); stage.setPointerCapture(e.pointerId); });
stage.addEventListener('pointermove', e => { if (fine) { const r = stage.getBoundingClientRect(); ttx = -12 + ((e.clientY - r.top) / r.height - .5) * -14; ttz = -8 + ((e.clientX - r.left) / r.width - .5) * 10; }
  if (!fdr) return; const dx = e.clientX - lx0; lx0 = e.clientX; moved += Math.abs(dx); ry += dx * .35; v = dx * .35; });
stage.addEventListener('pointerleave', () => { ttx = -12; ttz = -8; });
stage.addEventListener('pointerup', e => { fdr = false; stage.classList.remove('drag');
  if (moved < 6) { const el = document.elementsFromPoint(e.clientX, e.clientY).find(x => x.classList && x.classList.contains('card')); if (el) openLB(+el.dataset.i); } });
new IntersectionObserver(es => heroVis = es[0].isIntersecting).observe($('#hero'));
(function spin() {
  if (heroVis) {
    const dy = scrollY - lastY; lastY = scrollY; if (!fdr) { v += dy * .02; v *= .94; ry += v + (Math.abs(v) < .2 ? -.09 : 0); }
    tx += (ttx - tx) * .06; tz += (ttz - tz) * .06;
    fan.style.setProperty('--ry', ry.toFixed(2) + 'deg'); fan.style.setProperty('--tx', tx.toFixed(2) + 'deg'); fan.style.setProperty('--tz', tz.toFixed(2) + 'deg');
    let best = 999, bi = 0;
    cards.forEach((c, i) => { const a = norm(i * step + ry), d = Math.abs(norm(a + 58)); c.style.setProperty('--sh', Math.min(1, Math.abs(a) / 120).toFixed(2)); c.style.setProperty('--n', Math.min(1, Math.max(0, (d - 25) / 70)).toFixed(2)); if (d < best) { best = d; bi = i; } });
    if (bi !== front) { cards.forEach((c, i) => c.classList.toggle('front', i === bi)); front = bi; $('#capn').textContent = n3(bi); $('#capt').textContent = W[bi].n; $('#capc').textContent = W[bi].cat; }
  } else lastY = scrollY;
  requestAnimationFrame(spin);
})();

/* ---- contact sheet, grease pencil, loupe ---- */
const sheet = $('#sheet'), sw = $('#sw');
const strip = a => `<div class="strip5">${a.map(i => `<div class="fr5" data-i="${i}"><img src="${img(W[i].img)}" alt="${W[i].n}"><span class="no">${i + 1}A ▸ ${W[i].n}</span></div>`).join('')}</div>`;
sheet.innerHTML = strip([0, 1, 2, 3, 4]) + strip([5, 6, 7, 8, 9]);
const frames = $$('#sheet .fr5'), pencil = $('#pencil');
let pick = 0, pickT;
function setPick(i) {
  pick = (i + N) % N; const f = frames.find(x => +x.dataset.i === pick); if (!f || !f.offsetParent) return;
  frames.forEach(x => x.classList.toggle('pick', x === f));
  const r = f.getBoundingClientRect(), wr = sw.getBoundingClientRect(), px = r.width * .14, py = r.height * .2;
  pencil.style.left = (r.left - wr.left - px) + 'px'; pencil.style.top = (r.top - wr.top - py) + 'px';
  pencil.style.width = (r.width + px * 2) + 'px'; pencil.style.height = (r.height + py * 2) + 'px';
  pencil.classList.remove('draw'); void pencil.getBoundingClientRect(); pencil.classList.add('draw');
  $('#pick').textContent = `${n3(pick)} — ${W[pick].n}`;
}
const nextPick = () => { let j = pick, g = 0; do { j = (j + 3) % N; g++; } while (!frames.find(x => +x.dataset.i === j).offsetParent && g < 20); setPick(j); };
const startPick = () => { clearInterval(pickT); pickT = setInterval(nextPick, 3200); };
frames.forEach(f => {
  f.addEventListener('click', () => openLB(+f.dataset.i));
  f.addEventListener('mouseenter', () => { if (!fine) return; clearInterval(pickT); setPick(+f.dataset.i); });
});
sw.addEventListener('mouseleave', startPick);
const loupe = $('#loupe'), lin = $('#lin'), Z = 2.4;
if (fine) {
  lin.appendChild(sheet.cloneNode(true));
  sw.addEventListener('pointerenter', () => { loupe.classList.add('on'); sw.classList.add('hov'); lin.style.width = sheet.offsetWidth + 'px'; });
  sw.addEventListener('pointerleave', () => { loupe.classList.remove('on'); sw.classList.remove('hov'); });
  sw.addEventListener('pointermove', e => {
    const wr = sw.getBoundingClientRect(), sr = sheet.getBoundingClientRect();
    loupe.style.left = (e.clientX - wr.left) + 'px'; loupe.style.top = (e.clientY - wr.top) + 'px';
    lin.style.transform = `translate(${110 - (e.clientX - sr.left) * Z}px,${110 - (e.clientY - sr.top) * Z}px) scale(${Z})`;
  });
}
setTimeout(() => { setPick(0); startPick(); }, 400);
addEventListener('resize', () => setPick(pick));

/* ---- projector ---- */
$('#titles').innerHTML = W.map((w, i) => `<li data-i="${i}"><span class="n">${n3(i)}</span><h3>${w.n}</h3><span class="m"><span>${w.cat}</span><span>${w.y}</span><span>View →</span></span></li>`).join('');
$('#scr').innerHTML = W.map((w, i) => `<img src="${img(w.img)}" alt="${w.n}"${i ? '' : ' class="on"'}>`).join('');
const tl = $$('#titles li'), scr = $$('#scr img'); let act = 0;
tl.forEach(li => li.addEventListener('click', () => openLB(+li.dataset.i)));
const capF = i => `<span>${n3(i)} · ${W[i].n}</span><span>${W[i].cat} · ${W[i].y}</span>`;
function setAct(i) { if (i === act) return;
  scr.forEach((m, j) => { m.classList.toggle('out', j === act); m.classList.toggle('on', j === i); });
  tl.forEach((l, j) => l.classList.toggle('on', j === i)); act = i; $('#pc').textContent = n2(i); $('#scap').innerHTML = capF(i); }
tl[0].classList.add('on'); $('#scap').innerHTML = capF(0);

/* ---- disciplines ---- */
$('#acc').innerHTML = D.services.map((s, i) => `<div class="pan${i ? '' : ' on'}"><img src="${img(s.imgs[0])}" alt=""><span class="mono pn">[${n2(i)}] ${s.sub}</span><span class="vt">${s.t}</span>
  <div class="pc"><div><h3>${s.t}</h3><p>${s.d}</p></div><div class="th">${s.imgs.slice(1, 3).map(k => `<img src="${img(k)}" alt="">`).join('')}</div></div></div>`).join('');
const pans = $$('.pan'), openPan = p => pans.forEach(x => x.classList.toggle('on', x === p));
pans.forEach(p => { p.addEventListener('click', () => openPan(p)); if (fine) p.addEventListener('mouseenter', () => openPan(p)); });

/* ---- manifest ---- */
const man = $('#manifest'); man.innerHTML = man.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
const words = $$('#manifest .w');

/* ---- light meters ---- */
const ticks = () => { let s = ''; for (let k = 0; k <= 20; k++) { const a = Math.PI * (1 + k / 20), r1 = k % 5 ? 84 : 78;
  s += `<line class="tk${k % 5 ? '' : ' mj'}" x1="${(100 + Math.cos(a) * 90).toFixed(1)}" y1="${(100 + Math.sin(a) * 90).toFixed(1)}" x2="${(100 + Math.cos(a) * r1).toFixed(1)}" y2="${(100 + Math.sin(a) * r1).toFixed(1)}"/>`; } return s; };
$('#meters').innerHTML = D.stats.map((s, i) => `<div class="mt" data-v="${s.v}" data-max="${s.max || s.v}" data-s="${s.s}"><div class="lb mono"><span>[${n2(i)}]</span><span>0 — ${s.max || s.v}</span></div>
  <svg viewBox="0 0 200 112">${ticks()}<line class="nd" x1="100" y1="100" x2="100" y2="22"/><circle class="hub" cx="100" cy="100" r="5"/></svg>
  <span class="val">0${s.s}</span><span class="mono">${s.l}</span></div>`).join('');
const mio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const m = e.target, v = +m.dataset.v, mx = +m.dataset.max, sfx = m.dataset.s;
  m.querySelector('.nd').style.transform = `rotate(${-90 + 180 * v / mx}deg)`; const el = m.querySelector('.val'), t0 = performance.now();
  const st = t => { const k = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(v * (1 - Math.pow(1 - k, 3))) + sfx; if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); mio.unobserve(m); }), { rootMargin: '0px 0px -15% 0px' });
$$('.mt').forEach((m, i) => { m.querySelector('.nd').style.transitionDelay = i * .12 + 's'; mio.observe(m); });

/* ---- negative / print ---- */
const cmp = $('#cmp'), CK = ['w06', 'w05', 'w10', 'w08']; let cd = false, auto = true;
$('#cth').innerHTML = CK.map((k, i) => `<button class="${i ? '' : 'on'}" data-k="${k}" aria-label="Photo ${i + 1}"><img src="${img(k)}" alt=""></button>`).join('');
$$('#cth button').forEach(b => b.addEventListener('click', () => { $$('#cth button').forEach(x => x.classList.toggle('on', x === b)); $('#cpr').src = $('#cngi').src = img(b.dataset.k); sweep(); }));
const setP = p => cmp.style.setProperty('--p', Math.max(0, Math.min(100, p)) + '%');
const fromEv = e => { const r = cmp.getBoundingClientRect(); setP((e.clientX - r.left) / r.width * 100); };
cmp.addEventListener('pointerdown', e => { cd = true; auto = false; cmp.setPointerCapture(e.pointerId); fromEv(e); });
cmp.addEventListener('pointermove', e => { if (cd || (fine && !auto)) fromEv(e); });
cmp.addEventListener('pointerup', () => cd = false);
cmp.addEventListener('pointerenter', e => { if (fine && e.pointerType === 'mouse') auto = false; });
function sweep() { const t0 = performance.now(); auto = true; const f = t => { if (!auto) return; const k = Math.min(1, (t - t0) / 2400); setP(50 + 40 * Math.sin(k * Math.PI * 2) * (1 - k)); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { sweep(); o.disconnect(); } }), { threshold: .4 }).observe(cmp);

/* ---- faq: typed answers ---- */
$('#fql').innerHTML = D.faq.map((f, i) => `<li data-i="${i}"><span>[${n2(i)}]</span><span>${f.q}</span><span>${f.t}</span></li>`).join('');
let typeT, fcur = -1; const fa = $('#fa');
function showF(i) { if (i === fcur) return; fcur = i; $$('#fql li').forEach((l, j) => l.classList.toggle('on', j === i)); $('#ft').textContent = `[${n2(i)}] ${D.faq[i].t}`;
  const txt = D.faq[i].a; let k = 0; clearInterval(typeT); fa.textContent = ''; typeT = setInterval(() => { k += 2; fa.textContent = txt.slice(0, k); if (k >= txt.length) clearInterval(typeT); }, 18); }
$$('#fql li').forEach(l => { l.addEventListener('click', () => showF(+l.dataset.i)); if (fine) l.addEventListener('mouseenter', () => showF(+l.dataset.i)); });
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { showF(0); o.disconnect(); } })).observe($('#faq'));

/* ---- voices ---- */
const Q = D.quotes; let qi = 0, qt; const vq = $('#vq'), vb = $('#vbar');
function showQ(i) { qi = (i + Q.length) % Q.length; vq.classList.remove('in');
  setTimeout(() => { vq.innerHTML = ('“' + Q[qi].q + '”').split(' ').map((w, j) => `<span class="w" style="transition-delay:${j * .03}s">${w}</span>`).join(' ');
    $('#vn').textContent = Q[qi].n; $('#vr').textContent = Q[qi].r; $('#vf').textContent = `Frame ${n2(qi)} / ${n2(Q.length - 1)}`;
    requestAnimationFrame(() => requestAnimationFrame(() => vq.classList.add('in'))); vb.classList.remove('run'); void vb.offsetWidth; vb.classList.add('run'); }, 380);
  clearTimeout(qt); qt = setTimeout(() => showQ(qi + 1), 7000); }
$('#voices').addEventListener('click', () => showQ(qi + 1));
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { showQ(0); o.disconnect(); } })).observe($('#voices'));

/* ---- letter form: inputs grow with text ---- */
$$('.f input').forEach(inp => { const fit = () => inp.style.setProperty('--w', Math.max(3, (inp.value || inp.placeholder).length + 1) + 'ch'); inp.addEventListener('input', fit); fit(); });
const sel = $('.f select'), fitS = () => sel.style.setProperty('--w', (sel.value.length + 1) + 'ch'); sel.addEventListener('change', fitS); fitS();
[$('#mail1'), $('#mail2')].forEach(a => { a.textContent = D.email; a.href = 'mailto:' + D.email; });

/* ---- draggable film strip ---- */
const film = $('#film'), tr = $('#ftrack');
const fh = W.map((w, i) => `<figure><img src="${img(w.img)}" alt="" loading="lazy"><figcaption>${i + 1}A ▸ ${w.n}</figcaption></figure>`).join('');
tr.innerHTML = fh + fh; let fx0 = 0, fv = -.6, fdrag = false, flx = 0, filmVis = false;
film.addEventListener('pointerdown', e => { fdrag = true; flx = e.clientX; film.classList.add('drag'); film.setPointerCapture(e.pointerId); });
film.addEventListener('pointermove', e => { if (!fdrag) return; const dx = e.clientX - flx; flx = e.clientX; fx0 += dx; fv = dx; });
film.addEventListener('pointerup', () => { fdrag = false; film.classList.remove('drag'); });
new IntersectionObserver(es => filmVis = es[0].isIntersecting).observe(film);
(function fl() { if (filmVis) { if (!fdrag) { fv += (-.6 - fv) * .03; fx0 += fv; } const half = tr.scrollWidth / 2; if (half) { if (fx0 < -half) fx0 += half; if (fx0 > 0) fx0 -= half; } tr.style.transform = `translateX(${fx0}px)`; } requestAnimationFrame(fl); })();

/* ---- elastic wordmark ---- */
const gi = $('#giant'); gi.innerHTML = D.brand.split('').map(c => `<span>${c}</span>`).join('');
const gl = $$('#giant span');
gi.addEventListener('pointermove', e => gl.forEach(s => { const r = s.getBoundingClientRect(), d = Math.abs(e.clientX - (r.left + r.width / 2)) / innerWidth; s.style.setProperty('--s', (1 + Math.max(0, .35 - d) * 1.2).toFixed(3)); }));
gi.addEventListener('pointerleave', () => gl.forEach(s => s.style.setProperty('--s', 1)));

/* ---- lightbox ---- */
let cur = 0; const lb = $('#lb');
function openLB(i) { cur = (i + N) % N; const w = W[cur]; $('#lbi').src = img(w.img); $('#lbi').alt = w.n; $('#lbn').textContent = n3(cur) + ' / ' + n3(N - 1); $('#lbh').textContent = w.n; $('#lbd').textContent = w.d; $('#lbc').textContent = w.cat + ' · ' + w.y;
  lb.classList.add('on'); lb.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); }
function closeLB() { lb.classList.remove('on'); lb.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
$('#lbx').onclick = closeLB; $('#lbp').onclick = () => openLB(cur - 1); $('#lbnx').onclick = () => openLB(cur + 1);
addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') closeLB(); if (e.key === 'ArrowRight') openLB(cur + 1); if (e.key === 'ArrowLeft') openLB(cur - 1); });

/* ---- smooth scroll + scroll effects ---- */
if (window.Lenis && !matchMedia('(prefers-reduced-motion:reduce)').matches) { lenis = new Lenis({ lerp: .08, smoothWheel: true, syncTouch: true, syncTouchLerp: .085 }); const f = t => { lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); const h = a.getAttribute('href'), el = h === '#top' ? 0 : $(h); lenis ? lenis.scrollTo(el) : (el ? el.scrollIntoView({ behavior: 'smooth' }) : scrollTo({ top: 0, behavior: 'smooth' })); });
const dev = $('#dev'), din = $('.dev-in'), dimg = $('#devimg');
const prog = el => { const r = el.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); };
function fx() {
  const vh = innerHeight, mob = innerWidth < 700;
  let best = 1e9, bi = act; tl.forEach((l, i) => { const r = l.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - vh * (mob ? .72 : .5)); if (d < best) { best = d; bi = i; } }); setAct(bi);
  const mr = man.getBoundingClientRect(), mp = Math.min(1, Math.max(0, (vh * .85 - mr.top) / (mr.height + vh * .3)));
  const lit = Math.round(mp * words.length); words.forEach((w, i) => w.classList.toggle('on', i < lit));
  const k = Math.min(1, prog(dev) * 1.25);
  dimg.style.setProperty('--b', (3.2 - 2.2 * k).toFixed(3)); dimg.style.setProperty('--c', (.25 + .75 * k).toFixed(3));
  dimg.style.setProperty('--gs', (1 - k).toFixed(3)); dimg.style.setProperty('--bl', (3 - 3 * k).toFixed(2) + 'px');
  din.style.setProperty('--o', Math.max(0, (k - .55) / .45).toFixed(2));
  const sec = Math.round(k * 90); $('#devt').textContent = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`; $('#devp').textContent = Math.round(k * 100) + '%';
}
lenis && lenis.on('scroll', fx); addEventListener('scroll', fx, { passive: true }); addEventListener('resize', fx); fx();
})();
