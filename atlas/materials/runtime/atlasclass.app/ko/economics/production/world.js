// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the calculus kit for every curve, drawn as the AP exam draws them: price and cost up, quantity across.
// Red is what the page is about, and through the chapter that is the margin: marginal product, marginal cost, the gap
// between revenue and cost, the profit or loss rectangle, the long-run curve on its page. Blue is the second thing:
// average product, the price the firm takes (P = MR = D = AR), revenue, the variable part of cost.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, region, putAt, V } from '../kit.js';
import { part, box, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { side: 0, prod: 34, costs: 64, shift: 96, long: 124, profit: 154, max: 184, firm: 216, eff: 244, lrs: 278 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const usd = v => `$${v.toFixed(0)}`;
const sub = n => `<sub>${n}</sub>`;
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
// a block sized and placed every frame (a bar, a slab of cost)
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { const lo = Math.min(y0, y1), hi = Math.max(y0, y1); m.visible = x1 - x0 > 1e-3 && hi - lo > 1e-3; m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(hi - lo, 1e-3), z1 - z0); m.position.set((x0 + x1) / 2, (lo + hi) / 2, (z0 + z1) / 2); };
// a bar on board B from math (xa, y0) to (xb, y1), standing d out of the paper
const barOn = (B, m, xa, xb, y0, y1, d = 0.3) => { const a = B.P(xa, y0), b = B.P(xb, y1); place(m, a.x, b.x, a.y, b.y, 0.02, 0.02 + d); };
const moved = m => { m.userData.home = null; return m; };
// up from the x-axis and across to the y-axis, through a point: the dashed reading lines of every graph
function readLines(B, parent) {
  const up = guide(parent), across = guide(parent);
  return (x, y) => { up.set(B.P(x, B.y0, 0.03), B.P(x, y, 0.03)); across.set(B.P(x, y, 0.03), B.P(B.x0, y, 0.03)); up.visible = across.visible = x > 0.05; };
}
// the first x in [a, b] where fn comes down to ymax: where a curve falling from the top enters the board
const enters = (fn, a, b, ymax) => { for (let x = a; x < b; x += 0.005) if (fn(x) <= ymax) return x; return b; };
// a firm's board: quantity across, price and cost up, $0–140
const FX = [0, 11], FY = [0, 140], FU = [0.58, 0.045];
const firmBoard = (parent, ox, oy, x = FX) => board(parent, ox, oy, x, FY, FU, [0.5, 10], [1, 20]);
const firmTicks = (B, yName = "가격, 비용($)") => B.tickLabels({ xName: "<i>Q</i>", yName, skipY: [140] });

// a price-taking firm: its MC, ATC and AVC from the cost schedule, the price it takes, its output where P = MC and its
// profit or loss as a rectangle. K: this graph's assembly keys. set(P) poses it.
function firmGraph(root, asm, ox, oy, K, { avc = true } = {}) {
  const B = firmBoard(root, ox, oy);
  const cs = asm(`${K}cost`, root, { title: "농장의 비용곡선", sub: "비용표에서 얻은 MC, ATC, AVC" });
  curve(B, cs, q => M.mc(q), 0, 11, { r: 0.05, pal: 'red', name: "한계비용" });
  curve(B, cs, q => M.atc(q), 2, 11, { r: 0.04, pal: 'ink', name: "평균총비용" });
  if (avc) curve(B, cs, q => M.avc(q), 0, 11, { r: 0.03, pal: 'dark', name: "평균가변비용" });
  const pr = asm(`${K}price`, root, { title: "농장이 받아들이는 가격", sub: "P = MR = D = AR: 수평선" });
  const line = rod(pr, { r: 0.045, pal: 'blue', name: "가격, 한계수입, 수요" });
  const pt = moved(dot(pr, { r: 0.16, pal: 'ink', name: "P = MC인 곳" }));
  const read = readLines(B, pr);
  const rc = asm(`${K}rect`, root, { title: "이윤 또는 손실", sub: "(P − ATC) × Q: 직사각형" });
  const rect = region(B, rc, { pal: 'red', opacity: 0.3, name: "이윤 또는 손실" });
  let P = M.BE.c, q = M.BE.q;
  const L = [...firmTicks(B), mark('MC', () => B.P(10.4, M.mc(10.4)).add(V(0.35, 0, 0)), "vec red"),
    mark('ATC', () => B.P(11, M.atc(11)).add(V(0.45, 0.05, 0)), 'vec'),
    live(() => B.P(11, P).add(V(1.25, 0, 0)), () => `MR = D = <i>P</i>`, "vec blue"),
    live(() => q > 0 ? B.P(q, 0).add(V(0, -0.62, 0)) : null, () => `<i>Q</i> ${q.toFixed(0)}`, 'vec'),
    live(() => B.P(0, P).add(V(-0.75, 0, 0)), () => usd(P), "vec blue")];
  if (avc) L.push(mark('AVC', () => B.P(11, M.avc(11)).add(V(0.45, 0, 0)), "vec grey"));
  const set = P1 => {
    P = P1; q = M.qStar(P);
    setRod(line, B.P(0, P, 0.06), B.P(11, P, 0.06));
    pt.visible = q > 0; putAt(B, pt, q, P, 0.12); read(q, P);
    const a = q > 0 ? M.atc(q) : P;
    rect.set(() => Math.min(P, a), () => Math.max(P, a), 0, q); rect.visible = q > 0 && Math.abs(P - a) > 0.4;
  };
  set(P);
  return { B, labels: L, set, now: () => ({ P, q }) };
}

// a market: Q thousand crates a day across, P up; demand shifted by s, short-run supply from n thousand farms
const MX = [0, M.MK.qmax], MU = [0.021, 0.045];
function marketGraph(root, asm, ox, oy, K, { ghosts = true } = {}) {
  const B = board(root, ox, oy, MX, FY, MU, [20, 10], [50, 20]);
  const dm = asm(`${K}dem`, root, { title: "시장 수요", sub: "구매자의 한계편익: 상자마다 낼 금액" });
  const dv = liveCurve(B, dm, { r: 0.045, pal: 'ink', name: "요구" });
  const sp = asm(`${K}sup`, root, { title: "시장 공급", sub: "모든 농장의 최소 AVC 위 MC의 합" });
  const sv = liveCurve(B, sp, { r: 0.045, pal: 'ink', name: "공급" });
  if (ghosts) {
    curve(B, dm, Q => M.MK.A - Q, M.MK.A - M.MK.pmax, M.MK.qmax, { r: 0.022, pal: 'dark', tone: 'lo', name: "이전의 수요" });
    curve(B, sp, Q => M.pS(Q, M.MK.n0), M.MK.n0 * M.SHUT.q, M.MK.qmax, { r: 0.022, pal: 'dark', tone: 'lo', name: "이전 공급" });
  }
  const eq = asm(`${K}eq`, root, { title: "시장 균형", sub: "모든 농장이 받아들이는 가격을 정함" });
  const ball = moved(dot(eq, { r: 0.17, pal: 'blue', name: "평형" }));
  const read = readLines(B, eq);
  let s = 0, n = M.MK.n0, e = M.E0;
  const L = [...B.tickLabels({ xName: "<i>Q</i>", yName: "가격($)", skipY: [140] }),
    live(() => B.P(Math.min(M.MK.qmax - 8, M.MK.A + s - 22), 22).add(V(0.3, 0.2, 0)), () => `D${Math.abs(s) > 2 ? sub(1) : ''}`, 'vec'),
    live(() => B.P(Math.min(M.MK.qmax - 4, n * M.qStar(130)), 130).add(V(0.35, 0, 0)), () => `S${Math.abs(n - M.MK.n0) > 0.3 ? sub(1) : ''}`, 'vec'),
    live(() => B.P(e.Q, 0).add(V(0, -0.62, 0)), () => e.Q.toFixed(0), 'vec'),
    live(() => B.P(0, e.P).add(V(-0.75, 0, 0)), () => usd(e.P), "vec blue")];
  const set = (s1, n1) => {
    s = s1; n = n1; e = M.mkEq(s, n);
    dv.set(Q => M.MK.A + s - Q, Math.max(0, M.MK.A + s - M.MK.pmax), Math.min(M.MK.qmax, M.MK.A + s));
    sv.set(Q => M.pS(Q, n), n * M.SHUT.q, Math.min(M.MK.qmax, n * M.qStar(M.MK.pmax)));
    putAt(B, ball, e.Q, e.P, 0.12); read(e.Q, e.P);
  };
  set(0, M.MK.n0);
  return { B, labels: L, set, now: () => e };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener, 3.6 and 3.7: the market sets the price; the farm takes it; entry and exit bring it back ----------
  {
    const Mk = marketGraph(root, asm, ST.side - 7.6, -3.2, 'm');
    const F = firmGraph(root, asm, ST.side + 1.3, -3.2, 'f');
    // the price carried across from the market to the firm
    const carry = guide(root, COLOR.blue);
    let a = M.sideAt(0);
    labels.push(...Mk.labels, ...F.labels,
      mark("시장", () => Mk.B.P(150, 140).add(V(0, 0.5, 0)), 'board'), mark("농장", () => F.B.P(5.5, 140).add(V(0, 0.5, 0)), 'board'),
      mark("하루 천 상자", () => Mk.B.P(150, 0).add(V(0, -1.1, 0)), 'tick'), mark("하루 상자", () => F.B.P(5.5, 0).add(V(0, -1.1, 0)), 'tick'),
      live(() => V(ST.side - 0.4, 4.4, 0), () => `${a.phase}: 농장 ${(a.n * 1000).toLocaleString('en-US', { maximumFractionDigits: 0 })}개`, 'board'),
      live(() => Math.abs(a.P - M.BE.c) > 3 ? F.B.P(a.q / 3, (a.P + M.atc(a.q)) / 2) : null, () => a.P > M.BE.c ? 'profit' : 'loss', "vec red"));
    ups.push(s => {
      a = M.sideAt(M.clk(s, 'side'));
      Mk.set(a.s, a.n); F.set(a.P);
      carry.set(Mk.B.P(a.Q, a.P, 0.03), F.B.P(0, a.P, 0.03));
    });
  }

  // ---------- 3.1 the production function: TP, and MP and AP below it ----------
  {
    const ox = ST.prod - 4.2, X = [0, 7.5];
    const T = board(root, ox, 0.3, X, [0, 140], [0.85, 0.031], [0.5, 10], [1, 20]);
    const B = board(root, ox, -5.5, X, [-30, 40], [0.85, 0.06], [0.5, 5], [1, 10]);
    const tpA = asm('tp', root, { title: "총생산", sub: "노동자 수마다의 하루 빵" });
    curve(T, tpA, M.tp, 0, 7.4, { r: 0.045, pal: 'ink', name: "총생산" });
    M.WORK.forEach(r => putAt(T, dot(tpA, { r: 0.08, pal: 'ink', name: `노동자 ${r.L}명: 빵 ${r.tp}개` }), r.L, r.tp, 0.05));
    const step = rod(tpA, { r: 0.07, pal: 'red', name: "마지막 노동자가 더한 것" });
    const walker = moved(dot(tpA, { r: 0.18, pal: 'ink', name: "현재 산출" }));
    const mpA = asm('mp', root, { title: "한계생산", sub: "노동자 한 명을 더 쓸 때 늘어나는 빵" });
    curve(B, mpA, M.mpC, 0, 7.4, { r: 0.05, pal: 'red', name: "한계생산" });
    M.WORK.slice(1).forEach(r => putAt(B, dot(mpA, { r: 0.08, pal: 'red', name: `노동자 ${r.L}이(가) ${r.mp}를 더함` }), r.L - 0.5, r.mp, 0.05));
    const apA = asm('ap', root, { title: "평균생산", sub: "노동자당 빵: TP ÷ L" });
    curve(B, apA, M.apC, 0, 7.4, { r: 0.04, pal: 'blue', name: "평균생산" });
    const apDot = moved(dot(apA, { r: 0.13, pal: 'blue', name: "현재의 평균생산" }));
    const link = guide(root);
    // the kitchen: one token per worker, the one being hired in red
    const wk = asm('workers', root, { title: "노동자", sub: "가변 투입물이며 주방과 오븐은 고정" });
    part(wk, box(1.1, 5.3, 0.08, 0.02), { pal: 'board', tone: 'faint', name: "주방", pos: [ox + 7.9, 2.5, -0.04] });
    const tok = Array.from({ length: M.PF.n }, (_, i) => moved(part(wk, new THREE.CylinderGeometry(0.16, 0.16, 0.5, 20), { pal: 'paper', tone: 'mid', name: `노동자 ${i + 1}` })));
    const red = shadeMat('red'), paper = shadeMat('paper');
    let L = 0;
    labels.push(...T.tickLabels({ xName: "<i>L</i>", yName: "하루 빵", skipY: [140] }), ...B.tickLabels({ xName: "<i>L</i>", yName: 'loaves', skipY: [40] }),
      mark('TP', () => T.P(7.4, M.tp(7.4)).add(V(0.4, 0.1, 0)), 'vec'),
      mark('MP', () => B.P(7, M.mpC(7)).add(V(0.4, 0, 0)), "vec red"), mark('AP', () => B.P(7.4, M.apC(7.4)).add(V(0.45, 0, 0)), "vec blue"),
      mark('workers', () => V(ox + 7.9, -0.45, 0)),
      mark("수확체감", () => B.P(M.DMR + 0.9, M.WORK[M.DMR].mp + 7)),
      live(() => L > 0.2 ? T.P(L, M.tp(L)).add(V(-0.3, 0.55, 0)) : null, () => `${M.tp(L).toFixed(0)}`, 'vec'));
    ups.push(s => {
      L = M.prodL(M.clk(s, 'prod'));
      putAt(T, walker, L, M.tp(L), 0.12);
      const k = Math.ceil(L - 1e-6);
      step.visible = k > 0;
      if (k > 0) setRod(step, T.P(k, M.tp(k - 1), 0.08), T.P(k, M.tp(L), 0.08));
      apDot.visible = L > 0.3; putAt(B, apDot, Math.max(L, 0.3), M.apC(Math.max(L, 0.3)), 0.1);
      link.set(T.P(L, M.tp(L), 0.03), B.P(L, -30, 0.03));
      tok.forEach((m, i) => {
        const u = M.clamp(L - i);
        m.visible = u > 0.01;
        m.position.set(ox + 7.9 + 1.6 * (1 - u), 0.2 + i * 0.68, 0.3 + 0.8 * Math.sin(Math.PI * u));
        m.material = u > 0.01 && u < 0.99 ? red : paper;
      });
    });
  }

  // ---------- 3.2 short-run costs: totals on the left, per unit on the right ----------
  {
    const X = [0, 10.5];
    const T = board(root, ST.costs - 7.4, -3.2, X, [0, 700], [0.6, 0.009], [0.5, 50], [1, 100]);
    const U = board(root, ST.costs + 1.8, -3.2, X, FY, [0.6, 0.045], [0.5, 10], [1, 20]);
    const tt = asm('totals', root, { title: "총비용", sub: "TC = TFC + TVC" });
    curve(T, tt, q => M.tc(q), 0, 10.4, { r: 0.045, pal: 'ink', name: "총비용" });
    curve(T, tt, q => M.vc(q), 0, 10.4, { r: 0.04, pal: 'blue', name: "총가변비용" });
    setRod(rod(tt, { r: 0.035, pal: 'dark', name: "총고정비용" }), T.P(0, M.C.fc, 0.04), T.P(10.4, M.C.fc, 0.04));
    const sk = asm('stack', root, { title: "이 산출량에서의 비용", sub: "가변(파란색)이 고정(회색) 아래" });
    const vBar = block(sk, 'blue', "가변비용"), fBar = block(sk, 'dark', "고정비용");
    const mcA = asm('mc', root, { title: "한계비용", sub: "상자 하나를 더 만드는 추가 비용: TC의 기울기" });
    curve(U, mcA, q => M.mc(q), 0, 10.5, { r: 0.05, pal: 'red', name: "한계비용" });
    M.COST.slice(1).forEach(r => r.mc <= 140 && putAt(U, dot(mcA, { r: 0.08, pal: 'red', name: `상자 ${r.q}은 $${r.mc} 더 듦` }), r.q - 0.5, r.mc, 0.05));
    const av = asm('avgs', root, { title: "평균비용", sub: "상자당 ATC = AVC + AFC" });
    curve(U, av, q => M.atc(q), enters(q => M.atc(q), 0.5, 10, 140), 10.5, { r: 0.04, pal: 'ink', name: "평균총비용" });
    curve(U, av, q => M.avc(q), 0, 10.5, { r: 0.035, pal: 'blue', name: "평균가변비용" });
    curve(U, av, q => M.afc(q), enters(q => M.afc(q), 0.5, 10, 140), 10.5, { r: 0.03, pal: 'dark', name: "평균고정비용" });
    const mn = asm('mins', root, { title: "MC가 만나는 곳", sub: "AVC와 ATC의 최저점" });
    putAt(U, dot(mn, { r: 0.15, pal: 'ink', name: `최소 AVC: ${M.SHUT.q}상자, $${M.SHUT.c}` }), M.SHUT.q, M.SHUT.c, 0.1);
    putAt(U, dot(mn, { r: 0.15, pal: 'ink', name: `최소 ATC: ${M.BE.q}상자, $${M.BE.c.toFixed(0)}` }), M.BE.q, M.BE.c, 0.1);
    const probe = asm('probe', root, { title: "이 산출량", sub: "한 수량에서의 모든 비용" });
    const pts = ['mc', 'atc', 'avc'].map(k => moved(dot(probe, { r: 0.12, pal: k === 'mc' ? 'red' : k === 'avc' ? 'blue' : 'ink', name: k.toUpperCase() })));
    const up = guide(probe);
    let q = 0;
    labels.push(...T.tickLabels({ xName: "<i>Q</i>", yName: "총비용($)", skipY: [700] }), ...firmTicks(U, "상자당 비용($)"),
      mark('TC', () => T.P(10.4, M.tc(10.4)).add(V(0.4, 0, 0)), 'vec'), mark('TVC', () => T.P(10.4, M.vc(10.4)).add(V(0.5, -0.1, 0)), "vec blue"),
      mark('TFC', () => T.P(10.4, M.C.fc).add(V(0.5, 0, 0)), "vec grey"),
      mark('MC', () => U.P(10.3, M.mc(10.3)).add(V(0.4, 0, 0)), "vec red"), mark('ATC', () => U.P(10.5, M.atc(10.5)).add(V(0.45, 0.1, 0)), 'vec'),
      mark('AVC', () => U.P(10.5, M.avc(10.5)).add(V(0.45, 0, 0)), "vec blue"), mark('AFC', () => U.P(10.5, M.afc(10.5)).add(V(0.45, 0, 0)), "vec grey"),
      mark(`최소 AVC $${M.SHUT.c}`, () => U.P(M.SHUT.q, M.SHUT.c).add(V(1.0, -0.45, 0))),
      mark(`최소 ATC $${M.BE.c.toFixed(0)}`, () => U.P(M.BE.q, M.BE.c).add(V(1.0, -0.4, 0))),
      mark("하루 상자", () => T.P(5.25, 0).add(V(0, -1.1, 0)), 'tick'), mark("하루 상자", () => U.P(5.25, 0).add(V(0, -1.1, 0)), 'tick'),
      live(() => q > 0.2 ? T.P(q, M.tc(q)).add(V(-0.5, 0.4, 0)) : null, () => `$${M.tc(q).toFixed(0)}`, 'vec'));
    ups.push(s => {
      q = M.costQ(M.clk(s, 'costs'));
      barOn(T, vBar, q - 0.12, q + 0.12, 0, M.vc(q), 0.25); barOn(T, fBar, q - 0.12, q + 0.12, M.vc(q), M.tc(q), 0.25);
      const ok = q > 0.6;
      [M.mc(q), ok ? M.atc(q) : 0, M.avc(q)].forEach((y, i) => { pts[i].visible = i !== 1 || (ok && y <= 140); putAt(U, pts[i], q, Math.min(y, 140), 0.12); });
      up.set(U.P(q, 0, 0.03), U.P(q, 140, 0.03)); up.visible = q > 0.05;
    });
  }

  // ---------- 3.2 what shifts the cost curves ----------
  {
    const B = board(root, ST.shift - 3.2, -3.2, [0, 10.5], FY, [0.6, 0.045], [0.5, 10], [1, 20]);
    const gh = asm('ghost', root, { title: "이전의 비용곡선", sub: "오늘의 임금, 임대료, 기술" });
    const atcFrom = enters(q => M.atc(q), 0.5, 10, 140), afcFrom = enters(q => M.afc(q), 0.5, 10, 140);
    curve(B, gh, q => M.mc(q), 0, 10.5, { r: 0.025, pal: 'dark', tone: 'lo', name: "이전의 MC" });
    curve(B, gh, q => M.atc(q), atcFrom, 10.5, { r: 0.025, pal: 'dark', tone: 'lo', name: "이전의 ATC" });
    curve(B, gh, q => M.avc(q), 0, 10.5, { r: 0.025, pal: 'dark', tone: 'lo', name: "이전의 AVC" });
    curve(B, gh, q => M.afc(q), afcFrom, 10.5, { r: 0.025, pal: 'dark', tone: 'lo', name: "이전의 AFC" });
    const sh = asm('shifted', root, { title: "현재의 비용곡선", sub: "투입물 가격이나 생산성이 바뀐 뒤" });
    const cMC = liveCurve(B, sh, { r: 0.05, pal: 'red', name: "한계비용" }), cATC = liveCurve(B, sh, { r: 0.04, pal: 'ink', name: "평균총비용" });
    const cAVC = liveCurve(B, sh, { r: 0.035, pal: 'blue', name: "평균가변비용" }), cAFC = liveCurve(B, sh, { r: 0.03, pal: 'dark', name: "평균고정비용" });
    let a = M.shiftAt(0);
    const top = (fn, b) => [fn, enters(fn, 0, b, 140), b];
    const sub1 = (w, on) => `${w}${on ? sub(1) : ''}`;
    labels.push(...firmTicks(B, "상자당 비용($)"),
      live(() => { const q = enters(x => -M.mc(x, a.k), 4, 10.5, -130); return B.P(q, M.mc(q, a.k)).add(V(-0.55, 0, 0)); }, () => sub1('MC', a.k !== 1), "vec red"),
      live(() => B.P(10.5, M.atc(10.5, a.k, a.df)).add(V(0.5, 0.1, 0)), () => sub1('ATC', a.g > 0.05), 'vec'),
      live(() => B.P(10.5, M.avc(10.5, a.k)).add(V(0.5, 0, 0)), () => sub1('AVC', a.k !== 1), "vec blue"),
      live(() => B.P(10.5, M.afc(10.5, a.df)).add(V(0.5, 0, 0)), () => sub1('AFC', a.df > 1), "vec grey"),
      live(() => B.P(5.25, 140).add(V(0, 0.75, 0)), () => M.SHIFTS.cases[a.i].name, 'board'));
    ups.push(s => {
      a = M.shiftAt(M.clk(s, 'shift'));
      cMC.set(q => M.mc(q, a.k), 0, enters(q => -M.mc(q, a.k), 4, 10.5, -140)); cAVC.set(q => M.avc(q, a.k), 0, 10.5);
      cATC.set(...top(q => M.atc(q, a.k, a.df), 10.5)); cAFC.set(...top(q => M.afc(q, a.df), 10.5));
    });
  }

  // ---------- 3.3 long-run average total cost: the envelope of every plant size ----------
  {
    const B = board(root, ST.long - 3.8, -3.2, [0, M.LR.qmax], [0, 100], [0.34, 0.062], [1, 5], [2, 20]);
    const lr = asm('lratc', root, { title: "장기 평균총비용", sub: "어떤 공장 크기든 산출량마다 상자당 가장 낮은 비용" });
    curve(B, lr, M.lratc, 0.6, M.LR.qmax, { r: 0.055, pal: 'red', name: "LRATC" });
    const pl = asm('plants', root, { title: "다른 농장 크기의 단기 ATC", sub: "작은 땅뙈기부터 거대한 농장까지 각각의 고정된 공장" });
    M.LR.plants.forEach(q0 => curve(B, pl, M.sratc(q0), Math.max(0.3, q0 - 4), Math.min(M.LR.qmax, q0 + 4), { r: 0.025, pal: 'ink', tone: 'mid', name: `${q0}상자를 위해 지은 공장의 ATC` }));
    const fp = asm('farmplant', root, { title: "이 농장의 단기 ATC", sub: "비용표에서: 최소점에서 LRATC에 닿음" });
    curve(B, fp, q => M.atc(q), 4, 12.5, { r: 0.035, pal: 'blue', name: "농장의 ATC" });
    const ms = asm('mes', root, { title: "최소효율규모", sub: "가장 낮은 장기 비용에서의 가장 작은 산출량" });
    putAt(B, dot(ms, { r: 0.15, pal: 'ink', name: "최소효율규모" }), M.LR.mes, M.LR.min, 0.1);
    const g = guide(ms); g.set(B.P(M.LR.mes, 0, 0.03), B.P(M.LR.mes, M.LR.min, 0.03));
    const wk = asm('lrwalk', root, { title: "농장 크기", sub: "LRATC를 따라 움직임" });
    const ball = moved(dot(wk, { r: 0.18, pal: 'red', name: "산출량과 비용" }));
    let q = 1;
    labels.push(...B.tickLabels({ xName: "<i>Q</i>", yName: "상자당 비용($)", skipY: [100] }),
      mark('LRATC', () => B.P(M.LR.qmax, M.lratc(M.LR.qmax)).add(V(0.2, 0.4, 0)), "vec red"), mark('SRATC', () => B.P(2.6, 96), "vec grey"),
      mark('MES', () => B.P(M.LR.mes, 0).add(V(0, -0.6, 0)), 'vec'),
      mark("규모의 경제", () => B.P(3.4, 30)), mark("규모에 대한 수익 불변", () => B.P(11, 30)), mark("규모의 비경제", () => B.P(18.5, 30)),
      mark("하루 상자", () => B.P(11, 0).add(V(0, -1.1, 0)), 'tick'),
      live(() => B.P(q, M.lratc(q)).add(V(0, 0.5, 0)), () => usd(M.lratc(q)), "vec red"));
    ups.push(s => { q = M.lrQ(M.clk(s, 'long')); putAt(B, ball, q, M.lratc(q), 0.14); });
  }

  // ---------- 3.4 accounting and economic profit, as bars, at three prices ----------
  {
    const B = board(root, ST.profit - 3.4, -2.6, [0, 4], [-200, 800], [1.6, 0.0062], [0, 100], [10, 200]);
    const rv = asm('revenue', root, { title: "총수입", sub: "가격 × 수량" });
    const trBar = block(rv, 'blue', "총수입");
    const cb = asm('costbars', root, { title: "경제적 비용", sub: "명시적(회색)은 지불, 암묵적(흰색)은 포기" });
    const exBar = block(cb, 'dark', "명시적 비용"), imBar = block(cb, 'paper', "암묵적 비용");
    const ac = asm('acct', root, { title: "회계적 이윤", sub: "수입 − 명시적 비용" });
    const acBar = block(ac, 'base', "회계적 이윤");
    const ec = asm('econ', root, { title: "경제적 이윤", sub: "수입 − 명시적 비용 − 암묵적 비용" });
    const ecBar = block(ec, 'red', "경제적 이윤");
    let v = M.CASES[0];
    const mix = (a, b, g) => a + (b - a) * g;
    const top = (x, y) => B.P(x, y).add(V(0, y >= 0 ? 0.32 : -0.32, 0.3));
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "하루 달러", skipY: [800] }),
      ...['revenue', 'costs', 'accounting', 'economic'].map((t, k) => mark(t, () => B.P(k + 0.5, -200).add(V(0, -0.4, 0)))),
      live(() => top(0.5, v.tr), () => usd(v.tr), "vec blue"), live(() => top(1.5, v.tc), () => usd(v.tc), 'vec'),
      live(() => top(2.5, v.acct), () => `${v.acct < 0 ? '−' : ''}$${Math.abs(v.acct).toFixed(0)}`, 'vec'),
      live(() => top(3.5, v.profit), () => `${v.profit < 0 ? '−' : ''}$${Math.abs(v.profit).toFixed(0)}`, "vec red"),
      live(() => B.P(2, 800).add(V(0, 0.5, 0)), () => `가격 $${v.P.toFixed(0)}, ${v.q}상자: ${M.CASENAME[M.CASES.indexOf(v)] ?? ''}`, 'board'));
    ups.push(s => {
      const c = M.profitCase(M.clk(s, 'profit')), A = M.CASES[c.from], Bc = M.CASES[c.i], g = c.g;
      const tr = mix(A.tr, Bc.tr, g), tcv = mix(A.tc, Bc.tc, g), ex = tcv - M.IMP;
      v = g > 0.5 ? Bc : A;
      barOn(B, trBar, 0.2, 0.8, 0, tr, 0.35);
      barOn(B, exBar, 1.2, 1.8, 0, ex, 0.35); barOn(B, imBar, 1.2, 1.8, ex, tcv, 0.35);
      barOn(B, acBar, 2.2, 2.8, 0, tr - ex, 0.35); barOn(B, ecBar, 3.2, 3.8, 0, tr - tcv, 0.35);
    });
  }

  // ---------- 3.5 profit maximization: the biggest gap between TR and TC is where MR = MC ----------
  {
    const X = [0, M.MAX.qmax];
    const T = board(root, ST.max - 7.4, -3.2, X, [0, 1000], [0.55, 0.0062], [0.5, 50], [1, 200]);
    const U = board(root, ST.max + 1.9, -3.2, X, FY, [0.55, 0.045], [0.5, 10], [1, 20]);
    const P = M.MAXP;
    const tt = asm('trtc', root, { title: "총수입과 총비용", sub: `TR = $${P} × Q, 직선. TC는 비용표에서` });
    setRod(rod(tt, { r: 0.045, pal: 'blue', name: "총수입" }), T.P(0, 0, 0.05), T.P(M.MAX.qmax, P * M.MAX.qmax, 0.05));
    curve(T, tt, q => M.tc(q), 0, M.MAX.qmax, { r: 0.045, pal: 'ink', name: "총비용" });
    const gp = asm('gap', root, { title: "이윤", sub: "TR − TC: 두 선 사이의 간격" });
    const gap = rod(gp, { r: 0.08, pal: 'red', name: "이윤" });
    const mm = asm('mrmc', root, { title: "한계수입과 한계비용", sub: "상자 하나를 더 만들 때 수입과 비용에 더하는 양" });
    setRod(rod(mm, { r: 0.045, pal: 'blue', name: "한계수입" }), U.P(0, P, 0.05), U.P(M.MAX.qmax, P, 0.05));
    curve(U, mm, q => M.mc(q), 0, M.MAX.qmax, { r: 0.05, pal: 'red', name: "한계비용" });
    curve(U, mm, q => M.atc(q), 2.6, M.MAX.qmax, { r: 0.03, pal: 'ink', name: "평균총비용" });
    const pb = asm('mprobe', root, { title: "상자 하나 더?", sub: "MR이 MC 이상인 동안 만든다" });
    const dMR = moved(dot(pb, { r: 0.12, pal: 'blue', name: "한계수입" })), dMC = moved(dot(pb, { r: 0.12, pal: 'red', name: "한계비용" }));
    const up = guide(pb), up2 = guide(pb);
    let q = 0;
    const verdict = () => { const d = P - M.mc(q); return Math.abs(d) < 2 ? "MR = MC: 최대 이윤" : d > 0 ? "MR > MC: 더 생산" : "MR < MC: 덜 생산"; };
    labels.push(...T.tickLabels({ xName: "<i>Q</i>", yName: 'dollars', skipY: [1000] }), ...firmTicks(U, "상자당 달러"),
      mark('TR', () => T.P(M.MAX.qmax, P * M.MAX.qmax).add(V(0.4, 0, 0)), "vec blue"), mark('TC', () => T.P(M.MAX.qmax, M.tc(M.MAX.qmax)).add(V(0.4, 0, 0)), 'vec'),
      mark("MR = <i>P</i>", () => U.P(M.MAX.qmax, P).add(V(0.75, 0, 0)), "vec blue"), mark('MC', () => U.P(10.4, M.mc(10.4)).add(V(0.35, 0, 0)), "vec red"),
      mark('ATC', () => U.P(M.MAX.qmax, M.atc(M.MAX.qmax)).add(V(0.45, 0, 0)), 'vec'),
      live(() => q > 0.3 ? T.P(q, (P * q + M.tc(q)) / 2).add(V(-0.75, 0, 0)) : null, () => `${M.profitAt(P, q) < 0 ? '−' : ''}$${Math.abs(M.profitAt(P, q)).toFixed(0)}`, "vec red"),
      live(() => U.P(5.5, 140).add(V(0, 0.5, 0)), verdict, 'board'));
    ups.push(s => {
      q = M.maxQ(M.clk(s, 'max'));
      setRod(gap, T.P(q, M.tc(q), 0.08), T.P(q, P * q, 0.08)); gap.visible = q > 0.02 && Math.abs(P * q - M.tc(q)) > 1;
      putAt(U, dMR, q, P, 0.12); putAt(U, dMC, q, Math.min(M.mc(q), 140), 0.12);
      up.set(T.P(q, 0, 0.03), T.P(q, 1000, 0.03)); up2.set(U.P(q, 0, 0.03), U.P(q, 140, 0.03));
    });
  }

  // ---------- 3.6–3.7 the firm graph: price falls from profit to break-even, to a loss, to shutdown ----------
  {
    const F = firmGraph(root, asm, ST.firm - 3.2, -3.2, 'k');
    const pts = asm('kpoints', root, { title: "손익분기점과 가동 중단점", sub: "MC가 만나는 최소 ATC와 최소 AVC" });
    putAt(F.B, dot(pts, { r: 0.15, pal: 'ink', name: "손익분기점" }), M.BE.q, M.BE.c, 0.1);
    putAt(F.B, dot(pts, { r: 0.15, pal: 'ink', name: "가동 중단점" }), M.SHUT.q, M.SHUT.c, 0.1);
    let P = 87;
    const name = () => P > M.BE.c + 1 ? "P > ATC: 경제적 이윤" : P > M.BE.c - 1 ? "P = 최소 ATC: 손익분기, 정상이윤" : P >= M.SHUT.c ? "AVC ≤ P < ATC: 손실이지만 계속 생산" : `P < 최소 AVC: 가동 중단, 고정비용 $${M.C.fc} 손실`;
    labels.push(...F.labels,
      mark('break-even', () => F.B.P(M.BE.q, M.BE.c).add(V(1.0, -0.4, 0))), mark('shutdown', () => F.B.P(M.SHUT.q, M.SHUT.c).add(V(1.0, -0.45, 0))),
      mark("하루 상자", () => F.B.P(5.5, 0).add(V(0, -1.1, 0)), 'tick'),
      live(() => F.B.P(5.5, 140).add(V(0, 0.5, 0)), name, 'board'),
      live(() => { const { q } = F.now(); return q > 0 && Math.abs(P - M.atc(q)) > 3 ? F.B.P(q / 3, (P + M.atc(q)) / 2) : null; }, () => { const { q } = F.now(); const v = M.profitAt(P, q); return `${v < 0 ? 'loss' : 'profit'} $${Math.abs(v).toFixed(0)}`; }, "vec red"));
    ups.push(s => { P = M.firmP(M.clk(s, 'firm')); F.set(P); });
  }

  // ---------- 3.7 long-run equilibrium: efficient in both senses ----------
  {
    const Mk = marketGraph(root, asm, ST.eff - 7.6, -3.2, 'e', { ghosts: false });
    const F = firmGraph(root, asm, ST.eff + 1.3, -3.2, 'g', { avc: false });
    const ls = asm('elost', root, { title: "균형에서 벗어남", sub: "시장: MB ≠ MC, 농장: ATC가 최소점보다 위" });
    const gm = rod(ls, { r: 0.07, pal: 'red', name: "한계편익에서 한계비용을 뺀 값" }), gf = rod(ls, { r: 0.07, pal: 'red', name: "최소점 위의 ATC" });
    const dm = moved(dot(ls, { r: 0.11, pal: 'red', name: "시장 산출량 탐침" })), df = moved(dot(ls, { r: 0.11, pal: 'red', name: "농장 산출량 탐침" }));
    let u = 0;
    const Q = () => M.E0.Q + M.EFF.dQ * u, q = () => M.BE.q + M.EFF.dq * u;
    labels.push(...Mk.labels, ...F.labels,
      mark("시장", () => Mk.B.P(150, 140).add(V(0, 0.5, 0)), 'board'), mark("농장", () => F.B.P(5.5, 140).add(V(0, 0.5, 0)), 'board'),
      mark("<i>P</i> = MB = MC", () => Mk.B.P(268, 22), "vec blue"),
      mark("<i>P</i> = MC = 최소 ATC", () => F.B.P(6.4, 122), "vec blue"),
      mark("D = MB", () => Mk.B.P(M.MK.A - 30, 30).add(V(-0.9, 0, 0))), mark("S = MC", () => Mk.B.P(M.MK.n0 * M.qStar(110), 110).add(V(0.95, 0, 0))));
    ups.push(s => {
      u = M.effU(M.clk(s, 'eff'));
      const Qn = Q(), qn = q(), mb = M.MK.A - Qn, mcv = M.pS(Qn, M.MK.n0);
      setRod(gm, Mk.B.P(Qn, Math.min(mb, mcv), 0.08), Mk.B.P(Qn, Math.max(mb, mcv), 0.08)); gm.visible = Math.abs(u) > 0.05;
      setRod(gf, F.B.P(qn, M.BE.c, 0.08), F.B.P(qn, M.atc(qn), 0.08)); gf.visible = Math.abs(u) > 0.05;
      putAt(Mk.B, dm, Qn, mcv, 0.1); putAt(F.B, df, qn, M.atc(qn), 0.1);
    });
    Mk.set(0, M.MK.n0); F.set(M.BE.c);
  }

  // ---------- 3.7 the long-run supply curve: constant, increasing and decreasing cost ----------
  {
    const B = board(root, ST.lrs - 3.2, -3.2, MX, FY, MU, [20, 10], [50, 20]);
    const dd = asm('ldem', root, { title: "수요, 이전과 이후", sub: `오른쪽으로 ${M.MK.s}천 상자 이동` });
    curve(B, dd, Q => M.MK.A - Q, M.MK.A - M.MK.pmax, M.MK.A, { r: 0.03, pal: 'dark', name: "이전의 수요" });
    curve(B, dd, Q => M.MK.A + M.MK.s - Q, M.MK.A + M.MK.s - M.MK.pmax, M.MK.qmax, { r: 0.045, pal: 'ink', name: "이후의 수요" });
    const ss = asm('lsup', root, { title: "단기 공급", sub: `농장 ${M.MK.n0}천 개` });
    curve(B, ss, Q => M.pS(Q, M.MK.n0), M.MK.n0 * M.SHUT.q, M.MK.qmax, { r: 0.04, pal: 'ink', name: "단기 공급" });
    putAt(B, dot(ss, { r: 0.13, pal: 'dark', name: "수요가 오른 뒤의 단기 균형" }), M.ESR.Q, M.ESR.P, 0.08);
    const lr = asm('lrs', root, { title: "장기 공급", sub: "진입 전후의 장기 균형을 지남" });
    const line = rod(lr, { r: 0.055, pal: 'red', name: "장기 공급" });
    putAt(B, dot(lr, { r: 0.15, pal: 'blue', name: "이전의 장기 균형" }), M.E0.Q, M.E0.P, 0.1);
    const e1 = moved(dot(lr, { r: 0.17, pal: 'red', name: "이후의 장기 균형" }));
    let a = M.lrsAt(0);
    const P1 = () => M.BE.c + (M.LRS.P[a.i] - M.BE.c) * a.g, Q1 = () => M.qd(P1(), M.MK.s);
    labels.push(...B.tickLabels({ xName: "<i>Q</i>", yName: "가격($)", skipY: [140] }),
      mark("D<sub>0</sub>", () => B.P(M.MK.A - 22, 22).add(V(-0.45, 0, 0)), "vec grey"), mark("D<sub>1</sub>", () => B.P(M.MK.A + M.MK.s - 22, 22).add(V(0.4, 0, 0)), 'vec'),
      mark("S<sub>SR</sub>", () => B.P(M.MK.n0 * M.qStar(130), 130).add(V(0.5, 0, 0)), 'vec'),
      mark("하루 천 상자", () => B.P(150, 0).add(V(0, -1.1, 0)), 'tick'),
      live(() => B.P(M.MK.qmax, M.BE.c + (P1() - M.BE.c) * (M.MK.qmax - M.E0.Q) / (Q1() - M.E0.Q)).add(V(0.5, 0, 0)), () => 'LRS', "vec red"),
      live(() => B.P(150, 140).add(V(0, 0.5, 0)), () => M.LRS.name[a.i], 'board'),
      live(() => B.P(Q1(), P1()).add(V(-0.55, -0.45, 0)), () => usd(P1()), "vec red"));
    ups.push(s => {
      a = M.lrsAt(M.clk(s, 'lrs'));
      const p = P1(), qv = Q1(), slope = (p - M.BE.c) / (qv - M.E0.Q), at = Q => M.BE.c + slope * (Q - M.E0.Q);
      const x0 = 60, x1 = M.MK.qmax;
      setRod(line, B.P(x0, at(x0), 0.06), B.P(x1, at(x1), 0.06));
      putAt(B, e1, qv, p, 0.12);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
