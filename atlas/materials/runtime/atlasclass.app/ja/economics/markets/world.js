// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Every market is drawn
// on graph paper from the calculus kit as the AP exam draws it: P up, Q across, D and S labelled.
// Red marks what the page is about: the curve that moves, the elastic stretch, consumer surplus, the shortage or
// surplus, deadweight loss. Blue is the second thing: the inelastic stretch, producer surplus, and under a policy the
// buyers' surplus (CS) beside a grey producer surplus (PS) and a darker grey government's share (tax revenue,
// a subsidy's cost, quota rent, tariff revenue).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, region, putAt, bars, V } from '../kit.js';
import { arrow, setArrow } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { demand: 0, dshift: 28, supply: 56, ped: 84, tr: 114, pes: 146, other: 174, surplus: 206, eff: 234, change: 262, control: 296, tax: 324, incid: 352, subq: 386, trade: 414 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const usd = v => `$${v.toFixed(2)}`, n0 = v => v.toFixed(0), g2 = v => `${+v.toFixed(2)}`;
// graph paper with its lower-left corner (of the data range) at world (ox, oy)
const board = (parent, ox, oy, x, y, unit, grid, ticks = grid) =>
  graphBoard(parent, { at: [ox - x[0] * unit[0], oy - y[0] * unit[1], 0], x, y, unit, grid, ticks });
// a thin dashed line between two world points, moved with .set(a, b)
function guide(parent, color = COLOR.mid) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.12, gapSize: 0.08 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (a, b) => { pos.set([a.x, a.y, a.z, b.x, b.y, b.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); return l; };
  return l;
}
const moved = m => { m.userData.home = null; return m; };
// up from the x-axis and across to the y-axis, through a point: the dashed reading lines of every market graph
function readLines(B, parent) {
  const up = guide(parent), across = guide(parent);
  return (x, y) => { up.set(B.P(x, B.y0, 0.03), B.P(x, y, 0.03)); across.set(B.P(x, y, 0.03), B.P(B.x0, y, 0.03)); };
}
// a market board: Q across, P up; the same paper for every one-market scene (and a smaller one for side-by-side pairs)
const market = (parent, ox, oy, u = [0.066, 0.55]) => board(parent, ox, oy, [0, M.MK.qmax], [0, M.MK.pmax], u, [10, 1], [20, 2]);
const small = (parent, ox, oy) => market(parent, ox, oy, [0.05, 0.42]);
const mktLabels = (B, note = true) => [...B.tickLabels({ xName: "<i>Q</i>", yName: "<i>P</i>", skipY: [10] }),
  ...(note ? [mark("<i>P</i>($/切れ)、<i>Q</i>(週あたり千切れ)", () => B.P(50, 0).add(V(0, -1.1, 0)), 'tick')] : [])];
const D = Q => M.pd(Q), S = Q => M.ps(Q);
const setD = (cv, sh) => cv.set(Q => M.pd(Q, sh), Math.max(0, M.qd(M.MK.pmax, sh)), Math.min(M.MK.qmax, M.qd(0, sh)));
const setS = (cv, sh) => cv.set(Q => M.ps(Q, sh), Math.max(0, M.qs(0, sh)), Math.min(M.MK.qmax, M.qs(M.MK.pmax, sh)));
// supply moved up by a tax t (down for a subsidy): the price sellers need plus t
const setSt = (cv, t) => cv.set(Q => M.ps(Q) + t, Math.max(0, M.qs(-t)), Math.min(M.MK.qmax, M.qs(M.MK.pmax - t)));
// the market's two curves, drawn once, with their names
function mktCurves(B, parent, labels, { d = true, s = true, r = 0.04, pal = 'ink' } = {}) {
  if (d) { curve(B, parent, D, 0, 100, { r, pal, name: "要求" }); labels.push(mark('D', () => B.P(96, D(96)).add(V(0.2, 0.25, 0)), 'vec')); }
  if (s) { curve(B, parent, S, 0, 100, { r, pal, name: "供給" }); labels.push(mark('S', () => B.P(100, S(100)).add(V(0.25, 0, 0)), 'vec')); }
}
const axisReads = (B, q, p, cls = 'vec') => [live(() => B.P(q(), 0).add(V(0, -0.55, 0)), () => n0(q()), cls), live(() => B.P(0, p()).add(V(-0.72, 0, 0)), () => usd(p()), cls)];
const reg = (B, parent, pal, opacity, name) => region(B, parent, { pal, opacity, name });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 2.1 market demand: two groups' quantities added across at each price ----------
  {
    const B = market(root, ST.demand - 3.3, -2.7), G = M.GRP;
    const gs = asm('groups', root, { title: "2つの買い手グループ", sub: "学生と会社員、それぞれ固有の需要" });
    G.forEach((g, i) => curve(B, gs, Q => (g.a - Q) / g.b, 0, g.a, { r: 0.03, pal: 'dark', name: `${g.name[0].toUpperCase() + g.name.slice(1)}の需要` }));
    const da = moved(dot(gs, { r: 0.11, pal: 'red', name: "学生の需要量" })), db = moved(dot(gs, { r: 0.11, pal: 'blue', name: "会社員の需要量" }));
    const md = asm('mdemand', root, { title: "市場需要", sub: "各価格での2つのグループの数量の合計" });
    curve(B, md, D, 0, 100, { r: 0.045, pal: 'ink', name: "市場需要" });
    const sm = asm('sum', root, { title: "横に足し合わせる", sub: "各価格で: 学生の数量と会社員の数量の和" });
    const ra = rod(sm, { r: 0.06, pal: 'red', name: "学生の数量" }), rb = rod(sm, { r: 0.06, pal: 'blue', name: "会社員の数量" });
    const ball = moved(dot(sm, { r: 0.17, pal: 'ink', name: "価格と市場の需要量" }));
    const read = readLines(B, sm);
    let P = M.E0.P;
    const qa = () => M.qg(0, P), qb = () => M.qg(1, P);
    labels.push(...mktLabels(B),
      mark("D<sub>市場</sub>", () => B.P(88, D(88)).add(V(0.35, 0.3, 0)), 'vec'),
      // each group's name in the gap to the left of its own curve, low down where the curves fan apart
      mark(G[0].name, () => B.P(44, 1.2), "vec grey"), mark(G[1].name, () => B.P(20, 1.2), "vec grey"),
      live(() => B.P(qa() / 2, P).add(V(0, 0.45, 0)), () => n0(qa()), "vec red"),
      live(() => B.P(qa() + qb() / 2, P).add(V(0, 0.45, 0)), () => `+ ${n0(qb())}`, "vec blue"),
      ...axisReads(B, () => qa() + qb(), () => P));
    ups.push(s => {
      P = M.demP(M.clk(s, 'demand'));
      putAt(B, da, qa(), P, 0.1); putAt(B, db, qb(), P, 0.1);
      setRod(ra, B.P(0, P, 0.08), B.P(qa(), P, 0.08)); setRod(rb, B.P(qa(), P, 0.08), B.P(qa() + qb(), P, 0.08));
      putAt(B, ball, qa() + qb(), P, 0.12); read(qa() + qb(), P);
    });
  }

  // ---------- 2.1 the whole demand curve shifts; the price stays at P* ----------
  {
    const B = market(root, ST.dshift - 3.3, -2.7);
    const d0 = asm('d0', root, { title: "シフト前の需要", sub: "ピザのもとの需要" });
    curve(B, d0, D, 0, 100, { r: 0.035, pal: 'dark', name: "元の需要" });
    const d1 = asm('d1', root, { title: "現在の需要", sub: "需要の決定要因の変化でシフトした" });
    const cv = liveCurve(B, d1, { r: 0.05, pal: 'red', name: "要求" });
    const push = arrow(d1, 'red', { r: 0.035, head: 0.2, headR: 0.1, name: "シフト" });
    const at = asm('atp', root, { title: "$ での需要量" + M.E0.P, sub: "同じ価格、異なる数量" });
    const ball = moved(dot(at, { r: 0.17, pal: 'ink', name: "P* での需要量" }));
    guide(at).set(B.P(0, M.E0.P, 0.03), B.P(100, M.E0.P, 0.03));
    let e = M.dshAt(0);
    labels.push(...mktLabels(B), mark("D<sub>0</sub>", () => B.P(84, D(84)).add(V(-0.2, -0.32, 0)), "vec grey"),
      live(() => e.g > 0.1 ? B.P(Math.min(96, M.qd(1.6, e.sh)), 1.6).add(V(0.4, 0.15, 0)) : null, () => "D<sub>1</sub>", "vec red"),
      live(() => B.P(50, 10).add(V(0, 0.45, 0)), () => `${M.DSH.cases[e.k][1]}: 需要 ${M.DSH.cases[e.k][0] > 0 ? 'increases' : 'decreases'}`, 'board'),
      live(() => B.P(M.qd(M.E0.P, e.sh), 0).add(V(0, -0.55, 0)), () => n0(M.qd(M.E0.P, e.sh)), "vec red"),
      mark(`$${M.E0.P}`, () => B.P(0, M.E0.P).add(V(-0.6, 0, 0)), 'vec'));
    ups.push(s => {
      e = M.dshAt(M.clk(s, 'dshift'));
      setD(cv, e.sh); cv.visible = Math.abs(e.sh) > 0.2;
      const y = 7, x0 = M.qd(y);
      setArrow(push, B.P(x0, y, 0.12), V(e.sh * B.ux * 0.85, 0, 0), Math.abs(e.sh) > 4 ? 1 : 0);
      putAt(B, ball, M.qd(M.E0.P, e.sh), M.E0.P, 0.12);
    });
  }

  // ---------- 2.2 supply: a movement along the curve, then a shift of it ----------
  {
    const B = market(root, ST.supply - 3.3, -2.7);
    const s0 = asm('s0', root, { title: "シフト前の供給", sub: "各価格での供給量" });
    curve(B, s0, S, 0, 100, { r: 0.035, pal: 'dark', name: "元の供給" });
    const s1 = asm('s1', root, { title: "現在の供給", sub: "供給の決定要因の変化でシフトした" });
    const cv = liveCurve(B, s1, { r: 0.05, pal: 'red', name: "供給" });
    const pt = asm('spt', root, { title: "価格と供給量", sub: "供給曲線上の1点" });
    const ball = moved(dot(pt, { r: 0.17, pal: 'ink', name: "価格と供給量" }));
    const read = readLines(B, pt);
    let a = M.supAt(0);
    const q = () => M.qs(a.P, a.shift);
    labels.push(...mktLabels(B), mark("S<sub>0</sub>", () => B.P(100, S(100)).add(V(0.35, 0, 0)), "vec grey"),
      live(() => a.mode === 'shift' && Math.abs(a.shift) > 8 ? B.P(Math.min(100, M.qs(8, a.shift)), Math.min(8, M.ps(100, a.shift))).add(V(0.4, 0, 0)) : null, () => "S<sub>1</sub>", "vec red"),
      live(() => B.P(50, 10).add(V(0, 0.45, 0)), () => a.mode === 'along' ? "価格が変わる: S に沿った動き" : `決定要因が変わる: S が${a.shift > 0 ? 'right' : 'left'}にシフト`, 'board'),
      ...axisReads(B, q, () => a.P));
    ups.push(s => { a = M.supAt(M.clk(s, 'supply')); setS(cv, a.shift); cv.visible = a.mode === 'shift'; putAt(B, ball, q(), a.P, 0.12); read(q(), a.P); });
  }

  // ---------- 2.3 elasticity along a straight demand line, by the midpoint formula ----------
  {
    const B = market(root, ST.ped - 3.3, -2.7), Qu = M.qd(M.PUNIT);
    const el = asm('elastic', root, { title: "弾力的な範囲", sub: `$${M.PUNIT} より上: |E| > 1` });
    curve(B, el, D, 0, Qu, { r: 0.05, pal: 'red', name: "弾力的な範囲" });
    const inel = asm('inelastic', root, { title: "非弾力的な範囲", sub: `$${M.PUNIT} より下: |E| < 1` });
    curve(B, inel, D, Qu, 100, { r: 0.05, pal: 'blue', name: "非弾力的な範囲" });
    const un = asm('unit', root, { title: "単位弾力的", sub: "直線の中点" });
    putAt(B, dot(un, { r: 0.13, pal: 'ink', name: "単位弾力的な点" }), Qu, M.PUNIT, 0.08);
    const st = asm('step', root, { title: "価格の変化", sub: "ある点から別の点へ、中点法で測る" });
    const p1 = moved(dot(st, { r: 0.11, pal: 'dark', name: "選択前" })), p2 = moved(dot(st, { r: 0.11, pal: 'dark', name: "後" }));
    const ball = moved(dot(st, { r: 0.17, pal: 'ink', name: "価格と需要量" }));
    const dp = rod(st, { r: 0.035, pal: 'ink', name: "価格の変化" }), dq = rod(st, { r: 0.035, pal: 'ink', name: "数量の変化" });
    let e = M.pedAt(0);
    labels.push(...mktLabels(B),
      mark("弾力的: |<i>E</i>| > 1", () => B.P(10, M.pd(10)).add(V(1.2, 0.35, 0)), "vec red"),
      mark("非弾力的: |<i>E</i>| < 1", () => B.P(78, M.pd(78)).add(V(0.85, 0.35, 0)), "vec blue"),
      mark("単位弾力的", () => B.P(Qu, M.PUNIT).add(V(-1.0, -0.25, 0)), 'vec'),
      live(() => B.P(M.qd(e.P1), e.P1).add(V(0.95, 0.15, 0)), () => `|<i>E</i>| = ${g2(M.PED_E[e.k])}`, 'vec'),
      ...axisReads(B, () => M.qd(e.P), () => e.P));
    ups.push(s => {
      e = M.pedAt(M.clk(s, 'ped'));
      const q1 = M.qd(e.P1), q = M.qd(e.P);
      putAt(B, p1, q1, e.P1, 0.09); putAt(B, p2, M.qd(e.P2), e.P2, 0.09); putAt(B, ball, q, e.P, 0.13);
      setRod(dp, B.P(q1, e.P1, 0.07), B.P(q1, e.P, 0.07)); setRod(dq, B.P(q1, e.P, 0.07), B.P(q, e.P, 0.07));
    });
  }

  // ---------- 2.3 total revenue: the rectangle P × Q, and its hill along the line ----------
  {
    const L = small(root, ST.tr - 6.2, -2.4), R = board(root, ST.tr + 1.1, -2.4, [0, 100], [0, 260], [0.05, 0.42 * 10 / 260], [10, 25], [20, 50]);
    const dm = asm('trd', root, { title: "要求", sub: "ピザ市場の需要の直線" });
    curve(L, dm, D, 0, 100, { r: 0.04, pal: 'ink', name: "要求" });
    const rc = asm('trrect', root, { title: "総収入", sub: "価格 × 数量: 買い手の支出であり、売り手の収入" });
    const box = reg(L, rc, 'red', 0.3, "総収入");
    const ball = moved(dot(rc, { r: 0.15, pal: 'ink', name: "価格と数量" }));
    const hill = asm('trcurve', root, { title: "各数量での総収入", sub: "需要が弾力的なあいだは上がり、非弾力的になると下がる" });
    curve(R, hill, M.TRQ, 0, 100, { r: 0.045, pal: 'ink', name: "総収入曲線" });
    const top = guide(hill); top.set(R.P(M.qd(M.PUNIT), 0, 0.03), R.P(M.qd(M.PUNIT), M.TRMAX, 0.03));
    const tb = moved(dot(hill, { r: 0.15, pal: 'red', name: "現在の総収入" }));
    let P = M.E0.P;
    labels.push(...mktLabels(L, false), mark('D', () => L.P(96, D(96)).add(V(0.2, 0.25, 0)), 'vec'),
      ...R.tickLabels({ xName: "<i>Q</i>", yName: 'TR', skipY: [250] }),
      mark("TR(千ドル/週)", () => R.P(50, 0).add(V(0, -1, 0)), 'tick'),
      mark(`最大 $${M.TRMAX}`, () => R.P(M.qd(M.PUNIT), M.TRMAX).add(V(0, 0.35, 0)), 'tick'),
      mark('elastic', () => R.P(27, 50), "vec red"), mark('inelastic', () => R.P(72, 50), "vec blue"),
      live(() => L.P(M.qd(P) / 2, P / 2), () => `$${(M.TR(P)).toFixed(0)}`, "vec red"),
      ...axisReads(L, () => M.qd(P), () => P));
    ups.push(s => {
      P = M.trP(M.clk(s, 'tr'));
      const q = M.qd(P);
      box.set(() => 0, () => P, 0, q); putAt(L, ball, q, P, 0.12); putAt(R, tb, q, M.TR(P), 0.12);
    });
  }

  // ---------- 2.4 elasticity of supply: a supply line turning through one point ----------
  {
    const B = market(root, ST.pes - 3.3, -2.7), { Q: q0, P: p0 } = M.E0;
    const ray = asm('unitray', root, { title: "原点を通る", sub: "原点を通る直線の供給は、どれも単位弾力的" });
    guide(ray, COLOR.lo).set(B.P(0, 0, 0.03), B.P(100, 100 / M.K1, 0.03));
    const pv = asm('pivot', root, { title: "供給の直線", sub: "垂直(完全に非弾力的)から水平(完全に弾力的)へ回る" });
    const ln = rod(pv, { r: 0.05, pal: 'red', name: "供給" });
    const pt = asm('pespt', root, { title: "測定する点", sub: `Q* = ${q0}, P* = $${p0}` });
    putAt(B, dot(pt, { r: 0.17, pal: 'ink', name: "測定する点" }), q0, p0, 0.12);
    readLines(B, pt)(q0, p0);
    let e = M.pesAt(0);
    const kind = x => x < 1e-3 ? "完全に非弾力的: 垂直" : x === Infinity ? "完全に弾力的: 水平" : Math.abs(x - 1) < 0.04 ? "単位弾力的: 原点を通る" : x < 1 ? "非弾力的: Q 軸と交わる" : "弾力的: P 軸と交わる";
    labels.push(...mktLabels(B), mark("E = 1", () => B.P(95, 95 / M.K1).add(V(-0.3, 0.3, 0)), 'tick'),
      live(() => B.P(50, 10).add(V(0, 0.45, 0)), () => kind(e.e), 'board'),
      live(() => B.P(q0, p0).add(V(0.7, -0.4, 0)), () => `<i>E</i><sub>s</sub> = ${e.e === Infinity ? '∞' : g2(e.e)}`, "vec red"));
    ups.push(s => {
      e = M.pesAt(M.clk(s, 'pes'));
      if (e.e === Infinity) return setRod(ln, B.P(0, p0, 0.06), B.P(100, p0, 0.06));
      const k = M.K1 * e.e, Pa = k < 1e-6 ? 0 : Math.max(0, p0 - q0 / k), Pb = k < 1e-6 ? 10 : Math.min(10, p0 + (100 - q0) / k);
      setRod(ln, B.P(q0 + k * (Pa - p0), Pa, 0.06), B.P(q0 + k * (Pb - p0), Pb, 0.06));
    });
  }

  // ---------- 2.5 income and cross-price elasticities, as bars ----------
  {
    const I = board(root, ST.other - 5.1, -1.8, [0, 3], [-1, 2], [1.45, 1.35], [0, 0.5], [10, 0.5]);
    const C = board(root, ST.other + 0.75, -1.8, [0, 3], [-1, 2], [1.45, 1.35], [0, 0.5], [10, 0.5]);
    const ib = asm('income', root, { title: "需要の所得弾力性", sub: `需要量の変化率 ÷ 所得 ${M.INC.dI}% 上昇` });
    const iBars = bars(I, ib, 3, { pal: 'red', name: "所得弾力性", opacity: 0.9 });
    guide(ib, COLOR.lo).set(I.P(0, 1, 0.03), I.P(3, 1, 0.03));
    const cb = asm('cross', root, { title: "需要の交差価格弾力性", sub: `需要量の変化率 ÷ ${M.CROSS.of} の価格 ${M.CROSS.dP}% 上昇` });
    const cBars = bars(C, cb, 3, { pal: 'blue', name: "交差価格弾力性", opacity: 0.9 });
    let g = 1;
    const sgn = v => (v < -1e-9 ? '−' : v > 1e-9 ? '+' : '') + Math.abs(v).toFixed(1);
    const kindI = v => v < 0 ? 'inferior' : v > 1 ? 'luxury' : 'necessity', kindC = v => v > 0 ? 'substitute' : v < 0 ? 'complement' : 'unrelated';
    labels.push(...I.tickLabels({ xTicks: false, xName: '', yName: '' }).slice(0, -2), ...C.tickLabels({ xTicks: false, xName: '', yName: '' }).slice(0, -2),
      mark("所得弾力性", () => I.P(1.5, 2).add(V(0, 0.45, 0)), 'board'), mark(`交差価格、${M.CROSS.of} との`, () => C.P(1.5, 2).add(V(0, 0.45, 0)), 'board'),
      mark('1', () => I.P(3, 1).add(V(0.25, 0, 0)), 'tick'),
      ...M.INC.goods.flatMap(([name], i) => [mark(name, () => I.P(i + 0.5, -1).add(V(0, -0.3, 0)), 'tick'), mark(kindI(M.INC_E[i]), () => I.P(i + 0.5, -1).add(V(0, -0.62, 0)), "vec red")]),
      ...M.CROSS.goods.flatMap(([name], i) => [mark(name, () => C.P(i + 0.5, -1).add(V(0, -0.3, 0)), 'tick'), mark(kindC(M.CROSS_E[i]), () => C.P(i + 0.5, -1).add(V(0, -0.62, 0)), "vec blue")]),
      ...M.INC_E.map((v, i) => live(() => g > 0.9 ? I.P(i + 0.5, v).add(V(0, v < 0 ? -0.3 : 0.3, 0.2)) : null, () => sgn(v), "vec red")),
      ...M.CROSS_E.map((v, i) => live(() => g > 0.9 ? C.P(i + 0.5, v).add(V(0, v < 0 ? -0.3 : 0.3, 0.2)) : null, () => sgn(v), "vec blue")));
    ups.push(s => {
      g = M.otherG(M.clk(s, 'other'));
      iBars.set(M.INC_E.map((v, i) => [i + 0.2, i + 0.8, v * g]));
      cBars.set(M.CROSS_E.map((v, i) => [i + 0.2, i + 0.8, v * g]));
    });
  }

  // ---------- 2.6 consumer and producer surplus, slice by slice ----------
  {
    const B = market(root, ST.surplus - 3.3, -2.7), { Q: q0, P: p0 } = M.E0;
    const mk = asm('mkt', root, { title: "需要と供給", sub: "ピザ市場" });
    mktCurves(B, mk, labels);
    const cs = asm('cs', root, { title: "消費者余剰", sub: "買い手が払ってもよかった額から、実際に払う額を引いたもの" });
    const csR = reg(B, cs, 'red', 0.3, "消費者余剰"), csL = rod(cs, { r: 0.05, pal: 'red', name: "買い手1人の余剰" });
    const ps = asm('ps', root, { title: "生産者余剰", sub: "売り手が受け取る額から、受け入れてもよい最低額を引いたもの" });
    const psR = reg(B, ps, 'blue', 0.3, "生産者余剰"), psL = rod(ps, { r: 0.05, pal: 'blue', name: "売り手1人の余剰" });
    const eq = asm('eqpt', root, { title: "つり合いの位置", sub: `P* = $${p0}、Q* = ${q0} 千` });
    putAt(B, dot(eq, { r: 0.16, pal: 'ink', name: "つり合いの位置" }), q0, p0, 0.1);
    guide(eq, COLOR.ink).set(B.P(0, p0, 0.03), B.P(q0, p0, 0.03));
    const wd = moved(dot(cs, { r: 0.1, pal: 'red', name: "限界の買い手" })), ws = moved(dot(ps, { r: 0.1, pal: 'blue', name: "限界の売り手" }));
    let x = q0;
    labels.push(...mktLabels(B), mark(`<i>P</i>* = $${p0}`, () => B.P(0, p0).add(V(-0.85, 0, 0)), 'tick'), mark(`<i>Q</i>* = ${q0}`, () => B.P(q0, 0).add(V(0, -0.55, 0)), 'tick'),
      live(() => x > 30 ? B.P(16, 5.6) : null, () => 'CS', "vec red"), live(() => x > 30 ? B.P(16, 3.1) : null, () => 'PS', "vec blue"),
      live(() => x > 2 && x < q0 - 2 ? B.P(x, M.pd(x)).add(V(1.5, 0.3, 0)) : null, () => `${usd(M.pd(x))} まで払う、実際は $${p0}`, 'tick'));
    ups.push(s => {
      x = M.surpQ(M.clk(s, 'surplus'));
      csR.set(() => p0, D, 0, x); psR.set(S, () => p0, 0, x);
      setRod(csL, B.P(x, p0, 0.07), B.P(x, M.pd(x), 0.07)); setRod(psL, B.P(x, M.ps(x), 0.07), B.P(x, p0, 0.07));
      csL.visible = psL.visible = x > 0.5 && x < q0 - 0.5;
      putAt(B, wd, x, M.pd(x), 0.1); putAt(B, ws, x, M.ps(x), 0.1);
    });
  }

  // ---------- 2.6 efficiency: total surplus at any quantity, and deadweight loss away from Q* ----------
  {
    const B = market(root, ST.eff - 3.3, -2.7), q0 = M.E0.Q;
    const mk = asm('effmkt', root, { title: "需要と供給", sub: "各1切れの限界便益と限界費用" });
    mktCurves(B, mk, labels);
    const ts = asm('ts', root, { title: "総余剰", sub: "取引された切れの価値から、つくる費用を引いたもの" });
    const tsR = reg(B, ts, 'blue', 0.28, "総余剰");
    const dw = asm('dwl', root, { title: "死荷重", sub: "取引が少なすぎ、または多すぎることで失われる余剰" });
    const dwR = reg(B, dw, 'red', 0.45, "死荷重");
    const ql = asm('qline', root, { title: "取引数量", sub: "Q* から離され、戻される" });
    const line = rod(ql, { r: 0.04, pal: 'ink', name: "取引数量" });
    let Q = q0;
    // the deadweight-loss label sits just under the triangle's lower edge: supply when too few, demand when too many
    const under = () => { const x = (Q + q0) / 2; return B.P(x, Math.min(M.pd(x), M.ps(x))).add(V(0, -0.38, 0)); };
    labels.push(...mktLabels(B), mark("= MB", () => B.P(96, D(96)).add(V(0.75, 0.25, 0)), 'vec'), mark("= MC", () => B.P(100, S(100)).add(V(0.8, 0, 0)), 'vec'),
      live(() => B.P(Math.min(Q, q0) * 0.3, 4.6), () => "総余剰", "vec blue"),
      live(() => Math.abs(Q - q0) > 3 ? under() : null, () => 'DWL', "vec red"),
      live(() => B.P(Q, 10).add(V(0, 0.3, 0)), () => `<i>Q</i> = ${n0(Q)}`, 'vec'));
    ups.push(s => {
      Q = M.effQ(M.clk(s, 'eff'));
      tsR.set(S, D, 0, Math.min(Q, q0));
      if (Q < q0) dwR.set(S, D, Q, q0); else dwR.set(D, S, q0, Q);
      setRod(line, B.P(Q, 0, 0.06), B.P(Q, 10, 0.06));
    });
  }

  // ---------- 2.7 demand rises in two markets: elastic supply, inelastic supply ----------
  {
    const sg = asm('shortage', root, { title: "古い価格での不足", sub: "需要量が供給量を上回り、価格を押し上げる" });
    [0, 1].forEach(i => {
      const B = small(root, ST.change - 6.3 + i * 7.6, -2.4), k = M.CHG.k[i];
      const g = asm(`chg${i}`, root, { title: i ? "非弾力的な供給" : "弾力的な供給", sub: `需要の同じ増加。P* での供給の弾力性 ${g2(M.CHG_PES[i])}` });
      curve(B, g, D, 0, 100, { r: 0.03, pal: 'dark', name: "元の需要" });
      curve(B, g, Q => M.psK(i, Q), Math.max(0, M.qsK(i, 0)), Math.min(100, M.qsK(i, 10)), { r: 0.04, pal: 'ink', name: "供給" });
      const dv = liveCurve(B, g, { r: 0.045, pal: 'red', name: "新しい需要" });
      const gap = rod(sg, { r: 0.07, pal: 'red', name: "不足" });
      const push = arrow(sg, 'red', { r: 0.03, head: 0.18, headR: 0.09, name: "価格への圧力" });
      const line = guide(g, COLOR.ink);
      const dd = moved(dot(g, { r: 0.1, pal: 'ink', name: "需要量" })), ss = moved(dot(g, { r: 0.1, pal: 'ink', name: "供給量" }));
      let e = M.chgAt(0, i);
      labels.push(...B.tickLabels({ xName: "<i>Q</i>", yName: "<i>P</i>", skipY: [10] }),
        mark(i ? "非弾力的な供給" : "弾力的な供給", () => B.P(50, 10).add(V(0, 0.42, 0)), 'board'),
        mark('S', () => B.P(Math.min(100, M.qsK(i, 9.6)), Math.min(9.6, M.psK(i, 100))).add(V(0.25, 0, 0)), 'vec'),
        live(() => e.g > 0.2 ? B.P(Math.min(98, M.qd(1, e.sh)), 1).add(V(0.25, 0.25, 0)) : null, () => "D<sub>1</sub>", "vec red"),
        mark("D<sub>0</sub>", () => B.P(88, D(88)).add(V(-0.3, -0.3, 0)), "vec grey"),
        live(() => e.Qd - e.Qs > 3 ? B.P(50, 0).add(V(0, -0.85, 0)) : null, () => `${usd(e.P)} で不足 ${n0(e.Qd - e.Qs)}`, "vec red"),
        live(() => B.P(12, e.P).add(V(0, 0.28, 0)), () => usd(e.P), 'vec'),
        live(() => e.h > 0.9 ? B.P(e.Qs, 0).add(V(0, -0.5, 0)) : null, () => n0(e.Qs), 'vec'));
      ups.push(s => {
        e = M.chgAt(M.clk(s, 'change'), i);
        setD(dv, e.sh); dv.visible = e.g > 0.01;
        line.set(B.P(0, e.P, 0.03), B.P(100, e.P, 0.03));
        putAt(B, dd, e.Qd, e.P, 0.09); putAt(B, ss, e.Qs, e.P, 0.09);
        const gp = e.Qd - e.Qs;
        setRod(gap, B.P(e.Qs, e.P, 0.08), B.P(e.Qd, e.P, 0.08)); gap.visible = gp > 0.5;
        setArrow(push, B.P((e.Qd + e.Qs) / 2, e.P, 0.2), V(0, Math.min(0.7, gp * 0.03), 0), gp > 2 ? 1 : 0);
      });
    });
  }

  // ---------- 2.8 a price ceiling below P*, then a price floor above it ----------
  {
    const B = market(root, ST.control - 3.3, -2.7), q0 = M.E0.Q;
    const mk = asm('ctlmkt', root, { title: "需要と供給", sub: "ピザ市場" });
    mktCurves(B, mk, labels);
    const su = asm('ctlsurp', root, { title: "消費者余剰と生産者余剰", sub: "青: 買い手、灰色: 売り手。なお取引される切れについて" });
    const csR = reg(B, su, 'blue', 0.22, "消費者余剰"), psR = reg(B, su, 'dark', 0.22, "生産者余剰");
    const dw = asm('ctldwl', root, { title: "死荷重", sub: "買い手にとって費用以上の価値があるのに、もう取引されない切れ" });
    const dwR = reg(B, dw, 'red', 0.45, "死荷重");
    const cl = asm('ctl', root, { title: "法定価格", sub: "P* を下回る最高価格、そしてそれを上回る最低価格" });
    const line = guide(cl, COLOR.ink);
    const dd = moved(dot(cl, { r: 0.11, pal: 'ink', name: "需要量" })), ss = moved(dot(cl, { r: 0.11, pal: 'ink', name: "供給量" }));
    const gp = asm('ctlgap', root, { title: "不足または余剰", sub: "法定価格が開けたままにする差" });
    const gap = rod(gp, { r: 0.08, pal: 'red', name: "不足または余剰" });
    let c = M.ctlAt(0);
    const off = () => Math.abs(c.P - M.E0.P) > 0.1;
    labels.push(...mktLabels(B),
      live(() => off() ? B.P(100, c.P).add(V(0.4, 0.25, 0)) : null, () => `${c.half ? "価格下限" : "価格上限"} ${usd(c.P)}`, 'vec'),
      live(() => off() ? B.P((M.qd(c.P) + M.qs(c.P)) / 2, c.P).add(V(0, c.half ? 0.35 : -0.35, 0)) : null, () => `${c.half ? 'surplus' : 'shortage'} ${n0(Math.abs(M.qd(c.P) - M.qs(c.P)))}`, "vec red"),
      live(() => off() ? B.P(Math.min(M.qd(c.P), M.qs(c.P)) * 0.45, (c.P + M.pd(0)) / 2 + 0.6) : null, () => 'CS', "vec blue"),
      live(() => off() ? B.P(Math.min(M.qd(c.P), M.qs(c.P)) * 0.3, (c.P + M.ps(0)) / 2) : null, () => 'PS', "vec grey"),
      live(() => Math.abs(c.P - M.E0.P) > 0.5 ? B.P(q0 + 9, M.E0.P).add(V(0.25, 0, 0)) : null, () => 'DWL', "vec red"));
    ups.push(s => {
      c = M.ctlAt(M.clk(s, 'control'));
      const a = M.qd(c.P), b = M.qs(c.P), Q = Math.min(a, b);
      line.set(B.P(0, c.P, 0.03), B.P(100, c.P, 0.03));
      putAt(B, dd, a, c.P, 0.1); putAt(B, ss, b, c.P, 0.1);
      setRod(gap, B.P(Math.min(a, b), c.P, 0.08), B.P(Math.max(a, b), c.P, 0.08)); gap.visible = Math.abs(a - b) > 0.5;
      csR.set(() => c.P, D, 0, Q); psR.set(S, () => c.P, 0, Q);
      dwR.set(S, D, Q, q0); dwR.visible = q0 - Q > 0.2;
    });
  }

  // ---------- 2.8 a per-unit tax: supply moves up by the tax; the wedge, the revenue, the loss ----------
  {
    const B = market(root, ST.tax - 3.3, -2.7), q0 = M.E0.Q;
    const mk = asm('taxmkt', root, { title: "需要と供給", sub: "課税前" });
    mktCurves(B, mk, labels);
    const ts = asm('taxs', root, { title: "課税後の供給", sub: `1切れごとに、売り手の売る費用が $${M.TAX.t} 増える` });
    const cv = liveCurve(B, ts, { r: 0.05, pal: 'red', name: "供給に税を加えたもの" });
    const pb = moved(dot(ts, { r: 0.12, pal: 'ink', name: "買い手が払う価格" })), pss = moved(dot(ts, { r: 0.12, pal: 'ink', name: "売り手の手取りの価格" }));
    const su = asm('taxsurp', root, { title: "消費者余剰と生産者余剰", sub: "買い手と売り手の手元に残るもの" });
    const csR = reg(B, su, 'blue', 0.22, "消費者余剰"), psR = reg(B, su, 'dark', 0.22, "生産者余剰");
    const rv = asm('taxrev', root, { title: "税収", sub: "税に、なお売れる切れ数を掛けたもの" });
    const rvR = reg(B, rv, 'ink', 0.3, "税収");
    const dw = asm('taxdwl', root, { title: "死荷重", sub: "税のせいで取引されなくなる切れ" });
    const dwR = reg(B, dw, 'red', 0.5, "死荷重");
    let w = M.wedge(0), g = 0;
    labels.push(...mktLabels(B),
      live(() => g > 0.2 ? B.P(Math.min(100, M.qs(M.MK.pmax - 0.4 - w.t)), Math.min(9.6, M.ps(100) + w.t)).add(V(0.5, 0, 0)) : null, () => "S + tax", "vec red"),
      live(() => g > 0.5 ? B.P(0, w.Pb).add(V(-0.75, 0, 0)) : null, () => `<i>P</i><sub>b</sub> ${usd(w.Pb)}`, 'tick'),
      live(() => g > 0.5 ? B.P(0, w.Ps).add(V(-0.75, 0, 0)) : null, () => `<i>P</i><sub>s</sub> ${usd(w.Ps)}`, 'tick'),
      live(() => g > 0.5 ? B.P(w.Q / 2, (w.Pb + w.Ps) / 2) : null, () => "税収", 'vec'),
      live(() => g > 0.5 ? B.P(w.Q * 0.3, (w.Pb + M.pd(0)) / 2 + 0.5) : null, () => 'CS', "vec blue"),
      live(() => g > 0.5 ? B.P(w.Q * 0.3, (w.Ps + M.ps(0)) / 2 - 0.15) : null, () => 'PS', "vec grey"),
      live(() => g > 0.5 ? B.P(q0 + 5, M.E0.P).add(V(0.5, 0, 0)) : null, () => 'DWL', "vec red"),
      live(() => g > 0.5 ? B.P(w.Q, 0).add(V(0, -0.55, 0)) : null, () => `<i>Q</i><sub>t</sub> ${n0(w.Q)}`, 'tick'));
    ups.push(s => {
      g = M.taxG(M.clk(s, 'tax')); w = M.wedge(M.TAX.t * g);
      setSt(cv, w.t); cv.visible = g > 0.01;
      putAt(B, pb, w.Q, w.Pb, 0.1); putAt(B, pss, w.Q, w.Ps, 0.1);
      csR.set(() => w.Pb, D, 0, w.Q); psR.set(S, () => w.Ps, 0, w.Q); rvR.set(() => w.Ps, () => w.Pb, 0, w.Q); dwR.set(S, D, w.Q, q0);
      rvR.visible = dwR.visible = g > 0.01;
    });
  }

  // ---------- 2.8 tax incidence: the same tax where demand is inelastic, and where it is elastic ----------
  {
    const sh = asm('shares', root, { title: "誰が税を払うか", sub: "赤: 買い手が払う額の上昇。青: 売り手の手取りの低下" });
    M.INCID.cases.forEach((cse, i) => {
      const B = small(root, ST.incid - 6.3 + i * 7.6, -2.4), { kd, ks } = cse, { P: p0, Q: q0 } = M.E0;
      const dP = Q => p0 - (Q - q0) / kd, sP = Q => p0 + (Q - q0) / ks;
      const g0 = asm(`inc${i}`, root, { title: cse.name[0].toUpperCase() + cse.name.slice(1), sub: i ? "買い手は離れられるが、売り手はできない" : "買い手は離れられないが、売り手はできる" });
      curve(B, g0, dP, Math.max(0, q0 - kd * (10 - p0)), Math.min(100, q0 + kd * p0), { r: 0.04, pal: 'ink', name: "要求" });
      curve(B, g0, sP, Math.max(0, q0 - ks * p0), Math.min(100, q0 + ks * (10 - p0)), { r: 0.04, pal: 'ink', name: "供給" });
      const cv = liveCurve(B, g0, { r: 0.045, pal: 'dark', name: "供給に税を加えたもの" });
      const lv = guide(g0); lv.set(B.P(0, p0, 0.03), B.P(q0, p0, 0.03));
      const rb = rod(sh, { r: 0.08, pal: 'red', name: "買い手の負担分" }), rs = rod(sh, { r: 0.08, pal: 'blue', name: "売り手の負担分" });
      const E = M.INC_EQ[i];
      let g = 0;
      const now = () => ({ Pb: p0 + (E.Pb - p0) * g, Ps: p0 + (E.Ps - p0) * g, Q: q0 + (E.Q - q0) * g });
      labels.push(...B.tickLabels({ xName: "<i>Q</i>", yName: "<i>P</i>", skipY: [10] }),
        mark(cse.name, () => B.P(50, 10).add(V(0, 0.42, 0)), 'board'),
        mark('D', () => B.P(Math.min(100, q0 + kd * (p0 - 0.6)), Math.max(0.6, dP(100))).add(V(0.25, 0.2, 0)), 'vec'),
        mark('S', () => B.P(Math.min(100, q0 + ks * (9.4 - p0)), Math.min(9.4, sP(100))).add(V(0.25, 0, 0)), 'vec'),
        // the two shares read off the price axis, beside the bars' ends
        live(() => g > 0.5 ? B.P(0, now().Pb).add(V(-0.7, 0, 0)) : null, () => `+${usd(now().Pb - p0)}`, "vec red"),
        live(() => g > 0.5 ? B.P(0, now().Ps).add(V(-0.7, 0, 0)) : null, () => `−${usd(p0 - now().Ps)}`, "vec blue"));
      const gb = guide(g0), gs = guide(g0);
      ups.push(s => {
        g = M.taxG(M.clk(s, 'incid'));
        const t = M.INCID.t * g, n = now();
        cv.set(Q => sP(Q) + t, Math.max(0, q0 - ks * (p0 + t)), Math.min(100, q0 + ks * (10 - p0 - t))); cv.visible = g > 0.01;
        setRod(rb, B.P(n.Q, p0, 0.09), B.P(n.Q, n.Pb, 0.09)); setRod(rs, B.P(n.Q, n.Ps, 0.09), B.P(n.Q, p0, 0.09));
        gb.set(B.P(0, n.Pb, 0.03), B.P(n.Q, n.Pb, 0.03)); gs.set(B.P(0, n.Ps, 0.03), B.P(n.Q, n.Ps, 0.03)); gb.visible = gs.visible = g > 0.01;
      });
    });
  }

  // ---------- 2.8 a subsidy (supply moves down), then a quota (the quantity capped) ----------
  {
    const B = market(root, ST.subq - 3.3, -2.7), q0 = M.E0.Q;
    const mk = asm('sqmkt', root, { title: "需要と供給", sub: "ピザ市場" });
    mktCurves(B, mk, labels);
    const sb = asm('sub', root, { title: "従量補助金", sub: `1切れあたり $${M.SUBQ.s} を売り手に支払う: 供給はその分だけ下に動く` });
    const cv = liveCurve(B, sb, { r: 0.05, pal: 'dark', name: "補助金つきの供給" });
    const cost = reg(B, sb, 'ink', 0.28, "補助金の費用");
    const qt = asm('quota', root, { title: "割当", sub: `売ってよいのは ${M.SUBQ.quota} 千切れまで` });
    const ql = rod(qt, { r: 0.05, pal: 'dark', name: "割当" });
    const rent = reg(B, qt, 'ink', 0.28, "割当レント");
    const dw = asm('sqdwl', root, { title: "死荷重", sub: "補助金では切れが多すぎ、割当では少なすぎる" });
    const dwR = reg(B, dw, 'red', 0.5, "死荷重");
    let a = M.subqAt(0), w = M.wedge(0), Qq = q0;
    labels.push(...mktLabels(B),
      live(() => !a.half && a.g > 0.3 ? B.P(Math.min(100, M.qs(9.4 + M.SUBQ.s * a.g)), Math.min(9.4, M.ps(100) - M.SUBQ.s * a.g)).add(V(0.6, -0.1, 0)) : null, () => "S − 補助金", "vec grey"),
      live(() => !a.half && a.g > 0.6 ? B.P(w.Q * 0.45, (w.Pb + w.Ps) / 2) : null, () => "政府の費用", 'vec'),
      live(() => !a.half && a.g > 0.6 ? B.P(w.Q, (w.Pb + w.Ps) / 2).add(V(0.5, 0, 0)) : null, () => 'DWL', "vec red"),
      live(() => a.half && a.g > 0.3 ? B.P(Qq, 10).add(V(0, 0.3, 0)) : null, () => `quota ${n0(Qq)}`, "vec grey"),
      live(() => a.half && a.g > 0.6 ? B.P(Qq * 0.45, (M.pd(Qq) + M.ps(Qq)) / 2) : null, () => "割当レント", 'vec'),
      live(() => a.half && a.g > 0.6 ? B.P((Qq + q0) / 2 + 3, M.E0.P).add(V(0, 0, 0)) : null, () => 'DWL', "vec red"),
      live(() => a.g > 0.6 ? B.P(0, a.half ? M.pd(Qq) : w.Pb).add(V(-0.75, 0, 0)) : null, () => `<i>P</i><sub>b</sub> ${usd(a.half ? M.pd(Qq) : w.Pb)}`, 'tick'),
      live(() => a.g > 0.6 ? B.P(0, a.half ? M.ps(Qq) : w.Ps).add(V(-0.75, 0, 0)) : null, () => `<i>P</i><sub>s</sub> ${usd(a.half ? M.ps(Qq) : w.Ps)}`, 'tick'));
    ups.push(s => {
      a = M.subqAt(M.clk(s, 'subq'));
      w = M.wedge(a.half ? 0 : -M.SUBQ.s * a.g); Qq = a.half ? q0 - (q0 - M.SUBQ.quota) * a.g : q0;
      setSt(cv, w.t); cv.visible = !a.half && a.g > 0.01;
      cost.set(() => w.Pb, () => w.Ps, 0, w.Q); cost.visible = !a.half && a.g > 0.01;
      setRod(ql, B.P(Qq, 0, 0.06), B.P(Qq, 10, 0.06)); ql.visible = a.half && a.g > 0.01;
      rent.set(Q => M.ps(Qq), Q => M.pd(Qq), 0, Qq); rent.visible = a.half && a.g > 0.01;
      if (a.half) dwR.set(S, D, Qq, q0); else dwR.set(D, S, q0, w.Q);
      dwR.visible = a.g > 0.01;
    });
  }

  // ---------- 2.9 open to trade: imports at a low world price, a tariff, exports at a high one ----------
  {
    const B = market(root, ST.trade - 3.3, -2.7);
    const mk = asm('trdmkt', root, { title: "国内の需要と供給", sub: "貿易に閉ざされたピザ市場: P* $" + M.E0.P });
    mktCurves(B, mk, labels);
    const wl = asm('world', root, { title: "世界価格", sub: "小国はその価格でどんな量でも買い、売ることができる" });
    const pwL = guide(wl, COLOR.ink), dmL = guide(wl, COLOR.ink);
    const su = asm('tsurp', root, { title: "消費者余剰と生産者余剰", sub: "青: 国内の買い手、灰色: 国内の売り手" });
    const csR = reg(B, su, 'blue', 0.22, "消費者余剰"), psR = reg(B, su, 'dark', 0.22, "生産者余剰");
    const im = asm('imports', root, { title: "輸入または輸出", sub: "国内の需要量と供給量の差で、貿易によって埋められる" });
    const gap = rod(im, { r: 0.08, pal: 'ink', name: "輸入または輸出" });
    const tf = asm('tariff', root, { title: "関税の効果", sub: "灰色: 政府の収入。赤: 死荷重の2つの三角形" });
    const rv = reg(B, tf, 'ink', 0.3, "関税収入"), dl1 = reg(B, tf, 'red', 0.5, "死荷重: 国内でつくりすぎ"), dl2 = reg(B, tf, 'red', 0.5, "死荷重: 買いが少なすぎ");
    let t = M.trdAt(0);
    const tar = () => t.P - t.pw > 0.02;
    labels.push(...mktLabels(B),
      live(() => B.P(50, 10).add(V(0, 0.45, 0)), () => M.TRD_PH[t.k][2], 'board'),
      live(() => B.P(100, t.pw).add(V(0.45, tar() ? -0.15 : 0, 0)), () => "<i>P</i><sub>w</sub> " + usd(t.pw), 'vec'),
      live(() => tar() ? B.P(100, t.P).add(V(0.7, 0.15, 0)) : null, () => "<i>P</i><sub>w</sub> + 関税", 'vec'),
      live(() => Math.abs(M.qd(t.P) - M.qs(t.P)) > 4 ? B.P((M.qd(t.P) + M.qs(t.P)) / 2, t.P).add(V(0, t.P < M.E0.P ? -0.3 : 0.3, 0)) : null, () => `${t.P < M.E0.P ? 'imports' : 'exports'} ${n0(Math.abs(M.qd(t.P) - M.qs(t.P)))}`, 'vec'),
      live(() => B.P(M.qd(t.P) * 0.3, (t.P + M.pd(0)) / 2 + 0.6), () => 'CS', "vec blue"),
      live(() => M.qs(t.P) > 18 ? B.P(M.qs(t.P) * 0.3, (t.P + M.ps(0)) / 2 + (t.P > M.E0.P ? 0 : 0.05)) : null, () => 'PS', "vec grey"),
      live(() => tar() && t.P - t.pw > 0.6 ? B.P(M.qs(t.P) - 5, t.pw).add(V(-0.2, -0.35, 0)) : null, () => 'DWL', "vec red"),
      live(() => tar() && t.P - t.pw > 0.6 ? B.P(M.qd(t.P) + 5, t.pw).add(V(0.25, -0.35, 0)) : null, () => 'DWL', "vec red"));
    ups.push(s => {
      t = M.trdAt(M.clk(s, 'trade'));
      const P = t.P, pw = t.pw, Qd = M.qd(P), Qs = M.qs(P);
      pwL.set(B.P(0, pw, 0.03), B.P(100, pw, 0.03)); dmL.set(B.P(0, P, 0.03), B.P(100, P, 0.03)); dmL.visible = tar();
      setRod(gap, B.P(Math.min(Qd, Qs), P, 0.08), B.P(Math.max(Qd, Qs), P, 0.08)); gap.visible = Math.abs(Qd - Qs) > 0.5;
      csR.set(() => P, D, 0, Qd); psR.set(S, () => P, 0, Qs);
      rv.set(() => pw, () => P, Qs, Qd); dl1.set(() => pw, S, M.qs(pw), Qs); dl2.set(() => pw, D, Qd, M.qd(pw));
      rv.visible = dl1.visible = dl2.visible = tar();
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
