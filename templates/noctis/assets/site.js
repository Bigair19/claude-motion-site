(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  let VW = innerWidth, VH = innerHeight;

  const lenis = new Lenis({ duration: 1.1, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -10 }); } }));

  /* ---------- hero streaks */
  const cv = $('#streaks'), ctx = cv.getContext('2d');
  const base = document.createElement('canvas'), bctx = base.getContext('2d');
  const R = .6; // render scale: soft glow, cheap
  let W, H, cols = [], parts = [], mx = -1e4, my = -1e4, tmx = -1e4, tmy = -1e4;
  const inside = (x, y) => {
    const s = Math.min(H, W * 1.15);
    const cx = W / 2, hy = H * .36, rx = s * .17, ry = s * .225;
    if (((x - cx) / rx) ** 2 + ((y - hy) / ry) ** 2 < 1) return true;
    if (Math.abs(x - cx) < s * .075 && y > hy && y < H * .78) return true;
    if (((x - cx) / (s * .5)) ** 2 + ((y - H * 1.08) / (s * .38)) ** 2 < 1) return true;
    return false;
  };
  const build = () => {
    W = Math.round(cv.clientWidth * R); H = Math.round(cv.clientHeight * R);
    cv.width = base.width = W; cv.height = base.height = H;
    const gap = Math.max(3, Math.round(6 * R));
    cols = [];
    for (let x = gap / 2; x < W; x += gap) {
      const segs = []; let s = null;
      for (let y = 0; y <= H; y += 3) { const i = y < H && inside(x, y); if (i && s === null) s = y; if (!i && s !== null) { segs.push([s, y]); s = null; } }
      cols.push({ x, segs });
    }
    bctx.clearRect(0, 0, W, H);
    cols.forEach(c => {
      bctx.fillStyle = 'rgba(255,120,60,.035)'; bctx.fillRect(c.x, 0, 1, H);
      c.segs.forEach(([a, b]) => {
        const g = bctx.createLinearGradient(0, a, 0, b);
        g.addColorStop(0, 'rgba(255,170,100,.95)'); g.addColorStop(.12, 'rgba(255,100,40,.55)'); g.addColorStop(1, 'rgba(255,90,31,.22)');
        bctx.fillStyle = g; bctx.fillRect(c.x - .5, a, 1.6, b - a);
      });
    });
    parts = [];
    const n = Math.min(260, cols.length * 1.4);
    for (let i = 0; i < n; i++) parts.push(newPart(true));
  };
  const newPart = init => {
    const prefer = Math.random() < .7;
    let c = cols[(Math.random() * cols.length) | 0];
    if (prefer) { const withSeg = cols.filter(q => q.segs.length); if (withSeg.length) c = withSeg[(Math.random() * withSeg.length) | 0]; }
    return { c, y: init ? Math.random() * H : -40 * Math.random(), v: (40 + Math.random() * 110) * R, l: (30 + Math.random() * 120) * R };
  };
  const inSeg = (c, y) => c.segs.some(([a, b]) => y > a && y < b);
  addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); tmx = (e.clientX - r.left) * R; tmy = (e.clientY - r.top) * R; }, { passive: true });
  let lastT = performance.now(), heroVis = true;
  new IntersectionObserver(es => heroVis = es[0].isIntersecting).observe($('.hero'));
  const draw = now => {
    const dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
    if (heroVis) {
      if (matchMedia('(pointer: coarse)').matches) { tmx = W / 2 + Math.sin(now / 1800) * W * .25; tmy = H * .45 + Math.cos(now / 2300) * H * .15; }
      mx += (tmx - mx) * .08; my += (tmy - my) * .08;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(base, 0, 0);
      ctx.globalCompositeOperation = 'lighter';
      for (const p of parts) {
        p.y += p.v * dt;
        if (p.y - p.l > H) Object.assign(p, newPart(false));
        const ins = inSeg(p.c, p.y);
        const d = Math.hypot(p.c.x - mx, p.y - my), near = clamp(1 - d / (160 * R));
        const a = (ins ? .95 : .12) + near * .8;
        const g = ctx.createLinearGradient(0, p.y - p.l, 0, p.y);
        g.addColorStop(0, 'rgba(255,90,31,0)'); g.addColorStop(1, `rgba(255,${ins ? 170 : 120},${ins ? 110 : 70},${clamp(a)})`);
        ctx.fillStyle = g; ctx.fillRect(p.c.x - .6, p.y - p.l, ins ? 1.8 : 1.2, p.l);
      }
      if (mx > -1e3) {
        const rg = ctx.createRadialGradient(mx, my, 0, mx, my, 180 * R);
        rg.addColorStop(0, 'rgba(255,110,50,.22)'); rg.addColorStop(1, 'rgba(255,90,31,0)');
        ctx.fillStyle = rg; ctx.fillRect(mx - 180 * R, my - 180 * R, 360 * R, 360 * R);
      }
    }
    requestAnimationFrame(draw);
  };
  build();
  requestAnimationFrame(draw);
  let rt; addEventListener('resize', () => { VW = innerWidth; VH = innerHeight; clearTimeout(rt); rt = setTimeout(build, 150); });

  /* floating lenses drift and lean toward the cursor */
  const lenses = $$('.lens').map((l, i) => ({ l, ph: i * 1.7, k: [18, 26, 14, 22][i] }));
  let lx = 0, ly = 0;
  addEventListener('pointermove', e => { lx = e.clientX / VW - .5; ly = e.clientY / VH - .5; }, { passive: true });
  const lensTick = now => { if (heroVis) lenses.forEach(o => { const t = now / 1000 + o.ph; o.l.style.transform = `translate3d(${Math.sin(t * .5) * 10 + lx * o.k * 2}px,${Math.cos(t * .4) * 14 + ly * o.k * 2}px,0) rotate(${Math.sin(t * .3) * 8}deg)`; }); requestAnimationFrame(lensTick); };
  requestAnimationFrame(lensTick);

  /* ---------- prompt demo */
  const ptext = $('#ptext'), steps = $('#steps');
  let pi = 0, token = 0;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const runPrompt = async () => {
    const my = ++token, P = N.prompts[pi % N.prompts.length]; pi++;
    ptext.textContent = ''; steps.innerHTML = '';
    for (const ch of P.text) { if (my !== token) return; ptext.textContent += ch; await wait(28 + Math.random() * 30); }
    await wait(450);
    for (const s of P.steps) {
      if (my !== token) return;
      const li = document.createElement('li'); li.className = 'go'; li.textContent = s; steps.appendChild(li);
      await wait(700 + Math.random() * 400);
      li.className = 'ok';
    }
    await wait(2600);
    if (my === token) runPrompt();
  };
  $('#prun').onclick = runPrompt;
  runPrompt();

  /* ---------- app window */
  $('#wrows').innerHTML = N.rows.map(([a, b, c, d]) => `<div class="wrow"><span>${a}</span><span>${b}</span><span class="st ${c}">${c}</span><span>${d}</span></div>`).join('');
  const app = $('.app'), win = $('#win');
  const appTick = () => {
    const r = app.getBoundingClientRect();
    if (r.bottom < 0 || r.top > VH) return;
    const p = clamp(-r.top / (app.offsetHeight - VH));
    const k = smooth(0, .55, p);
    win.style.transform = `translate3d(0,${(1 - k) * 12}vh,0) rotateX(${(1 - k) * 32}deg) scale(${.84 + k * .16})`;
  };

  /* ---------- about words */
  const about = $('#about');
  const hot = ['twice.', 'ask'];
  about.innerHTML = about.textContent.split(' ').map(w => `<span${hot.includes(w) ? ' class="hot"' : ''}>${w}</span>`).join(' ');
  const aw = $$('span', about);
  const aboutTick = () => {
    const r = about.getBoundingClientRect();
    if (r.bottom < -50 || r.top > VH + 50) return;
    const p = clamp((VH * .8 - r.top) / (r.height + VH * .3));
    const n = Math.round(p * aw.length);
    aw.forEach((s, i) => s.classList.toggle('on', i < n));
  };

  /* ---------- features */
  const fitems = $$('.fitem'), fimgs = $$('.fimg'), fcur = $('#fcur');
  let fi = -1;
  const featTick = () => {
    let best = 0, bd = 1e9;
    fitems.forEach((f, i) => { const r = f.getBoundingClientRect(); const d = Math.abs(r.top + Math.min(r.height, VH * .4) / 2 - VH * .55); if (d < bd) { bd = d; best = i; } });
    if (best !== fi) { fi = best; fitems.forEach((f, i) => f.classList.toggle('on', i === best)); fimgs.forEach((f, i) => f.classList.toggle('on', i === best)); fcur.textContent = '0' + (best + 1); }
  };

  /* ---------- cards */
  const tog = $('#tog'), togl = $('#togl');
  tog.classList.add('on');
  tog.onclick = () => { tog.classList.toggle('on'); togl.textContent = tog.classList.contains('on') ? 'Ask before sending' : 'Send on its own'; };
  const log = $('#log'); let li = 0;
  const pushLog = () => { const d = document.createElement('div'); d.textContent = N.log[li++ % N.log.length]; log.appendChild(d); while (log.children.length > 5) log.firstElementChild.remove(); };
  for (let i = 0; i < 4; i++) pushLog();
  setInterval(pushLog, 1400);

  /* ---------- counters */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const b = e.target, n = +b.dataset.n, s = b.dataset.s || '', st = performance.now();
    const step = now => { const k = clamp((now - st) / 1500); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + s; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .5 });
  $$('.benin b').forEach(b => io.observe(b));

  /* ---------- use cases */
  const utabs = $('#utabs');
  const showUse = i => {
    const u = N.uses[i];
    $$('button', utabs).forEach((b, j) => b.classList.toggle('on', i === j));
    $('#utitle').textContent = u.title; $('#utime').textContent = u.time;
    $('#utl').innerHTML = u.steps.map(([a, t], k) => `<li style="animation-delay:${k * .12}s">${a}<span>${t}</span></li>`).join('');
  };
  N.uses.forEach((u, i) => { const b = document.createElement('button'); b.textContent = u.tab; b.onclick = () => showUse(i); utabs.appendChild(b); });
  showUse(0);

  /* ---------- quotes marquee */
  const qrow = $('#qrow');
  const qhtml = N.quotes.map(([q, n, r, p]) => `<figure class="q glass glass3d gstill"><p>“${q}”</p><div class="who"><img src="img/${p}.webp" alt=""><div><b>${n}</b><small>${r}</small></div></div></figure>`).join('');
  qrow.innerHTML = qhtml + qhtml;
  let qx = 0, qhover = false;
  qrow.addEventListener('pointerenter', () => qhover = true); qrow.addEventListener('pointerleave', () => qhover = false);

  /* ---------- pricing */
  const plans = $('#plans'), bill = $('#bill'), pill = $('i', bill);
  let yearly = 0;
  const renderPlans = () => {
    plans.innerHTML = N.plans.map(p => {
      const amt = yearly ? Math.round(p.m * .8) : p.m;
      return `<div class="plan glass glass3d gstill${p.pop ? ' pop hot' : ''}"><div class="pn"><span>${p.name}</span>${p.pop ? '<span class="tag">Most popular</span>' : ''}</div><div class="amt flip">$${amt}<small>/ month${yearly ? ', billed yearly' : ''}</small></div><p class="pd">${p.d}</p><ul>${p.f.map(f => `<li>${f}</li>`).join('')}</ul><a href="#pricing">Start with ${p.name}</a></div>`;
    }).join('');
  };
  const movePill = () => { const b = $('button.on', bill); pill.style.width = b.offsetWidth + 'px'; pill.style.transform = `translateX(${b.offsetLeft - 5}px)`; };
  $$('button', bill).forEach(b => b.onclick = () => { $$('button', bill).forEach(q => q.classList.toggle('on', q === b)); yearly = +b.dataset.y; renderPlans(); movePill(); });
  renderPlans(); document.fonts.ready.then(movePill); movePill();
  addEventListener('resize', movePill);

  /* ---------- faq */
  $('#qa').innerHTML = N.faq.map(([q, a]) => `<div class="qi"><button type="button">${q}<i></i></button><div class="ans"><p>${a}</p></div></div>`).join('');
  $$('.qi').forEach(q => $('button', q).onclick = () => { const o = q.classList.contains('open'); $$('.qi').forEach(x => x.classList.remove('open')); if (!o) q.classList.add('open'); });
  $('.qi').classList.add('open');

  /* ---------- loop */
  let lt = performance.now();
  const loop = now => {
    const dt = Math.min(.05, (now - lt) / 1000); lt = now;
    appTick(); aboutTick(); featTick();
    if (!qhover) { qx -= 40 * dt; const half = qrow.scrollWidth / 2; if (-qx >= half) qx += half; qrow.style.transform = `translate3d(${qx}px,0,0)`; }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
