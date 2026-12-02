// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Letters are built of paper solids on a baseline (stems are slabs, bowls and arches extruded rings, serifs small
// slabs); lines of text are greeked as bars; pictures are made-up paper cut-outs (a sky, a sun, two hills), never a
// real photograph or artwork. Colour code: red is what the page is about (the guide or part named, the headline, the
// adjustment of space, the measure, the light through the lens, the subject in focus, the ink); blue the second thing
// (the columns of the grid, the type's bodies, the comfortable measure, the zone in focus, the reader's eye, handles).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, lines, arrow, setArrow, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { poster: 0, anatomy: 40, contrast: 80, classes: 116, hier: 156, spacing: 190, grid: 228, read: 264, textimg: 300, exposure: 338, dof: 378, raster: 418, res: 456, layers: 494, print: 536 };

const TAU = 2 * Math.PI, { smooth, lerp } = M;
let seed = 1450;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V();
// labels are centred on their point; ' lft' / ' rgt' in cls instead hangs them to the right / left of it
const align = (cls, h) => / lft/.test(cls) ? `<span style="position:relative;left:50%;display:inline-block;text-align:left;white-space:nowrap">${h}</span>`
  : / rgt/.test(cls) ? `<span style="position:relative;left:-50%;display:inline-block;text-align:right;white-space:nowrap">${h}</span>` : h;
const bare = cls => cls.replace(/ (lft|rgt)/, '');
const mark = (html, at, cls = 'mark') => ({ cls: bare(cls), html: align(cls, html), at: typeof at === 'function' ? at : () => at });
const live = (at, text, cls = 'mark') => ({ cls: bare(cls), html: '', at, text: () => align(cls, text()) });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const RED = shadeMat('red'), PAPER = shadeMat('paper'), DARK = shadeMat('dark');

// many copies of one small solid (word bars, pixels, specks): put(x, y, z, sx, sy, sz) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 12, mat } = {}) {
  const m = new THREE.InstancedMesh(geo, mat || shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, sx = 1, sy = sx, sz = sx) => {
    if (k >= n || sx < 1e-3 || sy < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(sx, sy, sz); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block that update() moves and sizes (a bar of text, a light prism): the explode springs leave it alone
function block(parent, pal, name, { opacity = 1, tone = 'mid', mat } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: mat || (opacity < 1 ? shadeMat(pal, { opacity }) : undefined) });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { const w = Math.abs(x1 - x0), h = Math.abs(y1 - y0); m.visible = w > 1e-3 && h > 1e-3;
  m.scale.set(Math.max(w, 1e-3), Math.max(h, 1e-3), Math.max(Math.abs(z1 - z0), 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, opacity, mat } = {}) =>
  part(parent, box(w, h, d, 0.03), { pal, tone, name, pos, ex, mat: mat || (opacity ? shadeMat(pal, { opacity }) : undefined) });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.depthWrite = false; m.uniforms.uOpacity.value = o; return m; };
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
// a disc facing the camera (+z)
const DISC = new THREE.CylinderGeometry(1, 1, 1, 64).rotateX(Math.PI / 2);
const BALL = new THREE.SphereGeometry(1, 24, 16);
const dotAt = (parent, r, pos, { pal = 'ink', name, tone = 'hi' } = {}) => { const m = part(parent, BALL, { pal, tone, name, pos }); m.scale.setScalar(r); return m; };
const ext = (shape, d) => new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2, curveSegments: 48 }).translate(0, 0, -d / 2);
// a point partway along a polyline's corners, held at each (stepper's k and t)
const between = (pts, k, t, out) => out.lerpVectors(pts[k], pts[(k + 1) % pts.length], t);

// ---------- letters of paper: built in thousandths of an em on a baseline at y = 0, scaled by f.S ----------
// f: { S, stem, thin, serif: 0 | 'bracket' | 'slab' | 'hair', stress (degrees), depth, w }. Returns the advance width
// (em units), its parts, its serifs, and its counter (for the o).
function letter(parent, ch, f, { pal = 'paper', tone = 'mid', name = ch } = {}) {
  const S = f.S, d = f.depth ?? 0.4, st = f.stem ?? M.MET.stem, th = f.thin ?? M.MET.thin, { xh, cap, asc, desc, over } = M.MET, sb = 40;
  const mat = shadeMat(pal), parts = [], serifs = []; let counter = null;
  const P = (geo, nm, pos = [0, 0, 0], ex = [0, 0, 0]) => { const m = part(parent, geo, { pal, tone, name: `${name}: ${nm}`, pos, ex, mat }); parts.push(m); return m; };
  const stem = (x0, x1, y0, y1, nm = 'stem') => P(box((x1 - x0) * S, (y1 - y0) * S, d, 0.03), nm, [(x0 + x1) / 2 * S, (y0 + y1) / 2 * S, 0]);
  // a serif at a stem's end: a foot sits on y and grows up; a top hangs from y and grows down
  const serif = (x0, x1, y, foot) => {
    if (!f.serif) return;
    const w = x1 - x0, sg = foot ? 1 : -1, L = f.serif === 'slab' ? [[w * 0.55, f.slabH ?? 70]] : f.serif === 'bracket' ? [[w * 0.62, th], [w * 0.28, th * 0.9]] : [[w * 0.62, Math.max(th * 0.8, 12)]];
    let yy = y;
    for (const [e, h] of L) { const m = P(box((w + 2 * e) * S, h * S, d, 0.02), 'serif', [(x0 + x1) / 2 * S, (yy + sg * h / 2) * S, 0], [0, -sg * 0.7, 0.4]); serifs.push(m); yy += sg * h; }
  };
  const diag = (x0, y0, x1, y1, nm) => { const L = Math.hypot(x1 - x0, y1 - y0) - st * 0.4, m = P(box(L * S, st * S, d, 0.03), nm, [(x0 + x1) / 2 * S, (y0 + y1) / 2 * S, 0]); m.rotation.z = Math.atan2(y1 - y0, x1 - x0); return m; };
  const bowl = (cx, rx) => {
    const ry = xh / 2 + over, cy = xh / 2, p = (f.stress ?? 15) * Math.PI / 180;
    const sh = new THREE.Shape(); sh.absellipse(cx * S, cy * S, rx * S, ry * S, 0, TAU, false, 0);
    const hole = new THREE.Path(); hole.absellipse(cx * S, cy * S, (rx - st) * S, (ry - th) * S, 0, TAU, true, p); sh.holes.push(hole);
    P(ext(sh, d), 'bowl');
    counter = { x: cx * S, y: cy * S, rx: (rx - st) * S, ry: (ry - th) * S, rot: p };
  };
  const arch = (x0, x1, top) => {
    const cx = (x0 + x1) / 2, rx = (x1 - x0) / 2, ry = 0.55 * xh, cy = top - ry, pts = [];
    for (let i = 0; i <= 40; i++) { const a = Math.PI * i / 40; pts.push(new THREE.Vector2((cx + rx * Math.cos(a)) * S, (cy + ry * Math.sin(a)) * S)); }
    for (let i = 40; i >= 0; i--) { const a = Math.PI * i / 40; pts.push(new THREE.Vector2((cx + (rx - st) * Math.cos(a)) * S, (cy + (ry - th) * Math.sin(a)) * S)); }
    P(ext(new THREE.Shape(pts), d), 'arch'); return cy;
  };
  let w;
  if (ch === 'H') {
    w = f.w ?? 720; const a = [sb, sb + st], b = [w - sb - st, w - sb], bar = Math.min(th * 1.2, st), yb = 0.5 * cap;
    stem(...a, 0, cap); stem(...b, 0, cap); stem(a[1] - 4, b[0] + 4, yb - bar / 2, yb + bar / 2, 'crossbar');
    for (const s of [a, b]) { serif(...s, 0, true); serif(...s, cap, false); }
  } else if (ch === 'o') { w = f.w ?? 560; bowl(w / 2, w / 2 - 30); }
  else if (ch === 'd') { w = f.w ?? 600; const s = [w - sb - st, w - sb]; bowl(sb + 250, 250); stem(...s, 0, asc); serif(...s, 0, true); serif(...s, asc, false); }
  else if (ch === 'p') { w = f.w ?? 600; const s = [sb, sb + st]; bowl(w - sb - 250, 250); stem(...s, desc, xh); serif(...s, desc, true); serif(...s, xh, false); }
  else if (ch === 'n') {
    w = f.w ?? 600; const a = [sb, sb + st], b = [w - sb - st, w - sb], cy = arch(sb, w - sb, xh + over);
    stem(...a, 0, xh); stem(...b, 0, cy); serif(...a, 0, true); serif(...b, 0, true); serif(...a, xh, false);
  } else if (ch === 'A') {
    w = f.w ?? 680; const L = sb + st / 2, R = w - sb - st / 2, ap = w / 2, yb = 0.28 * cap, at = y => lerp(L, ap, y / cap), bt = y => lerp(R, ap, y / cap);
    diag(L, st * 0.2, ap, cap, "coretan kiri"); diag(R, st * 0.2, ap, cap, "coretan kanan"); stem(at(yb) + st * 0.4, bt(yb) - st * 0.4, yb - th * 0.6, yb + th * 0.6, 'crossbar');
  } else if (ch === 'V') {
    w = f.w ?? 680; const L = sb + st / 2, R = w - sb - st / 2, bt = w / 2;
    diag(L, cap - st * 0.2, bt, 0, "coretan kiri"); diag(R, cap - st * 0.2, bt, 0, "coretan kanan");
  } else if (ch === 'script') {
    // a joined, slanted n as a brush might write it: lead-in, stem, arch, stem, exit flick
    w = f.w ?? 640; const sl = 0.26, pts = [[-60, 20], [30, 170], [120, 400], [150, 480], [125, 320], [95, 120], [85, 10], [110, 210], [190, 400], [310, 480], [420, 420], [440, 260], [430, 90], [470, 10], [560, 50], [620, 150]];
    P(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y]) => V((x + y * sl) * S, y * S, 0)), false, 'centripetal'), 160, st / 2 * S, 16, false), "coretan bersambung");
  }
  return { w, parts, serifs, counter };
}
const glyphGroup = (parent, ch, f, o, x, y, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); g.L = letter(g, ch, f, o); return g; };

// a made-up photograph as paper cut-outs: a sky, a sun, two hills. w × h, centred on its group's origin.
function picture(parent, name, { w = 1, h = 0.75, d = 0.06, sunY = 1 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(w, h, d, 0.005), { pal: 'base', tone: 'lo', name: `${name}: langit` });
  const sun = part(g, DISC, { pal: 'paper', tone: 'lo', name: `${name}: matahari`, pos: [0.22 * w, 0.17 * h, d * 0.6] }); sun.scale.set(0.09 * w, 0.09 * w * sunY, d);
  const hill = (y0, amp, ph, pal, z, nm) => { const pts = [new THREE.Vector2(-w / 2, -h / 2)];
    for (let i = 0; i <= 40; i++) { const x = -w / 2 + w * i / 40; pts.push(new THREE.Vector2(x, h * (y0 + amp * Math.sin(TAU * (i / 40) * 0.9 + ph)))); }
    pts.push(new THREE.Vector2(w / 2, -h / 2));
    part(g, new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: d * 0.6, bevelEnabled: false, curveSegments: 4 }), { pal, tone: 'lo', name: `${name}: ${nm}`, pos: [0, 0, z] }); };
  hill(-0.08, 0.1, 0.6, 'dark', d * 0.5, "bukit jauh"); hill(-0.27, 0.07, 2.4, 'ink', d * 0.9, "bukit dekat");
  return g;
}

// a ring whose inner and outer edges are rewritten every frame (the o of the contrast page): update(outer, inner),
// each n + 1 points [x, y] going counterclockwise, the last the first again; depth d, centred on z = 0
function liveRing(n, d) {
  const N = n + 1, pos = new Float32Array(N * 8 * 3), nor = new Float32Array(N * 8 * 3), idx = [], v = (b, i) => b * N + i;
  for (let i = 0; i < n; i++) {
    const q = (a, b, c, e) => idx.push(a, b, c, a, c, e);
    q(v(0, i), v(0, i + 1), v(1, i + 1), v(1, i));            // front: outer, inner
    q(v(2, i), v(3, i), v(3, i + 1), v(2, i + 1));            // back
    q(v(4, i), v(5, i), v(5, i + 1), v(4, i + 1));            // outer wall
    q(v(6, i), v(6, i + 1), v(7, i + 1), v(7, i));            // inner wall
  }
  const geo = new THREE.BufferGeometry(); geo.setIndex(idx);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.boundingSphere = new THREE.Sphere(V(), 20);
  const set = (b, i, x, y, z, nx, ny, nz) => { const k = v(b, i) * 3; pos[k] = x; pos[k + 1] = y; pos[k + 2] = z; nor[k] = nx; nor[k + 1] = ny; nor[k + 2] = nz; };
  geo.update = (out, inn) => {
    for (let i = 0; i < N; i++) {
      const [ox, oy] = out[i], [ix, iy] = inn[i], a = out[Math.min(i + 1, n)], b = out[Math.max(i - 1, 0)], c = inn[Math.min(i + 1, n)], e = inn[Math.max(i - 1, 0)];
      let tx = a[0] - b[0], ty = a[1] - b[1], l = Math.hypot(tx, ty) || 1; const onx = ty / l, ony = -tx / l;
      tx = c[0] - e[0]; ty = c[1] - e[1]; l = Math.hypot(tx, ty) || 1; const inx = -ty / l, iny = tx / l;
      set(0, i, ox, oy, d / 2, 0, 0, 1); set(1, i, ix, iy, d / 2, 0, 0, 1); set(2, i, ox, oy, -d / 2, 0, 0, -1); set(3, i, ix, iy, -d / 2, 0, 0, -1);
      set(4, i, ox, oy, d / 2, onx, ony, 0); set(5, i, ox, oy, -d / 2, onx, ony, 0); set(6, i, ix, iy, d / 2, inx, iny, 0); set(7, i, ix, iy, -d / 2, inx, iny, 0);
    }
    geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
  };
  return geo;
}
// a flat fan on the ground (the angle of view), rewritten each frame: update(x, z, radius, half-angle)
function liveFan(n) {
  const pos = new Float32Array((n + 2) * 3), idx = [];
  for (let i = 1; i <= n; i++) idx.push(0, i + 1, i);
  const geo = new THREE.BufferGeometry(); geo.setIndex(idx); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array((n + 2) * 3).map((_, i) => i % 3 === 1 ? 1 : 0), 3)); geo.boundingSphere = new THREE.Sphere(V(), 30);
  geo.update = (x, y, z, R, h) => { pos.set([x, y, z], 0); for (let i = 0; i <= n; i++) { const a = -h + 2 * h * i / n; pos.set([x + R * Math.cos(a), y, z + R * Math.sin(a)], (i + 1) * 3); } geo.attributes.position.needsUpdate = true; };
  return geo;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a poster of type and image on a grid, and the reader's eye moving through it ----------
  {
    const X = ST.poster, W = 12, H = 16, m = 0.8, g = 0.3, cw = (W - 2 * m - 5 * g) / 6, cx = i => X - W / 2 + m + i * (cw + g);
    const gr = asm('pGrid', root, { title: "Poster dan gridnya", sub: "enam lajur di dalam jidar" });
    slab(gr, W, H, 0.12, [X, H / 2, -0.08], { pal: 'board', tone: 'lo', name: "Poster" });
    const seg = []; for (let i = 0; i < 6; i++) for (const x of [cx(i), cx(i) + cw]) seg.push(x, m, 0.0, x, H - m, 0.0);
    seg.push(X - W / 2 + m, m, 0, X + W / 2 - m, m, 0, X - W / 2 + m, H - m, 0, X + W / 2 - m, H - m, 0);
    lines(gr, seg, COLOR.faint);
    const im = asm('pImage', root, { title: "Imej", sub: "fotograf rekaan yang merentangi kesemua enam lajur" });
    const pic = picture(im, "Imej", { w: W - 2 * m, h: 6.2 }); pic.position.set(X, 11.1, 0.06);
    const hd = asm('pHead', root, { title: "Tajuk", sub: "tipografi terbesar dan terberat: dibaca dahulu" });
    const sb = asm('pBody', root, { title: "Subtajuk dan teks isi", sub: "peringkat hierarki yang lebih kecil" });
    let x = cx(0); for (const w of [3.1, 1.8, 3.4]) { slab(hd, w, 0.78, 0.2, [x + w / 2, 6.95, 0.1], { pal: 'red', name: "Perkataan tajuk" }); x += w + 0.32; }
    x = cx(0); for (const w of [2.0, 2.8, 1.3, 2.3]) { slab(sb, w, 0.3, 0.14, [x + w / 2, 5.95, 0.08], { pal: 'ink', name: "Perkataan subtajuk" }); x += w + 0.22; }
    const bodyW = 3 * cw + 2 * g, bl = swarm(sb, unitBox, 22, { pal: 'dark', name: "Baris teks isi", o: [X, 3, 0.07] });
    bl.begin(); for (let c = 0; c < 2; c++) for (let i = 0; i < 11; i++) { const w = bodyW * (i === 10 ? 0.45 : 0.8 + 0.2 * rand()); bl.put(cx(3 * c) + w / 2, 5.2 - 0.4 * i, 0.07, w, 0.13, 0.1); } bl.end();
    const ey = asm('eye', root, { title: "Mata pembaca", sub: "berhenti pada satu perkara, kemudian melompat ke yang seterusnya" });
    const eye = dotAt(ey, 0.34, [X, 7, 0.6], { pal: 'blue', name: "Di mana mata berada" }); eye.userData.home = null;
    const path = [V(X - 1.2, 6.95, 0.6), V(X + 2.2, 11.6, 0.6), V(X - 2.4, 5.95, 0.6), V(X - 3.3, 4.2, 0.6), V(X + 2.7, 3.0, 0.6)];
    labels.push(mark('headline', V(X + W / 2 + 0.4, 6.95, 0), "vec red lft"), mark('image', V(X + W / 2 + 0.4, 11.1, 0), "mark lft"),
      mark('subhead', V(X + W / 2 + 0.4, 5.95, 0), "mark lft"), mark("teks isi", V(X + W / 2 + 0.4, 3.6, 0), "mark lft"), mark('grid', V(X - W / 2 - 0.4, 14.2, 0), 'tick'),
      live(() => eye.position.clone().add(V(0.6, 0.6, 0)), () => 'eye', "vec blue lft"));
    ups.push(s => { const st = M.stepper(M.U(s, 'poster'), path.length, 0.55); between(path, st.k, st.t, eye.position); });
  }

  // ---------- 5.1 the anatomy of a letter: H o d p on their guidelines ----------
  {
    const X = ST.anatomy, S = 0.01, f = { S, serif: 'bracket', stress: 15 }, x0 = X - 12.4, gx0 = x0 - 1.4, gx1 = x0 + 25.4;
    const gs = {}; let xx = x0;
    for (const [ch, title, sub] of [['H', "Huruf besar H", "atas rata pada ketinggian huruf besar; empat serif"], ['o', "Huruf kecil o", "huruf bulat: ia melepasi sedikit garis dasar dan ketinggian-x"], ['d', "Huruf kecil d", "penaiknya naik melepasi ketinggian-x"], ['p', "Huruf kecil p", "penurunnya jatuh di bawah garis dasar"]]) {
      const a = asm(ch, root, { title, sub }); gs[ch] = glyphGroup(a, ch, f, { name: title }, xx, 0); xx += gs[ch].L.w * S;
    }
    const gd = asm('guides', root, { title: "Garis panduan", sub: "garis mengufuk tempat jenis huruf dilukis" });
    const rods = M.GUIDES.map(g => { const r = rod(gd, { pal: 'dark', r: 0.03, name: g.name }); setRod(r, V(gx0, g.y * S, 0.26), V(gx1, g.y * S, 0.26)); r.userData.home = null; return r; });
    const ms = asm('measure', root, { title: "Bahagian yang dinamakan", sub: "diukur dari garis dasar, atau dinyalakan di tempatnya" });
    const ar = arrow(ms, 'red', { r: 0.07, head: 0.5, headR: 0.22, name: "Ketinggian di atas garis dasar" });
    const c = gs.o.L.counter, cd = part(ms, DISC, { pal: 'red', tone: 'hi', name: "Counter", pos: [gs.o.position.x + c.x, c.y, 0.18] }); cd.scale.set(c.rx * 0.97, c.ry * 0.97, 0.05); cd.rotation.z = c.rot; cd.userData.home = null;
    const serifs = Object.values(gs).flatMap(g => g.L.serifs);
    let item = M.ANAT[0];
    labels.push(...M.GUIDES.map(g => mark(g.name.toLowerCase(), V(gx1 + 0.3, g.y * S + (g.key === 'asc' ? 0.3 : g.key === 'cap' ? -0.25 : 0), 0.26), "mark lft")),
      live(() => item.y !== null ? V(gx0 - 0.3, item.y * S / 2, 0.3) : null, () => item.y ? `${item.y > 0 ? '' : '−'}${Math.abs(item.y)}` : '0', "vec red rgt"),
      live(() => item.key === 'counter' ? V(gs.o.position.x + c.x, -3.1, 0) : item.key === 'serif' ? V(gs.H.position.x + 0.7, -3.1, 0) : null, () => item.name.toLowerCase(), "vec red"),
      mark("unit em: 1,000 setiap em", V(X, 9.4, 0), 'tick'));
    ups.push(s => {
      const cy = M.cycle(s, 'anatomy', M.ANAT.length); item = M.ANAT[cy.k];
      rods.forEach((r, i) => { const on = M.GUIDES[i].key === item.key; r.material = on ? RED : DARK; r.scale.x = r.scale.z = on ? 2.4 : 1; });
      const o = ends(cy.u, 0.1);
      setArrow(ar, V(gx0 - 0.6, 0, 0.3), V(0, (item.y ?? 0) * S, 0), item.y ? o : 0);
      cd.visible = item.key === 'counter';
      for (const m of serifs) m.material = item.key === 'serif' ? RED : PAPER;
    });
  }

  // ---------- 5.1 stroke contrast and stress: one o, and an l with its serifs ----------
  {
    const X = ST.contrast, OX = X + 2.4, OY = 4.6, N = 128, LX = X - 4.6, LH = 9.6, T = M.O.thick;
    const oc = asm('oC', root, { title: "Huruf o", sub: "coretan tebal dan nipis mengelilingi satu perut" });
    const geo = liveRing(N, 0.7), ring = part(oc, geo, { name: "Perut huruf o", pos: [OX, OY, 0] }); ring.frustumCulled = false; ring.userData.home = null;
    const lc = asm('stemC', root, { title: "Huruf l", sub: "satu batang lurus; serif sehalus coretan nipis" });
    slab(lc, T, LH, 0.7, [LX, OY - M.O.ry + LH / 2, 0], { name: "Batang" });
    const sF = block(lc, 'paper', "Serif kaki"), sT = block(lc, 'paper', "Serif atas");
    const sx = asm('stress', root, { title: "Tekanan", sub: "paksi yang melalui bahagian paling nipis coretan bulat" });
    const axis = rod(sx, { pal: 'red', r: 0.035, name: "Paksi tekanan" }), thin = rod(sx, { pal: 'red', r: 0.11, name: "Coretan nipis" }), thick = rod(sx, { pal: 'blue', r: 0.11, name: "Coretan tebal" });
    const out = Array.from({ length: N + 1 }, () => [0, 0]), inn = Array.from({ length: N + 1 }, () => [0, 0]);
    let st = M.contrastAt(0), key = '';
    labels.push(live(() => V(OX, OY + 6.3, 0), () => M.STAGES[st.k].name, "board rgt"),
      live(() => { const p = st.stress * Math.PI / 180; return V(OX - 5.6 * Math.sin(p), OY + 5.6 * Math.cos(p), 0.4); }, () => "paksi tekanan", "vec red"),
      live(() => V(OX - M.O.rx - 0.4, OY - 0.9, 0.4), () => 'thick', "vec blue rgt"), live(() => V(OX + 1.2, OY + M.O.ry + 0.5, 0.4), () => 'thin', "vec red lft"));
    ups.push(s => {
      st = M.contrastAt(M.U(s, 'contrast'));
      const k2 = `${st.ratio.toFixed(3)}|${st.stress.toFixed(2)}|${st.serif.toFixed(3)}`; if (k2 === key) return; key = k2;
      const t = T / st.ratio, p = st.stress * Math.PI / 180, rxi = M.O.rx - T, ryi = M.O.ry - t;
      for (let i = 0; i <= N; i++) { const a = TAU * (i % N) / N; out[i][0] = M.O.rx * Math.cos(a); out[i][1] = M.O.ry * Math.sin(a);
        const b = a - p, x = rxi * Math.cos(b), y = ryi * Math.sin(b); inn[i][0] = x * Math.cos(p) - y * Math.sin(p); inn[i][1] = x * Math.sin(p) + y * Math.cos(p); }
      geo.update(out, inn);
      const { thin: tn, thick: tk } = M.strokes(st.ratio, st.stress), dx = -Math.sin(p), dy = Math.cos(p);
      setRod(axis, V(OX - 5.2 * dx, OY - 5.2 * dy, 0.4), V(OX + 5.2 * dx, OY + 5.2 * dy, 0.4));
      setRod(thin, V(OX + ryi * dx, OY + ryi * dy, 0.45), V(OX + (ryi + tn) * dx, OY + (ryi + tn) * dy, 0.45));
      setRod(thick, V(OX - rxi * Math.cos(p), OY - rxi * Math.sin(p), 0.45), V(OX - (rxi + tk) * Math.cos(p), OY - (rxi + tk) * Math.sin(p), 0.45));
      const sw = (T + 1.3) * st.serif, sh = t * st.serif, y0 = OY - M.O.ry;
      place(sF, LX - sw / 2, LX + sw / 2, y0, y0 + sh, -0.35, 0.35); place(sT, LX - sw / 2, LX + sw / 2, y0 + LH - sh, y0 + LH, -0.35, 0.35);
    });
  }

  // ---------- 5.2 classifications: one n in five kinds of type ----------
  {
    const X = ST.classes, S = 0.0075, Y = 1, gap = 5.7, cxOf = i => X + (i - 2) * gap;
    const F = { serif: { S, serif: 'bracket', stress: 12 }, sans: { S, stem: 92, thin: 84 }, slab: { S, stem: 96, thin: 86, serif: 'slab', slabH: 74 }, script: { S, stem: 70 }, display: { S, stem: 220, thin: 20, serif: 'hair', w: 740 } };
    const gs = M.CLASSES.map((c, i) => { const a = asm(c.key, root, { title: c.name, sub: c.text }), ch = c.key === 'script' ? 'script' : 'n', w = F[c.key].w ?? (ch === 'script' ? 640 : 600);
      return glyphGroup(a, ch, F[c.key], { name: c.name }, cxOf(i) - w * S / 2, Y); });
    const pk = asm('pick', root, { title: "Yang sedang diperihalkan", sub: "setiap jenis bergilir-gilir" });
    const ar = arrow(pk, 'red', { r: 0.07, head: 0.45, headR: 0.22, name: "Yang sedang diperihalkan" });
    slab(pk, 5 * gap + 2, 0.08, 1.2, [X, Y - 0.04, 0], { pal: 'base', tone: 'lo', name: "Garis dasar" });
    let k = 0, lastK = -1;
    labels.push(...M.CLASSES.map((c, i) => mark(c.name, V(cxOf(i), Y - 2.9, 0), 'mark')), live(() => V(X, Y + 7.2, 0), () => M.CLASSES[k].text, "board rgt"));
    ups.push(s => {
      const c = M.cycle(s, 'classes', M.CLASSES.length); k = c.k;
      const x = lerp(cxOf(k), cxOf((k + 1) % 5), smooth(0.86, 1, c.u));
      setArrow(ar, V(x, Y - 4.4, 0.4), V(0, 1.1, 0));
      if (k !== lastK) { lastK = k; gs.forEach((g, i) => g.L.parts.forEach(m => { m.material = i === k ? RED : PAPER; })); }
    });
  }

  // ---------- 5.3 size, weight and hierarchy: one page, from flat to three levels ----------
  {
    const X = ST.hier, k = 1.2, PW = 8.5, PH = 11, mg = 0.75, X0 = X - PW * k / 2, toX = x => X0 + x * k, toY = y => (PH - y) * k;
    const pg = asm('page', root, { title: "Halaman", sub: "US letter, 8½ × 11 inci (teks rekaan)" });
    slab(pg, PW * k, PH * k, 0.1, [X, PH * k / 2, -0.07], { pal: 'board', tone: 'lo', name: "Halaman" });
    const pal = { head: 'red', sub: 'ink', body: 'dark', cap: 'dark' }, BODY_F = [0.98, 0.95, 1, 0.93, 0.97, 1, 0.96, 0.99, 0.6, 0.97, 1, 0.94, 0.98, 0.55], CAP_F = [1, 0.7];
    const pic = picture(pg, "Imej", { w: 4.6 * k, h: 3.1 * k }); pic.position.set(toX(mg + 2.3), toY(8.0), 0.02);
    const bars = Object.fromEntries(M.LEVELS.map(lv => { const a = asm(lv.key, root, { title: lv.name, sub: `${lv.pt} pt, berat ${lv.wt}` });
      const n = lv.words ? lv.words.length : lv.lines; return [lv.key, Array.from({ length: n }, () => block(a, pal[lv.key], lv.name))]; }));
    const firstY = {};
    let h = 0;
    labels.push(...['head', 'sub', 'body'].map((key, i) => live(() => h > 0.85 ? V(toX(mg - 0.35), firstY[key] ?? 0, 0.2) : null, () => `${i + 1}`, "vec red")),
      live(() => V(X, -0.9, 0), () => h < 0.15 ? "tiada hierarki: setiap peringkat 12 pt, biasa" : h > 0.85 ? "hierarki: saiz dan berat menetapkan urutan" : "peringkat mula berpisah", "board rgt"));
    ups.push(s => {
      h = M.hierAt(M.U(s, 'hier'));
      let y = 0.9;
      for (const lv of M.LEVELS) {
        const { pt, wt } = M.levelNow(lv, h), em = pt / M.PT_IN, lead = 1.2 * em, bh = em * (0.42 + 0.2 * (wt - 400) / 300), list = bars[lv.key];
        if (lv.key === 'cap') y = 9.65;
        if (lv.words) {
          let x = mg; const yc = y + lead / 2; firstY[lv.key] = toY(yc);
          list.forEach((m, i) => { const w = lv.words[i] * 0.55 * em; place(m, toX(x), toX(x + w), toY(yc - bh / 2), toY(yc + bh / 2), 0, 0.12); x += w + 0.3 * em; });
          y += lead;
        } else {
          const W = lv.key === 'cap' ? 3.2 : PW - 2 * mg, Fs = lv.key === 'cap' ? CAP_F : BODY_F, gapAt = lv.key === 'body' ? 8 : -1;
          list.forEach((m, i) => { if (i === gapAt + 1) y += lead * 0.6; const yc = y + lead / 2; if (!i) firstY[lv.key] = toY(yc); place(m, toX(mg), toX(mg + W * Fs[i]), toY(yc - bh / 2), toY(yc + bh / 2), 0, 0.08); y += lead; });
        }
        y += 0.6 * em;
      }
    });
  }

  // ---------- 5.4 kerning, tracking and leading ----------
  {
    const X = ST.spacing, SK = 0.008, YK = 8.6, ST_ = 0.0062, YT = 2.2, SL = 0.16, YL = -2.6, SANS = { stem: 96, thin: 86 };
    const em = (S, y) => [y + M.MET.desc * S, y + (M.MET.desc + M.EM) * S];
    const kr = asm('kernRow', root, { title: "Satu pasangan kerning", sub: "A dan V, yang bentuknya meninggalkan jurang pada jarak lalai" });
    const xA = X - 5.6, A = glyphGroup(kr, 'A', { S: SK, ...SANS }, { name: 'A' }, xA, YK), Vg = glyphGroup(kr, 'V', { S: SK, ...SANS }, { name: 'V' }, xA + 680 * SK, YK);
    const so = asm('sorts', root, { title: "Badan huruf", sub: "kotak setiap huruf: lebarnya ditambah sedikit ruang di kedua-dua sisi" });
    const [b0, b1] = em(SK, YK), bA = block(so, 'blue', "Badan A", { opacity: 0.16 }), bV = block(so, 'blue', "Badan V", { opacity: 0.16 });
    place(bA, xA, xA + 680 * SK, b0, b1, -0.45, -0.3);
    const ka = asm('kernAmt', root, { title: "Kern", sub: "ruang yang dikurangkan daripada pasangan ini sahaja" });
    const kAr = arrow(ka, 'red', { r: 0.06, head: 0.4, headR: 0.2, name: "Kern" });
    const tr = asm('trackRow', root, { title: "Perkataan yang dijarakkan", sub: "ruang yang sama ditambah antara setiap huruf" });
    const word = [...M.TRACK.word], tg = word.map(ch => glyphGroup(tr, ch, { S: ST_, serif: 'bracket' }, { name: ch }, 0, YT));
    const tb = word.map(() => block(so, 'blue', "Badan sesuatu huruf", { opacity: 0.16 }));
    const tgp = asm('trackGap', root, { title: "Penjarakan huruf", sub: "ditambah (atau dikurangkan) sekata merentasi perkataan" });
    const gaps = word.slice(1).map(() => block(tgp, 'red', "Ruang tambahan", { opacity: 0.45 }));
    const lr = asm('leadRow', root, { title: "Baris teks", sub: `tipografi ${M.LEAD.size} mata; ruang dari garis dasar ke garis dasar ialah leading` });
    const LW = [[4, 3, 5], [3, 6, 2], [5, 4, 3], [2, 5, 4]], lb = LW.map(ws => ws.map(() => block(lr, 'dark', "Perkataan"))), base = LW.map(() => rod(lr, { pal: 'dark', r: 0.015, name: "Garis dasar" }));
    const ld = asm('leadDim', root, { title: "Leading", sub: "garis dasar ke garis dasar, dalam mata" });
    const lAr = arrow(ld, 'red', { r: 0.06, head: 0.4, headR: 0.2, name: "Leading" });
    let kern = 0, track = 0, lead = M.LEAD.steps[1];
    labels.push(mark('kerning', V(X - 10.5, YK + 2.6, 0), 'board'), mark('tracking', V(X - 10.5, YT + 1.6, 0), 'board'), mark('leading', V(X - 10.5, YL + 0.3, 0), 'board'),
      live(() => Math.abs(kern) > 3 ? V(xA + 640 * SK, YK + 7.1, 0.4) : null, () => `${kern < -0.5 ? '−' : ''}${Math.abs(Math.round(kern))}`, "vec red"),
      live(() => Math.abs(track) > 3 ? V(X + 9.2, YT + 1.6, 0) : null, () => `${track < -0.5 ? '−' : track > 0.5 ? '+' : ''}${Math.abs(Math.round(track))}`, "vec red lft"),
      live(() => V(X - 7.2, YL - lead * SL / 2, 0.4), () => `${M.LEAD.size}/${(+lead.toFixed(1))}`, "vec red rgt"),
      mark("perseribu em", V(X + 9.2, YK + 2.6, 0), 'tick'), mark('points', V(X + 9.2, YL - 0.6, 0), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'spacing'); kern = M.kernAt(u); track = M.trackAt(u); lead = M.leadAt(u);
      const xV = xA + (680 + kern) * SK; Vg.position.x = xV; place(bV, xV, xV + 680 * SK, b0, b1, -0.45, -0.32);
      setArrow(kAr, V(xA + 680 * SK, YK + 6.5, 0.4), V(kern * SK, 0, 0), Math.abs(kern) > 3 ? 1 : 0);
      const tot = tg.reduce((a, g) => a + g.L.w, 0) + track * (word.length - 1); let x = X - tot * ST_ / 2; const [t0, t1] = em(ST_, YT);
      tg.forEach((g, i) => { g.position.x = x; place(tb[i], x, x + g.L.w * ST_, t0, t1, -0.45, -0.3 - 0.01 * i); x += g.L.w * ST_;
        if (i < gaps.length) { place(gaps[i], x, x + Math.max(track, 0) * ST_, t0, t1, -0.45, -0.25); x += track * ST_; } });
      LW.forEach((ws, i) => { const yb = YL - i * lead * SL; let x = X - 6.4; setRod(base[i], V(X - 6.6, yb, 0.05), V(X + 6.6, yb, 0.05));
        ws.forEach((n, j) => { const w = n * 0.5 * M.LEAD.size * SL; place(lb[i][j], x, x + w, yb, yb + 0.48 * M.LEAD.size * SL, 0, 0.14); x += w + 0.6; }); });
      setArrow(lAr, V(X - 6.9, YL, 0.4), V(0, -lead * SL, 0));
    });
  }

  // ---------- 5.5 the layout grid and alignment: a letter-size page on six columns ----------
  {
    const X = ST.grid, k = 0.022, { w: PW, h: PH, margin: mg } = M.PAGE, X0 = X - PW * k / 2, toX = x => X0 + x * k, toY = y => (PH - y) * k;
    const gp = asm('gPage', root, { title: "Halaman dan jidarnya", sub: `${M.PAGE.w} × ${M.PAGE.h} mata (8½ × 11 inci), jidar ${M.PAGE.margin} mata` });
    slab(gp, PW * k, PH * k, 0.1, [X, PH * k / 2, -0.07], { pal: 'board', tone: 'lo', name: "Halaman" });
    lines(gp, [[mg, mg, PW - mg, mg], [PW - mg, mg, PW - mg, PH - mg], [PW - mg, PH - mg, mg, PH - mg], [mg, PH - mg, mg, mg]].flatMap(([a, b, c, d]) => [toX(a), toY(b), 0, toX(c), toY(d), 0]), COLOR.lo);
    const cs = asm('cols', root, { title: "Lajur dan parit", sub: `${M.PAGE.cols} lajur ${M.COL} pt, parit ${M.PAGE.gutter} pt` });
    for (let i = 0; i < M.PAGE.cols; i++) slab(cs, M.COL * k, (PH - 2 * mg) * k, 0.02, [toX(M.colX(i) + M.COL / 2), PH * k / 2, 0.0], { pal: 'blue', opacity: 0.13, tone: 'faint', name: `Lajur ${i + 1}` });
    const gi = asm('gImage', root, { title: "Imej pada grid", sub: "selebar empat lajur, tepinya pada tepi lajur" });
    const pic = picture(gi, "Imej", { w: M.span(4) * k, h: 240 * k }); pic.position.set(toX(M.colX(0) + M.span(4) / 2), toY(280), 0.06);
    const gh = asm('gHead', root, { title: "Tajuk", sub: "kesemua enam lajur" });
    const head = [[72, 100, 0.86], [108, 136, 0.52]].map(r => ({ m: block(gh, 'red', "Tajuk"), y0: r[0], y1: r[1], x0: mg, W: M.span(6), w: M.span(6) * r[2], last: false }));
    const gt = asm('gText', root, { title: "Lajur teks", sub: "setiap blok pada lajur yang bulat, dijajarkan bergilir-gilir" });
    const blocks = [[4, 2, 160, 400], [0, 3, 424, 738], [3, 3, 424, 738]], txt = [];
    for (const [c0, n, y0, y1] of blocks) { let left = 3 + Math.floor(rand() * 6); for (let y = y0; y + 5 <= y1; y += 13) { const last = --left === 0;
      txt.push({ x0: M.colX(c0), W: M.span(n), w: M.span(n) * (last ? 0.35 + 0.3 * rand() : 0.8 + 0.2 * rand()), y0: y, y1: y + 5, last }); if (last) { left = 4 + Math.floor(rand() * 7); y += 6; } } }
    const tl = swarm(gt, unitBox, txt.length, { pal: 'dark', name: "Baris teks", o: [X, 8, 0], r: 14 });
    const xOf = (l, mode) => mode === 'left' ? [0, l.w] : mode === 'center' ? [(l.W - l.w) / 2, l.w] : mode === 'right' ? [l.W - l.w, l.w] : l.last ? [0, l.w] : [0, l.W];
    let mode = 0;
    labels.push(...Array.from({ length: M.PAGE.cols }, (_, i) => mark(`${i + 1}`, V(toX(M.colX(i) + M.COL / 2), toY(mg / 2), 0.1), 'tick')),
      live(() => V(X, -0.9, 0), () => M.ALIGN[mode].name, "board rgt"));
    ups.push(s => {
      const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72), a = M.ALIGN[st.k].key, b = M.ALIGN[st.next].key; mode = st.t < 0.5 ? st.k : st.next;
      const at = l => { const [xa, wa] = xOf(l, a), [xb, wb] = xOf(l, b); return [l.x0 + lerp(xa, xb, st.t), lerp(wa, wb, st.t)]; };
      for (const l of head) { const [x, w] = at(l); place(l.m, toX(x), toX(x + w), toY(l.y1), toY(l.y0), 0, 0.14); }
      tl.begin(); for (const l of txt) { const [x, w] = at(l); tl.put(toX(x + w / 2), toY((l.y0 + l.y1) / 2), 0.05, w * k, (l.y1 - l.y0) * k, 0.08); } tl.end();
    });
  }

  // ---------- 5.6 legibility and readability: one paragraph reflowed to a changing measure ----------
  {
    const X = ST.read, cw = 0.16, x0 = X - 8.8, Y0 = 8.4, LD = 0.56, BH = 0.22, RY = 10.4;
    const rt = asm('rText', root, { title: "Satu perenggan", sub: `${M.WORDS.length} perkataan teks rekaan, diatur semula mengikut ukuran baris` });
    const wb = swarm(rt, unitBox, M.WORDS.length, { pal: 'dark', name: "Perkataan", o: [X, 5, 0], r: 14 });
    slab(rt, M.MEASURE.max * cw + 1.6, 12.2, 0.08, [x0 + M.MEASURE.max * cw / 2, Y0 - 4.6, -0.12], { pal: 'board', tone: 'faint', name: "Halaman" });
    const rl = asm('ruler', root, { title: "Aksara setiap baris", sub: `julat yang selesa, ${M.MEASURE.lo}–${M.MEASURE.hi} (Bringhurst)` });
    const ru = rod(rl, { pal: 'dark', r: 0.03, name: "Pembaris" }); setRod(ru, V(x0, RY, 0), V(x0 + M.MEASURE.max * cw, RY, 0));
    slab(rl, (M.MEASURE.hi - M.MEASURE.lo) * cw, 0.36, 0.1, [x0 + (M.MEASURE.lo + M.MEASURE.hi) / 2 * cw, RY, -0.02], { pal: 'blue', opacity: 0.35, tone: 'lo', name: "Ukuran baris yang selesa" });
    for (const c of [M.MEASURE.min, M.MEASURE.lo, M.MEASURE.ideal, M.MEASURE.hi, M.MEASURE.max]) { const t = rod(rl, { pal: 'dark', r: 0.025, name: "Detik" }); setRod(t, V(x0 + c * cw, RY - 0.3, 0), V(x0 + c * cw, RY + 0.3, 0)); }
    const mk = asm('mMark', root, { title: "Langkah itu", sub: "panjang baris, dalam aksara" });
    const ar = arrow(mk, 'red', { r: 0.06, head: 0.4, headR: 0.2, name: "Langkah itu" }), edge = rod(mk, { pal: 'red', r: 0.03, name: "Tepi kanan lajur" });
    let m = M.MEASURE.ideal, nl = 0;
    labels.push(...[M.MEASURE.min, M.MEASURE.lo, M.MEASURE.ideal, M.MEASURE.hi, M.MEASURE.max].map(c => mark(`${c}`, V(x0 + c * cw, RY - 0.75, 0), "tick lft")),
      mark("aksara setiap baris", V(x0 - 0.6, RY, 0), 'axis'), live(() => V(x0 + m * cw + 0.3, RY + 1.6, 0.3), () => `${m}`, "vec red lft"),
      live(() => V(x0 + M.MEASURE.max * cw / 2, Y0 - 11.0, 0), () => M.inBand(m) ? "selesa: mata mudah menemui baris berikutnya" : m < M.MEASURE.lo ? "terlalu pendek: mata melompat dari baris ke baris, perkataan terpecah" : "terlalu panjang: mata kehilangan tempatnya semasa kembali", "board rgt"));
    let last = -1;
    ups.push(s => {
      m = M.measureAt(M.U(s, 'read'));
      setArrow(ar, V(x0 + m * cw, RY + 1.5, 0.2), V(0, -1.1, 0));
      if (m === last) return; last = m;
      const L = M.flow(m); nl = L.length;
      setRod(edge, V(x0 + m * cw, RY - 0.5, 0.05), V(x0 + m * cw, Y0 - (nl - 0.5) * LD, 0.05));
      wb.begin(); L.forEach((ln, i) => ln.forEach(([c, w]) => wb.put(x0 + (c + w / 2) * cw, Y0 - i * LD, 0.04, w * cw, BH, 0.1))); wb.end();
    });
  }

  // ---------- 5.7 text and image: four ways the two can meet on one poster ----------
  {
    const X = ST.textimg, W = 12, H = 16;
    const fr = asm('tFrame', root, { title: "Poster", sub: "satu imej, satu tajuk, satu kapsyen, teks isi" });
    slab(fr, W, H, 0.12, [X, H / 2, -0.08], { pal: 'board', tone: 'lo', name: "Poster" });
    const ti = asm('tImage', root, { title: "Imej", sub: "fotograf rekaan" });
    const pic = picture(ti, "Imej", { w: 1, h: 0.75 }); pic.traverse(o => { if (o.userData?.home) o.userData.home = null; });
    const th = asm('tHead', root, { title: "Tajuk", sub: "tiga perkataan" }), hw = [3.2, 2.1, 3.6], hb = hw.map(() => block(th, 'red', "Perkataan tajuk"));
    const tc = asm('tCaption', root, { title: "Kapsyen", sub: "dua baris pendek" }), cb = [0, 1].map(() => block(tc, 'dark', "Baris kapsyen"));
    const tb = asm('tBody', root, { title: "Teks isi", sub: "dua belas baris" }), bb = Array.from({ length: 12 }, () => block(tb, 'dark', "Baris teks isi"));
    const sc = asm('scrim', root, { title: "Scrim", sub: "jalur gelap di belakang tipografi, supaya ia mengekalkan kontras nilainya pada imej" });
    const scrim = block(sc, 'ink', "Scrim", { mat: fader('ink', 0.55) });
    const tg = asm('tGlyphs', root, { title: "Tipografi sebagai imej", sub: "bentuk huruf cukup besar untuk menjadi gambar" });
    const S = 0.0085, G = new THREE.Group(); tg.add(G); const gH = glyphGroup(G, 'H', { S, serif: 'bracket' }, { name: 'H', pal: 'red' }, 0, 0), gO = glyphGroup(G, 'o', { S, serif: 'bracket' }, { name: 'o', pal: 'red' }, 720 * S, 0);
    const oc = gO.L.counter;
    // each mode: image [cx, cy, width]; headline [x, y, height, scale]; caption [x, y, on]; body lines: [x, y, w] each; scrim on; glyphs on
    const L = -5.4, fullW = 10.8, bodyF = i => (i % 4 === 3 ? 0.62 : 0.9 + 0.1 * Math.sin(i * 2.3));
    const MODE = {
      caption: { img: [0, 11.3, 10.8], head: [L, 5.2, 0.8, 1], cap: [L, 6.75, 1], body: i => [L, 4.1 - 0.32 * i, fullW * bodyF(i)], scrim: 0, gl: 0 },
      overlay: { img: [0, 9.8, 12], head: [L, 6.6, 0.8, 1], cap: [L, 4.2, 1], body: i => [L, 3.3 - 0.27 * i, fullW * bodyF(i)], scrim: 1, gl: 0 },
      wrap: { img: [2.7, 8.6, 5.4], head: [L, 14.2, 0.8, 1], cap: [0.2, 6.05, 1], body: i => { const y = 12.9 - 0.62 * i, beside = y > 6.3 && y < 10.9; return [L, y, beside ? 5.3 * bodyF(i) : fullW * bodyF(i)]; }, scrim: 0, gl: 0 },
      type: { img: [L + 720 * S + oc.x, 6.4 + oc.y, oc.rx * 1.5], head: [L, 15, 0, 0], cap: [L, 4.2, 0], body: i => i < 5 ? [L, 3.6 - 0.36 * i, fullW * bodyF(i)] : [L, 1.2, 0], scrim: 0, gl: 1 },
    };
    const lay = key => { const m = MODE[key]; return { img: m.img, head: m.head, cap: m.cap, body: bb.map((_, i) => m.body(i)), scrim: m.scrim, gl: m.gl }; };
    const LAY = Object.fromEntries(M.MODES.map(m => [m.key, lay(m.key)]));
    let mode = 0;
    labels.push(live(() => V(X, -0.9, 0), () => M.MODES[mode].name, "board rgt"));
    ups.push(s => {
      const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7), A = LAY[M.MODES[st.k].key], B = LAY[M.MODES[st.next].key], t = st.t, l = (a, b) => lerp(a, b, t); mode = t < 0.5 ? st.k : st.next;
      const iw = l(A.img[2], B.img[2]); pic.position.set(X + l(A.img[0], B.img[0]), l(A.img[1], B.img[1]), 0.1); pic.scale.set(iw, iw, 1);
      const hy = l(A.head[1], B.head[1]), hh = l(A.head[2], B.head[2]); let x = X + l(A.head[0], B.head[0]);
      hb.forEach((m, i) => { const w = hw[i] * l(A.head[3], B.head[3]); place(m, x, x + w, hy - hh / 2, hy + hh / 2, 0.15, 0.35); x += w + 0.3; });
      const cy = l(A.cap[1], B.cap[1]), con = l(A.cap[2], B.cap[2]); cb.forEach((m, i) => { const x0 = X + l(A.cap[0], B.cap[0]); place(m, x0, x0 + (i ? 3.2 : 4.6) * con, cy - 0.38 * i - 0.1, cy - 0.38 * i + 0.1, 0.1, 0.2); });
      bb.forEach((m, i) => { const a = A.body[i], b = B.body[i], y = l(a[1], b[1]), x0 = X + l(a[0], b[0]); place(m, x0, x0 + l(a[2], b[2]), y - 0.08, y + 0.08, 0.08, 0.16); });
      const so = l(A.scrim, B.scrim); setFade(scrim, 0.55 * so); place(scrim, X - 6, X + 6, hy - 0.85, hy + 0.85, 0.12, 0.13); scrim.visible = so > 0.02;
      const g = l(A.gl, B.gl); G.visible = g > 0.01; G.position.set(X + L, 6.4, 0.25); G.scale.setScalar(Math.max(g, 1e-3));
    });
  }

  // ---------- 5.8 exposure: the aperture, the time the shutter is open, ISO; the light they let in ----------
  {
    const X = ST.exposure, AX = X - 10, AY = 4.6, PX0 = X - 5.2, PY0 = 1.4, TX = X + 10.6, PK = 1.3;
    const ap = asm('aperture', root, { title: "Apertur", sub: "bukaan pada kanta, ditetapkan oleh nombor-f" });
    const face = part(ap, DISC, { pal: 'dark', tone: 'lo', name: "Tabung kanta", pos: [AX, AY, 0] }); face.scale.set(3, 3, 0.3);
    part(ap, new THREE.TorusGeometry(3, 0.16, 12, 64), { pal: 'ink', name: "Bibir kanta", pos: [AX, AY, 0.1] });
    const hole = part(ap, DISC, { pal: 'red', tone: 'hi', name: "Bukaan", pos: [AX, AY, 0.05] }); hole.userData.home = null;
    const pr = asm('prism', root, { title: "Cahaya yang dikumpul", sub: "luas apertur × masa × kepekaan" });
    const pz = block(pr, 'red', "Pendedahan", { opacity: 0.8 });
    const ax = rod(pr, { pal: 'dark', r: 0.025, name: "Skala kelajuan pengatup" }); setRod(ax, V(PX0, PY0 - 0.3, 2.3), V(PX0 + 8.6 * PK, PY0 - 0.3, 2.3));
    const tsx = k => PX0 + PK * 0.5 * 2 ** (9 - k);
    const ti = asm('tile', root, { title: "Fotograf", sub: "pendedahan yang sama setiap kali: tukar ganti yang seimbang" });
    slab(ti, 3.6, 3.6, 0.2, [TX, AY, 0], { pal: 'dark', name: "Sepetak gambar" });
    const nz = asm('noise', root, { title: "Hingar", sub: "bintik yang membesar apabila ISO naik" });
    const NZ = Array.from({ length: 40 }, () => [TX + 3.2 * (rand() - 0.5), AY + 3.2 * (rand() - 0.5)]), specks = swarm(nz, BALL, NZ.length, { pal: 'paper', name: "Bintik hingar", o: [TX, AY, 0.2], r: 4 });
    let e = M.expAt(0), nPrev = -1;
    const cur = () => M.EXPSEQ[e.k];
    labels.push(mark('aperture', V(AX, AY - 3.8, 0), 'mark'), live(() => V(AX, AY + 3.9, 0), () => `f/${M.F_MARK[cur()[0]]}`, "vec red"),
      ...[7, 6, 5].map(k => mark(M.T_MARK[k], V(tsx(k), PY0 - 0.8, 2.3), "tick lft")), mark("kelajuan pengatup (s)", V(PX0 + 6.2, PY0 - 1.6, 2.3), 'axis'),
      live(() => V(PX0 - 0.4, PY0 + PK * 4 * 2 ** (4 - e.j) / 2, 0), () => "luas ∝ 1/<i>N</i>²", "vec red rgt"),
      live(() => V(PX0 + PK * 0.5 * 2 ** (9 - e.sh) + 0.4, PY0 + PK * 4 * 2 ** (4 - e.j) + 0.3, e.iso / 200), () => `ISO ${cur()[2]}`, "vec blue lft"),
      live(() => V(PX0 + PK * 0.5 * 2 ** (9 - e.sh) / 2, PY0 + PK * 4 * 2 ** (4 - e.j) + 0.9, 0), () => `${M.T_MARK[cur()[1]]} s`, "vec red"),
      mark("gambar: pendedahan yang sama", V(TX, AY - 2.6, 0), 'mark'));
    ups.push(s => {
      e = M.expAt(M.U(s, 'exposure'));
      const r = 7.3 / M.FSTOP(e.j); hole.scale.set(r, r, 0.34);
      const L = PK * 0.5 * 2 ** (9 - e.sh), A = PK * 4 * 2 ** (4 - e.j), D = e.iso / 100;
      place(pz, PX0, PX0 + L, PY0, PY0 + A, -D / 2, D / 2);
      const n = Math.round(10 * e.iso / 100 - 4); if (n !== nPrev) { nPrev = n; specks.begin(); for (let i = 0; i < n; i++) specks.put(NZ[i][0], NZ[i][1], 0.14, 0.07); specks.end(); }
    });
  }

  // ---------- 5.8 depth of field and focal length: posts at four distances, the zone in focus, the blur ----------
  {
    const X = ST.dof, X0 = X - 10.4, K = 1.8, dx = mm => X0 + mm / 1000 * K, DY = 4.8;
    const cm = asm('lensD', root, { title: "Kamera dan kanta", sub: "difokus pada 3 m; penderia bingkai penuh (36 × 24 mm)" });
    slab(cm, 1.3, 1.1, 1.1, [X0 - 1.5, 0.7, 0], { pal: 'dark', name: "Badan kamera" });
    part(cm, cyl(0.42, 0.8, 32), { pal: 'ink', name: "Kanta", pos: [X0 - 0.5, 0.7, 0], rot: [0, 0, Math.PI / 2] });
    const gd = asm('ground', root, { title: "Jarak dari kamera", sub: "dalam meter" });
    slab(gd, 24, 0.1, 7, [X0 + 11.2, -0.05, 0], { pal: 'board', tone: 'faint', name: "Tanah" });
    const pp = asm('postsD', root, { title: "Benda pada empat jarak", sub: "1.5, 3, 6 dan 10 m dari kamera" });
    const sj = asm('subject', root, { title: "Subjek", sub: "tempat kanta difokus: 3 m" });
    M.POSTS.forEach(d => part(d === M.LENS.s ? sj : pp, cyl(0.3, 2.2, 32), { pal: d === M.LENS.s ? 'red' : 'paper', name: d === M.LENS.s ? "Subjek, difokus" : "Tiang", pos: [dx(d), 1.1, 0] }));
    const zn = asm('zone', root, { title: "Kedalaman medan", sub: "julat jarak yang kelihatan tajam" });
    const zone = block(zn, 'blue', "Kedalaman medan", { opacity: 0.4 });
    const bl = asm('discs', root, { title: "Bulatan kabur", sub: "sebesar mana satu titik pada setiap jarak merebak pada penderia" });
    const discs = M.POSTS.map(d => { const m = part(d === M.LENS.s ? sj : bl, DISC, { pal: d === M.LENS.s ? 'red' : 'paper', tone: 'hi', name: "Bulatan kabur", pos: [dx(d), DY, 0] }); m.userData.home = null; return m; });
    const fa = asm('fan', root, { title: "Sudut pandangan", sub: "selebar mana kanta melihat, ditetapkan oleh panjang fokusnya" });
    const fg = liveFan(48), fmat = shadeMat('dark', { opacity: 0.22 }).clone(); fmat.side = THREE.DoubleSide;
    const fan = new THREE.Mesh(fg, fmat); fan.userData = { noEdge: true, part: "Sudut pandangan" }; fan.frustumCulled = false; fa.add(fan);
    let d = M.dofAt(0), zz = M.dof(50, 2);
    const near = () => zz.near, far = () => Math.min(zz.far, M.DEPTH);
    labels.push(...M.POSTS.map(p => mark(`${p / 1000} m`, V(dx(p), -0.2, 3.9), 'tick')), mark("bulatan kabur", V(dx(M.POSTS[0]) - 2.6, DY, 0), "mark rgt"),
      live(() => V(dx(near()), 0.2, -3.9), () => `${(near() / 1000).toFixed(2)} m`, "vec blue"),
      live(() => V(dx(far()), 0.2, -3.9), () => zz.far > M.DEPTH ? "hingga ∞" : `${(far() / 1000).toFixed(2)} m`, "vec blue"),
      live(() => V(X0 + 1.4, 0.2, 3.6), () => `${M.aov(Math.round(d.f)).toFixed(1)}°`, 'tick'),
      live(() => V(X + 1, DY + 3.1, 0), () => `kanta ${M.DOFSEQ[d.k][0]} mm pada f/${M.DOFSEQ[d.k][1]}`, "board rgt"));
    ups.push(s => {
      d = M.dofAt(M.U(s, 'dof')); zz = M.dof(d.f, d.N);
      place(zone, dx(zz.near), dx(Math.min(zz.far, M.DEPTH)), 0.0, 0.08, -3.3, 3.3);
      M.POSTS.forEach((p, i) => { const b = M.blur(d.f, d.N, p), r = Math.max(2.0 * (1 - Math.exp(-b / 0.25)), 0.08); discs[i].scale.set(r, r, 0.08); });
      fg.update(X0, 0.12, 0, 5.2, M.aov(d.f) * Math.PI / 360);
    });
  }

  // ---------- 5.9 raster and vector: one disc as a grid of pixels and as a path, both enlarged ----------
  {
    const X = ST.raster, RX = X - 7, VX = X + 7, Y = 4.2, p0 = 0.32, n = M.PX.n;
    const ra = asm('rasterG', root, { title: "Raster: grid piksel", sub: `${n} × ${n} = ${n * n} piksel, setiap satu satu warna` });
    const RG = new THREE.Group(); RG.position.set(RX, Y, 0); ra.add(RG);
    const cell = new THREE.BoxGeometry(p0 * 0.94, p0 * 0.94, 0.12), inside = (i, j) => Math.hypot(i + 0.5 - n / 2, j + 0.5 - n / 2) <= M.PX.r, cnt = [0, 0];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cnt[inside(i, j) ? 1 : 0]++;
    const on = swarm(RG, cell, cnt[1], { pal: 'red', tone: 'mid', name: "Piksel", r: 12 }), off = swarm(RG, cell, cnt[0], { pal: 'board', tone: 'lo', name: "Piksel", r: 12 });
    on.begin(); off.begin(); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) (inside(i, j) ? on : off).put((i + 0.5 - n / 2) * p0, (j + 0.5 - n / 2) * p0, 0); on.end(); off.end();
    const ve = asm('vectorG', root, { title: "Vektor: satu lintasan", sub: "satu bulatan, disimpan sebagai titik dan lengkung, diisi dengan satu warna" });
    const R0 = M.PX.r * p0, fill = part(ve, new THREE.CircleGeometry(1, 128), { pal: 'red', tone: 'mid', name: "Isian", pos: [VX, Y, 0] }); fill.userData.home = null;
    const og = liveTube(128, 0.05, 8), outl = part(ve, og, { pal: 'ink', tone: 'hi', name: "Laluan" }); outl.userData.home = null; outl.frustumCulled = false;
    const an = asm('anchors', root, { title: "Titik sauh dan pemegang", sub: "empat sauh; setiap pemegang menetapkan arah lengkung" });
    const A = [0, 1, 2, 3].map(() => { const m = dotAt(an, 0.14, [VX, Y, 0.1], { pal: 'ink', name: "Titik sauh" }); m.userData.home = null; return m; });
    const Hd = Array.from({ length: 8 }, () => ({ r: rod(an, { pal: 'blue', r: 0.022, name: "Pemegang" }), d: (() => { const m = dotAt(an, 0.09, [VX, Y, 0.1], { pal: 'blue', name: "Hujung pemegang" }); m.userData.home = null; return m; })() }));
    const pts = Array.from({ length: 129 }, () => V());
    let z = 1;
    labels.push(mark('raster', V(RX, Y - 6.4, 0), "board rgt"), mark('vector', V(VX, Y - 6.4, 0), "board rgt"), live(() => V(X, Y + 6.4, 0), () => `${Math.round(100 * z)}%`, "vec red"));
    ups.push(s => {
      z = M.zoomAt(M.U(s, 'raster')); RG.scale.set(z, z, 1);
      const R = R0 * z; fill.scale.set(R, R, 1);
      for (let i = 0; i <= 128; i++) pts[i].set(VX + R * Math.cos(TAU * i / 128), Y + R * Math.sin(TAU * i / 128), 0.06); og.update(pts);
      A.forEach((m, i) => { const a = i * Math.PI / 2, c = Math.cos(a), sn = Math.sin(a); m.position.set(VX + R * c, Y + R * sn, 0.12);
        [-1, 1].forEach((sg, h) => { const H = Hd[2 * i + h], hx = VX + R * c - sg * M.BEZ_K * R * sn, hy = Y + R * sn + sg * M.BEZ_K * R * c;
          setRod(H.r, V(VX + R * c, Y + R * sn, 0.12), V(hx, hy, 0.12)); H.d.position.set(hx, hy, 0.12); }); });
    });
  }

  // ---------- 5.9 resolution: one 3000 × 2400-pixel image, printed at four pixel densities ----------
  {
    const X = ST.res, k = 0.55, x0 = X - 8.6, y0 = -0.4, RY = y0 - 1.0;
    const pr = asm('printR', root, { title: "Cetakan", sub: `${M.IMG.w.toLocaleString('en-US')} × ${M.IMG.h.toLocaleString('en-US')} piksel, fail yang sama setiap kali` });
    const G = new THREE.Group(); G.position.set(x0, y0, 0); pr.add(G);
    const brd = part(G, box(1, 1, 0.05, 0.002), { pal: 'paper', tone: 'lo', name: "Kertas", pos: [0.5, 0.5, -0.04] }); brd.userData.home = null;
    const pic = picture(G, "Imej", { w: 0.96, h: 0.96, d: 0.02, sunY: M.IMG.w / M.IMG.h }); pic.position.set(0.5, 0.5, 0); pic.traverse(o => { if (o.userData?.home) o.userData.home = null; });
    const px = asm('pxgrid', root, { title: "Piksel", sub: `grid dilukis satu segi empat sama bagi setiap ${M.CELL} × ${M.CELL} piksel` });
    const PG = new THREE.Group(); PG.position.set(x0, y0, 0); px.add(PG);
    const nx = M.IMG.w / M.CELL, ny = M.IMG.h / M.CELL, seg = [];
    for (let i = 0; i <= nx; i++) seg.push(i / nx, 0, 0.05, i / nx, 1, 0.05); for (let j = 0; j <= ny; j++) seg.push(0, j / ny, 0.05, 1, j / ny, 0.05);
    lines(PG, seg, COLOR.lo);
    const rc = part(PG, new THREE.PlaneGeometry(1 / nx, 1 / ny), { pal: 'red', tone: 'hi', name: `${M.CELL} × ${M.CELL} piksel`, pos: [0.5 / nx, 1 - 0.5 / ny, 0.06] }); rc.userData.home = null;
    const rl = asm('ruler2', root, { title: "Pembaris", sub: "inci, pada saiz sebenar cetakan" });
    const ru = rod(rl, { pal: 'dark', r: 0.03, name: "Pembaris" }); setRod(ru, V(x0, RY, 0), V(x0 + 30 * k, RY, 0));
    for (let i = 0; i <= 30; i += 5) { const t = rod(rl, { pal: 'dark', r: 0.025, name: "Tanda inci" }); setRod(t, V(x0 + i * k, RY - 0.25, 0), V(x0 + i * k, RY + 0.25, 0)); }
    let r = M.resAt(0);
    labels.push(...[0, 5, 10, 15, 20, 25, 30].map(i => mark(`${i}`, V(x0 + i * k, RY - 0.65, 0), "tick lft")), mark('inches', V(x0 + 30 * k + 1.2, RY, 0), 'axis'),
      live(() => V(x0 + M.printIn(M.PPI[r.k])[0] * k / 2, y0 + M.printIn(r.ppi)[1] * k + 0.8, 0), () => `${M.PPI[r.k]} ppi: ${M.printIn(M.PPI[r.k]).join(' × ')} in`, "board rgt"));
    ups.push(s => { r = M.resAt(M.U(s, 'res')); const [w, h] = M.printIn(r.ppi); G.scale.set(w * k, h * k, 1); PG.scale.set(w * k, h * k, 1); });
  }

  // ---------- 5.9 layers and a layer mask: the stack pulled apart, the mask's edge moving, the stack closed ----------
  {
    const X = ST.layers, W = 8, H = 6, Y = 4, n = M.STRIPS, sw = W / n;
    const ly = Object.fromEntries(M.LAYERS.map(l => [l.key, asm(l.key, root, { title: l.name, sub: l.text })]));
    const grp = Object.fromEntries(M.LAYERS.map(l => { const g = new THREE.Group(); ly[l.key].add(g); return [l.key, g]; }));
    part(grp.bgL, box(W, H, 0.05, 0.01), { pal: 'base', tone: 'lo', name: "Latar belakang", pos: [X, Y, 0] });
    for (const key of ['photoL', 'typeL']) { const m = part(grp[key], box(W, H, 0.03, 0.01), { pal: 'board', tone: 'faint', name: "Lapisan (lut sinar)", pos: [X, Y, 0], mat: fader('board', 0.14) }); m.renderOrder = 1; }
    const HS = Array.from({ length: n }, (_, i) => 1.4 + 3.2 * (0.5 + 0.5 * Math.sin(i * 0.9 + 0.4)) * (0.6 + 0.4 * Math.cos(i * 0.37)));
    const strips = HS.map((h, i) => part(grp.photoL, box(sw * 0.98, h, 0.08, 0.005), { pal: 'dark', name: "Piksel foto", pos: [X - W / 2 + (i + 0.5) * sw, Y - H / 2 + h / 2, 0.04], mat: fader('dark', 1) }));
    const mk = asm('maskL', root, { title: "Topeng lapisan", sub: "imej skala kelabu yang dipasangkan dengan lapisan foto" });
    const MG = new THREE.Group(); mk.add(MG); const MW = 2.4, MH = 1.8, MX = X + W / 2 + 1.8, MY = Y + H / 2 - MH / 2;
    part(MG, box(MW + 0.12, MH + 0.12, 0.04, 0.005), { pal: 'board', tone: 'lo', name: "Topeng lapisan", pos: [MX, MY, -0.03] });
    const C0 = new THREE.Color(COLOR.ink), C1 = new THREE.Color(COLOR.paper), STRIP = new THREE.PlaneGeometry(MW / n * 1.01, MH);
    const ms = Array.from({ length: n }, (_, i) => { const m = new THREE.Mesh(STRIP, new THREE.MeshBasicMaterial({ color: C1.clone() })); m.position.set(MX - MW / 2 + (i + 0.5) * MW / n, MY, 0.01); m.userData = { noEdge: true, part: "Topeng lapisan: putih mendedahkan, hitam menyembunyikan" }; MG.add(m); return m; });
    [[2.6, 0.5], [1.7, 3.4], [2.0, 5.4]].forEach(([w, x]) => slab(grp.typeL, w, 0.55, 0.12, [X - W / 2 + x + w / 2, Y + H / 2 - 0.8, 0.06], { pal: 'red', name: "Perkataan tajuk" }));
    let sp = 0, e = 1.25;
    const zOf = { typeL: () => 0.08 + 3.4 * sp, photoL: () => 0.04, bgL: () => -3.4 * sp };
    labels.push(...M.LAYERS.map(l => live(() => V(X - W / 2 - 0.4, Y + H / 2 - 0.3, zOf[l.key]()), () => l.name.toLowerCase(), l.key === 'typeL' ? "vec red rgt" : "mark rgt")),
      live(() => V(MX, MY + MH / 2 + 0.45, zOf.photoL()), () => 'mask', 'mark'));
    ups.push(s => {
      const u = M.U(s, 'layers'); sp = M.spreadAt(u); e = M.edgeAt(u);
      for (const key in grp) grp[key].position.z = zOf[key]();
      MG.position.z = zOf.photoL();
      strips.forEach((m, i) => setFade(m, M.maskAt((i + 0.5) / n, e))); ms.forEach((m, i) => m.material.color.copy(C0).lerp(C1, M.maskAt((i + 0.5) / n, e)));
    });
  }

  // ---------- 5.10 printmaking and collage: relief, intaglio and screen printing; cut paper glued down ----------
  {
    const X = ST.print, gap = 8.6, BW = 7, BD = 3, cx = i => X + (i - 1.5) * gap, PY = -2.9;
    const prt = asm('prints', root, { title: "Cetakan", sub: "cetakan timbul dan intaglio dicetak sebagai imej cermin; cetakan skrin tidak" });
    const marks = [], bands = (i, mirror) => M.PATTERN.map(([a, b]) => mirror ? [1 - b, 1 - a] : [a, b]).map(([a, b]) => [cx(i) - BW / 2 + a * BW, cx(i) - BW / 2 + b * BW]);
    [0, 1, 2].forEach(i => { slab(prt, BW, 2.2, 0.08, [cx(i), PY, 0], { pal: 'paper', tone: 'lo', name: "Cetakan" });
      bands(i, M.PROC[i].mirror).forEach(([a, b]) => marks.push({ m: block(prt, 'red', "Dakwat yang dicetak"), a, b })); });
    const paper = (g, i) => { const m = slab(g, BW + 0.4, 0.06, BD + 0.2, [cx(i), 3, 0], { pal: 'paper', tone: 'lo', name: "Helaian kertas" }); m.userData.home = null; return m; };
    // relief: lands left standing above the cut-away block; a roller inks their tops
    const re = asm('relief', root, { title: "Bantuan", sub: "potongan kayu, potongan linoleum: dakwat pada permukaan yang timbul" });
    slab(re, BW, 0.8, BD, [cx(0), 0.4, 0], { pal: 'base', name: "Blok" });
    const lands = bands(0, false); lands.forEach(([a, b]) => slab(re, b - a, 0.5, BD, [(a + b) / 2, 1.05, 0], { pal: 'base', name: "Permukaan timbul" }));
    const reInk = lands.map(() => block(re, 'red', "Dakwat")), roller = part(re, cyl(0.38, BD + 0.4, 32), { pal: 'dark', name: "Penggelek (brayer)", rot: [Math.PI / 2, 0, 0] }); roller.userData.home = null;
    const p0 = paper(re, 0);
    // intaglio: grooves cut into a metal plate hold the ink; the surface is wiped clean
    const ig = asm('intaglio', root, { title: "Intaglio", sub: "ukiran, goresan asid: dakwat dalam garisan yang digores" });
    const grooves = bands(1, false); let xg = cx(1) - BW / 2;
    for (const [a, b] of [...grooves, [cx(1) + BW / 2, cx(1) + BW / 2]]) { if (a > xg) slab(ig, a - xg, 0.7, BD, [(xg + a) / 2, 0.35, 0], { pal: 'dark', name: "Plat" }); if (b > a) slab(ig, b - a, 0.35, BD, [(a + b) / 2, 0.175, 0], { pal: 'dark', name: "Plat, di bawah satu alur" }); xg = b; }
    const igInk = grooves.map(() => block(ig, 'red', "Dakwat dalam alur")), wiper = slab(ig, 0.6, 0.5, BD + 0.3, [cx(1), 1, 0], { pal: 'base', name: "Kain pengelap" }); wiper.userData.home = null;
    const p1 = paper(ig, 1);
    // screen: a stencil on a mesh; the squeegee pushes ink through the open areas onto the paper beneath
    const sc = asm('screen', root, { title: "Cetakan skrin", sub: "dakwat ditolak melalui jaringan terbuka; stensil menghalang selebihnya" });
    slab(sc, BW + 0.4, 0.06, BD + 0.2, [cx(2), 0.03, 0], { pal: 'paper', tone: 'lo', name: "Helaian kertas" });
    const SF = new THREE.Group(); sc.add(SF);
    [-1, 1].forEach(sg => slab(SF, 0.3, 0.5, BD + 0.4, [cx(2) + sg * (BW / 2 + 0.15), 1.05, 0], { pal: 'dark', name: "Bingkai" }));
    slab(SF, BW, 0.04, BD, [cx(2), 0.9, 0], { pal: 'board', tone: 'faint', name: "Jaringan", opacity: 0.4 });
    const open = bands(2, false); let xs = cx(2) - BW / 2;
    for (const [a, b] of [...open, [cx(2) + BW / 2, cx(2) + BW / 2]]) { if (a > xs) slab(SF, a - xs, 0.12, BD, [(xs + a) / 2, 0.98, 0], { pal: 'blue', name: "Stensil" }); xs = b; }
    const sqg = slab(SF, 0.18, 1.0, BD - 0.2, [cx(2), 1.5, 0], { pal: 'ink', name: "Pengelap getah" }); sqg.userData.home = null;
    const pool = block(SF, 'red', "Dakwat"), scInk = open.map(() => block(sc, 'red', "Dakwat pada kertas"));
    // collage: cut and torn papers dropped onto a ground and glued, one translucent
    const co = asm('collage', root, { title: "Kolaj", sub: "bahan yang dipotong dan dikoyak dilekatkan pada latar" });
    slab(co, BW, 0.1, BD + 1, [cx(3), 0.05, 0], { pal: 'board', tone: 'lo', name: "Tanah" });
    const PIECES = [[-1.6, 0.4, 3.2, 2.2, 0.15, 'paper'], [1.4, -0.5, 2.8, 1.8, -0.25, 'dark'], [-0.2, -0.2, 2.2, 1.4, 0.4, 'red'], [1.8, 0.7, 1.8, 1.2, 0.1, 'base'], [0.3, 0.5, 2.6, 1.0, -0.12, 'blue']];
    const pieces = PIECES.map(([x, z, w, d, a, pal], i) => { const m = part(co, box(w, 0.05, d, 0.01), { pal, tone: 'mid', name: pal === 'blue' ? "Kertas tisu (lut sinar)" : "Kertas dipotong", mat: pal === 'blue' ? shadeMat('blue', { opacity: 0.55 }) : undefined }); m.rotation.y = a; m.userData.home = null; m.base = [cx(3) + x, 0.13 + 0.055 * i, z]; return m; });
    let u = 0;
    labels.push(...M.PROC.map((p, i) => mark(p.name, V(cx(i), 3.9, 0), "board rgt")), mark("permukaan timbul", V(cx(0) - BW / 2 - 0.2, 1.05, 0), 'tick'), mark('groove', V(cx(1) - BW / 2 - 0.2, 0.35, 0), 'tick'),
      mark('stencil', V(cx(2) - BW / 2 - 0.4, 0.98, 0), 'tick'), mark("cetakan: imej cermin", V(cx(0), PY - 1.6, 0), 'mark'), mark("cetakan: imej cermin", V(cx(1), PY - 1.6, 0), 'mark'), mark("cetakan: tidak terbalik", V(cx(2), PY - 1.6, 0), 'mark'),
      live(() => V(X, 6.2, 0), () => M.printStep(u), "board rgt"));
    ups.push(s => {
      u = M.U(s, 'print'); const p = M.printU(u), gone = 1 - p.out, rx = lerp(cx(0) - BW / 2 - 0.6, cx(0) + BW / 2 + 0.6, p.ink);
      roller.visible = p.ink > 0.001 && p.ink < 0.999; roller.position.set(rx, 1.3 + 0.38, 0);
      lands.forEach(([a, b], i) => { const f = smooth(a - 0.4, b, rx) * gone; place(reInk[i], a, b, 1.3, 1.3 + 0.06 * f, -BD / 2, BD / 2); reInk[i].visible = f > 0.01; });
      const wx = lerp(cx(1) - BW / 2 - 0.6, cx(1) + BW / 2 + 0.6, p.ink); wiper.visible = roller.visible; wiper.position.set(wx, 0.95, 0);
      grooves.forEach(([a, b], i) => { const f = smooth(a - 0.3, b, wx) * gone; place(igInk[i], a, b, 0.35, 0.35 + 0.33 * f, -BD / 2 + 0.02, BD / 2 - 0.02); igInk[i].visible = f > 0.01; });
      const py = y => lerp(3.2, y, p.down); p0.position.y = py(1.33); p1.position.y = py(0.73); p0.visible = p1.visible = p.down > 0.01;
      const qx = lerp(cx(2) - BW / 2 + 0.3, cx(2) + BW / 2 - 0.3, p.ink); sqg.position.x = qx; sqg.visible = roller.visible; place(pool, qx + 0.12, qx + 0.5, 1.04, 1.28, -BD / 2 + 0.3, BD / 2 - 0.3); pool.visible = roller.visible;
      SF.position.y = 2.2 * p.down; open.forEach(([a, b], i) => { const f = smooth(a - 0.3, b, qx) * gone; place(scInk[i], a, b, 0.06, 0.06 + 0.04 * f, -BD / 2, BD / 2); scInk[i].visible = f > 0.01; });
      for (const mk of marks) { place(mk.m, mk.a, mk.b, PY - 0.8 * p.show * gone, PY + 0.8 * p.show * gone, 0.04, 0.08); }
      pieces.forEach((m, i) => { const f = smooth(0.04 + 0.1 * i, 0.14 + 0.1 * i, u) * gone; m.visible = f > 0.01; m.position.set(m.base[0], m.base[1] + 3 * (1 - f), m.base[2]); });
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
