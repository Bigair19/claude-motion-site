(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const D = window.H, RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const F = Object.fromEntries(D.flavours.map(f => [f.id, f]));
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/* smooth scroll */
let lenis = null;
if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .085, smoothWheel: true, syncTouch: true, syncTouchLerp: .085 }); const f = t => { lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f); }
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return; const h = a.getAttribute('href'); if (h.length < 2) return;
  e.preventDefault(); document.body.classList.remove('mopen'); const el = h === '#top' ? 0 : $(h);
  lenis ? lenis.scrollTo(el, { duration: 1.4, offset: el === 0 ? 0 : -20 }) : (el === 0 ? scrollTo({ top: 0, behavior: 'smooth' }) : el.scrollIntoView({ behavior: 'smooth' }));
});
$('#burger').addEventListener('click', () => document.body.classList.toggle('mopen'));

/* toast + bag */
let bagN = 0, tt; const bag = $('#bag'), toast = $('#toast');
function addBag(n, msg) { bagN += n; $('#bagn').textContent = bagN; bag.classList.add('has'); bag.classList.remove('pop'); void bag.offsetWidth; bag.classList.add('pop'); toast.textContent = msg; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2200); }

/* hero sprinkles + donut */
const cols = ['#3A1F17', '#FFF3E2', '#F3B23C', '#B7D07A', '#E8436A'];
const spr = $('#spr');
for (let i = 0; i < (innerWidth < 640 ? 10 : 18); i++) { const s = document.createElement('i'); const r = Math.random() * 180; s.style.cssText = `left:${Math.random() * 100}%;top:${10 + Math.random() * 80}%;background:${cols[i % cols.length]};transform:rotate(${r}deg);--r2:${r + 25}deg;animation-delay:${-Math.random() * 6}s;animation-duration:${5 + Math.random() * 4}s`; spr.appendChild(s); }
const hdonut = $('#hdonut'); let mx = 0, my = 0;
if (matchMedia('(pointer:fine)').matches) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });

/* ribbon */
const rb = D.ribbon.concat(D.ribbon, D.ribbon);
$('#rrow').innerHTML = rb.map(r => `<span>${r}</span>`).join('');

/* flavour scroller */
const fl = D.flavours, fpin = $('#fpin'), fword = $('#fword'), fdonut = $('#fdonut');
$('#fdots').innerHTML = fl.map(() => '<i></i>').join('');
// every word, donut and colour layer is built once and driven straight from scroll position
fword.innerHTML = fl.map(f => `<span style="--len:${f.word.length};color:${f.fg}" aria-hidden="true">${f.word}</span>`).join('');
fdonut.innerHTML = fl.map(f => `<img src="${f.img}" alt="${f.name}">`).join('');
const wash = document.createElement('i'); wash.className = 'wash'; fpin.prepend(wash);
const fws = $$('span', fword), fds2 = $$('img', fdonut);
const finfo = $('.finfo');
let fi = -1;
const hex = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16));
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, k) => Math.round(v + (B[k] - v) * t)).join(',')})`; };
const sm = t => t * t * (3 - 2 * t);
function setInfo(i) {
  if (i === fi) return; fi = i; const f = fl[i];
  fpin.style.setProperty('--acc', f.acc); fpin.style.setProperty('--tagc', f.bg);
  $('#fcount').textContent = `0${i + 1} / 0${fl.length}`;
  finfo.classList.remove('swap'); void finfo.offsetWidth; finfo.classList.add('swap');
  $('#ftag').textContent = f.name; $('#fp').textContent = f.p; $('#fmeta').textContent = `$${f.price.toFixed(2)} each · ${f.note}`;
  $$('#fdots i').forEach((d, k) => d.classList.toggle('on', k === i));
}
function scrub(p) {
  const n = fl.length, t = clamp(p) * (n - 1e-4), i = Math.floor(t), f = t - i;
  const W = .42, m = i < n - 1 ? sm(clamp((f - (1 - W)) / W)) : 0;   // last 42% of each step blends into the next
  const cur = fl[i], nxt = fl[Math.min(i + 1, n - 1)];
  fpin.style.background = cur.bg;
  wash.style.background = nxt.bg; wash.style.clipPath = `circle(${m * 150}% at 50% 48%)`;
  fpin.style.color = m > .5 ? nxt.fg : cur.fg;
  fws.forEach((w, k) => {
    let o = 0, y = 0, r = 0;
    if (k === i) { o = 1 - m; y = -m * 35; r = -m * 5; } else if (k === i + 1) { o = m; y = (1 - m) * 35; r = (1 - m) * 5; } else { y = k < i ? -35 : 35; }
    w.style.opacity = o; w.style.transform = `translateY(${y}%) rotate(${r}deg)`;
  });
  const spin = p * 540;
  fds2.forEach((d, k) => {
    let o = 0, x = k < i ? -70 : 70, r = 0, s = .6;
    if (k === i) { o = 1 - m; x = -m * 70; r = spin - m * 120; s = 1 - m * .4; } else if (k === i + 1) { o = m; x = (1 - m) * 70; r = spin + (1 - m) * 120; s = .6 + m * .4; }
    d.style.opacity = o; d.style.transform = `translateX(${x}%) rotate(${r}deg) scale(${s})`;
  });
  setInfo(m > .5 ? i + 1 : i);
}
$('#fadd').addEventListener('click', () => { const f = fl[Math.max(fi, 0)]; addToBox(f.id); addBag(1, `${f.name} added to your box`); });
const flSec = $('#flavours');

/* box builder */
let size = 6; const picks = [];
$('#menu').innerHTML = fl.map((f, i) => `<button class="mi up" style="--c:${['#FFE7D1', '#E3EFC4', '#FBD0DA', '#FCE0A8'][i]};--d:${i}" data-id="${f.id}"><span class="cnt"></span><img src="${f.img}" alt="" loading="lazy"><b>${f.name}</b><span>$${f.price.toFixed(2)}</span></button>`).join('');
$('#sizes').innerHTML = D.boxes.map((b, i) => `<button class="sz ${i === 0 ? 'on' : ''}" data-s="${b.size}"><b>${b.n} · $${b.price}</b><span>${b.note}</span></button>`).join('');
function renderBox() {
  const slots = $('#slots'); slots.className = 'slots' + (size === 12 ? ' s12' : '');
  slots.innerHTML = Array.from({ length: size }, (_, k) => `<div class="slot">${picks[k] ? `<img src="${F[picks[k]].img}" alt="${F[picks[k]].name}"><button aria-label="Remove ${F[picks[k]].name}" data-k="${k}"></button>` : ''}</div>`).join('');
  $$('.slot button', slots).forEach(b => b.addEventListener('click', () => { picks.splice(+b.dataset.k, 1); renderBox(); }));
  const box = D.boxes.find(b => b.size === size);
  $('#btotal').textContent = '$' + box.price; $('#bnote').textContent = picks.length === size ? 'box full, ready to go' : `${picks.length} of ${size} picked`;
  $('#bgo').disabled = picks.length < size;
  $$('.mi').forEach(m => { const n = picks.filter(p => p === m.dataset.id).length; const c = m.querySelector('.cnt'); c.textContent = '×' + n; c.classList.toggle('on', n > 0); });
}
function addToBox(id) { if (picks.length >= size) { toast.textContent = 'box is full, tap a donut in the box to swap'; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2200); return; } picks.push(id); renderBox(); }
$$('.mi').forEach(m => m.addEventListener('click', () => addToBox(m.dataset.id)));
$$('.sz').forEach(b => b.addEventListener('click', () => { size = +b.dataset.s; picks.length = Math.min(picks.length, size); $$('.sz').forEach(x => x.classList.toggle('on', x === b)); renderBox(); }));
$('#bauto').addEventListener('click', () => { picks.length = 0; renderBox(); const ids = fl.map(f => f.id); let k = 0; const t = setInterval(() => { picks.push(ids[Math.floor(Math.random() * ids.length)]); renderBox(); if (++k >= size) clearInterval(t); }, 110); });
$('#bgo').addEventListener('click', () => { const box = D.boxes.find(b => b.size === size); addBag(size, `${box.n} added · $${box.price}`); picks.length = 0; renderBox(); });
renderBox();

/* promise */
$('#plist').innerHTML = D.promise.map((p, i) => `<div class="pr up" style="--d:${i};--c:${['#F3B23C', '#FFF3E2', '#E8436A', '#B7D07A'][i]}"><span class="n">0${i + 1}</span><div><h3>${p.t}</h3><p>${p.p}</p></div><img src="${p.img}" alt="" loading="lazy"></div>`).join('');

/* reviews */
$('#rstack').innerHTML = D.reviews.map((r, i) => { const f = D.flavours.find(x => x.name === r.f) || D.flavours[0]; return `<article class="rc" style="--c:${r.c}"><div class="rt"><span>★★★★★</span><span>0${i + 1} / 0${D.reviews.length}</span></div><q>${r.q}</q><div class="who"><img src="${f.img}" alt="">${r.who}<span>${r.f}</span></div></article>`; }).join('');

/* faq */
$('#qs').innerHTML = D.faq.map((f, i) => `<div class="q${i === 0 ? ' open' : ''}"><button aria-expanded="${i === 0}"><i>+</i>${f.q}</button><div class="qa"><div><p>${f.a}</p></div></div></div>`).join('');
$$('.q button').forEach(b => b.addEventListener('click', () => { const q = b.parentElement, o = !q.classList.contains('open'); $$('.q').forEach(x => { x.classList.remove('open'); x.firstElementChild.setAttribute('aria-expanded', false); }); if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', true); } }));
$('#cform').addEventListener('submit', e => { e.preventDefault(); e.target.innerHTML = '<p style="padding:12px 16px;font:800 16px B;color:#3A1F17">you\'re in. see you at the next drop ✦</p>'; });

/* footer: draggable donuts with a little physics */
const play = $('#play'); const fds = [];
fl.forEach((f, i) => { const d = document.createElement('div'); d.className = 'fd'; d.innerHTML = `<img src="${f.img}" alt="">`; play.appendChild(d); fds.push({ el: d, x: 0, y: 0, vx: 0, vy: 0, r: 0, vr: 0, drag: false, i }); });
function placeFds() { const W = play.clientWidth, Hh = play.clientHeight; fds.forEach((o, i) => { o.x = W * [.14, .36, .62, .8][i]; o.y = Hh * [.25, .55, .2, .6][i]; }); }
placeFds(); addEventListener('resize', placeFds);
fds.forEach(o => {
  let px, py, lx, ly;
  o.el.addEventListener('pointerdown', e => { o.drag = true; o.el.setPointerCapture(e.pointerId); px = e.clientX - o.x; py = e.clientY - o.y; lx = e.clientX; ly = e.clientY; o.el.style.zIndex = 5; });
  o.el.addEventListener('pointermove', e => { if (!o.drag) return; o.vx = e.clientX - lx; o.vy = e.clientY - ly; lx = e.clientX; ly = e.clientY; o.x = e.clientX - px; o.y = e.clientY - py; o.vr = o.vx * .8; });
  const up = () => { o.drag = false; o.el.style.zIndex = ''; }; o.el.addEventListener('pointerup', up); o.el.addEventListener('pointercancel', up);
});
function physics() {
  const W = play.clientWidth, Hh = play.clientHeight;
  fds.forEach(o => {
    const s = o.el.offsetWidth;
    if (!o.drag) { o.x += o.vx; o.y += o.vy; o.vx *= .94; o.vy *= .94; o.r += o.vr; o.vr *= .95;
      if (o.x < 0) { o.x = 0; o.vx *= -.6; } if (o.x > W - s) { o.x = W - s; o.vx *= -.6; } if (o.y < -s * .3) { o.y = -s * .3; o.vy *= -.6; } if (o.y > Hh - s * .7) { o.y = Hh - s * .7; o.vy *= -.6; } }
    else o.r += o.vr * .2;
    o.el.style.transform = `translate(${o.x}px,${o.y}px) rotate(${o.r}deg)`;
  });
}

/* reveals */
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target); }), { threshold: 0, rootMargin: '0px 0px -10% 0px' });
$$('.big,.lead,.pill,.up,.q,.cbox,.score').forEach(el => { if (!el.closest('.hero')) { el.classList.add('up'); io.observe(el); } });

/* frame loop */
let ftOn = false; new IntersectionObserver(es => ftOn = es[0].isIntersecting).observe(play);
function frame() {
  const vh = innerHeight, y = scrollY;
  // hero donut: spins with scroll, leans toward cursor
  if (y < vh * 1.3) { const k = y / vh; hdonut.style.transform = `translate(${mx * 30}px,${my * 20 + k * 120}px) rotate(${k * 160 + mx * 10}deg) scale(${1 - k * .15})`; }
  // flavour picker follows scroll
  const r = flSec.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) scrub(clamp(-r.top / (r.height - vh)));
  if (ftOn) physics();
  requestAnimationFrame(frame);
}
scrub(0); requestAnimationFrame(frame);
setTimeout(() => document.body.classList.add('go'), 150);
})();
