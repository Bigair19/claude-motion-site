(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.Lenis && !RM) { const lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }

  const board = $('#board'), svg = $('#threads');
  const items = [];
  let Z = 10;
  const add = (cls, html, o = {}) => { const el = document.createElement('div'); el.className = 'it ' + cls; el.innerHTML = html; board.append(el); const it = { el, x: 0, y: 0, r: 0, w: 200, h: 100, ...o }; items.push(it); return it; };

  // header pieces
  const prof = add('profile', `<div class="inner"><div class="ph"><img src="img/avatar.webp" alt="Illustrated sticker of Ezra in a green hoodie" width="385" height="420" draggable="false"></div><p class="hand">that's me</p></div>`, { pin: '#D63A2F', kind: 'profile' });
  const name = add('name', `<div class="inner"><h1>${PB.name}<span>.</span></h1><p class="role">${PB.full} · ${PB.role}</p><ul>${PB.about.map(a => `<li>${a}</li>`).join('')}</ul></div>`, { pin: '#F2C94C', kind: 'name' });
  const how = add('howto', `<div class="inner"><b>How this board works</b>drag anything. click to open. hit "mess it up" for fun.</div>`, { pin: '#2F6FED', kind: 'howto' });
  const flower = add('flower', `<div class="inner" style="box-shadow:none;background:none"><img src="img/flower.webp" alt="" width="418" height="420" draggable="false"></div>`, { pin: null, kind: 'flower' });

  // groups
  const groups = PB.groups.map(g => {
    const tape = add('tape', `<div class="inner"><i style="--y:${g.yarn}"></i>${g.label}</div>`, { pin: g.yarn, kind: 'tape' });
    const its = g.items.map(([ini, t, d, c, tc], i) => {
      let inner = '';
      const mail = ini === '✉';
      if (g.type === 'polaroid') inner = `<span class="logo-chip">${ini}</span><h3>${t}</h3><p>${d}</p>`;
      if (g.type === 'ticket') inner = `<div class="tk"><small>Admit one · No. 0${i + 1}</small><h3>${t}</h3><p>${d}</p><span class="go">Visit</span></div><span class="stub">${ini}</span>`;
      if (g.type === 'sticky') inner = `<small>EXPERIMENT 0${i + 1}</small><h3>${t}</h3><p>${d}</p><span class="go">Try it</span>`;
      if (g.type === 'card') inner = `<span class="logo-chip">${ini}</span><div><h3>${t}</h3><p>${d}</p></div>`;
      return add(g.type + (mail ? ' mail' : ''), `<a class="inner" href="#" draggable="false" style="--c:${c};--t:${tc}" aria-label="${t}: ${d}">${inner}</a>`, { pin: g.yarn, kind: g.type });
    });
    return { g, tape, its };
  });

  /* ---------- layout */
  let W = 0, H = 0;
  const measure = it => { it.el.style.setProperty('--w', it.w + 'px'); it.h = it.el.offsetHeight; };
  const jit = (s, a) => Math.sin(s * 12.9898 + a * 78.233) * 43758.5453 % 1;
  const tidyTargets = () => {
    W = board.clientWidth; const cols = W >= 900 ? 4 : W >= 560 ? 2 : 1, pad = W < 560 ? 18 : 34, gap = cols === 1 ? 0 : 28;
    const colW = (W - pad * 2 - gap * (cols - 1)) / cols, T = new Map();
    const put = (it, x, y, r, w) => { it.w = Math.round(w); measure(it); T.set(it, { x, y, r }); return y + it.h; };
    let top;
    if (cols === 4) {
      const b1 = put(prof, pad + 6, 40, -5, 200), b2 = put(name, pad + 250, 52, 1.5, Math.min(440, W * .36)), b3 = put(how, W - pad - 236, 64, 4, 220);
      put(flower, W - pad - 380, 150, 12, 110);
      top = Math.max(b1, b2, b3) + 70;
    } else {
      const pw = Math.min(170, W * .42), hw = Math.min(170, W * .42);
      const b1 = put(prof, pad, 26, -5, pw), b3 = put(how, W - pad - hw, 44, 5, hw);
      put(flower, W - pad - hw * .62, b3 - 20, 14, Math.min(84, W * .2));
      const b2 = put(name, pad, Math.max(b1, b3) + 34, 1, W - pad * 2);
      top = b2 + 56;
    }
    const tops = Array(cols).fill(top);
    groups.forEach((G, gi) => {
      const c = gi % cols, x0 = pad + c * (colW + gap); let y = tops[c];
      const tw = Math.min(colW * .72, 200);
      y = put(G.tape, x0 + (colW - tw) / 2, y, (jit(gi, 1) - .5) * 6, tw) + 30;
      const pair = cols === 1 && (G.g.type === 'polaroid' || G.g.type === 'sticky');
      let rowB = y;
      G.its.forEach((it, i) => {
        const k = G.g.type;
        if (pair) { const w = (colW - 18) / 2, left = i % 2 === 0; const b = put(it, x0 + (left ? 0 : w + 18), y + (left ? 0 : 22), (jit(i + 3, gi) - .5) * 8, w); rowB = Math.max(rowB, b); if (!left || i === G.its.length - 1) y = rowB + 26; return; }
        const w = k === 'polaroid' ? Math.min(colW * .8, 230) : k === 'sticky' ? Math.min(colW * .8, 220) : Math.min(colW * .98, 290);
        const dx = cols === 1 ? (i % 2 ? 1 : -1) * Math.min(18, W * .04) : (jit(gi, i) - .5) * 26;
        y = put(it, x0 + (colW - w) / 2 + dx, y, (jit(i + 3, gi) - .5) * 7, w) + (cols === 1 ? 30 : 36);
      });
      tops[c] = y + 50;
    });
    H = Math.max(...tops) + 10; return T;
  };
  const messTargets = () => { const T = new Map(), pad = 14; items.forEach(it => T.set(it, { x: pad + Math.random() * Math.max(10, W - it.w - pad * 2), y: pad + 10 + Math.random() * Math.max(10, H - it.h - pad * 2 - 10), r: (Math.random() - .5) * 28 })); return T; };

  const apply = it => { const s = it.el.style; s.setProperty('--x', it.x.toFixed(1) + 'px'); s.setProperty('--y', it.y.toFixed(1) + 'px'); s.setProperty('--r', it.r.toFixed(2) + 'deg'); };
  let tw = null;
  const tween = (T, dur = 800, stagger = 0) => {
    board.style.height = H + 'px'; svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const from = new Map(items.map(it => [it, { x: it.x, y: it.y, r: it.r }])), t0 = performance.now(); cancelAnimationFrame(tw);
    if (RM) { items.forEach(it => { Object.assign(it, T.get(it)); apply(it); }); draw(); return; }
    const ease = u => 1 - Math.pow(1 - u, 4) * Math.cos(u * 4.2) * (1 - u) - Math.pow(1 - u, 5) * 0;
    const step = now => { let live = false;
      items.forEach((it, i) => { const t = T.get(it); if (!t) return; const f = from.get(it); let u = (now - t0 - i * stagger) / dur; if (u < 1) live = true; u = Math.max(0, Math.min(1, u)); const e = u === 1 ? 1 : 1 - Math.pow(1 - u, 3) + Math.sin(u * Math.PI) * .06; it.x = f.x + (t.x - f.x) * e; it.y = f.y + (t.y - f.y) * e; it.r = f.r + (t.r - f.r) * e; apply(it); });
      draw(); if (live) tw = requestAnimationFrame(step); };
    tw = requestAnimationFrame(step);
  };

  /* ---------- threads + pins */
  const pinPos = it => { const cx = it.x + it.w / 2, cy = it.y + it.h / 2, a = it.r * Math.PI / 180, ly = -it.h / 2 + 12; return [cx - Math.sin(a) * ly, cy + Math.cos(a) * ly]; };
  let yarnOn = true;
  const draw = () => {
    let s = '';
    const str = (a, b, col, wd = 2.4, op = 1) => { const [x1, y1] = pinPos(a), [x2, y2] = pinPos(b), d = Math.hypot(x2 - x1, y2 - y1), sag = Math.min(110, d * .2) + 8; s += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}Q${((x1 + x2) / 2).toFixed(1)} ${(Math.max(y1, y2) + sag).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${col}" stroke-width="${wd}" opacity="${op}"/>`; };
    groups.forEach((G, gi) => { if (W >= 560 || gi === 0) str(name, G.tape, G.g.yarn, 1.6, .55); let prev = G.tape; G.its.forEach(it => { str(prev, it, G.g.yarn); prev = it; }); });
    str(prof, name, '#D63A2F', 1.6, .55);
    items.forEach(it => { if (!it.pin || it.dragging) return; const [x, y] = pinPos(it); s += `<circle cx="${(x + 2.5).toFixed(1)}" cy="${(y + 4).toFixed(1)}" r="7" fill="rgba(40,20,5,.3)"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7.5" fill="${it.pin}"/><circle cx="${(x - 2.4).toFixed(1)}" cy="${(y - 2.6).toFixed(1)}" r="2.6" fill="rgba(255,255,255,.7)"/>`; });
    svg.innerHTML = s;
  };

  /* ---------- drag */
  let drag = null, block = false;
  board.addEventListener('pointerdown', e => {
    const el = e.target.closest('.it'); if (!el) return; const it = items.find(i => i.el === el);
    const st = { it, x0: e.clientX, y0: e.clientY, bx: it.x, by: it.y, br: it.r, lx: e.clientX, on: false, id: e.pointerId, touch: e.pointerType === 'touch', timer: 0 };
    if (st.touch) st.timer = setTimeout(() => { st.on = true; start(st); }, 330);
    drag = st;
  });
  const start = st => { cancelAnimationFrame(tw); const { it } = st; it.dragging = true; it.el.classList.add('drag'); it.el.style.setProperty('--z', ++Z); try { it.el.setPointerCapture(st.id); } catch (_) {} if (navigator.vibrate && st.touch) navigator.vibrate(8); $('#hint').style.opacity = .4; draw(); };
  addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
    if (!drag.on) { if (drag.touch) { if (Math.hypot(dx, dy) > 8) { clearTimeout(drag.timer); drag = null; } return; } if (Math.hypot(dx, dy) < 5) return; drag.on = true; start(drag); }
    e.preventDefault(); const { it } = drag;
    it.x = Math.max(-it.w * .3, Math.min(W - it.w * .7, drag.bx + dx)); it.y = Math.max(-10, drag.by + dy);
    const v = Math.max(-16, Math.min(16, (e.clientX - drag.lx) * 1.2)); drag.lx = e.clientX; it.r += (drag.br + v - it.r) * .25;
    if (it.y + it.h + 40 > H) { H = it.y + it.h + 40; board.style.height = H + 'px'; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); }
    apply(it); draw();
  }, { passive: false });
  const end = e => { if (!drag || (e && e.pointerId !== drag.id)) return; clearTimeout(drag.timer); if (drag.on) { const { it } = drag; it.dragging = false; it.el.classList.remove('drag'); it.r = drag.br + (Math.random() - .5) * 4; apply(it); it.el.classList.remove('drop'); void it.el.offsetWidth; it.el.classList.add('drop'); block = true; setTimeout(() => block = false, 0); draw(); } drag = null; };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  board.addEventListener('click', e => { const a = e.target.closest('a'); if (block) { e.preventDefault(); e.stopPropagation(); return; } if (a && a.getAttribute('href') === '#') e.preventDefault(); }, true);
  board.addEventListener('contextmenu', e => { if (drag && drag.touch) e.preventDefault(); });
  board.addEventListener('touchmove', e => { if (drag && drag.on) e.preventDefault(); }, { passive: false });

  /* ---------- tools */
  $('#tidy').addEventListener('click', () => tween(tidyTargets(), 900, 25));
  $('#mess').addEventListener('click', () => { tidyTargets(); tween(messTargets(), 900, 18); });
  $('#yarn').addEventListener('click', e => { yarnOn = !yarnOn; svg.classList.toggle('off', !yarnOn); e.currentTarget.setAttribute('aria-pressed', yarnOn); e.currentTarget.textContent = yarnOn ? 'Yarn on' : 'Yarn off'; });

  /* ---------- go: everything drops onto the board */
  const init = () => { const T = tidyTargets(); items.forEach((it, i) => { const t = T.get(it); it.x = t.x + (Math.random() - .5) * 80; it.y = t.y - 260 - Math.random() * 200; it.r = (Math.random() - .5) * 40; apply(it); }); tween(T, 1000, 40); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(init));
  let lw = innerWidth; addEventListener('resize', () => { if (Math.abs(innerWidth - lw) < 2) return; lw = innerWidth; tween(tidyTargets(), 500, 0); });
  $$('img', board).forEach(im => im.addEventListener('load', () => { if (!drag) { const T = tidyTargets(); items.forEach(it => Object.assign(it, T.get(it))); items.forEach(apply); board.style.height = H + 'px'; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); draw(); } }, { once: true }));
})();
