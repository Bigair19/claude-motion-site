/* LOBB. — Rally Capsule 01. All content comes from data.js */
(() => {
const D = window.LB, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const money = n => '£' + n.toFixed(n % 1 ? 2 : 0);
const store = { get(k, d) { try { const v = localStorage.getItem('lobb_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('lobb_' + k, JSON.stringify(v)); } catch (e) {} } };
const arrow = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const flipIc = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const cdHTML = () => ['Days', 'Hrs', 'Min', 'Sec'].map(l => `<div class="screen"><span class="led" data-u="${l}">00</span><span class="m">${l}</span></div>`).join('');

/* ---------- markup ---------- */
const court = `<svg class="court" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#111114" stroke-width="2">
<path d="M360 330 L1080 330 L1380 900 L60 900 Z" stroke-opacity=".18"/><path d="M450 330 L340 900 M990 330 L1100 900" stroke-opacity=".14"/>
<path d="M410 450 L1030 450" stroke-opacity=".14"/><path d="M720 450 L720 900" stroke-opacity=".14"/><path d="M300 560 L1140 560" stroke-opacity=".22" stroke-width="5" stroke-dasharray="2 10"/></svg>`;

const tape = cls => `<div class="tape ${cls || ''}"><img src="img/o-cassette.webp" alt="" width="760" height="478"><i class="reel a"></i><i class="reel b"></i>
<div class="label"><b>LOBB. Capsule 01</b><span class="m">Side A · 90 min</span></div></div>`;

document.getElementById('app').innerHTML = `
<header class="nav">
  <a class="logo" href="#top" aria-label="LOBB. home"><i class="ball"></i><b>${D.brand}</b></a>
  <nav class="links" aria-label="Main"><a href="#shop">Shop</a><a href="#story">Story</a><a href="#mix">Mixtape</a><a href="#fit">Fit</a><a href="#faq">FAQ</a></nav>
  <button class="bagb" id="bagb" aria-label="Open bag">Bag <span id="bagn">0</span></button>
</header>

<section class="hero" id="top">
  ${court}
  <div class="wrap hgrid">
    <div>
      <span class="kick m"><i></i>${D.hero.kicker}</span>
      <h1 class="hl x"><span class="ln"><span>${D.hero.lines[0]}</span></span><span class="ln"><span>${D.hero.lines[1]}</span><b class="lane tri" style="--h:auto"></b></span></h1>
      <p class="hsub">${D.hero.sub}</p>
      <div class="cta"><a class="btn" href="#shop">Shop the capsule <i>${arrow}</i></a><a class="btn l" href="#drop">Drop countdown</a></div>
    </div>
    <div class="board" aria-label="Drop scoreboard">
      <div class="bhead"><div class="rivets"><i></i><i></i></div><b>LOBB. ARENA · COURT 1</b><div class="rivets"><i></i><i></i></div></div>
      <div class="marq screen"><span class="led">${D.hero.marquee.repeat(2)}</span></div>
      <div class="cd" id="cd1">${cdHTML()}</div>
      <div class="bfoot">
        <div class="screen"><span class="m">Set</span><span class="led">01</span></div>
        <i class="serve" aria-hidden="true"></i>
        <div class="screen"><span class="m">Rallies</span><span class="led" id="rally">000</span></div>
      </div>
      <div class="flash" id="flash"><span class="led">ACE!</span></div>
    </div>
  </div>
  <div class="props" id="props">${D.props.map(p => `<div class="prop" data-id="${p.id}"><img src="${p.img}" alt="${p.alt}" draggable="false"></div>`).join('')}</div>
  <div class="hint m"><i></i>Grab anything. Throw it.</div>
  <div class="track m"><div class="run">${Array(2).fill(['Lane 1 · Court', 'Lane 2 · Track', 'Lane 3 · Rink', 'Lane 4 · Street'].map(t => `<span>${t}</span>`).join('')).join('')}</div></div>
</section>

<div class="band" aria-hidden="true"><div class="run">${Array(2).fill(`<span class="led">${D.products.map(p => `${p.n} <em>${money(p.p)}</em> ★ `).join('')}</span>`).join('')}</div></div>

<section class="sec story" id="story">
  <div class="wrap">
    <span class="eyebrow m">${D.story.kicker}</span>
    <h2 class="h2 x rv">${D.story.title.join('<br>')}</h2>
    <div class="sgrid">
      <div class="deck">${tape('rv')}<div class="side"><button class="on" data-side="A">Side A · then</button><button data-side="B">Side B · now</button></div></div>
      <div class="steps">${D.story.steps.map((s, i) => `<article class="step" data-i="${i}" data-side="${s[0][0]}"><div class="top"><span class="no">${s[0]}</span><span class="yr x">${s[1]}</span></div><h3 class="sx">${s[2]}</h3><p>${s[3]}</p></article>`).join('')}</div>
    </div>
    <div class="stats">${D.story.stats.map(s => `<div class="rv"><b class="x" data-n="${s[0]}">0</b><span class="m">${s[1]}</span></div>`).join('')}</div>
  </div>
</section>

<section class="sec booth" id="booth">
  <div class="wrap bgrid">
    <div class="btxt"><span class="eyebrow m">${D.booth.kicker}</span><h2 class="h2 x rv">${D.booth.title.join('<br>')}</h2><p class="rv">${D.booth.text}</p></div>
    <div class="strips">${D.booth.strips.map((s, i) => `<div class="strip" data-k="${[.18, -.12, .26][i]}">${s.map((im, j) => `<figure><img src="${im}" alt="" loading="lazy"></figure>`).join('')}<figcaption>Booth ${i + 1} · 1984</figcaption></div>`).join('')}</div>
  </div>
</section>

<section class="sec shop" id="shop">
  <div class="wrap">
    <div class="shead"><div><span class="eyebrow m">The collector set</span><h2 class="h2 x rv">Six cards,<br>one run.</h2></div><p class="rv">Every piece is a trading card. Tilt it, flip it for the fabric and fit, pick your size and add it to your bag.</p></div>
    <div class="cards">${D.products.map(p => `
      <div class="card rv" data-id="${p.id}" style="--tone:${p.tone}">
        <div class="cin">
          <div class="face front">
            <div class="pic"><img src="${p.img}" alt="${p.n}" loading="lazy"><span class="badge">No. ${p.no}</span><span class="price">${money(p.p)}</span></div>
            <div class="nameplate"><div><b class="x">${p.n}</b><span class="m">${p.type}</span></div><button class="fb" data-flip aria-label="Flip ${p.n} card">${flipIc}</button></div>
          </div>
          <div class="face back">
            <div class="bt"><div><span class="m" style="color:#9A9AA4">No. ${p.no} · ${p.type}</span><h3 class="x">${p.n}</h3></div><button class="fb" data-flip aria-label="Flip back">${flipIc}</button></div>
            <p>${p.d}</p>
            <div class="spec"><div><span class="m">Fabric</span><span>${p.fab}</span></div><div><span class="m">Colours</span><span class="dots">${p.c.map(c => `<i style="background:${c}"></i>`).join('')}</span></div><div><span class="m">Price</span><span>${money(p.p)}</span></div></div>
            <div class="szs" role="group" aria-label="Size">${p.sz.map(s => `<button data-sz="${s}">${s}</button>`).join('')}</div>
            <div class="add"><button class="btn y" data-add="${p.id}">Add to bag <i>+</i></button></div>
          </div>
        </div>
      </div>`).join('')}</div>
  </div>
</section>

<section class="sec mix" id="mix">
  <div class="wrap">
    <span class="eyebrow m">The full capsule</span>
    <h2 class="h2 x rv">The mixtape.</h2>
    <div class="mgrid">
      <div class="jcard">${tape()}<h3 class="x">Capsule 01</h3><span class="m">12 tracks · 2 sides · one pressing</span>
        <div class="prog"><i id="prog"></i></div>
        <div class="ctrl"><button class="btn y" id="play"><i>▶</i> Play</button><span class="now m" id="now">Press play to preview every piece</span></div></div>
      <div class="tl">${['A', 'B'].map((s, k) => `<h4 class="m">Side ${s}</h4><ol>${D.roll.slice(k * 6, k * 6 + 6).map((r, i) => `<li class="trk" data-i="${k * 6 + i}" data-img="${r[2]}" tabindex="0"><span class="n">${String(k * 6 + i + 1).padStart(2, '0')}</span><b class="x">${r[0]}</b><span class="m">${r[1]}</span><span class="eq"><i></i><i></i><i></i></span><div class="th"><img src="${r[2]}" alt="" loading="lazy"></div></li>`).join('')}</ol>`).join('')}</div>
    </div>
  </div>
</section>
<div class="peek" id="peek"><img alt=""></div>

<section class="sec fit" id="fit">
  <div class="wrap">
    <span class="eyebrow m">Fit finder</span>
    <h2 class="h2 x rv">Find your size<br>in ten seconds.</h2>
    <div class="fgrid">
      <div class="panel">
        <div class="seg" id="kind"><button class="on" data-k="tops">Tops</button><button data-k="bottoms">Bottoms</button></div>
        <div class="ctl"><label for="meas"><span class="m" id="mlab">Your chest</span><b class="x" id="mval">96 cm</b></label><input id="meas" type="range"></div>
        <div class="ctl"><label><span class="m">How do you like it?</span></label><div class="pref" id="pref"><button data-p="Snug">Snug</button><button class="on" data-p="True">True</button><button data-p="Boxy">Boxy</button></div></div>
        <div class="ctl"><div class="seg" id="unit"><button class="on" data-u="cm">cm</button><button data-u="in">in</button></div></div>
      </div>
      <div class="panel">
        <div class="res"><div class="screen"><span class="led" id="fsz">M</span></div><div><h3 class="x" id="fh">Your size is M</h3><p id="fp"></p></div></div>
        <div class="tbar"><span class="m" id="tname">Tops · garment measurements</span></div>
        <table class="tbl" id="tbl"></table>
      </div>
    </div>
  </div>
</section>

<section class="sec drop" id="drop">
  <div class="wrap">
    <span class="eyebrow m">Doors open</span>
    <h2 class="h2 x rv">${D.dropLabel.replace(', ', ',<br>')}</h2>
    <div class="big"><div class="cd" id="cd2">${cdHTML()}</div></div>
    <div class="dfoot"><div class="perks">${D.perks.map(p => `<span>${p}</span>`).join('')}</div><button class="btn c remind" id="remind">Remind me <i>${arrow}</i></button></div>
  </div>
</section>

<section class="sec faq" id="faq">
  <div class="wrap fqgrid">
    <div><span class="eyebrow m">Questions</span><h2 class="h2 x rv">Before<br>the serve.</h2></div>
    <div>${D.faq.map((q, i) => `<div class="q"><button aria-expanded="false" aria-controls="a${i}">${q[0]}<i>+</i></button><div class="a" id="a${i}"><div><p>${q[1]}</p></div></div></div>`).join('')}</div>
  </div>
</section>

<footer class="foot">
  <div class="wrap">
    <div class="ftop"><div><span class="m">Say hello</span><p style="font-size:24px;margin-top:6px"><a href="mailto:${D.email}">${D.email}</a></p></div>
      <div class="fl">${D.socials.map(s => `<a href="${s[1]}">${s[0]}</a>`).join('')}</div>
      <div class="fl"><a href="#shop">Shop</a><a href="#fit">Fit finder</a><a href="#faq">FAQ</a></div></div>
    <div class="mega" aria-hidden="true">${D.brand}</div>
    <div class="tri" style="--h:14px;margin-top:10px"></div>
    <div class="fbot m"><span>© 2026 ${D.brand} ${D.capsule}</span><span>Made once. Never restocked.</span></div>
  </div>
</footer>

<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Bag"><div class="dh"><h3 class="x">Your bag</h3><button id="close" aria-label="Close bag">×</button></div><div class="items" id="items"></div>
<div class="tot"><span class="m">Subtotal</span><b class="x" id="sub">£0</b></div><button class="btn" disabled>Checkout opens ${D.dropLabel.split(',')[0]}</button></aside>
<div class="toast" id="toast"><i></i><span></span></div>`;

/* ---------- reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .14 });
$$('.rv').forEach(el => io.observe(el));
requestAnimationFrame(() => setTimeout(() => $('.hero').classList.add('in'), 80));

const toast = (t) => { const el = $('#toast'); $('span', el).textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); };

/* ---------- countdown (hero + big board) ---------- */
const target = new Date(D.drop).getTime(); const prev = {};
function tickCD() {
  let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
  const v = { Days: Math.floor(s / 86400), Hrs: Math.floor(s / 3600) % 24, Min: Math.floor(s / 60) % 60, Sec: s % 60 };
  $$('.cd .led').forEach(el => { const u = el.dataset.u, t = String(v[u]).padStart(2, '0'); if (el.textContent !== t) { el.textContent = t; if (prev[u] !== undefined) { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); } } });
  Object.assign(prev, v);
}
tickCD(); setInterval(tickCD, 1000);

/* ---------- hero props: float, tilt, drag & throw ---------- */
const hero = $('.hero'), layer = $('#props'), flash = $('#flash');
let rallies = 0, mx = .5, my = .5, heroOn = true;
const P = $$('.prop', layer).map((el, i) => ({ el, cfg: D.props[i], x: 0, y: 0, vx: 0, vy: 0, w: 0, h: 0, rot: D.props[i].r, vr: 0, drag: false, moved: false, ph: i * 1.7 }));
function place() {
  const W = layer.clientWidth, H = layer.clientHeight, mob = W < 1080, k = mob ? Math.min(1.4, W / 390) : 1;
  P.forEach(p => { const c = mob ? p.cfg.m : p.cfg.d; p.w = c[2] * k; p.el.style.width = p.w + 'px'; const img = $('img', p.el); p.h = p.w * (img.naturalHeight / img.naturalWidth || 1);
    if (!p.moved) { p.x = c[0] / 100 * W; p.y = c[1] < 0 ? H + c[1] : c[1] / 100 * H; } p.x = Math.min(Math.max(p.x, -p.w * .3), W - p.w * .7); p.y = Math.min(Math.max(p.y, 0), H - p.h * .7); });
}
$$('img', layer).forEach(im => im.complete ? 0 : im.addEventListener('load', place));
place(); addEventListener('resize', place);
hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height; });
P.forEach(p => {
  let ox, oy, lx, ly, lt;
  p.el.addEventListener('pointerdown', e => { e.preventDefault(); p.el.setPointerCapture(e.pointerId); p.drag = true; p.moved = true; p.el.classList.add('drag'); const r = layer.getBoundingClientRect();
    ox = e.clientX - r.left - p.x; oy = e.clientY - r.top - p.y; lx = e.clientX; ly = e.clientY; lt = performance.now(); p.vx = p.vy = 0; p.el.style.zIndex = 10; });
  p.el.addEventListener('pointermove', e => { if (!p.drag) return; const r = layer.getBoundingClientRect(), t = performance.now(), dt = Math.max(8, t - lt);
    p.x = e.clientX - r.left - ox; p.y = e.clientY - r.top - oy;
    p.vx = p.vx * .5 + ((e.clientX - lx) / dt * 1000) * .5; p.vy = p.vy * .5 + ((e.clientY - ly) / dt * 1000) * .5; lx = e.clientX; ly = e.clientY; lt = t; });
  const up = () => { if (!p.drag) return; p.drag = false; p.el.classList.remove('drag'); p.el.style.zIndex = '';
    const sp = Math.hypot(p.vx, p.vy); p.vr = p.vx * .02;
    if (sp > 650) { rallies++; $('#rally').textContent = String(rallies).padStart(3, '0'); flash.querySelector('.led').textContent = rallies === 1 ? 'ACE!' : ['NICE!', 'RALLY!', 'OUT!', 'LOVE!', 'GAME!'][rallies % 5]; flash.classList.add('on'); clearTimeout(up.t); up.t = setTimeout(() => flash.classList.remove('on'), 900); } };
  p.el.addEventListener('pointerup', up); p.el.addEventListener('pointercancel', up);
});
new IntersectionObserver(es => heroOn = es[0].isIntersecting).observe(hero);
let last = performance.now();
function loop(t) {
  const dt = Math.min(.05, (t - last) / 1000); last = t;
  if (heroOn) {
    const W = layer.clientWidth, H = layer.clientHeight;
    P.forEach(p => {
      if (!p.drag) {
        if (Math.abs(p.vx) + Math.abs(p.vy) > 4) {
          p.x += p.vx * dt; p.y += p.vy * dt; const f = Math.pow(.9, dt * 60); p.vx *= f; p.vy *= f; p.rot += p.vr * dt * 10; p.vr *= f;
          if (p.x < -p.w * .3) { p.x = -p.w * .3; p.vx = Math.abs(p.vx) * .6; } if (p.x > W - p.w * .7) { p.x = W - p.w * .7; p.vx = -Math.abs(p.vx) * .6; }
          if (p.y < 0) { p.y = 0; p.vy = Math.abs(p.vy) * .6; } if (p.y > H - p.h * .8) { p.y = H - p.h * .8; p.vy = -Math.abs(p.vy) * .6; }
        } else { p.vx = p.vy = 0; p.rot += (p.cfg.r - p.rot) * Math.min(1, dt * 1.5); }
      }
      const fl = RM || p.drag ? 0 : Math.sin(t / 900 + p.ph) * 9, cx = (p.x + p.w / 2) / W, cy = (p.y + p.h / 2) / H;
      const ry = (mx - cx) * 26, rx = -(my - cy) * 18, s = p.drag ? 1.08 : 1;
      p.el.style.transform = `translate3d(${p.x}px,${p.y + fl}px,0) rotate(${p.rot + (RM ? 0 : Math.sin(t / 1400 + p.ph) * 3)}deg) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`;
    });
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ---------- story: reels spin with scroll, active side ---------- */
const reels = $$('.reel'); let ticking = false;
const strips = $$('.strip'), booth = $('#booth');
function onScroll() {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => { ticking = false; const y = scrollY;
    reels.forEach(r => { if (!r.closest('.jcard') || !playing) r.style.transform = `rotate(${y * .6}deg)`; });
    const br = booth.getBoundingClientRect(), pr = (innerHeight - br.top) / (innerHeight + br.height);
    if (pr > -.1 && pr < 1.1 && !RM) strips.forEach(s => s.style.transform = `translateY(${(pr - .5) * s.dataset.k * -400}px)`);
  });
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const steps = $$('.step'), sideBtns = $$('.side button');
const setStep = i => { steps.forEach((s, k) => s.classList.toggle('on', k === i)); const sd = steps[i].dataset.side; sideBtns.forEach(b => b.classList.toggle('on', b.dataset.side === sd)); $('.deck .label .m').textContent = `Side ${sd} · ${D.story.steps[i][1]}`; };
const sio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setStep(+e.target.dataset.i); }), { rootMargin: '-45% 0px -45% 0px' });
steps.forEach(s => sio.observe(s)); setStep(0);
sideBtns.forEach(b => b.addEventListener('click', () => { const i = steps.findIndex(s => s.dataset.side === b.dataset.side); steps[i].scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); }));
// count-up stats
const cio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; cio.unobserve(e.target); const el = e.target, raw = el.dataset.n, n = +raw.replace(/,/g, ''), t0 = performance.now();
  const step = t => { const k = Math.min(1, (t - t0) / 1400), v = Math.round(n * (1 - Math.pow(1 - k, 3))); el.textContent = raw.includes(',') ? v.toLocaleString('en-GB') : v; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }), { threshold: .5 });
$$('.stats b').forEach(b => cio.observe(b));
// booth develop
const dio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const i = strips.indexOf(e.target); setTimeout(() => e.target.classList.add('dev'), i * 350); dio.unobserve(e.target); } }), { threshold: .3 });
strips.forEach(s => dio.observe(s));

/* ---------- trading cards ---------- */
$$('.card').forEach(card => {
  const cin = $('.cin', card);
  card.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = cin.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--ry', ((x - .5) * 14) + 'deg'); card.style.setProperty('--rx', (-(y - .5) * 12) + 'deg'); card.style.setProperty('--mx', x * 100 + '%'); card.style.setProperty('--my', y * 100 + '%'); });
  card.addEventListener('pointerleave', () => { card.style.setProperty('--ry', '0deg'); card.style.setProperty('--rx', '0deg'); });
  $$('[data-flip]', card).forEach(b => b.addEventListener('click', () => card.classList.toggle('flip')));
  $$('.szs button', card).forEach(b => b.addEventListener('click', () => { $$('.szs button', card).forEach(x => x.classList.toggle('on', x === b)); }));
});

/* ---------- bag ---------- */
let bag = store.get('bag', []);
function renderBag() {
  const n = bag.reduce((a, b) => a + b.q, 0); $('#bagn').textContent = n;
  $('#items').innerHTML = bag.length ? bag.map((b, i) => { const p = D.products.find(x => x.id === b.id); return `<div class="it"><img src="${p.img}" alt=""><div><b class="x">${p.n}</b><span class="m">Size ${b.s} · ${money(p.p)}</span></div><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Less">−</button><span>${b.q}</span><button data-q="${i}" data-d="1" aria-label="More">+</button></div></div>`; }).join('')
    : `<div class="empty"><img src="img/o-ball.webp" alt=""><p>Nothing in here yet. The cards are waiting.</p></div>`;
  $('#sub').textContent = money(bag.reduce((a, b) => a + D.products.find(x => x.id === b.id).p * b.q, 0)); store.set('bag', bag);
}
$('#items').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; const it = bag[+b.dataset.q]; it.q += +b.dataset.d; if (it.q < 1) bag.splice(+b.dataset.q, 1); renderBag(); });
$$('[data-add]').forEach(b => b.addEventListener('click', () => {
  const card = b.closest('.card'), on = $('.szs .on', card), p = D.products.find(x => x.id === b.dataset.add);
  if (!on) { toast('Pick a size first'); $('.szs', card).animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 320 }); return; }
  const ex = bag.find(x => x.id === p.id && x.s === on.dataset.sz); ex ? ex.q++ : bag.push({ id: p.id, s: on.dataset.sz, q: 1 }); renderBag();
  const bb = $('#bagb'); bb.classList.add('bump'); setTimeout(() => bb.classList.remove('bump'), 400); toast(`${p.n} · ${on.dataset.sz} added`);
}));
const openBag = o => document.body.classList.toggle('bagopen', o);
$('#bagb').addEventListener('click', () => openBag(true)); $('#close').addEventListener('click', () => openBag(false)); $('#scrim').addEventListener('click', () => openBag(false));
addEventListener('keydown', e => { if (e.key === 'Escape') openBag(false); });
renderBag();

/* ---------- mixtape ---------- */
const trks = $$('.trk'), peek = $('#peek'), fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
let playing = false, cur = -1, pt;
function setTrack(i, open) {
  cur = i; trks.forEach((t, k) => { t.classList.toggle('on', k === i); const th = $('.th', t); th.style.height = (open && k === i && !fine) ? th.scrollHeight + 10 + 'px' : '0px'; });
  if (i >= 0) $('#now').textContent = `Now playing: ${String(i + 1).padStart(2, '0')} ${D.roll[i][0]}`;
}
trks.forEach((t, i) => {
  t.addEventListener('mouseenter', () => { if (!fine) return; $('img', peek).src = t.dataset.img; peek.classList.add('on'); if (!playing) setTrack(i); });
  t.addEventListener('mouseleave', () => { peek.classList.remove('on'); if (!playing) setTrack(-1); });
  t.addEventListener('click', () => { stop(); setTrack(cur === i && !fine ? -1 : i, true); });
  t.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t.click(); } });
});
addEventListener('mousemove', e => { if (peek.classList.contains('on')) peek.style.transform = `translate(${e.clientX + 24}px,${e.clientY - 140}px)`; });
const jreels = $$('.jcard .reel');
function stop() { playing = false; clearInterval(pt); $('#play').innerHTML = '<i>▶</i> Play'; $('#prog').style.width = '0'; }
$('#play').addEventListener('click', () => {
  if (playing) { stop(); setTrack(-1); return; }
  playing = true; $('#play').innerHTML = '<i>❚❚</i> Pause'; let i = cur < 0 ? 0 : cur, k = 0, rot = 0; setTrack(i, true);
  pt = setInterval(() => { k++; rot += 18; jreels.forEach(r => r.style.transform = `rotate(${rot}deg)`); $('#prog').style.width = ((i * 12 + k) / 144 * 100) + '%';
    if (k >= 12) { k = 0; i++; if (i >= trks.length) { stop(); setTrack(-1); return; } setTrack(i, true); } }, 100);
});

/* ---------- fit finder ---------- */
const fit = store.get('fit', { kind: 'tops', meas: 96, pref: 'True', unit: 'cm' });
const RANGE = { tops: [76, 130], bottoms: [58, 112] };
function renderFit() {
  const S = D.sizes[fit.kind], r = RANGE[fit.kind], inp = $('#meas'), u = fit.unit, cv = v => u === 'cm' ? v : Math.round(v / 2.54 * 10) / 10;
  inp.min = r[0]; inp.max = r[1]; inp.step = 1; fit.meas = Math.min(r[1], Math.max(r[0], fit.meas)); inp.value = fit.meas;
  inp.style.setProperty('--v', ((fit.meas - r[0]) / (r[1] - r[0]) * 100) + '%');
  $('#mlab').textContent = fit.kind === 'tops' ? 'Your chest' : 'Your waist'; $('#mval').textContent = `${cv(fit.meas)} ${u}`;
  const need = fit.meas + D.ease[fit.kind][fit.pref]; let row = S.rows.find(x => x[1] >= need); const over = !row; row = row || S.rows[S.rows.length - 1];
  $('#fsz').textContent = row[0]; $('#fh').textContent = over ? `Size ${row[0]}, roomy` : `Your size is ${row[0]}`;
  $('#fp').textContent = over ? `Our largest ${fit.kind} will sit closer than a ${fit.pref.toLowerCase()} fit. Email us and we’ll help.` : `For a ${fit.pref.toLowerCase()} fit we add ${cv(D.ease[fit.kind][fit.pref])} ${u} of room, so the ${S.cols[0].toLowerCase()} on size ${row[0]} measures ${cv(row[1])} ${u}. Fits UK ${row[4]}.`;
  $('#tname').textContent = `${fit.kind === 'tops' ? 'Tops' : 'Bottoms'} · garment measurements (${u})`;
  $('#tbl').innerHTML = `<tr><th>Size</th>${S.cols.map(c => `<th>${c}</th>`).join('')}</tr>` + S.rows.map(x => `<tr class="${x === row ? 'on' : ''}"><td>${x[0]}</td>${x.slice(1, 4).map(v => `<td>${cv(v)}</td>`).join('')}<td>${x[4]}</td></tr>`).join('');
  $$('#kind button').forEach(b => b.classList.toggle('on', b.dataset.k === fit.kind)); $$('#pref button').forEach(b => b.classList.toggle('on', b.dataset.p === fit.pref)); $$('#unit button').forEach(b => b.classList.toggle('on', b.dataset.u === u));
  store.set('fit', fit);
}
$('#meas').addEventListener('input', e => { fit.meas = +e.target.value; renderFit(); });
$('#kind').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; fit.kind = b.dataset.k; fit.meas = fit.kind === 'tops' ? 96 : 76; renderFit(); });
$('#pref').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { fit.pref = b.dataset.p; renderFit(); } });
$('#unit').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { fit.unit = b.dataset.u; renderFit(); } });
renderFit();

/* ---------- remind + faq ---------- */
const rem = $('#remind'); const setRem = on => { rem.classList.toggle('on', on); rem.firstChild.textContent = on ? 'Reminder set ' : 'Remind me '; };
setRem(store.get('remind', false));
rem.addEventListener('click', () => { const on = !rem.classList.contains('on'); setRem(on); store.set('remind', on); toast(on ? 'We’ll nudge you before doors open' : 'Reminder off'); });
$$('.q button').forEach(b => b.addEventListener('click', () => { const q = b.parentElement, on = !q.classList.contains('on'); q.classList.toggle('on', on); b.setAttribute('aria-expanded', on); }));
})();
