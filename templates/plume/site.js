(() => {
const D = window.PL, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, FINE = matchMedia('(pointer:fine)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
const money = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const inView = (el, cb, th = .25) => new IntersectionObserver(es => es.forEach(e => cb(e.isIntersecting)), { threshold: th }).observe(el);
const count = (el, to, dur, fmt) => { const t0 = performance.now(); (function s(t) { const p = clamp((t - t0) / dur, 0, 1); el.textContent = fmt(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(s); })(t0); };

/* ---------- build content ---------- */
$('#mqt').innerHTML = (['Current accounts', 'Credit cards', 'Savings pots', 'Joint accounts', 'Travel cards', 'Student accounts', 'Business accounts', 'Multi-currency'].map(t => `<span class="gl">${t}</span>`).join('')).repeat(2);
$('#vgrid').innerHTML = D.quotes.map((q, i) => `<div class="vc" data-r style="--i:${i}"><img src="img/${q.p}.jpg" alt="${q.n}" loading="lazy"><div class="vq gl"><b>${q.n}</b><small>${q.r}</small><p>${q.q}</p></div></div>`).join('');
if (innerWidth > 900) $('#vgrid').classList.add('flexy');
$('#plans').innerHTML = D.plans.map((p, i) => `<div class="pl gl sp tilt${p.hot ? ' hot' : ''}" data-r style="--i:${i}"><span class="nm">${p.n} plan</span><div class="pr"><b>$${p.m}</b><small>per month</small></div><h3>${p.tag}</h3><a href="#cta" class="btn k mag">${p.m ? 'Choose ' + p.n : 'Get started free'}</a><ul>${p.f.map(f => `<li>${f}</li>`).join('')}</ul></div>`).join('');
const cell = v => v === 1 ? '<span class="y">✓</span>' : v === 0 ? '<span class="n">—</span>' : `<span>${v}</span>`;
$('#cmp').innerHTML = `<div class="cr h"><span></span><span>Starter</span><span>Pro</span><span>Plus</span></div>` + D.compare.map(r => `<div class="cr"><span>${r[0]}</span>${cell(r[1])}${cell(r[2])}${cell(r[3])}</div>`).join('');
$('#qs').innerHTML = D.faq.map(([a, b], i) => `<div class="qi gl sp" data-r style="--i:${i % 2}"><button aria-expanded="false">${a}<i>↓</i></button><div class="qa"><p>${b}</p></div></div>`).join('');
$$('.qi').forEach(it => $('button', it).onclick = () => { const on = !it.classList.contains('on'); it.classList.toggle('on', on); $('button', it).setAttribute('aria-expanded', on); });
$('#cmpb').onclick = () => { const on = $('#cmpw').classList.toggle('on'); $('#cmpb').textContent = on ? 'Hide comparison ↑' : 'Compare all features ↓'; };

/* ---------- scroll, nav, global ---------- */
let lenis = null;
if (window.Lenis && !RM && FINE) { lenis = new Lenis({ lerp: .085, smoothWheel: true }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'), t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); $('#mnav').classList.remove('on'); $('#burger').classList.remove('on'); lenis && lenis.start(); lenis ? lenis.scrollTo(t, { offset: -20, duration: 1.5 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
$('#burger').onclick = () => { const on = $('#mnav').classList.toggle('on'); $('#burger').classList.toggle('on', on); lenis && (on ? lenis.stop() : lenis.start()); };
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
$$('[data-r]').forEach(el => { if (!el.closest('.hin')) io.observe(el); });
if (FINE) {
  document.addEventListener('pointermove', e => { const g = e.target.closest && e.target.closest('.sp'); if (!g) return; const b = g.getBoundingClientRect(); g.style.setProperty('--mx', e.clientX - b.left + 'px'); g.style.setProperty('--my', e.clientY - b.top + 'px'); }, { passive: true });
  $$('.mag').forEach(m => { m.addEventListener('pointermove', e => { const b = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * .2}px,${(e.clientY - b.top - b.height / 2) * .3}px)`; }); m.addEventListener('pointerleave', () => m.style.transform = ''); });
  $$('.tilt').forEach(t => { t.addEventListener('pointermove', e => { if (!t.classList.contains('in')) return; const b = t.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; t.style.transform = `perspective(1000px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateY(-4px)`; }); t.addEventListener('pointerleave', () => t.style.transform = ''); });
}

/* ---------- icon parallax ---------- */
if (FINE) $$('.vis,.pv2,.cico,.svis').forEach(h => { h.addEventListener('pointermove', e => { const b = h.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; h.style.setProperty('--px', x * 18 + 'px'); h.style.setProperty('--py', y * 14 + 'px'); h.style.setProperty('--rx', -y * 10 + 'deg'); h.style.setProperty('--ry', x * 14 + 'deg'); }); h.addEventListener('pointerleave', () => ['--px', '--py', '--rx', '--ry'].forEach(v => h.style.removeProperty(v))); });

/* ---------- hero ---------- */
const h1 = $('#h1'); let wi = 0;
[...h1.children].forEach(s => { s.innerHTML = s.textContent.split(' ').map(w => `<span class="wd" style="transition-delay:${(wi++) * 90}ms">${w}</span>`).join(' '); });
setTimeout(() => { h1.classList.add('in'); $$('.hin [data-r]').forEach(e => e.classList.add('in')); }, 120);
(() => {
  const C = D.cards, fan = $('#fan'), wrap = $('#fanw');
  fan.innerHTML = C.map((c, i) => `<div class="pcard" data-i="${i}"><img src="r/card${i + 1}.webp" alt="" draggable="false"><div class="cfx">
    <span class="cbr"><svg viewBox="0 0 24 24"><path d="M5 19c0-8 5-14 14-15-1 9-7 14-14 15z"/></svg>Plume</span><span class="ck">${c.k}</span>
    <span class="cl"><svg viewBox="0 0 24 24"><path d="M8 7a7 7 0 0 1 0 10M12 4.5a11 11 0 0 1 0 15M4.5 9.5a3.5 3.5 0 0 1 0 5"/></svg></span>
    <span class="cn">•••• &nbsp;•••• &nbsp;•••• &nbsp;${c.n.slice(-4)}</span><span class="cnm">${c.t}</span><span class="cv">${money(c.bal)}</span></div><i class="glare"></i></div>`).join('');
  const cards = $$('.pcard', fan); let order = [1, 0, 2], spread = 0, tsp = 0, rx = 0, ry = 0, trx = 0, try_ = 0, drag = null, dx = 0, sx = 0, t0 = performance.now(), live = true;
  const st = cards.map(() => ({ x: 0, y: 140, r: 0, s: .9, o: 0 }));
  inView(wrap, v => live = v, 0);
  wrap.addEventListener('pointerenter', () => tsp = 1); wrap.addEventListener('pointerleave', () => { tsp = 0; trx = try_ = 0; });
  wrap.addEventListener('pointermove', e => { const b = wrap.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; trx = -y * 10; try_ = x * 14;
    cards.forEach(c => { const r = c.getBoundingClientRect(); c.style.setProperty('--gx', (e.clientX - r.left) / r.width * 100 + '%'); c.style.setProperty('--gy', (e.clientY - r.top) / r.height * 100 + '%'); }); });
  cards.forEach((c, i) => {
    c.addEventListener('pointerdown', e => { drag = i; dx = 0; sx = e.clientX; c.setPointerCapture(e.pointerId); $('#hint').classList.remove('on'); });
    c.addEventListener('pointermove', e => { if (drag === i) dx = e.clientX - sx; });
    const up = () => { if (drag !== i) return; const k = order.indexOf(i);
      if (Math.abs(dx) > 50) order = dx < 0 ? [order[1], order[2], order[0]] : [order[2], order[0], order[1]];
      else if (Math.abs(dx) < 5 && k !== 1) { order.splice(k, 1); order.splice(1, 0, i); }
      drag = null; dx = 0; };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  });
  setTimeout(() => $('#hint').classList.add('on'), 2400);
  (function loop(t) { requestAnimationFrame(loop); if (!live) return;
    const W = cards[0].offsetWidth, intro = clamp((t - t0 - 500) / 1300, 0, 1), ie = 1 - Math.pow(1 - intro, 3), q = clamp(scrollY / (innerHeight * .8), 0, 1);
    spread = lerp(spread, tsp, .08); rx = lerp(rx, trx, .08); ry = lerp(ry, try_, .08);
    fan.style.transform = `perspective(1400px) rotateX(${(rx + 8 * (1 - ie) + q * 18).toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    cards.forEach((c, i) => { const k = order.indexOf(i) - 1, sp = 1 + spread * .45 + q * 1.4, p = st[i];
      const tg = { x: k * W * .34 * sp + (drag === i ? dx : 0), y: Math.abs(k) * (22 - spread * 14) + (1 - ie) * 180 + q * (k === 0 ? -40 : 80), r: k * (11 + spread * 5 + q * 14) + (drag === i ? dx / 18 : 0), s: (k === 0 ? 1 : .9) * (1 - q * .25), o: ie * (1 - q * .8) };
      const kk = drag === i ? .4 : .1; for (const key in tg) p[key] = lerp(p[key], tg[key], kk);
      c.style.transform = `translate(-50%,0) translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) rotate(${p.r.toFixed(2)}deg) scale(${p.s.toFixed(3)})`; c.style.opacity = p.o.toFixed(3); c.style.zIndex = k === 0 ? 3 : 2 - Math.abs(k) + (k > 0 ? 1 : 0); });
    $$('.ntf', wrap).forEach((n, i) => n.classList.toggle('on', t - t0 > 1600 + i * 700 && q < .5));
  })(t0);
})();

/* ---------- features ---------- */
(() => {
  const f = $('#sec1'), b = $('#lockst'); let tm;
  f.addEventListener('pointerenter', () => { clearTimeout(tm); b.classList.remove('ok'); b.textContent = 'Scanning…'; tm = setTimeout(() => { b.classList.add('ok'); b.textContent = 'All connections secure ✓'; }, 1300); });
  f.addEventListener('pointerleave', () => { clearTimeout(tm); b.classList.remove('ok'); b.textContent = 'Secured'; });
  const set = k => { $$('#pills button').forEach(x => x.classList.toggle('on', +x.dataset.k === k)); $$('#insw img').forEach((m, j) => m.classList.toggle('on', j === k)); };
  $$('#pills button').forEach(x => x.onclick = () => set(+x.dataset.k)); set(0);
  let auto = 0, ai = setInterval(() => { if (!document.hidden) set(++auto % 3); }, 3200);
  $('#pills').addEventListener('click', () => clearInterval(ai));
})();

/* ---------- product stacking ---------- */
(() => {
  const pcs = $$('.pc'), idx = $$('#pidx li'), bal = $('#pbal'); let v = 43400, shown = false;
  pcs.forEach(p => { const d = document.createElement('i'); d.className = 'pdim'; p.append(d); p._d = d; });
  let lastAct = -1, tk = false;
  function upd() {
    tk = false;
    const tops = pcs.map(p => p.getBoundingClientRect().top), VH = innerHeight;
    let act = 0; pcs.forEach((p, i) => { const top = p._top ?? (p._top = parseFloat(getComputedStyle(p).top)); if (tops[i] <= top + 30) act = i; });
    pcs.forEach((p, i) => { const on = tops[i] < VH * .75; if (p._on !== on) { p._on = on; p.classList.toggle('act', on); } });
    if (act === lastAct) return; lastAct = act;
    pcs.forEach((p, i) => { const d = act - i; p.style.transform = d > 0 ? `scale(${1 - d * .05})` : ''; p._d.style.opacity = d > 0 ? Math.min(.5, d * .08) : 0; });
    idx.forEach((l, i) => l.classList.toggle('on', i === act));
  }
  addEventListener('scroll', () => { if (!tk) { tk = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener('resize', () => { pcs.forEach(p => p._top = null); lastAct = -1; upd(); }); upd();
  inView(pcs[0], vv => { if (vv && !shown) { shown = true; count(bal, 43400, 1600, money); setInterval(() => { if (document.hidden) return; v += (Math.random() - .45) * 60; bal.textContent = money(v); bal.animate([{ transform: 'scale(1.04)', color: '#7c5ce0' }, { transform: 'none', color: 'inherit' }], { duration: 600, easing: 'ease-out' }); }, 2600); } }, .5);
})();

/* ---------- track / send / analyze ---------- */
(() => {
  const tabs = $$('#ttabs button'), vs = $$('.tv'), ti = $('#ttabi');
  const setTab = k => { tabs.forEach(b => b.classList.toggle('on', +b.dataset.t === k)); vs.forEach(v => v.classList.toggle('on', +v.dataset.t === k)); const on = tabs[k]; ti.style.left = on.offsetLeft + 'px'; ti.style.width = on.offsetWidth + 'px'; if (k === 0) layout(); if (k === 2) drawDonut(-1); };
  tabs.forEach(b => b.onclick = () => setTab(+b.dataset.t));
  // track
  const S = D.sources, vals = [4210, 6380, -612, 980, 1475]; const srcb = $('#srcb'), panel = $('#tpanel'), svg = $('#wires');
  const BI = {"Current": "<path d=\"M3 8h18v11H3z\"/><path d=\"M3 8l3-4h12l3 4\"/><circle cx=\"16\" cy=\"13.5\" r=\"1.4\"/>", "Savings": "<path d=\"M5 11a7 6 0 0 1 13 0v4l2 1v2h-3l-1 2h-2v-2H9v2H7l-1-2a6 6 0 0 1-1-7z\"/><circle cx=\"15\" cy=\"10\" r=\".8\"/>", "Credit": "<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"2.5\"/><path d=\"M3 10h18M7 15h4\"/>", "Travel": "<path d=\"M3 14l8-2 4-7 2 1-2 6 5 1 1 2-6 1-3 5-2-1 1-4-7-1z\"/>", "Joint": "<circle cx=\"9\" cy=\"9\" r=\"3\"/><circle cx=\"16\" cy=\"10\" r=\"2.4\"/><path d=\"M3 19c1-3.5 3.5-5 6-5s5 1.5 6 5M14 14.5c2.5 0 5 1.2 6 4.5\"/>"};
  srcb.innerHTML = S.map(s => `<div class="bub"><span class="orbi"><svg viewBox="0 0 24 24">${BI[s]}</svg></span><small>${s}</small></div>`).join('');
  const bubs = $$('.bub', srcb); let paths = [], live = false, pk = [], last = 0, sel = -1;
  function layout() {
    const pb = panel.getBoundingClientRect(), hb = $('#hub').getBoundingClientRect(); if (!pb.width) return;
    svg.setAttribute('viewBox', `0 0 ${pb.width} ${pb.height}`);
    const hx = hb.left - pb.left + hb.width / 2, hy = hb.top - pb.top;
    paths = bubs.map((b, i) => { const r = b.getBoundingClientRect(), x = r.left - pb.left + r.width / 2, y = r.bottom - pb.top, mid = y + (hy - y) * .45, ex = hx + (i - 2) * 22;
      return `M${x} ${y} L${x} ${mid - 12} Q${x} ${mid} ${x + Math.sign(ex - x) * 12} ${mid} L${ex - Math.sign(ex - x) * 12} ${mid} Q${ex} ${mid} ${ex} ${mid + 12} L${ex} ${hy}`; });
    svg.innerHTML = paths.map(d => `<path d="${d}"/>`).join('') + '<g id="pkg"></g>';
  }
  bubs.forEach((b, i) => b.onclick = () => { sel = sel === i ? -1 : i; bubs.forEach((x, j) => x.classList.toggle('on', j === sel)); const hv = $('#hubv');
    if (sel < 0) { count(hv, 12433, 700, v => '$' + Math.round(v).toLocaleString('en-US')); $('#hubl').textContent = 'Live feed'; $('.hub small').textContent = 'All accounts'; }
    else { $('.hub small').textContent = S[i]; count(hv, Math.abs(vals[i]), 700, v => (vals[i] < 0 ? '−$' : '$') + Math.round(v).toLocaleString('en-US')); $('#hubl').textContent = vals[i] < 0 ? 'Balance owed' : 'Live balance'; } });
  inView(panel, v => { live = v; if (v) layout(); }, .1); addEventListener('resize', layout);
  (function tick(t) { requestAnimationFrame(tick); if (!live || !vs[0].classList.contains('on')) return; const g = $('#pkg'); if (!g) return; const ps = $$('#wires path');
    if (t - last > 420) { last = t; pk.push({ i: sel >= 0 ? sel : Math.floor(Math.random() * S.length), t0: t }); }
    pk = pk.filter(p => t - p.t0 < 1500);
    g.innerHTML = pk.map(p => { const el = ps[p.i]; if (!el) return ''; const L = el.getTotalLength(), pt = el.getPointAtLength((t - p.t0) / 1500 * L); return `<circle cx="${pt.x}" cy="${pt.y}" r="3.5"/>`; }).join(''); })(0);
  // send
  const people = [['Clara', 'a1'], ['Owen', 'a2'], ['Henrik', 'a3'], ['Tomás', 'a4']]; let who = 0;
  $('#who').innerHTML = people.map((p, i) => `<button class="${i ? '' : 'on'}"><img src="img/${p[1]}.jpg" alt="">${p[0]}</button>`).join('');
  $$('#who button').forEach((b, i) => b.onclick = () => { who = i; $$('#who button').forEach((x, j) => x.classList.toggle('on', j === i)); });
  const r = $('#amtr'); r.oninput = () => $('#amt').textContent = '$' + r.value;
  $('#sendb').onclick = () => { const c = $('#coin'), s = $('#sent'); c.classList.remove('go'); s.classList.remove('on'); void c.offsetWidth; c.classList.add('go'); setTimeout(() => { s.textContent = `Sent $${r.value} to ${people[who][0]} ✓`; s.classList.add('on'); }, 700); setTimeout(() => s.classList.remove('on'), 3200); };
  // analyze
  const C = D.cats, T = C.reduce((a, c) => a + c.v, 0); $('#cats').innerHTML = C.map(c => `<li><i style="background:${c.c}"></i>${c.n}<b>$${c.v}</b></li>`).join('');
  function drawDonut(h) { let a = 0; const segs = C.map((c, i) => { const s = a; a += c.v / T * 100; return `${h < 0 || h === i ? c.c : '#ece9f3'} ${s}% ${a}%`; }); $('#donut').style.background = `conic-gradient(${segs.join(',')})`;
    $('#dl').textContent = h < 0 ? 'This month' : C[h].n; $('#dv').textContent = '$' + (h < 0 ? T : C[h].v).toLocaleString('en-US'); $('#donut').style.transform = h < 0 ? '' : 'scale(1.04)'; }
  $$('#cats li').forEach((l, i) => { l.onmouseenter = () => { drawDonut(i); l.classList.add('on'); }; l.onmouseleave = () => { drawDonut(-1); l.classList.remove('on'); }; l.onclick = () => drawDonut(i); });
  drawDonut(-1);
  requestAnimationFrame(() => setTab(0)); document.fonts && document.fonts.ready.then(() => setTab(+$('#ttabs button.on').dataset.t));
})();

/* ---------- card controls ---------- */
(() => {
  const vc = $('#vcard'), fz = $('#tfz'), lk = $('#tlk'), rd = $('#trd');
  const upd = () => { vc.classList.toggle('fz', fz.checked); vc.classList.toggle('lk', lk.checked);
    $('#cstate').textContent = (fz.checked ? 'Card frozen' : 'Card active') + (lk.checked ? ' · online payments locked' : '') + (rd.checked ? ' · round-ups on' : ' · round-ups off'); };
  [fz, lk, rd].forEach(x => x.onchange = upd); upd();
  if (FINE) { const cc = $('#ccard'); cc.addEventListener('pointermove', e => { const b = cc.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; vc.style.transform = `perspective(800px) rotateY(${x * 18}deg) rotateX(${-y * 14}deg)${fz.checked ? ' rotate(-2deg)' : ''}`; }); cc.addEventListener('pointerleave', () => vc.style.transform = ''); }
})();

/* ---------- process (pinned) ---------- */
(() => {
  const S = D.steps, sec = $('#process'), dots = $('#sdots'), cols = ['rgba(247,168,196,.75)', 'rgba(255,224,150,.8)', 'rgba(185,164,255,.75)', 'rgba(255,201,168,.8)'];
  dots.innerHTML = S.map((s, i) => `<b>0${i + 1}</b>`).join(''); const ds = $$('b', dots); let cur = -1;
  function show(k) { if (k === cur) return; cur = k; $$('#svis img').forEach((m, j) => m.classList.toggle('on', j === k));
    $('#stx').innerHTML = `<h3>Step ${k + 1}: ${S[k].t}</h3><p>${S[k].d}</p><ul>${S[k].l.map(l => `<li>${l}</li>`).join('')}</ul>`; }
  const tf = $('#tfill'); let tk2 = false, lp = -1;
  function upd() { tk2 = false; const r = sec.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return; const p = clamp(-r.top / (r.height - innerHeight), 0, 1), k = Math.min(3, Math.floor(p * 4));
    const w = Math.round(clamp(p * 1.1, 0, 1) * 1000) / 1000; if (w !== lp) { lp = w; tf.style.transform = `scaleX(${w})`; } ds.forEach((d, i) => d.classList.toggle('on', i <= k)); show(k); }
  ds.forEach((d, i) => d.onclick = () => { const top = sec.offsetTop + (sec.offsetHeight - innerHeight) * (i + .5) / 4; lenis ? lenis.scrollTo(top, { duration: 1.2 }) : scrollTo({ top, behavior: 'smooth' }); });
  ds.forEach(d => d.style.cursor = 'pointer');
  addEventListener('scroll', () => { if (!tk2) { tk2 = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
})();

/* ---------- voices (touch: tap to open) ---------- */
$$('.vc').forEach(v => v.addEventListener('click', () => { const on = !v.classList.contains('on'); $$('.vc').forEach(x => x.classList.remove('on')); v.classList.toggle('on', on); }));

/* ---------- pricing ---------- */
(() => {
  const P = D.plans, tb = $$('#ptog button'), ti = $('#ptogi');
  function set(m) { tb.forEach(b => b.classList.toggle('on', b.dataset.m === m)); const on = $('#ptog button.on'); ti.style.left = on.offsetLeft + 'px'; ti.style.width = on.offsetWidth + 'px';
    $$('.pl').forEach((el, i) => { const b = $('.pr b', el), nv = '$' + P[i][m]; if (b.textContent !== nv) { b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip'); setTimeout(() => b.textContent = nv, 220); } $('.pr small', el).textContent = m === 'm' ? 'per month' : 'per month, yearly'; }); }
  tb.forEach(b => b.onclick = () => set(b.dataset.m)); requestAnimationFrame(() => set('m')); document.fonts && document.fonts.ready.then(() => set($('#ptog button.on').dataset.m)); addEventListener('resize', () => set($('#ptog button.on').dataset.m));
})();

/* ---------- trust stats ---------- */
(() => {
  const S = [[2, 'M+', 'Active users', 0], [4.8, 'B', 'Tracked every month', 1, '$'], [4.9, '/5', 'Average app rating', 1]];
  $('#tstats').innerHTML = S.map((s, i) => `<div class="ts gl sp" data-r style="--i:${i}"><b>${s[4] || ''}0${s[1]}</b><span>${s[2]}</span></div>`).join('');
  $$('.ts').forEach((el, i) => { io.observe(el); let done = false; inView(el, v => { if (!v || done) return; done = true; const s = S[i]; count($('b', el), s[0], 1600, x => (s[4] || '') + x.toFixed(s[3]) + s[1]); }, .4); });
})();

/* ---------- cta + footer ---------- */
(() => {
  const c = $('#ctab'), g = $('#cglow');
  c.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); g.style.left = e.clientX - b.left + 'px'; g.style.top = e.clientY - b.top + b.height * .2 + 'px'; });
  c.addEventListener('pointerleave', () => { g.style.left = '50%'; g.style.top = '70%'; });
  const f = $('#fbig'); f.innerHTML = [...f.textContent].map(ch => `<span class="lt">${ch}</span>`).join(''); const ls = $$('.lt', f);
  f.addEventListener('pointermove', e => ls.forEach(l => { const b = l.getBoundingClientRect(), d = Math.abs(e.clientX - (b.left + b.width / 2)); l.style.transform = `translateY(${-Math.max(0, 1 - d / 260) * 30}px)`; }));
  f.addEventListener('pointerleave', () => ls.forEach(l => l.style.transform = ''));
})();
})();
