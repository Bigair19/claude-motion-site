(() => {
const D = window.LIMO, P = D.products;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const money = n => '$' + n.toFixed(2).replace(/\.00$/, '');
const img = i => `img/p-${i}.webp`;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('limo-' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('limo-' + k, JSON.stringify(v)); } catch (e) {} } };
const lemon = (c = '#FFD447', l = '#2F7D3A') => `<svg viewBox="0 0 120 100"><path d="M60 40c6-22 26-30 44-24-8 18-26 26-44 24z" fill="${l}"/><path d="M60 40c6-22 26-30 44-24" fill="none" stroke="#1d5a27" stroke-width="2"/><ellipse cx="56" cy="62" rx="44" ry="32" fill="${c}" stroke="#1F4FBF" stroke-width="3"/><path d="M8 62q-6 0-6-4 4-2 8-1M104 62q6 0 6 4-4 2-8 1" fill="${c}" stroke="#1F4FBF" stroke-width="3"/><ellipse cx="40" cy="50" rx="12" ry="6" fill="#fff" opacity=".55" transform="rotate(-20 40 50)"/></svg>`;
const slice = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#FFD447" stroke="#1F4FBF" stroke-width="3"/><circle cx="50" cy="50" r="38" fill="#FFF1B8"/>${[...Array(8)].map((_, k) => `<path d="M50 50 L${50 + 34 * Math.cos(k * Math.PI / 4 - .3)} ${50 + 34 * Math.sin(k * Math.PI / 4 - .3)} A34 34 0 0 1 ${50 + 34 * Math.cos(k * Math.PI / 4 + .3)} ${50 + 34 * Math.sin(k * Math.PI / 4 + .3)}Z" fill="#FFD447"/>`).join('')}<circle cx="50" cy="50" r="4" fill="#fff"/></svg>`;
const icons = [
  `<svg viewBox="0 0 64 64"><path d="M14 50 50 14" stroke="#1F4FBF" stroke-width="5" stroke-linecap="round"/><path d="M40 10c8 0 14 6 14 14l-8 2-8-8z" fill="#1F4FBF"/><ellipse cx="22" cy="44" rx="12" ry="9" fill="#FFF6E0" stroke="#1F4FBF" stroke-width="3"/></svg>`,
  `<svg viewBox="0 0 64 64"><path d="M10 44c10 8 34 8 44 0" stroke="#1F4FBF" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M18 38c4-14 24-14 28 0" fill="#FFF6E0" stroke="#1F4FBF" stroke-width="3"/><path d="M40 16q8 4 6 14" stroke="#E9532B" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
  `<svg viewBox="0 0 64 64"><path d="M12 28h40v18a10 10 0 0 1-10 10H22a10 10 0 0 1-10-10z" fill="#FFF6E0" stroke="#1F4FBF" stroke-width="3"/><path d="M6 30h6M52 30h6" stroke="#1F4FBF" stroke-width="4" stroke-linecap="round"/><path d="M24 20q-4-6 0-12M32 20q-4-6 0-12M40 20q-4-6 0-12" stroke="#E9532B" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  `<svg viewBox="0 0 64 64"><rect x="18" y="8" width="28" height="9" rx="3" fill="#1F4FBF"/><rect x="14" y="17" width="36" height="40" rx="9" fill="#FFF6E0" stroke="#1F4FBF" stroke-width="3"/><rect x="14" y="30" width="36" height="14" fill="#FFD447" stroke="#1F4FBF" stroke-width="3"/></svg>`
];
const cartIc = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="2"/></svg>';

$('#app').innerHTML = `
<header class="nav"><a href="#top" class="logo d" aria-label="Limonaia home">${lemon()}Limonaia</a>
<nav><a href="#shop">Shop</a><a href="#crate">Gift crate</a><a href="#grove">Our grove</a><a href="#recipes">Recipes</a></nav>
<button class="bagb" id="bagb" aria-label="Open bag">${cartIc}Bag<span id="bagn">0</span></button></header>

<section class="hero" id="top">
  <div class="lem mh" style="--s:90px;right:4%;top:74%;--dl:-4s" data-k=".7">${slice}</div>
  <div class="lem mh" style="--s:60px;right:44%;top:13%;--dl:-1s" data-k="-.6">${slice}</div>
  <div class="wrap hgrid">
    <div class="hcopy"><p class="eyebrow">Amalfi coast pantry · since the grove</p>
      <h1 class="htitle d">Sunshine,<em>jarred.</em></h1>
      <p class="hlead">Marmalades, curds, oils and preserves made from lemons picked on the cliffs above the sea.</p>
      <a class="btn" href="#shop">Shop the pantry <i>→</i></a></div>
    <div class="stage" id="stage">
      <div class="disc" id="disc"><div class="tl"></div></div>
      <svg class="ring" viewBox="0 0 300 300" aria-hidden="true"><defs><path id="cp" d="M150 150m-138 0a138 138 0 1 1 276 0a138 138 0 1 1-276 0"/></defs><text><textPath href="#cp">Picked on the cliffs · Cooked in copper · Jarred by hand ·</textPath></text></svg>
      <img class="jar" id="jar" src="${img(0)}" alt="">
      <div class="sticker"><span><b id="stp">$9</b>small batch</span></div>
    </div>
    <div class="hside"><div class="pcard"><p class="eyebrow" id="hk">01 / 08 · Jar</p><h3 class="d" id="hn"></h3><p id="hs"></p>
      <div class="prow"><b id="hp"></b><button class="btn y" id="hadd">Add <i>+</i></button></div></div>
      <div class="tr"><div class="thumbs" id="thumbs">${P.map((p, i) => `<button aria-label="${p.name}" data-i="${i}"><img src="${img(i)}" alt=""></button>`).join('')}</div>
      <div class="arrows"><button id="prev" aria-label="Previous product">←</button><button id="next" aria-label="Next product">→</button></div></div></div>
  </div>
</section>

<div class="marq"><div class="mtrack">${[0, 1].map(() => P.map(p => `<span>${p.name} <i>✺</i></span>`).join('')).join('')}</div><div class="tileband"></div></div>

<section class="shop" id="shop"><div class="wrap">
  <div class="sh"><div><p class="eyebrow">The pantry</p><h2 class="d">Eight jars of sun</h2></div>
    <div class="chips" id="chips"><button aria-pressed="true" data-f="all">All</button><button aria-pressed="false" data-f="jar">Jars</button><button aria-pressed="false" data-f="oil">Oils & syrup</button><button aria-pressed="false" data-f="preserve">Preserves</button></div></div>
  <div class="grid">${P.map((p, i) => `<article class="card" data-k="${p.kind}"><div class="arch" style="--t:${p.tag}"><img src="${img(i)}" alt="${p.name} ${p.kind === 'oil' ? 'bottle' : 'jar'}" loading="lazy"><span class="w">${p.w}</span></div>
    <h3 class="d">${p.name}</h3><p>${p.sub}</p><div class="prow"><b>${money(p.price)}</b><button class="add" data-add="${i}" aria-label="Add ${p.name}">+</button></div></article>`).join('')}</div>
</div></section>

<section class="crate" id="crate"><div class="wrap">
  <div class="sh"><div><p class="eyebrow">Gift crate</p><h2 class="d">Pack a crate of three</h2></div><p>Pick any three. We nest them in straw inside a wooden crate and take ${D.crate.off * 100}% off.</p></div>
  <div class="cgrid"><div class="box"><div class="slots" id="slots"></div></div>
    <div><p class="eyebrow">Tap to add</p><div class="picker" id="picker">${P.map((p, i) => `<button data-c="${i}" aria-label="Add ${p.name} to crate"><img src="${img(i)}" alt=""></button>`).join('')}</div>
      <div class="ctot"><div>Crate total<br><b id="ctot">$0</b><s id="cwas"></s></div><button class="btn y" id="cadd" disabled>Add crate to bag <i>+</i></button></div></div></div>
</div></section>

<section class="grove" id="grove"><div class="wrap">
  <div class="sh"><div><p class="eyebrow">From grove to jar</p><h2 class="d">Four steps, one week</h2></div><p>Every jar starts as a lemon on a terrace above the sea and reaches you about seven days later.</p></div>
  <div class="steps">${D.steps.map((s, k) => `<div class="step" style="transition-delay:${k * .12}s"><div class="n">${icons[k]}<b>${k + 1}</b></div><h3 class="d">${s.t}</h3><p>${s.d}</p></div>`).join('')}</div>
  <div class="vals"><div class="val"><h4>Whole fruit</h4><p>Peel, pith and juice all go in. Nothing is thrown out.</p></div><div class="val"><h4>Short list</h4><p>Fruit, sugar or salt, oil. No thickeners and no colouring.</p></div><div class="val"><h4>Glass & tin</h4><p>Jars, bottles and lids are all recyclable.</p></div></div>
</div></section>

<section class="recipes" id="recipes"><div class="wrap">
  <div class="sh"><div><p class="eyebrow">Cook with it</p><h2 class="d">Recipes from the pantry</h2></div><p>Short recipes that use one jar each. Tap a card for the method.</p></div>
  <div class="rgrid">${D.recipes.map((r, k) => `<button class="rc" data-r="${k}"><div class="pl"><div class="plate" style="--p:${r.plate}">${slice}</div><img src="${img(r.uses)}" alt=""></div><div class="bd"><div class="meta"><span>${r.time}</span><u>Uses ${P[r.uses].name}</u></div><h3 class="d">${r.t}</h3></div></button>`).join('')}</div>
</div></section>

<section class="reviews"><div class="wrap">
  <div class="sh"><div><p class="eyebrow">Kind words</p><h2 class="d">From the table</h2></div><div class="rnav arrows"><button id="rp" aria-label="Previous review">←</button><button id="rn" aria-label="Next review">→</button></div></div>
  <div class="rtrack" id="rtrack">${D.reviews.map(r => `<div class="rv"><div class="st">${'★'.repeat(r.s)}${'☆'.repeat(5 - r.s)}</div><p>“${r.t}”</p><small>${r.n} · ${r.c}</small></div>`).join('')}</div>
</div></section>

<section class="news"><div class="wrap"><h2 class="d">Letters from the grove</h2><p>One short letter a month: harvest news, new jars and a recipe.</p>
  <form class="nform" id="nform"><input type="email" required placeholder="you@email.com" aria-label="Email"><button class="btn">Join <i>→</i></button></form><p class="nok" id="nok"></p></div></section>

<footer><div class="wrap fgrid"><div><a class="logo d" href="#top" style="color:var(--y)">${lemon()}Limonaia</a><p style="margin-top:12px;font-weight:700;opacity:.8;max-width:280px">A small lemon pantry on the Amalfi coast.</p></div>
  <div><h5>Shop</h5><a href="#shop">Jars</a><a href="#shop">Oils</a><a href="#crate">Gift crate</a></div>
  <div><h5>About</h5><a href="#grove">Our grove</a><a href="#recipes">Recipes</a><a href="#top">Stockists</a></div>
  <div><h5>Help</h5><a href="#top">Shipping</a><a href="#top">Returns</a><a href="#top">hello@limonaia.example</a></div></div>
  <div class="big d">Limonaia</div><div class="tileband"></div><div class="wrap fine"><span>© Limonaia</span><span>Made with lemons from the coast</span></div></footer>

<div class="scrim" id="scrim"></div>
<aside class="drawer" aria-label="Bag"><div class="dh"><h3 class="d">Your bag</h3><button id="close" aria-label="Close bag">×</button></div><div class="items" id="items"></div>
<div class="df"><div class="tot"><span>Subtotal</span><span id="subt">$0</span></div><button class="btn">Checkout <i>→</i></button></div></aside>
<div class="modal" id="modal"><div class="mb" id="mb"></div></div>
<div class="toast" id="toast"></div>`;

/* hero switcher */
let cur = 0, swapT;
function show(i, instant) {
  cur = (i + P.length) % P.length; const p = P[cur], jar = $('#jar');
  $('#hk').textContent = `${String(cur + 1).padStart(2, '0')} / 08 · ${p.kind === 'oil' ? 'Bottle' : 'Jar'}`;
  $('#hn').textContent = p.name; $('#hs').textContent = p.note; $('#hp').textContent = money(p.price); $('#stp').textContent = money(p.price);
  $('#disc').style.setProperty('--glow', p.tag);
  $$('#thumbs button').forEach((b, k) => b.setAttribute('aria-pressed', k === cur));
  clearTimeout(swapT);
  const go = () => { jar.src = img(cur); jar.classList.toggle('tall', p.kind !== 'jar'); jar.alt = p.name; requestAnimationFrame(() => jar.classList.remove('out')); };
  if (instant) return go();
  jar.classList.add('out'); swapT = setTimeout(go, 280);
}
show(0, true);
$('#thumbs').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { show(+b.dataset.i); auto(); } });
$('#prev').onclick = () => { show(cur - 1); auto(); }; $('#next').onclick = () => { show(cur + 1); auto(); };
$('#hadd').onclick = () => add(cur);
let autoT; function auto() { clearInterval(autoT); autoT = setInterval(() => { if (!document.hidden) show(cur + 1); }, 5200); } auto();
P.forEach((_, i) => { const im = new Image(); im.src = img(i); });

/* parallax lemons */
const lems = $$('.lem'); let mx = 0, my = 0;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
(function loop() { const y = scrollY; if (y < innerHeight * 1.2) lems.forEach(l => { const k = +l.dataset.k; l.style.transform = `translate(${mx * 60 * k}px,${my * 40 * k + y * k * .25}px)`; }); requestAnimationFrame(loop); })();

/* filter */
$('#chips').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; $$('#chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); const f = b.dataset.f; $$('.card').forEach(c => c.classList.toggle('hide', f !== 'all' && c.dataset.k !== f)); });

/* bag */
let bag = store.get('bag', []);
const T = $('#toast'); let tt; function toast(m) { T.textContent = m; T.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => T.classList.remove('on'), 1800); }
function render() {
  $('#bagn').textContent = bag.reduce((a, b) => a + b.q, 0);
  $('#items').innerHTML = bag.length ? bag.map((c, k) => {
    if (c.crate) return `<div class="it"><div class="th" style="--t:#C88A4A"><img src="${img(c.crate[0])}" alt=""></div><div><b>Gift crate</b><small>${c.crate.map(i => P[i].name).join(', ')}</small></div><div class="qty"><button data-q="${k}" data-d="-1" aria-label="Less">−</button><span>${c.q}</span><button data-q="${k}" data-d="1" aria-label="More">+</button></div></div>`;
    const p = P[c.i]; return `<div class="it"><div class="th" style="--t:${p.tag}"><img src="${img(c.i)}" alt=""></div><div><b>${p.name}</b><small>${money(p.price)} · ${p.w}</small></div><div class="qty"><button data-q="${k}" data-d="-1" aria-label="Less">−</button><span>${c.q}</span><button data-q="${k}" data-d="1" aria-label="More">+</button></div></div>`;
  }).join('') : `<div class="empty"><p>Your bag is empty.<br>Pick a jar of sun.</p></div>`;
  $('#subt').textContent = money(bag.reduce((a, c) => a + (c.crate ? crateP(c.crate) : P[c.i].price) * c.q, 0)); store.set('bag', bag);
}
function bump() { const b = $('#bagb'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
function add(i) { const ex = bag.find(c => c.i === i && !c.crate); ex ? ex.q++ : bag.push({ i, q: 1 }); render(); bump(); toast(`${P[i].name} added`); }
document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) add(+b.dataset.add); });
$('#items').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; const c = bag[+b.dataset.q]; c.q += +b.dataset.d; if (c.q < 1) bag.splice(+b.dataset.q, 1); render(); });
const openB = v => document.body.classList.toggle('open', v);
$('#bagb').onclick = () => openB(true); $('#close').onclick = () => openB(false); $('#scrim').onclick = () => openB(false);
addEventListener('keydown', e => { if (e.key === 'Escape') { openB(false); $('#modal').classList.remove('on'); } });
render();

/* crate */
let crate = [];
const crateP = c => c.reduce((a, i) => a + P[i].price, 0) * (1 - D.crate.off);
function drawCrate() {
  $('#slots').innerHTML = [0, 1, 2].map(k => crate[k] != null ? `<div class="slot"><img src="${img(crate[k])}" alt="${P[crate[k]].name}"><button class="x" data-x="${k}" aria-label="Remove">×</button></div>` : `<div class="slot"><em>${k + 1}</em></div>`).join('');
  const full = crate.reduce((a, i) => a + P[i].price, 0);
  $('#ctot').textContent = money(crateP(crate)); $('#cwas').textContent = crate.length ? money(full) : '';
  $('#cadd').disabled = crate.length < D.crate.size;
}
$('#picker').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; if (crate.length >= 3) { toast('Crate is full, remove one first'); return; } crate.push(+b.dataset.c); drawCrate(); });
$('#slots').addEventListener('click', e => { const b = e.target.closest('[data-x]'); if (b) { crate.splice(+b.dataset.x, 1); drawCrate(); } });
$('#cadd').onclick = () => { bag.push({ crate: [...crate], q: 1 }); crate = []; drawCrate(); render(); bump(); toast('Gift crate added'); };
drawCrate();

/* steps reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 });
$$('.step').forEach(s => io.observe(s));

/* recipes */
$$('.rc').forEach(b => b.onclick = () => { const r = D.recipes[+b.dataset.r];
  $('#mb').innerHTML = `<button class="cx" aria-label="Close">×</button><p class="eyebrow">${r.time} · uses ${P[r.uses].name}</p><h3 class="d">${r.t}</h3><h5>You need</h5><ul>${r.ing.map(x => `<li>${x}</li>`).join('')}</ul><h5>Method</h5><ol>${r.how.map(x => `<li>${x}</li>`).join('')}</ol><div style="margin-top:20px"><button class="btn" data-add="${r.uses}">Add ${P[r.uses].name} <i>+</i></button></div>`;
  $('#modal').classList.add('on'); });
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal' || e.target.closest('.cx')) $('#modal').classList.remove('on'); });

/* reviews */
let ri = 0; const rt = $('#rtrack');
function rmove(d) { const cards = rt.children, max = cards.length - 1; ri = Math.max(0, Math.min(max, ri + d)); const off = cards[ri].offsetLeft - cards[0].offsetLeft; const lim = rt.scrollWidth - rt.parentElement.clientWidth; rt.style.transform = `translateX(${-Math.min(off, Math.max(0, lim))}px)`; }
$('#rp').onclick = () => rmove(-1); $('#rn').onclick = () => rmove(1);

/* newsletter */
$('#nform').addEventListener('submit', e => { e.preventDefault(); $('#nok').textContent = 'Grazie! Your first letter is on its way.'; e.target.reset(); });
})();
