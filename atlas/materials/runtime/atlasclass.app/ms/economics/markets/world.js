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
  ...(note ? [mark("<i>P</i> dalam $ sekeping, <i>Q</i> dalam ribu kepingan seminggu", () => B.P(50, 0).add(V(0, -1.1, 0)), 'tick')] : [])];
const D = Q => M.pd(Q), S = Q => M.ps(Q);
const setD = (cv, sh) => cv.set(Q => M.pd(Q, sh), Math.max(0, M.qd(M.MK.pmax, sh)), Math.min(M.MK.qmax, M.qd(0, sh)));
const setS = (cv, sh) => cv.set(Q => M.ps(Q, sh), Math.max(0, M.qs(0, sh)), Math.min(M.MK.qmax, M.qs(M.MK.pmax, sh)));
// supply moved up by a tax t (down for a subsidy): the price sellers need plus t
const setSt = (cv, t) => cv.set(Q => M.ps(Q) + t, Math.max(0, M.qs(-t)), Math.min(M.MK.qmax, M.qs(M.MK.pmax - t)));
// the market's two curves, drawn once, with their names
function mktCurves(B, parent, labels, { d = true, s = true, r = 0.04, pal = 'ink' } = {}) {
  if (d) { curve(B, parent, D, 0, 100, { r, pal, name: "Tuntutan" }); labels.push(mark('D', () => B.P(96, D(96)).add(V(0.2, 0.25, 0)), 'vec')); }
  if (s) { curve(B, parent, S, 0, 100, { r, pal, name: "Penawaran" }); labels.push(mark('S', () => B.P(100, S(100)).add(V(0.25, 0, 0)), 'vec')); }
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
    const gs = asm('groups', root, { title: "Dua kumpulan pembeli", sub: "pelajar dan pekerja pejabat, masing-masing dengan permintaan sendiri" });
    G.forEach((g, i) => curve(B, gs, Q => (g.a - Q) / g.b, 0, g.a, { r: 0.03, pal: 'dark', name: `Permintaan ${g.name[0].toUpperCase() + g.name.slice(1)}` }));
    const da = moved(dot(gs, { r: 0.11, pal: 'red', name: "Kuantiti diminta pelajar" })), db = moved(dot(gs, { r: 0.11, pal: 'blue', name: "Kuantiti diminta pekerja pejabat" }));
    const md = asm('mdemand', root, { title: "Permintaan pasaran", sub: "kuantiti kedua-dua kumpulan dijumlahkan pada setiap harga" });
    curve(B, md, D, 0, 100, { r: 0.045, pal: 'ink', name: "Permintaan pasaran" });
    const sm = asm('sum', root, { title: "Menjumlahkan merentas", sub: "pada setiap harga: kuantiti pelajar ditambah kuantiti pekerja pejabat" });
    const ra = rod(sm, { r: 0.06, pal: 'red', name: "Kuantiti pelajar" }), rb = rod(sm, { r: 0.06, pal: 'blue', name: "Kuantiti pekerja pejabat" });
    const ball = moved(dot(sm, { r: 0.17, pal: 'ink', name: "Harga dan kuantiti diminta pasaran" }));
    const read = readLines(B, sm);
    let P = M.E0.P;
    const qa = () => M.qg(0, P), qb = () => M.qg(1, P);
    labels.push(...mktLabels(B),
      mark("D<sub>pasaran</sub>", () => B.P(88, D(88)).add(V(0.35, 0.3, 0)), 'vec'),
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
    const d0 = asm('d0', root, { title: "Permintaan sebelum", sub: "permintaan asal bagi piza" });
    curve(B, d0, D, 0, 100, { r: 0.035, pal: 'dark', name: "Permintaan asal" });
    const d1 = asm('d1', root, { title: "Permintaan sekarang", sub: "beranjak oleh perubahan dalam penentu permintaan" });
    const cv = liveCurve(B, d1, { r: 0.05, pal: 'red', name: "Tuntutan" });
    const push = arrow(d1, 'red', { r: 0.035, head: 0.2, headR: 0.1, name: "Anjakan" });
    const at = asm('atp', root, { title: "Kuantiti diminta pada $" + M.E0.P, sub: "harga yang sama, kuantiti yang berbeza" });
    const ball = moved(dot(at, { r: 0.17, pal: 'ink', name: "Kuantiti diminta pada P*" }));
    guide(at).set(B.P(0, M.E0.P, 0.03), B.P(100, M.E0.P, 0.03));
    let e = M.dshAt(0);
    labels.push(...mktLabels(B), mark("D<sub>0</sub>", () => B.P(84, D(84)).add(V(-0.2, -0.32, 0)), "vec grey"),
      live(() => e.g > 0.1 ? B.P(Math.min(96, M.qd(1.6, e.sh)), 1.6).add(V(0.4, 0.15, 0)) : null, () => "D<sub>1</sub>", "vec red"),
      live(() => B.P(50, 10).add(V(0, 0.45, 0)), () => `${M.DSH.cases[e.k][1]}: permintaan ${M.DSH.cases[e.k][0] > 0 ? 'increases' : 'decreases'}`, 'board'),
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
    const s0 = asm('s0', root, { title: "Penawaran sebelum", sub: "kuantiti ditawarkan pada setiap harga" });
    curve(B, s0, S, 0, 100, { r: 0.035, pal: 'dark', name: "Penawaran asal" });
    const s1 = asm('s1', root, { title: "Penawaran sekarang", sub: "beranjak oleh perubahan dalam penentu penawaran" });
    const cv = liveCurve(B, s1, { r: 0.05, pal: 'red', name: "Penawaran" });
    const pt = asm('spt', root, { title: "Harga dan kuantiti ditawarkan", sub: "satu titik pada lengkung penawaran" });
    const ball = moved(dot(pt, { r: 0.17, pal: 'ink', name: "Harga dan kuantiti ditawarkan" }));
    const read = readLines(B, pt);
    let a = M.supAt(0);
    const q = () => M.qs(a.P, a.shift);
    labels.push(...mktLabels(B), mark("S<sub>0</sub>", () => B.P(100, S(100)).add(V(0.35, 0, 0)), "vec grey"),
      live(() => a.mode === 'shift' && Math.abs(a.shift) > 8 ? B.P(Math.min(100, M.qs(8, a.shift)), Math.min(8, M.ps(100, a.shift))).add(V(0.4, 0, 0)) : null, () => "S<sub>1</sub>", "vec red"),
      live(() => B.P(50, 10).add(V(0, 0.45, 0)), () => a.mode === 'along' ? "harga berubah: pergerakan di sepanjang S" : `penentu berubah: S beranjak ${a.shift > 0 ? 'right' : 'left'}`, 'board'),
      ...axisReads(B, q, () => a.P));
    ups.push(s => { a = M.supAt(M.clk(s, 'supply')); setS(cv, a.shift); cv.visible = a.mode === 'shift'; putAt(B, ball, q(), a.P, 0.12); read(q(), a.P); });
  }

  // ---------- 2.3 elasticity along a straight demand line, by the midpoint formula ----------
  {
    const B = market(root, ST.ped - 3.3, -2.7), Qu = M.qd(M.PUNIT);
    const el = asm('elastic', root, { title: "Bahagian kenyal", sub: `di atas $${M.PUNIT}: |E| > 1` });
    curve(B, el, D, 0, Qu, { r: 0.05, pal: 'red', name: "Bahagian kenyal" });
    const inel = asm('inelastic', root, { title: "Bahagian tidak kenyal", sub: `di bawah $${M.PUNIT}: |E| < 1` });
    curve(B, inel, D, Qu, 100, { r: 0.05, pal: 'blue', name: "Bahagian tidak kenyal" });
    const un = asm('unit', root, { title: "Kenyal unit", sub: "titik tengah garis" });
    putAt(B, dot(un, { r: 0.13, pal: 'ink', name: "Titik kenyal unit" }), Qu, M.PUNIT, 0.08);
    const st = asm('step', root, { title: "Perubahan harga", sub: "daripada satu titik ke titik lain, diukur dengan formula titik tengah" });
    const p1 = moved(dot(st, { r: 0.11, pal: 'dark', name: "Sebelum" })), p2 = moved(dot(st, { r: 0.11, pal: 'dark', name: "Selepas" }));
    const ball = moved(dot(st, { r: 0.17, pal: 'ink', name: "Harga dan kuantiti diminta" }));
    const dp = rod(st, { r: 0.035, pal: 'ink', name: "Perubahan dalam harga" }), dq = rod(st, { r: 0.035, pal: 'ink', name: "Perubahan dalam kuantiti" });
    let e = M.pedAt(0);
    labels.push(...mktLabels(B),
      mark("kenyal: |<i>E</i>| > 1", () => B.P(10, M.pd(10)).add(V(1.2, 0.35, 0)), "vec red"),
      mark("tidak kenyal: |<i>E</i>| < 1", () => B.P(78, M.pd(78)).add(V(0.85, 0.35, 0)), "vec blue"),
      mark("kenyal unit", () => B.P(Qu, M.PUNIT).add(V(-1.0, -0.25, 0)), 'vec'),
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
    const dm = asm('trd', root, { title: "Tuntutan", sub: "garis permintaan pasaran piza" });
    curve(L, dm, D, 0, 100, { r: 0.04, pal: 'ink', name: "Tuntutan" });
    const rc = asm('trrect', root, { title: "Jumlah hasil", sub: "harga × kuantiti: apa yang dibelanjakan pembeli, diterima penjual" });
    const box = reg(L, rc, 'red', 0.3, "Jumlah hasil");
    const ball = moved(dot(rc, { r: 0.15, pal: 'ink', name: "Harga dan kuantiti" }));
    const hill = asm('trcurve', root, { title: "Jumlah hasil pada setiap kuantiti", sub: "meningkat selagi permintaan kenyal, jatuh apabila ia tidak kenyal" });
    curve(R, hill, M.TRQ, 0, 100, { r: 0.045, pal: 'ink', name: "Lengkung jumlah hasil" });
    const top = guide(hill); top.set(R.P(M.qd(M.PUNIT), 0, 0.03), R.P(M.qd(M.PUNIT), M.TRMAX, 0.03));
    const tb = moved(dot(hill, { r: 0.15, pal: 'red', name: "Jumlah hasil sekarang" }));
    let P = M.E0.P;
    labels.push(...mktLabels(L, false), mark('D', () => L.P(96, D(96)).add(V(0.2, 0.25, 0)), 'vec'),
      ...R.tickLabels({ xName: "<i>Q</i>", yName: 'TR', skipY: [250] }),
      mark("TR dalam $ ribu seminggu", () => R.P(50, 0).add(V(0, -1, 0)), 'tick'),
      mark(`maks $${M.TRMAX}`, () => R.P(M.qd(M.PUNIT), M.TRMAX).add(V(0, 0.35, 0)), 'tick'),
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
    const ray = asm('unitray', root, { title: "Melalui asalan", sub: "mana-mana garis penawaran lurus melalui asalan adalah kenyal unit" });
    guide(ray, COLOR.lo).set(B.P(0, 0, 0.03), B.P(100, 100 / M.K1, 0.03));
    const pv = asm('pivot', root, { title: "Garis penawaran", sub: "berputar daripada menegak (tidak kenyal sempurna) kepada mendatar (kenyal sempurna)" });
    const ln = rod(pv, { r: 0.05, pal: 'red', name: "Penawaran" });
    const pt = asm('pespt', root, { title: "Titik yang diukur", sub: `Q* = ${q0}, P* = $${p0}` });
    putAt(B, dot(pt, { r: 0.17, pal: 'ink', name: "Titik yang diukur" }), q0, p0, 0.12);
    readLines(B, pt)(q0, p0);
    let e = M.pesAt(0);
    const kind = x => x < 1e-3 ? "tidak kenyal sempurna: menegak" : x === Infinity ? "kenyal sempurna: mendatar" : Math.abs(x - 1) < 0.04 ? "kenyal unit: melalui asalan" : x < 1 ? "tidak kenyal: bertemu paksi Q" : "kenyal: bertemu paksi P";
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
    const ib = asm('income', root, { title: "Kenyalan pendapatan permintaan", sub: `% perubahan dalam kuantiti diminta ÷ kenaikan pendapatan ${M.INC.dI}%` });
    const iBars = bars(I, ib, 3, { pal: 'red', name: "Kenyalan pendapatan", opacity: 0.9 });
    guide(ib, COLOR.lo).set(I.P(0, 1, 0.03), I.P(3, 1, 0.03));
    const cb = asm('cross', root, { title: "Kenyalan silang harga permintaan", sub: `% perubahan dalam kuantiti diminta ÷ kenaikan ${M.CROSS.dP}% dalam harga ${M.CROSS.of}` });
    const cBars = bars(C, cb, 3, { pal: 'blue', name: "Kenyalan silang harga", opacity: 0.9 });
    let g = 1;
    const sgn = v => (v < -1e-9 ? '−' : v > 1e-9 ? '+' : '') + Math.abs(v).toFixed(1);
    const kindI = v => v < 0 ? 'inferior' : v > 1 ? 'luxury' : 'necessity', kindC = v => v > 0 ? 'substitute' : v < 0 ? 'complement' : 'unrelated';
    labels.push(...I.tickLabels({ xTicks: false, xName: '', yName: '' }).slice(0, -2), ...C.tickLabels({ xTicks: false, xName: '', yName: '' }).slice(0, -2),
      mark("kenyalan pendapatan", () => I.P(1.5, 2).add(V(0, 0.45, 0)), 'board'), mark(`silang harga, dengan ${M.CROSS.of}`, () => C.P(1.5, 2).add(V(0, 0.45, 0)), 'board'),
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
    const mk = asm('mkt', root, { title: "Permintaan dan penawaran", sub: "pasaran piza" });
    mktCurves(B, mk, labels);
    const cs = asm('cs', root, { title: "Lebihan pengguna", sub: "apa yang sanggup dibayar pembeli, tolak apa yang mereka bayar" });
    const csR = reg(B, cs, 'red', 0.3, "Lebihan pengguna"), csL = rod(cs, { r: 0.05, pal: 'red', name: "Lebihan seorang pembeli" });
    const ps = asm('ps', root, { title: "Lebihan pengeluar", sub: "apa yang diterima penjual, tolak jumlah paling sedikit yang akan mereka terima" });
    const psR = reg(B, ps, 'blue', 0.3, "Lebihan pengeluar"), psL = rod(ps, { r: 0.05, pal: 'blue', name: "Lebihan seorang penjual" });
    const eq = asm('eqpt', root, { title: "Keseimbangan", sub: `P* = $${p0}, Q* = ${q0} ribu` });
    putAt(B, dot(eq, { r: 0.16, pal: 'ink', name: "Keseimbangan" }), q0, p0, 0.1);
    guide(eq, COLOR.ink).set(B.P(0, p0, 0.03), B.P(q0, p0, 0.03));
    const wd = moved(dot(cs, { r: 0.1, pal: 'red', name: "Pembeli sut" })), ws = moved(dot(ps, { r: 0.1, pal: 'blue', name: "Penjual sut" }));
    let x = q0;
    labels.push(...mktLabels(B), mark(`<i>P</i>* = $${p0}`, () => B.P(0, p0).add(V(-0.85, 0, 0)), 'tick'), mark(`<i>Q</i>* = ${q0}`, () => B.P(q0, 0).add(V(0, -0.55, 0)), 'tick'),
      live(() => x > 30 ? B.P(16, 5.6) : null, () => 'CS', "vec red"), live(() => x > 30 ? B.P(16, 3.1) : null, () => 'PS', "vec blue"),
      live(() => x > 2 && x < q0 - 2 ? B.P(x, M.pd(x)).add(V(1.5, 0.3, 0)) : null, () => `sanggup bayar ${usd(M.pd(x))}, bayar $${p0}`, 'tick'));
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
    const mk = asm('effmkt', root, { title: "Permintaan dan penawaran", sub: "faedah sut dan kos sut setiap kepingan" });
    mktCurves(B, mk, labels);
    const ts = asm('ts', root, { title: "Jumlah lebihan", sub: "nilai kepingan yang didagangkan, tolak kos untuk membuatnya" });
    const tsR = reg(B, ts, 'blue', 0.28, "Jumlah lebihan");
    const dw = asm('dwl', root, { title: "Kerugian mati", sub: "lebihan yang hilang kerana mendagangkan terlalu sedikit atau terlalu banyak" });
    const dwR = reg(B, dw, 'red', 0.45, "Kerugian mati");
    const ql = asm('qline', root, { title: "Kuantiti yang didagangkan", sub: "digerakkan menjauhi Q* dan kembali" });
    const line = rod(ql, { r: 0.04, pal: 'ink', name: "Kuantiti yang didagangkan" });
    let Q = q0;
    // the deadweight-loss label sits just under the triangle's lower edge: supply when too few, demand when too many
    const under = () => { const x = (Q + q0) / 2; return B.P(x, Math.min(M.pd(x), M.ps(x))).add(V(0, -0.38, 0)); };
    labels.push(...mktLabels(B), mark("= MB", () => B.P(96, D(96)).add(V(0.75, 0.25, 0)), 'vec'), mark("= MC", () => B.P(100, S(100)).add(V(0.8, 0, 0)), 'vec'),
      live(() => B.P(Math.min(Q, q0) * 0.3, 4.6), () => "jumlah lebihan", "vec blue"),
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
    const sg = asm('shortage', root, { title: "Kekurangan pada harga lama", sub: "kuantiti diminta melebihi kuantiti ditawarkan, menolak harga ke atas" });
    [0, 1].forEach(i => {
      const B = small(root, ST.change - 6.3 + i * 7.6, -2.4), k = M.CHG.k[i];
      const g = asm(`chg${i}`, root, { title: i ? "Penawaran tidak kenyal" : "Penawaran kenyal", sub: `kenaikan permintaan yang sama; kenyalan penawaran pada P* ${g2(M.CHG_PES[i])}` });
      curve(B, g, D, 0, 100, { r: 0.03, pal: 'dark', name: "Permintaan asal" });
      curve(B, g, Q => M.psK(i, Q), Math.max(0, M.qsK(i, 0)), Math.min(100, M.qsK(i, 10)), { r: 0.04, pal: 'ink', name: "Penawaran" });
      const dv = liveCurve(B, g, { r: 0.045, pal: 'red', name: "Permintaan baharu" });
      const gap = rod(sg, { r: 0.07, pal: 'red', name: "Kekurangan" });
      const push = arrow(sg, 'red', { r: 0.03, head: 0.18, headR: 0.09, name: "Tekanan pada harga" });
      const line = guide(g, COLOR.ink);
      const dd = moved(dot(g, { r: 0.1, pal: 'ink', name: "Kuantiti diminta" })), ss = moved(dot(g, { r: 0.1, pal: 'ink', name: "Kuantiti ditawarkan" }));
      let e = M.chgAt(0, i);
      labels.push(...B.tickLabels({ xName: "<i>Q</i>", yName: "<i>P</i>", skipY: [10] }),
        mark(i ? "penawaran tidak kenyal" : "penawaran kenyal", () => B.P(50, 10).add(V(0, 0.42, 0)), 'board'),
        mark('S', () => B.P(Math.min(100, M.qsK(i, 9.6)), Math.min(9.6, M.psK(i, 100))).add(V(0.25, 0, 0)), 'vec'),
        live(() => e.g > 0.2 ? B.P(Math.min(98, M.qd(1, e.sh)), 1).add(V(0.25, 0.25, 0)) : null, () => "D<sub>1</sub>", "vec red"),
        mark("D<sub>0</sub>", () => B.P(88, D(88)).add(V(-0.3, -0.3, 0)), "vec grey"),
        live(() => e.Qd - e.Qs > 3 ? B.P(50, 0).add(V(0, -0.85, 0)) : null, () => `kekurangan ${n0(e.Qd - e.Qs)} pada ${usd(e.P)}`, "vec red"),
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
    const mk = asm('ctlmkt', root, { title: "Permintaan dan penawaran", sub: "pasaran piza" });
    mktCurves(B, mk, labels);
    const su = asm('ctlsurp', root, { title: "Lebihan pengguna dan pengeluar", sub: "biru: milik pembeli; kelabu: milik penjual, pada kepingan yang masih didagangkan" });
    const csR = reg(B, su, 'blue', 0.22, "Lebihan pengguna"), psR = reg(B, su, 'dark', 0.22, "Lebihan pengeluar");
    const dw = asm('ctldwl', root, { title: "Kerugian mati", sub: "kepingan yang bernilai lebih kepada pembeli daripada kosnya, tidak lagi didagangkan" });
    const dwR = reg(B, dw, 'red', 0.45, "Kerugian mati");
    const cl = asm('ctl', root, { title: "Harga yang sah", sub: "maksimum di bawah P*, kemudian minimum di atasnya" });
    const line = guide(cl, COLOR.ink);
    const dd = moved(dot(cl, { r: 0.11, pal: 'ink', name: "Kuantiti diminta" })), ss = moved(dot(cl, { r: 0.11, pal: 'ink', name: "Kuantiti ditawarkan" }));
    const gp = asm('ctlgap', root, { title: "Kekurangan atau lebihan", sub: "jurang yang dibiarkan terbuka oleh harga yang sah" });
    const gap = rod(gp, { r: 0.08, pal: 'red', name: "Kekurangan atau lebihan" });
    let c = M.ctlAt(0);
    const off = () => Math.abs(c.P - M.E0.P) > 0.1;
    labels.push(...mktLabels(B),
      live(() => off() ? B.P(100, c.P).add(V(0.4, 0.25, 0)) : null, () => `${c.half ? "paras bawah harga" : "siling harga"} ${usd(c.P)}`, 'vec'),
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
    const mk = asm('taxmkt', root, { title: "Permintaan dan penawaran", sub: "sebelum cukai" });
    mktCurves(B, mk, labels);
    const ts = asm('taxs', root, { title: "Penawaran dengan cukai", sub: `setiap kepingan kini berkos penjual $${M.TAX.t} lebih untuk dijual` });
    const cv = liveCurve(B, ts, { r: 0.05, pal: 'red', name: "Penawaran ditambah cukai" });
    const pb = moved(dot(ts, { r: 0.12, pal: 'ink', name: "Harga yang dibayar pembeli" })), pss = moved(dot(ts, { r: 0.12, pal: 'ink', name: "Harga yang disimpan penjual" }));
    const su = asm('taxsurp', root, { title: "Lebihan pengguna dan pengeluar", sub: "apa yang disimpan pembeli dan penjual" });
    const csR = reg(B, su, 'blue', 0.22, "Lebihan pengguna"), psR = reg(B, su, 'dark', 0.22, "Lebihan pengeluar");
    const rv = asm('taxrev', root, { title: "Hasil cukai", sub: "cukai didarab kepingan yang masih dijual" });
    const rvR = reg(B, rv, 'ink', 0.3, "Hasil cukai");
    const dw = asm('taxdwl', root, { title: "Kerugian mati", sub: "kepingan yang dihentikan daripada didagangkan oleh cukai" });
    const dwR = reg(B, dw, 'red', 0.5, "Kerugian mati");
    let w = M.wedge(0), g = 0;
    labels.push(...mktLabels(B),
      live(() => g > 0.2 ? B.P(Math.min(100, M.qs(M.MK.pmax - 0.4 - w.t)), Math.min(9.6, M.ps(100) + w.t)).add(V(0.5, 0, 0)) : null, () => "S + cukai", "vec red"),
      live(() => g > 0.5 ? B.P(0, w.Pb).add(V(-0.75, 0, 0)) : null, () => `<i>P</i><sub>b</sub> ${usd(w.Pb)}`, 'tick'),
      live(() => g > 0.5 ? B.P(0, w.Ps).add(V(-0.75, 0, 0)) : null, () => `<i>P</i><sub>s</sub> ${usd(w.Ps)}`, 'tick'),
      live(() => g > 0.5 ? B.P(w.Q / 2, (w.Pb + w.Ps) / 2) : null, () => "hasil cukai", 'vec'),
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
    const sh = asm('shares', root, { title: "Siapa yang membayar cukai", sub: "merah: kenaikan dalam apa yang dibayar pembeli; biru: kejatuhan dalam apa yang disimpan penjual" });
    M.INCID.cases.forEach((cse, i) => {
      const B = small(root, ST.incid - 6.3 + i * 7.6, -2.4), { kd, ks } = cse, { P: p0, Q: q0 } = M.E0;
      const dP = Q => p0 - (Q - q0) / kd, sP = Q => p0 + (Q - q0) / ks;
      const g0 = asm(`inc${i}`, root, { title: cse.name[0].toUpperCase() + cse.name.slice(1), sub: i ? "pembeli boleh beralih; penjual tidak boleh" : "pembeli tidak boleh beralih; penjual boleh" });
      curve(B, g0, dP, Math.max(0, q0 - kd * (10 - p0)), Math.min(100, q0 + kd * p0), { r: 0.04, pal: 'ink', name: "Tuntutan" });
      curve(B, g0, sP, Math.max(0, q0 - ks * p0), Math.min(100, q0 + ks * (10 - p0)), { r: 0.04, pal: 'ink', name: "Penawaran" });
      const cv = liveCurve(B, g0, { r: 0.045, pal: 'dark', name: "Penawaran ditambah cukai" });
      const lv = guide(g0); lv.set(B.P(0, p0, 0.03), B.P(q0, p0, 0.03));
      const rb = rod(sh, { r: 0.08, pal: 'red', name: "Bahagian pembeli" }), rs = rod(sh, { r: 0.08, pal: 'blue', name: "Bahagian penjual" });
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
    const mk = asm('sqmkt', root, { title: "Permintaan dan penawaran", sub: "pasaran piza" });
    mktCurves(B, mk, labels);
    const sb = asm('sub', root, { title: "Subsidi seunit", sub: `$${M.SUBQ.s} sekeping dibayar kepada penjual: penawaran bergerak ke bawah sebanyak itu` });
    const cv = liveCurve(B, sb, { r: 0.05, pal: 'dark', name: "Penawaran dengan subsidi" });
    const cost = reg(B, sb, 'ink', 0.28, "Kos subsidi");
    const qt = asm('quota', root, { title: "Kuota", sub: `tidak lebih daripada ${M.SUBQ.quota} ribu kepingan boleh dijual` });
    const ql = rod(qt, { r: 0.05, pal: 'dark', name: "Kuota" });
    const rent = reg(B, qt, 'ink', 0.28, "Sewa kuota");
    const dw = asm('sqdwl', root, { title: "Kerugian mati", sub: "terlalu banyak kepingan dengan subsidi, terlalu sedikit dengan kuota" });
    const dwR = reg(B, dw, 'red', 0.5, "Kerugian mati");
    let a = M.subqAt(0), w = M.wedge(0), Qq = q0;
    labels.push(...mktLabels(B),
      live(() => !a.half && a.g > 0.3 ? B.P(Math.min(100, M.qs(9.4 + M.SUBQ.s * a.g)), Math.min(9.4, M.ps(100) - M.SUBQ.s * a.g)).add(V(0.6, -0.1, 0)) : null, () => "S − subsidi", "vec grey"),
      live(() => !a.half && a.g > 0.6 ? B.P(w.Q * 0.45, (w.Pb + w.Ps) / 2) : null, () => "kos kepada kerajaan", 'vec'),
      live(() => !a.half && a.g > 0.6 ? B.P(w.Q, (w.Pb + w.Ps) / 2).add(V(0.5, 0, 0)) : null, () => 'DWL', "vec red"),
      live(() => a.half && a.g > 0.3 ? B.P(Qq, 10).add(V(0, 0.3, 0)) : null, () => `quota ${n0(Qq)}`, "vec grey"),
      live(() => a.half && a.g > 0.6 ? B.P(Qq * 0.45, (M.pd(Qq) + M.ps(Qq)) / 2) : null, () => "sewa kuota", 'vec'),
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
    const mk = asm('trdmkt', root, { title: "Permintaan dan penawaran domestik", sub: "pasaran piza, tertutup kepada perdagangan: P* $" + M.E0.P });
    mktCurves(B, mk, labels);
    const wl = asm('world', root, { title: "Harga dunia", sub: "negara kecil boleh membeli atau menjual sebarang jumlah padanya" });
    const pwL = guide(wl, COLOR.ink), dmL = guide(wl, COLOR.ink);
    const su = asm('tsurp', root, { title: "Lebihan pengguna dan pengeluar", sub: "biru: milik pembeli domestik; kelabu: milik penjual domestik" });
    const csR = reg(B, su, 'blue', 0.22, "Lebihan pengguna"), psR = reg(B, su, 'dark', 0.22, "Lebihan pengeluar");
    const im = asm('imports', root, { title: "Import atau eksport", sub: "jurang antara kuantiti diminta dengan ditawarkan domestik, diisi oleh perdagangan" });
    const gap = rod(im, { r: 0.08, pal: 'ink', name: "Import atau eksport" });
    const tf = asm('tariff', root, { title: "Kesan tarif", sub: "kelabu: hasil kerajaan; merah: dua segi tiga kerugian mati" });
    const rv = reg(B, tf, 'ink', 0.3, "Hasil tarif"), dl1 = reg(B, tf, 'red', 0.5, "Kerugian mati: terlalu banyak dibuat di dalam negara"), dl2 = reg(B, tf, 'red', 0.5, "Kerugian mati: terlalu sedikit dibeli");
    let t = M.trdAt(0);
    const tar = () => t.P - t.pw > 0.02;
    labels.push(...mktLabels(B),
      live(() => B.P(50, 10).add(V(0, 0.45, 0)), () => M.TRD_PH[t.k][2], 'board'),
      live(() => B.P(100, t.pw).add(V(0.45, tar() ? -0.15 : 0, 0)), () => "<i>P</i><sub>w</sub> " + usd(t.pw), 'vec'),
      live(() => tar() ? B.P(100, t.P).add(V(0.7, 0.15, 0)) : null, () => "<i>P</i><sub>w</sub> + tarif", 'vec'),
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
