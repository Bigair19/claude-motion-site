(() => {
  const Y = window.Y, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let VH = innerHeight, SY = 0;

  /* smooth scroll on wheel; touch keeps native momentum */
  let lenis = null;
  if (window.Lenis && !reduce) lenis = new Lenis({ lerp: .08, wheelMultiplier: .9, smoothWheel: true, syncTouch: false });
  const nav = $('#nav'), menu = $('.menu'), sheet = $('.sheet');
  const closeMenu = () => { sheet.classList.remove('on'); sheet.setAttribute('aria-hidden', 'true'); menu.setAttribute('aria-expanded', 'false'); lenis && lenis.start(); };
  menu.addEventListener('click', () => { const o = !sheet.classList.contains('on'); sheet.classList.toggle('on', o); sheet.setAttribute('aria-hidden', !o); menu.setAttribute('aria-expanded', o); lenis && (o ? lenis.stop() : lenis.start()); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); lenis ? lenis.scrollTo(h === '#top' ? 0 : t, { duration: 1.6, easing: t => 1 - Math.pow(1 - t, 4) }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  const GEO = new Map();
  const remeasure = () => { const y = scrollY; GEO.forEach((v, el) => { const r = el.getBoundingClientRect(); v.t = r.top + y; v.h = r.height; }); };
  const box = el => { let v = GEO.get(el); if (!v) { const r = el.getBoundingClientRect(); v = { t: r.top + scrollY, h: r.height }; GEO.set(el, v); } return { top: v.t - SY, bottom: v.t - SY + v.h, height: v.h }; };
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target); }), { threshold: .18, rootMargin: '0px 0px -6% 0px' });

  /* ============ HERO: paper layers move at different speeds ============ */
  const hero = $('#hero'), lsky = $('#lsky'), lmtn = $('#lmtn'), lbr = $('#lbr'), hcopy = $('#hcopy');
  const first = $('#lsky img'); const go = () => document.body.classList.add('loaded');
  first.complete ? requestAnimationFrame(go) : first.addEventListener('load', go);
  let mx = 0, smx = 0;
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; }, { passive: true });
  function heroFrame() {
    const r = box(hero); if (r.bottom < 0) return;
    smx = lerp(smx, mx, .05);
    const p = clamp(-r.top / r.height);
    lsky.style.transform = `translate3d(${smx * -10}px,${p * 26}%,0)`;
    lmtn.style.transform = `translate3d(${smx * -26}px,${p * 10}%,0)`;
    lbr.style.transform = `translate3d(${smx * -46}px,${p * -30}%,0)`;
    hcopy.style.transform = `translate3d(-50%,${p * 40}%,0)`; hcopy.style.opacity = 1 - clamp(p * 1.6);
  }

  /* ============ STORY ============ */
  $('#facts').innerHTML = [['18', 'Folds in every soup dumpling'], ['3', 'Days to air-dry each duck'], ['100', 'Silk lanterns overhead']].map(f => `<li><b>${f[0]}</b>${f[1]}</li>`).join('');
  const cloud = $('#cloud'), cimg = $('.cin img'); io.observe(cloud);
  function storyFrame() { const r = box(cloud); if (r.bottom < 0 || r.top > VH) return; const p = (r.top + r.height / 2 - VH / 2) / VH; cimg.style.transform = `translate3d(0,${-8 + p * 10}%,0)`; }

  /* ============ SIGNATURE: lazy Susan ============ */
  const spin = $('#spin'), susan = $('#susan'), N = Y.dishes.length, step = 360 / N;
  spin.innerHTML = Y.dishes.map((d, i) => `<div class="dish" style="transform:rotate(${i * step}deg) translateY(72%) rotate(${-i * step}deg)"><img src="${d.img}" alt="${d.t}" loading="lazy" draggable="false"></div>`).join('');
  const dishes = $$('.dish', spin), dcard = $('.dcard');
  let ang = 0, target = 0, cur = -1, drag = null, vel = 0;
  const setInfo = i => { if (i === cur) return; cur = i; const d = Y.dishes[i]; $('#dname').textContent = d.t; $('#dprice').textContent = d.p; $('#ddesc').textContent = d.d; dcard.classList.remove('sw'); void dcard.offsetWidth; dcard.classList.add('sw'); dishes.forEach((x, j) => x.classList.toggle('on', j === i)); };
  const front = a => ((Math.round(-a / step) % N) + N) % N;
  const snap = () => { target = Math.round(target / step) * step; };
  $('#snext').addEventListener('click', () => { target = Math.round(target / step) * step - step; });
  $('#sprev').addEventListener('click', () => { target = Math.round(target / step) * step + step; });
  const center = () => { const r = susan.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const angleAt = e => { const [cx, cy] = center(); return Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI; };
  susan.addEventListener('pointerdown', e => { drag = { a: angleAt(e), t: target, x: e.clientX, last: performance.now() }; susan.setPointerCapture(e.pointerId); vel = 0; });
  susan.addEventListener('pointermove', e => { if (!drag) return; let d = angleAt(e) - drag.a; if (d > 180) d -= 360; if (d < -180) d += 360; const nt = drag.t + d; vel = nt - target; target = nt; });
  const end = () => { if (!drag) return; drag = null; target += vel * 6; snap(); };
  susan.addEventListener('pointerup', end); susan.addEventListener('pointercancel', end);
  susan.addEventListener('keydown', e => { if (e.key === 'ArrowRight') $('#snext').click(); if (e.key === 'ArrowLeft') $('#sprev').click(); });
  let idleT = performance.now();
  function susanFrame(t) {
    const r = box(susan); if (r.bottom < 0 || r.top > VH) return;
    if (!drag && !reduce && t - idleT > 6000) { target -= step; idleT = t; }
    if (drag) idleT = t;
    const na = lerp(ang, target, drag ? .35 : .08); if (Math.abs(na - ang) < .01 && Math.abs(target - ang) < .01) { setInfo(front(ang)); return; }
    ang = na; spin.style.transform = `rotate(${ang}deg)`;
    setInfo(front(ang));
  }
  ['#snext', '#sprev'].forEach(s => $(s).addEventListener('click', () => idleT = performance.now()));
  setInfo(0);

  /* ============ REVIEWS ============ */
  const quote = $('.quote'), rq = $('#rq'), rwho = $('#rwho'), rdots = $('#rdots'); let ri = 0;
  rdots.innerHTML = Y.reviews.map((r, i) => `<button role="tab" aria-selected="${!i}" aria-label="Review ${i + 1}"></button>`).join('');
  const setR = i => { quote.classList.add('out'); setTimeout(() => { ri = i; rq.textContent = `“${Y.reviews[i].q}”`; rwho.textContent = Y.reviews[i].who; $$('button', rdots).forEach((b, j) => b.setAttribute('aria-selected', j === i)); quote.classList.remove('out'); }, 420); };
  rq.textContent = `“${Y.reviews[0].q}”`; rwho.textContent = Y.reviews[0].who;
  $$('button', rdots).forEach((b, i) => b.addEventListener('click', () => { setR(i); rt = performance.now(); }));
  let rt = performance.now();

  /* ============ MENU ============ */
  const tabs = $('#tabs'), tabi = $('#tabi'), steamer = $('#steamer'), mlist = $('#mlist'), msub = $('#msub');
  tabs.insertAdjacentHTML('beforeend', Y.menu.map((m, i) => `<button role="tab" aria-selected="${!i}" data-i="${i}">${m.t}</button>`).join(''));
  const tbs = $$('button', tabs);
  const moveI = b => { tabi.style.left = b.offsetLeft + 'px'; tabi.style.top = b.offsetTop + 'px'; tabi.style.width = b.offsetWidth + 'px'; tabi.style.height = b.offsetHeight + 'px'; };
  const fill = i => { const m = Y.menu[i]; msub.textContent = m.sub; mlist.innerHTML = m.items.map((it, k) => `<li style="--i:${k}"><div class="mrow"><h3>${it[0]}</h3><i></i><b>${it[1]}</b></div><p>${it[2]}</p></li>`).join(''); };
  const setTab = i => { tbs.forEach((b, j) => b.setAttribute('aria-selected', j === i)); moveI(tbs[i]); steamer.classList.remove('lift'); void steamer.offsetWidth; steamer.classList.add('lift'); setTimeout(() => { fill(i); remeasure(); }, 200); };
  tbs.forEach((b, i) => b.addEventListener('click', () => setTab(i)));
  fill(0); requestAnimationFrame(() => moveI(tbs[0])); document.fonts && document.fonts.ready.then(() => moveI($('#tabs button[aria-selected=true]')));
  addEventListener('resize', () => moveI($('#tabs button[aria-selected=true]')));

  /* ============ GATHER ============ */
  $('#xgrid').innerHTML = Y.experiences.map(x => `<article class="xc"><div class="ximg"><img src="${x.img}" alt="${x.t}" loading="lazy"></div><small>${x.meta}</small><h3>${x.t}</h3><p>${x.d}</p></article>`).join('');
  $$('.xc').forEach(x => io.observe(x));

  /* ============ RESERVE ============ */
  const days = $('#days'), times = $('#times'); let day = 1, time = 2, guests = 2;
  const DN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dl = []; for (let k = 0, d = new Date(); dl.length < 10; k++) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + k); if (x.getDay() !== 1) dl.push(x); }
  days.innerHTML = dl.map((x, i) => `<button type="button" aria-pressed="${i === day}" data-i="${i}"><small>${i === 0 ? 'Today' : DN[x.getDay()]}</small><b>${x.getDate()}</b></button>`).join('');
  const TL = ['5:00', '5:30', '6:00', '6:30', '7:00', '7:30', '8:00', '8:30', '9:00'];
  times.innerHTML = TL.map((t, i) => `<button type="button" aria-pressed="${i === time}" data-i="${i}">${t}</button>`).join('');
  const pick = (wrap, set) => wrap.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', wrap).forEach(x => x.setAttribute('aria-pressed', x === b)); set(+b.dataset.i); });
  pick(days, i => day = i); pick(times, i => time = i);
  const gn = $('#gn'); $('#gm').onclick = () => { guests = Math.max(1, guests - 1); gn.textContent = guests; }; $('#gp').onclick = () => { guests = Math.min(16, guests + 1); gn.textContent = guests; };
  $('#book').addEventListener('submit', e => {
    e.preventDefault(); const n = $('#fname').value.trim(), m = $('#femail').value.trim(), err = $('#err');
    if (!n) { err.textContent = 'Please add your name.'; $('#fname').focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) { err.textContent = 'Please add a valid email.'; $('#femail').focus(); return; }
    err.textContent = ''; const d = dl[day];
    $('#bmsg').textContent = `Thank you, ${n.split(' ')[0]}. A table for ${guests} on ${DN[d.getDay()]} ${d.getDate()} ${MN[d.getMonth()]} at ${TL[time]} pm is on hold. Check your email.`;
    $('#booked').classList.add('on');
  });
  $('#booked').addEventListener('click', () => $('#booked').classList.remove('on'));

  /* footer */
  $('#addr').innerHTML = Y.address.join('<br>'); const ph = $('#phone'); ph.textContent = Y.phone; ph.href = 'tel:' + Y.phone.replace(/[^\d]/g, ''); const em = $('#email'); em.textContent = Y.email; em.href = 'mailto:' + Y.email;
  $('#hours').innerHTML = Y.hours.map(h => `<dt>${h[0]}</dt><dd>${h[1]}</dd>`).join('');

  $$('.rv').forEach(el => io.observe(el));

  /* ============ LOOP ============ */
  let lastY = 0;
  function frame(t) {
    if (lenis) lenis.raf(t);
    const y = lenis ? lenis.scroll : scrollY; SY = y;
    if (!sheet.classList.contains('on')) { if (y > lastY + 4 && y > VH * .5) nav.classList.add('hide'); else if (y < lastY - 4 || y < VH * .5) nav.classList.remove('hide'); }
    lastY = y;
    heroFrame(); storyFrame(); susanFrame(t);
    if (t - rt > 7000) { rt = t; const r = box(quote); if (r.bottom > 0 && r.top < VH) setR((ri + 1) % Y.reviews.length); }
    requestAnimationFrame(frame);
  }
  const layout = () => { VH = innerHeight; remeasure(); };
  addEventListener('resize', layout); new ResizeObserver(remeasure).observe(document.body); addEventListener('load', layout);
  requestAnimationFrame(frame);
})();
