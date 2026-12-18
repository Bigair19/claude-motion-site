(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const NS = 'http://www.w3.org/2000/svg';
  const el = (t, a = {}, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let VW = innerWidth, VH = innerHeight;
  let mx = -1e4, my = -1e4;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });

  const lenis = new Lenis({ duration: 1.1, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -20 }); } }));

  const vis = new Map();
  const vio = new IntersectionObserver(es => es.forEach(e => vis.set(e.target, e.isIntersecting)), { rootMargin: '100px' });

  /* ---------- pixel decode headings */
  const GL = '▖▗▘▙▚▛▜▝▞▟█▓▒░#%&@*+=<>/\\';
  const decode = h => {
    const lines = h.dataset.lines.split('|');
    const chars = []; lines.forEach((l, i) => { [...l].forEach(c => chars.push(c)); if (i < lines.length - 1) chars.push('\n'); });
    h.innerHTML = chars.map(c => c === '\n' ? '<br>' : `<span>${c === ' ' ? ' ' : c}</span>`).join('');
    const sp = $$('span', h); sp.forEach(s => s.style.visibility = 'hidden');
    if (reduce) { sp.forEach(s => s.style.visibility = ''); return; }
    const flat = chars.filter(c => c !== '\n'), st = performance.now(), dur = 380 + sp.length * 26;
    const tick = now => {
      const k = (now - st) / dur, rev = Math.floor(k * sp.length);
      sp.forEach((s, i) => {
        const real = flat[i];
        if (i < rev) { if (s.textContent !== real) { s.textContent = real; s.className = ''; } s.style.visibility = ''; }
        else if (i < rev + 7 && real !== ' ') { s.style.visibility = ''; s.className = 'g'; s.textContent = GL[(Math.random() * GL.length) | 0]; }
        else s.style.visibility = 'hidden';
      });
      if (rev < sp.length) requestAnimationFrame(tick); else sp.forEach(s => { s.className = ''; s.style.visibility = ''; });
    };
    requestAnimationFrame(tick);
  };
  const dio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { dio.unobserve(e.target); decode(e.target); } }), { threshold: .4 });
  $$('.dec').forEach(h => { h.dataset.lines && (h.innerHTML = h.dataset.lines.replace('|', '<br>')); dio.observe(h); });

  /* ---------- hero lattice */
  const lc = $('#lattice'), lx = lc.getContext('2d');
  const N = innerWidth < 640 ? 260 : 460;
  const P = []; const ga = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) { const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = ga * i; const wob = 1 + .12 * Math.sin(i * .7); P.push([Math.cos(th) * r * wob, y * wob, Math.sin(th) * r * wob]); }
  const E = [];
  P.forEach((p, i) => { const d = P.map((q, j) => [j, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2]).filter(x => x[0] > i).sort((a, b) => a[1] - b[1]).slice(0, 2); d.forEach(([j]) => E.push([i, j])); });
  let LW, LH, rotY = 0, rotX = .35, tRotX = .35, tRotY = 0;
  const sizeL = () => { const d = Math.min(devicePixelRatio, 1.5); LW = lc.clientWidth; LH = lc.clientHeight; lc.width = LW * d; lc.height = LH * d; lx.setTransform(d, 0, 0, d, 0, 0); };
  sizeL(); vio.observe(lc);
  const proj = new Float32Array(N * 3);
  const drawLattice = t => {
    if (vis.get(lc) === false) return;
    const R = Math.min(LW, LH) * (LW < 640 ? .46 : .4), cx = LW / 2, cy = LH * .52;
    const hx = (mx - cx) / LW, hy = (my - cy) / LH;
    if (mx > -1e3 && !reduce) { tRotY += (hx * .9 - tRotY) * .05; tRotX += (.35 + hy * .6 - tRotX) * .05; }
    rotY = t * .00012 + tRotY; rotX = tRotX;
    const cyr = Math.cos(rotY), syr = Math.sin(rotY), cxr = Math.cos(rotX), sxr = Math.sin(rotX);
    for (let i = 0; i < N; i++) {
      let [x, y, z] = P[i];
      const br = 1 + .04 * Math.sin(t * .0012 + i);
      x *= br; y *= br; z *= br;
      const x1 = x * cyr - z * syr, z1 = x * syr + z * cyr;
      const y1 = y * cxr - z1 * sxr, z2 = y * sxr + z1 * cxr;
      const s = 2.4 / (2.4 + z2);
      proj[i * 3] = cx + x1 * R * s; proj[i * 3 + 1] = cy + y1 * R * s; proj[i * 3 + 2] = z2;
    }
    lx.clearRect(0, 0, LW, LH);
    lx.lineWidth = 1;
    lx.strokeStyle = 'rgba(237,237,237,.1)';
    lx.beginPath();
    for (const [a, b] of E) { if (proj[a * 3 + 2] > .3 && proj[b * 3 + 2] > .3) continue; lx.moveTo(proj[a * 3], proj[a * 3 + 1]); lx.lineTo(proj[b * 3], proj[b * 3 + 1]); }
    lx.stroke();
    for (let i = 0; i < N; i++) {
      const x = proj[i * 3], y = proj[i * 3 + 1], z = proj[i * 3 + 2];
      const d = Math.hypot(x - mx, y - my), near = clamp(1 - d / 140);
      const a = clamp(.26 + (1 - z) * .38 + near * .7), s = (z < 0 ? 2.6 : 1.8) + near * 3;
      lx.fillStyle = `rgba(237,237,237,${a.toFixed(3)})`;
      lx.fillRect(x - s / 2, y - s / 2, s, s);
    }
  };
  const clockEl = $('#clock'); const t0 = performance.now();
  setInterval(() => { const s = Math.floor((performance.now() - t0) / 1000); clockEl.textContent = [s / 3600, s / 60 % 60, s % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':'); }, 1000);

  /* ---------- reveal classes */
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .3 });
  $$('.svc,.met').forEach(x => rio.observe(x));

  /* ---------- statement */
  const stmt = $('#stmt'); const pxw = ['stall', 'measure'];
  stmt.innerHTML = stmt.textContent.split(' ').map(w => `<span${pxw.some(p => w.startsWith(p)) ? ' class="px"' : ''}>${w}</span>`).join(' ');
  const sw = $$('span', stmt);
  const stmtTick = () => { const r = stmt.getBoundingClientRect(); if (r.bottom < -50 || r.top > VH + 50) return; const p = clamp((VH * .82 - r.top) / (r.height + VH * .3)); const n = Math.round(p * sw.length); sw.forEach((s, i) => s.classList.toggle('on', i < n)); };

  /* ---------- action flow diagrams */
  const flow = $('#flow');
  const D = [
    { boxes: [[20, 60, 'Form'], [20, 170, 'Inbox'], [20, 280, 'Sheet'], [190, 170, 'Agent'], [360, 110, 'CRM'], [360, 230, 'Slack']], wires: [[0, 3], [1, 3], [2, 3], [3, 4], [3, 5]] },
    { boxes: [[20, 50, 'Sales'], [20, 140, 'Support'], [20, 230, 'Finance'], [20, 320, 'Ops'], [190, 185, 'Context'], [360, 185, 'Answer']], wires: [[0, 4], [1, 4], [2, 4], [3, 4], [4, 5]] },
    { boxes: [[20, 170, 'Customer'], [190, 80, 'Intent'], [190, 260, 'History'], [360, 170, 'Reply'], [360, 300, 'Human']], wires: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]] },
    { boxes: [[20, 110, 'Demand'], [20, 240, 'Orders'], [190, 60, 'Route'], [190, 175, 'Scale'], [190, 290, 'Queue'], [360, 175, 'Teams']], wires: [[0, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 5], [4, 5]] }
  ];
  const BW = 100, BH = 38;
  const showFlow = i => {
    flow.innerHTML = '';
    const d = D[i];
    d.wires.forEach(([a, b], k) => {
      const A = d.boxes[a], B = d.boxes[b];
      const x1 = A[0] + BW, y1 = A[1] + BH / 2, x2 = B[0], y2 = B[1] + BH / 2, mxp = (x1 + x2) / 2;
      const pth = `M${x1} ${y1} C${mxp} ${y1} ${mxp} ${y2} ${x2} ${y2}`;
      el('path', { d: pth, class: 'wire hot', id: `w${k}` }, flow);
      const c = el('rect', { width: 5, height: 5, x: -2.5, y: -2.5, class: 'pk' }, flow);
      el('animateMotion', { dur: (1.6 + k * .23) + 's', repeatCount: 'indefinite', path: pth, begin: (k * .3) + 's' }, c);
    });
    d.boxes.forEach(([x, y, t], k) => {
      el('rect', { x, y, width: BW, height: BH, class: 'box' + (k === d.boxes.length - 1 || t === 'Agent' || t === 'Context' ? ' hot' : '') }, flow);
      const tx = el('text', { x: x + 12, y: y + BH / 2 + 4 }, flow); tx.textContent = t;
      el('rect', { x: x + BW - 14, y: y + BH / 2 - 3, width: 6, height: 6, fill: '#666' }, flow);
    });
    $('#acap').textContent = `0${i + 1} / 04`;
  };
  const lis = $$('#alist li'); let curA = -1;
  const actTick = () => {
    let best = 0, bd = 1e9;
    lis.forEach((l, i) => { const r = l.getBoundingClientRect(); const d = Math.abs(r.top + Math.min(r.height, VH * .4) / 2 - VH * .55); if (d < bd) { bd = d; best = i; } });
    if (best !== curA) { curA = best; lis.forEach((l, i) => l.classList.toggle('on', i === best)); showFlow(best); }
  };

  /* ---------- counters */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const b = e.target, n = +b.dataset.n, s = b.dataset.s || '', dp = +(b.dataset.d || 0), st = performance.now();
    const step = now => { const k = clamp((now - st) / 1600); let v = n * (1 - Math.pow(1 - k, 3)); b.textContent = (k < 1 && Math.random() < .3 ? '▓' : '') + v.toFixed(dp) + s; if (k < 1) requestAnimationFrame(step); else b.textContent = n.toFixed(dp) + s; };
    requestAnimationFrame(step);
  }), { threshold: .5 });
  $$('.met b').forEach(b => cio.observe(b));

  /* ---------- live trace */
  const tsteps = $('#tsteps'), tstate = $('#tstate'), tbar = $('#tbar'), tel = $('#telapsed'), tout = $('#tout'), tans = $('#tans'), runid = $('#runid');
  let runN = 2918, tracing = false;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const runTrace = async () => {
    tracing = true;
    runid.textContent = 'RUN #A-' + runN++;
    tsteps.innerHTML = ND.trace.map(([t, a, b]) => `<li><span>${t}</span><span>${a}</span><b>${b}</b></li>`).join('');
    tstate.textContent = 'Running'; tstate.classList.remove('done'); tout.textContent = 'Pending'; tans.textContent = ''; tbar.style.width = '0%';
    const items = $$('li', tsteps), st = performance.now();
    const elT = setInterval(() => tel.textContent = ((performance.now() - st) / 1000).toFixed(1) + 's', 100);
    for (let i = 0; i < items.length; i++) { items[i].className = 'go'; await wait(520 + Math.random() * 300); items[i].className = 'on'; tbar.style.width = ((i + 1) / items.length * 100) + '%'; }
    clearInterval(elT);
    tstate.textContent = 'Completed'; tstate.classList.add('done'); tout.textContent = 'Resolved';
    for (const ch of ND.answer) { tans.textContent += ch; await wait(14); }
    await wait(4200);
    if (vis.get(tsteps) !== false) runTrace(); else tracing = false;
  };
  vio.observe(tsteps);
  const tio = new IntersectionObserver(es => { if (es[0].isIntersecting && !tracing) runTrace(); }, { threshold: .3 });
  tio.observe(tsteps);

  /* ---------- process accordion */
  const acc = $('#acc');
  acc.innerHTML = ND.process.map(([n, p, d], i) => `<div class="step${i ? '' : ' on'}"><span class="px">0.${i + 1}</span><div class="bars">${[1, 2, 3, 4, 5].map(k => `<i style="height:${k <= i + 1 ? 8 + k * 7 : 6}px"></i>`).join('')}</div><h3>${n}</h3><div class="body"><p>${p}</p><div class="dur mono">${d}</div></div></div>`).join('');
  $$('.step', acc).forEach(s => { const on = () => $$('.step', acc).forEach(x => x.classList.toggle('on', x === s)); s.addEventListener('click', on); s.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches) on(); }); });

  /* ---------- cases with dithered art */
  const B4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  const cases = $('#cases');
  cases.innerHTML = ND.cases.map(([t, c, w, r]) => `<a class="case" href="#start"><canvas width="480" height="360"></canvas><div class="cbody"><h3>${t}</h3><div class="cmeta mono"><div><span>Client</span><b>${c}</b></div><div><span>Timeline</span><b>${w}</b></div></div><div class="cres mono">${r}</div></div></a>`).join('');
  $$('.case canvas', cases).forEach((cv, k) => {
    const g = cv.getContext("2d"), W = 480, H = 360, img = g.createImageData(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const u = (x - W / 2) / H, v = (y - H / 2) / H; let l;
      if (k === 0) { const d = Math.hypot(u + .1, v + .05); l = d < .36 ? (1 - d / .36) * .9 + (u * -.6) : .05; }
      else if (k === 1) { l = .5 + .5 * Math.sin(u * 14 + Math.sin(v * 6) * 2) * Math.cos(v * 3); l *= .9 - Math.abs(v); }
      else { const d = Math.hypot(u, v); l = .5 + .5 * Math.sin(d * 34); l *= clamp(1 - d * 1.5); }
      const on = clamp(l) * 16 > B4[(y >> 1) % 4][(x >> 1) % 4];
      const i = (y * W + x) * 4, c = on ? 222 : 16;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = c; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0); cv.style.imageRendering = 'pixelated';
  });

  /* ---------- quote dot wave */
  const dc = $('#dots'), dx = dc.getContext('2d'); let DW, DH;
  const sizeD = () => { DW = dc.width = dc.clientWidth; DH = dc.height = dc.clientHeight; };
  sizeD(); vio.observe(dc);
  const drawDots = t => {
    if (!vis.get(dc)) return;
    dx.clearRect(0, 0, DW, DH);
    const gap = 22;
    for (let y = gap / 2; y < DH; y += gap) for (let x = gap / 2; x < DW; x += gap) {
      const w = Math.sin(x * .012 + t * .0011) + Math.cos(y * .02 - t * .0008);
      const a = clamp(.04 + (w + 2) * .045);
      const s = 1 + (w + 2) * .5;
      dx.fillStyle = `rgba(237,237,237,${a.toFixed(3)})`; dx.fillRect(x - s / 2, y - s / 2, s, s);
    }
  };

  /* ---------- faq */
  $('#qa').innerHTML = ND.faq.map(([q, a]) => `<div class="qi"><button type="button">${q}<span class="px">+</span></button><div class="ans2"><p>${a}</p></div></div>`).join('');
  $$('.qi').forEach(q => $('button', q).onclick = () => { const o = q.classList.contains('open'); $$('.qi').forEach(x => x.classList.remove('open')); if (!o) q.classList.add('open'); });
  $('.qi').classList.add('open');

  /* ---------- footer pixel wordmark */
  const fc = $('#fword'), fx = fc.getContext('2d');
  let cells = [], FW, FH, cell;
  const buildF = () => {
    const d = Math.min(devicePixelRatio, 1.5); FW = fc.clientWidth; FH = fc.clientHeight; fc.width = FW * d; fc.height = FH * d; fx.setTransform(d, 0, 0, d, 0, 0);
    const cols = FW < 640 ? 70 : 120, rows = Math.round(cols * FH / FW); cell = FW / cols;
    const o = document.createElement('canvas'); o.width = cols; o.height = rows; const og = o.getContext('2d');
    og.fillStyle = '#fff'; og.textAlign = 'center'; og.textBaseline = 'middle';
    og.font = `600 100px Geist, sans-serif`; const fs = Math.min(rows * 1.05, 100 * cols * .97 / og.measureText('NODAL').width); og.font = `600 ${fs}px Geist, sans-serif`; og.fillText('NODAL', cols / 2, rows * .54);
    const dt = og.getImageData(0, 0, cols, rows).data; cells = [];
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) if (dt[(y * cols + x) * 4 + 3] > 110) cells.push({ x: x * cell, y: y * cell, ox: 0, oy: 0 });
  };
  document.fonts.ready.then(buildF); buildF(); vio.observe(fc);
  const drawF = t => {
    if (!vis.get(fc)) return;
    const r = fc.getBoundingClientRect(), lxp = mx - r.left, lyp = my - r.top;
    fx.clearRect(0, 0, FW, FH);
    for (const c of cells) {
      const dxp = c.x - lxp, dyp = c.y - lyp, d = Math.hypot(dxp, dyp), f = clamp(1 - d / (cell * 9));
      const tx = f ? dxp / (d || 1) * f * cell * 3 : 0, ty = f ? dyp / (d || 1) * f * cell * 3 : 0;
      c.ox += (tx - c.ox) * .15; c.oy += (ty - c.oy) * .15;
      const s = cell * (.82 - f * .4);
      fx.fillStyle = f > .05 ? `rgba(237,237,237,${(1 - f * .5).toFixed(2)})` : '#EDEDED';
      fx.fillRect(c.x + c.ox + (cell - s) / 2, c.y + c.oy + (cell - s) / 2, s, s);
    }
  };

  let rt; addEventListener('resize', () => { VW = innerWidth; VH = innerHeight; clearTimeout(rt); rt = setTimeout(() => { sizeL(); sizeD(); buildF(); }, 150); });
  const loop = t => { drawLattice(t); stmtTick(); actTick(); drawDots(t); drawF(t); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})();
