(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  let VW = innerWidth, VH = innerHeight;

  const lenis = new Lenis({ lerp: .1, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); drawer.classList.remove('open'); lenis.scrollTo(t, { offset: 0 }); } }));
  setTimeout(() => $('#intro').remove(), 2000);

  /* ---------- menu + clock */
  const drawer = $('#drawer'); $('#menu').onclick = () => drawer.classList.toggle('open');
  const clock = $('#clock');
  const tick = () => { try { clock.textContent = 'LISBON, PT ' + new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', hour: '2-digit', minute: '2-digit' }).format(new Date()); } catch (e) { } };
  tick(); setInterval(tick, 20000);

  /* ---------- hero: a lime line sorts the busywork; drag it, or let it sweep */
  const TASKS = VO.htasks, hero = $('#top'), field = $('#field'), scan = $('#scan'), hb1 = $('#hb1'), hrsEl = $('#hhrs'), doneEl = $('#tdone');
  let cards = [], sX = VW * .5, tX = VW * .5, dragging = false, lastUser = -1e9, hrsShown = 0;
  const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  const buildHero = () => {
    const mob = VW < 640, cols = mob ? 3 : VW < 1000 ? 5 : 7, rows = mob ? 5 : 4, n = cols * rows;
    const HH = hero.clientHeight, top = HH * (mob ? .40 : .42), bot = HH - (mob ? 170 : 120), pad = mob ? 12 : 28;
    const cw = (VW - pad * 2) / cols, rh = (bot - top) / rows;
    field.innerHTML = TASKS.slice(0, n).map(([t]) => `<span class="tk"><i>!</i>${t}</span>`).join('');
    cards = [...field.children].map((el, i) => {
      const c = i % cols, r = (i / cols) | 0, w = Math.min(el.offsetWidth, cw - 8);
      el.style.maxWidth = (cw - 8) + 'px'; el.style.overflow = 'hidden'; el.style.textOverflow = 'ellipsis';
      const gx = pad + c * cw + 4, gy = top + r * rh + (rh - el.offsetHeight) / 2;
      return { el, gx, gy, cx: gx + w / 2, mx: gx + (rnd(i, 1) - .5) * cw * .9, my: top - 40 + rnd(i, 2) * (bot - top + 20), mr: (rnd(i, 3) - .5) * 36, h: TASKS[i][1], s: -1, ok: false };
    });
    doneEl.dataset.n = n;
  };
  const setX = e => { tX = clamp(e.clientX, 0, VW); lastUser = performance.now(); };
  $('#knob').addEventListener('pointerdown', e => { dragging = true; $('#knob').setPointerCapture(e.pointerId); setX(e); });
  $('#knob').addEventListener('pointermove', e => { if (dragging) setX(e); });
  $('#knob').addEventListener('pointerup', () => dragging = false);
  hero.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !dragging) setX(e); });
  const heroTick = now => {
    const r = hero.getBoundingClientRect(); if (r.bottom < 0) return;
    if (now - lastUser > 2600 && !dragging) tX = VW * (.5 + Math.sin(now / 2600) * .46);
    sX += (tX - sX) * .12;
    scan.style.setProperty('--px', sX.toFixed(1) + 'px'); hb1.style.clipPath = `inset(0 0 0 ${sX.toFixed(1)}px)`;
    let hrs = 0, done = 0;
    for (const c of cards) {
      const s = smooth(-70, 70, c.cx - sX);
      if (Math.abs(s - c.s) > .002) {
        c.s = s; const e = 1 - Math.pow(1 - s, 3);
        const x = c.mx + (c.gx - c.mx) * e, y = c.my + (c.gy - c.my) * e, rot = c.mr * (1 - e);
        c.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg)`;
        const ok = s > .5; if (ok !== c.ok) { c.ok = ok; c.el.classList.toggle('ok', ok); c.el.firstChild.textContent = ok ? '✓' : '!'; }
      }
      if (c.ok) { hrs += c.h; done++; }
    }
    hrsShown += (hrs - hrsShown) * .15; hrsEl.textContent = Math.round(hrsShown) + 'h'; doneEl.textContent = done + ' / ' + cards.length;
  };
  document.fonts.ready.then(buildHero); buildHero();

  /* ---------- stats bars */
  $$('.bars').forEach(b => { const k = +b.dataset.k; b.innerHTML = Array.from({ length: 6 }, (_, i) => `<i class="${i >= 6 - Math.round(k / 13 * 6) ? 'k' : ''}" style="width:${100 - ((i * 37) % 22)}%;transition-delay:${i * .08}s"></i>`).join(''); });
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('in'); const b = $('b[data-n]', e.target); if (b) { const n = +b.dataset.n, s = b.dataset.s || '', st = performance.now(); const k = now => { const t = clamp((now - st) / 1400); b.textContent = Math.round(n * (1 - Math.pow(1 - t, 3))) + s; if (t < 1) requestAnimationFrame(k); }; requestAnimationFrame(k); } }), { threshold: .35 });
  $$('.st,.step').forEach(x => io.observe(x));

  /* ---------- the shredder: tasks crumble into lime pixels as you scroll */
  const prob = $('#problem'), cv = $('#shred'), cx = cv.getContext('2d'), pa = $('#pa'), pb = $('#pb'), ph = $('#ph');
  let pills = [], W = 0, H = 0, DPR = 1;
  const build = () => {
    DPR = Math.min(devicePixelRatio, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const mob = W < 640, fs = mob ? 11 : 13;
    const rows = mob ? [.14, .26, .7, .82, .92] : [.16, .3, .7, .84];
    pills = [];
    VO.tasks.forEach((t, i) => {
      const o = document.createElement('canvas'), g = o.getContext('2d');
      g.font = `500 ${fs}px RMono, monospace`; const tw = g.measureText(t.toUpperCase()).width;
      const w = Math.ceil(tw + 46), h = mob ? 30 : 34; o.width = w * DPR; o.height = h * DPR; g.scale(DPR, DPR);
      g.fillStyle = '#1b1b19'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(242,241,232,.2)'; g.strokeRect(.5, .5, w - 1, h - 1);
      g.fillStyle = '#D4FF00'; g.beginPath(); g.arc(16, h / 2, 4, 0, 7); g.fill();
      g.fillStyle = '#F2F1E8'; g.font = `500 ${fs}px RMono, monospace`; g.textBaseline = 'middle'; g.fillText(t.toUpperCase(), 30, h / 2 + 1);
      const row = rows[i % rows.length], x0 = ((i * 0.37 + (i % 2) * .21) % 1) * (W - w);
      const parts = []; const step = mob ? 4 : 3;
      for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) parts.push([x, y, (Math.random() - .3) * 2.4, -Math.random() * 1.6 - .2, Math.random() * .25]);
      pills.push({ o, w, h, x0, y: row * H - h / 2, parts, sp: (i % 2 ? -1 : 1) * (14 + i * 3) });
    });
  };
  document.fonts.ready.then(build); build();
  let probOn = false; new IntersectionObserver(es => probOn = es[0].isIntersecting).observe(prob);
  const shred = now => {
    if (!probOn) return;
    const r = prob.getBoundingClientRect(), p = clamp(-r.top / (prob.offsetHeight - VH));
    cx.clearRect(0, 0, W, H);
    pills.forEach((pl, i) => {
      const drift = ((now / 1000) * pl.sp) % (W + pl.w);
      let x = pl.x0 + drift; if (x > W) x -= W + pl.w; if (x < -pl.w) x += W + pl.w;
      const q = clamp((p - .2 - i * .045) / .34) * 1.5;
      const edge = Math.min(pl.w, q / 1.25 * pl.w);
      if (edge < pl.w) cx.drawImage(pl.o, edge * DPR, 0, (pl.w - edge) * DPR, pl.h * DPR, x + edge, pl.y, pl.w - edge, pl.h);
      if (q > 0) {
        cx.fillStyle = '#D4FF00';
        for (const [px, py, vx, vy, dl] of pl.parts) {
          const t = clamp((q - px / pl.w * 1.25 - dl) / .5); if (t <= 0 || t >= 1) continue;
          cx.globalAlpha = 1 - t;
          cx.fillRect(x + px + vx * t * 140, pl.y + py + vy * t * 160 - t * t * 60, 2.4, 2.4);
        }
        cx.globalAlpha = 1;
      }
    });
    pa.style.opacity = 1 - smooth(.3, .5, p); pa.style.transform = `translateY(-50%) scale(${1 - smooth(.3, .5, p) * .08})`;
    pb.style.opacity = smooth(.6, .75, p); pb.style.transform = `translateY(-50%) scale(${.92 + smooth(.6, .75, p) * .08})`;
    ph.style.opacity = 1 - smooth(.1, .2, p);
  };

  /* ---------- services with a cursor preview */
  const srows = $('#srows'), peek = $('#peek');
  srows.innerHTML = VO.services.map(([id, s, w, img]) => `<div class="srow" data-img="img/${img}.webp"><span class="id">${id}</span><span class="sv">${s}</span><span class="wd">${w}</span></div>`).join('');
  let px = 0, py = 0, tpx = 0, tpy = 0;
  $$('.srow', srows).forEach(r => { r.addEventListener('pointerenter', () => { peek.src = r.dataset.img; peek.classList.add('on'); }); r.addEventListener('pointerleave', () => peek.classList.remove('on')); });
  addEventListener('pointermove', e => { tpx = e.clientX + 170; tpy = e.clientY; }, { passive: true });

  /* ---------- savings calculator */
  const R = [1, 2, 3, 4].map(i => $('#r' + i)); let shown = 0, target = 0;
  const calc = () => {
    const [m, h, c, s] = R.map(x => +x.value);
    $('#v1').textContent = m; $('#v2').textContent = h; $('#v3').textContent = '$' + c; $('#v4').textContent = s + '%';
    const hours = m * h * 52 * s / 100, money = hours * c, weeks = 15000 / Math.max(1, money / 52);
    target = money;
    $('#hrs').textContent = Math.round(hours).toLocaleString(); $('#days').textContent = Math.round(hours / 8).toLocaleString(); $('#pay').textContent = (weeks < 1 ? '<1' : Math.round(weeks)) + ' wk';
    $('#meter').style.width = clamp(money / 1500000, .02, 1) * 100 + '%';
  };
  R.forEach(x => x.oninput = calc); calc();
  const money = $('#money');

  /* ---------- faq */
  $('#qa').innerHTML = VO.faq.map(([q, a]) => `<div class="qi"><button type="button">${q}<i>+</i></button><div class="ans"><div><p>${a}</p></div></div></div>`).join('');
  $$('.qi').forEach(x => $('button', x).onclick = () => { const o = x.classList.contains('open'); $$('.qi').forEach(y => y.classList.remove('open')); if (!o) x.classList.add('open'); });
  $('.qi').classList.add('open');
  $('#steps').innerHTML = VO.steps.map(([w, b, p]) => `<div class="step"><span class="w mono">${w}</span><b>${b}</b><p>${p}</p></div>`).join('');
  $$('.step').forEach(x => io.observe(x));

  addEventListener('resize', () => { VW = innerWidth; VH = innerHeight; build(); buildHero(); });
  const loop = now => {
    heroTick(now);
    shred(now);
    px += (tpx - px) * .18; py += (tpy - py) * .18; if (peek.classList.contains('on')) peek.style.left = px + 'px', peek.style.top = py + 'px';
    shown += (target - shown) * .12; money.textContent = '$' + Math.round(shown).toLocaleString();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
