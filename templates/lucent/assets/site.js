(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const HOVER = matchMedia('(hover: hover)').matches;
  let VW = innerWidth, VH = innerHeight;

  const lenis = new Lenis({ lerp: .1, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -70 }); } }));

  /* ---------- the page's backdrop: landscapes painted behind their sections, fading into night.
     A blurred copy is mapped onto every glass panel so they read as frosted glass at no scroll cost. */
  const bg = $('#bg'), bgc = $('#bgc'), IMGS = {};
  ['fog', 'valley', 'lake', 'hills'].forEach(k => { const i = new Image(); i.src = `img/${k}.webp`; i.onload = () => schedule(); IMGS[k] = i; });
  let DOCW = 1, DOCH = 1, frost = '', pt;
  const schedule = () => { clearTimeout(pt); pt = setTimeout(paint, 60); };
  const paint = () => {
    DOCW = document.documentElement.clientWidth; bg.style.height = '0px';
    DOCH = document.documentElement.scrollHeight; bg.style.height = DOCH + 'px';
    const SC = .5, w = Math.round(DOCW * SC), h = Math.round(DOCH * SC);
    bgc.width = w; bgc.height = h;
    const c = bgc.getContext('2d');
    c.fillStyle = '#14161B'; c.fillRect(0, 0, w, h);
    $$('[data-bg]').forEach(sec => {
      const img = IMGS[sec.dataset.bg]; if (!img.complete || !img.naturalWidth) return;
      const r = sec.getBoundingClientRect(), y0 = (r.top + scrollY) * SC, sh = r.height * SC, hero = sec.classList.contains('hero');
      const top = hero ? 0 : y0 - sh * .12, hh = hero ? Math.max(sh, VH * SC) : sh * 1.24;
      const s = Math.max(w / img.naturalWidth, hh / img.naturalHeight), iw = img.naturalWidth * s, ih = img.naturalHeight * s;
      c.save(); c.beginPath(); c.rect(0, top, w, hh); c.clip();
      c.drawImage(img, (w - iw) / 2, top + (hh - ih) * (hero ? .35 : .5), iw, ih);
      c.restore();
      const g = c.createLinearGradient(0, top, 0, top + hh);
      if (hero) { g.addColorStop(0, 'rgba(20,22,27,.05)'); g.addColorStop(.45, 'rgba(20,22,27,.15)'); g.addColorStop(.8, 'rgba(20,22,27,.85)'); g.addColorStop(1, '#14161B'); }
      else { g.addColorStop(0, '#14161B'); g.addColorStop(.22, 'rgba(20,22,27,.35)'); g.addColorStop(.78, 'rgba(20,22,27,.35)'); g.addColorStop(1, '#14161B'); }
      c.fillStyle = g; c.fillRect(0, top - 3, w, hh + 6);
    });
    // faint warm glows elsewhere so glass always has something to bend
    for (let i = 0; i < Math.ceil(DOCH / 900); i++) { const x = ((i * 0.37) % 1) * w, y = (i * 900 + 450) * SC, r = 380 * SC; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(242,179,107,.10)'); g.addColorStop(1, 'rgba(242,179,107,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
    const f = document.createElement('canvas'), fw = Math.round(w / 2), fh = Math.round(h / 2); f.width = fw; f.height = fh;
    const fc = f.getContext('2d'); fc.filter = 'blur(16px) saturate(1.3) brightness(1.08)'; fc.drawImage(bgc, -24, -24, fw + 48, fh + 48);
    frost = f.toDataURL('image/jpeg', .8);
    $$('.g').forEach(el => { if (el.classList.contains('fixed')) return; const r = el.getBoundingClientRect(); el.style.backgroundImage = `url(${frost})`; el.style.backgroundSize = `${DOCW}px ${DOCH}px`; el.style.backgroundPosition = `${-r.left}px ${-(r.top + scrollY)}px`; });
  };
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { VW = innerWidth; VH = innerHeight; paint(); }, 200); });
  document.fonts.ready.then(schedule); setTimeout(paint, 1800);

  if (HOVER) $$('.tilt').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; el.style.transform = `perspective(1000px) rotateX(${((.5 - y) * 5).toFixed(2)}deg) rotateY(${((x - .5) * 6).toFixed(2)}deg)`; el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%'); });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; el.style.removeProperty('--mx'); el.style.removeProperty('--my'); });
  });
  const onView = (el, fn, th = .35) => { const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { o.disconnect(); fn(); } }, { threshold: th }); o.observe(el); };
  $('#mail').addEventListener('submit', e => { e.preventDefault(); const b = $('button', e.target); b.innerHTML = 'Thanks, we\'ll be in touch ✓'; });

  /* ---------- the assistant: asks, reads, shows its work, cites */
  const thread = $('#thread'), docs = $('#docs'), srcn = $('#srcn'), chat = $('.chat');
  docs.innerHTML = LU.docs.map((d, i) => `<div class="doc" data-i="${i}"><b><i>${i + 1}</i>${d.n}</b><small>${d.p}</small><p>${d.t}</p><span class="vf">✓ Verified</span></div>`).join('');
  const docEls = $$('.doc', docs);
  $('#showwork').addEventListener('change', e => chat.classList.toggle('hide', !e.target.checked));
  let busy = false;
  const light = i => { docEls.forEach((d, k) => d.classList.toggle('lit', k === i)); if (i >= 0) docEls[i].classList.add('seen'); };
  const run = async (k, typed) => {
    if (busy) return; busy = true;
    const A = LU.asks[k];
    while (thread.children.length > 2) thread.firstElementChild.remove();
    const u = document.createElement('div'); u.className = 'msg u'; u.textContent = typed || A.q; thread.appendChild(u);
    await wait(500);
    const m = document.createElement('div'); m.className = 'msg a'; m.innerHTML = `<div class="rd"><i></i><span>Reading…</span></div><ul class="trace"></ul><div class="body"></div>`; thread.appendChild(m);
    const rd = $('.rd span', m), tr = $('.trace', m), body = $('.body', m);
    const st = performance.now(), dur = 1500;
    await new Promise(res => { const f = now => { const t = clamp((now - st) / dur, 0, 1); rd.textContent = `Reading ${Math.round(A.read[0] * t)} documents and ${Math.round(A.read[1] * t)} policies`; srcn.textContent = `${Math.round(A.read[0] * t + A.read[1] * t)} reading`; if (t < 1) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
    for (const line of A.trace) { const li = document.createElement('li'); li.textContent = line; tr.appendChild(li); await wait(chat.classList.contains('hide') ? 60 : 380); }
    $('.rd', m).classList.add('ok'); rd.textContent = `Read ${A.read[0]} documents and ${A.read[1]} policies in ${A.secs}s`; srcn.textContent = `${LU.docs.length} cited`;
    body.innerHTML = `<p>${A.a}</p><div class="rows">${A.rows.map(r => `<div class="${/Over|twice/.test(r[2]) ? 'hot' : ''}"><span><b>${r[0]}</b></span><span>${r[1]}</span><em>${r[2]}</em><button type="button">${r[3]}</button></div>`).join('')}</div>`;
    $$('sup', body).forEach(s => { const i = +s.dataset.s; s.addEventListener('mouseenter', () => light(i)); s.addEventListener('click', () => light(i)); });
    $$('.rows button', body).forEach(b => b.onclick = () => { b.classList.add('done'); b.textContent = 'Done ✓'; });
    await wait(300); light(+$('sup', body).dataset.s);
    busy = false;
  };
  $('#sugg').innerHTML = LU.asks.map((a, i) => `<button type="button" data-i="${i}">${a.q}</button>`).join('');
  $$('#sugg button').forEach(b => b.onclick = () => run(+b.dataset.i));
  $('#cin').addEventListener('submit', e => { e.preventDefault(); const v = $('#cq').value.trim(); if (!v) return; $('#cq').value = ''; const l = v.toLowerCase(); run(/invoice|paid|pay|twice|duplicate/.test(l) ? 1 : /halcyon|exposure|liab|risk/.test(l) ? 2 : 0, v); });
  onView($('#app'), () => setTimeout(() => run(0), 1400), .2);

  /* ---------- logos, integrations, highlight, feed */
  $('#lg').innerHTML = LU.logos.map(n => `<span>${n}</span>`).join('');
  const ints = $('#ints');
  ints.innerHTML = LU.ints.slice(0, 4).map(c => `<span>${c}</span>`).join('') + '<span class="core">✦</span>' + LU.ints.slice(4).map(c => `<span>${c}</span>`).join('');
  onView(ints, async () => { const sp = $$('span:not(.core)', ints); for (let i = 0; i < sp.length; i++) { sp[i].classList.add('on'); $('#conn').textContent = `◐ Connecting ${i + 1} of ${sp.length}…`; await wait(320); } $('#conn').textContent = '● 8 of 8 connected · private'; });
  onView($('#mk'), () => setTimeout(() => $('#mk').classList.add('on'), 400));
  const feed = $('#feed'), handled = $('#handled'); let fi = 1, hn = 129;
  const askLi = () => { const li = document.createElement('li'); li.className = 'ask'; li.innerHTML = `<span>${LU.feed[0][0]}</span><span class="ab"><button type="button">Decline</button><button type="button" class="y">Approve</button></span>`; $$('button', li).forEach(b => b.onclick = () => { li.className = ''; li.innerHTML = `<span>${LU.feed[0][0]}</span><em>${b.classList.contains('y') ? '✓ Approved' : '✕ Declined'}</em>`; }); return li; };
  feed.appendChild(askLi());
  const pushF = () => { const [t] = LU.feed[1 + (fi++ % (LU.feed.length - 1))]; const li = document.createElement('li'); li.innerHTML = `<span>${t}</span><em>✓ Done</em>`; const a = $('.ask', feed); a ? a.after(li) : feed.prepend(li); while (feed.children.length > 6) feed.lastElementChild.remove(); handled.textContent = ++hn; };
  for (let i = 0; i < 4; i++) pushF(); hn = 129; handled.textContent = hn;
  setInterval(() => { const r = feed.getBoundingClientRect(); if (r.bottom > 0 && r.top < VH) pushF(); }, 2600);

  /* ---------- request flow */
  const steps = $$('#fsteps li'), dec = $('#dec'), clk = $('#clk'), dres = $('#dres'); let ft, secs = 0, decided = false;
  const flow = async () => {
    clearInterval(ft); decided = false; secs = 0; clk.textContent = '0'; dres.className = 'dres'; dres.innerHTML = '<span id="clk">0</span>s since the request arrived';
    steps.forEach(s => s.classList.remove('on')); dec.classList.remove('on');
    const c = () => $('#clk');
    ft = setInterval(() => { if (!decided) { secs++; c().textContent = secs; } }, 250);
    for (const s of steps) { await wait(900); s.classList.add('on'); }
    await wait(500); dec.classList.add('on');
  };
  const decide = ok => { if (decided || !dec.classList.contains('on')) return; decided = true; dres.className = 'dres ok'; dres.textContent = `${ok ? 'Approved' : 'Declined'}. Decided in ${secs} seconds.`; };
  $('#appr').onclick = () => decide(true); $('#decl').onclick = () => decide(false);
  $('#replay').onclick = flow;
  onView($('#flw'), flow, .4);

  /* ---------- platform */
  $('#mem').innerHTML = LU.members.map(([n, r], i) => `<li><span class="av ${['', 'a2', 'a3'][i]}"></span>${n}<select aria-label="Role for ${n}">${['Admin', 'Editor', 'Viewer'].map(o => `<option${o === r ? ' selected' : ''}>${o}</option>`).join('')}</select></li>`).join('');
  const count = b => { const n = +b.dataset.n, d = +(b.dataset.d || 0), s = b.dataset.s || '', st = performance.now(); const f = now => { const t = clamp((now - st) / 1600, 0, 1), v = n * (1 - Math.pow(1 - t, 3)); b.textContent = (d ? v.toFixed(d) : Math.round(v).toLocaleString()) + s; if (t < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  $$('[data-n]').forEach(b => onView(b, () => count(b), .5));
  const oc = LU.outcomes.map(([b, p, s]) => `<div class="g oc"><b>${b}</b><p>${p}</p><small>${s}</small></div>`).join('');
  $('#out').innerHTML = oc + oc;

  /* ---------- faq */
  const tabs = $('#tabs'), qa = $('#qa'), cats = Object.keys(LU.faq);
  const showT = c => { $$('button', tabs).forEach(b => b.classList.toggle('on', b.textContent === c)); qa.innerHTML = LU.faq[c].map(([q, a]) => `<div class="qi"><button type="button">${q}<i>+</i></button><div class="an"><div><p>${a}</p></div></div></div>`).join(''); $$('.qi', qa).forEach(x => $('button', x).onclick = () => { const o = x.classList.contains('open'); $$('.qi', qa).forEach(y => y.classList.remove('open')); if (!o) x.classList.add('open'); }); $('.qi', qa).classList.add('open'); };
  tabs.innerHTML = cats.map(c => `<button type="button">${c}</button>`).join('');
  $$('button', tabs).forEach(b => b.onclick = () => showT(b.textContent)); showT(cats[0]);

  /* ---------- ⌘K */
  const kp = $('#kpal'), kin = $('#kin'), kres = $('#kres'); let ksel = 0, kl = [];
  const kren = () => { const q = kin.value.toLowerCase(); kl = LU.kitems.filter(([n, t]) => (n + t).toLowerCase().includes(q)); ksel = clamp(ksel, 0, Math.max(0, kl.length - 1)); kres.innerHTML = kl.length ? kl.map(([n, t], i) => `<li class="${i === ksel ? 'on' : ''}" data-i="${i}">${n}<small>${t}</small></li>`).join('') : '<li>No results</li>'; $$('li[data-i]', kres).forEach(li => li.onclick = () => kclose()); };
  const kopen = () => { kp.classList.add('open'); kp.setAttribute('aria-hidden', 'false'); kin.value = ''; ksel = 0; kren(); setTimeout(() => kin.focus(), 50); lenis.stop(); };
  const kclose = () => { kp.classList.remove('open'); kp.setAttribute('aria-hidden', 'true'); lenis.start(); };
  kin.addEventListener('input', () => { ksel = 0; kren(); });
  addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); kp.classList.contains('open') ? kclose() : kopen(); } else if (kp.classList.contains('open')) { if (e.key === 'Escape') kclose(); else if (e.key === 'ArrowDown') { ksel++; kren(); e.preventDefault(); } else if (e.key === 'ArrowUp') { ksel--; kren(); e.preventDefault(); } else if (e.key === 'Enter') kclose(); } });
  kp.addEventListener('click', e => { if (e.target === kp) kclose(); });
  $$('[data-k], #kopen').forEach(b => b.addEventListener('click', kopen));
})();
