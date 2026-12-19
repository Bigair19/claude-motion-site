(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement, W = NA.works;
  let lastW = innerWidth; const setVh = () => root.style.setProperty('--vh', innerHeight / 100 + 'px'); setVh();
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* ---------- 3D ring of work: drag to spin, click to open */
  const ring = $('#ring'), spin = $('#spin'), P = 10;
  let R = 0, ang = 0, vel = .06, drag = null, moved = 0;
  const build = () => { const mob = innerWidth <= 900, pw = mob ? 124 : 250, ph = mob ? 166 : 336; R = Math.round(pw / (2 * Math.tan(Math.PI / P)) + (mob ? 8 : 16));
    spin.style.setProperty('--pw', pw + 'px'); spin.style.setProperty('--ph', ph + 'px');
    spin.innerHTML = Array.from({ length: P }, (_, i) => { const w = W[i % W.length]; return `<div class="pan" data-i="${i % W.length}" style="transform:rotateY(${i * 360 / P}deg) translateZ(${R}px)"><img src="img/${w.k}.webp" alt="" ${i > 4 ? 'loading="lazy"' : ''} width="1500" height="1500"><span class="mono">${w.t}</span></div>`; }).join(''); };
  build();
  let ringOn = true; new IntersectionObserver(es => es.forEach(e => ringOn = e.isIntersecting)).observe(ring);
  ring.addEventListener('pointerdown', e => { drag = { x: e.clientX, a: ang }; moved = 0; vel = 0; ring.setPointerCapture(e.pointerId); });
  ring.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; moved = Math.max(moved, Math.abs(dx)); const na = drag.a + dx * .35; vel = na - ang; ang = na; $('#hint').style.opacity = 0; });
  ring.addEventListener('pointerup', e => { const d = drag; drag = null; if (d && moved < 6) { const el = document.elementsFromPoint(e.clientX, e.clientY).find(x => x.classList && x.classList.contains('pan')); if (el) openCase(+el.dataset.i); } });
  ring.addEventListener('pointercancel', () => drag = null);
  const tick = () => { if (ringOn && !drag) { vel += ((RM ? 0 : .08) - vel) * .02; ang += vel; } if (ringOn) spin.style.transform = `translateZ(${-R}px) rotateX(-6deg) rotateY(${ang}deg)`; requestAnimationFrame(tick); };
  requestAnimationFrame(tick);

  /* ---------- case studies rail (horizontal on desktop) */
  $('#rail').innerHTML = W.map((w, i) => `<article class="cs" data-i="${i}" tabindex="0"><div class="im"><img src="img/${w.k}.webp" alt="${w.t} for ${w.cl}" loading="lazy" width="1500" height="1500"></div><div class="tx"><div class="meta mono"><span>${w.cl}</span><span>${w.c} · ${w.y}</span></div><h3>${w.t}</h3><dl><div><dt class="mono">The brief</dt><dd>${w.brief}</dd></div><div><dt class="mono">Delivered</dt><dd>${w.did}</dd></div></dl><span class="open">Open case study →</span></div></article>`).join('');
  $('#rail').addEventListener('click', e => { const c = e.target.closest('.cs'); if (c) openCase(+c.dataset.i); });
  $('#rail').addEventListener('keydown', e => { const c = e.target.closest('.cs'); if (c && e.key === 'Enter') openCase(+c.dataset.i); });
  const work = $('#work'), rail = $('#rail');
  const sizeRail = () => { if (innerWidth <= 900) { work.style.removeProperty('--rw'); return; } const extra = rail.scrollWidth - innerWidth + 80; work.style.setProperty('--rw', Math.max(0, extra) + 'px'); };
  const railFx = () => { if (innerWidth <= 900) return; const r = work.getBoundingClientRect(), extra = parseFloat(getComputedStyle(work).getPropertyValue('--rw')) || 0; const p = Math.max(0, Math.min(1, -r.top / Math.max(1, work.offsetHeight - innerHeight)));
    rail.style.transform = `translate3d(${-p * extra}px,0,0)`; $('#wi').textContent = String(Math.min(W.length, Math.floor(p * W.length * .999) + 1)).padStart(2, '0'); };
  sizeRail(); addEventListener('load', sizeRail);

  /* ---------- process: one image, four stages */
  $('#steps').innerHTML = NA.steps.map((s, i) => `<li><b>0${i + 1}</b><strong>${s[0]}</strong><span>${s[1]}</span></li>`).join('');
  const proc = $('#process'), stage = $('#stage'), sli = $$('#steps li'); let lastS = -1;
  const procFx = () => { const r = proc.getBoundingClientRect(), p = Math.max(0, Math.min(.999, -r.top / (proc.offsetHeight - innerHeight))), s = Math.floor(p * 4);
    if (s === lastS) return; lastS = s; stage.className = 'stage s' + s; $('#stamp').textContent = `Step ${s + 1} · ${NA.steps[s][0]}`; sli.forEach((li, i) => { li.classList.toggle('on', i <= s); li.classList.toggle('cur', i === s); }); };

  /* ---------- quote builder */
  const sel = { type: 0, use: 0, speed: 0, extra: new Set() };
  $('#qopts').innerHTML = NA.opts.map(g => `<div class="qg"><h3>${g.t}</h3><div class="ch" data-k="${g.k}">${g.o.map((o, i) => `<button type="button" data-i="${i}" aria-pressed="false">${o[0]}</button>`).join('')}</div></div>`).join('');
  const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
  const quote = () => { const t = NA.opts[0].o[sel.type], u = NA.opts[1].o[sel.use], s = NA.opts[2].o[sel.speed];
    let price = t[1] * u[1] * s[1], days = t[2] + u[2], lines = [[t[0], fmt(t[1])]]; if (u[1] > 1) lines.push([u[0] + ' licence', '×' + u[1]]); if (s[1] > 1) lines.push(['Rush delivery', '×' + s[1]]);
    sel.extra.forEach(i => { const x = NA.opts[3].o[i]; price += x[1]; days += x[2]; lines.push([x[0], '+' + fmt(x[1])]); });
    if (s[2]) days = Math.ceil(days * .5);
    $('#qp').textContent = fmt(price); $('#ql').innerHTML = lines.map(l => `<li><span>${l[0]}</span><span>${l[1]}</span></li>`).join(''); $('#qd').textContent = days + ' working days'; $('#qr').textContent = (2 + (sel.extra.has(1) ? 1 : 0)) + ' rounds';
    $$('.ch').forEach(ch => { const k = ch.dataset.k; $$('button', ch).forEach(b => b.setAttribute('aria-pressed', k === 'extra' ? sel.extra.has(+b.dataset.i) : sel[k] === +b.dataset.i)); }); };
  $('#qopts').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = b.closest('.ch').dataset.k, i = +b.dataset.i; if (k === 'extra') sel.extra.has(i) ? sel.extra.delete(i) : sel.extra.add(i); else sel[k] = i; quote(); });
  quote();
  $('#qgo').addEventListener('click', () => { $('#brief').value = `${NA.opts[0].o[sel.type][0]} for ${NA.opts[1].o[sel.use][0].toLowerCase()}, estimate ${$('#qp').textContent}. The brief: `; setTimeout(() => $('#brief').focus(), 700); });

  /* ---------- case modal */
  const cs = $('#case'); let ci = 0, lastFocus = null;
  function openCase(i) { ci = (i + W.length) % W.length; const w = W[ci]; lastFocus = document.activeElement;
    $('#cin').innerHTML = `<img src="img/${w.k}.webp" alt="${w.t} for ${w.cl}" width="1500" height="1500"><div><p class="mono tag">${w.cl} · ${w.c} · ${w.y}</p><h3>${w.t}</h3><dl><div><dt class="mono">The brief</dt><dd>${w.brief}</dd></div><div><dt class="mono">Delivered</dt><dd>${w.did}</dd></div><div><dt class="mono">Result</dt><dd>${w.res}</dd></div></dl><div class="cnav"><button type="button" data-d="-1">← Previous</button><button type="button" data-d="1">Next →</button></div></div>`;
    cs.hidden = false; lenis && lenis.stop(); $('#cx').focus(); }
  const closeCase = () => { cs.hidden = true; lenis && lenis.start(); lastFocus && lastFocus.focus && lastFocus.focus(); };
  $('#cx').addEventListener('click', closeCase);
  cs.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) openCase(ci + +b.dataset.d); else if (e.target === cs) closeCase(); });
  addEventListener('keydown', e => { if (cs.hidden) return; if (e.key === 'Escape') closeCase(); if (e.key === 'ArrowRight') openCase(ci + 1); if (e.key === 'ArrowLeft') openCase(ci - 1); });

  $('#nums').innerHTML = NA.nums.map(n => `<div><b>${n[0]}</b><span>${n[1]}</span></div>`).join('');
  $('#faq').innerHTML = NA.faq.map((q, i) => `<div class="q"><button type="button" aria-expanded="false" aria-controls="nq${i}">${q[0]}</button><div class="a" id="nq${i}"><p>${q[1]}</p></div></div>`).join('');
  $('#faq').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const o = b.parentElement.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
  $('#cf').addEventListener('submit', e => { e.preventDefault(); const f = e.target, m = $('#msg'); if (!f.n.value.trim()) return m.textContent = 'Add your name first.'; if (!/^\S+@\S+\.\S+$/.test(f.e.value)) return m.textContent = 'That email looks unfinished.'; m.textContent = 'Brief received. I reply within two working days.'; f.reset(); });

  const nav = $('#nav');
  const onScroll = () => { nav.classList.toggle('solid', scrollY > 40); railFx(); procFx(); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  addEventListener('resize', () => { if (innerWidth === lastW) return; lastW = innerWidth; setVh(); build(); sizeRail(); onScroll(); });
})();
