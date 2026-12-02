// The figure: one frame of 3D axes per idea, spread along x, the camera flying between them.
// Colour code: blue is the surface (and the constraint), red the gradient, the steepest way up, the maxima;
// ink is structure and the slope being read.
//   dir    the hill at (1, 1): a direction turning on the floor, and the slope of the hill that way (opener, 4.1)
//   grad   the contour map with ∇f at every grid point, and a ball climbing the steepest way up (4.2)
//   crit   a peak, a pit and two saddles, each ringed by a small circle lifted onto the surface (4.3)
//   abs    a bowl over a disk: its lowest point inside, its highest on the rim (4.4)
//   lagr   xy on the circle x² + y² = 2: ∇f and ∇g turning parallel at the extremes (4.5)
import * as THREE from 'three';
import { frame, sheet, graph, spaceCurve, levelCurves, field, vec3, setVec3, ball, putAt3, rod3, setRod3, V } from '../space.js';
import * as M from './model.js';

export const AT = { dir: [0, 0, 0], grad: [16, 0, 0], crit: [32, 0, 0], abs: [48, 0, 0], lagr: [64, 0, 0] };
export const GS = 1.2;   // 4.2: drawn length of ∇f per unit
const HILL = { x: [-2.2, 2.2], y: [-2.2, 2.2], z: [-1, 3.4] };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const fr = (key, o) => frame(root, { at: AT[key], ...o });

  // ---------- dir: the slope in a turning direction ----------
  const SD = fr('dir', HILL);
  const gDS = asm('dSurf', root, { title: "丘", sub: "f(x, y) = 3 − x²/4 − y²/2 + xy/4" });
  graph(SD, gDS, M.F, [-2, 2], [-2, 2], { n: 36, mesh: 8, opacity: 0.5 });
  putAt3(SD, ball(gDS, { r: 0.1, name: '(1, 1, 2.5)' }), [M.X0, M.Y0, M.Z0]);
  const gDU = asm('dU', root, { title: "向き u", sub: "床の上で回る単位ベクトル" });
  const dU = vec3(gDU, 'blue', { name: 'u' }), dFoot = ball(gDU, { pal: 'blue', r: 0.07, name: '(1, 1)' }); putAt3(SD, dFoot, [M.X0, M.Y0, 0]);
  const gDT = asm('dSlope', root, { title: "その向きの傾き", sub: "D_u f = ∇f · u" });
  const dTan = rod3(gDT, { pal: 'red', r: 0.035, name: "向き u の接線" });
  const gDG = asm('dGrad', root, { title: "勾配 ∇f(1, 1)", sub: "床の上の ⟨−1/4, −3/4⟩: 最も急な上りの向き" });
  const aG = vec3(gDG, 'red', { name: "∇f" }); setVec3(SD, aG, [M.X0, M.Y0, 0], [M.G0[0], M.G0[1], 0], 2);
  const dv = { phi: 0 };
  labels.push(...SD.tickLabels({ every: 1 }), { cls: 'vec blue', html: "<b>u</b>", at: () => SD.P(M.X0 + 1.2 * Math.cos(dv.phi), M.Y0 + 1.2 * Math.sin(dv.phi), 0.15) },
    { cls: 'vec red', html: "∇<i>f</i>", at: () => SD.P(M.X0 + 2.3 * M.G0[0], M.Y0 + 2.3 * M.G0[1], 0.2) });

  // ---------- grad: the gradient field over the contour map ----------
  const SG = fr('grad', { x: [-2.2, 2.2], y: [-2.2, 2.2], z: [0, 1.2] });
  const gGL = asm('gMap', root, { title: "等高線図", sub: "f = 0.5, 1, …, 2.5" });
  levelCurves(SG, gGL, M.F, [0.5, 1, 1.5, 2, 2.5], [-2, 2], [-2, 2], { pal: 'blue', r: 0.022, lift: () => 0.01 });
  const gGF = asm('gField', root, { title: "勾配場", sub: "各格子点での ∇f: 等高線に垂直で、上り坂を向く" });
  const pts = []; for (let x = -1.5; x <= 1.51; x += 0.75) for (let y = -1.5; y <= 1.51; y += 0.75) if (Math.hypot(x, y) > 0.1) pts.push([x, y, 0.02]);
  field(SG, gGF, pts, (x, y) => [...M.GRAD(x, y), 0], { pal: 'red', scale: GS * 0.5, r: 0.022, head: 0.16, headR: 0.07, name: "∇f" });
  const gGA = asm('gClimb', root, { title: "最も急な上り", sub: "いつも ∇f に従う経路。(1.8, −1.6) から頂上まで" });
  const path = M.ascent();
  spaceCurve(SG, gGA, t => { const i = Math.min(Math.floor(t), path.length - 2), w = t - i, [a, b] = path[i], [c, d] = path[i + 1]; return [a + (c - a) * w, b + (d - b) * w, 0.03]; }, 0, path.length - 1, { n: 120, pal: 'ink', r: 0.028, name: "最急経路" });
  const gBall = ball(gGA, { pal: 'ink', r: 0.11, name: "登る人" });
  labels.push(...SG.tickLabels({ every: 1 }));

  // ---------- crit: the second derivative test ----------
  const SC = fr('crit', { x: [-2.2, 2.2], y: [-2.2, 2.2], z: [-1.6, 1.6] });
  const gCS = asm('cSurf', root, { title: "z = (x³ − 3x − y³ + 3y)/4", sub: "4つの臨界点(∇f = 0 の点)" });
  graph(SC, gCS, M.G, [-2, 2], [-2, 2], { n: 44, mesh: 8, opacity: 0.55, clip: [-1.6, 1.6] });
  const crit = M.CRIT.map((c, i) => {
    const key = ['cMax', 'cMin', 'cSad1', 'cSad2'][i], pal = c.kind === 'local maximum' ? 'red' : c.kind === 'local minimum' ? 'blue' : 'ink';
    const g = asm(key, root, { title: `${c.kind[0].toUpperCase()}${c.kind.slice(1)} at (${c.x}, ${c.y})`.replace(/-1/g, '−1'), sub: `D = ${c.D > 0 ? '' : '−'}${Math.abs(c.D)}, f_xx = ${c.fxx > 0 ? '' : '−'}${Math.abs(c.fxx)}` });
    putAt3(SC, ball(g, { pal, r: 0.1, name: c.kind }), [c.x, c.y, c.z]);
    spaceCurve(SC, g, t => { const x = c.x + M.RING * Math.cos(t), y = c.y + M.RING * Math.sin(t); return [x, y, M.G(x, y)]; }, 0, 2 * Math.PI, { n: 80, closed: true, pal, tone: 'mid', r: 0.02, name: "その周りの輪" });
    return { c, rider: ball(g, { pal, r: 0.07, name: "輪の上の乗り手" }) };
  });
  labels.push(...SC.tickLabels({ every: 1 }), ...M.CRIT.map(c => ({ cls: 'mark', html: c.kind.replace('local ', ''), at: () => SC.P(c.x, c.y, c.z).add(V(0, 0.42, 0)) })));

  // ---------- abs: a bowl on a disk ----------
  const SA = fr('abs', { x: [-2.4, 2.4], y: [-2.4, 2.4], z: [-0.6, 3.4] });
  const hz = (x, y) => M.Hf(x, y) * M.HZ;
  const gAS = asm('aSurf', root, { title: "h(x, y) = x² + 2y² − 2x", sub: "閉じた円板 x² + y² ≤ 4 の上(高さを3分の1にして描画)" });
  sheet(SA, gAS, (r, th) => [r * Math.cos(th), r * Math.sin(th), hz(r * Math.cos(th), r * Math.sin(th))], [0, M.HR], [0, 2 * Math.PI], { n: 40, mesh: 10, opacity: 0.55 });
  const gAE = asm('aEdge', root, { title: "縁", sub: "x² + y² = 4: そこでは h = 8 − x² − 2x" });
  spaceCurve(SA, gAE, th => [M.HR * Math.cos(th), M.HR * Math.sin(th), hz(M.HR * Math.cos(th), M.HR * Math.sin(th))], 0, 2 * Math.PI, { n: 160, closed: true, pal: 'ink', r: 0.03, name: "辺" });
  spaceCurve(SA, gAE, th => [M.HR * Math.cos(th), M.HR * Math.sin(th), 0], 0, 2 * Math.PI, { n: 120, closed: true, pal: 'dark', tone: 'lo', r: 0.015, name: "境界の円" });
  const aRider = ball(gAE, { pal: 'ink', r: 0.09, name: "縁の上の点" });
  const gAM = asm('aMin', root, { title: "絶対最小値", sub: "h = −1(円板の内側の唯一の臨界点 (1, 0) で)" });
  putAt3(SA, ball(gAM, { pal: 'blue', r: 0.12, name: "最小点" }), [M.HMIN[0], M.HMIN[1], M.HMIN[2] * M.HZ]);
  const gAX = asm('aMax', root, { title: "絶対最大値", sub: "h = 9(縁の上の (−1, ±√3) で)" });
  M.HMAX.forEach(([x, y, z]) => putAt3(SA, ball(gAX, { pal: 'red', r: 0.12, name: "最大値" }), [x, y, z * M.HZ]));
  const av = { th: 0 };
  labels.push(...SA.tickLabels({ every: 1, names: true }), { cls: 'mark', html: "最大 9", at: () => SA.P(-1, Math.sqrt(3), 3 + 0.45) }, { cls: 'mark', html: "最小 −1", at: () => SA.P(1, 0, -1 / 3).add(V(0, -0.35, 0)) });

  // ---------- lagr: Lagrange ----------
  const SL = fr('lagr', { x: [-2.2, 2.2], y: [-2.2, 2.2], z: [-1.8, 1.8] });
  const gLS = asm('lSurf', root, { title: "z = xy", sub: "できるだけ大きくしたい関数" });
  sheet(SL, gLS, (r, th) => [r * Math.cos(th), r * Math.sin(th), r * r * Math.cos(th) * Math.sin(th)], [0, 1.8], [0, 2 * Math.PI], { n: 36, mesh: 8, opacity: 0.35 });
  const gLC = asm('lCon', root, { title: "条件", sub: "x² + y² = 2 と、それを z = xy の上に持ち上げたもの" });
  spaceCurve(SL, gLC, t => [M.LR * Math.cos(t), M.LR * Math.sin(t), 0], 0, 2 * Math.PI, { n: 120, closed: true, pal: 'blue', r: 0.03, name: "条件の円" });
  spaceCurve(SL, gLC, t => [M.LR * Math.cos(t), M.LR * Math.sin(t), 2 * Math.cos(t) * Math.sin(t)], 0, 2 * Math.PI, { n: 120, closed: true, pal: 'ink', r: 0.025, name: "持ち上げた条件" });
  const gLH = asm('lLevel', root, { title: "等高線 xy = ±1", sub: "円が届く最も高いものと最も低いもの。円に接している" });
  levelCurves(SL, gLH, M.P, [1, -1], [-2.1, 2.1], [-2.1, 2.1], { pal: 'red', tone: 'mid', r: 0.02, lift: () => 0.01 });
  const gLG = asm('lGrads', root, { title: "∇f と ∇g", sub: "赤 ∇(xy) = ⟨y, x⟩、青 ∇(x² + y²) = ⟨2x, 2y⟩" });
  const lF = vec3(gLG, 'red', { name: "∇f" }), lG = vec3(gLG, 'blue', { name: "∇g" }), lPt = ball(gLG, { r: 0.08, name: "円の上の点" }), lUp = ball(gLG, { pal: 'paper', r: 0.08, name: "その高さ" });
  const lv = { t: 0 };
  labels.push(...SL.tickLabels({ every: 1 }), { cls: 'vec red', html: "∇<i>f</i>", at: () => SL.P(...[M.LR * Math.cos(lv.t), M.LR * Math.sin(lv.t)].map((v, i, a) => v + 0.75 * [a[1], a[0]][i]), 0.2) },
    { cls: 'vec blue', html: "∇<i>g</i>", at: () => SL.P(M.LR * Math.cos(lv.t) * 1.85, M.LR * Math.sin(lv.t) * 1.85, 0.2) });

  return {
    labels,
    update(s) {
      // dir: u turning; the tangent on the surface along u
      { const phi = dv.phi = s.dir, c = Math.cos(phi), sn = Math.sin(phi), m = M.DU(phi);
        setVec3(SD, dU, [M.X0, M.Y0, 0], [c, sn, 0]);
        setRod3(SD, dTan, [M.X0 - c, M.Y0 - sn, M.Z0 - m], [M.X0 + c, M.Y0 + sn, M.Z0 + m]); }
      // grad: the climber
      { const k = Math.min(s.grad * (path.length - 1), path.length - 1), i = Math.min(Math.floor(k), path.length - 2), w = k - i;
        putAt3(SG, gBall, [path[i][0] + (path[i + 1][0] - path[i][0]) * w, path[i][1] + (path[i + 1][1] - path[i][1]) * w, 0.1]); }
      // crit: a rider on each ring
      crit.forEach(({ c, rider }) => { const x = c.x + M.RING * Math.cos(s.crit), y = c.y + M.RING * Math.sin(s.crit); putAt3(SC, rider, [x, y, M.G(x, y)]); });
      // abs: a point running around the edge
      { const th = av.th = s.abs, x = M.HR * Math.cos(th), y = M.HR * Math.sin(th); putAt3(SA, aRider, [x, y, hz(x, y)]); }
      // lagr
      { const t = lv.t = s.lagr, x = M.LR * Math.cos(t), y = M.LR * Math.sin(t);
        putAt3(SL, lPt, [x, y, 0]); putAt3(SL, lUp, [x, y, x * y]);
        setVec3(SL, lF, [x, y, 0.02], [y, x, 0], 0.75); setVec3(SL, lG, [x, y, 0.02], [2 * x, 2 * y, 0], 0.3); }
    },
  };
}
