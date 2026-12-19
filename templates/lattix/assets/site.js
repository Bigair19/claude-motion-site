(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, TOUCH = matchMedia('(hover: none)').matches;
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* ---------- pixel logo */
  const pixelLogo = (cv, o) => {
    const ctx = cv.getContext('2d'); let D, W, H, cells = [], cs = 10, mx = -1e4, my = -1e4, still = 0, on = true;
    const build = scatter => {
      D = Math.min(devicePixelRatio, 2); W = cv.width = cv.clientWidth * D; H = cv.height = cv.clientHeight * D;
      const off = document.createElement('canvas'), oc = off.getContext('2d'); off.width = 400; off.height = 60;
      oc.font = '32px Pix'; oc.fillStyle = '#000'; oc.textBaseline = 'top'; oc.fillText(o.text, 4, 8);
      const d = oc.getImageData(0, 0, 400, 60).data, pts = [];
      for (let y = 0; y < 60; y += 4) for (let x = 0; x < 400; x += 4) if (d[((y + 2) * 400 + x + 2) * 4 + 3] > 128) pts.push([x / 4, y / 4]);
      if (!pts.length) return;
      const minx = Math.min(...pts.map(p => p[0])), maxx = Math.max(...pts.map(p => p[0])), miny = Math.min(...pts.map(p => p[1])), maxy = Math.max(...pts.map(p => p[1]));
      const cols = maxx - minx + 1, rows = maxy - miny + 1;
      cs = Math.floor(Math.min(W * o.fit / cols, H * .62 / rows));
      const ox = (W - cols * cs) / 2, oy = (H - rows * cs) / 2 - H * (o.lift || 0);
      cells = pts.map(([x, y]) => { const hx = ox + (x - minx) * cs, hy = oy + (y - miny) * cs; return { hx, hy, x: scatter && !RM ? Math.random() * W : hx, y: scatter && !RM ? Math.random() * H : hy, vx: 0, vy: 0, heat: 0 }; });
      still = 0;
    };
    const frame = () => {
      if (on && still < 40) {
        ctx.clearRect(0, 0, W, H); const R = 120 * D, R2 = R * R; let e = 0;
        for (const c of cells) {
          const dx = c.x + cs / 2 - mx, dy = c.y + cs / 2 - my, q = dx * dx + dy * dy;
          if (q < R2) { const f = (1 - q / R2) * 3, l = Math.sqrt(q) || 1; c.vx += dx / l * f; c.vy += dy / l * f; c.heat = 1; }
          c.vx += (c.hx - c.x) * .07; c.vy += (c.hy - c.y) * .07; c.vx *= .8; c.vy *= .8; c.x += c.vx; c.y += c.vy; c.heat *= .95;
          e += Math.abs(c.vx) + Math.abs(c.vy) + c.heat;
          ctx.fillStyle = c.heat > .15 ? o.hot : o.color; ctx.fillRect(Math.round(c.x), Math.round(c.y), cs - Math.max(1, cs * .12), cs - Math.max(1, cs * .12));
        }
        still = e / (cells.length || 1) < .03 ? still + 1 : 0;
      }
      requestAnimationFrame(frame);
    };
    const wake = () => { still = 0; };
    if (o.interactive) {
      addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const r = cv.getBoundingClientRect(); mx = (e.clientX - r.left) * D; my = (e.clientY - r.top) * D; if (e.clientY > r.top - 100 && e.clientY < r.bottom + 100) wake(); });
      cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(); mx = (e.clientX - r.left) * D; my = (e.clientY - r.top) * D; wake(); setTimeout(() => { mx = my = -1e4; wake(); }, 260); });
      cv.addEventListener('pointerleave', () => { mx = my = -1e4; wake(); });
    }
    // a small glitch now and then: one row of pixels slips sideways
    setInterval(() => { if (!on || RM || !cells.length) return; const ys = [...new Set(cells.map(c => c.hy))]; const row = ys[Math.random() * ys.length | 0]; cells.forEach(c => { if (c.hy === row) { c.x += (Math.random() > .5 ? 1 : -1) * cs * 2; c.heat = .6; } }); wake(); }, 2600);
    new IntersectionObserver(es => es.forEach(e => on = e.isIntersecting)).observe(cv);
    let lw = innerWidth; addEventListener('resize', () => { if (Math.abs(innerWidth - lw) < 2) return; lw = innerWidth; build(false); });
    return { build, frame, wake };
  };
  const hero = pixelLogo($('#logo'), { text: 'LATTIX', color: '#F1EFE9', hot: '#FF3B1F', fit: .84, lift: .05, interactive: true });
  const fin = pixelLogo($('#logo2'), { text: 'LATTIX', color: '#111110', hot: '#FF3B1F', fit: .9, interactive: true });
  const start = () => { hero.build(true); fin.build(false); requestAnimationFrame(hero.frame); requestAnimationFrame(fin.frame);
    const pct = $('#pct'), t0 = performance.now(), dur = RM ? 1 : 1700;
    const tick = now => { const k = Math.min(1, (now - t0) / dur); pct.textContent = String(Math.round(k * 100)).padStart(3, '0'); if (k < 1) requestAnimationFrame(tick); else { $('#state').textContent = 'READY'; $('#dot').classList.add('ok'); } };
    requestAnimationFrame(tick); };
  (document.fonts ? document.fonts.load('32px Pix').then(() => document.fonts.ready) : Promise.resolve()).then(start);

  /* ---------- checker dissolves */
  const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => v / 16);
  const bands = $$('[data-flip]').map(el => { const c = document.createElement('canvas'); el.append(c); return { el, c, x: c.getContext('2d'), p: -1 }; });
  const drawBand = b => {
    const r = b.el.getBoundingClientRect(); const p = Math.max(0, Math.min(1, (innerHeight * .95 - r.top) / (innerHeight * .6)));
    if (Math.abs(p - b.p) < .01) return; b.p = p;
    const D = Math.min(devicePixelRatio, 2), W = b.c.width = b.c.clientWidth * D, H = b.c.height = b.c.clientHeight * D, s = 12 * D;
    const cols = Math.ceil(W / s), rows = Math.ceil(H / s); b.x.clearRect(0, 0, W, H); b.x.fillStyle = '#111110';
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const th = bayer[(y % 4) * 4 + (x % 4)] * .55 + (x / cols) * .45, mid = Math.abs(y / (rows - 1) - .5) * 2;
      const v = p * 1.05 - mid * .5; if (v > th) b.x.fillRect(x * s, y * s, s, s);
    }
  };
  const onScroll = () => bands.forEach(drawBand);
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', () => { bands.forEach(b => b.p = -1); onScroll(); }); onScroll();

  /* ---------- live trace */
  const spansEl = $('#spans'), logs = $('#logs'), cfoot = $('#cfoot');
  let fail = false, timers = [];
  const row = (k, t, s, cls = '') => { const r = document.createElement('div'); r.className = 'sp ' + cls; r.innerHTML = `<span class="k">${k}</span><span class="lane"><span class="bar" style="--s:${s}"></span><span class="lt" style="--s:${s}">${t}</span></span>`; spansEl.append(r); return r; };
  const log = (txt, c = '') => { const l = document.createElement('span'); l.className = c; l.textContent = txt + '\n'; logs.append(l); while (logs.childNodes.length > 7) logs.firstChild.remove(); };
  const at = (ms, fn) => timers.push(setTimeout(fn, RM ? 0 : ms));
  const grow = (r, d, secs) => { const b = $('.bar', r); b.style.setProperty('--t', secs + 's'); b.classList.add('run'); requestAnimationFrame(() => requestAnimationFrame(() => { b.style.width = d * 25 + '%'; })); };
  const run = () => {
    timers.forEach(clearTimeout); timers = []; spansEl.textContent = ''; logs.textContent = ''; cfoot.className = 'cfoot mono';
    $('#rid').textContent = Math.random().toString(16).slice(2, 7); cfoot.textContent = 'Running…';
    const sp = TS.spans, SC = 700;
    if (!fail) {
      sp.forEach(s => { const r = row(s.k, s.t, s.s); at(s.s * SC, () => { grow(r, s.d, s.d * SC / 1000); log(`> ${s.k.toLowerCase()} · ${s.t}`); }); });
      at(2.5 * SC, () => { log('✓ run complete · 2.48s · $0.0041', 'g'); cfoot.textContent = 'Completed in 2.48s · 5 steps · $0.0041'; cfoot.classList.add('ok'); });
    } else {
      const [a, b, c, d, e] = sp;
      [a, b].forEach(s => { const r = row(s.k, s.t, s.s); at(s.s * SC, () => { grow(r, s.d, s.d * SC / 1000); log(`> ${s.k.toLowerCase()} · ${s.t}`); }); });
      const rc = row(c.k, c.t, c.s); at(c.s * SC, () => { grow(rc, 1.2, 1.2 * SC / 1000); log(`> tool call · ${c.t}`); });
      at((c.s + 1.2) * SC, () => { rc.classList.add('bad'); $('.lt', rc).textContent = 'timeout after 1.2s'; log('✗ orders.lookup timed out (503)', 'r'); log('↻ lattix: rerouting to fallback tool', 'r'); });
      const fb = { s: 2.2, d: .5 }; const rf = row('FALLBACK', 'orders.lookup_v2 · cache', fb.s, 'fix');
      at(fb.s * SC, () => { grow(rf, fb.d, fb.d * SC / 1000); log('> fallback · orders.lookup_v2 ok', 'g'); });
      const rv = row(d.k, d.t, 2.7); at(2.7 * SC, () => { grow(rv, d.d, d.d * SC / 1000); log(`> verify · ${d.t}`); });
      const rr = row(e.k, e.t, 3.04); at(3.04 * SC, () => { grow(rr, e.d, e.d * SC / 1000); log(`> respond · ${e.t}`); });
      at(3.6 * SC, () => { log('✓ recovered automatically · user never noticed', 'g'); cfoot.textContent = 'Caught, rerouted and answered in 3.5s · alert sent to #agents'; cfoot.classList.add('ok'); });
    }
  };
  $('#replay').addEventListener('click', run);
  $('#break').addEventListener('click', e => { fail = !fail; e.currentTarget.setAttribute('aria-pressed', fail); e.currentTarget.textContent = fail ? 'Fix the tool' : 'Break the tool'; run(); });
  let seen = false, runs = 12408222; const runsEl = $('#runs');
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !seen) { seen = true; run(); } }), { threshold: .4 }).observe($('#console'));
  setInterval(() => { runs += 3 + (Math.random() * 40 | 0); runsEl.textContent = runs.toLocaleString('en-US'); }, 220);

  /* ---------- stats, steps */
  $('#stats').innerHTML = TS.stats.map(s => `<div class="stat"><b>${s[0]}</b><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('');
  const ICONS = [
    ['..XX....', '..XX....', '.XXXX...', '.XXXX...', '..XX....', '..XX..XX', '...XXXX.', '....XX..'],
    ['....X...', '.....X..', 'XXXXXXX.', '.....X..', '..X.X...', '.X......', 'XXXXXXX.', '.X......'],
    ['X.......', 'X.....X.', 'X...X.X.', 'X.X.X.X.', 'X.X.X.X.', 'X.X.X.X.', 'X.X.X.X.', 'XXXXXXXX'],
    ['.....XX.', '....X..X', '....X.X.', '...XXX..', '..XXX...', '.XXX....', 'XXX.....', '.X......']
  ];
  $('#steps').innerHTML = TS.steps.map((s, i) => `<li><span class="ic" aria-hidden="true">${ICONS[i].join('').split('').map(c => `<i class="${c === 'X' ? '' : 'o'}"></i>`).join('')}</span><h3>${String(i + 1).padStart(2, '0')} ${s[0]}</h3><p>${s[1]}</p><code>${s[2]}</code></li>`).join('');

  /* ---------- budget guard chart */
  const chart = $('#chart'), cap = $('#cap');
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const daily = Array.from({ length: 30 }, (_, i) => 38 + rnd() * 52 + (i > 18 ? 30 : 0) + (i === 21 ? 160 : 0));
  const money = v => '$' + Math.round(v).toLocaleString('en-US');
  const drawChart = () => {
    const C = +cap.value; $('#capv').textContent = money(C);
    const raw = [], cut = []; let a = 0, b = 0, pauseDay = 0;
    daily.forEach((v, i) => { a += v; raw.push(a); let add = v; if (b > C * .85) add = v * .45; if (b + add >= C) { add = Math.max(0, C - b); if (!pauseDay) pauseDay = i + 1; } b += add; cut.push(b); });
    const top = Math.max(raw[29], C) * 1.08, X = i => 30 + i * (550 / 29), Y = v => 290 - v / top * 260;
    const path = arr => arr.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
    let g = ''; for (let k = 0; k <= 4; k++) { const y = 30 + k * 65; g += `<line x1="30" x2="580" y1="${y}" y2="${y}" stroke="rgba(17,17,16,.08)"/>`; }
    chart.innerHTML = g + `<path d="${path(raw)}" fill="none" stroke="#8A8780" stroke-width="2" stroke-dasharray="4 5"/><line x1="30" x2="580" y1="${Y(C)}" y2="${Y(C)}" stroke="#FF3B1F" stroke-width="1.5" stroke-dasharray="6 6"/><text x="34" y="${Y(C) - 8}" fill="#FF3B1F" font-family="GeistMono" font-size="11">CAP ${money(C)}</text><path d="${path(cut)}" fill="none" stroke="#111110" stroke-width="3"/><text x="580" y="${Y(raw[29]) - 8}" text-anchor="end" fill="#8A8780" font-family="GeistMono" font-size="11">WITHOUT LATTIX ${money(raw[29])}</text>${pauseDay ? `<circle cx="${X(pauseDay - 1)}" cy="${Y(C)}" r="6" fill="#FF3B1F"/>` : ''}`;
    $('#proj').textContent = money(cut[29]); $('#saved').textContent = money(raw[29] - cut[29]);
    const p = $('#pause'); p.textContent = pauseDay ? `Paused on day ${pauseDay}` : 'No pause needed'; p.classList.toggle('on', !!pauseDay);
  };
  cap.addEventListener('input', drawChart); drawChart();

  /* ---------- pricing, changelog */
  let yearly = false;
  const plans = () => { $('#plans').innerHTML = TS.plans.map(p => { const v = yearly ? Math.round(p.m * .8) : p.m; return `<div class="plan${p.hot ? ' hot' : ''}"><h3>${p.n}</h3><p class="pr">$${v}<small> /mo${yearly && p.m ? ' billed yearly' : ''}</small></p><p>${p.d}</p><ul>${p.f.map(f => `<li>${f}</li>`).join('')}</ul><a class="btn ${p.hot ? '' : 'line'}" href="#top">${p.m ? 'Start 14-day trial' : 'Start free'}</a></div>`; }).join(''); };
  $$('.toggle button').forEach(b => b.addEventListener('click', () => { yearly = b.dataset.p === 'y'; $$('.toggle button').forEach(x => x.classList.toggle('on', x === b)); plans(); }));
  plans();
  $('#entries').innerHTML = TS.log.map(l => `<li><span class="v">${l[0]}</span><span class="mono">${l[1]}</span><div><h3>${l[2]}</h3><p>${l[3]}</p></div></li>`).join('');
})();
