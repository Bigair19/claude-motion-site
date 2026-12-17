(() => {
  const S = window.S, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => 1 - Math.pow(1 - t, 3);
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let VH = innerHeight, SY = 0;

  /* smooth scroll on wheel; touch keeps native momentum */
  let lenis = null;
  if (window.Lenis && !reduce) lenis = new Lenis({ lerp: .08, wheelMultiplier: .9, smoothWheel: true, syncTouch: false });
  const nav = $('#nav'), menu = $('.menu'), sheet = $('.sheet');
  const closeMenu = () => { sheet.classList.remove('on'); sheet.setAttribute('aria-hidden', 'true'); menu.setAttribute('aria-expanded', 'false'); lenis && lenis.start(); };
  menu.addEventListener('click', () => { const o = !sheet.classList.contains('on'); sheet.classList.toggle('on', o); sheet.setAttribute('aria-hidden', !o); menu.setAttribute('aria-expanded', o); lenis && (o ? lenis.stop() : lenis.start()); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); lenis ? lenis.scrollTo(h === '#top' ? 0 : t, { duration: 1.6, easing: t => 1 - Math.pow(1 - t, 4) }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* cached geometry */
  const GEO = new Map();
  const remeasure = () => { const y = scrollY; GEO.forEach((v, el) => { const r = el.getBoundingClientRect(); v.t = r.top + y; v.h = r.height; }); };
  const box = el => { let v = GEO.get(el); if (!v) { const r = el.getBoundingClientRect(); v = { t: r.top + scrollY, h: r.height }; GEO.set(el, v); } return { top: v.t - SY, bottom: v.t - SY + v.h, height: v.h }; };
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('in'); e.target._on && e.target._on(); io.unobserve(e.target); }), { threshold: .18, rootMargin: '0px 0px -6% 0px' });
  const count = (el, to, suf, pad, dur = 1800) => { const t0 = performance.now(); const f = t => { const k = ease(clamp((t - t0) / dur)); el.textContent = String(Math.round(to * k)).padStart(pad || 1, '0') + suf; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };

  /* cursor */
  const cur = $('#cur'); let cx = innerWidth / 2, cy = innerHeight / 2, ccx = cx, ccy = cy;
  if (fine) addEventListener('pointermove', e => { cx = e.clientX; cy = e.clientY; }, { passive: true });

  /* ================= HERO ================= */
  const hero = $('#hero'), himg = $('.hbg img'), spot = $('#spot'), cyc = $('#cyc');
  const setWord = w => { cyc.innerHTML = [...w].map(c => `<span class="ch">${c}</span>`).join(''); };
  setWord(S.words[0]);
  let wi = 0;
  function cycle() {
    const chs = $$('.ch', cyc); chs.forEach((c, i) => setTimeout(() => c.classList.add('off'), i * 40));
    setTimeout(() => { wi = (wi + 1) % S.words.length; setWord(S.words[wi]); const n = $$('.ch', cyc); n.forEach(c => c.classList.add('off')); requestAnimationFrame(() => requestAnimationFrame(() => n.forEach((c, i) => setTimeout(() => c.classList.remove('off'), i * 50)))); }, chs.length * 40 + 450);
  }
  const go = () => { document.body.classList.add('loaded'); if (!reduce) setInterval(cycle, 3200); };
  himg.complete ? requestAnimationFrame(go) : himg.addEventListener('load', go);
  let hmx = 0, hmy = 0, shx = 0, shy = 0;
  if (fine) hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); hmx = (e.clientX - r.left) / r.width; hmy = (e.clientY - r.top) / r.height; });
  function heroFrame() {
    const r = box(hero); if (r.bottom < 0) return;
    shx = lerp(shx, hmx, .08); shy = lerp(shy, hmy, .08);
    const p = clamp(-r.top / r.height);
    himg.style.transform = `translate3d(${(shx - .5) * -20}px,${p * 18}%,0) scale(${1 + p * .08})`;
    if (fine) { spot.style.setProperty('--sx', shx * 100 + '%'); spot.style.setProperty('--sy', shy * 100 + '%'); }
  }

  /* ================= INTRO: words light up as you scroll ================= */
  const bigp = $('#bigp');
  bigp.innerHTML = bigp.textContent.trim().split(/\s+/).map(w => `<span class="wd">${w}</span>`).join(' ');
  const wds = $$('.wd', bigp); let lit = -1;
  function introFrame() {
    const r = box(bigp); if (r.bottom < -100 || r.top > VH + 100) return;
    const p = clamp((VH * .82 - r.top) / (r.height + VH * .35)); const n = Math.round(p * wds.length);
    if (n !== lit) { wds.forEach((w, i) => w.classList.toggle('on', i < n)); lit = n; }
  }

  /* ================= WORK ================= */
  const wgrid = $('#wgrid');
  wgrid.innerHTML = S.work.map(w => `<article class="wc"><div class="wimg"><img src="${w.img}" alt="${w.name} project visual" loading="lazy"><span class="wn">${w.n}</span></div><div class="wmeta"><small>${w.tags}</small><b>${w.name}</b><p>${w.d}</p></div></article>`).join('');
  $$('.wc', wgrid).forEach(c => {
    io.observe(c);
    if (!fine) return;
    const im = $('.wimg', c);
    c.addEventListener('pointerenter', () => cur.classList.add('on'));
    c.addEventListener('pointerleave', () => { cur.classList.remove('on'); im.style.setProperty('--rx', '0deg'); im.style.setProperty('--ry', '0deg'); });
    im.addEventListener('pointermove', e => { const r = im.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; im.style.setProperty('--ry', x * 6 + 'deg'); im.style.setProperty('--rx', -y * 6 + 'deg'); });
  });

  /* ================= SERVICES ================= */
  const slist = $('#slist'), peek = $('#peek'), pimg = $('img', peek);
  slist.innerHTML = S.services.map((s, i) => `<li class="si" data-i="${i}"><button aria-expanded="false"><span class="sn">0${i + 1}</span><span class="st">${s.t}</span></button><div class="sbody"><div><p>${s.d}</p><small>${s.tags}</small></div></div></li>`).join('');
  const sis = $$('.si', slist);
  sis.forEach((li, i) => {
    $('button', li).addEventListener('click', () => { const o = !li.classList.contains('open'); sis.forEach(x => { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); }); li.classList.toggle('open', o); $('button', li).setAttribute('aria-expanded', o); setTimeout(() => { remeasure(); lenis && lenis.resize(); }, 750); });
    if (fine) { li.addEventListener('pointerenter', () => { pimg.src = S.services[i].img; peek.style.setProperty('--pr', (i % 2 ? 5 : -5) + 'deg'); peek.classList.add('on'); }); li.addEventListener('pointerleave', () => peek.classList.remove('on')); }
  });
  sis[0].classList.add('open'); $('button', sis[0]).setAttribute('aria-expanded', 'true');
  let px = 0, py = 0;

  /* ================= ABOUT ================= */
  const stats = $('#stats'), aimg = $('.aimg img'), aw = $('.aimg');
  stats.innerHTML = S.stats.map(s => `<div class="stt"><b>${'0'.padStart(s.pad || 1, '0')}${s.suf}</b><small>${s.label}</small></div>`).join('');
  $$('.stt', stats).forEach((el, i) => { el._on = () => count($('b', el), S.stats[i].n, S.stats[i].suf, S.stats[i].pad); io.observe(el); });
  function aboutFrame() { const r = box(aw); if (r.bottom < 0 || r.top > VH) return; const p = (r.top + r.height / 2) / (VH + r.height); aimg.style.transform = `translate3d(0,${(p - .5) * 14 - 8}%,0)`; }

  /* ================= PROCESS: cards stack ================= */
  const stack = $('#stack');
  stack.innerHTML = S.steps.map((s, i) => `<article class="pc" style="--i:${i}"><i class="dim"></i><span class="pn">0${i + 1}</span><div class="pb"><small><i></i>Step</small><h3>${s.t}</h3><p>${s.d}</p></div></article>`).join('');
  const pcs = $$('.pc', stack); pcs.forEach(c => c._d = $('.dim', c));
  function processFrame() {
    const r = box(stack); if (r.bottom < 0 || r.top > VH) return;
    const tops = pcs.map(c => c.getBoundingClientRect().top);
    pcs.forEach((c, i) => { if (i === pcs.length - 1) return; const stick = pstick[i] || (pstick[i] = parseFloat(getComputedStyle(c).top)); let depth = 0; for (let j = i + 1; j < pcs.length; j++) depth += clamp(1 - (tops[j] - stick) / (VH * .6)); const k = Math.round(depth * 200) / 200; if (c._k === k) return; c._k = k; c.style.transform = `scale(${1 - k * .045})`; c._d.style.opacity = Math.min(.6, k * .22); });
  }
  const pstick = pcs.map(c => 0);

  /* ================= REVIEWS ================= */
  const rq = $('#rq'), rn = $('#rn'), rwho = $('#rwho'), rrole = $('#rrole'), rav = $('#rav'), rbar = $('#rbar');
  let ri = 0, rt0 = performance.now();
  const setR = i => { const r = S.reviews[i]; rq.textContent = r.q; rwho.textContent = r.who; rrole.textContent = r.role; rav.textContent = r.who.split(' ').map(x => x[0]).join(''); rn.textContent = `0${i + 1} / 0${S.reviews.length}`; };
  setR(0);
  const showR = d => { rq.classList.add('out'); setTimeout(() => { ri = (ri + d + S.reviews.length) % S.reviews.length; setR(ri); rq.classList.remove('out'); }, 450); rt0 = performance.now(); };
  $('#rprev').addEventListener('click', () => showR(-1)); $('#rnext').addEventListener('click', () => showR(1));
  const rbox = $('.rbox');
  function reviewFrame(t) { const r = box(rbox); if (r.bottom < 0 || r.top > VH) { rt0 = t - (rt0 ? 0 : 0); return; } const k = (t - rt0) / 7000; rbar.style.width = clamp(k) * 100 + '%'; if (k >= 1) showR(1); }

  /* clients marquee */
  const shapes = ['<circle cx="12" cy="12" r="8"/>', '<rect x="5" y="5" width="14" height="14" rx="2"/>', '<path d="M12 3l9 16H3z"/>', '<path d="M4 12h16M12 4v16"/>', '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>', '<path d="M4 18L12 4l8 14"/>', '<rect x="4" y="8" width="16" height="8" rx="4"/>', '<path d="M5 5l14 14M19 5L5 19"/>'];
  const ctrack = $('#ctrack'); const one = S.clients.map((c, i) => `<span class="cl2"><svg viewBox="0 0 24 24">${shapes[i % shapes.length]}</svg>${c}</span>`).join('');
  ctrack.innerHTML = one + one;
  let mxo = 0, mw = 0; const clients = $('.clients');
  function marqueeFrame(dt) { const r = box(clients); if (r.bottom < 0 || r.top > VH) return; mw = mw || ctrack.scrollWidth / 2; const v = lenis ? Math.abs(lenis.velocity || 0) : 0; mxo -= (.5 + v * .1) * dt / 16; if (mxo < -mw) mxo += mw; ctrack.style.transform = `translate3d(${mxo}px,0,0)`; }

  /* ================= CTA ================= */
  io.observe($('.ccard'));
  const mag = $('#mag'), magS = $('span', mag);
  if (fine) { mag.addEventListener('pointermove', e => { const r = mag.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; mag.style.transform = `translate(${x * .3}px,${y * .3}px)`; magS.style.transform = `translate(${x * .15}px,${y * .15}px)`; }); mag.addEventListener('pointerleave', () => { mag.style.transform = ''; magS.style.transform = ''; }); }

  $$('.rv').forEach(el => io.observe(el));

  /* ================= LOOP ================= */
  let lastY = 0, lastT = performance.now();
  function frame(t) {
    if (lenis) lenis.raf(t);
    const y = lenis ? lenis.scroll : scrollY, dt = Math.min(48, t - lastT); lastT = t; SY = y;
    processFrame();
    if (!sheet.classList.contains('on')) { if (y > lastY + 4 && y > VH * .5) nav.classList.add('hide'); else if (y < lastY - 4 || y < VH * .5) nav.classList.remove('hide'); }
    lastY = y;
    if (fine) { ccx = lerp(ccx, cx, .2); ccy = lerp(ccy, cy, .2); cur.style.left = ccx + 'px'; cur.style.top = ccy + 'px'; px = lerp(px, cx, .14); py = lerp(py, cy, .14); peek.style.left = px + 'px'; peek.style.top = py + 'px'; }
    heroFrame(); introFrame(); aboutFrame(); reviewFrame(t); marqueeFrame(dt);
    requestAnimationFrame(frame);
  }
  const layout = () => { VH = innerHeight; mw = 0; pstick.fill(0); remeasure(); };
  addEventListener('resize', layout); new ResizeObserver(remeasure).observe(document.body); addEventListener('load', layout);
  requestAnimationFrame(frame);
})();
