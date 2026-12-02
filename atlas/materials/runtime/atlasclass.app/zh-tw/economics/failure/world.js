// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the calculus kit for every market; goods, boats, units of output and tax bars as paper solids.
// Red marks what the page is about: the deadweight loss, the social curve the market ignores (MSC, MSB), the tax or
// subsidy that moves a curve, the price ceiling, the Lorenz curve, the tax rates. Blue is the second thing: the
// surplus kept, the external cost or benefit per unit, the tax revenue or subsidy cost, the profit, the output.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, region, putAt, V } from '../kit.js';
import { part, box, shadeMat, arrow, setArrow } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { neg: 0, eff: 30, pos: 60, pigou: 90, subsidy: 120, goods: 150, free: 178, commons: 206, pertax: 236, mono: 266, reg: 296, lorenz: 326, wages: 354, taxes: 382 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const usd = (v, n = 0) => `$${v.toFixed(n)}`;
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
// a block moved and sized every frame or once
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.visible = x1 - x0 > 1e-3 && y1 - y0 > 1e-3; m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a bar on board B from math (xa, y0) to (xb, y1), standing d out of the paper
const barOn = (B, m, xa, xb, y0, y1, d = 0.3) => { const a = B.P(xa, y0), b = B.P(xb, y1); place(m, a.x, b.x, a.y, b.y, 0.02, 0.02 + d); };
const moved = m => { m.userData.home = null; return m; };
// up from the x-axis and across to the y-axis, through a point: the dashed reading lines of every market graph
function readLines(B, parent) {
  const up = guide(parent), across = guide(parent);
  return (x, y) => { up.set(B.P(x, B.y0, 0.03), B.P(x, y, 0.03)); across.set(B.P(x, y, 0.03), B.P(B.x0, y, 0.03)); };
}
// a horizontal rod across board B at y, from x = a to b
const hline = (B, m, y, a, b, lift = 0.05) => setRod(m, B.P(a, y, lift), B.P(b, y, lift));
// a market graph: P up, Q across, with the units written under it
const mktLabels = (B, units, skip = []) => [...B.tickLabels({ xName: "<i>Q</i>", yName: "<i>P</i>", skipY: [B.y1, ...skip] }), mark(units, () => B.P((B.x0 + B.x1) / 2, 0).add(V(0, -1.05, 0)), 'tick')];
// a value read off an axis where a dashed line meets it
const onQ = (B, q, html, cls = 'vec') => live(() => B.P(q(), 0).add(V(0, -0.55, 0)), html, cls);
const onP = (B, p, html, cls = 'vec') => live(() => B.P(0, p()).add(V(-0.8, 0, 0)), html, cls);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 6.2: a negative production externality; MSC above MPC, too much is made ----------
  {
    const N = M.NEG, B = board(root, ST.neg - 3.6, -3, [0, N.qmax], [0, N.pmax], [0.09, 0.06], [10, 10], [20, 20]);
    const mk = asm('market', root, { title: "化學品市場", sub: "買方的需求與廠商自己的成本" });
    curve(B, mk, Q => N.D(Q), 0, N.qmax, { r: 0.04, pal: 'ink', name: "需求：邊際私人效益與社會效益" });
    curve(B, mk, Q => N.S(Q), 0, N.qmax, { r: 0.04, pal: 'ink', name: "供給：邊際私人成本" });
    const meq = asm('meq', root, { title: "市場均衡", sub: "MPB = MPC 處：買方與賣方所選擇的" });
    putAt(B, dot(meq, { r: 0.16, pal: 'ink', name: "市場均衡" }), M.NEG_M.Q, M.NEG_M.P, 0.1);
    readLines(B, meq)(M.NEG_M.Q, M.NEG_M.P);
    const ms = asm('msc', root, { title: "邊際社會成本", sub: "廠商的成本，加上煙對小鎮造成的成本" });
    const cv = liveCurve(B, ms, { r: 0.05, pal: 'red', name: "邊際社會成本" });
    const ext = arrow(ms, 'blue', { r: 0.04, head: 0.2, headR: 0.1, name: "每桶的外部成本" });
    const op = asm('opt', root, { title: "社會最適點", sub: "MSB = MSC 處" });
    const ball = moved(dot(op, { r: 0.18, pal: 'red', name: "社會最適點" }));
    const read = readLines(B, op);
    const dw = asm('dwl', root, { title: "無謂損失", sub: "對社會的成本大於效益的那些單位" });
    const tri = region(B, dw, { pal: 'red', opacity: 0.32, name: "無謂損失" });
    let e = 0, o = M.NEG_M;
    labels.push(...mktLabels(B, "<i>P</i>（美元/桶），<i>Q</i>（千桶/週）", [M.NEG_M.P]),
      mark("D = MPB = MSB", () => B.P(70, N.D(70)).add(V(0.9, 0.35, 0)), 'vec'),
      mark("S = MPC", () => B.P(N.qmax, N.S(N.qmax)).add(V(0.85, 0, 0)), 'vec'),
      live(() => e > 3 ? B.P(78 - e, M.MSC(78 - e, e)).add(V(-0.75, 0.2, 0)) : null, () => 'MSC', "vec red"),
      live(() => e > 3 ? B.P(12, N.S(12) + e / 2 - 4).add(V(-0.45, 0, 0)) : null, () => 'MEC', "vec blue"),
      mark("<i>Q</i><sub>m</sub>", () => B.P(M.NEG_M.Q, 0).add(V(0, -0.55, 0)), 'vec'), mark(usd(M.NEG_M.P), () => B.P(0, M.NEG_M.P).add(V(-0.8, 0, 0)), 'vec'),
      onQ(B, () => o.Q, () => e > 3 ? "<i>Q</i>*" : '', "vec red"), onP(B, () => o.P, () => e > 3 ? usd(o.P) : '', "vec red"),
      live(() => e > 6 ? B.P(56, 60).add(V(0, 0, 0.2)) : null, () => `DWL ${usd(0.5 * (M.NEG_M.Q - o.Q) * e)}k`, "vec red"));
    ups.push(s => {
      e = M.negE(M.clk(s, 'neg')); o = N.eq(0, e);
      cv.set(Q => M.MSC(Q, e), 0, N.qmax - e); cv.visible = e > 0.4;
      setArrow(ext, B.P(12, N.S(12), 0.12), V(0, e * B.uy, 0), e > 1.5 ? 1 : 0);
      putAt(B, ball, o.Q, o.P, 0.14); ball.visible = e > 0.4; read(o.Q, o.P);
      tri.set(Q => N.D(Q), Q => M.MSC(Q, e), o.Q, M.NEG_M.Q); tri.visible = e > 0.4;
    });
  }

  // ---------- 6.1 the efficient quantity: MSB = MSC; any other quantity loses surplus ----------
  {
    const N = M.NEG, B = board(root, ST.eff - 3.6, -3, [0, N.qmax], [0, N.pmax], [0.09, 0.06], [10, 10], [20, 20]);
    const mk = asm('effmkt', root, { title: "沒有外部性的市場", sub: "需求是邊際社會效益，供給是邊際社會成本" });
    curve(B, mk, Q => N.D(Q), 0, N.qmax, { r: 0.04, pal: 'ink', name: "需求 = 邊際社會效益" });
    curve(B, mk, Q => N.S(Q), 0, N.qmax, { r: 0.04, pal: 'ink', name: "供給 = 邊際社會成本" });
    putAt(B, dot(mk, { r: 0.14, pal: 'ink', name: "平衡" }), M.NEG_M.Q, M.NEG_M.P, 0.08);
    const sp = asm('surplus', root, { title: "總剩餘", sub: "所生產單位上的消費者剩餘加生產者剩餘" });
    const ts = region(B, sp, { pal: 'blue', opacity: 0.18, name: "總剩餘" });
    const dw = asm('effdwl', root, { title: "無謂損失", sub: "因生產太少或太多而損失的剩餘" });
    const tri = region(B, dw, { pal: 'red', opacity: 0.34, name: "無謂損失" });
    const ql = asm('qline', root, { title: "生產的數量", sub: "在效率數量的下方與上方掃過" });
    const bar = rod(ql, { r: 0.04, pal: 'red', name: "生產的數量" });
    const mb = moved(dot(ql, { r: 0.13, pal: 'ink', name: "最後一單位的邊際效益" })), mc = moved(dot(ql, { r: 0.13, pal: 'ink', name: "最後一單位的邊際成本" }));
    let q = M.NEG_M.Q;
    labels.push(...mktLabels(B, "<i>P</i>（美元/桶），<i>Q</i>（千桶/週）"),
      mark("D = MSB", () => B.P(70, N.D(70)).add(V(0.7, 0.35, 0)), 'vec'), mark("S = MSC", () => B.P(N.qmax, N.S(N.qmax)).add(V(0.85, 0, 0)), 'vec'),
      mark("<i>Q</i>*", () => B.P(M.NEG_M.Q, 0).add(V(0, -0.55, 0)), 'vec'),
      live(() => B.P(q, 0).add(V(0, -0.55, 0)), () => Math.abs(q - M.NEG_M.Q) > 9 ? `<i>Q</i> = ${q.toFixed(0)}` : '', "vec red"),
      live(() => Math.abs(q - M.NEG_M.Q) > 4 ? B.P(q, N.D(q)).add(V(0.75, q < M.NEG_M.Q ? 0.15 : -0.15, 0)) : null, () => `MSB ${usd(N.D(q))}`, 'tick'),
      live(() => Math.abs(q - M.NEG_M.Q) > 4 ? B.P(q, N.S(q)).add(V(0.75, q < M.NEG_M.Q ? -0.15 : 0.15, 0)) : null, () => `MSC ${usd(N.S(q))}`, 'tick'),
      live(() => B.P(40, 100).add(V(0, 0.45, 0)), () => Math.abs(q - M.NEG_M.Q) < 2 ? "MSB = MSC：總剩餘盡可能地大" : q < M.NEG_M.Q ? "太少：價值高於成本的單位沒有被生產" : "太多：單位的成本高於它們的價值", 'board'),
      live(() => Math.abs(q - M.NEG_M.Q) > 9 ? B.P((M.NEG_M.Q + 2 * q) / 3, M.NEG_M.P).add(V(0, 0, 0.2)) : null, () => `DWL ${usd(M.effDWL(q))}k`, "vec red"),
      live(() => B.P(16, 8), () => `總剩餘 ${usd(M.surplusAt(q))}k`, "vec blue"));
    ups.push(s => {
      q = M.effQ(M.clk(s, 'eff'));
      const a = Math.min(q, M.NEG_M.Q), b = Math.max(q, M.NEG_M.Q);
      ts.set(Q => N.S(Q), Q => N.D(Q), 0, a);
      tri.set(Q => Math.min(N.D(Q), N.S(Q)), Q => Math.max(N.D(Q), N.S(Q)), a, b); tri.visible = b - a > 0.3;
      setRod(bar, B.P(q, 0, 0.06), B.P(q, Math.max(N.D(q), N.S(q)), 0.06));
      putAt(B, mb, q, N.D(q), 0.1); putAt(B, mc, q, N.S(q), 0.1);
    });
  }

  // ---------- 6.2 a positive consumption externality: MSB above MPB, too little is bought ----------
  {
    const N = M.POS, B = board(root, ST.pos - 3.6, -3, [0, N.qmax], [0, N.pmax], [0.09, 0.05], [10, 10], [20, 20]);
    const mk = asm('posmkt', root, { title: "流感疫苗市場", sub: "買方自己的效益與賣方的成本" });
    curve(B, mk, Q => N.D(Q), 0, N.qmax, { r: 0.04, pal: 'ink', name: "需求：邊際私人效益" });
    curve(B, mk, Q => N.S(Q), 0, N.qmax, { r: 0.04, pal: 'ink', name: "供給：邊際私人與社會成本" });
    putAt(B, dot(mk, { r: 0.16, pal: 'ink', name: "市場均衡" }), M.POS_M.Q, M.POS_M.P, 0.1);
    readLines(B, mk)(M.POS_M.Q, M.POS_M.P);
    const ms = asm('msb', root, { title: "邊際社會效益", sub: "買方的效益加上其他人得到的保護" });
    const cv = liveCurve(B, ms, { r: 0.05, pal: 'red', name: "邊際社會效益" });
    const ext = arrow(ms, 'blue', { r: 0.04, head: 0.2, headR: 0.1, name: "每劑疫苗的外部效益" });
    const op = asm('posopt', root, { title: "社會最適點", sub: "MSB = MSC 處" });
    const ball = moved(dot(op, { r: 0.18, pal: 'red', name: "社會最適點" }));
    const read = readLines(B, op);
    const dw = asm('posdwl', root, { title: "無謂損失", sub: "對社會的價值高於成本、卻沒有被購買的疫苗" });
    const tri = region(B, dw, { pal: 'red', opacity: 0.32, name: "無謂損失" });
    let e = 0, o = M.POS_M;
    labels.push(...mktLabels(B, "<i>P</i>（美元/劑），<i>Q</i>（千劑）", [M.POS_M.P]),
      mark("D = MPB", () => B.P(66, N.D(66)).add(V(0.25, -0.35, 0)), 'vec'),
      mark("S = MPC = MSC", () => B.P(N.qmax, N.S(N.qmax)).add(V(1.3, 0, 0)), 'vec'),
      live(() => e > 3 ? B.P(66, M.MSB(66, e)).add(V(0.5, 0.25, 0)) : null, () => 'MSB', "vec red"),
      live(() => e > 3 ? B.P(10, N.D(10) + e / 2).add(V(-0.45, 0, 0)) : null, () => 'MEB', "vec blue"),
      mark("<i>Q</i><sub>m</sub>", () => B.P(M.POS_M.Q, 0).add(V(0, -0.55, 0)), 'vec'), mark(usd(M.POS_M.P), () => B.P(0, M.POS_M.P).add(V(-0.8, 0, 0)), 'vec'),
      onQ(B, () => o.Q, () => e > 3 ? "<i>Q</i>*" : '', "vec red"), onP(B, () => o.P, () => e > 3 ? usd(o.P) : '', "vec red"),
      live(() => e > 8 ? B.P(21, 75).add(V(0, 0, 0.2)) : null, () => `DWL ${usd(0.5 * (o.Q - M.POS_M.Q) * e, 0)}k`, "vec red"));
    ups.push(s => {
      e = M.posE(M.clk(s, 'pos')); o = N.eq(e, 0);
      cv.set(Q => M.MSB(Q, e), 0, N.qmax); cv.visible = e > 0.4;
      setArrow(ext, B.P(10, N.D(10), 0.12), V(0, e * B.uy, 0), e > 1.5 ? 1 : 0);
      putAt(B, ball, o.Q, o.P, 0.14); ball.visible = e > 0.4; read(o.Q, o.P);
      tri.set(Q => N.S(Q), Q => M.MSB(Q, e), M.POS_M.Q, o.Q); tri.visible = e > 0.4;
    });
  }

  // ---------- 6.2 a Pigouvian tax equal to the external cost moves supply up onto MSC ----------
  {
    const N = M.NEG, B = board(root, ST.pigou - 3.6, -3, [0, N.qmax], [0, N.pmax], [0.09, 0.06], [10, 10], [20, 20]);
    const mk = asm('pigmkt', root, { title: "含社會成本的化學品市場", sub: "需求、供給（MPC）與 MSC" });
    curve(B, mk, Q => N.D(Q), 0, N.qmax, { r: 0.04, pal: 'ink', name: "需求 = MSB" });
    curve(B, mk, Q => N.S(Q), 0, N.qmax, { r: 0.035, pal: 'dark', name: "課稅前的供給 = MPC" });
    curve(B, mk, Q => M.MSC(Q), 0, N.qmax, { r: 0.03, pal: 'dark', name: "邊際社會成本" });
    const tx = asm('taxS', root, { title: "課稅後的供給", sub: "現在每桶使廠商的成本等於私人成本加上稅" });
    const cv = liveCurve(B, tx, { r: 0.05, pal: 'red', name: "課稅後的供給" });
    const pt = asm('pigeq', root, { title: "課稅後的市場", sub: "買方支付的與賣方保留的" });
    const ball = moved(dot(pt, { r: 0.18, pal: 'ink', name: "課稅後的均衡" }));
    const read = readLines(B, pt), sell = guide(pt);
    const rv = asm('pigrev', root, { title: "稅收", sub: "每桶的稅乘以賣出的桶數" });
    const rev = region(B, rv, { pal: 'blue', opacity: 0.22, name: "稅收" });
    const dw = asm('pigdwl', root, { title: "剩餘的無謂損失", sub: "當稅達到外部成本時縮小為零" });
    const tri = region(B, dw, { pal: 'red', opacity: 0.32, name: "無謂損失" });
    let a = M.pigAt(0);
    labels.push(...mktLabels(B, "<i>P</i>（美元/桶），<i>Q</i>（千桶/週）"),
      mark("D = MSB", () => B.P(70, N.D(70)).add(V(0.7, 0.35, 0)), 'vec'), mark('MPC', () => B.P(76, N.S(76)).add(V(0.6, 0, 0)), "vec grey"),
      mark('MSC', () => B.P(44, M.MSC(44)).add(V(-0.6, 0.25, 0)), "vec grey"),
      live(() => a.t > 2 ? B.P(N.qmax - a.t, N.pmax).add(V(0.2, 0.35, 0)) : null, () => `MPC + 稅 ${usd(a.t)}`, "vec red"),
      onQ(B, () => a.Q, () => `${a.Q.toFixed(0)}`), onP(B, () => a.Pb, () => `<i>P</i><sub>b</sub> ${usd(a.Pb)}`),
      live(() => a.t > 4 ? B.P(0, a.Ps).add(V(-0.8, 0, 0)) : null, () => `<i>P</i><sub>s</sub> ${usd(a.Ps)}`, "vec blue"),
      live(() => a.t > 6 ? B.P(a.Q / 2, (a.Pb + a.Ps) / 2) : null, () => `稅收 ${usd(a.rev)}k`, "vec blue"));
    ups.push(s => {
      a = M.pigAt(M.pigT(M.clk(s, 'pigou')));
      cv.set(Q => N.S(Q, a.t), 0, N.qmax - a.t); cv.visible = a.t > 0.4;
      putAt(B, ball, a.Q, a.Pb, 0.14); read(a.Q, a.Pb); sell.set(B.P(a.Q, a.Ps, 0.03), B.P(0, a.Ps, 0.03));
      rev.set(() => a.Ps, () => a.Pb, 0, a.Q); rev.visible = a.t > 0.4;
      tri.set(Q => N.D(Q), Q => M.MSC(Q), M.NEG_O.Q, a.Q); tri.visible = a.Q - M.NEG_O.Q > 0.2;
    });
  }

  // ---------- 6.2 a Pigouvian subsidy equal to the external benefit moves demand up onto MSB ----------
  {
    const N = M.POS, B = board(root, ST.subsidy - 3.6, -3, [0, N.qmax], [0, N.pmax], [0.09, 0.05], [10, 10], [20, 20]);
    const mk = asm('submkt', root, { title: "含社會效益的流感疫苗市場", sub: "需求（MPB）、MSB 與供給" });
    curve(B, mk, Q => N.D(Q), 0, N.qmax, { r: 0.035, pal: 'dark', name: "補貼前的需求 = MPB" });
    curve(B, mk, Q => M.MSB(Q), 0, N.qmax, { r: 0.03, pal: 'dark', name: "邊際社會效益" });
    curve(B, mk, Q => N.S(Q), 0, N.qmax, { r: 0.04, pal: 'ink', name: "供給 = MSC" });
    const sd = asm('subD', root, { title: "補貼後的需求", sub: "每位買方都獲得補貼，所以願意多付那麼多" });
    const cv = liveCurve(B, sd, { r: 0.05, pal: 'red', name: "補貼後的需求" });
    const pt = asm('subeq', root, { title: "補貼後的市場", sub: "賣方得到的與買方在補貼後支付的" });
    const ball = moved(dot(pt, { r: 0.18, pal: 'ink', name: "補貼後的均衡" }));
    const read = readLines(B, pt), buy = guide(pt);
    const cs = asm('subcost', root, { title: "補貼的成本", sub: "每劑的補貼乘以購買的劑數" });
    const cost = region(B, cs, { pal: 'blue', opacity: 0.22, name: "政府的成本" });
    const dw = asm('subdwl', root, { title: "剩餘的無謂損失", sub: "當補貼達到外部效益時縮小為零" });
    const tri = region(B, dw, { pal: 'red', opacity: 0.32, name: "無謂損失" });
    let a = M.subAt(0);
    labels.push(...mktLabels(B, "<i>P</i>（美元/劑），<i>Q</i>（千劑）"),
      mark('MPB', () => B.P(70, N.D(70)).add(V(0.3, -0.4, 0)), "vec grey"), mark('MSB', () => B.P(72, M.MSB(72)).add(V(0.5, 0.2, 0)), "vec grey"),
      mark("S = MSC", () => B.P(74, N.S(74)).add(V(0.75, 0, 0)), 'vec'),
      live(() => a.s > 2 ? B.P(16, 116) : null, () => `MPB + 補貼 ${usd(a.s)}`, "vec red"),
      onQ(B, () => a.Q, () => `${a.Q.toFixed(0)}`), onP(B, () => a.Ps, () => `<i>P</i><sub>s</sub> ${usd(a.Ps)}`),
      live(() => a.s > 4 ? B.P(0, a.Pb).add(V(-0.8, 0, 0)) : null, () => `<i>P</i><sub>b</sub> ${usd(a.Pb)}`, "vec blue"),
      live(() => a.s > 8 ? B.P(a.Q * 0.3, (a.Pb + a.Ps) / 2) : null, () => `成本 ${usd(a.cost)}k`, "vec blue"));
    ups.push(s => {
      a = M.subAt(M.subS(M.clk(s, 'subsidy')));
      cv.set(Q => N.D(Q, a.s), 0, N.qmax); cv.visible = a.s > 0.4;
      putAt(B, ball, a.Q, a.Ps, 0.14); read(a.Q, a.Ps); buy.set(B.P(a.Q, a.Pb, 0.03), B.P(0, a.Pb, 0.03));
      cost.set(() => a.Pb, () => a.Ps, 0, a.Q); cost.visible = a.s > 0.4;
      tri.set(Q => N.S(Q), Q => M.MSB(Q), a.Q, M.POS_O.Q); tri.visible = M.POS_O.Q - a.Q > 0.2;
    });
  }

  // ---------- 6.3 rival or not, excludable or not: the four kinds of goods ----------
  {
    const W = 4.6, H = 2.7, g = 0.3, x0 = ST.goods - W - g / 2, y0 = -2.6;
    const at = (r, c) => [x0 + c * (W + g) + W / 2, y0 + (1 - r) * (H + g) + H / 2];
    const tiles = M.GOODS.map((G, i) => {
      const r = G.excl ? 0 : 1, c = G.rival ? 0 : 1, [cx, cy] = at(r, c);
      const a = asm(G.key, root, { title: G.name, sub: `${G.rival ? 'rival' : 'non-rival'}與${G.excl ? 'excludable' : 'non-excludable'}` });
      const t = moved(part(a, box(W, H, 0.24, 0.04), { pal: 'paper', tone: 'mid', name: G.name, pos: [cx, cy, 0.12] }));
      const edge = block(a, 'red', `${G.name}：現在顯示`);
      place(edge, cx - W / 2 + 0.12, cx - W / 2 + 0.3, cy - H / 2 + 0.2, cy + H / 2 - 0.2, 0.25, 0.4);
      labels.push(mark(G.name, () => V(cx, cy + 0.65, t.position.z + 0.2), 'board'), mark(G.eg, () => V(cx + 0.1, cy - 0.25, t.position.z + 0.2)));
      return { t, edge, cx, cy };
    });
    let k = 0;
    labels.push(mark('rival', () => V(at(0, 0)[0], y0 + 2 * H + g + 0.5, 0), 'axis'), mark('non-rival', () => V(at(0, 1)[0], y0 + 2 * H + g + 0.5, 0), 'axis'),
      mark('excludable', () => V(x0 - 1, at(0, 0)[1], 0), 'axis'), mark("不具<br>排他性", () => V(x0 - 0.8, at(1, 0)[1], 0), 'axis'));
    ups.push(s => {
      k = M.goodsK(M.clk(s, 'goods'));
      tiles.forEach((T, i) => { const z = i === k ? 0.5 : 0; T.t.position.z = 0.12 + z; T.edge.position.z = 0.33 + z; T.edge.visible = i === k; });
    });
  }

  // ---------- 6.3 the free rider: three values that together beat the cost, none alone ----------
  {
    const F = M.FREE, B = board(root, ST.free - 3.4, -3, [0, 4], [0, 350], [1.6, 0.016], [0, 50], [10, 50]);
    const pv = asm('values', root, { title: "路燈對每個人的價值", sub: "每位鄰居從路燈得到的自身效益" });
    F.vals.forEach((v, i) => barOn(B, block(pv, 'blue', `對 ${F.who[i]} 的價值`), i + 0.22, i + 0.78, 0, v, 0.3));
    const sm = asm('together', root, { title: "對這條街的價值", sub: "三份效益相加：這盞燈不具敵對性，所以三人都能享受它的全部" });
    const stack = F.vals.map((_, i) => block(sm, 'blue', `${F.who[i]} 的效益，相加`));
    const ct = asm('cost', root, { title: "這盞燈的成本", sub: `${usd(F.cost)}，高於任何一位鄰居的效益` });
    hline(B, rod(ct, { r: 0.05, pal: 'red', name: "路燈的成本" }), F.cost, 0, 4);
    let g = M.freeAt(0);
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: 'dollars', skipY: [350] }),
      ...F.who.map((w, i) => mark(w, () => B.P(i + 0.5, 0).add(V(0, -0.35, 0)), 'tick')), mark('together', () => B.P(3.5, 0).add(V(0, -0.35, 0)), 'tick'),
      ...F.vals.map((v, i) => mark(usd(v), () => B.P(i + 0.5, v).add(V(0, 0.3, 0.3)), "vec blue")),
      mark(`cost ${usd(F.cost)}`, () => B.P(4, F.cost).add(V(0.85, 0, 0)), "vec red"),
      live(() => B.P(3.5, F.vals.reduce((a, v, i) => a + v * g[i], 0)).add(V(0, 0.32, 0.3)), () => usd(F.vals.reduce((a, v, i) => a + v * g[i], 0)), "vec blue"));
    ups.push(s => {
      g = M.freeAt(M.clk(s, 'free'));
      let y = 0;
      stack.forEach((m, i) => { const h = F.vals[i] * g[i]; barOn(B, m, 3.22, 3.78, y, y + h, 0.3); y += h; });
    });
  }

  // ---------- 6.3 a common resource: boats join a lake until each one's catch only covers its cost ----------
  {
    const C = M.COM, B = board(root, ST.commons - 5, -3, [0, C.nmax], [0, C.a], [0.42, 0.28], [1, 2], [2, 4]);
    const cv = asm('catch', root, { title: "每艘船的漁獲", sub: "每艘船捕獲的量：船越多共享這座湖，每艘越少" });
    curve(B, cv, M.avgCatch, 0, C.nmax, { r: 0.045, pal: 'ink', name: "每艘船的漁獲" });
    const mg = asm('marg', root, { title: "多一艘船的額外漁獲", sub: "它自己的漁獲減去它從所有其他船拿走的" });
    curve(B, mg, M.margCatch, 0, C.a / 2, { r: 0.04, pal: 'blue', name: "湖的額外漁獲" });
    const co = asm('boatcost', root, { title: "出海一艘船的成本", sub: `每週相當於 ${C.cost} 噸魚的價值` });
    hline(B, rod(co, { r: 0.035, pal: 'dark', name: "每艘船的成本" }), C.cost, 0, C.nmax);
    const nn = asm('boats', root, { title: "湖上的船", sub: "只要自己的漁獲勝過成本，每艘船就加入" });
    const ball = moved(dot(nn, { r: 0.18, pal: 'red', name: "現在捕魚的船" }));
    const read = readLines(B, nn);
    // the lake beside the graph, with a boat for each one fishing
    const lake = part(nn, box(3.2, 5.2, 0.06, 0.03), { pal: 'board', tone: 'faint', name: "湖", pos: [ST.commons + 5.6, -0.1, -0.03] });
    const boats = Array.from({ length: C.nmax }, (_, i) => moved(part(nn, box(0.5, 0.22, 0.2, 0.04), { pal: 'paper', tone: 'mid', name: `第 ${i + 1} 艘船` })));
    const red = shadeMat('red'), paper = shadeMat('paper');
    let n = 0;
    labels.push(...B.tickLabels({ xName: 'boats', yName: 'tonnes', skipY: [20] }),
      mark("每艘船的漁獲", () => B.P(C.nmax, M.avgCatch(C.nmax)).add(V(1.3, 0, 0)), 'vec'),
      mark("多一艘船的額外漁獲", () => B.P(9.3, M.margCatch(9.3)).add(V(2.1, 0.1, 0)), "vec blue"),
      mark(`每艘船成本 ${C.cost} 噸`, () => B.P(4.5, C.cost).add(V(0, -0.3, 0)), 'tick'),
      mark(`best: ${M.N_EFF}`, () => B.P(M.N_EFF, 0).add(V(0, -0.85, 0)), "vec blue"), mark(`開放取用：${M.N_OPEN}`, () => B.P(M.N_OPEN, 0).add(V(0, -0.85, 0)), "vec red"),
      mark("湖", () => V(ST.commons + 5.6, 2.85, 0), 'board'),
      live(() => B.P(n, M.avgCatch(n)).add(V(0.4, 0.45, 0)), () => `${Math.round(n)} boats`, "vec red"));
    ups.push(s => {
      n = M.comN(M.clk(s, 'commons'));
      putAt(B, ball, n, M.avgCatch(n), 0.14); read(n, M.avgCatch(n));
      const k = Math.floor(n + 1e-6), p = n - k;
      boats.forEach((m, i) => {
        const tx = ST.commons + 4.6 + (i % 3) * 1, ty = 1.8 - Math.floor(i / 3) * 0.9, u = i < k ? 1 : i === k ? p : 0;
        m.visible = u > 0.02; m.position.set(tx, ty, 0.12 + 0.8 * (1 - u)); m.scale.setScalar(Math.max(u, 0.01)); m.material = i === k && u < 0.99 ? red : paper;
      });
    });
  }

  // ---------- 6.4 a per-unit tax in a competitive market: buyers' price, sellers' price, revenue, deadweight loss ----------
  {
    const N = M.PT, B = board(root, ST.pertax - 3.6, -3, [0, N.qmax], [0, N.pmax], [0.12, 0.5], [5, 1], [10, 2]);
    const mk = asm('ptmkt', root, { title: "競爭市場", sub: "課稅前的需求與供給" });
    curve(B, mk, Q => N.D(Q), 0, N.qmax, { r: 0.04, pal: 'ink', name: "訴求" });
    curve(B, mk, Q => N.S(Q), 0, N.qmax, { r: 0.04, pal: 'ink', name: "供給" });
    putAt(B, dot(mk, { r: 0.12, pal: 'dark', name: "課稅前的均衡" }), M.PT_0.Q, M.PT_0.P, 0.08);
    const tx = asm('ptS', root, { title: "課稅後的供給", sub: `隨每單位的稅 ${usd(N.t, 2)} 而上升` });
    const cv = liveCurve(B, tx, { r: 0.05, pal: 'red', name: "課稅後的供給" });
    const pt = asm('pteq', root, { title: "課稅後的市場", sub: "買方支付 Pb；賣方保留 Ps；差額就是稅" });
    const ball = moved(dot(pt, { r: 0.17, pal: 'ink', name: "課稅後的均衡" }));
    const read = readLines(B, pt), sell = guide(pt);
    const rv = asm('ptrev', root, { title: "稅收", sub: "稅乘以賣出的數量" });
    const rev = region(B, rv, { pal: 'blue', opacity: 0.22, name: "稅收" });
    const dw = asm('ptdwl', root, { title: "無謂損失", sub: "值得進行、卻被稅阻止的交易" });
    const tri = region(B, dw, { pal: 'red', opacity: 0.34, name: "無謂損失" });
    let a = M.ptAt(0);
    labels.push(...mktLabels(B, "<i>P</i>（美元），<i>Q</i>（千單位）"),
      mark('D', () => B.P(55, N.D(55)).add(V(0.3, 0.35, 0)), 'vec'), mark('S', () => B.P(N.qmax, N.S(N.qmax)).add(V(0.25, 0, 0)), 'vec'),
      live(() => a.t > 0.3 ? B.P(52, N.S(52, a.t)).add(V(0.3, 0.35, 0)) : null, () => `S + 稅`, "vec red"),
      onQ(B, () => a.Q, () => `${a.Q.toFixed(0)}`), onP(B, () => a.Pb, () => `<i>P</i><sub>b</sub> ${usd(a.Pb, 2)}`),
      live(() => a.t > 0.5 ? B.P(0, a.Ps).add(V(-0.8, 0, 0)) : null, () => `<i>P</i><sub>s</sub> ${usd(a.Ps, 2)}`, "vec blue"),
      live(() => a.t > 0.8 ? B.P(a.Q / 2, (a.Pb + a.Ps) / 2) : null, () => `稅收 ${usd(a.rev, 1)}k`, "vec blue"),
      live(() => a.t > 1.2 ? B.P(M.PT_0.Q + 4, M.PT_0.P + 1.2).add(V(0.4, 0, 0.2)) : null, () => `DWL ${usd(a.dwl, 1)}k`, "vec red"));
    ups.push(s => {
      a = M.ptAt(M.ptT(M.clk(s, 'pertax')));
      cv.set(Q => N.S(Q, a.t), 0, N.qmax); cv.visible = a.t > 0.05;
      putAt(B, ball, a.Q, a.Pb, 0.14); read(a.Q, a.Pb); sell.set(B.P(a.Q, a.Ps, 0.03), B.P(0, a.Ps, 0.03));
      rev.set(() => a.Ps, () => a.Pb, 0, a.Q); rev.visible = a.t > 0.05;
      tri.set(Q => N.S(Q), Q => N.D(Q), a.Q, M.PT_0.Q); tri.visible = a.t > 0.05;
    });
  }

  // ---------- 6.4 taxing a monopoly: a per-unit tax moves MC; a lump-sum tax moves only ATC ----------
  {
    const N = M.MONO, B = board(root, ST.mono - 3.6, -3, [0, N.qmax], [0, N.pmax], [0.072, 0.06], [10, 10], [20, 20]);
    const mk = asm('monomkt', root, { title: "獨占者的需求與邊際收益", sub: "它在 MR = MC 處訂價" });
    curve(B, mk, M.mD, 0, N.qmax, { r: 0.04, pal: 'ink', name: "訴求" });
    curve(B, mk, M.mMR, 0, N.a / 2 / N.b, { r: 0.04, pal: 'ink', name: "邊際收益" });
    const c0 = asm('monocost', root, { title: "課稅前的成本", sub: "邊際成本與平均總成本" });
    curve(B, c0, Q => M.mMC(Q), 0, N.qmax, { r: 0.035, pal: 'dark', name: "課稅前的邊際成本" });
    curve(B, c0, Q => M.mATC(Q), 8, N.qmax, { r: 0.035, pal: 'dark', name: "課稅前的平均總成本" });
    const c1 = asm('monotax', root, { title: "課稅後的成本", sub: "從量稅使 MC 與 ATC 上升；總額稅只使 ATC 上升" });
    const mc = liveCurve(B, c1, { r: 0.05, pal: 'red', name: "課稅後的邊際成本" }), atc = liveCurve(B, c1, { r: 0.05, pal: 'red', name: "課稅後的平均總成本" });
    const pr = asm('monoprofit', root, { title: "利潤", sub: "(P − ATC) × Q" });
    const prof = region(B, pr, { pal: 'blue', opacity: 0.22, name: "利潤" });
    const pt = asm('monopt', root, { title: "獨占者的價格與數量", sub: "Q 在 MR = MC 處，P 從需求曲線上讀出" });
    const ball = moved(dot(pt, { r: 0.17, pal: 'ink', name: "價格與數量" })), cross = moved(dot(pt, { r: 0.11, pal: 'ink', name: "MR = MC" }));
    const read = readLines(B, pt), up = guide(pt);
    let x = M.monoTax(0), e = M.MONO_0;
    labels.push(...mktLabels(B, "<i>P</i>（美元/劑），<i>Q</i>（千劑）"),
      mark('D', () => B.P(95, M.mD(95)).add(V(0.2, 0.25, 0)), 'vec'), mark('MR', () => B.P(48, M.mMR(48)).add(V(0.35, 0.15, 0)), 'vec'),
      mark('MC', () => B.P(88, M.mMC(88)).add(V(0.4, -0.15, 0)), "vec grey"), mark('ATC', () => B.P(96, M.mATC(96)).add(V(0.45, 0, 0)), "vec grey"),
      live(() => x.g > 0.2 && !x.half ? B.P(72, M.mMC(72, x.t)).add(V(-0.75, 0.15, 0)) : null, () => "MC + 稅", "vec red"),
      live(() => x.g > 0.2 ? B.P(16, M.mATC(16, x.t, x.T)).add(V(0.85, 0.2, 0)) : null, () => "ATC + 稅", "vec red"),
      live(() => B.P(50, 100).add(V(0, 0.45, 0)), () => x.half ? `總額稅 ${usd(x.T)}k：MC 不變` : `每劑從量稅 ${usd(x.t)}：MC 上升`, 'board'),
      onQ(B, () => e.Q, () => e.Q.toFixed(0)), onP(B, () => e.P, () => usd(e.P)),
      live(() => e.profit > 30 ? B.P(e.Q / 2, (e.P + e.atc) / 2) : null, () => `利潤 ${usd(e.profit)}k`, "vec blue"));
    ups.push(s => {
      x = M.monoTax(M.clk(s, 'mono')); e = M.monoAt(x.t, x.T);
      mc.set(Q => M.mMC(Q, x.t), 0, 90 - x.t); mc.visible = x.t > 0.3;
      atc.set(Q => M.mATC(Q, x.t, x.T), 13, N.qmax); atc.visible = x.g > 0.02;
      prof.set(() => e.atc, () => e.P, 0, e.Q); prof.visible = e.profit > 1;
      putAt(B, ball, e.Q, e.P, 0.14); read(e.Q, e.P);
      putAt(B, cross, e.Q, M.mMR(e.Q), 0.12); up.set(B.P(e.Q, M.mMR(e.Q), 0.03), B.P(e.Q, e.P, 0.03));
    });
  }

  // ---------- 6.4 regulating a natural monopoly: a price ceiling lowered from the monopoly price to P = MC ----------
  {
    const N = M.REG, B = board(root, ST.reg - 3.6, -3, [0, N.qmax], [0, N.pmax], [0.06, 0.05], [10, 10], [20, 20]);
    const mk = asm('regmkt', root, { title: "自來水公司", sub: "需求、邊際收益，以及一路下降的成本" });
    curve(B, mk, M.rD, 0, N.qmax, { r: 0.04, pal: 'ink', name: "訴求" });
    curve(B, mk, M.rMR, 0, N.a / 2 / N.b, { r: 0.04, pal: 'ink', name: "邊際收益" });
    hline(B, rod(mk, { r: 0.04, pal: 'ink', name: "邊際成本" }), N.mc, 0, N.qmax);
    curve(B, mk, M.rATC, 14, N.qmax, { r: 0.04, pal: 'ink', name: "平均總成本" });
    const sp = asm('regpts', root, { title: "三種價格", sub: "不管制（MR = MC）、合理報酬（P = ATC）、社會最適（P = MC）" });
    for (const p of [M.REG_M, M.REG_FAIR, M.REG_EFF]) putAt(B, dot(sp, { r: 0.12, pal: 'dark', name: "管制價格" }), p.Q, p.P, 0.08);
    const cl = asm('ceiling', root, { title: "價格上限", sub: "公用事業最高可索取的價格" });
    const line = rod(cl, { r: 0.05, pal: 'red', name: "價格上限" });
    const ball = moved(dot(cl, { r: 0.18, pal: 'red', name: "在上限下服務的住宅" }));
    const read = readLines(B, cl);
    const pl = asm('regprofit', root, { title: "利潤或虧損", sub: "(P − ATC) × Q：低於合理報酬價格時為虧損" });
    const prof = region(B, pl, { pal: 'blue', opacity: 0.22, name: "利潤或虧損" });
    const dw = asm('regdwl', root, { title: "無謂損失", sub: "對水的評價高於其邊際成本、卻沒有被服務的住宅" });
    const tri = region(B, dw, { pal: 'red', opacity: 0.3, name: "無謂損失" });
    let P = M.REG_M.P;
    const Qn = () => M.rQ(P), atcQ = () => M.rATC(Qn());
    labels.push(...mktLabels(B, "<i>P</i>（美元/月），<i>Q</i>（千戶）"),
      mark('D', () => B.P(112, M.rD(112)).add(V(0.15, 0.3, 0)), 'vec'), mark('MR', () => B.P(58, M.rMR(58)).add(V(0.35, 0.15, 0)), 'vec'),
      mark('MC', () => B.P(N.qmax, N.mc).add(V(0.35, 0, 0)), 'vec'), mark('ATC', () => B.P(N.qmax, M.rATC(N.qmax)).add(V(0.45, 0, 0)), 'vec'),
      mark('unregulated', () => B.P(M.REG_M.Q, M.REG_M.P).add(V(1, 0.25, 0)), 'tick'), mark("合理報酬", () => B.P(M.REG_FAIR.Q, M.REG_FAIR.P).add(V(0.95, 0.25, 0)), 'tick'),
      mark("P = MC", () => B.P(M.REG_EFF.Q, M.REG_EFF.P).add(V(0, -0.4, 0)), 'tick'),
      live(() => B.P(0, P).add(V(-0.8, 0, 0)), () => usd(P), "vec red"), onQ(B, Qn, () => Qn().toFixed(0), "vec red"),
      live(() => B.P(60, 120).add(V(0, 0.45, 0)), () => { const r = M.regProfit(P); return Math.abs(r) < 15 ? "P = ATC：正常利潤" : r > 0 ? `上限 ${usd(P)}：利潤 ${usd(r)}k` : `上限 ${usd(P)}：虧損 ${usd(-r)}k`; }, 'board'));
    ups.push(s => {
      P = M.regP(M.clk(s, 'reg'));
      const q = Qn(), c = atcQ();
      hline(B, line, P, 0, q, 0.07);
      putAt(B, ball, q, P, 0.14); read(q, P);
      prof.set(() => Math.min(P, c), () => Math.max(P, c), 0, q); prof.visible = Math.abs(P - c) > 0.3;
      tri.set(() => N.mc, M.rD, q, M.REG_EFF.Q); tri.visible = M.REG_EFF.Q - q > 0.3;
    });
  }

  // ---------- 6.5 the Lorenz curve, before and after taxes and transfers ----------
  {
    const B = board(root, ST.lorenz - 3, -3, [0, 100], [0, 100], [0.06, 0.06], [10, 10], [20, 20]);
    const eqv = asm('equality', root, { title: "完全平等線", sub: "每一比例的家庭得到相同比例的所得" });
    setRod(rod(eqv, { r: 0.04, pal: 'ink', name: "完全平等線" }), B.P(0, 0, 0.04), B.P(100, 100, 0.04));
    const g0 = asm('lorenz0', root, { title: "課稅與移轉之前", sub: "市場所得" });
    curve(B, g0, p => 100 * M.lorenz(p / 100, M.LOR.k0), 0, 100, { r: 0.035, pal: 'dark', name: "市場所得的羅倫茲曲線" });
    const g1 = asm('lorenz', root, { title: "羅倫茲曲線", sub: "最貧窮的那部分家庭所得到的所得比例" });
    const cv = liveCurve(B, g1, { r: 0.05, pal: 'red', name: "羅倫茲曲線" });
    const ga = asm('giniA', root, { title: "面積 A", sub: "在完全平等線與羅倫茲曲線之間" });
    const A = region(B, ga, { pal: 'red', opacity: 0.22, name: "面積 A" });
    const gb = asm('giniB', root, { title: "面積 B", sub: "在羅倫茲曲線之下" });
    const Bb = region(B, gb, { pal: 'blue', opacity: 0.14, name: "面積 B" });
    let k = M.LOR.k0;
    const L = p => 100 * M.lorenz(p / 100, k);
    labels.push(...B.tickLabels({ xName: "家庭百分比，由最貧窮者開始", yName: "所得百分比", skipY: [100] }),
      mark("完全平等線", () => B.P(40, 40).add(V(-1.1, 0.65, 0)), 'vec'), mark('before', () => B.P(86, 100 * M.lorenz(0.86, M.LOR.k0)).add(V(0.6, -0.3, 0)), "vec grey"),
      mark("<i>A</i>", () => B.P(58, 44), "vec red"), mark("<i>B</i>", () => B.P(78, 18), "vec blue"),
      mark("羅倫茲曲線", () => B.P(100, 90).add(V(1.2, 0, 0)), "vec red"),
      live(() => B.P(50, 100).add(V(0, 0.45, 0)), () => `吉尼係數 = <i>A</i> ÷ (<i>A</i> + <i>B</i>) = ${M.gini(k).toFixed(2)}`, 'board'));
    ups.push(s => {
      k = M.lorK(M.clk(s, 'lorenz'));
      cv.set(L, 0, 100); A.set(L, p => p, 0, 100); Bb.set(() => 0, L, 0, 100);
    });
  }

  // ---------- 6.5 each worker paid the value of her marginal product ----------
  {
    const W = M.WAGE, B = board(root, ST.wages - 3, -3, [0, 3], [0, 9], [2, 0.6], [0, 1], [10, 1]);
    const ou = asm('output', root, { title: "每位工人多工作一小時所生產的量", sub: "她的邊際產量，以產出單位計" });
    const units = W.mp.map((m, i) => Array.from({ length: m }, (_, j) => block(ou, 'blue', `由 ${W.who[i]} 的工人生產的第 ${j + 1} 單位`)));
    const wg = asm('wage', root, { title: "工資", sub: `她的邊際產量的價值：每單位 ${usd(W.P)} × 單位數` });
    const tags = W.mp.map((_, i) => block(wg, 'red', `${W.who[i]} 的工人的工資`));
    let n = 0;
    const got = i => Math.min(W.mp[i], n);
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "單位/小時", skipY: [9] }),
      ...W.who.map((w, i) => mark(w, () => B.P(i + 0.5, 0).add(V(0, -0.35, 0)), 'tick')),
      ...W.mp.map((_, i) => live(() => B.P(i + 0.5, got(i)).add(V(0, 0.45, 0.3)), () => `每小時 ${usd(W.P * Math.floor(got(i) + 1e-6))}`, "vec red")));
    ups.push(s => {
      const c = M.clk(s, 'wages'), out = M.wageOut(c); n = M.wageN(c);
      units.forEach((col, i) => col.forEach((m, j) => {
        const u = M.clamp(n - j), drop = 1.5 * (1 - M.smooth(0, 1, u));
        barOn(B, m, i + 0.25, i + 0.75, j + 0.06 + drop, j + 0.94 + drop, 0.35);
        m.scale.multiplyScalar(1 - out); m.visible = u > 0.02 && out < 0.98;
      }));
      tags.forEach((m, i) => { const h = Math.floor(got(i) + 1e-6); barOn(B, m, i + 0.2, i + 0.8, h, h + 0.12, 0.4); m.visible = h > 0 && out < 0.5; });
    });
  }

  // ---------- 6.5 progressive, proportional and regressive: the average tax rate at four incomes ----------
  {
    const T = M.TAX, B = board(root, ST.taxes - 3.2, -3, [0, 4], [0, 25], [1.6, 0.22], [0, 5], [10, 5]);
    const br = asm('rates', root, { title: "平均稅率", sub: "所繳的稅 ÷ 所得，在每種所得下" });
    const bars = T.inc.map((y, i) => block(br, 'red', `${usd(y)}k 時的平均稅率`));
    let x = M.taxAt(0);
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "平均稅率（%）", skipY: [25] }),
      ...T.inc.map((y, i) => mark(`${usd(y)}k`, () => B.P(i + 0.5, 0).add(V(0, -0.35, 0)), 'tick')),
      mark("所得（千美元/年）", () => B.P(2, 0).add(V(0, -0.85, 0)), 'tick'),
      ...T.inc.map((y, i) => live(() => B.P(i + 0.5, 100 * x.rates[i]).add(V(0, 0.55, 0.3)), () => `${(100 * x.rates[i]).toFixed(0)}%<br>${usd(y * x.rates[i], 1)}k`, "vec red")),
      live(() => B.P(2, 25).add(V(0, 0.45, 0)), () => `${T.kinds[x.k].name}：所得上升時，稅率${['rises', "維持不變", 'falls'][x.k]}`, 'board'));
    ups.push(s => {
      x = M.taxAt(M.clk(s, 'taxes'));
      bars.forEach((m, i) => barOn(B, m, i + 0.2, i + 0.8, 0, 100 * x.rates[i], 0.4));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
