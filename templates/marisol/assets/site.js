(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  const el = (t, a = {}, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  let VW = innerWidth, VH = innerHeight;
  addEventListener('resize', () => { VW = innerWidth; VH = innerHeight; });

  const lenis = new Lenis({ duration: 1.15, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: a.getAttribute('href') === '#top' ? 0 : -20 }); } }));

  /* ---------- hero */
  const word = $('#word');
  word.innerHTML = 'marisol'.split('').map(c => `<span>${c}</span>`).join('');
  const letters = $$('span', word);
  const crown = $('.crown'), aerial = $('.aerial'), hcopy = $('.hcopy'), hmeta = $('.hmeta'), hero = $('.hero'), nav = $('#nav');

  // soft cloud sprites, drawn once
  const cbox = $('#clouds');
  const sprite = (w, h, seed) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    let s = seed; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 46; i++) {
      const x = w * (.12 + r() * .76), y = h * (.35 + r() * .4), rad = h * (.16 + r() * .28);
      const gr = g.createRadialGradient(x, y, 0, x, y, rad);
      gr.addColorStop(0, 'rgba(255,248,240,.38)'); gr.addColorStop(.55, 'rgba(255,244,232,.16)'); gr.addColorStop(1, 'rgba(255,240,228,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill();
    }
    return c;
  };
  // two pre-painted cloud banks (left and right) that part on scroll
  const bank = (seed, spots) => {
    const c = document.createElement('canvas'); c.width = 900; c.height = 560; const g = c.getContext('2d');
    spots.forEach(([x, y, w], i) => { const sp = sprite(420, 204, seed * 31 + i * 7); g.drawImage(sp, x * 900, y * 560, w * 900, w * 900 * 204 / 420); });
    cbox.appendChild(c); return c;
  };
  const clouds = [
    { c: bank(3, [[.05, .36, .72], [.22, .4, .72], [.05, .04, .6], [.3, .18, .6]]), side: -1, ph: 1, x: -.02 },
    { c: bank(9, [[.2, .36, .74], [.06, .4, .72], [.34, .04, .6], [.08, .18, .6]]), side: 1, ph: 2, x: .42 }
  ];
  clouds.forEach(o => { Object.assign(o.c.style, { left: o.x * 100 + '%', top: '8%', width: '62%' }); });

  let t0 = performance.now(), last = -1;
  const heroTick = now => {
    const r = hero.getBoundingClientRect();
    const span = hero.offsetHeight - VH;
    const p = clamp(-r.top / span);
    const t = (now - t0) / 1000;
    if (r.bottom > 0) {
      const x = smooth(.3, .62, p);
      crown.style.transform = `scale(${1.04 + p * .32})`;
      crown.style.opacity = 1 - x;
      aerial.style.opacity = x;
      aerial.style.transform = `scale(${1.3 - .26 * smooth(.3, 1, p)})`;
      clouds.forEach((o, i) => {
        const part = smooth(.05, .55, p);
        const back = smooth(.75, 1, p) * .5;
        const dx = Math.sin(t * .05 + o.ph) * 2.4 + o.side * part * 70;
        o.c.style.transform = `translate3d(${dx}vw,${-p * 14 + Math.sin(t * .07 + o.ph * 2) * 1}vh,0) scale(${1 + part * .5})`;
        o.c.style.opacity = clamp(.55 - part * .5 + back);
      });
      hcopy.style.transform = `translate3d(0,${-p * 34}vh,0)`;
      hcopy.style.opacity = 1 - smooth(.04, .3, p);
      hmeta.style.opacity = 1 - smooth(.02, .2, p);
      letters.forEach((l, i) => {
        const d = smooth(.4 + i * .03, .62 + i * .03, p);
        l.style.transform = `translate3d(0,${d * 40}%,0)`;
        l.style.opacity = 1 - d;
      });
          }
    const solid = r.bottom < 80;
    if (solid !== last) { nav.classList.toggle('solid', solid); last = solid; }
    requestAnimationFrame(heroTick);
  };
  // intro rise
  letters.forEach((l, i) => l.animate([{ transform: 'translate3d(0,70%,0)', opacity: 0 }, { transform: 'translate3d(0,0,0)', opacity: 1 }], { duration: 1300, delay: 200 + i * 70, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards', composite: 'add' }));
  requestAnimationFrame(heroTick);

  /* ---------- statement words */
  const stmt = $('#stmt');
  stmt.innerHTML = stmt.textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
  const sw = $$('span', stmt);
  const stmtTick = () => {
    const r = stmt.getBoundingClientRect();
    const p = clamp((VH * .85 - r.top) / (r.height + VH * .35));
    const n = Math.round(p * sw.length);
    sw.forEach((s, i) => s.classList.toggle('on', i < n));
  };

  /* ---------- counters */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    $$('b[data-n]', e.target).forEach(b => {
      const n = +b.dataset.n, s = b.dataset.s || '', plain = 'plain' in b.dataset, st = performance.now();
      const step = now => { const k = clamp((now - st) / 1600), v = Math.round(n * (1 - Math.pow(1 - k, 3))); b.textContent = (plain ? v : v.toLocaleString()) + s; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }), { threshold: .4 });
  io.observe($('#stats'));

  /* ---------- residences */
  const tabs = $('#tabs'), plan = $('#plan'), tip = $('#ptip');
  plan.setAttribute('viewBox', '0 0 600 450');
  M.residences.forEach((r, i) => { const b = document.createElement('button'); b.textContent = r.tab; b.setAttribute('role', 'tab'); b.onclick = () => showRes(i); tabs.appendChild(b); });
  const showRes = i => {
    const r = M.residences[i];
    $$('button', tabs).forEach((b, j) => b.classList.toggle('on', i === j));
    plan.innerHTML = '';
    const wall = el('rect', { x: 30, y: 30, width: 540, height: 370, rx: 18, fill: 'none', stroke: '#1E1C19', 'stroke-width': 4, class: 'draw', style: '--l:1830' }, plan);
    el('path', { d: 'M30 410 Q300 452 570 410', class: 'ter draw', style: '--l:560' }, plan);
    const tl = el('text', { x: 300, y: 440, 'text-anchor': 'middle', 'font-size': 12, fill: '#B98A57' }, plan); tl.textContent = 'Garden terrace';
    r.rooms.forEach(([n, x, y, w, h], k) => {
      const g = el('g', { class: 'rm' }, plan);
      const re = el('rect', { x, y, width: w, height: h, rx: 6, class: 'draw', style: `--l:${2 * (w + h)};animation-delay:${.15 + k * .06}s` }, g);
      const t = el('text', { x: x + w / 2, y: y + h / 2 + 4 }, g); t.textContent = n;
      const pick = () => { $$('.rm', plan).forEach(q => q.classList.remove('on')); g.classList.add('on'); tip.textContent = `${n} · approx. ${Math.round(w * h / 300)} m²`; };
      g.addEventListener('mouseenter', pick); g.addEventListener('click', pick);
    });
    tip.textContent = 'Tap a room';
    $('#rname').textContent = r.name; $('#rdesc').textContent = r.desc; $('#rfrom').textContent = r.from;
    $('#rspec').innerHTML = r.spec.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    const sp = $('.spec'); sp.classList.remove('swap'); void sp.offsetWidth; sp.classList.add('swap');
  };
  showRes(0);

  /* ---------- floors */
  const tower = $('#tower'), FLOORS = 52;
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const fdata = [];
  const top = 70, bot = 630, fh = (bot - top) / FLOORS;
  el('path', { class: 'crownp', d: `M78 ${top} Q80 ${top - 46} 120 ${top - 52} L150 ${top - 52} Q178 ${top - 50} 184 ${top - 22} L184 ${top}Z`, 'stroke-width': 1 }, tower);
  for (let i = 1; i <= FLOORS; i++) {
    const y = bot - i * fh;
    const bulge = Math.sin(i * .2) * 7 + Math.sin(i * .07) * 5;
    const w = 132 - i * .22 + bulge * .8, x0 = 130 - w / 2 + bulge * .4;
    const type = i <= 24 ? 'Two bedroom' : i <= 38 ? 'Three bedroom' : i <= 46 ? 'Sky villa' : 'Penthouse';
    const homes = i <= 24 ? 3 : i <= 38 ? 2 : 1;
    const avail = i < 4 ? 0 : Math.max(0, Math.round(rnd() * homes * 1.4) - (rnd() > .6 ? 1 : 0));
    const view = i <= 14 ? 'Bay and gardens' : i <= 28 ? 'Bay and old town' : i <= 40 ? 'Open water, four sides' : 'Above the cloud line';
    const price = i <= 24 ? 1.4 + i * .02 : i <= 38 ? 2.2 + (i - 24) * .04 : i <= 46 ? 4.8 + (i - 40) * .12 : null;
    fdata[i] = { type, homes, avail: i < 4 ? 0 : avail, view, price, res: i < 4 };
    const g = el('g', { class: 'fl ' + (i < 4 ? 'so' : avail ? 'av' : 'so') }, tower);
    el('path', { d: `M${x0} ${y + fh - 1.6} Q${x0 - 4} ${y + fh / 2} ${x0 + 6} ${y + .6} L${x0 + w - 6} ${y + .6} Q${x0 + w + 6} ${y + fh / 2} ${x0 + w} ${y + fh - 1.6}Z`, stroke: '#cdbba4', 'stroke-width': .6 }, g);
    el('rect', { x: 0, y, width: 260, height: fh, fill: 'transparent' }, g);
    const pick = () => setFloor(i);
    g.addEventListener('mouseenter', pick); g.addEventListener('click', pick);
    g.dataset.i = i;
  }
  el('line', { x1: 20, y1: bot + 4, x2: 240, y2: bot + 4, stroke: '#1E1C19', 'stroke-width': 1 }, tower);
  const setFloor = i => {
    const d = fdata[i];
    $$('.fl', tower).forEach(g => g.classList.toggle('on', +g.dataset.i === i));
    $('#fnum').textContent = String(i).padStart(2, '0');
    if (d.res) {
      $('#ftype').textContent = 'Lobby and services'; $('#favail').textContent = 'Residents only'; $('#fview').textContent = 'Arrival court'; $('#fprice').textContent = 'Not for sale';
      $('#fbar').style.width = '0%'; $('#fnote').textContent = 'Concierge, parcel room and the arrival court.';
      return;
    }
    $('#ftype').textContent = d.type;
    $('#favail').textContent = d.avail ? `${d.avail} of ${d.homes}` : 'Sold';
    $('#fview').textContent = d.view;
    $('#fprice').textContent = d.price ? '$' + d.price.toFixed(1) + 'M' : 'On request';
    $('#fbar').style.width = (d.avail / d.homes * 100) + '%';
    $('#fnote').textContent = d.avail ? `${d.homes - d.avail} reserved on this level` : 'Ask to join the waiting list for this level';
  };
  setFloor(38);

  /* ---------- amenities */
  const alist = $('#alist'), aimgs = $('#aimgs');
  M.amen.forEach((a, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<div class="lv">${a.lvl}</div><h3>${a.name}</h3><p>${a.text}</p>`;
    li.onclick = () => lenis.scrollTo(aimgs.children[i], { offset: -VH * .2 });
    alist.appendChild(li);
    const d = document.createElement('div'); d.className = 'aimg';
    d.innerHTML = `<img src="img/a${a.crop}.webp" alt="${a.name}" loading="lazy"><span class="glass3d gdk">${a.lvl} · ${a.name}</span>`;
    aimgs.appendChild(d);
  });
  const lis = $$('li', alist), ais = $$('.aimg', aimgs);
  let curA = -1;
  const amenTick = () => {
    let best = 0, bd = 1e9;
    ais.forEach((a, i) => {
      const r = a.getBoundingClientRect();
      if (r.bottom > -100 && r.top < VH + 100) {
        const c = (r.top + r.height / 2 - VH / 2) / VH;
        a.firstElementChild.style.transform = `scale(1.15) translate3d(0,${c * -8}%,0)`;
      }
      const dd = Math.abs(r.top + r.height / 2 - VH / 2); if (dd < bd) { bd = dd; best = i; }
    });
    if (best !== curA) { curA = best; lis.forEach((l, i) => l.classList.toggle('on', i === best)); }
  };

  /* ---------- location map */
  const map = $('#map');
  el('path', { class: 'land', d: 'M0 0 L520 0 L520 70 Q430 96 360 74 Q300 52 230 86 Q150 120 80 96 Q30 80 0 100Z' }, map);
  el('path', { class: 'land', d: 'M0 420 L0 330 Q70 300 130 330 Q190 362 250 340 Q320 312 380 352 Q450 396 520 360 L520 420Z' }, map);
  el('path', { class: 'land', d: 'M228 214 Q246 186 280 194 Q312 202 306 230 Q298 258 266 254 Q232 250 228 214Z' }, map);
  const H = [266, 222];
  const pins = [[150, 78], [330, 186], [440, 60], [120, 330], [400, 352]];
  const routes = pins.map(([x, y]) => el('path', { class: 'route', d: `M${H[0]} ${H[1]} Q${(H[0] + x) / 2 + (y - H[1]) * .25} ${(H[1] + y) / 2 - (x - H[0]) * .25} ${x} ${y}` }, map));
  pins.forEach(([x, y], i) => { const g = el('g', { class: 'pin' }, map); el('circle', { cx: x, cy: y, r: 4.5 }, g); const t = el('text', { x: x + 10, y: y + 4 }, g); t.textContent = M.times[i][0]; });
  const hg = el('g', { class: 'home' }, map);
  el('circle', { cx: H[0], cy: H[1], r: 10, class: 'r', 'stroke-width': 1.5 }, hg);
  el('circle', { cx: H[0], cy: H[1], r: 6, fill: '#B98A57' }, hg);
  const ht = el('text', { x: H[0], y: H[1] + 26, 'text-anchor': 'middle', 'font-size': 12, fill: '#1E1C19' }, hg); ht.textContent = 'Marisol';
  const times = $('#times');
  M.times.forEach(([n, t, how], i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${n}</span><b>${t}</b><small>${how}</small>`;
    const on = () => { $$('li', times).forEach((q, j) => q.classList.toggle('on', j === i)); routes.forEach((r, j) => r.classList.toggle('on', j === i)); };
    li.addEventListener('mouseenter', on); li.addEventListener('click', on);
    times.appendChild(li);
  });
  times.firstElementChild.dispatchEvent(new Event('mouseenter'));

  /* ---------- quote parallax */
  const qbg = $('.qbg'), quote = $('.quote');
  const qTick = () => { const r = quote.getBoundingClientRect(); if (r.bottom > 0 && r.top < VH) qbg.style.transform = `translate3d(0,${((r.top + r.height / 2) - VH / 2) / VH * -12}%,0)`; };

  const loop = () => { stmtTick(); amenTick(); qTick(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})();
