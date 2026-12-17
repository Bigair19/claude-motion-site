(() => {
const G = window.GRAVEN, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => G.currency + (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0);
const P = id => G.products.find(p => p.id === id);
const arr = '<svg viewBox="0 0 14 14" fill="none"><path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.5"/></svg>';
const ICON = {
  moon: '<svg viewBox="0 0 24 24"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/></svg>',
  hand: '<svg viewBox="0 0 24 24"><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-1V4.5a1.5 1.5 0 0 1 3 0V11m0-1V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6.5 7-2.6 0-4.2-1.3-5.5-3.3L3.6 15a1.5 1.5 0 0 1 2.5-1.6L8 15.5"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
  drop: '<svg viewBox="0 0 24 24"><path d="M12 3c3.5 4.3 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.5-6.7 6-11z"/><path d="M9 14.5a3 3 0 0 0 3 3"/></svg>'
};
const leafSVG = '<svg viewBox="0 0 20 40"><path d="M10 0C3 10 2 26 10 40 18 26 17 10 10 0z"/></svg>';

$('#app').innerHTML = `
<div class="loader" id="loader"><svg viewBox="0 0 60 90"><path d="M30 88V8"/>${[0, 1, 2, 3, 4].map(i => `<ellipse class="lf" cx="${i % 2 ? 40 : 20}" cy="${70 - i * 13}" rx="9" ry="3.6" transform="rotate(${i % 2 ? -30 : 30} ${i % 2 ? 40 : 20} ${70 - i * 13})" style="animation-delay:${.35 + i * .12}s"/>`).join('')}</svg><b>GRAVEN</b></div>
<header class="nav onhero px" id="nav"><a class="logo" href="#top">GRAVEN</a>
  <nav class="nl"><a href="#oil">Oil</a><a href="#herbs">Herbs</a><a href="#shop">Shop</a><a href="#faq">FAQ</a><button class="bagb" id="bagb">Bag <b id="bagn">0</b></button><button class="burger" id="burger" aria-label="Menu"><svg viewBox="0 0 22 10"><path d="M0 1h22M0 9h22" stroke="currentColor" stroke-width="1.5"/></svg></button></nav>
</header>
<div class="menu" id="menu"><a href="#oil">Oil</a><a href="#herbs">Herbs</a><a href="#shop">Shop</a><a href="#faq">FAQ</a></div>

<section class="hero" id="top"><div class="hpin">
  <div class="hframe"><img src="img/hero.webp" alt="Man with fresh rosemary and herbs"></div>
  ${[[12, 22, 0, -60, 16], [34, 18, 4, -120, 19], [58, 26, 8, 40, 15], [80, 20, 2.5, -90, 21], [92, 16, 11, 30, 17]].map(([l, s, dl, dx, t]) => `<span class="leaf" style="left:${l}%;--s:${s}px;--dl:-${dl}s;--dx:${dx}px;--t:${t}s">${leafSVG}</span>`).join('')}
  <h1 class="htitle" aria-label="${G.hero.a} ${G.hero.b}"><span class="a">${G.hero.a}</span><span class="b">${G.hero.b}</span></h1>
  <div class="hcap"><span class="mono">Herbal hair growth · For men</span></div>
  <div class="hsub"><p>${G.hero.sub}</p><a class="btn lt" href="#shop">Shop the oil ${arr}</a></div>
  <span class="hscroll"></span>
</div></section>

<section class="intro px" id="about"><div class="rv"><h2>${G.intro.h}</h2><h3>${G.intro.s.replace('herbs', '<span class="it">herbs</span>')}</h3></div><p class="rv">${G.intro.p}</p></section>

<section class="lists px" id="herbs">
  <div class="hl"><h2 class="rv">In the bottle</h2>${G.herbs.map(([a, b, k], i) => `<div class="row" data-img="img/h-${k}.webp"><span class="rl"><span class="th"><img src="img/h-${k}.webp" alt="${a}" loading="lazy"></span><span><small class="mono">0${i + 1}</small>${a}</span></span><span>${b}</span></div>`).join('')}<div class="hov" id="hov"><img alt=""></div></div>
  <div><h2 class="rv">The ritual</h2>${G.ritual.map(([a, b, k], i) => `<div class="row"><span class="rl"><span class="th ic">${ICON[k]}</span><span><small class="mono">0${i + 1}</small>${a}</span></span><span>${b}</span></div>`).join('')}</div>
</section>

<section class="spin" id="oil"><div class="pin">
  <span class="label mono">Herbal Growth Oil · 30 ml</span>
  <div class="side l">${G.points.slice(0, 2).map((p, i) => `<div class="pt" data-i="${i}"><b>${p.n}</b><h4>${p.t}</h4><p>${p.d}</p></div>`).join('')}</div>
  <div class="stage"><div class="big">rosemary</div><div id="s3d" style="position:absolute;inset:0"></div></div>
  <div class="side r">${G.points.slice(2).map((p, i) => `<div class="pt" data-i="${i + 2}"><b>${p.n}</b><h4>${p.t}</h4><p>${p.d}</p></div>`).join('')}</div>
  <div class="bar"><i></i></div>
</div></section>

<section class="prods px" id="shop">
  <div class="ph rv"><h2>The range</h2><p>Three products, one short ritual. Drag a product to turn it.</p></div>
  <div class="pgrid">${G.products.map((p, i) => `<article class="pc rv" style="transition-delay:${i * 90}ms"><div class="num"><span>0${i + 1}</span><span>${p.size}</span></div><div class="v3" data-kind="${p.id}"></div><h3>${p.name}</h3><p>${p.d}</p><div class="bt"><span class="pr">${money(p.price)}</span><button class="btn ln" data-add="${p.id}">Add to bag</button></div></article>`).join('')}</div>
  <div class="setbar rv"><h4>The full ritual, all three <span id="setp"></span></h4><button class="btn" id="addset">Add the set ${arr}</button></div>
</section>

<section class="gal px"><h2 class="rv">Gallery</h2>
  <div class="gg">${G.gallery.map(([src, cap]) => `<figure class="gi${src.startsWith('r-') ? ' r' : ''}"><img src="img/${src}.webp" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join('')}</div>
</section>

<section class="faq px" id="faq"><h2 class="rv">Questions</h2>
  <div>${G.faq.map(([q, a], i) => `<div class="qa${i ? '' : ' open'}"><button>${q}<span class="pm"></span></button><div class="ab"><div><p>${a}</p></div></div></div>`).join('')}</div>
</section>

<footer class="px"><div class="fcta"><h2 class="rv">Start tonight.<br><span class="it">Four drops.</span></h2><div class="rv" style="display:grid;gap:14px;justify-items:end"><a class="mail" href="mailto:${G.contact.email}">${G.contact.email}</a><span style="color:var(--mute)">${G.contact.social}</span></div></div>
  <div style="overflow:hidden"><div class="mega" id="mega">${'GRAVEN'.split('').map((c, i) => `<span style="transition-delay:${i * 110}ms">${c}</span>`).join('')}</div></div>
  <div class="fbar"><span>© ${new Date().getFullYear()} GRAVEN</span><span>Privacy · Terms</span></div>
</footer>

<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Bag"><div class="dh"><h4>Bag</h4><button id="dx">Close</button></div><div class="items" id="items"></div><div class="df" id="df"></div></aside>
<div class="toast" id="toast"></div>`;

/* smooth scroll */
let lenis = null;
if (window.Lenis && !matchMedia('(prefers-reduced-motion:reduce)').matches && matchMedia('(pointer:fine)').matches) { lenis = new Lenis({ duration: 1.2 }); const f = t => { lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); $('#menu').classList.remove('open'); const h = a.getAttribute('href'), el = h === '#top' ? 0 : $(h); lenis ? lenis.scrollTo(el, { offset: h === '#oil' ? 0 : -60 }) : (el ? el.scrollIntoView({ behavior: 'smooth' }) : scrollTo({ top: 0, behavior: 'smooth' })); });

/* 3D */
const views = {};
const can3d = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
function fallback(el, kind) { el.innerHTML = `<img src="img/r-${kind}.webp" alt="" style="width:100%;height:100%;object-fit:contain">`; }
async function start3d() {
  const lite = matchMedia('(max-width:900px), (pointer:coarse)').matches;
  if (!can3d || !window.G3D || lite) { fallback($('#s3d'), 'oil'); $$('.v3').forEach(v => fallback(v, v.dataset.kind)); return; }
  await G3D.ready();
  views.spin = G3D.mount($('#s3d'), { kind: 'oil', yaw: 0, fit: 1.25, float: true });
  $$('.v3').forEach(v => {
    const m = G3D.mount(v, { kind: v.dataset.kind, yaw: -.35, fit: v.dataset.kind === 'balm' ? 1.6 : 1.3, mouse: false });
    let sx = null, y0 = 0;
    v.addEventListener('pointerdown', e => { sx = e.clientX; y0 = m.state.yaw; v.setPointerCapture(e.pointerId); v.style.cursor = 'grabbing'; });
    v.addEventListener('pointermove', e => { if (sx !== null) m.state.yaw = y0 + (e.clientX - sx) / 90; });
    const up = () => { sx = null; v.style.cursor = ''; }; v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up);
    v.addEventListener('mouseenter', () => { if (sx === null) m.state.spin = .9; }); v.addEventListener('mouseleave', () => { m.state.spin = 0; });
    v.style.touchAction = 'pan-y';
  });
}

/* loader */
document.documentElement.classList.add('loading');
const imgReady = new Promise(r => { const i = $('.hframe img'); i.complete ? r() : (i.onload = i.onerror = r); });
Promise.all([imgReady, new Promise(r => setTimeout(r, 1500))]).then(() => {
  $('#loader').classList.add('out'); document.documentElement.classList.remove('loading');
  setTimeout(() => $('.hero').classList.add('go'), 150); setTimeout(() => $('#loader').remove(), 1000);
});
start3d();

/* scroll scenes */
const hero = $('.hero'), nav = $('#nav'), spin = $('.spin'), pts = $$('.pt');
function onScroll() {
  const vh = innerHeight, y = scrollY;
  const hr = hero.getBoundingClientRect(), hp = Math.max(0, Math.min(1, -hr.top / (hr.height - vh)));
  hero.style.setProperty('--p', hp.toFixed(4));
  nav.classList.toggle('onhero', hr.bottom > 80 && hp < .35);
  nav.classList.toggle('solid', y > 30 && !(hr.bottom > 80 && hp < .35));
  const sr = spin.getBoundingClientRect(), sp = Math.max(0, Math.min(1, -sr.top / (sr.height - vh)));
  spin.style.setProperty('--sp', sp.toFixed(4));
  if (views.spin) { views.spin.state.target = -.6 + sp * Math.PI * 2; views.spin.state.tilt = Math.sin(sp * Math.PI) * .12; }
  const idx = Math.min(G.points.length - 1, Math.floor(sp * G.points.length * .999));
  pts.forEach(p => p.classList.toggle('on', +p.dataset.i === idx));
}
lenis ? lenis.on('scroll', onScroll) : 0; addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

/* reveals */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.rv,.row,.gi,.mega').forEach(el => io.observe(el));
$$('.row').forEach((r, i) => r.style.setProperty('transition-delay', (i % 5) * 70 + 'ms'));

/* bag */
const bag = {}; let sets = 0;
const fullSet = G.products.reduce((a, p) => a + p.price, 0);
$('#setp').innerHTML = `<s>${money(fullSet)}</s> ${money(fullSet * (1 - G.set.off))}`;
function totals() { let sub = 0, n = 0; for (const [id, q] of Object.entries(bag)) { sub += P(id).price * q; n += q; } const k = Math.min(sets, ...G.products.map(p => bag[p.id] || 0)); const disc = k * fullSet * G.set.off; return { sub, n, disc, tot: sub - disc }; }
function render() {
  const { sub, n, disc, tot } = totals();
  $('#bagn').textContent = n; const bb = $('#bagb'); bb.classList.add('bump'); setTimeout(() => bb.classList.remove('bump'), 300);
  $('#items').innerHTML = n ? Object.entries(bag).map(([id, q]) => `<div class="bi"><img src="img/r-${id}.webp" alt=""><div><h5>${P(id).name}</h5><small>${P(id).size}</small><div class="qty"><button data-q="${id}" data-d="-1" aria-label="Less">−</button>${q}<button data-q="${id}" data-d="1" aria-label="More">+</button></div></div><div class="r">${money(P(id).price * q)}<button data-rm="${id}">Remove</button></div></div>`).join('') : '<p class="empty">Your bag is empty.</p>';
  $('#df').innerHTML = n ? `<div class="l"><span>Subtotal</span><span>${money(sub)}</span></div>${disc ? `<div class="l d"><span>Set saving</span><span>−${money(disc)}</span></div>` : ''}<div class="l t"><span>Total</span><span>${money(tot)}</span></div><button class="btn" id="chk">Checkout ${arr}</button>` : '';
  const c = $('#chk'); c && (c.onclick = () => toast('Checkout is a demo in this template'));
}
const add = (id, q = 1) => { bag[id] = (bag[id] || 0) + q; if (bag[id] <= 0) delete bag[id]; };
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (a) { add(a.dataset.add); render(); toast(P(a.dataset.add).name + ' added'); }
  const q = e.target.closest('[data-q]'); if (q) { add(q.dataset.q, +q.dataset.d); render(); }
  const r = e.target.closest('[data-rm]'); if (r) { delete bag[r.dataset.rm]; render(); }
});
$('#addset').onclick = () => { G.products.forEach(p => add(p.id)); sets++; render(); openBag(); };
function openBag() { $('#drawer').classList.add('open'); $('#scrim').classList.add('on'); lenis && lenis.stop(); }
function closeBag() { $('#drawer').classList.remove('open'); $('#scrim').classList.remove('on'); lenis && lenis.start(); }
$('#bagb').onclick = openBag; $('#dx').onclick = closeBag; $('#scrim').onclick = closeBag;
addEventListener('keydown', e => { if (e.key === 'Escape') { closeBag(); $('#menu').classList.remove('open'); } });
$('#burger').onclick = () => $('#menu').classList.toggle('open');
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 1900); }
render();

/* herb hover preview */
const hl = $('.hl'), hov = $('#hov'), hovImg = $('img', hov);
if (matchMedia('(pointer:fine)').matches) {
  let hx = 0, hy = 0, cx = 0, cy = 0, on = false;
  $$('.hl .row').forEach(r => r.addEventListener('mouseenter', () => { hovImg.src = r.dataset.img; hov.classList.add('on'); on = true; }));
  hl.addEventListener('mouseleave', () => { hov.classList.remove('on'); on = false; });
  hl.addEventListener('mousemove', e => { const b = hl.getBoundingClientRect(); hx = e.clientX - b.left; hy = e.clientY - b.top; });
  (function mv() { cx += (hx - cx) * .14; cy += (hy - cy) * .14; hov.style.transform = `translate(${cx + 30}px,${cy - 150}px) rotate(${(hx - cx) * .04}deg)`; requestAnimationFrame(mv); })();
} else hov.remove();

/* FAQ */
$$('.qa button').forEach(b => b.onclick = () => { const q = b.parentElement, o = q.classList.contains('open'); $$('.qa').forEach(x => x.classList.remove('open')); if (!o) q.classList.add('open'); });

/* footer wordmark fit */
const mega = $('#mega');
function fit() { mega.style.setProperty('--mf', 20); const w = mega.parentElement.clientWidth; mega.style.setProperty('--mf', 20 * w / mega.scrollWidth * .995); }
fit(); addEventListener('resize', fit); document.fonts && document.fonts.ready.then(fit);
})();
