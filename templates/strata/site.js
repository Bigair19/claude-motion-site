(() => {
  const D = window.STRATA, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = Object.fromEntries(D.products.map(p => [p.id, p]));
  const money = n => D.currency + (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0);
  const img = n => `img/${n}.webp`;
  const mobile = () => innerWidth <= 760;

  const ic = {
    arr: '<svg class="arr" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 9.5l7-7M4 2.5h5.5V8"/></svg>',
    down: '<svg viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 1l4 4 4-4"/></svg>',
    search: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l5 5"/></svg>',
    user: '<svg viewBox="0 0 20 20" fill="currentColor"><circle cx="10" cy="6" r="4"/><path d="M2 19c0-4.4 3.6-7 8-7s8 2.6 8 7z"/></svg>',
    bag: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3.5 6.5h13l-1 11h-11z"/><path d="M7 8V5a3 3 0 016 0v3"/></svg>',
    x: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M1 1l12 12M13 1L1 13"/></svg>',
    plus: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 1v12M1 7h12"/></svg>',
    burger: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 6h16M2 14h16"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="#fff"/></svg>'
  };
  // STRATA mark: three offset layers, the top one in safety yellow
  const mark = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7 5h22l-4 6H3z" fill="#FFD60A"/><path d="M5 13h22l-4 6H1z" fill="currentColor"/><path d="M9 21h22l-4 6H5z" fill="currentColor" opacity=".55"/></svg>';
  const logo = `<a class="logo" href="#top" aria-label="STRATA home">${mark}<span>STRATA</span></a>`;

  const badgeCls = b => b === 'Sale' ? 'b-sale' : b === 'New' ? 'b-new' : '';
  const priceHTML = p => `<span class="price">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ''}</span>`;
  const card = (p, extra = '') => `
  <article class="card rv" data-id="${p.id}" ${extra}>
    <div class="cimg" data-open="${p.id}" data-cursor="View">
      <div class="badges">${p.badges.map(b => `<span class="${badgeCls(b)}">${b}</span>`).join('')}</div>
      <img src="${img(p.img)}" alt="${p.name}" loading="lazy" width="1000" height="1250">
      <div class="quick">${p.sizes.length > 1 ? p.sizes.slice(0, 5).map(s => `<button data-add="${p.id}" data-size="${s}" aria-label="Add size ${s}">${s}</button>`).join('') : `<button data-add="${p.id}" data-size="${p.sizes[0]}">Quick add +</button>`}</div>
    </div>
    <div class="cbody">
      <small>${p.cat}</small>
      <h3>${p.name}</h3>
      ${priceHTML(p)}
      <span class="sw">${p.colors.map(c => `<i style="background:${c}"></i>`).join('')}</span>
    </div>
  </article>`;

  const fillTitle = t => `<div class="fill disp" data-fill>${t}<b aria-hidden="true">${t}</b></div>`;
  const feat = (key, t, link, cls = '') => `
  <div class="feat rv ${cls}" data-hs="${key}">
    <img src="${img(key)}" alt="" loading="lazy">
    <div class="ft"><a class="lnk" href="${link}">Shop now ${ic.arr}</a>${fillTitle(t)}</div>
    ${(D.hotspots[key] || []).map((h, i) => `<button class="dot" style="left:${h.x}%;top:${h.y}%" data-dot="${key}-${i}" data-p="${h.p}" aria-label="Show ${P[h.p].name}"></button>`).join('')}
  </div>`;

  const group = g => D.products.filter(p => p.group === g);

  /* ---------- MARKUP */
  $('#app').innerHTML = `
  <header class="nav" id="nav">
    ${logo}
    <div class="ann" aria-live="polite">${D.announce.map((a, i) => `<span class="${i ? '' : 'on'}"><i></i>${a}</span>`).join('')}</div>
    <nav class="nl">
      <button id="megaBtn" aria-expanded="false">Shop ${ic.down}</button>
      <a href="#about">About</a><a href="#journal">Journal</a><a href="#footer">Contact</a>
    </nav>
    <div class="icons">
      <button class="ic" id="sBtn" aria-label="Search">${ic.search}</button>
      <a class="ic hide-m" href="#footer" aria-label="Account">${ic.user}</a>
      <button class="ic bagc" id="bagBtn" aria-label="Open bag">${ic.bag}<b id="bagN">0</b></button>
      <button class="ic burger" id="burger" aria-label="Menu">${ic.burger}</button>
    </div>
  </header>

  <div class="mega" id="mega">
    <div><h6>Categories</h6><ul>${['All', ...D.categories.map(c => c.name), 'New arrivals', 'Best sellers', 'Sale'].map(c => `<li><a href="#shop" data-filter="${c.toLowerCase()}">${c}</a></li>`).join('')}</ul></div>
    <div><h6>Collections</h6><ul>${D.collections.map(c => `<li><a href="#collections">${c}</a></li>`).join('')}</ul></div>
    <div class="promo">
      <a href="#kit" data-open="daypack"><img src="${img('p-daypack')}" alt="" loading="lazy"><span><em>Just dropped</em>City Daypack 18L</span></a>
      <a href="#best"><img src="${img('p-parka')}" alt="" loading="lazy"><span><em>Up to 15% off</em>Rain season edit</span></a>
    </div>
  </div>
  <div class="scrim" id="scrim"></div>

  <nav class="menu" id="menu">
    <a href="#new">New arrivals</a><a href="#best">Best sellers</a><a href="#cats">Categories</a><a href="#collections">Collections</a><a href="#about">About</a><a href="#journal">Journal</a><a href="#footer">Contact</a>
    <div class="mono">${D.announce.join(' · ')}</div>
  </nav>

  <main id="top">
    <section class="hero" id="hero">
      ${D.slides.map((s, i) => `
      <div class="slide${i ? '' : ' on'}" data-i="${i}">
        <picture><source media="(max-width:760px)" srcset="${img(s.img + 'm')}"><img src="${img(s.img)}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></picture>
        <div class="hcopy">
          <span class="chip"><i></i>${s.label}</span>
          <h1 class="htitle disp">${s.title.split('<br>').map(l => `<span class="ln"><span>${l}</span></span>`).join('')}</h1>
          <p class="hp">${s.copy}</p>
          <div class="hcta"><a class="btn y" href="${s.link}">Shop the drop ${ic.arr}</a><a class="btn o" href="#cats">Browse all</a></div>
        </div>
      </div>`).join('')}
      <canvas id="rain"></canvas>
      <div class="hcount mono"><b id="hNow">01</b> / 0${D.slides.length}</div>
      <div class="thumbs">${D.slides.map((s, i) => `<button class="thumb${i ? '' : ' on'}" data-go="${i}" aria-label="Slide ${i + 1}: ${s.label}"><img src="${img(s.img)}" alt="" loading="lazy"><u></u></button>`).join('')}</div>
    </section>

    <section class="sec" id="new">
      <div class="shead"><h2 class="disp rv">New arrivals</h2><p class="rv">Fresh layers for the wet half of the year. Quick-add a size from any card, or open it for the full spec.</p></div>
      <div class="grid">${feat('feat-new', 'New<br>arrivals', '#new')}${group('new').map(p => card(p)).join('')}</div>
    </section>

    <section class="sec" id="best">
      <div class="shead"><h2 class="disp rv">Best sellers</h2><p class="rv">The pieces people come back for. Sale prices are marked in red.</p></div>
      <div class="grid best">${group('best').slice(0, 2).map(p => card(p)).join('')}${feat('feat-best', 'Best<br>sellers', '#best', 'right')}${group('best').slice(2).map(p => card(p)).join('')}</div>
    </section>

    <section class="sec" id="cats">
      <div class="shead"><h2 class="disp rv">Shop by category</h2><p class="rv">Four ways in. Hover a tile to bring it to colour.</p></div>
      <div class="cats">${D.categories.map(c => {
        const n = D.products.filter(p => p.cat === c.id).length;
        return `<a class="cat rv" href="#shop" data-filter="${c.id}" data-cursor="Shop"><img src="${img(c.img)}" alt="" loading="lazy"><div class="mq"><span>${c.name} ${c.name} </span><span>${c.name} ${c.name} </span></div><div class="cf"><span><small>${String(n).padStart(2, '0')} pieces</small><b>${c.name}</b></span><span class="lnk">Shop now ${ic.arr}</span></div></a>`;
      }).join('')}</div>
    </section>

    <section class="sec" id="kit">
      <div class="shead"><h2 class="disp rv">Complete the kit</h2><div class="tabs rv" id="kitTabs"><button class="on" data-k="kit">The kit</button><button data-k="all">All</button><button data-k="tops">Tops</button><button data-k="outerwear">Outerwear</button><button data-k="accessories">Accessories</button></div></div>
      <div class="rail" id="rail"></div>
      <div class="railbar"><i id="railI"></i></div>
    </section>

    <section class="sec" id="collections">
      <div class="duo">
        <div class="feat rv" id="about-col"><img src="${img('col')}" alt="" loading="lazy"><div class="ft"><a class="lnk" href="#kit">Shop now ${ic.arr}</a>${fillTitle('Explore our<br>collections')}</div></div>
        <div class="feat rv" id="about"><img src="${img('about')}" alt="" loading="lazy"><div class="ft"><a class="lnk" href="#journal">About us ${ic.arr}</a>${fillTitle('Built for<br>real weather')}</div></div>
      </div>
    </section>

    <section class="sec" id="insta">
      <div class="shead"><div><h2 class="disp rv">Follow STRATA</h2><p class="rv" style="margin-top:10px">Wear it your way. Tag ${D.handle} for a chance to be featured.</p></div><a class="lnk rv" href="#insta">Follow us ${ic.arr}</a></div>
      <div class="ig"><div class="igt">${D.insta.map(n => `<a href="#insta" aria-label="Post"><img src="${img(n)}" alt="" loading="lazy">${ic.ig}</a>`).join('')}</div><div class="igt" aria-hidden="true">${D.insta.map(n => `<a href="#insta" tabindex="-1"><img src="${img(n)}" alt="" loading="lazy">${ic.ig}</a>`).join('')}</div></div>
    </section>

    <section class="sec" id="journal">
      <div class="shead"><div><h2 class="disp rv">From the journal</h2><p class="rv" style="margin-top:10px">Notes from the field, the studio and the walk home.</p></div><a class="lnk rv" href="#journal">View all ${ic.arr}</a></div>
      <div class="jr">
        ${(j => `<a class="jlead rv" href="#journal" data-cursor="Read"><div class="ji"><img src="${img(j.img)}" alt="" loading="lazy"></div><div class="jb"><div class="meta mono"><b>${j.tag}</b><span>${j.date}</span></div><h3 class="disp">${j.title}</h3><p>${j.teaser}</p><span class="lnk">Read entry ${ic.arr}</span></div></a>`)(D.journal[0])}
        <div class="jlist">${D.journal.slice(1).map(j => `<a class="jrow rv" href="#journal" data-cursor="Read"><div class="ji"><img src="${img(j.img)}" alt="" loading="lazy"></div><div class="jb"><div class="meta mono"><b>${j.tag}</b><span>${j.date}</span></div><h3 class="disp">${j.title}</h3><span class="lnk">Read entry ${ic.arr}</span></div></a>`).join('')}</div>
      </div>
    </section>

    <section class="band" id="band">
      <img src="${img('band')}" alt="" loading="lazy">
      <div class="bt"><div class="tag rv"><i></i>Move through weather.</div><div class="big disp">STRATA</div></div>
    </section>
  </main>

  <footer id="footer">
    <div class="fgrid">
      <div><h6>Categories</h6><ul>${['All', 'Tops', 'Bottoms', 'Outerwear', 'Accessories', 'New arrivals', 'Best sellers', 'Sale'].map(c => `<li><a href="#shop" data-filter="${c.toLowerCase()}">${c}</a></li>`).join('')}</ul></div>
      <div><h6>Support</h6><ul>${['My account', 'Payment methods', 'Returns & refunds', 'Shipping & delivery', 'Terms & conditions', 'Privacy policy'].map(c => `<li><a href="#footer">${c}</a></li>`).join('')}</ul></div>
      <div><h6>About</h6><ul><li><a href="#about">About STRATA</a></li><li><a href="#journal">Journal</a></li><li><a href="#footer">Contact</a></li></ul></div>
      <div><h6>Social</h6><ul>${['Instagram', 'X', 'YouTube', 'TikTok'].map(c => `<li><a href="#insta">${c}</a></li>`).join('')}</ul></div>
      <div class="news"><h4 class="disp">First on the drop</h4><p>New layers, restocks and the journal. One email a month, no noise.</p><form class="nf" id="nf"><input type="email" required placeholder="Email address" aria-label="Email address"><button>Subscribe</button></form><p class="fine">We only use your email for the newsletter. Unsubscribe any time.</p></div>
    </div>
    <div class="fbar mono">${logo}<span>© 2026 STRATA</span><span>Terms · Privacy · Cookies</span></div>
  </footer>

  <aside class="drawer" id="drawer" aria-label="Bag">
    <div class="dh"><h4>Your bag <span id="dN" style="color:var(--y)"></span></h4><button class="x" data-close aria-label="Close bag">${ic.x}</button></div>
    <div class="ship" id="ship"></div>
    <div class="items" id="items"></div>
    <div class="df" id="df"></div>
  </aside>

  <div class="modal" id="modal"><div class="mbox" id="mbox"></div></div>

  <div class="search" id="search">
    <div class="sbar">${ic.search.replace('<svg', '<svg width="26" height="26"')}<input id="sIn" placeholder="Search STRATA" autocomplete="off"><button class="x" data-close aria-label="Close search">${ic.x}</button></div>
    <div class="sres" id="sres"></div>
  </div>

  <div class="toast" id="toast"></div>
  <div class="cur" id="cur">View</div>`;

  /* ---------- SMOOTH SCROLL */
  let lenis = null;
  if (window.Lenis && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    lenis = new Lenis({ lerp: .09, smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
  }
  const lock = on => { document.documentElement.style.overflow = on ? 'hidden' : ''; lenis && (on ? lenis.stop() : lenis.start()); };
  const goTo = sel => { const el = $(sel); if (!el) return; lenis ? lenis.scrollTo(el, { offset: -parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav')) + 1, duration: 1.3 }) : el.scrollIntoView({ behavior: 'smooth' }); };

  /* ---------- ANNOUNCEMENTS */
  let ai = 0; const anns = $$('.ann span');
  setInterval(() => { const a = anns[ai]; a.classList.replace('on', 'out'); ai = (ai + 1) % anns.length; anns[ai].classList.remove('out'); anns[ai].classList.add('on'); setTimeout(() => a.classList.remove('out'), 800); }, 3600);

  /* ---------- HERO SLIDER */
  const hero = $('#hero'), slides = $$('.slide'), thumbs = $$('.thumb'); let cur = 0, timer;
  const DUR = 6500;
  const show = i => {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('on', k === cur));
    thumbs.forEach((t, k) => { t.classList.toggle('on', k === cur); const u = t.querySelector('u'); u.style.animation = 'none'; u.offsetWidth; u.style.animation = ''; });
    $('#hNow').textContent = String(cur + 1).padStart(2, '0');
    clearTimeout(timer); timer = setTimeout(() => show(cur + 1), DUR);
  };
  hero.style.setProperty('--dur', DUR / 1000 + 's');
  thumbs.forEach(t => t.onclick = () => show(+t.dataset.go));
  requestAnimationFrame(() => setTimeout(() => hero.classList.add('ready'), 60));
  timer = setTimeout(() => show(1), DUR);
  let sx = null;
  hero.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  hero.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); sx = null; });

  // rain overlay
  const cv = $('#rain'), cx = cv.getContext('2d'); let drops = [], rw, rh, heroVisible = true;
  const sizeRain = () => { const r = devicePixelRatio > 1 ? 1.5 : 1; rw = cv.width = hero.clientWidth * r; rh = cv.height = hero.clientHeight * r; const n = Math.round((rw * rh) / 9000); drops = Array.from({ length: Math.min(n, 340) }, () => ({ x: Math.random() * rw, y: Math.random() * rh, l: 10 + Math.random() * 26, v: 9 + Math.random() * 14, a: .12 + Math.random() * .3 })); };
  sizeRain(); addEventListener('resize', sizeRain);
  new IntersectionObserver(e => heroVisible = e[0].isIntersecting).observe(hero);
  const rain = () => {
    if (heroVisible) {
      cx.clearRect(0, 0, rw, rh); cx.lineWidth = 1.1; cx.lineCap = 'round';
      for (const d of drops) {
        cx.strokeStyle = `rgba(210,225,240,${d.a})`; cx.beginPath(); cx.moveTo(d.x, d.y); cx.lineTo(d.x - d.l * .18, d.y + d.l); cx.stroke();
        d.y += d.v; d.x -= d.v * .18; if (d.y > rh) { d.y = -d.l; d.x = Math.random() * (rw + 80); }
      }
    }
    requestAnimationFrame(rain);
  };
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) rain();

  /* ---------- KIT RAIL */
  const rail = $('#rail');
  const fillRail = k => {
    const list = k === 'kit' ? group('kit') : k === 'all' ? D.products : D.products.filter(p => p.cat === k);
    rail.innerHTML = list.map(p => card(p)).join('');
    rail.scrollLeft = 0; $$('.rv', rail).forEach(el => requestAnimationFrame(() => el.classList.add('in'))); railBar();
  };
  const railBar = () => { const w = rail.scrollWidth - rail.clientWidth; const f = rail.clientWidth / rail.scrollWidth; $('#railI').style.width = f * 100 + '%'; $('#railI').style.left = (w > 0 ? rail.scrollLeft / w : 0) * (1 - f) * 100 + '%'; };
  rail.addEventListener('scroll', railBar, { passive: true }); addEventListener('resize', railBar);
  $$('#kitTabs button').forEach(b => b.onclick = () => { $$('#kitTabs button').forEach(x => x.classList.toggle('on', x === b)); fillRail(b.dataset.k); });
  fillRail('kit');
  // drag to scroll (mouse)
  let dragX = null, dragL = 0, moved = false;
  rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; dragX = e.clientX; dragL = rail.scrollLeft; moved = false; });
  addEventListener('pointermove', e => { if (dragX == null) return; const dx = e.clientX - dragX; if (Math.abs(dx) > 5) { moved = true; rail.classList.add('drag'); } rail.scrollLeft = dragL - dx; });
  addEventListener('pointerup', () => { if (dragX == null) return; dragX = null; setTimeout(() => rail.classList.remove('drag'), 0); });
  rail.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);

  /* ---------- BAG */
  const KEY = 'strata-bag';
  let bag = []; try { bag = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { bag = []; }
  bag = bag.filter(l => P[l.id]);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) { } };
  const totals = () => { const sub = bag.reduce((s, l) => s + P[l.id].price * l.q, 0); const disc = sub >= D.discount.threshold ? sub * D.discount.rate : 0; return { sub, disc, tot: sub - disc, n: bag.reduce((s, l) => s + l.q, 0) }; };
  const renderBag = () => {
    const t = totals();
    const b = $('#bagN'); b.textContent = t.n; b.classList.toggle('on', t.n > 0);
    $('#dN').textContent = t.n ? `(${t.n})` : '';
    const left = Math.max(0, D.discount.threshold - t.sub);
    $('#ship').innerHTML = (left > 0 ? `Add <b>${money(left)}</b> more for 20% off your order` : `<b>20% off unlocked.</b> Shipping is free.`) + `<div class="bar"><i style="width:${Math.min(100, t.sub / D.discount.threshold * 100)}%"></i></div>`;
    $('#items').innerHTML = bag.length ? bag.map((l, i) => { const p = P[l.id]; return `<div class="it"><img src="${img(p.img)}" alt=""><div><h5>${p.name}</h5><small>Size ${l.s} · <span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${l.c};border:1px solid #555;vertical-align:-1px"></span></small><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Less">−</button><span>${l.q}</span><button data-q="${i}" data-d="1" aria-label="More">+</button></div></div><div class="r"><b>${money(p.price * l.q)}</b><button class="rm" data-rm="${i}">Remove</button></div></div>`; }).join('')
      : `<div class="empty"><div class="disp">Bag's empty</div><p>Quick-add a size from any product card.</p></div>`;
    $('#df').innerHTML = `<div class="row"><span>Subtotal</span><span>${money(t.sub)}</span></div>${t.disc ? `<div class="row d"><span>20% off</span><span>−${money(t.disc)}</span></div>` : ''}<div class="row"><span>Shipping</span><span>Free</span></div><div class="row t"><span>Total</span><span>${money(t.tot)}</span></div><button class="btn y" id="checkout" ${bag.length ? '' : 'disabled style="opacity:.4;pointer-events:none"'}>Checkout ${ic.arr}</button>`;
  };
  const add = (id, s, c) => {
    const p = P[id]; c = c || p.colors[0]; s = s || p.sizes[0];
    const l = bag.find(x => x.id === id && x.s === s && x.c === c); l ? l.q++ : bag.push({ id, s, c, q: 1 });
    save(); renderBag();
    const bb = $('#bagBtn'); bb.classList.remove('bump'); bb.offsetWidth; bb.classList.add('bump');
    toast(`<img src="${img(p.img)}" alt=""><i></i>${p.name} · ${s} added`);
  };
  renderBag();

  /* ---------- OVERLAYS */
  const scrim = $('#scrim'); let openEl = null;
  const open = el => { closeAll(); $('#cur').classList.remove('on'); openEl = el; el.classList.add('open'); scrim.classList.add('on'); lock(true); };
  const closeAll = () => { $$('.drawer.open,.modal.open,.search.open,.menu.open').forEach(e => e.classList.remove('open')); closeMega(); scrim.classList.remove('on'); openEl = null; lock(false); };
  scrim.onclick = closeAll;
  addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
  $('#bagBtn').onclick = () => open($('#drawer'));

  // mega menu
  const mega = $('#mega'), nav = $('#nav');
  let megaAt = 0;
  const openMega = () => { if (!mega.classList.contains('open')) megaAt = Date.now(); mega.classList.add('open'); nav.classList.add('mega-open'); scrim.classList.add('on'); $('#megaBtn').setAttribute('aria-expanded', 'true'); };
  const closeMega = () => { mega.classList.remove('open'); nav.classList.remove('mega-open'); $('#megaBtn').setAttribute('aria-expanded', 'false'); if (!openEl) scrim.classList.remove('on'); };
  $('#megaBtn').onclick = () => (mega.classList.contains('open') && Date.now() - megaAt > 600) ? closeMega() : openMega();
  let mt; $('#megaBtn').onmouseenter = () => { if (matchMedia('(hover:hover)').matches) { clearTimeout(mt); openMega(); } };
  [mega, $('#megaBtn')].forEach(el => { el.onmouseleave = () => { if (matchMedia('(hover:hover)').matches) mt = setTimeout(closeMega, 220); }; el.addEventListener('mouseenter', () => clearTimeout(mt)); });

  // burger
  $('#burger').onclick = () => { const m = $('#menu'); if (m.classList.contains('open')) closeAll(); else { open(m); scrim.classList.remove('on'); } };

  // search
  const sres = $('#sres'), sIn = $('#sIn');
  const runSearch = q => {
    q = q.trim().toLowerCase();
    let list = D.products;
    if (q && q !== 'all') list = list.filter(p => (p.name + ' ' + p.cat + ' ' + p.badges.join(' ') + ' ' + p.spec + ' ' + (p.was ? 'sale' : '') + ' ' + (p.group === 'new' ? 'new arrivals' : p.group === 'best' ? 'best sellers' : '')).toLowerCase().includes(q.replace(/s$/, '')));
    sres.innerHTML = list.length ? list.map(p => card(p)).join('') : `<div class="snone">Nothing matches “${q}”. Try outerwear, tee or pack.</div>`;
    $$('.rv', sres).forEach(el => el.classList.add('in'));
  };
  $('#sBtn').onclick = () => { open($('#search')); runSearch(sIn.value); setTimeout(() => sIn.focus(), 300); };
  sIn.oninput = () => runSearch(sIn.value);

  // product modal
  const openProduct = id => {
    const p = P[id]; let size = null, color = p.colors[0];
    $('#mbox').innerHTML = `
      <div class="mimg"><img src="${img(p.img)}" alt="${p.name}"><div class="badges">${p.badges.map(b => `<span class="${badgeCls(b)}">${b}</span>`).join('')}</div></div>
      <div class="mb">
        <div class="top"><div><div class="mono" style="color:var(--mute);margin-bottom:8px">${p.cat}</div><h3 class="disp">${p.name}</h3></div><button class="x" data-close aria-label="Close">${ic.x}</button></div>
        ${priceHTML(p)}
        <p>${p.spec}. Built for daily wear in changing weather, with a cut that layers over knitwear.</p>
        <div class="opt"><h6>Colour</h6><div class="cols">${p.colors.map((c, i) => `<button style="background:${c}" data-col="${c}" class="${i ? '' : 'on'}" aria-label="Colour ${i + 1}"></button>`).join('')}</div></div>
        <div class="opt"><h6>Size</h6><div class="sizes" id="mSizes">${p.sizes.map(s => `<button data-sz="${s}" class="${p.sizes.length === 1 ? 'on' : ''}">${s}</button>`).join('')}</div></div>
        <button class="btn y" id="mAdd">Add to bag ${ic.plus.replace('<svg', '<svg width="13"')}</button>
        <div class="perks"><div><b>Free shipping</b>On every order</div><div><b>30-day returns</b>Free and easy</div></div>
      </div>`;
    if (p.sizes.length === 1) size = p.sizes[0];
    $$('#mbox [data-sz]').forEach(b => b.onclick = () => { size = b.dataset.sz; $$('#mbox [data-sz]').forEach(x => x.classList.toggle('on', x === b)); });
    $$('#mbox [data-col]').forEach(b => b.onclick = () => { color = b.dataset.col; $$('#mbox [data-col]').forEach(x => x.classList.toggle('on', x === b)); });
    $('#mAdd').onclick = () => { if (!size) { const s = $('#mSizes'); s.classList.remove('shake'); s.offsetWidth; s.classList.add('shake'); toast('<i></i>Pick a size first'); return; } add(p.id, size, color); closeAll(); };
    open($('#modal'));
  };

  // filters (category links) → open search prefilled
  const filterTo = f => { const map = { all: '', 'new arrivals': 'new arrivals', 'best sellers': 'best sellers', sale: 'sale' }; sIn.value = f in map ? map[f] : f; open($('#search')); runSearch(sIn.value); };

  /* ---------- GLOBAL CLICKS */
  document.addEventListener('click', e => {
    const t = e.target;
    const a = t.closest('[data-add]'); if (a) { e.preventDefault(); e.stopPropagation(); add(a.dataset.add, a.dataset.size); return; }
    const q = t.closest('[data-q]'); if (q) { const l = bag[+q.dataset.q]; l.q += +q.dataset.d; if (l.q < 1) bag.splice(+q.dataset.q, 1); save(); renderBag(); return; }
    const rm = t.closest('[data-rm]'); if (rm) { bag.splice(+rm.dataset.rm, 1); save(); renderBag(); return; }
    if (t.closest('#checkout')) { toast('<i></i>Demo store: connect your checkout here'); return; }
    if (t.closest('[data-close]')) { closeAll(); return; }
    const op = t.closest('[data-open]'); if (op) { e.preventDefault(); openProduct(op.dataset.open); return; }
    const fl = t.closest('[data-filter]'); if (fl) { e.preventDefault(); filterTo(fl.dataset.filter); return; }
    const pp = t.closest('.pop button'); if (pp) { add(pp.dataset.p); return; }
    const dot = t.closest('.dot'); if (dot) { togglePop(dot); return; }
    const link = t.closest('a[href^="#"]'); if (link) { const h = link.getAttribute('href'); if (h.length > 1 && $(h)) { e.preventDefault(); closeAll(); goTo(h); } else if (h === '#top') { e.preventDefault(); closeAll(); lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: 'smooth' }); } }
    if (!t.closest('.pop')) $$('.pop.on').forEach(p => p.classList.remove('on')), $$('.dot.on').forEach(d => d.classList.remove('on'));
  });

  /* ---------- HOTSPOTS */
  const togglePop = dot => {
    const host = dot.parentElement; const p = P[dot.dataset.p];
    let pop = host.querySelector('.pop'); if (!pop) { pop = document.createElement('div'); pop.className = 'pop'; host.appendChild(pop); }
    const was = dot.classList.contains('on');
    $$('.pop.on').forEach(x => x.classList.remove('on')); $$('.dot.on').forEach(d => d.classList.remove('on'));
    if (was) return;
    pop.innerHTML = `<img src="${img(p.img)}" alt=""><div data-open="${p.id}" style="cursor:pointer"><small>${p.cat}</small><strong>${p.name}</strong><span>${money(p.price)}</span></div><button data-p="${p.id}" aria-label="Add ${p.name}">${ic.plus}</button>`;
    const hr = host.getBoundingClientRect(), dr = dot.getBoundingClientRect(), pw = pop.offsetWidth || 230;
    let x = dr.left - hr.left + 22, y = dr.top - hr.top - 20;
    if (x + pw > hr.width - 10) x = dr.left - hr.left - pw - 8;
    pop.style.left = Math.max(10, x) + 'px'; pop.style.top = Math.min(Math.max(10, y), hr.height - 100) + 'px';
    dot.classList.add('on'); requestAnimationFrame(() => pop.classList.add('on'));
  };
  $$('.dot').forEach(d => d.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches && !d.classList.contains('on')) togglePop(d); }));

  /* ---------- NEWSLETTER */
  $('#nf').onsubmit = e => { e.preventDefault(); const f = e.target; f.classList.add('done'); f.querySelector('button').textContent = 'Subscribed'; f.querySelector('input').value = ''; toast("<i></i>You're on the list"); };

  /* ---------- TOAST */
  let tt; function toast(h) { const t = $('#toast'); t.innerHTML = h; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); }

  /* ---------- CURSOR */
  const curEl = $('#cur');
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    addEventListener('pointermove', e => {
      curEl.style.setProperty('--cx', e.clientX + 'px'); curEl.style.setProperty('--cy', e.clientY + 'px');
      const h = e.target.closest && e.target.closest('[data-cursor]');
      if (h && !e.target.closest('.quick') && !document.querySelector('.drawer.open,.modal.open,.search.open')) { curEl.textContent = h.dataset.cursor; curEl.classList.add('on'); } else curEl.classList.remove('on');
    }, { passive: true });
  }

  /* ---------- REVEAL + SCROLL EFFECTS */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => io.observe(el));
  const fills = $$('[data-fill]'), band = $('#band'), bandImg = $('#band img');
  const onScroll = () => {
    const vh = innerHeight;
    for (const f of fills) { const r = f.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh + 50) continue; const v = Math.min(1, Math.max(0, (vh * .92 - r.top) / (vh * .5))); f.style.setProperty('--f', v.toFixed(3)); }
    const br = band.getBoundingClientRect(); if (br.top < vh && br.bottom > 0) bandImg.style.setProperty('--py', ((br.top - vh / 2) * -.12).toFixed(1));
  };
  lenis ? lenis.on('scroll', onScroll) : addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll); onScroll();
  // fit the end-card wordmark to the full width
  const big = $('.band .big');
  const fitBig = () => { big.style.setProperty('--bf', 36); const w = big.scrollWidth, avail = big.parentElement.clientWidth; if (w) big.style.setProperty('--bf', (36 * avail / w * .995).toFixed(2)); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fitBig); addEventListener('resize', fitBig);

  // pause hero when tab hidden
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(timer); hero.classList.add('paused'); } else { hero.classList.remove('paused'); show(cur); } });
})();
