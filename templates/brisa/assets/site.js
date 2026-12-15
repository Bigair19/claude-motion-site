/* BRISA — all content comes from data.js; the live 3D cans come from hero3d.js */
(() => {
const D = window.BR, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, F = D.flavours, N = F.length, cur = D.currency;
const money = n => cur + n.toFixed(2);
const store = { get(k, d) { try { const v = localStorage.getItem('brisa_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('brisa_' + k, JSON.stringify(v)); } catch (e) {} } };
const arrow = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const cartIc = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="20" r="1.3" fill="currentColor"/><circle cx="17" cy="20" r="1.3" fill="currentColor"/></svg>';
const can = i => `img/can-${i}.webp`;
let active = 0;

document.getElementById('app').innerHTML = `
<header class="nav" id="nav"><a class="logo" href="#top">${D.brand}</a>
  <nav class="links" aria-label="Main"><a href="#lineup">Lineup</a><a href="#flip">Flavours</a><a href="#about">About</a><a href="#faq">FAQ</a></nav>
  <button class="cartb" id="cartb" aria-label="Open cart">${cartIc}<span id="cartn">0</span></button>
  <a class="btn" href="#lineup">Shop now <i>${arrow}</i></a></header>

<section class="hero" id="top">
  <div class="bg"><img src="img/waves.webp" alt="" fetchpriority="high"></div>
  <div class="rows" aria-hidden="true">
    <div class="row a">${Array(4).fill(`<span>${D.hero.rows[0]} <em>★</em></span>`).join('')}</div>
    <div class="row b">${Array(4).fill(`<span>${D.hero.rows[1]} <em>★</em></span>`).join('')}</div>
  </div>
  <img class="fbcan" id="fbcan" src="${can(0)}" alt="BRISA ${F[0].name} can">
  <div id="canhero" aria-label="3D can, drag to spin"></div>
  <span class="hint px">Drag the can to spin it</span>
  <div class="hb">
    <div><h1>${D.hero.title.join('<br>')}</h1><p>${D.hero.sub}</p><a class="btn w" href="#lineup">Shop the lineup <i>${arrow}</i></a></div>
    <div class="pick"><span class="px">Now pouring</span><b id="pname">${F[0].name}</b>
      <div class="dots" role="group" aria-label="Choose flavour">${F.map((f, i) => `<button style="--c:${f.c1}" data-f="${i}" aria-label="${f.name}"></button>`).join('')}</div></div>
  </div>
  <div class="stock"><div class="run">${Array(2).fill(D.stockists.map(s => `<span class="px">${s}</span>`).join('')).join('')}</div></div>
</section>

<section class="lineup" id="lineup"><div class="wrap">
  <div class="lhead"><div><span class="px">The lineup · ${N} flavours</span><h2 class="d rv">Pick your<br>eight.</h2></div><p class="rv">Every can is ${D.pack}, cold-filled and lightly salted. Build a box of 12 with any mix.</p></div>
  <div class="grid">${F.map((f, i) => `<article class="card rv" style="--k1:${f.c1};--k3:${f.c3};--kink:${f.ink}"><span class="no px">No. 0${i + 1}</span>
    <div class="stage"><img src="${can(i)}" alt="BRISA ${f.name} can" loading="lazy"></div>
    <div class="meta"><div><h3>${f.name}</h3><small>${money(f.price)} · ${D.pack}</small></div><button class="plus" data-add="${i}" aria-label="Add ${f.name}">+</button></div></article>`).join('')}</div>
</div></section>

<section class="flip" id="flip" style="--n:${N}">
  <div class="fpin" id="fpin"><div class="wrap fwrap">
    <div class="fl"><span class="px" id="fno">Flavour 01 / 0${N}</span><h2 class="d" id="fname">${F[0].name}</h2><p id="fnotes">${F[0].notes}</p>
      <div class="meter"><div><span class="px">Fizz</span><span id="mfizz"></span></div><div><span class="px">Sweet</span><span id="msweet"></span></div></div></div>
    <div id="canflip"><img class="fbflip" id="fbflip" src="${can(0)}" alt=""></div>
    <div class="fr"><span class="px">Per can</span><b id="fprice">${money(F[0].price)}</b><p class="pair" id="fpair">Pairs with: ${F[0].pair}</p><button class="btn" id="fadd">Add to cart <i>+</i></button></div>
  </div>
  <div class="fnav">${F.map((f, i) => `<button data-go="${i}" aria-label="${f.name}"></button>`).join('')}</div>
  <span class="fcount" id="fcount">01</span></div>
</section>

<section class="about" id="about"><div class="wrap agrid">
  <div><span class="px">${D.about.kicker}</span><h2 class="d rv">${D.about.title.join('<br>')}</h2><p class="rv">${D.about.text}</p>
    <div class="stats">${D.about.stats.map(s => `<div class="rv"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div></div>
  <div class="pic rv"><img class="c" src="img/coast.webp" alt="A turquoise cove under cliffs" loading="lazy"><img class="cn a" src="${can(4)}" alt="" loading="lazy"><img class="cn b" src="${can(0)}" alt="" loading="lazy"></div>
</div></section>

<section class="love" id="love"><div class="wrap"><span class="px">Wall of love</span><h2 class="d">Cold, crisp,<br><em>adored.</em></h2></div>
  ${['a', 'b'].map((k, j) => `<div class="marq ${k}">${Array(2).fill(D.reviews.slice(j * 4, j * 4 + 4).map(r => `<article class="rcard"><span class="st">★★★★★</span><p>“${r[2]}”</p><b>${r[0]}</b><small>${r[1]}</small></article>`).join('')).join('')}</div>`).join('')}
</section>

<section class="faq" id="faq"><div class="wrap fqgrid">
  <div><span class="px">Questions</span><h2 class="d">Before<br>you sip.</h2></div>
  <div>${D.faq.map((q, i) => `<div class="q"><button aria-expanded="false" aria-controls="qa${i}">${q[0]}<i>+</i></button><div class="a" id="qa${i}"><div><p>${q[1]}</p></div></div></div>`).join('')}</div>
</div></section>

<footer class="foot"><div class="wrap">
  <div class="ftop"><div><h3 class="d">Stay<br>bubbly.</h3><form class="news" onsubmit="return false"><label class="sr" for="em">Email</label><input id="em" type="email" placeholder="you@email.com"><button>Join</button></form></div>
    <div class="col"><span class="px">Shop</span><a href="#lineup">All flavours</a><a href="#flip">Flavour guide</a><a href="#faq">FAQ</a></div>
    <div class="col"><span class="px">Say hi</span><a href="mailto:${D.email}">${D.email}</a><a href="#">Instagram</a><a href="#">TikTok</a></div></div>
  <svg class="waves" viewBox="0 0 1200 60" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="4"><path d="M0 20 Q50 0 100 20 T200 20 T300 20 T400 20 T500 20 T600 20 T700 20 T800 20 T900 20 T1000 20 T1100 20 T1200 20"/><path d="M0 44 Q50 24 100 44 T200 44 T300 44 T400 44 T500 44 T600 44 T700 44 T800 44 T900 44 T1000 44 T1100 44 T1200 44"/></svg>
  <div class="mega" aria-hidden="true">${D.brand}</div>
  <div class="fbot"><span>© 2026 ${D.brand}</span><span class="px">Open · Sip · Breathe</span></div>
</div></footer>

<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Cart"><div class="dh"><h3 class="d">Your cart</h3><button id="close" aria-label="Close cart">×</button></div><div class="items" id="items"></div>
<div class="tot"><span>Subtotal</span><b id="subt">${cur}0.00</b></div><button class="btn" disabled style="opacity:.6;justify-content:space-between">Checkout <i>${arrow}</i></button></aside>
<div class="toast" id="toast"></div>`;

const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 1800); };
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.rv').forEach(el => io.observe(el));
const rs = document.documentElement.style;
function theme(i) { const f = F[i]; rs.setProperty('--c1', f.c1); rs.setProperty('--c3', f.c3); rs.setProperty('--fink', f.ink); }

/* nav colour over the photo */
const nav = $('#nav'); const navUp = () => nav.classList.toggle('solid', scrollY > innerHeight * .8); addEventListener('scroll', navUp, { passive: true }); navUp();

/* hero flavour picker */
function pick(i) { active = i; theme(i); $('#pname').textContent = F[i].name; $('#fbcan').src = can(i); $$('.dots button').forEach(b => b.classList.toggle('on', +b.dataset.f === i)); window.BRISA3D && BRISA3D.hero && BRISA3D.hero.set(i); }
$$('.dots button').forEach(b => b.addEventListener('click', () => pick(+b.dataset.f)));
pick(0);
// parallax on the photo
const bg = $('.bg img'); addEventListener('pointermove', e => { if (RM || scrollY > innerHeight) return; bg.style.translate = `${(e.clientX / innerWidth - .5) * -14}px ${(e.clientY / innerHeight - .5) * -10}px`; });

/* flavour flip — pinned, the can turns once per flavour and changes label while its back faces you */
const flip = $('#flip'); let fidx = -1;
const dots = (n, on) => Array.from({ length: n }, (_, k) => `<i class="${k < on ? 'on' : ''}"></i>`).join('');
function flipScroll() {
  const r = flip.getBoundingClientRect(), p = Math.min(.9999, Math.max(0, -r.top / (r.height - innerHeight))), s = p * N, i = Math.floor(s);
  if (window.BRISA3D && BRISA3D.flip) BRISA3D.flip.angle((s - .5) * Math.PI * 2 - .15);
  if (i !== fidx) { fidx = i; const f = F[i];
    if (r.top < innerHeight && r.bottom > 0) theme(i);
    $('#fpin').style.background = f.c1; $('#fno').textContent = `Flavour 0${i + 1} / 0${N}`; $('#fname').textContent = f.name; $('#fnotes').textContent = f.notes;
    $('#mfizz').innerHTML = dots(5, f.fizz); $('#msweet').innerHTML = dots(5, f.sweet); $('#fprice').textContent = money(f.price); $('#fpair').textContent = 'Pairs with: ' + f.pair;
    $('#fcount').textContent = '0' + (i + 1); $('#fbflip').src = can(i); $$('.fnav button').forEach((b, k) => b.classList.toggle('on', k === i));
    if (window.BRISA3D && BRISA3D.flip) BRISA3D.flip.set(i, false); }
}
$$('.fnav button').forEach(b => b.addEventListener('click', () => { const top = flip.getBoundingClientRect().top + scrollY; scrollTo({ top: top + (flip.offsetHeight - innerHeight) * (+b.dataset.go + .55) / N, behavior: RM ? 'auto' : 'smooth' }); }));
$('#fadd').addEventListener('click', () => add(fidx));
// keep site colours in step with whatever is on screen
function themeScroll() { const r = flip.getBoundingClientRect(); if (!(r.top < innerHeight * .5 && r.bottom > innerHeight * .5)) theme(active); }
let tk = false; addEventListener('scroll', () => { if (tk) return; tk = true; requestAnimationFrame(() => { tk = false; flipScroll(); themeScroll(); }); }, { passive: true });
addEventListener('brisa3d', () => { fidx = -1; flipScroll(); window.BRISA3D.hero && BRISA3D.hero.set(active, false); });
flipScroll();

/* cart */
let cart = store.get('cart', []);
function render() {
  $('#cartn').textContent = cart.reduce((a, b) => a + b.q, 0);
  $('#items').innerHTML = cart.length ? cart.map((c, k) => { const f = F[c.i]; return `<div class="it" style="--k3:${f.c3}"><div class="th"><img src="${can(c.i)}" alt=""></div><div><b>${f.name}</b><small>${money(f.price)} · ${D.pack}</small></div><div class="qty"><button data-q="${k}" data-d="-1" aria-label="Less">−</button><span>${c.q}</span><button data-q="${k}" data-d="1" aria-label="More">+</button></div></div>`; }).join('')
    : `<div class="empty"><p>Your cart is empty. Pick a flavour.</p></div>`;
  $('#subt').textContent = money(cart.reduce((a, c) => a + F[c.i].price * c.q, 0)); store.set('cart', cart);
}
function add(i) { const ex = cart.find(c => c.i === i); ex ? ex.q++ : cart.push({ i, q: 1 }); render(); const b = $('#cartb'); b.classList.add('bump'); setTimeout(() => b.classList.remove('bump'), 400); toast(`${F[i].name} added`); }
$$('[data-add]').forEach(b => b.addEventListener('click', () => add(+b.dataset.add)));
$('#items').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; const c = cart[+b.dataset.q]; c.q += +b.dataset.d; if (c.q < 1) cart.splice(+b.dataset.q, 1); render(); });
const open = o => document.body.classList.toggle('open', o);
$('#cartb').addEventListener('click', () => open(true)); $('#close').addEventListener('click', () => open(false)); $('#scrim').addEventListener('click', () => open(false));
addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
render();

/* faq */
$$('.q button').forEach(b => b.addEventListener('click', () => { const q = b.parentElement, on = !q.classList.contains('on'); q.classList.toggle('on', on); b.setAttribute('aria-expanded', on); }));
})();
