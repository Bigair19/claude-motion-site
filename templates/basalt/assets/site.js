(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TOUCH = matchMedia('(hover: none)').matches, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -80 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

  /* ---------- hero: the name sits behind the house */
  const hero = $('#hero'), word = $('#word'), house = $('#house'), nav = $('#nav');
  // tuck the name behind the roof: the box roof sits about a quarter of the way down the cut-out
  const placeWord = () => { const hr = hero.getBoundingClientRect(), r = house.getBoundingClientRect(), roof = r.top - hr.top + r.height * .245 - (scrollY > 0 ? 0 : 0), wh = word.offsetHeight; word.style.top = Math.max(70, roof - wh * (innerWidth < 860 ? .8 : .58)) + 'px'; };
  const onHero = () => { const p = clamp(scrollY / innerHeight); word.style.transform = `translateY(${p * 40}vh) scale(${1 - p * .12})`; word.style.opacity = 1 - p * .6; house.style.transform = `translateX(-50%) translateY(${p * -6}vh)`; nav.classList.toggle('solid', scrollY > innerHeight * .7); };

  /* ---------- statement + stats */
  const st = $('#statement'); st.innerHTML = st.textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
  const sw = $$('span', st);
  const onSt = () => { const r = st.getBoundingClientRect(), k = clamp((innerHeight * .8 - r.top) / (r.height + innerHeight * .3)); const n = Math.round(k * sw.length); sw.forEach((w, i) => w.classList.toggle('on', i < n)); };
  $('#stats').innerHTML = BS.stats.map(([n, s, l]) => `<div><b data-n="${n}" data-s="${s}">0${s}</b><span>${l}</span></div>`).join('');
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const b = e.target, n = +b.dataset.n, s = b.dataset.s, t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / 1600), v = Math.round(n * (1 - (1 - k) ** 3)); b.textContent = v + s; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }), { threshold: .6 });
  $$('#stats b').forEach(b => io.observe(b));

  /* ---------- drawing to built */
  const split = $('#split');
  let sx = 50, sTarget = 50, sDrag = false, sAuto = true;
  const setX = v => { sTarget = clamp(v, 0, 100); };
  const fromE = e => { const r = split.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
  split.addEventListener('pointerdown', e => { sDrag = true; sAuto = false; setX(fromE(e)); if (e.pointerType === 'mouse') split.setPointerCapture(e.pointerId); });
  split.addEventListener('pointermove', e => { if (sDrag || (e.pointerType === 'mouse' && !TOUCH && !sAuto)) setX(fromE(e)); });
  // phones: horizontal swipes move the line, vertical ones scroll the page
  let tx = null; split.addEventListener('touchstart', e => { tx = [e.touches[0].clientX, e.touches[0].clientY, false]; sAuto = false; }, { passive: true });
  split.addEventListener('touchmove', e => { if (!tx) return; const dx = e.touches[0].clientX - tx[0], dy = e.touches[0].clientY - tx[1]; if (!tx[2] && Math.abs(dx) > Math.abs(dy) + 4) tx[2] = true; if (tx[2]) setX(fromE(e.touches[0])); }, { passive: true });
  addEventListener('pointerup', () => sDrag = false);
  split.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { sAuto = false; setX(sTarget - 5); } if (e.key === 'ArrowRight') { sAuto = false; setX(sTarget + 5); } });
  let splitOn = false; new IntersectionObserver(es => es.forEach(e => splitOn = e.isIntersecting), { threshold: .2 }).observe(split);
  const splitLoop = t => {
    if (splitOn) {
      if (sAuto) sTarget = 50 + Math.sin(t / 1400) * 34;   // it breathes until you take over
      sx += (sTarget - sx) * .14; split.style.setProperty('--x', sx + '%'); split.setAttribute('aria-valuenow', Math.round(sx));
    }
    requestAnimationFrame(splitLoop);
  };

  /* ---------- x-ray lens on images */
  const lens = el => {
    let r = 0, tr = 0, mx = -300, my = -300, on = false;
    const R = () => Math.min(el.clientWidth, el.clientHeight) * (TOUCH ? .3 : .22);
    el.addEventListener('pointerenter', () => { tr = R(); on = true; tick(); });
    el.addEventListener('pointermove', e => { const b = el.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; tr = R(); });
    el.addEventListener('pointerleave', () => { tr = 0; });
    el.addEventListener('pointerdown', e => { const b = el.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; tr = R(); on = true; tick(); clearTimeout(el._t); if (TOUCH) el._t = setTimeout(() => tr = 0, 1600); });
    function tick() { r += (tr - r) * .2; el.style.setProperty('--r', r + 'px'); el.style.setProperty('--mx', mx + 'px'); el.style.setProperty('--my', my + 'px'); if (Math.abs(tr - r) > .5 || tr > 0) requestAnimationFrame(tick); else { el.style.setProperty('--r', '0px'); on = false; } }
  };

  /* ---------- services */
  const simg = $('#simg');
  $('#slist').innerHTML = BS.services.map((s, i) => `<li class="${i ? '' : 'on'}" tabindex="0"><h3>${s.n} \u2014 ${s.t}</h3><p>${s.d}</p><a class="more" href="#contact">View details</a></li>`).join('').replace(/ \u2014 /g, ' · ');
  const sl = $$('#slist li');
  const setS = i => { sl.forEach((l, k) => l.classList.toggle('on', k === i)); const s = BS.services[i]; $('.ph', simg).src = `img/${s.img}.webp`; $('.bpl', simg).src = `img/${s.img}-bp.webp`; };
  sl.forEach((l, i) => { l.onclick = () => setS(i); l.onmouseenter = () => !TOUCH && setS(i); l.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setS(i); } }; });
  lens(simg); if (TOUCH) $('.lhint', simg).textContent = 'Tap to x-ray';

  /* ---------- works */
  $('#wgrid').innerHTML = BS.works.map(w => `<article class="wc"><div class="lens"><img class="ph" src="img/${w.img}.webp" alt="${w.t}" loading="lazy"><img class="bpl" src="img/${w.img}-bp.webp" alt="" loading="lazy"></div><div class="wm"><h3>${w.t}</h3><span>${w.k} · ${w.y}</span></div></article>`).join('');
  $$('.wc .lens').forEach(lens);

  /* ---------- quotes */
  $('#qtrack').innerHTML = BS.quotes.map(([q, n, r]) => `<article class="qc"><p class="st">★★★★★</p><blockquote>\u201C${q}\u201D</blockquote><p class="who"><i>${n.split(' ').map(x => x[0]).join('')}</i><span>${n}<small>${r}</small></span></p></article>`).join('');
  let qi = 0; const per = () => innerWidth <= 860 ? 1 : 2;
  const setQ = i => { const max = BS.quotes.length - per(); qi = Math.max(0, Math.min(max, i)); const c = $('.qc'); $('#qtrack').style.transform = `translateX(${-qi * (c.offsetWidth + 16)}px)`; };
  $('#qn').onclick = () => setQ(qi + 1 > BS.quotes.length - per() ? 0 : qi + 1); $('#qp').onclick = () => setQ(qi - 1);
  let qx = null; $('.qtrack-wrap').addEventListener('touchstart', e => qx = e.touches[0].clientX, { passive: true }); $('.qtrack-wrap').addEventListener('touchend', e => { if (qx === null) return; const d = e.changedTouches[0].clientX - qx; if (Math.abs(d) > 40) setQ(qi + (d < 0 ? 1 : -1)); qx = null; });

  /* ---------- insights + faq */
  $('#igrid').innerHTML = BS.insights.map(s => `<a class="ic" href="#insights"><div class="ii"><img src="img/${s.img}.webp" alt="" loading="lazy"></div><small>${s.c}</small><h3>${s.t}</h3></a>`).join('');
  $('#acc').innerHTML = BS.faq.map(([q, a], i) => `<div class="qa ${i ? '' : 'on'}"><button type="button" aria-expanded="${!i}">${q}<i>⌄</i></button><div class="a"><p>${a}</p></div></div>`).join('');
  const qas = $$('.qa');
  const openQ = q => qas.forEach(x => { const on = x === q && !x.classList.contains('on'); x.classList.toggle('on', on); $('button', x).setAttribute('aria-expanded', on); $('.a', x).style.maxHeight = on ? $('.a p', x).offsetHeight + 'px' : 0; });
  qas.forEach(q => $('button', q).onclick = () => openQ(q));

  /* ---------- contact: the drawing draws itself */
  $$('#lines path').forEach(p => p.style.setProperty('--l', p.getTotalLength()));
  new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { threshold: .3 }).observe($('#contact'));
  $('#cf').addEventListener('submit', e => { e.preventDefault(); const [n, m] = $$('input', e.target).map(i => i.value.trim()); $('#cmsg').textContent = n && /^\S+@\S+\.\S+$/.test(m) ? `Thank you, ${n}. We will reply within two working days.` : 'Please add your name and a valid email.'; });

  const onScroll = () => { onHero(); onSt(); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { placeWord(); setQ(qi); const q = $('.qa.on .a'); if (q) q.style.maxHeight = $('p', q).offsetHeight + 'px'; });
  house.complete ? placeWord() : house.addEventListener('load', placeWord); document.fonts.ready.then(placeWord);
  onScroll(); requestAnimationFrame(splitLoop);
  const q0 = $('.qa.on .a'); if (q0) q0.style.maxHeight = $('p', q0).offsetHeight + 'px';
})();
