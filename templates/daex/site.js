(() => {
  const D = window.D, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => 1 - Math.pow(1 - t, 3);
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const mob = () => innerWidth <= 640;
  let VH = innerHeight, SY = 0;

  /* ---------- smooth scroll (wheel); touch keeps native momentum ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) lenis = new Lenis({ lerp: .08, wheelMultiplier: .9, smoothWheel: true, syncTouch: false });
  const nav = $('#nav'), menu = $('.menu'), sheet = $('.sheet');
  const closeMenu = () => { sheet.classList.remove('on'); menu.setAttribute('aria-expanded', 'false'); sheet.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); };
  menu.addEventListener('click', () => { const o = !sheet.classList.contains('on'); sheet.classList.toggle('on', o); menu.setAttribute('aria-expanded', o); sheet.setAttribute('aria-hidden', !o); lenis && (o ? lenis.stop() : lenis.start()); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'); const t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); lenis ? lenis.scrollTo(h === '#top' ? 0 : t, { duration: 1.6, easing: t => 1 - Math.pow(1 - t, 4) }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* ---------- cached geometry ---------- */
  const GEO = new Map();
  const remeasure = () => { const y = scrollY; GEO.forEach((v, el) => { const r = el.getBoundingClientRect(); v.t = r.top + y; v.h = r.height; }); };
  const box = el => { let v = GEO.get(el); if (!v) { const r = el.getBoundingClientRect(); v = { t: r.top + scrollY, h: r.height }; GEO.set(el, v); } return { top: v.t - SY, bottom: v.t - SY + v.h, height: v.h }; };

  /* ---------- counters ---------- */
  const count = (el, to, dec, suf, dur = 1600) => { const t0 = performance.now(); const step = t => { const k = ease(clamp((t - t0) / dur)); el.textContent = (to * k).toFixed(dec) + suf; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const el = e.target; el.classList.add('in'); if (el._on) el._on(); io.unobserve(el); }), { threshold: .2, rootMargin: '0px 0px -6% 0px' });

  /* ================= HERO ================= */
  const hero = $('#ride'), hword = $('.hword'), stage = $('#stage'), l1 = $('.l1'), l2 = $('.l2'), spotsEl = $('#spots');
  spotsEl.innerHTML = D.hotspots.map((h, i) => `<div class="spot" style="--x:${h.x};--y:${h.y};--i:${i}"><button aria-label="${h.t}"></button><div class="tip glass"><b>${h.t}</b><span>${h.d}</span></div></div>`).join('');
  const spots = $$('.spot', spotsEl);
  spots.forEach(s => $('button', s).addEventListener('click', e => { e.stopPropagation(); const o = !s.classList.contains('on'); spots.forEach(x => x.classList.remove('on')); s.classList.toggle('on', o); }));
  document.addEventListener('click', () => spots.forEach(x => x.classList.remove('on')));
  const specs = $('#specs');
  specs.innerHTML = D.specs.map(s => `<div class="sp"><b data-n="${s.n}" data-d="${s.d}" data-s="${s.suf}">0${s.suf}</b><span>${s.label}</span></div>`).join('');
  const start = () => { document.body.classList.add('loaded'); setTimeout(() => $$('b', specs).forEach(b => count(b, +b.dataset.n, +b.dataset.d, b.dataset.s, 1800)), 1300); };
  const himg = $('#hmoto img'); himg.complete ? requestAnimationFrame(start) : himg.addEventListener('load', start);
  let mx = 0, smx = 0;
  if (fine) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; }, { passive: true });
  function heroFrame() {
    const r = box(hero); if (r.bottom < 0) return;
    smx = lerp(smx, mx, .06);
    if (mob()) { const q = clamp(-r.top / r.height); stage.style.transform = `translate3d(0,${q * -40}px,0)`; return; }
    const p = clamp(-r.top / (r.height - VH)), dr = ease(clamp((p - .08) / .8));
    hword.style.transform = `translate3d(0,${dr * 17}vh,0)`;
    l1.style.transform = `translate3d(${smx * -1}vw,0,0)`;
    l2.style.transform = `translate3d(${smx * 1}vw,${(1 - dr) * 2}vh,0)`;
    hword.classList.toggle('fill', dr > .55);
    stage.style.transform = `translate3d(calc(${dr * 82}vw + ${smx * 18}px),${dr * 4}vh,0) rotate(${dr * -1.5}deg)`;
    spotsEl.style.opacity = 1 - clamp(p * 6);
  }

  /* ================= IMPACT ================= */
  const bigstats = $('#bigstats');
  bigstats.innerHTML = D.impact.map(s => `<div class="bs"><b>0${s.suf}</b><span>${s.label}</span></div>`).join('');
  $$('.bs', bigstats).forEach((el, i) => { el._on = () => count($('b', el), D.impact[i].n, 0, D.impact[i].suf, 2000); io.observe(el); });

  /* ================= BUILD ================= */
  const tiles = $('#tiles');
  tiles.innerHTML = D.details.map((d, i) => `<article class="tile"><img src="${d.img}" alt="${d.t}" loading="lazy"><img class="lit" src="${d.img}" alt="" loading="lazy" aria-hidden="true"><div class="tcap glass"><small>0${i + 1}</small><b>${d.t}</b><span>${d.d}</span></div></article>`).join('');
  $$('.tile', tiles).forEach(t => { io.observe(t); if (fine) t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(); t.style.setProperty('--mx', e.clientX - r.left + 'px'); t.style.setProperty('--my', e.clientY - r.top + 'px'); }); });

  /* ================= RANGE PLANNER ================= */
  const NS = 'http://www.w3.org/2000/svg';
  /* contour lines: deterministic wavy rings around three hills */
  const topo = $('#topo'); let tp = '';
  const hills = [[260, 160, 1.1], [820, 380, 1.3], [1050, 120, .8]];
  hills.forEach(([cx, cy, s], h) => { for (let k = 1; k <= 9; k++) { let d = ''; const R = k * 34 * s; for (let a = 0; a <= 64; a++) { const t = a / 64 * Math.PI * 2; const w = 1 + .16 * Math.sin(t * 3 + h * 2 + k * .3) + .08 * Math.sin(t * 5 + k); d += (a ? 'L' : 'M') + (cx + Math.cos(t) * R * w * 1.4).toFixed(1) + ' ' + (cy + Math.sin(t) * R * w).toFixed(1); } tp += `<path d="${d}Z"/>`; } });
  topo.innerHTML = tp;
  const RD = 'M470 480 C 560 480 600 420 660 400 S 760 440 820 380 S 860 250 930 230 S 1040 300 1080 220 S 1100 120 1060 90';
  const rbase = $('#rbase'), rlive = $('#rlive'), rdot = $('#rdot'), rplaces = $('#rplaces');
  rbase.setAttribute('d', RD); rlive.setAttribute('d', RD);
  if (innerWidth <= 900) $$('.planner svg').forEach(s => s.setAttribute('preserveAspectRatio', 'xMaxYMid slice'));
  const L = rlive.getTotalLength();
  rlive.style.strokeDasharray = L; rlive.style.strokeDashoffset = L;
  const at = km => rlive.getPointAtLength(clamp(km / D.maxRange) * L);
  const home = at(0);
  rplaces.innerHTML = `<g class="pl ok"><circle cx="${home.x}" cy="${home.y}" r="8"/><text x="${home.x - 18}" y="${home.y + 5}" text-anchor="end">HOME</text></g>` + D.places.map(p => { const q = at(p.km); return `<g class="pl" data-km="${p.km}"><circle cx="${q.x}" cy="${q.y}" r="8"/><text x="${q.x - 18}" y="${q.y + 5}" text-anchor="end">${p.name.toUpperCase()} · ${p.km} KM</text></g>`; }).join('');
  const pls = $$('.pl[data-km]', rplaces);
  const plist = document.createElement('div'); plist.className = 'plist';
  plist.innerHTML = D.places.map(p => `<span data-km="${p.km}">${p.name} <i>${p.km} km</i></span>`).join('');
  $('.ctrl').append(plist); const pcs = $$('span', plist);
  const modesEl = $('#modes'); let mode = 1;
  modesEl.innerHTML = D.modes.map((m, i) => `<button role="radio" aria-checked="${i === mode}" data-i="${i}">${m.name}</button>`).join('') + '<i></i>';
  const segI = $('i', modesEl), charge = $('#charge'), pct = $('#pct'), kmEl = $('#km'), reach = $('#reach');
  let shown = 0, target = 0, animFrom = 0, animT = 0, planned = false;
  function plan() {
    const m = D.modes[mode], c = +charge.value;
    target = Math.round(D.maxRange * c / 100 * m.k);
    pct.textContent = c + '%'; charge.style.setProperty('--v', (c - 10) / 90 * 100 + '%');
    segI.style.transform = `translateX(${mode * 100}%)`;
    $$('button', modesEl).forEach((b, i) => b.setAttribute('aria-checked', i === mode));
    const ok = D.places.filter(p => p.km <= target), nxt = D.places.find(p => p.km > target);
    reach.textContent = (ok.length ? `Reaches ${ok[ok.length - 1].name.toLowerCase()}.` : 'A short hop today.') + (nxt ? ` ${nxt.km - target} km short of ${nxt.name.toLowerCase()}.` : ' Every stop on the map, with charge to spare.');
    animFrom = shown; animT = performance.now();
  }
  modesEl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; mode = +b.dataset.i; plan(); });
  charge.addEventListener('input', plan);
  const planner = $('.planner'); planner._on = () => { planned = true; plan(); }; io.observe(planner);
  function rangeFrame(t) {
    if (!planned) return;
    const k = ease(clamp((t - animT) / 900)); const v = lerp(animFrom, target, k);
    if (Math.abs(v - shown) < .01 && k >= 1) return;
    shown = v; kmEl.textContent = Math.round(v);
    const len = clamp(v / D.maxRange) * L;
    rlive.style.strokeDashoffset = L - len;
    const q = rlive.getPointAtLength(len); rdot.setAttribute('cx', q.x); rdot.setAttribute('cy', q.y);
    pls.forEach(p => p.classList.toggle('ok', v >= +p.dataset.km));
    pcs.forEach(p => p.classList.toggle('ok', v >= +p.dataset.km));
  }

  /* ================= MODELS ================= */
  const models = $('#models'), mstage = $('#mstage'), mword = $('#mword');
  const lines = $('#lines'); let lp = '';
  for (let k = 0; k < 18; k++) { let d = ''; for (let x = 0; x <= 1200; x += 40) { const y = 40 + k * 40 + Math.sin(x / 180 + k * .5) * 28 + Math.sin(x / 70 + k) * 6; d += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1); } lp += `<path d="${d}"/>`; }
  lines.innerHTML = lp;
  const mm = D.models.map((m, i) => { const el = document.createElement('div'); el.className = 'mm'; el.innerHTML = `<img src="img/m/${m.id}.webp" alt="daex ${m.name} in ${m.colour}" loading="lazy">`; el.style.opacity = i ? 0 : 1; mstage.append(el); return el; });
  const sw = $('#swatches');
  sw.innerHTML = D.models.map((m, i) => `<button role="radio" aria-checked="${!i}" aria-label="${m.colour}" style="--c:${m.hex}" data-i="${i}"></button>`).join('');
  let cur = 0, busy = false;
  function show(i, dir) {
    if (i === cur || busy) return; busy = true;
    const m = D.models[i], out = mm[cur], inn = mm[i], d = dir || (i > cur ? 1 : -1);
    const o = { duration: 1100, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' };
    out.animate([{ transform: 'none', opacity: 1 }, { transform: `translate3d(${-d * 70}%,0,0) rotate(${-d * 1.5}deg)`, opacity: 0 }], o);
    inn.animate([{ transform: `translate3d(${d * 70}%,0,0) rotate(${d * 1.5}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { ...o, delay: 120 }).onfinish = () => busy = false;
    mword.animate([{ opacity: 1, transform: 'translate(-50%,-50%)' }, { opacity: 0, transform: `translate(${-50 - d * 8}%,-50%)` }], { duration: 400, easing: 'ease-in', fill: 'forwards' }).onfinish = () => {
      mword.textContent = m.colour; models.style.setProperty('--mc', m.hex);
      mword.animate([{ opacity: 0, transform: `translate(${-50 + d * 8}%,-50%)` }, { opacity: 1, transform: 'translate(-50%,-50%)' }], { duration: 800, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });
    };
    cur = i; info();
  }
  function info() { const m = D.models[cur]; $('#mname').textContent = `daex ${m.name} · ${m.colour}`; $('#mnote').textContent = m.note; $('#mprice').textContent = m.price; $$('button', sw).forEach((b, i) => b.setAttribute('aria-checked', i === cur)); }
  info();
  sw.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); });
  $('#mprev').addEventListener('click', () => show((cur + D.models.length - 1) % D.models.length, -1));
  $('#mnext').addEventListener('click', () => show((cur + 1) % D.models.length, 1));
  let sx = null; mstage.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  mstage.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) dx < 0 ? $('#mnext').click() : $('#mprev').click(); sx = null; });

  /* ================= REVIEW ================= */
  $('#rq').textContent = D.review.q; $('#rwho').textContent = D.review.who; $('#rwhere').textContent = D.review.where;
  io.observe($('#rcard'));
  const review = $('#review'), rimg = $('.rimg');
  function reviewFrame() { const r = box(review); if (r.bottom < 0 || r.top > VH) return; const p = (r.top + r.height / 2 - VH / 2) / VH; rimg.firstElementChild.style.transform = `translate3d(0,${p * 6}%,0) scale(1.12)`; }

  /* ================= RESERVE ================= */
  $('#join').addEventListener('submit', e => { e.preventDefault(); $('#ok').textContent = 'You are on the list. We will be in touch.'; e.target.reset(); });

  $$('.rv').forEach(el => io.observe(el));

  /* ================= LOOP ================= */
  let lastY = 0;
  function frame(t) {
    if (lenis) lenis.raf(t);
    const y = lenis ? lenis.scroll : scrollY; SY = y;
    if (!sheet.classList.contains('on')) { if (y > lastY + 4 && y > VH * .5) nav.classList.add('hide'); else if (y < lastY - 4 || y < VH * .5) nav.classList.remove('hide'); }
    lastY = y;
    heroFrame(); rangeFrame(t); reviewFrame();
    requestAnimationFrame(frame);
  }
  const layout = () => { VH = innerHeight; remeasure(); };
  addEventListener('resize', layout); new ResizeObserver(remeasure).observe(document.body); addEventListener('load', layout);
  requestAnimationFrame(frame);
})();
