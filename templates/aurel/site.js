(() => {
  const D = window.AUREL, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const img = n => `img/${n}.webp`;
  const arr = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 7h12M8 2l5 5-5 5"/></svg>';
  const btnAr = `<span class="ar">${arr}${arr}</span>`;
  const ne = '<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 8l6-6M3 2h5v5"/></svg>';
  const tick = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 8.5l4 4 8-9"/></svg>';
  const x = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 1l12 12M13 1L1 13"/></svg>';
  // Aurel mark: an open ring with a short tangent stroke
  const mark = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 12a8 8 0 1 1-4.2-7"/><path d="M14 3.5l6 1.2-1 5.8"/><circle cx="12" cy="12" r="2.2" fill="#FF4D1A" stroke="none"/></svg>';
  const logo = `<a class="logo" href="#top">${mark}${D.brand}</a>`;
  const words = t => t.split('<br>').map(line => line.split(' ').map(w => `<span class="w"><span>${w}</span></span>`).join(' ')).join('<br>');
  const chars = t => t.split(' ').map(w => `<span class="cw">${[...w].map(c => `<span class="ch"><span>${c}</span></span>`).join('')}</span>`).join(' ');
  const pill = t => `<span class="pill rv"><i></i>${t}</span>`;
  const head = (p, t, c, extra = '') => `<div class="shead"><div class="split"><div>${pill(p)}<h2 class="serif wr">${words(t)}</h2><p class="rv">${c}</p></div>${extra}</div></div>`;
  const icons = [
    '<path d="M4 20l4-4m-2-6l8 8m-6-12l10 10-3 3L5 9z"/>', '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>', '<path d="M4 18V6m0 12h16M8 14l3-4 3 2 5-6"/>',
    '<rect x="4" y="5" width="16" height="12" rx="2"/><path d="M9 20h6"/>', '<path d="M5 12a7 7 0 0 1 14 0M8 12a4 4 0 0 1 8 0M12 12v8"/>',
    '<path d="M4 12h4l2-6 4 12 2-6h4"/>', '<path d="M12 4v16M4 12h16"/><circle cx="12" cy="12" r="8"/>'
  ];
  const ring = (cls, n, off) => `<div class="ring ${cls}">${Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + off; return `<i style="left:${50 + 50 * Math.cos(a)}%;top:${50 + 50 * Math.sin(a)}%"><svg viewBox="0 0 24 24">${icons[(i * 3 + (cls ? 1 : 0)) % icons.length]}</svg></i>`; }).join('')}</div>`;
  const clients = [['s', 'Veyra'], ['m', 'Northfold'], ['s', 'Elora'], ['m', 'Brightline'], ['s', 'Orvian'], ['m', 'Beatwave'], ['s', 'Velora'], ['m', 'Kestrel & Co']];
  const glyphs = ['<circle cx="11" cy="11" r="8"/>', '<path d="M3 19L11 3l8 16z"/>', '<rect x="3" y="3" width="16" height="16" rx="4"/>', '<path d="M3 11h16M11 3v16"/>'];

  $('#app').innerHTML = `
  <div class="loader" id="loader"><div class="lin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path class="lp" d="M20 12a8 8 0 1 1-4.2-7"/><path class="lp" d="M14 3.5l6 1.2-1 5.8"/></svg><b id="lnum">0</b></div><span class="lbar"><i id="lbar"></i></span></div>
  <div class="prog" id="prog"></div>
  <div class="frame"><i></i><i></i></div>
  <div class="peek" id="peek"><img alt=""></div>
  <header class="nav" id="nav"><div class="wrap">${logo}
    <nav class="links"><a href="#top">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="#cases">Case studies</a><a href="#blog">Blog</a></nav>
    <a class="btn" href="#book" data-book>Get started ${btnAr}</a>
    <button class="burger" id="burger" aria-label="Menu"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 6h14M2 12h14"/></svg></button>
  </div></header>
  <nav class="menu" id="menu"><a href="#top">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="#cases">Case studies</a><a href="#pricing">Pricing</a><a href="#blog">Blog</a><a class="btn" href="#book" data-book>Get started ${btnAr}</a></nav>

  <main id="top">
  <section class="hero" id="hero"><div class="wrap">
    <div class="htags">${D.hero.tags.map(t => `<a href="#services">${t}${ne}</a>`).join('')}</div>
    <div class="hside rv"><b>${D.about.stats[0].n}${D.about.stats[0].s}</b><span>${D.hero.side}</span></div>
    <div class="statue" id="statue"><div class="tilt" id="tilt"><div class="halo"></div><img src="${img('hero')}" alt="Marble Greek goddess holding a chrome sphere" fetchpriority="high"><div class="shine"></div></div></div>
    <h1 class="htitle serif" id="htitle"><span class="l1">${chars(D.hero.l1)}</span><span class="l2">${chars(D.hero.l2)}</span></h1>
    <a class="badge" href="#about" aria-label="Scroll to about"><svg viewBox="0 0 120 120"><defs><path id="bc" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs><text><textPath href="#bc">Scroll to explore · Aurel studio · </textPath></text></svg><i><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 1v12M2 8l5 5 5-5"/></svg></i></a>
  </div></section>

  <div class="logos" aria-label="Clients"><div class="row">${[0, 1].map(() => clients.map(([k, n], i) => `<span class="${k}"><svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.6">${glyphs[i % 4]}</svg>${n}</span>`).join('')).join('')}</div></div>

  <section id="about"><div class="wrap">
    ${head('About', D.about.title, D.about.copy)}
    <div class="ab">
      <div class="box abp rv"><div class="ph"><img src="${img('about')}" alt="" loading="lazy"></div><p class="pq">${D.about.pull}</p>
        <div class="stats">${D.about.stats.map(s => `<div><b data-count="${s.n}" data-dec="${s.d || 0}" data-suf="${s.s}">0${s.s}</b><span>${s.l}</span></div>`).join('')}</div></div>
      <div class="abr">
        <div class="box rv"><span class="dash">What we do</span><h3 class="serif">${D.about.what}</h3><div class="chips">${D.about.chips.map(c => `<span>${c}</span>`).join('')}</div></div>
        <div class="box orbit rv">${ring('', 6, -Math.PI / 2)}${ring('r2', 8, 0.3)}<div class="core"><b data-count="${D.about.orbit}" data-suf="+">0+</b><span>Brands we've supported</span></div></div>
      </div>
    </div>
  </div></section>

  <section id="services"><div class="wrap">
    ${head('Services', 'We build brands<br>people remember.', 'Strategy, creative and performance under one roof. Everything you need to get noticed, win trust and grow.')}
    <div class="acc">${D.services.map((s, i) => `
      <div class="svc rv${i ? '' : ' open'}" data-peek="${img(s.imgs[0])}"><button aria-expanded="${i ? 'false' : 'true'}"><h3 class="serif"><span class="num">0${i + 1}</span>${s.t}</h3><span class="pm"></span></button>
        <div class="sbody"><div><div class="sin"><p>${s.d}</p><div class="subs">${s.subs.map(x => `<span>${x}<i></i></span>`).join('')}</div><div class="gal">${s.imgs.map(m => `<div><img src="${img(m)}" alt="" loading="lazy"></div>`).join('')}</div></div></div></div>
      </div>`).join('')}</div>
  </div></section>

  <section id="cases"><div class="wrap">
    ${head('Case studies', 'Pilots that become<br>lasting systems.', 'A few recent projects, from first brief to a system the client runs on their own.')}
    <div class="cases">${D.cases.map(c => `<a class="case rv" href="#cases" data-cursor="View"><div class="im"><img src="${img(c.img)}" alt="" loading="lazy"><span class="tg">${c.tag}<em>${ne.replace('<svg', '<svg width="11"')}</em></span></div><h3 class="serif">${c.name}</h3><div class="meta"><b>${c.year}</b><span>${c.weeks} weeks</span></div><p>${c.note}</p></a>`).join('')}</div>
  </div></section>

  <section id="process"><div class="wrap proc">
    <div class="left">${pill('Process')}<h2 class="serif wr">${words('From first brief to<br>a system you run.')}</h2><p class="rv">Three steps, each with a clear outcome, so you always know what happens next.</p></div>
    <div class="prail" id="prail"><div class="steps">${D.process.map((p, i) => `<div class="step"><b>0${i + 1}</b><h3 class="serif">${p.t}</h3><p>${p.d}</p></div>`).join('')}</div></div>
  </div></section>

  <section id="pricing"><div class="wrap">
    ${head('Pricing', 'Simple pricing,<br>from pilot to partner.', "Start with one focused project, then scale into an ongoing partnership when you're ready.", `<div class="toggle rv" id="bill"><button class="on" data-b="m">Monthly</button><button data-b="y">Yearly<small>−15%</small></button></div>`)}
    <div class="plans">${D.plans.map(p => `<div class="plan rv${p.featured ? ' dark' : ''}"><div class="top"><span>${p.name}</span>${p.featured ? '<em>Most chosen</em>' : ''}</div><div class="pr"><b data-price="${p.price.replace(',', '')}" data-per="${p.per}">$${p.price}</b><span>/ ${p.per}</span></div><p class="cp">${p.copy}</p><a class="btn full" href="#book" data-book data-plan="${p.name}">${p.cta} ${btnAr}</a><h6>${p.featured ? 'Everything in this plan' : 'What you get'}</h6><ul>${p.items.map(i => `<li>${tick}${i}</li>`).join('')}</ul></div>`).join('')}</div>
  </div></section>

  <section id="blog"><div class="wrap">
    ${head('Blog', 'Turn attention<br>into real growth.', 'Short, practical notes from the work we do every week.', `<a class="btn rv" href="#blog">All articles ${btnAr}</a>`)}
    <div class="blog">${D.blog.map(b => `<a class="post rv" href="#blog" data-cursor="Read"><div class="im"><img src="${img(b.img)}" alt="" loading="lazy"></div><div class="tg">${b.tag}</div><div class="dt">${b.date}</div><h3 class="serif">${b.t}</h3></a>`).join('')}</div>
  </div></section>

  <section id="team"><div class="wrap">
    ${head('Team', 'The people behind<br>the work.', 'A small senior team. The people you meet on the first call are the people who do the work.')}
    <div class="team">${D.team.map(t => `<div class="mem rv"><div class="im"><img src="${img(t.img)}" alt="${t.n}" loading="lazy"><div class="so"><a href="#team" aria-label="LinkedIn"><svg viewBox="0 0 16 16" fill="currentColor"><path d="M3 6h2v7H3zM4 2.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4zM7 6h2v1c.4-.7 1.2-1.2 2.3-1.2C13 5.8 14 7 14 9v4h-2V9.4c0-1-.4-1.7-1.3-1.7S9 8.4 9 9.4V13H7z"/></svg></a><a href="#team" aria-label="X"><svg viewBox="0 0 16 16" fill="currentColor"><path d="M12.2 2h2.1L9.7 7.2 15 14h-4.2L7.5 9.8 3.8 14H1.7l4.9-5.6L1.5 2h4.3l3 3.9zm-.7 10.8h1.2L5 3.2H3.8z"/></svg></a></div></div><div class="nm"><b>${t.n}</b><span>${t.r}</span></div></div>`).join('')}</div>
  </div></section>

  <section id="quotes"><div class="wrap">
    ${head('Testimonials', 'What clients say<br>after the pilot.', 'Three teams, in their own words.')}
    <div class="tst rv"><div class="tl"><div class="tqs">${D.quotes.map((q, i) => `<div class="tq${i ? '' : ' on'}"><h3 class="serif">${q.h}</h3><p>${q.q}</p></div>`).join('')}</div>
      <div class="tby" id="tby"></div>
      <div class="tnav"><b id="tn">01</b>${D.quotes.map((_, i) => `<button class="${i ? '' : 'on'}" data-t="${i}" aria-label="Testimonial ${i + 1}"></button>`).join('')}<button class="arr" data-tp="-1" aria-label="Previous"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 7H1M6 2L1 7l5 5"/></svg></button><button class="arr" data-tp="1" aria-label="Next">${arr}</button></div></div>
      <div class="tim">${D.quotes.map((q, i) => `<img class="${i ? '' : 'on'}" src="${img(q.img)}" alt="" loading="lazy">`).join('')}</div></div>
  </div></section>

  <section id="faq"><div class="wrap">
    ${head('FAQ', 'Questions, answered<br>before you ask.', 'Everything you need to know about how we work, what it costs and what happens after the first project.')}
    <div class="fq"><div class="ph rv"><img src="${img('faq')}" alt="" loading="lazy"><div class="chat"><b><i></i>We reply within a day</b>Still unsure? Send us your question and a real person answers.</div></div>
      <div class="qs rv">${D.faq.map((f, i) => `<div class="q${i ? '' : ' open'}"><button aria-expanded="${i ? 'false' : 'true'}"><h4>${f.q}</h4><span class="pm"></span></button><div class="sbody"><div><p>${f.a}</p></div></div></div>`).join('')}</div></div>
  </div></section>

  <div class="band" id="band"><div class="brow">${Array.from({ length: 4 }, () => `<span>Brands people remember</span><i>✦</i><span class="it">strategy</span><i>✦</i><span>creative</span><i>✦</i><span class="it">performance</span><i>✦</i>`).join('')}</div></div>
  <section><div class="wrap"><div class="cta" id="book">
    <img class="ghost" src="${img('hero')}" alt="" loading="lazy">
    <h2 class="serif wr">${words(D.cta.t)}</h2><p class="rv">${D.cta.d}</p><a class="btn w rv" href="#book" data-book>Book a free call ${btnAr}</a>
    <div class="facts">${D.cta.facts.map(f => `<div class="rv"><b>${f.n}</b><span>${f.l}</span></div>`).join('')}</div>
  </div></div></section>
  </main>

  <footer><div class="wrap">
    <div class="fg"><div class="fl">${logo}<p>A growth studio for brands that want to be remembered.</p><form class="nf" id="nf"><input type="email" required placeholder="Your email" aria-label="Email"><button>Subscribe</button></form></div>
      <div class="cols"><div><h5>Navigation</h5><ul><li><a href="#top">Home</a></li><li><a href="#about">About</a></li><li><a href="#cases">Case studies</a></li><li><a href="#pricing">Pricing</a></li><li><a href="#blog">Blog</a></li></ul></div>
        <div><h5>Services</h5><ul>${D.services.map(s => `<li><a href="#services">${s.t}</a></li>`).join('')}</ul></div>
        <div><h5>Get in touch</h5><ul><li><a href="mailto:${D.email}">${D.email}</a></li><li><a href="#book">${D.phone}</a></li><li>${D.city}</li><li><a href="#team">Instagram</a> · <a href="#team">LinkedIn</a></li></ul></div></div></div>
    <div class="big" id="big">${[...D.brand.toLowerCase()].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</div>
    <div class="fbar"><span>© 2026 ${D.brand} Studio</span><span>Privacy · Terms</span></div>
  </div></footer>

  <div class="modal" id="modal"><div class="mbox">
    <div class="top"><h3 class="serif">Book a free call</h3><button class="x" data-close aria-label="Close">${x}</button></div>
    <p>Thirty minutes, no slides. Pick a time and tell us what you want to grow.</p>
    <form class="fgp" id="bf"><label>Name<input required name="n" autocomplete="name"></label><label>Work email<input required type="email" name="e" autocomplete="email"></label>
      <label>Plan<input name="p" id="bfp" placeholder="Not sure yet"></label>
      <div><div style="font-size:14px;color:var(--ink2);margin-bottom:6px">Preferred time</div><div class="slots" id="slots">${['Mon 10:00', 'Tue 14:00', 'Wed 11:30', 'Thu 16:00', 'Fri 09:30'].map((s, i) => `<button type="button" class="${i ? '' : 'on'}">${s}</button>`).join('')}</div></div>
      <label>What do you want to grow?<textarea rows="3" name="m"></textarea></label>
      <button class="btn full">Request the call ${btnAr}</button></form>
  </div></div>
  <div class="toast" id="toast"></div>
  <div class="cur" id="cur"></div>`;

  /* smooth scroll */
  let lenis = null;
  if (window.Lenis && !matchMedia('(prefers-reduced-motion:reduce)').matches) { lenis = new Lenis({ lerp: .09, smoothWheel: true }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  const navH = () => parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav')) || 80;
  const goTo = h => { const el = h === '#top' ? 0 : $(h); if (el == null) return; lenis ? lenis.scrollTo(el, { offset: el ? -navH() + 1 : 0, duration: 1.3 }) : (el ? el.scrollIntoView({ behavior: 'smooth' }) : scrollTo({ top: 0, behavior: 'smooth' })); };
  const lock = on => { document.documentElement.style.overflow = on ? 'hidden' : ''; lenis && (on ? lenis.stop() : lenis.start()); };

  /* menus & modal */
  const menu = $('#menu'), modal = $('#modal');
  $('#burger').onclick = () => { const o = menu.classList.toggle('open'); lock(o); };
  const openBook = plan => { menu.classList.remove('open'); $('#bfp').value = plan || ''; modal.classList.add('open'); lock(true); setTimeout(() => $('#bf input').focus({ preventScroll: true }), 350); };
  const closeAll = () => { modal.classList.remove('open'); menu.classList.remove('open'); lock(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
  modal.addEventListener('click', e => { if (e.target === modal) closeAll(); });
  $$('#slots button').forEach(b => b.onclick = () => $$('#slots button').forEach(x => x.classList.toggle('on', x === b)));
  $('#bf').onsubmit = e => { e.preventDefault(); closeAll(); e.target.reset(); toast("Thanks, we'll confirm your call by email."); };
  $('#nf').onsubmit = e => { e.preventDefault(); e.target.classList.add('done'); e.target.querySelector('button').textContent = 'Subscribed'; e.target.querySelector('input').value = ''; toast("You're on the list."); };

  document.addEventListener('click', e => {
    const t = e.target;
    const bk = t.closest('[data-book]'); if (bk) { e.preventDefault(); openBook(bk.dataset.plan); return; }
    if (t.closest('[data-close]')) { closeAll(); return; }
    const a = t.closest('a[href^="#"]'); if (a) { const h = a.getAttribute('href'); if (h === '#top' || (h.length > 1 && $(h))) { e.preventDefault(); menu.classList.remove('open'); lock(false); goTo(h); } }
  });

  /* accordions (one open at a time per group) */
  const accordion = (sel) => $$(sel).forEach(item => item.querySelector('button').addEventListener('click', () => {
    const open = !item.classList.contains('open');
    $$(sel).forEach(o => { o.classList.remove('open'); o.querySelector('button').setAttribute('aria-expanded', 'false'); });
    if (open) { item.classList.add('open'); item.querySelector('button').setAttribute('aria-expanded', 'true'); }
    setTimeout(() => lenis && lenis.resize(), 750);
  }));
  accordion('.svc'); accordion('.q');

  /* pricing toggle */
  $$('#bill button').forEach(b => b.onclick = () => {
    $$('#bill button').forEach(x => x.classList.toggle('on', x === b)); const y = b.dataset.b === 'y';
    $$('[data-price]').forEach(p => { const v = +p.dataset.price, per = p.dataset.per; const show = per === 'month' && y ? Math.round(v * .85) : v; p.textContent = '$' + show.toLocaleString('en-US'); p.nextElementSibling.textContent = '/ ' + (per === 'month' ? (y ? 'month, billed yearly' : 'month') : per); });
  });

  /* testimonials */
  let ti = 0, tt; const tqs = $$('.tq'), tims = $$('.tim img'), tbs = $$('[data-t]');
  const showT = i => { const prev = ti; ti = (i + tqs.length) % tqs.length; tqs.forEach((q, k) => q.classList.toggle('on', k === ti)); tims.forEach((m, k) => { m.classList.remove('out'); if (k === prev && prev !== ti) m.classList.add('out'); m.classList.toggle('on', k === ti); }); tbs.forEach((b, k) => b.classList.toggle('on', k === ti)); $('#tn').textContent = '0' + (ti + 1); const q = D.quotes[ti]; $('#tby').innerHTML = `<b>${q.n}</b><i></i><span>${q.r}</span>`; clearInterval(tt); tt = setInterval(() => showT(ti + 1), 6500); };
  tbs.forEach(b => b.onclick = () => showT(+b.dataset.t)); $$('[data-tp]').forEach(b => b.onclick = () => showT(ti + +b.dataset.tp)); showT(0);

  /* toast */
  let tto; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tto); tto = setTimeout(() => t.classList.remove('on'), 2600); }

  /* reveal + counters */
  const count = el => { const end = +el.dataset.count, dec = +el.dataset.dec || 0, suf = el.dataset.suf || '', t0 = performance.now(); const step = t => { const p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3); el.textContent = (end * e).toFixed(dec) + suf; if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('in'); if (e.target.matches('[data-count]')) count(e.target); io.unobserve(e.target); }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv,.wr').forEach(el => io.observe(el));
  $$('[data-count]').forEach(el => io.observe(el));

  /* scroll-driven: hero statue, process rail, nav hide */
  const hero = $('#hero'), statue = $('#statue'), prail = $('#prail'), steps = $$('.step'), nav = $('#nav'); let lastY = 0;
  const onScroll = () => {
    const y = scrollY, vh = innerHeight;
    const hp = Math.min(1, Math.max(0, y / (hero.offsetHeight || vh)));
    statue.style.setProperty('--sy', (hp * 120).toFixed(1)); statue.style.setProperty('--sp', hp.toFixed(3));
    const r = prail.getBoundingClientRect(); const pp = Math.min(1, Math.max(0, (vh * .6 - r.top) / r.height)); prail.style.setProperty('--pp', pp.toFixed(3));
    steps.forEach((s, i) => s.classList.toggle('on', pp >= i / steps.length - .02 || i === 0));
    nav.classList.toggle('hide', y > lastY && y > 400 && !menu.classList.contains('open')); lastY = y;
  };
  lenis ? lenis.on('scroll', onScroll) : addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const cur = $('#cur');
    addEventListener('pointermove', e => {
      statue.style.setProperty('--mx', ((e.clientX / innerWidth) - .5).toFixed(3));
      cur.style.setProperty('--cx', e.clientX + 'px'); cur.style.setProperty('--cy', e.clientY + 'px');
      const h = e.target.closest && e.target.closest('[data-cursor]'); if (h) { cur.textContent = h.dataset.cursor; cur.classList.add('on'); } else cur.classList.remove('on');
    }, { passive: true });
  }

  /* ================= MOTION LAYER ================= */
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // preloader: counts to 100 while images decode, then lifts like a curtain
  (() => {
    const L = $('#loader'), num = $('#lnum'), bar = $('#lbar'); document.documentElement.classList.add('loading'); lenis && lenis.stop();
    const heroImg = $('#statue img'); let target = 70, v = 0, done = false;
    const finish = () => { if (done) return; done = true; target = 100; };
    (heroImg.complete ? Promise.resolve() : new Promise(r => { heroImg.onload = heroImg.onerror = r; })).then(() => (document.fonts ? document.fonts.ready : 0)).then(finish);
    setTimeout(finish, 2600);
    const tick = () => { v += (target - v) * (reduce ? 1 : .09); const n = Math.min(100, Math.round(v + .4)); num.textContent = n; bar.style.transform = `scaleX(${n / 100})`;
      if (n >= 100) { L.classList.add('out'); document.documentElement.classList.remove('loading'); lenis && lenis.start(); setTimeout(() => $('#hero').classList.add('go'), 250); setTimeout(() => L.remove(), 1400); return; }
      requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  })();
  // hero chars stagger index
  $$('#htitle .ch').forEach((c, i) => c.style.setProperty('--d', (i * 0.028).toFixed(3) + 's'));
  // magnetic buttons
  if (fine) $$('.btn,.badge,.burger').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
    b.addEventListener('pointerleave', () => b.style.transform = '');
  });
  // statue 3D tilt + glare following the pointer
  const tilt = $('#tilt'); let tx = 0, ty = 0, cx2 = 0, cy2 = 0;
  if (fine && !reduce) { addEventListener('pointermove', e => { tx = (e.clientX / innerWidth - .5); ty = (e.clientY / innerHeight - .5); }, { passive: true });
    const loopT = () => { cx2 += (tx - cx2) * .06; cy2 += (ty - cy2) * .06; tilt.style.transform = `rotateY(${cx2 * 14}deg) rotateX(${-cy2 * 8}deg)`; tilt.style.setProperty('--gx', (50 + cx2 * 80) + '%'); requestAnimationFrame(loopT); }; loopT(); }
  // card tilt + spotlight (cases, plans, team)
  if (fine) $$('.case,.plan,.mem,.post').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; c.style.setProperty('--sx', x * 100 + '%'); c.style.setProperty('--sy', y * 100 + '%'); if (!c.matches('.plan')) c.style.transform = `perspective(900px) rotateY(${(x - .5) * 6}deg) rotateX(${(.5 - y) * 6}deg)`; });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  });
  // services: floating image preview that follows the cursor over closed rows
  const peek = $('#peek'), pimg = peek.querySelector('img'); let px = 0, py = 0, qx = 0, qy = 0, pon = false;
  if (fine) { $$('.svc').forEach(s => { const b = s.querySelector('button');
      b.addEventListener('pointerenter', () => { if (s.classList.contains('open')) return; pimg.src = s.dataset.peek; pon = true; peek.classList.add('on'); });
      b.addEventListener('pointerleave', () => { pon = false; peek.classList.remove('on'); });
      b.addEventListener('click', () => { pon = false; peek.classList.remove('on'); }); });
    addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; }, { passive: true });
    const lp = () => { qx += (px - qx) * .14; qy += (py - qy) * .14; peek.style.transform = `translate3d(${qx + 24}px,${qy - 90}px,0) rotate(${(px - qx) * .05}deg)`; requestAnimationFrame(lp); }; lp(); }
  // pricing: numbers roll when switching billing
  $$('#bill button').forEach(b => b.addEventListener('click', () => $$('[data-price]').forEach(p => { p.classList.remove('roll'); p.offsetWidth; p.classList.add('roll'); })));
  // testimonials: progress fill on the active pill
  const tst = $('.tst'); tst && tst.style.setProperty('--tdur', '6.5s');
  // scroll-linked: progress bar, velocity skew on marquees, parallax media, band direction
  const prog = $('#prog'), band = $('#band .brow'), logosRow = $('.logos .row'), htitle = $('#htitle');
  const par = $$('.case .im img, .abp .ph img, .post .im img, .fq .ph img');
  let lastS = scrollY, vel = 0, bandX = 0;
  const mloop = () => {
    const y = scrollY, H = document.documentElement.scrollHeight - innerHeight; prog.style.transform = `scaleX(${H > 0 ? y / H : 0})`;
    const dv = y - lastS; lastS = y; vel += (dv - vel) * .12; const sk = Math.max(-8, Math.min(8, vel * .35));
    bandX -= 0.6 + Math.abs(vel) * .25; const bw = band.scrollWidth / 4; if (-bandX > bw) bandX += bw;
    band.style.transform = `translate3d(${bandX}px,0,0) skewX(${-sk}deg)`; logosRow.style.setProperty('--sk', -sk + 'deg');
    const hp = Math.min(1, y / innerHeight); htitle.style.setProperty('--hp', hp.toFixed(3));
    const vh = innerHeight; for (const im of par) { const r = im.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) continue; im.style.setProperty('--py', (((r.top + r.height / 2) - vh / 2) / vh * -7).toFixed(2) + '%'); }
    requestAnimationFrame(mloop);
  };
  if (!reduce) mloop();
  // footer wordmark rises letter by letter when it enters
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.disconnect(); } }), { threshold: .3 }).observe($('#big'));
  // dashed guides draw in
  requestAnimationFrame(() => $('.frame').classList.add('in'));
  /* footer wordmark fit */
  const big = $('#big'); const fit = () => { big.style.setProperty('--bf', 20); const w = big.getBoundingClientRect().width, cs = getComputedStyle(big.parentElement), a = big.parentElement.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); if (w) big.style.setProperty('--bf', (20 * a / w * .99).toFixed(2)); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fit); addEventListener('resize', fit);
})();
