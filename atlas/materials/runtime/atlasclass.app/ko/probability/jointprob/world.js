// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Color code: red is the part being looked at (a slice of the joint PMF, the points below a line, a conditional mean,
// the coins that land heads); blue the totals and the other view (marginals, a variance, the trials so far). Graph
// paper from the kit; the joint PMF as bars standing on a floor, built here from parts. Every random draw comes
// from model.js (seeded).
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, bars, region, V } from '../kit.js';
import { part, box } from '../engine/parts.js';
import { mark, live, small, grey, ball, block, named, pmfBoard, swarm } from '../prob.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { grid: 0, cloud: 32, conv: 62, adam: 92 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

  // ---------- 5.1, 5.2 the joint PMF of L (the smaller die) and H (the larger), as bars on a floor ----------
  {
    const x0 = ST.grid - 4.2, z0 = -2.6, C = 1.25, Hs = 36 * 0.62;     // a cell is C wide; probability 1/36 is 0.62 tall
    const at = (i, j) => V(x0 + (j - 1) * C, 0, z0 + (i - 1) * C);      // L = i runs toward the reader, H = j to the right
    const fg = asm('floor', root, { title: "36가지 결과", sub: "각 칸이 쌍 (L, H), L ≤ H" });
    part(fg, box(6 * C + 0.4, 0.1, 6 * C + 0.4), { tone: 'faint', pal: 'board', pos: [x0 + 2.5 * C, -0.05, z0 + 2.5 * C], name: "바닥" });
    const jg = asm('joint', root, { title: "결합 PMF", sub: "P(L = i, H = j): 대각선에서 1/36, 그 위에서 2/36, 아래에서 0" });
    const sg = asm('slice', root, { title: "조각 L = i", sub: "결합 PMF의 한 행: 합이 1이 되도록 비율을 맞춘 H의 조건부 PMF" });
    const cells = [];
    for (const i of M.FACES) for (const j of M.FACES) {
      const p = M.joint(i, j); if (!p) continue;
      const h = p * Hs, c = at(i, j);
      const a = part(jg, box(C * 0.7, h, C * 0.7), { pal: 'base', tone: 'mid', pos: [c.x, h / 2, c.z], name: `P(L = ${i}, H = ${j}) = ${i === j ? 1 : 2}/36` });
      const b = part(sg, box(C * 0.72, h + 0.02, C * 0.72), { pal: 'red', tone: 'hi', pos: [c.x, h / 2, c.z], name: `P(L = ${i}, H = ${j}) = ${i === j ? 1 : 2}/36` });
      a.userData.home = b.userData.home = null; cells.push({ i, a, b });
    }
    // the marginals: H's at the back (summing each column), L's at the right (summing each row)
    const mg = asm('margH', root, { title: "H의 주변 PMF", sub: "결합 PMF의 각 열을 더한 값: (2j − 1)/36" });
    const lg = asm('margL', root, { title: "L의 주변 PMF", sub: "결합 PMF의 각 행을 더한 값: (13 − 2i)/36" });
    const Ms = 36 * 0.2;
    M.FACES.forEach((v, k) => {
      const hh = M.PH[k] * Ms, ch = at(0, v).add(V(0, 0, -0.6)); const a = part(mg, box(C * 0.7, hh, 0.3), { pal: 'blue', tone: 'mid', pos: [ch.x, hh / 2, ch.z], name: `P(H = ${v}) = ${2 * v - 1}/36` }); a.userData.home = null;
      const hl = M.PL[k] * Ms, cl = at(v, 7).add(V(0.6, 0, 0)); const b = part(lg, box(0.3, hl, C * 0.7), { pal: 'blue', tone: 'mid', pos: [cl.x, hl / 2, cl.z], name: `P(L = ${v}) = ${13 - 2 * v}/36` }); b.userData.home = null;
      labels.push(small(`${v}`, () => at(6.75, v)), small(`${v}`, () => at(v, 0.35)));
    });
    labels.push(mark("<i>H</i>, 큰 수", () => at(7.5, 3.5)), mark("<i>L</i>, 작은 수", () => at(3.5, -0.9).add(V(-0.6, 0, 0))),
      mark(grey('P(<i>H</i> = <i>j</i>)'), () => at(0, 6).add(V(1.1, 1.7, -0.6))), mark(grey('P(<i>L</i> = <i>i</i>)'), () => at(6, 7).add(V(1.0, 1.0, 0.4))));
    // the conditional PMF of H given L = i, on a board to the right
    const B = pmfBoard(root, labels, { at: [ST.grid + 6.0, 0.2, 0], xs: M.FACES, ymax: 1, unit: [0.62, 3.2], grid: 0.1, tick: 0.2, xName: 'h', yName: 'P(<i>H</i> = <i>h</i> | <i>L</i> = <i>i</i>)' });
    const cg = asm('cond', root, { title: "H의 조건부 PMF", sub: "L = i가 주어졌을 때: 그 조각을 P(L = i)로 나눈 값" });
    const cb = bars(B, cg, 6, { pal: 'red', opacity: 1, name: 'P(H = h | L = i)' });
    let i = 1;
    labels.push(live(() => B.P(3, 0).add(V(0, -1.2, 0)), () => `<i>L</i> = ${i}이 주어졌을 때: E(<i>H</i> | <i>L</i> = ${i}) = ${f(M.E_H_GIVEN_L[i - 1], 2)}`, 'board'));
    ups.push(s => {
      i = M.sliceOf(M.clk(s, 'grid')) + 1;
      cells.forEach(o => { o.b.visible = o.i === i; });
      const ph = M.condH(i); cb.set(ph.map((p, k) => [B.vx(k + 1) - 0.25, B.vx(k + 1) + 0.25, p]));
    });
  }

  // ---------- 5.3 a standard bivariate normal cloud, its correlation ρ sweeping; Var(X + Y) = 2 + 2ρ beside it ----------
  {
    const x0 = ST.cloud, Cl = M.CLOUD;
    const A = graphBoard(root, { at: [x0 - 3.2, 3.4, 0], x: [-3, 3], y: [-3, 3], unit: 1.0, grid: [1, 1], ticks: [1, 1] });
    named(labels, A, { xName: '', yName: '' });
    labels.push(mark("<i>X</i>", () => A.P(3, 0).add(V(0.35, 0.2, 0))), mark("<i>Y</i>", () => A.P(0, 3).add(V(0.25, 0.25, 0))));
    const pg = asm('points', root, { title: "(X, Y)의 추출 400개", sub: "X와 Y는 각각 N(0, 1)이며 상관계수는 ρ" });
    const sw = swarm(pg, Cl.n, 0.065, 'red', "추출 하나", 'hi');
    const lg = asm('rhoLine', root, { title: "직선 y = ρx", sub: "X로부터 Y를 가장 잘 추측하기: E(Y | X = x) = ρx" });
    const ln = rod(lg, { r: 0.04, pal: 'blue', name: "y = ρx" });
    const V2 = graphBoard(root, { at: [x0 + 3.9, 0.9, 0], x: [-1, 1], y: [0, 4], unit: [2.4, 1.15], grid: [0.25, 0.5], ticks: [0.5, 1] });
    named(labels, V2, { xName: 'ρ', yName: "Var(<i>X</i> + <i>Y</i>) = 2 + 2ρ" });
    const vg = asm('varsum', root, { title: 'Var(X + Y)', sub: "Var X + Var Y + 2 Cov(X, Y) = 2 + 2ρ" });
    curve(V2, vg, r => 2 + 2 * r, -1, 1, { r: 0.04, pal: 'blue', name: 'Var(X + Y)' });
    const vd = dot(vg, { pal: 'red', r: 0.13, name: "지금의 Var(X + Y)" });
    let r = 0;
    labels.push(live(() => A.P(-3, 3).add(V(1.5, 0.6, 0)), () => `ρ = ${f(r)}   표본 <i>r</i> = ${f(M.corrOf(r))}`, 'board'));
    const tmp = V();
    ups.push(s => {
      r = M.rhoAt(M.clk(s, 'cloud'));
      sw.begin(); for (let k = 0; k < Cl.n; k++) { const x = M.Z1[k], y = M.yOf(k, r); if (Math.abs(x) < 3 && Math.abs(y) < 3) sw.put(tmp.copy(A.P(x, y, 0.1))); } sw.end();
      const e = Math.min(3, 3 / Math.max(Math.abs(r), 1e-6)); setRod(ln, A.P(-e, -e * r, 0.06), A.P(e, e * r, 0.06));
      putAt(V2, vd, r, 2 + 2 * r, 0.08);
    });
  }

  // ---------- 5.4 convolution: pairs (U1, U2) in the unit square, the line u1 + u2 = t, and the triangle density ----------
  {
    const x0 = ST.conv, S = 5.2;
    const Q = graphBoard(root, { at: [x0 - 7.4, 0.8, 0], x: [0, 1], y: [0, 1], unit: S, grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    named(labels, Q, { xName: "<i>U</i><sub>1</sub>", yName: "<i>U</i><sub>2</sub>" });
    const qg = asm('pairs', root, { title: "쌍 (U₁, U₂) 400개", sub: "독립인 Unif(0, 1): 정사각형 위에 고르게 퍼짐" });
    const lo = swarm(qg, M.CONV.n, 0.06, 'red', "U₁ + U₂ ≤ t인 쌍", 'hi'), hi = swarm(qg, M.CONV.n, 0.06, 'blue', "U₁ + U₂ > t인 쌍");
    const lg = asm('tline', root, { title: "직선 u₁ + u₂ = t", sub: "그 아래에서 T ≤ t: t ≤ 1이면 삼각형, 그 뒤에는 모서리 하나를 뺀 전부" });
    const ln = rod(lg, { r: 0.045, pal: 'ink', name: "u₁ + u₂ = t" });
    const T = graphBoard(root, { at: [x0 + 0.4, 0.8, 0], x: [0, 2], y: [0, 1], unit: [3.4, 4.6], grid: [0.25, 0.1], ticks: [0.5, 0.2] });
    named(labels, T, { xName: "<i>t</i>", yName: "<i>T</i> = <i>U</i><sub>1</sub> + <i>U</i><sub>2</sub>의 밀도" });
    const tg = asm('tri', root, { title: "T의 밀도", sub: "평평한 밀도 두 개의 합성곱: 삼각형" });
    curve(T, tg, M.triPdf, 0, 2, { r: 0.045, name: "f_T(t)" });
    const ag = asm('tarea', root, { title: 'P(T ≤ t)', sub: "t까지 삼각형 아래의 넓이" });
    const reg = region(T, ag, { pal: 'red', opacity: 0.45, name: 'P(T ≤ t)' });
    const edge = rod(ag, { r: 0.03, pal: 'red', name: 't' });
    let t = 0;
    labels.push(live(() => T.P(1.55, 0.92), () => `<i>t</i> = ${f(t)}<br>P(<i>T</i> ≤ <i>t</i>) = ${f(M.triCdf(t), 3)}<br>쌍의 비율 ${f(M.belowShare(t), 3)}`, 'board'));
    const tmp = V();
    ups.push(s => {
      t = M.tAt(M.clk(s, 'conv'));
      lo.begin(); hi.begin(); M.UV.forEach(([a, b]) => (a + b <= t ? lo : hi).put(tmp.copy(Q.P(a, b, 0.1)))); lo.end(); hi.end();
      const p = t <= 1 ? [t, 0] : [1, t - 1], q = t <= 1 ? [0, t] : [t - 1, 1]; setRod(ln, Q.P(...p, 0.15), Q.P(...q, 0.15));
      reg.set(() => 0, M.triPdf, 0, t); setRod(edge, T.P(t, 0, 0.05), T.P(t, M.triPdf(t), 0.05));
    });
  }

  // ---------- 5.5 roll a die X, flip X coins, Y = heads: the trials, E(Y | X) = X/2, and E(Y) = 1.75 ----------
  {
    const x0 = ST.adam, A = M.ADAM;
    const B = graphBoard(root, { at: [x0 - 5.6, 0.6, 0], x: [0, 7], y: [0, 6], unit: [1.25, 0.8], grid: [1, 1], ticks: [1, 1] });
    named(labels, B, { xName: "<i>X</i>, 주사위", yName: "<i>Y</i>, 앞면" });
    const tg = asm('trials', root, { title: "지금까지의 시행", sub: "시행마다 점 하나, (X, Y)에 놓고 겹치지 않도록 옆으로 조금 옮김" });
    const sw = swarm(tg, A.n, 0.075, 'blue', "한 시행", 'mid');
    const eg = asm('condmean', root, { title: "E(Y | X) = X/2", sub: "주사위가 주어지면 Y는 Bin(X, 1/2)" });
    M.FACES.forEach(x => setRod(rod(eg, { r: 0.05, pal: 'red', name: `E(Y | X = ${x}) = ${x / 2}` }), B.P(x - 0.4, x / 2, 0.2), B.P(x + 0.4, x / 2, 0.2)));
    const mg = asm('mean', root, { title: "E(Y) = 1.75", sub: "아담의 법칙: 주사위에 대한 X/2의 평균" });
    setRod(rod(mg, { r: 0.03, pal: 'ink', name: "E(Y) = 1.75" }), B.P(0, M.E_Y, 0.15), B.P(7, M.E_Y, 0.15));
    const ag = asm('avg', root, { title: "지금까지 Y의 평균", sub: "1.75 근처에 가까워짐" });
    const av = rod(ag, { r: 0.04, pal: 'blue', name: "지금까지의 평균" });
    // this trial: the die and its coins, above the board
    const cg = asm('coins', root, { title: "이번 시행", sub: "주사위와 그 수만큼의 동전: 빨간색은 앞면" });
    const die = part(cg, box(0.9, 0.9, 0.9, 0.12), { pal: 'base', tone: 'mid', pos: [x0 - 5.0, 7.3, 0], name: "주사위" });
    const heads = M.FACES.map(k => ball(cg, 0.32, 'red', "앞면")), tails = M.FACES.map(k => ball(cg, 0.32, 'paper', "뒷면"));
    const jit = k => ((k * 0.6180339887) % 1 - 0.5) * 0.6;
    let k = 1;
    labels.push(live(() => die.position.clone().add(V(0, 0, 0.6)), () => `${M.TRIALS[k - 1].x}`, 'vec'),
      live(() => B.P(7, 6).add(V(-1.4, 1.45, 0)), () => { const t = M.TRIALS[k - 1]; return `시행 ${k}: <i>X</i> = ${t.x}, <i>Y</i> = ${t.y}<br>지금까지 <i>Y</i>의 평균 ${f(M.meanY(k), 3)}`; }, 'board'),
      mark(grey("E(<i>Y</i>) = 1.75"), () => B.P(7, M.E_Y).add(V(0.9, 0, 0))));
    const tmp = V();
    ups.push(s => {
      k = M.trialAt(M.clk(s, 'adam'));
      sw.begin(); for (let q = 0; q < k; q++) { const t = M.TRIALS[q]; sw.put(tmp.copy(B.P(t.x + jit(q), t.y + jit(q * 7 + 3) * 0.5, 0.1))); } sw.end();
      const t = M.TRIALS[k - 1];
      M.FACES.forEach((_, q) => { const on = q < t.x, hd = on && t.coins[q]; heads[q].visible = hd; tails[q].visible = on && !hd; heads[q].position.set(x0 - 3.6 + q * 0.85, 7.3, 0); tails[q].position.copy(heads[q].position); });
      const m = M.meanY(k); setRod(av, B.P(0, m, 0.18), B.P(7, m, 0.18));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
