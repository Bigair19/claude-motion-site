/* CIRRA skincare packaging — modelled in code with three.js.
   Edit PRODUCTS to change names, sizes and gradient colours. */
import * as THREE from 'three';

export const PRODUCTS = [
  { id: 'serum', type: 'dropper', name: 'Cloud Glow Serum', label: 'Cloud Glow|Serum', line: 'Niacinamide · Peptides', size: '30 mL', g: ['#F9C9DA', '#D9C8F5'] },
  { id: 'cleanser', type: 'tube', name: 'Soft Cloud Cleanser', label: 'Soft Cloud|Cleanser', line: 'Ceramides · Oat', size: '150 mL', g: ['#BFD2FF', '#F8C6D8'] },
  { id: 'cream', type: 'jar', name: 'Barrier Halo Cream', label: 'Barrier Halo|Cream', line: 'Ceramides · Squalane', size: '50 mL', g: ['#E2D5FB', '#FFF2F6'] },
  { id: 'toner', type: 'bottle', name: 'Morning Dew Toner', label: 'Morning Dew|Toner', line: 'Hyaluronic · Rose water', size: '200 mL', g: ['#BEE0FA', '#FFD9C9'] },
  { id: 'spf', type: 'tube', name: 'Sky Shield SPF 50', label: 'Sky Shield|SPF 50', line: 'Mineral · Sheer tint', size: '50 mL', g: ['#FFE3B8', '#F9C1CF'], small: true },
  { id: 'eye', type: 'pump', name: 'Dewdrop Eye Gel', label: 'Dewdrop|Eye Gel', line: 'Caffeine · Cucumber', size: '15 mL', g: ['#CFC7FA', '#BFE3F5'] }
];

export function studioEnv(R) {
  const pm = new THREE.PMREMGenerator(R), sc = new THREE.Scene(); sc.background = new THREE.Color('#5b5866');
  const panel = (w, h, pos, int, col = '#ffffff') => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(int), side: THREE.DoubleSide })); m.position.set(...pos); m.lookAt(0, 0, 0); sc.add(m); };
  panel(4, 12, [-7, 2, 5], 3.2, '#fff4f8'); panel(2, 12, [7, 1, 3], 2.6, '#eef2ff'); panel(12, 3, [0, 8, 2], 1.8); panel(10, 3, [0, -7, 4], .9, '#ffe6ef'); panel(8, 8, [0, 2, -8], 1.4, '#e6e4ff');
  return pm.fromScene(sc, .02).texture;
}

/* Packaging print: gradient + front label, drawn in world units.
   circ = circumference, H = printed height. Front of the pack is at u = .5. */
function printTex(p, circ, H, label = true, lp = {}) {
  const W = 2048, Hp = Math.round(2048 * H / circ * 1) | 0, ch = Math.min(4096, Math.max(512, Hp));
  const c = document.createElement('canvas'); c.width = W; c.height = ch; const x = c.getContext('2d');
  const gr = x.createLinearGradient(0, 0, 0, ch); gr.addColorStop(0, p.g[1]); gr.addColorStop(1, p.g[0]);
  x.fillStyle = gr; x.fillRect(0, 0, W, ch);
  // soft cloud blooms
  for (let i = 0; i < 10; i++) { const cx = Math.random() * W, cy = Math.random() * ch, r = 120 + Math.random() * 260; const rg = x.createRadialGradient(cx, cy, 0, cx, cy, r); rg.addColorStop(0, 'rgba(255,255,255,.35)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = rg; x.fillRect(cx - r, cy - r, r * 2, r * 2); }
  if (label) {
    const su = W / circ, sv = ch / H; // px per world unit
    const lw = lp.w || circ * .2, lh = lp.h || H * .5, ly = lp.y ?? H * .55; // label centre height from bottom
    x.save(); x.translate(W / 2, ch - ly * sv); x.scale(su, sv); // world units, origin = label centre
    const k = Math.min(lw / 1.2, lh / 1.3); // design unit relative to a 1.2-wide label
    x.fillStyle = 'rgba(255,253,250,.94)'; rr(x, -lw / 2, -lh / 2, lw, lh, .05 * k); x.fill();
    x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#2B2A45';
    font(x, `400 ${.3 * k}px "Instrument Serif"`); x.fillText('CIRRA', 0, -lh / 2 + .42 * k);
    cloud(x, 0, -lh / 2 + .53 * k, .09 * k);
    x.fillStyle = '#2B2A45'; const [l1, l2 = ''] = (p.label || p.name).split('|');
    let fs = .135 * k; font(x, `500 ${fs}px "Instrument Sans"`); while (x.measureText(l1).width > lw * .86) { fs *= .95; font(x, `500 ${fs}px "Instrument Sans"`); }
    const ny = -lh / 2 + .78 * k; x.textAlign = 'left'; const lx = -lw / 2 + .1 * k;
    x.fillText(l1, lx, ny); if (l2) x.fillText(l2, lx, ny + fs * 1.15);
    font(x, `400 ${.07 * k}px "Instrument Sans"`); x.fillStyle = '#6a6880';
    x.fillText(p.line, lx, ny + fs * 1.15 + .14 * k);
    x.fillStyle = '#2B2A45'; x.fillText(p.size, lx, lh / 2 - .1 * k);
    x.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}
function font(x, f) { x.font = f; }
function rr(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
function cloud(x, cx, cy, s) { x.save(); x.strokeStyle = '#2B2A45'; x.lineWidth = s * .14; x.beginPath(); x.arc(cx - s * .55, cy, s * .38, Math.PI, 0); x.arc(cx + s * .1, cy - s * .1, s * .5, Math.PI, 0); x.arc(cx + s * .75, cy, s * .32, Math.PI, 0); x.stroke(); x.restore(); }

/* lathe with front at u=.5 and v proportional to height */
function chaikin(pts, n = 3) {
  for (let k = 0; k < n; k++) { const o = [pts[0]]; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]];
    o.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } o.push(pts[pts.length - 1]); pts = o; }
  return pts;
}
function lathe(pts, mat, seg = 160, smooth = 3) {
  if (smooth) pts = chaikin(pts, smooth);
  const g = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg, Math.PI, Math.PI * 2);
  const pos = g.attributes.position, uv = g.attributes.uv; let y0 = 1e9, y1 = -1e9;
  for (let i = 0; i < pos.count; i++) { y0 = Math.min(y0, pos.getY(i)); y1 = Math.max(y1, pos.getY(i)); }
  for (let i = 0; i < pos.count; i++) uv.setY(i, (pos.getY(i) - y0) / (y1 - y0 || 1));
  return new THREE.Mesh(g, mat);
}
const frost = map => new THREE.MeshPhysicalMaterial({ map, roughness: .42, metalness: 0, clearcoat: .6, clearcoatRoughness: .35, sheen: .4, sheenColor: new THREE.Color('#ffffff'), sheenRoughness: .6 });
const white = () => new THREE.MeshPhysicalMaterial({ color: '#FBF8F6', roughness: .35, clearcoat: .8, clearcoatRoughness: .2 });
const chrome = () => new THREE.MeshPhysicalMaterial({ color: '#E9E6F2', metalness: 1, roughness: .16 });
const rubber = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .55, sheen: .5, sheenColor: new THREE.Color('#ffffff') });

function tube(p) {
  const r = p.small ? .62 : .78, H = p.small ? 3.3 : 4.2, N = 120, S = 160, g = new THREE.BufferGeometry(), P = [], U = [], I = [];
  for (let j = 0; j <= N; j++) { const t = j / N, s = Math.pow(THREE.MathUtils.smoothstep(t, .3, 1), 1.15), a = r * (1 + .4 * s), b = r * Math.max(.03, 1 - .97 * s);
    for (let i = 0; i <= S; i++) { const ph = Math.PI + i / S * Math.PI * 2; P.push(Math.sin(ph) * a, t * H, Math.cos(ph) * b); U.push(i / S, t); } }
  for (let j = 0; j < N; j++) for (let i = 0; i < S; i++) { const a = j * (S + 1) + i, b = a + S + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
  const grp = new THREE.Group(), body = new THREE.Mesh(g, frost(printTex(p, Math.PI * 2 * r, H, true, { w: r * 1.55, h: H * .5, y: H * .42 })));
  body.material.side = THREE.DoubleSide; grp.add(body);
  const crimp = new THREE.Mesh(new THREE.BoxGeometry(r * 2.8, .22, .06), frost(printTex(p, 1, 1, false))); crimp.position.y = H + .08; grp.add(crimp);
  const cap = lathe([[0, -.7], [r * .7, -.7], [r * .74, -.66], [r * .78, -.05], [r * .6, 0], [0, 0]], white()); grp.add(cap);
  grp.rotation.x = 0; return grp;
}
function jar(p) {
  const r = 1.35, h = 1.35, grp = new THREE.Group();
  grp.add(lathe([[0, 0], [r - .15, 0], [r, .14], [r, h - .1], [r - .08, h], [r - .14, h + .05], [0, h + .05]], frost(printTex(p, Math.PI * 2 * r, h, true, { w: 1.9, h: h * .82, y: h * .5 }))));
  grp.add(lathe([[0, h + .78], [r - .1, h + .78], [r + .02, h + .7], [r + .04, h + .02], [r - .02, h - .08], [0, h - .08]], white(), 160, 2));
  return grp;
}
function bottle(p) {
  const r = .86, h = 3.6, grp = new THREE.Group();
  grp.add(lathe([[0, 0], [r - .14, 0], [r, .16], [r, h - .5], [r - .12, h - .2], [.4, h], [.36, h + .25], [0, h + .25]], frost(printTex(p, Math.PI * 2 * r, h, true, { w: 1.3, h: h * .48, y: h * .42 }))));
  grp.add(lathe([[0, h + 1.05], [.36, h + 1.05], [.44, h + .98], [.46, h + .2], [0, h + .2]], white()));
  return grp;
}
function dropper(p) {
  const r = .78, h = 2.6, grp = new THREE.Group();
  const glassMat = frost(printTex(p, Math.PI * 2 * r, h, true, { w: 1.25, h: h * .6, y: h * .45 })); glassMat.roughness = .3; glassMat.clearcoat = 1;
  grp.add(lathe([[0, 0], [r - .14, 0], [r, .16], [r, h - .45], [r - .16, h - .18], [.32, h - .02], [.3, h + .18], [0, h + .18]], glassMat));
  grp.add(lathe([[0, h + .75], [.36, h + .75], [.4, h + .7], [.4, h + .1], [0, h + .1]], chrome()));
  grp.add(lathe([[0, h + 1.75], [.08, h + 1.74], [.24, h + 1.62], [.3, h + 1.35], [.28, h + .95], [.32, h + .8], [.34, h + .74], [0, h + .74]], rubber(p.g[0])));
  return grp;
}
function pump(p) {
  const r = .62, h = 2.4, grp = new THREE.Group();
  grp.add(lathe([[0, 0], [r - .1, 0], [r, .12], [r, h - .2], [r - .12, h], [0, h]], frost(printTex(p, Math.PI * 2 * r, h, true, { w: 1.02, h: h * .62, y: h * .46 }))));
  grp.add(lathe([[0, h + .38], [.5, h + .38], [.56, h + .32], [.58, h - .02], [0, h - .02]], chrome()));
  grp.add(lathe([[0, h + .7], [.12, h + .7], [.12, h + .38], [0, h + .38]], white()));
  const head = new THREE.Mesh(new THREE.CapsuleGeometry(.12, .6, 8, 32), white()); head.rotation.x = Math.PI / 2; head.position.set(0, h + .86, .3); grp.add(head);
  grp.add(lathe([[0, h + .98], [.22, h + .98], [.28, h + .9], [.28, h + .7], [0, h + .7]], white()));
  return grp;
}

export function build(p) {
  const g = { tube, jar, bottle, dropper, pump }[p.type](p);
  const box = new THREE.Box3().setFromObject(g); g.position.y = -(box.min.y + box.max.y) / 2;
  const wrap = new THREE.Group(); wrap.add(g); return wrap;
}
