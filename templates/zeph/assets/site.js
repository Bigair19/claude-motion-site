(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const root = document.documentElement;
  let lastW = innerWidth; const setVh = () => root.style.setProperty('--vh', innerHeight / 100 + 'px'); setVh();
  addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; setVh(); } });

  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -20 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* ---------- accent */
  const lum = h => { const n = parseInt(h.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; };
  /* ---------- canvas layers */
  const board = $('#board'), sel = $('#sel'), dims = $('#dims');
  const layers = $$('.ly', board), byId = Object.fromEntries(layers.map(l => [l.dataset.id, l]));
  const mode = () => innerWidth <= 900 ? 'm' : 'd';
  let M = mode(), pos = {}, cur = null, z = 10;
  const sized = { photo: 1, sticker: 1, intro: 1, shape: 1 };
  const apply = (id) => { const l = byId[id], p = pos[id]; l.style.left = p[0] + '%'; l.style.top = p[1] + '%'; if (sized[id]) l.style.width = p[2] + '%'; l.style.transform = `rotate(${p[3]}deg)`; };
  const reset = (anim) => { M = mode(); pos = JSON.parse(JSON.stringify(ZP.layout[M])); layers.forEach(l => { l.classList.toggle('anim', !!anim); apply(l.dataset.id); }); if (anim) setTimeout(() => { layers.forEach(l => l.classList.remove('anim')); place(); }, 750); place(); };
  const icon = id => ({ first: 'T', last: 'T', intro: 'T', photo: '▢', sticker: '○', shape: '◇' })[id];
  $('#layerList').innerHTML = layers.slice().reverse().map(l => `<li><button type="button" data-id="${l.dataset.id}"><i>${icon(l.dataset.id)}</i>${l.dataset.name}</button></li>`).join('');
  const place = () => {
    if (!cur) { sel.classList.remove('on'); return; }
    const l = byId[cur]; sel.style.left = l.offsetLeft + 'px'; sel.style.top = l.offsetTop + 'px'; sel.style.width = l.offsetWidth + 'px'; sel.style.height = l.offsetHeight + 'px';
    sel.style.transform = `rotate(${pos[cur][3]}deg)`; sel.classList.add('on');
    const k = 1440 / board.clientWidth; dims.textContent = `${Math.round(l.offsetWidth * k)} × ${Math.round(l.offsetHeight * k)}`;
  };
  const select = id => { cur = id; layers.forEach(l => { l.classList.toggle('mine', l.dataset.id === id); }); if (id) byId[id].style.zIndex = ++z; $$('#layerList button').forEach(b => b.classList.toggle('on', b.dataset.id === id)); place(); };
  $('#layerList').addEventListener('click', e => { const b = e.target.closest('button'); if (b) select(b.dataset.id); });
  let drag = null;
  board.addEventListener('pointerdown', e => {
    const l = e.target.closest('.ly'); if (!l) { if (!e.target.closest('.sel')) { endEdit(); select(null); } return; }
    if (l.querySelector('[contenteditable=true]')) return;
    const id = l.dataset.id;
    if (!FINE && cur !== id) { select(id); return; }
    select(id); drag = { id, x: e.clientX, y: e.clientY, p0: pos[id].slice(), moved: false }; l.classList.add('drag'); l.setPointerCapture(e.pointerId); $('#hint').style.opacity = 0; peers.forEach(P => { if (P.target === id) P.g.classList.remove('on'); });
  });
  board.addEventListener('pointermove', e => {
    if (!drag) return; const dx = (e.clientX - drag.x) / board.clientWidth * 100, dy = (e.clientY - drag.y) / board.clientHeight * 100;
    if (Math.abs(dx) + Math.abs(dy) > .4) drag.moved = true;
    const p = pos[drag.id]; p[0] = Math.max(-10, Math.min(95, drag.p0[0] + dx)); p[1] = Math.max(-5, Math.min(92, drag.p0[1] + dy)); apply(drag.id); place();
  });
  let suppress = false;
  const up = () => { if (!drag) return; suppress = drag.moved; byId[drag.id].classList.remove('drag'); drag = null; };
  board.addEventListener('pointerup', up); board.addEventListener('pointercancel', up);
  board.addEventListener('click', e => { if (suppress && e.target.closest('.shape')) { e.preventDefault(); e.stopPropagation(); } suppress = false; }, true);
  /* text editing */
  const textOf = id => byId[id] && byId[id].querySelector('h1,p');
  const edit = id => { const t = textOf(id); if (!t || !['first', 'last', 'intro'].includes(id)) return; select(id); t.contentEditable = 'true'; t.focus(); const r = document.createRange(); r.selectNodeContents(t); const s = getSelection(); s.removeAllRanges(); s.addRange(r); $('#editBtn').setAttribute('aria-pressed', 'true'); };
  const endEdit = () => { $$('[contenteditable=true]', board).forEach(t => { t.contentEditable = 'false'; if (!t.textContent.trim()) t.textContent = 'Type here'; }); $('#editBtn').setAttribute('aria-pressed', 'false'); place(); };
  board.addEventListener('dblclick', e => { const l = e.target.closest('.ly'); if (l) edit(l.dataset.id); });
  board.addEventListener('input', place);
  board.addEventListener('keydown', e => { if (e.target.isContentEditable && (e.key === 'Enter' || e.key === 'Escape')) { e.preventDefault(); e.target.blur(); endEdit(); } });
  board.addEventListener('focusout', e => { if (e.target.isContentEditable) endEdit(); });
  $('#editBtn').addEventListener('click', () => edit(cur && ['first', 'last', 'intro'].includes(cur) ? cur : 'first'));
  addEventListener('keydown', e => {
    if (e.target.isContentEditable || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (cur && e.key.startsWith('Arrow')) { const r = hero.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; e.preventDefault(); const s = e.shiftKey ? 2 : .5; const p = pos[cur]; if (e.key === 'ArrowLeft') p[0] -= s; if (e.key === 'ArrowRight') p[0] += s; if (e.key === 'ArrowUp') p[1] -= s; if (e.key === 'ArrowDown') p[1] += s; apply(cur); place(); }
  });
  $('#reset').addEventListener('click', () => { select(null); reset(true); });
  const hero = $('#hero');
  const zoomUp = () => $('#zoom').textContent = Math.round(board.clientWidth / 1440 * 100) + '%';
  reset(false); zoomUp();
  if (!FINE) $('#hint').textContent = 'Tap a layer, then drag it. Double-tap text to edit.';
  let rw = innerWidth; addEventListener('resize', () => { zoomUp(); if (mode() !== M) reset(false); else place(); rw = innerWidth; });

  /* ---------- multiplayer cursors */
  const CUR = c => `<svg viewBox="0 0 24 24"><path d="M4 2l16 9-7 1.8L9.5 20z" fill="${c}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  const mkPeer = (host, p) => { const el = document.createElement('div'); el.className = 'peer'; el.innerHTML = `${CUR(p.c)}<span class="pn" style="background:${p.c}">${p.n}</span><span class="say"></span>`; host.appendChild(el); return el; };
  const peers = ZP.peers.map((p, i) => { const g = document.createElement('div'); g.className = 'ghost'; g.style.borderColor = p.c; board.appendChild(g);
    return { p, el: mkPeer($('#peers'), p), g, x: board.clientWidth * (.3 + i * .4), y: board.clientHeight * (.5 + i * .2), tx: 0, ty: 0, t: 0, state: 'move', wait: 0, s: i, target: null, ord: i ? ['intro', 'photo', 'shape', 'first'] : ['last', 'sticker', 'first', 'photo'], k: 0 }; });
  const pick = P => { const id = P.ord[P.k++ % P.ord.length], l = byId[id]; P.target = id; P.tx = l.offsetLeft + l.offsetWidth * (.3 + Math.random() * .5); P.ty = l.offsetTop + l.offsetHeight * (.35 + Math.random() * .4); P.sx = P.x; P.sy = P.y; P.t = 0; P.cx = (P.sx + P.tx) / 2 + (Math.random() - .5) * 220; P.cy = (P.sy + P.ty) / 2 - 80 - Math.random() * 80; P.state = 'move'; };
  let heroOn = true; new IntersectionObserver(es => es.forEach(e => heroOn = e.isIntersecting)).observe(hero);
  peers.forEach((P, i) => { pick(P); P.wait = i * 1.2; P.state = 'wait'; });
  let last = performance.now();
  const loop = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (heroOn && !RM) peers.forEach(P => {
      if (P.state === 'wait') { P.wait -= dt; if (P.wait <= 0) { P.g.classList.remove('on'); $('.say', P.el).classList.remove('on'); pick(P); } }
      else { P.t = Math.min(1, P.t + dt / 1.6); const u = P.t < .5 ? 4 * P.t ** 3 : 1 - (-2 * P.t + 2) ** 3 / 2, a = 1 - u;
        P.x = a * a * P.sx + 2 * a * u * P.cx + u * u * P.tx; P.y = a * a * P.sy + 2 * a * u * P.cy + u * u * P.ty;
        if (P.t >= 1) { const l = byId[P.target]; Object.assign(P.g.style, { left: l.offsetLeft - 4 + 'px', top: l.offsetTop - 4 + 'px', width: l.offsetWidth + 8 + 'px', height: l.offsetHeight + 8 + 'px', transform: `rotate(${pos[P.target][3]}deg)` }); P.g.classList.add('on');
          if (Math.random() < .6) { const s = $('.say', P.el); s.textContent = P.p.say[P.s++ % P.p.say.length]; s.classList.add('on'); }
          P.state = 'wait'; P.wait = 2.2 + Math.random() * 1.4; } }
      P.el.classList.toggle('flip', P.x > board.clientWidth - 170);
      P.el.style.transform = `translate3d(${P.x}px,${P.y}px,0)`;
    });
    fl.forEach(F => { if (!footOn || RM) return; F.t += dt * F.sp; F.x = F.ox + Math.sin(F.t) * F.ax; F.y = F.oy + Math.sin(F.t * 1.7 + F.ph) * F.ay; F.el.style.transform = `translate3d(${F.x}px,${F.y}px,0)`; });
    requestAnimationFrame(loop);
  };
  /* footer cursors */
  const foot = $('#foot'), fl = []; let footOn = false; new IntersectionObserver(es => es.forEach(e => footOn = e.isIntersecting)).observe(foot);
  const addFoot = (p, i) => { const w = foot.clientWidth, h = foot.clientHeight; fl.push({ el: mkPeer($('#fpeers'), p), ox: w * (.15 + ((i * .37) % .7)), oy: h * (.25 + ((i * .23) % .4)), ax: 60 + i * 20, ay: 30 + i * 6, sp: .5 + i * .07, ph: i, t: i * 2 }); };
  ZP.peers.forEach(addFoot);
  requestAnimationFrame(loop);

  /* ---------- project deck */
  $('#deck').innerHTML = ZP.projects.map((p, i) => `<article class="card" style="--i:${i}"><div class="im"><span class="fl mono">Frame · ${p.t}</span><img src="img/${p.img}.webp" alt="${p.t}, ${p.k.toLowerCase()} by Zeph Moreau" loading="lazy" width="1500" height="1486"><span class="cm mono">● ${3 + i * 2} comments</span></div><div class="inf"><div class="top mono"><span>${String(i + 1).padStart(2, '0')} / ${String(ZP.projects.length).padStart(2, '0')}</span><span>${p.k} · ${p.y}</span></div><h3>${p.t}</h3><p>${p.d}</p><div class="met">${p.m.map(m => `<div><b>${m[1]}</b><span>${m[0]}</span></div>`).join('')}</div></div><span class="shade"></span></article>`).join('');
  const cards = $$('#deck .card');
  const deckFx = () => { cards.forEach((c, i) => { const n = cards[i + 1]; if (!n) return; const cr = c.getBoundingClientRect(), nr = n.getBoundingClientRect(); const p = Math.max(0, Math.min(1, (cr.bottom - nr.top) / cr.height)); c.style.transform = `scale(${1 - p * .06})`; $('.shade', c).style.opacity = p * .3; }); };

  /* ---------- services */
  $('#ctabs').innerHTML = ZP.services.map((s, i) => `<button type="button" role="tab" aria-selected="${i === 0}">${s.n}</button>`).join('');
  const svc = i => { const s = ZP.services[i]; $$('#ctabs button').forEach((b, k) => b.setAttribute('aria-selected', k === i)); $('#cpanel').innerHTML = `<p class="mono tag">Component / ${s.n} · ${s.v.length} variants</p><h3>${s.n} design</h3><p>${s.d}</p><div class="auto">${s.v.map((v, k) => `<span style="--k:${k}">${v}</span>`).join('')}</div><div class="cmeta"><div><b>${s.w}</b><span class="mono">Timeline</span></div><div><b>${s.p}</b><span class="mono">Budget</span></div></div>`; };
  $('#ctabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) svc($$('#ctabs button').indexOf(b)); }); svc(0);

  /* ---------- version history */
  $('#vlist').innerHTML = ZP.versions.map((v, i) => `<li data-i="${i}"><b>${v[0]}</b><strong>${v[1]}</strong><span>${v[2]}</span></li>`).join('');
  const vr = $('#vr'); const ver = i => { vr.value = i; $('#vframe').dataset.s = i; $('#vnum').textContent = ZP.versions[i][0]; $$('#vlist li').forEach((l, k) => l.classList.toggle('on', k <= i)); };
  vr.addEventListener('input', () => { stopAuto(); ver(+vr.value); }); $('#vlist').addEventListener('click', e => { const l = e.target.closest('li'); if (l) { stopAuto(); ver(+l.dataset.i); } });
  ver(0); let auto = null; const stopAuto = () => clearInterval(auto);
  new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect(); let k = 0; auto = setInterval(() => { ver(++k); if (k >= 4) stopAuto(); }, 900); }), { threshold: .45 }).observe($('#vframe'));

  /* ---------- stats */
  $('#stats').innerHTML = ZP.stats.map(s => `<div><b data-n="${s[0]}" data-s="${s[1]}">0</b><span>${s[2]}</span></div>`).join('');
  new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect(); $$('#stats b').forEach(b => { const N = +b.dataset.n, t0 = performance.now(); const tk = t => { const k = RM ? 1 : Math.min(1, (t - t0) / 1400); b.textContent = Math.round(N * (1 - (1 - k) ** 3)) + (k === 1 ? b.dataset.s : ''); if (k < 1) requestAnimationFrame(tk); }; requestAnimationFrame(tk); }); }), { threshold: .4 }).observe($('#stats'));

  /* ---------- comment threads */
  const cols = ['#FF4FA0', '#18B67A', '#F59E0B'];
  $('#threads').innerHTML = ZP.threads.map((t, i) => `<article class="th"><div class="hd"><span class="av" style="--c:${cols[i]}">${t.a}</span><div><strong>${t.n}</strong><span>${t.r}</span></div></div><q>${t.q}</q><div class="rep"><span class="av">ZM</span><span>${t.re}</span></div><button type="button" class="res" aria-pressed="false">Resolve</button></article>`).join('');
  $('#threads').addEventListener('click', e => { const b = e.target.closest('.res'); if (!b) return; const th = b.closest('.th'), on = th.classList.toggle('done'); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Resolved' : 'Resolve'; });

  /* ---------- invite: you join the file */
  $('#iform').addEventListener('submit', e => { e.preventDefault(); const f = e.target, m = $('#imsg'); const n = f.n.value.trim();
    if (!n) return m.textContent = 'Add your name so I know who joined.'; if (!/^\S+@\S+\.\S+$/.test(f.e.value)) return m.textContent = 'That email looks unfinished.';
    addFoot({ n: `${n.slice(0, 18)} · ${f.r.value}`, c: getComputedStyle(root).getPropertyValue('--ac').trim() || '#6B4EFF' }, fl.length);
    $('#liveN').textContent = 3 + fl.length - 2; m.textContent = `Invite sent. Scroll down, ${n.split(' ')[0]}, you are in the file now.`; f.reset(); });

  /* ---------- scroll */
  const nav = $('#nav');
  $('#menu').addEventListener('click', () => { const o = $('#navl').classList.toggle('open'); $('#menu').setAttribute('aria-expanded', o); });
  $$('#navl a').forEach(a => a.addEventListener('click', () => { $('#navl').classList.remove('open'); $('#menu').setAttribute('aria-expanded', false); }));
  const onScroll = () => { deckFx(); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();
