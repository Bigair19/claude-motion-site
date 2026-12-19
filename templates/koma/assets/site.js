(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TOUCH = matchMedia('(hover: none)').matches, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -80 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* ---------- hero: plum petals, lanterns, brush SFX */
  const pc = $('#petals'), px = pc.getContext('2d'), hp = $('#heroPanel'), hfig = $('.hfig');
  let PW = 0, PH = 0, D = 1, petals = [], heroOn = true, mx = -1e4, my = -1e4, lastX = null, pvx = 0;
  const sprite = (kind, col) => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.translate(32, 32); g.lineWidth = 3; g.strokeStyle = '#001E25'; g.fillStyle = col;
    if (kind) { for (let i = 0; i < 5; i++) { g.save(); g.rotate(i * 1.2566); g.beginPath(); g.ellipse(0, -13, 9, 12, 0, 0, 6.283); g.fill(); g.stroke(); g.restore(); } g.fillStyle = '#F4D23A'; g.beginPath(); g.arc(0, 0, 6, 0, 6.283); g.fill(); g.stroke(); }
    else { g.beginPath(); g.moveTo(0, -20); g.bezierCurveTo(16, -10, 12, 14, 0, 20); g.bezierCurveTo(-12, 14, -16, -10, 0, -20); g.fill(); g.stroke(); }
    return c; };
  const SPR = [sprite(1, '#FFE3EA'), sprite(0, '#FFC2D1'), sprite(0, '#F5F0E9'), sprite(1, '#F5F0E9')];
  const mk = (x, y, burst) => ({ x, y, vx: burst ? (Math.random() - .5) * 14 * D : 0, vy: burst ? (Math.random() - .8) * 12 * D : (.5 + Math.random() * .8) * D, r: Math.random() * 6.28, vr: (Math.random() - .5) * .05, s: (.28 + Math.random() * .32) * D * (PW < 500 * D ? .8 : 1), k: SPR[Math.random() * 4 | 0], ph: Math.random() * 6.28, life: burst ? 1 : 0 });
  const sizeP = () => { D = Math.min(devicePixelRatio, 1.5); PW = pc.width = hp.clientWidth * D; PH = pc.height = hp.clientHeight * D; const n = innerWidth < 860 ? 18 : 30; petals = Array.from({ length: n }, () => mk(Math.random() * PW, Math.random() * PH)); };
  sizeP();
  const lans = $$('.lan').map((el, i) => ({ el, a: 0, v: 0, ph: i * 2 }));
  const loop = t => {
    if (heroOn) {
      px.clearRect(0, 0, PW, PH);
      const R2 = (90 * D) ** 2;
      for (let i = petals.length - 1; i >= 0; i--) { const p = petals[i];
        const dx = p.x - mx, dy = p.y - my, q = dx * dx + dy * dy;
        if (q < R2) { const f = (1 - q / R2) * 1.6 * D, l = Math.sqrt(q) || 1; p.vx += dx / l * f; p.vy += dy / l * f; p.vr += (Math.random() - .5) * .04; }
        p.vx += Math.sin(t / 900 + p.ph) * .03 * D; p.vx *= .96; p.vy += (.9 * D - p.vy) * .03;
        p.x += p.vx; p.y += p.vy; p.r += p.vr;
        if (p.life) { p.life -= .006; if (p.life <= 0 || p.y > PH + 40) { petals.splice(i, 1); continue; } }
        else if (p.y > PH + 40 || p.x < -60 || p.x > PW + 60) { Object.assign(p, mk(Math.random() * PW, -30)); }
        px.save(); px.globalAlpha = p.life ? Math.min(1, p.life * 2) : 1; px.translate(p.x, p.y); px.rotate(p.r); px.scale(p.s, p.s); px.drawImage(p.k, -32, -32); px.restore(); }
      for (const L of lans) { L.v += (-L.a * .012) + Math.sin(t / 1400 + L.ph) * .0009 - L.v * .03; L.a += L.v; L.el.style.transform = `rotate(${L.a * 57.3}deg)`; }
    }
    requestAnimationFrame(loop);
  };
  if (!RM) requestAnimationFrame(loop);
  hp.addEventListener('pointermove', e => { const r = hp.getBoundingClientRect(); const nx = (e.clientX - r.left) / r.width, ny = (e.clientY - r.top) / r.height; mx = nx * PW; my = ny * PH;
    if (lastX !== null) { pvx = e.clientX - lastX; if (ny < .35) lans.forEach(L => L.v += pvx * .0009); } lastX = e.clientX;
    if (!TOUCH) hfig.style.transform = `translate(${(nx - .5) * -14}px,${(ny - .5) * -14}px) scale(1.04)`; });
  hp.addEventListener('pointerleave', () => { mx = my = -1e4; lastX = null; hfig.style.transform = ''; });
  const SFX = ['咔嚓！', '砰！', '哇！', '嗖！', '嘭！'];
  hp.addEventListener('click', e => { const r = hp.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width, ny = (e.clientY - r.top) / r.height;
    const s = $('#sfx'); s.textContent = SFX[Math.random() * SFX.length | 0]; s.style.setProperty('--sx', Math.min(.72, Math.max(.28, nx)) * 100 + '%'); s.style.setProperty('--sy', Math.min(.8, Math.max(.25, ny)) * 100 + '%');
    s.classList.remove('on'); void s.offsetWidth; s.classList.add('on');
    for (let i = 0; i < 16; i++) petals.push(mk(nx * PW, ny * PH, 1));
    lans.forEach(L => L.v += (Math.random() - .5) * .06);
    burst(e.clientX, e.clientY, 18); setTimeout(() => s.classList.remove('on'), 900); });
  $('#seal').addEventListener('click', e => { const s = e.currentTarget; s.classList.remove('again'); void s.offsetWidth; s.classList.add('again'); burst(e.clientX, e.clientY, 10); });
  new IntersectionObserver(es => es.forEach(e => heroOn = e.isIntersecting)).observe(hp);

  /* ---------- band */
  const band = KM.band.map(b => `<span>${b}<b>✦</b></span>`).join('');
  $('#track').innerHTML = band + band;

  /* ---------- work */
  $('#projects').innerHTML = KM.projects.map(p => `<article class="proj"><div class="pp panel" style="background:${p.bg}"><img src="img/${p.img}.webp" alt="${p.t}" loading="lazy"><span class="sfx">${p.sfx}</span></div><div class="pi"><p class="pm"><b>${p.n}</b><span>${p.k}</span><span>${p.y}</span></p><h3>${p.t}</h3><p class="d">${p.d}</p><a class="vp" href="#contact">VIEW PROJECT ↗</a></div></article>`).join('');
  $$('.proj').forEach(p => p.addEventListener('click', e => { if (e.target.closest('a')) return; const r = $('.pp', p).getBoundingClientRect(); burst(r.left + r.width * .7, r.top + r.height * .25, 18); }));
  $('#mlist').innerHTML = KM.more.map(([n, t, k, y, im]) => `<a class="mrow" href="#contact"><span class="n">${n}</span><img src="img/${im}.webp" alt="" loading="lazy"><span><h4>${t}</h4><small>${k} · ${y}</small></span><i>↗</i></a>`).join('');
  $('#facts').innerHTML = KM.facts.map(([a, b]) => `<div><small>${a}</small><span>${b}</span></div>`).join('');

  /* ---------- sticker drawer */
  const desk = $('#desk');
  const items = [['st-onigiri', 'sticker'], ['st-star', 'sticker'], ['st-cloud', 'sticker'], ['peaks', 'card', 'five peaks'], ['type', 'card', 'trouble'], ['chrome', 'card', 'night shift']];
  desk.innerHTML = items.map(([im, k, cap]) => k === 'sticker' ? `<div class="stk"><img src="img/${im}.webp" alt="" draggable="false"></div>` : `<div class="stk pcard"><img src="img/${im}.webp" alt="" draggable="false"><span>${cap}</span></div>`).join('');
  const stks = $$('.stk', desk);
  const spots = [[.06, .1, -8], [.38, .06, 10], [.7, .12, -4], [.12, .5, 6], [.46, .46, -9], [.74, .52, 7]];
  const layDesk = () => { const W = desk.clientWidth, H = desk.clientHeight; stks.forEach((s, i) => { const [a, b, r] = spots[i]; s._x = a * (W - s.offsetWidth * .6); s._y = b * (H - s.offsetHeight * .7); s._r = r; s.style.transform = `translate(${s._x}px,${s._y}px) rotate(${r}deg)`; }); };
  let held = null, z = 10;
  desk.addEventListener('pointerdown', e => { const s = e.target.closest('.stk'); if (!s) return; held = s; s.classList.add('drag'); s.style.zIndex = ++z; s._ox = e.clientX - s._x; s._oy = e.clientY - s._y; s.setPointerCapture(e.pointerId); e.preventDefault(); });
  desk.addEventListener('pointermove', e => { if (!held) return; const W = desk.clientWidth, H = desk.clientHeight; held._x = Math.max(-40, Math.min(W - 60, e.clientX - held._ox)); held._y = Math.max(-40, Math.min(H - 60, e.clientY - held._oy)); held.style.transform = `translate(${held._x}px,${held._y}px) rotate(${held._r * .3}deg)`; });
  const drop = () => { if (!held) return; held.classList.remove('drag'); held._r = (Math.random() - .5) * 18; held.style.transform = `translate(${held._x}px,${held._y}px) rotate(${held._r}deg)`; say(['Nice spot!', 'Ooh, good choice.', 'Perfectly crooked.'][Math.random() * 3 | 0], 'frame'); held = null; };
  desk.addEventListener('pointerup', drop); desk.addEventListener('pointercancel', drop);

  /* ---------- the mascot */
  const buddy = $('#buddy'), bubble = $('#bubble'), bpose = $('#bpose'), bimg = $('#bimg');
  const POSES = ['wave', 'point', 'pencil', 'frame', 'shock', 'sleep'];
  POSES.forEach(p => { const i = new Image(); i.src = `img/${p}.webp`; });
  let zone = 'top', bt = null, idle = null;
  const say = (line, pose) => {
    if (pose) bpose.src = `img/${pose}.webp`;
    bubble.textContent = line; bubble.classList.remove('hide');
    bimg.classList.remove('boing'); void bimg.offsetWidth; bimg.classList.add('boing');
    clearTimeout(bt); bt = setTimeout(() => bubble.classList.add('hide'), 3200);
    clearTimeout(idle); idle = setTimeout(() => { const s = KM.talk.sleep; say(s.lines[0], s.pose); }, 15000);
  };
  const talk = k => { const t = KM.talk[k]; say(t.lines[Math.random() * t.lines.length | 0], t.pose); };
  bimg.onclick = () => { talk('poke'); const r = bimg.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 10, 16); setTimeout(() => talk(zone), 1800); };
  $('#bx').onclick = () => { buddy.classList.add('gone'); };
  const zones = [['top', '.hero'], ['work', '#work'], ['margins', '#margins'], ['about', '#about'], ['contact', '#contact']];
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const z = zones.find(([, s]) => $(s) === e.target); if (z && z[0] !== zone) { zone = z[0]; talk(zone); } }), { threshold: .35 });
  zones.forEach(([, s]) => io.observe($(s)));
  setTimeout(() => talk('top'), 700);
  ['pointermove', 'scroll', 'keydown'].forEach(ev => addEventListener(ev, () => { if (bpose.src.includes('sleep')) talk(zone); clearTimeout(idle); idle = setTimeout(() => { const s = KM.talk.sleep; say(s.lines[0], s.pose); }, 15000); }, { passive: true }));

  /* ---------- halftone star burst */
  const fx = $('#fx'), fc = fx.getContext('2d');
  let parts = [], fxOn = false;
  const sizeFx = () => { const d = Math.min(devicePixelRatio, 2); fx.width = innerWidth * d; fx.height = innerHeight * d; fc.setTransform(d, 0, 0, d, 0, 0); };
  const COLS = ['#E63A3F', '#2357D4', '#F4D23A', '#001E25'];
  const star = (x, y, r, rot) => { fc.beginPath(); for (let i = 0; i < 10; i++) { const a = rot + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; fc.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } fc.closePath(); fc.fill(); fc.stroke(); };
  function burst(x, y, n) {
    if (RM) return;
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 9; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, r: 6 + Math.random() * 12, rot: Math.random() * 6, vr: (Math.random() - .5) * .3, c: COLS[i % 4], life: 1, dot: Math.random() < .35 }); }
    if (!fxOn) { fxOn = true; requestAnimationFrame(fxLoop); }
  }
  const fxLoop = () => {
    fc.clearRect(0, 0, innerWidth, innerHeight); fc.lineWidth = 2.5; fc.strokeStyle = '#001E25';
    parts.forEach(p => { p.vy += .32; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= .012; fc.globalAlpha = Math.max(0, Math.min(1, p.life * 1.6)); fc.fillStyle = p.c; if (p.dot) { fc.beginPath(); fc.arc(p.x, p.y, p.r * .45, 0, 7); fc.fill(); fc.stroke(); } else star(p.x, p.y, p.r, p.rot); });
    fc.globalAlpha = 1; parts = parts.filter(p => p.life > 0 && p.y < innerHeight + 40);
    if (parts.length) requestAnimationFrame(fxLoop); else { fxOn = false; fc.clearRect(0, 0, innerWidth, innerHeight); }
  };
  $('#loud').onclick = e => { const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 60); say('YESSS! Check your inbox soon.', 'shock'); $('#mail').textContent = 'hello@koma.example (copied!)'; navigator.clipboard?.writeText('hello@koma.example').catch(() => {}); setTimeout(() => talk('contact'), 2200); };

  /* ---------- big name: hover letters already bounce; clicking pops */
  $$('#bigname span').forEach(s => s.addEventListener('click', () => { const r = s.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 3, 12); }));

  /* ---------- footer ball bounces when seen */
  const ball = $('#ball'); let bv = 0, by = 0, bOn = false, kicks = 0;
  const ballLoop = () => { if (bOn) { bv += .9; by += bv; if (by > 0) { by = 0; bv = kicks-- > 0 ? -14 - kicks * 2 : 0; } ball.style.transform = `translateY(${by}px)`; } requestAnimationFrame(ballLoop); };
  new IntersectionObserver(es => es.forEach(e => { bOn = e.isIntersecting; if (bOn) { kicks = 4; bv = -22; } }), { threshold: .4 }).observe($('.fword'));
  ball.parentNode.addEventListener('click', () => { kicks = 3; bv = -24; });
  requestAnimationFrame(ballLoop);

  const resize = () => { sizeP(); sizeFx(); layDesk(); };
  let lw = innerWidth;
  addEventListener('resize', () => { if (TOUCH && Math.abs(innerWidth - lw) < 2) return; lw = innerWidth; resize(); });
  addEventListener('load', resize); resize();
})();
