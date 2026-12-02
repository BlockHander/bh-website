// The figure: one scene per idea, spread along +x. A lab spectrum over a galaxy's redshifted one; Hubble's graph of
// speed against distance; a sheet of galaxies stretching apart; the background radiation's spectrum cooling; and the
// first minutes, when neutrons and protons made helium.
// Colour code: red for what the page is about (the shifted lines, the probe galaxy, the home galaxy, today's curve,
// helium), blue for motion and a second quantity (recession arrows, the line of best fit, hydrogen's share).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { V, TAU, mark, mover, ends, prng } from '../es.js';
import * as M from './model.js';

export const ST = { spectra: 0, hubble: 28, expand: 56, cmb: 84, abund: 112 };
const rand = prng(23);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const ball = new THREE.SphereGeometry(1, 24, 16);
  let zNow = 0, Tnow = M.T_REC;

  // ---------- 2.1 a lab spectrum and a galaxy's, its lines shifted toward the red ----------
  {
    const x0 = ST.spectra, W = 11, X = lam => x0 - W / 2 + W * (lam - M.SPEC.lo) / (M.SPEC.hi - M.SPEC.lo), yl = 1.6, yg = -1.4;
    const lab = asm('lab', root, { title: "実験室の水素", sub: "輝線は静止波長にある" });
    part(lab, box(W, 1.3, 0.12), { pal: 'board', tone: 'mid', pos: [x0, yl, 0], name: "実験室のスペクトル" });
    M.LINES.forEach(([n, l]) => { part(lab, box(0.07, 1.3, 0.16, 0.005), { pal: 'ink', tone: 'hi', pos: [X(l), yl, 0], name: `${n}の線` }); labels.push(mark(n, () => V(X(l), yl + 0.95, 0), 'tick')); });
    const gal = asm('galaxy', root, { title: "遠い銀河のスペクトル", sub: "同じパターンで、すべての線が同じ比率でずれている" });
    part(gal, box(W, 1.3, 0.12), { pal: 'board', tone: 'mid', pos: [x0, yg, 0], name: "銀河のスペクトル" });
    const gl = M.LINES.map(([n]) => { const m = mover(gal, box(0.07, 1.3, 0.16, 0.005), { pal: 'red', tone: 'hi', name: `ずれた${n}線` }); m.position.set(0, yg, 0); return m; });
    const sh = asm('shift', root, { title: "赤方偏移", sub: "z = Δλ / λ：どの線でも同じ" });
    const gd = M.LINES.map(() => rod(sh, { r: 0.02, pal: 'dark', tone: 'mid', name: "静止波長" }));
    const ar = arrow(sh, 'red', { name: "Hαのずれ" });
    // the galaxy itself, a flattened swirl of stars, receding
    const gx = asm('far', root, { title: "銀河", sub: "私たちから遠ざかっていて、その光は引き伸ばされる" });
    const disc = new THREE.Group(); gx.add(disc); disc.position.set(x0 - W / 2 - 1.8, yg, 0); disc.userData.home = null;
    for (let i = 0; i < 40; i++) { const r = 0.9 * Math.sqrt(rand()), a = TAU * rand(); part(disc, ball, { pal: 'dark', tone: 'mid', pos: [r * Math.cos(a), 0.12 * (rand() - 0.5), r * Math.sin(a)], name: "Stars" }).scale.setScalar(0.06); }
    disc.rotation.x = 0.5;
    const ga = arrow(gx, 'blue', { name: "遠ざかる" });
    ups.push(s => {
      const z = zNow = M.zAt(s.c);
      gl.forEach((m, i) => { m.position.x = X(M.shifted(M.LINES[i][1], z)); });
      gd.forEach((m, i) => setRod(m, V(X(M.LINES[i][1]), yl - 0.65, 0.05), V(X(M.LINES[i][1]), yg + 0.65, 0.05)));
      setArrow(ar, V(X(M.LINES[0][1]), yg - 0.9, 0.1), V(X(M.shifted(M.LINES[0][1], z)) - X(M.LINES[0][1]), 0, 0), z > 0.003 ? 1 : 0);
      setArrow(ga, V(x0 - W / 2 - 1.8, yg - 1.3, 0), V(-0.4 - 20 * z, 0, 0));
    });
    labels.push(mark('lab', () => V(x0 - W / 2 - 0.9, yl, 0), 'board'), mark('galaxy', () => V(x0 - W / 2 - 1.8, yg + 1.2, 0), 'board'),
      ...[400, 500, 600, 700].map(l => mark(`${l} nm`, () => V(X(l), yl - 1.0, 0), 'tick')),
      { cls: 'vec red', html: '', at: () => V(X(M.LINES[0][1]) + 0.3, yg - 1.35, 0.1), text: () => zNow > 0.003 ? `<i>z</i> = ${zNow.toFixed(3)}` : '' });
  }

  // ---------- 2.2 Hubble's law: speed against distance ----------
  {
    const x0 = ST.hubble, H = M.HUB;
    const B = graphBoard(root, { at: [x0 - 5, -3, 0], x: [0, H.dMax], y: [0, H.vMax], unit: [0.02, 0.00015], grid: [50, 5000], ticks: [100, 10000] });
    labels.push(...B.tickLabels({ xName: "距離（Mpc）", yName: "遠ざかる速さ（km/s）" }));
    const dt = asm('data', root, { title: "銀河（仮想の観測）", sub: "それぞれの距離と、赤方偏移から求めた速さ" });
    M.SURVEY.forEach(([d, v]) => dot(dt, { r: 0.1, pal: 'ink', name: "銀河" }).position.copy(B.P(d, v, 0.08)));
    const ln = asm('fit', root, { title: "ハッブルの法則", sub: `v = H₀d、H₀ ≈ ${M.H0} km/s毎メガパーセク` });
    curve(B, ln, d => M.H0 * d, 0, H.dMax, { pal: 'blue', tone: 'hi', r: 0.04, name: "v = H₀d" });
    const pb = asm('probe', root, { title: "直線上の1つの銀河", sub: "距離が2倍なら、速さも2倍" });
    const pm = mover(pb, ball, { pal: 'red', tone: 'hi', name: "銀河" });
    const rx = rod(pb, { r: 0.018, pal: 'red', tone: 'mid', name: "距離" }), ry = rod(pb, { r: 0.018, pal: 'red', tone: 'mid', name: "速さ" });
    ups.push(s => { const d = M.hubD(s.c), v = M.H0 * d; pm.position.copy(B.P(d, v, 0.14)); pm.scale.setScalar(0.17); setRod(rx, B.P(d, 0, 0.1), B.P(d, v, 0.1)); setRod(ry, B.P(0, v, 0.1), B.P(d, v, 0.1)); });
    labels.push(mark("傾き = <i>H</i><sub>0</sub>", () => B.P(330, 29000, 0.1), 'board'));
  }

  // ---------- 2.3 every galaxy moving away from every other ----------
  {
    const x0 = ST.expand, n = M.EXP.n, g = M.EXP.gap, h = (n - 1) / 2;
    const sh = asm('space', root, { title: "伸びていく空間そのもの", sub: "中心はない：どの点から見てもほかが遠ざかる" });
    part(sh, box(n * g * 2 + 0.6, 0.06, n * g * 2 + 0.6, 0.02), { pal: 'board', tone: 'faint', pos: [x0, -0.08, 0], name: "空間（2次元の断面）" });
    const ga = asm('gals', root, { title: "銀河", sub: "空間の中を動くというより、空間に運ばれて離れていく" });
    const hm = asm('home', root, { title: "私たちの銀河", sub: "どの銀河を母銀河にしても、図は同じに見える" });
    const gals = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const base = V((i - h) * g, 0, (j - h) * g), home = i === h && j === h;
      const m = mover(home ? hm : ga, cyl(0.28, 0.08, 24), { pal: home ? 'red' : 'dark', tone: 'hi', name: home ? "母銀河" : "銀河" });
      const ghost = part(ga, cyl(0.28, 0.02, 24), { pal: 'base', tone: 'faint', pos: [x0 + base.x, -0.03, base.z], name: "出発点" });
      gals.push({ base, m, ghost, a: home ? null : arrow(ga, 'blue', { name: "母銀河から遠ざかる速さ" }) });
    }
    ups.push(s => { const a = M.scale(s.c), sp = (a - 1) > 0.01 ? 1 : 0; gals.forEach(G => {
      G.m.position.set(x0 + G.base.x * a, 0.05, G.base.z * a);
      if (G.a) setArrow(G.a, G.m.position.clone().add(V(0, 0.15, 0)), G.base.clone().multiplyScalar(0.45), sp);
    }); });
    labels.push(mark('home', () => V(x0, 0.8, 0), 'board'));
  }

  // ---------- 2.4 the background radiation's spectrum, cooling as the universe expands ----------
  {
    const x0 = ST.cmb, C = M.CMB;
    const B = graphBoard(root, { at: [x0 + 5 - 2 * C.hi, -2.6, 0], x: [C.lo, C.hi], y: [0, 1.1], unit: [2, 4.4], grid: [1, 0.25], axes: false });
    const bb = asm('spectrum', root, { title: "黒体放射のスペクトル", sub: "ピークの波長は温度だけで決まる" });
    const lc = liveCurve(B, bb, { pal: 'blue', r: 0.04, name: "そのときのスペクトル" });
    const now = asm('today', root, { title: `現在：${M.T_CMB} K`, sub: `ピークは${M.peakMM(M.T_CMB).toFixed(2)} mm付近、マイクロ波` });
    curve(B, now, x => M.planck(10 ** x / M.peakMM(M.T_CMB)), C.lo, C.hi, { pal: 'red', r: 0.035, name: "現在のスペクトル" });
    const pk = rod(bb, { r: 0.02, pal: 'blue', tone: 'mid', name: "ピーク波長" });
    ups.push(s => {
      const T = Tnow = M.tempAt(s.c), lp = M.peakMM(T);
      lc.set(x => M.planck(10 ** x / lp), C.lo, C.hi);
      setRod(pk, B.P(Math.log10(lp), 0, 0.06), B.P(Math.log10(lp), 1, 0.06));
    });
    labels.push(...[-4, -3, -2, -1, 0, 1].map(e => mark(['0.0001', '0.001', '0.01', '0.1', '1', '10'][e + 4], () => B.P(e, 0).add(V(0, -0.35, 0)), 'tick')),
      mark("波長（mm）", () => B.P(-1.5, 0).add(V(0, -0.85, 0)), 'axis'), mark("強度（各曲線はピークで規格化）", () => B.P(C.lo, 1.1).add(V(2.3, 0.45, 0)), 'axis'),
      mark("可視光", () => B.P(-3.3, 0.15), 'tick'), mark('microwaves', () => B.P(0.6, 0.15), 'tick'),
      { cls: 'vec blue', html: '', at: () => B.P(Math.log10(M.peakMM(Tnow)), 1.05, 0.1), text: () => `${Tnow >= 10 ? Math.round(Tnow).toLocaleString('en-US') : Tnow.toFixed(1)} K` });
  }

  // ---------- 2.5 the first minutes: two neutrons and fourteen protons make one helium nucleus ----------
  {
    const x0 = ST.abund, N = M.NP.n + M.NP.p;
    const pt = asm('particles', root, { title: "陽子と中性子", sub: `${M.BBN.minutes}分の時点で、陽子${M.NP.p}個に対して中性子が約${M.NP.n}個` });
    const he = asm('helium', root, { title: "ヘリウム4", sub: "自由な中性子はすべてヘリウム原子核に入る" });
    const r = prng(41), cl = [V(0.22, 0.22, 0.1), V(-0.22, -0.22, 0.1), V(-0.22, 0.22, -0.1), V(0.22, -0.22, -0.1)];
    const ps = [...Array(N)].map((_, i) => {
      const neutron = i < M.NP.n, inHe = i < 4;   // neutrons 0, 1 and protons 2, 3 build the helium nucleus
      const start = V(x0 - 6 + 4.6 * r(), -2 + 4 * r(), -1 + 2 * r());
      const end = inHe ? V(x0 - 3.7, 0, 0).add(cl[i]) : start.clone();
      return { start, end, inHe, ph: r(), m: mover(inHe ? he : pt, ball, { pal: neutron ? 'dark' : 'red', tone: 'hi', name: neutron ? "中性子" : "陽子（水素の原子核）" }) };
    });
    // the result by mass: 12 of 16 units hydrogen, 4 of 16 helium
    const bs = asm('share', root, { title: "質量での組成", sub: `水素${Math.round(100 * (1 - M.HE_MASS))}%、ヘリウム${Math.round(100 * M.HE_MASS)}%` });
    const hBar = mover(bs, box(1, 1, 1, 0.02), { pal: 'blue', tone: 'mid', name: "水素" }), heBar = mover(bs, box(1, 1, 1, 0.02), { pal: 'red', tone: 'mid', name: "ヘリウム" });
    part(bs, box(4, 0.04, 1.2, 0.01), { pal: 'ink', tone: 'hi', pos: [x0 + 4.2, -2.5, 0], name: "塩基" });
    ups.push(s => {
      const u = M.abundU(s.c), a = M.smooth((u - 0.25) / 0.3), b = M.smooth((u - 0.55) / 0.25), f = ends(u, 0.05);
      ps.forEach(P => { const w = 0.12 * Math.sin(TAU * (2 * u + P.ph)) * (1 - a * (P.inHe ? 1 : 0)); P.m.position.copy(P.start).lerp(P.end, P.inHe ? a : 0).add(V(w, w * 0.6, 0)); P.m.scale.setScalar(0.27 * f); });
      const hh = 4 * (1 - M.HE_MASS) * b, eh = 4 * M.HE_MASS * b;
      hBar.scale.set(1.2, Math.max(hh, 0.001), 0.9); hBar.position.set(x0 + 3.2, -2.5 + hh / 2, 0); hBar.visible = b > 0.01;
      heBar.scale.set(1.2, Math.max(eh, 0.001), 0.9); heBar.position.set(x0 + 5.2, -2.5 + eh / 2, 0); heBar.visible = b > 0.01;
    });
    labels.push(mark("<sup>4</sup>He", () => V(x0 - 3.7, 0.9, 0), 'mark'), mark('hydrogen', () => V(x0 + 3.2, -2.95, 0.5), 'tick'), mark('helium', () => V(x0 + 5.2, -2.95, 0.5), 'tick'),
      mark(`${Math.round(100 * (1 - M.HE_MASS))}%`, () => V(x0 + 3.2, 1.9, 0), 'tick'), mark(`${Math.round(100 * M.HE_MASS)}%`, () => V(x0 + 5.2, -1.1, 0), 'tick'));
  }

  return { labels, update(s) { ups.forEach(f => f(s)); } };
}
