/* LOBB. hero toys — live 3D shapes that drop onto the page, cast real shadows,
   hop out of the cursor's way and can be grabbed and thrown. Built to assets/hero3d.js with esbuild. */
import * as THREE from 'three'; // npm i three, then bundle with esbuild

const D = window.LB, hero = document.querySelector('.hero');
const host = document.createElement('canvas'); host.className = 'toys';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
let R;
try { R = new THREE.WebGLRenderer({ canvas: host, antialias: true, alpha: true }); } catch (e) { R = null; }

function start() {
  hero.insertBefore(host, hero.querySelector('.props'));
  R.setClearColor(0, 0); R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.VSMShadowMap;
  const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(R);
  scene.environment = studioEnv(pm); scene.environmentIntensity = .9;
  const cam = new THREE.PerspectiveCamera(30, 1, 10, 20000);
  const key = new THREE.DirectionalLight(0xfff3e4, 2.3); key.castShadow = true;
  key.shadow.mapSize.set(1536, 1536); key.shadow.radius = 7; key.shadow.blurSamples = 10; key.shadow.bias = -.0005;
  scene.add(key, key.target, new THREE.HemisphereLight(0xffffff, 0xd8cdbd, .45));
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ color: 0x2a1c22, opacity: .42 }));
  floor.receiveShadow = true; scene.add(floor);

  const toys = D.props.map((p, i) => {
    const g = make(p.id); g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    const box = new THREE.Box3().setFromObject(g), sz = box.getSize(new THREE.Vector3());
    const inner = new THREE.Group(); g.position.set(-(box.min.x + box.max.x) / 2, -(box.min.y + box.max.y) / 2, -box.min.z); inner.add(g);
    const pivot = new THREE.Group(); pivot.add(inner); scene.add(pivot);
    return { p, pivot, inner, base: Math.max(sz.x, sz.y), h: sz.z, x: 0, y: 0, vx: 0, vy: 0, z: 0, rot: (p.r || 0) * Math.PI / 180, spin: 0, d: i * .09, hop: -1, ax: new THREE.Vector3(1, 0, 0), sp: 1, drag: false, s: 1, moved: false };
  });

  let W = 1, H = 1, mob = false;
  function layout() {
    W = hero.clientWidth; H = hero.clientHeight; mob = W < 1080;
    R.setPixelRatio(Math.min(1.75, devicePixelRatio || 1)); R.setSize(W, H, false);
    cam.aspect = W / H; const d0 = H / 2 / Math.tan(THREE.MathUtils.degToRad(15)); cam.position.set(0, 0, d0); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
    floor.scale.set(W * 3, H * 3, 1);
    key.position.set(-W * .35, H * .55, 1600); key.target.position.set(0, 0, 0);
    Object.assign(key.shadow.camera, { left: -W * .8, right: W * .8, top: H * .8, bottom: -H * .8, near: 100, far: 5000 }); key.shadow.camera.updateProjectionMatrix();
    const k = mob ? Math.min(1.35, W / 390) : Math.min(1.15, W / 1440);
    toys.forEach(t => { const c = mob ? t.p.m : t.p.d; t.s = c[2] * k / t.base; t.inner.scale.setScalar(t.s);
      if (!t.moved) { t.x = (c[0] / 100 - .5) * W; t.y = c[1] < 0 ? -H / 2 - c[1] : (.5 - c[1] / 100) * H; } });
  }
  layout(); new ResizeObserver(layout).observe(hero);
  hero.classList.add('gl');

  // pointer: hover hops, grab & throw
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hit = new THREE.Vector3();
  let hp = null, held = null, last = { x: 0, y: 0, t: 0 }, off = { x: 0, y: 0 };
  const toWorld = e => { const r = hero.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam); return ray.ray.intersectPlane(plane, hit) ? hit.clone() : null; };
  const pick = () => { const meshes = []; toys.forEach(t => t.pivot.traverse(o => { if (o.isMesh) { o.userData.t = t; meshes.push(o); } })); const h = ray.intersectObjects(meshes, false)[0]; return h && h.object.userData.t; };
  hero.addEventListener('pointermove', e => {
    const w = toWorld(e); hp = w;
    if (held && w) { const now = performance.now(), dt = Math.max(8, now - last.t) / 1000; const nx = w.x - off.x, ny = w.y - off.y;
      held.vx = held.vx * .5 + (nx - held.x) / dt * .5; held.vy = held.vy * .5 + (ny - held.y) / dt * .5; held.x = nx; held.y = ny; last.t = now; }
    hero.style.cursor = held ? 'grabbing' : (w && pick() ? 'grab' : '');
  });
  hero.addEventListener('pointerleave', () => { hp = null; });
  hero.addEventListener('pointerdown', e => {
    if (e.target.closest('a,button')) return; const w = toWorld(e); const t = w && pick(); if (!t) return;
    e.preventDefault(); hero.setPointerCapture(e.pointerId); held = t; t.drag = true; t.moved = true; t.vx = t.vy = 0; off.x = w.x - t.x; off.y = w.y - t.y; last.t = performance.now();
  });
  const release = () => { if (!held) return; held.drag = false; held.spin = held.vx * .004; held = null; };
  hero.addEventListener('pointerup', release); hero.addEventListener('pointercancel', release);

  let tStart = -1, run = true, prev = performance.now(), t0 = prev;
  new IntersectionObserver(es => { run = es[0].isIntersecting; }).observe(hero);
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - prev) / 1000); prev = now; if (!run) return;
    if (tStart < 0) tStart = now;
    const tt = (now - tStart) / 1000;
    toys.forEach(t => {
      const drop = RM ? 0 : dropCurve((tt - t.d) / .9);
      if (!t.drag) {
        if (Math.abs(t.vx) + Math.abs(t.vy) > 3) {
          t.x += t.vx * dt; t.y += t.vy * dt; const f = Math.pow(.06, dt); t.vx *= f; t.vy *= f; t.rot += t.spin * dt * 60; t.spin *= f;
          const hw = W / 2 - 30, hh = H / 2 - 30;
          if (t.x < -hw) { t.x = -hw; t.vx = Math.abs(t.vx) * .55; } if (t.x > hw) { t.x = hw; t.vx = -Math.abs(t.vx) * .55; }
          if (t.y < -hh) { t.y = -hh; t.vy = Math.abs(t.vy) * .55; } if (t.y > hh) { t.y = hh; t.vy = -Math.abs(t.vy) * .55; }
        } else { t.vx = t.vy = 0; }
        // hover: hop and roll away from the cursor
        if (hp && tt > 1.6 && t.hop < 0 && !RM && Math.hypot(hp.x - t.x, hp.y - t.y) < t.base * t.s * .55 + 26) {
          t.hop = 0; const dir = new THREE.Vector2(t.x - hp.x, t.y - hp.y).normalize(); t.ax.set(-dir.y, dir.x, 0).normalize(); t.sp = Math.random() < .5 ? 1 : -1;
          t.vx += dir.x * 260; t.vy += dir.y * 260; t.moved = true;
        }
      }
      let z = drop * 1200, flip = 0;
      if (t.drag) z = 70;
      if (t.hop >= 0) { t.hop += dt / .8; const u = Math.min(1, t.hop); z += (u < .75 ? 4 * (u / .75) * (1 - u / .75) * (60 + t.h * t.s * 2.4) : 0); flip = easeOut(u / .75) * Math.PI * 2 * t.sp; if (t.hop >= 1) t.hop = -1; }
      const breathe = RM ? 0 : Math.sin(now / 1300 + t.d * 20) * .025;
      t.pivot.position.set(t.x, t.y, z);
      t.pivot.quaternion.setFromAxisAngle(new THREE.Vector3(0, 0, 1), t.rot + breathe + drop * 1.8);
      if (flip) t.pivot.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(t.ax, flip));
      t.pivot.visible = drop < .999;
    });
    R.render(scene, cam);
  }
  requestAnimationFrame(frame);
}

/* ---------- motion curves ---------- */
function dropCurve(t) { t = Math.max(0, Math.min(1, t)); if (t < .58) { const u = t / .58; return 1 - u * u; } if (t < .82) { const u = (t - .58) / .24; return .1 * 4 * u * (1 - u); } const u = (t - .82) / .18; return .025 * 4 * u * (1 - u); }
function easeOut(t) { t = Math.max(0, Math.min(1, t)); return 1 - Math.pow(1 - t, 3); }

/* ---------- lighting ---------- */
function studioEnv(pm) {
  const sc = new THREE.Scene(); sc.background = new THREE.Color('#34343c');
  const panel = (w, h, pos, int, col = '#ffffff') => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(int), side: THREE.DoubleSide })); m.position.set(...pos); m.lookAt(0, 0, 0); sc.add(m); };
  panel(8, 4, [-6, 6, 6], 3.2); panel(3, 10, [8, 1, 2], 2.2, '#fff4e0'); panel(10, 2, [0, -7, 3], .8, '#e8eef8'); panel(4, 4, [0, 4, -8], 1.6); panel(2, 6, [-8, 0, -2], 1.2);
  return pm.fromScene(sc, .02).texture;
}

/* ---------- textures ---------- */
function rng(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
function canvasTex(draw, size = 1024) { const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
function chips(base, cols, seed, n, kind) {
  return canvasTex((x, S) => { const r = rng(seed); x.fillStyle = base; x.fillRect(0, 0, S, S); x.lineCap = 'round';
    for (let i = 0; i < n; i++) { const c = cols[(r() * cols.length) | 0], px = r() * S, py = r() * S;
      if (kind === 'sprinkle') { x.strokeStyle = c; x.lineWidth = 9 + r() * 5; const a = r() * Math.PI, l = 18 + r() * 20; x.beginPath(); x.moveTo(px - Math.cos(a) * l / 2, py - Math.sin(a) * l / 2); x.lineTo(px + Math.cos(a) * l / 2, py + Math.sin(a) * l / 2); x.stroke(); }
      else { x.fillStyle = c; x.beginPath(); const k = 5 + ((r() * 3) | 0), rad = 8 + r() * 18; for (let j = 0; j < k; j++) { const a = j / k * 6.283 + r() * .6, rr = rad * (.6 + r() * .5); x.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr); } x.closePath(); x.fill(); } } });
}
function stripes(cols) { return canvasTex((x, S) => cols.forEach((c, i) => { x.fillStyle = c; x.fillRect(0, i * S / cols.length, S, S / cols.length + 1); }), 512); }
function felt() {
  return canvasTex((x, S) => { const r = rng(9); x.fillStyle = '#D9EE3E'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 26000; i++) { x.fillStyle = r() > .5 ? 'rgba(255,255,225,.12)' : 'rgba(110,130,0,.12)'; x.fillRect(r() * S, r() * S, 2, 2); }
    x.strokeStyle = '#F6F5EA'; x.lineWidth = 26; x.beginPath(); for (let px = 0; px <= S; px += 4) { const py = S / 2 + Math.sin(px / S * Math.PI * 2) * S * .22; px ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); });
}

/* ---------- the toys (all lie flat on the page, z points at the viewer) ---------- */
const gloss = o => new THREE.MeshPhysicalMaterial({ roughness: .3, clearcoat: 1, clearcoatRoughness: .1, ...o });
function make(id) {
  const g = new THREE.Group();
  if (id === 'arch') {
    ['#F0472C', '#FFD23F', '#2340E0'].forEach((c, i) => { const Rr = 100 - i * 34, tb = 15, m = gloss({ color: c });
      const tor = new THREE.Mesh(new THREE.TorusGeometry(Rr, tb, 40, 120, Math.PI), m); g.add(tor);
      [Rr, -Rr].forEach(px => { const cap = new THREE.Mesh(new THREE.SphereGeometry(tb, 32, 24), m); cap.position.x = px; g.add(cap); }); });
  }
  if (id === 'pill') {
    const rad = 34, L = 80;
    [['#F0472C', 1], ['#F6F2EA', -1]].forEach(([c, s]) => { const m = gloss({ color: c, roughness: s < 0 ? .38 : .28 });
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, L / 2, 64, 1, true), m); cyl.position.y = s * L / 4; g.add(cyl);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(rad, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), m); cap.position.y = s * L / 2; if (s < 0) cap.rotation.x = Math.PI; g.add(cap); });
    const band = new THREE.Mesh(new THREE.TorusGeometry(rad, 2.2, 12, 64), gloss({ color: '#111114' })); band.rotation.x = Math.PI / 2; g.add(band);
    g.rotation.z = .9;
  }
  if (id === 'sparkle') {
    const sh = new THREE.Shape(), Rr = 80, r = 15;
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 2, b = a + Math.PI / 4, c = a + Math.PI / 2;
      if (!i) sh.moveTo(Math.cos(a) * Rr, Math.sin(a) * Rr); sh.quadraticCurveTo(Math.cos(b) * r, Math.sin(b) * r, Math.cos(c) * Rr, Math.sin(c) * Rr); }
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 14, bevelEnabled: true, bevelThickness: 10, bevelSize: 8, bevelSegments: 10, curveSegments: 40 });
    g.add(new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: '#E4E8EE', metalness: 1, roughness: .12, clearcoat: .5 })));
  }
  if (id === 'terrazzo') {
    const t = chips('#F2B6C8', ['#111114', '#2340E0', '#F0472C', '#FFFFFF', '#FFD23F'], 21, 520, 'chip');
    g.add(new THREE.Mesh(new THREE.SphereGeometry(52, 96, 64), gloss({ map: t, roughness: .36 })));
  }
  if (id === 'squiggle') {
    const pts = []; for (let i = 0; i <= 7; i++) pts.push(new THREE.Vector3(i * 34 - 119, i % 2 ? 30 : -30, 0));
    const t = chips('#2340E0', ['#FFD23F', '#F6F2EA', '#8FE3C6', '#F0472C'], 3, 420, 'sprinkle'); t.repeat.set(6, 1);
    const m = gloss({ map: t }); const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', .5);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 220, 14, 28, false), m));
    [pts[0], pts[7]].forEach(p => { const s = new THREE.Mesh(new THREE.SphereGeometry(14, 32, 24), m); s.position.copy(p); g.add(s); });
  }
  if (id === 'band') {
    const t = stripes(['#F6F2EA', '#F0472C', '#FFD23F', '#2340E0', '#F6F2EA']); t.repeat.set(1, 2);
    const m = new THREE.MeshPhysicalMaterial({ map: t, roughness: .9, sheen: 1, sheenRoughness: .6, sheenColor: new THREE.Color('#ffffff') });
    g.add(new THREE.Mesh(new THREE.TorusGeometry(52, 20, 48, 140), m));
  }
  if (id === 'tennis') {
    g.add(new THREE.Mesh(new THREE.SphereGeometry(36, 96, 64), new THREE.MeshPhysicalMaterial({ map: felt(), roughness: .95, sheen: 1, sheenRoughness: .5, sheenColor: new THREE.Color('#F4FFB0') })));
  }
  if (id === 'tri') {
    const sh = new THREE.Shape(), k = 150, rr = 12; const P = [[0, .55], [.5, -.32], [-.5, -.32]].map(([x, y]) => new THREE.Vector2(x * k, y * k));
    for (let i = 0; i < 3; i++) { const a = P[i], b = P[(i + 1) % 3], c = P[(i + 2) % 3]; const p1 = a.clone().add(c.clone().sub(a).normalize().multiplyScalar(rr)), p2 = a.clone().add(b.clone().sub(a).normalize().multiplyScalar(rr)); i ? sh.lineTo(p1.x, p1.y) : sh.moveTo(p1.x, p1.y); sh.quadraticCurveTo(a.x, a.y, p2.x, p2.y); }
    const t = chips('#8FE3C6', ['#111114', '#FFFFFF', '#2340E0'], 31, 300, 'chip'); t.repeat.set(1 / 240, 1 / 240);
    g.add(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 22, bevelEnabled: true, bevelThickness: 6, bevelSize: 5, bevelSegments: 6, curveSegments: 20 }), gloss({ map: t, roughness: .34 })));
  }
  return g;
}

if (R && R.getContext()) start();
