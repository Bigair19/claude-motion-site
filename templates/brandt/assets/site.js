(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* ---------- cut-out letter maker */
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const FACES = [{ ff: "'Anton'", k: 1 }, { ff: "'Shrikhand'", k: .86 }, { ff: "'PlayfairI'", fi: 'italic', k: 1.04 }, { ff: "'Cabinet'", fw: 900, k: .92 }, { ff: "'Elite'", k: .9 }, { ff: "'Marker'", k: .84 }, { ff: "'JBMono'", k: .86 }];
  const PAPERS = [['#FFFFFF', '#141414'], ['#F4EFE2', '#141414'], ['#141414', '#FFFFFF'], ['#FFD000', '#141414'], ['#FF48B0', '#FFFFFF'], ['#FFFEFA', '#2B3BE0'], ['#C8B79A', '#141414'], ['#E9E4D8', '#D3261F'], ['#2B3BE0', '#FFFFFF']];
  const style = (el, r, o = {}) => {
    const f = FACES[r() * FACES.length | 0], pool = o.noBlue ? PAPERS.slice(0, 8) : PAPERS, p = pool[r() * pool.length | 0];
    const j = () => (r() * 7).toFixed(1);
    const cp = `polygon(${j()}% ${j()}%, ${(100 - r() * 7).toFixed(1)}% ${j()}%, ${(100 - r() * 5).toFixed(1)}% ${(45 + r() * 10).toFixed(1)}%, ${(100 - r() * 7).toFixed(1)}% ${(100 - r() * 7).toFixed(1)}%, ${j()}% ${(100 - r() * 7).toFixed(1)}%, ${(r() * 5).toFixed(1)}% ${(45 + r() * 10).toFixed(1)}%)`;
    const s = el.style;
    s.setProperty('--ff', f.ff); s.setProperty('--fw', f.fw || 400); s.setProperty('--fi', f.fi || 'normal');
    s.setProperty('--bg', p[0]); s.setProperty('--fg', p[1]); s.setProperty('--cp', cp);
    s.setProperty('--k', (f.k * (o.flat ? 1 : .88 + r() * .26)).toFixed(3));
    s.setProperty('--r', ((r() - .5) * (o.tilt ?? 16)).toFixed(1) + 'deg');
    s.top = o.flat ? '0' : ((r() - .5) * .08).toFixed(3) + 'em';
  };
  const scrap = (ch, r, o) => { const s = document.createElement('span'); s.className = 'sc'; const up = o && o.keepCase ? ch : (r() < .72 ? ch.toUpperCase() : ch.toLowerCase()); s.textContent = up; style(s, r, o); return s; };
  const cutInto = (el, text, seed, o = {}) => { const r = rng(seed); el.textContent = ''; [...text].forEach(ch => el.append(ch === ' ' ? Object.assign(document.createElement('span'), { className: 'sp' }) : scrap(ch, r, o))); };

  $$('.cut').forEach((h, i) => { h.setAttribute('aria-label', h.dataset.cut); cutInto(h, h.dataset.cut, 40 + i * 17, { tilt: 10 }); $$('.sc,.sp', h).forEach(s => s.setAttribute('aria-hidden', 'true')); });
  const logo = $('#logo'); cutInto(logo, 'INES B.', 7, { tilt: 12, keepCase: true });

  /* ---------- hero ransom note */
  const ransom = $('#ransom'), board = $('#board');
  let seed = 3;
  const buildHero = () => {
    ransom.textContent = ''; const r = rng(seed);
    ML.hero.forEach(line => { const l = document.createElement('div'); l.className = 'line'; l.setAttribute('aria-hidden', 'true'); [...line].forEach(ch => l.append(ch === ' ' ? Object.assign(document.createElement('span'), { className: 'sp' }) : scrap(ch, r, { noBlue: true }))); ransom.append(l); });
  };
  buildHero();
  const letters = () => $$('.sc', ransom);
  const flyIn = () => {
    if (RM) return;
    const B = board.getBoundingClientRect();
    letters().forEach(s => { const b = s.getBoundingClientRect(); s.style.transition = 'none'; s.style.setProperty('--x', ((Math.random() * B.width) - (b.left - B.left)) * .9 + 'px'); s.style.setProperty('--y', ((Math.random() * B.height) - (b.top - B.top)) * .9 + 'px'); });
    ransom.getBoundingClientRect();
    ransom.classList.add('flying');
    letters().forEach((s, i) => { s.style.transition = ''; s.style.transitionDelay = (i * 22) + 'ms'; s.style.setProperty('--x', '0px'); s.style.setProperty('--y', '0px'); });
    setTimeout(() => { ransom.classList.remove('flying'); letters().forEach(s => s.style.transitionDelay = ''); }, 1700);
  };
  document.fonts ? document.fonts.ready.then(() => requestAnimationFrame(flyIn)) : flyIn();

  // drag with a mouse, tap to re-cut on touch
  let drag = null;
  ransom.addEventListener('pointerdown', e => {
    const s = e.target.closest('.sc'); if (!s) return;
    if (e.pointerType === 'touch') return;
    e.preventDefault(); s.setPointerCapture(e.pointerId);
    drag = { s, x0: e.clientX, y0: e.clientY, bx: parseFloat(s.style.getPropertyValue('--x')) || 0, by: parseFloat(s.style.getPropertyValue('--y')) || 0, r0: parseFloat(s.style.getPropertyValue('--r')) || 0, lx: e.clientX };
    s.classList.add('drag'); $('#thint').style.opacity = 0;
  });
  ransom.addEventListener('pointermove', e => { if (!drag) return; const { s } = drag; s.style.setProperty('--x', drag.bx + e.clientX - drag.x0 + 'px'); s.style.setProperty('--y', drag.by + e.clientY - drag.y0 + 'px'); const v = Math.max(-14, Math.min(14, (e.clientX - drag.lx) * .8)); drag.lx = e.clientX; s.style.setProperty('--r', (drag.r0 + v).toFixed(1) + 'deg'); });
  const endDrag = () => { if (!drag) return; drag.s.style.setProperty('--r', drag.r0 + 'deg'); drag.s.classList.remove('drag'); drag = null; };
  ransom.addEventListener('pointerup', endDrag); ransom.addEventListener('pointercancel', endDrag);
  ransom.addEventListener('click', e => { const s = e.target.closest('.sc'); if (!s || !matchMedia('(hover: none)').matches) return; style(s, rng(Math.random() * 1e9), { noBlue: true }); s.classList.remove('pop'); void s.offsetWidth; s.animate([{ transform: `scale(1.4) rotate(${s.style.getPropertyValue('--r')})` }, { transform: `scale(1) rotate(${s.style.getPropertyValue('--r')})` }], { duration: 260, easing: 'cubic-bezier(.3,1.6,.5,1)' }); });

  $('#recut').addEventListener('click', () => {
    seed++; const r = rng(seed * 991);
    letters().forEach((s, i) => setTimeout(() => { const x = s.style.getPropertyValue('--x'), y = s.style.getPropertyValue('--y'); style(s, r, { noBlue: true }); s.style.setProperty('--x', x || '0px'); s.style.setProperty('--y', y || '0px'); }, RM ? 0 : i * 18));
  });
  $('#glue').addEventListener('click', () => {
    ransom.classList.add('flying');
    letters().forEach((s, i) => { s.style.transitionDelay = i * 12 + 'ms'; s.style.setProperty('--x', '0px'); s.style.setProperty('--y', '0px'); s.style.setProperty('--r', ((Math.random() - .5) * 3).toFixed(1) + 'deg'); s.style.top = '0'; });
    setTimeout(() => { ransom.classList.remove('flying'); letters().forEach(s => s.style.transitionDelay = ''); }, 1400);
  });

  /* ---------- photocopier */
  const jobs = $('#jobs'), tray = $('#tray'), copyb = $('#copyb'), scan = $('#scan');
  let sel = 0, count = 0, busy = false;
  jobs.innerHTML = ML.work.map((w, i) => `<button type="button" class="job" role="tab" aria-selected="${i === 0}" data-i="${i}">${w.n}<small>${w.t.split(' ')[0]}</small></button>`).join('');
  const printOf = (w, anim) => {
    const d = document.createElement('article'); d.className = 'print' + (anim ? ' new' : '');
    d.style.setProperty('--rot', ((Math.random() - .5) * 3).toFixed(2) + 'deg');
    d.innerHTML = `<div class="ink"><div class="lay l1" style="--c:${w.ink[0]}"><div class="ph" style="background-image:url(img/${w.img}.webp)"></div></div><div class="lay l2" style="--c:${w.ink[1]}"><div class="ph" style="background-image:url(img/${w.img}.webp)"></div></div><img class="orig" src="img/${w.img}.webp" alt="${w.t}" loading="lazy"></div><div class="pmeta"><div><h3>${w.t}</h3><p>${w.d}</p></div><p class="mono">no.${w.n}<br>${w.tags}<br>${w.y}</p></div>`;
    return d;
  };
  const settle = () => { const ps = $$('.print', tray); while (ps.length > 3) ps.shift().remove(); $$('.print', tray).forEach((p, i, a) => { const back = a.length - 1 - i; if (back) { p.style.setProperty('--ty', -back * 14 + 'px'); p.style.setProperty('--rot', ((i % 2 ? 1 : -1) * (2 + back * 1.5)) + 'deg'); p.style.opacity = 1 - back * .12; } }); };
  const copy = () => {
    if (busy) return; busy = true; copyb.disabled = true; copyb.classList.add('press');
    scan.classList.remove('go'); void scan.offsetWidth; scan.classList.add('go');
    setTimeout(() => { copyb.classList.remove('press'); }, 160);
    setTimeout(() => { tray.append(printOf(ML.work[sel], !RM)); settle(); count++; $('#count').textContent = String(count).padStart(3, '0'); }, RM ? 0 : 520);
    setTimeout(() => { busy = false; copyb.disabled = false; }, RM ? 0 : 1400);
  };
  copyb.addEventListener('click', copy);
  jobs.addEventListener('click', e => { const b = e.target.closest('.job'); if (!b) return; sel = +b.dataset.i; $$('.job', jobs).forEach(x => x.setAttribute('aria-selected', x === b)); $('#jobn').textContent = 'JOB ' + ML.work[sel].n; copy(); });
  const mode = $('#mode'); mode.addEventListener('click', () => { const on = tray.classList.toggle('orig-on'); mode.setAttribute('aria-pressed', on); mode.textContent = on ? 'PHOTO' : 'RISO'; });
  tray.append(printOf(ML.work[0], false)); count = 1; $('#count').textContent = '001';

  /* ---------- process: one line, three stages */
  const N = 220, C = 200, R = 118;
  const shapes = [
    i => { const t = i / (N - 1), a = t * Math.PI * 6; const r = R * (.5 + .5 * t) * (1 + .13 * Math.sin(5 * a + 1)); return [C + Math.cos(a) * r + 15 * Math.cos(a * 7.3), C + Math.sin(a) * r + 15 * Math.sin(a * 6.1)]; },
    i => { const t = i / (N - 1), a = t * Math.PI * 6 - Math.PI / 2; const r = R * (1 + .015 * Math.sin(a * 3)); return [C + Math.cos(a) * r, C + Math.sin(a) * r]; },
    i => { const t = (i / (N - 1) * 3) % 1, s = 104, per = t * 4, k = per | 0, f = per - k; const P = [[C - s, C - s], [C + s, C - s], [C + s, C + s], [C - s, C + s], [C - s, C - s]]; return [P[k][0] + (P[k + 1][0] - P[k][0]) * f, P[k][1] + (P[k + 1][1] - P[k][1]) * f]; }
  ];
  const PTS = shapes.map(fn => Array.from({ length: N }, (_, i) => fn(i)));
  const morph = $('#morph'), plist = $('#plist'), pdesc = $('#pdesc'), pnum = $('#pnum'), pstamp = $('#pstamp'), proc = $('#process');
  morph.setAttribute('pathLength', '1'); morph.style.strokeDasharray = '1';
  plist.innerHTML = ML.stages.map(s => `<li>${s.k}</li>`).join('');
  let stage = -1;
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const mapP = q => q < .15 ? 0 : q < .45 ? ease((q - .15) / .3) : q < .6 ? 1 : q < .9 ? 1 + ease((q - .6) / .3) : 2;
  const drawP = q => {
    const p = mapP(q), a = Math.min(1, p | 0), f = p - a, A = PTS[a], B = PTS[Math.min(2, a + 1)];
    let d = ''; for (let i = 0; i < N; i++) { const x = A[i][0] + (B[i][0] - A[i][0]) * f, y = A[i][1] + (B[i][1] - A[i][1]) * f; d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
    morph.setAttribute('d', d);
    morph.style.strokeDashoffset = 1 - Math.min(1, .3 + q / .12 * .7);
    morph.style.stroke = p < .5 ? '#2B3BE0' : '#141414';
    const st = Math.round(p);
    if (st !== stage) { stage = st; $$('li', plist).forEach((l, i) => l.classList.toggle('on', i === st)); pdesc.textContent = ML.stages[st].d; pnum.textContent = '0' + (st + 1); }
    pstamp.classList.toggle('on', p > 1.85);
  };

  /* ---------- receipt */
  const rc = $('#receipt');
  rc.innerHTML = `<p class="c"><b>INES MARLOW STUDIO</b><br>Rotterdam · open late</p><hr><div class="row"><span>ORDER #2026-ODD</span><span>TABLE 4</span></div><hr>` +
    ML.notes.map(n => `<div class="it"><q>${n[0]}</q><div class="row"><span>${n[1]}, ${n[2]}</span><span>★★★★★</span></div></div>`).join('') +
    `<hr><div class="row"><span>IDEAS SERVED</span><span>312</span></div><div class="row"><span>BORING ANSWERS</span><span>0</span></div><div class="row"><span>COFFEES</span><span>TOO MANY</span></div><hr><div class="row tot"><span>HAPPY CLIENTS</span><span>4 / 4</span></div><div class="bar"></div><p class="c">THANK YOU, COME BACK WEIRD</p>`;
  const notes = $('#notes');

  /* ---------- scroll-driven bits */
  const onScroll = () => {
    const r = proc.getBoundingClientRect(); const q = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight)));
    if (r.top < innerHeight && r.bottom > 0) drawP(q);
    const n = rc.getBoundingClientRect(); const p = Math.max(0, Math.min(1, (innerHeight * .9 - n.top) / (n.height * .95)));
    rc.style.setProperty('--p', (RM ? 100 : p * 100).toFixed(1) + '%');
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); drawP(0); onScroll();

  /* ---------- label maker */
  const lb = $('#labels');
  const printLabels = () => {
    lb.innerHTML = ML.labels.map(t => `<span class="lbl">${t}</span>`).join('');
    $$('.lbl', lb).forEach((l, i) => { l.style.setProperty('--n', l.textContent.length); l.style.setProperty('--r', ((Math.random() - .5) * 3).toFixed(1) + 'deg'); setTimeout(() => l.classList.add('go'), RM ? 0 : i * 900); });
  };
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { printLabels(); o.disconnect(); } }), { threshold: .3 }).observe($('.atext'));
  $('#reprint').addEventListener('click', printLabels);

  /* ---------- ransom note maker */
  const msg = $('#msg'), sheet = $('#sheet'), send = $('#send');
  let prev = '';
  const renderNote = () => {
    const v = msg.value.toUpperCase().slice(0, 90) || ' '; let same = 0; while (same < v.length && v[same] === prev[same]) same++;
    sheet.textContent = ''; let idx = 0;
    v.split(' ').forEach(word => { const w = document.createElement('span'); w.className = 'wd'; [...word].forEach(ch => { const r = rng(idx * 131 + ch.charCodeAt(0) * 7 + 5); const s = scrap(ch, r, { keepCase: true, tilt: 14 }); if (idx >= same && prev) s.classList.add('pop'); w.append(s); idx++; }); idx++; sheet.append(w); });
    prev = v; sheet.setAttribute('aria-label', v);
    send.href = `mailto:${ML.mail}?subject=${encodeURIComponent('A ransom note')}&body=${encodeURIComponent(msg.value)}`;
  };
  msg.addEventListener('input', renderNote); renderNote();
  $('#copym').addEventListener('click', () => { navigator.clipboard?.writeText(ML.mail).catch(() => {}); $('#copied').textContent = ML.mail + ' copied'; setTimeout(() => $('#copied').textContent = '', 2200); });
})();
