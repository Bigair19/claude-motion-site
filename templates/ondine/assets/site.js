(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -90 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* ---------- living contour lines (marching squares) */
  const cv = $('#topo'), cx = cv.getContext('2d');
  let W, H, D, C = 26, cols, rows, mx = -1e4, my = -1e4, px = -1e4, py = -1e4, f, frame = 0, vis = true;
  const size = () => { D = 1; W = cv.width = innerWidth; H = cv.height = innerHeight; C = innerWidth < 700 ? 22 : 34; cols = Math.ceil(W / C) + 1; rows = Math.ceil(H / C) + 1; f = new Float32Array(cols * rows); };
  size(); let lw = innerWidth; addEventListener('resize', () => { if (Math.abs(innerWidth - lw) < 2 && innerWidth < 700) return; lw = innerWidth; size(); });
  addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; mx = e.clientX * D; my = e.clientY * D; });
  document.addEventListener('visibilitychange', () => vis = !document.hidden);
  const levels = [-1.05, -.7, -.35, 0, .35, .7, 1.05, 1.4];
  const draw = t => {
    if (vis && (frame++ % 2 === 0)) {
      px += (mx - px) * .12; py += (my - py) * .12;
      const ccx = W * .5, ccy = H * .34, s2 = (160 * D) ** 2;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const x = i * C, y = j * C, dc = Math.hypot(x - ccx, y - ccy) / D;
        let v = Math.sin(x / D * .006 + t * .00011) * Math.cos(y / D * .007 - t * .00009) + .55 * Math.sin((x + y) / D * .004 + t * .00016) + .6 * Math.cos(dc * .022 - t * .00035);
        const dx = x - px, dy = y - py; v += 1.1 * Math.exp(-(dx * dx + dy * dy) / s2);
        f[j * cols + i] = v;
      }
      cx.clearRect(0, 0, W, H); cx.lineWidth = 1 * D; cx.strokeStyle = 'rgba(112,104,168,.26)'; cx.beginPath();
      for (const L of levels) for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
        const a = f[j * cols + i], b = f[j * cols + i + 1], c = f[(j + 1) * cols + i + 1], d = f[(j + 1) * cols + i];
        const k = (a > L ? 8 : 0) | (b > L ? 4 : 0) | (c > L ? 2 : 0) | (d > L ? 1 : 0); if (k === 0 || k === 15) continue;
        const x = i * C, y = j * C, lp = (p, q) => (L - p) / (q - p);
        const T = [x + C * lp(a, b), y], R = [x + C, y + C * lp(b, c)], B = [x + C * lp(d, c), y + C], Lf = [x, y + C * lp(a, d)];
        const seg = (p, q) => { cx.moveTo(p[0], p[1]); cx.lineTo(q[0], q[1]); };
        switch (k) { case 1: case 14: seg(Lf, B); break; case 2: case 13: seg(B, R); break; case 3: case 12: seg(Lf, R); break; case 4: case 11: seg(T, R); break; case 5: seg(Lf, T); seg(B, R); break; case 6: case 9: seg(T, B); break; case 7: case 8: seg(Lf, T); break; case 10: seg(T, R); seg(Lf, B); break; }
      }
      cx.stroke();
    }
    requestAnimationFrame(draw);
  };
  if (RM) draw(0); else requestAnimationFrame(draw);

  /* ---------- founder quote */
  const fq = $('#fq'); fq.innerHTML = fq.textContent.split(' ').map(w => `<span>${w}</span>`).join(' '); const fw = $$('span', fq);

  /* ---------- care finder */
  const ans = {};
  $('#qs').innerHTML = OD.questions.map((q, i) => `<div class="q"><h3><span>0${i + 1}</span>${q.q}</h3><div class="opts" role="group">${q.o.map(o => `<button type="button" class="opt" data-k="${q.k}" data-v="${o[0]}" aria-pressed="false">${o[1]}</button>`).join('')}</div></div>`).join('');
  const plan = $('#plan');
  const renderPlan = () => {
    const n = Object.keys(ans).length, prog = `<div class="prog">${[0, 1, 2].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>`;
    if (!ans.goal) { plan.innerHTML = `<p class="kick">Your plan</p><p class="ttl">Answer three short questions.</p><p>We will suggest a gentle starting point and a price, before you ever book.</p>${prog}`; return; }
    const P = OD.plans[ans.goal], needle = ans.goal === 'lines' && ans.feel === 'open';
    const base = needle ? P.np : P.p, visits = ans.pace === 'plan' ? 6 : ans.pace === 'monthly' ? 3 : 1, disc = visits === 6 ? .85 : visits === 3 ? .9 : 1;
    plan.innerHTML = `<p class="kick">Suggested for you</p><p class="ttl">${P.t}</p><p>${needle ? P.needle + '. ' : ''}${P.d}</p><div class="meta"><span><b>$${Math.round(base * visits * disc)}</b>${visits > 1 ? `${visits} visits, ${Math.round((1 - disc) * 100)}% off` : 'single visit'}</span><span><b>${P.v}</b>per visit</span></div>${prog}<a class="pill" href="#book">Book a free consultation</a>`;
    plan.classList.remove('pop'); void plan.offsetWidth; plan.classList.add('pop');
  };
  $('#qs').addEventListener('click', e => { const b = e.target.closest('.opt'); if (!b) return; ans[b.dataset.k] = b.dataset.v; $$(`.opt[data-k="${b.dataset.k}"]`).forEach(x => x.setAttribute('aria-pressed', x === b)); renderPlan(); });
  renderPlan();

  /* ---------- treatments: flip cards */
  const cards = $('#cards');
  cards.innerHTML = OD.services.map((s, i) => `<button type="button" class="flip" aria-label="${s[0]}, tap to learn more"><span class="in"><span class="face a"><span class="orb" style="filter:hue-rotate(${i * 18}deg)"></span><h3>${s[0].replace(' ', '<br>')}</h3><p>${s[1]}</p><span class="tap">Tap to learn more</span></span><span class="face b"><span class="kick" style="color:#A9A6C6">Includes</span><h3 style="font-size:30px;margin-top:12px">${s[2]}</h3><p>${i === 3 ? 'Free when you go ahead with any treatment.' : `Every treatment starts with a consultation. From $${[120, 250, 180, 0, 350][i]}.`}</p><span class="tap">Tap to go back</span></span></span></button>`).join('');
  cards.addEventListener('click', e => { const f = e.target.closest('.flip'); if (f) f.classList.toggle('on'); });
  const dots = $('#dots'); dots.innerHTML = OD.services.map((_, i) => `<button type="button" aria-label="Card ${i + 1}"></button>`).join('');
  const syncDots = () => { const i = Math.round(cards.scrollLeft / (cards.scrollWidth - cards.clientWidth || 1) * (OD.services.length - 1)); $$('button', dots).forEach((d, j) => d.classList.toggle('on', j === i)); };
  cards.addEventListener('scroll', syncDots, { passive: true }); syncDots();
  $$('button', dots).forEach((d, i) => d.addEventListener('click', () => { const c = $$('.flip', cards)[i]; cards.scrollTo({ left: c.offsetLeft - 4, behavior: 'smooth' }); }));

  /* ---------- journey */
  $('#steps').innerHTML = OD.steps.map((s, i) => `<li><span class="n"></span><h3><small>0${i + 1}</small>${s[0]}</h3><p>${s[1]}</p></li>`).join('');
  const steps = $$('#steps li'), jfill = $('#jfill'), journey = $('#journey');

  /* ---------- approach: puzzle pieces come together */
  const S = 200, COL = ['#C9C3E6', '#8C84B6', '#A8A0CF', '#E3DFF2'];
  const edge = (x0, y0, x1, y1, t) => { if (!t) return `L${x1} ${y1}`; const dx = x1 - x0, dy = y1 - y0, nx = dy / S * t, ny = -dx / S * t, P = (u, h) => `${(x0 + dx * u + nx * h * S).toFixed(1)} ${(y0 + dy * u + ny * h * S).toFixed(1)}`;
    return `L${P(.36, 0)} C${P(.4, .02)} ${P(.3, .2)} ${P(.5, .22)} C${P(.7, .2)} ${P(.6, .02)} ${P(.64, 0)} L${x1} ${y1}`; };
  const piece = (x, y, e) => `M${x} ${y} ${edge(x, y, x + S, y, e[0])} ${edge(x + S, y, x + S, y + S, e[1])} ${edge(x + S, y + S, x, y + S, e[2])} ${edge(x, y + S, x, y, e[3])}Z`;
  const PIECES = [[0, 0, [0, 1, 1, 0], [-90, -70, -18]], [200, 0, [0, 0, 1, -1], [90, -80, 22]], [0, 200, [-1, -1, 0, 0], [-80, 90, 16]], [200, 200, [-1, 0, 0, 1], [90, 80, -24]]];
  const pz = $('#puzzle');
  pz.innerHTML = PIECES.map((p, i) => `<g class="pc" style="transform-origin:${p[0] + 100}px ${p[1] + 100}px"><path d="${piece(p[0], p[1], p[2])}" fill="${COL[i]}"/><text x="${p[0] + 100}" y="${p[1] + 108}" text-anchor="middle" font-family="ISerif" font-size="26" fill="${i === 1 ? '#fff' : '#23222A'}">${OD.approach[i][0].split(' ')[0]}</text></g>`).join('');
  $('#alist').innerHTML = OD.approach.map((a, i) => `<li><i style="background:${COL[i]}"></i><div><b>${a[0]}</b><span>${a[1]}</span></div></li>`).join('');
  const pcs = $$('.pc', pz), al = $$('#alist li');

  /* ---------- scroll-driven bits */
  const prog = (el, a = .85, b = .35) => { const r = el.getBoundingClientRect(); return Math.max(0, Math.min(1, (innerHeight * a - r.top) / (r.height + innerHeight * (a - b)))); };
  const onScroll = () => {
    const pf = prog(fq); const n = RM ? fw.length : Math.round(pf * 1.3 * fw.length); fw.forEach((w, i) => w.classList.toggle('on', i < n));
    const pj = prog(journey, .8, .4); jfill.style.width = pj * 100 + '%'; steps.forEach((s, i) => s.classList.toggle('on', pj > i / 3 + .05));
    const pa = RM ? 1 : prog(pz, .95, .5);
    pcs.forEach((g, i) => { const k = Math.max(0, Math.min(1, pa * 1.6 - i * .18)), e = 1 - Math.pow(1 - k, 3), o = PIECES[i][3]; g.style.transform = `translate(${o[0] * (1 - e)}px,${o[1] * (1 - e)}px) rotate(${o[2] * (1 - e)}deg)`; al[i].classList.toggle('on', k > .96); });
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

  /* ---------- quotes, prices, stats, faq */
  const q = OD.quotes.map(q => `<div class="qc"><p class="stars">★★★★★</p><p>“${q[0]}”</p><span>${q[1]}</span></div>`).join('');
  $('#mt').innerHTML = q + q;
  $('#prices').innerHTML = OD.prices.map(p => `<div class="price"><h3>${p[0]}</h3><span class="fr">from</span><span class="v">$${p[1]}</span><p>${p[2]}</p></div>`).join('');
  $('#stats').innerHTML = OD.stats.map(s => `<div class="stat"><b data-n="${s[0]}">0</b><p>${s[1]}</p></div>`).join('');
  new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect(); $$('#stats b').forEach(b => { const N = +b.dataset.n, t0 = performance.now(); const tk = t => { const k = Math.min(1, (t - t0) / 1600), v = Math.round(N * (1 - Math.pow(1 - k, 3))); b.textContent = v.toLocaleString('en-US') + (k === 1 ? '+' : ''); if (k < 1) requestAnimationFrame(tk); }; requestAnimationFrame(tk); }); }), { threshold: .4 }).observe($('#stats'));
  $('#qa').innerHTML = OD.faq.map((f, i) => `<details${i ? '' : ' open'}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
  $('#bform').addEventListener('submit', e => { e.preventDefault(); const f = e.target, m = $('#bmsg');
    if (!f.n.value.trim()) return m.textContent = 'Please add your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.e.value)) return m.textContent = 'That email looks unfinished.';
    m.textContent = 'Thank you. We will call you within one working day.'; f.reset(); });
})();
