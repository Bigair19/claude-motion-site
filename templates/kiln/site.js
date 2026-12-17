(() => {
const D = window.KL, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, FINE = matchMedia('(pointer:fine)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const inView = (el, cb, th = .25) => new IntersectionObserver(es => es.forEach(e => cb(e.isIntersecting)), { threshold: th }).observe(el);

/* ---------- build dynamic content first ---------- */
const IC = {
  wave: '<path class="mv" d="M3 15c3 0 3-6 6-6s3 6 6 6 3-6 6-6"/>', cycle: '<g class="rt"><path d="M20 12a8 8 0 0 1-14 5"/><path d="M4 12a8 8 0 0 1 14-5"/><path d="M18 3v4h-4M6 21v-4h4"/></g>',
  bars: '<path class="mv" d="M5 20V12M10 20V6M15 20v-9M20 20V4"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path class="mv" d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  lens: '<circle class="mv" cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>', doc: '<path d="M6 3h8l4 4v14H6z"/><path class="mv" d="M9 12h6M9 16h6"/>'
};
$('#fgrid').innerHTML = D.features.map((f, i) => `<div class="fc gl sp tilt" data-r style="--i:${i % 3}"><div class="ic"><svg viewBox="0 0 24 24">${IC[f.i]}</svg></div><h3>${f.t}</h3><p>${f.d}</p></div>`).join('');
const spark = i => { let y = 30, d = 'M0 ' + y; for (let k = 1; k <= 20; k++) { y = clamp(y + Math.sin(k * (1.3 + i) + i) * 9 - 1.2, 4, 40); d += ` L${k * 20} ${y.toFixed(1)}`; } return d; };
$('#sgr').innerHTML = D.stats.map((s, i) => `<div class="st gl sp" data-r style="--i:${i}"><b>${s.p || ''}<em style="font-style:normal">0</em>${s.s}</b><svg viewBox="0 0 400 44" preserveAspectRatio="none"><path d="${spark(i)}"/></svg><span>${s.l}</span></div>`).join('');
const col = () => `<span class="dg"><span>${[' ', 0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<span style="display:block">${d === ' ' ? '&nbsp;' : d}</span>`).join('')}</span></span>`;
$('#plans').innerHTML = D.plans.map((p, i) => `<div class="pl gl sp tilt${p.hot ? ' hot' : ''}" data-r style="--i:${i}">${p.hot ? '<span class="tag">Popular</span>' : ''}<h3>${p.n}</h3><div class="pr2"><span class="cur">$</span>${col()}${col()}${col()}</div><small class="per"></small><ul>${p.f.map(f => `<li>${f}</li>`).join('')}</ul><a href="#cta" class="btn ${p.hot ? 'w' : 'g gl'}">Choose ${p.n}</a></div>`).join('');
const qc = q => `<div class="q gl"><div class="who"><img src="img/${q.a}.jpg" alt=""><div><b>${q.n}</b><small>${q.r}</small></div></div><p>${q.q}</p></div>`;
const [c1, c2] = $$('#cols .tr'); c1.innerHTML = D.quotes.filter((_, i) => !(i % 2)).map(qc).join('').repeat(2); c2.innerHTML = D.quotes.filter((_, i) => i % 2).map(qc).join('').repeat(2);
$('#qs').innerHTML = D.faq.map(([a, b], i) => `<div class="qi gl sp${i ? '' : ' on'}" data-r style="--i:${i}"><button aria-expanded="${!i}">${a}<i></i></button><div class="qa"><p>${b}</p></div></div>`).join('');
$$('.qi').forEach(it => $('button', it).onclick = () => { const on = !it.classList.contains('on'); $$('.qi').forEach(x => { x.classList.remove('on'); $('button', x).setAttribute('aria-expanded', 'false'); }); if (on) { it.classList.add('on'); $('button', it).setAttribute('aria-expanded', 'true'); } });
$$('.ctac,.dial,.out,.pn').forEach(e => e.classList.add('sp'));

/* ---------- smooth scroll + header ---------- */
let lenis = null;
if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .08, smoothWheel: true, syncTouch: true, syncTouchLerp: .08 }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'), t = id.length > 1 && $(id); if (!t) return; e.preventDefault();
  $('#mnav').classList.remove('on'); $('#burger').classList.remove('on'); lenis && lenis.start();
  lenis ? lenis.scrollTo(t, { offset: id === '#top' ? 0 : -40, duration: 1.5 }) : t.scrollIntoView({ behavior: 'smooth' });
}));
const hl = $('#hl'), navA = $$('#nav a');
const moveHL = a => { hl.style.left = a.offsetLeft + 'px'; hl.style.width = a.offsetWidth + 'px'; hl.style.opacity = 1; };
let navHover = false;
navA.forEach(a => a.addEventListener('pointerenter', () => { navHover = true; moveHL(a); }));
$('#nav').addEventListener('pointerleave', () => { navHover = false; const c = $('#nav a.cur'); c ? moveHL(c) : hl.style.opacity = 0; });
$('#burger').onclick = () => { const on = $('#mnav').classList.toggle('on'); $('#burger').classList.toggle('on', on); lenis && (on ? lenis.stop() : lenis.start()); };
const secs = navA.map(a => $(a.getAttribute('href')));
function onScroll() {
  const H = document.documentElement.scrollHeight - innerHeight; $('#prog').style.transform = `scaleX(${scrollY / H})`;
  let cur = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .4) cur = i; });
  navA.forEach((a, i) => a.classList.toggle('cur', i === cur));
  if (!navHover && innerWidth > 900) moveHL(navA[cur]);
}
addEventListener('scroll', onScroll, { passive: true }); setTimeout(onScroll, 300);

/* ---------- global effects ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
$$('[data-r]').forEach(el => { if (!el.closest('#hero')) io.observe(el); });
if (FINE) {
  const amb = $('.amb');
  addEventListener('pointermove', e => { amb.style.setProperty('--cx', e.clientX + 'px'); amb.style.setProperty('--cy', e.clientY + 'px'); }, { passive: true });
  document.addEventListener('pointermove', e => { const g = e.target.closest && e.target.closest('.sp'); if (!g) return; const b = g.getBoundingClientRect(); g.style.setProperty('--mx', e.clientX - b.left + 'px'); g.style.setProperty('--my', e.clientY - b.top + 'px'); }, { passive: true });
  $$('.mag').forEach(m => {
    m.addEventListener('pointermove', e => { const b = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * .25}px,${(e.clientY - b.top - b.height / 2) * .35}px)`; });
    m.addEventListener('pointerleave', () => m.style.transform = '');
  });
  $$('.tilt').forEach(t => {
    t.addEventListener('pointermove', e => { if (!t.classList.contains('in')) return; const b = t.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; t.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateY(-4px)`; });
    t.addEventListener('pointerleave', () => t.style.transform = '');
  });
}

/* ---------- hero ---------- */
const h1 = $('#h1'); let ci = 0;
[...h1.children].forEach(s => { s.innerHTML = s.textContent.split(' ').map(w => `<span style="display:inline-block;white-space:nowrap">${[...w].map(c => `<i class="ch" style="font-style:normal;transition-delay:${(ci++) * 24}ms">${c}</i>`).join('')}</span>`).join(' '); });
requestAnimationFrame(() => setTimeout(() => { h1.classList.add('in'); $$('#hero [data-r]').forEach(e => e.classList.add('in')); }, 120));

(() => {
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const series = n => { const a = []; let v = 50; for (let i = 0; i < n; i++) { v += (rnd() - .42) * 9; a.push(v); } return a; };
  const S = { w: series(36), m: series(36), y: series(36) }, CH = { w: '+0.8% this week', m: '+2.4% this month', y: '+9.1% this year' };
  const toPath = a => { const mn = Math.min(...a), mx = Math.max(...a); const pts = a.map((v, i) => [i / (a.length - 1) * 600, 180 - (v - mn) / (mx - mn || 1) * 140]);
    let d = `M${pts[0][0]} ${pts[0][1].toFixed(1)}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], cx = ((x0 + x1) / 2).toFixed(1); d += ` C${cx} ${y0.toFixed(1)} ${cx} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`; } return d; };
  $('#cgrid').innerHTML = [50, 100, 150].map(y => `<line x1="0" x2="600" y1="${y}" y2="${y}"/>`).join('');
  const setChart = k => { const d = toPath(S[k]); $('#cline').style.d = `path("${d}")`; $('#carea').style.d = `path("${d} L600 200 L0 200 Z")`; $('#pchg').textContent = CH[k];
    $$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.k === k)); const on = $('#tabs button.on'), ti = $('#tabi'); ti.style.left = on.offsetLeft + 'px'; ti.style.width = on.offsetWidth + 'px'; };
  $$('#tabs button').forEach(b => b.onclick = () => setChart(b.dataset.k)); setChart('m');
  document.fonts && document.fonts.ready.then(() => setChart($('#tabs button.on').dataset.k));
  const C = D.classes, mid = C.map(c => c.mix[1]); $('#lg').innerHTML = C.map((c, i) => `<li><i style="background:${c.c}"></i>${c.n} ${mid[i]}%</li>`).join('');
  const t0 = performance.now() + 700, ring = $('#ring');
  (function a(t) { const p = clamp((t - t0) / 1800, 0, 1), e = 1 - Math.pow(1 - p, 3);
    $('#pval').textContent = '$' + Math.round(128420 * e).toLocaleString('en-US');
    let acc = 0; mid.forEach((m, i) => { acc += m; ring.style.setProperty('--a' + (i + 1), acc * e + '%'); });
    if (p < 1) requestAnimationFrame(a); })(performance.now());
  const st = $('#stack'), panes = $$('.pn', st); let tx = 0, ty = 0, mx = 0, my = 0, live = true; const tI = performance.now();
  inView(st, v => live = v, 0);
  if (FINE) addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
  (function loop(t) { requestAnimationFrame(loop); if (!live) return;
    mx += (tx - mx) * .06; my += (ty - my) * .06; const intro = clamp((t - tI - 500) / 1400, 0, 1), ie = 1 - Math.pow(1 - intro, 3);
    const q = clamp(scrollY / (innerHeight * .65), 0, 1), qe = 1 - q;
    panes.forEach((p, i) => { const z = +p.dataset.z * (.3 + qe * .7), rx = 20 * qe - my * 6, ry = mx * 9 * (1 + i * .15), lift = (1 - ie) * (90 + i * 50);
      p.style.transform = `perspective(1600px) translate3d(${(mx * z * .06).toFixed(2)}px,${lift.toFixed(1)}px,${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`; p.style.opacity = ie; });
  })(performance.now());
})();

/* ---------- heat statement ---------- */
(() => {
  const el = $('#heatline'); el.innerHTML = el.textContent.split(' ').map(w => `<span style="display:inline-block;white-space:nowrap">${[...w].map(c => `<span class="c">${c}</span>`).join('')}</span>`).join(' ');
  const cs = $$('.c', el), N = cs.length, th = $('#thermo');
  const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k)), cold = [58, 52, 49], hot = [255, 106, 31], white = [243, 238, 232];
  const upd = () => { const b = el.getBoundingClientRect(), p = clamp((innerHeight * .85 - b.top) / (b.height + innerHeight * .4), 0, 1), f = p * (N + 8);
    cs.forEach((c, i) => { const d = f - i, col = d <= 0 ? cold : d < 4 ? mixc(cold, hot, d / 4) : d < 8 ? mixc(hot, white, (d - 4) / 4) : white; c.style.color = `rgb(${col})`; c.style.textShadow = d > 0 && d < 6 ? `0 0 ${24 - d * 3}px rgba(255,106,31,.7)` : 'none'; });
    th.style.width = p * 100 + '%'; };
  addEventListener('scroll', upd, { passive: true }); upd();
})();

/* ---------- core: inputs fly into the lens ---------- */
(() => {
  const S = D.sources, core = $('#core'), stage = $('#stage'), lens = $('#lens'), lc = $('.lcore'), out = $('#out');
  $('#srcs').innerHTML = S.map((s, i) => `<div class="slot"><span class="sl"><span>✓ ${s.n}<em> weighed</em></span></span><div class="chip gl"><i>${String(i + 1).padStart(2, '0')}</i><div><b>${s.n}</b><small>${s.d}</small></div></div></div>`).join('');
  $('#sats').innerHTML = S.map((s, i) => `<i class="sat" style="--a:${i * 60}deg"></i>`).join('');
  const chips = $$('.chip', stage), sats = $$('.sat'), why = $('#why'), otxt = $('#otxt');
  const TXT = 'Your equities have drifted 4.2% above your target mix. Rebalancing back to plan keeps your risk where you set it.';
  let base = [], L = { x: 0, y: 0, r: 0 }, lastN = -1;
  function layout() {
    chips.forEach(c => c.style.transform = 'none');
    const sb = stage.getBoundingClientRect(), lb = lens.getBoundingClientRect();
    L = { x: lb.left - sb.left + lb.width / 2, y: lb.top - sb.top + lb.height / 2, r: lb.width / 2 };
    sats.forEach(s => s.style.setProperty('--sr', -(lb.width * .6) + 'px'));
    base = chips.map(c => { const b = c.getBoundingClientRect(); return { x: b.left - sb.left + b.width / 2, y: b.top - sb.top + b.height / 2 }; });
    const ob = out.getBoundingClientRect(), m = innerWidth <= 900, bp = $('#beamp');
    const x1 = m ? L.x : L.x + L.r * 1.1, y1 = m ? L.y + L.r * 1.1 : L.y, x2 = m ? L.x : ob.left - sb.left - 6, y2 = m ? ob.top - sb.top - 6 : ob.top - sb.top + ob.height / 2;
    bp.setAttribute('d', m ? `M${x1} ${y1} L${x2} ${y2}` : `M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`);
    upd();
  }
  function upd() {
    const r = core.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight), 0, 1);
    let n = 0;
    chips.forEach((c, i) => {
      const e0 = clamp((p - (.04 + i * .085)) / .2, 0, 1), e = ease(e0), b = base[i]; if (!b) return;
      const dx = L.x - b.x, dy = L.y - b.y, len = Math.hypot(dx, dy) || 1, arc = Math.sin(Math.PI * e) * 70 * (i % 2 ? 1 : -1);
      c.style.transform = `translate(${(dx * e - dy / len * arc).toFixed(1)}px,${(dy * e + dx / len * arc).toFixed(1)}px) scale(${(1 - .7 * e).toFixed(3)})`;
      c.style.opacity = e0 < .82 ? 1 : 1 - (e0 - .82) / .18; if (e0 >= 1) n++; c.parentElement.classList.toggle('done', e0 >= 1);
    });
    if (n !== lastN) { if (n > lastN && lastN >= 0) { lc.classList.remove('hit'); void lc.offsetWidth; lc.classList.add('hit'); } lastN = n; }
    sats.forEach((s, i) => s.classList.toggle('on', i < n));
    lc.style.setProperty('--k', n / 6); $('#lcnt').textContent = `${n}/6`; $('#lpc').style.strokeDasharray = `${n / 6 * 100} 100`;
    const k2 = clamp((p - .7) / .2, 0, 1);
    out.classList.toggle('on', p > .68); $('#beamp').classList.toggle('on', p > .66); why.classList.toggle('on', k2 >= 1);
    otxt.textContent = TXT.slice(0, Math.round(k2 * TXT.length));
  }
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', layout);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(layout); setTimeout(layout, 700);
})();

/* ---------- allocation ---------- */
(() => {
  const C = D.classes, P = $('#prisms'), r = $('#risk'), mix = $('#mix');
  P.innerHTML = C.map(c => `<div class="pr" style="--c1:${c.c}"><div class="f"></div><div class="s"></div><div class="t"></div><em>0%</em><label>${c.n}</label></div>`).join('');
  mix.innerHTML = C.map(c => `<div><i style="background:${c.c}"></i>${c.n}<b>0%</b></div>`).join('');
  const prs = $$('.pr', P), bs = $$('b', mix); let shown = false;
  function upd() {
    const v = +r.value / 50, lo = Math.floor(Math.min(v, 1.999)), k = v - lo;
    let vals = C.map(c => c.mix[lo] + (c.mix[lo + 1] - c.mix[lo]) * k); const sum = vals.reduce((a, b) => a + b); vals = vals.map(x => x / sum * 100);
    const rs = vals.map(Math.round); rs[0] += 100 - rs.reduce((a, b) => a + b);
    const maxH = P.clientHeight - 100;
    prs.forEach((p, i) => { p.style.height = (shown ? Math.max(34, vals[i] / 68 * maxH) : 2) + 'px'; $('em', p).textContent = rs[i] + '%'; });
    bs.forEach((b, i) => b.textContent = rs[i] + '%');
  }
  r.addEventListener('input', upd); addEventListener('resize', upd); upd();
  inView(P, v => { if (v && !shown) { shown = true; prs.forEach((p, i) => p.style.transitionDelay = i * .08 + 's'); upd(); setTimeout(() => prs.forEach(p => p.style.transitionDelay = '0s'), 1400); } }, .3);
})();

/* ---------- stats ---------- */
$$('.st').forEach((el, i) => { let done = false; inView(el, v => { if (!v || done) return; done = true; const t0 = performance.now() + i * 100;
  (function s(t) { const p = clamp((t - t0) / 1600, 0, 1); $('em', el).textContent = Math.round(D.stats[i].v * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(s); })(t0); }, .4); });

/* ---------- pricing ---------- */
(() => {
  const P = D.plans; let mode = 'm';
  function set(m) {
    mode = m; $$('#tog button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
    const on = $('#tog button.on'), ti = $('#togi'); ti.style.left = on.offsetLeft + 'px'; ti.style.width = on.offsetWidth + 'px';
    $$('.pl').forEach((el, i) => {
      const s = String(P[i][m]).padStart(3, ' ');
      $$('.dg', el).forEach((c, k) => { const d = s[k], idx = d === ' ' ? 0 : +d + 1; c.firstElementChild.style.transform = `translateY(${-idx * 58}px)`; c.style.width = d === ' ' ? '0em' : '.6em'; c.firstElementChild.style.transitionDelay = k * .06 + 's'; });
      $('.per', el).textContent = m === 'm' ? 'per month, billed monthly' : `per month, billed yearly ($${P[i].y * 12})`;
    });
  }
  $$('#tog button').forEach(b => b.onclick = () => set(b.dataset.m));
  addEventListener('resize', () => set(mode)); requestAnimationFrame(() => set('m')); document.fonts && document.fonts.ready.then(() => set(mode));
})();

/* ---------- cta + footer ---------- */
(() => {
  const c = $('#ctac'), g = $('#glow');
  c.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); g.style.left = (e.clientX - b.left) + 'px'; g.style.top = (e.clientY - b.top + b.height * .45) + 'px'; });
  c.addEventListener('pointerleave', () => { g.style.left = '50%'; g.style.top = '105%'; });
  const f = $('#fword'); let over = false, live = false; const t0 = performance.now();
  f.addEventListener('pointermove', e => { over = true; const b = f.getBoundingClientRect(); f.style.setProperty('--fx', e.clientX - b.left + 'px'); f.style.setProperty('--fy', e.clientY - b.top + 'px'); });
  f.addEventListener('pointerleave', () => over = false); inView(f, v => live = v, 0);
  (function idle(t) { requestAnimationFrame(idle); if (over || !live) return; const k = (t - t0) / 4200; f.style.setProperty('--fx', 50 + Math.sin(k * 2 * Math.PI) * 32 + '%'); f.style.setProperty('--fy', 60 + Math.cos(k * 4 * Math.PI) * 25 + '%'); })(t0);
})();
})();
