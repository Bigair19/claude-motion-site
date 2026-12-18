(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const HOVER = matchMedia('(hover: hover)').matches;
  let VW = innerWidth, VH = innerHeight;

  const lenis = new Lenis({ lerp: .1, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -40 }); } }));

  /* ---------- colour field: painted once, then a frosted copy is mapped onto every glass card */
  const bg = $('#bg'), bgc = $('#bgc');
  const PAL = ['#B7A6FF', '#FFB3CF', '#FFC9A3', '#9FE0C9', '#A6C8FF', '#FFE29A', '#D6B5FF', '#FF9FB8'];
  let DOCW = 1, DOCH = 1, frostURL = "", caustic = new Image(), pipTex = null;
  caustic.src = 'img/caustic.webp';
  const rnd = i => { const x = Math.sin(i * 91.7 + 13.1) * 43758.5453; return x - Math.floor(x); };
  const paint = () => {
    DOCW = document.documentElement.clientWidth; bg.style.height = '0px';
    DOCH = Math.max(document.documentElement.scrollHeight, VH); bg.style.height = DOCH + 'px';
    const SC = .5, w = Math.round(DOCW * SC), h = Math.round(DOCH * SC);
    bgc.width = w; bgc.height = h;
    const c = bgc.getContext('2d');
    c.fillStyle = '#F3EEE8'; c.fillRect(0, 0, w, h);
    const n = Math.ceil(DOCH / 380) + 2;
    for (let i = 0; i < n; i++) {
      const x = rnd(i) * w, y = (i / n) * h + (rnd(i + 50) - .5) * 300 * SC, r = (260 + rnd(i + 9) * 340) * SC * (DOCW < 700 ? .8 : 1);
      const g = c.createRadialGradient(x, y, 0, x, y, r), col = PAL[(i * 3 + (rnd(i + 3) * 4 | 0)) % PAL.length];
      g.addColorStop(0, col); g.addColorStop(.55, col + 'AA'); g.addColorStop(1, col + '00');
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    }
    if (caustic.complete && caustic.naturalWidth) {
      c.globalAlpha = .22; c.globalCompositeOperation = 'soft-light';
      const cw = w, chh = cw * caustic.naturalHeight / caustic.naturalWidth;
      for (let y = 0; y < h; y += chh) c.drawImage(caustic, 0, y, cw, chh);
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    }
    // frosted copy: heavier blur, a touch lighter
    const f = document.createElement('canvas'), fw = Math.round(w / 2), fh = Math.round(h / 2);
    f.width = fw; f.height = fh;
    const fc = f.getContext('2d');
    fc.filter = 'blur(14px) saturate(1.25)'; fc.drawImage(bgc, -20, -20, fw + 40, fh + 40); fc.filter = 'none';
    fc.fillStyle = 'rgba(255,255,255,.18)'; fc.fillRect(0, 0, fw, fh);
    frostURL = f.toDataURL('image/jpeg', .82);
    mapFrost();
    if (pipTex) pipTex();
  };
  const fixedSel = '.top .chip, .dock';
  $$(fixedSel).forEach(e => e.classList.add('fixed-glass'));
  const mapFrost = () => {
    const sy = scrollY;
    $$('.g').forEach(el => {
      if (el.matches(fixedSel)) return;
      const r = el.getBoundingClientRect();
      el.style.backgroundImage = `url(${frostURL})`;
      el.style.backgroundSize = `${DOCW}px ${DOCH}px`;
      el.style.backgroundPosition = `${-r.left}px ${-(r.top + sy)}px`;
    });
  };
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { VW = innerWidth; VH = innerHeight; paint(); }, 200); });
  caustic.onload = () => paint();
  document.fonts.ready.then(paint); paint(); setTimeout(paint, 1200);

  /* ---------- cards: soft 3D tilt and a highlight that follows the cursor */
  if (HOVER) $$('.tilt').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; el.style.transform = `perspective(1100px) rotateX(${((.5 - y) * 5).toFixed(2)}deg) rotateY(${((x - .5) * 6).toFixed(2)}deg)`; el.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--my', (y * 100).toFixed(1) + '%'); });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; el.style.removeProperty('--mx'); el.style.removeProperty('--my'); });
  });
  const stage = $('#stage'), objs = $$('.obj', stage);
  let smx = 0, smy = 0;
  addEventListener('pointermove', e => { smx = e.clientX / VW - .5; smy = e.clientY / VH - .5; });
  $$('.tg').forEach(t => t.parentElement.addEventListener('click', () => t.classList.toggle('on')));

  /* ---------- stats */
  const clock = $('#clock'), sunp = $('#sunp'), dayl = $('#dayl');
  const tick = () => {
    let h = 12, m = 0;
    try { const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Copenhagen', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date()); h = +p.find(x => x.type === 'hour').value % 24; m = +p.find(x => x.type === 'minute').value; } catch (e) { }
    clock.textContent = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
    const t = clamp((h + m / 60 - 7) / 12, 0, 1), day = h >= 7 && h < 19;
    sunp.setAttribute('cx', (10 + 180 * t).toFixed(1)); sunp.setAttribute('cy', (74 - 88 * 4 * t * (1 - t) * .5 - 0).toFixed(1));
    sunp.style.fill = day ? '#FFB547' : '#B9B4FF'; dayl.textContent = day ? 'Daylight' : 'Evening';
  };
  tick(); setInterval(tick, 30000);
  $('.dots').innerHTML = Array.from({ length: 9 }, () => '<i></i>').join('');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const b = $('.count', e.target);
    if (b) { const n = +b.dataset.to, st = performance.now(); const k = now => { const t = clamp((now - st) / 1300, 0, 1); b.textContent = Math.round(n * (1 - Math.pow(1 - t, 3))); if (t < 1) requestAnimationFrame(k); }; requestAnimationFrame(k); }
    $$('.dots i', e.target).forEach((d, i) => setTimeout(() => d.classList.add('on'), 120 * i));
    $$('.bars i', e.target).forEach((d, i) => d.style.transform = `scaleY(${[.35, .5, .42, .66, .58, .9, .74, 1][i]})`);
  }), { threshold: .4 });
  $$('.st').forEach(s => io.observe(s));
  const names = ['Frostline', 'Halvard Sound', 'Pennyleaf', 'Quillroom', 'Studio Brisk', 'Northloom', 'Ostra Labs', 'Tidewell'];
  $('#mq').innerHTML = [...names, ...names].map(n => `<span>${n}</span>`).join('');
  const copy = $('#copy');
  copy.onclick = () => { try { navigator.clipboard.writeText('hello@noorahlberg.example'); } catch (e) { } copy.firstChild.textContent = 'Copied to clipboard '; setTimeout(() => copy.firstChild.textContent = 'hello@noorahlberg.example ', 1800); };
  const dockLinks = $$('.dock a'), secs = dockLinks.map(a => $(a.getAttribute('href')));
  const sio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) dockLinks.forEach((a, i) => a.classList.toggle('on', secs[i] === e.target)); }), { rootMargin: '-45% 0px -45% 0px' });
  secs.forEach(s => s && sio.observe(s));

  /* =====================================================================
     Pip: a tiny person made of frosted liquid glass, raymarched in WebGL.
     He refracts the same colour field the cards are frosted with.
     ===================================================================== */
  const wrap = $('#pipwrap'), cv = $('#pipc');
  const CS = 170, OX = 85, OY = 128;               // canvas css size and the ground point inside it
  const DPR = Math.min(2, devicePixelRatio || 1);
  cv.width = cv.height = Math.round(CS * DPR);
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  const NJ = 17;
  const FS = `
precision highp float;
uniform vec3 J[${NJ}];
uniform vec4 BB; uniform float S;
uniform vec2 CPOS, DOC; uniform float CSZ;
uniform sampler2D TX;
uniform vec4 SH;
float cap(vec3 p, vec3 a, vec3 b, float r){ vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return length(pa - ba * h) - r; }
float smin(float a, float b, float k){ float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
float body(vec3 p){
  float k = 2.4 * S;
  float d = cap(p, J[0], J[1], 5.6 * S);
  d = smin(d, length(p - J[1]) - 6.6 * S, k);
  d = smin(d, cap(p, J[9], J[12], 4.4 * S), k);
  d = smin(d, cap(p, J[3], J[6], 3.2 * S), k);
  d = smin(d, cap(p, J[1], J[2], 2.4 * S), k);
  d = smin(d, length(p - J[2]) - 7.2 * S, k * .8);
  d = smin(d, cap(p, J[3], J[4], 2.5 * S), k);
  d = smin(d, cap(p, J[4], J[5], 2.2 * S), k);
  d = smin(d, length(p - J[5]) - 2.6 * S, k * .6);
  d = smin(d, cap(p, J[6], J[7], 2.5 * S), k);
  d = smin(d, cap(p, J[7], J[8], 2.2 * S), k);
  d = smin(d, length(p - J[8]) - 2.6 * S, k * .6);
  d = smin(d, cap(p, J[9], J[10], 3.5 * S), k);
  d = smin(d, cap(p, J[10], J[11], 2.9 * S), k);
  d = smin(d, cap(p, J[11], J[15], 2.4 * S), k * .7);
  d = smin(d, cap(p, J[12], J[13], 3.5 * S), k);
  d = smin(d, cap(p, J[13], J[14], 2.9 * S), k);
  d = smin(d, cap(p, J[14], J[16], 2.4 * S), k * .7);
  return d;
}
vec3 field(vec2 px){
  vec2 doc = CPOS + vec2(px.x, CSZ - px.y) / S;
  return texture2D(TX, clamp(doc / DOC, 0., 1.)).rgb;
}
void main(){
  vec2 px = gl_FragCoord.xy;
  float sh = 0.;
  if (SH.w > 0.) { vec2 q = (px - SH.xy) / vec2(SH.z, SH.z * .28); sh = SH.w * exp(-dot(q, q) * 1.6); }
  if (px.x < BB.x || px.x > BB.z || px.y < BB.y || px.y > BB.w) { gl_FragColor = vec4(vec3(.16, .12, .3) * sh, sh); return; }
  float z = 60. * S, minD = 1e5, bz = 0., d = 0.; bool hit = false;
  for (int i = 0; i < 72; i++) {
    d = body(vec3(px, z));
    if (d < minD) { minD = d; bz = z; }
    if (d < .04 * S) { hit = true; break; }
    z -= max(d * .9, .2 * S);
    if (z < -60. * S) break;
  }
  if (!hit && minD < .45 * S) { hit = true; z = bz; }
  if (!hit) { float halo = smoothstep(3.5 * S, 0., minD) * .22; float a = max(halo, sh); gl_FragColor = vec4(vec3(.16, .12, .3) * a, a); return; }
  vec3 p = vec3(px, z); float e = .5 * S;
  vec3 n = normalize(vec3(body(p + vec3(e, 0, 0)) - body(p - vec3(e, 0, 0)), body(p + vec3(0, e, 0)) - body(p - vec3(0, e, 0)), body(p + vec3(0, 0, e)) - body(p - vec3(0, 0, e))));
  float nz = max(n.z, 0.);
  vec2 off = n.xy * 16. * S * (1. - nz * .4);
  vec3 refr = vec3(field(px - off * 1.0).r, field(px - off * 1.18).g, field(px - off * 1.36).b);
  vec3 frost = (field(px - off + vec2(5., 3.) * S) + field(px - off + vec2(-4., 5.) * S) + field(px - off + vec2(3., -5.) * S) + field(px - off + vec2(-5., -3.) * S)) * .25;
  vec3 col = mix(refr, frost, .55);
  col = mix(col, vec3(dot(col, vec3(.33))), .22) * 1.05 + .04;
  float fr = pow(1. - nz, 1.8);
  col = mix(col, col * vec3(.62, .58, .8), fr * .85);
  col = mix(col, vec3(.55, .5, .75), smoothstep(.9, 1., 1. - nz) * .5);
  col += vec3(.95, .9, 1.) * pow(max(n.y, 0.), 6.) * fr * .35;
  vec3 L = normalize(vec3(-.45, .7, .6));
  vec3 R = reflect(vec3(0, 0, -1), n);
  col += pow(max(dot(R, L), 0.), 55.) * 1.1 + pow(max(dot(R, L), 0.), 7.) * .12;
  col += pow(max(dot(R, normalize(vec3(.6, -.4, .5))), 0.), 30.) * .25;
  gl_FragColor = vec4(col, 1.);
}`;
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  let U = {}, pipOK = !!gl;
  if (gl) {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(o)); pipOK = false; } return o; };
    const pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pg); gl.useProgram(pg);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pg, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['J', 'BB', 'S', 'CPOS', 'DOC', 'CSZ', 'TX', 'SH'].forEach(k => U[k] = gl.getUniformLocation(pg, k));
    const tex = gl.createTexture();
    pipTex = () => { gl.bindTexture(gl.TEXTURE_2D, tex); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bgc); };
    pipTex();
    gl.viewport(0, 0, cv.width, cv.height);
  }
  if (!pipOK) wrap.style.display = 'none';
  if (!HOVER) $('.pipnote').lastChild.textContent = 'That little glass person is Pip. Tap anywhere and he runs there, and he hops between cards as you scroll. Tap him to make him jump, or drag him around.';

  // ---- pose building (local space: x forward, y up, z to his right; units css px, origin on the ground)
  const V = (x, y, z) => [x, y, z];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const leg = (hip, a, k) => { const kn = add(hip, V(Math.sin(a) * 15, -Math.cos(a) * 15, 0)), b = a - k, ft = add(kn, V(Math.sin(b) * 15, -Math.cos(b) * 15, 0)), toe = add(ft, V(Math.cos(b) * 4.5, Math.sin(b) * 4.5, 0)); return [kn, ft, toe]; };
  const arm = (sh, a, e, side, spread = 0) => { const el = add(sh, V(Math.sin(a) * 11, -Math.cos(a) * 11, side * spread)), b = a + e, hd = add(el, V(Math.sin(b) * 10, -Math.cos(b) * 10, side * spread * .6)); return [el, hd]; };
  const pose = o => {
    const pel = V(o.px || 0, o.py, 0), lean = o.lean || 0;
    const chest = add(pel, V(Math.sin(lean) * 15, Math.cos(lean) * 15 + (o.br || 0), 0));
    const head = add(chest, V(Math.sin(lean) * 12 + (o.hx || 0), Math.cos(lean) * 12 + (o.hy || 0), o.hz || 0));
    const shL = add(chest, V(0, 1.5, -7.5)), shR = add(chest, V(0, 1.5, 7.5));
    const [elL, hdL] = arm(shL, o.aL, o.eL, -1, o.sL || 2), [elR, hdR] = arm(shR, o.aR, o.eR, 1, o.sR || 2);
    const hpL = add(pel, V(0, -1, -4.2)), hpR = add(pel, V(0, -1, 4.2));
    const [knL, ftL, toL] = leg(hpL, o.hL, o.kL), [knR, ftR, toR] = leg(hpR, o.hR, o.kR);
    return [pel, chest, head, shL, elL, hdL, shR, elR, hdR, hpL, knL, ftL, hpR, knR, ftR, toL, toR];
  };
  const P = {
    stand: t => ({ py: 30, br: Math.sin(t * 2.2) * .5, aL: .1, eL: .2, aR: .1, eR: .2, sL: 2.5, sR: 2.5, hL: .04, kL: .06, hR: -.04, kR: .06 }),
    run: (t, ph, sp) => { const a = clamp(sp / 420, .45, 1); return { py: 29 + Math.abs(Math.cos(ph)) * 3 * a, lean: .22 * a, aL: -.9 * a * Math.sin(ph), eL: 1.4, aR: .9 * a * Math.sin(ph), eR: 1.4, hL: .8 * a * Math.sin(ph), kL: .25 + 1.25 * a * Math.max(0, Math.cos(ph)), hR: -.8 * a * Math.sin(ph), kR: .25 + 1.25 * a * Math.max(0, -Math.cos(ph)) }; },
    sit: t => ({ py: 4, px: -3, lean: -.12, br: Math.sin(t * 2) * .4, aL: -.5, eL: .25, aR: -.5, eR: .25, sL: 3, sR: 3, hL: 1.45 + Math.sin(t * 2.6) * .1, kL: 1.5 + Math.sin(t * 2.6) * .45, hR: 1.45 + Math.sin(t * 2.6 + 2.2) * .1, kR: 1.5 + Math.sin(t * 2.6 + 2.2) * .45 }),
    tuck: t => ({ py: 30, lean: .2, aL: 2.6, eL: .3, aR: 2.6, eR: .3, sL: 5, sR: 5, hL: 1.3, kL: 2.1, hR: 1.2, kR: 2.0 }),
    held: (t, vx) => ({ py: 30, lean: clamp(-vx / 900, -.4, .4), aL: 3.0, eL: .1, aR: 3.0, eR: .1, sL: 1, sR: 1, hL: clamp(-vx / 600, -.6, .6) + Math.sin(t * 5) * .12, kL: .3, hR: clamp(-vx / 600, -.6, .6) - Math.sin(t * 5) * .12, kR: .4 }),
    fall: t => ({ py: 30, lean: -.1, aL: 2.4 + Math.sin(t * 22) * .5, eL: .3, aR: 2.4 - Math.sin(t * 22) * .5, eR: .3, sL: 6, sR: 6, hL: .4, kL: .7, hR: -.2, kR: .5 }),
    land: (t, q) => ({ py: 30 - 9 * q, lean: .3 * q, aL: .6 * q, eL: .8, aR: .6 * q, eR: .8, sL: 6, sR: 6, hL: .9 * q, kL: 1.8 * q, hR: .9 * q, kR: 1.8 * q }),
    dance: t => { const b = Math.abs(Math.sin(t * 6)); return { py: 28 + b * 4, px: Math.sin(t * 3) * 3, lean: Math.sin(t * 3) * .12, aL: 1.6 + 1.3 * Math.sin(t * 6), eL: .9, aR: 1.6 - 1.3 * Math.sin(t * 6), eR: .9, sL: 6, sR: 6, hL: .25 * Math.sin(t * 6), kL: .4 + .3 * b, hR: -.25 * Math.sin(t * 6), kR: .4 + .3 * b }; }
  };

  // ---- state
  const S = { x: VW * .7, y: 0, vx: 0, vy: 0, face: 1, yaw: Math.PI / 2, mode: 'sit', mt: 0, ph: 0, perch: null, offX: 0, rot: 0, jumpH: 0, jumpT: -1, flip: false, waveT: 0, danceT: 0, landT: 0, follow: true, tx: 0, ty: 0, toPerch: false, outT: 0 };
  let cur = null, mxC = VW / 2, myC = VH / 2, lastMove = -1e9, moved = false;
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; mxC = e.clientX; myC = e.clientY; lastMove = performance.now(); moved = true; });
  const perches = () => $$('[data-perch]').filter(el => !el.closest('.top'));
  const visiblePerch = (prefer) => {
    let best = null, bd = 1e9;
    perches().forEach(el => { const r = el.getBoundingClientRect(); if (r.top < 70 || r.top > VH - 110 || r.width < 90) return; const d = Math.abs(r.top + scrollY - S.y) + Math.abs(clamp(S.x, r.left, r.right) - S.x) * .5 + (el === S.perch ? 400 : 0); if (d < bd) { bd = d; best = el; } });
    return prefer || best;
  };
  const goPerch = el => {
    if (!el) return; const r = el.getBoundingClientRect();
    S.perch = el; S.offX = clamp(S.x - r.left, 46, r.width - 46); if (el.dataset.perch === 'play') S.offX = r.width * .78;
    S.toPerch = true; S.mode = 'run'; S.mt = 0;
  };
  const perchPoint = () => { const r = S.perch.getBoundingClientRect(); return [r.left + clamp(S.offX, 30, r.width - 30), r.top + scrollY]; };
  // start sitting on the hero card
  const startPerch = $('[data-perch="hero"]');
  const startAt = () => { S.perch = startPerch; const r = startPerch.getBoundingClientRect(); S.offX = r.width * .82; [S.x, S.y] = perchPoint(); };
  startAt();

  // ---- grab / click on Pip
  const hit = document.createElement('div'); hit.className = 'hit'; wrap.appendChild(hit);
  let drag = null;
  hit.addEventListener('pointerdown', e => { e.preventDefault(); hit.setPointerCapture(e.pointerId); drag = { x0: e.clientX, y0: e.clientY, t0: performance.now(), moved: false, px: e.clientX, py: e.clientY, pt: performance.now() }; });
  hit.addEventListener('pointermove', e => {
    if (!drag) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6) { drag.moved = true; S.mode = 'held'; S.perch = null; S.toPerch = false; wrap.classList.add('held'); }
    if (drag.moved) { const now = performance.now(), dt = Math.max(8, now - drag.pt) / 1000; S.vx = lerp(S.vx, (e.clientX - drag.px) / dt, .5); S.vy = lerp(S.vy, (e.clientY - drag.py) / dt, .5); drag.px = e.clientX; drag.py = e.clientY; drag.pt = now; S.x = e.clientX; S.y = e.clientY + scrollY + 62; }
  });
  hit.addEventListener('pointerup', () => {
    if (!drag) return; wrap.classList.remove('held');
    if (!drag.moved) jump(Math.random() < .5);
    else { S.mode = 'fall'; S.mt = 0; S.vx = clamp(S.vx, -900, 900); S.vy = clamp(S.vy, -900, 900); S.fallFrom = S.y; }
    drag = null;
  });
  const jump = (flip, h = 70) => { if (S.mode === 'held' || S.mode === 'fall') return; S.jumpT = 0; S.flip = flip; S.jumpH = h; S.landT = 0; };

  // tap to send him somewhere on touch screens
  if (!HOVER) addEventListener('pointerdown', e => { if (e.target.closest('a,button,.hit,input')) return; S.perch = null; S.toPerch = false; S.tx = e.clientX; S.ty = e.clientY + scrollY + 50; S.mode = 'run'; S.mt = 0; S.tapRun = true; });

  // playground buttons
  $$('#pbtns [data-act]').forEach(b => b.addEventListener('click', () => {
    const a = b.dataset.act;
    if (a === 'wave') S.waveT = 2.4;
    else if (a === 'jump') jump(false, 90);
    else if (a === 'flip') jump(true, 95);
    else if (a === 'dance') { S.danceT = 4.5; if (S.mode !== 'sit') S.mode = 'idle'; else { S.mode = 'idle'; S.perch = null; } }
    else if (a === 'sit') goPerch($('[data-perch="play"]'));
    else if (a === 'follow') { S.follow = !S.follow; b.setAttribute('aria-pressed', S.follow); }
  }));

  // ---- simulation
  let last = performance.now(), T = 0;
  const J = new Float32Array(NJ * 3);
  const step = now => {
    const dt = Math.min(.04, (now - last) / 1000); last = now; T += dt; S.mt += dt;
    const sy = scrollY, mx = mxC, my = myC + sy;
    const sinceMove = (now - lastMove) / 1000;
    S.waveT = Math.max(0, S.waveT - dt); S.danceT = Math.max(0, S.danceT - dt);

    // decide
    if (S.mode === 'sit' && S.perch) {
      [S.x, S.y] = perchPoint();
      const r = S.perch.getBoundingClientRect();
      if (HOVER && S.follow && moved && sinceMove < .3 && Math.hypot(mx - S.x, my - S.y) > 280 && S.mt > 1) { S.mode = 'run'; S.perch = null; S.mt = 0; jump(false, 40); }
      if (r.bottom < 40 || r.top > VH - 60) { S.outT += dt; if (S.outT > .7) { S.outT = 0; const p = visiblePerch(); if (p && p !== S.perch) goPerch(p); } } else S.outT = 0;
    } else if (S.mode === 'idle') {
      if (HOVER && S.follow && sinceMove < .3 && Math.hypot(mx - S.x, my + 60 - S.y) > 70 && S.danceT <= 0) { S.mode = 'run'; S.mt = 0; }
      else if ((HOVER ? sinceMove > 3.2 : S.mt > 2.5) && S.mt > 2.5 && S.danceT <= 0 && S.waveT <= 0) goPerch(visiblePerch());
    }
    if (S.mode === 'run') {
      let tx, ty;
      if (S.toPerch && S.perch) [tx, ty] = perchPoint();
      else if (S.tapRun) { tx = S.tx; ty = S.ty; }
      else { tx = mx; ty = my + 60; if (!S.follow) { S.mode = 'idle'; S.mt = 0; } }
      const dx = tx - S.x, dy = ty - S.y, d = Math.hypot(dx, dy);
      const sp = clamp(d * 3.2, 140, S.toPerch || S.tapRun ? 1500 : 560);
      S.vx = lerp(S.vx, dx / (d || 1) * sp, 1 - Math.exp(-dt * 8)); S.vy = lerp(S.vy, dy / (d || 1) * sp, 1 - Math.exp(-dt * 8));
      S.x += S.vx * dt; S.y += S.vy * dt;
      if (Math.abs(S.vx) > 20) S.face = Math.sign(S.vx);
      S.ph += Math.hypot(S.vx, S.vy) * dt * .055;
      if (d < 10) {
        S.vx = S.vy = 0; S.mt = 0; S.tapRun = false;
        if (S.toPerch && S.perch) { S.mode = 'sit'; S.toPerch = false; } else S.mode = 'idle';
      }
    } else if (S.mode === 'fall') {
      const py = S.y; S.vy += 2400 * dt; S.vx *= Math.pow(.6, dt); S.x += S.vx * dt; S.y += S.vy * dt;
      if (S.vy > 0) {
        let land = null;
        perches().forEach(el => { const r = el.getBoundingClientRect(), top = r.top + sy; if (py <= top && S.y >= top && S.x > r.left + 20 && S.x < r.right - 20) land = [el, top]; });
        const floor = sy + VH - 90;
        if (land) { S.y = land[1]; S.mode = 'idle'; S.mt = 0; S.landT = .35; S.vx = S.vy = 0; }
        else if (S.y > floor && py <= floor + 1) { S.y = floor; S.mode = 'idle'; S.mt = 0; S.landT = .35; S.vx = S.vy = 0; }
      }
    }
    S.x = clamp(S.x, 30, DOCW - 30);

    // jump overlay
    let lift = 0; S.rot = 0;
    if (S.jumpT >= 0) {
      S.jumpT += dt / (S.flip ? .9 : .7); const u = S.jumpT;
      if (u >= 1) { S.jumpT = -1; S.landT = .3; } else { lift = 4 * S.jumpH * u * (1 - u); if (S.flip) S.rot = -S.face * Math.PI * 2 * (u < .15 ? 0 : u > .85 ? 1 : (u - .15) / .7); }
    }
    S.landT = Math.max(0, S.landT - dt);

    // pose
    let o;
    const sitting = S.mode === 'sit';
    if (S.mode === 'held') o = P.held(T, S.vx);
    else if (S.mode === 'fall') o = P.fall(T);
    else if (S.jumpT >= 0 && S.jumpT < 1) o = P.tuck(T);
    else if (S.mode === 'run') o = P.run(T, S.ph, Math.hypot(S.vx, S.vy));
    else if (sitting) o = P.sit(T);
    else if (S.danceT > 0) o = P.dance(T);
    else if (S.landT > 0) o = P.land(T, S.landT / .35);
    else o = P.stand(T);
    if (S.waveT > 0 && S.mode !== 'held' && S.mode !== 'fall') { o.aR = 2.75; o.eR = .5 + .45 * Math.sin(T * 12); o.sR = 4; }
    if (S.mode === 'idle' || sitting) { o.hx = clamp((mx - S.x) / 70, -2.2, 2.2); o.hy = clamp(-(my - (S.y - 55)) / 90, -1.2, 1.8); }
    const pts = pose(o);
    // facing: running shows a 3/4 side, otherwise he faces you with a slight turn toward the cursor
    let yawT = (S.mode === 'run' || S.mode === 'fall') ? (S.face > 0 ? .5 : Math.PI - .5) : Math.PI / 2 - clamp((mx - S.x) / 400, -.55, .55);
    if (S.mode === 'held') yawT = Math.PI / 2;
    let dy = yawT - S.yaw; S.yaw += dy * (1 - Math.exp(-dt * 10));
    const cy = Math.cos(S.yaw), syw = Math.sin(S.yaw);
    // project into canvas device pixels (y up), rotate for flips around the waist
    const pivY = 34;
    const cr = Math.cos(S.rot), sr = Math.sin(S.rot);
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    const k = 1 - Math.exp(-dt * 20);
    if (!cur) cur = pts.map(p => p.slice());
    for (let i = 0; i < NJ; i++) {
      const p = pts[i];
      let X = p[0] * cy - p[2] * syw, Y = p[1], Z = p[0] * syw + p[2] * cy;
      if (S.rot) { const ry = Y - pivY; const nx = X * cr - ry * sr, ny = X * sr + ry * cr; X = nx; Y = ny + pivY; }
      Y += lift;
      cur[i][0] = lerp(cur[i][0], X, k); cur[i][1] = lerp(cur[i][1], Y, k); cur[i][2] = lerp(cur[i][2], Z, k);
      const sx = (OX + cur[i][0]) * DPR, syy = (CS - OY + cur[i][1]) * DPR;
      J[i * 3] = sx; J[i * 3 + 1] = syy; J[i * 3 + 2] = cur[i][2] * DPR;
      x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, syy); y1 = Math.max(y1, syy);
    }
    const pad = 11 * DPR;
    // place the canvas so its ground point sits on (S.x, S.y) in page space
    const left = S.x - OX, top = S.y - OY;
    wrap.style.transform = `translate3d(${left.toFixed(1)}px,${top.toFixed(1)}px,0)`;
    hit.style.left = (x0 - pad) / DPR + 'px'; hit.style.top = (CS - (y1 + pad) / DPR) + 'px'; hit.style.width = (x1 - x0 + pad * 2) / DPR + 'px'; hit.style.height = (y1 - y0 + pad * 2) / DPR + 'px';

    // hero stage objects drift with the cursor
    objs.forEach((el, i) => { const z = 10 + i * 7; el.style.transform = `translate3d(${(smx * z).toFixed(1)}px,${(smy * z).toFixed(1)}px,0) rotateX(${(-smy * 10).toFixed(1)}deg) rotateY(${(smx * 12).toFixed(1)}deg)`; });

    if (pipOK) {
      const shA = (S.mode === 'idle' || S.mode === 'run') ? clamp(.32 - lift / 220, .08, .32) : 0;
      gl.uniform3fv(U.J, J); gl.uniform4f(U.BB, x0 - pad, y0 - pad, x1 + pad, y1 + pad); gl.uniform1f(U.S, DPR);
      gl.uniform2f(U.CPOS, left, top); gl.uniform2f(U.DOC, DOCW, DOCH); gl.uniform1f(U.CSZ, CS); gl.uniform1i(U.TX, 0);
      gl.uniform4f(U.SH, OX * DPR, (CS - OY) * DPR, 16 * DPR, shA);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
})();
