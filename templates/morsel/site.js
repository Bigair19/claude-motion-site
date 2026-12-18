(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = window.M;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const oc = t => 1 - Math.pow(1 - t, 3);
  const io4 = t => t < .5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const mob = () => innerWidth <= 640;
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const vw = () => document.documentElement.clientWidth || innerWidth;
  let VW = vw(), VH = innerHeight;
  document.body.classList.add('intro');
  /* cached section geometry: scroll handlers never force layout */
  const GEO = new Map(); let SY = 0;
  const remeasure = () => { const y = scrollY; GEO.forEach((v, el) => { const r = el.getBoundingClientRect(); v.t = r.top + y; v.h = r.height; }); };
  const box = el => { let v = GEO.get(el); if (!v) { const r = el.getBoundingClientRect(); v = { t: r.top + scrollY, h: r.height }; GEO.set(el, v); } return { top: v.t - SY, bottom: v.t - SY + v.h, height: v.h }; };

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) lenis = new Lenis({ lerp: .075, wheelMultiplier: .9, smoothWheel: true, syncTouch: false });
  const goTo = h => { const t = $(h); if (!t) return; lenis ? lenis.scrollTo(h === '#top' ? 0 : t, { duration: 1.6, easing: t => 1 - Math.pow(1 - t, 4) }) : t.scrollIntoView({ behavior: 'smooth' }); };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h.length < 2) return; e.preventDefault(); closeMenu(); goTo(h); }));

  /* ---------- nav ---------- */
  const nav = $('#nav'), menu = $('.menu'), sheet = $('.sheet'), navLinks = $$('.links a');
  function closeMenu() { sheet.classList.remove('on'); menu.setAttribute('aria-expanded', 'false'); lenis && lenis.start(); }
  menu.addEventListener('click', () => { const o = !sheet.classList.contains('on'); sheet.classList.toggle('on', o); menu.setAttribute('aria-expanded', o); lenis && (o ? lenis.stop() : lenis.start()); });

  /* ---------- reveals ---------- */
  $$('h2.rv').forEach(h => {
    const tmp = document.createElement('div'); tmp.innerHTML = h.innerHTML;
    const out = [];
    tmp.childNodes.forEach(n => {
      if (n.nodeType === 3) n.textContent.split(/\s+/).filter(Boolean).forEach(w => out.push(`<span class="w"><span>${w}</span></span>`));
      else if (n.nodeName === 'BR') out.push('<br>');
      else n.textContent.split(/\s+/).filter(Boolean).forEach(w => out.push(`<span class="w"><span><em>${w}</em></span></span>`));
    });
    h.innerHTML = out.join(' ').replace(/ <br> /g, '<br>');
    $$('.w>span', h).forEach((s, i) => s.style.transitionDelay = (i * .06) + 's');
  });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  $$('.rv,.up').forEach(el => io.observe(el));
  $$('.bento .bc').forEach((el, i) => el.style.transitionDelay = (i % 3) * .08 + 's');

  /* ---------- spotlight cards ---------- */
  const spot = el => el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', e.clientX - r.left + 'px'); el.style.setProperty('--my', e.clientY - r.top + 'px'); });

  /* ================= HERO ================= */
  const hero = $('#hero'), photo = $('#photo'), pimg = $('#pimg'), shade = $('.shade', photo), scanline = $('#scanline'), arEl = $('#ar'), arsum = $('#arsum'), arn = $('#arn');
  const htxt = $('#htxt'), device = $('#device'), dsheet = $('#dsheet'), dk = $('#dk'), rings = $('#rings'), cue = $('#cue');
  const NW = 2160, NH = 3840;
  let H = {};
  const tags = D.ar.map(t => {
    const el = document.createElement('div'); el.className = 'tag';
    el.innerHTML = `<span class="ln2"></span><span class="dot"></span><span class="lab glass"><b>${t.kcal} kcal</b><small>${t.name}</small></span>`;
    arEl.append(el); return { el, t, ln: $('.ln2', el), lab: $('.lab', el) };
  });
  const ringSvg = $('svg', rings);
  const arcs = $$('.ar1', rings).map(c => { const L = 2 * Math.PI * +c.getAttribute('r'); c.style.setProperty('--L', L); return { c, L, v: parseFloat(c.style.getPropertyValue('--v')) }; });
  function coverZ(w, h) { return Math.max(w / H.W0, h / H.H0); }
  function heroLayout() {
    const m = mob();
    H.W0 = NW; H.H0 = NH;
    pimg.style.width = NW + 'px'; pimg.style.height = NH + 'px';
    // viewfinder panel
    const tb = htxt.offsetTop + htxt.offsetHeight;
    if (m) { H.pan = { x: 0, y: 0, w: VW, h: VH, r: 0 }; H.pan0 = { x: 14, y: Math.max(tb + 24, VH * .62), w: VW - 28, h: VH * .7, r: 28 }; }
    else {
      const w = Math.min(980, VW * .7), y = 84; H.pan = { x: (VW - w) / 2, y, w, h: VH - y - 22, r: 40 };
      const w0 = Math.min(860, VW * .58); H.pan0 = { x: (VW - w0) / 2, y: Math.max(tb + 40, VH * .66), w: w0, h: VH * .8, r: 36 };
    }
    const P0 = H.pan;
    H.z0 = m ? Math.max(coverZ(P0.w, P0.h), (VW * 1.25) / (H.W0 * .85)) : coverZ(P0.w, P0.h) * 1.04;
    H.zS = m ? Math.max(coverZ(H.pan0.w, H.pan0.h), (VW * 1.1) / (H.W0 * .85)) : coverZ(H.pan0.w, H.pan0.h) * 1.04;
    H.cx0 = P0.x + P0.w / 2; H.cy0 = m ? VH * .42 : P0.y + P0.h / 2;
    H.cxS = H.pan0.x + H.pan0.w / 2; H.cyS = H.pan0.y + Math.min(H.pan0.h / 2, (VH - H.pan0.y) * .62);
    const w = m ? Math.min(236, VW * .6) : 300, h = w * 2.06;
    const x = (VW - w) / 2, y = (VH - h) / 2 + (m ? 8 : 18);
    H.ph = { x, y, w, h, r: m ? 34 : 42 };
    H.zP = Math.max(coverZ(w, h), (w * 1.18) / (H.W0 * .85));
    H.cxP = x + w / 2; H.cyP = y + h * .4;
    device.style.left = x + 'px'; device.style.top = y + 'px'; device.style.width = w + 'px'; device.style.height = h + 'px';
    rings.style.transform = `translateY(${y + h / 2 - VH / 2}px)`;
    arsum.style.left = VW / 2 + 'px'; arsum.style.top = (m ? 80 : P0.y + 20) + 'px';
    H.k = m ? .55 : .9;
    tags.forEach(({ t, ln, lab }) => {
      const k = H.k, o = m ? { l: [44, -62], r: [-44, -62], t: [0, -66], b: [-10, 64] }[t.side] : { l: [-170 * k, -40 * k], r: [150 * k, -36 * k], t: [-30 * k, -110 * k], b: [-70 * k, 105 * k] }[t.side];
      const len = Math.hypot(o[0], o[1]) - 30, a = Math.atan2(o[1], o[0]);
      ln.style.setProperty('--len', len + 'px'); ln.style.setProperty('--a', a + 'rad');
      lab.style.setProperty('--lx', o[0] + 'px'); lab.style.setProperty('--ly', o[1] + 'px');
    });
  }
  const FX = .53, FY = .53;
  const fzs = $$('.fz');
  let mx = 0, my = 0, smx = 0, smy = 0;
  if (fine) addEventListener('pointermove', e => { mx = e.clientX / VW - .5; my = e.clientY / VH - .5; }, { passive: true });
  function heroFrame() {
    const r = box(hero); if (r.bottom < -50 || r.top > VH) return;
    const now = performance.now(); smx = lerp(smx, mx, .05); smy = lerp(smy, my, .05);
    const p = clamp(-r.top / (r.height - VH));
    const m = VW < 641;
    const a = oc(seg(p, 0, .14));
    htxt.style.transform = `translateY(${-a * 120}px) scale(${1 - a * .06})`; htxt.style.opacity = 1 - seg(p, 0, .1);
    fzs.forEach((f, i) => { const k = +f.dataset.z; f.style.transform = `translate(${smx * 46 * k}px,${smy * 34 * k - p * VH * 1.1 * k}px) rotate(${(i % 2 ? 1 : -1) * p * 70 * k + Math.sin(now / 1700 + i * 1.3) * 6}deg) translateY(${Math.sin(now / 1300 + i) * 10}px)`; f.style.opacity = (1 - seg(p, .02, .2)); }); 
    htxt.style.pointerEvents = p > .05 ? 'none' : '';
    cue.style.opacity = 1 - seg(p, 0, .05);
    shade.style.opacity = lerp(.25, .15, a) + seg(p, .44, .6) * .6;
    const gr = io4(seg(p, 0, .16)), zoom = 1 + oc(seg(p, .1, .34)) * .05, mo = io4(seg(p, .44, .64));
    const PS = H.pan0, PF = H.pan, P1 = H.ph;
    const P0 = { x: lerp(PS.x, PF.x, gr), y: lerp(PS.y, PF.y, gr), w: lerp(PS.w, PF.w, gr), h: lerp(PS.h, PF.h, gr), r: lerp(PS.r, PF.r, gr) };
    const z = lerp(lerp(H.zS, H.z0, gr) * zoom, H.zP, mo), cx = lerp(lerp(H.cxS, H.cx0, gr), H.cxP, mo), cy = lerp(lerp(H.cyS, H.cy0, gr), H.cyP, mo);
    const ox = cx - VW / 2 - (FX - .5) * H.W0 * z, oy = cy - VH / 2 - (FY - .5) * H.H0 * z;
    const ptf = `translate(calc(-50% + ${ox.toFixed(1)}px),calc(-50% + ${oy.toFixed(1)}px)) scale(${z.toFixed(4)})`; if (pimg._t !== ptf) { pimg._t = ptf; pimg.style.transform = ptf; }
    const X = lerp(P0.x, P1.x, mo), Y = lerp(P0.y, P1.y, mo), W = lerp(P0.w, P1.w, mo), Hh = lerp(P0.h, P1.h, mo), R = lerp(P0.r, P1.r, mo);
    const cpv = `inset(${Y.toFixed(1)}px ${(VW - X - W).toFixed(1)}px ${(VH - Y - Hh).toFixed(1)}px ${X.toFixed(1)}px round ${R.toFixed(1)}px)`; if (photo._c !== cpv) { photo._c = cpv; photo.style.clipPath = cpv; }
    device.style.opacity = seg(p, .56, .64);
    device.style.transform = `scale(${lerp(1.06, 1, seg(p, .56, .66))})`;
    const sl = seg(p, .12, .3);
    scanline.style.opacity = sl > 0 && sl < 1 ? 1 : 0;
    scanline.style.left = PF.x + 'px'; scanline.style.width = PF.w + 'px';
    scanline.style.transform = `translateY(${lerp(PF.y - 140, PF.y + PF.h - 140, sl)}px)`;
    arsum.classList.toggle('on', p > .14 && p < .46);
    let sum = 0;
    tags.forEach(({ el, t }, i) => {
      const on = p > .18 + i * .035 && p < .46;
      el.classList.toggle('on', on);
      if (p > .18 + i * .035) sum += t.kcal;
      el.style.transform = `translate(${VW / 2 + ox + (t.x - .5) * H.W0 * z}px,${VH / 2 + oy + (t.y - .5) * H.H0 * z}px)`;
    });
    const cur = +arn.dataset.v || 0, nx = lerp(cur, sum, .15);
    arn.dataset.v = Math.abs(nx - sum) < .5 ? sum : nx; const av = Math.round(+arn.dataset.v); if (arn._v !== av) { arn._v = av; arn.textContent = av; }
    const sh = oc(seg(p, .66, .78));
    dsheet.style.setProperty('--y', (1 - sh) * 120 + '%');
    const dkv = Math.round(412 * oc(seg(p, .68, .8))); if (dk._v !== dkv) { dk._v = dkv; dk.textContent = dkv; }
    const rop = seg(p, .74, .76); if (rings._o !== rop) { rings._o = rop; rings.style.opacity = rop; }
    rings.classList.toggle('on', p > .82);
    if (p > .72) {
      arcs.forEach((o, i) => { const f = oc(seg(p, .74 + i * .02, .9 + i * .02)); const d = (o.L * (1 - o.v * f)).toFixed(1); if (o._d !== d) { o._d = d; o.c.style.strokeDashoffset = d; } });
      const rr = `rotate(${(-90 + p * 40).toFixed(2)}deg)`; if (ringSvg._r !== rr) { ringSvg._r = rr; ringSvg.style.transform = rr; }
    }
  }

  /* ================= SWIPE DECK ================= */
  const deckEl = $('#deck'), leftEl = $('#left'), bused = $('#bused'), bnew = $('#bnew'), bmsg = $('#bmsg');
  let eaten = D.eatenSoFar, cards = [];
  deckEl.setAttribute('data-lenis-prevent', '');
  function budgetUI(extra = 0, bad = false) {
    const left = D.budget - eaten;
    leftEl.textContent = fmt(left - extra);
    leftEl.parentElement.style.color = left - extra < 0 ? 'var(--per)' : '';
    bused.style.width = Math.min(100, eaten / D.budget * 100) + '%';
    bnew.style.width = Math.min(100 - eaten / D.budget * 100, extra / D.budget * 100) + '%';
    bnew.classList.toggle('bad', bad);
  }
  function buildDeck() {
    deckEl.innerHTML = ''; cards = [];
    D.deck.forEach((f, i) => {
      const c = document.createElement('div'); c.className = 'card';
      c.innerHTML = `<span class="stamp y">LOG IT</span><span class="stamp n">SKIP</span><div class="cimg"><img src="img/icons/i${f.i}.webp" alt="" draggable="false"></div>
        <div class="cmeta"><h3>${f.name}</h3><span class="ck">${f.kcal} kcal</span></div><p class="why">${f.why}</p>`;
      c.style.zIndex = 100 - i; deckEl.append(c); cards.push({ c, f });
    });
    layoutDeck(); budgetUI(); bmsg.textContent = 'Drag a card, or use the buttons.';
  }
  function layoutDeck() {
    cards.forEach(({ c }, i) => {
      if (c.dataset.gone) return;
      const k = cards.filter(x => !x.c.dataset.gone).findIndex(x => x.c === c);
      c.style.transform = `translateY(${Math.min(k, 3) * 16}px) scale(${1 - Math.min(k, 3) * .05})`;
      c.style.opacity = k > 3 ? 0 : 1;
      c.style.pointerEvents = k === 0 ? 'auto' : 'none';
    });
    if (!cards.some(x => !x.c.dataset.gone)) {
      const e = document.createElement('div'); e.className = 'empty'; e.innerHTML = 'All caught up.<br>Tap shuffle to go again.'; deckEl.append(e);
    }
  }
  const top = () => cards.find(x => !x.c.dataset.gone);
  function decide(right) {
    const t = top(); if (!t) return;
    const { c, f } = t; c.dataset.gone = 1; c.classList.remove('drag');
    c.style.transition = 'transform .7s var(--ease),opacity .7s';
    c.style.transform = `translate(${(right ? 1 : -1) * VW * .7}px,${-40}px) rotate(${right ? 24 : -24}deg)`;
    c.style.opacity = 0;
    if (right) {
      eaten += f.kcal;
      const left = D.budget - eaten;
      bmsg.textContent = f.yes ? `Logged ${f.name.toLowerCase()}. Good call.` : left < 0 ? `Logged anyway. You're ${fmt(-left)} kcal over.` : `Logged. Morsel would have skipped that one.`;
    } else bmsg.textContent = f.yes ? `Skipped. That one was actually a good fit.` : `Skipped ${f.name.toLowerCase()}. Nice.`;
    budgetUI();
    setTimeout(() => { c.style.display = 'none'; layoutDeck(); }, 650);
    layoutDeck();
  }
  let drag = null;
  deckEl.addEventListener('pointerdown', e => {
    const t = top(); if (!t || !t.c.contains(e.target)) return;
    drag = { x: e.clientX, y: e.clientY, dx: 0, dy: 0, t }; t.c.classList.add('drag'); t.c.setPointerCapture(e.pointerId);
  });
  deckEl.addEventListener('pointermove', e => {
    if (!drag) return;
    drag.dx = e.clientX - drag.x; drag.dy = e.clientY - drag.y;
    const { c, f } = drag.t;
    c.style.transform = `translate(${drag.dx}px,${drag.dy * .3}px) rotate(${drag.dx * .06}deg)`;
    const k = clamp(Math.abs(drag.dx) / 120);
    $('.stamp.y', c).style.opacity = drag.dx > 0 ? k : 0; $('.stamp.n', c).style.opacity = drag.dx < 0 ? k : 0;
    if (drag.dx > 20) budgetUI(f.kcal * k, !f.yes); else budgetUI();
  });
  const endDrag = () => {
    if (!drag) return; const { dx, t } = drag; drag = null; t.c.classList.remove('drag');
    if (Math.abs(dx) > 110) decide(dx > 0);
    else { $$('.stamp', t.c).forEach(s => s.style.opacity = 0); budgetUI(); layoutDeck(); }
  };
  deckEl.addEventListener('pointerup', endDrag); deckEl.addEventListener('pointercancel', endDrag);
  $('#byes').addEventListener('click', () => { const t = top(); if (t) { $('.stamp.y', t.c).style.opacity = 1; } decide(true); });
  $('#bno').addEventListener('click', () => { const t = top(); if (t) { $('.stamp.n', t.c).style.opacity = 1; } decide(false); });
  $('#bagain').addEventListener('click', () => { eaten = D.eatenSoFar; buildDeck(); });
  buildDeck();
  new IntersectionObserver(async (es, o) => {
    if (!es[0].isIntersecting) return; o.disconnect();
    await wait(700); const t = top(); if (!t || drag) return;
    t.c.style.transition = 'transform .7s var(--spring)'; t.c.style.transform = 'translateX(70px) rotate(5deg)'; $('.stamp.y', t.c).style.opacity = .6; budgetUI(t.f.kcal * .6);
    await wait(800); t.c.style.transform = 'translateX(-60px) rotate(-4deg)'; $('.stamp.y', t.c).style.opacity = 0; $('.stamp.n', t.c).style.opacity = .6; budgetUI();
    await wait(800); $('.stamp.n', t.c).style.opacity = 0; layoutDeck(); setTimeout(() => t.c.style.transition = '', 700);
  }, { threshold: .5 }).observe(deckEl);

  /* ================= DECODE ================= */
  const dec = $('#decode'), stage = $('#stage'), dtop = $('.dtop'), dsum = $('#dsum'), segEl = $('.dbot .seg'), segBtns = $$('button', segEl), segPill = $('i', segEl);
  const L = window.BURGER || [];
  let metric = 'kcal';
  const unit = { kcal: 'kcal', protein: 'g protein', fat: 'g fat' };
  const layers = D.burger.map((b, i) => {
    const el = document.createElement('div'); el.className = 'ly';
    el.innerHTML = `<img src="img/burger/b${i}.webp" alt="${b.name}"><div class="bar2${i % 2 ? ' lft' : ''}"><span class="wire"></span><span class="tr2"><i class="fill"></i></span><span class="bl"><b></b><small>${b.name}</small></span></div>`;
    stage.append(el); return { el, bar: $('.bar2', el), fill: $('.fill', el), val: $('.bl b', el), b };
  });
  function setMetric(k) {
    metric = k; const max = Math.max(...D.burger.map(b => b[k]));
    layers.forEach(l => { l.fill.style.setProperty('--f', l.b[k] / max); l.val.textContent = `${l.b[k]} ${unit[k]}`; });
    const tot = D.burger.reduce((s, b) => s + b[k], 0);
    dsum.textContent = `${tot} ${unit[k]}`;
    segBtns.forEach(b => b.classList.toggle('on', b.dataset.k === k)); placeSeg(segEl, segBtns, segPill);
  }
  function placeSeg(el, btns, pill) { const b = btns.find(x => x.classList.contains('on')); pill.style.width = b.offsetWidth + 'px'; pill.style.transform = `translateX(${b.offsetLeft - 4}px)`; }
  segBtns.forEach(b => b.addEventListener('click', () => setMetric(b.dataset.k)));
  let G = null;
  function decLayout() {
    if (!L.length) return;
    const lw = layers[0].el.offsetWidth; if (!lw) return;
    const s = lw / L[0].W, hs = L.map(l => l.h * s), tops = L.map(l => l.top * s);
    const m = mob(), top0 = dtop.offsetTop + dtop.offsetHeight + (m ? 24 : 30), bot = VH - (m ? 120 : 96);
    const box = bot - top0;
    const col = []; let y = 0; hs.forEach((h, i) => { col.push(y); y += h * [.7, .5, .48, .78, 1][i]; });
    const colH = col[col.length - 1] + hs[hs.length - 1];
    const ex = tops.map(t => t - tops[0]), exH = ex[ex.length - 1] + hs[hs.length - 1];
    const sp = Math.min(m ? 2.8 : 1.7, box / exH);
    G = { col, ex: ex.map(v => v * sp), colTop: top0 + (box - colH) / 2, exTop: top0 + (box - exH * sp) / 2 };
  }
  function decFrame() {
    const r = box(dec); if (r.bottom < 0 || r.top > VH || !G) return;
    const p = clamp(-r.top / (r.height - VH)), e = io4(seg(p, .08, .55));
    layers.forEach((l, i) => {
      const y = lerp(G.colTop + G.col[i], G.exTop + G.ex[i], e);
      l.el.style.transform = `translate(-50%,${y}px) rotate(${[-3, 4, -5, 3, -2][i] * e}deg)`;
      l.el.style.zIndex = 10 - i;
      const on = p > .22 + i * .07;
      if (on !== l.bar.classList.contains('on')) { l.bar.classList.toggle('on', on); l.fill.style.width = on ? '' : '0'; }
      l.bar.style.transform = `translateY(-50%) rotate(${-[-3, 4, -5, 3, -2][i] * e}deg)`;
    });
  }

  /* ================= DAY (horizontal) ================= */
  const day = $('#day'), track = $('#track'), sky = $('#sky'), dring = $('#dring'), dtotal = $('#dtotal'), dprog = $('#dprog');
  const parts = [];
  D.day.forEach((m, i) => {
    let media;
    if (m.img) media = `<div class="mimg"><img src="${m.img}" alt="" style="object-position:${m.pos}"></div>`;
    else if (m.icons) media = `<div class="mimg ic">${m.icons.map(k => `<img src="img/icons/i${k}.webp" alt="">`).join('')}</div>`;
    else media = `<div class="mimg bg"><div class="bstack">${D.burger.map((b, j) => `<img src="img/burger/b${j}.webp" alt="" data-j="${j}">`).join('')}</div></div>`;
    parts.push(`<article class="meal glass" data-k="${m.kcal}">${media}<div class="mt"><span class="tm">${m.t} · ${m.meal.toUpperCase()}</span><span class="mk glass">${m.kcal} kcal</span></div><h4>${m.food}</h4><p>${m.note}</p></article>`);
    if (D.nudges[i]) parts.push(`<div class="nudge glass"><small>✦ Morsel</small>${D.nudges[i]}</div>`);
  });
  track.innerHTML = parts.join('');
  const meals = $$('.meal', track);
  function stackBurger() {
    const st = $('.bstack', track); if (!st || !L.length) return;
    const w = st.offsetWidth, s = w / L[0].W; let y = 0, H2 = 0;
    $$('img', st).forEach((im, j) => { im.style.top = y + 'px'; y += L[j].h * s * [.7, .5, .48, .78, 1][j]; H2 = y; im.style.zIndex = 10 - j; });
    st.style.height = H2 + 'px';
  }
  const skies = [
    { a: [246, 221, 202], b: [230, 229, 225], sun: [255, 170, 110, .55], sx: 8, sy: 78 },
    { a: [212, 227, 240], b: [230, 229, 225], sun: [255, 248, 215, .85], sx: 38, sy: 14 },
    { a: [250, 204, 176], b: [233, 225, 218], sun: [255, 130, 70, .5], sx: 72, sy: 64 },
    { a: [196, 200, 220], b: [222, 222, 228], sun: [150, 165, 230, .4], sx: 90, sy: 18 }
  ];
  let dayTot = 0, maxX = 0, MC = [];
  const skyL = skies.map(s => { const d = document.createElement('i'); d.className = 'skl'; d.style.background = `radial-gradient(420px 420px at ${s.sx}% ${s.sy}%,rgba(${s.sun.join(',')}),transparent 62%),linear-gradient(180deg,rgb(${s.a}),rgb(${s.b}) 75%)`; d.style.opacity = 0; sky.append(d); return d; });
  function dayLayout() {
    const cw = meals[0].offsetWidth, pad = (VW - cw) / 2;
    track.style.paddingLeft = pad + 'px'; track.style.paddingRight = pad + 'px';
    maxX = Math.max(0, track.scrollWidth - VW); stackBurger();
    MC = meals.map(m => m.offsetLeft + m.offsetWidth / 2);
  }
  function dayFrame() {
    const r = box(day); if (r.bottom < 0 || r.top > VH) return;
    const p = clamp(-r.top / (r.height - VH)), e = io4(seg(p, .04, .96)) * .5 + seg(p, .04, .96) * .5;
    track.style.transform = `translateX(${-maxX * e}px)`;
    dprog.style.transform = `scaleX(${e})`;
    const f = e * 3, i = Math.min(2, Math.floor(f)), t = f - i, A = skies[i], B = skies[i + 1];
    const mix = (x, y) => x.map((v, k) => lerp(v, y[k], t));
    const ca = mix(A.a, B.a), cb = mix(A.b, B.b), cs = mix(A.sun, B.sun);
    skyL.forEach((L, k) => { const o = Math.round(clamp(1 - Math.abs(f - k)) * 100) / 100; if (L._o !== o) { L._o = o; L.style.opacity = o; } });
    let tot = 0; const tx = -maxX * e; meals.forEach((m, k) => { if (MC[k] + tx < VW * .56) tot += +m.dataset.k; });
    dayTot = lerp(dayTot, tot, .1); if (Math.abs(dayTot - tot) < .5) dayTot = tot;
    const dtv = Math.round(dayTot); if (dtotal._v !== dtv) { dtotal._v = dtv; dtotal.textContent = fmt(dayTot); } dring.style.strokeDashoffset = 264 * (1 - Math.min(1, dayTot / 2000));
  }

  /* ================= TOOLS ================= */
  $$('.spot').forEach(spot);
  const range = $('#portion'), pk = $('#pk'), pg = $('#pg'), pp = $('#pp'), pc = $('#pc'), pf = $('#pf'), pim = $('#pimg2');
  const per = { kcal: 1.6, p: .02, c: .085, f: .147 };
  function portion() {
    const g = +range.value; pg.textContent = g; pk.textContent = fmt(g * per.kcal);
    pp.textContent = (g * per.p).toFixed(1).replace('.0', ''); pc.textContent = (g * per.c).toFixed(1).replace('.0', ''); pf.textContent = (g * per.f).toFixed(1).replace('.0', '');
    pim.style.transform = `scale(${.55 + g / 300 * .7}) rotate(${(g - 100) / 10}deg)`;
    range.style.setProperty('--v', ((g - 25) / 275 * 100) + '%');
  }
  range.addEventListener('input', portion); portion();
  range.setAttribute('data-lenis-prevent', '');
  const heat = $('#heat'); let hh = '';
  for (let i = 0; i < 42; i++) { const v = (Math.sin(i * 12.9898) * 43758.5453) % 1; const l = i > 18 ? (i === 41 ? 3 : Math.abs(v) > .25 ? (Math.abs(v) > .6 ? 3 : 2) : 1) : (Math.abs(v) > .55 ? 1 : 0); hh += `<i class="${l ? 'l' + l : ''}"></i>`; }
  heat.innerHTML = hh;
  const wcard = $('.water'), wat = $('#wat'), wn = $('#wn'), wt = $('#wt'); let wg = 5;
  const addW = () => { wg = wg >= 8 ? 0 : wg + 1; wn.textContent = wg; wat.style.setProperty('--f', wg / 8); wcard.classList.remove('pop'); void wcard.offsetWidth; wcard.classList.add('pop'); wt.textContent = wg >= 8 ? 'Goal reached. Tap to reset.' : 'Tap to add a glass'; };
  wat.style.setProperty('--f', wg / 8);
  wcard.addEventListener('click', addW); wcard.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); addW(); } });

  /* ================= CHEF ================= */
  const chipsEl = $('#chips'), gen = $('#gen'), ing = $('#ing'), ak = $('#ak'), ap = $('#ap'), qd = $$('.pf');
  chipsEl.innerHTML = D.chips.map((c, i) => `<button class="chip${i < 3 ? ' on' : ''}" aria-pressed="${i < 3}">${c}</button>`).join('');
  $$('.chip', chipsEl).forEach(c => c.addEventListener('click', () => { const o = !c.classList.contains('on'); c.classList.toggle('on', o); c.setAttribute('aria-pressed', o); }));
  let run = 0;
  async function build() {
    const me = ++run; gen.classList.add('busy'); $('span', gen).textContent = 'Composing…';
    qd.forEach(q => q.classList.remove('on')); ing.innerHTML = ''; ak.textContent = 0; ap.textContent = 0;
    const quick = $$('.chip.on', chipsEl).some(c => c.textContent === '15 minutes');
    const items = D.plate.map(x => ({ ...x, name: quick && x.name === 'Brown rice' ? 'Microwave rice' : x.name }));
    await wait(500);
    let t = 0, pr = 0;
    for (let i = 0; i < items.length; i++) {
      if (me !== run) return;
      const it = items[i], li = document.createElement('li'); li.innerHTML = `${it.name}<span>${it.kcal} kcal · ${it.p} g protein</span>`; ing.append(li);
      requestAnimationFrame(() => li.classList.add('on')); qd[i].classList.add('on');
      const t0 = t, p0 = pr; t += it.kcal; pr += it.p;
      for (let f = 1; f <= 16; f++) { if (me !== run) return; ak.textContent = Math.round(lerp(t0, t, oc(f / 16))); ap.textContent = Math.round(lerp(p0, pr, oc(f / 16))); await wait(30); }
      await wait(520);
    }
    gen.classList.remove('busy'); $('span', gen).textContent = 'Build again';
  }
  gen.addEventListener('click', build);
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { build(); o.disconnect(); } }), { threshold: .45 }).observe($('#plate'));

  /* ================= STORIES ================= */
  const rail = $('#rail');
  rail.innerHTML = D.stories.map(s => {
    const mn = Math.min(...s.pts), mx = Math.max(...s.pts), n = s.pts.length;
    const d = s.pts.map((v, i) => `${i ? 'L' : 'M'}${(i / (n - 1) * 100).toFixed(1)} ${(46 - (v - mn) / (mx - mn || 1) * 40).toFixed(1)}`).join(' ');
    return `<article class="story"><img src="${s.img}" alt="${s.name}" draggable="false" loading="lazy"><div class="sc glass"><div class="sr"><b>${s.res}</b><span>${s.span}</span></div>
      <svg class="ch" viewBox="0 0 100 50" preserveAspectRatio="none"><path d="${d}" pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 2s var(--ease)"/></svg>
      <q>${s.quote}</q><small>${s.name} · ${s.city}</small></div></article>`;
  }).join('');
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('.ch path', e.target).forEach(p => p.style.strokeDashoffset = 0); }), { threshold: .5 }).observe(rail);

  /* ================= PRICING ================= */
  const plansEl = $('#plans'); let bill = 'm';
  plansEl.innerHTML = D.plans.map(p => `<div class="plan glass spot up${p.hot ? ' hot' : ''}">${p.hot ? '<span class="badge2">Most loved</span>' : ''}<span class="nm">${p.name}</span>
    <div class="pr"><b>$<span class="d" data-m="${p.m}" data-y="${p.y}">${p.m}</span></b><span>/month</span></div><p class="who">${p.who}</p>
    <ul>${p.feats.map(f => `<li>${f}</li>`).join('')}</ul><a class="pbtn" href="#pricing">${p.cta}</a></div>`).join('');
  $$('.plan', plansEl).forEach((el, i) => { el.style.transitionDelay = i * .1 + 's'; io.observe(el); spot(el); });
  const billEl = $('.bill'), bbs = $$('button', billEl), bpill = $('i', billEl);
  bbs.forEach(b => b.addEventListener('click', () => {
    if (b.dataset.b === bill) return; bill = b.dataset.b; bbs.forEach(x => x.classList.toggle('on', x === b)); placeSeg(billEl, bbs, bpill);
    $$('.pr', plansEl).forEach((pr, i) => setTimeout(() => { pr.classList.add('flip'); setTimeout(() => { const d = $('.d', pr); d.textContent = d.dataset[bill]; pr.classList.remove('flip'); }, 230); }, i * 70));
  }));

  /* ================= FAQ ================= */
  $('#qs').innerHTML = D.faq.map(([q, a], i) => `<div class="q glass up"><button aria-expanded="false" aria-controls="qa${i}">${q}<span class="pm" aria-hidden="true"></span></button><div class="ans" id="qa${i}"><div><p>${a}</p></div></div></div>`).join('');
  $$('.q').forEach((q, i) => { q.style.transitionDelay = i * .06 + 's'; io.observe(q); $('button', q).addEventListener('click', () => {
    const o = !q.classList.contains('open');
    $$('.q.open').forEach(x => { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); });
    q.classList.toggle('open', o); $('button', q).setAttribute('aria-expanded', o);
    setTimeout(() => lenis && lenis.resize(), 650);
  }); });

  /* ================= MARQUEE ================= */
  const mqi = $('#mqi'); let mqx = 0, mqHalf = 0;
  function mqFrame(dt) {
    const v = lenis ? Math.abs(lenis.velocity || 0) : 0;
    const mr = box(mqi); if (mr.bottom < -50 || mr.top > VH + 50) return;
    mqx -= (0.6 + v * .25) * dt / 16;
    const half = mqHalf || (mqHalf = mqi.scrollWidth / 2); if (-mqx > half) mqx += half;
    mqi.style.transform = `translateX(${mqx}px)`;
  }

  /* ================= LOOP ================= */
  let lastY = 0, lastT = performance.now();
  const secIds = ['swipe', 'decode', 'day', 'chef', 'pricing'].map(id => $('#' + id));
  function frame(t) {
    if (lenis) lenis.raf(t);
    const y = lenis ? lenis.scroll : scrollY, dt = Math.min(64, t - lastT); lastT = t; SY = y;
    if (!sheet.classList.contains('on')) {
      if (y > lastY + 3 && y > VH * .5) nav.classList.add('hide');
      else if (y < lastY - 3 || y < VH * .5) nav.classList.remove('hide');
    }
    lastY = y;
    let act = -1; secIds.forEach((s, i) => { if (box(s).top < VH * .5) act = i; });
    if (act !== frame._a) { frame._a = act; navLinks.forEach((a, i) => a.classList.toggle('on', i === act)); }
    heroFrame(); decFrame(); dayFrame(); mqFrame(dt);
    requestAnimationFrame(frame);
  }
  function layout() { VW = vw(); VH = innerHeight; mqHalf = 0; remeasure(); heroLayout(); decLayout(); dayLayout(); setMetric(metric); placeSeg(billEl, bbs, bpill); }
  addEventListener('resize', layout);
  new ResizeObserver(() => remeasure()).observe(document.body);
  layout();
  addEventListener('load', layout);
  const f0 = $('img', layers[0].el); if (!f0.complete) f0.addEventListener('load', () => { decLayout(); stackBurger(); });
  requestAnimationFrame(frame);
})();
