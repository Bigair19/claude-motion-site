(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TOUCH = matchMedia('(hover: none)').matches, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  const goto = el => lenis ? lenis.scrollTo(el, { offset: -90 }) : el.scrollIntoView({ behavior: 'smooth' });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); goto(t); }));
  const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
  // morning, golden hour, night
  const SKY = [['#6FA8DD', '#D9E9F5'], ['#5D6EA8', '#F4AE76'], ['#0A1330', '#283A6C']];
  const skyAt = t => { const s = t < .5 ? [SKY[0], SKY[1], t * 2] : [SKY[1], SKY[2], (t - .5) * 2]; return [mix(s[0][0], s[1][0], s[2]), mix(s[0][1], s[1][1], s[2])]; };

  /* ---------- sky renderer (shared by hero and the visit band) */
  const makeSky = (cv, grad) => {
    const c = cv.getContext('2d'); let W = 0, H = 0;
    const stars = Array.from({ length: 140 }, () => [Math.random(), Math.random() * .7, Math.random() * 1.4 + .3, Math.random() * 6]);
    const size = () => { const d = Math.min(devicePixelRatio, 1.5); W = cv.width = cv.clientWidth * d; H = cv.height = cv.clientHeight * d; };
    const draw = (t, now) => {
      let g = grad && grad(t, H);
      if (!g) { const [top, bot] = skyAt(t); g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); }
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      const night = clamp((t - .62) / .3);
      if (night > 0) stars.forEach(([x, y, r, ph]) => { c.globalAlpha = night * (.5 + .5 * Math.sin(now / 700 + ph)); c.fillStyle = '#fff'; c.beginPath(); c.arc(x * W, y * H, r, 0, 7); c.fill(); });
      c.globalAlpha = 1;
      // sun / moon on an arc
      const sx = lerp(.12, .88, t) * W, sy = (.58 - Math.sin(Math.PI * clamp(t * 1.15)) * .42) * H, R = Math.min(W, H) * .05;
      const moon = t > .72;
      const glow = c.createRadialGradient(sx, sy, R * .2, sx, sy, R * 5); glow.addColorStop(0, moon ? 'rgba(220,228,255,.55)' : `rgba(255,${Math.round(lerp(236, 170, clamp(t * 2)))},140,.75)`); glow.addColorStop(1, 'rgba(255,200,140,0)');
      c.fillStyle = glow; c.beginPath(); c.arc(sx, sy, R * 5, 0, 7); c.fill();
      c.fillStyle = moon ? '#EEF1FB' : `rgb(255,${Math.round(lerp(244, 196, clamp(t * 2)))},${Math.round(lerp(214, 120, clamp(t * 2)))})`; c.beginPath(); c.arc(sx, sy, R, 0, 7); c.fill();
      c.globalAlpha = 1;
    };
    return { size, draw, ctx: c };
  };

  /* ---------- hero: time of day */
  const imgs = $$('.house img');
  // read each photo's own sky down its outer edges so the drawn sky meets it without a seam
  const ROWS = 24, samp = [];
  const sample = (im, k) => { const cv = document.createElement('canvas'); cv.width = 40; cv.height = 68; const c = cv.getContext('2d'); c.drawImage(im, 0, 0, 40, 68); const d = c.getImageData(0, 0, 40, 68).data; samp[k] = Array.from({ length: ROWS }, (_, r) => { let R = 0, G = 0, B = 0, n = 0; for (const x of [0, 1, 2, 37, 38, 39]) { const i = (r * 40 + x) * 4; R += d[i]; G += d[i + 1]; B += d[i + 2]; n++; } return [R / n, G / n, B / n]; }); };
  imgs.forEach((im, k) => { const go = () => { try { sample(im, k); } catch (e) { } }; im.complete && im.naturalWidth ? go() : im.addEventListener('load', go); });
  const heroGrad = (t, H) => {
    if (samp.filter(Boolean).length < 3) return null;
    const w1 = clamp(t * 2.2 - .1), w2 = clamp((t - .5) * 2.4), D = Math.min(devicePixelRatio, 1.5);
    const c = sky.ctx, g = c.createLinearGradient(0, 0, 0, H);
    const col = row => { const a = samp[0][row], b = samp[1][row], n = samp[2][row]; return 'rgb(' + [0, 1, 2].map(i => Math.round(n[i] * w2 + (b[i] * w1 + a[i] * (1 - w1)) * (1 - w2))).join(',') + ')'; };
    g.addColorStop(0, col(0));
    for (let row = 0; row < ROWS; row++) g.addColorStop(row / (ROWS - 1), col(row));
    g.addColorStop(1, col(ROWS - 1));
    return g;
  };
  const hero = $('#hero'), sky = makeSky($('#sky'), heroGrad), nav = $('#nav'), copy = $('.hcopy');
  const track = $('#dtrack'), sun = $('#dsun');
  let manual = null, manualY = 0, T = 0, heroOn = true;
  const LABEL = t => t < .3 ? 'Morning' : t < .45 ? 'Afternoon' : t < .62 ? 'Golden hour' : t < .78 ? 'Blue hour' : 'Night';
  const CLOCK = t => { const m = Math.round((9 * 60 + t * 13.5 * 60) / 5) * 5, h = Math.floor(m / 60) % 24; return `${String(h).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
  const heroProg = () => { const r = hero.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
  const setT = t => {
    T = t;
    imgs[1].style.opacity = clamp(t * 2.2 - .1); imgs[2].style.opacity = clamp((t - .5) * 2.4);
    const dark = t > .55; copy.style.color = dark ? '#fff' : 'var(--ink)';
    nav.classList.toggle('dark', dark && heroOn && scrollY < hero.offsetHeight - innerHeight * .9);
    sun.style.left = t * 100 + '%'; sun.classList.toggle('moon', t > .72);
    track.setAttribute('aria-valuenow', Math.round(t * 100)); track.setAttribute('aria-valuetext', `${LABEL(t)}, ${CLOCK(t)}`);
    $('#dlabel').textContent = LABEL(t); $('#dtime').textContent = CLOCK(t);
  };
  const fromX = x => { const r = track.getBoundingClientRect(); return clamp((x - r.left) / r.width); };
  let dragging = false;
  track.addEventListener('pointerdown', e => { dragging = true; track.setPointerCapture(e.pointerId); manual = fromX(e.clientX); manualY = scrollY; });
  track.addEventListener('pointermove', e => { if (dragging) manual = fromX(e.clientX); });
  track.addEventListener('pointerup', () => dragging = false);
  track.addEventListener('keydown', e => { const k = { ArrowRight: .05, ArrowUp: .05, ArrowLeft: -.05, ArrowDown: -.05 }[e.key]; if (k) { e.preventDefault(); manual = clamp((manual ?? T) + k); manualY = scrollY; } });
  addEventListener('scroll', () => { if (manual !== null && Math.abs(scrollY - manualY) > 80 && !dragging) manual = null; }, { passive: true });
  new IntersectionObserver(es => es.forEach(e => heroOn = e.isIntersecting)).observe(hero);
  let shown = 0;
  const heroLoop = now => {
    if (heroOn) {
      const target = manual ?? heroProg();
      shown += (target - shown) * .12; setT(shown);
      sky.draw(shown, now);
      $('#house').style.transform = `translateY(${(heroProg() - .5) * -16}px) rotate(${(heroProg() - .5) * -1.2}deg)`;
    }
    nav.classList.toggle('solid', scrollY > hero.offsetHeight - innerHeight);
    requestAnimationFrame(heroLoop);
  };

  /* ---------- vision */
  $('#mailf').addEventListener('submit', e => { e.preventDefault(); const v = $('input', e.target).value.trim(); $('#mailmsg').textContent = /^\S+@\S+\.\S+$/.test(v) ? 'Thank you. New homes will land in your inbox first.' : 'Please enter a valid email.'; });

  /* ---------- homes carousel with filters */
  const fmt = p => '€' + p.toLocaleString('en-GB');
  let list = VR.homes.slice(), cur = 0, beds = 0, budget = 3.5;
  $('#cards').innerHTML = VR.homes.map((h, i) => `<article class="card" data-i="${i}"><div class="ci"><img src="img/${h.img}.webp" alt="${h.n}" loading="lazy"></div><div class="cm"><h3>${h.n}</h3><span class="pr">${fmt(h.p)}</span></div><div class="cd"><p>${h.d}</p><span class="sp">${h.beds} bedrooms<br>${h.baths} bathrooms · ${h.area} m²</span></div></article>`).join('');
  const cards = $$('.card');
  const layout = () => {
    const mob = innerWidth <= 860;
    cards.forEach(c => {
      const i = +c.dataset.i, k = list.indexOf(VR.homes[i]);
      c.classList.toggle('gone', k < 0);
      if (k < 0 || mob) { c.classList.remove('side'); c.style.transform = ''; return; }
      const off = k - cur;
      c.classList.toggle('side', off !== 0); c.classList.toggle('gone', Math.abs(off) > 1);
      c.style.transform = `translateX(calc(-50% + ${off * 92}%)) scale(${off ? .84 : 1})`;
      c.style.zIndex = 10 - Math.abs(off);
    });
    $('#count').textContent = `${list.length} of ${VR.homes.length} homes`;
    $('#prev').style.visibility = cur > 0 ? 'visible' : 'hidden'; $('#next').style.visibility = cur < list.length - 1 ? 'visible' : 'hidden';
  };
  const filter = () => { list = VR.homes.filter(h => h.p <= budget * 1e6 + 1 && h.beds >= beds); cur = Math.min(cur, Math.max(0, list.length - 1)); layout(); };
  $('#bud').oninput = e => { budget = +e.target.value; $('#budv').textContent = '€' + budget.toFixed(1) + 'M'; filter(); };
  $$('#beds button').forEach(b => b.onclick = () => { beds = +b.dataset.b; $$('#beds button').forEach(x => x.classList.toggle('on', x === b)); filter(); });
  $('#prev').onclick = () => { cur = Math.max(0, cur - 1); layout(); };
  $('#next').onclick = () => { cur = Math.min(list.length - 1, cur + 1); layout(); };
  cards.forEach(c => c.addEventListener('click', () => { const k = list.indexOf(VR.homes[+c.dataset.i]); if (k >= 0 && k !== cur) { cur = k; layout(); } }));
  let sx = null; $('#cards').addEventListener('pointerdown', e => sx = e.clientX); addEventListener('pointerup', e => { if (sx === null || innerWidth <= 860) { sx = null; return; } const d = e.clientX - sx; if (Math.abs(d) > 50) d < 0 ? $('#next').click() : $('#prev').click(); sx = null; });

  /* ---------- map */
  const mbox = $('#mbox'), mcard = $('#mcard');
  $('#pins').innerHTML = VR.homes.map((h, i) => `<button class="pin" type="button" style="left:${h.x * 100}%;top:${h.y * 100}%" data-i="${i}" aria-label="${h.n}, ${h.loc}"><i></i></button>`).join('');
  const showPin = (b, on) => {
    $$('.pin').forEach(p => p.classList.toggle('on', on && p === b)); if (!on) { mcard.classList.remove('on'); return; }
    const h = VR.homes[+b.dataset.i]; $('img', mcard).src = `img/${h.img}.webp`; $('b', mcard).textContent = h.n; $('small', mcard).textContent = `${h.loc} · ${fmt(h.p)}`;
    const W = mbox.clientWidth, x = h.x * W, flip = x > W * .6; mcard.style.left = flip ? 'auto' : x + 26 + 'px'; mcard.style.right = flip ? W - x + 26 + 'px' : 'auto'; mcard.style.top = Math.max(8, h.y * mbox.clientHeight - 33) + 'px'; mcard.classList.add('on');
  };
  $$('.pin').forEach(b => { b.addEventListener('mouseenter', () => showPin(b, true)); b.addEventListener('mouseleave', () => showPin(b, false)); b.addEventListener('focus', () => showPin(b, true)); b.addEventListener('blur', () => showPin(b, false));
    b.addEventListener('click', () => { if (TOUCH && !b.classList.contains('on')) { showPin(b, true); return; } budget = 3.5; beds = 0; $('#bud').value = 3.5; $('#budv').textContent = '€3.5M'; $$('#beds button').forEach((x, k) => x.classList.toggle('on', !k)); filter(); cur = list.indexOf(VR.homes[+b.dataset.i]); layout(); goto($('#homes')); const c = cards[+b.dataset.i]; if (innerWidth <= 860) setTimeout(() => c.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }), 600); }); });

  /* ---------- details */
  $('#dlist').innerHTML = VR.details.map(([t, d], i) => `<li class="${i ? '' : 'on'}" tabindex="0"><h3>${t}</h3><p>${d}</p></li>`).join('');
  const dl = $$('#dlist li'), dimg = $('#dimg img'); let di = 0, dt = null;
  const setD = i => { di = i; dl.forEach((l, k) => l.classList.toggle('on', k === i)); dimg.style.opacity = 0; setTimeout(() => { dimg.src = `img/${VR.details[i][2]}.webp`; dimg.onload = () => dimg.style.opacity = 1; }, 250); };
  dl.forEach((l, i) => { l.onclick = () => { setD(i); clearInterval(dt); }; l.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); l.onclick(); } }; });
  new IntersectionObserver(es => es.forEach(e => { clearInterval(dt); if (e.isIntersecting) dt = setInterval(() => setD((di + 1) % dl.length), 4500); }), { threshold: .4 }).observe($('#details'));

  /* ---------- journal + faq */
  const [f, ...rest] = VR.journal;
  $('#jfeat').innerHTML = `<a class="feat" href="#journal"><div class="fi"><img src="img/${f.img}.webp" alt="" loading="lazy"></div><div class="ft"><span class="tag" style="background:var(--ink)">Must read</span><h3>${f.t}</h3><p>${f.d}</p><span class="tag" style="background:${f.c}">${f.tag}</span></div></a>`;
  $('#jgrid').innerHTML = rest.map(j => `<a class="jc" href="#journal"><div class="ji"><img src="img/${j.img}.webp" alt="" loading="lazy"></div><div class="jm"><h4>${j.t}</h4><span class="tag" style="background:${j.c}">${j.tag}</span></div></a>`).join('');
  $('#acc').innerHTML = VR.faq.map(([q, a], i) => `<div class="qa ${i ? '' : 'on'}"><button type="button" aria-expanded="${!i}">${q}<i>⌄</i></button><div class="a"><p>${a}</p></div></div>`).join('');
  const qas = $$('.qa');
  const openQ = q => qas.forEach(x => { const on = x === q && !x.classList.contains('on'); x.classList.toggle('on', on); $('button', x).setAttribute('aria-expanded', on); $('.a', x).style.maxHeight = on ? $('.a p', x).offsetHeight + 'px' : 0; });
  qas.forEach(q => $('button', q).onclick = () => openQ(q));

  /* ---------- visit */
  const sky2 = makeSky($('#sky2'));
  const days = []; const d0 = new Date(); for (let i = 1; days.length < 5; i++) { const d = new Date(d0); d.setDate(d0.getDate() + i); if (d.getDay() !== 0) days.push(d); }
  $('#days').innerHTML = days.map((d, i) => `<button type="button" role="radio" aria-checked="${!i}" class="${i ? '' : 'on'}">${d.toLocaleDateString('en-GB', { weekday: 'short' })}<b>${d.getDate()}</b>${d.toLocaleDateString('en-GB', { month: 'short' })}</button>`).join('');
  $$('#days button').forEach(b => b.onclick = () => $$('#days button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }));
  $('#book').addEventListener('submit', e => { e.preventDefault(); const [n, m] = $$('input', e.target).map(i => i.value.trim()); const d = $('#days .on').textContent.replace(/(\D+)(\d+)(\D+)/, '$1 $2 $3'); $('#bmsg').textContent = n && /^\S+@\S+\.\S+$/.test(m) ? `Thank you, ${n}. We will confirm your viewing on ${d}.` : 'Please add your name and a valid email.'; });
  let visitOn = false; new IntersectionObserver(es => es.forEach(e => visitOn = e.isIntersecting)).observe($('#visit'));
  const visitLoop = now => { if (visitOn) sky2.draw(.6, now); requestAnimationFrame(visitLoop); };

  /* ---------- go */
  const resize = () => { sky.size(); sky2.size(); layout(); };
  let lw = innerWidth;
  addEventListener('resize', () => { if (TOUCH && Math.abs(innerWidth - lw) < 2) return; lw = innerWidth; resize(); });
  resize(); setT(0); requestAnimationFrame(heroLoop); requestAnimationFrame(visitLoop);
})();
