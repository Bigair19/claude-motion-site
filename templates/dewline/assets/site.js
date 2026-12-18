(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const HOVER = matchMedia('(hover: hover)').matches;
  let VH = innerHeight; addEventListener('resize', () => VH = innerHeight);

  const lenis = new Lenis({ lerp: .1, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -70 }); } }));

  /* ---------- bag */
  if (matchMedia('(hover: none)').matches) { const h = $('#hovr'); if (h) h.textContent = 'Tap a product to feel its texture.'; }
  let bag = 0; const toast = $('#toast'), cartb = $('#cartb');
  const add = name => { bag++; $('#cartn').textContent = bag; cartb.classList.add('pop'); setTimeout(() => cartb.classList.remove('pop'), 300); toast.textContent = `${name} added to your bag`; toast.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => toast.classList.remove('on'), 1800); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) { e.stopPropagation(); add(b.dataset.add); } });

  /* =========================================================
     hero: serum drops form at the dropper tip, fall and splash
     ========================================================= */
  const hc = $('#hc'), img = $('#bottle'), cv = $('#drops'), cx = cv.getContext('2d');
  let neckW = 40, sc = 1, W = 0, H = 0, DPR = Math.min(devicePixelRatio, 2), tip = [0, 0], floor = 0;
  const size = () => {
    W = hc.clientWidth; H = hc.clientHeight; cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const iw = img.naturalWidth || 1000, ih = img.naturalHeight || 1000, s = Math.max(W / iw, H / ih), ox = (W - iw * s) / 2, oy = (H - ih * s) / 2;
    tip = [ox + DW.tip.x * iw * s, oy + DW.tip.y * ih * s]; floor = oy + DW.neck.y * ih * s; neckW = DW.neck.w * iw * s / 2; sc = iw * s / 1600;
  };
  img.complete ? size() : img.addEventListener('load', size); addEventListener('resize', size);
  const drops = [], ripples = [], beads = [];
  let forming = null;
  const startDrop = () => { if (!forming) forming = { t: 0, r: 0 }; };
  hc.addEventListener('click', () => { if (forming) forming.t = Math.max(forming.t, .9); else { startDrop(); forming.t = .8; } $('#tap').style.opacity = 0; });
  const drawDrop = (x, y, r, stretch, a = 1) => {
    cx.save(); cx.globalAlpha = a; cx.translate(x, y);
    const h = r * (1 + stretch);
    cx.beginPath(); cx.moveTo(0, -h * 1.15); cx.bezierCurveTo(r * .55, -h * .55, r, -h * .05, r, h * .25); cx.arc(0, h * .25, r, 0, Math.PI); cx.bezierCurveTo(-r, -h * .05, -r * .55, -h * .55, 0, -h * 1.15); cx.closePath();
    const g = cx.createRadialGradient(-r * .3, -r * .1, r * .1, 0, h * .2, r * 1.4);
    g.addColorStop(0, 'rgba(255,250,236,.95)'); g.addColorStop(.45, 'rgba(236,206,140,.55)'); g.addColorStop(.85, 'rgba(176,132,60,.75)'); g.addColorStop(1, 'rgba(120,84,30,.9)');
    cx.fillStyle = g; cx.fill();
    cx.beginPath(); cx.ellipse(-r * .38, -h * .05, r * .18, r * .32, -.4, 0, 7); cx.fillStyle = 'rgba(255,255,255,.9)'; cx.fill();
    cx.restore();
  };
  let last = performance.now(), auto = 0;
  const loop = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const r = hc.getBoundingClientRect();
    if (r.bottom > 0 && r.top < VH) {
      cx.clearRect(0, 0, W, H);
      auto += dt; if (auto > 3.4 && !forming) { auto = 0; startDrop(); }
      if (forming) {
        forming.t += dt; const g = clamp(forming.t / 1.1, 0, 1), rr = (6 + g * 16) * sc;
        drawDrop(tip[0], tip[1] + rr * .9, rr, g * .5);
        if (forming.t > 1.25) { drops.push({ x: tip[0], y: tip[1] + rr * .9, vy: 30, r: rr, wob: 0 }); forming = null; auto = 0; }
      }
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i]; d.vy += 1500 * dt; d.y += d.vy * dt; d.wob += dt * 14;
        drawDrop(d.x, d.y, d.r * (1 - Math.sin(d.wob) * .05), clamp(d.vy / 1800, 0, .6));
        if (d.y > floor) {
          drops.splice(i, 1);
          ripples.push({ x: d.x, y: floor, t: 0 }, { x: d.x, y: floor, t: -.18 });
          for (let k = 0; k < 4; k++) { const a = -Math.PI * (.15 + .7 * (k / 6)); beads.push({ x: d.x, y: floor - 6, vx: Math.cos(a) * (30 + Math.random() * 50) * sc * 3, vy: Math.sin(a) * (90 + Math.random() * 80) * sc * 3, r: (2 + Math.random() * 3) * sc * 2, life: .8 }); }
        }
      }
      for (let i = ripples.length - 1; i >= 0; i--) { const p = ripples[i]; p.t += dt; if (p.t < 0) continue; const k = p.t / 1.4; if (k > 1) { ripples.splice(i, 1); continue; } const rw = 4 + k * neckW, rh = 1 + k * neckW * .22; cx.beginPath(); cx.ellipse(p.x, p.y, rw, rh, 0, 0, 7); cx.strokeStyle = `rgba(150,110,50,${(1 - k) * .55})`; cx.lineWidth = 1.5; cx.stroke(); cx.beginPath(); cx.ellipse(p.x, p.y + 1.5, rw, rh, 0, 0, Math.PI); cx.strokeStyle = `rgba(255,255,255,${(1 - k) * .8})`; cx.stroke(); }
      for (let i = beads.length - 1; i >= 0; i--) { const b = beads[i]; b.vy += 1400 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt * 1.6; if (b.life <= 0 || (b.vy > 0 && b.y > floor)) { beads.splice(i, 1); continue; } drawDrop(b.x, b.y, b.r, 0, b.life); }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  if (!HOVER) $('#tap').textContent = 'Tap for a drop';

  /* ---------- about: words fill in as you read; counters */
  const ah = $('#aboutH'); ah.innerHTML = ah.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
  const ws = $$('.w', ah);
  const fx = () => { const r = ah.getBoundingClientRect(), p = clamp((VH * .85 - r.top) / (VH * .5), 0, 1); ws.forEach((w, i) => w.classList.toggle('on', i < Math.round(p * ws.length))); requestAnimationFrame(fx); };
  requestAnimationFrame(fx);
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const b = e.target, n = +b.dataset.n, s = b.dataset.s || '', st = performance.now(); const f = now => { const k = clamp((now - st) / 1400, 0, 1); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + s; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }), { threshold: .6 });
  $$('[data-n]').forEach(b => io.observe(b));

  /* ---------- shop: hover spreads the product's texture from the cursor */
  $('#grid').innerHTML = DW.products.map(p => `<article class="pc"><div class="im"><img src="img/${p.img}.webp" alt="${p.n}" loading="lazy"><img class="tx" src="img/${p.tex}.webp" alt="" loading="lazy"><span class="tg">${p.tag}</span><button class="add" type="button" data-add="${p.n}" aria-label="Add ${p.n}">+</button></div><div class="ft"><div><h3>${p.n}</h3><p>${p.d}</p></div><span class="pr">€${p.p}</span></div></article>`).join('');
  $$('.pc').forEach(c => { const m = e => { const r = c.getBoundingClientRect(); c.style.setProperty('--x', ((e.clientX - r.left) / r.width * 100) + '%'); c.style.setProperty('--y', ((e.clientY - r.top) / r.height * 100) + '%'); }; c.addEventListener('pointerenter', m); c.addEventListener('pointermove', m); if (!HOVER) c.addEventListener('click', e => { if (!e.target.closest('.add')) c.classList.toggle('show'); }); });

  /* ---------- ritual quiz */
  const quiz = $('#quiz'); let ans = [];
  const recFor = a => { const pick = []; pick.push(a[0] === 1 ? DW.products[3] : DW.products[3]); pick.push(a[1] === 0 || a[1] === 3 ? DW.products[0] : DW.products[2]); pick.push(a[0] === 0 || a[0] === 3 ? DW.products[1] : DW.products[2] === pick[1] ? DW.products[1] : DW.products[2]); if (a[2] === 0) pick.length = 2; return pick; };
  const step = i => {
    if (i >= DW.quiz.length) {
      const r = recFor(ans);
      quiz.innerHTML = `<div class="qs"><p class="qn">Your ritual · ${r.length} steps</p><h3>Made for skin like yours.</h3><div class="rec">${r.map((p, k) => `<div style="animation-delay:${k * .1}s"><img src="img/${p.img}.webp" alt=""><b>${k + 1}. ${p.n}</b><span>€${p.p}</span></div>`).join('')}</div><div class="ctas"><button class="btn" type="button" id="addall">Add the ritual · €${r.reduce((s, p) => s + p.p, 0)}</button><button class="btn ghost" type="button" id="again">Start again</button></div></div>`;
      $('#addall').onclick = () => r.forEach(p => add(p.n)); $('#again').onclick = () => { ans = []; step(0); };
      return;
    }
    const Q = DW.quiz[i];
    quiz.innerHTML = `<div class="qs"><p class="qn">Question ${i + 1} of ${DW.quiz.length}</p><h3>${Q.q}</h3><div class="op">${Q.o.map((o, k) => `<button type="button" data-k="${k}">${o}</button>`).join('')}</div><div class="qbar">${DW.quiz.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div></div>`;
    $$('.op button', quiz).forEach(b => b.onclick = () => { ans[i] = +b.dataset.k; step(i + 1); });
  };
  step(0);

  /* ---------- services accordion */
  $('#acc').innerHTML = DW.services.map(([t, d, tm, pr, im], i) => `<div class="ai"><button type="button"><span class="n">0${i + 1}</span><h3>${t}</h3><i>+</i></button><div class="bd"><div><div class="in"><img src="img/${im}.webp" alt="" loading="lazy"><div><p>${d}</p><div class="meta"><span>Duration<b>${tm}</b></span><span>From<b>${pr}</b></span></div><a class="btn" href="#top">Book this treatment</a></div></div></div></div></div>`).join('');
  $$('.ai').forEach(x => $('button', x).onclick = () => { const o = x.classList.contains('open'); $$('.ai').forEach(y => y.classList.remove('open')); if (!o) x.classList.add('open'); });
  $('.ai').classList.add('open');

  /* ---------- before / after */
  const ba = $('#ba'); let bx = 50, btx = 50, dn = false;
  const setX = e => { const r = ba.getBoundingClientRect(); btx = clamp((e.clientX - r.left) / r.width * 100, 2, 98); };
  ba.addEventListener('pointerdown', e => { dn = true; ba.setPointerCapture(e.pointerId); setX(e); });
  ba.addEventListener('pointermove', e => { if (dn || e.pointerType === 'mouse') setX(e); });
  ba.addEventListener('pointerup', () => dn = false);
  const bl = () => { bx += (btx - bx) * .15; ba.style.setProperty('--x', bx.toFixed(2) + '%'); requestAnimationFrame(bl); }; requestAnimationFrame(bl);

  /* ---------- best sellers, newsletter */
  $('#brail').innerHTML = DW.best.map(([n, d, p, im]) => `<article class="bc"><img src="img/${im}.webp" alt="${n}" loading="lazy"><div class="ft"><div><h3>${n}</h3><p>${d}</p></div><span class="pr">€${p}</span></div></article>`).join('');
  $('#nf').addEventListener('submit', e => { e.preventDefault(); e.target.innerHTML = '<p style="padding:10px 14px;margin:0 auto">You are on the dew list. Welcome.</p>'; });
})();
