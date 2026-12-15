/* BRISA live cans — hero can that follows the cursor and spins on drag, plus the scroll-driven flip can.
   Built to site/assets/hero3d.js with esbuild (three.js is bundled, MIT). */
import * as THREE from 'three';
import { buildCan, studioEnv, relabel } from './can.js';
import { FLAVOURS } from './flavours.js';

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

function bubbleTex() { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(28, 26, 2, 32, 32, 30); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.35, 'rgba(255,255,255,.25)'); g.addColorStop(.8, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.beginPath(); x.arc(32, 32, 30, 0, Math.PI * 2); x.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

function viewer(host, { bubbles = false, scale = 1, follow = true } = {}) {
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  R.setClearColor(0, 0); R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.NeutralToneMapping;
  host.appendChild(R.domElement); R.domElement.className = 'can3d';
  const sc = new THREE.Scene(); sc.environment = studioEnv(R);
  const key = new THREE.DirectionalLight(0xffffff, 2); key.position.set(-4, 5, 6); sc.add(key);
  const rim = new THREE.DirectionalLight(0xfff0dd, 1.4); rim.position.set(5, 2, -3); sc.add(rim);
  sc.add(new THREE.HemisphereLight(0xffffff, 0x9aa4b0, .5));
  const cam = new THREE.PerspectiveCamera(24, 1, .1, 100); cam.position.set(0, .2, 12); cam.lookAt(0, 0, 0);
  let fi = 0, can = buildCan(FLAVOURS[0]); can.scale.setScalar(scale); sc.add(can);
  let pts = null, bv = null;
  if (bubbles) { const N = 70, pos = new Float32Array(N * 3); bv = []; for (let i = 0; i < N; i++) { const a = Math.random() * 6.28, r = 1.3 + Math.random() * 1.6; pos.set([Math.cos(a) * r, -3 + Math.random() * 6, Math.sin(a) * r * .6], i * 3); bv.push(.4 + Math.random() * .9); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pts = new THREE.Points(g, new THREE.PointsMaterial({ map: bubbleTex(), size: .2, transparent: true, depthWrite: false, sizeAttenuation: true })); sc.add(pts); }
  const st = { yaw: -.15, vy: 0, mx: 0, my: 0, spin: 0, spinT: -1, drag: false, angle: null, on: true };
  function size() { const w = host.clientWidth, h = host.clientHeight; R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.setSize(w, h, false); cam.aspect = w / h;
    const fit = Math.max(4.6 / (2 * Math.tan(THREE.MathUtils.degToRad(12))), (2.6 / cam.aspect) / (2 * Math.tan(THREE.MathUtils.degToRad(12)))); cam.position.z = fit; cam.updateProjectionMatrix(); }
  size(); new ResizeObserver(size).observe(host);
  new IntersectionObserver(es => st.on = es[0].isIntersecting).observe(host);
  if (follow) {
    addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); st.mx = (e.clientX - r.left) / r.width - .5; st.my = (e.clientY - r.top) / r.height - .5; });
    let lx = 0; host.addEventListener('pointerdown', e => { if (e.target !== R.domElement) return; st.drag = true; lx = e.clientX; host.setPointerCapture(e.pointerId); host.classList.add('drag'); });
    host.addEventListener('pointermove', e => { if (!st.drag) return; const d = (e.clientX - lx) * .012; st.yaw += d; st.vy = d; lx = e.clientX; });
    const up = () => { st.drag = false; host.classList.remove('drag'); }; host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
  }
  let last = performance.now();
  function frame(t) {
    requestAnimationFrame(frame); const dt = Math.min(.05, (t - last) / 1000); last = t; if (!st.on) return;
    if (st.angle !== null) { can.rotation.y += (st.angle - can.rotation.y) * Math.min(1, dt * 10); }
    else {
      if (!st.drag) { st.yaw += st.vy; st.vy *= Math.pow(.04, dt); if (!RM) st.yaw += dt * .25; }
      if (st.spinT >= 0) { st.spinT += dt / .9; const u = Math.min(1, st.spinT), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; st.spin = e * Math.PI * 2;
        if (u >= .5 && st.pending !== undefined) { relabel(can, FLAVOURS[st.pending]); st.pending = undefined; } if (u >= 1) { st.spinT = -1; st.spin = 0; st.yaw += Math.PI * 2; } }
      can.rotation.y = st.yaw + st.spin + st.mx * .6;
    }
    can.rotation.x += ((follow ? st.my * .35 : 0) - can.rotation.x) * Math.min(1, dt * 4);
    can.rotation.z = Math.sin(t / 1600) * .05 + .04; can.position.y = RM ? 0 : Math.sin(t / 1100) * .08;
    if (pts) { const p = pts.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) + bv[i] * dt; if (y > 3.2) y = -3.2; p.setY(i, y); p.setX(i, p.getX(i) + Math.sin(t / 500 + i) * .002); } p.needsUpdate = true; }
    R.render(sc, cam);
  }
  requestAnimationFrame(frame);
  return {
    set(i, animate = true) { if (i === fi) return; fi = i; if (animate && !RM && st.angle === null) { st.pending = i; st.spinT = 0; } else relabel(can, FLAVOURS[i]); },
    angle(a) { st.angle = a; }
  };
}

const hero = document.querySelector('#canhero'), flip = document.querySelector('#canflip');
try {
  const t = document.createElement('canvas').getContext('webgl2');
  if (t) {
    document.fonts.ready.then(() => {
      window.BRISA3D = { hero: hero && viewer(hero, { bubbles: true, scale: innerWidth < 760 ? .85 : .62 }), flip: flip && viewer(flip, { follow: false }) };
      document.documentElement.classList.add('gl'); window.dispatchEvent(new Event('brisa3d'));
    });
  }
} catch (e) {}
