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
  ...(note ? [mark("<i>P</i> tính bằng $ một lát, <i>Q</i> tính bằng nghìn lát một tuần", () => B.P(50, 0).add(V(0, -1.1, 0)), 'tick')] : [])];
const D = Q => M.pd(Q), S = Q => M.ps(Q);
const setD = (cv, sh) => cv.set(Q => M.pd(Q, sh), Math.max(0, M.qd(M.MK.pmax, sh)), Math.min(M.MK.qmax, M.qd(0, sh)));
const setS = (cv, sh) => cv.set(Q => M.ps(Q, sh), Math.max(0, M.qs(0, sh)), Math.min(M.MK.qmax, M.qs(M.MK.pmax, sh)));
// supply moved up by a tax t (down for a subsidy): the price sellers need plus t
const setSt = (cv, t) => cv.set(Q => M.ps(Q) + t, Math.max(0, M.qs(-t)), Math.min(M.MK.qmax, M.qs(M.MK.pmax - t)));
// the market's two curves, drawn once, with their names
function mktCurves(B, parent, labels, { d = true, s = true, r = 0.04, pal = 'ink' } = {}) {
  if (d) { curve(B, parent, D, 0, 100, { r, pal, name: "Yêu sách" }); labels.push(mark('D', () => B.P(96, D(96)).add(V(0.2, 0.25, 0)), 'vec')); }
  if (s) { curve(B, parent, S, 0, 100, { r, pal, name: "Cung" }); labels.push(mark('S', () => B.P(100, S(100)).add(V(0.25, 0, 0)), 'vec')); }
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
    const gs = asm('groups', root, { title: "Hai nhóm người mua", sub: "sinh viên và nhân viên văn phòng, mỗi nhóm có cầu riêng" });
    G.forEach((g, i) => curve(B, gs, Q => (g.a - Q) / g.b, 0, g.a, { r: 0.03, pal: 'dark', name: `Cầu của ${g.name[0].toUpperCase() + g.name.slice(1)}` }));
    const da = moved(dot(gs, { r: 0.11, pal: 'red', name: "Lượng cầu của sinh viên" })), db = moved(dot(gs, { r: 0.11, pal: 'blue', name: "Lượng cầu của nhân viên văn phòng" }));
    const md = asm('mdemand', root, { title: "Cầu thị trường", sub: "lượng của hai nhóm được cộng tại mỗi mức giá" });
    curve(B, md, D, 0, 100, { r: 0.045, pal: 'ink', name: "Cầu thị trường" });
    const sm = asm('sum', root, { title: "Cộng theo chiều ngang", sub: "tại mỗi mức giá: lượng của sinh viên cộng lượng của nhân viên văn phòng" });
    const ra = rod(sm, { r: 0.06, pal: 'red', name: "Lượng của sinh viên" }), rb = rod(sm, { r: 0.06, pal: 'blue', name: "Lượng của nhân viên văn phòng" });
    const ball = moved(dot(sm, { r: 0.17, pal: 'ink', name: "Giá và lượng cầu thị trường" }));
    const read = readLines(B, sm);
    let P = M.E0.P;
    const qa = () => M.qg(0, P), qb = () => M.qg(1, P);
    labels.push(...mktLabels(B),
      mark("D<sub>thị trường</sub>", () => B.P(88, D(88)).add(V(0.35, 0.3, 0)), 'vec'),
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
    const d0 = asm('d0', root, { title: "Cầu trước đó", sub: "cầu ban đầu về pizza" });
    curve(B, d0, D, 0, 100, { r: 0.035, pal: 'dark', name: "Cầu ban đầu" });
    const d1 = asm('d1', root, { title: "Cầu hiện tại", sub: "dịch chuyển do thay đổi của một nhân tố quyết định cầu" });
    const cv = liveCurve(B, d1, { r: 0.05, pal: 'red', name: "Yêu sách" });
    const push = arrow(d1, 'red', { r: 0.035, head: 0.2, headR: 0.1, name: "Sự dịch chuyển" });
    const at = asm('atp', root, { title: "Lượng cầu tại $" + M.E0.P, sub: "cùng mức giá, lượng khác" });
    const ball = moved(dot(at, { r: 0.17, pal: 'ink', name: "Lượng cầu tại P*" }));
    guide(at).set(B.P(0, M.E0.P, 0.03), B.P(100, M.E0.P, 0.03));
    let e = M.dshAt(0);
    labels.push(...mktLabels(B), mark("D<sub>0</sub>", () => B.P(84, D(84)).add(V(-0.2, -0.32, 0)), "vec grey"),
      live(() => e.g > 0.1 ? B.P(Math.min(96, M.qd(1.6, e.sh)), 1.6).add(V(0.4, 0.15, 0)) : null, () => "D<sub>1</sub>", "vec red"),
      live(() => B.P(50, 10).add(V(0, 0.45, 0)), () => `${M.DSH.cases[e.k][1]}: cầu ${M.DSH.cases[e.k][0] > 0 ? 'increases' : 'decreases'}`, 'board'),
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
    const s0 = asm('s0', root, { title: "Cung trước đó", sub: "lượng cung ở mỗi mức giá" });
    curve(B, s0, S, 0, 100, { r: 0.035, pal: 'dark', name: "Cung ban đầu" });
    const s1 = asm('s1', root, { title: "Cung hiện tại", sub: "dịch chuyển do thay đổi của một nhân tố quyết định cung" });
    const cv = liveCurve(B, s1, { r: 0.05, pal: 'red', name: "Cung" });
    const pt = asm('spt', root, { title: "Giá và lượng cung", sub: "một điểm trên đường cung" });
    const ball = moved(dot(pt, { r: 0.17, pal: 'ink', name: "Giá và lượng cung" }));
    const read = readLines(B, pt);
    let a = M.supAt(0);
    const q = () => M.qs(a.P, a.shift);
    labels.push(...mktLabels(B), mark("S<sub>0</sub>", () => B.P(100, S(100)).add(V(0.35, 0, 0)), "vec grey"),
      live(() => a.mode === 'shift' && Math.abs(a.shift) > 8 ? B.P(Math.min(100, M.qs(8, a.shift)), Math.min(8, M.ps(100, a.shift))).add(V(0.4, 0, 0)) : null, () => "S<sub>1</sub>", "vec red"),
      live(() => B.P(50, 10).add(V(0, 0.45, 0)), () => a.mode === 'along' ? "giá thay đổi: di chuyển dọc theo S" : `một nhân tố quyết định thay đổi: S dịch chuyển ${a.shift > 0 ? 'right' : 'left'}`, 'board'),
      ...axisReads(B, q, () => a.P));
    ups.push(s => { a = M.supAt(M.clk(s, 'supply')); setS(cv, a.shift); cv.visible = a.mode === 'shift'; putAt(B, ball, q(), a.P, 0.12); read(q(), a.P); });
  }

  // ---------- 2.3 elasticity along a straight demand line, by the midpoint formula ----------
  {
    const B = market(root, ST.ped - 3.3, -2.7), Qu = M.qd(M.PUNIT);
    const el = asm('elastic', root, { title: "Đoạn co giãn", sub: `trên $${M.PUNIT}: |E| > 1` });
    curve(B, el, D, 0, Qu, { r: 0.05, pal: 'red', name: "Đoạn co giãn" });
    const inel = asm('inelastic', root, { title: "Đoạn kém co giãn", sub: `dưới $${M.PUNIT}: |E| < 1` });
    curve(B, inel, D, Qu, 100, { r: 0.05, pal: 'blue', name: "Đoạn kém co giãn" });
    const un = asm('unit', root, { title: "Co giãn đơn vị", sub: "điểm giữa của đường thẳng" });
    putAt(B, dot(un, { r: 0.13, pal: 'ink', name: "Điểm co giãn đơn vị" }), Qu, M.PUNIT, 0.08);
    const st = asm('step', root, { title: "Một thay đổi về giá", sub: "từ điểm này sang điểm khác, đo bằng công thức điểm giữa" });
    const p1 = moved(dot(st, { r: 0.11, pal: 'dark', name: "Trước" })), p2 = moved(dot(st, { r: 0.11, pal: 'dark', name: "Sau" }));
    const ball = moved(dot(st, { r: 0.17, pal: 'ink', name: "Giá và lượng cầu" }));
    const dp = rod(st, { r: 0.035, pal: 'ink', name: "Thay đổi của giá" }), dq = rod(st, { r: 0.035, pal: 'ink', name: "Thay đổi của lượng" });
    let e = M.pedAt(0);
    labels.push(...mktLabels(B),
      mark("co giãn: |<i>E</i>| > 1", () => B.P(10, M.pd(10)).add(V(1.2, 0.35, 0)), "vec red"),
      mark("kém co giãn: |<i>E</i>| < 1", () => B.P(78, M.pd(78)).add(V(0.85, 0.35, 0)), "vec blue"),
      mark("co giãn đơn vị", () => B.P(Qu, M.PUNIT).add(V(-1.0, -0.25, 0)), 'vec'),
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
    const dm = asm('trd', root, { title: "Yêu sách", sub: "đường cầu của thị trường pizza" });
    curve(L, dm, D, 0, 100, { r: 0.04, pal: 'ink', name: "Yêu sách" });
    const rc = asm('trrect', root, { title: "Tổng doanh thu", sub: "giá × lượng: số người mua chi, người bán thu vào" });
    const box = reg(L, rc, 'red', 0.3, "Tổng doanh thu");
    const ball = moved(dot(rc, { r: 0.15, pal: 'ink', name: "Giá và lượng" }));
    const hill = asm('trcurve', root, { title: "Tổng doanh thu tại mỗi lượng", sub: "tăng khi cầu co giãn, giảm khi cầu kém co giãn" });
    curve(R, hill, M.TRQ, 0, 100, { r: 0.045, pal: 'ink', name: "Đường tổng doanh thu" });
    const top = guide(hill); top.set(R.P(M.qd(M.PUNIT), 0, 0.03), R.P(M.qd(M.PUNIT), M.TRMAX, 0.03));
    const tb = moved(dot(hill, { r: 0.15, pal: 'red', name: "Tổng doanh thu hiện tại" }));
    let P = M.E0.P;
    labels.push(...mktLabels(L, false), mark('D', () => L.P(96, D(96)).add(V(0.2, 0.25, 0)), 'vec'),
      ...R.tickLabels({ xName: "<i>Q</i>", yName: 'TR', skipY: [250] }),
      mark("TR tính bằng nghìn $ một tuần", () => R.P(50, 0).add(V(0, -1, 0)), 'tick'),
      mark(`cực đại $${M.TRMAX}`, () => R.P(M.qd(M.PUNIT), M.TRMAX).add(V(0, 0.35, 0)), 'tick'),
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
    const ray = asm('unitray', root, { title: "Qua gốc tọa độ", sub: "mọi đường cung thẳng đi qua gốc tọa độ đều co giãn đơn vị" });
    guide(ray, COLOR.lo).set(B.P(0, 0, 0.03), B.P(100, 100 / M.K1, 0.03));
    const pv = asm('pivot', root, { title: "Một đường cung", sub: "xoay từ thẳng đứng (hoàn toàn không co giãn) sang nằm ngang (co giãn hoàn toàn)" });
    const ln = rod(pv, { r: 0.05, pal: 'red', name: "Cung" });
    const pt = asm('pespt', root, { title: "Điểm được đo", sub: `Q* = ${q0}, P* = $${p0}` });
    putAt(B, dot(pt, { r: 0.17, pal: 'ink', name: "Điểm được đo" }), q0, p0, 0.12);
    readLines(B, pt)(q0, p0);
    let e = M.pesAt(0);
    const kind = x => x < 1e-3 ? "hoàn toàn không co giãn: thẳng đứng" : x === Infinity ? "co giãn hoàn toàn: nằm ngang" : Math.abs(x - 1) < 0.04 ? "co giãn đơn vị: qua gốc tọa độ" : x < 1 ? "kém co giãn: cắt trục Q" : "co giãn: cắt trục P";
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
    const ib = asm('income', root, { title: "Độ co giãn của cầu theo thu nhập", sub: `% thay đổi của lượng cầu ÷ mức tăng thu nhập ${M.INC.dI}%` });
    const iBars = bars(I, ib, 3, { pal: 'red', name: "Độ co giãn theo thu nhập", opacity: 0.9 });
    guide(ib, COLOR.lo).set(I.P(0, 1, 0.03), I.P(3, 1, 0.03));
    const cb = asm('cross', root, { title: "Độ co giãn chéo của cầu theo giá", sub: `% thay đổi của lượng cầu ÷ mức tăng ${M.CROSS.dP}% của giá ${M.CROSS.of}` });
    const cBars = bars(C, cb, 3, { pal: 'blue', name: "Độ co giãn chéo", opacity: 0.9 });
    let g = 1;
    const sgn = v => (v < -1e-9 ? '−' : v > 1e-9 ? '+' : '') + Math.abs(v).toFixed(1);
    const kindI = v => v < 0 ? 'inferior' : v > 1 ? 'luxury' : 'necessity', kindC = v => v > 0 ? 'substitute' : v < 0 ? 'complement' : 'unrelated';
    labels.push(...I.tickLabels({ xTicks: false, xName: '', yName: '' }).slice(0, -2), ...C.tickLabels({ xTicks: false, xName: '', yName: '' }).slice(0, -2),
      mark("độ co giãn của cầu theo thu nhập", () => I.P(1.5, 2).add(V(0, 0.45, 0)), 'board'), mark(`chéo, với ${M.CROSS.of}`, () => C.P(1.5, 2).add(V(0, 0.45, 0)), 'board'),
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
    const mk = asm('mkt', root, { title: "Cầu và cung", sub: "thị trường pizza" });
    mktCurves(B, mk, labels);
    const cs = asm('cs', root, { title: "Thặng dư tiêu dùng", sub: "số người mua sẵn lòng trả, trừ số họ thực trả" });
    const csR = reg(B, cs, 'red', 0.3, "Thặng dư tiêu dùng"), csL = rod(cs, { r: 0.05, pal: 'red', name: "Thặng dư của một người mua" });
    const ps = asm('ps', root, { title: "Thặng dư sản xuất", sub: "số người bán nhận được, trừ mức tối thiểu họ chấp nhận" });
    const psR = reg(B, ps, 'blue', 0.3, "Thặng dư sản xuất"), psL = rod(ps, { r: 0.05, pal: 'blue', name: "Thặng dư của một người bán" });
    const eq = asm('eqpt', root, { title: "Vị trí cân bằng", sub: `P* = $${p0}, Q* = ${q0} nghìn` });
    putAt(B, dot(eq, { r: 0.16, pal: 'ink', name: "Vị trí cân bằng" }), q0, p0, 0.1);
    guide(eq, COLOR.ink).set(B.P(0, p0, 0.03), B.P(q0, p0, 0.03));
    const wd = moved(dot(cs, { r: 0.1, pal: 'red', name: "Người mua cận biên" })), ws = moved(dot(ps, { r: 0.1, pal: 'blue', name: "Người bán cận biên" }));
    let x = q0;
    labels.push(...mktLabels(B), mark(`<i>P</i>* = $${p0}`, () => B.P(0, p0).add(V(-0.85, 0, 0)), 'tick'), mark(`<i>Q</i>* = ${q0}`, () => B.P(q0, 0).add(V(0, -0.55, 0)), 'tick'),
      live(() => x > 30 ? B.P(16, 5.6) : null, () => 'CS', "vec red"), live(() => x > 30 ? B.P(16, 3.1) : null, () => 'PS', "vec blue"),
      live(() => x > 2 && x < q0 - 2 ? B.P(x, M.pd(x)).add(V(1.5, 0.3, 0)) : null, () => `sẵn lòng trả ${usd(M.pd(x))}, trả $${p0}`, 'tick'));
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
    const mk = asm('effmkt', root, { title: "Cầu và cung", sub: "lợi ích biên và chi phí biên của mỗi lát" });
    mktCurves(B, mk, labels);
    const ts = asm('ts', root, { title: "Tổng thặng dư", sub: "giá trị của các lát được trao đổi, trừ chi phí làm ra chúng" });
    const tsR = reg(B, ts, 'blue', 0.28, "Tổng thặng dư");
    const dw = asm('dwl', root, { title: "Tổn thất vô ích", sub: "thặng dư mất đi do trao đổi quá ít hoặc quá nhiều" });
    const dwR = reg(B, dw, 'red', 0.45, "Tổn thất vô ích");
    const ql = asm('qline', root, { title: "Lượng được trao đổi", sub: "dời khỏi Q* và trở lại" });
    const line = rod(ql, { r: 0.04, pal: 'ink', name: "Lượng trao đổi" });
    let Q = q0;
    // the deadweight-loss label sits just under the triangle's lower edge: supply when too few, demand when too many
    const under = () => { const x = (Q + q0) / 2; return B.P(x, Math.min(M.pd(x), M.ps(x))).add(V(0, -0.38, 0)); };
    labels.push(...mktLabels(B), mark("= MB", () => B.P(96, D(96)).add(V(0.75, 0.25, 0)), 'vec'), mark("= MC", () => B.P(100, S(100)).add(V(0.8, 0, 0)), 'vec'),
      live(() => B.P(Math.min(Q, q0) * 0.3, 4.6), () => "tổng thặng dư", "vec blue"),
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
    const sg = asm('shortage', root, { title: "Thiếu hụt tại mức giá cũ", sub: "lượng cầu vượt lượng cung, đẩy giá lên" });
    [0, 1].forEach(i => {
      const B = small(root, ST.change - 6.3 + i * 7.6, -2.4), k = M.CHG.k[i];
      const g = asm(`chg${i}`, root, { title: i ? "Cung kém co giãn" : "Cung co giãn", sub: `cùng mức tăng cầu; độ co giãn của cung tại P* ${g2(M.CHG_PES[i])}` });
      curve(B, g, D, 0, 100, { r: 0.03, pal: 'dark', name: "Cầu ban đầu" });
      curve(B, g, Q => M.psK(i, Q), Math.max(0, M.qsK(i, 0)), Math.min(100, M.qsK(i, 10)), { r: 0.04, pal: 'ink', name: "Cung" });
      const dv = liveCurve(B, g, { r: 0.045, pal: 'red', name: "Cầu mới" });
      const gap = rod(sg, { r: 0.07, pal: 'red', name: "Thiếu hụt" });
      const push = arrow(sg, 'red', { r: 0.03, head: 0.18, headR: 0.09, name: "Áp lực lên giá" });
      const line = guide(g, COLOR.ink);
      const dd = moved(dot(g, { r: 0.1, pal: 'ink', name: "Lượng cầu" })), ss = moved(dot(g, { r: 0.1, pal: 'ink', name: "Lượng cung" }));
      let e = M.chgAt(0, i);
      labels.push(...B.tickLabels({ xName: "<i>Q</i>", yName: "<i>P</i>", skipY: [10] }),
        mark(i ? "cung kém co giãn" : "cung co giãn", () => B.P(50, 10).add(V(0, 0.42, 0)), 'board'),
        mark('S', () => B.P(Math.min(100, M.qsK(i, 9.6)), Math.min(9.6, M.psK(i, 100))).add(V(0.25, 0, 0)), 'vec'),
        live(() => e.g > 0.2 ? B.P(Math.min(98, M.qd(1, e.sh)), 1).add(V(0.25, 0.25, 0)) : null, () => "D<sub>1</sub>", "vec red"),
        mark("D<sub>0</sub>", () => B.P(88, D(88)).add(V(-0.3, -0.3, 0)), "vec grey"),
        live(() => e.Qd - e.Qs > 3 ? B.P(50, 0).add(V(0, -0.85, 0)) : null, () => `thiếu hụt ${n0(e.Qd - e.Qs)} tại ${usd(e.P)}`, "vec red"),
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
    const mk = asm('ctlmkt', root, { title: "Cầu và cung", sub: "thị trường pizza" });
    mktCurves(B, mk, labels);
    const su = asm('ctlsurp', root, { title: "Thặng dư tiêu dùng và thặng dư sản xuất", sub: "xanh: của người mua; xám: của người bán, trên các lát vẫn được trao đổi" });
    const csR = reg(B, su, 'blue', 0.22, "Thặng dư tiêu dùng"), psR = reg(B, su, 'dark', 0.22, "Thặng dư sản xuất");
    const dw = asm('ctldwl', root, { title: "Tổn thất vô ích", sub: "các lát có giá trị với người mua hơn chi phí, không còn được trao đổi" });
    const dwR = reg(B, dw, 'red', 0.45, "Tổn thất vô ích");
    const cl = asm('ctl', root, { title: "Mức giá theo luật", sub: "một mức tối đa dưới P*, rồi một mức tối thiểu trên nó" });
    const line = guide(cl, COLOR.ink);
    const dd = moved(dot(cl, { r: 0.11, pal: 'ink', name: "Lượng cầu" })), ss = moved(dot(cl, { r: 0.11, pal: 'ink', name: "Lượng cung" }));
    const gp = asm('ctlgap', root, { title: "Thiếu hụt hay dư thừa", sub: "khoảng chênh mà mức giá theo luật giữ mở" });
    const gap = rod(gp, { r: 0.08, pal: 'red', name: "Thiếu hụt hay dư thừa" });
    let c = M.ctlAt(0);
    const off = () => Math.abs(c.P - M.E0.P) > 0.1;
    labels.push(...mktLabels(B),
      live(() => off() ? B.P(100, c.P).add(V(0.4, 0.25, 0)) : null, () => `${c.half ? "giá sàn" : "giá trần"} ${usd(c.P)}`, 'vec'),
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
    const mk = asm('taxmkt', root, { title: "Cầu và cung", sub: "trước khi có thuế" });
    mktCurves(B, mk, labels);
    const ts = asm('taxs', root, { title: "Cung khi có thuế", sub: `mỗi lát giờ tốn người bán thêm $${M.TAX.t} để bán` });
    const cv = liveCurve(B, ts, { r: 0.05, pal: 'red', name: "Cung cộng thuế" });
    const pb = moved(dot(ts, { r: 0.12, pal: 'ink', name: "Giá người mua trả" })), pss = moved(dot(ts, { r: 0.12, pal: 'ink', name: "Giá người bán giữ lại" }));
    const su = asm('taxsurp', root, { title: "Thặng dư tiêu dùng và thặng dư sản xuất", sub: "những gì người mua và người bán giữ lại" });
    const csR = reg(B, su, 'blue', 0.22, "Thặng dư tiêu dùng"), psR = reg(B, su, 'dark', 0.22, "Thặng dư sản xuất");
    const rv = asm('taxrev', root, { title: "Doanh thu thuế", sub: "thuế nhân với các lát vẫn được bán" });
    const rvR = reg(B, rv, 'ink', 0.3, "Doanh thu thuế");
    const dw = asm('taxdwl', root, { title: "Tổn thất vô ích", sub: "các lát bị thuế ngăn không cho trao đổi" });
    const dwR = reg(B, dw, 'red', 0.5, "Tổn thất vô ích");
    let w = M.wedge(0), g = 0;
    labels.push(...mktLabels(B),
      live(() => g > 0.2 ? B.P(Math.min(100, M.qs(M.MK.pmax - 0.4 - w.t)), Math.min(9.6, M.ps(100) + w.t)).add(V(0.5, 0, 0)) : null, () => "S + thuế", "vec red"),
      live(() => g > 0.5 ? B.P(0, w.Pb).add(V(-0.75, 0, 0)) : null, () => `<i>P</i><sub>b</sub> ${usd(w.Pb)}`, 'tick'),
      live(() => g > 0.5 ? B.P(0, w.Ps).add(V(-0.75, 0, 0)) : null, () => `<i>P</i><sub>s</sub> ${usd(w.Ps)}`, 'tick'),
      live(() => g > 0.5 ? B.P(w.Q / 2, (w.Pb + w.Ps) / 2) : null, () => "doanh thu thuế", 'vec'),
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
    const sh = asm('shares', root, { title: "Ai trả thuế", sub: "đỏ: phần tăng của số người mua trả; xanh: phần giảm của số người bán giữ lại" });
    M.INCID.cases.forEach((cse, i) => {
      const B = small(root, ST.incid - 6.3 + i * 7.6, -2.4), { kd, ks } = cse, { P: p0, Q: q0 } = M.E0;
      const dP = Q => p0 - (Q - q0) / kd, sP = Q => p0 + (Q - q0) / ks;
      const g0 = asm(`inc${i}`, root, { title: cse.name[0].toUpperCase() + cse.name.slice(1), sub: i ? "người mua có thể chuyển đi; người bán thì không" : "người mua không thể chuyển đi; người bán thì có thể" });
      curve(B, g0, dP, Math.max(0, q0 - kd * (10 - p0)), Math.min(100, q0 + kd * p0), { r: 0.04, pal: 'ink', name: "Yêu sách" });
      curve(B, g0, sP, Math.max(0, q0 - ks * p0), Math.min(100, q0 + ks * (10 - p0)), { r: 0.04, pal: 'ink', name: "Cung" });
      const cv = liveCurve(B, g0, { r: 0.045, pal: 'dark', name: "Cung cộng thuế" });
      const lv = guide(g0); lv.set(B.P(0, p0, 0.03), B.P(q0, p0, 0.03));
      const rb = rod(sh, { r: 0.08, pal: 'red', name: "Phần của người mua" }), rs = rod(sh, { r: 0.08, pal: 'blue', name: "Phần của người bán" });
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
    const mk = asm('sqmkt', root, { title: "Cầu và cung", sub: "thị trường pizza" });
    mktCurves(B, mk, labels);
    const sb = asm('sub', root, { title: "Một khoản trợ cấp trên mỗi đơn vị", sub: `$${M.SUBQ.s} mỗi lát trả cho người bán: cung dịch xuống bằng mức đó` });
    const cv = liveCurve(B, sb, { r: 0.05, pal: 'dark', name: "Cung có trợ cấp" });
    const cost = reg(B, sb, 'ink', 0.28, "Chi phí của khoản trợ cấp");
    const qt = asm('quota', root, { title: "Một hạn ngạch", sub: `không được bán quá ${M.SUBQ.quota} nghìn lát` });
    const ql = rod(qt, { r: 0.05, pal: 'dark', name: "Hạn ngạch" });
    const rent = reg(B, qt, 'ink', 0.28, "Lợi từ hạn ngạch");
    const dw = asm('sqdwl', root, { title: "Tổn thất vô ích", sub: "quá nhiều lát với trợ cấp, quá ít với hạn ngạch" });
    const dwR = reg(B, dw, 'red', 0.5, "Tổn thất vô ích");
    let a = M.subqAt(0), w = M.wedge(0), Qq = q0;
    labels.push(...mktLabels(B),
      live(() => !a.half && a.g > 0.3 ? B.P(Math.min(100, M.qs(9.4 + M.SUBQ.s * a.g)), Math.min(9.4, M.ps(100) - M.SUBQ.s * a.g)).add(V(0.6, -0.1, 0)) : null, () => "S − trợ cấp", "vec grey"),
      live(() => !a.half && a.g > 0.6 ? B.P(w.Q * 0.45, (w.Pb + w.Ps) / 2) : null, () => "chi phí với chính phủ", 'vec'),
      live(() => !a.half && a.g > 0.6 ? B.P(w.Q, (w.Pb + w.Ps) / 2).add(V(0.5, 0, 0)) : null, () => 'DWL', "vec red"),
      live(() => a.half && a.g > 0.3 ? B.P(Qq, 10).add(V(0, 0.3, 0)) : null, () => `quota ${n0(Qq)}`, "vec grey"),
      live(() => a.half && a.g > 0.6 ? B.P(Qq * 0.45, (M.pd(Qq) + M.ps(Qq)) / 2) : null, () => "lợi từ hạn ngạch", 'vec'),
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
    const mk = asm('trdmkt', root, { title: "Cầu và cung trong nước", sub: "thị trường pizza, đóng cửa thương mại: P* $" + M.E0.P });
    mktCurves(B, mk, labels);
    const wl = asm('world', root, { title: "Giá thế giới", sub: "một nước nhỏ có thể mua hoặc bán bất kỳ lượng nào ở mức giá đó" });
    const pwL = guide(wl, COLOR.ink), dmL = guide(wl, COLOR.ink);
    const su = asm('tsurp', root, { title: "Thặng dư tiêu dùng và thặng dư sản xuất", sub: "xanh: của người mua trong nước; xám: của người bán trong nước" });
    const csR = reg(B, su, 'blue', 0.22, "Thặng dư tiêu dùng"), psR = reg(B, su, 'dark', 0.22, "Thặng dư sản xuất");
    const im = asm('imports', root, { title: "Nhập khẩu hoặc xuất khẩu", sub: "khoảng chênh giữa lượng cầu và lượng cung trong nước, được lấp bằng thương mại" });
    const gap = rod(im, { r: 0.08, pal: 'ink', name: "Nhập khẩu hoặc xuất khẩu" });
    const tf = asm('tariff', root, { title: "Tác động của thuế quan", sub: "xám: doanh thu của chính phủ; đỏ: hai tam giác tổn thất vô ích" });
    const rv = reg(B, tf, 'ink', 0.3, "Doanh thu thuế quan"), dl1 = reg(B, tf, 'red', 0.5, "Tổn thất vô ích: làm quá nhiều trong nước"), dl2 = reg(B, tf, 'red', 0.5, "Tổn thất vô ích: mua quá ít");
    let t = M.trdAt(0);
    const tar = () => t.P - t.pw > 0.02;
    labels.push(...mktLabels(B),
      live(() => B.P(50, 10).add(V(0, 0.45, 0)), () => M.TRD_PH[t.k][2], 'board'),
      live(() => B.P(100, t.pw).add(V(0.45, tar() ? -0.15 : 0, 0)), () => "<i>P</i><sub>w</sub> " + usd(t.pw), 'vec'),
      live(() => tar() ? B.P(100, t.P).add(V(0.7, 0.15, 0)) : null, () => "<i>P</i><sub>w</sub> + thuế quan", 'vec'),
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
