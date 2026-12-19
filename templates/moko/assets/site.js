(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  let lastW = innerWidth; const setVh = () => root.style.setProperty('--vh', innerHeight / 100 + 'px'); setVh();
  addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; setVh(); } });
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* ---------- a face that can act */
  const ICON = { rain: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M14 30a8 8 0 0 1 1-16 11 11 0 0 1 21 3 7 7 0 0 1-1 13z"/><path d="M18 36l-2 5M26 36l-2 5M34 36l-2 5"/></svg>' };
  const Face = el => { let tm = 0; const scr = $('.scr', el);
    const set = mode => { clearInterval(tm); el.className = 'face'; void el.offsetWidth;
      if (mode === 'wake') el.classList.add('wake');
      if (mode === 'happy' || mode === 'laugh') el.classList.add('happy');
      if (mode === 'music') el.classList.add('music');
      if (mode === 'sleep') el.classList.add('sleep');
      if (mode === 'rain') { el.classList.add('scrn'); scr.innerHTML = ICON.rain; }
      if (mode === 'timer' || mode === 'timer5') { el.classList.add('scrn'); let s = mode === 'timer' ? 540 : 300; const f = () => scr.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; f(); if (!RM) tm = setInterval(() => { s = Math.max(0, s - 1); f(); }, 1000); } };
    return { set, el }; };
  const f1 = Face($('#face')), f2 = Face($('#face2'));
  /* eyes follow the pointer; random blinks */
  addEventListener('pointermove', e => { [f1.el, f2.el].forEach(el => { const r = el.getBoundingClientRect(); const dx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (innerWidth / 2))), dy = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / (innerHeight / 2))); el.style.setProperty('--ex', dx * r.width * .1 + 'px'); el.style.setProperty('--ey', dy * r.height * .1 + 'px'); }); }, { passive: true });
  const blink = () => { [f1.el, f2.el].forEach(el => { if (el.className === 'face' && !RM) { el.classList.add('blink'); setTimeout(() => el.classList.remove('blink'), 140); } }); setTimeout(blink, 2400 + Math.random() * 3000); }; setTimeout(blink, 1500);

  /* ---------- the scroll story */
  const C = MK.chapters, story = $('#story'), sstage = $('#sstage'), chap = $('#chap'), bub = $('#sbub'), dw = $('#devwrap');
  $('#dots').innerHTML = C.map(() => '<i></i>').join('');
  const POSE = [[0, 0, 1], [-10, -2, 1.04], [0, 3, 1], [0, -3, 1.06], [-6, 0, 1], [20, 0, .94]];
  const SUN = [[78, .6], [40, .8], [18, .9], [12, .7], [30, .4], [110, 0]];
  let cur = -1, bt = 0;
  const mixC = (a, b) => { const A = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), B = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16)); return `rgb(${A.map((v, i) => Math.round(v * .45 + B[i] * .55)).join(',')})`; };
  const go = i => { if (i === cur) return; cur = i; const c = C[i]; chap.classList.add('out');
    setTimeout(() => { $('#cnum').textContent = `0${i + 1} / 0${C.length}`; $('#ctitle').innerHTML = c.t; $('#ctext').textContent = c.d; chap.classList.remove('out'); }, cur === 0 && !bt ? 0 : 260);
    sstage.style.setProperty('--b1', c.bg[0]); sstage.style.setProperty('--b2', c.bg[1]); $('.room').style.background = `linear-gradient(180deg,${c.bg[0]},${c.bg[1]})`; dw.style.setProperty('--bm', mixC(c.bg[0], c.bg[1]));
    const dark = i === C.length - 1; sstage.style.setProperty('--sk', dark ? '#F2EEE6' : '#1C1B19'); root.style.setProperty('--nk', dark ? '#F2EEE6' : '#1C1B19'); root.style.setProperty('--nb', dark ? '#1E1D29' : '#fff');
    sstage.style.setProperty('--night', dark ? 1 : 0); sstage.style.setProperty('--sy', SUN[i][0] + '%'); sstage.style.setProperty('--so', SUN[i][1]);
    dw.style.setProperty('--dy', POSE[i][0] + 'px'); dw.style.setProperty('--dr', POSE[i][1] + 'deg'); dw.style.setProperty('--ds', POSE[i][2]);
    f1.set(c.mode); $$('#dots i').forEach((d, k) => d.classList.toggle('on', k === i));
    clearTimeout(bt); bub.classList.remove('on'); if (c.say) bt = setTimeout(() => { bub.textContent = c.say; bub.classList.add('on'); }, 450);
    $('#cue').style.opacity = i ? 0 : .6; };
  const storyFx = () => { const r = story.getBoundingClientRect(), p = Math.max(0, Math.min(.999, -r.top / (story.offsetHeight - innerHeight))); go(Math.floor(p * C.length));
    $('#nav').classList.toggle('solid', r.bottom < 70); };

  /* ---------- chat demo */
  const log = $('#log');
  $('#asks').innerHTML = MK.talk.map((t, i) => `<button type="button" data-i="${i}">${t.q}</button>`).join('');
  const addMsg = (cls, txt) => { const d = document.createElement('div'); d.className = cls; d.textContent = txt; log.appendChild(d); while (log.children.length > 6) log.firstChild.remove(); return d; };
  let talking = false;
  const ask = async i => { if (talking) return; talking = true; $$('#asks button').forEach(b => b.disabled = true); const t = MK.talk[i];
    addMsg('msg-u', t.q); f2.set('idle'); f2.el.classList.add('talk'); await new Promise(r => setTimeout(r, RM ? 0 : 500));
    const m = addMsg('msg-m typing', ''); let k = 0; await new Promise(res => { if (RM) { m.textContent = t.a; return res(); } const it = setInterval(() => { m.textContent = t.a.slice(0, k += 2); if (k >= t.a.length) { clearInterval(it); res(); } }, 22); });
    m.classList.remove('typing'); f2.set(t.mode); talking = false; $$('#asks button').forEach(b => b.disabled = false); };
  $('#asks').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(+b.dataset.i); });
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { o.disconnect(); setTimeout(() => ask(0), 400); } }), { threshold: .5 }).observe($('.convo'));

  /* ---------- shell carousel */
  const S = MK.shells; let si = 0;
  $('#carousel').innerHTML = S.map((s, i) => `<div class="cs" data-i="${i}"><img src="img/${s.k}.webp" alt="Moko in ${s.n}" loading="lazy" width="1500" height="1484"><span>${s.n}</span></div>`).join('');
  const chip = (s, i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-i="${i}" style="--c:${s.c}"><i></i>${s.n}</button>`;
  $('#spick').innerHTML = S.map(chip).join(''); $('#bshell').innerHTML = S.map(chip).join('');
  const shell = i => { si = (i + S.length) % S.length; $$('.cs').forEach((c, k) => { const d = ((k - si + S.length + 1) % S.length) - 1;
      c.style.transform = `translateX(${d * 62}%) translateZ(${d ? -260 : 0}px) rotateY(${d * -28}deg)`; c.style.opacity = d ? .55 : 1; c.style.filter = d ? 'blur(2px)' : 'none'; c.style.zIndex = d ? 1 : 2; });
    $$('#spick button,#bshell button').forEach(b => b.setAttribute('aria-checked', +b.dataset.i === si)); $('#bimg').src = `img/${S[si].k}.webp`; };
  $('#carousel').addEventListener('click', e => { const c = e.target.closest('.cs'); if (c) shell(+c.dataset.i); });
  $('#spick').addEventListener('click', e => { const b = e.target.closest('button'); if (b) shell(+b.dataset.i); });
  $('#bshell').addEventListener('click', e => { const b = e.target.closest('button'); if (b) shell(+b.dataset.i); });
  let sx = null; $('#carousel').addEventListener('pointerdown', e => sx = e.clientX); $('#carousel').addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 40) shell(si + (e.clientX < sx ? 1 : -1)); sx = null; });
  shell(0);

  /* ---------- parallax life rows */
  const rows = $$('.lrow');
  const lifeFx = () => rows.forEach(r => { const b = r.getBoundingClientRect(); if (b.bottom < -100 || b.top > innerHeight + 100) return; const c = (b.top + b.height / 2 - innerHeight / 2) / innerHeight; r.style.transform = `translate3d(${c * +r.dataset.s * 300}px,0,0)`; $('img', r).style.setProperty('--iy', c * -40 + 'px'); });

  /* ---------- privacy switch: cuts the circuit and puts both faces to sleep */
  $('#mic').addEventListener('change', e => { const on = e.target.checked; $('#micl').textContent = on ? 'Microphone on' : 'Microphone off · Moko is asleep'; $('.circuit').classList.toggle('off', !on);
    $('#cstate').textContent = on ? 'Circuit closed · listening for “Moko”' : 'Circuit open · microphone has no power'; f2.set(on ? 'wake' : 'sleep'); });

  /* ---------- specs count up, reveals, countdown */
  $('#specs').innerHTML = MK.specs.map(s => `<div class="reveal"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');
  $$('.chat .chead,.shells .chead,.privacy>*,.specs .chead,.buy>*,.faq .chead').forEach(el => el.classList.add('reveal'));
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .15 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + 'ms'; rio.observe(el); });
  $('#days').textContent = Math.max(0, Math.ceil((new Date(MK.ship) - new Date()) / 864e5));

  $('#faq').innerHTML = MK.faq.map((q, i) => `<div class="q"><button type="button" aria-expanded="false" aria-controls="mq${i}">${q[0]}</button><div class="a" id="mq${i}"><p>${q[1]}</p></div></div>`).join('');
  $('#faq').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const o = b.parentElement.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
  $('#bform').addEventListener('submit', e => { e.preventDefault(); const v = e.target.e.value, ok = /^\S+@\S+\.\S+$/.test(v); $('#bmsg').textContent = ok ? `Reserved in ${S[si].n}. We'll email you before it ships.` : 'That email looks unfinished.'; if (ok) e.target.reset(); });

  const onScroll = () => { storyFx(); lifeFx(); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();
