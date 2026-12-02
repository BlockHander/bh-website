// The figure: graph paper per page, spread along +x. One matrix, A = [[4, 1], [2, 3]], runs through the chapter:
// most vectors it turns, two directions it only stretches.
// Color code: red is the thing the page is about (Ax, the eigen-cell, the orbit, the state); blue is the eigen
// directions and the steady state. Ink is x and what stays put.
//   open    x round the circle, Ax round the ellipse              eig     a fan of vectors: two only stretch (5.1)
//   char    det(A − λI) as an area, and as a graph (5.2)            diag    the eigen-cell stretched 5 by 2 (5.3)
//   cplx    a rotation-scaling matrix spirals in (5.4)               markov  the weather settles to 5/6 sunny (5.5)
import * as THREE from 'three';
import { dot, putAt } from '../kit.js';
import { board, setVec, lineThrough, quad, loop, path, rod, setRod, arrow, V } from '../la.js';
import * as M from './model.js';

export const SPOT = { open: [0, 0], eig: [30, 0], char: [60, 0], diag: [90, 0], cplx: [120, 0], markov: [150, 0] };
const ARR = { r: 0.026, head: 0.14, headR: 0.065 };
const THIN = { r: 0.016, head: 0.11, headR: 0.05 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  const eigLines = (S, g) => { for (const [v, nm] of [[M.V1, "λ = 5 的直线"], [M.V2, "λ = 2 的直线"]]) lineThrough(S, g, { pal: 'blue', tone: 'lo', r: 0.012, name: nm }).set([0, 0], v, 0.02); };

  // ---------- opener: x round the circle, Ax round the ellipse ----------
  {
    const S = board(root, { c: SPOT.open, x: [-5.4, 5.4], y: [-5.4, 5.4], unit: 0.6, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gc = asm('oCircle', root, { title: "单位圆和它的像", sub: "A 把圆变成椭圆" });
    loop(S, gc, 96, { r: 0.012, pal: 'dark', tone: 'mid', name: "单位圆" }).set(M.CIRCLE);
    loop(S, gc, 96, { r: 0.014, pal: 'red', tone: 'mid', name: "它在 A 下的像" }).set(M.ELLIPSE);
    const ge = asm('oEig', root, { title: "两个特征方向", sub: "沿 ⟨1, 1⟩ 和 ⟨1, −2⟩,Ax 与 x 共线" });
    eigLines(S, ge);
    const gx = asm('oX', root, { title: "x 和 Ax", sub: "x 转动;Ax 时而超前、时而落后,只有在蓝色直线上例外" });
    const xa = arrow(gx, 'ink', { ...THIN, name: 'x' }), ax = arrow(gx, 'red', { ...ARR, name: "Ax" });
    updates.push(s => { const x = M.circ(M.phase('open', s)), y = M.app(M.A, x); setVec(S, xa, 0, 0, ...x, 0.1); setVec(S, ax, 0, 0, ...y, 0.08); });
    mark("<b>x</b>", () => { const x = M.circ(M.phase('open', now)); return S.P(x[0] * 1.35, x[1] * 1.35); }, 'vec');
    mark("<i>A</i><b>x</b>", () => { const y = M.app(M.A, M.circ(M.phase('open', now))); return S.P(y[0] * 1.1 + 0.2, y[1] * 1.1 + 0.2); }, "vec red");
  }

  // ---------- 5.1 a fan of vectors: two directions only stretch ----------
  {
    const S = board(root, { c: SPOT.eig, x: [-5.4, 5.4], y: [-5.4, 5.4], unit: 0.6, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gl = asm('eLines', root, { title: "特征空间", sub: "⟨1, 1⟩ 的所有倍数(λ = 5)和 ⟨1, −2⟩ 的所有倍数(λ = 2)" });
    eigLines(S, gl);
    const gf = asm('eFan', root, { title: "十二个向量,被 A 带动", sub: "每一个一边拉伸一边转向" });
    const fan = M.FAN.map(() => arrow(gf, 'dark', { ...THIN, tone: 'mid', name: "一个向量,被 A 带动" }));
    const gv = asm('eVecs', root, { title: "本征矢量", sub: "它们留在各自的直线上:沿 ⟨1, 1⟩ 乘 5,沿 ⟨1, −2⟩ 乘 2" });
    const ev = M.EIG.map((_, i) => arrow(gv, i < 2 ? 'red' : 'blue', { ...ARR, name: i < 2 ? "特征向量,λ = 5" : "特征向量,λ = 2" }));
    updates.push(s => {
      const B = M.eigAt(M.phase('eig', s));
      M.FAN.forEach((v, i) => setVec(S, fan[i], 0, 0, ...M.app(B, v), 0.06));
      M.EIG.forEach((v, i) => setVec(S, ev[i], 0, 0, ...M.app(B, v), 0.1));
    });
    mark("λ = 5", () => S.P(4.1, 3.4), "vec red"); mark("λ = 2", () => S.P(2.6, -4.6), "vec blue");
  }

  // ---------- 5.2 det(A − λI): an area, and a parabola ----------
  {
    const c = SPOT.char;
    const S = board(root, { c: [c[0] - 3.1, c[1]], x: [-2.5, 5.5], y: [-3.5, 5.5], unit: 0.6, grid: [0.5, 0.5], ticks: [1, 1] });
    const G = board(root, { c: [c[0] + 3.4, c[1]], x: [-0.5, 6.5], y: [-3, 10.5], unit: 0.8, k: 0.42, grid: [0.5, 1], ticks: [1, 2] });
    labels.push(...S.labels, ...G.labels);
    const gp = asm('cPar', root, { title: "以 A − λI 的两列为边的平行四边形", sub: "它的带符号面积是 det(A − λI)" });
    const pg = quad(S, gp, { pal: 'red', opacity: 0.22, name: "A − λI 的平行四边形" });
    const c1 = arrow(gp, 'ink', { ...THIN, name: "A − λI 的第 1 列" }), c2 = arrow(gp, 'ink', { ...THIN, name: "A − λI 的第 2 列" });
    const gg = asm('cGraph', root, { title: "p(λ) = λ² − 7λ + 10", sub: "特征多项式:在 λ = 2 和 λ = 5 处为零" });
    path(G, gg, 60, { r: 0.018, pal: 'dark', tone: 'hi', name: "特征多项式" }).set(M.PGRAPH);
    const gd = asm('cLam', root, { title: "λ,从 0 滑到 6", sub: "面积为 0 的地方,A − λI 把平面压扁:λ 是特征值" });
    const ld = dot(gd, { pal: 'red', r: 0.1, name: "点 (λ, p(λ))" }), drop = rod(gd, { r: 0.01, pal: 'red', tone: 'lo', name: 'λ' });
    for (const l of [M.L2, M.L1]) putAt(G, dot(gd, { pal: 'blue', r: 0.08, name: `根 λ = ${l}` }), l, 0, 0.05);
    updates.push(s => {
      const l = M.lamAt(M.phase('char', s)), B = M.minusL(l), a = [B[0][0], B[1][0]], b = [B[0][1], B[1][1]];
      pg.set([[0, 0], a, M.add(a, b), b]); setVec(S, c1, 0, 0, ...a, 0.06); setVec(S, c2, 0, 0, ...b, 0.06);
      putAt(G, ld, l, M.charP(l), 0.08); setRod(drop, G.P(l, 0, 0.03), G.P(l, M.charP(l), 0.03));
    });
    mark("<i>λ</i>", () => G.P(6.6, -0.6), "vec grey"); mark("<i>p</i>(<i>λ</i>)", () => G.P(0.5, 10.2), "vec grey");
  }

  // ---------- 5.3 A = PDP⁻¹: the eigen-cell is stretched 5 by 2 ----------
  {
    const S = board(root, { c: SPOT.diag, x: [-1.5, 4.5], y: [-2.5, 3.5], unit: 0.95, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gl = asm('dLines', root, { title: "特征向量所在的直线", sub: "使 A 成为对角矩阵的那个坐标系的坐标轴" });
    eigLines(S, gl);
    const gc = asm('dCell', root, { title: "以 ½v₁ 和 ½v₂ 为边的单元格", sub: "A 沿 v₁ 把它拉伸为 5 倍,沿 v₂ 拉伸为 2 倍,没有剪切" });
    const ghost = quad(S, gc, { pal: 'dark', opacity: 0.06, name: "变换前的单元格", edge: 'dark', r: 0.01 });
    const h = M.CELL, p = M.scale(h, M.V1), q = M.scale(h, M.V2);
    ghost.set([[0, 0], p, M.add(p, q), q]);
    const cell = quad(S, gc, { pal: 'red', opacity: 0.2, name: "被 A 带动的单元格" });
    const gv = asm('dVecs', root, { title: "v₁ 和 v₂,被带动", sub: "Av₁ = 5v₁,Av₂ = 2v₂:D = diag(5, 2)" });
    const a1 = arrow(gv, 'red', { ...ARR, name: "v₁(缩小为 ½)" }), a2 = arrow(gv, 'blue', { ...ARR, name: "v₂(缩小为 ½)" });
    updates.push(s => {
      const B = M.diagAt(M.phase('diag', s)), P1 = M.app(B, p), P2 = M.app(B, q);
      cell.set([[0, 0], P1, M.add(P1, P2), P2]); setVec(S, a1, 0, 0, ...P1, 0.1); setVec(S, a2, 0, 0, ...P2, 0.1);
    });
  }

  // ---------- 5.4 complex eigenvalues: a spiral ----------
  {
    const S = board(root, { c: SPOT.cplx, x: [-3.4, 3.6], y: [-3, 3.2], unit: 0.95, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const go = asm('xOrbit', root, { title: "x₀, Cx₀, C²x₀, …", sub: "每一步转 32°,并缩小为原来的 0.943" });
    const pts = M.ORBIT.map((_, k) => dot(go, { pal: k ? 'dark' : 'ink', r: k ? 0.06 : 0.09, name: k ? `C^${k}x₀` : "x₀" }));
    const trail = path(S, go, M.STEPS, { r: 0.012, pal: 'dark', tone: 'mid', name: "轨道" });
    const gx = asm('xNow', root, { title: "当前状态", sub: "它的长度每一步减小为原来的 |λ| = 0.943 倍" });
    const xa = arrow(gx, 'red', { ...ARR, name: "Cᵏx₀" });
    updates.push(s => {
      const k = M.orbitAt(M.phase('cplx', s));
      pts.forEach((d, i) => { d.visible = i <= k; if (d.visible) putAt(S, d, ...M.ORBIT[i], 0.06); });
      trail.set(M.ORBIT.slice(0, k + 1)); setVec(S, xa, 0, 0, ...M.ORBIT[k], 0.1);
    });
  }

  // ---------- 5.5 a Markov chain settles ----------
  {
    const S = board(root, { c: SPOT.markov, x: [-0.15, 1.15], y: [-0.15, 1.15], unit: 4.2, grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    labels.push(...S.labels);
    const gl = asm('mLine', root, { title: "概率向量", sub: "晴 + 雨 = 1:从 ⟨1, 0⟩ 到 ⟨0, 1⟩ 的线段" });
    const seg = rod(gl, { r: 0.016, pal: 'dark', tone: 'mid', name: "概率向量" }); setRod(seg, S.P(1, 0, 0.03), S.P(0, 1, 0.03));
    const gq = asm('mSteady', root, { title: "稳态 q = ⟨5/6, 1/6⟩", sub: "Pq = q:λ = 1 的特征向量" });
    putAt(S, dot(gq, { pal: 'blue', r: 0.1, name: "稳态" }), ...M.Q, 0.07);
    const gs = asm('mDays', root, { title: "逐日变化,从雨天开始", sub: "x₀ = ⟨0, 1⟩,x₁ = ⟨0.5, 0.5⟩,x₂ = ⟨0.7, 0.3⟩,…" });
    const days = M.STATES.map((_, k) => dot(gs, { pal: 'dark', r: 0.06, name: `第 ${k} 天` }));
    const gx = asm('mNow', root, { title: "今天的预测", sub: "与 q 的差距每天缩小为原来的 0.4 倍" });
    const xa = arrow(gx, 'red', { ...ARR, name: "xₖ" });
    updates.push(s => {
      const k = M.dayAt(M.phase('markov', s));
      days.forEach((d, i) => { d.visible = i <= k; if (d.visible) putAt(S, d, ...M.STATES[i], 0.06); });
      setVec(S, xa, 0, 0, ...M.STATES[k], 0.09);
    });
    mark('sunny', () => S.P(1.1, 0.07), "vec grey"); mark('rainy', () => S.P(-0.1, 1.12), "vec grey"); mark("<b>q</b>", () => S.P(M.Q[0] + 0.05, M.Q[1] + 0.07), "vec blue");
  }

  return { labels, update(s) { now = s; for (const u of updates) u(s); } };
}
