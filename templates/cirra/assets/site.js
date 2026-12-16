(() => {
const D = window.CIRRA, P = D.products;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const money = n => '$' + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, '');
const pimg = i => `img/p-${i}.webp`;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('cirra-' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('cirra-' + k, JSON.stringify(v)); } catch (e) {} } };
const mark = '<svg viewBox="0 0 60 32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 26a8 8 0 0 1 8-8M14 18a12 12 0 0 1 23-4M37 14a9 9 0 0 1 17 8"/><path d="M4 28h52"/></svg>';
const g = p => `--g1:${p.g[0]};--g2:${p.g[1]}`;
const icons = ['M12 32c0-11 9-20 20-20s20 9 20 20-9 20-20 20M22 32l7 7 13-14', 'M32 10c8 10 14 18 14 26a14 14 0 0 1-28 0c0-8 6-16 14-26z', 'M14 40c8-24 28-26 38-26-2 18-12 34-38 26zM14 40l18-14', 'M32 12l16 8v14c0 9-7 16-16 18-9-2-16-9-16-18V20z', 'M20 24h24l-3 26H23zM26 24c0-6 12-6 12 0M14 14l6 6M50 14l-6 6', 'M12 40a12 12 0 0 1 12-12M24 28a16 16 0 0 1 30 4M10 46h44'];

$('#app').innerHTML = `
<header class="nav glass"><a class="logo" href="#top" aria-label="CIRRA home">${mark}CIRRA</a>
<nav><a href="#shop">Shop</a><a href="#ingredients">Ingredients</a><a href="#ritual">Ritual</a><a href="#set">Ritual set</a><a href="#journal">Journal</a></nav>
<button class="bagb" id="bagb" aria-label="Open bag">Bag <span id="bagn">0</span></button></header>

<section class="hero" id="top"><div class="hstage" id="hstage">
  <div class="himg" id="himg"><img src="img/hero2.webp" alt="Woman with glowing skin among pastel clouds" fetchpriority="high"></div>
  <div class="hcl l" id="cl"><img src="img/cloud-l.webp" alt=""></div><div class="hcl r" id="cr"><img src="img/cloud-r.webp" alt=""></div>
  <div class="beat b1" id="b1"><p class="k">CIRRA skincare</p><h1 class="s"><span><i>Light</i></span> <span><i>as</i></span> <span><i><em>air.</em></i></span></h1><p class="sub">Gentle skincare for an everyday glow.</p></div>
  <div class="beat b2" id="b2"><h2 class="s">Made for skin <em>that breathes.</em></h2><a class="btn" href="#shop">Shop the collection →</a></div>
  <div class="scrollhint" id="sh"><span></span>Scroll to part the clouds</div>
</div></section>

<section class="coll" id="shop"><div class="wrap">
  <div class="sh rv"><div><p class="k">The collection</p><h2 class="s">Six steps of <em>soft</em></h2></div>
  <div class="chips" id="chips">${['all', 'cleanse', 'treat', 'moisturise', 'protect'].map((c, i) => `<button data-f="${c}" aria-pressed="${!i}">${c[0].toUpperCase() + c.slice(1)}</button>`).join('')}</div></div>
  <div class="grid">${P.map((p, i) => `<article class="card rv" data-c="${p.cat}"><div class="arch" style="${g(p)}"><span class="tag">${p.cat}</span><img class="${p.id === 'cream' ? 'wide' : ''}" src="${pimg(i)}" alt="${p.name}" loading="lazy"></div>
    <h3 class="s">${p.name}</h3><p>${p.d}</p><div class="row"><b>${money(p.price)} <small style="font-weight:400;color:var(--mute);font-size:13px">· ${p.size}</small></b><button class="addb" data-add="${i}">Add to bag</button></div></article>`).join('')}</div>
</div></section>

<section class="ingr" id="ingredients"><div class="wrap">
  <div class="sh rv"><div><p class="k">Nature meets science</p><h2 class="s">What floats <em>inside</em></h2></div><p>Four hard-working ingredients behind the range. Tap a bubble to see where you'll find it.</p></div>
  <div class="bubbles" id="bubbles">
    ${D.ingredients.map((x, i) => `<button class="bub" data-b="${i}" style="--s:${[260, 210, 230, 190][i]}px;${['left:2%;top:6%', 'left:26%;top:52%', 'left:44%;top:2%', 'left:72%;top:0'][i]};--t:${8 + i}s;--dl:-${i * 2}s"><img src="img/i-${i + 1}.webp" alt="${x.n}" loading="lazy"><span class="glass">${x.n}</span></button>`).join('')}
    <div class="idet glass" id="idet"></div>
  </div>
</div></section>

<section class="ritual" id="ritual"><div class="rstick" id="rstick"><div class="cl"></div><div class="sun" id="sun"></div>
  <div class="wrap rin"><div class="rleft"><p class="k" id="rtime">Dawn</p><h2 class="s">A ritual that follows <em>the sky</em></h2>
    <div class="steps">${D.ritual.map((r, i) => `<div class="stp" data-s="${i}"><div class="t"><h3 class="s">${r.k} · ${r.t}</h3><small>${r.time}</small></div><p>${r.d}</p></div>`).join('')}</div></div>
  <div class="rright"><div class="rph">${D.ritual.map((r, i) => `<img src="img/r-${i + 1}.webp" alt="${r.t} step" loading="lazy">`).join('')}</div>
    <div class="rprod">${D.ritual.map(r => `<img src="${pimg(r.p)}" alt="">`).join('')}</div></div></div>
  <div class="rbar"><i id="rbar"></i></div></div></section>

<section class="prom"><div class="wrap">
  <div class="sh rv"><div><p class="k">Our promise</p><h2 class="s">Skincare without <em>compromise</em></h2></div><p>The standards every CIRRA formula is held to, from first sample to the jar on your shelf.</p></div>
  <div class="pgrid">${D.promises.map((x, i) => `<div class="pc rv"><svg viewBox="0 0 64 64" fill="none" stroke="#5A4E8C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[i]}"/></svg><h4 class="s">${x.t}</h4><p>${x.d}</p></div>`).join('')}</div>
</div></section>

<section class="set" id="set"><div class="wrap"><div class="sbox"><div class="sgrid">
  <div><p class="k" style="color:var(--ink)">Build your ritual set</p><h2 class="s">Pick any three, <em>save ${D.set.off * 100}%</em></h2><p>Choose three products, we pack them in a gift box with a cloud-print pouch.</p>
    <div class="pick" id="pick">${P.map((p, i) => `<button data-p="${i}" aria-label="Add ${p.name} to set"><img src="${pimg(i)}" alt=""></button>`).join('')}</div>
    <div class="stot"><div><span class="k">Set total</span><br><b id="stot">$0</b><s id="swas"></s></div><button class="btn" id="sadd" disabled>Add set to bag →</button></div></div>
  <div class="slots glass" id="slots"></div></div></div></div></section>

<section class="tex" id="texture"><div class="wrap">
  <div class="sh rv"><div><p class="k">Feel the difference</p><h2 class="s">Two <em>textures</em>, one ritual</h2></div><p>Drag across to compare the cushiony Barrier Halo Cream with the watery Cloud Glow Serum.</p></div>
  <div class="tbox rv" id="tbox"><img src="img/tex-cream.webp" alt="Cream texture"><img class="b" src="img/tex-serum.webp" alt="Serum texture"><div class="line"></div><div class="knob glass">⟷</div><span class="lb l1 glass">Barrier Halo Cream</span><span class="lb l2 glass">Cloud Glow Serum</span></div>
</div></section>

<section class="revs" id="reviews"><div class="wrap"><div class="sh rv"><div><p class="k">Kind words</p><h2 class="s">From our <em>community</em></h2></div></div></div>
  <div class="mq">${[0, 1].map(() => D.reviews.map((r, i) => `<div class="rc glass"><div class="stars">★★★★★</div><p>“${r.t}”</p><div class="who"><span class="av" style="--a:${P[i].g[0]};--b2:#8C7FD0">${r.n.split(' ').map(w => w[0]).join('')}</span><div><b>${r.n}</b><small>${r.r}</small></div></div></div>`).join('')).join('')}</div></section>

<section class="jour" id="journal"><div class="wrap">
  <div class="sh rv"><div><p class="k">The journal</p><h2 class="s">Skin notes, <em>daily</em></h2></div><p>Ingredient spotlights and slow routines from our team.</p></div>
  <div class="jgrid">${D.journal.map(j => `<a class="jc rv" href="#journal"><div class="im"><img src="img/${j.img}.webp" alt="" loading="lazy"></div><p class="k" style="margin-top:16px">${j.m}</p><h3 class="s">${j.t}</h3></a>`).join('')}</div>
</div></section>

<section class="faq" id="faq"><div class="wrap fgrid"><div class="rv"><p class="k">Questions</p><h2 class="s" style="font-size:clamp(46px,5.6vw,84px)">Everything you <em>need</em></h2></div>
  <div>${D.faq.map((f, i) => `<div class="fq${i ? '' : ' on'}"><button aria-expanded="${!i}">${f.q}<i>+</i></button><div class="a"><p>${f.a}</p></div></div>`).join('')}</div></div></section>

<section class="news"><div class="ncard glass rv"><p class="k">Stay in the clouds</p><h2 class="s">Letters from <em>CIRRA</em></h2><p>New launches, ingredient notes and early access, about twice a month.</p>
  <form class="nform" id="nform"><input type="email" required placeholder="Your email" aria-label="Email"><button class="btn">Subscribe</button></form><p class="nok" id="nok"></p></div>
  <div class="nimg"><img src="img/news.webp" alt="" loading="lazy"></div></section>

<footer><div class="wrap ft"><div><a class="logo" href="#top">${mark}CIRRA</a><p>Everyday skincare, made gently and packed in recyclable materials.</p></div>
  <div><h5>Shop</h5><a href="#shop">All products</a><a href="#set">Ritual set</a><a href="#shop">Gift cards</a></div>
  <div><h5>Learn</h5><a href="#ingredients">Ingredients</a><a href="#ritual">Ritual</a><a href="#journal">Journal</a></div>
  <div><h5>Help</h5><a href="#top">hello@cirra.example</a><a href="#top">Shipping</a><a href="#top">Returns</a></div></div>
  <div class="giant">CIRRA</div><div class="wrap fine"><span>© CIRRA</span><span>Mon–Fri · 9:00–18:00</span></div></footer>

<div class="scrim" id="scrim"></div>
<aside class="drawer glass" aria-label="Bag"><div class="dh"><h3 class="s">Your bag</h3><button id="close" aria-label="Close bag">×</button></div><div class="items" id="items"></div>
<div class="df"><div class="tot"><span>Subtotal</span><span id="subt">$0</span></div><button class="btn">Checkout →</button></div></aside>
<div class="toast" id="toast"></div>`;

/* hero: intro + clouds part on scroll */
const HS = $('.hero'), himg = $('#himg'), cl = $('#cl'), cr = $('#cr'), b1 = $('#b1'), b2 = $('#b2'), sh = $('#sh'); let mx = 0, my = 0, sx = 0, sy = 0;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
requestAnimationFrame(() => setTimeout(() => document.body.classList.add('ready'), 80));
const cl01 = v => Math.min(1, Math.max(0, v)), ease = t => 1 - Math.pow(1 - t, 3);
function heroLoop() { const r = HS.getBoundingClientRect(), tot = HS.offsetHeight - innerHeight; sx += (mx - sx) * .06; sy += (my - sy) * .06;
  if (r.bottom > 0) { const p = cl01(-r.top / tot), e = ease(cl01(p / .8));
    himg.style.transform = `translate(${sx * -14}px,${sy * -10}px) scale(${1 + p * .12})`;
    cl.style.transform = `translate(${-e * 46 + sx * 3}%,${e * -8 + sy * 2}%)`; cr.style.transform = `translate(${e * 46 + sx * 3}%,${e * -8 + sy * 2}%)`;
    b1.style.opacity = 1 - cl01(p / .35); b1.style.transform = `translateY(${-p * 120}px)`; b1.style.filter = `blur(${cl01(p / .35) * 8}px)`;
    const q = cl01((p - .4) / .35); b2.style.opacity = q; b2.style.transform = `translate(-50%,${(1 - q) * 40}px)`; b2.style.pointerEvents = q > .5 ? 'auto' : 'none';
    sh.style.opacity = 1 - cl01(p / .15); }
  ritualTick(); requestAnimationFrame(heroLoop); }

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.rv').forEach(el => io.observe(el));

/* filter */
$('#chips').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; $$('#chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); const f = b.dataset.f; $$('.card').forEach(c => c.classList.toggle('hide', f !== 'all' && c.dataset.c !== f)); });

/* ingredients */
function ing(i) { const x = D.ingredients[i], p = P.find(q => q.id === x.in), pi = P.indexOf(p);
  $$('.bub').forEach((b, k) => b.classList.toggle('on', k === i));
  $('#idet').innerHTML = `<p class="k">Ingredient 0${i + 1}</p><h4 class="s">${x.n}</h4><p>${x.d}</p><p style="margin-top:10px">Found in <b>${p.name}</b>.</p><a href="#" data-add="${pi}">Add ${p.name} · ${money(p.price)}</a>`; }
$('#bubbles').addEventListener('click', e => { const b = e.target.closest('[data-b]'); if (b) ing(+b.dataset.b); }); ing(0);

/* ritual sky */
const R = $('.ritual'), RS = $('#rstick'), sun = $('#sun'), stps = $$('.stp'), phs = $$('.rph img'), prs = $$('.rprod img');
const skies = [[250, 214, 204], [196, 224, 250], [206, 190, 240]], times = ['Dawn', 'Midday', 'Dusk']; let lastS = -1;
function ritualTick() { const r = R.getBoundingClientRect(), tot = R.offsetHeight - innerHeight; if (r.bottom < 0 || r.top > innerHeight) return;
  const p = Math.min(1, Math.max(0, -r.top / tot)), f = p * 2, a = Math.min(1, Math.floor(f)), t = f - a, c = skies[a].map((v, k) => Math.round(v + (skies[Math.min(2, a + 1)][k] - v) * t));
  RS.style.setProperty('--bg', `rgb(${c})`); sun.style.setProperty('--sx', `${8 + p * 84}%`); sun.style.setProperty('--sy', `${70 - Math.sin(p * Math.PI) * 52}%`);
  $('#rbar').style.setProperty('--p', `${p * 100}%`);
  const s = Math.min(2, Math.floor(p * 3)); if (s !== lastS) { lastS = s; stps.forEach((x, k) => x.classList.toggle('on', k === s)); phs.forEach((x, k) => x.classList.toggle('on', k === s)); prs.forEach((x, k) => x.classList.toggle('on', k === s)); $('#rtime').textContent = times[s]; } }
stps.forEach((s, k) => s.onclick = () => scrollTo({ top: R.offsetTop + (R.offsetHeight - innerHeight) * (k + .5) / 3, behavior: 'smooth' }));
requestAnimationFrame(heroLoop);

/* bag */
let bag = store.get('bag', []);
const T = $('#toast'); let tt; const toast = m => { T.textContent = m; T.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => T.classList.remove('on'), 1800); };
const setPrice = s => s.reduce((a, i) => a + P[i].price, 0) * (1 - D.set.off);
function render() {
  $('#bagn').textContent = bag.reduce((a, c) => a + c.q, 0);
  $('#items').innerHTML = bag.length ? bag.map((c, k) => { const p = c.set ? null : P[c.i];
    return `<div class="it"><div class="th" style="${g(P[c.set ? c.set[0] : c.i])}"><img src="${pimg(c.set ? c.set[0] : c.i)}" alt=""></div><div><b>${c.set ? 'Ritual set' : p.name}</b><small>${c.set ? c.set.map(i => P[i].name).join(', ') : money(p.price) + ' · ' + p.size}</small></div><div class="qty"><button data-q="${k}" data-d="-1" aria-label="Less">−</button><span>${c.q}</span><button data-q="${k}" data-d="1" aria-label="More">+</button></div></div>`; }).join('')
    : '<div class="empty">Your bag is light as a cloud.<br>Add something soft.</div>';
  $('#subt').textContent = money(bag.reduce((a, c) => a + (c.set ? setPrice(c.set) : P[c.i].price) * c.q, 0)); store.set('bag', bag); }
const bump = () => { const b = $('#bagb'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };
function add(i) { const ex = bag.find(c => c.i === i && !c.set); ex ? ex.q++ : bag.push({ i, q: 1 }); render(); bump(); toast(`${P[i].name} added`); }
document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) { e.preventDefault(); add(+b.dataset.add); } });
$('#items').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; const c = bag[+b.dataset.q]; c.q += +b.dataset.d; if (c.q < 1) bag.splice(+b.dataset.q, 1); render(); });
const openB = v => document.body.classList.toggle('open', v);
$('#bagb').onclick = () => openB(true); $('#close').onclick = () => openB(false); $('#scrim').onclick = () => openB(false);
addEventListener('keydown', e => { if (e.key === 'Escape') openB(false); });
render();

/* ritual set */
let set = [];
function drawSet() { $('#slots').innerHTML = [0, 1, 2].map(k => set[k] != null ? `<div class="slot"><img src="${pimg(set[k])}" alt="${P[set[k]].name}"><button class="x" data-x="${k}" aria-label="Remove">×</button></div>` : `<div class="slot"><em>${k + 1}</em></div>`).join('');
  $('#stot').textContent = money(setPrice(set)); $('#swas').textContent = set.length ? money(set.reduce((a, i) => a + P[i].price, 0)) : ''; $('#sadd').disabled = set.length < D.set.size; }
$('#pick').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; if (set.length >= 3) return toast('Your set is full, remove one first'); set.push(+b.dataset.p); drawSet(); });
$('#slots').addEventListener('click', e => { const b = e.target.closest('[data-x]'); if (b) { set.splice(+b.dataset.x, 1); drawSet(); } });
$('#sadd').onclick = () => { bag.push({ set: [...set], q: 1 }); set = []; drawSet(); render(); bump(); toast('Ritual set added'); };
drawSet();

/* texture slider */
const tb = $('#tbox'); let drag = false;
const setX = e => { const r = tb.getBoundingClientRect(); tb.style.setProperty('--x', `${Math.min(96, Math.max(4, (e.clientX - r.left) / r.width * 100))}%`); };
tb.addEventListener('pointerdown', e => { drag = true; tb.setPointerCapture(e.pointerId); setX(e); });
tb.addEventListener('pointermove', e => { if (drag) setX(e); });
tb.addEventListener('pointerup', () => drag = false);

/* faq */
$$('.fq button').forEach(b => b.onclick = () => { const f = b.parentElement, on = !f.classList.contains('on'); $$('.fq').forEach(x => { x.classList.remove('on'); x.querySelector('button').setAttribute('aria-expanded', false); }); if (on) { f.classList.add('on'); b.setAttribute('aria-expanded', true); } });

/* newsletter */
$('#nform').addEventListener('submit', e => { e.preventDefault(); $('#nok').textContent = 'You’re in. Your first letter is on its way.'; e.target.reset(); });
})();
