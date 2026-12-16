(() => {
const D = window.UNA, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const money = n => '$' + (Math.round(n * 100) / 100).toFixed(2);
const cl = v => Math.min(1, Math.max(0, v));
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('una-' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('una-' + k, JSON.stringify(v)); } catch (e) {} } };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sub = D.price * (1 - D.subOff);

/* brand mark: one ring, one slice */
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
const check = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 8.5 3 3 6-7"/></svg>';
const _laurel = d => `<svg class="laurel${d ? ' r' : ''}" viewBox="0 0 40 80" fill="currentColor" aria-hidden="true">${Array.from({ length: 6 }, (_, i) => `<ellipse cx="${22 - i * 1.6}" cy="${10 + i * 11}" rx="4" ry="8" transform="rotate(${-40 + i * 6} ${22 - i * 1.6} ${10 + i * 11})"/><ellipse cx="${10 + i * .4}" cy="${16 + i * 11}" rx="3.4" ry="7" transform="rotate(${50 - i * 4} ${10 + i * .4} ${16 + i * 11})"/>`).join('')}</svg>`;
const ch = (k, t, p) => `<div class="ch rv"><span class="pill">${k}</span><h2>${t}</h2>${p ? `<p>${p}</p>` : ''}</div>`;

/* five big hero gummies: left %, top %, width (vw), rotation, depth, image */
const hg = [[7, 22, 10.5, -28, .8, 1], [86, 26, 11.5, 34, .6, 2], [4, 66, 12.5, 62, 1, 3], [83, 70, 9.5, -46, .9, 6], [71, 8, 6.5, 120, .4, 5]];
const bar = ['60-day guarantee', 'Free shipping over $40', 'Code HELLOUNA · 10% off your first jar', 'Vegan · gelatin-free', 'Every dose printed on the label'];
const statement = 'One gummy replaces the shelf of half-finished bottles. Nine actives, every dose printed, nothing hidden, and it tastes like sour lime.';
const formula = [['Vitamin C', '80 mg'], ['Vitamin D3', '25 µg'], ['B-complex (B6, B12, folate)', '—'], ['Zinc', '10 mg'], ['Magnesium', '50 mg'], ['Elderberry extract', '120 mg'], ['Ashwagandha root extract', '300 mg'], ['L-theanine', '100 mg'], ['Ginger root extract', '50 mg']];
const ini = n => n.split(' ').map(w => w[0]).join('');
const revCard = r => `<div class="rc glass"><div class="st">★★★★★</div><p>“${r.t}”</p><div class="who"><span class="av">${ini(r.n)}</span><div><b>${r.n}</b><small>${r.r}</small></div></div></div>`;

$('#app').innerHTML = `
<div class="bar"><div class="t">${[0, 1].map(() => bar.map(b => `<span>${b}</span>`).join('')).join('')}</div></div>
<header class="nav" id="nav">${logo}<nav><a href="#benefits">Benefits</a><a href="#weeks">Timeline</a><a href="#ingredients">Ingredients</a><a href="#faq">FAQ</a></nav><button class="bagb" id="bagb" aria-label="Open bag">Bag <span id="bagn">0</span></button></header>

<section class="hero" id="top"><div class="hpin" id="hpin">
  <div class="orb o1"></div><div class="orb o2"></div><div class="grid"></div>
  ${hg.map(([x, y, w, r, z, k], i) => `<img class="hg" src="img/g${k}.webp" alt="" style="--l:${x}%;--t:${y}%;--w:${w}vw;--r:${r}deg;--z:${z};--i:${i};--dx:${((x - 50) / 50).toFixed(2)}">`).join('')}
  <div class="hcopy" id="hcopy">
    <p class="chip"><i></i>One gummy · five daily goals</p>
    <h1>Your whole shelf,<br>in <em>one gummy.</em></h1>
    <p class="hsub">One citrus gummy each morning for energy, focus, sleep, immunity and digestion.</p>
    <div class="hbtns"><a class="btn" href="#buy">Get UNA <span class="pp">${money(sub)}</span></a><a class="btn gl" href="#benefits">How it works ${arrow}</a></div>
  </div>
  <div class="pod" id="pod"><div class="pglow"></div><img class="lid" id="lid" src="img/lid.webp" alt=""><img class="body" src="img/body.webp" alt="UNA Daily Gummies jar" fetchpriority="high"></div>
  <p class="cue"><i></i>Scroll to open</p>
</div></section>

<section class="say" id="say"><div class="fl f1" data-sp=".18"><img src="img/p-hand.webp" alt="" loading="lazy"></div><div class="fl f2" data-sp="-.12"><img src="img/l-1.webp" alt="" loading="lazy"></div><div class="fl f3" data-sp=".1"><img src="img/p-open.webp" alt="" loading="lazy"></div><div class="fl f4 gm" data-sp="-.22"><img src="img/g4.webp" alt=""></div><div class="fl f5 gm" data-sp=".26"><img src="img/g2.webp" alt=""></div>
  <div class="wrap"><span class="pill">Why one</span><p class="words" id="words">${statement.split(' ').map(w => `<span>${w}</span>`).join(' ')}</p><p class="sig">${mark} The UNA formula</p></div></section>

<section class="five" id="benefits"><div class="wrap">${ch('Benefits', 'One gummy, five ways it works for your day', 'Each gummy combines vitamins, minerals and botanicals chosen for five everyday goals.')}
  <div class="fgrid5">${D.benefits.map((b, i) => `<div class="bc glass rv" style="--d:${i * 70}ms"><div class="bt"><span class="ic">${ico(b.ic)}</span><span class="n">0${i + 1}</span></div><h3>${b.t}</h3><p>${b.d}</p></div>`).join('')}</div></div></section>

<section class="why"><div class="wrap">${ch('Why UNA', 'Built like a formula, not a chore', 'A short list of actives, clear doses and a jar that lasts a month.')}
  <div class="bento">
    <div class="bx bxa glass rv"><h3>Nine actives,<br>one dose</h3><ul>${formula.slice(0, 7).map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul><a class="lnk" href="#buy">Full formula ${arrow}</a></div>
    <div class="bx bxb rv" style="--d:80ms"><img src="img/p-open.webp" alt="Open UNA jar with gummies spilling out" loading="lazy"><span class="tag">Pectin, not gelatin</span><h3>Clean ingredients<br>you can read</h3></div>
    <div class="bx bxc glass rv" style="--d:160ms"><div class="cal" id="cal">${Array.from({ length: 30 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div><div class="cnum"><b id="cnum">0</b><span>days in<br>every jar</span></div></div>
    <div class="bx bxd glass rv"><img class="spin" id="spin" src="img/g1.webp" alt="" loading="lazy"><h3>Sour lime.<br>Zero gelatin.</h3><p>Sugar-coated citrus slices, made with fruit pectin.</p></div>
    <div class="bx bxe glass rv" style="--d:80ms"><h3>Pick how you buy</h3><div class="seg" id="seg"><button aria-pressed="true" data-o="sub">Subscribe</button><button aria-pressed="false" data-o="one">One-time</button></div><div class="sp"><b id="segp">${money(sub)}</b><span id="segt">per jar · ships every 30 days · save ${D.subOff * 100}%</span></div></div>
    <div class="bx bxf glass rv"><div><h3>What we left out</h3><p>Pectin from fruit, colour from fruit and vegetable extracts, and a short list you can actually read.</p></div><div class="nolist" id="nolist">${D.leftout.map(x => `<span>${x}</span>`).join('')}</div></div>
  </div></div></section>

<section class="weeks" id="weeks">
  <svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="lgf" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.009 0.012" numOctaves="2" seed="7" result="n"/><feGaussianBlur in="n" stdDeviation="2" result="nb"/><feDisplacementMap in="SourceGraphic" in2="nb" scale="38" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
  <div class="wbg"><i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i><img class="wgm k1" src="img/g3.webp" alt=""><img class="wgm k2" src="img/g5.webp" alt=""><img class="wgm k3" src="img/g6.webp" alt=""><img class="wgm k4" src="img/g1.webp" alt=""></div>
  <div class="wrap wlay">
    <div class="wl"><span class="pill">Timeline</span><h2>What happens after you start</h2><p>No overnight miracles. Just a small daily habit that is easy to keep.</p>
      <div class="rail" id="rail"><span class="rf" id="railf"></span>${D.weeks.map((w, i) => `<div class="rn" data-n="${i}"><b>${['01', '04', '08'][i]}</b><span>${w.w}</span></div>`).join('')}</div></div>
    <div class="wr">${D.weeks.map((w, i) => { const wk = [1, 4, 8][i]; return `<article class="lg wc" style="--i:${i}"><span class="glare"></span><div class="wtop"><span class="w">${w.w}</span><span class="ring"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18"/><circle class="rp" cx="22" cy="22" r="18" style="--k:${wk / 8}"/></svg><em>${wk}/8</em></span></div><span class="big">${String(wk).padStart(2, '0')}</span><h3>${w.t}</h3><p>${w.d}</p><div class="segs">${Array.from({ length: 8 }, (_, s) => `<i class="${s < wk ? 'on' : ''}"></i>`).join('')}</div><div class="wfoot"><span>Day ${String(wk === 1 ? 1 : wk * 7).padStart(2, '0')}</span><span>One gummy · with breakfast</span></div></article>`; }).join('')}</div>
  </div>
</section>

<section class="buy" id="buy"><div class="wrap bgrid">
  <div class="gal"><div class="gmain glass" id="gmain"><img class="ph" src="img/p-front.webp" alt="UNA jar"></div>
    <div class="thumbs" id="thumbs">${['p-front', 'p-open', 'p-hand', 'l-1'].map((s, i) => `<button class="glass" data-s="${s}" data-ph="1" aria-pressed="${!i}" aria-label="View image ${i + 1}"><img class="ph" src="img/${s}.webp" alt="" loading="lazy"></button>`).join('')}</div></div>
  <div class="info"><span class="pill">UNA Daily Gummies · 30 per jar</span><h2>One jar. The whole routine.</h2>
    <p class="lead">A vegan green citrus gummy with vitamins, minerals and botanicals in one dose. Take one with breakfast.</p>
    <div class="opts" id="opts">
      <button class="opt glass" data-o="sub" aria-pressed="true"><span class="dot"></span><div><b>Subscribe & save <span class="save">−${D.subOff * 100}%</span></b><small>Ships every 30 days · skip or cancel any time</small></div><span class="pr"><s>${money(D.price)}</s>${money(sub)}</span></button>
      <button class="opt glass" data-o="one" aria-pressed="false"><span class="dot"></span><div><b>One-time purchase</b><small>A single jar, no strings</small></div><span class="pr">${money(D.price)}</span></button>
    </div>
    <div class="qrow"><div class="qty glass"><button id="qm" aria-label="Less">−</button><span id="qn">1</span><button id="qp" aria-label="More">+</button></div><button class="btn wide" id="buyadd">Add to bag · <span id="bp"></span></button></div>
    <ul class="trustl">${['Vegan and gelatin-free', 'Third-party tested', '60-day guarantee'].map(t => `<li>${check}${t}</li>`).join('')}</ul>
    <div class="facts glass">
      <details open><summary>Full formula · per gummy</summary><table>${formula.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table></details>
      <details><summary>How to take</summary><p>One gummy a day, ideally with breakfast. Do not exceed the stated dose. Food supplements should not replace a varied diet.</p></details>
      <details><summary>Shipping & returns</summary><p>Ships in 1–2 working days. Not happy? Return your first jar within 60 days for a refund.</p></details>
    </div></div>
</div></section>

<section class="ingr" id="ingredients"><div class="wrap">${ch('Ingredients', 'What is inside every gummy', 'Every ingredient is listed with its dose. No proprietary blends, nothing hidden.')}
  <div class="igrid">${D.ingredients.map((x, i) => `<div class="ic2 glass rv" style="--d:${(i % 3) * 80}ms"><div class="itop"><span class="n">0${i + 1}</span><span class="dose">${x.dose}</span></div><div class="im">${x.img === 'sun' ? '<div class="sunico"></div>' : `<img src="img/${x.img}.webp" alt="${x.src}" loading="lazy">`}</div><small>${x.src}</small><h3>${x.n}</h3><p>${x.d}</p></div>`).join('')}</div>
</div></section>

<section class="revs" id="reviews"><div class="wrap">${ch('Reviews', 'What people say after a month', 'Kind words from people who swapped their shelf for one jar.')}</div>
  <div class="mq"><div class="mrow">${[0, 1].map(() => [...D.reviews, ...D.reviews].map(revCard).join('')).join('')}</div></div>
  <div class="mq rev"><div class="mrow">${[0, 1].map(() => [...D.reviews.slice(2), ...D.reviews, ...D.reviews.slice(0, 2)].map(revCard).join('')).join('')}</div></div></section>

<section class="faq" id="faq"><div class="wrap">${ch('FAQ', 'Good questions', 'Still unsure? Write to us any time.')}
  <div class="fql">${D.faq.map((f, i) => `<div class="fq glass rv${i ? '' : ' on'}" style="--d:${i * 60}ms"><button aria-expanded="${!i}">${f.q}<i></i></button><div class="a"><p>${f.a}</p></div></div>`).join('')}</div></div></section>

<section class="cta"><picture><source media="(max-width:760px)" srcset="img/hero-m.webp"><img class="cbg" src="img/hero-d.webp" alt="" loading="lazy"></picture>
  <div class="wrap"><div class="cpan glass rv"><span class="pill">Newsletter</span><h2>Try UNA</h2><p>Join the list for 10% off your first jar and the occasional sunny email.</p>
  <form class="nform" id="nform"><input type="email" required placeholder="Your email" aria-label="Email"><button class="btn">Sign up</button></form><p class="nok" id="nok"></p></div></div></section>

<footer><div class="fan" id="fan">${['p-hand', 'p-front', 'p-open'].map((s, i) => `<div class="fc" style="--i:${i - 1}"><img src="img/${s}.webp" alt="" loading="lazy"></div>`).join('')}</div>
  <div class="wrap ft"><div>${logo}<p>One daily citrus gummy. Vegan, gelatin-free and made in small batches.</p></div>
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
if (window.Lenis && !reduce) { lenis = new Lenis({ lerp: 0.085, smoothWheel: true }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href'); const el = id === '#top' ? null : $(id); if (id !== '#top' && !el) return; e.preventDefault(); lenis ? lenis.scrollTo(el || 0, { offset: -90 }) : (el ? el.scrollIntoView({ behavior: 'smooth' }) : scrollTo({ top: 0, behavior: 'smooth' })); });

/* scroll-driven motion */
const HERO = $('.hero'), HP = $('#hpin'), NAV = $('#nav'), WS = $('#weeks'), wcs = $$('.wc'), RF = $('#railf'), rns = $$('.rn');
const SAY = $('#say'), WORDS = $$('#words span'), FLS = $$('.fl'), SPIN = $('#spin'), FAN = $('#fan');
let mx = 0, my = 0, sx = 0, sy = 0;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
function loop() {
  sx += (mx - sx) * .06; sy += (my - sy) * .06;
  const y = scrollY, vh = innerHeight;
  if (y < HERO.offsetHeight + vh) { const p = cl(y / Math.max(1, HERO.offsetHeight - vh)); HP.style.setProperty('--p', p.toFixed(4)); HP.style.setProperty('--mx', sx.toFixed(4)); HP.style.setProperty('--my', sy.toFixed(4)); }
  NAV.classList.toggle('sc', y > 30);
  const sr = SAY.getBoundingClientRect();
  if (sr.top < vh && sr.bottom > 0) {
    const p = cl((vh * .85 - sr.top) / (sr.height * .75)), n = WORDS.length;
    WORDS.forEach((w, i) => w.style.setProperty('--f', cl(p * n * 1.1 - i).toFixed(3)));
    const c = sr.top + sr.height / 2 - vh / 2; FLS.forEach(f => f.style.setProperty('--py', (c * +f.dataset.sp).toFixed(1) + 'px'));
  }
  const r = SPIN.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) SPIN.style.setProperty('--sr', ((vh - r.top) * .25).toFixed(1) + 'deg');
  const wr = WS.getBoundingClientRect();
  if (wr.top < vh && wr.bottom > 0) {
    const p = cl((vh * .45 - wr.top) / (wr.height - vh * .8)); RF.style.setProperty('--p', p.toFixed(4));
    const a = p < .3 ? 0 : p < .66 ? 1 : 2; rns.forEach((n, i) => n.classList.toggle('on', i <= a));
    wcs.forEach((c, i) => { const nx = wcs[i + 1]; let s = 0; if (nx) { const r1 = c.getBoundingClientRect(), r2 = nx.getBoundingClientRect(); s = cl(1 - (r2.top - r1.top) / Math.max(1, r1.height)); } c.style.setProperty('--s', s.toFixed(3)); });
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
FAN.addEventListener('pointermove', e => { const r = FAN.getBoundingClientRect(); FAN.style.setProperty('--fx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); FAN.classList.add('on'); });
wcs.forEach(c => c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); c.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); }));
FAN.addEventListener('pointerleave', () => FAN.classList.remove('on'));

/* reveal + counter */
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target);
  if (e.target.classList.contains('bxc')) { const n = $('#cnum'); let t0 = 0; const tick = t => { t0 = t0 || t; const k = cl((t - t0) / 1400); n.textContent = Math.round(30 * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); } }), { threshold: .15 });
$$('.rv').forEach(el => io.observe(el)); io.observe($('#nolist'));

/* bento: buy-mode toggle */
$('#seg').addEventListener('click', e => { const b = e.target.closest('[data-o]'); if (!b) return; $$('#seg button').forEach(x => x.setAttribute('aria-pressed', x === b)); const s = b.dataset.o === 'sub';
  $('#segp').textContent = money(s ? sub : D.price); $('#segt').textContent = s ? `per jar · ships every 30 days · save ${D.subOff * 100}%` : 'per jar · a single jar, no strings'; });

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
