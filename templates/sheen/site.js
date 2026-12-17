(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const D = window.S, RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const ic = n => `<svg><use href="#i-${n}"/></svg>`;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = t => 1 - Math.pow(1 - t, 3);

/* smooth scroll */
let lenis = null;
if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, smoothWheel: true }); const f = t => { lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f); }
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return; const h = a.getAttribute('href'); if (h.length < 2) return;
  e.preventDefault(); document.body.classList.remove('mopen'); const el = h === '#top' ? 0 : $(h);
  lenis ? lenis.scrollTo(el, { duration: 1.4, offset: el === 0 ? 0 : -90 }) : (el === 0 ? scrollTo({ top: 0, behavior: 'smooth' }) : el.scrollIntoView({ behavior: 'smooth' }));
});
$('#burger').addEventListener('click', () => document.body.classList.toggle('mopen'));
/* a ripple wherever you tap */
if (!RM) document.addEventListener('pointerdown', e => { const r = document.createElement('i'); r.className = 'tap'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px'; document.body.appendChild(r); setTimeout(() => r.remove(), 900); });

/* ---------- hero post stack ---------- */
const stack = $('#stack');
stack.innerHTML = D.posts.map((p, i) => `<article class="post" data-i="${i}" aria-label="${p.user} post">
  ${p.type === 'video' ? `<video src="${p.src}" poster="${p.poster}" muted loop playsinline preload="auto"></video>` : `<img src="${p.src}" alt="" draggable="false">`}
  <div class="pt"><div class="pbar">${D.posts.map(() => '<i><b></b></i>').join('')}</div><div class="pu"><span><i class="av"></i>${p.user}</span><small>${p.app}</small></div></div>
  <div class="acts"><button class="lk" aria-label="Like">${ic('heart')}<span>${p.likes}</span></button><button aria-label="Comments">${ic('chat')}<span>${p.com}</span></button><button aria-label="Share">${ic('share')}<span>${p.shr}</span></button></div>
  <div class="pb"><span class="pv">${ic('play')}${p.views}</span><b>${p.cap}</b><span>${p.tags}</span></div></article>`).join('');
const posts = $$('.post', stack); let top = 0, cyc, prog = 0, last = performance.now();
const DUR = 5200;
function layout(dx = 0) {
  posts.forEach((p, i) => {
    const k = (i - top + posts.length) % posts.length;
    if (k === 0) { p.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; p.style.zIndex = 10; p.style.filter = 'none'; p.style.opacity = 1; }
    else { const s = k > 2 ? 2 : k, sg = k === 2 ? -1 : 1; p.style.transform = `translateX(${sg * (innerWidth < 700 ? 22 : 34)}px) translateY(${s * 8}px) rotate(${sg * 6}deg) scale(${1 - s * .05})`; p.style.zIndex = 10 - k; p.style.filter = `brightness(${1 - s * .12})`; p.style.opacity = k > 2 ? 0 : 1; }
    const v = p.querySelector('video'); if (v) { if (k === 0) v.play().catch(() => {}); else v.pause(); }
    p.querySelectorAll('.pbar b').forEach((b, j) => b.style.width = j < top ? '100%' : j === top ? '0%' : '0%');
  });
  const cur = D.posts[top]; $('#slikes').textContent = cur.likes;
}
function next(dir = 1) { top = (top + dir + posts.length) % posts.length; prog = 0; layout(); bumpViews(); }
layout();
function tick(t) { const dt = t - last; last = t; if (!dragging && !RM && heroOn) { prog += dt / DUR; const b = posts[top].querySelectorAll('.pbar b')[top]; if (b) b.style.width = Math.min(100, prog * 100) + '%'; if (prog >= 1) next(1); } requestAnimationFrame(tick); }
let heroOn = true; new IntersectionObserver(es => heroOn = es[0].isIntersecting).observe($('#hero'));
requestAnimationFrame(tick);
let dragging = false, sx = 0, dx = 0, moved = false;
stack.addEventListener('pointerdown', e => { if (e.target.closest('.acts')) return; dragging = true; moved = false; sx = e.clientX; dx = 0; posts[top].style.transition = 'none'; stack.setPointerCapture(e.pointerId); });
stack.addEventListener('pointermove', e => { if (!dragging) return; dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; layout(dx); });
const end = () => { if (!dragging) return; dragging = false; posts[top].style.transition = ''; if (Math.abs(dx) > 70) next(dx < 0 ? 1 : -1); else if (!moved) next(1); else layout(); };
stack.addEventListener('pointerup', end); stack.addEventListener('pointercancel', end);
stack.addEventListener('dblclick', e => { const p = e.target.closest('.post'); if (p) like(p, e); });
$$('.acts .lk', stack).forEach(b => b.addEventListener('click', e => { e.stopPropagation(); like(b.closest('.post'), null); }));
function like(p, e) {
  const b = p.querySelector('.lk'); b.classList.add('on');
  const h = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); h.setAttribute('viewBox', '0 0 24 24'); h.classList.add('burst'); h.innerHTML = '<use href="#i-heart"/>';
  const r = p.getBoundingClientRect(); h.style.left = (e ? e.clientX - r.left : r.width / 2) + 'px'; h.style.top = (e ? e.clientY - r.top : r.height / 2) + 'px'; p.appendChild(h); setTimeout(() => h.remove(), 800);
}

/* odometer */
const odo = $('#odo'); let views = D.views;
function fmt(n) { return n.toLocaleString('en-US'); }
function buildOdo(n) { odo.innerHTML = fmt(n).split('').map(c => c === ',' ? '<span class="c">,</span>' : `<span class="d"><span>${Array.from({ length: 10 }, (_, k) => `<i>${k}</i>`).join('')}</span></span>`).join(''); }
function setOdo(n) { const s = fmt(n).replace(/,/g, ''); $$('.d>span', odo).forEach((el, i) => el.style.transform = `translateY(-${(+s[i]) * 10}%)`); }
buildOdo(views); setTimeout(() => setOdo(views), 400);
function bumpViews() { views += 2000 + Math.floor(Math.random() * 9000); if (fmt(views).length !== odo.textContent.length) buildOdo(views); setOdo(views); const p = $('#splus'); p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }
setInterval(() => { if (heroOn && !RM) bumpViews(); }, 3800);

/* platforms */
const pl = D.platforms.concat(D.platforms);
$('#m1').innerHTML = pl.map((n, i) => `<span class="${i % 4 === 2 ? 'hot' : ''}"><i>${n[0]}</i>${n}</span>`).join('');
$('#m2').innerHTML = pl.slice().reverse().map((n, i) => `<span class="${i % 5 === 1 ? 'hot' : ''}"><i>${n[0]}</i>${n}</span>`).join('');

/* services */
$('#svc').innerHTML = D.services.map((s, i) => `<a href="#contact" class="sv up" style="--d:${i}"><img src="${s.img}" alt="" loading="lazy"><h3>${s.t}</h3><p>${s.p}</p><span class="ar">${ic('arrow')}</span></a>`).join('');

/* results */
const F = D.followers, W = 600, H = 200, mx = Math.max(...F);
const pts = F.map((v, i) => [i / (F.length - 1) * W, H - v / mx * (H - 16)]);
let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const cx = (x0 + x1) / 2; d += ` C${cx} ${y0} ${cx} ${y1} ${x1} ${y1}`; }
$('#fchart').innerHTML = `<defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8A5B" stop-opacity=".35"/><stop offset="1" stop-color="#FF8A5B" stop-opacity="0"/></linearGradient></defs>${[50, 100, 150].map(y => `<line class="gr" x1="0" x2="${W}" y1="${y}" y2="${y}"/>`).join('')}<path class="area" d="${d} L${W} ${H} L0 ${H}Z"/><path class="ln" pathLength="1" d="${d}"/><circle class="dt" cx="${pts[pts.length - 1][0]}" cy="${pts[pts.length - 1][1]}" r="6"/>`;
$('#fmon').innerHTML = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => `<span>${m}</span>`).join('');
$('#vbars').innerHTML = D.monthlyViews.map(v => `<i data-h="${v / 38 * 100}"></i>`).join('');
function countUp(el) { const to = +el.dataset.to, suf = el.dataset.suf || '', dec = +(el.dataset.dec || 0), t0 = performance.now(); const st = t => { const k = clamp((t - t0) / 1600); el.textContent = (to * ease(k)).toFixed(dec) + suf; if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); }
function resultsIn() { $$('.results .kp').forEach(countUp); $$('#vbars i').forEach((b, i) => setTimeout(() => b.style.height = b.dataset.h + '%', i * 90)); $('#ering').style.strokeDashoffset = 251 * (1 - D.engagement / 12); }

/* work */
$('#wgrid').innerHTML = D.work.map((w, i) => `<article class="wc up" style="--d:${i % 2}">${w.type === 'video' ? `<video src="${w.src}" poster="${w.poster}" muted loop playsinline autoplay preload="metadata"></video><span class="live"><i></i>LIVE CAMPAIGN</span>` : `<img src="${w.src}" alt="${w.name} campaign" loading="lazy">`}<span class="cat">${w.cat}</span><h3>${w.name}</h3><p>${w.p}</p><span class="kpi"><b>${w.k}</b>${w.kd}</span></article>`).join('');

/* process: dot follows scroll */
$('#steps').innerHTML = D.process.map((s, i) => `<div class="st"><span class="n">0${i + 1}</span><h3>${s.t}</h3><p>${s.p}</p></div>`).join('');
const proc = $('#process'), steps = $$('.st'), tfill = $('#tfill'), tdot = $('#tdot');

/* clients */
$('#qlist').innerHTML = D.quotes.map((q, i) => `<div class="qc up" style="--d:${i}"><span class="qi">${q.i}</span><div><p class="qn">${q.who}<span>${q.role}</span></p><q>${q.q}</q></div><span class="ql">${ic('heart')}${q.likes}</span></div>`).join('');
let qi = 0; const qcs = $$('.qc'); setInterval(() => { if (RM) return; qcs.forEach((c, i) => c.classList.toggle('on', i === qi)); qi = (qi + 1) % qcs.length; }, 2600);

/* pricing */
let q = 0;
function plans() { $('#plans').innerHTML = D.plans.map((p, i) => `<div class="pl up in ${p.hot ? 'hot' : ''}"><div class="ph"><h3>${p.n}</h3>${p.hot ? '<span class="pop">Most popular</span>' : ''}</div><p class="pd">${p.d}</p><div class="pp"><b>$${Math.round(p.m * (q ? .9 : 1)).toLocaleString('en-US')}</b><span>/ month${q ? ', billed quarterly' : ''}</span></div><ul>${p.f.map(f => `<li>${ic('check')}${f}</li>`).join('')}</ul><a href="#contact" class="btn ${p.hot ? 'p' : ''}">Book a call <span class="ar">${ic('arrow')}</span></a></div>`).join(''); }
plans();
$$('#tog button').forEach(b => b.addEventListener('click', () => { q = +b.dataset.q; $$('#tog button').forEach(x => x.classList.toggle('on', x === b)); plans(); }));

/* faq */
$('#qs').innerHTML = D.faq.map((f, i) => `<div class="q${i === 0 ? ' open' : ''}"><button aria-expanded="${i === 0}">${f.q}<i>${ic('plus')}</i></button><div class="qa"><div><p>${f.a}</p></div></div></div>`).join('');
$$('.q button').forEach(b => b.addEventListener('click', () => { const x = b.parentElement, o = !x.classList.contains('open'); $$('.q').forEach(y => { y.classList.remove('open'); y.firstElementChild.setAttribute('aria-expanded', false); }); if (o) { x.classList.add('open'); b.setAttribute('aria-expanded', true); } }));

/* cta ticker */
$('#trow').innerHTML = Array.from({ length: 8 }, () => '<span>FREE 30-MINUTE STRATEGY CALL</span><span>NO CONTRACTS</span>').join('');

/* reveals */
$$('.h2').forEach(h => { let i = 0; const walk = n => [...n.childNodes].forEach(ch => { if (ch.nodeType === 3) { const f = document.createDocumentFragment(); ch.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; } const o = document.createElement('span'); o.className = 'w'; o.innerHTML = `<span style="--i:${i++}">${w}</span>`; f.appendChild(o); }); ch.replaceWith(f); } else if (ch.nodeType === 1 && !ch.classList.contains('w')) walk(ch); }); walk(h); h.classList.add('split'); });
$$('.lede,.card,.qpost,.track,.whead .btn').forEach((el, i) => { el.classList.add('up'); });
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const t = e.target; t.classList.add('in'); if (t.classList.contains('big')) resultsIn(); io.unobserve(t); }), { threshold: 0, rootMargin: '0px 0px -10% 0px' });
$$('.up,.split').forEach(el => io.observe(el));
const vids = $$('.wc video'); new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())).observe(vids[0] || document.body);

/* scroll frame */
let tk = false;
function frame() {
  tk = false; const vh = innerHeight, r = proc.getBoundingClientRect();
  const k = clamp((vh * .7 - r.top) / (r.height * .8)); tfill.style.width = k * 100 + '%'; tdot.style.left = k * 100 + '%';
  steps.forEach((s, i) => s.classList.toggle('on', k >= i / 4));
}
const req = () => { if (!tk) { tk = true; requestAnimationFrame(frame); } };
lenis ? lenis.on('scroll', req) : 0; addEventListener('scroll', req, { passive: true }); frame();

setTimeout(() => document.body.classList.add('go'), 120);
})();
