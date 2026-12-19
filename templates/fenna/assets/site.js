(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  let lastW = innerWidth; const setVh = () => root.style.setProperty('--vh', innerHeight / 100 + 'px'); setVh();
  addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; setVh(); } });
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
  const toastEl = $('#toast'); let tt = 0; const toast = m => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('on'), 2200); };
  let bag = 0; const addBag = (n, msg) => { bag += n; const b = $('#bagn'); b.textContent = bag; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); toast(msg); };

  /* ---------- dose ruler: % of daily value from 0 to 700 */
  const MAX = 700, H = [150, 96, 190, 60];
  let rl = ''; for (let v = 0; v <= MAX; v += 100) rl += `<span class="rl" style="left:${v / MAX * 100}%">${v}%</span>`;
  $('#rtrack').insertAdjacentHTML('beforeend', rl + FN.ing.map((g, i) => `<div class="mk" tabindex="0" style="left:${Math.max(.4, g.v / MAX * 100)}%;--c:${g.c};--h:${H[i]}px"><span class="st"></span><span class="dot"></span><div class="lb"><b>${g.n} · ${g.d}</b><span>${g.v ? g.v + '% of daily value' : 'Botanical, no daily value'}</span><span class="dt">${g.src}. ${g.why}</span></div></div>`).join(''));
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.disconnect(); } }), { threshold: .4 }).observe($('.ruler'));

  /* ---------- capsule fills layer by layer as you scroll */
  const fill = $('#fill'), capS = $('.capsule'), N = FN.ing.length, top = 20, bot = 500, span = bot - top;
  fill.innerHTML = FN.ing.map((g, i) => `<rect class="ly" x="20" width="180" fill="${g.c}" y="${bot}" height="0" data-i="${i}"/>`).join('');
  $('#clist').innerHTML = FN.ing.map(g => `<li style="--c:${g.c}"><i></i><div><b>${g.n}</b><small>${g.src}</small></div><span>${g.d}</span></li>`).join('');
  const rects = $$('#fill rect'), lis = $$('#clist li'); let lastK = -2;
  const capFx = () => {
    const r = capS.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / (capS.offsetHeight - innerHeight)));
    const per = span / N; let k = -1;
    rects.forEach((rc, i) => { const f = Math.max(0, Math.min(1, p * N * 1.08 - i)); const h = per * f; rc.setAttribute('height', h); rc.setAttribute('y', bot - i * per - h); if (f > .02) k = i; });
    lis.forEach((li, i) => li.classList.toggle('on', i <= k));
    $('#cpct').textContent = Math.round(Math.min(1, p * 1.08) * 100); $('#cap').style.setProperty('--rot', (-12 + p * 12) + 'deg');
    if (k !== lastK) { lastK = k; const g = FN.ing[k]; $('#ch').textContent = g ? `${g.n}, ${g.d}.` : 'Built layer by layer.'; $('#cp').textContent = g ? g.why : 'Scroll to fill the capsule. Each layer is one ingredient, with its source and why it is there.'; }
  };

  /* ---------- 30 morning tracker */
  const today = 19, days = 31, off = 1; /* month starts on a Tuesday */
  let cal = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<span class="h">${d}</span>`).join('') + '<span></span>'.repeat(off);
  for (let d = 1; d <= days; d++) cal += `<button type="button" class="day${d === today ? ' today' : ''}${d > today ? ' fut' : ''}" data-d="${d}" aria-pressed="false" aria-label="Day ${d}">${d}</button>`;
  $('#cal').innerHTML = cal;
  const done = new Set([4, 5, 6, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18]);
  const calDraw = () => { $$('.day').forEach(b => { const on = done.has(+b.dataset.d); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    let s = 0; for (let d = done.has(today) ? today : today - 1; d > 0 && done.has(d); d--) s++;
    $('#sk').textContent = s; $('#tot').textContent = done.size;
    $('#rmsg').textContent = done.has(today) ? (s >= 7 ? `${s} days straight. This is a habit now.` : 'Nice. Same time tomorrow.') : 'Tap today to keep the streak going.'; };
  $('#cal').addEventListener('click', e => { const b = e.target.closest('.day'); if (!b) return; const d = +b.dataset.d; done.has(d) ? done.delete(d) : done.add(d); calDraw(); });
  calDraw();

  /* ---------- family plan */
  const cnt = Object.fromEntries(FN.who.map(w => [w.k, w.v]));
  $('#frows').innerHTML = FN.who.map(w => `<div class="fr1"><div><b>${w.n}</b><small>${w.s} a day</small></div><div class="pips" id="p-${w.k}" aria-hidden="true"></div><div class="step"><button type="button" data-k="${w.k}" data-d="-1" aria-label="Fewer ${w.n}">−</button><output id="o-${w.k}"></output><button type="button" data-k="${w.k}" data-d="1" aria-label="More ${w.n}">+</button></div></div>`).join('');
  let planPrice = 0;
  const fam = () => { let caps = 0; FN.who.forEach(w => { caps += cnt[w.k] * w.dose; $('#o-' + w.k).textContent = cnt[w.k]; $('#p-' + w.k).innerHTML = `<i class="${w.dose < 1 ? 'h' : ''}"></i>`.repeat(cnt[w.k]); });
    const b = caps ? Math.ceil(caps * 30 / 60) : 0, full = b * FN.price, sub = $('#subsc').checked; planPrice = sub ? full * .85 : full;
    $('#fc').textContent = caps % 1 ? caps.toFixed(1) : caps; $('#fb').textContent = b; $('#fp').textContent = '$' + planPrice.toFixed(2); };
  $('#frows').addEventListener('click', e => { const b = e.target.closest('button[data-k]'); if (!b) return; cnt[b.dataset.k] = Math.max(0, Math.min(8, cnt[b.dataset.k] + +b.dataset.d)); fam(); });
  $('#subsc').addEventListener('change', fam); fam();
  $('#fadd').addEventListener('click', () => { const b = +$('#fb').textContent; if (!b) return toast('Add at least one person first'); addBag(b, `Family plan added · ${b} bottle${b > 1 ? 's' : ''} a month`); });

  /* ---------- shop */
  let pk = 1, freq = 'sub';
  $('#packs').innerHTML = FN.packs.map((p, i) => `<button type="button" role="radio" aria-checked="${i === 1}"><strong>${p.n}</strong><span class="pr"></span><small>${p.s}</small></button>`).join('');
  const shop = () => { const k = freq === 'sub' ? .85 : 1; $$('#packs button').forEach((b, i) => { const p = FN.packs[i], full = FN.price * p.q, now = p.p * k; b.setAttribute('aria-checked', i === pk); $('.pr', b).innerHTML = `$${now.toFixed(2)}${now < full ? `<s>$${full}</s>` : ''}`; }); $('#ap').textContent = '$' + (FN.packs[pk].p * k).toFixed(2); $$('.freq button').forEach(b => b.setAttribute('aria-checked', b.dataset.f === freq)); };
  $('#packs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pk = $$('#packs button').indexOf(b); shop(); } });
  $('.freq').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { freq = b.dataset.f; shop(); } });
  $('#add').addEventListener('click', () => addBag(FN.packs[pk].q, `${FN.packs[pk].n} added to your bag`)); shop();

  $('#faql').innerHTML = FN.faq.map((q, i) => `<div class="q"><button type="button" aria-expanded="false" aria-controls="fq${i}">${q[0]}</button><div class="a" id="fq${i}"><p>${q[1]}</p></div></div>`).join('');
  $('#faql').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const o = b.parentElement.classList.toggle('open'); b.setAttribute('aria-expanded', o); });

  /* ---------- scroll */
  const nav = $('#nav'), hf = $('.hfig');
  const onScroll = () => { nav.classList.toggle('solid', scrollY > 20); if (scrollY < innerHeight) hf.style.setProperty('--hs', 1.1 - Math.min(1, scrollY / innerHeight) * .1); capFx(); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();
