(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let VH = innerHeight; addEventListener('resize', () => VH = innerHeight);

  const lenis = new Lenis({ lerp: .1, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -70 }); } }));

  /* ---------- hero */
  $('#mark').innerHTML = 'LUNAE'.split('').map((c, i) => `<span style="animation-delay:${.08 * i}s">${c}</span>`).join('');
  const himg = $('.himg img');

  /* ---------- promise: one line at a time, a set floats beside it */
  const promise = $('#promise'), hs = $$('#pw h2'), fl = $$('#pfloat img');

  /* ---------- the studio: shape, length, finish, colour, art, all drawn live in SVG */
  const S = { shape: 'Almond', len: 1, finish: 'Chrome', col: 'Cherry', art: 'None' };
  const svg = $('#nails');
  const W = [36, 42, 46, 42, 34], ANG = [-26, -13, 0, 13, 26];
  const tipPath = (w, L, shape) => {
    const h = w / 2, s = L * .5;
    let tip;
    if (shape === 'Round') tip = `L${h},${-(L - h)} A${h},${h} 0 0 0 ${-h},${-(L - h)}`;
    else if (shape === 'Square') tip = `L${h},${-L + 5} Q${h},${-L} ${h - 5},${-L} L${-h + 5},${-L} Q${-h},${-L} ${-h},${-L + 5}`;
    else if (shape === 'Coffin') tip = `L${h},${-s} L${w * .3},${-L} L${-w * .3},${-L} L${-h},${-s}`;
    else if (shape === 'Stiletto') tip = `L${h},${-s} C${h},${-L * .8} ${w * .06},${-L * .96} 0,${-L - 8} C${-w * .06},${-L * .96} ${-h},${-L * .8} ${-h},${-s}`;
    else tip = `L${h},${-s} C${h},${-L * .86} ${w * .16},${-L} 0,${-L} C${-w * .16},${-L} ${-h},${-L * .86} ${-h},${-s}`;
    return `M${-h},0 Q0,9 ${h},0 ${tip} Z`;
  };
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; const f = v => clamp(Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k), 0, 255); return `rgb(${f(r)},${f(g)},${f(b)})`; };
  const rnd = (i) => { const x = Math.sin(i * 77.7 + 3.3) * 43758.5; return x - Math.floor(x); };
  const butterfly = (x, y, s, c) => `<g transform="translate(${x},${y}) scale(${s}) rotate(-12)" opacity=".95"><path d="M0,-1 C-4,-12 -16,-13 -14,-3 C-13,2 -6,2 0,0Z M0,-1 C4,-12 16,-13 14,-3 C13,2 6,2 0,0Z" fill="${c}" stroke="rgba(255,255,255,.8)" stroke-width=".7"/><path d="M0,0 C-3,3 -10,9 -8,12 C-6,13 -2,7 0,2Z M0,0 C3,3 10,9 8,12 C6,13 2,7 0,2Z" fill="${c}" opacity=".85" stroke="rgba(255,255,255,.7)" stroke-width=".6"/><path d="M0,-5 L0,9 M0,-5 L-3,-10 M0,-5 L3,-10" stroke="#2a1a1a" stroke-width="1" stroke-linecap="round" fill="none"/></g>`;
  const render = () => {
    const col = LN.colours.find(c => c[0] === S.col)[1], L0 = [56, 80, 106][S.len], f = S.finish;
    const light = shade(col, .55), dark = shade(col, -.45), mid = shade(col, .2);
    let defs = `<defs>
      <linearGradient id="gBase" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${dark}"/><stop offset=".35" stop-color="${col}"/><stop offset=".7" stop-color="${col}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
      <linearGradient id="gChrome" x1="0" y1="0" x2="1" y2=".2" gradientTransform="translate(0,0)"><stop offset="0" stop-color="${shade(col, -.6)}"/><stop offset=".28" stop-color="${col}"/><stop offset=".42" stop-color="${light}"/><stop offset=".48" stop-color="#fff"/><stop offset=".56" stop-color="${light}"/><stop offset=".75" stop-color="${col}"/><stop offset="1" stop-color="${shade(col, -.6)}"/></linearGradient>
      <linearGradient id="gPearl" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ffd6e8" stop-opacity=".55"/><stop offset=".35" stop-color="#cfe9ff" stop-opacity=".5"/><stop offset=".6" stop-color="#d8ffe9" stop-opacity=".45"/><stop offset="1" stop-color="#fff4d6" stop-opacity=".55"/></linearGradient>
      <linearGradient id="gCat" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="${light}" stop-opacity="0"/><stop offset=".38" stop-color="${mid}" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset=".62" stop-color="${mid}" stop-opacity=".25"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></linearGradient>
      <linearGradient id="gHi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <filter id="soft"><feGaussianBlur stdDeviation="1.2"/></filter><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
    </defs>`;
    let g = '';
    W.forEach((w0, i) => {
      const w = w0, L = L0 * (w / 42) * (i === 0 ? .82 : 1), d = tipPath(w, L, S.shape);
      const x = 260 + Math.sin(ANG[i] * Math.PI / 180) * 300, y = 360 - Math.cos(ANG[i] * Math.PI / 180) * 300 + 250 - 40;
      const id = 'c' + i;
      let fill = f === 'Chrome' ? 'url(#gChrome)' : f === 'Cat-eye' ? dark : 'url(#gBase)', op = f === 'Jelly' ? .62 : 1;
      let over = '';
      if (f === 'Pearl') over += `<path d="${d}" fill="url(#gPearl)"/>`;
      if (f === 'Cat-eye') over += `<g class="cat"><path d="M${-w * 1.2},${-L * .22} L${w * 1.2},${-L * .78}" stroke="${light}" stroke-opacity=".55" stroke-width="${w * .55}" filter="url(#glow)"/><path d="M${-w * 1.2},${-L * .22} L${w * 1.2},${-L * .78}" stroke="#fff" stroke-opacity=".9" stroke-width="${w * .12}" filter="url(#soft)"/></g>`;
      if (S.art === 'French') over += `<ellipse cx="0" cy="${-L - 4}" rx="${w * .75}" ry="${L * .32}" fill="#fbf8f3"/>`;
      if (S.art === 'Glitter') for (let k = 0; k < 22; k++) over += `<circle cx="${(rnd(i * 50 + k) - .5) * w}" cy="${-rnd(i * 70 + k) * L * .55 - L * .45}" r="${.6 + rnd(k + i) * 1.4}" fill="${k % 3 ? '#fff' : '#f3d48a'}" opacity="${.5 + rnd(k * 3) * .5}"/>`;
      if (S.art === 'Tortoise') for (let k = 0; k < 9; k++) over += `<ellipse cx="${(rnd(i * 9 + k) - .5) * w}" cy="${-rnd(i * 13 + k) * L}" rx="${4 + rnd(k) * 7}" ry="${3 + rnd(k + 2) * 6}" fill="${k % 2 ? '#2a140a' : '#a5642b'}" opacity=".75" filter="url(#soft)"/>`;
      if (S.art === 'Butterflies' && (i === 1 || i === 3)) over += butterfly(w * .05, -L * .55, w / 24, i === 1 ? '#f5c9dc' : '#cfe3ff');
      const hi = f === 'Matte' ? '' : `<path d="M${-w * .28},${-L * .2} C${-w * .3},${-L * .55} ${-w * .18},${-L * .8} ${-w * .06},${-L * .86}" stroke="url(#gHi)" stroke-width="${w * .13}" stroke-linecap="round" fill="none" opacity="${f === 'Jelly' ? .9 : .65}"/>`;
      const rim = `<path d="${d}" fill="none" stroke="rgba(255,255,255,${f === 'Matte' ? .08 : .22})" stroke-width="1"/>`;
      g += `<g class="nail" style="transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${ANG[i]}deg)"><clipPath id="${id}"><path d="${d}"/></clipPath><ellipse cx="0" cy="6" rx="${w * .6}" ry="5" fill="rgba(0,0,0,.45)" filter="url(#soft)"/><path d="${d}" fill="${fill}" opacity="${op}"/><g clip-path="url(#${id})">${over}${hi}</g>${rim}</g>`;
    });
    svg.innerHTML = defs + g;
    // estimate
    const base = LN.base[LN.lengths[S.len]], fin = LN.finishes.find(x => x[0] === f)[1], art = LN.arts.find(x => x[0] === S.art);
    const price = base[0] + fin + art[1], mins = base[1] + art[2] + (f === 'Cat-eye' ? 10 : 0);
    tween($('#price'), price, v => '€' + Math.round(v)); tween($('#time'), mins, v => Math.round(v) + ' min');
    const label = `${S.shape} · ${LN.lengths[S.len]} · ${S.col} ${f.toLowerCase()}${S.art !== 'None' ? ' · ' + S.art.toLowerCase() : ''}`;
    $('#sum').innerHTML = `Your set: <b>${label}</b>`;
    $('#wa').href = 'https://wa.me/0000000000?text=' + encodeURIComponent(`Hi Lena! I'd like to book this set: ${label} (about €${price}, ${mins} min).`);
    $('#lenv').textContent = LN.lengths[S.len];
    sheen();
  };
  const tw = new Map();
  const tween = (el, to, fmt) => { const from = tw.get(el) ?? to, st = performance.now(); tw.set(el, to); const f = now => { const t = clamp((now - st) / 500, 0, 1), v = from + (to - from) * (1 - Math.pow(1 - t, 3)); el.textContent = fmt(v); if (t < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const segs = (id, list, key, fmt = x => x) => { const el = $(id); el.innerHTML = list.map(x => `<button type="button" data-v="${fmt(x)}">${fmt(x)}</button>`).join(''); $$('button', el).forEach(b => b.onclick = () => { S[key] = b.dataset.v; sync(); render(); }); };
  segs('#shape', LN.shapes, 'shape'); segs('#finish', LN.finishes, 'finish', x => x[0]); segs('#art', LN.arts, 'art', x => x[0]);
  $('#col').innerHTML = LN.colours.map(([n, c]) => `<button type="button" data-v="${n}" title="${n}" aria-label="${n}" style="--c:${c}"></button>`).join('');
  $$('#col button').forEach(b => b.onclick = () => { S.col = b.dataset.v; sync(); render(); });
  $('#len').addEventListener('input', e => { S.len = +e.target.value; render(); });
  const sync = () => { $$('#shape button').forEach(b => b.classList.toggle('on', b.dataset.v === S.shape)); $$('#finish button').forEach(b => b.classList.toggle('on', b.dataset.v === S.finish)); $$('#art button').forEach(b => b.classList.toggle('on', b.dataset.v === S.art)); $$('#col button').forEach(b => b.classList.toggle('on', b.dataset.v === S.col)); $('#len').value = S.len; };
  // light moves across the nails with the cursor, or drifts on its own
  let lx = .5, ly = .4, tx = .5, ty = .4, hov = false;
  const stage = $('#stage');
  stage.addEventListener('pointermove', e => { const r = svg.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height; hov = true; });
  stage.addEventListener('pointerleave', () => hov = false);
  const sheen = () => { const c = $('#gChrome'), k = $('#gCat'); if (c) c.setAttribute('gradientTransform', `translate(${((lx - .5) * 1.1).toFixed(3)},0)`); if (k) k.setAttribute('gradientTransform', `translate(${((lx - .5) * .45).toFixed(3)},${((ly - .5) * .3).toFixed(3)})`); $$('.cat', svg).forEach(c => c.setAttribute('transform', `translate(${((lx - .5) * 22).toFixed(1)},${((ly - .5) * 26).toFixed(1)})`));
    $$('.nail', svg).forEach((n, i) => { n.style.translate = `${((lx - .5) * (i - 2) * 3).toFixed(1)}px ${((ly - .5) * 4).toFixed(1)}px`; }); };
  sync(); render();

  /* ---------- looks: drag to browse, tap to load into the studio */
  const track = $('#track');
  track.innerHTML = LN.looks.map((l, i) => `<div class="lk" data-i="${i}"><img src="img/${l.img}.webp" alt="${l.n}" loading="lazy"><div class="lb"><b>${l.n}</b><span>Try it</span></div></div>`).join('');
  let dn = null;
  track.addEventListener('pointerdown', e => { dn = { x: e.clientX, s: track.scrollLeft, moved: false }; track.classList.add('drag'); });
  addEventListener('pointermove', e => { if (!dn || e.pointerType !== 'mouse') return; const dx = e.clientX - dn.x; if (Math.abs(dx) > 5) dn.moved = true; track.scrollLeft = dn.s - dx; });
  addEventListener('pointerup', e => { if (!dn) return; track.classList.remove('drag'); const lk = e.target.closest && e.target.closest('.lk'); if (!dn.moved && lk) { Object.assign(S, LN.looks[+lk.dataset.i].set); sync(); render(); lenis.scrollTo('#studio', { offset: -70 }); } dn = null; });

  /* ---------- counters, menu, faq */
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const b = e.target, n = +b.dataset.n, s = b.dataset.s || '', st = performance.now(); const f = now => { const t = clamp((now - st) / 1400, 0, 1); b.textContent = Math.round(n * (1 - Math.pow(1 - t, 3))).toLocaleString() + s; if (t < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }), { threshold: .6 });
  $$('[data-n]').forEach(b => io.observe(b));
  $('#mlist').innerHTML = LN.menu.map(([a, b, c]) => `<li><b>${a}</b><span>${b}</span><em>${c}</em></li>`).join('');
  $('#qa').innerHTML = LN.faq.map(([q, a], i) => `<div class="qi"><button type="button"><span>0${i + 1}</span>${q}<i>+</i></button><div class="an"><div><p>${a}</p></div></div></div>`).join('');
  $$('.qi').forEach(x => $('button', x).onclick = () => { const o = x.classList.contains('open'); $$('.qi').forEach(y => y.classList.remove('open')); if (!o) x.classList.add('open'); });
  $('.qi').classList.add('open');

  /* ---------- one loop for scroll-driven bits */
  const loop = now => {
    const hr = himg.parentElement.getBoundingClientRect(); if (hr.bottom > 0) himg.style.transform = `scale(1.12) translateY(${(-hr.top / VH * 8).toFixed(2)}%)`;
    const pr = promise.getBoundingClientRect(), p = clamp(-pr.top / (pr.height - VH), 0, .999), k = Math.floor(p * hs.length);
    hs.forEach((h, i) => h.classList.toggle('on', i === k && pr.top < VH * .5 && pr.bottom > VH * .5));
    fl.forEach((f, i) => f.classList.toggle('on', i === k && pr.top < VH * .3 && pr.bottom > VH * .7));
    if (!hov) { const t = now / 1000; tx = .5 + Math.sin(t * .6) * .35; ty = .4 + Math.cos(t * .4) * .1; }
    lx += (tx - lx) * .08; ly += (ty - ly) * .08;
    const sr = stage.getBoundingClientRect(); if (sr.bottom > 0 && sr.top < VH) sheen();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
