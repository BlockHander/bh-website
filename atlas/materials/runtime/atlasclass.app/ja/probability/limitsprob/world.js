// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Color code: red is the true probability or the quantity being bounded (a tail, a running mean, the bars past a
// cut); blue is the bound, the other paths, or the other view (the exact PMF against the normal). Graph paper from
// the kit. Every random draw comes from model.js (seeded).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, bars, region, V } from '../kit.js';
import { mark, live, small, grey, named } from '../prob.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { ineq: 0, lln: 30, mgf: 60, clt: 90, approx: 120 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

  // ---------- 6.1 Markov's bound against the true tail of Expo(1) ----------
  {
    const x0 = ST.ineq;
    const A = graphBoard(root, { at: [x0 - 9.4, 1.0, 0], x: [0, 6], y: [0, 1], unit: [1.4, 4.4], grid: [0.5, 0.1], ticks: [1, 0.2] });
    named(labels, A, { xName: 'x', yName: "密度 e<sup>−<i>x</i></sup>" });
    const dg = asm('edens', root, { title: 'Expo(1)', sub: "平均 1 の非負の変数" });
    curve(A, dg, x => Math.exp(-x), 0, 6, { r: 0.045, name: "e^(−x)" });
    setRod(rod(dg, { r: 0.025, pal: 'dark', name: "平均、1" }), A.P(1, 0, 0.03), A.P(1, 1, 0.03));
    const tg = asm('etail', root, { title: 'P(X ≥ a)', sub: "真の裾：e^(−a)" });
    const reg = region(A, tg, { pal: 'red', opacity: 0.45, name: 'P(X ≥ a)' });
    const edge = rod(tg, { r: 0.03, pal: 'red', name: 'a' });
    const C = graphBoard(root, { at: [x0 + 1.4, 1.0, 0], x: [0, 5], y: [0, 1], unit: [1.6, 4.4], grid: [0.5, 0.1], ticks: [1, 0.2] });
    named(labels, C, { xName: 'a', yName: "P(<i>X</i> ≥ <i>a</i>) とその上界" });
    const bg = asm('bound', root, { title: "マルコフの上界、E(X)/a", sub: "平均 1 のすべての非負の X で成り立つ：裾より下になることはない" });
    curve(C, bg, a => 1 / a, 1, 5, { r: 0.045, pal: 'blue', name: "1/a" });
    const cg = asm('truth', root, { title: "真の裾", sub: "e^(−a)、上界よりずっと下" });
    curve(C, cg, a => Math.exp(-a), 0, 5, { r: 0.045, pal: 'red', name: "e^(−a)" });
    const db = dot(bg, { pal: 'blue', r: 0.12, name: "a での上界" }), dt = dot(cg, { pal: 'red', r: 0.12, name: "a での裾" });
    const gap = rod(bg, { r: 0.02, pal: 'dark', name: "その差" });
    let a = 1;
    labels.push(mark(grey('mean'), () => A.P(1, 1).add(V(0, 0.3, 0))),
      live(() => C.P(5, 1).add(V(-1.6, 0.35, 0)), () => `<i>a</i> = ${f(a)}<br>上界 1/<i>a</i> = ${f(1 / a, 3)}<br>真の値 e<sup>−<i>a</i></sup> = ${f(Math.exp(-a), 3)}`, 'board'));
    ups.push(s => {
      a = M.aAt(M.clk(s, 'ineq'));
      reg.set(() => 0, x => Math.exp(-x), a, 6); setRod(edge, A.P(a, 0, 0.05), A.P(a, Math.exp(-a), 0.05));
      putAt(C, db, a, 1 / a, 0.08); putAt(C, dt, a, Math.exp(-a), 0.08); setRod(gap, C.P(a, Math.exp(-a), 0.05), C.P(a, 1 / a, 0.05));
    });
  }

  // ---------- 6.2 running means of die rolls: five paths settling on 3.5 ----------
  {
    const x0 = ST.lln, L = M.LLN, uy = 1.7;
    const B = graphBoard(root, { at: [x0 - 6.2, 1.0 - 2 * uy, 0], x: [0, L.n], y: [2, 5], unit: [0.025, uy], grid: [50, 0.25], ticks: [100, 0.5] });
    named(labels, B, { xName: "振った回数 <i>n</i>", yName: "ここまでの目の移動平均" });
    const pg = asm('paths', root, { title: "ほかの 4 本", sub: "それぞれ独自の振りの列" });
    const rg = asm('path', root, { title: "1回の試行", sub: "公正なサイコロを最初の n 回振った平均" });
    const lines = M.PATHS.map((_, p) => liveCurve(B, p ? pg : rg, { n: 220, r: p ? 0.025 : 0.04, pal: p ? 'blue' : 'red', name: p ? "別の列" : "この列" }));
    const mg = asm('mu', root, { title: "μ = 3.5", sub: "どの列の平均も落ち着く値" });
    setRod(rod(mg, { r: 0.035, pal: 'ink', name: "μ = 3.5" }), B.P(0, 3.5, 0.02), B.P(L.n, 3.5, 0.02));
    let n = 1;
    labels.push(mark("μ = 3.5", () => B.P(L.n, 3.5).add(V(0.7, 0, 0))),
      live(() => B.P(L.n, 5).add(V(-1.8, 0.5, 0)), () => `<i>n</i> = ${n}<br>この列 ${f(M.PATHS[0][n - 1], 3)}`, 'board'));
    ups.push(s => {
      n = M.llnN(M.clk(s, 'lln'));
      lines.forEach((ln, p) => { const P = M.PATHS[p]; ln.visible = n > 1; if (n > 1) ln.set(x => P[Math.min(n, Math.max(1, Math.round(x))) - 1], 1, n); });
    });
  }

  // ---------- 6.3 the MGF of Expo(1), 1/(1 − t), with the tangent whose slope at 0 is the mean ----------
  {
    const x0 = ST.mgf;
    const B = graphBoard(root, { at: [x0 - 1.0, 1.0, 0], x: [-1.5, 1], y: [0, 4], unit: [3.4, 1.3], grid: [0.25, 0.5], ticks: [0.5, 1] });
    named(labels, B, { xName: 't', yName: "<i>M</i>(<i>t</i>) = E(e<sup><i>tX</i></sup>)" });
    const eg = asm('mgfe', root, { title: 'M(t) = 1/(1 − t)', sub: "Expo(1) の MGF：t < 1 で有限" });
    curve(B, eg, M.mgfE, -1.5, 0.75, { r: 0.045, name: "1/(1 − t)" });
    setRod(rod(eg, { r: 0.02, pal: 'dark', name: "t = 1、ここで発散する" }), B.P(1, 0, 0.02), B.P(1, 4, 0.02));
    const ng = asm('mgfn', root, { title: "e^(t²/2)", sub: "比較のための N(0, 1) の MGF：0 での傾きが平均で、0" });
    curve(B, ng, M.mgfN, -1.5, 1, { r: 0.035, pal: 'blue', name: "e^(t²/2)" });
    const tg = asm('tangent', root, { title: "M の傾き", sub: "M′(t) = 1/(1 − t)²：t = 0 では E(X) = 1" });
    const tl = rod(tg, { r: 0.04, pal: 'red', name: "接線" }), td = dot(tg, { pal: 'red', r: 0.12, name: 'M(t)' });
    let t = 0;
    labels.push(mark("<i>t</i> = 1", () => B.P(1, 4).add(V(0, 0.3, 0))),
      live(() => B.P(-1.5, 4).add(V(1.9, -0.4, 0)), () => `<i>t</i> = ${f(t)}<br><i>M</i>(<i>t</i>) = ${f(M.mgfE(t), 3)}<br>傾き <i>M</i>′(<i>t</i>) = ${f(M.dmgfE(t), 3)}`, 'board'),
      mark(grey("<i>M</i>′(0) = 1 = E(<i>X</i>)<br><i>M</i>″(0) = 2 = E(<i>X</i>²)<br><i>M</i><sup>(<i>n</i>)</sup>(0) = <i>n</i>! = E(<i>X</i><sup><i>n</i></sup>)"), () => B.P(1, 1.2).add(V(1.9, 0, 0)), 'board'));
    ups.push(s => {
      t = M.tAt(M.clk(s, 'mgf'));
      const y = M.mgfE(t), k = M.dmgfE(t), h = 0.45 / Math.sqrt(1 + (k * 1.3 / 3.4) ** 2);
      setRod(tl, B.P(t - h, y - k * h, 0.06), B.P(t + h, y + k * h, 0.06)); putAt(B, td, t, y, 0.08);
    });
  }

  // ---------- 6.4 the CLT: the sum of n dice, standardized, against the normal density ----------
  {
    const x0 = ST.clt, N = 30 * 5 + 1;
    const B = graphBoard(root, { at: [x0 - 0.6, 1.0, 0], x: [-4, 4], y: [0, 0.45], unit: [1.45, 10], grid: [0.5, 0.05], ticks: [1, 0.1] });
    named(labels, B, { xName: "<i>z</i> = (<i>S</i><sub><i>n</i></sub> − 3.5<i>n</i>)/(σ√<i>n</i>)", yName: 'density' });
    const hg = asm('sumpmf', root, { title: "n 個のサイコロの和", sub: "その正確な PMF を標準化し、密度として描いたもの" });
    const hb = bars(B, hg, N, { pal: 'blue', opacity: 1, name: 'P(Sₙ = s)' });
    const ng = asm('phi', root, { title: "標準正規分布", sub: "n が大きくなるにつれて標準化した和が近づくもの" });
    curve(B, ng, M.normPdf, -4, 4, { r: 0.045, pal: 'red', name: "φ(z)" });
    let n = 1;
    labels.push(live(() => B.P(-4, 0.45).add(V(1.6, -0.2, 0)), () => `<i>n</i> = ${n} ${n === 1 ? 'die' : 'dice'}`, 'board'));
    ups.push(s => {
      n = M.nAt(M.clk(s, 'clt'));
      const p = M.PMFS[n], sd = Math.sqrt(M.D_VAR * n), w = 1 / sd;
      hb.set(p.map((q, i) => { const z = (i + n - 3.5 * n) / sd; return Math.abs(z) > 4 ? [0, 0, 0] : [z - w * 0.42, z + w * 0.42, q * sd]; }));
    });
  }

  // ---------- 6.5 Bin(100, 1/2) against N(50, 5²): P(X ≥ cut), with the continuity correction ----------
  {
    const x0 = ST.approx, A = M.APX;
    const B = graphBoard(root, { at: [x0 - 6.4 - 30 * 0.31, 1.0, 0], x: [30, 70], y: [0, 0.085], unit: [0.31, 58], grid: [5, 0.01], ticks: [10, 0.02] });
    named(labels, B, { xName: "<i>k</i>、100 回のコイン投げでの表の回数", yName: 'probability' });
    const bg = asm('binbars', root, { title: 'Bin(100, 1/2)', sub: "正確な PMF" });
    const lo = bars(B, bg, 41, { pal: 'blue', opacity: 1, name: "P(X = k)、境界より下" });
    const tg = asm('binTail', root, { title: "P(X ≥ 境界)、正確な値", sub: "赤い棒を足し合わせたもの" });
    const hi = bars(B, tg, 41, { pal: 'red', opacity: 1, name: "P(X = k)、境界以上" });
    const ng = asm('ncurve', root, { title: 'N(50, 5²)', sub: "同じ平均 np と分散 np(1 − p) をもつ正規分布" });
    curve(B, ng, k => M.normPdf(k, M.A_MU, M.A_SD), 30, 70, { r: 0.04, name: "正規密度" });
    const ag = asm('narea', root, { title: "境界 − ½ より先の正規分布の面積", sub: "連続性の補正：各棒は k − ½ から k + ½ まで" });
    const reg = region(B, ag, { pal: 'red', opacity: 0.3, name: "正規分布の面積" });
    let c = A.cut;
    labels.push(live(() => B.P(70, 0.085).add(V(-2.2, 0.5, 0)), () => `P(<i>X</i> ≥ ${c})<br>正確な値 ${f(M.exactGE(c), 4)}<br>正規近似、補正あり ${f(M.ccGE(c), 4)}<br>正規近似、補正なし ${f(M.rawGE(c), 4)}`, 'board'));
    ups.push(s => {
      c = M.cutAt(M.clk(s, 'approx'));
      const r = Array.from({ length: 41 }, (_, i) => 30 + i);
      lo.set(r.map(k => k < c ? [k - 0.4, k + 0.4, M.binomPdf(k, A.n, A.p)] : [0, 0, 0]));
      hi.set(r.map(k => k >= c ? [k - 0.4, k + 0.4, M.binomPdf(k, A.n, A.p)] : [0, 0, 0]));
      reg.set(() => 0, k => M.normPdf(k, M.A_MU, M.A_SD), c - 0.5, 70);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
