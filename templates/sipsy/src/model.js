/* SIPSY kombucha — bottles and fruit modelled in code with three.js.
   Edit FLAVOURS to change names, colours and prices. */
import * as THREE from 'three';

export const FLAVOURS = [
  { id: 'berry', name: 'Berry Bang', sub: 'Blackberry · Hibiscus', bg: '#7B4DFF', label: '#8E63FF', ink: '#1B1033', cap: '#FFE14D', fruit: 'blackberry', price: 4.5 },
  { id: 'melon', name: 'Melon Pop', sub: 'Watermelon · Mint', bg: '#FF6FB1', label: '#FF86C0', ink: '#2A0A1C', cap: '#B6F23A', fruit: 'watermelon', price: 4 },
  { id: 'straw', name: 'Straw Kiss', sub: 'Strawberry · Basil', bg: '#FF4A4A', label: '#FF6262', ink: '#2B0606', cap: '#FFC7E0', fruit: 'strawberry', price: 4.5 },
  { id: 'ginger', name: 'Ginger Zing', sub: 'Ginger · Lemon', bg: '#C6F03A', label: '#D4F75E', ink: '#152006', cap: '#FF7A1A', fruit: 'lemon', price: 4 },
  { id: 'mango', name: 'Mango Sun', sub: 'Mango · Passionfruit', bg: '#FF8A1F', label: '#FF9C3D', ink: '#2A1203', cap: '#7B4DFF', fruit: 'orange', price: 4.5 },
  { id: 'peach', name: 'Peachy Keen', sub: 'Peach · Jasmine tea', bg: '#FFB08A', label: '#FFC09F', ink: '#2B130A', cap: '#FF6FB1', fruit: 'peach', price: 4.5 }
];

export function studioEnv(R) {
  const pm = new THREE.PMREMGenerator(R), sc = new THREE.Scene(); sc.background = new THREE.Color('#4a4a52');
  const panel = (w, h, pos, int, col = '#ffffff') => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(int), side: THREE.DoubleSide })); m.position.set(...pos); m.lookAt(0, 0, 0); sc.add(m); };
  panel(3, 14, [-7, 1, 5], 3.4); panel(1.5, 14, [7, 1, 3], 3); panel(12, 3, [0, 8, 2], 1.6); panel(10, 3, [0, -7, 4], .6, '#ffe0c8'); panel(8, 10, [0, 2, -8], 1.2, '#dfe6ff');
  return pm.fromScene(sc, .02).texture;
}

function chaikin(p, n = 3) { for (let k = 0; k < n; k++) { const o = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1]; o.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } o.push(p[p.length - 1]); p = o; } return p; }
function lathe(pts, mat, seg = 128, s = 3, a0 = Math.PI, len = Math.PI * 2) {
  if (s) pts = chaikin(pts, s);
  const g = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg, a0, len);
  const pos = g.attributes.position, uv = g.attributes.uv; let y0 = 1e9, y1 = -1e9;
  for (let i = 0; i < pos.count; i++) { y0 = Math.min(y0, pos.getY(i)); y1 = Math.max(y1, pos.getY(i)); }
  for (let i = 0; i < pos.count; i++) uv.setY(i, (pos.getY(i) - y0) / (y1 - y0 || 1));
  return new THREE.Mesh(g, mat);
}

/* ---------- label ---------- */
const R0 = .9, LH = 2.1; // bottle radius, label height
export function labelTex(p) {
  const circ = Math.PI * 2 * (R0 + .012), W = 2048, H = Math.round(W * LH / circ);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  x.fillStyle = p.label; x.fillRect(0, 0, W, H);
  // squiggles
  x.strokeStyle = 'rgba(255,255,255,.28)'; x.lineWidth = H * .035; x.lineCap = 'round';
  for (let k = 0; k < 7; k++) { x.beginPath(); const y = H * (k + .5) / 7; for (let i = 0; i <= 60; i++) { const xx = i / 60 * W; x.lineTo(xx, y + Math.sin(i * .9 + k * 2) * H * .05); } x.stroke(); }
  // front panel at u = .5
  const cx = W / 2, pw = W * .3;
  x.fillStyle = '#FFF8EC'; rr(x, cx - pw / 2, H * .06, pw, H * .88, H * .08); x.fill();
  x.lineWidth = H * .012; x.strokeStyle = p.ink; x.stroke();
  x.fillStyle = p.ink; x.textAlign = 'center'; x.textBaseline = 'middle';
  let fs = H * .25; x.font = `700 ${fs}px Unbounded`; while (x.measureText('SIPSY').width > pw * .86) { fs *= .95; x.font = `700 ${fs}px Unbounded`; }
  x.fillText('SIPSY', cx, H * .27);
  x.fillStyle = p.bg; rr(x, cx - pw * .4, H * .43, pw * .8, H * .2, H * .1); x.fill(); x.strokeStyle = p.ink; x.lineWidth = H * .01; x.stroke();
  fs = H * .1; x.fillStyle = p.ink; x.font = `700 ${fs}px Unbounded`; while (x.measureText(p.name.toUpperCase()).width > pw * .72) { fs *= .95; x.font = `700 ${fs}px Unbounded`; }
  x.fillText(p.name.toUpperCase(), cx, H * .535);
  x.font = `700 ${H * .052}px Satoshi`; x.fillText(p.sub.toUpperCase(), cx, H * .72);
  x.font = `500 ${H * .045}px Satoshi`; x.fillText('LIVE KOMBUCHA · 330 ML', cx, H * .83);
  // side panels: vertical wordmark
  x.save(); x.translate(cx - pw / 2 - W * .07, H / 2); x.rotate(-Math.PI / 2); x.fillStyle = p.ink; x.font = `700 ${H * .11}px Unbounded`; x.fillText('FIZZ ✶ FUN', 0, 0); x.restore();
  x.save(); x.translate(cx + pw / 2 + W * .07, H / 2); x.rotate(Math.PI / 2); x.fillStyle = p.ink; x.font = `700 ${H * .11}px Unbounded`; x.fillText('RAW ✶ LIVE', 0, 0); x.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}
function rr(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }

/* ---------- bottle ---------- */
export function bottle(p) {
  const g = new THREE.Group();
  const glass = new THREE.MeshPhysicalMaterial({ color: '#5a2a08', roughness: .06, metalness: 0, clearcoat: 1, clearcoatRoughness: .03, transmission: 0, sheen: 0, ior: 1.5, specularIntensity: 1 });
  const prof = [[0, 0], [R0 - .12, 0], [R0, .14], [R0, 2.75], [R0 - .02, 2.95], [.62, 3.55], [.34, 4.15], [.33, 4.6], [.37, 4.66], [.37, 4.78], [.32, 4.82], [0, 4.82]];
  g.add(lathe(prof, glass));
  // label sleeve
  const lab = new THREE.Mesh(new THREE.CylinderGeometry(R0 + .012, R0 + .012, LH, 128, 1, true, Math.PI, Math.PI * 2), new THREE.MeshPhysicalMaterial({ map: labelTex(p), roughness: .55, clearcoat: .3 }));
  lab.position.y = .3 + LH / 2; lab.name = 'label'; g.add(lab);
  // neck foil band
  const capm = new THREE.MeshPhysicalMaterial({ color: p.cap, metalness: .55, roughness: .28, clearcoat: 1 }); capm.name = 'cap';
  const cap = lathe([[0, 5.12], [.33, 5.12], [.39, 5.08], [.41, 4.66], [.38, 4.6], [0, 4.6]], capm, 64, 2); cap.name = 'capmesh'; g.add(cap);
  // ridges on cap
  for (let i = 0; i < 28; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(.03, .38, .04), capm); const a = i / 28 * Math.PI * 2; r.position.set(Math.sin(a) * .41, 4.86, Math.cos(a) * .41); r.rotation.y = a; g.add(r); }
  return g;
}
export function relabel(group, p) { group.traverse(o => { if (o.name === 'label') { o.material.map.dispose(); o.material.map = labelTex(p); o.material.needsUpdate = true; } if (o.material && o.material.name === 'cap') o.material.color.set(p.cap); }); }

/* ---------- fruit ---------- */
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function citrus(rind, flesh, pith = '#FFF6DA') {
  const top = canvasTex(1024, 1024, (x, w) => { const c = w / 2; x.fillStyle = rind; x.beginPath(); x.arc(c, c, c, 0, 7); x.fill(); x.fillStyle = pith; x.beginPath(); x.arc(c, c, c * .9, 0, 7); x.fill();
    for (let i = 0; i < 10; i++) { const a0 = i / 10 * Math.PI * 2 + .04, a1 = (i + 1) / 10 * Math.PI * 2 - .04; x.fillStyle = flesh; x.beginPath(); x.moveTo(c + Math.cos((a0 + a1) / 2) * c * .1, c + Math.sin((a0 + a1) / 2) * c * .1); x.arc(c, c, c * .84, a0, a1); x.closePath(); x.fill();
      for (let k = 0; k < 40; k++) { const a = a0 + Math.random() * (a1 - a0), r = c * (.2 + Math.random() * .6); x.fillStyle = 'rgba(255,255,255,.28)'; x.beginPath(); x.ellipse(c + Math.cos(a) * r, c + Math.sin(a) * r, c * .03, c * .008, a, 0, 7); x.fill(); } }
    x.fillStyle = pith; x.beginPath(); x.arc(c, c, c * .07, 0, 7); x.fill(); });
  const side = new THREE.MeshPhysicalMaterial({ color: rind, roughness: .5, clearcoat: .4 });
  const face = new THREE.MeshPhysicalMaterial({ map: top, roughness: .3, clearcoat: 1, clearcoatRoughness: .1 });
  return new THREE.Mesh(new THREE.CylinderGeometry(1, 1, .22, 96), [side, face, face]);
}
function berryCluster(col, n = 46, r = .1) {
  const g = new THREE.Group(), m = new THREE.MeshPhysicalMaterial({ color: col, roughness: .18, clearcoat: 1, clearcoatRoughness: .05, sheen: .4 });
  for (let i = 0; i < n; i++) { const t = i / n, y = (t - .5) * 1.1, rad = Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)) * .42 + .08, a = i * 2.4; const s = new THREE.Mesh(new THREE.SphereGeometry(r * 1.6, 20, 14), m); s.position.set(Math.cos(a) * rad, y, Math.sin(a) * rad); g.add(s); }
  return g;
}
function strawberry() {
  const tex = canvasTex(1024, 512, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#E8182C'); gr.addColorStop(1, '#FF4450'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { const xx = Math.random() * w, yy = Math.random() * h; x.fillStyle = '#FFE26B'; x.beginPath(); x.ellipse(xx, yy, 5, 8, 0, 0, 7); x.fill(); } });
  const g = new THREE.Group();
  g.add(lathe([[0, -1], [.25, -.85], [.6, -.3], [.78, .25], [.72, .6], [.4, .78], [0, .8]], new THREE.MeshPhysicalMaterial({ map: tex, roughness: .25, clearcoat: 1 }), 64, 3));
  const lm = new THREE.MeshPhysicalMaterial({ color: '#2FA84F', roughness: .5, side: THREE.DoubleSide });
  for (let i = 0; i < 7; i++) { const l = new THREE.Mesh(leafGeo(.55, .2), lm); const a = i / 7 * Math.PI * 2; l.position.set(0, .8, 0); l.rotation.set(-1.1, a, 0, 'YXZ'); g.add(l); }
  return g;
}
function leafGeo(L, W) { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(W, L * .45, 0, L); s.quadraticCurveTo(-W, L * .45, 0, 0); const g = new THREE.ExtrudeGeometry(s, { depth: .02, bevelEnabled: true, bevelThickness: .01, bevelSize: .01, bevelSegments: 2, curveSegments: 24 }); g.rotateX(-Math.PI / 2); return g; }
function mint() { const g = new THREE.Group(), m = new THREE.MeshPhysicalMaterial({ color: '#33C25A', roughness: .45, clearcoat: .5, side: THREE.DoubleSide }); const l = new THREE.Mesh(leafGeo(1.6, .7), m); g.add(l);
  const rib = new THREE.Mesh(new THREE.CylinderGeometry(.018, .03, 1.5, 8), new THREE.MeshPhysicalMaterial({ color: '#9BE7A8', roughness: .4 })); rib.rotation.x = Math.PI / 2; rib.position.set(0, .03, -.78); g.add(rib);
  for (let i = 1; i < 6; i++) for (const sd of [-1, 1]) { const v = new THREE.Mesh(new THREE.CylinderGeometry(.01, .012, .42, 6), rib.material); v.rotation.set(Math.PI / 2, 0, sd * .9); v.position.set(sd * .14, .03, -i * .25 + .02); g.add(v); }
  return g; }
function watermelon() {
  const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(0, 0); s.absarc(0, 0, 1.3, Math.PI * .28, Math.PI * .72, false); s.lineTo(0, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: .35, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 3, curveSegments: 48 }); geo.translate(0, -.95, -.17);
  const tex = canvasTex(1024, 1024, (x, w, h) => { x.fillStyle = '#FF3B5C'; x.fillRect(0, 0, w, h); const c = w / 2;
    // geometry spans x[-1.3,1.3], y[-.95,.35] approx -> map by UV from ExtrudeGeometry (world xy)
    x.fillStyle = '#1D1D1D'; for (let i = 0; i < 18; i++) { x.beginPath(); x.ellipse(Math.random() * w, Math.random() * h, 9, 16, Math.random(), 0, 7); x.fill(); } });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(.4, .4);
  const flesh = new THREE.MeshPhysicalMaterial({ map: tex, roughness: .35, clearcoat: .8, emissive: '#ff2a4a', emissiveIntensity: .25 }), rind = new THREE.MeshPhysicalMaterial({ color: '#2E9B3E', roughness: .4, clearcoat: .6 });
  const m = new THREE.Mesh(geo, [flesh, rind]); g.add(m);
  const band = new THREE.Mesh(new THREE.TorusGeometry(1.29, .09, 12, 64, Math.PI * .44), new THREE.MeshPhysicalMaterial({ color: '#C7F0B0', roughness: .4 })); band.rotation.z = Math.PI * .28; band.position.y = -.95; band.scale.z = 2.4; g.add(band);
  return g;
}
function peach() {
  const m = new THREE.MeshPhysicalMaterial({ color: '#FF9A6B', roughness: .6, sheen: 1, sheenColor: new THREE.Color('#FFE0C8'), sheenRoughness: .5 });
  const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(.9, 64, 48), m); b.scale.set(1, .95, .95); g.add(b);
  const blush = new THREE.Mesh(new THREE.SphereGeometry(.905, 64, 48, Math.PI * .1, Math.PI * .8, .2, 1.6), new THREE.MeshPhysicalMaterial({ color: '#F0503C', roughness: .6, transparent: true, opacity: .55, sheen: 1 })); blush.scale.copy(b.scale); g.add(blush);
  const l = new THREE.Mesh(leafGeo(.9, .35), new THREE.MeshPhysicalMaterial({ color: '#3CB24E', roughness: .5, side: THREE.DoubleSide })); l.position.y = .82; l.rotation.set(-.5, .6, .3); g.add(l);
  return g;
}
export function fruit(kind) {
  switch (kind) {
    case 'orange': return citrus('#FF8A1F', '#FFA53A');
    case 'lemon': return citrus('#F5D90A', '#FFEA55', '#FFFBE6');
    case 'grapefruit': return citrus('#FF8A5C', '#FF5D63');
    case 'blackberry': return berryCluster('#3A1450');
    case 'raspberry': return berryCluster('#E0285A');
    case 'strawberry': return strawberry();
    case 'mint': return mint();
    case 'watermelon': return watermelon();
    case 'peach': return peach();
  }
}
