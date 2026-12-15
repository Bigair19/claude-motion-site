/* LIMONAIA jars & bottles — modelled in code with three.js. */
import * as THREE from 'three';

export const PRODUCTS = [
  { id: "marmalade", type: "jar", name: "Lemon Marmalade", sub: "Amalfi lemons, bitter peel", w: "250 g", fill: "#F3BE2E", lid: "#1F4FBF", tag: "#FFD447", price: 9 },
  { id: "curd", type: "jar", name: "Lemon Curd", sub: "Silky, sharp, buttery", w: "220 g", fill: "#F6DF6E", lid: "#2F7D3A", tag: "#FFF1B8", price: 10, opaque: true },
  { id: "bloodorange", type: "jar", name: "Blood Orange", sub: "Marmalade with a deep blush", w: "250 g", fill: "#D9562A", lid: "#1F4FBF", tag: "#FF9C6B", price: 10 },
  { id: "honey", type: "jar", name: "Lemon Honey", sub: "Wildflower honey, lemon zest", w: "300 g", fill: "#E5A21F", lid: "#F2C230", tag: "#FFE08A", price: 12 },
  { id: "oil", type: "bottle", name: "Lemon Olive Oil", sub: "Cold-pressed with whole lemons", w: "500 ml", fill: "#CDB52E", lid: "#2F7D3A", tag: "#E9F0A8", price: 22 },
  { id: "chili", type: "bottle", name: "Chili Lemon Oil", sub: "Calabrian chili, lemon peel", w: "250 ml", fill: "#D3401C", lid: "#1F4FBF", tag: "#FF8A66", price: 14 },
  { id: "syrup", type: "bottle", name: "Limoncello Syrup", sub: "For spritz, cake and ice", w: "350 ml", fill: "#F0DC3E", lid: "#F2C230", tag: "#FFF6B0", price: 16 },
  { id: "preserved", type: "tall", name: "Preserved Lemons", sub: "Salted, sliced, ready to cook", w: "400 g", fill: "#EFCB3F", lid: "#2F7D3A", tag: "#DFF0C0", price: 11, chunks: true }
];

export function studioEnv(R) {
  const pm = new THREE.PMREMGenerator(R), sc = new THREE.Scene(); sc.background = new THREE.Color('#3a3530');
  const panel = (w, h, pos, int, col = '#ffffff') => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(int), side: THREE.DoubleSide })); m.position.set(...pos); m.lookAt(0, 0, 0); sc.add(m); };
  panel(3, 12, [-7, 2, 5], 3.6, '#fff6e6'); panel(2, 12, [7, 1, 3], 2.6); panel(12, 2, [0, 8, 2], 1.8); panel(10, 3, [0, -7, 4], .8, '#fff2d0'); panel(6, 8, [0, 2, -8], 1.6, '#ffe7b0');
  return pm.fromScene(sc, .02).texture;
}

function tiles(x, X, Y, W, H, s, blue) {
  // a strip of simple majolica tiles
  for (let i = 0; i * s < W; i++) { const cx = X + i * s + s / 2, cy = Y + H / 2;
    x.fillStyle = '#FFF8E8'; x.fillRect(X + i * s, Y, s, H);
    x.fillStyle = blue; x.beginPath(); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; x.ellipse(cx + Math.cos(a) * s * .22, cy + Math.sin(a) * s * .22, s * .16, s * .09, a, 0, Math.PI * 2); } x.fill();
    x.fillStyle = '#F2C230'; x.beginPath(); x.arc(cx, cy, s * .1, 0, Math.PI * 2); x.fill();
    x.strokeStyle = blue; x.lineWidth = 3; x.strokeRect(X + i * s + 2, Y + 2, s - 4, H - 4); }
}
function lemon(x, cx, cy, r) {
  x.save(); x.translate(cx, cy); x.rotate(-.35);
  x.fillStyle = '#2F7D3A'; x.beginPath(); x.ellipse(r * .55, -r * .95, r * .55, r * .22, -.6, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#FFD447'; x.beginPath(); x.ellipse(0, 0, r, r * .78, 0, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(r * 1.02, 0, r * .16, r * .12, 0, 0, Math.PI * 2); x.ellipse(-r * 1.02, 0, r * .16, r * .12, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(-r * .35, -r * .3, r * .25, r * .12, -.4, 0, Math.PI * 2); x.fill();
  x.restore();
}
export function labelCanvas(p, W = 1600, H = 900) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  x.fillStyle = '#FFF6E0'; x.fillRect(0, 0, W, H);
  tiles(x, 0, 0, W, 110, 110, '#1F4FBF'); tiles(x, 0, H - 110, W, 110, 110, '#1F4FBF');
  x.fillStyle = p.tag; x.beginPath(); x.arc(W / 2, H * .5, 230, 0, Math.PI * 2); x.fill();
  lemon(x, W / 2 + 150, H * .36, 70);
  x.fillStyle = '#1F4FBF'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = '400 150px "Shrikhand"'; x.fillText('Limonaia', W / 2, H * .43);
  let fs = 78; x.font = `900 ${fs}px "Nunito"`; while (x.measureText(p.name.toUpperCase()).width > W * .52) { fs -= 3; x.font = `900 ${fs}px "Nunito"`; }
  x.fillStyle = '#123A8F'; x.fillText(p.name.toUpperCase(), W / 2, H * .6);
  x.font = '700 34px "Nunito"'; x.fillStyle = '#3B3A36'; x.fillText(`AMALFI · ${p.w.toUpperCase()}`, W / 2, H * .69);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}
function noiseTex(hex) { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = hex; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(255,${200 + Math.random() * 55 | 0},120,${.25 + Math.random() * .35})`; x.beginPath(); x.ellipse(Math.random() * 256, Math.random() * 256, 10 + Math.random() * 22, 6 + Math.random() * 12, Math.random() * 3, 0, Math.PI * 2); x.fill();
    x.strokeStyle = 'rgba(255,255,230,.5)'; x.lineWidth = 2; x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); return t; }

const glass = () => new THREE.MeshPhysicalMaterial({ color: '#ffffff', metalness: 0, roughness: .05, transmission: .92, thickness: .2, ior: 1.45, transparent: true, opacity: 1, clearcoat: 1, envMapIntensity: 1.2, side: THREE.DoubleSide });
const lathe = (pts, mat, seg = 128) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg), mat);

export function build(p) {
  const g = new THREE.Group(), fill = new THREE.MeshPhysicalMaterial({ color: p.fill, roughness: p.opaque ? .5 : .22, transmission: 0, thickness: 1, clearcoat: .8, clearcoatRoughness: .08, map: p.chunks ? noiseTex(p.fill) : null });
  const lidMat = new THREE.MeshPhysicalMaterial({ color: p.lid, metalness: .35, roughness: .3, clearcoat: 1, side: THREE.DoubleSide });
  let labelR, labelY, labelH;
  if (p.type === 'jar' || p.type === 'tall') {
    const h = p.type === 'tall' ? 3.4 : 2.4, r = p.type === 'tall' ? 1.05 : 1.2;
    g.add(lathe([[0, 0], [r - .12, 0], [r, .1], [r, h - .25], [r - .1, h - .1], [r - .12, h]], glass()));
    g.add(lathe([[0, .05], [r - .16, .05], [r - .06, .14], [r - .06, h * .86], [0, h * .86]], fill));
    const lid = lathe([[0, h + .34], [r - .08, h + .34], [r + .02, h + .3], [r + .04, h + .05], [r - .06, h - .04], [0, h - .04]], lidMat); g.add(lid);
    labelR = r + .012; labelY = h * .46; labelH = h * .56;
  } else {
    const h = 4.6, r = .78;
    g.add(lathe([[0, 0], [r - .1, 0], [r, .1], [r, 2.9], [r - .06, 3.25], [.36, 3.75], [.28, 4.05], [.28, h], [.3, h + .02]], glass()));
    g.add(lathe([[0, .06], [r - .12, .06], [r - .05, .14], [r - .05, 2.86], [r - .1, 3.2], [.33, 3.6], [0, 3.6]], fill));
    const cap = lathe([[0, h + .55], [.3, h + .55], [.34, h + .5], [.34, h - .1], [0, h - .1]], lidMat); g.add(cap);
    labelR = r + .012; labelY = 1.5; labelH = 1.9;
  }
  const lab = new THREE.Mesh(new THREE.CylinderGeometry(labelR, labelR, labelH, 128, 1, true, -Math.PI * .45, Math.PI * .9),
    new THREE.MeshPhysicalMaterial({ map: labelCanvas(p), roughness: .6, side: THREE.DoubleSide }));
  lab.position.y = labelY; g.add(lab);
  const box = new THREE.Box3().setFromObject(g); g.position.y = -(box.min.y + box.max.y) / 2;
  const wrap = new THREE.Group(); wrap.add(g); return wrap;
}
