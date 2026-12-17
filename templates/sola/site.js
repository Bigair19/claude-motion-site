(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* smooth scroll (wheel + touch) */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ lerp: .075, wheelMultiplier: .9, smoothWheel: true, syncTouch: true, syncTouchLerp: .075, touchInertiaMultiplier: 24 });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return; e.preventDefault();
    lenis ? lenis.scrollTo(id === '#home' ? 0 : t, { offset: -14, duration: 1.4 }) : t.scrollIntoView({ behavior: 'smooth' });
  }));

  /* word split headings */
  $$('.split').forEach(h => {
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) { f.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.textContent = p; w.append(s); f.append(w);
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1) {
        const w = document.createElement('span'); w.className = 'w';
        const s = document.createElement('span'); c.replaceWith(w); s.append(c); w.append(s);
      }
    });
    walk(h);
    $$('.w>span', h).forEach((s, i) => s.style.transitionDelay = (i * .045) + 's');
  });

  /* reveals */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    $$('.count', e.target).forEach(count);
  }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  $$('.up,.split,.bio').forEach(el => io.observe(el));
  $$('.stats .up').forEach((el, i) => el.style.transitionDelay = (i * .07) + 's');
  $$('.pair,.svc,.kw,.prin,.pair2').forEach(g => [...g.children].forEach((el, i) => el.style.transitionDelay = (i % 3 * .08) + 's'));

  function count(el) {
    const to = +el.dataset.to, t0 = performance.now(), d = 1600;
    const step = t => { const p = Math.min(1, (t - t0) / d); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* live local time + sun position on the arc */
  const TZ = 'Europe/Lisbon', clock = $('#clock'), sunc = $('#sunc'), arcp = $('#arcp'), dayl = $('#dayl');
  function tick() {
    let h, m;
    try {
      const p = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      h = +p.find(x => x.type === 'hour').value % 24; m = +p.find(x => x.type === 'minute').value;
    } catch (e) { const d = new Date(); h = d.getHours(); m = d.getMinutes(); }
    clock.textContent = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
    const mins = h * 60 + m, rise = 7 * 60 + 30, set = 18 * 60 + 30;
    const day = mins >= rise && mins <= set;
    dayl.textContent = day ? 'Daylight' : 'After dark';
    const f = day ? (mins - rise) / (set - rise) : (mins > set ? 1 : 0);
    const L = arcp.getTotalLength(), pt = arcp.getPointAtLength(L * f);
    sunc.setAttribute('cx', pt.x); sunc.setAttribute('cy', pt.y);
    sunc.style.fill = day ? '' : '#8E8AF5';
  }
  tick(); setInterval(tick, 20000);

  /* hover glass: cursor sheen + soft tilt */
  if (fine) $$('.hg').forEach(c => {
    let r = null;
    c.addEventListener('pointerenter', () => r = c.getBoundingClientRect());
    c.addEventListener('pointermove', e => {
      if (!r) r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      const k = r.width > 700 ? 1.2 : 3;
      c.style.transform = `perspective(1100px) rotateX(${(.5 - y) * k}deg) rotateY(${(x - .5) * k}deg) translateY(-3px)`;
    });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; r = null; });
    addEventListener('scroll', () => r = null, { passive: true });
  });

  /* tap: press squish + liquid droplet from the tap point */
  $$('.tap').forEach(c => {
    c.addEventListener('pointerdown', e => {
      c.classList.add('pr');
      const r = c.getBoundingClientRect(), d = document.createElement('i');
      d.className = 'drop'; d.style.left = (e.clientX - r.left) + 'px'; d.style.top = (e.clientY - r.top) + 'px';
      if (getComputedStyle(c).position === 'static') c.style.position = 'relative';
      c.append(d); setTimeout(() => d.remove(), 950);
      if (navigator.vibrate && e.pointerType === 'touch') try { navigator.vibrate(6); } catch (_) {}
    });
    const up = () => c.classList.remove('pr');
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => c.addEventListener(t, up));
  });
  /* prism toggle tile flips on tap */
  $$('.tg').forEach(t => t.parentElement.addEventListener('click', () => $$('.tg', t.parentElement).forEach(x => x.classList.toggle('off'))));

  /* hero: liquid-glass magnifier lens following the cursor */
  const photo = $('#photo'), lens = $('.lens', photo), limg = $('img', lens), pimg = $('.ph', photo);
  if (fine && photo) {
    const Z = 1.7, S = 150;
    photo.addEventListener('pointerenter', () => photo.classList.add('on'));
    photo.addEventListener('pointerleave', () => photo.classList.remove('on'));
    photo.addEventListener('pointermove', e => {
      const r = photo.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      photo.style.setProperty('--lx', (x - S / 2) + 'px'); photo.style.setProperty('--ly', (y - S / 2) + 'px');
      const ir = pimg.getBoundingClientRect();
      limg.style.width = ir.width * Z + 'px'; limg.style.height = ir.height * Z + 'px';
      limg.style.left = (S / 2 - (e.clientX - ir.left) * Z) + 'px'; limg.style.top = (S / 2 - (e.clientY - ir.top) * Z) + 'px';
      limg.style.objectFit = 'cover'; limg.style.objectPosition = getComputedStyle(pimg).objectPosition;
    });
  }

  /* parallax on images + dock active section */
  const ph = $('.photo .ph'), desk = $('.desk img'), ctaimg = $('.ctaimg');
  const dock = $('.dock'), blob = $('.blob', dock), links = $$('a', dock);
  const secs = links.map(a => $('#' + a.dataset.s));
  let cur = 'home';
  function setOn(id) {
    if (id === cur) return; cur = id;
    links.forEach(a => a.classList.toggle('on', a.dataset.s === id));
    const a = links.find(l => l.dataset.s === id);
    blob.style.transform = `translateX(${a.offsetLeft - links[0].offsetLeft}px)`;
    blob.classList.remove('st'); void blob.offsetWidth; blob.classList.add('st');
  }
  // cache section offsets so the scroll handler never forces layout
  let OFF = {};
  const measure = () => {
    const y = scrollY, g = el => { const r = el.getBoundingClientRect(); return { t: r.top + y, h: r.height }; };
    OFF = { desk: desk && g(desk.parentElement), cta: ctaimg && g(ctaimg.parentElement), secs: secs.map(s => s ? g(s).t : 1e9), max: document.documentElement.scrollHeight };
  };
  function frame() {
    const vh = innerHeight, y = lenis ? lenis.scroll : scrollY;
    if (ph) ph.style.transform = `translate3d(0,${Math.min(y * .06, 40)}px,0) scale(1.06)`;
    if (OFF.desk) { const top = OFF.desk.t - y; if (top < vh && top + OFF.desk.h > 0) desk.style.transform = `translate3d(0,${(top + OFF.desk.h / 2 - vh / 2) * -.05}px,0) scale(1.08)`; }
    if (OFF.cta) { const top = OFF.cta.t - y; if (top < vh && top + OFF.cta.h > 0) ctaimg.style.transform = `translate3d(0,${(top + OFF.cta.h / 2 - vh / 2) * -.06}px,0) scale(1.08)`; }
    let id = 'home';
    OFF.secs.forEach((t, i) => { if (t - y < vh * .45) id = links[i].dataset.s; });
    if (vh + y >= OFF.max - 4) id = 'contact';
    setOn(id);
  }
  measure(); addEventListener('load', measure); addEventListener('resize', measure);
  new ResizeObserver(() => measure()).observe(document.body);
  lenis ? lenis.on('scroll', frame) : addEventListener('scroll', frame, { passive: true });
  addEventListener('resize', () => { const a = links.find(l => l.dataset.s === cur); blob.style.transform = `translateX(${a.offsetLeft - links[0].offsetLeft}px)`; });
  frame();

  /* copy email */
  const cp = $('.cp', dock), tip = $('.tip', dock);
  cp.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(cp.dataset.mail); tip.textContent = 'Email copied'; }
    catch (e) { tip.textContent = cp.dataset.mail; }
    tip.classList.add('on'); clearTimeout(cp._t); cp._t = setTimeout(() => tip.classList.remove('on'), 1600);
  });
})();
