(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const D = window.C, RM = matchMedia('(prefers-reduced-motion:reduce)').matches, FINE = matchMedia('(pointer:fine)').matches;
const P = Object.fromEntries(D.products.map(p => [p.id, p]));
const star = '<svg><use href="#i-star"/></svg>';
const stars = n => Array.from({ length: n }, () => star).join('');
$$('.stars').forEach(s => s.innerHTML = stars(5));

/* smooth scroll */
let lenis = null;
if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, smoothWheel: true }); const f = t => { lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f); }
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return; const h = a.getAttribute('href'); if (h.length < 2) return;
  e.preventDefault(); document.body.classList.remove('mopen'); const el = h === '#top' ? 0 : $(h);
  lenis ? lenis.scrollTo(el, { duration: 1.3, offset: el === 0 ? 0 : -80 }) : (el === 0 ? scrollTo({ top: 0, behavior: 'smooth' }) : el.scrollIntoView({ behavior: 'smooth' }));
});
$('#burger').addEventListener('click', () => document.body.classList.toggle('mopen'));

/* announcement */
const ann = D.announce.concat(D.announce, D.announce, D.announce);
$('#annrow').innerHTML = ann.map(a => `<span>${a}</span>`).join('');

/* hero: bubbles, tilt, video toggle */
const bub = $('#bubbles');
for (let i = 0; i < (innerWidth < 720 ? 10 : 18); i++) { const b = document.createElement('i'); const s = 6 + Math.random() * 18; b.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${9 + Math.random() * 10}s;animation-delay:${-Math.random() * 18}s;--dx:${(Math.random() - .5) * 60}px;opacity:${.4 + Math.random() * .5}`; bub.appendChild(b); }
const hc = $('#hcards'), pcv = $('#pcv'), pci = $('#pci');
if (FINE && !RM) {
  hc.addEventListener('pointermove', e => { const r = hc.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    pcv.style.setProperty('--mx', x * 16 + 'px'); pcv.style.setProperty('--my', y * 12 + 'px'); pci.style.setProperty('--mx', x * -22 + 'px'); pci.style.setProperty('--my', y * -16 + 'px'); });
  hc.addEventListener('pointerleave', () => [pcv, pci].forEach(p => { p.style.setProperty('--mx', '0px'); p.style.setProperty('--my', '0px'); }));
}
const hv = $('#hv'), vbtn = $('#vbtn');
vbtn.addEventListener('click', () => { if (hv.paused) { hv.play(); vbtn.innerHTML = '<svg><use href="#i-pause"/></svg>'; vbtn.setAttribute('aria-label', 'Pause video'); } else { hv.pause(); vbtn.innerHTML = '<svg><use href="#i-play"/></svg>'; vbtn.setAttribute('aria-label', 'Play video'); } });
new IntersectionObserver(es => { es[0].isIntersecting ? (vbtn.getAttribute('aria-label') === 'Pause video' && hv.play().catch(() => {})) : hv.pause(); }).observe(hv);

/* bag */
let bag = 0; const bagb = $('#bagb'), toast = $('#toast'); let tt;
function addToBag(name, n = 1) {
  bag += n; $('#bagn').textContent = bag; bagb.classList.add('has'); bagb.classList.remove('pop'); void bagb.offsetWidth; bagb.classList.add('pop');
  $('#toastt').textContent = `${name} added to bag`; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2200);
}

/* just-dropped popover */
const badge = $('#badge'), drop = $('#drop');
badge.addEventListener('click', e => { e.stopPropagation(); const o = !drop.classList.contains('on'); drop.classList.toggle('on', o); badge.setAttribute('aria-expanded', o); });
document.addEventListener('click', e => { if (!drop.contains(e.target)) { drop.classList.remove('on'); badge.setAttribute('aria-expanded', false); } });
$('#dropadd').addEventListener('click', () => { addToBag(D.drop.name); drop.classList.remove('on'); });

/* products */
const tagCls = t => t === 'New' ? 'n' : t === 'Award winner' ? 'a' : '';
$('#prods').innerHTML = D.products.map((p, i) => `<article class="prod up" style="--d:${i}"><div class="pimg"><img src="${p.img}" alt="${p.name}" loading="lazy">${p.tag ? `<span class="ptag ${tagCls(p.tag)}">${p.tag}</span>` : ''}</div><h3>${p.name}</h3><p class="ps">${p.sub}</p><p class="pr"><span class="stars">${stars(5)}</span><b>${p.rate}</b> ${p.rev} reviews</p><button class="add" data-id="${p.id}"><span>Add to bag</span><span>$${p.price}</span></button></article>`).join('');
$$('.add').forEach(b => b.addEventListener('click', () => { const p = P[b.dataset.id]; addToBag(p.name); b.classList.add('ok'); b.firstElementChild.textContent = 'Added'; setTimeout(() => { b.classList.remove('ok'); b.firstElementChild.textContent = 'Add to bag'; }, 1800); }));

/* needs */
$('#ovals').innerHTML = D.needs.map((n, i) => `<button class="ov up" style="--d:${i}" data-i="${i}"><div class="om"><img src="${n.img}" alt="" loading="lazy"></div><h3>${n.k}</h3><p>${n.s}</p></button>`).join('');
const match = $('#match');
$$('.ov').forEach(o => o.addEventListener('click', () => {
  $$('.ov').forEach(x => x.classList.toggle('on', x === o)); const n = D.needs[o.dataset.i], p = P[n.pick];
  match.innerHTML = `<img src="${p.img}" alt=""><div><small>Your match for ${n.k.toLowerCase()} skin</small><b>${p.name}</b><span>${p.sub}</span></div><button class="btn d sm" data-id="${p.id}">Add · $${p.price}</button>`;
  match.classList.remove('on'); void match.offsetWidth; match.classList.add('on');
  match.querySelector('button').addEventListener('click', () => addToBag(p.name));
}));

/* routine with live total */
const on = D.routine.map(() => true);
$('#rrow').innerHTML = D.routine.map((r, i) => { const p = P[r.id]; return `<button class="rc up" style="--d:${i}" data-i="${i}" aria-pressed="true"><span class="chk"><svg><use href="#i-check"/></svg></span><div class="ri"><img src="${p.img}" alt="" loading="lazy"></div><div class="rt"><small>Step ${i + 1}: ${r.step}</small><div class="rn"><b>${p.name}</b><span>$${p.price}</span></div></div></button>${i < 2 ? '<span class="op">+</span>' : '<span class="op eq">=</span>'}`; }).join('') +
  `<div class="tot up" style="--d:3"><small>Routine total</small><div class="tp"><b id="tnow">$79</b><s id="twas">$94</s></div><p id="tnote">Save $15, plus free shipping.</p><button class="btn" id="tadd">Add the routine · $79</button></div>`;
function total() {
  const sel = D.routine.filter((_, i) => on[i]).map(r => P[r.id]); const full = sel.reduce((a, p) => a + p.price, 0);
  const all = sel.length === 3; const now = all ? full - D.bundleSave : full;
  $('#tnow').textContent = '$' + now; $('#twas').textContent = all ? '$' + full : ''; $('#tnote').textContent = all ? `Save $${D.bundleSave}, plus free shipping.` : sel.length ? 'Add all three steps to save $15.' : 'Pick at least one step.';
  $('#tadd').textContent = sel.length ? `Add ${all ? 'the routine' : sel.length + ' item' + (sel.length > 1 ? 's' : '')} · $${now}` : 'Nothing selected';
}
$$('.rc').forEach(c => c.addEventListener('click', () => { const i = +c.dataset.i; on[i] = !on[i]; c.classList.toggle('off', !on[i]); c.setAttribute('aria-pressed', on[i]); total(); }));
$('#tadd').addEventListener('click', () => { const n = on.filter(Boolean).length; if (n) addToBag(n === 3 ? 'The Glow Routine' : `${n} item${n > 1 ? 's' : ''}`, n); });
total();

/* ingredients */
$('#ilist').innerHTML = D.ingredients.map(g => `<div class="ing"><div class="it"><b>${g.n}</b><span>${g.lvl}% of formulas</span></div><p>${g.p}</p><div class="lv"><i data-w="${g.lvl}"></i></div></div>`).join('');

/* reviews */
$('#rtrack').innerHTML = D.reviews.map((r, i) => `<article class="rv-c up" style="--d:${i}"><div><span class="stars">${stars(5)}</span><blockquote>"${r.q}"</blockquote></div><div class="wh"><b>${r.who}</b><span>${r.prod}</span><br><i>${r.skin}</i></div></article>`).join('');

/* journal */
$('#jgrid').innerHTML = D.journal.map((j, i) => `<a href="#journal" class="jc up" style="--d:${i}"><div class="jm"><img src="${j.img}" alt="" loading="lazy"><span class="jt">${j.min} min read</span></div><h3>${j.t}</h3><p>${j.p}</p><span class="rs">Read the story <svg><use href="#i-arrow"/></svg></span></a>`).join('');

/* signup */
$('#sform').addEventListener('submit', e => { e.preventDefault(); const f = e.target; f.innerHTML = '<p style="font:700 18px T">You\'re in. Check your inbox for 15% off.</p>'; });

/* reveals */
$$('.disp').forEach(h => { if (h.closest('.hero')) return; let i = 0; h.innerHTML = h.innerHTML.split(/(<br>)/).map(seg => seg === '<br>' ? seg : seg.split(' ').map(w => w ? `<span class="w"><span style="--i:${i++}">${w}</span></span>` : '').join(' ')).join(''); h.classList.add('split'); });
['.lede', '.ipic', '.itext .btn', '.match'].forEach(s => $$(s).forEach(el => { if (!el.classList.contains('match')) el.classList.add('up'); }));
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const t = e.target; t.classList.add('in'); io.unobserve(t); }), { threshold: 0, rootMargin: '0px 0px -10% 0px' });
$$('.up,.split').forEach(el => io.observe(el));
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { $$('.lv i').forEach((i, k) => setTimeout(() => i.style.width = i.dataset.w + '%', k * 150)); o.disconnect(); } }), { threshold: .3 }).observe($('#ilist'));

/* scroll: hero cards drift apart, ingredient photo parallax */
const ipic = $('.ipic img'), hero = $('#hero'); let tick = false;
function frame() {
  tick = false; const vh = innerHeight, y = scrollY;
  if (y < vh * 1.2 && !RM) { const k = y / vh; hc.style.transform = `translateY(${k * 60}px)`; pcv.style.rotate = `${k * 4}deg`; pci.style.rotate = `${k * -5}deg`; }
  const r = ipic.parentElement.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) ipic.style.transform = `translateY(${((r.top + r.height / 2) / vh - .5) * -8}%)`;
}
const req = () => { if (!tick) { tick = true; requestAnimationFrame(frame); } };
lenis ? lenis.on('scroll', req) : 0; addEventListener('scroll', req, { passive: true });

const ready = new Promise(r => { const im = new Image(); im.onload = im.onerror = r; im.src = 'img/hero-poster.jpg'; });
Promise.all([ready, new Promise(r => setTimeout(r, 200))]).then(() => document.body.classList.add('go'));
frame();
})();
