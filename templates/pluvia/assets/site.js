(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TOUCH = matchMedia('(hover: none)').matches, MOB = () => innerWidth < 900;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- smooth scroll */
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); if (id.length < 2) return; const t = $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: 0 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* ---------- hero: a fogged pane you wipe clear */
  const hero = $('#hero'), fog = $('#fog'), fx = fog.getContext('2d'), hb = $('.hb');
  const dcv = document.createElement('canvas'); dcv.setAttribute('aria-hidden', 'true'); dcv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none'; fog.after(dcv);
  const dx = dcv.getContext('2d');
  let FW = 0, FH = 0, FS = 1, tex = null, wiped = 0, heroOn = true, drops = [], last = null;
  const buildTex = () => {
    const r = hero.getBoundingClientRect(), b = hb.getBoundingClientRect();
    FS = Math.min(1, 900 / Math.max(r.width, r.height)) * Math.min(devicePixelRatio, 1.5);   // fog never needs full res
    FW = fog.width = dcv.width = Math.round(r.width * FS); FH = fog.height = dcv.height = Math.round(r.height * FS);
    // blur by drawing tiny then stretching: works in every browser
    const k = 9, sm = document.createElement('canvas'); sm.width = Math.max(2, FW / k | 0); sm.height = Math.max(2, FH / k | 0);
    const s = sm.getContext('2d'); s.fillStyle = '#D0E3E1'; s.fillRect(0, 0, sm.width, sm.height);
    if (hb.complete && hb.naturalWidth) s.drawImage(hb, (b.left - r.left) * FS / k, (b.top - r.top) * FS / k, b.width * FS / k, b.height * FS / k);
    tex = document.createElement('canvas'); tex.width = FW; tex.height = FH; const t = tex.getContext('2d');
    t.imageSmoothingQuality = 'high'; t.drawImage(sm, 0, 0, FW, FH);
    t.fillStyle = 'rgba(238,246,245,.34)'; t.fillRect(0, 0, FW, FH);
    // condensation speckle
    for (let i = 0; i < FW * FH / 260; i++) { const x = Math.random() * FW, y = Math.random() * FH, rr = Math.random() * 1.6 * FS + .3; t.fillStyle = `rgba(255,255,255,${Math.random() * .35})`; t.beginPath(); t.arc(x, y, rr, 0, 7); t.fill(); }
    fx.globalCompositeOperation = 'source-over'; fx.globalAlpha = 1; fx.drawImage(tex, 0, 0);
  };
  const brush = (x, y, r) => { const g = fx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.55, 'rgba(0,0,0,.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); fx.fillStyle = g; fx.beginPath(); fx.arc(x, y, r, 0, 7); fx.fill(); };
  const wipe = (x, y) => {
    fx.globalCompositeOperation = 'destination-out'; fx.globalAlpha = 1;
    const R = (MOB() ? 46 : 64) * FS;
    if (last) { const d = Math.hypot(x - last[0], y - last[1]), n = Math.ceil(d / (R * .3)); for (let i = 1; i <= n; i++) brush(last[0] + (x - last[0]) * i / n, last[1] + (y - last[1]) * i / n, R); wiped += d / FS; if (Math.random() < d / 220) drops.push(mkDrop(x + (Math.random() - .5) * R * 1.6, y + R * .7)); }
    else brush(x, y, R);
    last = [x, y];
    if (wiped > 700) { $('#hint').classList.add('off'); }
  };
  const mkDrop = (x, y) => ({ x, y, r: (2.2 + Math.random() * 3.2) * FS, vy: 0, hold: Math.random() * 40, wob: Math.random() * 7 });
  const pt = e => { const r = fog.getBoundingClientRect(); return [(e.clientX - r.left) * FS, (e.clientY - r.top) * FS]; };
  fog.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) wipe(...pt(e)); });
  fog.addEventListener('pointerdown', e => { last = null; wipe(...pt(e)); });
  fog.addEventListener('pointerleave', () => last = null);
  fog.addEventListener('pointerup', () => last = null);
  if (TOUCH) $('#hintt').textContent = 'Swipe the glass';
  let spawnT = 0;
  const heroLoop = () => {
    if (heroOn && tex) {
      // the steam slowly comes back
      fx.globalCompositeOperation = 'source-over'; fx.globalAlpha = .010; fx.drawImage(tex, 0, 0); fx.globalAlpha = 1;
      if ((spawnT -= 1) < 0) { drops.push(mkDrop(Math.random() * FW, Math.random() * FH * .45)); spawnT = 50 + Math.random() * 90; }
      dx.clearRect(0, 0, FW, FH);
      fx.globalCompositeOperation = 'destination-out';
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        if (d.hold > 0) d.hold--; else { d.vy = Math.min(d.vy + .05 * FS, (1.4 + d.r * .25) * FS); if (Math.random() < .015) d.hold = 10 + Math.random() * 30; }
        d.y += d.hold > 0 ? 0 : d.vy; d.wob += .08; d.x += Math.sin(d.wob) * .12 * FS;
        fx.beginPath(); fx.arc(d.x, d.y - d.r * .6, d.r * .72, 0, 7); fx.fillStyle = 'rgba(0,0,0,.9)'; fx.fill();
        // the drop itself: a little lens
        const g = dx.createRadialGradient(d.x - d.r * .35, d.y - d.r * .4, d.r * .1, d.x, d.y, d.r);
        g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.35, 'rgba(255,255,255,.25)'); g.addColorStop(.85, 'rgba(13,46,48,.28)'); g.addColorStop(1, 'rgba(13,46,48,.05)');
        dx.fillStyle = g; dx.beginPath(); dx.ellipse(d.x, d.y, d.r * .9, d.r, 0, 0, 7); dx.fill();
        if (d.y > FH + 10) drops.splice(i, 1);
      }
      if (drops.length > 60) drops.splice(0, drops.length - 60);
    }
    requestAnimationFrame(heroLoop);
  };
  // a little demo wipe across the bottle so people see what is under the steam (its own stroke, never joined to the cursor)
  let demoDone = false;
  const demoWipe = () => {
    if (RM || demoDone) return; demoDone = true;
    setTimeout(() => {
      const b = hb.getBoundingClientRect(), r = hero.getBoundingClientRect();
      const cx = (b.left + b.width / 2 - r.left) * FS, top = (b.top - r.top + b.height * .36) * FS, h = b.height * .42 * FS, w = b.width * .2 * FS, R = (MOB() ? 46 : 64) * FS;
      let i = 0, prev = null;
      const step = () => {
        if (i > 40) return;
        const k = i / 40, p = [cx + Math.sin(k * Math.PI * 3) * w, top + k * h];
        fx.globalCompositeOperation = 'destination-out';
        if (prev) { const d = Math.hypot(p[0] - prev[0], p[1] - prev[1]), n = Math.ceil(d / (R * .3)); for (let j = 1; j <= n; j++) brush(prev[0] + (p[0] - prev[0]) * j / n, prev[1] + (p[1] - prev[1]) * j / n, R); }
        prev = p; i++; requestAnimationFrame(step);
      };
      step();
    }, 900);
  };
  const initFog = () => { buildTex(); };
  if (hb.complete) initFog(); else hb.addEventListener('load', initFog);
  requestAnimationFrame(heroLoop);
  new IntersectionObserver(es => es.forEach(e => heroOn = e.isIntersecting)).observe(hero);

  /* ---------- inside: pinned bottle, wires and rising bubbles */
  const inside = $('#inside'), stage = $('#stage'), wires = $('#wires'), calls = $('#calls'), ib = $('.ib');
  calls.innerHTML = PV.ingredients.map((g, i) => `<div class="call g ${i === 1 ? 'dark' : ''}" data-i="${i}"><span class="no">0${i + 1}</span><h3>${g.n}</h3><p>${g.d}</p></div>`).join('');
  const callEls = $$('.call', calls);
  let wirePaths = [];
  const layoutCalls = () => {
    const W = stage.clientWidth, H = stage.clientHeight, bw = ib.getBoundingClientRect().width || H * .55, mob = MOB();
    wires.setAttribute('viewBox', `0 0 ${W} ${H}`); wires.innerHTML = '';
    wirePaths = PV.ingredients.map((g, i) => {
      const el = callEls[i], cw = el.offsetWidth, ch = el.offsetHeight;
      const y = g.y * H, bx = W / 2 + (g.side === 'r' ? 1 : -1) * bw * .16;
      let cx = g.side === 'r' ? (mob ? W - cw - 12 : W / 2 + bw * .42) : (mob ? 12 : W / 2 - bw * .42 - cw);
      const cy = Math.max(0, Math.min(H - ch, y - ch / 2 + (mob ? (i - 1) * 24 : 0)));
      el.style.left = cx + 'px'; el.style.top = cy + 'px';
      const ex = g.side === 'r' ? cx : cx + cw, ey = cy + ch / 2;
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const mx = (bx + ex) / 2;
      p.setAttribute('d', `M${bx},${y} C${mx},${y} ${mx},${ey} ${ex},${ey}`);
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('cx', bx); c.setAttribute('cy', y); c.setAttribute('r', 3.5);
      wires.append(p, c);
      const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L;
      return { p, c, L };
    });
  };
  const bub = $('#bub'), bx2 = bub.getContext('2d');
  let BW = 0, BH = 0, bubs = [], insideOn = false;
  const sizeBub = () => { const d = Math.min(devicePixelRatio, 1.5); BW = bub.width = bub.clientWidth * d; BH = bub.height = bub.clientHeight * d; bubs = Array.from({ length: MOB() ? 26 : 46 }, () => ({ x: Math.random() * BW, y: Math.random() * BH, r: (4 + Math.random() ** 2 * 46) * d, v: .3 + Math.random() * .9, w: Math.random() * 6 })); };
  const drawBubble = (c, x, y, r) => {
    const g = c.createRadialGradient(x, y, r * .55, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.8, 'rgba(255,255,255,.12)'); g.addColorStop(.96, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(x - r * .38, y - r * .42, r * .2, r * .11, -.7, 0, 7); c.fill();
    c.strokeStyle = 'rgba(13,46,48,.10)'; c.lineWidth = 1; c.beginPath(); c.arc(x + r * .04, y + r * .05, r * .97, .2, 1.9); c.stroke();
  };
  let prog = 0;
  const insideLoop = () => {
    if (insideOn) {
      bx2.clearRect(0, 0, BW, BH);
      for (const b of bubs) { b.y -= b.v * (1 + prog * 2); b.w += .02; const x = b.x + Math.sin(b.w) * 10; if (b.y < -b.r) { b.y = BH + b.r; b.x = Math.random() * BW; } drawBubble(bx2, x, b.y, b.r); }
    }
    requestAnimationFrame(insideLoop);
  };
  new IntersectionObserver(es => es.forEach(e => insideOn = e.isIntersecting)).observe(inside);
  const onInside = () => {
    const r = inside.getBoundingClientRect(), span = r.height - innerHeight;
    prog = Math.max(0, Math.min(1, -r.top / span));
    PV.ingredients.forEach((g, i) => {
      const a = .08 + i * .24, k = Math.max(0, Math.min(1, (prog - a) / .16));
      callEls[i].classList.toggle('on', k > .55);
      const w = wirePaths[i]; if (w) { w.p.style.strokeDashoffset = w.L * (1 - k); w.c.style.opacity = k > 0 ? 1 : 0; }
    });
    ib.style.transform = `translate(-50%,-50%) rotate(${(prog - .5) * 6}deg) scale(${1 + prog * .06})`;
  };

  /* ---------- buy */
  let size = 30, qty = 1;
  const price = () => PV.price[size] * qty;
  const fmt = n => '€' + n.toFixed(2);
  const upd = () => { $('#price').textContent = fmt(price()); $('#qv').textContent = qty; };
  $$('.size button').forEach(b => b.onclick = () => { size = +b.dataset.s; $$('.size button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); upd(); });
  $('#qm').onclick = () => { qty = Math.max(1, qty - 1); upd(); };
  $('#qp').onclick = () => { qty = Math.min(9, qty + 1); upd(); };
  const bag = [];
  const renderBag = () => {
    const n = bag.reduce((a, b) => a + b.q, 0), tot = bag.reduce((a, b) => a + b.q * PV.price[b.s], 0);
    $('#bagn').textContent = n;
    $('#dlist').innerHTML = bag.length ? bag.map((b, i) => `<div class="di"><img src="img/bottle.webp" alt=""><div>Hyaluronic Serum<small>${b.s} ml · ${b.q} × ${fmt(PV.price[b.s])}</small></div><button type="button" data-rm="${i}">Remove</button></div>`).join('') : '<p class="empty">Your bag is empty.</p>';
    $('#dtot').textContent = fmt(tot);
    $('#dship').textContent = tot >= 50 ? 'Free shipping unlocked.' : `Add ${fmt(50 - tot)} more for free shipping.`;
    $$('[data-rm]').forEach(b => b.onclick = () => { bag.splice(+b.dataset.rm, 1); renderBag(); });
  };
  const openBag = on => { $('#drawer').classList.toggle('on', on); $('#scrim').classList.toggle('on', on); $('#drawer').setAttribute('aria-hidden', !on); };
  $('#add').onclick = () => { const f = bag.find(b => b.s === size); f ? f.q += qty : bag.push({ s: size, q: qty }); renderBag(); const bb = $('#bagb'); bb.classList.add('pop'); setTimeout(() => bb.classList.remove('pop'), 300); openBag(true); };
  $('#bagb').onclick = () => openBag(true); $('#dclose').onclick = () => openBag(false); $('#scrim').onclick = () => openBag(false);
  addEventListener('keydown', e => { if (e.key === 'Escape') openBag(false); });
  renderBag();

  /* ---------- concerns */
  $('#cols').innerHTML = PV.concerns.map((c, i) => `<article class="col ${i === 1 ? 'on' : ''}" tabindex="0"><img src="img/${c.img}.webp" alt="" loading="lazy"><span class="n">0${i + 1}</span><div class="ct"><h3>${c.t}</h3><p>${c.d}</p></div></article>`).join('');
  const cols = $$('.col');
  const setCol = c => cols.forEach(x => x.classList.toggle('on', x === c));
  cols.forEach(c => { c.addEventListener('mouseenter', () => !TOUCH && setCol(c)); c.addEventListener('click', () => setCol(c)); c.addEventListener('focus', () => setCol(c)); });

  /* ---------- hydration forecast */
  const ICON = {
    sun: '<svg viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="11" rx="2"/><path d="M9 20h6M12 17v3"/></svg>',
    wind: '<svg viewBox="0 0 24 24"><path d="M3 9h11a3 3 0 1 0-3-3M3 15h15a3 3 0 1 1-3 3M3 12h8"/></svg>',
    cloud: '<svg viewBox="0 0 24 24"><path d="M7 17a4 4 0 1 1 1-7.9A5 5 0 0 1 18 10a3.5 3.5 0 0 1 0 7Z"/><path d="M9 20l-1 2M13 20l-1 2M17 20l-1 2"/></svg>',
    plane: '<svg viewBox="0 0 24 24"><path d="M2 14l20-7-7 15-3-6-6-2h-4Z"/></svg>'
  };
  $('#fbtns').innerHTML = PV.forecast.map((f, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-i="${i}">${ICON[f.i]}<span>${f.t}</span></button>`).join('');
  const drip = $('#drip'), dc = drip.getContext('2d'), palmImg = $('.palm img');
  let DW = 0, DH = 0, queue = 0, falling = [], splashes = [], dripOn = false, tipT = 0;
  const sizeDrip = () => { const d = Math.min(devicePixelRatio, 2); DW = drip.width = drip.clientWidth * d; DH = drip.height = drip.clientHeight * d; };
  // the pipette tip and the palm inside hand.webp, as fractions of the image
  const TIP = { x: .492, y: .47 }, PALM = { y: .66 };
  const mapImg = (fx_, fy_) => { const iw = palmImg.naturalWidth || 2000, ih = palmImg.naturalHeight || 1097, s = Math.max(DW / iw, DH / ih); return [(DW - iw * s) * .62 + fx_ * iw * s, (DH - ih * s) * .5 + fy_ * ih * s, s]; };
  const pick = i => {
    const f = PV.forecast[i];
    $$('#fbtns button').forEach((b, k) => b.setAttribute('aria-selected', k === i));
    $('#fwhy').textContent = f.w; $('#fwhen').textContent = f.when;
    const el = $('#fdrops'), from = +el.textContent || 0, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 500); el.textContent = Math.round(from + (f.drops - from) * k); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
    queue = f.drops; falling = []; tipT = 0;
  };
  $$('#fbtns button').forEach(b => b.onclick = () => pick(+b.dataset.i));
  const dripLoop = () => {
    if (dripOn && DW) {
      dc.clearRect(0, 0, DW, DH);
      const [tx, ty, s] = mapImg(TIP.x, TIP.y), py = mapImg(0, PALM.y)[1], R = Math.max(7, 34 * s);
      if (queue > 0) { tipT += 1; const grow = Math.min(1, tipT / 40); drawDrop(tx, ty + R * grow * .8, R * (.4 + grow * .6)); if (tipT > 52) { falling.push({ x: tx, y: ty + R * .8, v: 0, r: R }); queue--; tipT = 0; } }
      for (let i = falling.length - 1; i >= 0; i--) { const d = falling[i]; d.v += .55 * s * 2; d.y += d.v; drawDrop(d.x, d.y, d.r); if (d.y > py) { splashes.push({ x: d.x, y: py, t: 0, r: d.r }); falling.splice(i, 1); } }
      for (let i = splashes.length - 1; i >= 0; i--) { const p = splashes[i]; p.t += 1; const k = p.t / 40; if (k > 1) { splashes.splice(i, 1); continue; } dc.strokeStyle = `rgba(255,255,255,${(1 - k) * .9})`; dc.lineWidth = 2; dc.beginPath(); dc.ellipse(p.x, p.y, p.r * (1 + k * 4), p.r * (.3 + k * 1.1), 0, 0, 7); dc.stroke(); }
    }
    requestAnimationFrame(dripLoop);
  };
  const drawDrop = (x, y, r) => { const g = dc.createRadialGradient(x - r * .3, y - r * .2, r * .1, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.5, 'rgba(210,235,232,.55)'); g.addColorStop(1, 'rgba(120,170,166,.35)'); dc.fillStyle = g; dc.beginPath(); dc.moveTo(x, y - r * 1.6); dc.bezierCurveTo(x + r * .2, y - r * 1.1, x + r, y - r * .4, x + r, y + r * .1); dc.arc(x, y + r * .1, r, 0, Math.PI); dc.bezierCurveTo(x - r, y - r * .4, x - r * .2, y - r * 1.1, x, y - r * 1.6); dc.fill(); };
  new IntersectionObserver(es => es.forEach(e => { dripOn = e.isIntersecting; if (dripOn && !dripOn.started) { } })).observe(drip);
  let forecastStarted = false;
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !forecastStarted) { forecastStarted = true; sizeDrip(); pick(0); } }), { threshold: .4 }).observe($('#forecast'));
  palmImg.complete || palmImg.addEventListener('load', sizeDrip);
  $('#fdrops').textContent = '0';

  /* ---------- ritual */
  const RIMG = ['ripple', 'hand', 'dewy', 'shelf'];
  $('#steps').innerHTML = PV.ritual.map((s, i) => `<li class="${i ? '' : 'on'}" tabindex="0"><div class="sr"><span class="sn">0${i + 1}</span><h3>${s.n}</h3></div><p>${s.d}</p></li>`).join('');
  const steps = $$('#steps li'); let cur = 0, rt = null;
  const setStep = i => {
    cur = i; steps.forEach((s, k) => s.classList.toggle('on', k === i)); $('#rnum').textContent = '0' + (i + 1);
    const im = $('#rimg'); im.style.opacity = 0; setTimeout(() => { im.src = `img/${RIMG[i]}.webp`; im.onload = () => im.style.opacity = 1; }, 300);
  };
  steps.forEach((s, i) => { s.onclick = () => { setStep(i); clearInterval(rt); }; s.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); s.onclick(); } }; });
  new IntersectionObserver(es => es.forEach(e => { clearInterval(rt); if (e.isIntersecting) rt = setInterval(() => setStep((cur + 1) % 4), 4200); }), { threshold: .5 }).observe($('#ritual'));

  /* ---------- reviews: notes you can push around */
  const fl = $('#float');
  fl.innerHTML = PV.reviews.map(([n, s, q]) => `<article class="rv"><p class="st">★★★★★ <span>${s.toFixed(1)}</span></p><q>${q}</q><p class="who"><span class="av">${n.split(' ').map(w => w[0]).join('')}</span>${n}</p></article>`).join('');
  const notes = $$('.rv', fl).map((el, i) => ({ el, x: 0, y: 0, vx: 0, vy: 0, ph: i * 1.7, hx: 0, hy: 0 }));
  const placeNotes = () => {
    const W = fl.clientWidth, H = fl.clientHeight;
    const spots = [[.05, .08], [.66, .05], [.36, .22], [.04, .42], [.7, .36], [.22, .62], [.62, .66], [.4, .84]];
    notes.forEach((n, i) => { const [a, b] = spots[i % 8]; n.hx = n.x = a * (W - 300) + 20; n.hy = n.y = b * (H - 240); });
  };
  let held = null, rvOn = false;
  if (TOUCH) $('.drag-hint').textContent = 'Swipe through the notes';
  fl.addEventListener('pointerdown', e => { if (MOB()) return; const el = e.target.closest('.rv'); if (!el) return; held = notes.find(n => n.el === el); held.ox = e.clientX - held.x; held.oy = e.clientY - held.y; held.lx = e.clientX; held.ly = e.clientY; el.classList.add('drag'); el.style.zIndex = 9; el.setPointerCapture(e.pointerId); });
  fl.addEventListener('pointermove', e => { if (!held) return; held.x = e.clientX - held.ox; held.y = e.clientY - held.oy; held.vx = e.clientX - held.lx; held.vy = e.clientY - held.ly; held.lx = e.clientX; held.ly = e.clientY; });
  const release = () => { if (!held) return; held.el.classList.remove('drag'); held.hx = held.x; held.hy = held.y; held.el.style.zIndex = ''; held = null; };
  fl.addEventListener('pointerup', release); fl.addEventListener('pointercancel', release);
  const noteLoop = t => {
    if (rvOn && !MOB()) notes.forEach(n => {
      if (n !== held) { n.vx *= .92; n.vy *= .92; n.hx += n.vx; n.hy += n.vy; n.x += (n.hx - n.x) * .1; n.y += (n.hy - n.y) * .1; }
      const fy = Math.sin(t / 1600 + n.ph) * 10, fr = Math.sin(t / 2200 + n.ph) * 2;
      n.el.style.transform = `translate3d(${n.x}px,${n.y + fy}px,0) rotate(${fr}deg)`;
    });
    requestAnimationFrame(noteLoop);
  };
  new IntersectionObserver(es => es.forEach(e => rvOn = e.isIntersecting)).observe($('#reviews'));
  requestAnimationFrame(noteLoop);

  /* ---------- faq */
  $('#acc').innerHTML = PV.faq.map(([q, a], i) => `<div class="qa ${i ? '' : 'on'}"><button type="button" aria-expanded="${!i}">${q}<i>+</i></button><div class="a"><p>${a}</p></div></div>`).join('');
  const qas = $$('.qa');
  const openQa = q => qas.forEach(x => { const on = x === q && !x.classList.contains('on'); x.classList.toggle('on', on); $('button', x).setAttribute('aria-expanded', on); $('.a', x).style.maxHeight = on ? $('.a p', x).offsetHeight + 'px' : 0; });
  qas.forEach(q => $('button', q).onclick = () => openQa(q));

  /* ---------- newsletter */
  $('#nf').addEventListener('submit', e => { e.preventDefault(); const v = $('#nf input').value.trim(); $('#nmsg').textContent = /^\S+@\S+\.\S+$/.test(v) ? 'You are on the list. First note lands soon.' : 'That email does not look right.'; });

  /* ---------- sizing + scroll */
  const resize = () => {
    if (!(TOUCH && Math.abs(innerWidth - (resize.w || 0)) < 2 && resize.w)) buildTex();   // phones fire resize on toolbar show/hide
    resize.w = innerWidth;
    layoutCalls(); sizeBub(); sizeDrip(); placeNotes(); onInside();
    const q = $('.qa.on .a'); if (q) q.style.maxHeight = $('p', q).offsetHeight + 'px';
  };
  addEventListener('resize', () => { clearTimeout(resize.t); resize.t = setTimeout(resize, 120); });
  addEventListener('scroll', onInside, { passive: true });
  addEventListener('load', () => { resize(); demoWipe(); });
  resize();
  requestAnimationFrame(insideLoop); requestAnimationFrame(dripLoop);
})();
