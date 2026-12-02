// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Reproduction as paper solids. Colour code: red is female (the egg, its nucleus and chromosomes, the ovary, the
// stigma and ovules) and the thing a hormone graph is about; blue is male (sperm, their nuclei and chromosomes, pollen
// and the pollen tube) and water. Tissues and organs are paper and grey.
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, dot, putAt, bars, rod, setRod, region } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, modes: 26, meiosis: 52, male: 78, female: 104, gametes: 130, cycle: 156, feedback: 182, fert: 208, ivf: 234, flower: 260, seed: 286, preg: 312, birth: 338 };

const TAU = 2 * Math.PI;
const { frac, smooth } = M;
let seed = 4242;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), UP = V(0, 1, 0);
const mark = (html, at, text) => ({ cls: 'mark', html, at, text });
const lerp = (a, b, t) => a + (b - a) * t;

// many copies of one small solid: put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 6 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const fadeMat = (pal, op = 1) => { const m = shadeMat(pal, { opacity: 0.999 }); m.uniforms.uOpacity.value = op; return m; };
const dbl = (pal, op = 1) => { const m = (op < 1 ? fadeMat(pal, op) : shadeMat(pal).clone()); m.side = THREE.DoubleSide; return m; };
const loose = g => { g.traverse(o => { if (o.userData) o.userData.home = null; }); return g; };
// a polyline walked by arc length: u ∈ [0, 1] → a point on it
function path(pts) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const T = L[L.length - 1];
  return (u, out = V()) => {
    const d = M.clamp01(u) * T; let i = 0;
    while (i < pts.length - 2 && L[i + 1] < d) i++;
    return out.copy(pts[i]).lerp(pts[i + 1], (d - L[i]) / (L[i + 1] - L[i] || 1));
  };
}
const tube = (parent, pts, r, pal, name, op = 1, tone = 'mid') =>
  part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, r, 10), { pal, tone, name, mat: op < 1 ? fadeMat(pal, op) : undefined });
const ell = (parent, [a, b, c], pos, pal, name, { tone = 'mid', op = 1, seg = 28 } = {}) => {
  const m = part(parent, new THREE.SphereGeometry(1, seg, Math.round(seg * 0.65)), { pal, tone, name, pos, mat: op < 1 ? fadeMat(pal, op) : undefined });
  m.scale.set(a, b, c); return m;
};
// a cylinder from a to b (local points)
function seg(parent, a, b, r, pal, name, tone = 'mid') {
  const d = V().subVectors(b, a), m = part(parent, cyl(r, d.length(), 12), { pal, tone, name });
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); m.userData.home = m.position.clone();
  return m;
}
// a uterus-like pear turned about y, widest near the top; s scales it
const pear = s => new THREE.LatheGeometry([[0.28, -1.6], [0.5, -1.2], [0.92, -0.4], [1.2, 0.45], [1.25, 1.0], [1.0, 1.45], [0.5, 1.62], [0.02, 1.66]].map(([r, y]) => new THREE.Vector2(r * s, y * s)), 40);

// a sperm: a head (+y is the way it swims) and a waving tail. set(P, dir, phase, s) places it; s = 0 hides it.
function sperm(parent, { hl = 0.16, hw = 0.1, L = 1.3, r = 0.025, n = 18, name = "精子", acro = false } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const head = part(g, new THREE.SphereGeometry(1, 18, 12), { pal: 'blue', tone: 'mid', name }); head.scale.set(hw, hl, hw * 0.75);
  if (acro) { const a = part(g, new THREE.SphereGeometry(1, 14, 10), { pal: 'blue', tone: 'hi', name: "先体" }); a.scale.set(hw * 0.8, hl * 0.45, hw * 0.65); a.position.y = hl * 0.7; g.userData.acro = a; }
  const geo = liveTube(n, r, 5), tail = part(parent, geo, { pal: 'blue', tone: 'lo', name: name + " （尾部）" });
  tail.frustumCulled = false; loose(g); tail.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V()), perp = V();
  g.set = (P, dir, phase, s = 1, amp = 0.14) => {
    const on = s > 1e-3; g.visible = tail.visible = on; if (!on) return;
    g.position.copy(P); g.quaternion.setFromUnitVectors(UP, dir); g.scale.setScalar(s);
    perp.set(-dir.y, dir.x, 0); if (perp.lengthSq() < 1e-6) perp.set(1, 0, 0); perp.normalize();
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      pts[i].copy(P).addScaledVector(dir, -(hl * 0.9 + L * t) * s).addScaledVector(perp, amp * s * t * Math.sin(phase - TAU * 1.2 * t));
    }
    geo.update(pts);
  };
  g.tail = tail;
  return g;
}
// a cell with chromosomes standing in a row: list of [pal, length]
function cell(parent, r, chroms, name, op = 0.5) {
  const g = new THREE.Group(); parent.add(g);
  part(g, new THREE.SphereGeometry(r, 32, 20), { pal: 'paper', tone: 'mid', name, mat: fadeMat('paper', op) });
  const w = 0.26 * r;
  chroms.forEach(([pal, len], k) => part(g, new THREE.CapsuleGeometry(0.08 * Math.min(r, 1), len * r, 4, 10), { pal, tone: 'hi', name: pal === 'red' ? "母親由来の染色体" : pal === 'blue' ? "父親由来の染色体" : "染色体", pos: [(k - (chroms.length - 1) / 2) * w, 0, 0.1] }));
  return loose(g);
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];

  // ---------- opener: sperm swim to an egg ----------
  {
    const X = ST.open, EC = V(X + 2.6, 0, 0), ER = 1.6;
    const eg = asm('egg', root, { title: "卵", sub: "卵巣から放出される1個の大きな細胞" });
    part(eg, new THREE.SphereGeometry(ER, 48, 28), { pal: 'paper', tone: 'mid', name: "卵", mat: fadeMat('paper', 0.6), pos: EC.toArray() });
    part(eg, new THREE.SphereGeometry(0.42, 24, 16), { pal: 'red', tone: 'mid', name: "核（一倍体）", pos: [EC.x + 0.3, 0.2, 0.2] });
    part(eg, new THREE.SphereGeometry(ER + 0.22, 48, 28), { pal: 'dark', tone: 'lo', name: "透明帯", mat: fadeMat('dark', 0.22), pos: EC.toArray() });
    const sg = asm('sperm', root, { title: "精子", sub: "小さく数が多い。尾部で泳ぐ" });
    const sp = Array.from({ length: M.OPEN.sperm }, (_, k) => {
      const a = Math.PI + (k / (M.OPEN.sperm - 1) - 0.5) * 1.5, end = EC.clone().add(V(Math.cos(a), Math.sin(a), 0).multiplyScalar(ER + 0.4));
      const start = V(X - 6 + rand() * 1.5, end.y * 1.6 + (rand() - 0.5) * 1.2, (rand() - 0.5) * 2);
      return { g: sperm(sg), start, end, off: k / M.OPEN.sperm };
    });
    labels.push(mark('egg', () => EC.clone().add(V(0.2, ER + 0.6, 0))), mark('sperm', () => V(X - 4.6, 2.4, 0)));
    const D = V(), P = V();
    ups.push(s => {
      const u = frac(s.c / M.OPEN.run);
      for (const q of sp) {
        const w = frac(u + q.off), go = smooth(0, 0.7, w);
        P.copy(q.start).lerp(q.end, go); D.subVectors(q.end, q.start).normalize();
        q.g.set(P, D, TAU * M.OPEN.beats * w * 2, ends(w, 0.1));
      }
    });
  }

  // ---------- D3.1 sexual and asexual: a clone on the left, a new mixture on the right ----------
  {
    let NOW = 0;                                     // this scene's clock, for labels that come and go
    const X = ST.modes, ink4 = [['ink', 0.8], ['ink', 0.8], ['ink', 0.45], ['ink', 0.45]];
    const ag = asm('asexual', root, { title: "無性生殖", sub: "親は1個体で、子はクローンである" });
    const AP = V(X - 4.2, 1.5, 0), AO = [V(X - 5.5, -1.7, 0), V(X - 2.9, -1.7, 0)];
    const ap = cell(ag, 1.0, ink4, "親"); ap.position.copy(AP);
    const ao = AO.map(() => cell(ag, 1.0, ink4, "子（親と同一）"));
    seg(ag, V(X - 0.8, -3.0, -0.5), V(X - 0.8, 3.0, -0.5), 0.02, 'dark', "区切り", 'lo');
    const sg = asm('sexual', root, { title: "有性生殖", sub: "2つの親。子はそれぞれ新しい組み合わせ" });
    const PA = V(X + 1.6, 1.6, 0), PB = V(X + 5.0, 1.6, 0), ZO = V(X + 3.3, -1.7, 0);
    cell(sg, 0.95, [['red', 0.8], ['red', 0.8], ['red', 0.45], ['red', 0.45]], "母親（二倍体）").position.copy(PA);
    cell(sg, 0.95, [['blue', 0.8], ['blue', 0.8], ['blue', 0.45], ['blue', 0.45]], "父親（二倍体）").position.copy(PB);
    const gg = asm('gametes', root, { title: "配偶子", sub: "減数分裂でつくられる：染色体を1組ずつもつ" });
    const gA = cell(gg, 0.45, [['red', 0.8], ['red', 0.45]], "卵（一倍体）"), gB = cell(gg, 0.45, [['blue', 0.8], ['blue', 0.45]], "精子（一倍体）");
    const og = asm('offspring', root, { title: "子", sub: "両親から1組ずつ：どちらとも異なる" });
    const zo = cell(og, 0.95, [['red', 0.8], ['blue', 0.8], ['red', 0.45], ['blue', 0.45]], "子（二倍体）");
    labels.push(mark('asexual', () => V(X - 4.2, 3.0, 0)), mark('sexual', () => V(X + 3.3, 3.0, 0)),
      mark('gametes', () => (NOW > 0.3 && NOW < 0.6 ? V(X + 3.3, 0.75, 0) : null)), mark('fertilization', () => (NOW > 0.5 && NOW < 0.9 ? ZO.clone().add(V(1.9, 0.6, 0)) : null)));
    ups.push(s => {
      const u = frac(s.c / M.MODES.run); NOW = u;
      const fade = 1 - smooth(0.9, 0.98, u), out = smooth(0.28, 0.5, u), on = smooth(0.25, 0.32, u);
      ao.forEach((g, k) => { g.position.copy(AP).lerp(AO[k], out); g.scale.setScalar(Math.max(on * fade * (0.6 + 0.4 * out), 1e-3)); });
      const m = smooth(0.3, 0.55, u), d = smooth(0.55, 0.68, u), gs = on * (1 - d);
      gA.position.copy(PA).lerp(V(X + 2.85, 0, 0), m).lerp(ZO, d); gB.position.copy(PB).lerp(V(X + 3.75, 0, 0), m).lerp(ZO, d);
      gA.scale.setScalar(Math.max(gs, 1e-3)); gB.scale.setScalar(Math.max(gs, 1e-3));
      zo.position.copy(ZO); zo.scale.setScalar(Math.max(smooth(0.58, 0.7, u) * fade, 1e-3));
    });
  }

  // ---------- D3.1 meiosis: two pairs of homologs become four haploid cells ----------
  {
    let NOW = 0;                                     // this scene's clock, for labels that come and go
    const X = ST.meiosis, Y = 0.2;
    const mg = asm('meicell', root, { title: "細胞", sub: "二倍体細胞1個 → 2個 → 一倍体細胞4個" });
    const big = part(mg, new THREE.SphereGeometry(2.4, 40, 24), { pal: 'paper', tone: 'mid', name: "二倍体細胞", mat: fadeMat('paper', 0.4), pos: [X, Y, 0] }); big.userData.home = null;
    const two = [-1, 1].map(sx => { const m = part(mg, new THREE.SphereGeometry(1.75, 36, 22), { pal: 'paper', tone: 'mid', name: "減数分裂I後の細胞", mat: fadeMat('paper', 0.4) }); m.userData.home = null; m.position.set(X + sx * 2.3, Y, 0); return m; });
    const four = [];
    for (const sx of [-1, 1]) for (const sy of [1, -1]) { const m = part(mg, new THREE.SphereGeometry(1.05, 32, 20), { pal: 'paper', tone: 'mid', name: "一倍体細胞", mat: fadeMat('paper', 0.4) }); m.userData.home = null; m.position.set(X + sx * 2.3, Y + sy * 1.35, 0); four.push(m); }
    const hg = asm('homologs', root, { title: "染色体", sub: "赤は母親由来、青は父親由来" });
    const scat = [[-0.9, 0.9, 0.6], [0.8, 0.7, -0.5], [-0.6, -0.9, -0.9], [0.9, -0.7, 0.4]];
    const cts = [];
    for (let k = 0; k < 4; k++) {
      const p = k >> 1, h = k & 1, pal = h ? 'blue' : 'red', L = p ? 0.55 : 0.95, sI = (h ^ p) ? 1 : -1;
      for (let c = 0; c < 2; c++) {
        const g = new THREE.Group(); hg.add(g);
        part(g, new THREE.CapsuleGeometry(0.085, L, 4, 10), { pal, tone: 'hi', name: h ? "染色分体（父親由来）" : "染色分体（母親由来）" });
        const tips = ['red', 'blue'].map(tp => { const m = part(g, cyl(0.093, 0.26, 12), { pal: tp, tone: 'hi', name: "乗り換えた部分", pos: [0, L / 2 - 0.08, 0] }); return m; });
        loose(g);
        const sx = c ? 0.09 : -0.09, x0 = scat[k][0] + sx, y0 = scat[k][1];
        const swap = p === 0 && ((h === 0 && c === 1) || (h === 1 && c === 0));
        cts.push({ g, tips, pal, swap, A: V(X + x0, Y + y0, 0), a0: scat[k][2], B: V(X + sI * 0.22 + sx, Y + (p ? -0.75 : 0.75), 0), C: V(X + sI * 2.3 + sx, Y + (p ? -0.6 : 0.6), 0), D: V(X + sI * 2.3 + (p ? 0.25 : -0.25), Y + (c ? -1.35 : 1.35), 0) });
      }
    }
    labels.push(mark("乗換え", () => (NOW > 0.17 && NOW < 0.34 ? V(X - 1.6, Y + 1.9, 0) : null)),
      mark("減数分裂I", () => (NOW > 0.34 && NOW < 0.56 ? V(X, Y + 2.3, 0) : null)),
      mark("減数分裂II", () => (NOW > 0.56 && NOW < 0.92 ? V(X, Y + 2.9, 0) : null)));
    ups.push(s => {
      const u = frac(s.c / M.MEI.run); NOW = u;
      const bs = Math.max(1 - smooth(0.4, 0.48, u), smooth(0.94, 1, u)), ts = smooth(0.38, 0.48, u) * (1 - smooth(0.6, 0.66, u)), fs = smooth(0.6, 0.68, u) * (1 - smooth(0.92, 0.97, u));
      big.scale.setScalar(Math.max(bs, 1e-3)); two.forEach(m => m.scale.setScalar(Math.max(ts, 1e-3))); four.forEach(m => m.scale.setScalar(Math.max(fs, 1e-3)));
      const k1 = smooth(0.15, 0.28, u), k2 = smooth(0.34, 0.5, u), k3 = smooth(0.57, 0.74, u), sc = (1 - smooth(0.9, 0.95, u)) + smooth(0.96, 1, u);
      const crossed = u > 0.25 && u < 0.95;
      for (const t of cts) {
        if (u > 0.955) t.g.position.copy(t.A); else t.g.position.copy(t.A).lerp(t.B, k1).lerp(t.C, k2).lerp(t.D, k3);
        t.g.rotation.z = u > 0.955 ? t.a0 : t.a0 * (1 - k1);
        t.g.scale.setScalar(Math.max(sc, 1e-3));
        const want = t.swap && crossed ? (t.pal === 'red' ? 'blue' : 'red') : t.pal;
        t.tips[0].visible = want === 'red'; t.tips[1].visible = want === 'blue';
      }
    });
  }

  // ---------- D3.1 the male system: the route sperm take ----------
  {
    const X = ST.male, T = V(X + 0.2, -2.6, 0);
    const bl = asm('bladder', root, { title: "膀胱", sub: "尿をためる。生殖器系の一部ではない" });
    part(bl, new THREE.SphereGeometry(1.0, 32, 20), { pal: 'base', tone: 'lo', name: "膀胱", mat: fadeMat('base', 0.6), pos: [X + 0.6, 1.6, -0.3] });
    const sc = asm('scrotum', root, { title: "陰嚢", sub: "精巣を体の外に、やや低い温度で保つ" });
    ell(sc, [1.05, 1.15, 0.9], T.toArray(), 'paper', "陰嚢", { op: 0.35 });
    const tg = asm('testis', root, { title: "精巣", sub: "精子と、ホルモンのテストステロンをつくる" });
    ell(tg, [0.55, 0.72, 0.5], T.toArray(), 'red', "精巣");
    const ep = asm('epididymis', root, { title: "精巣上体", sub: "精子が成熟し、貯えられる長く巻いた管" });
    ell(ep, [0.2, 0.55, 0.22], [X + 0.85, -2.35, 0.1], 'dark', "精巣上体");
    const vasPts = [V(X + 0.9, -1.8, 0), V(X + 1.6, -0.6, 0), V(X + 2.0, 1.2, 0), V(X + 1.7, 2.5, 0), V(X + 1.35, 1.0, 0.2), V(X + 1.0, -0.05, 0.1), V(X + 0.6, -0.4, 0)];
    const dg = asm('spermduct', root, { title: "精管", sub: "精子を精巣上体から尿道へ運ぶ" });
    tube(dg, vasPts, 0.07, 'blue', "精管（輸精管）", 1, 'lo');
    const sv = asm('vesicle', root, { title: "精嚢", sub: "エネルギー源となる果糖を含む液を加える" });
    ell(sv, [0.28, 0.5, 0.28], [X + 1.55, 0.15, -0.2], 'dark', "精嚢");
    const pr = asm('prostate', root, { title: "前立腺", sub: "アルカリ性の液を加える" });
    part(pr, new THREE.SphereGeometry(0.5, 24, 16), { pal: 'dark', tone: 'mid', name: "前立腺", mat: fadeMat('dark', 0.55), pos: [X + 0.6, -0.25, 0] });
    const ur = asm('urethra', root, { title: "尿道と陰茎", sub: "精液（と尿）を体外へ運ぶ" });
    const urPts = [V(X + 0.6, 0.62, 0), V(X + 0.6, -0.6, 0), V(X + 0.1, -1.05, 0), V(X - 1.2, -1.2, 0), V(X - 2.7, -1.2, 0)];
    tube(ur, urPts, 0.07, 'ink', "尿道", 1, 'lo');
    const pen = part(ur, new THREE.CapsuleGeometry(0.36, 2.4, 6, 20), { pal: 'paper', tone: 'mid', name: "陰茎", mat: fadeMat('paper', 0.35), pos: [X - 1.4, -1.2, 0], rot: [0, 0, Math.PI / 2] });
    pen.userData.home = pen.position.clone();
    const route = path([T.clone().add(V(-0.1, -0.2, 0.3)), V(X + 0.85, -2.6, 0.3), V(X + 0.85, -2.0, 0.3), ...vasPts.slice(1).map(p => p.clone().setZ(p.z + 0.12)), V(X + 0.6, -0.6, 0.12), ...urPts.slice(2).map(p => p.clone().setZ(0.12))]);
    const mg = asm('msperm', root, { title: "移動中の精子", sub: "精巣 → 精巣上体 → 精管 → 尿道" });
    const dots = swarm(mg, new THREE.SphereGeometry(0.09, 10, 8), M.MALE.sperm, { pal: 'blue', tone: 'hi', name: "精子", o: [X, 0, 0] });
    labels.push(mark('testis', () => T.clone().add(V(-1.6, -0.3, 0))), mark('scrotum', () => T.clone().add(V(-1.2, -1.3, 0))), mark('epididymis', () => V(X + 2.1, -2.5, 0)),
      mark("精管", () => V(X + 2.9, 1.2, 0)), mark("精嚢", () => V(X + 2.9, 0.1, 0)), mark('prostate', () => V(X - 0.4, -0.1, 0)),
      mark('bladder', () => V(X + 0.2, 2.9, 0)), mark('urethra', () => V(X - 1.4, -0.55, 0)), mark('penis', () => V(X - 2.4, -1.95, 0)));
    ups.push(s => {
      const u = frac(s.c / M.MALE.run); dots.begin();
      for (let k = 0; k < M.MALE.sperm; k++) { const w = frac(u + k / M.MALE.sperm); route(w, T1); dots.put(T1.x, T1.y, T1.z, ends(w, 0.05)); }
      dots.end();
    });
  }

  // ---------- D3.1 the female system: an egg leaves the ovary and travels down an oviduct ----------
  {
    let NOW = 0;                                     // this scene's clock, for labels that come and go
    const X = ST.female;
    const ug = asm('uterus', root, { title: "子宮", sub: "筋肉の壁。胚が着床し、成長する場所" });
    part(ug, pear(1), { pal: 'paper', tone: 'mid', name: "子宮（筋肉の壁）", mat: dbl('paper', 0.42) });
    ug.children[0].position.set(X, 0, 0);
    const en = asm('endometrium', root, { title: "子宮内膜", sub: "内膜：周期ごとに厚くなり、胚が着床しなければはがれ落ちる" });
    part(en, pear(0.72), { pal: 'red', tone: 'lo', name: "子宮内膜", mat: dbl('red', 0.35), pos: [X, 0.25, 0] });
    const cv = asm('cervix', root, { title: "子宮頸部", sub: "子宮の首の部分" });
    part(cv, cyl(0.32, 0.5, 24), { pal: 'dark', tone: 'mid', name: "子宮頸部", pos: [X, -1.85, 0] });
    const vg = asm('vagina', root, { title: "腟", sub: "精子が送り込まれる場所。産道" });
    part(vg, new THREE.CylinderGeometry(0.42, 0.5, 1.8, 32, 1, true), { pal: 'paper', tone: 'mid', name: "腟", mat: dbl('paper', 0.45), pos: [X, -3.0, 0] });
    const og = asm('oviduct', root, { title: "輸卵管", sub: "卵を子宮へ運ぶ。受精はここで起こる" });
    const ovd = [-1, 1].map(sx => { const pts = [[1.15, 1.05], [2.0, 1.6], [2.9, 1.7], [3.6, 1.2], [3.8, 0.4]].map(([x, y]) => V(X + sx * x, y, 0)); tube(og, pts, 0.1, 'paper', "輸卵管", 1, 'hi'); part(og, new THREE.ConeGeometry(0.28, 0.4, 16, 1, true), { pal: 'dark', tone: 'mid', name: "卵管采", mat: dbl('dark'), pos: [X + sx * 3.8, 0.2, 0] }); return pts; });
    const vo = asm('ovary', root, { title: "卵巣", sub: "卵胞がここで成熟する。周期ごとに1つが卵を放出する" });
    [-1, 1].forEach(sx => ell(vo, [0.62, 0.4, 0.4], [X + sx * 3.0, -0.15, -0.1], 'paper', "卵巣", { op: 0.7 }));
    const fol = part(vo, new THREE.SphereGeometry(0.33, 20, 14), { pal: 'paper', tone: 'hi', name: "卵胞", mat: fadeMat('paper', 0.6), pos: [X + 3.2, 0.0, 0.25] }); fol.userData.home = null;
    const cl = part(vo, new THREE.SphereGeometry(0.24, 18, 12), { pal: 'dark', tone: 'hi', name: "黄体", pos: [X + 3.2, 0.0, 0.25] }); cl.userData.home = null;
    const fe = asm('fegg', root, { title: "卵", sub: "排卵で放出され、輸卵管に運び込まれる" });
    const egg = part(fe, new THREE.SphereGeometry(0.15, 16, 12), { pal: 'red', tone: 'hi', name: "卵" }); egg.userData.home = null;
    const eggPath = path([V(X + 3.2, 0.05, 0.3), V(X + 3.75, 0.45, 0.1), ...ovd[1].slice().reverse().slice(1).map(p => p.clone()), V(X + 0.6, 0.8, 0), V(X + 0.2, 0.3, 0)]);
    labels.push(mark('ovary', () => V(X + 3.0, -0.85, 0)), mark('oviduct', () => V(X - 2.9, 2.2, 0)), mark('uterus', () => V(X - 1.0, -1.2, 0)), mark('endometrium', () => V(X + 0.35, 1.0, 0.6)),
      mark('cervix', () => V(X + 0.95, -1.85, 0)), mark('vagina', () => V(X + 1.1, -3.1, 0)), mark('egg', () => (NOW > 0.3 && NOW < 0.92 ? eggPath(smooth(0.33, 0.9, NOW)).add(V(0, 0.4, 0)) : null)));
    ups.push(s => {
      const u = frac(s.c / M.FEMALE.run); NOW = u;
      fol.scale.setScalar(Math.max(lerp(0.3, 1, smooth(0, 0.28, u)) * (1 - smooth(0.29, 0.33, u)), 1e-3));
      cl.scale.setScalar(Math.max(smooth(0.33, 0.6, u) * (1 - smooth(0.85, 0.99, u)), 1e-3));
      eggPath(smooth(0.33, 0.9, u), egg.position); egg.scale.setScalar(Math.max(smooth(0.29, 0.33, u) * (1 - smooth(0.9, 0.96, u)), 1e-3));
    });
  }

  // ---------- D3.1 gametes: an egg and a sperm to scale, and a sperm enlarged ----------
  {
    const X = ST.gametes, EC = V(X - 3.4, 0, 0), ER = 1.8, k = 2 * ER / M.EGG.d;       // scene units per µm
    const eg = asm('egg2', root, { title: "卵", sub: `直径約 ${M.EGG.d} µm：ヒトで最大の細胞` });
    part(eg, new THREE.SphereGeometry(ER, 48, 28), { pal: 'paper', tone: 'mid', name: "卵細胞（養分をたくわえた細胞質）", mat: fadeMat('paper', 0.5), pos: EC.toArray() });
    const nu = asm('eggnuc', root, { title: "一倍体の核", sub: "23本の染色体" });
    part(nu, new THREE.SphereGeometry(0.42, 24, 16), { pal: 'red', tone: 'mid', name: "核（一倍体）", pos: [EC.x + 0.3, 0.25, 0.3] });
    const cg = asm('cortical', root, { title: "表層粒", sub: "細胞膜のすぐ下にある小胞" });
    const gr = swarm(cg, new THREE.SphereGeometry(0.06, 8, 6), 40, { pal: 'ink', tone: 'mid', name: "表層粒", o: EC.toArray(), r: 3 });
    gr.begin(); for (let i = 0; i < 40; i++) { const a = TAU * i / 40, z = 0.6 * Math.sin(5 * a); const r = Math.sqrt(Math.max(0, (ER - 0.15) ** 2 - z * z)); gr.put(EC.x + r * Math.cos(a), r * Math.sin(a), z); } gr.end();
    const zg = asm('zona', root, { title: "透明帯", sub: "卵を包む糖タンパク質の層" });
    part(zg, new THREE.SphereGeometry(ER + 0.22, 48, 28), { pal: 'dark', tone: 'lo', name: "透明帯", mat: fadeMat('dark', 0.25), pos: EC.toArray() });
    const co = asm('corona', root, { title: "放線冠", sub: "卵とともに出てきた濾胞細胞" });
    const cc = swarm(co, new THREE.SphereGeometry(0.17, 12, 8), 36, { pal: 'paper', tone: 'lo', name: "濾胞細胞（放線冠）", o: EC.toArray(), r: 3.5 });
    cc.begin(); for (let i = 0; i < 36; i++) { const a = TAU * (i + 0.5) / 36; cc.put(EC.x + (ER + 0.45) * Math.cos(a), (ER + 0.45) * Math.sin(a), -0.2 + 0.3 * Math.cos(3 * a)); } cc.end();
    const ss = asm('scalesperm', root, { title: "同じ縮尺で描いた精子", sub: `長さ約 ${M.SPERM.length} µm。頭部は ${M.SPERM.head[0]} µm` });
    const s1 = sperm(ss, { hl: M.SPERM.head[0] / 2 * k, hw: M.SPERM.head[1] / 2 * k, L: (M.SPERM.length - M.SPERM.head[0]) * k, r: 0.018, name: "精子（縮尺どおり）" });
    // the enlarged sperm, swimming left: head at H, the tail trailing to the right
    const H = V(X + 1.1, -0.2, 0);
    const hd = asm('spermhead', root, { title: "精子の頭部", sub: "一倍体の核とわずかなもの以外は何もない" });
    ell(hd, [0.62, 0.4, 0.3], H.toArray(), 'blue', "頭", { op: 0.45 });
    ell(hd, [0.45, 0.3, 0.22], [H.x + 0.08, H.y, 0], 'ink', "核（一倍体、DNAが密に詰まっている）");
    const ac = asm('acrosome', root, { title: "先体", sub: "消化酵素のキャップ" });
    ell(ac, [0.3, 0.36, 0.27], [H.x - 0.42, H.y, 0], 'blue', "先体", { tone: 'hi' });
    const mp = asm('midpiece', root, { title: "中片", sub: "ミトコンドリアが詰まっている" });
    part(mp, cyl(0.14, 1.1, 16), { pal: 'dark', tone: 'mid', name: "中片", pos: [H.x + 1.15, H.y, 0], rot: [0, 0, Math.PI / 2] });
    const hel = []; for (let i = 0; i <= 120; i++) { const t = i / 120, a = TAU * 7 * t; hel.push(V(H.x + 0.6 + 1.1 * t, H.y + 0.17 * Math.cos(a), 0.17 * Math.sin(a))); }
    tube(mp, hel, 0.045, 'ink', "ミトコンドリア（らせん状）", 1, 'mid');
    const fl = asm('flagellum', root, { title: "尾部（べん毛）", sub: "振動して精子を前進させる微小管" });
    const n = 30, geo = liveTube(n, 0.06, 6), tail = part(fl, geo, { pal: 'blue', tone: 'mid', name: "尾部（べん毛）" }); tail.frustumCulled = false; tail.userData.home = null;
    const pts = Array.from({ length: n + 1 }, () => V());
    labels.push(mark('egg', () => EC.clone().add(V(-1.2, ER + 0.9, 0))), mark("透明帯", () => EC.clone().add(V(1.25, -ER - 0.55, 0))), mark('nucleus', () => EC.clone().add(V(0.4, 0.95, 0.3))),
      mark("表層粒", () => EC.clone().add(V(-1.6, -ER - 0.75, 0))), mark("精子、縮尺どおり", () => V(X - 0.2, 1.75, 0)),
      mark('acrosome', () => V(H.x - 0.9, H.y + 0.75, 0)), mark('nucleus', () => V(H.x + 0.2, H.y - 0.7, 0)), mark('midpiece', () => V(H.x + 1.2, H.y + 0.6, 0)), mark('tail', () => V(H.x + 3.6, H.y + 0.8, 0)),
      mark('enlarged', () => V(H.x + 2.2, H.y - 1.4, 0)));
    const SP = V(X - 0.7, 1.2, 0), SD = V(-1, -0.25, 0).normalize();
    ups.push(s => {
      const u = frac(s.c / M.GAM.run), ph = TAU * 3 * u;
      s1.set(SP, SD, ph * 2, 1, 0.08);
      for (let i = 0; i <= n; i++) { const t = i / n; pts[i].set(H.x + 1.7 + 3.0 * t, H.y + 0.35 * t * Math.sin(ph - TAU * 1.3 * t), 0); }
      geo.update(pts);
    });
  }

  // ---------- D3.1 the menstrual cycle: four hormones and the endometrium over 28 days ----------
  {
    const X = ST.cycle;
    const B = graphBoard(root, { at: [X - 4.5, -0.3, 0], x: [0, M.CYCLE_DAYS], y: [0, 1], unit: [0.32, 2.7], grid: [7, 0.25], ticks: [7, 0.5] });
    const B2 = graphBoard(root, { at: [X - 4.5, -3.4, 0], x: [0, M.CYCLE_DAYS], y: [0, M.ENDO.high], unit: [0.32, 0.17], grid: [7, 5], ticks: [7, 5] });
    const HS = [['fshc', 'FSH', "脳下垂体前葉から：卵胞を成長させる", M.fsh, 'dark'], ['lhc', 'LH', "脳下垂体前葉から：その急上昇が排卵を引き起こす", M.lh, 'red'],
      ['e2c', "エストラジオール", "成長する濾胞から", M.estradiol, 'blue'], ['progc', "プロゲステロン", "黄体から", M.progesterone, 'ink']];
    const dots = HS.map(([key, title, sub, fn, pal]) => {
      const g = asm(key, root, { title, sub });
      curve(B, g, fn, 0, M.CYCLE_DAYS, { r: 0.035, pal, n: 300, name: title });
      const d = dot(g, { pal, r: 0.1, name: title + " 今日" }); d.userData.home = null; return [d, fn];
    });
    const eg = asm('endo', root, { title: "子宮内膜の厚さ", sub: "月経ではがれ落ち、再構築され、厚く保たれる" });
    curve(B2, eg, M.endometrium, 0, M.CYCLE_DAYS, { r: 0.03, pal: 'red', n: 300, name: "子宮内膜" });
    const rg = region(B2, eg, { pal: 'red', opacity: 0.25, name: "子宮内膜" }); rg.set(() => 0, M.endometrium, 0, M.CYCLE_DAYS);
    const tg = asm('today', root, { title: "現在", sub: "周期の日" });
    const ln = rod(tg, { r: 0.018, pal: 'ink', name: "現在" });
    labels.push(...B.tickLabels({ xName: '', yName: 'level', xTicks: false }), ...B2.tickLabels({ xName: 'day', yName: 'mm' }),
      mark('FSH', () => B.P(2.2, M.fsh(1) + 0.1)), mark('LH', () => B.P(15.3, 0.98)), mark('estradiol', () => B.P(9.6, 0.95)),
      mark('progesterone', () => B.P(24.5, M.progesterone(23) + 0.1)), mark('endometrium', () => B2.P(18, M.ENDO.high + 2.4)));
    ups.push(s => {
      const d = M.cycDay(s.c);
      for (const [m, fn] of dots) putAt(B, m, d, fn(d), 0.1);
      setRod(ln, B2.P(d, 0, 0.05), B.P(d, 1.05, 0.05));
    });
  }

  // ---------- D3.1 feedback: hypothalamus, pituitary, ovary, uterus, with the hormones between them ----------
  {
    let NOW = 0;                                     // this scene's clock, for labels that come and go
    const X = ST.feedback;
    const hy = asm('hypothalamus', root, { title: "視床下部", sub: "GnRHを分泌し、下垂体にFSHとLHを放出させる" });
    ell(hy, [1.3, 0.5, 0.6], [X, 3.1, 0], 'dark', "視床下部");
    const pg = asm('pituitary', root, { title: "下垂体前葉", sub: "FSHとLHを分泌する" });
    part(pg, new THREE.SphereGeometry(0.42, 24, 16), { pal: 'dark', tone: 'hi', name: "下垂体前葉", pos: [X, 1.85, 0] });
    seg(pg, V(X, 2.6, 0), V(X, 2.2, 0), 0.07, 'dark', "茎", 'lo');
    const og = asm('ovary2', root, { title: "卵巣", sub: "卵胞、のち黄体が、そのホルモンを分泌する" });
    ell(og, [1.35, 0.75, 0.6], [X, -0.35, 0], 'paper', "卵巣", { op: 0.55 });
    const fol = part(og, new THREE.SphereGeometry(0.5, 24, 16), { pal: 'paper', tone: 'hi', name: "卵胞", mat: fadeMat('paper', 0.7), pos: [X - 0.35, -0.3, 0.25] }); fol.userData.home = null;
    const fegg = part(og, new THREE.SphereGeometry(0.12, 12, 8), { pal: 'red', tone: 'hi', name: "卵", pos: [X - 0.35, -0.3, 0.35] }); fegg.userData.home = null;
    const cl = part(og, new THREE.SphereGeometry(0.42, 24, 16), { pal: 'dark', tone: 'hi', name: "黄体", pos: [X + 0.45, -0.35, 0.2] }); cl.userData.home = null;
    const ug = asm('uterus2', root, { title: "子宮", sub: "その内膜は卵巣のホルモンに従う" });
    const ut = part(ug, pear(0.62), { pal: 'paper', tone: 'mid', name: "子宮", mat: dbl('paper', 0.45), pos: [X, -3.05, 0] }); ut.userData.home = ut.position.clone();
    const lin = part(ug, pear(0.44), { pal: 'red', tone: 'lo', name: "子宮内膜", mat: dbl('red', 0.4), pos: [X, -2.95, 0] }); lin.userData.home = null;
    const ag = asm('fsharrows', root, { title: "FSH と LH", sub: "下垂体から卵巣へ、血液中を" });
    const gn = arrow(ag, 'ink', { name: "GnRH" }), fa = arrow(ag, 'dark', { name: "FSH" }), la = arrow(ag, 'red', { name: "LH" });
    const fb = asm('feedbackarrow', root, { title: "フィードバック", sub: "卵巣のホルモンが下垂体に作用を戻す" });
    const ba = arrow(fb, 'blue', { name: "下垂体へのフィードバック", r: 0.045, head: 0.2, headR: 0.12 });
    const ea = arrow(fb, 'blue', { name: "エストラジオールとプロゲステロンが子宮へ" });
    let fbNow = M.feedbackOf(0);
    labels.push(mark('hypothalamus', () => V(X - 2.3, 3.2, 0)), mark("脳下垂体前葉", () => V(X - 2.0, 1.9, 0)), mark('GnRH', () => V(X + 0.5, 2.45, 0)),
      mark('FSH', () => V(X - 1.2, 0.95, 0)), mark('LH', () => V(X + 1.0, 0.5, 0)), mark('ovary', () => V(X - 2.0, -0.6, 0)), mark('uterus', () => V(X - 1.5, -3.2, 0)),
      mark('', () => V(X + 2.7, 1.35, 0), () => `${fbNow[0]}: ${fbNow[1] === 'positive' ? "+ 正" : "− 負"}`),
      mark('follicle', () => (NOW < 14 ? V(X - 0.5, -1.35, 0.3) : null)), mark("黄体", () => (NOW >= 14.5 && NOW < 26 ? V(X + 0.9, -1.35, 0.3) : null)));
    ups.push(s => {
      const d = M.cycDay(s.c); NOW = d; fbNow = M.feedbackOf(d);
      const F = M.fsh(d), L = M.lh(d), E2 = M.estradiol(d), P4 = M.progesterone(d);
      setArrow(gn, V(X + 0.18, 2.75, 0.3), V(0, -0.45, 0));
      setArrow(fa, V(X - 0.3, 1.45, 0.3), V(-0.45, -0.9, 0).multiplyScalar(0.6 + 0.7 * F), 0.3 + 0.7 * F);
      setArrow(la, V(X + 0.3, 1.45, 0.3), V(0.45, -0.9, 0).multiplyScalar(0.6 + 0.7 * L), 0.3 + 0.7 * L);
      const hormone = fbNow[0] === 'estradiol' ? E2 : P4;
      setArrow(ba, V(X + 2.2, -0.2, 0.4), V(-1.75, 2.15, 0), 0.35 + 0.65 * hormone);
      setArrow(ea, V(X, -1.15, 0.4), V(0, -0.75, 0), 0.3 + 0.7 * Math.max(E2, P4));
      const fs = d < 14 ? lerp(0.35, 1, smooth(0, 13.5, d)) : 0; fol.scale.setScalar(Math.max(fs, 1e-3)); fegg.scale.setScalar(Math.max(fs, 1e-3));
      cl.scale.setScalar(Math.max(smooth(14, 17, d) * (1 - smooth(24, 27.5, d)), 1e-3));
      lin.scale.set(1, 1, 0.4 + 0.6 * M.endometrium(d) / M.ENDO.high);
    });
  }

  // ---------- D3.1 fertilization: one sperm gets in; the zona then shuts the rest out ----------
  {
    let NOW = 0;                                     // this scene's clock, for labels that come and go
    const X = ST.fert, EC = V(X + 1.8, 0, 0), ER = 2.2, ZR = 2.5;
    const eg = asm('fegg2', root, { title: "卵", sub: "二次卵母細胞。精子が入ると減数分裂を終える" });
    part(eg, new THREE.SphereGeometry(ER, 48, 28), { pal: 'paper', tone: 'mid', name: "卵", mat: fadeMat('paper', 0.45), pos: EC.toArray() });
    const zg = asm('fzona', root, { title: "透明帯", sub: "先体の酵素に消化され、その後硬くなる" });
    const zm = fadeMat('dark', 0.2);
    part(zg, new THREE.SphereGeometry(ZR, 48, 28), { pal: 'dark', tone: 'lo', name: "透明帯", mat: zm, pos: EC.toArray() });
    const sg = asm('fsperm', root, { title: "精子", sub: "多数が到達するが、入れるのは1つだけ" });
    const win = sperm(sg, { hl: 0.2, hw: 0.13, L: 1.6, r: 0.03, name: "精子", acro: true });
    const losers = [2.5, 3.8].map(a => ({ g: sperm(sg, { hl: 0.2, hw: 0.13, L: 1.6, r: 0.03, name: "精子", acro: true }), end: EC.clone().add(V(Math.cos(a), Math.sin(a), 0).multiplyScalar(ZR + 0.15)), start: EC.clone().add(V(Math.cos(a), Math.sin(a), 0).multiplyScalar(ZR + 4.2)) }));
    const ae = asm('acro', root, { title: "先体反応", sub: "先体から放出された酵素が通り道を消化する" });
    const enz = swarm(ae, new THREE.SphereGeometry(0.05, 8, 6), 16, { pal: 'blue', tone: 'hi', name: "先体の酵素", o: EC.toArray() });
    const cg = asm('cgran', root, { title: "表層反応", sub: "顆粒が酵素を放出して透明帯を硬くする" });
    const gr = swarm(cg, new THREE.SphereGeometry(0.07, 8, 6), 28, { pal: 'ink', tone: 'mid', name: "表層粒", o: EC.toArray() });
    const pn = asm('pronuclei', root, { title: "2つの核", sub: "赤は卵、青は精子" });
    const en = part(pn, new THREE.SphereGeometry(0.42, 24, 16), { pal: 'red', tone: 'mid', name: "卵の核" }); en.userData.home = null;
    const sn = part(pn, new THREE.SphereGeometry(0.3, 20, 14), { pal: 'blue', tone: 'mid', name: "精子の核" }); sn.userData.home = null;
    const W0 = V(X - 4.8, 0.4, 0.2), W1 = EC.clone().add(V(-ZR - 0.15, 0, 0)), W2 = EC.clone().add(V(-ER + 0.1, 0, 0)), DR = V(1, 0, 0);
    const EN0 = EC.clone().add(V(0.6, -0.3, 0.3)), EN1 = EC.clone().add(V(0.25, 0, 0.3)), SN1 = EC.clone().add(V(-0.9, 0.15, 0.3)), SN2 = EC.clone().add(V(-0.4, 0, 0.3));
    labels.push(mark("透明帯", () => EC.clone().add(V(0.9, ZR + 0.5, 0))), mark("卵の膜", () => EC.clone().add(V(1.5, -ER - 0.75, 0))),
      mark("先体反応", () => (NOW > 0.17 && NOW < 0.42 ? W1.clone().add(V(-0.6, 0.95, 0)) : null)), mark("表層反応", () => (NOW > 0.54 && NOW < 0.8 ? EC.clone().add(V(-0.4, ER + 1.25, 0)) : null)),
      mark("卵の核", () => (NOW < 0.78 ? EN0.clone().add(V(0.9, -0.7, 0)) : null)), mark("精子の核", () => (NOW > 0.5 && NOW < 0.78 ? SN1.clone().add(V(0, 0.75, 0)) : null)));
    const P = V();
    ups.push(s => {
      const u = frac(s.c / M.FERT.run); NOW = u;
      const fade = 1 - smooth(0.93, 0.99, u), inz = smooth(0.4, 0.52, u);
      // the winning sperm: swims in, stops at the zona, digests through, its head enters, the tail is left behind
      P.copy(W0).lerp(W1, smooth(0, 0.18, u)).lerp(W2, inz);
      win.set(P, DR, TAU * 8 * u, smooth(0, 0.04, u) * (1 - smooth(0.5, 0.56, u)), 0.2);
      win.userData.acro.visible = u < 0.2;
      enz.begin(); const ew = smooth(0.18, 0.38, u), eo = 1 - smooth(0.34, 0.42, u);
      for (let i = 0; i < 16; i++) { const a = Math.PI + (i / 15 - 0.5) * 0.7, r = ZR + 0.1 - 0.35 * ew * (0.5 + (i % 3) / 3); enz.put(EC.x + r * Math.cos(a), r * Math.sin(a) + 0.12 * (i % 2 - 0.5), 0.15 * (i % 3 - 1), ew > 0 ? eo : 0); }
      enz.end();
      // the cortical reaction: granules move out and empty
      gr.begin(); const go = smooth(0.55, 0.7, u);
      for (let i = 0; i < 28; i++) { const a = TAU * i / 28, z = 0.6 * Math.sin(3 * a), r0 = Math.sqrt((ER - 0.18) ** 2 - z * z), r = r0 + 0.35 * go; gr.put(EC.x + r * Math.cos(a), r * Math.sin(a), z, (1 - smooth(0.62, 0.72, u)) + smooth(0.95, 1, u)); }
      gr.end();
      zm.uniforms.uOpacity.value = 0.2 + 0.3 * smooth(0.6, 0.72, u) * fade;
      for (const [k, L] of losers.entries()) {
        const w = smooth(0.25 + 0.1 * k, 0.55 + 0.05 * k, u); P.copy(L.start).lerp(L.end, w); T1.subVectors(L.end, L.start).normalize();
        L.g.set(P, T1, TAU * 8 * u + k, smooth(0.2 + 0.1 * k, 0.26 + 0.1 * k, u) * fade, 0.2 * (1 - smooth(0.7, 0.85, u)));
      }
      // the nuclei
      en.position.copy(EN0).lerp(EN1, smooth(0.78, 0.9, u)); en.scale.setScalar(Math.max(fade + smooth(0.99, 1, u), 1e-3));
      sn.position.copy(W2).lerp(SN1, smooth(0.52, 0.7, u)).lerp(SN2, smooth(0.78, 0.9, u)); sn.scale.setScalar(Math.max(smooth(0.5, 0.56, u) * fade, 1e-3));
    });
  }

  // ---------- D3.1 IVF: from eggs collected to one embryo transferred ----------
  {
    const X = ST.ivf, DC = V(X - 3.0, -0.6, 0);
    const dg = asm('dish2', root, { title: "培養皿", sub: "卵と精子を体外で混ぜる：in vitro" });
    part(dg, cyl(2.3, 0.14, 64), { pal: 'board', tone: 'lo', name: "培地", pos: [DC.x, DC.y - 0.07, 0] });
    part(dg, new THREE.TorusGeometry(2.3, 0.07, 8, 64), { pal: 'base', tone: 'mid', name: "シャーレの縁", pos: [DC.x, DC.y + 0.03, 0], rot: [Math.PI / 2, 0, 0] });
    const ig = asm('ivfeggs', root, { title: "卵、そして胚", sub: "段階ごとに減っていく" });
    const eggs = [], fn = [];
    for (let k = 0; k < M.IVF.eggs; k++) {
      const q = k % 4, r = Math.floor(k / 4), p = V(DC.x + (q - 1.5) * 0.95, DC.y + 0.3, (r - 1) * 0.95);
      const m = part(ig, new THREE.SphereGeometry(0.28, 18, 12), { pal: 'red', tone: 'mid', name: "卵 / 胚", pos: p.toArray() }); m.userData.home = null; eggs.push(m);
      const b = part(ig, new THREE.SphereGeometry(0.1, 10, 8), { pal: 'blue', tone: 'hi', name: "精子の核（受精後）", pos: [p.x + 0.12, p.y + 0.12, p.z + 0.2] }); b.userData.home = null; fn.push(b);
    }
    const drop = k => { let j = 0; while (j < M.IVF_STAGES.length && M.IVF_STAGES[j][1] > k) j++; return j; };   // the stage it no longer reaches
    const B = graphBoard(root, { at: [X + 0.5, -2.2, 0], x: [0, 5], y: [0, M.IVF.eggs], unit: [0.95, 0.3], grid: [1, 3], ticks: [1, 3] });
    const bg = asm('ivfbars', root, { title: "各段階での個数", sub: "ある体外受精周期の例" });
    const br = bars(B, bg, 5, { pal: 'red', name: "個数" });
    const short = ['eggs', 'mature', 'fertilized', "5日目", 'transfer'];
    let stage = 0;
    labels.push(...B.tickLabels({ xName: '', yName: 'number', xTicks: false }), ...short.map((t, k) => mark(t, () => B.P(k + 0.5, -1.3))),
      ...M.IVF_STAGES.map(([, n], k) => mark(String(n), () => (k <= stage ? B.P(k + 0.5, n + 1.2) : null))), mark("培養皿", () => DC.clone().add(V(0, -1.0, 1.6))));
    ups.push(s => {
      const tf = frac(s.c / M.IVF.run) * (M.IVF_STAGES.length + 1); stage = M.ivfStage(s.c);
      eggs.forEach((m, k) => {
        const j = drop(k), alive = j >= M.IVF_STAGES.length ? 1 : 1 - smooth(j - 0.3, j, tf), back = smooth(5.5, 6, tf);
        m.scale.setScalar(Math.max(Math.max(alive, back) * (1 + 0.35 * smooth(2.8, 3.2, tf) * (1 - back)), 1e-3));
        fn[k].scale.setScalar(Math.max(alive * smooth(1.8, 2.2, tf) * (1 - smooth(2.8, 3.1, tf)), 1e-3));
      });
      br.set(M.IVF_STAGES.map(([, n], k) => (k < stage || (k === stage) ? [k + 0.15, k + 0.85, n * (k < stage ? 1 : smooth(stage, stage + 0.3, tf))] : null)));
    });
  }

  // ---------- D3.1 flowers: pollen from another flower lands on the stigma and grows a tube to an ovule ----------
  {
    let NOW = 0;                                     // this scene's clock, for labels that come and go
    const X = ST.flower, FX = X + 1.2;
    const pe = asm('petals', root, { title: "花弁", sub: "色と香りで昆虫を引き寄せる" });
    [-1, 1].forEach(sx => { const m = ell(pe, [1.3, 0.5, 0.12], [FX + sx * 1.6, 0.9, -0.3], 'paper', "花びら", { tone: 'hi' }); m.rotation.z = sx * 0.55; });
    const sp = asm('sepals', root, { title: "がく片", sub: "つぼみのとき花を守っていた" });
    [-1, 1].forEach(sx => { const m = ell(sp, [0.7, 0.18, 0.15], [FX + sx * 0.95, -1.35, -0.1], 'dark', "がく片"); m.rotation.z = -sx * 0.6; });
    part(sp, cyl(0.25, 1.6, 16), { pal: 'dark', tone: 'mid', name: "茎", pos: [FX, -2.4, 0] });
    const ov = asm('fovary', root, { title: "卵巣", sub: "胚珠を含み、果実になる" });
    ell(ov, [0.85, 0.75, 0.7], [FX, -0.55, 0], 'paper', "卵巣", { op: 0.45 });
    const og = asm('ovules', root, { title: "胚珠", sub: "それぞれが雌性配偶子を含み、種子になる" });
    const ovs = [[-0.32, -0.25], [0.32, -0.25], [-0.32, -0.85], [0.32, -0.85]].map(([x, y]) => { const m = part(og, new THREE.SphereGeometry(0.17, 14, 10), { pal: 'red', tone: 'mid', name: "胚珠", pos: [FX + x, y, 0.1] }); return m; });
    const sy = asm('style', root, { title: 'Style', sub: "花粉管がその中を伸びていく" });
    part(sy, cyl(0.09, 1.9, 12), { pal: 'paper', tone: 'mid', name: 'Style', mat: fadeMat('paper', 0.6), pos: [FX, 1.1, 0] });
    const sg = asm('stigma', root, { title: "柱頭", sub: "粘着性：花粉がここに着いて発芽する" });
    ell(sg, [0.35, 0.16, 0.3], [FX, 2.12, 0], 'red', "柱頭", { tone: 'hi' });
    const st = asm('stamen', root, { title: "雄しべ", sub: "花糸の先の葯：花粉をつくる" });
    [-1, 1].forEach(sx => { seg(st, V(FX + sx * 0.45, -0.1, 0.2), V(FX + sx * 0.75, 1.5, 0.2), 0.035, 'dark', "フィラメント"); const a = ell(st, [0.13, 0.28, 0.13], [FX + sx * 0.78, 1.7, 0.2], 'dark', "葯", { tone: 'hi' }); });
    const ot = asm('other', root, { title: "別の花の雄しべ", sub: "他家受粉：別の植物からの花粉" });
    seg(ot, V(X - 4.2, -1.4, 0), V(X - 4.0, 1.9, 0), 0.04, 'dark', "フィラメント");
    ell(ot, [0.16, 0.34, 0.16], [X - 4.0, 2.15, 0], 'dark', "葯", { tone: 'hi' });
    ell(ot, [1.0, 0.4, 0.1], [X - 4.9, 0.4, -0.4], 'paper', "花弁（別の花）").rotation.z = 0.5;
    const pg = asm('pollen', root, { title: "花粉粒", sub: "雄性配偶子を運ぶ" });
    const grain = part(pg, new THREE.IcosahedronGeometry(0.17, 1), { pal: 'blue', tone: 'hi', name: "花粉粒" }); grain.userData.home = null;
    const tg = asm('ptube', root, { title: "花粉管", sub: "花柱を伸びて胚珠に達する" });
    const n = 30, geo = liveTube(n, 0.045, 6), tb = part(tg, geo, { pal: 'blue', tone: 'mid', name: "花粉管" }); tb.frustumCulled = false; tb.userData.home = null;
    const tubeP = path([V(FX, 2.2, 0.15), V(FX, 2.0, 0.15), V(FX + 0.02, 0.2, 0.15), V(FX + 0.15, -0.05, 0.2), V(FX + 0.3, -0.2, 0.25)]), pts = Array.from({ length: n + 1 }, () => V());
    const A0 = V(X - 4.0, 2.4, 0.2), S0 = V(FX, 2.3, 0.15);
    labels.push(mark('stigma', () => V(FX + 1.15, 2.4, 0)), mark('style', () => V(FX - 0.85, 1.25, 0.4)), mark('ovary', () => V(FX - 1.55, -0.6, 0)), mark('ovules', () => V(FX + 1.4, -0.85, 0.3)),
      mark('anther', () => V(FX + 1.35, 1.75, 0)), mark('petal', () => V(FX + 3.0, 1.9, 0)), mark('sepal', () => V(FX + 2.0, -1.7, 0)),
      mark("別の花", () => V(X - 4.3, 2.95, 0)), mark('pollen', () => (NOW < 0.4 ? grain.position.clone().add(V(0, 0.45, 0)) : null)), mark("花粉管", () => (NOW > 0.5 ? V(FX + 0.7, 0.55, 0.3) : null)));
    ups.push(s => {
      const u = frac(s.c / M.FLOWER.run); NOW = u;
      const f = smooth(0.02, 0.35, u), fade = 1 - smooth(0.94, 0.99, u);
      grain.position.copy(A0).lerp(S0, f); grain.position.y += 1.4 * Math.sin(Math.PI * f); grain.rotation.y = TAU * 2 * u;
      grain.scale.setScalar(Math.max(smooth(0, 0.04, u) * fade, 1e-3));
      const g = smooth(0.45, 0.8, u) * fade;
      tb.visible = g > 0.01; if (tb.visible) { for (let i = 0; i <= n; i++) tubeP(g * i / n, pts[i]); geo.update(pts); }
      ovs[1].scale.setScalar(1 + 0.35 * smooth(0.8, 0.86, u) * fade);
    });
  }

  // ---------- D3.1 seeds: a bean germinates; a winged fruit spins down in the wind ----------
  {
    let NOW = 0;                                     // this scene's clock, for labels that come and go
    const X = ST.seed, S = V(X - 1.4, -1.2, 0);
    const so = asm('soil', root, { title: "土壌", sub: "湿り気、空気、十分な暖かさ" });
    part(so, box(9.5, 4.2, 0.2), { pal: 'base', tone: 'lo', name: "土壌", pos: [X - 0.3, -2.1, -1.4] });
    part(so, box(9.5, 0.06, 2.4), { pal: 'dark', tone: 'lo', name: "地表", pos: [X - 0.3, 0, -0.2] });
    const te = asm('testa', root, { title: "種皮", sub: "種皮：種子がふくらむと裂ける" });
    const tm = fadeMat('dark', 0.35);
    const testa = part(te, new THREE.SphereGeometry(1, 32, 20), { pal: 'dark', tone: 'lo', name: "種皮（種子の殻）", mat: tm, pos: S.toArray() }); testa.userData.home = null;
    const ct = asm('cotyledons', root, { title: "子葉", sub: "貯蔵養分：デンプンが消化されて成長を支える" });
    const cots = [-1, 1].map(sx => { const m = ell(ct, [0.42, 0.55, 0.42], [S.x + sx * 0.4, S.y, 0], 'paper', "子葉（養分の貯蔵）", { tone: 'hi' }); m.userData.home = null; return m; });
    const rd = asm('radicle', root, { title: "幼根", sub: "胚の根：最初に下向きに成長する" });
    const nR = 24, gR = liveTube(nR, 0.08, 6), rm = part(rd, gR, { pal: 'red', tone: 'mid', name: "幼根（根）" }); rm.frustumCulled = false; rm.userData.home = null;
    const pl = asm('plumule', root, { title: "幼芽", sub: "胚の茎・葉：光に向かって上に伸びる" });
    const nP = 24, gP = liveTube(nP, 0.08, 6), pm = part(pl, gP, { pal: 'red', tone: 'mid', name: "幼芽（茎・葉）" }); pm.frustumCulled = false; pm.userData.home = null;
    const leaves = [-1, 1].map(sx => { const m = ell(pl, [0.45, 0.07, 0.25], [0, 0, 0], 'dark', "最初の葉", { tone: 'hi' }); m.userData.home = null; return m; });
    const wa = asm('water', root, { title: "水", sub: "最初に吸収される：種子の中の酵素を活性化する" });
    const wd = swarm(wa, new THREE.SphereGeometry(0.07, 8, 6), 14, { pal: 'blue', tone: 'hi', name: "水", o: S.toArray() });
    const wdir = Array.from({ length: 14 }, (_, i) => { const a = TAU * i / 14; return V(Math.cos(a), Math.sin(a) * 0.8, 0.3 * Math.sin(2 * a)); });
    const wf = asm('winged', root, { title: "翼のある果実", sub: "風によって親から遠くへ散布される" });
    const wg = new THREE.Group(); wf.add(wg);
    ell(wg, [0.17, 0.17, 0.17], [0, 0, 0], 'dark', "種"); ell(wg, [0.62, 0.04, 0.2], [0.6, 0.05, 0], 'paper', "主翼", { tone: 'hi' }); loose(wg);
    const pR = Array.from({ length: nR + 1 }, () => V()), pP = Array.from({ length: nP + 1 }, () => V());
    labels.push(mark('testa', () => S.clone().add(V(-1.5, 0.7, 0))), mark('cotyledons', () => S.clone().add(V(-1.6, -0.45, 0.4))),
      mark('radicle', () => (NOW > 0.3 ? S.clone().add(V(0.95, -1.7, 0)) : null)), mark('plumule', () => (NOW > 0.62 ? S.clone().add(V(1.0, 1.9, 0)) : null)),
      mark('water', () => (NOW < 0.25 ? S.clone().add(V(1.6, 0.6, 0)) : null)), mark("風による散布", () => V(X + 3.6, 3.4, 0)), mark("地表", () => V(X + 3.9, -0.35, 0)));
    ups.push(s => {
      const u = M.seedU(s.c); NOW = u;
      const back = 1 - smooth(0.93, 1, u), swell = 1 + 0.14 * smooth(0, 0.2, u) * back;
      testa.scale.set(0.98 * swell, 0.72 * swell, 0.62 * swell); tm.uniforms.uOpacity.value = 0.35 * (1 - 0.6 * smooth(0.2, 0.3, u) * back);
      cots.forEach((m, k) => { const sh = (1 - 0.45 * smooth(0.5, 0.9, u) * back) * swell; m.scale.set(0.42 * sh, 0.55 * sh, 0.42 * sh); m.position.x = S.x + (k ? 1 : -1) * 0.4 * sh; });
      const lr = 2.6 * smooth(0.2, 0.5, u) * back, lp = 3.0 * smooth(0.5, 0.85, u) * back;
      rm.visible = lr > 0.02; pm.visible = lp > 0.02;
      for (let i = 0; i <= nR; i++) { const t = i / nR; pR[i].set(S.x + 0.15 + 0.25 * Math.sin(1.5 * t * lr), S.y - 0.35 - lr * t, 0.1); }
      for (let i = 0; i <= nP; i++) { const t = i / nP, y = S.y + 0.35 + lp * t, hook = 0.35 * (1 - smooth(2.2, 3, lp)) * smooth(0.8, 1, t); pP[i].set(S.x + 0.1 - hook, y - hook * 0.6, 0.1); }
      if (rm.visible) gR.update(pR); if (pm.visible) gP.update(pP);
      const lo = smooth(0.8, 0.92, u) * back, tip = pP[nP];
      leaves.forEach((m, k) => { const sx = k ? 1 : -1; m.position.set(tip.x + sx * 0.45 * lo, tip.y + 0.05, tip.z); m.rotation.z = sx * 0.35; m.scale.set(0.45 * lo + 1e-3, 0.07 * lo + 1e-3, 0.25 * lo + 1e-3); });
      wd.begin(); const wu = smooth(0, 0.22, u);
      for (let i = 0; i < 14; i++) { const r = 1.9 - 1.2 * wu; wd.put(S.x + wdir[i].x * r, S.y + wdir[i].y * r, wdir[i].z * r, u < 0.24 ? ends(u / 0.24, 0.2) : 0); }
      wd.end();
      const w = frac(s.c / M.WING.run); wg.position.set(X + 3.4 + 0.4 * Math.sin(TAU * w), 3.0 - 2.85 * w, 0.2); wg.rotation.y = TAU * 3 * w; wg.scale.setScalar(Math.max(ends(w, 0.1), 1e-3));
    });
  }

  // ---------- D3.1 HL pregnancy: hCG, progesterone and estrogen over 40 weeks ----------
  {
    const X = ST.preg;
    const B = graphBoard(root, { at: [X - 4.5, -2.0, 0], x: [0, M.PREG.weeks], y: [0, 1], unit: [0.225, 3.4], grid: [4, 0.25], ticks: [8, 0.5] });
    const sh = asm('shift', root, { title: "胎盤が引き継ぐ", sub: `${M.PREG.shift[0]}–${M.PREG.shift[1]} 週：いまはプロゲステロンとエストロゲンを分泌する` });
    region(B, sh, { pal: 'blue', opacity: 0.15, name: "胎盤が引き継ぐ" }).set(() => 0, () => 1, M.PREG.shift[0], M.PREG.shift[1]);
    const CS = [['hcgc', 'hCG', "胚、のち胎盤から：黄体を働かせ続ける", M.hcg, 'red'], ['progpc', "プロゲステロン", "子宮内膜を保ち、子宮の収縮を止める", M.progP, 'ink'], ['estpc', "エストロゲン", "子宮の筋肉と乳房を成長させる", M.estrogenP, 'blue']];
    const ds = CS.map(([key, title, sub, fn, pal]) => { const g = asm(key, root, { title, sub }); curve(B, g, fn, 0, M.PREG.weeks, { r: 0.035, pal, n: 300, name: title }); const d = dot(g, { pal, r: 0.11, name: title + " 現在" }); d.userData.home = null; return [d, fn]; });
    labels.push(...B.tickLabels({ xName: 'week', yName: 'level' }), mark('hCG', () => B.P(M.PREG.hcgPeak + 2.2, 0.98)), mark('progesterone', () => B.P(22, M.progP(22) + 0.14)),
      mark('estrogen', () => B.P(33, M.estrogenP(33) - 0.13)), mark("胎盤が引き継ぐ", () => B.P(10, 1.12)));
    ups.push(s => { const w = M.pregWeek(s.c); for (const [d, fn] of ds) putAt(B, d, w, fn(w), 0.12); });
  }

  // ---------- D3.1 HL birth: oxytocin and positive feedback ----------
  {
    const X = ST.birth, UC = V(X + 0.7, -0.3, 0), PIT = V(X - 3.3, 1.75, 0);
    const br = asm('brain', root, { title: "視床下部", sub: "子宮頸部からの神経インパルスを受け取る" });
    const hb = part(br, new THREE.SphereGeometry(1.2, 32, 16, 0, TAU, 0, Math.PI / 2), { pal: 'dark', tone: 'lo', name: "脳（下に視床下部）", pos: [X - 3.3, 2.15, 0] }); hb.scale.set(1.3, 0.8, 0.9);
    const pi = asm('pituitary2', root, { title: "下垂体後葉", sub: "オキシトシンを血液中に放出する" });
    part(pi, new THREE.SphereGeometry(0.26, 20, 14), { pal: 'red', tone: 'hi', name: "下垂体後葉", pos: PIT.toArray() });
    const ug = asm('uterus3', root, { title: "子宮壁", sub: "平滑筋：ラウンドごとにより強く収縮する" });
    const ut = part(ug, pear(1.25), { pal: 'paper', tone: 'mid', name: "子宮（筋肉の壁）", mat: dbl('paper', 0.42), pos: UC.toArray() }); ut.userData.home = null;
    const fg = asm('fetus', root, { title: "胎児", sub: "頭を下にしている：その頭が子宮頸部を押す" });
    const fH = part(fg, new THREE.SphereGeometry(0.55, 24, 16), { pal: 'base', tone: 'mid', name: "胎児（頭）" }); fH.userData.home = null;
    const fB = ell(fg, [0.7, 0.95, 0.6], [0, 0, 0], 'base', "胎児（からだ）"); fB.userData.home = null;
    const cv = asm('cervix2', root, { title: "子宮頸部", sub: "ここの伸展受容器が圧力を感知する" });
    const ring = part(cv, new THREE.TorusGeometry(0.42, 0.12, 10, 32), { pal: 'dark', tone: 'hi', name: "子宮頸部（伸展受容器）", pos: [UC.x, UC.y - 2.2, 0], rot: [Math.PI / 2, 0, 0] }); ring.userData.home = null;
    const nv = asm('nerve', root, { title: "神経インパルス", sub: "伸展受容器から視床下部へ" });
    const nPts = [V(UC.x - 0.55, UC.y - 2.2, 0.2), V(X - 1.6, -2.1, 0.2), V(X - 3.0, -0.6, 0.2), V(X - 3.4, 1.0, 0.2), PIT.clone().add(V(-0.1, -0.2, 0.2))];
    tube(nv, nPts, 0.035, 'ink', "感覚神経", 1, 'lo');
    const nP = path(nPts), nd = swarm(nv, new THREE.SphereGeometry(0.08, 8, 6), 12, { pal: 'ink', tone: 'hi', name: "神経インパルス", o: [X, 0, 0] });
    const ox = asm('oxyt', root, { title: "オキシトシン", sub: "血液で子宮に運ばれ、収縮させる" });
    const oPts = [PIT.clone().add(V(0.25, 0, 0.2)), V(X - 2.0, 2.6, 0.2), V(X - 0.3, 2.5, 0.2), V(UC.x - 0.4, UC.y + 1.75, 0.3)];
    tube(ox, oPts, 0.05, 'red', "血管", 0.35, 'lo');
    const oP = path(oPts), od = swarm(ox, new THREE.SphereGeometry(0.1, 10, 8), 16, { pal: 'red', tone: 'hi', name: "オキシトシン", o: [X, 0, 0] });
    const B = graphBoard(root, { at: [X + 3.3, -2.6, 0], x: [0, M.BIRTH.rounds], y: [0, 5], unit: [0.6, 0.55], grid: [1, 1], ticks: [1, 1] });
    const sg = asm('strength', root, { title: "収縮の強さ", sub: `ラウンドごとに ×${M.BIRTH.gain}（例示）` });
    const bs = bars(B, sg, M.BIRTH.rounds, { pal: 'red', name: "収縮の強さ" });
    labels.push(...B.tickLabels({ xName: 'round', yName: 'strength', xTicks: false }), mark("脳下垂体後葉", () => PIT.clone().add(V(-0.2, -0.65, 0))), mark('hypothalamus', () => V(X - 3.3, 3.35, 0)),
      mark("神経インパルス", () => V(X - 3.6, -1.6, 0)), mark('oxytocin', () => V(X - 1.1, 3.0, 0)), mark('cervix', () => V(UC.x + 1.2, UC.y - 2.3, 0)),
      mark("子宮が収縮する", () => V(UC.x + 1.95, UC.y + 1.1, 0)));
    ups.push(s => {
      const u = frac(s.c / M.BIRTH.run), k = M.birthRound(s.c), t = frac(u * M.BIRTH.rounds), str = M.strength(k), pulse = Math.sin(Math.PI * t) ** 2;
      const sq = 0.022 * str * pulse;
      ut.scale.set(1 - sq, 1 + 0.4 * sq, 1 - sq);
      const push = 0.1 * str * pulse;
      fH.position.set(UC.x, UC.y - 1.45 - push, 0.05); fB.position.set(UC.x, UC.y + 0.05 - push, 0.05);
      ring.scale.setScalar(1 + 0.05 * str * pulse);
      nd.begin(); const nn = 3 + 3 * k;
      for (let i = 0; i < nn; i++) { const w = frac(t + i / nn); nP(w, T1); nd.put(T1.x, T1.y, T1.z, ends(w, 0.1)); } nd.end();
      od.begin();
      for (let i = 0; i < nn; i++) { const w = frac(t + i / nn + 0.5); oP(w, T1); od.put(T1.x, T1.y, T1.z, ends(w, 0.1)); } od.end();
      bs.set(Array.from({ length: M.BIRTH.rounds }, (_, j) => (j < k ? [j + 0.15, j + 0.85, M.strength(j)] : j === k ? [j + 0.15, j + 0.85, M.strength(j) * smooth(0, 0.3, t)] : null)));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
