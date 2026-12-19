(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.Lenis && !RM) { const lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }

  /* ---------- pages */
  const P = HS.projects, N = 14;
  const arrow = '<svg class="arrow" viewBox="0 0 80 30" aria-hidden="true"><path d="M2 20c18-14 40-16 66-6M60 6l9 8-11 5"/></svg>';
  const chapters = [['Index', 0, '#6B6256'], ['Work', 1, '#C8321E'], ['Services', 5, '#2C46A8'], ['Contact', 6, '#B08A3E']];
  const pageHTML = i => {
    if (i === 0) return { c: 'endp', h: `<div class="pi" style="justify-content:center"><div class="label"><p class="kick">If found, please return to</p><h3>Hesper Studio</h3><p style="font-size:.9em">${HS.contact.addr.join(', ')}</p><ul class="idx" style="margin-top:1.2em">${[['Introduction', 0, 1], ...P.map((p, j) => [p.t, 1 + j, 2 + j * 2]), ['Services & process', 5, 10], ['Write to us', 6, 12]].map(([t, s, pg]) => `<li><button type="button" data-go="${s}"><span class="t">${t}</span><span class="dots"></span><span class="p">${pg}</span></button></li>`).join('')}</ul><p class="found">Reward: a very good coffee.</p></div></div>` };
    if (i === 1) return { h: `<div class="pi"><p class="kick">Notebook Nº 3 · Brussels</p><h2 class="ttl" style="font-size:3.5em;margin-top:.5em">Hesper<br><em>Studio</em></h2><p style="font-size:1.08em;margin-top:1.2em;max-width:90%">We are a small studio for brand identity, packaging and art direction. We sketch on paper first, test everything in print, and make brands you can hold in your hand.</p><p style="margin-top:1em;color:#5A5248;font-size:.92em">This notebook holds four recent projects, what we do, and how to reach us.</p><div style="margin-top:auto;align-self:flex-end;text-align:right"><p class="write" style="font-size:1.6em;--dl:.8s">drag this corner to turn</p><div style="display:flex;justify-content:flex-end;transform:rotate(30deg) translate(-.4em,.2em)">${arrow}</div></div></div>` };
    if (i >= 2 && i <= 9) {
      const j = (i - 2) >> 1, p = P[j];
      if (i % 2 === 0) {
        const ph = p.imgs.length === 2
          ? `<figure class="photo" style="position:absolute;left:9%;top:10%;width:62%;rotate:-3deg"><span class="tape"></span><img src="img/${p.imgs[0]}.webp" alt="${p.t}" draggable="false"><figcaption>${p.t.split(' ')[0].toLowerCase()}, ${p.y}</figcaption></figure><figure class="photo" style="position:absolute;right:8%;bottom:13%;width:50%;rotate:4deg"><span class="tape" style="left:20%;rotate:6deg"></span><img src="img/${p.imgs[1]}.webp" alt="" draggable="false"></figure>`
          : `<figure class="photo" style="position:absolute;left:12%;top:11%;width:76%;rotate:-2deg"><span class="tape"></span><img src="img/${p.imgs[0]}.webp" alt="${p.t}" draggable="false"><figcaption>${p.t.split(' ')[0].toLowerCase()}, ${p.y}</figcaption></figure><p class="write" style="position:absolute;left:12%;bottom:9%;font-size:1.5em;rotate:-3deg">${p.note}</p>`;
        return { h: ph };
      }
      return { h: `<div class="pi"><p class="kick">Nº ${p.n} · ${p.cat}</p><h2 class="ttl" style="font-size:2.55em;margin-top:.45em">${p.t}</h2><p style="margin-top:1em">${p.d}</p><dl class="dl"><div><dt>Client</dt><dd>${p.client}</dd></div><div><dt>Year</dt><dd>${p.y}</dd></div><div><dt>Scope</dt><dd>${p.scope}</dd></div></dl>${p.imgs.length === 2 ? `<p class="write" style="margin-top:1.1em;font-size:1.45em;--dl:.6s">${p.note}</p>` : ''}<span class="stamp" style="right:10%;bottom:11%">${p.stamp}<br>${p.y}</span></div>` };
    }
    if (i === 10) return { h: `<div class="pi"><p class="kick">What we do</p><h2 class="ttl" style="font-size:2.8em;margin-top:.4em">Services</h2><ul class="svc">${HS.services.map((s, k) => `<li><span class="tick"><svg viewBox="0 0 20 20" style="animation-delay:${.4 + k * .25}s"><path d="M3 11l5 5 10-13"/></svg></span><div><b>${s[0]}</b><p>${s[1]}</p></div></li>`).join('')}</ul></div>` };
    if (i === 11) return { h: `<div class="pi"><p class="kick">How it goes</p><h2 class="ttl" style="font-size:2.8em;margin-top:.4em">Process</h2><div class="flow">${HS.steps.map((s, k) => `<div class="fs"><span class="n">${k + 1}</span><div><b>${s[0]}</b><p>${s[1]}</p></div></div>`).join('')}</div><p class="write" style="margin-top:auto;font-size:1.5em;--dl:.7s">about 8 weeks, start to finish ✓</p></div>` };
    if (i === 12) return { c: 'lined', h: `<div class="pi" style="padding-left:17%"><p class="kick">Say hello</p><h2 class="ttl" style="font-size:2.6em;margin-top:.35em">Write to us</h2><form class="fm" novalidate><label>Your name<input name="n" autocomplete="name"></label><label>Your email<input name="e" type="email" autocomplete="email"></label><label>What are we making?<textarea name="m" rows="3"></textarea></label><button class="send" type="submit">Tear out & send</button><p class="fmsg" aria-live="polite"></p></form><span class="stamp" style="right:9%;bottom:9%;display:none">Sent<br>thank you</span></div>` };
    if (i === 13) return { h: `<div class="pi"><p class="kick">Hesper Studio</p><h2 class="ttl" style="font-size:2.7em;margin-top:.4em">Thank you<br><em>for reading.</em></h2><dl class="dl" style="margin-top:1.6em"><div><dt>Studio</dt><dd>${HS.contact.addr.join('<br>')}</dd></div><div><dt>Email</dt><dd><a href="mailto:${HS.contact.mail}">${HS.contact.mail}</a></dd></div><div><dt>Hours</dt><dd>${HS.contact.hours}</dd></div></dl><p class="write" style="margin-top:auto;font-size:1.8em;--dl:.6s">the Hesper team</p></div>` };
    return { h: '' };
  };
  const side = i => i % 2 === 0 ? 'l' : 'r';
  const fill = (el, i, forceSide) => { const key = i + '|' + (forceSide || ''); if (el.dataset.k === key) return; el.dataset.k = key; if (i < 0 || i >= N) { el.className = 'pg blank ' + (forceSide || 'l'); el.innerHTML = ''; return; } const p = pageHTML(i); el.className = 'pg ' + (forceSide || side(i)) + (p.c ? ' ' + p.c : ''); el.innerHTML = p.h + (p.c === 'endp' ? '' : `<span class="pn">${String(i).padStart(2, '0')}</span>`); };

  /* ---------- geometry */
  const book = $('#book'), right = $('#right'), pL = $('#pL'), front = $('#front'), under = $('#under'), flap = $('#flap'), shade = $('#shade');
  let single = false, W = 500, H = 680, pos = 0, max = 6, turn = null, anim = 0, opened = false;
  const size = () => {
    single = innerWidth < 760; document.body.classList.toggle('single', single);
    if (single) { W = Math.min(innerWidth - 32, 460); H = Math.min(W * 1.55, innerHeight - 150); }
    else { W = Math.min(560, (innerWidth - 130) / 2, (innerHeight - 160) / 1.34); H = W * 1.34; }
    W = Math.round(W); H = Math.round(H);
    book.style.setProperty('--pw', W + 'px'); book.style.setProperty('--ph', H + 'px');
    max = single ? N - 1 : 6;
  };
  const clipPoly = (pts, M, n, keep) => { const out = [], f = q => ((q[0] - M[0]) * n[0] + (q[1] - M[1]) * n[1]) * keep; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], fa = f(a), fb = f(b); if (fa <= 0) out.push(a); if ((fa <= 0) !== (fb <= 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return out; };
  const poly = pts => pts.length < 3 ? 'polygon(0 0,0 0,0 0)' : 'polygon(' + pts.map(p => p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px').join(',') + ')';
  const grad = (bw, bh, n, M, stops) => { const a = Math.atan2(n[0], -n[1]), L = Math.abs(bw * Math.sin(a)) + Math.abs(bh * Math.cos(a)), sx = bw / 2 - n[0] * L / 2, sy = bh / 2 - n[1] * L / 2, s = (M[0] - sx) * n[0] + (M[1] - sy) * n[1]; return `linear-gradient(${(a * 180 / Math.PI).toFixed(2)}deg,${stops.map(([c, o]) => `${c} ${(s + o).toFixed(1)}px`).join(',')})`; };
  const clampP = (x, y) => { let dx = x, dy = y - H, d = Math.hypot(dx, dy); if (d > W) { x = dx * W / d; y = H + dy * W / d; } const D = Math.hypot(W, H); d = Math.hypot(x, y); if (d > D) { x = x * D / d; y = y * D / d; } return [x, y]; };
  const render = (px, py) => {
    [px, py] = clampP(px, py); turn.P = [px, py];
    const C = [W, H], dx = C[0] - px, dy = C[1] - py, dl = Math.hypot(dx, dy);
    if (dl < .5) { front.style.clipPath = 'none'; flap.style.display = 'none'; shade.style.background = 'none'; return; }
    const n = [dx / dl, dy / dl], M = [(C[0] + px) / 2, (C[1] + py) / 2], rect = [[0, 0], [W, 0], [W, H], [0, H]];
    front.style.clipPath = poly(clipPoly(rect, M, n, 1));
    const cut = clipPoly(rect, M, n, -1);
    shade.style.clipPath = poly(cut);
    shade.style.background = grad(W, H, n, M, [['rgba(40,25,10,.38)', 0], ['rgba(40,25,10,0)', Math.min(W * .3, dl * .6)]]);
    const th = Math.atan2(n[0], -n[1]), c2 = Math.cos(2 * th), s2 = Math.sin(2 * th);
    const tx = M[0] - (c2 * M[0] + s2 * M[1]), ty = M[1] - (s2 * M[0] - c2 * M[1]);
    flap.style.display = 'block';
    flap.style.transform = `matrix(${-c2},${-s2},${s2},${-c2},${c2 * W + tx},${s2 * W + ty})`;
    flap.style.clipPath = poly(cut.map(q => [W - q[0], q[1]]));
    const nb = [-n[0], n[1]], Mb = [W - M[0], M[1]];
    flap.style.setProperty('--fg', grad(W, H, nb, Mb, [['rgba(40,25,10,.22)', 0], ['rgba(255,255,255,.25)', 10], ['rgba(255,255,255,0)', W * .25], ['rgba(40,25,10,.08)', W * .9]]));
  };
  const setStatic = () => {
    turn = null; flap.style.display = 'none'; front.style.clipPath = 'none'; shade.style.background = 'none';
    if (single) { fill(front, pos); fill(under, pos + 1); }
    else { fill(pL, pos * 2); fill(front, pos * 2 + 1); fill(under, pos * 2 + 3); }
    $('#prev').disabled = pos <= 0; $('#next').disabled = pos >= max;
    if (opened) $('#pc').textContent = single ? `p. ${String(pos).padStart(2, '0')} / ${N - 1}` : `pp. ${String(pos * 2).padStart(2, '0')}-${String(pos * 2 + 1).padStart(2, '0')}`;
    $$('.tab').forEach(t => t.classList.toggle('on', +t.dataset.go === chapterOf(pos)));
  };
  const chapterOf = p => { const s = single ? p >> 1 : p; return s >= 6 ? 6 : s >= 5 ? 5 : s >= 1 ? 1 : 0; };
  const start = dir => {
    if (dir > 0 && pos >= max || dir < 0 && pos <= 0) return false;
    cancelAnimationFrame(anim);
    if (single) { fill(front, dir > 0 ? pos : pos - 1); fill(under, dir > 0 ? pos + 1 : pos); fill(flap, -1, 'l'); }
    else { const b = dir > 0 ? pos : pos - 1; fill(pL, b * 2); fill(front, b * 2 + 1); fill(flap, b * 2 + 2); fill(under, b * 2 + 3); }
    turn = { dir, P: dir > 0 ? [W, H] : [-W, H] }; render(...turn.P); return true;
  };
  const tween = (to, dur, lift, cb) => { const [x0, y0] = turn.P, t0 = performance.now(); cancelAnimationFrame(anim);
    const step = now => { let u = Math.min(1, (now - t0) / dur); const e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; render(x0 + (to[0] - x0) * e, y0 + (to[1] - y0) * e - Math.sin(Math.PI * e) * lift); if (u < 1) anim = requestAnimationFrame(step); else cb && cb(); };
    anim = requestAnimationFrame(step); };
  const finish = (done, dur = 650) => { const t = turn; if (!t) return; const target = (t.dir > 0) === done ? [-W, H] : [W, H];
    return new Promise(res => tween(target, RM ? 1 : dur, H * .12, () => { if (done) pos += t.dir; setStatic(); res(); })); };
  const flip = async (dir, dur) => { if (turn || !opened) return; if (!start(dir)) return; await finish(true, dur); };
  const goTo = async spread => { if (!opened) await openBook(); const target = single ? (spread === 0 ? 0 : spread * 2) : spread; if (turn) return; const dir = Math.sign(target - pos); const steps = Math.abs(target - pos); for (let k = 0; k < steps; k++) await flip(dir, steps > 1 ? 330 : 650); };

  /* ---------- pointer turning */
  let ptr = null;
  book.addEventListener('pointerdown', e => {
    if (!opened || e.button > 0 || e.target.closest('input,textarea,select,.tabs,.ribbon,.send')) return;
    const r = right.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    ptr = { id: e.pointerId, x0: e.clientX, y0: e.clientY, sx: x, sy: y, moved: false, dir: 0, vx: 0, lx: e.clientX, touch: e.pointerType === 'touch' };
    if (hover && turn) { ptr.dir = 1; ptr.moved = true; ptr.off = [turn.P[0] - x, turn.P[1] - y]; hover = false; try { book.setPointerCapture(e.pointerId); } catch (_) {} }
  });
  addEventListener('pointermove', e => {
    if (!ptr || e.pointerId !== ptr.id) return;
    const r = right.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, dx = e.clientX - ptr.x0, dy = e.clientY - ptr.y0;
    ptr.vx = e.clientX - ptr.lx; ptr.lx = e.clientX;
    if (!ptr.moved) {
      if (Math.hypot(dx, dy) < 7) return;
      if (ptr.touch && Math.abs(dy) > Math.abs(dx)) { ptr = null; return; }
      let dir = single ? (dx < 0 ? 1 : -1) : (ptr.sx >= 0 ? 1 : -1);
      if (turn) return; if (!start(dir)) { ptr = null; return; }
      ptr.dir = dir; ptr.moved = true; const base = dir > 0 ? [W, H] : [-W, H];
      ptr.off = single ? [base[0] - ptr.sx, base[1] - ptr.sy + (ptr.sy - H) * .0] : [base[0] - ptr.sx, base[1] - ptr.sy];
      if (single || ptr.sy < H * .55) ptr.off[1] = base[1] - ptr.sy - (H - ptr.sy) * .0;
      try { book.setPointerCapture(e.pointerId); } catch (_) {}
    }
    e.preventDefault(); cancelAnimationFrame(anim); render(x + ptr.off[0], Math.min(H, y + ptr.off[1]));
  }, { passive: false });
  let blockClick = false;
  const up = e => { if (!ptr || (e && e.pointerId !== ptr.id)) return; const p = ptr; ptr = null; if (!p.moved || !turn) return; blockClick = true; setTimeout(() => blockClick = false, 0);
    const x = turn.P[0], done = turn.dir > 0 ? (x < W * .55 || p.vx < -6) : (x > -W * .55 || p.vx > 6); finish(done, 480); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  book.addEventListener('touchmove', e => { if (ptr && ptr.moved) e.preventDefault(); }, { passive: false });

  // the corner curls when you get close to it
  let hover = false;
  const peel = $('.peel');
  peel.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse' || turn || !opened || pos >= max) return; if (!start(1)) return; hover = true; tween([W - W * .14, H - H * .09], 260, 0); });
  peel.addEventListener('pointerleave', () => { if (!hover || (ptr && ptr.moved)) return; hover = false; tween([W, H], 260, 0, setStatic); });
  peel.addEventListener('click', () => { if (hover && turn && !ptr) { hover = false; finish(true); } });

  /* ---------- cover */
  const cover = $('#cover');
  const openBook = () => new Promise(res => { if (opened) return res(); opened = true; cover.classList.add('unstrap');
    setTimeout(() => { cover.classList.add('open'); book.classList.remove('closed'); }, RM ? 0 : 320);
    setTimeout(() => { cover.classList.add('gone'); $('.ctrl').classList.add('on'); setStatic(); res(); }, RM ? 0 : 1600); });
  cover.addEventListener('click', () => openBook());
  const cb = $('.cb', cover); const p0 = pageHTML(0); cb.innerHTML = `<div class="pg l ${p0.c}" style="position:absolute;inset:0">${p0.h}</div>`;

  /* ---------- tabs, nav, keys */
  $('#tabs').innerHTML = chapters.slice(1).map(([t, s, c]) => `<button type="button" class="tab" data-go="${s}" style="--c:${c}">${t}</button>`).join('');
  document.addEventListener('click', e => { if (blockClick) { e.preventDefault(); e.stopPropagation(); return; } const g = e.target.closest('[data-go]'); if (!g) return; e.preventDefault(); goTo(+g.dataset.go); });
  $('#ribbon').addEventListener('click', () => goTo(0));
  $('#prev').addEventListener('click', () => flip(-1)); $('#next').addEventListener('click', () => flip(1));
  addEventListener('keydown', e => { if (e.target.closest('input,textarea')) return; if (e.key === 'ArrowRight') { opened ? flip(1) : openBook(); } if (e.key === 'ArrowLeft') flip(-1); });

  /* ---------- the tear-out form */
  book.addEventListener('submit', e => { e.preventDefault(); const f = e.target, n = f.n.value.trim(), m = f.e.value.trim(), msg = $('.fmsg', f);
    if (!n) { msg.textContent = 'we would love your name'; return; } if (!/^\S+@\S+\.\S+$/.test(m)) { msg.textContent = 'that email looks unfinished'; return; }
    msg.textContent = 'sent! we reply within two days.'; const st = $('.stamp', f.parentElement); if (st) st.style.display = 'grid'; $('.send', f).disabled = true; });

  size(); setStatic(); fill(pL, 0);
  let lw = innerWidth, lh = innerHeight;
  addEventListener('resize', () => { if (Math.abs(innerWidth - lw) < 2 && Math.abs(innerHeight - lh) < 80) return; lw = innerWidth; lh = innerHeight; const was = single; cancelAnimationFrame(anim); size(); if (was !== single) pos = single ? pos * 2 : pos >> 1; pos = Math.min(pos, max); setStatic(); });
})();
