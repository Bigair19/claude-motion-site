(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* smooth scroll: mouse wheel only, phones keep native momentum */
  const lenis = new Lenis({ lerp: .1, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -10 }); } }));

  const nav = $('#nav'), mb = $('#mb');
  mb.onclick = e => { e.stopPropagation(); const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); };
  $$('.links a', nav).forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  addEventListener('click', e => { if (!nav.contains(e.target)) nav.classList.remove('open'); });
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const C = Object.fromEntries(PU.crew.map(c => [c.key, c]));

  /* ---------- hero: a crew you can pick up and toss */
  const scene = $('#scene'), bodiesEl = $('#bodies'), hbub = $('#hbub'), hhint = $('#hhint'), resetB = $('#reset');
  const LINES = { grab: ['Whee!', 'Careful, I’m knitted!', 'Where are we going?', 'Put me on a task!'], drop: ['Back to work.', 'That was fun.', 'Again?', 'Ready when you are.'] };
  const bodies = PU.crew.map((c, i) => {
    const [px, py, pw] = PU.scene[c.key];
    const el = document.createElement('img'); el.className = 'body'; el.src = `img/${c.key}-cut.webp`; el.width = c.w; el.height = c.h; el.alt = `${c.name}, ${c.role}`; el.draggable = false;
    bodiesEl.appendChild(el);
    return { c, el, px, py, pw, x: 0, y: 0, w: 0, h: 0, vx: 0, vy: 0, rot: 0, vr: 0, sq: 0, held: false, home: 0, floor: 0, i };
  });
  let SW = 0, SH = 0, moved = false, heroOn = true;
  const layout = () => { SW = scene.clientWidth; SH = scene.clientHeight; bodies.forEach(b => { b.w = SW * b.pw / 100; b.h = b.w * b.c.h / b.c.w; b.el.style.width = b.w + 'px'; b.floor = SH * b.py / 100; b.home = SW * b.px / 100; if (!moved) { b.x = b.home; b.y = b.floor; } else { b.y = Math.min(b.y, b.floor); } }); };
  layout(); addEventListener('resize', layout);
  new IntersectionObserver(es => heroOn = es[0].isIntersecting).observe(scene);
  let bubT = 0, bubFor = null;
  const say = (b, text, ms = 1600) => { bubFor = b; hbub.innerHTML = `<b>${b.c.name} · ${b.c.role}</b>${text}`; hbub.classList.add('on'); clearTimeout(bubT); if (ms) bubT = setTimeout(() => { hbub.classList.remove('on'); bubFor = null; }, ms); };
  bodies.forEach(b => {
    let ox = 0, oy = 0, lx = 0, ly = 0, lt = 0;
    b.el.addEventListener('pointerenter', () => { if (!b.held) say(b, b.c.hi, 0); });
    b.el.addEventListener('pointerleave', () => { if (!b.held && bubFor === b) { hbub.classList.remove('on'); bubFor = null; } });
    b.el.addEventListener('pointerdown', e => {
      e.preventDefault(); b.el.setPointerCapture(e.pointerId); b.held = true; b.el.classList.add('held');
      const r = scene.getBoundingClientRect(); ox = b.x - (e.clientX - r.left); oy = b.y - (e.clientY - r.top); lx = e.clientX; ly = e.clientY; lt = performance.now();
      b.vx = b.vy = 0; moved = true; hhint.classList.add('gone'); resetB.classList.add('on');
      say(b, LINES.grab[(Math.random() * LINES.grab.length) | 0], 0);
    });
    b.el.addEventListener('pointermove', e => {
      if (!b.held) return;
      const r = scene.getBoundingClientRect(), now = performance.now(), dt = Math.max(8, now - lt) / 1000;
      b.vx = b.vx * .5 + (e.clientX - lx) / dt * .5; b.vy = b.vy * .5 + (e.clientY - ly) / dt * .5;
      lx = e.clientX; ly = e.clientY; lt = now;
      b.x = clamp(e.clientX - r.left + ox, b.w / 2, SW - b.w / 2); b.y = clamp(e.clientY - r.top + oy, b.h * .6, b.floor);
    });
    const up = () => { if (!b.held) return; b.held = false; b.el.classList.remove('held'); b.vx = clamp(b.vx, -2400, 2400); b.vy = clamp(b.vy, -2400, 1600); say(b, LINES.drop[(Math.random() * LINES.drop.length) | 0], 1400); };
    b.el.addEventListener('pointerup', up); b.el.addEventListener('pointercancel', up);
  });
  resetB.onclick = () => { bodies.forEach((b, i) => { b.vx = (b.home - b.x) * 3.2; b.vy = -900 - i * 60; b.y = Math.min(b.y, b.floor - 2); }); resetB.classList.remove('on'); setTimeout(() => moved = false, 1400); };
  let plt = performance.now();
  const physics = now => {
    const dt = Math.min(.033, (now - plt) / 1000); plt = now;
    if (heroOn) {
      for (const b of bodies) {
        if (!b.held) {
          b.vy += 2600 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
          if (b.y >= b.floor) { if (b.vy > 260) b.sq = Math.min(.22, b.vy / 5000); b.y = b.floor; b.vy = b.vy > 260 ? -b.vy * .32 : 0; b.vx *= .86; }
          if (b.x < b.w / 2) { b.x = b.w / 2; b.vx = Math.abs(b.vx) * .5; } if (b.x > SW - b.w / 2) { b.x = SW - b.w / 2; b.vx = -Math.abs(b.vx) * .5; }
          if (!moved) { b.vx += (b.home - b.x) * 6 * dt; b.vx *= .92; }
        }
        const target = b.held ? clamp(b.vx * .012, -24, 24) : clamp(b.vx * .01, -18, 18);
        b.vr += ((target - b.rot) * 90 - b.vr * 12) * dt; b.rot += b.vr * dt;
        b.sq *= Math.pow(.02, dt);
      }
      for (let i = 0; i < bodies.length; i++) for (let k = i + 1; k < bodies.length; k++) {
        const a = bodies[i], c = bodies[k]; if (a.held || c.held) continue;
        const min = (a.w + c.w) / 2 * .78, dx = c.x - a.x, vy = Math.abs((a.y - a.h / 2) - (c.y - c.h / 2));
        if (Math.abs(dx) < min && vy < (a.h + c.h) / 2 * .8) { const push = (min - Math.abs(dx)) / 2 * Math.sign(dx || 1); a.x -= push; c.x += push; const av = a.vx; a.vx = c.vx * .6; c.vx = av * .6; }
      }
      for (const b of bodies) {
        const breathe = !b.held && b.y >= b.floor - .5 ? Math.sin(now / 700 + b.i * 1.3) * .012 : 0;
        const sy = 1 - b.sq + breathe, sx = 1 + b.sq * .6 - breathe * .5;
        b.el.style.transform = `translate3d(${(b.x - b.w / 2).toFixed(1)}px,${(b.y - b.h).toFixed(1)}px,0) rotate(${b.rot.toFixed(2)}deg) scale(${sx.toFixed(3)},${sy.toFixed(3)})`;
      }
      if (bubFor) { hbub.style.transform = `translate3d(${(bubFor.x - 20).toFixed(1)}px,${(bubFor.y - bubFor.h - hbub.offsetHeight - 6).toFixed(1)}px,0)`; }
    }
    requestAnimationFrame(physics);
  };
  requestAnimationFrame(physics);

  /* ---------- hand out the work */
  const tasksEl = $('#tasks'), agentsEl = $('#agents'), tlist = $('#tlist'), ghost = $('#ghost');
  tasksEl.innerHTML = PU.tasks.map((t, i) => `<div class="task" data-i="${i}">${t.t}</div>`).join('');
  agentsEl.innerHTML = PU.crew.map(c => `<div class="agent" data-k="${c.key}"><span class="say"></span><svg class="ring" viewBox="0 0 30 30"><circle class="rb" cx="15" cy="15" r="13"/><circle class="rf" cx="15" cy="15" r="13"/></svg><div class="af"><img src="img/${c.key}-cut.webp" width="${c.w}" height="${c.h}" alt="" loading="lazy"></div><b>${c.name}</b><small>${c.role}</small></div>`).join('');
  const agentEl = k => $(`.agent[data-k="${k}"]`, agentsEl);
  let doneN = 0, t0 = 0, sel = null;
  const speak = (k, text, ms = 1800) => { const s2 = $('.say', agentEl(k)); s2.textContent = text; s2.classList.add('on'); setTimeout(() => s2.classList.remove('on'), ms); };
  const work = (i, k) => {
    const T = PU.tasks[i], a = agentEl(k);
    a.classList.remove('busy', 'hop'); void a.offsetWidth; a.classList.add('hop', 'busy'); speak(k, 'On it!', 1400);
    setTimeout(() => {
      a.classList.remove('busy'); const rf = $('.rf', a); rf.style.transition = 'none'; rf.style.strokeDashoffset = 82; void rf.offsetWidth; rf.style.transition = '';
      if (!doneN) tlist.innerHTML = '';
      doneN++; tlist.insertAdjacentHTML('beforeend', `<div class="done"><img src="img/${k}-cut.webp" alt="">${T.out}<i>by ${C[k].name}</i></div>`);
      $('#tcount').textContent = `${doneN} of ${PU.tasks.length} done`;
      if (doneN === PU.tasks.length) { const s3 = ((performance.now() - t0) / 1000).toFixed(1); tlist.insertAdjacentHTML('beforeend', `<div class="alldone">All five done in ${s3}s. That is the whole launch, handed back.</div>`); }
    }, 1900);
  };
  const assign = (i, k) => {
    if (!t0) t0 = performance.now();
    const T = PU.tasks[i]; $(`.task[data-i="${i}"]`, tasksEl).classList.add('used');
    if (T.k === k) { work(i, k); return; }
    speak(k, 'Hmm, not my thing…', 1300);
    setTimeout(() => { speak('marlo', `That one is for ${C[T.k].name}. Passing it over.`, 2000); }, 500);
    setTimeout(() => work(i, T.k), 1300);
  };
  let drag = null;
  $$('.task', tasksEl).forEach(tk => {
    tk.addEventListener('pointerdown', e => {
      if (tk.classList.contains('used')) return;
      e.preventDefault(); tk.setPointerCapture(e.pointerId);
      drag = { tk, i: +tk.dataset.i, sx: e.clientX, sy: e.clientY, moved: false };
    });
    tk.addEventListener('pointermove', e => {
      if (!drag || drag.tk !== tk) return;
      if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) { drag.moved = true; ghost.textContent = tk.textContent; ghost.classList.add('on'); tk.classList.add('dragging'); }
      if (!drag.moved) return;
      ghost.style.transform = `translate3d(${e.clientX - 40}px,${e.clientY - 24}px,0) rotate(-3deg)`;
      $$('.agent', agentsEl).forEach(a => { const r = a.getBoundingClientRect(); a.classList.toggle('over', e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom); });
    });
    const end = e => {
      if (!drag || drag.tk !== tk) return;
      const over = $('.agent.over', agentsEl); $$('.agent', agentsEl).forEach(a => a.classList.remove('over'));
      ghost.classList.remove('on'); tk.classList.remove('dragging');
      if (drag.moved && over) assign(drag.i, over.dataset.k);
      else if (!drag.moved) { $$('.task', tasksEl).forEach(x => x.classList.toggle('sel', x === tk && !tk.classList.contains('sel'))); sel = tk.classList.contains('sel') ? drag.i : null; $$('.agent', agentsEl).forEach(a => a.classList.toggle('pick', sel !== null)); }
      drag = null;
    };
    tk.addEventListener('pointerup', end); tk.addEventListener('pointercancel', end);
  });
  $$('.agent', agentsEl).forEach(a => a.addEventListener('click', () => { if (sel === null) return; const i = sel; sel = null; $$('.task', tasksEl).forEach(x => x.classList.remove('sel')); $$('.agent', agentsEl).forEach(x => x.classList.remove('pick')); assign(i, a.dataset.k); }));
  $('#treset').onclick = () => { doneN = 0; t0 = 0; $$('.task', tasksEl).forEach(x => x.classList.remove('used', 'sel')); tlist.innerHTML = '<p class="tempty">Finished work lands here.</p>'; $('#tcount').textContent = `0 of ${PU.tasks.length} done`; };

  /* ---------- apps: yarn threads from the ball to every app */
  const appsSec = $('#apps'), threads = $('#threads'), yarn = $('.yarn'), tiles = $$('.tile');
  const NS = 'http://www.w3.org/2000/svg';
  const paths = tiles.map(t => { const p = document.createElementNS(NS, 'path'); p.style.setProperty('--tc', t.dataset.c); threads.appendChild(p); t.style.setProperty('--tc', t.dataset.c); return p; });
  let appsOn = false, hoverTile = -1; const sag = tiles.map(() => 0);
  new IntersectionObserver(es => appsOn = es[0].isIntersecting).observe(appsSec);
  tiles.forEach((t, i) => { t.addEventListener('pointerenter', () => { hoverTile = i; t.classList.add('on'); paths[i].classList.add('on'); }); t.addEventListener('pointerleave', () => { hoverTile = -1; t.classList.remove('on'); paths[i].classList.remove('on'); }); });
  const drawThreads = now => {
    if (appsOn && innerWidth > 1000) {
      const R = appsSec.getBoundingClientRect(), Y = yarn.getBoundingClientRect();
      threads.setAttribute('viewBox', `0 0 ${R.width} ${R.height}`);
      const cx = Y.left - R.left + Y.width / 2, cy = Y.top - R.top + Y.height * .55;
      tiles.forEach((t, i) => {
        const T = t.getBoundingClientRect(), tx = T.left - R.left + T.width / 2, ty = T.top - R.top + T.height / 2;
        const target = hoverTile === i ? 0 : 70 + Math.sin(now / 900 + i) * 14; sag[i] += (target - sag[i]) * .12;
        const mx = (cx + tx) / 2, my = (cy + ty) / 2 + sag[i];
        paths[i].setAttribute('d', `M${cx.toFixed(1)} ${cy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`);
      });
    }
    requestAnimationFrame(drawThreads);
  };
  requestAnimationFrame(drawThreads);

  /* ---------- stitched scroll progress */
  const stitch = $('#stitch');
  const prog = () => { const h = document.documentElement.scrollHeight - innerHeight; stitch.style.transform = `scaleX(${(scrollY / h).toFixed(4)})`; };
  addEventListener('scroll', prog, { passive: true }); prog();

  /* use cases: panels stacked in one cell, so switching never changes the page height */
  const ctabs = $('#ctabs'), cstack = $('#cstack');
  cstack.innerHTML = PU.cases.map(c => `<div class="cpanel" role="tabpanel">
    <div class="cpr"><p class="cq">What should your crew help with?</p><p class="ct">${c.prompt}</p><div class="chips">${c.files.map(f => `<span>${f}</span>`).join('')}${c.apps.map(a => `<span class="app">${a}</span>`).join('')}</div></div>
    <div class="cpg"><div class="chd"><b>${c.title}</b><span>${c.time}</span></div><ol>${c.steps.map((s, i) => `<li style="--i:${i}">${s}</li>`).join('')}</ol><div class="cout">${c.out}<em>in ${c.where}</em></div></div>
  </div>`).join('');
  const panels = $$('.cpanel', cstack); let ci = 0, ct;
  const showCase = i => { ci = i; $$('button', ctabs).forEach((b, j) => b.classList.toggle('on', i === j)); panels.forEach((p, j) => p.classList.toggle('on', i === j)); clearTimeout(ct); ct = setTimeout(() => showCase((ci + 1) % panels.length), 7000); };
  PU.cases.forEach((c, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = c.tab; b.onclick = () => showCase(i); ctabs.appendChild(b); });

  /* crew row */
  $('#row').innerHTML = PU.crew.map(c => `<div class="ch rv" tabindex="0"><div class="fig"><img src="img/${c.key}-cut.webp" width="${c.w}" height="${c.h}" alt="${c.name}, the ${c.role.toLowerCase()} agent" loading="lazy"></div><div class="nm"><b>${c.name}</b><span>${c.role}</span></div><p class="give">${c.give}</p></div>`).join('');
  $$('.ch').forEach(ch => ch.addEventListener('click', () => { const on = ch.classList.contains('on'); $$('.ch').forEach(x => x.classList.remove('on')); if (!on) ch.classList.add('on'); }));

  /* voices */
  $('#vgrid').innerHTML = PU.voices.map(v => `<figure class="vc rv"><div class="who"><i><img src="img/${v.c}-cut.webp" width="${C[v.c].w}" height="${C[v.c].h}" alt="" loading="lazy"></i><div><b>${v.who[0]}</b><small>${v.who[1]}</small></div></div><blockquote>“${v.q}”</blockquote><div class="ba"><div><span>Before</span>${v.b}</div><div><span>Now</span>${v.n}</div></div></figure>`).join('');

  /* pricing */
  $('#plans').innerHTML = PU.plans.map(p => `<div class="plan${p.dark ? ' dark' : ''}"><span class="pn">${p.name}</span><span class="pp">${p.price}<small>${p.note}</small></span><span class="pt">${p.tag}</span><ul>${p.feats.map(f => `<li>${f}</li>`).join('')}</ul><a href="#pricing">${p.cta}</a></div>`).join('');
  const cell = v => v === true ? '<span class="yes">✓</span>' : v === false ? '<span class="no">×</span>' : v;
  $('#compare').innerHTML = `<div class="cr"><div>Compare</div><div>Plus</div><div>Business</div></div>` + PU.compare.map(r => `<div class="cr"><div>${r[0]}</div><div>${cell(r[1])}</div><div>${cell(r[2])}</div></div>`).join('');

  /* faq */
  $('#qa').innerHTML = PU.faq.map(([q, a]) => `<div class="qi rv"><button type="button">${q}<i></i></button><div class="ans"><div><p>${a}</p></div></div></div>`).join('');
  $$('.qi').forEach(q => $('button', q).onclick = () => { const o = q.classList.contains('open'); $$('.qi').forEach(x => x.classList.remove('open')); if (!o) q.classList.add('open'); });
  $('.qi').classList.add('open');

  /* reveal once, then let go */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach((el, i) => { el.style.transitionDelay = (el.parentElement.querySelectorAll(':scope > .rv').length > 1 ? [...el.parentElement.children].indexOf(el) % 6 * .07 : 0) + 's'; io.observe(el); });

  /* start the use-case cycle when the section is first seen */
  const cio = new IntersectionObserver(es => { if (es[0].isIntersecting) { showCase(0); cio.disconnect(); } }, { threshold: .3 });
  cio.observe(cstack);
})();
