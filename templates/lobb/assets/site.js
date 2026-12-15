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

const tv = (id, img, ch, cap, cls = '') => `<div class="tv ${cls}" id="${id}"><div class="scr"><img src="${img}" alt=""><canvas class="static" width="160" height="120"></canvas><i class="scan"></i>
<span class="ch m">${ch}</span>${cap ? `<span class="tcap m">${cap}</span>` : ''}</div>${cls === 'mini' ? '' : '<div class="tvb"><i class="grill"></i><i class="knob"></i><i class="knob"></i></div>'}</div>`;

document.getElementById('app').innerHTML = `
<header class="nav">
  <a class="logo" href="#top" aria-label="LOBB. home"><i class="ball"></i><b>${D.brand}</b></a>
  <nav class="links" aria-label="Main"><a href="#shop">Shop</a><a href="#story">Story</a><a href="#mix">Guide</a><a href="#fit">Fit</a><a href="#faq">FAQ</a></nav>
  <button class="bagb" id="bagb" aria-label="Open bag">Bag <span id="bagn">0</span></button>
</header>

<section class="hero" id="top">
  ${court}
  <div class="wrap hwrap">
    <span class="kick m"><i></i>${D.hero.kicker}</span>
    <h1 class="sr">${D.hero.lines.join(' ')}</h1>
    <div class="hstage" aria-hidden="false">
      <span class="hw x l" aria-hidden="true"><span>${D.hero.words[0]}</span></span>
      <div class="wall" id="wall">
        <div class="inplate screen" aria-hidden="true"><span class="led">${D.hero.words[1]}</span></div>
        ${D.hero.tvs.map((ch, k) => { const p = D.products[ch[0]]; return `<div class="tvw tvw${k}" data-k="${k}">${tv('htv' + k, p.img, 'CH ' + p.no, `${p.n} · ${money(p.p)}`, 'w')}<a class="shopb" href="#shop" data-card="${p.id}">Shop this ${arrow}</a></div>`; }).join('')}
      </div>
      <span class="hw x r" aria-hidden="true"><span>${D.hero.words[2]}</span><b class="lane tri"></b></span>
    </div>
    <div class="hfoot"><p class="hsub">${D.hero.sub}</p><div class="cta"><a class="btn" href="#shop">Shop the capsule <i>${arrow}</i></a><a class="btn l" href="#drop">Drop countdown</a></div></div>
  </div>
  <div class="props" id="props">${D.props.map(p => `<div class="prop" data-id="${p.id}"><img src="${p.img}" alt="${p.alt}" draggable="false"></div>`).join('')}</div>
  <div class="hint m"><i></i>Hover the toys · grab one and throw it</div>
  <div class="track m"><div class="run">${Array(2).fill(['Lane 1 · Court', 'Lane 2 · Track', 'Lane 3 · Rink', 'Lane 4 · Street'].map(t => `<span>${t}</span>`).join('')).join('')}</div></div>
</section>

<div class="band" aria-hidden="true"><div class="run">${Array(2).fill(`<span class="led">${D.products.map(p => `${p.n} <em>${money(p.p)}</em> ★ `).join('')}</span>`).join('')}</div></div>

<section class="story" id="story" style="--n:${D.story.steps.length}">
  <div class="pin"><div class="wrap pgrid">
    <div class="ptop"><span class="eyebrow m">${D.story.kicker}</span><span class="m"><b id="pcode">A1</b> · <span id="pc">01</span> / ${String(D.story.steps.length).padStart(2, '0')}<span class="hm"> · Scroll to roll ↓</span></span></div>
    <div class="reelw"><div class="yrs" id="yrs">${D.story.steps.map(s => `<div class="yr x">${s[1]}</div>`).join('')}</div></div>
    <div class="deck2">${tv('tv1', D.story.steps[0][4], 'CH ' + D.story.steps[0][1], D.story.steps[0][0] + ' · ' + D.story.steps[0][5])}
      <div class="chs" role="group" aria-label="Channels">${D.story.steps.map((s, i) => `<button data-go="${i}">${s[1]}</button>`).join('')}</div></div>
    <div class="ptxt"><h3 class="sx" id="pt">${D.story.steps[0][2]}</h3><p id="pp">${D.story.steps[0][3]}</p><div class="pbar"><i id="pbar"></i></div></div>
  </div></div>
</section>
<section class="sec story2">
  <div class="wrap">
    <h2 class="h2 x rv">${D.story.title.join(' ')}</h2>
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

<section class="mix" id="mix" style="--n:${D.roll.length}">
  <div class="mpin"><div class="wrap mwrap">
    <span class="eyebrow m">The full capsule</span>
    <h2 class="h2 x rv">Channel guide.</h2>
    <div class="mgrid">
      <div class="jcard">${tv('tv2', D.roll[0][2], 'CH 01', D.roll[0][0], 'mini')}<h3 class="x">Capsule 01</h3><span class="m">12 channels · one run · never restocked</span>
        <div class="prog"><i id="prog"></i></div>
        <div class="ctrl"><span class="now m" id="now">Scroll to flick through every channel ↓</span></div></div>
      <div class="tl"><div class="tlin" id="tlin">${['01–06', '07–12'].map((s, k) => `<h4 class="m">Channels ${s}</h4><ol>${D.roll.slice(k * 6, k * 6 + 6).map((r, i) => `<li class="trk" data-i="${k * 6 + i}" data-img="${r[2]}" tabindex="0"><span class="n">${String(k * 6 + i + 1).padStart(2, '0')}</span><b class="x">${r[0]}</b><span class="m">${r[1]}</span><span class="eq"><i></i><i></i><i></i></span><div class="th"><img src="${r[2]}" alt="" loading="lazy"></div></li>`).join('')}</ol>`).join('')}</div></div>
    </div>
  </div>
</section>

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
    <div class="board arena" aria-label="Drop scoreboard">
      <div class="bhead"><div class="rivets"><i></i><i></i></div><b>LOBB. ARENA · COURT 1</b><div class="rivets"><i></i><i></i></div></div>
      <div class="marq screen"><span class="led">${D.hero.marquee.repeat(2)}</span></div>
      <div class="cd" id="cd2">${cdHTML()}</div>
      <div class="bfoot"><div class="screen"><span class="m">Capsule</span><span class="led">01</span></div><i class="serve" aria-hidden="true"></i><div class="screen"><span class="m">Run</span><span class="led">3000</span></div></div>
    </div>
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
const hero = $('.hero'), layer = $('#props');
let mx = .5, my = .5, heroOn = true;
const P = $$('.prop', layer).map((el, i) => ({ el, cfg: D.props[i], x: 0, y: 0, vx: 0, vy: 0, w: 0, h: 0, rot: D.props[i].r, vr: 0, drag: false, moved: false, ph: i * 1.7 }));
function place() {
  const W = layer.clientWidth, H = layer.clientHeight, mob = W < 1080, k = mob ? Math.min(1.4, W / 390) : 1;
  P.forEach(p => { const c = mob ? p.cfg.m : p.cfg.d; p.w = c[2] * k; p.el.style.width = p.w + 'px'; const img = $('img', p.el); p.h = p.w * (img.naturalHeight / img.naturalWidth || 1);
    if (!p.moved) { p.x = c[0] / 100 * W - p.w / 2; p.y = (c[1] < 0 ? H + c[1] : c[1] / 100 * H) - p.h / 2; } p.x = Math.min(Math.max(p.x, -p.w * .3), W - p.w * .7); p.y = Math.min(Math.max(p.y, 0), H - p.h * .7); });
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
  };
  p.el.addEventListener('pointerup', up); p.el.addEventListener('pointercancel', up);
});
new IntersectionObserver(es => heroOn = es[0].isIntersecting).observe(hero);
let last = performance.now();
function loop(t) {
  const dt = Math.min(.05, (t - last) / 1000); last = t;
  if (heroOn && !hero.classList.contains('gl')) {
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

/* ---------- booth parallax ---------- */
let ticking = false;
const strips = $$('.strip'), booth = $('#booth');
function onScroll() {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => { ticking = false; const y = scrollY;
    const br = booth.getBoundingClientRect(), pr = (innerHeight - br.top) / (innerHeight + br.height);
    if (pr > -.1 && pr < 1.1 && !RM) strips.forEach(s => s.style.transform = `translateY(${(pr - .5) * s.dataset.k * -400}px)`);
  });
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
/* ---------- retro TV: static between channels ---------- */
function tune(tvEl, img, ch, cap) {
  const scr = $('.scr', tvEl), cv = $('.static', tvEl), x = cv.getContext('2d'), im = $('img', scr); let n = 0;
  scr.classList.add('tuning'); clearTimeout(tvEl._r);
  const noise = () => { const d = x.createImageData(160, 120); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0);
    if (++n === 5) { im.src = img; $('.ch', scr).textContent = ch; const c = $('.tcap', scr); if (c) c.textContent = cap; }
    if (n < (RM ? 1 : 10)) tvEl._r = setTimeout(noise, 35); else scr.classList.remove('tuning'); };
  noise();
}
/* ---------- hero wall of TVs ---------- */
const wall = $$('.tvw'), wallIdx = D.hero.tvs.map(() => 0); let wallHover = -1;
wall.forEach((w, k) => {
  w.addEventListener('mouseenter', () => wallHover = k); w.addEventListener('mouseleave', () => wallHover = -1);
  $('.shopb', w).addEventListener('click', e => { e.preventDefault(); const p = D.products[D.hero.tvs[k][wallIdx[k]]], card = $(`.card[data-id="${p.id}"]`);
    card.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); setTimeout(() => card.classList.add('flip'), RM ? 0 : 700); });
});
if (!RM) wall.forEach((w, k) => setTimeout(() => setInterval(() => {
  if (wallHover === k || document.hidden) return; const list = D.hero.tvs[k]; wallIdx[k] = (wallIdx[k] + 1) % list.length; const p = D.products[list[wallIdx[k]]];
  tune($('.tv', w), p.img, 'CH ' + p.no, `${p.n} · ${money(p.p)}`); }, 4200), 1400 + k * 1400));

const story = $('#story'), yrs = $$('#yrs .yr'), N = D.story.steps.length, tv1 = $('#tv1'), chs = $$('.chs button'); let shown = 0;
chs[0].classList.add('on');
function roll() {
  const r = story.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))), f = p * (N - 1);
  const h = yrs[0].offsetHeight;
  yrs.forEach((el, i) => { const d = i - f, ad = Math.abs(d); el.style.transform = `translateY(${d * h * 1.02}px) scale(${1 - Math.min(ad, 1.5) * .12})`; el.style.setProperty('--fill', Math.max(0, 1 - ad * 1.8)); el.style.opacity = Math.max(0, 1 - ad * .38); });
  $('#pbar').style.width = (p * 100) + '%';
  const a = Math.round(f); if (a !== shown) { shown = a; const s = D.story.steps[a]; $('#pcode').textContent = s[0]; $('#pc').textContent = String(a + 1).padStart(2, '0');
    chs.forEach((b, i) => b.classList.toggle('on', i === a)); tune(tv1, s[4], 'CH ' + s[1], s[0] + ' · ' + s[5]);
    const tx = $('.ptxt'); tx.classList.remove('sw'); void tx.offsetWidth; tx.classList.add('sw'); $('#pt').textContent = s[2]; $('#pp').textContent = s[3]; }
}
chs.forEach((b, i) => b.addEventListener('click', () => { const top = story.getBoundingClientRect().top + scrollY; scrollTo({ top: top + (story.offsetHeight - innerHeight) * i / (N - 1) + 2, behavior: RM ? 'auto' : 'smooth' }); }));
addEventListener('scroll', () => requestAnimationFrame(roll), { passive: true }); addEventListener('resize', roll); roll();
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
const trks = $$('.trk'), tv2 = $('#tv2'), mix = $('#mix'), tlin = $('#tlin'), fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
let cur = -1, onTv = 0, scrollIdx = -1;
function show(i) { if (i < 0 || i === onTv) return; onTv = i; tune(tv2, D.roll[i][2], 'CH ' + String(i + 1).padStart(2, '0'), D.roll[i][0]); }
function setTrack(i) {
  cur = i; trks.forEach((t, k) => t.classList.toggle('on', k === i));
  if (i < 0) return; $('#now').textContent = `On now: CH ${String(i + 1).padStart(2, '0')} · ${D.roll[i][0]}`; show(i);
  const box = tlin.parentElement, row = trks[i], y = Math.max(0, Math.min(tlin.scrollHeight - box.clientHeight, row.offsetTop - box.clientHeight / 2 + row.offsetHeight / 2));
  tlin.style.transform = `translateY(${-y}px)`;
}
function mixScroll() {
  const r = mix.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  $('#prog').style.width = (p * 100) + '%';
  const i = Math.min(trks.length - 1, Math.floor(p * trks.length)); if (i !== scrollIdx) { scrollIdx = i; setTrack(i); }
}
addEventListener('scroll', () => requestAnimationFrame(mixScroll), { passive: true }); addEventListener('resize', mixScroll); mixScroll();
trks.forEach((t, i) => {
  t.addEventListener('mouseenter', () => { if (fine) setTrack(i); });
  t.addEventListener('click', () => { const top = mix.getBoundingClientRect().top + scrollY; scrollTo({ top: top + (mix.offsetHeight - innerHeight) * (i + .5) / trks.length, behavior: RM ? 'auto' : 'smooth' }); });
  t.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t.click(); } });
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
