(() => {
const A = window.AXIAL, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => A.currency + n.toLocaleString('en-US');
const P = id => A.products.find(p => p.id === id);
const pimg = p => `img/${p.img}.webp`;
const I = {
  arr: '<svg viewBox="0 0 16 16" fill="none"><path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" stroke-width="1.6"/></svg>',
  arrl: '<svg viewBox="0 0 16 16" fill="none"><path d="M14 8H2M7 3L2 8l5 5" stroke="currentColor" stroke-width="1.6"/></svg>',
  ne: '<svg viewBox="0 0 16 16" fill="none"><path d="M4 12L12 4M5 4h7v7" stroke="currentColor" stroke-width="1.6"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
  return: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.6M4 4v4.6h4.6"/></svg>',
  tool: '<svg viewBox="0 0 24 24"><path d="M14.5 6.5a4 4 0 0 0-5.2 5.2L4 17l3 3 5.3-5.3a4 4 0 0 0 5.2-5.2l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>',
  bolt: '<svg viewBox="0 0 24 24"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg>',
  tag: '<svg viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8" r="1.4"/></svg>',
  ig: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/></svg>',
  play: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3.5"/><path d="M10.5 9.5l4 2.5-4 2.5z"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
  note: '<svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/></svg>'
};
const logo = `<a class="logo" href="#top" aria-label="${A.brand} home">${A.brand}</a>`;
const words = t => t.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');

$('#app').innerHTML = `
<header class="nav px" id="nav"><nav class="lft"><a class="u" href="#best">Collection</a><a class="u" href="#kit">Houses</a><a class="u" href="#promise">Maison</a><a class="u" href="#stories">Journal</a></nav>${logo}
  <div class="rgt"><button class="ct" data-open="wish">Wishlist <b id="wn">0</b></button><button class="ct" data-open="bag">Bag <b id="bn">0</b></button><button class="burger" id="burger" aria-label="Menu"><i></i></button></div>
</header>
<div class="grain"></div>
<div class="menu" id="menu"><button class="x" id="mx" aria-label="Close menu"><svg viewBox="0 0 14 14" width="14"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="1.6"/></svg></button>
  <div>${[['Collection', '#best'], ['Houses', '#kit'], ['Maison', '#promise'], ['Journal', '#stories'], ['Private list', '#club']].map(([t, h], i) => `<a class="big" href="${h}" style="transition-delay:${.15 + i * .06}s">${t}</a>`).join('')}</div>
  <div class="mf"><span>${A.footer.line}</span><span>By appointment · Lisbon</span></div></div>

<section class="hero" id="top">
  <div class="hl"><img class="bw" src="img/c-watches.jpg" alt="Black chronograph on a wrist"><h1 class="htitle disp" aria-label="${A.hero.a} ${A.hero.b}">${[A.hero.a, A.hero.b].map((w, j) => `<span class="ln">${w.split('').map((c, i) => `<span class="ch" style="transition-delay:${.25 + j * .12 + i * .04}s">${c}</span>`).join('')}</span>`).join('')}</h1></div>
  <div class="hr" id="hr"><div class="big" id="hbig"></div>
    <div class="hadd"><span class="pr" id="hpr"></span><button class="pill" id="hadd">Add to bag</button></div>
    <div class="stage" id="stage"><span class="shadow"></span><span class="halo"></span></div>
    <div class="hinfo" id="hinfo"></div>
    <div class="hctl"><button class="arrow" id="hprev" aria-label="Previous product">${I.arrl}</button><div class="hprog"><span id="hn">01</span><span class="bar"><i id="hbar"></i></span><span>0${A.products.length}</span></div><button class="arrow" id="hnext" aria-label="Next product">${I.arr}</button></div>
  </div>
</section>

<section class="promise px" id="promise">
  <div class="amb" id="amb"><img class="bw" src="img/amb.jpg" alt="${A.promise.who}"><div class="tag"><small>Brand ambassador</small><b>${A.promise.who}</b></div></div>
  <div class="ptext"><span class="kick">${A.promise.kicker}</span><p class="bl">${words(A.promise.text)}</p><div class="pfoot"><span><b>${A.promise.who}</b>, <em>${A.promise.role}</em></span><a class="pill" href="#store">Discover the maison ${I.arr}</a></div></div>
</section>

<section class="kit px" id="kit"><h2 class="disp bl">${words('The houses')}</h2>
  <div class="kgrid">${A.cats.map(([n, img]) => `<a class="kt" href="#best"><img src="img/${img}.jpg" alt="${n}" loading="lazy"><div class="lab"><h3>${n}</h3><span class="pill">Explore</span></div></a>`).join('')}</div>
  <div class="way">${A.way.map(w => `<span>${w}</span>`).join('')}</div>
</section>

<section class="season" id="season">
  <div class="ph"><img class="bw" src="img/season.jpg" alt="Man in dark sunglasses" loading="lazy"></div>
  <div class="pane"><span class="kick">The piece of the season</span>
    <div class="prod"><img src="${pimg(P(A.season.id))}" alt="${P(A.season.id).name}">${A.season.spots.map(s => `<button class="spot" style="left:${s.x}%;top:${s.y}%" aria-label="${s.t}">+<span>${s.t}</span></button>`).join('')}</div>
    <h2 class="disp">${P(A.season.id).name}</h2><p class="d">${A.season.text}</p>
    <div class="specs">${A.season.specs.map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
    <div class="buy"><span class="pr">${money(P(A.season.id).price)}</span><button class="pill solid" data-add="${A.season.id}">Add to bag</button><a class="pill" href="#best">Book a viewing</a></div>
  </div>
</section>

<section class="best px" id="best">
  <div class="bh"><h2 class="disp bl">${words('The collection')}</h2><p>Four pieces, made in small numbers and finished by hand. When a run is gone, it is gone.</p></div>
  <div class="bgrid" id="bgrid"></div>
</section>

<section class="store" id="store">
  <div class="sh px"><h2 class="disp bl">${words(A.brand)}</h2><p>Small details, kept promises. Everything we make is meant to be carried for a lifetime.</p></div>
  <div class="orb" id="orb"><div class="pin"><span class="b1"></span><span class="b2"></span><div class="circle"><img src="img/store.jpg" alt="${A.brand} flagship store" loading="lazy"><div class="slab"><small>${A.store.kicker}</small><b>${A.store.place}</b></div></div></div></div>
  <div class="perks px">${A.perks.map(p => `<div class="perk rv"><span class="ic">${I[p.i]}</span><div><h4>${p.t}</h4><p>${p.d}</p></div></div>`).join('')}</div>
</section>

<section class="strip" id="strip"><div class="bh px"><h2 class="disp bl">${words('Worn well')}</h2><p>Our pieces, out in the world. Drag the strip to explore.</p></div>
  <div class="track" id="track"><div class="row" id="srow">${[...A.strip, ...A.strip].map((s, i) => `<figure><img class="${i % 3 ? 'bw' : ''}" src="img/${s}.jpg" alt="Community look" loading="lazy" draggable="false"><figcaption>Worn well</figcaption></figure>`).join('')}</div></div>
</section>

<section class="stories px" id="stories"><div class="bh"><h2 class="disp bl">${words('The journal')}</h2><a class="pill" href="#stories">All stories</a></div>
  <div class="sgrid">${A.stories.map(s => `<a class="st rv" href="#stories"><div class="im"><img src="img/${s.img}.jpg" alt="" loading="lazy"><span class="tg">${s.tag}</span></div><div class="meta">${s.date}<i></i>${s.read}</div><h3>${s.t}</h3><p>${s.d}</p><span class="rd"><span>${I.ne}</span>Read the story</span></a>`).join('')}</div>
</section>

<section class="club" id="club"><div class="dot">${I.bolt}</div><h2 class="disp bl">${words('The private list')}</h2>
  <p>First sight of new pieces, private viewings and invitations to the salon. A few letters a year, never more.</p>
  <form class="cform" id="cform"><input type="email" required placeholder="Your email address" aria-label="Email"><button>Request access</button></form>
  <small>By joining you agree to our Privacy Policy. Unsubscribe anytime.</small>
  <div class="cperks"><span>${I.bolt}First sight of new pieces</span><span>${I.tag}Private viewings</span><span>${I.truck}Salon invitations</span></div>
</section>

<footer><div class="fg px"><div><h2 class="disp">Made to be<br><span>handed down</span></h2><p>${A.footer.line}</p><div class="soc"><a href="#club" aria-label="Instagram">${I.ig}</a><a href="#club" aria-label="Video">${I.play}</a><a href="#club" aria-label="Music">${I.note}</a><a href="#club" aria-label="Pins">${I.pin}</a></div></div>
  <div><h6>Shop</h6><ul>${['Leather goods', 'Timepieces', 'Eyewear', 'Gifts'].map(x => `<li><a href="#best">${x}</a></li>`).join('')}</ul></div>
  <div><h6>Company</h6><ul>${['The maison', 'Journal', 'The salon', 'Contact', 'Care'].map(x => `<li><a href="#promise">${x}</a></li>`).join('')}</ul></div>
  <div><h6>Legal</h6><ul><li><a href="#club">Privacy Policy</a></li><li><a href="#club">Terms of Service</a></li></ul></div></div>
  <div class="px"><div class="fword" id="fword">${A.brand.split('').map((c, i) => `<span style="transition-delay:${i * .08}s">${c}</span>`).join('')}</div><div class="fbar"><span>© ${new Date().getFullYear()} ${A.brand}</span><span>Made by hand in Lisbon.</span></div></div>
</footer>

<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Bag and wishlist"><div class="dh"><h4 id="dt">Your bag</h4><button id="dx" aria-label="Close"><svg viewBox="0 0 14 14" width="12"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="1.6"/></svg></button></div>
  <div class="dtabs"><button data-tab="bag" class="on">bag</button><button data-tab="wish">wishlist</button></div><div class="ship" id="ship"></div><div class="items" id="items"></div><div class="df" id="df"></div></aside>
<div class="toast" id="toast"><i></i><span></span></div>`;

/* smooth scroll + anchors */
let lenis = null;
if (window.Lenis && !matchMedia('(prefers-reduced-motion:reduce)').matches) { lenis = new Lenis({ duration: 1.15 }); const f = t => { lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); $('#menu').classList.remove('open'); const h = a.getAttribute('href'); const el = h === '#top' ? 0 : $(h); lenis ? lenis.scrollTo(el, { offset: h === '#top' ? 0 : -40 }) : (el ? el.scrollIntoView({ behavior: 'smooth' }) : scrollTo({ top: 0, behavior: 'smooth' })); });
$('#burger').onclick = () => $('#menu').classList.add('open'); $('#mx').onclick = () => $('#menu').classList.remove('open');

/* hero intro */
const hero = $('.hero'); const hImg = $('.hl img');
const go = () => requestAnimationFrame(() => hero.classList.add('ready'));
hImg.complete ? setTimeout(go, 100) : (hImg.onload = hImg.onerror = go);

/* hero product slider */
const stage = $('#stage'); let hi = 0, timer; const DUR = 6500;
A.products.forEach((p, i) => { const im = new Image(); im.src = pimg(p); im.alt = p.name; im.className = i ? 'out-r' : 'in'; im.dataset.i = i; stage.appendChild(im); });
const sImgs = $$('img', stage);
function hset(n, dir = 1) {
  const prev = hi; hi = (n + A.products.length) % A.products.length; if (prev === hi) return render();
  sImgs[prev].className = dir > 0 ? 'out-l' : 'out-r';
  const nx = sImgs[hi]; nx.style.transition = 'none'; nx.className = dir > 0 ? 'out-r' : 'out-l'; void nx.offsetWidth; nx.style.transition = ''; nx.className = 'in';
  render();
}
function render() {
  const p = A.products[hi];
  $('#hinfo').innerHTML = `<div class="sw"><span class="kick">${p.cat}</span><h3>${p.name}</h3><span>${p.note}</span></div>`;
  $('#hpr').textContent = money(p.price); $('#hn').textContent = String(hi + 1).padStart(2, '0'); $('#hbig').textContent = p.cat;
  $('#hadd').dataset.add = p.id;
  const b = $('#hbar'); b.classList.remove('run'); void b.offsetWidth; b.classList.add('run');
  clearTimeout(timer); timer = setTimeout(() => hset(hi + 1, 1), DUR);
}
$('#hbar').addEventListener('animationend', () => {});
$('#hnext').onclick = () => hset(hi + 1, 1); $('#hprev').onclick = () => hset(hi - 1, -1);
const hr = $('#hr');
hr.style.setProperty('--dur', DUR / 1000 + 's');
hr.addEventListener('mouseenter', () => clearTimeout(timer)); hr.addEventListener('mouseleave', () => { clearTimeout(timer); timer = setTimeout(() => hset(hi + 1, 1), 2500); });
hr.addEventListener('pointermove', e => { const b = hr.getBoundingClientRect(); hr.style.setProperty('--mx', ((e.clientX - b.left) / b.width - .5) * 2); hr.style.setProperty('--my', ((e.clientY - b.top) / b.height - .5) * 2); });
let tx = null; hr.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true }); hr.addEventListener('touchend', e => { if (tx === null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 40) hset(hi + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); tx = null; });
render();

/* best sellers + full drop card */
const bgrid = $('#bgrid'); let dropI = 3;
function card(p, i) { return `<article class="card" data-i="${i}"><div class="im"><img src="${pimg(p)}" alt="${p.name}" loading="lazy"><button class="heart" data-wish="${p.id}" aria-label="Save ${p.name}">${I.heart}</button><button class="qa" data-add="${p.id}">Add to bag</button></div><h4>${p.name}</h4><div class="br">${p.cat}</div><div class="pr">${money(p.price)}</div></article>`; }
function renderBest() {
  const list = [0, 1, 2].map(k => A.products[(dropI - 3 + k + A.products.length) % A.products.length]);
  bgrid.innerHTML = list.map(card).join('') + `<div class="drop"><h3>The full<br><span>collection</span></h3><button class="pill next" id="next">Show next ${I.arr}</button><div class="bot"><span>${A.products.length} pieces</span><a class="go" href="#best" aria-label="Shop all">${I.ne}</a></div></div>`;
  $('#next').onclick = () => { dropI = (dropI + 3) % A.products.length; renderBest(); paintWish(); scrollFx(); };
}
renderBest();

/* bag + wishlist */
const bag = {}, wish = new Set(); let tab = 'bag';
function bump(id) { const b = $(id); b.classList.add('bump'); setTimeout(() => b.classList.remove('bump'), 350); }
function add(id) { bag[id] = (bag[id] || 0) + 1; bump('#bn'); toast(`${P(id).name} added to bag`); draw(); }
function paintWish() { $$('[data-wish]').forEach(h => h.classList.toggle('on', wish.has(h.dataset.wish))); $('#wn').textContent = wish.size; }
function draw() {
  const n = Object.values(bag).reduce((a, b) => a + b, 0), sub = Object.entries(bag).reduce((a, [id, q]) => a + P(id).price * q, 0);
  $('#bn').textContent = n; paintWish();
  $('#dt').textContent = tab === 'bag' ? 'Your bag' : 'Wishlist';
  $$('.dtabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  const free = 150; $('#ship').style.display = tab === 'bag' ? '' : 'none';
  $('#ship').innerHTML = 'Complimentary insured delivery' + `<div class="bar"><i style="width:${Math.min(100, sub / free * 100)}%"></i></div>`;
  if (tab === 'bag') {
    $('#items').innerHTML = n ? Object.entries(bag).map(([id, q]) => { const p = P(id); return `<div class="bi"><div class="im"><img src="${pimg(p)}" alt=""></div><div><h5>${p.name}</h5><small>${p.cat}</small><div class="qty"><button data-q="${id}" data-d="-1" aria-label="Less">−</button>${q}<button data-q="${id}" data-d="1" aria-label="More">+</button></div></div><div class="r">${money(p.price * q)}<button data-rm="${id}">remove</button></div></div>`; }).join('') : '<p class="empty">Your bag is empty. Start with the best sellers.</p>';
    $('#df').innerHTML = n ? `<div class="t"><span>Total</span><span>${money(sub)}</span></div><button class="pill solid" id="chk">checkout ${I.arr}</button>` : '';
    const c = $('#chk'); c && (c.onclick = () => toast('Checkout is a demo in this template'));
  } else {
    $('#items').innerHTML = wish.size ? [...wish].map(id => { const p = P(id); return `<div class="bi"><div class="im"><img src="${pimg(p)}" alt=""></div><div><h5>${p.name}</h5><small>${money(p.price)}</small></div><div class="r"><button class="pill solid" style="height:34px;font-size:13px;padding:0 14px;margin:0" data-add="${id}">add</button><button data-unwish="${id}">remove</button></div></div>`; }).join('') : '<p class="empty">Nothing saved yet. Tap a heart to keep it here.</p>';
    $('#df').innerHTML = '';
  }
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); add(a.dataset.add); }
  const w = e.target.closest('[data-wish]'); if (w) { const id = w.dataset.wish; wish.has(id) ? wish.delete(id) : (wish.add(id), toast(`${P(id).name} saved`)); bump('#wn'); draw(); }
  const uw = e.target.closest('[data-unwish]'); if (uw) { wish.delete(uw.dataset.unwish); draw(); }
  const q = e.target.closest('[data-q]'); if (q) { const id = q.dataset.q; bag[id] += +q.dataset.d; if (bag[id] <= 0) delete bag[id]; draw(); }
  const r = e.target.closest('[data-rm]'); if (r) { delete bag[r.dataset.rm]; draw(); }
  const o = e.target.closest('[data-open]'); if (o) { tab = o.dataset.open; openD(); }
  const t = e.target.closest('[data-tab]'); if (t) { tab = t.dataset.tab; draw(); }
});
function openD() { draw(); $('#drawer').classList.add('open'); $('#scrim').classList.add('on'); lenis && lenis.stop(); }
function closeD() { $('#drawer').classList.remove('open'); $('#scrim').classList.remove('on'); lenis && lenis.start(); }
$('#dx').onclick = closeD; $('#scrim').onclick = closeD;
addEventListener('keydown', e => { if (e.key === 'Escape') { closeD(); $('#menu').classList.remove('open'); } if (e.key === 'ArrowRight' && hero.getBoundingClientRect().bottom > 0) hset(hi + 1, 1); if (e.key === 'ArrowLeft' && hero.getBoundingClientRect().bottom > 0) hset(hi - 1, -1); });
let tt; function toast(m) { const t = $('#toast'); $('span', t).textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2000); }
draw();

/* hotspots on touch */
$$('.spot').forEach(s => s.addEventListener('click', () => { const on = s.classList.contains('on'); $$('.spot').forEach(x => x.classList.remove('on')); if (!on) s.classList.add('on'); }));

/* reveals */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 });
$$('.bl,.rv,#amb,#fword,.kgrid').forEach(el => io.observe(el));
$$('.bl').forEach(b => $$('.w', b).forEach((w, i) => w.style.transitionDelay = i * 45 + 'ms'));

/* pixel-block reveal for kit tiles: blocks clear in random order as the tile scrolls in */


/* scroll-driven effects */
const nav = $('#nav'), amb = $('#amb'), sea = $('.season'), orb = $('#orb'), club = $('#club');
let lastY = 0;
function scrollFx() {
  const y = scrollY, vh = innerHeight;
  nav.classList.toggle('solid', y > 20);
  nav.classList.toggle('hide', y > lastY + 2 && y > vh && !$('#drawer').classList.contains('open')); if (y < lastY - 2) nav.classList.remove('hide'); lastY = y;
  hero.style.setProperty('--hp', Math.min(1, y / vh));
  const ar = amb.getBoundingClientRect(); amb.style.setProperty('--py', ((ar.top + ar.height / 2) / vh - .5).toFixed(3));
  const sr = sea.getBoundingClientRect(); const sp = Math.max(0, Math.min(1, (vh - sr.top) / (vh + sr.height))); sea.style.setProperty('--sp', sp.toFixed(3)); sea.style.setProperty('--py', (sp - .5).toFixed(3));
  const or = orb.getBoundingClientRect(); const op = Math.max(0, Math.min(1, -or.top / (or.height - vh) * 1.0 + .0)); orb.style.setProperty('--op', op.toFixed(3));
  $$('.card').forEach(c => { const r = c.getBoundingClientRect(); const k = Math.max(0, Math.min(1, (r.top - vh * .55) / (vh * .45))); c.style.setProperty('--k', k.toFixed(3)); });
  const cr = club.getBoundingClientRect(); club.style.setProperty('--cp', Math.max(0, Math.min(1, 1 - cr.top / vh)).toFixed(3));
}
lenis && lenis.on('scroll', scrollFx); addEventListener('scroll', scrollFx, { passive: true }); addEventListener('resize', scrollFx); scrollFx();

/* draggable infinite strip with momentum */
const track = $('#track'), row = $('#srow'); let pos = 0, vel = -0.6, drag = false, sx = 0, sp0 = 0, lx = 0;
function loop() { if (!drag) { pos += vel; vel += (-0.6 - vel) * .03; } const half = row.scrollWidth / 2; if (pos < -half) pos += half; if (pos > 0) pos -= half; row.style.transform = `translate3d(${pos}px,0,0)`; requestAnimationFrame(loop); }
track.addEventListener('pointerdown', e => { drag = true; sx = lx = e.clientX; sp0 = pos; track.classList.add('drag'); track.setPointerCapture(e.pointerId); });
track.addEventListener('pointermove', e => { if (!drag) return; pos = sp0 + (e.clientX - sx); vel = (e.clientX - lx); lx = e.clientX; });
const end = () => { drag = false; track.classList.remove('drag'); }; track.addEventListener('pointerup', end); track.addEventListener('pointercancel', end);
requestAnimationFrame(loop);

/* club form */
$('#cform').addEventListener('submit', e => { e.preventDefault(); e.target.classList.add('ok'); e.target.innerHTML = `<span style="padding:15px 18px">Thank you. Your first letter is on its way.</span>`; });

/* footer wordmark fit */
const fw = $('#fword');
function fit() { fw.style.setProperty('--fw', 20); const pe = fw.parentElement, cs = getComputedStyle(pe); const w = pe.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); fw.style.setProperty('--fw', 20 * w / fw.scrollWidth * .99); }
fit(); addEventListener('resize', fit); document.fonts && document.fonts.ready.then(fit);
})();
