(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const D = window.M;
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const FINE = matchMedia('(pointer:fine)').matches;
const MOB = () => innerWidth <= 760;

/* smooth scroll: eased wheel/trackpad; touch keeps the phone's own momentum */
let lenis = null;
if (window.Lenis && !RM) {
  lenis = new Lenis({ lerp: .085, smoothWheel: true, wheelMultiplier: .95 });
  const f = t => { lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f);
}
const go = h => { const el = h === '#top' ? 0 : $(h); if (el === null) return; lenis ? lenis.scrollTo(el, { duration: 1.4 }) : (el === 0 ? scrollTo({ top: 0, behavior: 'smooth' }) : el.scrollIntoView({ behavior: 'smooth' })); };
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const h = a.getAttribute('href'); if (h.length < 2) return;
  e.preventDefault(); document.body.classList.remove('mopen'); go(h);
});

/* menu */
$('#burger').addEventListener('click', () => document.body.classList.toggle('mopen'));
addEventListener('keydown', e => { if (e.key === 'Escape') { document.body.classList.remove('mopen'); closeFilm(); } });

/* ---------- HERO light switch ---------- */
const stage = $('#hstage');
const L = D.light;
L.forEach(l => { const i = new Image(); i.src = l.img; i.alt = ''; i.decoding = 'async'; stage.appendChild(i); });
const imgs = $$('img', stage), lts = $$('.lt');
let cur = 0, lt0 = performance.now(), autoL = !RM, heroOn = true;
const DUR = 6000;
function setLight(i) {
  cur = i; lt0 = performance.now();
  imgs.forEach((im, k) => { im.style.transition = 'opacity 1.6s cubic-bezier(.4,0,.2,1)'; im.style.opacity = k === 0 ? 1 : (k <= i ? 1 : 0); });
  lts.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i); b.style.setProperty('--p', 0); });
}
lts.forEach((b, k) => b.addEventListener('click', () => { autoL = false; setLight(k); }));
new IntersectionObserver(es => { heroOn = es[0].isIntersecting; }).observe($('#hero'));
function heroLoop(t) {
  if (heroOn && autoL) {
    const p = Math.min(1, (t - lt0) / DUR); lts[cur].style.setProperty('--p', p);
    if (p >= 1) setLight((cur + 1) % L.length);
  }
  requestAnimationFrame(heroLoop);
}
const paint = () => setLight(0);

/* ---------- stats ---------- */
$('#stats').innerHTML = D.stats.map(s => `<div class="stat rv"><b data-n="${s.n}" data-s="${s.suf}">0${s.suf}</b><p>${s.label}</p></div>`).join('');
function count(el) { const n = +el.dataset.n, s = el.dataset.s, t1 = performance.now(); const st = t => { const k = Math.min(1, (t - t1) / 1600), e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(n * e) + s; if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); }

/* ---------- projects ---------- */
$('#stack').innerHTML = D.projects.map((p, i) => `
<article class="panel" data-i="${i}">
  <div class="pimg"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
  <span class="idx">${String(i + 1).padStart(2, '0')} / ${String(D.projects.length).padStart(2, '0')}</span>
  <div class="pin">
    <div class="ptop"><small>${p.type} · ${p.year}</small><h3>${p.name.replace(' ', '<br>')}</h3></div>
    <div class="pbot"><p>${p.text}</p>
      <div class="spec gl dk"><button aria-expanded="false"><span>Spec sheet · ${p.place}</span><i>+</i></button>
        <div class="sbody"><div><dl><div><dt>Area</dt><dd>${p.area.toLocaleString()} m²</dd></div><div><dt>Build</dt><dd>${p.weeks} wks</dd></div><div><dt>Year</dt><dd>${p.year}</dd></div><div><dt>Type</dt><dd style="font:400 15px/1.6 S">${p.type}</dd></div></dl>
        <div class="mats"><small>Palette</small>${p.mats.map(c => `<i style="background:${c}"></i>`).join('')}</div></div></div>
      </div>
    </div>
  </div>
</article>`).join('');
$$('.spec>button').forEach(b => b.addEventListener('click', () => { const s = b.parentElement; s.classList.toggle('open'); b.setAttribute('aria-expanded', s.classList.contains('open')); }));
const panels = $$('.panel');

/* ---------- materials ---------- */
const picked = new Set(['trav', 'oak']);
$('#swatches').innerHTML = D.materials.map(m => `<button class="sw" data-id="${m.id}" aria-pressed="false"><img src="${m.img}" alt="${m.name}" loading="lazy"><span class="tag gl dk"><b>${m.name}</b><i>+</i></span></button>`).join('');
function board() {
  const sel = D.materials.filter(m => picked.has(m.id));
  $$('.sw').forEach(b => { const on = picked.has(b.dataset.id); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  $('#bimgs').innerHTML = sel.length ? sel.map(m => `<div class="bi"><img src="${m.img}" alt=""></div>`).join('') : '<div class="empty">Tap a material to start a palette</div>';
  $('#bname').textContent = sel.length ? sel.map(m => m.name).join(' + ') : 'Nothing picked yet';
  $('#bchips').innerHTML = sel.map(m => `<i style="background:${m.c}"></i>`).join('');
  $('#bspec').innerHTML = sel.map(m => `<div><dt>${m.name}</dt><dd>${m.origin}<br><span style="color:var(--mut)">${m.finish}</span></dd></div>`).join('');
}
$$('.sw').forEach(b => b.addEventListener('click', () => { const id = b.dataset.id; picked.has(id) ? picked.delete(id) : picked.add(id); board(); }));
board();

/* ---------- services ---------- */
$('#panels').innerHTML = D.services.map((s, i) => `<div class="sp${i === 0 ? ' on' : ''}" tabindex="0" role="button" aria-label="${s.title}"><img src="${s.img}" alt="" loading="lazy"><span class="sn">${s.n}</span><div class="svt gl dk"><small>${s.sub}</small><h3>${s.title}</h3><p>${s.text}</p></div></div>`).join('');
const sps = $$('.sp'); const setSp = el => sps.forEach(x => x.classList.toggle('on', x === el));
sps.forEach(el => { el.addEventListener('click', () => setSp(el)); el.addEventListener('keydown', e => { if (e.key === 'Enter') setSp(el); }); if (FINE) el.addEventListener('mouseenter', () => setSp(el)); });

/* ---------- process ---------- */
$('#steps').innerHTML = D.process.map(s => `<div class="step rv"><div class="sh"><span class="num">${s.n}</span><small>${s.wk}</small></div><h3>${s.title}</h3><p>${s.text}</p></div>`).join('');
const planp = $('#planp'); let plen = 3000;
try { plen = planp.getTotalLength(); } catch (e) { }
planp.style.setProperty('--len', plen); planp.style.setProperty('--off', plen);

/* ---------- stories ---------- */
let si = 0;
const simg = $('#simg'), sq = $('#squote');
function story(i, first) {
  si = (i + D.stories.length) % D.stories.length; const s = D.stories[si];
  const im = new Image(); im.src = s.img; im.alt = s.project; im.className = 'old'; simg.appendChild(im);
  requestAnimationFrame(() => requestAnimationFrame(() => { im.classList.remove('old'); }));
  setTimeout(() => { $$('img', simg).slice(0, -1).forEach(x => x.remove()); }, 1700);
  const html = `<div class="sq-top"><small>${s.project} · ${s.place}</small><span class="stars">★★★★★ <b style="color:#fff;font:500 13px J;margin-left:6px">${s.rate}</b></span></div><blockquote>“${s.q}”</blockquote><div class="who"><div><b>${s.who}</b><small>${s.role}</small></div><small>${String(si + 1).padStart(2, '0')}</small></div>`;
  if (first) sq.innerHTML = html; else { sq.classList.add('swap'); setTimeout(() => { sq.innerHTML = html; sq.classList.remove('swap'); }, 350); }
  $('#scount').textContent = `${String(si + 1).padStart(2, '0')} / ${String(D.stories.length).padStart(2, '0')}`;
}
story(0, true);
$('#sprev').addEventListener('click', () => story(si - 1)); $('#snext').addEventListener('click', () => story(si + 1));
let sx = null; simg.addEventListener('pointerdown', e => sx = e.clientX); simg.addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 40) story(si + (e.clientX < sx ? 1 : -1)); sx = null; });

/* ---------- faq ---------- */
$('#qs').innerHTML = D.faq.map((f, i) => `<div class="q${i === 0 ? ' open' : ''}"><button aria-expanded="${i === 0}">${f.q}<i>+</i></button><div class="qa"><div><p>${f.a}</p></div></div></div>`).join('');
$$('.q button').forEach(b => b.addEventListener('click', () => { const q = b.parentElement, o = !q.classList.contains('open'); $$('.q').forEach(x => { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', false); }); if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', true); } }));

/* film: a day in the room */
const fm = $('#filmm'), fst = $('#fstage'); let ft = null;
fst.innerHTML = L.map(l => `<img src="${l.img}" alt="">`).join('');
function playFilm() {
  fm.classList.add('on'); fm.setAttribute('aria-hidden', false); lenis && lenis.stop();
  const fi = $$('img', fst); let k = 0; const t1 = performance.now();
  const show = () => { fi.forEach((x, j) => x.classList.toggle('on', j === k)); $('#fcapt').textContent = `${L[k].t} · ${L[k].label}`; };
  show(); clearInterval(ft);
  ft = setInterval(() => { const el = (performance.now() - t1) / 1000; $('#fprog').style.width = Math.min(100, el / 21 * 100) + '%'; const nk = Math.min(2, Math.floor(el / 7)); if (nk !== k) { k = nk; show(); } if (el > 21) closeFilm(); }, 100);
}
function closeFilm() { if (!fm.classList.contains('on')) return; fm.classList.remove('on'); fm.setAttribute('aria-hidden', true); clearInterval(ft); lenis && lenis.start(); }
$('#filmbtn').addEventListener('click', playFilm); $('#fclose').addEventListener('click', closeFilm); fm.addEventListener('click', e => { if (e.target === fm) closeFilm(); });

/* ---------- strip + footer word ---------- */
const strip = D.strip.concat(D.strip);
$('#srow').innerHTML = strip.map(s => `<figure><img src="${s}" alt="" loading="lazy"></figure>`).join('');
$('#fword').innerHTML = D.brand.split('').map((c, i) => `<span style="transition-delay:${i * 60}ms">${c}</span>`).join('');

/* ---------- scroll animation setup ---------- */
$$('.big,.huge').forEach(h => {
  let i = 0;
  const walk = n => [...n.childNodes].forEach(ch => {
    if (ch.nodeType === 3) {
      const parts = ch.textContent.split(/(\s+)/); const f = document.createDocumentFragment();
      parts.forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; } const o = document.createElement('span'); o.className = 'sw-w'; o.innerHTML = `<span style="--i:${i++}">${w}</span>`; f.appendChild(o); });
      ch.replaceWith(f);
    } else if (ch.nodeType === 1 && ch.tagName !== 'BR') walk(ch);
  });
  walk(h); h.classList.add('split');
});
const scrubEl = $('.sintro');
if (scrubEl) { scrubEl.classList.add('scrub'); scrubEl.classList.remove('rv'); scrubEl.innerHTML = scrubEl.textContent.trim().split(/\s+/).map(w => `<span class="wd">${w}</span>`).join(' '); }
const wds = scrubEl ? $$('.wd', scrubEl) : [];
const stag = (sel) => $$(sel).forEach((el, i) => { el.classList.add('up'); el.style.setProperty('--d', i % 4); });
stag('.stat'); stag('.sw'); stag('.sp'); stag('.q'); stag('.fcol');
$('#board') && $('#board').classList.add('up');
$('#story') && $('#story').classList.add('up');
$('#strip') && 0;

/* ---------- reveals ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const t = e.target; t.classList.add('in'); io.unobserve(t);
  $$('b[data-n]', t).forEach(count);
}), { threshold: 0, rootMargin: '0px 0px -10% 0px' });
$$('.rv,.clip,#fword,.split,.up,.strip').forEach(el => io.observe(el));

/* ---------- scroll scenes ---------- */
const hd = $('#hd'), hero = $('#hero'), sfig = $('.sfig img'), ptrack = $('#ptrack');
let lastY = 0, ticking = false;
function onScroll() {
  ticking = false;
  const y = scrollY, vh = innerHeight;
  // header colour + hide on scroll down
  const darkZones = [hero, $('#work'), $('#services'), $('#contact')];
  const probe = 40; let dark = false;
  for (const z of darkZones) { const r = z.getBoundingClientRect(); if (r.top <= probe && r.bottom >= probe) { dark = true; break; } }
  if (document.body.classList.contains('mopen')) dark = true;
  hd.classList.toggle('light', !dark);
  hd.classList.toggle('hide', y > lastY && y > vh * .8 && !document.body.classList.contains('mopen'));
  lastY = y;
  // hero: image drifts slower, copy lifts and fades
  if (y < vh * 1.2) {
    const k = Math.min(1, y / vh);
    stage.style.transform = y > 2 ? `translateY(${k * 22}%) scale(${1 + k * .06})` : '';
    $('.hcopy').style.transform = `translateY(${k * -18}vh)`; $('.hcopy').style.opacity = 1 - k * 1.3;
    $('.lights').style.opacity = $('.hside').style.opacity = hero.classList.contains('go') ? 1 - k * 2 : '';
  }
  // intro words light up as you read down
  if (wds.length) { const r = scrubEl.getBoundingClientRect(); const k = Math.max(0, Math.min(1, (vh * .85 - r.top) / (vh * .55))); const n = Math.round(k * wds.length); wds.forEach((w, i) => w.classList.toggle('lit', i < n)); }
  // project text slides as each panel arrives
  panels.forEach(p => { const r = p.getBoundingClientRect(); const k = Math.max(0, Math.min(1, r.top / vh)); const pin = p.querySelector('.pin'); pin.style.transform = `translateY(${k * 12}vh)`; pin.style.opacity = 1 - k * .9; });
  // stat image parallax
  if (sfig && !MOB()) { const r = sfig.parentElement.getBoundingClientRect(); const p = (r.top + r.height / 2 - vh / 2) / vh; sfig.style.transform = `translateY(${p * -8}%)`; }
  // stacked panels: shrink the one being covered
  panels.forEach((p, i) => {
    const nx = panels[i + 1]; const img = p.firstElementChild;
    if (!nx) { img.style.transform = ''; return; }
    const r = nx.getBoundingClientRect(); const k = Math.max(0, Math.min(1, 1 - r.top / vh));
    img.style.transform = `scale(${1 - k * .08})`; img.style.filter = k > 0 ? `brightness(${1 - k * .45})` : '';
  });
  // plan line
  if (!MOB()) { const r = ptrack.getBoundingClientRect(); const k = Math.max(0, Math.min(1, (vh * .85 - r.top) / (r.height + vh * .3))); planp.style.setProperty('--off', plen * (1 - k)); }
}
const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
lenis ? lenis.on('scroll', req) : 0; addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);

/* ---------- loader ---------- */
document.documentElement.classList.add('loading');
const first = imgs[0];
const ready = new Promise(r => { if (first.complete) r(); else { first.onload = first.onerror = r; } });
Promise.all([ready, new Promise(r => setTimeout(r, 1300))]).then(() => {
  $('#loader').classList.add('out'); document.documentElement.classList.remove('loading');
  setTimeout(() => hero.classList.add('go'), 120); setTimeout(() => { stage.style.transition = 'none'; }, 2700); setTimeout(() => $('#loader').remove(), 1100);
  $$('.hero .rv').forEach(e => e.classList.add('in'));
});
paint(); onScroll(); requestAnimationFrame(heroLoop);
})();
