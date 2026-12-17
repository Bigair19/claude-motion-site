(() => {
const D = window.EL, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, FINE = matchMedia('(pointer:fine)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, ease = t => 1 - Math.pow(1 - t, 3);
const eur = (v, c = '€') => c + Math.round(v).toLocaleString('en-US');
const inView = (el, cb, th = .25) => new IntersectionObserver(es => es.forEach(e => cb(e.isIntersecting)), { threshold: th }).observe(el);
const count = (el, to, dur, fmt) => { const t0 = performance.now(); (function s(t) { const p = clamp((t - t0) / dur, 0, 1); el.textContent = fmt(to * ease(p)); if (p < 1) requestAnimationFrame(s); })(t0); };
const secP = el => { const r = el.getBoundingClientRect(); return clamp((innerHeight - r.top) / (r.height + innerHeight), 0, 1); };

/* ---------- smooth scroll, nav, reveal ---------- */
let lenis = null;
if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .08, smoothWheel: true, syncTouch: true, syncTouchLerp: .08 }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'), t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); $('#mnav').classList.remove('on'); $('#burger').classList.remove('on'); lenis && lenis.start(); lenis ? lenis.scrollTo(t, { offset: -30, duration: 1.6 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
$('#burger').onclick = () => { const on = $('#mnav').classList.toggle('on'); $('#burger').classList.toggle('on', on); lenis && (on ? lenis.stop() : lenis.start()); };
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
$$('[data-r]').forEach(el => { if (!el.closest('.hin')) io.observe(el); });
if (FINE) {
  document.addEventListener('pointermove', e => { const g = e.target.closest && e.target.closest('.sp'); if (!g) return; const b = g.getBoundingClientRect(); g.style.setProperty('--mx', e.clientX - b.left + 'px'); g.style.setProperty('--my', e.clientY - b.top + 'px'); }, { passive: true });
  $$('.mag').forEach(m => { m.addEventListener('pointermove', e => { const b = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * .2}px,${(e.clientY - b.top - b.height / 2) * .3}px)`; }); m.addEventListener('pointerleave', () => m.style.transform = ''); });
  $$('.tilt').forEach(t => { t.addEventListener('pointermove', e => { if (!t.classList.contains('in')) return; const b = t.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; t.style.transform = `perspective(1100px) rotateX(${-y * 5}deg) rotateY(${x * 7}deg) translateY(-4px)`; }); t.addEventListener('pointerleave', () => t.style.transform = ''); });
}

/* ---------- vault dial rings (svg) ---------- */
function buildDial(svg, rings) {
  svg.setAttribute('viewBox', '-500 -500 1000 1000');
  svg.innerHTML = rings.map((R, ri) => {
    let s = `<g class="ring" data-i="${ri}"><circle r="${R}"/>`;
    for (let a = 0; a < 360; a += 2) { const big = a % 10 === 0, len = big ? 16 : 7, rad = a * Math.PI / 180, x1 = Math.sin(rad) * R, y1 = -Math.cos(rad) * R, x2 = Math.sin(rad) * (R - len), y2 = -Math.cos(rad) * (R - len);
      s += `<line class="tk${big ? ' b' : ''}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
      if (ri === 0 && a % 15 === 0) s += `<text x="${(Math.sin(rad) * (R - 34)).toFixed(1)}" y="${(-Math.cos(rad) * (R - 34)).toFixed(1)}" text-anchor="middle" dominant-baseline="middle" transform="rotate(${a} ${(Math.sin(rad) * (R - 34)).toFixed(1)} ${(-Math.cos(rad) * (R - 34)).toFixed(1)})">${String(a).padStart(3, '0')}</text>`; }
    return s + '</g>';
  }).join('');
  return $$('.ring', svg);
}
function driveDial(svg, host, opts = {}) {
  const rings = buildDial(svg, opts.rings || [480, 400, 330, 270]); let rot = 0, v = 0, drag = false, lx = 0, live = true;
  inView(host, x => live = x, 0);
  if (opts.drag) {
    host.addEventListener('pointerdown', e => { if (e.target.closest('a,button,.cardstage')) return; drag = true; lx = e.clientX; });
    addEventListener('pointermove', e => { if (!drag) return; v = (e.clientX - lx) * .25; lx = e.clientX; });
    addEventListener('pointerup', () => drag = false);
  }
  (function f() { requestAnimationFrame(f); if (!live) return; const sp = scrollY * (opts.k || .06);
    if (!drag) v *= .94; rot += v + (RM ? 0 : .02);
    rings.forEach((g, i) => g.setAttribute('transform', `rotate(${((i % 2 ? -1 : 1) * (rot + sp) * (1 + i * .35)).toFixed(2)})`)); })();
}
driveDial($('#hdial'), $('#hero'), { drag: true });
driveDial($('#fdial'), $('#cta'), { k: .03 });
driveDial($('#cdial'), $('#chatw'), { rings: [480, 420, 360], k: .02 });

/* ---------- hero: title + flipping metal card ---------- */
const h1 = $('#h1'); let wi = 0;
[...h1.children].forEach(s => { s.innerHTML = s.textContent.split(' ').map(w => `<span class="w" style="transition-delay:${(wi++) * 110}ms">${w}</span>`).join(' '); });
setTimeout(() => { h1.classList.add('in'); $$('.hin [data-r]').forEach(e => e.classList.add('in')); }, 150);
(() => {
  const st = $('#cardstage'), fl = $('#flip'), faces = $$('.face', fl); let extra = 0, ry = 0, rx = 0, tx = 0, ty = 0, live = true; const t0 = performance.now();
  inView(st, v => live = v, 0);
  st.addEventListener('click', () => { extra += 180; $('#flipi').style.opacity = 0; });
  if (FINE) addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
  (function f(t) { requestAnimationFrame(f); if (!live) return;
    const r = st.getBoundingClientRect(), q = clamp((innerHeight * .9 - r.top) / (innerHeight * .9), 0, 1), intro = ease(clamp((t - t0 - 700) / 1400, 0, 1));
    const target = q * 180 + extra + tx * 24; ry = lerp(ry, target, .08); rx = lerp(rx, 14 - q * 10 - ty * 14, .08);
    fl.style.transform = `translateY(${(1 - intro) * 120}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${(-4 + q * 4).toFixed(2)}deg)`; fl.style.opacity = intro;
    const sh = 120 - ((ry % 360 + 360) % 180) / 180 * 150; faces.forEach(x => $('.sheen', x).style.setProperty('--sh', sh + '%')); })(t0);
})();

/* ---------- logos + idea + quote word reveals ---------- */
$('#lgs').innerHTML = D.companies.map(c => `<span>${c}</span>`).join('');
function wordReveal(el, text, splitAt) {
  const words = text.split(' '); let soft = false;
  el.innerHTML = words.map((w, i) => { const h = `<span class="w${soft ? ' s' : ''}">${w}</span>`; if (splitAt && w.endsWith(splitAt)) soft = true; return h; }).join(' ');
  const ws = $$('.w', el);
  const upd = () => { const b = el.getBoundingClientRect(), p = clamp((innerHeight * .82 - b.top) / (b.height + innerHeight * .35), 0, 1), n = Math.round(p * ws.length * 1.05); ws.forEach((w, i) => w.classList.toggle('on', i < n)); };
  addEventListener('scroll', upd, { passive: true }); upd();
}
wordReveal($('#idea-t'), D.idea, 'strangers.');
wordReveal($('#qt'), '“' + D.quote.q + '”', 'euro.');
$('#qn').textContent = D.quote.n; $('#qr').textContent = D.quote.r;

/* ---------- feature cards ---------- */
(() => {
  const E = D.entities, tot = E.reduce((a, e) => a + e[1], 0), cols = ['#d8c39a', '#8f877a', '#4a453d'];
  $('#ents').innerHTML = E.map((e, i) => `<li><i style="background:${cols[i]}"></i>${e[0]}<b class="num">${eur(e[1], e[2])}</b></li>`).join('');
  $$('#sbar i').forEach((x, i) => x.style.background = cols[i]);
  let done = false; inView($('#ents'), v => { if (!v || done) return; done = true; count($('#entot'), 8214090, 1800, x => eur(x)); $$('#sbar i').forEach((x, i) => x.style.width = (E[i][1] / tot * 100) + '%'); }, .4);
  $('#ladder').innerHTML = D.ladder.map(l => `<div><i></i>${l[0]}</div>`).join('');
  let d2 = false; inView($('#ladder'), v => { if (!v || d2) return; d2 = true; $$('#ladder i').forEach((x, i) => setTimeout(() => x.style.height = D.ladder[i][1] * 100 + '%', i * 140)); count($('#earned'), 184220.18, 2000, x => '€' + x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })); }, .4);
})();

/* ---------- dashboard ---------- */
(() => {
  const K = D.kpi; let done = false;
  inView($('.kpis'), v => { if (!v || done) return; done = true; count($('#k1'), K.net, 1800, x => eur(x)); count($('#k2'), K.cash, 1800, x => eur(x)); count($('#k3'), K.treasury, 1800, x => eur(x)); count($('#k4'), K.credit, 1800, x => eur(x)); }, .3);
  $('#nwgrid').innerHTML = [40, 95, 150, 205].map(y => `<line x1="0" x2="600" y1="${y}" y2="${y}"/>`).join('');
  const path = (a, k = 1) => { const mn = 2, mx = 13.5; const pts = a.map((v, i) => [i / (a.length - 1) * 600, 210 - (v * k - mn) / (mx - mn) * 190]);
    let d = `M${pts[0][0]} ${pts[0][1].toFixed(1)}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], cx = ((x0 + x1) / 2).toFixed(1); d += ` C${cx} ${y0.toFixed(1)} ${cx} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`; } return [d, pts[pts.length - 1]]; };
  const pad = (a, n) => { const out = []; for (let i = 0; i < n; i++) { const f = i / (n - 1) * (a.length - 1), j = Math.floor(f), k = f - j; out.push(a[j] + ((a[j + 1] ?? a[j]) - a[j]) * k); } return out; };
  const bs = $$('#per button'), pi = $('#peri');
  function set(k) { bs.forEach(b => b.classList.toggle('on', b.textContent === k)); const on = $('#per button.on'); pi.style.left = on.offsetLeft + 'px'; pi.style.width = on.offsetWidth + 'px';
    const s = pad(D.series[k], 14), [d, end] = path(s), [dc] = path(s.map((v, i) => v * .62 + Math.sin(i) * .15));
    $('#nwl').style.d = `path("${d}")`; $('#nwa').style.d = `path("${d} L600 220 L0 220 Z")`; $('#nwc').style.d = `path("${dc}")`; $('#nwd').setAttribute('cx', end[0]); $('#nwd').setAttribute('cy', end[1]); }
  bs.forEach(b => b.onclick = () => set(b.textContent)); requestAnimationFrame(() => set('1Y')); document.fonts && document.fonts.ready.then(() => set($('#per button.on').textContent));
  const A = D.alloc, cols = ['#d8c39a', '#8f877a', '#4a453d'];
  const donut = h => { let a = 0; $('#donut').style.background = `conic-gradient(${A.map((x, i) => { const s = a; a += x[1]; return `${h < 0 || h === i ? cols[i] : '#26231f'} ${s}% ${a - .6}%, transparent ${a - .6}% ${a}%`; }).join(',')})`; $('#donut').style.transform = h < 0 ? '' : 'scale(1.05) rotate(4deg)'; };
  $('#alg').innerHTML = A.map((x, i) => `<li><i style="background:${cols[i]}"></i>${x[0]}<b>${x[1]}%</b></li>`).join('');
  $$('#alg li').forEach((l, i) => { l.onmouseenter = () => donut(i); l.onmouseleave = () => donut(-1); }); donut(-1);
  $$('#side a').forEach(a => a.addEventListener('click', () => { $('#side b').outerHTML = `<a>${$('#side b').textContent}</a>`; }));
})();

/* ---------- banker: pixel portrait + live chat ---------- */
(() => {
  const B = D.banker; $('#bn').textContent = B.n; $('#br').textContent = B.r;
  $('#bstats').innerHTML = `<dt>Members</dt><dd>${B.members}</dd><dt>Avg. reply</dt><dd>${B.reply}</dd><dt>Languages</dt><dd>${B.lang}</dd>`;
  const cv = $('#pdot'), cx = cv.getContext('2d'), P = D.pdots, N = 40;
  let t0 = performance.now();
  (function draw(t) { cx.clearRect(0, 0, 80, 80); const k = clamp((t - t0) / 1600, 0, 1);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const v = P[y * N + x] / 255, r = v * .95 * (k > (x + y) / (2 * N) ? 1 : 0); if (r < .12) continue; cx.fillStyle = `rgba(216,195,154,${.35 + v * .65})`; cx.fillRect(x * 2, y * 2, 1.7 * r, 1.7 * r); }
    if (k < 1) requestAnimationFrame(draw); })(t0);
  const box = $('#msgs'), ty = $('#typing'); let run = false;
  async function play() { if (run) return; run = true;
    while (true) { box.innerHTML = '';
      for (const [w, m] of D.chat) { if (w === 'bk') { ty.classList.add('on'); await new Promise(r => setTimeout(r, 1400)); ty.classList.remove('on'); }
        const el = document.createElement('div'); el.className = 'm ' + w; el.textContent = m; box.appendChild(el); requestAnimationFrame(() => el.classList.add('in')); await new Promise(r => setTimeout(r, 1500)); }
      await new Promise(r => setTimeout(r, 4000)); } }
  inView($('#chatw'), v => v && play(), .35);
})();

/* ---------- vault: scroll turns the combination ---------- */
(() => {
  const V = D.vault; $('#vl').innerHTML = V.map(v => `<div class="vr"><b><i></i>${v[0]}</b><span>${v[1]}</span></div>`).join('');
  const rows = $$('.vr'), dial = $('#vdial'), ring = $('#vring circle'), amt = $('#vamt'), st = $('#vst'), sec = $('#vault');
  const turns = [[0, 0], [.3, 230], [.55, 90], [.8, 300], [1, 300]];
  function upd() { const p = clamp((secP(sec) - .18) / .5, 0, 1); let a = 0;
    for (let i = 1; i < turns.length; i++) if (p <= turns[i][0]) { const [p0, a0] = turns[i - 1], [p1, a1] = turns[i]; a = a0 + (a1 - a0) * ease((p - p0) / (p1 - p0 || 1)); break; }
    dial.style.transform = `rotate(${a.toFixed(1)}deg)`; ring.style.strokeDasharray = `${(p * 100).toFixed(1)} 100`;
    amt.textContent = '€' + (Math.round(p * 10 * 10) / 10).toFixed(p < .999 ? 1 : 0) + 'M';
    rows.forEach((r, i) => r.classList.toggle('on', p >= (i + .5) / (V.length + .5)));
    st.classList.toggle('ok', p >= .999); st.textContent = p >= .999 ? 'Unlocked' : 'Locked'; }
  addEventListener('scroll', upd, { passive: true }); upd();
})();

/* ---------- membership: assets slider qualifies a tier ---------- */
(() => {
  const T = D.tiers; $('#tiers').innerHTML = T.map(t => `<div class="tr gl sp" data-r><div class="tt"><span>${t.n}</span>${t.hot ? '<em>Most members</em>' : ''}</div><b>€${t.min >= 1e6 ? t.min / 1e6 + 'M' : t.min / 1e3 + 'k'}</b><small>in assets to join</small><a href="#cta" class="btn ${t.hot ? 'w' : 'o'}">${t.cta}</a><ul>${t.f.map(f => `<li>${f}</li>`).join('')}</ul></div>`).join('');
  $$('#tiers [data-r]').forEach(e => io.observe(e));
  const r = $('#asr'), tr = $$('.tr');
  function upd() { const v = +r.value, n = Math.round(100000 * Math.pow(200, v / 100) / 10000) * 10000; r.style.setProperty('--f', v + '%');
    $('#asv').textContent = n >= 1e6 ? '€' + (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace('.0', '') + 'M' : '€' + Math.round(n / 1e3) + 'k';
    let q = -1; T.forEach((t, i) => { if (n >= t.min) q = i; }); tr.forEach((el, i) => { el.classList.toggle('q', i === q); el.classList.toggle('dim', i > q); }); }
  r.addEventListener('input', upd); upd();
})();

/* ---------- faq ---------- */
$('#qs').innerHTML = D.faq.map(([a, b], i) => `<div class="qi${i ? '' : ' on'}"><button aria-expanded="${!i}">${a}<i></i></button><div class="qa2"><p>${b}</p></div></div>`).join('');
$$('.qi').forEach(it => $('button', it).onclick = () => { const on = !it.classList.contains('on'); $$('.qi').forEach(x => { x.classList.remove('on'); $('button', x).setAttribute('aria-expanded', 'false'); }); if (on) { it.classList.add('on'); $('button', it).setAttribute('aria-expanded', 'true'); } });

/* ---------- footer: dot-matrix wordmark that lights up ---------- */
(() => {
  const G = { E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'], L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'], D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'], R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'], I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'], N: ['10001', '11001', '10101', '10101', '10011', '10001', '10001'] };
  const cv = $('#fdots'), cx = cv.getContext('2d'); let pts = [], W, H, mx = -999, my = -999, live = false, cell;
  function layout() { const dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sub = 3, word = 'ELDRIN', cols = word.length * 6 - 1; cell = Math.min(W / (cols * sub), H / (7 * sub)); const ox = (W - cols * sub * cell) / 2; pts = [];
    [...word].forEach((ch, ci) => G[ch].forEach((row, y) => [...row].forEach((v, x) => { if (v !== '1') return; for (let sy = 0; sy < sub; sy++) for (let sx = 0; sx < sub; sx++) if ((sx + sy + x + y) % 2 === 0 || Math.random() < .45) pts.push({ x: ox + ((ci * 6 + x) * sub + sx) * cell, y: (y * sub + sy) * cell, g: 0 }); }))); }
  layout(); addEventListener('resize', layout);
  cv.addEventListener('pointermove', e => { const b = cv.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; }); cv.addEventListener('pointerleave', () => mx = my = -999);
  inView(cv, v => live = v, 0); const t0 = performance.now();
  (function f(t) { requestAnimationFrame(f); if (!live) return; cx.clearRect(0, 0, W, H); const R = cell * 9, sweep = ((t - t0) / 3500 % 1.4) * W;
    pts.forEach(p => { const d = Math.hypot(p.x - mx, p.y - my), s = Math.abs(p.x - sweep) < cell * 4 ? .5 : 0; p.g = lerp(p.g, Math.max(d < R ? 1 - d / R : 0, s), .15);
      const sz = cell * (.72 + p.g * .28); cx.fillStyle = p.g > .05 ? `rgba(${lerp(110, 232, p.g) | 0},${lerp(102, 210, p.g) | 0},${lerp(90, 160, p.g) | 0},1)` : '#6e665a'; cx.fillRect(p.x, p.y - p.g * 3, sz, sz); }); })(t0);
})();
})();
