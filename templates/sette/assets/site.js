(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const MOB = innerWidth < 700;
  let VW = innerWidth, VH = innerHeight;

  const lenis = new Lenis({ lerp: .1, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  const ov = $('#ov'), menu = $('#menu');
  menu.onclick = () => { ov.classList.toggle('open'); menu.classList.toggle('open'); };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); ov.classList.remove('open'); menu.classList.remove('open'); lenis.scrollTo(t, { offset: 0 }); } }));

  /* =========================================================
     the swarm: thousands of cyan points that drift as dust and
     assemble into a different object in every section
     ========================================================= */
  const cv = $('#swarm'), cx = cv.getContext('2d');
  const N = MOB ? 1700 : 3600, DPR = Math.min(devicePixelRatio, 2);
  const P = Array.from({ length: N }, (_, i) => ({ x: Math.random() * VW, y: Math.random() * VH, vx: 0, vy: 0, s: Math.random() < .16 ? 3.6 : Math.random() < .55 ? 2.6 : 1.8, a: .7 + Math.random() * .3, r: Math.random(), q: Math.random() }));
  const BOKEH = Array.from({ length: MOB ? 14 : 26 }, () => ({ x: Math.random(), y: Math.random(), r: 6 + Math.random() * 26, sp: .2 + Math.random() * .6, ph: Math.random() * 6 }));
  const size = () => { VW = innerWidth; VH = innerHeight; cv.width = Math.round(VW * DPR); cv.height = Math.round(VH * DPR); cx.setTransform(DPR, 0, 0, DPR, 0, 0); cache = {}; };
  let cache = {};
  const sample = (key, draw, step) => {
    if (cache[key]) return cache[key];
    const o = document.createElement('canvas'); o.width = VW; o.height = VH; const c = o.getContext('2d'); c.fillStyle = '#000'; c.strokeStyle = '#000'; draw(c);
    const d = c.getImageData(0, 0, VW, VH).data, pts = [];
    for (let y = 0; y < VH; y += step) for (let x = (y / step % 2) * step / 2; x < VW; x += step) if (d[(y * VW + (x | 0)) * 4 + 3] > 128) pts.push([x, y]);
    for (let i = pts.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [pts[i], pts[j]] = [pts[j], pts[i]]; }
    return cache[key] = pts.length ? pts : [[VW / 2, VH / 2]];
  };
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  const SH = {
    bottle: () => sample('bottle', c => {
      const h = VH * (MOB ? .5 : .72), w = h * .36, x = MOB ? VW / 2 : VW * .66, y = MOB ? VH * .12 : VH * .16;
      rr(c, x - w / 2, y + h * .3, w, h * .7, w * .16);           // body
      rr(c, x - w * .2, y + h * .2, w * .4, h * .12, 6);           // collar
      rr(c, x - w * .09, y + h * .08, w * .18, h * .13, 4);        // stem
      rr(c, x - w * .26, y + h * .02, w * .52, h * .08, 8);        // pump head
      rr(c, x + w * .18, y + h * .035, w * .46, h * .035, 4);      // spout
    }, MOB ? 6 : 5),
    seven: () => sample('seven', c => { c.font = `700 ${MOB ? VW * .9 : VH * .95}px Geist, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('07', MOB ? VW / 2 : VW * .7, VH * .52); }, MOB ? 6 : 6),
    ring: () => sample('ring', c => { c.lineWidth = MOB ? 40 : 70; c.beginPath(); c.ellipse(VW / 2, VH * .55, VW * .44, VH * .26, -.08, 0, 7); c.stroke(); }, MOB ? 6 : 6),
    flask: () => sample('flask', c => {
      const h = VH * (MOB ? .46 : .66), x = MOB ? VW / 2 : VW * .72, y = VH * .18, nw = h * .14, bw = h * .7;
      c.beginPath(); c.moveTo(x - nw / 2, y); c.lineTo(x + nw / 2, y); c.lineTo(x + nw / 2, y + h * .34); c.lineTo(x + bw / 2, y + h * .92); c.quadraticCurveTo(x + bw / 2 + 6, y + h, x + bw / 2 - 20, y + h); c.lineTo(x - bw / 2 + 20, y + h); c.quadraticCurveTo(x - bw / 2 - 6, y + h, x - bw / 2, y + h * .92); c.lineTo(x - nw / 2, y + h * .34); c.closePath();
      c.lineWidth = MOB ? 10 : 14; c.stroke(); c.save(); c.clip(); c.fillRect(0, y + h * .62, VW, VH); c.restore();
      c.beginPath(); c.arc(x - h * .06, y + h * .5, h * .03, 0, 7); c.arc(x + h * .05, y + h * .44, h * .02, 0, 7); c.fill();
    }, MOB ? 5 : 5),
    sun: () => sample('sun' + mode, c => {
      const x = MOB ? VW / 2 : VW * .78, y = MOB ? VH * .26 : VH * .42, r = Math.min(VW, VH) * (MOB ? .16 : .2);
      if (mode === 'am') { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.lineWidth = MOB ? 8 : 12; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; c.beginPath(); c.moveTo(x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3); c.lineTo(x + Math.cos(a) * r * 1.65, y + Math.sin(a) * r * 1.65); c.stroke(); } }
      else { c.beginPath(); c.arc(x, y, r * 1.25, 0, 7); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(x + r * .55, y - r * .35, r * 1.1, 0, 7); c.fill(); c.globalCompositeOperation = 'source-over'; }
    }, MOB ? 5 : 5),
    number: () => sample('num' + resNum, c => { c.font = `600 ${MOB ? VW * .38 : VH * .46}px 'Geist Mono', monospace`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(resNum, MOB ? VW / 2 : VW * .5, MOB ? VH * .3 : VH * .34); }, MOB ? 5 : 6)
  };
  let mode = 'am', resNum = '0482';
  const secs = $$('[data-shape]');
  let mx = -999, my = -999;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  addEventListener('resize', () => { clearTimeout(window.__rz); window.__rz = setTimeout(size, 150); });
  size();
  let last = performance.now();
  const tick = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now; const t = now / 1000;
    // which section owns the swarm, and how assembled it is
    let best = null, bf = -1, cy = VH / 2;
    secs.forEach(s => { const r = s.getBoundingClientRect(); const c = clamp((r.bottom - cy) / VH * 3) * clamp((cy - r.top) / VH * 3); if (c > bf) { bf = c; best = s; } });
    let asm = smooth(.15, .9, bf);
    if (best && best.classList.contains('hero')) { asm = smooth(.02, .55, -best.getBoundingClientRect().top / (VH * .6)); }
    const pts = SH[best ? best.dataset.shape : 'bottle']();
    const k = 1 - Math.exp(-dt * (2.2 + asm * 2.4));
    cx.clearRect(0, 0, VW, VH);
    // soft bokeh
    BOKEH.forEach(b => { const x = ((b.x + t * .004 * b.sp) % 1.1) * VW, y = (b.y + Math.sin(t * .3 + b.ph) * .02) * VH; const g = cx.createRadialGradient(x, y, 0, x, y, b.r); g.addColorStop(0, 'rgba(0,196,226,.32)'); g.addColorStop(1, 'rgba(0,196,226,0)'); cx.fillStyle = g; cx.fillRect(x - b.r, y - b.r, b.r * 2, b.r * 2); });
    cx.fillStyle = '#00C4E2';
    const M = pts.length;
    for (let i = 0; i < N; i++) {
      const p = P[i];
      // free state: a slow diagonal river of dust
      const u = (p.r + t * .012 * (.5 + p.q)) % 1, band = Math.sin(u * 6.28 * 1.3 + p.q * 4) * .16;
      const fx = (u * 1.3 - .15) * VW + Math.sin(t * .4 + p.q * 9) * 30, fy = (1 - u) * VH * 1.1 - VH * .05 + band * VH + (p.q - .5) * VH * .45;
      const sp = pts[i % M], tx = fx + (sp[0] + (p.q - .5) * 3 - fx) * asm, ty = fy + (sp[1] + (p.r - .5) * 3 - fy) * asm;
      p.x += (tx - p.x) * k; p.y += (ty - p.y) * k;
      const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
      if (d2 < 9000) { const f = (1 - d2 / 9000) * 18; const d = Math.sqrt(d2) || 1; p.x += dx / d * f; p.y += dy / d * f; }
      cx.globalAlpha = p.a * (.7 + asm * .3);
      cx.fillRect(p.x, p.y, p.s, p.s);
    }
    cx.globalAlpha = 1;
    $('.mk').classList.toggle('on', scrollY > VH * .6);
    requestAnimationFrame(tick);
  };
  document.fonts.ready.then(() => { cache = {}; });
  requestAnimationFrame(tick);

  /* ---------- counters */
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const b = e.target, n = +b.dataset.n, st = performance.now(); const f = now => { const k = clamp((now - st) / 1400), v = Math.round(n * (1 - Math.pow(1 - k, 3))); b.textContent = b.dataset.c ? v.toLocaleString() : b.dataset.pad ? String(v).padStart(+b.dataset.pad, '0') : v; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }), { threshold: .6 });
  $$('[data-n]').forEach(b => io.observe(b));

  {
  /* ---------- the edition: a stacked deck */
  const deck = $('#deck'), NC = SE.items.length;
  deck.innerHTML = SE.items.map((it, k) => `<article class="sc" data-k="${k}"><div class="sph"><img src="img/${it.img}.webp" alt="${it.name}" ${k > 2 ? 'loading="lazy"' : ''} draggable="false"></div><div class="sft mono"><span>N°${it.n}</span><b>${it.name}</b></div></article>`).join('');
  $('#dlist').innerHTML = SE.items.map((it, k) => `<li><button type="button" data-k="${k}"><i></i><span>N°${it.n}</span><span>${it.name}</span></button></li>`).join('');
  const cards = [...deck.children], lbtn = [...$('#dlist').querySelectorAll('button')];
  let cur = 0, drag = null;
  const pose = (d, dx = 0) => {           // d = depth in the pile, 0 is the top card
    if (d === 0) return `translate3d(${dx}px,${Math.abs(dx) * -.04}px,0) rotate(${dx * .045}deg)`;
    const v = Math.min(d, 4), lift = Math.min(1, Math.abs(dx) / 160);   // the pile rises as the top card leaves
    const e = v - (d === 1 ? lift : lift * .5);
    return `translate3d(${(d % 2 ? 1 : -1) * e * 5}px,${-e * 16}px,0) scale(${1 - e * .045}) rotate(${(d % 2 ? 1 : -1) * e * 1.6}deg)`;
  };
  const layout = (dx = 0) => cards.forEach((c, k) => {
    const d = (k - cur + NC) % NC;
    c.style.zIndex = NC - d; c.style.transform = pose(d, dx);
    c.style.opacity = d > 4 ? 0 : 1; c.classList.toggle('is-top', d === 0);
    c.setAttribute('aria-hidden', d ? 'true' : 'false');
  });
  const info = () => {
    const it = SE.items[cur];
    $('#dn').textContent = `N°${it.n} OF 07`; $('#dname').textContent = it.name; $('#dprice').textContent = '$' + it.price;
    $('#dact').textContent = it.act; $('#dstep').textContent = `N°${it.n} · ${it.step}`; $('#duse').textContent = it.use;
    $('#eidx').textContent = it.n; $('#rprog').style.width = ((cur + 1) / NC * 100) + '%';
    lbtn.forEach((b, k) => b.setAttribute('aria-current', k === cur));
  };
  const go = (to, dir) => {                 // dir 1: top card flies off and goes to the back
    if (to === cur) return;
    dir = dir || (((to - cur + NC) % NC) <= NC / 2 ? 1 : -1);
    if (dir > 0) {
      const c = cards[cur]; c.classList.add('fly');
      c.style.transform = `translate3d(${(drag && drag.dx < 0) ? -130 : 130}%,-4%,0) rotate(${(drag && drag.dx < 0) ? -14 : 14}deg)`;
      setTimeout(() => { c.classList.remove('fly'); cur = to; layout(); info(); }, 260);
    } else {
      cur = to; const c = cards[cur]; c.style.transition = 'none'; c.style.zIndex = NC + 1;
      c.style.transform = 'translate3d(-130%,-4%,0) rotate(-14deg)'; c.offsetWidth; c.style.transition = '';
      layout(); info();
    }
  };
  const next = () => go((cur + 1) % NC, 1), prev = () => go((cur - 1 + NC) % NC, -1);
  deck.addEventListener('pointerdown', e => {
    if (!e.target.closest('.sc.is-top')) return;
    drag = { x: e.clientX, y: e.clientY, dx: 0, id: e.pointerId, on: false };
  });
  addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.on) { if (Math.abs(dx) < 6) return; if (Math.abs(dy) > Math.abs(dx)) { drag = null; return; } drag.on = true; deck.classList.add('drag'); deck.setPointerCapture?.(drag.id); cards.forEach(c => c.style.transition = 'none'); }
    drag.dx = dx; layout(dx);
  });
  const end = () => {
    if (!drag) return; const on = drag.on, dx = drag.dx; deck._moved = on;
    cards.forEach(c => c.style.transition = ''); deck.classList.remove('drag');
    if (on && Math.abs(dx) > 70) next(); else layout();
    drag = null;
  };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  deck.addEventListener('click', e => { if (deck._moved) { deck._moved = false; return; } if (e.target.closest('.sc.is-top')) next(); });
  deck.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { next(); e.preventDefault(); } if (e.key === 'ArrowLeft') { prev(); e.preventDefault(); } });
  $('#dnext').onclick = next; $('#dprev').onclick = prev;
  lbtn.forEach(b => b.onclick = () => go(+b.dataset.k));
  layout(); info();
  }

  /* ---------- lab facts */
  $('#facts').innerHTML = SE.facts.map(([n, b, p]) => `<div class="fact"><span class="mono lab">${n}</span><b>${b}</b><p>${p}</p></div>`).join('');

  /* ---------- the ritual */
  const table = $('#table');
  table.insertAdjacentHTML('beforeend', SE.items.map(it => `<div class="tr" data-u="${it.use}"><span class="no"><i class="ord"></i>N°${it.n}</span><span><b>${it.name}</b></span><span class="ac">${it.act}</span><span class="us">${it.use}</span></div>`).join(''));
  const rows = $$('.tr[data-u]', table), tog = $('#tog');
  const setMode = m => {
    mode = m; tog.classList.toggle('pm', m === 'pm'); $$('button', tog).forEach(b => b.classList.toggle('on', b.dataset.m === m));
    let k = 0; rows.forEach(r => { const on = r.dataset.u.includes(m.toUpperCase()); r.classList.toggle('off', !on); if (on) $('.ord', r).textContent = ++k; });
    $('#rt').textContent = m === 'am' ? `Morning, in ${['', '', '', 'three', 'four', 'five'][k] || k} steps.` : `Evening, in ${['', '', '', 'three', 'four', 'five', 'six'][k] || k} steps.`;
  };
  $$('button', tog).forEach(b => b.onclick = () => setMode(b.dataset.m));
  setMode('am');
  rows.forEach(r => { r.addEventListener('mouseenter', () => r.classList.add('hi')); r.addEventListener('mouseleave', () => r.classList.remove('hi')); });

  /* ---------- reservations */
  let reserved = 482;
  const resEl = $('#res'), remEl = $('#rem');
  const showRes = () => { resEl.textContent = String(reserved).padStart(4, '0'); remEl.textContent = 1200 - reserved; };
  setInterval(() => { if (Math.random() < .35 && reserved < 1190) { reserved++; showRes(); if (!mine) resNum = String(reserved).padStart(4, '0'); } }, 4000);
  let mine = false;
  $('#rf').addEventListener('submit', e => { e.preventDefault(); reserved++; showRes(); mine = true; resNum = String(reserved).padStart(4, '0'); e.target.innerHTML = `<p class="got"><span class="mono lab">YOUR NUMBER</span><b>N°${resNum}</b>Reserved. Your 48-hour checkout window opens on release day. Watch the swarm: that number is yours.</p>`; });
})();
