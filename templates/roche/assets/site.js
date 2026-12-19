(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* ---------- viewfinder slideshow with a shutter curtain */
  const hero = $('#hero'), win = $('#vfwin'), vf = $('#vf');
  const FR = [{ img: 'hero', t: 'Portrait · Studio' }, ...IR.projects.map(p => ({ img: p.img, t: p.t + ' · ' + p.c })), { img: 'ilan', t: 'Self portrait' }];
  win.innerHTML = FR.map((f, i) => `<img src="img/${f.img}.webp" alt="" ${i ? 'loading="lazy"' : ''} class="${i ? '' : 'on'}" width="1500" height="1493">`).join('');
  $('#strip').innerHTML = FR.map((f, i) => `<button type="button" role="tab" aria-selected="${i === 0}" aria-label="Frame ${i + 1}: ${f.t}"><img src="img/${f.img}.webp" alt="" loading="lazy" width="1500" height="1493"><span class="mono">${String(i + 1).padStart(2, '0')}</span></button>`).join('');
  let cur = 0, roll = 1, timer = 0, heroOn = true, busy = false;
  const show = i => { if (busy || i === cur) return; busy = true; vf.classList.add('shut');
    setTimeout(() => { cur = (i + FR.length) % FR.length; $$('img', win).forEach((im, k) => im.classList.toggle('on', k === cur)); $$('#strip button').forEach((b, k) => b.setAttribute('aria-selected', k === cur));
      roll = roll % 36 + 1; $('#frame').textContent = String(roll).padStart(2, '0'); $('#vfl').textContent = FR[cur].t; vf.classList.remove('shut'); setTimeout(() => busy = false, 380); }, RM ? 0 : 240); };
  const auto = () => { clearInterval(timer); timer = setInterval(() => { if (heroOn && !document.hidden) show(cur + 1); }, 4200); };
  $('#shutter').addEventListener('click', () => { show(cur + 1); auto(); });
  $('#strip').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { show($$('#strip button').indexOf(b)); auto(); } });
  new IntersectionObserver(es => es.forEach(e => heroOn = e.isIntersecting)).observe(hero);
  $('#vfl').textContent = FR[0].t; if (!RM) auto();

  /* ---------- nav */
  const nav = $('#nav');
  /* ---------- intro: words come into the light as you read */
  const big = $('#big'); big.innerHTML = big.textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
  const words = $$('span', big);

  /* ---------- projects open like an aperture */
  $('#projects').innerHTML = IR.projects.map(p => `<a class="proj" href="#contact"><span class="iris"><img src="img/${p.img}.webp" alt="${p.alt}" loading="lazy" width="1500" height="1490"><span class="scrim"></span></span><span class="pt">${p.t}</span><span class="br a"></span><span class="br b"></span><span class="plus" aria-hidden="true">+</span><span class="pm"><span>${p.c}</span><i></i><span>${p.d}</span></span></a>`).join('');
  const projs = $$('.proj');
  const iris = el => { const r = el.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return; const p = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight * .75)));
    const ir = $('.iris', el); if (p >= 1 || RM) { ir.style.clipPath = 'none'; return; }
    const w = r.width, h = r.height, R = (.04 + p) * Math.hypot(w, h) / 2 * 1.08, rot = (1 - p) * 1.4; let pts = [];
    for (let i = 0; i < 6; i++) { const a = rot + i * Math.PI / 3; pts.push(`${(w / 2 + Math.cos(a) * R).toFixed(1)}px ${(h / 2 + Math.sin(a) * R).toFixed(1)}px`); }
    ir.style.clipPath = `polygon(${pts.join(',')})`; };

  const onScroll = () => {
    nav.classList.toggle('solid', scrollY > 30);
    const r = big.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .8 - r.top) / (r.height + innerHeight * .25)));
    const n = RM ? words.length : Math.round(p * words.length); words.forEach((w, i) => w.classList.toggle('on', i < n));
    projs.forEach(iris);
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

  /* ---------- services: tabs with a photo panel */
  $('#svl').innerHTML = IR.services.map((v, i) => `<button type="button" role="tab" aria-selected="${i === 0}"><span class="mono">${v.n}</span><b>${v.t}</b><i class="mono">${v.price}</i></button>`).join('');
  const svc = i => { const v = IR.services[i]; $$('#svl button').forEach((b, k) => b.setAttribute('aria-selected', k === i));
    $('#svp').innerHTML = `<figure><img src="img/${v.img}.webp" alt="${v.t}" width="1500" height="1493"></figure><div class="svd"><p class="lead">${v.d}</p><ul>${v.inc.map(x => `<li>${x}</li>`).join('')}</ul><div class="tags">${v.tags.map(t => `<span>${t}</span>`).join('')}</div><div class="svf"><div><span class="mono">Length</span><b>${v.dur}</b></div><div><span class="mono">Price</span><b>${v.price}</b></div><a class="cta" href="#contact" data-s="${i}">Book this</a></div></div>`; };
  $('#svl').addEventListener('click', e => { const b = e.target.closest('button'); if (b) svc($$('#svl button').indexOf(b)); }); svc(0);
  $('#svp').addEventListener('click', e => { const a = e.target.closest('[data-s]'); if (a) { const sel = $('#form select'); if (sel) sel.selectedIndex = +a.dataset.s; } });

  /* ---------- quotes */
  const qs = $('#qs'); let qi = 0;
  qs.innerHTML = IR.quotes.map((q, i) => `<blockquote class="q${i ? '' : ' on'}"><p>“${q[0]}”</p><cite>${q[1]} <span>· ${q[2]}</span></cite></blockquote>`).join('');
  const showQ = i => { qi = (i + IR.quotes.length) % IR.quotes.length; $$('.q', qs).forEach((q, j) => q.classList.toggle('on', j === qi)); $('#qn').textContent = `${String(qi + 1).padStart(2, '0')} / ${String(IR.quotes.length).padStart(2, '0')}`; };
  $('#qp').addEventListener('click', () => { showQ(qi - 1); clearInterval(qt); }); $('#qx').addEventListener('click', () => { showQ(qi + 1); clearInterval(qt); });
  const qt = setInterval(() => showQ(qi + 1), 6500);

  /* ---------- faq */
  $('#qa').innerHTML = IR.faq.map((f, i) => `<details${i ? '' : ' open'}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');

  /* ---------- form */
  $('#form').addEventListener('submit', e => { e.preventDefault(); const f = e.target, m = $('#msg');
    if (!f.n.value.trim()) return m.textContent = 'Please add your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.e.value)) return m.textContent = 'That email looks unfinished.';
    m.textContent = 'Thank you. I will reply within two days.'; f.reset(); });

})();
