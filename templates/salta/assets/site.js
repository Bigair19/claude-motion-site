/* Salta — all content comes from data.js */
(() => {
const D = window.SA, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const F = D.flavours, N = F.length, cur = D.currency;
const money = n => cur + (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0);
const store = { get(k, d) { try { const v = localStorage.getItem('salta_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('salta_' + k, JSON.stringify(v)); } catch (e) {} } };
const arrow = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const bagIc = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 8h14l-1 12H6L5 8Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="1.6"/></svg>';
let active = Math.max(0, F.findIndex(f => f.id === store.get('flavour', 'yuzu')));

/* ---------- markup ---------- */
document.getElementById('app').innerHTML = `
<header class="nav"><div class="navin">
  <a class="logo" href="#top">${D.brand}</a>
  <nav class="links" aria-label="Main"><a href="#shop">Shop</a><a href="#inside">Ingredients</a><a href="#plan">Subscriptions</a><a href="#reviews">Reviews</a></nav>
  <div class="dots" role="group" aria-label="Flavour">${F.map((f, i) => `<button style="--c:${f.accent}" data-f="${i}" aria-label="${f.name}"></button>`).join('')}</div>
  <button class="bagb" id="bagb" aria-label="Open bag">${bagIc}<span id="bagn">0</span></button>
  <a class="btn navcta" href="#plan">Start a month <i>${arrow}</i></a>
</div></header>

<section class="hero tint" id="top">
  <div class="bigword serif" aria-hidden="true"><span id="word">${F[active].word}</span></div>
  <div class="stage" id="stage" aria-roledescription="carousel" aria-label="Flavours">
    ${F.map((f, i) => `<div class="pshadow" data-i="${i}" aria-hidden="true"><img src="${f.img}" alt="" draggable="false"></div><div class="pouch" data-i="${i}"><img src="img/pc-${f.id}.webp" alt="Salta ${f.name} pouch" draggable="false"></div>`).join('')}
    <div class="fruit f1" id="fr1"><img src="${F[active].fruit}" alt=""></div>
    <div class="fruit f2" id="fr2"><img src="${F[active].fruit}" alt=""></div>
  </div>
  <div class="hint"><button id="prev" aria-label="Previous flavour">←</button>Drag or tap a pouch<button id="next" aria-label="Next flavour">→</button></div>
  <div class="hleft">
    <h1 class="serif">${D.hero.title[0]}<br>${D.hero.title[1]} <em>${D.hero.title[2]}</em></h1>
    <p>${D.hero.sub}</p>
    <div class="stars"><span class="faces"><i style="background-image:url(img/life-kitchen.webp);background-position:55% 18%;background-size:420%"></i><i style="background-image:url(img/life-gym.webp);background-position:45% 12%;background-size:420%"></i><i style="background-image:url(img/life-beach.webp);background-position:50% 30%;background-size:300%"></i></span>★★★★★ <span>${D.hero.rating}</span></div>
  </div>
  <div class="hright">
    <div class="pills" role="group" aria-label="Choose flavour">${F.map((f, i) => `<button style="--c:${f.accent}" data-f="${i}"><i></i>${f.short}</button>`).join('')}</div>
    <div class="fname"><b id="fn">${F[active].name}</b><em id="fnotes">${F[active].notes}</em></div>
    <p class="meta">${D.pack} · ${money(D.perDay)} a day</p>
    <a class="btn full" href="#plan" id="hcta"><span>Start ${F[active].short} · ${money(F[active].price)} a month</span><i>${arrow}</i></a>
    <p class="small">Free EU shipping. Skip, pause or cancel in two clicks.</p>
  </div>
</section>

<div class="facts tint" aria-hidden="true"><div class="run">${Array(2).fill(D.facts.map(t => `<span>${t}</span>`).join('')).join('')}</div></div>

<section class="inside" id="inside">
  <div class="ipin">
    <div class="disc tint"></div>
    <div class="glass"><img src="${D.inside.img}" alt="A Salta stick dissolving in a glass of water" loading="lazy"></div>
    ${D.inside.chips.map((c, i) => `<div class="chip" data-i="${i}"><img src="${c[2]}" alt="" loading="lazy"><b>${c[0]}</b><small>${c[1]}</small></div>`).join('')}
    <div class="ititle"><h2 class="serif">${D.inside.title[0]}<br><em>${D.inside.title[1]}</em></h2><p>${D.inside.kicker}</p></div>
    <div class="isteps">${D.inside.steps.map((s, i) => `<button data-s="${i}"><em>${s[0]}</em>${s[1]}</button>`).join('')}</div>
    <div class="itext" id="itext"><h3 class="serif">${D.inside.steps[0][2]} <em>${D.inside.steps[0][3]}</em></h3><p>${D.inside.steps[0][4]}</p></div>
  </div>
</section>

<section class="mani"><div class="wrap">
  <p id="mani">${D.manifesto.split(' ').map((w, i) => `<span>${w}</span>${i === 9 ? ` <img src="img/i-yuzu.webp" alt="">` : ''}${i === 14 ? ` <img src="img/i-watermelon.webp" alt="">` : ''}${i === 18 ? ` <img src="img/i-bloodorange.webp" alt="">` : ''}`).join(' ')}</p>
  <div class="sig"><i class="tint">S</i>From the Salta kitchen, Lisbon</div>
</div></section>

<section class="day" id="day">
  <div class="dpin">
    <div class="wrap dhead"><div><span class="kick">${D.day.kicker}</span><h2 class="serif">${D.day.title[0]}<br><em>${D.day.title[1]}</em></h2></div>
      <div class="count"><span id="dc">01</span><small>of 30</small></div></div>
    <div class="strip" id="strip">
      ${D.day.cards.map(c => `<div class="dcard"><figure><img src="${c[3]}" alt="${c[1]}" loading="lazy"></figure><div class="t"><b>${c[0]}</b><span>${c[2]}</span></div><p>${c[1]}</p></div>`).join('')}
      <div class="dcard price tint"><b class="serif">${money(D.perDay)} a<br><em>day.</em></b><p>Thirty sticks a pouch. The next one ships before you run out.</p><a class="btn" href="#plan">Start your month <i>${arrow}</i></a></div>
    </div>
  </div>
</section>

<section class="shop" id="shop"><div class="wrap">
  <div class="shead"><div><span class="kick">The range</span><h2 class="serif rv">Four flavours,<br><em>one habit.</em></h2></div><p class="rv">Every pouch holds 30 sticks. Order one flavour or mix them in a plan below.</p></div>
  <div class="cards">${F.map((f, i) => `<article class="card rv" style="--ct:${f.tint};--ci:${f.ink}"><figure><img src="${f.img}" alt="Salta ${f.name}" loading="lazy"></figure><h3>${f.name}</h3><p class="n">${f.notes}</p>
    <div class="row"><b>${money(f.price)}<small>${D.pack}</small></b><button class="add" data-add="${f.id}">Add to bag</button></div></article>`).join('')}</div>
</div></section>

<section class="plan tint" id="plan"><div class="wrap">
  <span class="kick">Plan builder</span><h2 class="serif rv">Build your<br><em>month.</em></h2>
  <div class="pgrid">
    <div class="panel">
      <h3>Mix your 30 sticks</h3><p class="kick">Any combination of flavours. We pack them in one pouch per flavour.</p>
      <div class="mix" id="mix">${F.map((f, i) => `<div class="mrow" style="--ct:${f.tint}"><img src="${f.img}" alt=""><div><b>${f.name}</b><small>${f.notes}</small></div><div class="qty"><button data-m="${i}" data-d="-5" aria-label="Fewer ${f.name}">−</button><span id="mq${i}">0</span><button data-m="${i}" data-d="5" aria-label="More ${f.name}">+</button></div></div>`).join('')}</div>
      <div class="bar" id="bar"></div><p class="kick" id="left"></p>
      <h3 style="margin-top:22px">How often?</h3>
      <div class="seg" id="cad">${D.plan.cadences.map(c => `<button data-c="${c[0]}">${c[1]}</button>`).join('')}</div>
      <div class="seg" id="sub"><button data-s="1">Subscribe · save ${Math.round(D.plan.subscribeOff * 100)}%</button><button data-s="0">One-off order</button></div>
    </div>
    <aside class="sum"><img src="img/group.webp" alt="The four Salta flavours" loading="lazy"><div class="in" id="sum"></div></aside>
  </div>
</div></section>

<section class="rev" id="reviews"><div class="wrap">
  <div class="rhead"><h2 class="serif rv">Glasses,<br><em>reviewed.</em></h2><div class="score"><b>4.8</b><div><div class="st">★★★★★</div><span>from 2,140 verified reviews</span></div></div></div>
  <div class="rtrack" id="rtrack">${D.reviews.map(r => `<article class="rcard"><div class="top"><span>${r[0]}</span><span class="st">★★★★★</span></div><q>${r[1]}</q><small>${r[2]}</small></article>`).join('')}</div>
  <div class="rnav"><button id="rp" aria-label="Previous reviews">←</button><button id="rn" aria-label="Next reviews">→</button><span id="rc"></span></div>
</div></section>

<section class="faq" id="faq"><div class="wrap fgrid">
  <div><span class="kick">Questions</span><h2 class="serif">Before your<br><em>first glass.</em></h2></div>
  <div>${D.faq.map((q, i) => `<div class="q"><button aria-expanded="false" aria-controls="qa${i}">${q[0]}<i>+</i></button><div class="a" id="qa${i}"><div><p>${q[1]}</p></div></div></div>`).join('')}</div>
</div></section>

<section class="cta"><div class="wrap"><div class="ctacard tint"><div class="tx"><span class="kick">Your first month</span><h2 class="serif">Thirty sticks,<br><em>your way.</em></h2><p>Pick your flavours, pick how often. Change it any time.</p><a class="btn" href="#plan">Build my plan <i>${arrow}</i></a></div><img src="img/group.webp" alt="" loading="lazy"></div></div></section>

<footer class="foot"><div class="wrap">
  <div class="ftop">
    <div class="col"><b>Newsletter</b>One email a month. New flavours first.<form class="news" onsubmit="return false"><label class="sr" for="em">Email</label><input id="em" type="email" placeholder="you@email.com"><button>Join</button></form></div>
    <div class="col"><b>Shop</b><a href="#shop">All flavours</a><a href="#plan">Subscriptions</a><a href="#inside">Ingredients</a></div>
    <div class="col"><b>Help</b><a href="#faq">FAQ</a><a href="mailto:${D.email}">${D.email}</a><a href="#">Shipping & returns</a></div>
  </div>
  <div class="mega" aria-hidden="true">${D.brand}</div>
  <div class="fbot"><span>© 2026 ${D.brand}</span><span>Daily electrolyte hydration</span></div>
</div></footer>

<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Bag"><div class="dh"><h3>Your bag</h3><button id="close" aria-label="Close bag">×</button></div><div class="items" id="items"></div>
<div class="tot2"><span>Subtotal</span><b id="subt">${cur}0</b></div><button class="btn full" disabled style="opacity:.6"><span>Checkout</span><i>${arrow}</i></button></aside>
<div class="toast" id="toast"></div>`;

const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2000); };
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.rv').forEach(el => io.observe(el));

/* ---------- theme ---------- */
const root = document.documentElement.style;
function theme(i) { const f = F[i]; root.setProperty('--tint', f.tint); root.setProperty('--tint2', f.tint2); root.setProperty('--ink', f.ink); root.setProperty('--accent', f.accent); }

/* ---------- hero carousel ---------- */
const pouches = $$('.pouch'), shadows = $$('.pshadow'), stage = $('#stage'), fr1 = $('#fr1'), fr2 = $('#fr2');
let dragX = 0, mx = 0, my = 0;
function layout() {
  const mob = innerWidth < 760, gap = mob ? 62 : 33;
  pouches.forEach((p, i) => {
    let k = ((i - active) % N + N) % N; if (k > N / 2) k -= N;
    const off = k * gap + dragX / innerWidth * 100, s = k === 0 ? 1 : .5, show = Math.abs(k) <= 1;
    p.style.transform = `translate(-50%,-50%) translateX(${off}vw) scale(${s}) rotate(${k * 6}deg)`;
    p.style.filter = k === 0 ? 'none' : 'blur(3px) saturate(.9)'; p.style.opacity = show ? (k === 0 ? 1 : .75) : 0; p.style.zIndex = k === 0 ? 4 : 3;
    const sh = shadows[i]; sh.style.transform = p.style.transform; sh.style.opacity = k === 0 ? 1 : 0;
  });
}
function go(i, from) {
  active = (i + N) % N; const f = F[active]; theme(active); store.set('flavour', f.id);
  const w = $('#word'); w.classList.add('out'); setTimeout(() => { w.textContent = f.word; w.classList.remove('out'); }, 350);
  [fr1, fr2].forEach(fr => { fr.style.opacity = 0; setTimeout(() => { $('img', fr).src = f.fruit; fr.style.opacity = 1; }, 300); });
  $('#fn').textContent = f.name; $('#fnotes').textContent = f.notes;
  $('#hcta span').textContent = `Start ${f.short} · ${money(f.price)} a month`;
  $$('.pills button,.dots button').forEach(b => b.classList.toggle('on', +b.dataset.f === active));
  layout();
}
$$('.pills button,.dots button').forEach(b => b.addEventListener('click', () => go(+b.dataset.f)));
$('#prev').addEventListener('click', () => go(active - 1)); $('#next').addEventListener('click', () => go(active + 1));
addEventListener('keydown', e => { const r = $('.hero').getBoundingClientRect(); if (r.bottom < 0) return; if (e.key === 'ArrowRight') go(active + 1); if (e.key === 'ArrowLeft') go(active - 1); });
let sx = null, moved = false;
stage.addEventListener('pointerdown', e => { sx = e.clientX; moved = false; stage.setPointerCapture(e.pointerId); stage.classList.add('drag'); [...pouches, ...shadows].forEach(p => p.style.transition = 'none'); });
stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; if (sx === null) return; dragX = e.clientX - sx; if (Math.abs(dragX) > 6) moved = true; layout(); });
const end = e => { if (sx === null) return; stage.classList.remove('drag'); [...pouches, ...shadows].forEach(p => p.style.transition = ''); const d = dragX; dragX = 0; sx = null;
  if (Math.abs(d) > 60) go(active + (d < 0 ? 1 : -1)); else { if (!moved) { const t = e.target.closest('.pouch'); if (t && +t.dataset.i !== active) return go(+t.dataset.i); } layout(); } };
stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
addEventListener('resize', layout);
function floatLoop(t) {
  const a = t / 1000, mob = innerWidth < 760;
  fr1.style.transform = `translate(${(mob ? 64 : 62) + mx * 3}vw, ${(mob ? 8 : 16) + Math.sin(a * .8) * 1.2 + my * 2}vh) rotate(${Math.sin(a * .6) * 8}deg)`;
  fr2.style.transform = `translate(${(mob ? 6 : 28) + mx * -4}vw, ${(mob ? 40 : 58) + Math.cos(a * .7) * 1.4 + my * -2}vh) rotate(${-20 + Math.cos(a * .5) * 10}deg)`;
  if (!RM) requestAnimationFrame(floatLoop);
}
requestAnimationFrame(floatLoop);
fr1.style.left = fr2.style.left = '0'; fr1.style.top = fr2.style.top = '0';
go(active);

/* ---------- inside (pinned) ---------- */
const inside = $('#inside'), chips = $$('.chip'), steps = $$('.isteps button'); let istep = -1;
function insideScroll() {
  const r = inside.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  inside.style.setProperty('--p', p);
  const mob = innerWidth < 760, R = mob ? Math.min(innerWidth * .4, 190) : Math.min(innerHeight * .36, 330);
  chips.forEach((c, i) => { const ang = (i / chips.length) * Math.PI * 2 - Math.PI / 2 + p * 1.6, open = Math.min(1, p * 3 + .25), rr = R * (1.25 - .25 * open) * (1 - Math.max(0, p - .66) * 1.2);
    c.style.transform = `translate(calc(-50% + ${Math.cos(ang) * rr}px), calc(-50% + ${Math.sin(ang) * rr * (mob ? .9 : .78) - (mob ? innerHeight * .08 : 0)}px)) scale(${1 - Math.max(0, p - .66) * 1.5})`;
    c.style.opacity = 1 - Math.max(0, p - .72) * 3; c.style.left = '50%'; c.style.top = '50%'; });
  const s = Math.min(2, Math.floor(p * 3)); if (s !== istep) { istep = s; const st = D.inside.steps[s]; const it = $('#itext'); it.classList.remove('sw'); void it.offsetWidth; it.classList.add('sw');
    $('h3', it).innerHTML = `${st[2]} <em>${st[3]}</em>`; $('p', it).textContent = st[4]; steps.forEach((b, k) => b.classList.toggle('on', k === s)); }
}
steps.forEach((b, i) => b.addEventListener('click', () => { const top = inside.getBoundingClientRect().top + scrollY; scrollTo({ top: top + (inside.offsetHeight - innerHeight) * (i + .5) / 3, behavior: RM ? 'auto' : 'smooth' }); }));

/* ---------- manifesto words ---------- */
const words = $$('#mani span');
function maniScroll() { const r = $('#mani').getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height + innerHeight * .3))); const n = Math.round(p * words.length); words.forEach((w, i) => w.classList.toggle('on', i < n)); }

/* ---------- day strip (pinned horizontal) ---------- */
const day = $('#day'), strip = $('#strip'), dcards = $$('.dcard');
function dayScroll() {
  const r = day.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  const max = strip.scrollWidth - innerWidth + parseFloat(getComputedStyle(strip).paddingLeft); strip.style.transform = `translateX(${-p * Math.max(0, max)}px)`;
  $('#dc').textContent = String(Math.max(1, Math.round(1 + p * 29))).padStart(2, '0');
  dcards.forEach(c => { const b = c.getBoundingClientRect(); c.classList.toggle('on', b.left < innerWidth * .8 && b.right > innerWidth * .1); });
}
let tick = false;
addEventListener('scroll', () => { if (tick) return; tick = true; requestAnimationFrame(() => { tick = false; insideScroll(); maniScroll(); dayScroll(); }); }, { passive: true });
addEventListener('resize', () => { insideScroll(); dayScroll(); }); insideScroll(); maniScroll(); dayScroll();

/* ---------- bag ---------- */
let bag = store.get('bag', []);
function renderBag() {
  $('#bagn').textContent = bag.reduce((a, b) => a + b.q, 0);
  $('#items').innerHTML = bag.length ? bag.map((b, i) => { const f = F.find(x => x.id === b.id) || F[0]; return `<div class="it" style="--ct:${f.tint}"><img src="${b.plan ? 'img/group.webp' : f.img}" alt=""><div><b>${b.title}</b><small>${b.sub}</small></div><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Less">−</button><span>${b.q}</span><button data-q="${i}" data-d="1" aria-label="More">+</button></div></div>`; }).join('')
    : `<div class="empty"><img src="${F[active].fruit}" alt=""><p>Your bag is empty. Pick a flavour to start.</p></div>`;
  $('#subt').textContent = money(bag.reduce((a, b) => a + b.price * b.q, 0)); store.set('bag', bag);
}
$('#items').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; const it = bag[+b.dataset.q]; it.q += +b.dataset.d; if (it.q < 1) bag.splice(+b.dataset.q, 1); renderBag(); });
function addItem(it) { const ex = bag.find(x => x.key === it.key); ex ? ex.q++ : bag.push({ ...it, q: 1 }); renderBag(); const bb = $('#bagb'); bb.classList.add('bump'); setTimeout(() => bb.classList.remove('bump'), 400); toast(`${it.title} added`); }
$$('[data-add]').forEach(b => b.addEventListener('click', () => { const f = F.find(x => x.id === b.dataset.add); addItem({ key: f.id, id: f.id, title: f.name, sub: D.pack, price: f.price }); }));
const openBag = o => document.body.classList.toggle('bagopen', o);
$('#bagb').addEventListener('click', () => openBag(true)); $('#close').addEventListener('click', () => openBag(false)); $('#scrim').addEventListener('click', () => openBag(false));
addEventListener('keydown', e => { if (e.key === 'Escape') openBag(false); });
renderBag();

/* ---------- plan builder ---------- */
const plan = store.get('plan', { mix: [10, 10, 5, 5], cad: 30, sub: 1 });
function renderPlan() {
  const total = plan.mix.reduce((a, b) => a + b, 0), S = D.plan.sticks;
  plan.mix.forEach((q, i) => $('#mq' + i).textContent = q);
  $('#bar').innerHTML = plan.mix.map((q, i) => `<i style="width:${q / S * 100}%;background:${F[i].accent}"></i>`).join('');
  $('#left').textContent = total === S ? 'Perfect, 30 sticks.' : total < S ? `${S - total} sticks to go` : `${total - S} too many`;
  $$('#cad button').forEach(b => b.classList.toggle('on', +b.dataset.c === plan.cad)); $$('#sub button').forEach(b => b.classList.toggle('on', +b.dataset.s === plan.sub));
  const base = F[0].price, price = plan.sub ? base * (1 - D.plan.subscribeOff) : base, ok = total === S;
  $('#sum').innerHTML = `<h3 class="serif" style="font-size:30px">Your month</h3>
    ${plan.mix.map((q, i) => q ? `<div class="line"><span>${F[i].name}</span><span>${q} sticks</span></div>` : '').join('')}
    <div class="line"><span>Delivery</span><span>${plan.sub ? `Every ${plan.cad} days` : 'Once'} · free</span></div>
    <div class="tot"><span>${money(price / plan.cad * 30 / S)} a stick</span><span>${plan.sub ? `<s>${money(base)}</s>` : ''}<b>${money(price)}</b></span></div>
    <button class="btn full" id="addplan" ${ok ? '' : 'disabled style="opacity:.5"'}><span>${ok ? 'Add plan to bag' : 'Make it 30 sticks'}</span><i>${arrow}</i></button>`;
  const ap = $('#addplan'); if (ok) ap.addEventListener('click', () => addItem({ key: 'plan-' + plan.mix.join('-') + plan.cad + plan.sub, id: F[plan.mix.indexOf(Math.max(...plan.mix))].id, plan: 1, title: 'Your Salta month', sub: plan.mix.map((q, i) => q ? `${q} ${F[i].short}` : '').filter(Boolean).join(' · ') + (plan.sub ? ` · every ${plan.cad} days` : ''), price }));
  store.set('plan', plan);
}
$('#mix').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; const i = +b.dataset.m, d = +b.dataset.d, total = plan.mix.reduce((a, c) => a + c, 0);
  if (d > 0 && total >= D.plan.sticks) return toast('That’s 30 sticks already'); plan.mix[i] = Math.max(0, plan.mix[i] + d); renderPlan(); });
$('#cad').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { plan.cad = +b.dataset.c; renderPlan(); } });
$('#sub').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { plan.sub = +b.dataset.s; renderPlan(); } });
renderPlan();

/* ---------- reviews ---------- */
const rt = $('#rtrack'), rcards = $$('.rcard'); let ri = 0;
function rshow() { const per = innerWidth < 760 ? 1 : innerWidth < 1080 ? 2 : 3, max = Math.max(0, rcards.length - per); ri = Math.max(0, Math.min(max, ri));
  rt.style.transform = `translateX(${-(rcards[ri].offsetLeft - rcards[0].offsetLeft)}px)`; $('#rc').textContent = `${String(ri + 1).padStart(2, '0')} / ${String(rcards.length).padStart(2, '0')}`; }
$('#rp').addEventListener('click', () => { ri--; rshow(); }); $('#rn').addEventListener('click', () => { ri++; rshow(); });
let rx = null; rt.addEventListener('pointerdown', e => rx = e.clientX); addEventListener('pointerup', e => { if (rx === null) return; const d = e.clientX - rx; rx = null; if (Math.abs(d) > 40) { ri += d < 0 ? 1 : -1; rshow(); } });
addEventListener('resize', rshow); rshow();

/* ---------- faq ---------- */
$$('.q button').forEach(b => b.addEventListener('click', () => { const q = b.parentElement, on = !q.classList.contains('on'); q.classList.toggle('on', on); b.setAttribute('aria-expanded', on); }));
})();
