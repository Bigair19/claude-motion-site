(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TOUCH = matchMedia('(hover: none)').matches, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  const go = id => { const t = $(id); if (!t) return; lenis ? lenis.scrollTo(t) : t.scrollIntoView({ behavior: 'smooth' }); };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); if (id.length < 2) return; e.preventDefault(); go(id); menu(false); }));

  /* ---------- menu */
  const menub = $('#menub');
  const menu = on => { $('#menu').classList.toggle('on', on); menub.setAttribute('aria-expanded', on); $('#menu').setAttribute('aria-hidden', !on); };
  menub.onclick = () => menu(menub.getAttribute('aria-expanded') !== 'true');

  /* ---------- hero: she sits on her name */
  const word = $('#word'), fig = $('#fig'), scr = $('#screen'), hero = $('.hero');
  const L = $$('b', word).map(el => ({ el, y: 0, vy: 0, s: 1, vs: 0 }));
  const SEAT = { y: .665, hip: .2 }, LAP = { x: .40, y: .36, w: .42, h: .2 };    // fractions of figure.webp
  let F = { x: 0, y: 0, h: 0 }, landed = false, fy = -60, fvy = 0;
  const marker = document.createElement('i'); marker.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; word.append(marker);
  const place = () => {
    const hr = hero.getBoundingClientRect(), base = marker.getBoundingClientRect().top - hr.top;
    const fs = parseFloat(getComputedStyle(word).fontSize), c = document.createElement('canvas').getContext('2d');
    c.font = `600 ${fs}px "General Sans"`; const xh = c.measureText('o').actualBoundingBoxAscent || fs * .5;
    const seatY = base - xh + fs * .012;
    const top = $('.htop').getBoundingClientRect().bottom - hr.top + (innerWidth < 860 ? 120 : 30);
    F.h = Math.max(fs * 1.3, Math.min((seatY - top) / SEAT.y, xh * 5.2, hr.width * .62 / .656));
    const e5 = L[5].el.getBoundingClientRect(), AR = fig.naturalWidth / fig.naturalHeight || .656;
    const anchor = e5.left + e5.width * .42 - hr.left, fwMax = (hr.width - (innerWidth < 860 ? 6 : 16) - anchor) / (1 - SEAT.hip);
    F.h = Math.min(F.h, fwMax / AR);   // small enough that her legs hang past the last letter, not over it
    const fw = F.h * AR;
    F.x = e5.left + e5.width * .42 - hr.left - fw * SEAT.hip;   // she perches on the last letter, legs over the edge
    F.x = Math.min(F.x, hr.width - fw - (innerWidth < 860 ? 4 : 16));   // never let her legs leave the screen
    F.y = seatY - F.h * SEAT.y;
    fig.style.height = F.h + 'px'; fig.style.left = F.x + 'px'; fig.style.top = F.y + 'px';
    scr.style.left = F.x + fw * LAP.x + 'px'; scr.style.top = F.y + F.h * LAP.y + 'px'; scr.style.width = fw * LAP.w + 'px'; scr.style.height = F.h * LAP.h + 'px';
  };
  const kick = (i, a) => { const l = L[i]; if (!l) return; l.vy -= a; l.vs += a * .004; };
  L.forEach((l, i) => l.el.addEventListener('pointerenter', () => { kick(i, 9); kick(i - 1, 3); kick(i + 1, 3); }));
  word.addEventListener('pointerdown', e => { const i = L.findIndex(l => l.el === e.target); if (i >= 0) kick(i, 16); });
  let t0 = 0;
  const heroLoop = t => {
    // springs
    L.forEach(l => { l.vy += -l.y * .12; l.vy *= .82; l.y += l.vy; l.vs += (1 - l.s) * .14; l.vs *= .8; l.s += l.vs; l.el.style.transform = `translateY(${l.y}px) scaleY(${l.s}) scaleX(${2 - l.s})`; });
    // landing
    if (!landed && document.body.classList.contains('in')) { fvy += 1.1; fy += fvy; if (fy >= 0) { fy = 0; landed = true; kick(5, 16); L[5].vs -= .1; kick(4, 6); kick(3, 2); } }
    const breathe = landed ? Math.sin(t / 900) * 1.2 : 0, seatDip = L[5].y;
    fig.style.transform = `translateY(${fy + breathe + seatDip}px)`;
    scr.style.transform = `translateY(${fy + breathe + seatDip}px)`;
    requestAnimationFrame(heroLoop);
  };
  const ready = () => { place(); requestAnimationFrame(heroLoop); };
  Promise.all([document.fonts.ready, new Promise(r => fig.complete ? r() : fig.onload = r)]).then(ready);

  /* ---------- curtain */
  const curtain = $('#curtain');
  setTimeout(() => { curtain.classList.add('go'); document.body.classList.add('in'); }, RM ? 0 : 1250);
  setTimeout(() => curtain.remove(), 2400);
  if (TOUCH) setTimeout(() => { scr.classList.add('hint'); setTimeout(() => scr.classList.remove('hint'), 2600); }, 2800);

  /* ---------- her screen */
  $('#pbody').innerHTML = OD.screen.map(s => `<a class="pf" href="#work"><img src="img/${s.img}.webp" alt=""><span><b>${s.t}</b><small>${s.s}</small></span></a>`).join('');
  const pop = on => { $('#pop').classList.toggle('on', on); $('#pop').setAttribute('aria-hidden', !on); };
  scr.onclick = () => pop(true); $('#pclose').onclick = () => pop(false);
  $('#pop').addEventListener('click', e => { if (e.target.id === 'pop') pop(false); });
  $$('.pf').forEach(a => a.addEventListener('click', () => pop(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') { pop(false); menu(false); } });

  /* ---------- statement reveal */
  const rv = $('#reveal');
  rv.innerHTML = rv.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
  const ws = $$('.w', rv);
  const onRev = () => { const r = rv.getBoundingClientRect(), k = Math.max(0, Math.min(1, (innerHeight * .85 - r.top) / (r.height + innerHeight * .35))); const n = Math.round(k * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < n)); };

  /* ---------- services with a peek that follows */
  $('#slist').innerHTML = OD.services.map(s => `<div class="svc" data-img="${s.img}"><div><h3>${s.n}</h3><p>${s.d}</p></div><svg viewBox="0 0 24 24"><path d="${s.ic}"/></svg></div>`).join('');
  const peek = $('#peekimg'), pim = $('img', peek);
  let px = 0, py = 0, tx = 0, ty = 0;
  $$('.svc').forEach(s => { s.addEventListener('mouseenter', () => { pim.src = `img/${s.dataset.img}.webp`; peek.classList.add('on'); }); s.addEventListener('mouseleave', () => peek.classList.remove('on')); });
  addEventListener('mousemove', e => { tx = e.clientX + 150; ty = e.clientY; });
  const peekLoop = () => { px += (tx - px) * .14; py += (ty - py) * .14; peek.style.left = px + 'px'; peek.style.top = py + 'px'; requestAnimationFrame(peekLoop); };
  if (!TOUCH) requestAnimationFrame(peekLoop);

  /* ---------- showreel made of stills */
  const REEL = [['silk', 'Curated visual stories'], ['chrome', 'Velour · identity'], ['pack', 'Petal & Plinth · packaging'], ['portrait', 'Rosewater Edit · editorial'], ['letter', 'Softtype · type'], ['phone', 'Studio product work']];
  const rbox = $('#rbox'), rimg = $('#rimg');
  let playing = false, ri = 0, rstart = 0, rraf = 0;
  const DUR = 1800;
  const frame = t => {
    if (!playing) return;
    const e = t - rstart, k = e / (DUR * REEL.length);
    $('#rprog').style.width = Math.min(100, k * 100) + '%';
    const idx = Math.min(REEL.length - 1, Math.floor(e / DUR));
    if (idx !== ri) { ri = idx; rimg.style.opacity = 0; setTimeout(() => { rimg.src = `img/${REEL[ri][0]}.webp`; $('#rcap').textContent = REEL[ri][1]; rimg.style.opacity = 1; }, 250); }
    if (k >= 1) { stop(); return; }
    rraf = requestAnimationFrame(frame);
  };
  const stop = () => { playing = false; rbox.classList.remove('playing'); cancelAnimationFrame(rraf); };
  const play = () => { playing = true; ri = -1; rstart = performance.now(); rbox.classList.add('playing'); rraf = requestAnimationFrame(frame); };
  $('#play').onclick = play; rbox.addEventListener('click', e => { if (playing && e.target !== $('#play')) stop(); });

  /* ---------- logos */
  $('#logos').innerHTML = OD.logos.map((l, i) => `<div class="s${i % 4}">${l}</div>`).join('');

  /* ---------- work */
  $('#wgrid').innerHTML = OD.work.map(w => `<a class="wcard" href="#work"><div class="wi"><img src="img/${w.img}.webp" alt="${w.n}" loading="lazy"><span class="wt">${w.tag}</span></div><h3>${w.n}</h3><p>${w.d}</p></a>`).join('');
  if (!TOUCH) $$('.wcard').forEach(c => { const wi = $('.wi', c); c.addEventListener('mousemove', e => { const r = wi.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; wi.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`; }); c.addEventListener('mouseleave', () => wi.style.transform = ''); });

  /* ---------- experience */
  $('#rows').innerHTML = OD.exp.map(([r, c, y, d]) => `<div class="row"><button type="button" aria-expanded="false"><span><b>${r}</b><small>${c}</small></span><span class="yr">${y}</span><i class="pl"></i></button><div class="rd"><p>${d}</p></div></div>`).join('');
  $$('.row').forEach(r => $('button', r).onclick = () => { const on = !r.classList.contains('on'); r.classList.toggle('on', on); $('button', r).setAttribute('aria-expanded', on); $('.rd', r).style.maxHeight = on ? $('.rd p', r).offsetHeight + 'px' : 0; });

  /* ---------- quotes */
  $('#qtrack').innerHTML = OD.quotes.map(([q, n, r]) => `<article class="q"><blockquote>${q}</blockquote><p class="who"><i>${n.split(' ').map(x => x[0]).join('')}</i><span>${n}<small>${r}</small></span></p></article>`).join('');
  let qi = 0, qt = null;
  const setQ = i => { qi = (i + OD.quotes.length) % OD.quotes.length; $('#qtrack').style.transform = `translateX(${-qi * 100}%)`; $('#qidx').textContent = `0${qi + 1} / 0${OD.quotes.length}`; };
  const auto = () => { clearInterval(qt); qt = setInterval(() => setQ(qi + 1), 6500); };
  $('#qnext').onclick = () => { setQ(qi + 1); auto(); }; $('#qprev').onclick = () => { setQ(qi - 1); auto(); };
  let sx = null; const qw = $('.qwrap');
  qw.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  qw.addEventListener('touchend', e => { if (sx === null) return; const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) { setQ(qi + (d < 0 ? 1 : -1)); auto(); } sx = null; });
  auto();

  /* ---------- notes */
  $('#nlist').innerHTML = OD.notes.map(n => `<a class="na" href="#notes"><img src="img/${n.img}.webp" alt="" loading="lazy"><span><small>${n.c}</small><h3>${n.t}</h3></span><span class="ar">↗</span></a>`).join('');

  /* ---------- mail */
  $('#mail').onclick = async () => { try { await navigator.clipboard.writeText($('#mailt').textContent); $('#mails').textContent = 'copied. talk soon'; } catch { $('#mails').textContent = $('#mailt').textContent; } setTimeout(() => $('#mails').textContent = 'click to copy', 2400); };

  /* ---------- resize / scroll */
  let lw = innerWidth;
  addEventListener('resize', () => { if (TOUCH && Math.abs(innerWidth - lw) < 2) return; lw = innerWidth; place(); });
  addEventListener('scroll', onRev, { passive: true }); onRev();
})();
