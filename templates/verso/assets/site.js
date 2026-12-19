(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* ---------- hero */
  $('#slots').innerHTML = Array.from({ length: 8 }, (_, i) => `<i class="${i < 5 ? 't' : ''}"></i>`).join('');
  const nav = $('#nav'), hero = $('#hero'), himg = $('.hbg img');

  /* ---------- stats */
  $('#stats').innerHTML = VA.stats.map(s => `<div class="stat"><b data-n="${s[0]}" data-s="${s[1]}">0</b><h3>${s[2]}</h3><p>${s[3]}</p></div>`).join('');
  new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect(); $$('#stats b').forEach(b => { const N = +b.dataset.n, t0 = performance.now(); const tk = t => { const k = RM ? 1 : Math.min(1, (t - t0) / 1500); b.textContent = Math.round(N * (1 - Math.pow(1 - k, 3))) + (k === 1 ? b.dataset.s : ''); if (k < 1) requestAnimationFrame(tk); }; requestAnimationFrame(tk); }); }), { threshold: .4 }).observe($('#stats'));

  /* ---------- material library */
  const F = VA.finishes, viewer = $('#viewer'), vA = $('#vA'), vB = $('#vB');
  let cur = 0, cmpI = 1, busy = false;
  const sw = (id, small) => { $(id).innerHTML = F.map((f, i) => `<button type="button" role="radio" data-i="${i}" aria-checked="false" style="--a:${f.c[0]};--b:${f.c[1]}"><span class="chip"></span>${f.n}</button>`).join(''); };
  sw('#sw'); sw('#sw2', true);
  const spec = () => { const f = F[cur]; $('#spec').innerHTML = [['Floor', f.floor], ['Walls', f.walls], ['Mood', f.mood], ['Lead time', f.lead], ['Cost', `<span class="cost">${'<i>●</i>'.repeat(f.cost)}${'○'.repeat(3 - f.cost)}</span>`]].map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('');
    $$('#sw button').forEach((b, i) => b.setAttribute('aria-checked', i === cur)); $$('#sw2 button').forEach((b, i) => b.setAttribute('aria-checked', i === cmpI)); $('#tagA').textContent = f.n; $('#tagB').textContent = F[cmpI].n; vA.alt = `Living room with ${f.floor.toLowerCase()} and ${f.walls.toLowerCase()} walls`; };
  const choose = (i, ev) => {
    if (i === cur || busy) return; busy = true;
    const r = viewer.getBoundingClientRect(); let cx = 92, cy = 50; if (ev && ev.clientX) { cx = Math.max(0, Math.min(100, (ev.clientX - r.left) / r.width * 100)); cy = Math.max(0, Math.min(100, (ev.clientY - r.top) / r.height * 100)); }
    const w = document.createElement('div'); w.className = 'wipe'; w.style.setProperty('--cx', cx + '%'); w.style.setProperty('--cy', cy + '%'); w.innerHTML = `<img src="img/room-${F[i].k}.webp" alt="">`; viewer.insertBefore(w, $('#cmp'));
    const done = () => { vA.src = `img/room-${F[i].k}.webp`; cur = i; if (cmpI === cur) { cmpI = (cur + 1) % F.length; vB.src = `img/room-${F[cmpI].k}.webp`; } spec(); setTimeout(() => { w.remove(); busy = false; }, 60); };
    if (RM) return done();
    $('img', w).decode().catch(() => {}).then(() => { requestAnimationFrame(() => w.classList.add('go')); setTimeout(done, 1150); });
  };
  $('#sw').addEventListener('click', e => { const b = e.target.closest('button'); if (b) choose(+b.dataset.i, { clientX: viewer.getBoundingClientRect().right - 20, clientY: viewer.getBoundingClientRect().top + viewer.clientHeight * .7 }); });
  $('#cmpOn').addEventListener('change', e => { viewer.classList.toggle('cmpon', e.target.checked); $('#sw2').classList.toggle('on', e.target.checked); });
  $('#sw2').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || +b.dataset.i === cur) return; cmpI = +b.dataset.i; vB.src = `img/room-${F[cmpI].k}.webp`; spec(); });
  let dragC = false; const setCut = x => { const r = viewer.getBoundingClientRect(); const p = Math.max(4, Math.min(96, (x - r.left) / r.width * 100)); viewer.style.setProperty('--cut', p + '%'); $('#handle').setAttribute('aria-valuenow', Math.round(p)); };
  $('#handle').addEventListener('pointerdown', e => { dragC = true; $('#handle').setPointerCapture(e.pointerId); });
  $('#handle').addEventListener('pointermove', e => { if (dragC) setCut(e.clientX); });
  $('#handle').addEventListener('pointerup', () => dragC = false);
  $('#handle').addEventListener('keydown', e => { const v = parseFloat(viewer.style.getPropertyValue('--cut')) || 50; if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { const r = viewer.getBoundingClientRect(); setCut(r.left + r.width * (v + (e.key === 'ArrowLeft' ? -4 : 4)) / 100); e.preventDefault(); } });
  spec(); F.forEach(f => { const im = new Image(); im.src = `img/room-${f.k}.webp`; });

  /* ---------- work list with a floating peek */
  const cats = ['All', ...new Set(VA.projects.map(p => p.c))];
  $('#filters').innerHTML = cats.map((c, i) => `<button type="button" aria-pressed="${i === 0}" data-c="${c}">${c}</button>`).join('');
  $('#rows').innerHTML = VA.projects.map((p, i) => `<li data-c="${p.c}" data-img="${p.img}"><span class="n mono">${String(i + 1).padStart(2, '0')}</span><h3>${p.t}</h3><span class="loc">${p.loc}</span><span class="mono">${p.c}</span><span class="mono">${p.y}</span><img class="th" src="img/${p.img}.webp" alt="${p.t}, ${p.loc}" loading="lazy"></li>`).join('');
  $('#filters').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('#rows li').forEach(li => li.classList.toggle('hide', b.dataset.c !== 'All' && li.dataset.c !== b.dataset.c)); });
  const peek = $('#peek'), pimg = $('img', peek); let px = 0, py = 0, tx = 0, ty = 0, pOn = false;
  if (FINE) {
    $('#rows').addEventListener('pointerover', e => { const li = e.target.closest('li'); if (!li) return; pimg.src = `img/${li.dataset.img}.webp`; peek.classList.add('on'); pOn = true; });
    $('#rows').addEventListener('pointerleave', () => { peek.classList.remove('on'); pOn = false; });
    addEventListener('pointermove', e => { tx = e.clientX + 170; ty = e.clientY; });
    const loop = () => { if (pOn) { px += (tx - px) * .16; py += (ty - py) * .16; peek.style.left = px + 'px'; peek.style.top = py + 'px'; } requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  }

  /* ---------- process gantt */
  $('#gantt').innerHTML = VA.phases.map(p => `<div class="gr"><span class="gl">${p[0]}</span><span class="gt"><span class="gb" style="--s:${p[1]};--d:${p[2]}">${p[2] >= 2 ? p[2] + ' months' : ''}</span></span></div>`).join('');
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { $('#gantt').classList.add('on'); o.disconnect(); } }), { threshold: .3 }).observe($('#gantt'));

  /* ---------- contact */
  $('#chips').innerHTML = VA.types.map((t, i) => `<button type="button" aria-pressed="${i === 0}">${t}</button>`).join('');
  $('#chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
  const bud = $('#budget'); const bfmt = () => { const v = +bud.value; $('#bv').textContent = v >= 1000 ? `€${(v / 1000).toFixed(1)}M` : `€${v}k`; }; bud.addEventListener('input', bfmt); bfmt();
  $('#form').addEventListener('submit', e => { e.preventDefault(); const f = e.target, m = $('#msg');
    if (!f.n.value.trim()) return m.textContent = 'Please add your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.e.value)) return m.textContent = 'That email looks unfinished.';
    m.textContent = 'Thank you. We will reply within three working days.'; f.reset(); bfmt(); });

  /* ---------- scroll */
  const onScroll = () => { const hb = hero.getBoundingClientRect(); nav.classList.toggle('solid', hb.bottom < 70); if (hb.bottom > 0 && !RM) { const k = Math.min(1, scrollY / innerHeight); himg.style.transform = `scale(${1.08 - k * .06}) translateY(${k * 40}px)`; } };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();
