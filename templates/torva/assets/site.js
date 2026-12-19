(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  let lastW = innerWidth; const setVh = () => root.style.setProperty('--vh', innerHeight / 100 + 'px'); setVh();
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* ---------- the name, sliced into strips that ripple and smear */
  const cv = $('#slab'), cx = cv.getContext('2d'), off = document.createElement('canvas'), ox = off.getContext('2d');
  const DPR = Math.min(2, devicePixelRatio || 1); let W = 0, H = 0, N = 60;
  const strips = new Float32Array(200), vel = new Float32Array(200);
  const draw = () => { W = cv.clientWidth * DPR; H = cv.clientHeight * DPR; cv.width = off.width = W; cv.height = off.height = H; N = innerWidth < 700 ? 34 : 60;
    ox.clearRect(0, 0, W, H); ox.fillStyle = '#F4F1EC'; ox.textBaseline = 'alphabetic'; let fs = H * 1.04; ox.font = `800 ${fs}px Syne`;
    const m = ox.measureText('TORVA'); fs *= (W * .985) / m.width; ox.font = `800 ${fs}px Syne`; const m2 = ox.measureText('TORVA');
    ox.fillText('TORVA', (W - m2.width) / 2, H * .5 + (m2.actualBoundingBoxAscent - m2.actualBoundingBoxDescent) / 2); };
  let px = -1, py = -1, pvx = 0, last = 0, on = true, poked = false;
  new IntersectionObserver(es => es.forEach(e => on = e.isIntersecting)).observe(cv);
  const push = (x, y, f) => { const sh = H / N, j = Math.floor(y * DPR / sh); for (let k = 0; k < N; k++) { const d = Math.abs(k - j), w = Math.exp(-d * d / 18); vel[k] += f * w; } };
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (px >= 0) { const dx = x - px; push(x, y, dx * DPR * .9); } px = x; py = y; if (!poked) { poked = true; $('#hint').style.opacity = 0; } });
  cv.addEventListener('pointerleave', () => px = -1);
  cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(); for (let k = 0; k < N; k++) vel[k] += (Math.random() - .5) * 90 * DPR; });
  const frame = () => {
    if (on) { let energy = 0; for (let k = 0; k < N; k++) { vel[k] += -strips[k] * .08; vel[k] *= .86; strips[k] += vel[k]; energy += Math.abs(strips[k]) + Math.abs(vel[k]); }
      if (energy > .2 || !last) { cx.clearRect(0, 0, W, H); const sh = H / N;
        for (let k = 0; k < N; k++) { const y = k * sh, dx = strips[k]; if (Math.abs(dx) > .5) { cx.globalAlpha = .95; cx.globalCompositeOperation = 'source-over'; cx.filter = 'none'; cx.drawImage(off, 0, y, W, sh + 1, dx * 1.6, y, W, sh + 1); } }
        cx.globalCompositeOperation = 'source-atop'; cx.fillStyle = '#E3141B'; cx.fillRect(0, 0, W, H); cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = 1;
        for (let k = 0; k < N; k++) { const y = k * sh; cx.drawImage(off, 0, y, W, sh + 1, strips[k], y, W, sh + 1); }
        last = 1; } }
    requestAnimationFrame(frame); };
  (document.fonts ? document.fonts.load('800 100px Syne') : Promise.resolve()).then(() => { draw(); last = 0; requestAnimationFrame(frame);
    if (!RM) setTimeout(() => { for (let k = 0; k < N; k++) vel[k] += Math.sin(k / N * Math.PI * 3) * 60 * DPR; }, 500); });

  $('#tick').innerHTML = [...Array(4)].map(() => ['Identity', 'Campaigns', 'Websites', 'Motion', 'Loud on purpose'].map(w => `<span>${w}</span>`).join('')).join('');

  /* ---------- aperture opens on scroll */
  const aper = $('#aper'), aimg = $('#aimg'), lines = $$('#aline span');
  const aperFx = () => { const r = aper.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / (aper.offsetHeight - innerHeight)));
    const e = p < .7 ? p / .7 : 1; aimg.style.setProperty('--ar', (6 + e * e * 80) + '%'); aimg.style.setProperty('--as', 1.3 - e * .3);
    lines.forEach((l, i) => l.style.setProperty('--tx', ((i % 2 ? 1 : -1) * (1 - e) * 12) + 'vw')); $('#acap').style.setProperty('--ao', Math.max(0, (p - .6) / .3)); };

  /* ---------- flickable project deck */
  const deck = $('#deck'), W0 = TV.work; let order = W0.map((_, i) => i);
  deck.innerHTML = W0.map((w, i) => `<div class="card" data-i="${i}"><img src="img/${w.img}.webp" alt="${w.t}, ${w.c.toLowerCase()} by Torva" loading="lazy" width="1500" height="1484"><span class="lbl mono">${w.c}</span></div>`).join('');
  const cards = $$('.card', deck);
  const lay = () => { order.forEach((i, pos) => { const c = cards[i]; c.style.zIndex = 10 - pos; c.style.transform = `translate(${pos * 10}px,${pos * -8}px) rotate(${pos * 2.5}deg) scale(${1 - pos * .04})`; c.style.opacity = pos > 3 ? 0 : 1; });
    const w = W0[order[0]]; $('#winfo').innerHTML = `<span class="num">0${order[0] + 1} / 0${W0.length}</span><h3>${w.t}</h3><p>${w.d}</p><div class="res">${w.r.map(r => `<div><b>${r[1]}</b><span>${r[0]}</span></div>`).join('')}</div><div class="wnav"><button type="button" data-d="-1" aria-label="Previous project">←</button><button type="button" data-d="1" aria-label="Next project">→</button></div>`; };
  const next = dir => { if (dir > 0) order.push(order.shift()); else order.unshift(order.pop()); lay(); };
  let dg = null;
  deck.addEventListener('pointerdown', e => { const c = e.target.closest('.card'); if (!c || +c.dataset.i !== order[0]) return; dg = { c, x: e.clientX, y: e.clientY }; c.classList.add('drag'); c.setPointerCapture(e.pointerId); });
  deck.addEventListener('pointermove', e => { if (!dg) return; const dx = e.clientX - dg.x, dy = e.clientY - dg.y; dg.dx = dx; dg.c.style.transform = `translate(${dx}px,${dy * .3}px) rotate(${dx / 14}deg)`; });
  const up = () => { if (!dg) return; const { c, dx = 0 } = dg; c.classList.remove('drag'); dg = null;
    if (Math.abs(dx) > 110) { c.style.transform = `translate(${Math.sign(dx) * 900}px,-60px) rotate(${Math.sign(dx) * 40}deg)`; c.style.opacity = 0; setTimeout(() => next(1), 280); } else lay(); };
  deck.addEventListener('pointerup', up); deck.addEventListener('pointercancel', up);
  $('#winfo').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) next(+b.dataset.d); });
  lay();

  /* ---------- manifesto lights up as you read */
  const mt = $('#mtext'), HOT = ['shout.', 'billboard', 'screenshot,', 'room.'];
  mt.innerHTML = mt.textContent.split(' ').map(w => `<span class="${HOT.includes(w) ? 'hot' : ''}">${w}</span>`).join(' ');
  const mw = $$('span', mt);
  const manFx = () => { const r = mt.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .78 - r.top) / (r.height + innerHeight * .2))); const n = RM ? mw.length : Math.round(p * mw.length); mw.forEach((w, i) => w.classList.toggle('on', i < n)); };
  $('#caps').innerHTML = TV.caps.map((c, i) => `<span style="transition-delay:${i * 50}ms">${c}</span>`).join('');
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.disconnect(); } }), { threshold: .5 }).observe($('#caps'));

  /* ---------- team parallax + counters */
  const tim = $('.tim');
  const teamFx = () => { const r = tim.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; tim.style.setProperty('--ty', ((r.top + r.height / 2 - innerHeight / 2) / innerHeight * -60) + 'px'); };
  $('#nums').innerHTML = TV.nums.map(n => `<div><b data-n="${n[0]}">0</b><span>${n[1]}</span></div>`).join('');
  new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect(); $$('#nums b').forEach(b => { const N2 = +b.dataset.n, t0 = performance.now(); const tk = t => { const k = RM ? 1 : Math.min(1, (t - t0) / 1400); b.textContent = Math.round(N2 * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(tk); }; requestAnimationFrame(tk); }); }), { threshold: .4 }).observe($('#nums'));
  $('#quotes').innerHTML = TV.quotes.map(q => `<blockquote class="qt"><p>“${q[0]}”</p><span>${q[1]}</span></blockquote>`).join('');

  /* ---------- three-word brief builder */
  const pick = [0, 0, 1];
  const sent = () => { const b = TV.brief; $('#bsent').innerHTML = `We need <button type="button" data-k="0"><span>${b[0][pick[0]]}</span></button> that feels <button type="button" data-k="1"><span>${b[1][pick[1]]}</span></button>, by <button type="button" data-k="2"><span>${b[2][pick[2]]}</span></button>.`; };
  $('#bsent').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = +b.dataset.k; pick[k] = (pick[k] + 1) % TV.brief[k].length; sent(); $(`#bsent button[data-k="${k}"]`).focus(); });
  sent(); $('#bpick').textContent = 'Tap the red words to change your brief.';
  $('#bf').addEventListener('submit', e => { e.preventDefault(); const f = e.target, m = $('#msg'); if (!f.n.value.trim()) return m.textContent = 'Tell us your name.'; if (!/^\S+@\S+\.\S+$/.test(f.e.value)) return m.textContent = 'That email looks unfinished.';
    m.textContent = `Got it: ${TV.brief[0][pick[0]]}, ${TV.brief[1][pick[1]]}, ${TV.brief[2][pick[2]]}. Expect a loud reply within two days.`; f.reset(); });

  const nav = $('#nav');
  const onScroll = () => { nav.classList.toggle('solid', scrollY > 40); aperFx(); manFx(); teamFx(); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  addEventListener('resize', () => { if (innerWidth === lastW) return; lastW = innerWidth; setVh(); draw(); last = 0; });
})();
