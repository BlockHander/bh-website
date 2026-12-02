// The figure: one scene per element, spread along +x, the camera flying between them page by page.
// Every scene is a textbook diagram on a picture plane (a paper board): points and marks are small paper discs, lines are
// tubes, shapes and planes are thin paper cut-outs, values are paper tinted from white to ink. Colour code: red is the
// element the page is about (the moving point, the line being drawn, the positive shape, the front plane, the light, the
// current frame); blue the second thing (the negative shape, the plane behind, the middle layer). Values are greys.
// Every moving thing runs on its scene's loop (model.js RUN), so nothing jumps when it wraps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, liveTube, PALETTE, TONE, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, rod, setRod, putAt } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { intro: 0, vocab: 40, point: 80, lines: 120, weight: 160, shape: 200, posneg: 240, layers: 280, form: 320, value: 360, key: 400, texture: 440, space: 480, trans: 520, time: 560 };

const TAU = 2 * Math.PI, { smooth } = M;
let seed = 1963;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), C3 = new THREE.Color(), T1 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp = (a, b, t) => a + (b - a) * t;
const R90 = [Math.PI / 2, 0, 0];

// paper tinted to a value (0 white … 1 ink): its own clone of the paper material, so tinting one tints nothing else
const setGrey = (m, v) => ['uTop', 'uLight', 'uDark'].forEach((k, i) => m.uniforms[k].value.set(PALETTE.paper[i]).lerp(C3.set(PALETTE.ink[i]), v));
const grey = (v, fade = false) => { const m = shadeMat('paper', { opacity: fade ? 0.999 : 1 }).clone(); if (fade) m.transparent = true; setGrey(m, v); return m; };
const step = s => grey(M.valueOf(s));
// a material that fades: its own clone
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, mat } = {}) => part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex, mat });
const board = (parent, w, h, x, y, z = -0.12) => slab(parent, w, h, 0.16, [x, y, z], { pal: 'board', tone: 'faint', name: "Satah gambar" });
// a flat disc facing the viewer
const disc = (parent, r, pos, o = {}) => part(parent, cyl(r, 0.04, 64), { rot: R90, pos, ...o });
const DOT = new THREE.CylinderGeometry(1, 1, 0.03, 14).rotateX(Math.PI / 2);
// a flat cut-out from a 2-D outline (and holes), given a little depth
const cutout = (outer, depth = 0.06, holes = []) => {
  const sh = new THREE.Shape(outer.map(p => new THREE.Vector2(p[0], p[1])));
  for (const h of holes) sh.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(p[0], p[1]))));
  return new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 4 });
};
const polar = (fn, r, n = 96, cx = 0, cy = 0) => Array.from({ length: n }, (_, i) => { const t = TAU * i / n; return [cx + r * fn(t) * Math.cos(t), cy + r * fn(t) * Math.sin(t)]; });
// a tube through fixed points
const tube = (parent, pts, r, o = {}) => part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.max(8, pts.length * 2), r, 8, false), { pal: 'ink', tone: 'hi', ...o });
// a line drawn along fixed points (n + 1 of them), shown up to a fraction: upto(f)
function drawn(parent, pts, r, o = {}) {
  const n = pts.length - 1, m = part(parent, liveTube(n, r, 8), { pal: 'ink', tone: 'hi', ...o });
  const buf = pts.map(p => p.clone());
  m.upto = f => {
    m.visible = f > 0.004; if (!m.visible) return;
    const x = f * n, k = Math.floor(x); T1.copy(pts[Math.min(k, n)]).lerp(pts[Math.min(k + 1, n)], x - k);
    for (let i = 0; i <= n; i++) buf[i].copy(i <= k ? pts[i] : T1);
    // a degenerate tail would have no direction: nudge it along
    for (let i = k + 1; i <= n; i++) buf[i].x += 1e-4 * (i - k);
    m.geometry.update(buf);
  };
  m.upto(1);
  return m;
}
// many copies of one small solid: put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'ink', tone = 'lo', name, mat } = {}) {
  const m = new THREE.InstancedMesh(geo, mat || shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, sy = s) => { if (k >= n || s < 1e-3) return; P3.set(x, y, z); S3.set(s, sy, 1); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); };
  return m;
}
// a sphere drawn on a flat surface: value bands offset toward the light, and a cast shadow (six flat discs)
function modeled(parent, cx, cy, r, tones, name = "Sfera yang dimodelkan") {
  const k = r / 2, mats = {}, ms = {};
  const BANDS = [['cast shadow', 2, 0.01], ['reflected light', 2, 0.03], ['core shadow', 1.84, 0.05], ['halftone', 1.62, 0.07], ['light', 1.12, 0.09], ['highlight', 0.3, 0.11]];
  const OFF = { 'reflected light': 0, 'core shadow': 0.13, halftone: 0.33, light: 0.72, highlight: 1.18 };
  for (const [p, rr, z] of BANDS) { mats[p] = step(tones[p]); ms[p] = disc(parent, rr * k, [cx, cy, z], { mat: mats[p], tone: p === 'reflected light' || p === 'cast shadow' ? 'mid' : 'faint', name: `${name}: ${p}` }); ms[p].userData.home = null; }
  ms['cast shadow'].scale.set(1.25, 1, 0.3);
  return {
    mats,
    set(theta, tones) {
      const dx = Math.cos(theta * Math.PI / 180), dy = Math.sin(theta * Math.PI / 180);
      for (const p in OFF) ms[p].position.set(cx + OFF[p] * k * dx, cy + OFF[p] * k * dy, ms[p].position.z);
      ms['cast shadow'].position.set(cx - 1.5 * k * dx, cy - 1.95 * k, 0.01);
      if (tones) for (const p in tones) if (mats[p]) setGrey(mats[p], M.valueOf(tones[p]));
    },
  };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: a point moves into a line, the line closes into a shape, the shape takes a value ----------
  {
    const X = ST.intro, Y = 3.4;
    board(root, 14, 9, X, Y);
    const K = [[-2.8, -1.4], [-0.6, 2.5], [2.9, 1.6], [2.4, -1.9], [-0.4, -2.3]];
    const crv = new THREE.CatmullRomCurve3(K.map(([x, y]) => V(X + x, Y + y, 0.12)), true, 'centripetal');
    const P = crv.getSpacedPoints(160);
    const pt = asm('point0', root, { title: "Satu titik", sub: "satu kedudukan pada satah gambar" });
    const pm = fader('red'), dotm = disc(pt, 0.24, [P[0].x, P[0].y, 0.2], { mat: pm, tone: 'hi', name: "Titik" }); dotm.userData.home = null;
    const ln = asm('line0', root, { title: "Satu garisan", sub: "laluan titik yang bergerak" });
    const lm = fader('red'), line = drawn(ln, P, 0.07, { mat: lm, name: "Garis" });
    const sh = asm('shape0', root, { title: "Satu rupa", sub: "kawasan rata yang dibatasi oleh garisan tertutup" });
    const fm = grey(0, true), fill = part(sh, cutout(P.slice(0, -1).map(p => [p.x - X, p.y - Y]), 0.05), { mat: fm, tone: 'lo', name: "Rupa", pos: [X, Y, 0] });
    let u = 0;
    labels.push(live(() => V(X - 6.4, Y + 3.9, 0), () => M.introStage(u), 'board'),
      live(() => u < M.INTRO.shape[0] ? T1.copy(dotm.position).add(V(0, 0.65, 0)).clone() : null, () => u < M.INTRO.line[0] ? 'point' : 'line', "vec red"),
      live(() => u >= M.INTRO.shape[0] && u < M.INTRO.out[0] ? V(X + 0.4, Y, 0.3) : null, () => u < M.INTRO.value[0] ? 'shape' : `nilai tona: langkah ${M.INTRO.valueStep}`, 'mark'));
    ups.push(s => {
      u = M.U(s, 'intro');
      const o = 1 - smooth(...M.INTRO.out, u), a = smooth(0, 0.04, u) * o, f = smooth(...M.INTRO.line, u);
      pm.uniforms.uOpacity.value = a; lm.uniforms.uOpacity.value = o;
      const c = crv.getPointAt(Math.min(f, 0.9999)); dotm.position.set(c.x, c.y, 0.2);
      line.upto(f);
      fm.uniforms.uOpacity.value = smooth(...M.INTRO.shape, u) * o; fill.visible = fm.uniforms.uOpacity.value > 0.01;
      setGrey(fm, M.valueOf(M.INTRO.valueStep) * smooth(...M.INTRO.value, u));
    });
  }

  // ---------- 1.1 the vocabulary: the elements and principles readers look for, and the rubric's four levels ----------
  {
    const X = ST.vocab, TOP = 7.6, cw = 2.7, rh = 1.25, x0 = X - 5.4;
    const at = (i, block) => { const r = Math.floor(i / 5) + block * 3, c = i % 5; return [x0 + c * cw, TOP - r * rh - block * 0.7]; };
    const el = asm('elements', root, { title: "Unsur", sub: "bahagian yang membentuk karya 2-D (CED 2.D.1)" });
    M.ELEMENTS.forEach((e, i) => { const [x, y] = at(i, 0); slab(el, 2.5, 1.05, 0.2, [x, y, 0], { name: e.name }); });
    const pr = asm('principles', root, { title: "Prinsip", sub: "bagaimana unsur-unsur disusun (Bab 2)" });
    M.PRINCIPLES.forEach((p, i) => { const [x, y] = at(i, 1); slab(pr, 2.5, 1.05, 0.2, [x, y, 0], { pal: 'base', tone: 'lo', name: p }); });
    const nw = asm('now', root, { title: "Unsur bernama", sub: "satu pada satu masa, beserta maksudnya" });
    const red = slab(nw, 2.8, 1.33, 0.12, [x0, TOP, -0.1], { pal: 'red', tone: 'hi', name: "Unsur bernama" }); red.userData.home = null;
    const lv = asm('levels', root, { title: "Tahap kemahiran", sub: "perkataan yang digunakan dalam rubrik untuk bukti visual kemahiran 2-D" });
    const LX = X + 9.4, LY = 1.0;
    M.LEVELS.forEach((l, i) => slab(lv, 1.5, 1 + 0.9 * i, 0.6, [LX + i * 1.6, LY + (1 + 0.9 * i) / 2, 0], { pal: i === 3 ? 'blue' : 'paper', name: `${l.name}: ${l.means}` }));
    let k = 0;
    labels.push(...M.ELEMENTS.map((e, i) => mark(e.name, () => { const [x, y] = at(i, 0); return V(x, y, 0.3); })),
      ...M.PRINCIPLES.map((p, i) => mark(p, () => { const [x, y] = at(i, 1); return V(x, y, 0.3); })),
      mark('elements', () => V(x0 - 1.5, TOP - rh, 0), 'tick'), mark('principles', () => V(x0 - 1.5, TOP - 4 * rh - 0.7, 0), 'tick'),
      live(() => V(x0 - 1.25, TOP + 1.2, 0), () => `${M.ELEMENTS[k].name}: ${M.ELEMENTS[k].is}`, 'board'),
      ...M.LEVELS.map((l, i) => mark(l.name, () => V(LX + i * 1.6, LY + 1 + 0.9 * i + 0.45, 0.3), 'mark')),
      mark("tahap kemahiran", () => V(LX - 0.75, LY + 4.9, 0), 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'vocab', M.ELEMENTS.length); k = c.k;
      const [x, y] = at(k, 0), pop = smooth(0, 0.15, c.u) * (1 - smooth(0.85, 1, c.u));
      red.position.set(x, y, -0.1); red.scale.set(lerp(0.85, 1, pop), lerp(0.75, 1, pop), 1);
    });
  }

  // ---------- 1.2 point: a lone point, points in a row, points massed ----------
  {
    const X = ST.point, Y = 3, xs = [X - 5.4, X, X + 5.4];
    xs.forEach(x => board(root, 4.8, 4.8, x, Y));
    const ln = asm('lone', root, { title: "Satu titik tunggal", sub: "satu kedudukan: tempat ia terletak mewujudkan ketegangan dengan tepi" });
    const p = disc(ln, 0.2, [xs[0], Y, 0.06], { pal: 'red', tone: 'hi', name: "Titik" }); p.userData.home = null;
    const rw = asm('row', root, { title: "Titik dalam satu baris", sub: "titik berjarak sama: mata membaca garisan tersirat" });
    const rowP = Array.from({ length: M.ROW_N }, (_, i) => { const t = i / (M.ROW_N - 1); return disc(rw, 0.13, [xs[1] - 1.8 + 3.6 * t, Y - 0.6 + 1.5 * Math.sin(Math.PI * t * 1.1 - 0.2), 0.06], { pal: 'ink', tone: 'hi', name: "Titik" }); });
    const st = asm('stipple', root, { title: "Titik yang dirapatkan", sub: "stipling: semakin rapat titik, semakin gelap tona" });
    const sw = swarm(st, DOT, M.STIP.n, { name: "Titik stipling" }), pts = [];
    while (pts.length < M.STIP.n) { const x = -2.1 + 4.2 * rand(), y = -2.1 + 4.2 * rand(); if (rand() < 0.04 + 0.96 * ((x + 2.1) / 4.2) ** 1.6) pts.push([xs[2] + x, Y + y]); }
    let n = 0, r = 0;
    labels.push(mark("satu titik: satu kedudukan", () => V(xs[0], Y - 2.9, 0)), mark("titik dalam satu baris: garisan tersirat", () => V(xs[1], Y - 2.9, 0)), mark("titik yang dirapatkan: satu tona", () => V(xs[2], Y - 2.9, 0)),
      live(() => V(xs[2] - 2.4, Y + 2.9, 0), () => `${n} daripada ${M.STIP.n} titik`, 'board'), live(() => V(xs[1] - 2.4, Y + 2.9, 0), () => `${r} daripada ${M.ROW_N} titik`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'point'), [px, py] = M.pointAt(u); p.position.set(xs[0] + px, Y + py, 0.06);
      r = M.rowShown(u); rowP.forEach((m, i) => { m.visible = i < r; });
      n = M.stipShown(u); sw.begin(); for (let i = 0; i < n; i++) sw.put(pts[i][0], pts[i][1], 0.03, 0.055); sw.end();
    });
  }

  // ---------- 1.3 kinds of line: actual, implied, contour, gesture, drawn one at a time ----------
  {
    const X = ST.lines, Y = 3, xs = [-7.05, -2.35, 2.35, 7.05].map(d => X + d), z = 0.1;
    xs.forEach(x => board(root, 4.4, 4.4, x, Y));
    const N = 120, path = (cx, fn) => Array.from({ length: N + 1 }, (_, i) => { const [x, y] = fn(i / N); return V(cx + x, Y + y, z); });
    const P = [
      path(xs[0], t => [lerp(-1.7, 1.7, t), -1.2 * Math.cos(Math.PI * t)]),
      path(xs[1], t => [lerp(-1.7, 1.7, t), 0.9 * Math.sin(TAU * t)]),
      path(xs[2], t => { const a = TAU * t; return [1.5 * M.blob(a) * Math.cos(a), 1.5 * M.blob(a) * Math.sin(a)]; }),
      path(xs[3], t => [1.3 * Math.sin(TAU * t) + 0.35 * Math.sin(TAU * 7 * t), 3.0 * (t - 0.5) + 0.35 * Math.cos(TAU * 7 * t)]),
    ];
    const A = M.LINES.map(l => asm(l.key, root, { title: l.name[0].toUpperCase() + l.name.slice(1), sub: l.is }));
    const L = [drawn(A[0], P[0], 0.06, { name: "Garisan sebenar" }), null, drawn(A[2], P[2], 0.05, { name: "Garisan kontur" }), drawn(A[3], P[3], 0.04, { name: "Garisan gestur" })];
    const dashes = Array.from({ length: 9 }, (_, k) => tube(A[1], P[1].slice(Math.round(N * k / 9), Math.round(N * (k / 9 + 0.05)) + 1), 0.06, { name: "Sengkang" }));
    const gm = fader('dark', 0), ghost = drawn(A[1], P[1], 0.025, { mat: gm, tone: 'lo', name: "Garisan yang dilengkapkan oleh mata" });
    const pen = disc(root, 0.16, [0, 0, 0.2], { pal: 'red', tone: 'hi', name: "Pena" }); pen.userData.home = null;
    let k = 0;
    labels.push(...M.LINES.map((l, i) => mark(l.name, () => V(xs[i], Y - 2.75, 0))), live(() => V(xs[0] - 2.2, Y + 3.0, 0), () => `${M.LINES[k].name}: ${M.LINES[k].is}`, 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'lines', 4), f = smooth(0.05, 0.7, c.u); k = c.k;
      L.forEach((m, i) => m && m.upto(i === k ? f : 1));
      dashes.forEach((m, j) => { m.visible = k !== 1 || j / 9 < f; });
      gm.uniforms.uOpacity.value = k === 1 ? 0.5 * smooth(0.72, 0.82, c.u) * (1 - smooth(0.9, 1, c.u)) : 0; ghost.visible = gm.uniforms.uOpacity.value > 0.01;
      const x = f * N, i = Math.min(Math.floor(x), N - 1); pen.position.lerpVectors(P[k][i], P[k][i + 1], x - i).setZ(0.2);
      pen.visible = c.u < 0.75;
    });
  }

  // ---------- 1.3 line weight from pressure; line quality; direction ----------
  {
    const X = ST.weight, YS = 6.4, x0 = X - 6, LEN = 12, NW = 260;
    board(root, 13.6, 2.2, X, YS);
    const sk = asm('stroke', root, { title: "Satu sapuan dengan ketebalan yang berubah", sub: "semakin kuat ditekan, semakin tebal dan gelap garisan" });
    const sw = swarm(sk, DOT, NW, { name: "Sapuan", tone: 'hi' });
    const pen = rod(sk, { pal: 'dark', r: 0.07, name: "Pena" }), tip = disc(sk, 0.1, [0, 0, 0.3], { pal: 'red', tone: 'hi', name: "Hujung pen" }); tip.userData.home = null;
    const B = graphBoard(root, { at: [x0, 2.4, 0], x: [0, 1], y: [0, 1], unit: [LEN, 2.4], grid: [0.1, 0.25], axes: true });
    const pr = asm('pressure', root, { title: "Tekanan sepanjang sapuan", sub: "nombor rajah itu sendiri: ringan di hujung, penuh di tengah" });
    const cv = liveCurve(B, pr, { pal: 'red', r: 0.04, name: "Tekanan" }), hd = dot(pr, { r: 0.12, pal: 'red', name: "Sekarang" }); hd.userData.home = null;
    // quality: three lines, bottom left
    const qu = asm('quality', root, { title: "Kualiti garisan", sub: "sifat sesuatu garisan: licin, bergerigi, terputus" });
    const QY = [0.6, -0.5, -1.6], qx = t => X - 6 + 5 * t;
    tube(qu, Array.from({ length: 41 }, (_, i) => V(qx(i / 40), QY[0] + 0.25 * Math.sin(TAU * i / 40), 0.05)), 0.05, { name: "Garisan licin" });
    tube(qu, Array.from({ length: 13 }, (_, i) => V(qx(i / 12), QY[1] + (i % 2 ? 0.3 : -0.3), 0.05)), 0.05, { name: "Garisan bergerigi" });
    for (let j = 0; j < 7; j++) tube(qu, [V(qx(j / 7), QY[2], 0.05), V(qx(j / 7 + 0.09), QY[2] + 0.01, 0.05)], 0.05, { name: "Garisan terputus" });
    // direction: a line turning half a turn
    const dr = asm('dir', root, { title: "Arah", sub: "mendatar berehat, menegak berdiri, pepenjuru bergerak" });
    const DX = X + 3.6, DY = -0.5, dl = rod(dr, { pal: 'red', r: 0.07, name: "Garisan arah" });
    disc(dr, 0.1, [DX, DY, 0.05], { pal: 'ink', name: "Pangsi" });
    let pn = 0, ang = 0;
    labels.push(mark('light', () => B.P(0, 0.15).add(V(-0.5, 0, 0)), 'tick'), mark('full', () => B.P(0, 1).add(V(-0.5, 0, 0)), 'tick'), mark('pressure', () => B.P(0, 1).add(V(0.2, 0.5, 0)), 'board'),
      ...M.QUALITY.map((q, i) => mark(q, () => V(X - 6.3, QY[i], 0), 'tick')),
      live(() => V(DX - 1.8, DY + 2.2, 0), () => `${M.dirOf(ang)}: ${M.DIR[M.dirOf(ang)]}`, 'board'),
      live(() => V(x0, YS + 1.5, 0), () => `separuh lebar ${(M.weightAt(pn)).toFixed(2)} pada tekanan ${Math.round(100 * M.pressure(pn))}%`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'weight'), o = 1 - smooth(0.9, 1, u); pn = M.penAt(u);
      sw.begin(); for (let i = 0; i < NW; i++) { const t = i / (NW - 1); if (t <= pn) sw.put(x0 + LEN * t, YS, 0.05, M.weightAt(t) * o); } sw.end();
      const hx = x0 + LEN * pn; tip.position.set(hx, YS, 0.12); setRod(pen, V(hx, YS, 0.12), V(hx + 0.7, YS + 1.5, 1.2));
      cv.visible = pn > 0.01 && o > 0.5; if (cv.visible) cv.set(M.pressure, 0, pn); putAt(B, hd, pn, M.pressure(pn), 0.08);
      ang = M.angleAt(u); const a = ang * Math.PI / 180; setRod(dl, V(DX - 1.7 * Math.cos(a), DY - 1.7 * Math.sin(a), 0.08), V(DX + 1.7 * Math.cos(a), DY + 1.7 * Math.sin(a), 0.08));
    });
  }

  // ---------- 1.4 shape: geometric ↔ organic ----------
  {
    const X = ST.shape, Y = 3.2, CX = X - 3.4, R = 2.3, N = 128;
    board(root, 16, 8, X, Y);
    const mo = asm('morph', root, { title: "Satu rupa, geometri ke organik", sub: "segi empat sama menjadi garis luar yang bebas dan tidak sekata, dan kembali semula" });
    const pos = new Float32Array((N + 1) * 3), nor = new Float32Array((N + 1) * 3), idx = [];
    for (let i = 0; i <= N; i++) nor[3 * i + 2] = 1;
    for (let i = 1; i <= N; i++) idx.push(0, i, i === N ? 1 : i + 1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setIndex(idx);
    const fan = part(mo, g, { pal: 'red', tone: 'hi', name: "Rupa" }); fan.userData.home = null; fan.frustumCulled = false;
    const opts = Array.from({ length: N + 1 }, () => V());
    const edge = part(mo, liveTube(N, 0.05, 8), { pal: 'ink', tone: 'hi', name: "Pinggir" }); edge.userData.home = null; edge.frustumCulled = false;
    const ge = asm('geo', root, { title: "Rupa geometri", sub: "sekata, boleh diukur: bulatan, segi tiga, segi empat sama" });
    const og = asm('org', root, { title: "Rupa organik", sub: "tidak sekata dan bebas, seperti benda hidup" });
    const r0 = 0.8;
    [[t => 1], t => 0.5 / Math.cos(((t + Math.PI / 6) % (TAU / 3)) - Math.PI / 3), M.square].forEach((fn, i) => part(ge, cutout(polar(Array.isArray(fn) ? fn[0] : fn, r0 * (i === 2 ? 0.8 : 1)), 0.2), { pal: 'base', tone: 'hi', name: ["Bulatan", "Segi tiga", "Segi empat sama"][i], pos: [X + 2.4 + 2.1 * i, Y + 1.6, 0] }));
    [t => 1 + 0.25 * Math.sin(2 * t + 1) + 0.12 * Math.sin(5 * t), t => 1 + 0.3 * Math.sin(3 * t) * Math.cos(t), t => 0.8 + 0.35 * Math.cos(t) ** 2 + 0.1 * Math.sin(4 * t + 2)].forEach((fn, i) => part(og, cutout(polar(fn, r0), 0.2), { pal: 'base', tone: 'hi', name: "Rupa organik", pos: [X + 2.4 + 2.1 * i, Y - 1.6, 0] }));
    let m = 0;
    labels.push(mark('geometric', () => V(X + 4.5, Y + 3.0, 0)), mark('organic', () => V(X + 4.5, Y - 0.2, 0)),
      live(() => V(CX - 3.2, Y + 3.4, 0), () => m < 0.2 ? "geometri: segi empat sama" : m > 0.8 ? "organik: garis luar bebas" : "melonggar: di antara kedua-duanya", 'board'));
    ups.push(s => {
      m = M.organicAt(M.U(s, 'shape'));
      pos[0] = CX; pos[1] = Y; pos[2] = 0.06;
      for (let i = 0; i < N; i++) { const t = TAU * i / N, r = R * M.outline(t, m); pos[3 * (i + 1)] = CX + r * Math.cos(t); pos[3 * (i + 1) + 1] = Y + r * Math.sin(t); pos[3 * (i + 1) + 2] = 0.06; opts[i].set(pos[3 * (i + 1)], pos[3 * (i + 1) + 1], 0.09); }
      opts[N].copy(opts[0]);
      g.attributes.position.needsUpdate = true; g.computeBoundingSphere(); edge.geometry.update(opts);
    });
  }

  // ---------- 1.4 positive and negative shape: the positive shape lifts out of its format ----------
  {
    const X = ST.posneg, Y = 3.2, { w, h } = M.FORMAT;
    const fm = asm('format', root, { title: "Format", sub: "tepi karya: segala-galanya di dalamnya sama ada rupa atau ruang di sekelilingnya" });
    board(fm, w + 2, h + 2, X, Y, -0.6);
    const outline = polar(t => 1 + 0.22 * Math.sin(3 * t + 0.6) + 0.1 * Math.cos(5 * t) - 0.12 * Math.cos(2 * t), 1.9, 96, -0.6, 0.1);
    const ng = asm('negative', root, { title: "Rupa negatif", sub: "kawasan di sekeliling rupa positif, di dalam format" });
    part(ng, cutout([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], 0.2, [outline]), { pal: 'blue', name: "Rupa negatif", pos: [X, Y, 0] });
    const ps = asm('positive', root, { title: "Rupa positif", sub: "figura: rupa yang diambil oleh mata sebagai objek" });
    const pm = part(ps, cutout(outline, 0.2), { pal: 'red', tone: 'hi', name: "Rupa positif", pos: [X, Y, 0] }); pm.userData.home = null;
    let l = 0;
    labels.push(live(() => V(pm.position.x - 0.6, pm.position.y + 0.1, pm.position.z + 0.4), () => "rupa positif", 'vec'),
      mark("rupa negatif", () => V(X + 2.6, Y - 2.2, 0.4), "vec blue"), mark('format', () => V(X - w / 2 - 0.2, Y + h / 2 + 0.5, 0), 'board'),
      live(() => V(X - w / 2 - 0.2, Y - h / 2 - 0.6, 0), () => l > 0.5 ? "diangkat keluar: rupa negatif mempunyai rupa tersendiri" : "di tempatnya: dua rupa berkongsi satu tepi", 'board'));
    ups.push(s => { l = M.liftAt(M.U(s, 'posneg')); pm.position.set(X + 6.6 * l, Y + 0.4 * l, 2.2 * l); });
  }

  // ---------- 1.5 plane and layer: three planes pulled apart, then pressed flat ----------
  {
    const X = ST.layers, Y = 3.2;
    const bk = asm('back', root, { title: "Satah belakang", sub: "latar yang menjadi tapak setiap lapisan lain" });
    slab(bk, 8, 6, 0.12, [X, Y, 0], { pal: 'base', name: "Satah belakang" });
    const md = asm('middle', root, { title: "Satah tengah", sub: "jalur yang dipotong berlubang: bahagian belakang kelihatan melalui lubang itu" });
    const hole = polar(() => 1, 0.9, 48, -1.2, 0);
    const mb = part(md, cutout([[-4, -1.3], [4, -1.3], [4, 1.3], [-4, 1.3]], 0.12, [hole]), { pal: 'blue', name: "Satah tengah", pos: [X, Y, 0.2] }); mb.userData.home = null;
    const fr = asm('front', root, { title: "Satah hadapan", sub: "paling dekat dengan penonton: ia menutup apa yang ada di bawahnya" });
    const fp = part(fr, cutout(polar(() => 1, 1.1, 64), 0.12), { pal: 'red', tone: 'hi', name: "Satah hadapan", pos: [X + 1.8, Y + 1.2, 0.4] }); fp.userData.home = null;
    let sp = 0;
    labels.push(mark("satah belakang", () => V(X - 3.2, Y + 2.6, 0.2)), live(() => V(X + 3.2, Y - 0.9, mb.position.z + 0.2), () => "satah tengah", "vec blue"), live(() => V(X + 1.8, Y + 2.7, fp.position.z + 0.2), () => "satah hadapan", "vec red"),
      live(() => V(X - 4, Y - 3.7, 0), () => sp > 0.5 ? "ditarik terpisah: tiga satah, satu di atas yang lain" : "ditekan rata: satu satah gambar", 'board'));
    ups.push(s => { sp = M.spreadAt(M.U(s, 'layers')); mb.position.z = 0.15 + 2.6 * sp; fp.position.z = 0.3 + 5.2 * sp; });
  }

  // ---------- 1.6 form: a flat circle, and the same circle modeled into a sphere by value ----------
  {
    const X = ST.form, Y = 3.2, SX = X + 0.6;
    board(root, 15, 8.4, X, Y);
    const fl = asm('flat', root, { title: "Satu rupa", sub: "satu bulatan: rata, satu nilai tona, tiada isi padu" });
    disc(fl, 2, [X - 4.8, Y, 0.05], { pal: 'base', tone: 'hi', name: "Bulatan" });
    const sp = asm('sphere', root, { title: "Satu bentuk tersirat", sub: "bulatan yang sama, dimodelkan dengan nilai tona: ia kelihatan sebagai sfera, walaupun rata" });
    const S = modeled(sp, SX, Y + 0.2, 2, M.SPHERE);
    const lt = asm('light', root, { title: "Cahaya", sub: "dari mana ia datang menentukan di mana setiap nilai tona jatuh" });
    const ar = arrow(lt, 'red', { r: 0.07, head: 0.4, headR: 0.2, name: "Cahaya" });
    const lg = asm('legend', root, { title: "Nilai tona yang digunakan", sub: "enam tona, cerah ke gelap, daripada skala nilai tona" });
    M.PARTS.forEach((p, i) => slab(lg, 0.42, 0.42, 0.1, [X + 4.3, Y + 2.2 - 0.85 * i, 0.05], { mat: step(M.SPHERE[p]), name: `${p}: langkah ${M.SPHERE[p]}` }));
    let th = 90;
    labels.push(mark("satu rupa", () => V(X - 4.8, Y - 2.6, 0)), mark("satu bentuk", () => V(SX, Y - 2.6, 0)),
      ...M.PARTS.map((p, i) => mark(`${p} · ${M.SPHERE[p]}`, () => V(X + 4.65, Y + 2.2 - 0.85 * i, 0), 'board')),
      live(() => { const a = th * Math.PI / 180; return V(SX + 4.1 * Math.cos(a), Y + 0.2 + 4.1 * Math.sin(a) - 0.1, 0.3); }, () => 'light', "vec red"));
    ups.push(s => {
      th = M.lightAt(M.U(s, 'form')); S.set(th);
      const a = th * Math.PI / 180, d = V(Math.cos(a), Math.sin(a), 0);
      setArrow(ar, V(SX, Y + 0.2, 0.3).addScaledVector(d, 3.7), d.clone().multiplyScalar(-1.2));
    });
  }

  // ---------- 1.7 value: the scale, and one figure on a ground that sweeps it ----------
  {
    const X = ST.value, YS = 0.6, sx = i => X - 5.6 + 1.4 * i;
    board(root, 14, 9.2, X, 3.4);
    const sc = asm('scale', root, { title: "Satu skala nilai tona", sub: `${M.STEPS} langkah sekata daripada putih (1) ke hitam (${M.STEPS})` });
    for (let i = 0; i < M.STEPS; i++) slab(sc, 1.25, 1.25, 0.16, [sx(i), YS, 0.05], { mat: step(i + 1), tone: 'lo', name: `Langkah ${i + 1}` });
    const gd = asm('ground', root, { title: "Latar", sub: "nilai tonanya menyapu skala" });
    const gmat = grey(0); slab(gd, 7, 4.4, 0.16, [X, 4.9, 0.05], { mat: gmat, name: "Tanah" });
    const fg = asm('figure', root, { title: "Figura", sub: `tetap pada langkah ${M.CONTRAST.fig}` });
    slab(fg, 1.9, 1.9, 0.16, [X, 4.9, 0.2], { mat: step(M.CONTRAST.fig), name: "Figura" });
    const mk = asm('marker', root, { title: "Langkah latar", sub: "di mana latar berada pada skala sekarang" });
    const ar = arrow(mk, 'red', { r: 0.06, head: 0.3, headR: 0.16, name: "Langkah latar" });
    let g = 1;
    labels.push(...Array.from({ length: M.STEPS }, (_, i) => mark(`${i + 1}`, () => V(sx(i), YS - 1.05, 0))),
      mark('white', () => V(sx(0) - 0.7, YS, 0), 'tick'), mark('black', () => V(sx(M.STEPS - 1) + 0.7, YS, 0), 'board'),
      live(() => V(X - 3.5, 7.6, 0), () => { const c = Math.abs(Math.round(g) - M.CONTRAST.fig); return `langkah figura ${M.CONTRAST.fig} pada langkah latar ${Math.round(g)}: ${c === 0 ? "tiada kontras, figura hilang" : `beza ${c} pada skala`}`; }, 'board'));
    ups.push(s => {
      g = M.groundAt(M.U(s, 'value')); setGrey(gmat, M.valueOf(g));
      setArrow(ar, V(X - 5.6 + 1.4 * (g - 1), YS + 1.9, 0.3), V(0, -1.0, 0));
    });
  }

  // ---------- 1.7 key: the same sphere in high key, low key and chiaroscuro ----------
  {
    const X = ST.key, Y = 4.0, sx = i => X - 4 + 1.0 * i;
    board(root, 12, 10, X, 3.0);
    const gd = asm('keyground', root, { title: "Latar", sub: "nilai tona latar belakang, ditetapkan oleh kunci" });
    const gmat = grey(0); slab(gd, 7, 5, 0.12, [X, Y, 0], { mat: gmat, name: "Tanah" });
    const sp = asm('keysphere', root, { title: "Sfera", sub: "bentuk yang sama dalam setiap kunci" });
    const S = modeled(sp, X, Y + 0.3, 1.6, M.KEYS[0].tones); S.set(115);
    const sc = asm('keyscale', root, { title: "Skala nilai tona", sub: `langkah 1 (putih) hingga ${M.STEPS} (hitam)` });
    for (let i = 0; i < M.STEPS; i++) slab(sc, 0.9, 0.9, 0.12, [sx(i), 0.1, 0.05], { mat: step(i + 1), tone: 'lo', name: `Langkah ${i + 1}` });
    const br = asm('bracket', root, { title: "Langkah yang digunakan oleh kunci ini", sub: "julatnya pada skala" });
    const bar = rod(br, { pal: 'red', r: 0.06, name: "Julat" }), t0 = rod(br, { pal: 'red', r: 0.06, name: "Langkah paling cerah" }), t1 = rod(br, { pal: 'red', r: 0.06, name: "Langkah paling gelap" });
    let k = 0;
    const T = {};
    labels.push(...Array.from({ length: M.STEPS }, (_, i) => mark(`${i + 1}`, () => V(sx(i), -1.25, 0))),
      live(() => V(X - 3.5, Y + 3.2, 0), () => { const [a, b] = M.rangeOf(k); return `${M.KEYS[k].name}: langkah ${a}–${b}`; }, 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'key', M.KEYS.length), b = M.keyBlend(c.u), A = M.KEYS[c.k].tones, Bn = M.KEYS[(c.k + 1) % M.KEYS.length].tones; k = c.k;
      for (const p in A) T[p] = lerp(A[p], Bn[p], b);
      S.set(115, T); setGrey(gmat, M.valueOf(T.ground));
      const [a0, a1] = M.rangeOf(c.k), [b0, b1] = M.rangeOf((c.k + 1) % M.KEYS.length), lo = lerp(a0, b0, b), hi = lerp(a1, b1, b);
      const xl = sx(lo - 1) - 0.4, xh = sx(hi - 1) + 0.4;
      setRod(bar, V(xl, -0.6, 0.15), V(xh, -0.6, 0.15)); setRod(t0, V(xl, -0.6, 0.15), V(xl, -0.3, 0.15)); setRod(t1, V(xh, -0.6, 0.15), V(xh, -0.3, 0.15));
    });
  }

  // ---------- 1.8 texture: a fingertip across actual, simulated and invented texture ----------
  {
    const X = ST.texture, Y = 3, xs = [X - 5.2, X, X + 5.2], H = 2.3;
    xs.forEach(x => board(root, 4.6, 4.6, x, Y, -0.08));
    const A = M.TEXTURE.map(t => asm(`t${t.key}`, root, { title: t.name[0].toUpperCase() + t.name.slice(1), sub: t.is }));
    const RX = Array.from({ length: M.RIDGES }, (_, i) => xs[0] - 1.9 + 3.8 * i / (M.RIDGES - 1)), RR = 0.2;
    RX.forEach(x => part(A[0], cyl(RR, 4.2, 20), { name: "Rabung timbul", pos: [x, Y, 0] }));
    const relief = x => RX.reduce((h, r) => Math.max(h, Math.sqrt(Math.max(RR * RR - (x - r) ** 2, 0))), 0);
    for (let j = 0; j < 10; j++) { const y0 = -1.9 + 3.8 * j / 9;
      tube(A[1], Array.from({ length: 33 }, (_, i) => { const x = -2.1 + 4.2 * i / 32, b = 0.45 * Math.exp(-(((x - 0.4) / 0.8) ** 2)) * Math.exp(-(((y0 - 0.2) / 1.1) ** 2)) * Math.sign(y0 - 0.2 || 1); return V(xs[1] + x, Y + y0 + 0.08 * Math.sin(1.7 * x + 0.7 * j) + b, 0.04); }), 0.02, { name: "Bunga kayu yang dilukis", tone: 'mid' }); }
    tube(A[1], Array.from({ length: 25 }, (_, i) => { const t = TAU * i / 24; return V(xs[1] + 0.4 + 0.35 * Math.cos(t), Y + 0.2 + 0.16 * Math.sin(t), 0.04); }), 0.02, { name: "Mata kayu yang dilukis" });
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const cx = xs[2] - 1.75 + 0.7 * c, cy = Y - 1.75 + 0.7 * r, f = (r + c) % 2 ? 1 : -1;
      tube(A[2], [V(cx - 0.2, cy + 0.12 * f, 0.04), V(cx, cy - 0.12 * f, 0.04), V(cx + 0.2, cy + 0.12 * f, 0.04)], 0.025, { name: "Tanda rekaan" }); }
    const tp = asm('tip', root, { title: "Hujung jari", sub: "ia naik di atas tekstur sebenar dan kekal rata di atas dua yang lain" });
    const tipm = part(tp, new THREE.SphereGeometry(0.3, 24, 16), { pal: 'dark', tone: 'hi', name: "Hujung jari" }); tipm.userData.home = null;
    const stem = rod(tp, { pal: 'dark', r: 0.16, tone: 'mid', name: "Jari" });
    let which = 0, hz = 0;
    labels.push(...M.TEXTURE.map((t, i) => mark(t.name, () => V(xs[i], Y - H - 0.6, 0))),
      live(() => V(xs[0] - 2.3, Y + H + 0.7, 0), () => `${M.TEXTURE[which].name}: ${M.TEXTURE[which].is}`, 'board'));
    ups.push(s => {
      const t = M.tipAt(M.U(s, 'texture')), x = lerp(xs[0] - 2.2, xs[2] + 2.2, t);
      which = x < xs[0] + 2.6 ? 0 : x < xs[1] + 2.6 ? 1 : 2;
      hz = 0.3 + 0.04 + relief(x); tipm.position.set(x, Y - 0.4, hz); setRod(stem, V(x, Y - 0.4, hz), V(x + 0.5, Y - 1.6, hz + 2.2));
    });
  }

  // ---------- 1.9 space: shallow ↔ deep, with the same three shapes ----------
  {
    const X = ST.space, Y = 3.2;
    const pl = asm('spaceplane', root, { title: "Satah lukisan", sub: "ruang di sekeliling rupa ialah ruang negatif" });
    board(pl, 12, 7, X, Y, -0.1);
    const mats = M.SPACE.map(o => grey(M.valueOf(o.flat[3])));
    const D = M.SPACE.map((o, i) => { const a = asm(['snear', 'smid', 'sfar'][i], root, { title: o.name[0].toUpperCase() + o.name.slice(1), sub: i === 0 ? "paling besar, paling rendah, paling gelap, di hadapan" : i === 2 ? "paling kecil, paling tinggi, paling cerah" : "di antara kedua-duanya" });
      const m = disc(a, 1.1, [X, Y, 0], { mat: mats[i], name: o.name }); m.userData.home = null; return m; });
    const hz = asm('horizon', root, { title: "Horizon A", sub: "kedudukan: semakin tinggi sesuatu rupa terletak, semakin jauh ia kelihatan" });
    const hm = fader('dark', 0), hr = part(hz, cyl(0.03, 11.6, 8), { mat: hm, name: "Ufuk", rot: [0, 0, Math.PI / 2], pos: [X, Y + 2.0, 0.02] });
    let d = 0;
    labels.push(mark("ruang negatif", () => V(X + 4.2, Y - 2.9, 0.1), "vec blue"),
      live(() => V(X - 6, Y + 4.1, 0), () => d < 0.5 ? "ruang cetek: satu saiz, satu garis asas, satu nilai tona" : "ruang dalam: pertindihan, saiz, kedudukan dan nilai tona mengundur", 'board'));
    ups.push(s => {
      d = M.deepAt(M.U(s, 'space'));
      M.SPACE.forEach((o, i) => { const [x, y, sc, st] = o.flat.map((v, j) => lerp(v, o.deep[j], d)); D[i].position.set(X + x, Y - 2.4 + y, 0.15 - 0.05 * i); D[i].scale.set(sc, 1, sc); setGrey(mats[i], M.valueOf(st)); });
      hm.uniforms.uOpacity.value = 0.6 * d; hr.visible = d > 0.02;
    });
  }

  // ---------- 1.10 opacity and transparency: a front plane turns transparent; layers of film ----------
  {
    const X = ST.trans, Y = 3.2;
    board(root, 15, 8, X, Y);
    const bh = asm('behind', root, { title: "Satah di belakang", sub: "legap, sentiasa" });
    slab(bh, 5, 3.4, 0.1, [X - 4.4, Y + 1.0, 0.05], { pal: 'blue', name: "Satah di belakang" });
    const fr = asm('frontop', root, { title: "Satah hadapan", sub: "kelegapannya berubah: legap menyembunyikan, lutsinar menunjukkan kawasan pertindihan" });
    const fm = fader('red'); slab(fr, 5, 3.4, 0.1, [X - 2.2, Y - 0.6, 0.5], { mat: fm, tone: 'hi', name: "Satah hadapan" });
    const fl = asm('film', root, { title: "Helaian filem berwarna", sub: `setiap satu membiarkan ${Math.round(100 * (1 - M.FILM.a))}% daripada apa yang ada di belakangnya menembusi` });
    const C = [[2.4, 0.8], [3.6, 0], [2.9, -1.0]];
    C.forEach(([x, y], i) => slab(fl, 2.8, 2.8, 0.04, [X + x, Y + y, 0.1 + 0.1 * i], { mat: fader('dark', M.FILM.a), tone: 'mid', name: "Filem" }));
    let o = 1;
    const pc = k => `${Math.round(100 * M.cover(k))}%`;
    labels.push(mark(`1: ${pc(1)}`, () => V(X + 1.6, Y + 1.8, 0.5)), mark(`2: ${pc(2)}`, () => V(X + 3.0, Y + 0.9, 0.5)), mark(`3: ${pc(3)}`, () => V(X + 3.0, Y - 0.1, 0.5)),
      live(() => V(X - 7.2, Y + 3.4, 0), () => `satah hadapan ${Math.round(100 * o)}% legap${o > 0.95 ? ": kawasan pertindihan tersembunyi" : ": kawasan pertindihan kelihatan"}`, 'board'));
    ups.push(s => { o = M.opAt(M.U(s, 'trans')); fm.uniforms.uOpacity.value = o; });
  }

  // ---------- 1.11 time: a sequence of frames, and implied motion in one ----------
  {
    const X = ST.time, FY = 4.8, fx = k => X - 6.6 + 3.3 * k, ball = (cx, cy, w, h, t) => { const [a, b] = M.arcAt(t); return [cx - w / 2 + w * a, cy - h / 2 + h * b]; };
    const fr = asm('frames', root, { title: "Satu urutan", sub: `${M.FRAMES} bingkai, satu detik setiap satu, dibaca mengikut susunan` });
    for (let k = 0; k < M.FRAMES; k++) { slab(fr, 3, 2.2, 0.12, [fx(k), FY, 0], { name: `Bingkai ${k + 1}` }); const [x, y] = ball(fx(k), FY - 0.25, 2.2, 1.3, k / (M.FRAMES - 1)); disc(fr, 0.2, [x, y, 0.1], { pal: 'ink', name: "Bola" }); }
    const pl = asm('playhead', root, { title: "Bingkai yang sedang dibaca", sub: "mata bergerak dari bingkai ke bingkai: masa berlalu di antara bingkai" });
    const back = slab(pl, 3.3, 2.5, 0.08, [fx(0), FY, -0.06], { pal: 'red', tone: 'hi', name: "Bingkai yang sedang dibaca" }); back.userData.home = null;
    const mo = asm('motion', root, { title: "Gerakan tersirat", sub: "satu bingkai: bola dan ulangan pudar tempat ia berada tadi" });
    slab(mo, 10, 3.4, 0.12, [X, 0.6, 0], { name: "Satu bingkai" });
    const bm = fader('red'), b = disc(mo, 0.3, [X, 0, 0.15], { mat: bm, tone: 'hi', name: "Bola" }); b.userData.home = null;
    const gh = asm('ghosts', root, { title: "Imej berulang yang pudar", sub: "tempat bola berada sesaat sebelumnya" });
    const G = Array.from({ length: M.GHOSTS }, (_, i) => { const m = fader('dark', 0), d = disc(gh, 0.3, [X, 0, 0.1 - 0.01 * i], { mat: m, name: "Bayang" }); d.userData.home = null; return [d, m]; });
    let k = 0;
    labels.push(...Array.from({ length: M.FRAMES }, (_, i) => mark(`${i + 1}`, () => V(fx(i), FY + 1.5, 0))),
      mark("satu urutan: satu detik bagi setiap bingkai", () => V(X - 8.1, FY + 2.3, 0), 'board'), mark("gerakan tersirat: satu bingkai, imej berulang yang pudar", () => V(X - 5, 2.8, 0), 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'time', M.FRAMES), pop = smooth(0, 0.12, c.u) * (1 - smooth(0.88, 1, c.u)); k = c.k;
      back.position.set(fx(k), FY, -0.06); back.scale.set(lerp(0.88, 1, pop), lerp(0.85, 1, pop), 1);
      const u = M.U(s, 'time'), e = ends(u, 0.08), [x, y] = ball(X, 0.4, 8.4, 2.2, u);
      b.position.set(x, y, 0.15); bm.uniforms.uOpacity.value = e;
      G.forEach(([d, m], i) => { const t = u - (i + 1) * M.GHOST_DT, [gx, gy] = ball(X, 0.4, 8.4, 2.2, Math.max(t, 0)); d.position.set(gx, gy, 0.1 - 0.01 * i); m.uniforms.uOpacity.value = t > 0 ? 0.45 * (1 - (i + 1) / (M.GHOSTS + 1)) * e : 0; d.visible = m.uniforms.uOpacity.value > 0.01; });
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
