(() => {
  if (window.Lenis && !matchMedia('(prefers-reduced-motion: reduce)').matches) { const lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TOUCH = matchMedia('(hover: none)').matches, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- clock */
  const tick = () => { try { $('#clock').textContent = `${LZ.city} · ` + new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: LZ.tz }).format(new Date()); } catch { } };
  tick(); setInterval(tick, 15000);

  /* ---------- the name as a living particle field, seen through the glass */
  const field = $('#field'), fc = field.getContext('2d');
  let P = [], FW = 0, FH = 0, D = 1, mx = -1e4, my = -1e4, fieldOn = true;
  const lockVh = () => document.documentElement.style.setProperty('--vh', innerHeight + 'px');
  lockVh();
  const buildField = (keep) => {
    D = Math.min(devicePixelRatio, 1.5); FW = field.width = field.clientWidth * D; FH = field.height = field.clientHeight * D;
    const o = document.createElement('canvas'); o.width = FW; o.height = FH; const c = o.getContext('2d');
    let fs = FH * 1.02; c.font = `500 ${fs}px Geist, sans-serif`;
    const w = c.measureText(LZ.name).width; if (w > FW * .96) { fs *= FW * .96 / w; c.font = `500 ${fs}px Geist, sans-serif`; }
    c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = '#000'; c.letterSpacing = `${-fs * .06}px`;
    c.fillText(LZ.name, FW / 2, FH * .86);
    const d = c.getImageData(0, 0, FW, FH).data, step = Math.max(3, Math.round(FW / (innerWidth < 860 ? 190 : 280)));
    P = []; wake();
    for (let y = 0; y < FH; y += step) for (let x = 0; x < FW; x += step) if (d[(y * FW + x) * 4 + 3] > 128) { const jx = x + (Math.random() - .5) * step * .7, jy = y + (Math.random() - .5) * step * .7; P.push({ hx: jx, hy: jy, x: RM || keep ? jx : Math.random() * FW, y: RM || keep ? jy : Math.random() * FH * 1.6 - FH * .3, vx: 0, vy: 0, r: step * (.32 + Math.random() * .2) }); }
  };
  let still = 0;
  const fieldLoop = () => {
    if (fieldOn && still < 30) {
      fc.clearRect(0, 0, FW, FH);
      fc.fillStyle = getComputedStyle(document.body).getPropertyValue('--field').trim() || '#0E0E0E';
      const R = 140 * D, R2 = R * R; let energy = 0;
      for (const p of P) {
        const dx = p.x - mx, dy = p.y - my, q = dx * dx + dy * dy;
        if (q < R2) { const f = (1 - q / R2) * 2.6, l = Math.sqrt(q) || 1; p.vx += dx / l * f; p.vy += dy / l * f; }
        p.vx += (p.hx - p.x) * .06; p.vy += (p.hy - p.y) * .06; p.vx *= .82; p.vy *= .82; p.x += p.vx; p.y += p.vy;
        energy += Math.abs(p.vx) + Math.abs(p.vy);
        fc.beginPath(); fc.arc(p.x, p.y, p.r, 0, 6.283); fc.fill();
      }
      // once everything has settled, stop drawing so the glass above can rest too
      still = energy / (P.length || 1) < .02 ? still + 1 : 0;
    }
    requestAnimationFrame(fieldLoop);
  };
  const wake = () => { still = 0; };
  let pcx = -1e4, pcy = -1e4;
  const aim = () => { const r = field.getBoundingClientRect(); mx = (pcx - r.left) * D; my = (pcy - r.top) * D; };
  addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; pcx = e.clientX; pcy = e.clientY; aim(); const r = field.getBoundingClientRect(); if (e.clientY < r.bottom + 160) wake(); });
  addEventListener('scroll', () => { if (pcx > -1e3) aim(); }, { passive: true });
  document.addEventListener('pointerleave', () => { mx = my = -1e4; wake(); });
  new IntersectionObserver(es => es.forEach(e => fieldOn = e.isIntersecting)).observe(field);

  /* ---------- stack marquee (generic glyphs, no third-party logos) */
  const G = ['M4 12h16M12 4v16', 'M5 5h14v14H5z', 'M8 9l-4 3 4 3M16 9l4 3-4 3', 'M6 18c4-12 8-12 12 0', 'M12 3l8 5v8l-8 5-8-5V8z', 'M3 12c3-5 6-5 9 0s6 5 9 0', 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 4v4l3 2', 'M5 19l5-8 4 5 5-9'];
  const chips = LZ.stack.map((s, i) => `<span class="chip"><svg viewBox="0 0 24 24"><path d="${G[i % G.length]}"/></svg>${s}</span>`).join('');
  $('#marq').innerHTML = chips + chips;

  /* ---------- glass glare follows the pointer */
  const bento = $('#bento'), cards = $$('.card', bento);
  cards.forEach(c => c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--gx', e.clientX - r.left + 'px'); c.style.setProperty('--gy', e.clientY - r.top + 'px'); }));

  /* ---------- portrait: step through "seeds" from profile to facing you */
  const seed = $('#seed'), photo = $('#photo');
  const setSeed = v => { const k = v / 100; photo.style.setProperty('--o', k); photo.style.setProperty('--bl', (Math.sin(k * Math.PI) * 6).toFixed(2) + 'px'); $('#seedv').textContent = 'seed ' + String(412 + Math.round(k * 97)).padStart(4, '0'); };
  seed.addEventListener('input', () => setSeed(+seed.value));
  if (!RM) { let k = 0; const nudge = () => { k += 2; const v = Math.sin(k / 100 * Math.PI) * 60; seed.value = v; setSeed(v); if (k < 100) requestAnimationFrame(nudge); else { seed.value = 0; setSeed(0); } }; setTimeout(nudge, 1600); }

  /* ---------- drag cards to rearrange the bento (FLIP) */
  const area = c => getComputedStyle(c).gridArea.split(' / ')[0];
  const flip = (els, fn) => { const r0 = els.map(e => e.getBoundingClientRect()); fn(); els.forEach((e, i) => { const r1 = e.getBoundingClientRect(); const dx = r0[i].left - r1.left, dy = r0[i].top - r1.top, sx = r0[i].width / r1.width, sy = r0[i].height / r1.height; e.animate([{ transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})`, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], { duration: 650, easing: 'cubic-bezier(.2,.9,.2,1)' }); }); };
  let drag = null, moved = false;
  cards.forEach(c => c.addEventListener('pointerdown', e => { if ((TOUCH && innerWidth <= 860) || e.target.closest('input,textarea,form,.sugg,.out,.seed')) return; drag = { c, x: e.clientX, y: e.clientY }; moved = false; }));
  addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!moved && Math.hypot(dx, dy) < 8) return;
    if (!moved) { moved = true; drag.c.classList.add('lift'); }
    drag.c.style.transform = `translate(${dx}px,${dy}px) rotate(${dx * .02}deg)`;
    const over = cards.find(o => { if (o === drag.c) return false; const r = o.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; });
    cards.forEach(o => o.classList.toggle('target', o === over)); drag.over = over;
  });
  addEventListener('pointerup', () => {
    if (!drag) return; const { c, over } = drag; drag = null;
    c.classList.remove('lift'); cards.forEach(o => o.classList.remove('target'));
    if (!moved) { c.style.transform = ''; return; }
    if (over) { const a = area(c), b = area(over); c.style.transform = ''; flip([c, over], () => { c.style.gridArea = b; over.style.gridArea = a; }); }
    else { c.animate([{ transform: c.style.transform }, { transform: 'none' }], { duration: 400, easing: 'cubic-bezier(.2,.9,.2,1.2)' }); c.style.transform = ''; }
  });
  const shuffle = () => { const areas = cards.map(area); for (let i = areas.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[areas[i], areas[j]] = [areas[j], areas[i]]; } flip(cards, () => cards.forEach((c, i) => c.style.gridArea = areas[i])); };
  const resetLayout = () => flip(cards, () => cards.forEach(c => c.style.gridArea = ''));

  /* ---------- cards open into a panel that grows out of them */
  const panel = $('#panel'), pin = $('.pin', panel), pbody = $('#pbody');
  const TITLES = { about: 'About', work: 'Portfolio', contact: 'Contact', cv: 'Resume' };
  const render = k => {
    if (k === 'about') return `<p class="lead">${LZ.about.lead}</p>${LZ.about.body.map(p => `<p>${p}</p>`).join('')}<div class="facts">${LZ.about.facts.map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>`;
    if (k === 'work') return `<div class="wgrid">${LZ.work.map(w => `<article class="wt"><div class="th"><img src="${w.img}" alt="${w.t}, ${w.d}" loading="lazy"></div><h3>${w.t}<span>${w.y}</span></h3><p>${w.d}</p></article>`).join('')}</div><p class="credit">Photos via Unsplash: ${LZ.work.map(w => w.by).join(', ')}.</p>`;
    if (k === 'contact') return `<p class="lead">Working on something with AI in it? Tell me about it.</p><a class="mailto" href="mailto:${LZ.mail}">${LZ.mail}</a><form class="cf" id="cf" novalidate><input type="text" placeholder="Your name" aria-label="Your name"><input type="email" placeholder="Email" aria-label="Email"><textarea rows="4" placeholder="What are you building?" aria-label="Project"></textarea><button type="submit">Send</button><p class="msg" id="cmsg" aria-live="polite"></p></form>`;
    if (k === 'cv') return `<div class="cv">${LZ.cv.map(([y, r, d]) => `<div><small>${y}</small><span><b>${r}</b><p>${d}</p></span></div>`).join('')}</div>`;
    return '';
  };
  let from = null;
  const target = () => { const m = innerWidth <= 860 ? 10 : 24; return { left: m, top: m, width: innerWidth - m * 2, height: innerHeight - m * 2 }; };
  const setBox = r => Object.assign(pin.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  const open = (k, src) => {
    if (!TITLES[k]) return;
    from = src; const r = src.getBoundingClientRect();
    $('#ptitle').textContent = TITLES[k]; pbody.innerHTML = render(k); pbody.scrollTop = 0;
    setBox(r); pin.style.transition = 'none'; panel.classList.add('on'); panel.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => requestAnimationFrame(() => { pin.style.transition = 'left .6s cubic-bezier(.2,.9,.2,1),top .6s cubic-bezier(.2,.9,.2,1),width .6s cubic-bezier(.2,.9,.2,1),height .6s cubic-bezier(.2,.9,.2,1),opacity .2s'; setBox(target()); panel.classList.add('open'); }));
    const f = $('#cf'); if (f) f.addEventListener('submit', e => { e.preventDefault(); const [n, m] = $$('input', f).map(i => i.value.trim()); $('#cmsg').textContent = n && /^\S+@\S+\.\S+$/.test(m) ? `Thanks ${n}, I will reply within a day.` : 'Please add your name and a valid email.'; });
    setTimeout(() => $('#pclose').focus(), 400);
  };
  const close = () => { if (!panel.classList.contains('on')) return; panel.classList.remove('open'); if (from) setBox(from.getBoundingClientRect()); setTimeout(() => { panel.classList.remove('on'); panel.setAttribute('aria-hidden', 'true'); }, 560); };
  cards.forEach(c => c.addEventListener('click', () => { if (moved || !c.dataset.k) return; open(c.dataset.k, c); }));
  $('#pclose').onclick = close;
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  addEventListener('resize', () => { if (panel.classList.contains('open')) setBox(target()); });

  /* ---------- theme */
  const setTheme = dark => { document.body.classList.toggle('dark', dark); wake(); try { localStorage.setItem('lenz-theme', dark ? 'dark' : 'light'); } catch { } };
  try { if (localStorage.getItem('lenz-theme') === 'dark') setTheme(true); } catch { }
  $('#themeb').onclick = () => setTheme(!document.body.classList.contains('dark'));

  /* ---------- ask the portfolio: a tiny rule-based model that answers, then acts */
  const out = $('#out'), ask = $('#ask'), q = $('#q');
  const card = s => $(s, bento);
  const pingEl = el => { el.classList.remove('ping'); void el.offsetWidth; el.classList.add('ping'); };
  const INTENTS = [
    { re: /(work|portfolio|project|built|shipped|case)/i, say: 'Four things I shipped lately: Margin, Fieldnote, Studio Agent and Palette Lab. Opening the portfolio for you.', act: () => open('work', card('.c-work')) },
    { re: /(hire|contact|email|available|book|price|rate|freelance|hello|\bhi\b|around|spring|free|book)/i, say: 'Yes, I am taking two projects for spring 2027. Here is the fastest way to reach me.', act: () => open('contact', ask) },
    { re: /(about|who|bio|background|yourself)/i, say: 'Designer who ships code. Nine years at the place where interfaces meet models. Here is the longer version.', act: () => open('about', card('.c-about')) },
    { re: /(cv|resume|experience|career|history)/i, say: 'Independent since 2024, before that design lead on an assistant used by two million people. Full resume coming up.', act: () => open('cv', card('.c-cv')) },
    { re: /(dark|night|light|theme|mode)/i, say: 'Switching the lights. Tap the moon at the top any time.', act: () => setTheme(!document.body.classList.contains('dark')) },
    { re: /(shuffle|rearrange|layout|mess|chaos|surprise)/i, say: 'Rearranging the bento. Drag any card onto another to put things back your way.', act: shuffle },
    { re: /(reset|tidy|undo|original)/i, say: 'Back to the original layout.', act: resetLayout },
    { re: /(stack|tool|tech|language|code|python|typescript)/i, say: `Day to day: ${LZ.stack.slice(0, 6).join(', ')}. Highlighting the stack card.`, act: () => pingEl(card('.c-stack')) },
    { re: /(face|photo|portrait|look)/i, say: 'That is me, in two seeds. Drag the slider on the portrait.', act: () => { pingEl(photo); let k = 0; const go = () => { k += 3; seed.value = Math.min(100, k); setSeed(+seed.value); if (k < 100) requestAnimationFrame(go); }; go(); } }
  ];
  const SUGG = ['Show me your work', 'Are you available?', 'Shuffle the layout', 'Go dark', 'What is your stack?'];
  $('#sugg').innerHTML = SUGG.map(s => `<button type="button">${s}</button>`).join('');
  let busy = false;
  const stream = (text, cls, done) => {
    const p = document.createElement('p'); p.className = cls + ' caret'; out.append(p);
    const words = text.split(' '); let i = 0;
    const step = () => { p.textContent = words.slice(0, ++i).join(' '); out.scrollTop = out.scrollHeight; if (i < words.length) setTimeout(step, RM ? 0 : 38 + Math.random() * 40); else { p.classList.remove('caret'); done && done(); } };
    step();
  };
  const askIt = text => {
    text = text.trim(); if (!text || busy) return; busy = true;
    const me = document.createElement('p'); me.className = 'me'; me.textContent = text; out.replaceChildren(me); out.scrollTop = out.scrollHeight;
    const hit = INTENTS.find(x => x.re.test(text));
    setTimeout(() => stream(hit ? hit.say : 'I am a very small model, so I only know about Mira. Try asking about her work, the stack, or whether she is available.', 'ai', () => { busy = false; if (hit) setTimeout(hit.act, 350); }), 380);
  };
  $('#prompt').addEventListener('submit', e => { e.preventDefault(); askIt(q.value); q.value = ''; });
  $$('#sugg button').forEach(b => b.onclick = () => askIt(b.textContent));

  if (TOUCH) $('#tip').textContent = 'Tap a card to open it, or ask the portfolio';
  /* ---------- go */
  let lw = innerWidth;
  let lh = innerHeight;
  addEventListener('resize', () => { const wc = Math.abs(innerWidth - lw) >= 2, hc = !TOUCH && Math.abs(innerHeight - lh) > 120; if (!wc && !hc) return; lw = innerWidth; lh = innerHeight; lockVh(); if (wc) buildField(true); });
  document.fonts.ready.then(() => { buildField(); requestAnimationFrame(fieldLoop); });
})();
