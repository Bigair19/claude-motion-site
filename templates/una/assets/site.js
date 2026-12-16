(() => {
const D = window.UNA, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const money = n => '$' + (Math.round(n * 100) / 100).toFixed(2);
const cl = v => Math.min(1, Math.max(0, v));
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('una-' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('una-' + k, JSON.stringify(v)); } catch (e) {} } };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sub = D.price * (1 - D.subOff);

/* brand mark: one ring, one slice: "one of everything" */
const mark = '<svg class="mk" viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="17" stroke="currentColor" stroke-width="2.4"/><path d="M20 20 L20 3 A17 17 0 0 1 34.7 11.5 Z" fill="currentColor"/><circle cx="20" cy="20" r="2.4" fill="currentColor"/></svg>';
const logo = `<a class="logo" href="#top" aria-label="UNA home">${mark}<span>UNA</span></a>`;
const I = {
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
  focus: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
  shield: '<path d="M12 3 5 6v6c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19 14 10"/>'
};
const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
const arrow = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
const head = (n, k, t, p) => `<div class="sh rv"><div><p class="eb"><span>${n}</span>${k}</p><h2>${t}</h2></div>${p ? `<p class="shp">${p}</p>` : ''}</div>`;

/* hero gummies: x,y (in % of stage height from centre), size, rotation, depth (-1 behind glass … 1 in front), image */
const gums = [[-46, -24, 15, -24, -.5, 1], [45, -30, 13, 32, -.4, 2], [-52, 24, 13, 64, .5, 3], [50, 28, 16, -40, .6, 4], [-98, -6, 11, 20, -.7, 5], [100, 6, 12, -60, -.6, 6], [-86, 48, 10, 110, .3, 2], [88, -54, 9, -130, .85, 1], [-150, -64, 13, 40, .9, 3], [152, -86, 15, -20, .9, 5], [-134, -112, 9, 150, -.85, 4], [130, -126, 10, 80, -.9, 6], [-176, 34, 14, -70, .7, 1], [176, 40, 12, 30, .6, 2], [-30, 52, 8, 12, -.9, 5], [26, -58, 7, -110, .9, 6]];
const calls = [['Vitamin C', '80 mg', -1, -18], ['Ashwagandha', '300 mg', -1, 20], ['Vitamin D3', '25 µg', 1, -24], ['L-theanine', '100 mg', 1, 16]];
const bar = ['60-day guarantee', 'Free shipping over $40', 'Code HELLOUNA · 10% off your first jar', 'Vegan · gelatin-free', 'Every dose printed on the label'];

$('#app').innerHTML = `
<div class="bar"><div class="t">${[0, 1].map(() => bar.map(b => `<span>${b}</span>`).join('')).join('')}</div></div>
<header class="nav" id="nav">${logo}<nav><a href="#benefits">Benefits</a><a href="#weeks">Timeline</a><a href="#ingredients">Ingredients</a><a href="#faq">FAQ</a></nav><button class="bagb" id="bagb" aria-label="Open bag">Bag <span id="bagn">0</span></button></header>

<section class="hero" id="top">
  <div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div><div class="grid"></div>
  <div class="hcopy">
    <p class="chip"><i></i>One gummy · five daily goals</p>
    <h1>Your whole shelf,<br>in <em>one gummy.</em></h1>
    <p class="hsub">One citrus gummy each morning for energy, focus, sleep, immunity and digestion.</p>
    <div class="hbtns"><a class="btn" href="#buy">Get UNA <span class="pp">${money(sub)}</span></a><a class="btn gl" href="#benefits">How it works ${arrow}</a></div>
  </div>
  <div class="stage" id="stage">
    <div class="halo"></div><div class="ring"></div>
    ${gums.map(([x, y, s, r, z, k]) => `<img class="gm${z > 0 ? ' fr' : ''}${Math.abs(z) >= .8 ? ' bl' : ''}${Math.abs(x) > 120 ? ' far' : ''}" src="img/g${k}.webp" alt="" style="--x:${x};--y:${y};--s:${s};--r:${r}deg;--z:${z}">`).join('')}
    <div class="jarw"><img class="jar" src="img/jar.webp" alt="UNA Daily Gummies jar" fetchpriority="high"></div>
    ${calls.map(([n, d, side, y]) => `<div class="call ${side < 0 ? 'l' : 'r'}" style="--y:${y}"><b>${n}</b><span>${d}</span></div>`).join('')}
  </div>
</section>

<section class="specs"><div class="wrap"><div class="sbar glass rv">${[['01', 'gummy a day'], ['09', 'active ingredients'], ['00', 'gelatin or fillers'], ['30', 'gummies per jar']].map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('')}</div></div></section>

<section class="five" id="benefits"><div class="wrap">${head('01', 'Benefits', 'One gummy, five ways it works for your day', 'Each gummy combines vitamins, minerals and botanicals chosen for five everyday goals.')}
  <div class="fgrid5">${D.benefits.map((b, i) => `<div class="bc glass rv" style="--d:${i * 70}ms"><div class="bt"><span class="ic">${ico(b.ic)}</span><span class="n">0${i + 1}</span></div><h3>${b.t}</h3><p>${b.d}</p></div>`).join('')}</div></div></section>

<section class="weeks" id="weeks"><div class="worb"></div><div class="wrap">${head('02', 'Timeline', 'What happens after you start', 'No overnight miracles. Just a small daily habit that is easy to keep.')}
  <div class="wline" id="wline"><i></i><b></b></div>
  <div class="wgrid">${D.weeks.map(w => `<div class="wc"><span class="w">${w.w}</span><h3>${w.t}</h3><p>${w.d}</p></div>`).join('')}</div>
</div></section>

<section class="buy" id="buy"><div class="wrap bgrid">
  <div class="gal"><div class="gmain glass" id="gmain"><img class="ph" src="img/p-front.webp" alt="UNA jar"></div>
    <div class="thumbs" id="thumbs">${['p-front', 'p-open', 'p-hand', 'l-1'].map((s, i) => `<button class="glass" data-s="${s}" data-ph="1" aria-pressed="${!i}" aria-label="View image ${i + 1}"><img class="ph" src="img/${s}.webp" alt="" loading="lazy"></button>`).join('')}</div></div>
  <div class="info"><p class="eb"><span>03</span>UNA Daily Gummies · 30 per jar</p><h2>One jar. The whole routine.</h2>
    <p class="lead">A vegan green citrus gummy with vitamins, minerals and botanicals in one dose. Take one with breakfast.</p>
    <div class="opts" id="opts">
      <button class="opt glass" data-o="sub" aria-pressed="true"><span class="dot"></span><div><b>Subscribe & save <span class="save">−${D.subOff * 100}%</span></b><small>Ships every 30 days · skip or cancel any time</small></div><span class="pr"><s>${money(D.price)}</s>${money(sub)}</span></button>
      <button class="opt glass" data-o="one" aria-pressed="false"><span class="dot"></span><div><b>One-time purchase</b><small>A single jar, no strings</small></div><span class="pr">${money(D.price)}</span></button>
    </div>
    <div class="qrow"><div class="qty glass"><button id="qm" aria-label="Less">−</button><span id="qn">1</span><button id="qp" aria-label="More">+</button></div><button class="btn wide" id="buyadd">Add to bag · <span id="bp"></span></button></div>
    <div class="trust">${['Vegan', 'Gelatin-free', 'Third-party tested', '60-day guarantee'].map(t => `<span>${t}</span>`).join('')}</div>
    <div class="facts glass">
      <details open><summary>Full formula · per gummy</summary><table>${[['Vitamin C', '80 mg'], ['Vitamin D3', '25 µg'], ['B-complex (B6, B12, folate)', '—'], ['Zinc', '10 mg'], ['Magnesium', '50 mg'], ['Elderberry extract', '120 mg'], ['Ashwagandha root extract', '300 mg'], ['L-theanine', '100 mg'], ['Ginger root extract', '50 mg']].map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table></details>
      <details><summary>How to take</summary><p>One gummy a day, ideally with breakfast. Do not exceed the stated dose. Food supplements should not replace a varied diet.</p></details>
      <details><summary>Shipping & returns</summary><p>Ships in 1–2 working days. Not happy? Return your first jar within 60 days for a refund.</p></details>
    </div></div>
</div></section>

<section class="ingr" id="ingredients"><div class="wrap">${head('04', 'Ingredients', 'What is inside every gummy', 'Every ingredient is listed with its dose. No proprietary blends, nothing hidden.')}
  <div class="igrid">${D.ingredients.map((x, i) => `<div class="ic2 glass rv" style="--d:${(i % 3) * 80}ms"><div class="itop"><span class="n">0${i + 1}</span><span class="dose">${x.dose}</span></div><div class="im">${x.img === 'sun' ? '<div class="sunico"></div>' : `<img src="img/${x.img}.webp" alt="${x.src}" loading="lazy">`}</div><small>${x.src}</small><h3>${x.n}</h3><p>${x.d}</p></div>`).join('')}</div>
</div></section>

<section class="left"><div class="wrap lgrid"><div class="rv"><p class="eb"><span>05</span>Nothing extra</p><h2>What we left out, on purpose</h2><p class="shp">Pectin from fruit instead of gelatin, colour from fruit and vegetable extracts, and a short ingredient list you can actually read.</p></div>
  <div class="nolist" id="nolist">${D.leftout.map(x => `<span class="glass">${x}</span>`).join('')}</div></div></section>

<section class="life"><div class="wrap lifew"><div class="ph"><img src="img/l-2.webp" alt="Man stretching on a sunny rooftop" loading="lazy"></div><div class="qcard glass rv"><p class="eb"><span>06</span>The morning habit</p><blockquote>One gummy. Thirty seconds. Then get on with your day.</blockquote><a class="btn" href="#buy">Start your routine ${arrow}</a></div></div></section>

<section class="revs" id="reviews"><div class="wrap">${head('07', 'Reviews', 'Loved on the counter', '')}
  <div class="rgrid">${D.reviews.map((r, i) => `<div class="rc glass rv" style="--d:${i * 70}ms"><div class="st">★★★★★</div><p>“${r.t}”</p><div class="who"><span class="av">${r.n.split(' ').map(w => w[0]).join('')}</span><div><b>${r.n}</b><small>${r.r}</small></div></div></div>`).join('')}</div></div></section>

<section class="faq" id="faq"><div class="wrap fgrid"><div class="rv"><p class="eb"><span>08</span>FAQ</p><h2>Good questions</h2><p class="shp">Still unsure? Write to us any time.</p></div>
  <div class="fql">${D.faq.map((f, i) => `<div class="fq glass${i ? '' : ' on'}"><button aria-expanded="${!i}">${f.q}<i></i></button><div class="a"><p>${f.a}</p></div></div>`).join('')}</div></div></section>

<section class="cta"><picture><source media="(max-width:760px)" srcset="img/hero-m.webp"><img class="cbg" src="img/hero-d.webp" alt="" loading="lazy"></picture>
  <div class="wrap"><div class="cpan glass rv"><p class="eb"><span>09</span>Newsletter</p><h2>Try UNA</h2><p>Join the list for 10% off your first jar and the occasional sunny email.</p>
  <form class="nform" id="nform"><input type="email" required placeholder="Your email" aria-label="Email"><button class="btn">Sign up</button></form><p class="nok" id="nok"></p></div></div></section>

<footer><div class="wrap ft"><div>${logo}<p>One daily citrus gummy. Vegan, gelatin-free and made in small batches.</p></div>
  <div><h5>Shop</h5><a href="#buy">UNA Daily</a><a href="#buy">Subscribe</a><a href="#top">Gift cards</a></div>
  <div><h5>Learn</h5><a href="#ingredients">Ingredients</a><a href="#weeks">Timeline</a><a href="#faq">FAQ</a></div>
  <div><h5>Help</h5><a href="#top">hello@una.example</a><a href="#top">Shipping</a><a href="#top">Returns</a></div></div>
  <div class="giant">UNA</div><div class="legal"><div class="wrap">Food supplement. Do not exceed the recommended daily dose. Food supplements should not replace a varied, balanced diet and a healthy lifestyle. Keep out of reach of children. © UNA</div></div></footer>

<div class="scrim" id="scrim"></div>
<aside class="drawer" aria-label="Bag"><div class="dh"><h3>Your bag</h3><button id="close" aria-label="Close bag">×</button></div><div class="items" id="items"></div>
<div class="df"><div class="tot"><span>Subtotal</span><span id="subt">$0.00</span></div><button class="btn wide">Checkout ${arrow}</button></div></aside>
<div class="toast" id="toast"></div>`;

requestAnimationFrame(() => setTimeout(() => document.body.classList.add('ready'), 60));

/* smooth scroll */
let lenis = null;
if (window.Lenis && !reduce) { lenis = new Lenis({ lerp: 0.09, smoothWheel: true }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href'); const el = id === '#top' ? document.body : $(id); if (!el) return; e.preventDefault(); lenis ? lenis.scrollTo(id === '#top' ? 0 : el, { offset: -90 }) : (id === '#top' ? scrollTo({ top: 0, behavior: 'smooth' }) : el.scrollIntoView({ behavior: 'smooth' })); });

/* hero motion: pointer parallax by depth, scroll spreads the gummies */
const ST = $('#stage'), HERO = $('.hero'), NAV = $('#nav'), WL = $('#wline'), WS = $('#weeks'), wcs = $$('.wc');
let mx = 0, my = 0, sx = 0, sy = 0;
new ResizeObserver(() => ST.style.setProperty('--u', (ST.clientHeight / 100).toFixed(2) + 'px')).observe(ST);
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
function loop() {
  sx += (mx - sx) * .06; sy += (my - sy) * .06;
  const y = scrollY, h = HERO.offsetHeight;
  if (y < h * 1.1) { const p = cl(y / h); ST.style.setProperty('--mx', sx.toFixed(4)); ST.style.setProperty('--my', sy.toFixed(4)); ST.style.setProperty('--sp', p.toFixed(4)); }
  NAV.classList.toggle('sc', y > 30);
  const wr = WS.getBoundingClientRect(); if (wr.top < innerHeight && wr.bottom > 0) { const p = cl((innerHeight * .7 - wr.top) / (wr.height * .7)); WL.style.setProperty('--p', `${p * 100}%`); const a = Math.min(2, Math.floor(p * 3)); wcs.forEach((w, i) => w.classList.toggle('on', i <= a)); }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.rv').forEach(el => io.observe(el)); io.observe($('#nolist'));

/* gallery + buy box */
$('#thumbs').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; $$('#thumbs button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const im = $('#gmain img'); im.style.opacity = 0; setTimeout(() => { im.src = `img/${b.dataset.s}.webp`; im.style.opacity = 1; }, 200); });
let opt = 'sub', qn = 1;
const unit = () => opt === 'sub' ? sub : D.price;
const upd = () => { $('#qn').textContent = qn; $('#bp').textContent = money(unit() * qn); };
$('#opts').addEventListener('click', e => { const b = e.target.closest('[data-o]'); if (!b) return; opt = b.dataset.o; $$('#opts .opt').forEach(x => x.setAttribute('aria-pressed', x === b)); upd(); });
$('#qm').onclick = () => { qn = Math.max(1, qn - 1); upd(); }; $('#qp').onclick = () => { qn = Math.min(9, qn + 1); upd(); }; upd();

/* bag */
let bag = store.get('bag', []);
const T = $('#toast'); let tt; const toast = m => { T.textContent = m; T.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => T.classList.remove('on'), 1800); };
function render() { $('#bagn').textContent = bag.reduce((a, c) => a + c.q, 0);
  $('#items').innerHTML = bag.length ? bag.map((c, k) => `<div class="it"><div class="th"><img src="img/p-front.webp" alt=""></div><div><b>UNA Daily Gummies</b><small>${c.o === 'sub' ? 'Subscribe & save · every 30 days' : 'One-time purchase'} · ${money(c.o === 'sub' ? sub : D.price)}</small></div><div class="qty2"><button data-q="${k}" data-d="-1" aria-label="Less">−</button><span>${c.q}</span><button data-q="${k}" data-d="1" aria-label="More">+</button></div></div>`).join('')
    : '<div class="empty">Your bag is empty.<br>One gummy is all it takes.</div>';
  $('#subt').textContent = money(bag.reduce((a, c) => a + (c.o === 'sub' ? sub : D.price) * c.q, 0)); store.set('bag', bag); }
const bump = () => { const b = $('#bagb'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };
$('#buyadd').onclick = () => { const ex = bag.find(c => c.o === opt); ex ? ex.q += qn : bag.push({ o: opt, q: qn }); render(); bump(); toast(`Added ${qn} × UNA to your bag`); };
$('#items').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; const c = bag[+b.dataset.q]; c.q += +b.dataset.d; if (c.q < 1) bag.splice(+b.dataset.q, 1); render(); });
const openB = v => { document.body.classList.toggle('open', v); if (lenis) v ? lenis.stop() : lenis.start(); };
$('#bagb').onclick = () => openB(true); $('#close').onclick = () => openB(false); $('#scrim').onclick = () => openB(false);
addEventListener('keydown', e => { if (e.key === 'Escape') openB(false); });
render();

/* faq + newsletter */
$$('.fq button').forEach(b => b.onclick = () => { const f = b.parentElement, on = !f.classList.contains('on'); $$('.fq').forEach(x => { x.classList.remove('on'); x.querySelector('button').setAttribute('aria-expanded', false); }); if (on) { f.classList.add('on'); b.setAttribute('aria-expanded', true); } });
$('#nform').addEventListener('submit', e => { e.preventDefault(); $('#nok').textContent = 'Welcome. Your 10% code is on its way.'; e.target.reset(); });
})();
