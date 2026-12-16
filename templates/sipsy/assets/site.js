(() => {
const D = window.SIPSY, F = D.flavours;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const money = n => '$' + (Math.round(n * 100) / 100).toFixed(2);
const bimg = i => `img/p-${i}.webp`, fimg = k => `img/fr-${k}.webp`;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('sipsy-' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('sipsy-' + k, JSON.stringify(v)); } catch (e) {} } };
const mqText = (a) => [0, 1].map(() => a.map(t => `<span>${t} ✶</span>`).join('')).join('');

$('#app').innerHTML = `
<header class="nav"><a class="logo" href="#top">SIPSY</a>
<nav><a href="#shop">Flavours</a><a href="#brew">How it works</a><a href="#kit">Tasting box</a><a href="#stores">Where to find</a><a href="#faq">FAQ</a></nav>
<button class="bagb" id="bagb" aria-label="Open bag">Bag <span id="bagn">0</span></button></header>

<section class="hero" id="top">
  <div class="word u" aria-hidden="true">${'SIPSY'.split('').map(c => `<span>${c}</span>`).join('')}</div>
  <div id="b3d" aria-label="SIPSY bottle, drag to spin" role="img"><img class="still" id="still" src="${bimg(0)}" alt=""></div>
  <div class="fr" id="fa" style="--w:clamp(120px,15vw,230px);left:33%;top:10%" data-k=".9"><img alt=""></div>
  <div class="fr" id="fb" style="--w:clamp(90px,11vw,170px);right:27%;bottom:26%;--t:7s;--dl:-2s" data-k="-.7"><img alt=""></div>
  <div class="fr" id="fc" style="--w:clamp(80px,9vw,140px);left:26%;bottom:24%;--t:8s;--dl:-4s" data-k=".5"><img alt=""></div>
  <div class="fr" id="fd" style="--w:clamp(70px,8vw,120px);right:31%;top:32%;--t:6.5s;--dl:-1s" data-k="-1"><img alt=""></div>
  <div class="hname"><span id="htag"></span><b class="u" id="hn"></b></div>
  <button class="price" id="pbtn" aria-label="Add to bag"><div>Only<b id="hp"></b>tap to add</div></button>
  <div class="hfoot"><div class="hl"><h1 class="u">Live kombucha that fizzes back.</h1><p>Small-batch, raw and brewed with real fruit.</p><button class="btn" id="hadd">Add to bag +</button></div>
    <div class="picks" id="picks">${F.map((f, i) => `<button data-i="${i}" style="--c:${f.bg}" aria-pressed="${!i}"><i></i>${f.name}</button>`).join('')}</div></div>
</section>
<div class="mqw" style="background:linear-gradient(var(--bg) 50%,var(--orange) 50%)"><div class="mq"><div class="mt">${mqText(['Raw', 'Live cultures', 'Lightly sparkling', 'Real fruit', 'Small batches', 'Brewed for 14 days'])}</div></div></div>

<section class="shop" id="shop"><div class="wrap">
  <div class="sh rv"><h2 class="u">Pick your fizz</h2><p>Six flavours, each brewed with real fruit, herbs and roots. All 330 ml bottles.</p></div>
  <div class="grid">${F.map((f, i) => `<article class="card box rv"><div class="cimg" style="--c:${f.bg}"><span class="tag">${f.tag}</span><img class="f1" src="${fimg(f.fruit[0])}" alt="" loading="lazy"><img class="f2" src="${fimg(f.fruit[1])}" alt="" loading="lazy"><img class="bt" src="${bimg(i)}" alt="${f.name} bottle" loading="lazy"></div>
    <div class="cb"><h3 class="u">${f.name}</h3><p>${f.sub}</p><div class="row"><b>${money(f.price)}</b><button class="add" data-add="${i}">Add +</button></div></div></article>`).join('')}</div>
</div></section>

<section class="state"><div class="wrap"><p class="rv">SIPSY is <span class="pill">raw kombucha</span> brewed from tea <img src="${fimg('mint')}" alt="" style="--r:-12deg">, fruit <img src="${fimg('strawberry')}" alt="" style="--r:10deg"> and a living culture. Old-school ferment <img src="${fimg('ginger')}" alt="" style="--r:-6deg">, loud new flavours <img src="${fimg('orange')}" alt="" style="--r:14deg">.</p></div></section>

<section class="brew" id="brew"><div class="bstick"><div class="bubbles">${Array.from({ length: 18 }, (_, i) => `<i style="left:${(i * 37) % 100}%;--s:${10 + (i * 7) % 30}px;--t:${7 + i % 6}s;--d:-${i * 0.7}s;--x:${(i % 2 ? 1 : -1) * 30}px"></i>`).join('')}</div>
  <div class="wrap bhead"><h2 class="u">From tea to fizz</h2><div class="meter u" id="meter">Day 1</div></div>
  <div class="btrack" id="btrack">${D.brew.map(b => `<div class="bc box"><div class="im"><img src="img/${b.img}.webp" alt="${b.t}" loading="lazy"></div><div class="t"><span class="tag">${b.d}</span><h3 class="u">${b.t}</h3><p>${b.p}</p></div></div>`).join('')}</div></div></section>

<section class="ingr" id="ingredients"><div class="wrap igrid">
  <div><div class="sh rv" style="margin-bottom:28px"><h2 class="u">Only what it needs</h2></div>
    <div class="stickers">${D.ingredients.map((x, i) => `<span style="--r:${[-4, 3, -2, 5, -3, 2][i]}deg">${x}</span>`).join('')}</div>
    <div class="note box rv" style="margin-top:34px"><h3 class="u">About the sugar</h3><p>Sugar goes in to feed the culture, and the culture eats most of it during brewing. What's left is a light sweetness from the fruit.</p></div></div>
  <div class="ipile rv">${[['lemon', '46%', '4%', '6%', '-20px', '-10px', '-15deg'], ['blackberry', '30%', '52%', '2%', '20px', '-20px', '12deg'], ['watermelon', '44%', '40%', '48%', '18px', '16px', '8deg'], ['mint', '28%', '6%', '58%', '-14px', '14px', '-20deg'], ['peach', '30%', '70%', '30%', '16px', '-6px', '14deg']].map(([k, w, l, t, dx, dy, dr]) => `<img src="${fimg(k)}" alt="" style="--w:${w};left:${l};top:${t};--dx:${dx};--dy:${dy};--dr:${dr}" loading="lazy">`).join('')}</div>
</div></section>

<section class="kit" id="kit"><div class="wrap kgrid">
  <div><h2 class="u">Build a tasting box</h2><p>Pick any six bottles, mix or match. We pack them in a crate and take ${D.kit.off * 100}% off.</p>
    <div class="kpick" id="kpick">${F.map((f, i) => `<button data-k="${i}" style="--c:${f.bg}" aria-label="Add ${f.name} to box"><img src="${bimg(i)}" alt=""></button>`).join('')}</div>
    <div class="ktot"><div>Box total<br><b id="ktot">$0.00</b><s id="kwas"></s></div><button class="btn" id="kadd" disabled>Add box to bag →</button></div></div>
  <div class="crate box"><div class="slots" id="slots"></div></div>
</div></section>

<div class="mqw" style="background:linear-gradient(var(--cream) 50%,var(--ink) 50%)"><div class="mq b"><div class="mt">${mqText(['Order now', '10% off your next order', 'Free cold packs', 'Ships in 2 days'])}</div></div></div>
<section class="life"><img src="img/l-1.webp" alt="Friends toasting with bottles on a sunny rooftop" id="lifeimg" loading="lazy"><div class="cap u">Cheers to that</div></section>

<section class="revs" id="reviews"><div class="wrap"><div class="sh rv"><h2 class="u">What people say</h2></div>
  <div class="rgrid">${D.reviews.map((r, i) => `<div class="rc box rv" style="--c:${r.c};--r:${[-2, 1.5, -1, 2, -1.5][i]}deg"><div class="st">★★★★★</div><h4 class="u">${r.t.split('.')[0]}.</h4><p>${r.t.split('.').slice(1).join('.').trim() || '&nbsp;'}</p><small>${r.n} · ${r.r}</small></div>`).join('')}</div></div></section>

<section class="stores" id="stores"><div class="wrap">
  <div class="sh rv"><h2 class="u">Where to find us</h2><p>Selected organic shops, cafés and grocers. More cities soon.</p></div>
  <div class="tabs" id="tabs">${D.stores.map((s, i) => `<button data-s="${i}" aria-pressed="${!i}">${s.city}</button>`).join('')}</div>
  <div class="slist" id="slist"></div>
  <div class="order box"><h3 class="u">Or get it delivered, cold.</h3><a class="btn w" href="#shop">Order online →</a></div>
</div></section>

<section class="faq" id="faq"><div class="wrap fgrid"><div class="sh rv"><h2 class="u">You ask, we answer</h2></div>
  <div>${D.faq.map((f, i) => `<div class="fq box${i ? '' : ' on'}"><button aria-expanded="${!i}">${f.q}<i>+</i></button><div class="a"><p>${f.a}</p></div></div>`).join('')}</div></div></section>

<section class="sign"><div class="fr" style="--w:clamp(100px,12vw,180px);left:6%;top:16%" ><img src="${fimg('orange')}" alt=""></div><div class="fr" style="--w:clamp(90px,10vw,150px);right:7%;bottom:14%;--dl:-3s"><img src="${fimg('strawberry')}" alt=""></div>
  <div class="wrap"><h2 class="u">Try SIPSY</h2><p>Sign up and get 10% off your next order.</p>
  <form class="nform" id="nform"><input type="email" required placeholder="Your email" aria-label="Email"><button class="btn">Sign up</button></form><p class="nok" id="nok"></p></div></section>

<footer><div class="wrap ft"><div><a class="logo" href="#top">SIPSY</a><p style="margin-top:12px;opacity:.75;max-width:280px">Raw, small-batch kombucha brewed with real fruit.</p></div>
  <div><h5>Shop</h5><a href="#shop">Flavours</a><a href="#kit">Tasting box</a><a href="#stores">Stockists</a></div>
  <div><h5>About</h5><a href="#brew">How it works</a><a href="#reviews">Reviews</a><a href="#faq">FAQ</a></div>
  <div><h5>Follow</h5><a href="#top">Instagram</a><a href="#top">TikTok</a><a href="#top">hello@sipsy.example</a></div></div>
  <div class="giant u">SIPSY</div><div class="wrap fine"><span>© SIPSY</span><span>Terms · Privacy</span></div></footer>

<div class="scrim" id="scrim"></div>
<aside class="drawer box" aria-label="Bag"><div class="dh"><h3 class="u">Your bag</h3><button id="close" aria-label="Close bag">×</button></div><div class="items" id="items"></div>
<div class="df"><div class="tot"><span>Subtotal</span><span id="subt">$0.00</span></div><button class="btn">Checkout →</button></div></aside>
<div class="toast" id="toast"></div>`;

requestAnimationFrame(() => setTimeout(() => document.body.classList.add('ready'), 60));

/* hero flavour switch */
let cur = 0; const frs = ['#fa', '#fb', '#fc', '#fd'].map(s => $(s));
function setFlavour(i, anim = true) {
  cur = i; const f = F[i];
  $('.hero').style.setProperty('--bg', f.bg); document.documentElement.style.setProperty('--bg', f.bg);
  $('#hn').textContent = f.name; $('#htag').textContent = f.sub; $('#hp').textContent = money(f.price);
  $('#still').src = bimg(i);
  const kinds = [f.fruit[0], f.fruit[1], f.fruit[0], f.fruit[1]];
  frs.forEach((el, k) => { const im = el.querySelector('img'); im.src = fimg(kinds[k]); if (anim) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); } });
  $$('#picks button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  if (anim && window.SIPSY3D) window.SIPSY3D.set(i);
}
setFlavour(0, false);
$('#picks').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) setFlavour(+b.dataset.i); });
$('#hadd').onclick = () => add(cur); $('#pbtn').onclick = () => add(cur);

/* loop: hero parallax, brew track, lifestyle parallax */
let mx = 0, my = 0; addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
const BR = $('#brew'), BT = $('#btrack'), meter = $('#meter'), life = $('#lifeimg');
function loop() { const y = scrollY;
  if (y < innerHeight * 1.2) frs.forEach(el => { const k = +el.dataset.k; el.style.transform = `translate(${mx * 50 * k}px,${my * 40 * k - y * .35 * k}px)`; });
  const r = BR.getBoundingClientRect(), tot = BR.offsetHeight - innerHeight;
  if (r.top < innerHeight && r.bottom > 0) { const p = Math.min(1, Math.max(0, -r.top / tot)), max = BT.scrollWidth - innerWidth + Math.max(innerWidth * .04, (innerWidth - 1260) / 2) * 2;
    BT.style.transform = `translateX(${-p * Math.max(0, max)}px)`; meter.textContent = 'Day ' + Math.max(1, Math.round(1 + p * 13)); }
  const lr = life.parentElement.getBoundingClientRect(); if (lr.top < innerHeight && lr.bottom > 0) life.style.transform = `translateY(${(lr.top / innerHeight) * -12}%)`;
  requestAnimationFrame(loop); }
requestAnimationFrame(loop);

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.rv').forEach(el => io.observe(el));

/* bag */
let bag = store.get('bag', []);
const T = $('#toast'); let tt; const toast = m => { T.textContent = m; T.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => T.classList.remove('on'), 1800); };
const kitPrice = k => k.reduce((a, i) => a + F[i].price, 0) * (1 - D.kit.off);
function render() {
  $('#bagn').textContent = bag.reduce((a, c) => a + c.q, 0);
  $('#items').innerHTML = bag.length ? bag.map((c, k) => { const i0 = c.kit ? c.kit[0] : c.i;
    return `<div class="it"><div class="th" style="--c:${F[i0].bg}"><img src="${bimg(i0)}" alt=""></div><div><b>${c.kit ? 'Tasting box' : F[c.i].name}</b><small>${c.kit ? c.kit.map(i => F[i].name).join(', ') : money(F[c.i].price) + ' · 330 ml'}</small></div><div class="qty"><button data-q="${k}" data-d="-1" aria-label="Less">−</button><span>${c.q}</span><button data-q="${k}" data-d="1" aria-label="More">+</button></div></div>`; }).join('')
    : '<div class="empty">Your bag is flat.<br>Add some fizz.</div>';
  $('#subt').textContent = money(bag.reduce((a, c) => a + (c.kit ? kitPrice(c.kit) : F[c.i].price) * c.q, 0)); store.set('bag', bag); }
const bump = () => { const b = $('#bagb'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };
function add(i) { const ex = bag.find(c => c.i === i && !c.kit); ex ? ex.q++ : bag.push({ i, q: 1 }); render(); bump(); toast(`${F[i].name} added`); }
document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) add(+b.dataset.add); });
$('#items').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; const c = bag[+b.dataset.q]; c.q += +b.dataset.d; if (c.q < 1) bag.splice(+b.dataset.q, 1); render(); });
const openB = v => document.body.classList.toggle('open', v);
$('#bagb').onclick = () => openB(true); $('#close').onclick = () => openB(false); $('#scrim').onclick = () => openB(false);
addEventListener('keydown', e => { if (e.key === 'Escape') openB(false); });
render();

/* tasting box */
let kit = [];
function drawKit() { $('#slots').innerHTML = Array.from({ length: D.kit.size }, (_, k) => kit[k] != null ? `<div class="slot"><img src="${bimg(kit[k])}" alt="${F[kit[k]].name}"><button class="x" data-x="${k}" aria-label="Remove">×</button></div>` : `<div class="slot"><em>${k + 1}</em></div>`).join('');
  $('#ktot').textContent = money(kitPrice(kit)); $('#kwas').textContent = kit.length ? money(kit.reduce((a, i) => a + F[i].price, 0)) : ''; $('#kadd').disabled = kit.length < D.kit.size; }
$('#kpick').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; if (kit.length >= D.kit.size) return toast('Box is full'); kit.push(+b.dataset.k); drawKit(); });
$('#slots').addEventListener('click', e => { const b = e.target.closest('[data-x]'); if (b) { kit.splice(+b.dataset.x, 1); drawKit(); } });
$('#kadd').onclick = () => { bag.push({ kit: [...kit], q: 1 }); kit = []; drawKit(); render(); bump(); toast('Tasting box added'); };
drawKit();

/* stores */
function showStores(i) { $$('#tabs button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); $('#slist').innerHTML = D.stores[i].list.map(s => `<div class="box">${s}</div>`).join(''); }
$('#tabs').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) showStores(+b.dataset.s); }); showStores(0);

/* faq */
$$('.fq button').forEach(b => b.onclick = () => { const f = b.parentElement, on = !f.classList.contains('on'); $$('.fq').forEach(x => { x.classList.remove('on'); x.querySelector('button').setAttribute('aria-expanded', false); }); if (on) { f.classList.add('on'); b.setAttribute('aria-expanded', true); } });

/* newsletter */
$('#nform').addEventListener('submit', e => { e.preventDefault(); $('#nok').textContent = 'You’re in! Check your inbox for 10% off.'; e.target.reset(); });
})();
