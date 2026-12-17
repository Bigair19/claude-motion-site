(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const B = window.B, F = B.flavours;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const lerp = (a, b, t) => a + (b - a) * t;
  const oc = t => 1 - Math.pow(1 - t, 3);
  const mob = () => innerWidth <= 640;
  const vw = () => document.documentElement.clientWidth || innerWidth;
  let VW = vw(), VH = innerHeight, SY = 0;
  /* label band position on the bottle render (fractions of the cut-out) */
  const LB = window.BLABEL || {}, LABEL0 = { ar: .357 };

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) lenis = new Lenis({ lerp: .075, wheelMultiplier: .9, smoothWheel: true, syncTouch: false });
  const goTo = h => { const t = $(h); if (!t) return; lenis ? lenis.scrollTo(h === '#top' ? 0 : t, { duration: 1.5, easing: t => 1 - Math.pow(1 - t, 4) }) : t.scrollIntoView({ behavior: 'smooth' }); };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h.length < 2) return; e.preventDefault(); closeMenu(); goTo(h); }));
  const nav = $('#nav'), menu = $('.menu'), sheet = $('.sheet');
  function closeMenu() { sheet.classList.remove('on'); menu.setAttribute('aria-expanded', 'false'); lenis && lenis.start(); }
  menu.addEventListener('click', () => { const o = !sheet.classList.contains('on'); sheet.classList.toggle('on', o); menu.setAttribute('aria-expanded', o); lenis && (o ? lenis.stop() : lenis.start()); });

  /* cached geometry */
  const GEO = new Map();
  const remeasure = () => { const y = scrollY; GEO.forEach((v, el) => { const r = el.getBoundingClientRect(); v.t = r.top + y; v.h = r.height; }); };
  const box = el => { let v = GEO.get(el); if (!v) { const r = el.getBoundingClientRect(); v = { t: r.top + scrollY, h: r.height }; GEO.set(el, v); } return { top: v.t - SY, bottom: v.t - SY + v.h, height: v.h }; };

  /* reveals */
  $$('h2.rv').forEach(h => {
    const tmp = document.createElement('div'); tmp.innerHTML = h.innerHTML; const out = [];
    tmp.childNodes.forEach(n => n.textContent.split(/\s+/).filter(Boolean).forEach(w => out.push(n.nodeType === 3 ? `<span class="w"><span>${w}</span></span>` : `<span class="w"><span><em>${w}</em></span></span>`)));
    h.innerHTML = out.join(' '); $$('.w>span', h).forEach((s, i) => s.style.transitionDelay = i * .06 + 's');
  });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('.rv').forEach(el => io.observe(el));

  /* bottle + label builder */
  const styleBottle = (el, f) => { el.style.setProperty('--ar', (LB[f.id] || LABEL0).ar); };
  const bottleHTML = f => `<div class="bottle"><img src="img/b/${f.id}.webp" alt="A bottle of brim ${f.name}" loading="lazy" draggable="false"></div>`;

  /* bag */
  const bag = $('#bag'), bagn = $('#bagn'), toast = $('#toast'); let nBag = 0, tT = 0;
  function addToBag(f, fromEl) {
    nBag++; bagn.textContent = nBag; bag.setAttribute('aria-label', `Bag, ${nBag} items`);
    bag.classList.remove('bump'); void bag.offsetWidth; bag.classList.add('bump');
    toast.textContent = `Added ${f.name} to your bag`; toast.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => toast.classList.remove('on'), 1800);
    if (fromEl && !reduce) {
      const r = fromEl.getBoundingClientRect(), b = bag.getBoundingClientRect();
      const im = document.createElement('img'); im.src = `img/b/${f.id}.webp`; im.className = 'fly';
      const w = Math.min(90, r.width * .5); Object.assign(im.style, { width: w + 'px', left: r.left + r.width / 2 - w / 2 + 'px', top: r.top + r.height * .2 + 'px' });
      document.body.append(im);
      requestAnimationFrame(() => requestAnimationFrame(() => { im.style.transform = `translate(${b.left + b.width / 2 - (r.left + r.width / 2)}px,${b.top - r.top - r.height * .2}px) scale(.18) rotate(30deg)`; im.style.opacity = .4; }));
      setTimeout(() => im.remove(), 950);
    }
  }

  /* ================= HERO ================= */
  const hero = $('#hero'), flood = $('#flood'), word = $('#word'), hb = $('#hb'), hfr = $('#hfruits'), dots = $('#dots');
  const hname = $('#hname'), hnotes = $('#hnotes'), hbuy = $('#hbuy');
  const SLOTS = [{ x: 18, y: 24, s: 150, z: 1.2 }, { x: 80, y: 20, s: 130, z: 1 }, { x: 24, y: 64, s: 120, z: .8 }, { x: 76, y: 62, s: 160, z: 1.4 }, { x: 64, y: 34, s: 80, z: .4, b: 3, o: .8 }, { x: 9, y: 84, s: 190, z: 1.8, b: 8, o: .85 }, { x: 92, y: 86, s: 130, z: .6, b: 5, o: .7 }];
  let cur = 0, busy = false, auto = 0;
  F.forEach((f, i) => { const d = document.createElement('button'); d.className = 'dot'; d.style.setProperty('--c', f.bg); d.setAttribute('role', 'tab'); d.setAttribute('aria-label', f.name); d.addEventListener('click', () => go(i)); dots.append(d); });
  const dEls = $$('.dot', dots);
  function fruitsFor(f) {
    return SLOTS.map((s, k) => { const im = document.createElement('img'); im.className = 'hf'; im.src = `img/fruit/${f.fruits[k % f.fruits.length]}.webp`; im.alt = '';
      im.style.left = `calc(${s.x}% - ${s.s / 2}px)`; im.style.top = `calc(${s.y}% - ${s.s / 2}px)`; im.style.setProperty('--s', s.s + 'px'); if (s.b) im.style.setProperty('--b', s.b + 'px'); if (s.o) im.style.setProperty('--o', s.o);
      im.dataset.z = s.z; im.dataset.r = (k % 2 ? 1 : -1) * (10 + k * 6); return im; });
  }
  let FR = [];
  function setInfo(f) { hname.textContent = f.name; hnotes.textContent = f.notes; $('em', hbuy).textContent = '$' + f.price.toFixed(2); dEls.forEach((d, i) => d.classList.toggle('on', F[i] === f)); document.documentElement.style.setProperty('--accent', f.cap); }
  function first() {
    const f = F[0]; hero.style.setProperty('--bg', f.bg); styleBottle(hb, f); setInfo(f);
    FR = fruitsFor(f); FR.forEach((im, k) => { hfr.append(im); im.animate([{ transform: 'scale(0) rotate(-40deg)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 1100, delay: 200 + k * 70, easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'backwards' }); });
    word.firstElementChild.animate([{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1200, easing: 'cubic-bezier(.16,1,.3,1)' });
    hb.animate([{ transform: 'translateY(60px) scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1300, easing: 'cubic-bezier(.16,1,.3,1)' });
  }
  async function go(i, dir = 1) {
    i = (i + F.length) % F.length; if (busy || i === cur) return; busy = true;
    if (i < cur && dir === 1 && !(cur === F.length - 1 && i === 0)) dir = -1;
    const f = F[i]; cur = i; resetAuto();
    flood.style.setProperty('--to', f.bg);
    const fl = flood.animate([{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }], { duration: 900, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
    // word swap
    const old = word.firstElementChild, nw = document.createElement('span'); nw.textContent = f.word;
    old.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(-30%) rotate(${-4 * dir}deg)`, opacity: 0 }], { duration: 500, easing: 'cubic-bezier(.7,0,.84,0)', fill: 'forwards' }).finished.then(() => { old.remove(); });
    setTimeout(() => { word.append(nw); old.style.position = 'absolute'; nw.animate([{ transform: `translateY(40%) rotate(${4 * dir}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' }); }, 380);
    // fruits out
    FR.forEach((im, k) => { const dx = (parseFloat(im.style.left) > 50 ? 1 : -1); im.animate([{ opacity: im.style.opacity || 1 }, { transform: `translate(${dx * 160}px,-120px) rotate(${dx * 90}deg) scale(.3)`, opacity: 0 }], { duration: 600, delay: k * 25, easing: 'cubic-bezier(.7,0,.84,0)', fill: 'forwards' }).finished.then(() => im.remove()); });
    // bottle spin
    await hb.animate([{ transform: 'none' }, { transform: `rotateY(${90 * dir}deg) scale(.92)` }], { duration: 420, easing: 'cubic-bezier(.7,0,.84,0)', fill: 'forwards' }).finished;
    $('img', hb).src = `img/b/${f.id}.webp`; $('img', hb).alt = `A bottle of brim ${f.name}`; styleBottle(hb, f); setInfo(f);
    hb.animate([{ transform: `rotateY(${-90 * dir}deg) scale(.92)` }, { transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'forwards' });
    FR = fruitsFor(f); FR.forEach((im, k) => { hfr.append(im); im.animate([{ transform: `translateY(80px) scale(.2) rotate(${-im.dataset.r}deg)`, opacity: 0 }, { transform: 'none', opacity: +(im.style.getPropertyValue('--o') || 1) }], { duration: 1000, delay: 120 + k * 60, easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'backwards' }); });
    await fl.finished; hero.style.setProperty('--bg', f.bg); fl.cancel(); busy = false;
  }
  $('#prev').addEventListener('click', () => go(cur - 1, -1));
  $('#next').addEventListener('click', () => go(cur + 1, 1));
  hbuy.addEventListener('click', () => addToBag(F[cur], hb));
  addEventListener('keydown', e => { if (box(hero).bottom < 100) return; if (e.key === 'ArrowRight') go(cur + 1, 1); if (e.key === 'ArrowLeft') go(cur - 1, -1); });
  let sx = null; hero.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') sx = e.clientX; });
  hero.addEventListener('pointerup', e => { if (sx == null) return; const d = e.clientX - sx; sx = null; if (Math.abs(d) > 50) go(cur + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); });
  function resetAuto() { clearInterval(auto); if (!reduce) auto = setInterval(() => { if (box(hero).bottom > VH * .5 && !document.hidden) go(cur + 1, 1); }, 5200); }
  hero.addEventListener('pointerenter', () => clearInterval(auto)); hero.addEventListener('pointerleave', resetAuto);
  let mx = 0, my = 0, smx = 0, smy = 0;
  if (fine) addEventListener('pointermove', e => { mx = e.clientX / VW - .5; my = e.clientY / VH - .5; }, { passive: true });
  let stageEl;
  function heroFrame(now) {
    stageEl = stageEl || $('.stage');
    const r = box(hero); if (r.bottom < 0) return;
    smx = lerp(smx, mx, .06); smy = lerp(smy, my, .06);
    const p = clamp(-r.top / r.height);
    FR.forEach((im, k) => { const z = +im.dataset.z; im.style.translate = `${smx * 50 * z}px ${smy * 36 * z - p * 300 * z + Math.sin(now / 1500 + k) * 8}px`; im.style.rotate = `${+im.dataset.r + Math.sin(now / 2000 + k) * 6}deg`; });
    stageEl.style.transform = `translate3d(${smx * -14}px,${p * 120}px,0) rotate(${smx * 4}deg)`;
    word.style.transform = `translate(-50%,-50%) translate3d(${smx * 20}px,${p * 60}px,0)`;
  }

  /* ================= RANGE ================= */
  const grid = $('#grid');
  grid.innerHTML = F.map((f, i) => `<article class="fc up" style="--bg:${f.bg};--deep:${f.deep}" data-i="${i}"><span class="gw" aria-hidden="true">${f.word}</span>${bottleHTML(f)}
    <img class="fr a" src="img/fruit/${f.fruits[0]}.webp" alt=""><img class="fr b" src="img/fruit/${f.fruits[1]}.webp" alt=""><img class="fr c" src="img/fruit/${f.fruits[2]}.webp" alt="">
    <div class="meta"><div><h3>${f.name}</h3><small>${f.notes} · $${f.price.toFixed(2)}</small></div><button class="add" aria-label="Add ${f.name} to bag"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div></article>`).join('');
  $$('.fc', grid).forEach((c, i) => { styleBottle($('.bottle', c), F[i]); c.style.transitionDelay = (i % 3) * .08 + 's'; io.observe(c);
    $('.add', c).addEventListener('click', e => { e.stopPropagation(); addToBag(F[i], $('.bottle', c)); });
    c.addEventListener('click', () => { goTo('#top'); setTimeout(() => go(i), 500); }); });
  if (!fine) { const po = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('pop', e.isIntersecting)), { threshold: .6 }); $$('.fc', grid).forEach(c => po.observe(c)); }

  /* ================= INSIDE ================= */
  const inside = $('#inside'), layersG = $('#layers'), istats = $('#istats'), ilist = $('#ilist');
  const MIX = [{ name: 'Apple', img: 'apple', c: '#EAD9A6', pct: 40 }, { name: 'Blueberry', img: 'blueberry', c: '#5A48B5', pct: 35 }, { name: 'Raspberry', img: 'raspberry', c: '#D6355E', pct: 25 }];
  istats.innerHTML = B.stats.map(s => `<div class="st"><b data-n="${s.n}" data-s="${s.suf}">0${s.suf}</b><span>${s.label}</span></div>`).join('');
  ilist.innerHTML = MIX.map(m => `<div class="ing"><img src="img/fruit/${m.img}.webp" alt=""><span>${m.pct}% ${m.name.toLowerCase()}</span><i style="--c:${m.c}"></i></div>`).join('');
  const ings = $$('.ing', ilist), stB = $$('.st b', istats);
  const NS = 'http://www.w3.org/2000/svg';
  const lp = MIX.map(m => { const p = document.createElementNS(NS, 'path'); p.setAttribute('fill', m.c); layersG.append(p); return p; });
  const Y0 = 400, Y1 = 30;
  function wavePath(yTop, yBot, ph, amp) {
    let d = `M0 ${yBot} L0 ${yTop}`; for (let x = 0; x <= 200; x += 20) d += ` L${x} ${yTop + Math.sin(x / 26 + ph) * amp}`;
    return d + ` L200 ${yBot} Z`;
  }
  function insideFrame(now) {
    const r = box(inside); if (r.bottom < 0 || r.top > VH) return;
    const p = mob() ? clamp((VH * .85 - r.top) / (r.height * .8)) : clamp(-r.top / (r.height - VH)), fill = oc(seg(p, .05, .8));
    let acc = 0;
    MIX.forEach((m, i) => {
      const a = acc / 100, b = (acc + m.pct) / 100; acc += m.pct;
      const f = clamp((fill - a) / (b - a));
      const yb = lerp(Y0, Y1, a), yt = lerp(Y0, Y1, a + (b - a) * f);
      lp[i].setAttribute('d', f > 0 ? wavePath(yt, yb + 2, now / 500 + i, f < 1 ? 5 : 2.5) : '');
      ings[i].classList.toggle('on', fill > a + .02);
    });
    stB.forEach((b, i) => { const t = oc(seg(p, .12 + i * .14, .5 + i * .14)), n = +b.dataset.n; b.textContent = (n ? Math.round(n * t) : 0) + b.dataset.s; b.parentElement.style.opacity = .25 + t * .75; });
  }

  /* ================= MADE ================= */
  const made = $('#made'), mpin = $('#mpin'), mst = $('#msteps'), mvs = $$('.mv'), mbar = $('#mbar'), bignum = $('#bignum');
  mst.innerHTML = B.steps.map(s => `<div class="ms"><small>STEP ${s.n}</small><h3>${s.t}</h3><p>${s.d}</p></div>`).join('');
  const mss = $$('.ms', mst); styleBottle($('.mb'), F[3]);
  const mvisEl = $('#mvis');
  /* mobile: three stacked step cards, each with its own picture */
  const mcards = document.createElement('div'); mcards.className = 'mcards'; mcards.id = 'mcards';
  B.steps.forEach((s, i) => { const c = document.createElement('div'); c.className = 'mcard'; c.style.setProperty('--cbg', s.bg);
    c.innerHTML = `<small>STEP ${s.n}</small><h3>${s.t}</h3><p>${s.d}</p><span class="cnum" aria-hidden="true">${s.n}</span>`;
    const v = mvs[i].cloneNode(true); v.className = 'mv cv v' + i; c.append(v); mcards.append(c); });
  mpin.append(mcards);
  const cio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); cio.unobserve(e.target); } }), { threshold: .25 });
  $$('.mcard', mcards).forEach(c => cio.observe(c));
  let mk = -1;
  function madeFrame() {
    if (mob()) return;
    const r = box(made); if (r.bottom < 0 || r.top > VH) return;
    const p = clamp(-r.top / (r.height - VH)), k = Math.min(2, Math.floor(p * 3 + 1e-4));
    mbar.style.width = p * 100 + '%';
    if (k !== mk) {
      mss.forEach((s, i) => { s.classList.toggle('on', i === k); s.classList.toggle('up', i < k); });
      mvs.forEach((v, i) => v.classList.toggle('on', i === k));
      mpin.style.setProperty('--mbg', B.steps[k].bg); mpin.style.transition = 'background-color .8s';
      bignum.textContent = B.steps[k].n; bignum.animate([{ transform: 'translateY(30%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 800, easing: 'cubic-bezier(.16,1,.3,1)' });
      mk = k;
    }
    mvisEl.style.transform = `translate3d(0,${(p * 3 % 1 - .5) * -30}px,0)`;
  }

  /* ================= SUBSCRIBE ================= */
  const plansEl = $('#plans'), fridge = $('.fridge'), shelves = [$('#sh0'), $('#sh1'), $('#sh2')], fcount = $('#fcount');
  plansEl.innerHTML = B.plans.map((p, i) => `<button class="plan up" role="radio" aria-checked="false" data-i="${i}">${p.hot ? '<span class="tag">Most popular</span>' : ''}<span class="pn">${p.name}</span><span class="pp">$${p.per}<small> / week</small></span><span class="pb">${p.n} bottles</span><ul>${p.perks.map(x => `<li>${x}</li>`).join('')}</ul></button>`).join('');
  const pls = $$('.plan', plansEl); pls.forEach((b, i) => { io.observe(b); b.style.transitionDelay = i * .08 + 's'; b.addEventListener('click', () => pick(i)); });
  let minis = [];
  for (let s = 0; s < 3; s++) for (let k = 0; k < 8; k++) { const d = document.createElement('div'); d.className = 'mini'; const f = F[(s * 8 + k) % F.length]; d.innerHTML = `<img src="img/b/${f.id}.webp" alt="">`; shelves[s].append(d); minis.push(d); }
  function pick(i) {
    pls.forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-checked', j === i); });
    const n = B.plans[i].n; let c = +fcount.textContent;
    minis.forEach((m, k) => { const on = k < n; m.style.transitionDelay = (on ? (k % 8) * .05 + Math.floor(k / 8) * .12 : 0) + 's'; m.classList.toggle('in', on && fridge.classList.contains('open')); });
    const t0 = performance.now(), from = c; const tick = t => { const q = Math.min(1, (t - t0) / 700); fcount.textContent = Math.round(lerp(from, n, oc(q))); if (q < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
    fridge.dataset.n = n;
  }
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { fridge.classList.add('open'); setTimeout(() => pick(+(fridge.dataset.i || 1)), 500); o.disconnect(); } }), { threshold: .45 }).observe(fridge);
  pls[1].classList.add('on'); pls[1].setAttribute('aria-checked', 'true');

  /* ================= REVIEWS ================= */
  const fb = id => F.find(f => f.id === id);
  const card = r => { const f = fb(r.f); return `<figure class="rc" style="--bg:${f.bg}"><q>${r.q}</q><span class="stars" aria-label="5 stars">★★★★★</span><small>${r.who}</small><img class="rb" src="img/b/${f.id}.webp" alt=""></figure>`; };
  const half = Math.ceil(B.reviews.length / 2), r1 = $('#row1'), r2 = $('#row2');
  const fillRow = (el, arr) => { const h = arr.map(card).join(''); el.innerHTML = h + h + h; };
  fillRow(r1, B.reviews.slice(0, half).concat(B.reviews.slice(half))); fillRow(r2, B.reviews.slice(half).concat(B.reviews.slice(0, half)));
  const rows = [{ el: r1, x: 0, d: -1, hov: false }, { el: r2, x: 0, d: 1, hov: false }];
  rows.forEach(o => { o.el.addEventListener('pointerenter', () => o.hov = true); o.el.addEventListener('pointerleave', () => o.hov = false); });
  const revSec = $('#reviews');
  function rowsFrame(dt) {
    const rr = box(revSec); if (rr.bottom < 0 || rr.top > VH) return;
    const v = lenis ? Math.abs(lenis.velocity || 0) : 0;
    rows.forEach(o => { const w = o.w || (o.w = o.el.scrollWidth / 3); o.x += o.d * (o.hov ? .15 : .7 + v * .12) * dt / 16; if (o.x < -w) o.x += w; if (o.x > 0) o.x -= w; o.el.style.transform = `translate3d(${o.x}px,0,0)`; });
  }
  rows[1].x = -400;

  /* ================= FAQ ================= */
  $('#qs').innerHTML = B.faq.map(([q, a], i) => `<div class="q up" style="--qb:${F[i % F.length].bg}"><button aria-expanded="false" aria-controls="qa${i}">${q}<span class="pm" aria-hidden="true"></span></button><div class="ans" id="qa${i}"><div><p>${a}</p></div></div></div>`).join('');
  $$('.q').forEach((q, i) => { q.style.transitionDelay = i * .05 + 's'; io.observe(q); $('button', q).addEventListener('click', () => {
    const o = !q.classList.contains('open'); $$('.q.open').forEach(x => { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); });
    q.classList.toggle('open', o); $('button', q).setAttribute('aria-expanded', o); setTimeout(() => { lenis && lenis.resize(); remeasure(); }, 650); }); });
  $('#nf').addEventListener('submit', e => { e.preventDefault(); toast.textContent = 'You are on the list. Thank you!'; toast.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => toast.classList.remove('on'), 2200); e.target.reset(); });

  /* ================= FOOTER: fruit drops onto the logo ================= */
  const mega = $('#mega'), drops = $('#drops'), mw = $('.mw');
  const DF = ['strawberry', 'kiwi', 'banana', 'raspberry', 'mango', 'lime', 'blueberry'];
  let bodies = [], dropped = false; const PD = {};
  function drop() {
    if (dropped) return; dropped = true;
    const W = mega.clientWidth, s = mob() ? 64 : 110;
    bodies = DF.map((n, i) => { const el = document.createElement('img'); el.className = 'drop'; el.src = `img/fruit/${n}.webp`; el.alt = ''; el.style.setProperty('--s', s + 'px'); el.draggable = false; drops.append(el);
      return { el, r: s / 2, x: W * (.12 + i * .76 / (DF.length - 1)), y: -200 - i * 90, vx: (Math.random() - .5) * 2, vy: 0, a: 0, va: (Math.random() - .5) * 6, drag: false }; });
    bodies.forEach(b => {
      b.el.addEventListener('pointerdown', e => { b.drag = true; b.px = e.clientX; b.py = e.clientY; b.el.setPointerCapture(e.pointerId); });
      b.el.addEventListener('pointermove', e => { if (!b.drag) return; const dx = e.clientX - b.px, dy = e.clientY - b.py; b.x += dx; b.y += dy; b.vx = dx; b.vy = dy; b.px = e.clientX; b.py = e.clientY; });
      const up = () => { b.drag = false; }; b.el.addEventListener('pointerup', up); b.el.addEventListener('pointercancel', up);
    });
  }
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { drop(); o.disconnect(); } }), { threshold: .3 }).observe(mega);
  function physics(dt) {
    if (!bodies.length) return;
    const mr = box(mega); if (mr.bottom < 0 || mr.top > VH) return;
    if (!PD.W) { PD.W = mega.clientWidth; PD.H = mega.clientHeight; PD.m = mw.offsetHeight; }
    const W = PD.W, H = PD.H, floor = H - PD.m * .62, k = Math.min(2, dt / 16);
    bodies.forEach(b => {
      if (!b.drag) { b.vy += .55 * k; b.x += b.vx * k; b.y += b.vy * k; b.a += b.va * k; }
      if (b.y + b.r > floor) { b.y = floor - b.r; b.vy *= -.42; b.vx *= .9; b.va = b.vx * 2; if (Math.abs(b.vy) < 1) b.vy = 0; }
      if (b.x - b.r < 0) { b.x = b.r; b.vx *= -.6; } if (b.x + b.r > W) { b.x = W - b.r; b.vx *= -.6; }
      if (b.y - b.r < -400) { b.y = -400 + b.r; b.vy = 0; }
    });
    for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
      const a = bodies[i], b = bodies[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), m = a.r + b.r;
      if (d > 0 && d < m) { const o = (m - d) / 2, nx = dx / d, ny = dy / d; a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o; const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (rv < 0) { const im = rv * .5; a.vx += im * nx; a.vy += im * ny; b.vx -= im * nx; b.vy -= im * ny; } }
    }
    bodies.forEach(b => b.el.style.transform = `translate3d(${b.x - b.r}px,${b.y - b.r}px,0) rotate(${b.a}deg)`);
  }

  /* ================= LOOP ================= */
  let lastY = 0, lastT = performance.now();
  function frame(t) {
    if (lenis) lenis.raf(t);
    const y = lenis ? lenis.scroll : scrollY, dt = Math.min(48, t - lastT); lastT = t; SY = y;
    if (!sheet.classList.contains('on')) { if (y > lastY + 3 && y > VH * .6) nav.classList.add('hide'); else if (y < lastY - 3 || y < VH * .6) nav.classList.remove('hide'); }
    lastY = y;
    heroFrame(t); insideFrame(t); madeFrame(); rowsFrame(dt); physics(dt);
    requestAnimationFrame(frame);
  }
  function layout() { VW = vw(); VH = innerHeight; remeasure(); rows.forEach(o => o.w = 0); PD.W = 0; }
  addEventListener('resize', layout); new ResizeObserver(remeasure).observe(document.body);
  first(); resetAuto(); layout(); addEventListener('load', layout);
  requestAnimationFrame(frame);
})();
