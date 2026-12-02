// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the calculus kit for every curve; resources as small paper solids; outputs and gaps as blocks.
// Red marks what the page is about: what is given up (the opportunity cost), the moving point, the curve that shifts,
// the shortage or surplus. Blue is the second thing: what is gained (output, the extra fish), the range of terms of
// trade, and in the double shifts the supply curve beside a red demand.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, region, putAt, V } from '../kit.js';
import { part, box, lines, shadeMat, arrow, setArrow } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { ppc: 0, scarce: 32, eff: 62, grow: 92, trade: 122, demand: 154, supply: 182, eq: 210, shift: 238, double: 268 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const f1 = v => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(1), f2 = v => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(2);
const usd = v => `$${v.toFixed(2)}`;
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
// a bar on board B from math (xa, 0) to (xb, h), standing d out of the paper
const barOn = (B, m, xa, xb, h, d = 0.3) => { const a = B.P(xa, 0), b = B.P(xb, h); place(m, a.x, b.x, a.y, b.y, 0.02, 0.02 + d); };
const moved = m => { m.userData.home = null; return m; };
// up from the x-axis and across to the y-axis, through a point: the dashed reading lines of every market graph
function readLines(B, parent) {
  const up = guide(parent), across = guide(parent);
  return (x, y) => { up.set(B.P(x, B.y0, 0.03), B.P(x, y, 0.03)); across.set(B.P(x, y, 0.03), B.P(B.x0, y, 0.03)); };
}
// a market board: Q across, P up; the same paper for every market scene
const market = (parent, ox, oy, u = [0.055, 0.9]) => board(parent, ox, oy, [0, M.MK.qmax], [0, M.MK.pmax], u, [10, 0.5], [20, 1]);
const dCurve = (B, a) => [Q => M.pd(Q, a), Math.max(0, M.qd(M.MK.pmax, a)), Math.min(M.MK.qmax, M.qd(0, a))];
const sCurve = (B, b) => [Q => M.ps(Q, b), Math.max(0, M.qs(0, b)), Math.min(M.MK.qmax, M.qs(M.MK.pmax, b))];
const setD = (cv, B, a) => cv.set(...dCurve(B, a)), setS = (cv, B, b) => cv.set(...sCurve(B, b));
// the price and quantity read off the axes, where the dashed lines meet them (how the exam labels a graph)
const axisReads = (B, q, p, cls = 'vec') => [live(() => B.P(q(), 0).add(V(0, -0.62, 0)), () => q().toFixed(0), cls), live(() => B.P(0, p()).add(V(-0.75, 0, 0)), () => usd(p()), cls)];
const mktLabels = B => [...B.tickLabels({ xName: "<i>Q</i>", yName: "<i>P</i>", skipY: [6] }), mark("<i>P</i> 單位為每杯美元,<i>Q</i> 單位為每天千杯", () => B.P(60, 0).add(V(0, -1.1, 0)), 'tick')];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 1.2: the bowed frontier, walked A → F; each extra fish costs more boats ----------
  {
    const B = board(root, ST.ppc - 7.4, -3, [0, 6], [0, 16], [0.95, 0.36], [0.5, 1], [1, 5]);
    const fr = asm('frontier', root, { title: "生產可能曲線", sub: "島上能生產的每一種最佳魚與船組合" });
    curve(B, fr, M.boats, 0, M.MAXF, { r: 0.045, pal: 'ink', name: "生產可能曲線" });
    M.TABLE.forEach(p => putAt(B, dot(fr, { r: 0.1, pal: 'ink', name: `點 ${p.name}` }), p.fish, p.boats, 0.05));
    const st = asm('stairs', root, { title: "各階段", sub: "藍色:多捕一單位的魚;紅色:為此放棄的船" });
    const across = M.OC.map(() => rod(st, { r: 0.04, pal: 'blue', name: "多一單位的魚" }));
    const drops = M.OC.map(() => block(st, 'red', "放棄的船數"));
    const pt = asm('walker', root, { title: "經濟體的選擇", sub: "曲線上的一個點,從 A 移到 F" });
    const ball = moved(dot(pt, { r: 0.2, pal: 'ink', name: "選定的組合" }));
    // the opportunity cost of each extra unit of fish, as a bar
    const R = board(root, ST.ppc + 1.6, -3, [0, 5], [0, 6], [0.78, 0.9], [0, 1], [10, 1]);
    const oc = asm('ocbars', root, { title: "每單位魚的機會成本", sub: "為第 1、第 2 … 第 5 個千噸魚而放棄的船數" });
    const bars = M.OC.map(() => block(oc, 'red', "放棄的船數"));
    let x = 0;
    const ord = ['1st', '2nd', '3rd', '4th', '5th'];
    labels.push(...B.tickLabels({ xName: 'fish', yName: 'boats', skipY: [15] }), ...R.tickLabels({ xTicks: false, xName: '', yName: "放棄的船數", skipY: [6] }),
      ...M.TABLE.map(p => mark(p.name, () => B.P(p.fish, p.boats).add(V(0.22, 0.28, 0)), 'tick')),
      mark('15', () => B.P(0, 15).add(V(-0.08, 0, 0)), 'tick'),
      ...ord.map((o, k) => mark(o, () => R.P(k + 0.5, 0).add(V(0, -0.3, 0)), 'tick')),
      mark("額外一單位的魚", () => R.P(2.5, 0).add(V(0, -0.75, 0))),
      ...M.OC.map((h, k) => live(() => x > k + 0.98 ? R.P(k + 0.5, h).add(V(0, 0.32, 0.3)) : null, () => `${h}`, "vec red")),
      live(() => B.P(x, M.boats(x)).add(V(0.75, 0.4, 0)), () => `(${f1(x)}, ${f1(M.boats(x))})`, 'vec'));
    ups.push(s => {
      x = M.ppcX(M.clk(s, 'ppc'));
      putAt(B, ball, x, M.boats(x), 0.12);
      M.OC.forEach((h, k) => {
        const p = M.clamp(x - k), hh = M.clamp(2 * p), vv = M.clamp(2 * p - 1), y0 = M.boats(k);
        setRod(across[k], B.P(k, y0, 0.06), B.P(k + hh, y0, 0.06)); across[k].visible = hh > 0.01;
        const a = B.P(k + 1, y0 - h * vv), b = B.P(k + 1, y0);
        place(drops[k], a.x - 0.06, a.x + 0.06, a.y, b.y, 0.02, 0.22);
        barOn(R, bars[k], k + 0.18, k + 0.82, h * M.clamp((p - 0.5) * 2), 0.45);
      });
    });
  }

  // ---------- 1.1 scarcity: a fixed set of resources, moved one unit at a time from boats to fish ----------
  {
    const S = 0.55, RH = 0.62, y0 = 0.4, W = 6 * S, H = 4 * RH, xf = ST.scarce - 5.9, xb = ST.scarce + 1.4;
    const tr = asm('trays', root, { title: "兩種用途", sub: "每單位資源只能用於捕魚或造船,不能兩者兼顧" });
    for (const x0 of [xf, xb]) part(tr, box(W + 0.2, H + 0.2, 0.08, 0.02), { pal: 'board', tone: 'faint', name: x0 === xf ? "從事捕魚" : "從事造船", pos: [x0 + W / 2, y0 + H / 2, -0.04] });
    const fa = asm('factors', root, { title: "生產要素", sub: "土地、勞動、資本與企業家精神:總共 24 單位,不能再多" });
    const geos = [box(0.4, 0.4, 0.1, 0.02), new THREE.CylinderGeometry(0.13, 0.13, 0.4, 20), box(0.3, 0.3, 0.3, 0.03), new THREE.ConeGeometry(0.17, 0.4, 24)];
    const slot = (x0, i) => V(x0 + S / 2 + Math.floor(i / 4) * S, y0 + (3.5 - i % 4) * RH, 0.2);
    const toks = Array.from({ length: M.TOK.n }, (_, i) => moved(part(fa, geos[i % 4], { pal: 'paper', tone: 'mid', name: `${M.FACTORS[i % 4][0].toUpperCase() + M.FACTORS[i % 4].slice(1)}` })));
    // the two outputs, each against what the islanders want
    const U = [1.5, 0.17];
    const G1 = board(root, ST.scarce - 5.2, -4.4, [0, 1], [0, 10], [1.5, 0.34], [0, 1], [10, 2]);
    const G2 = board(root, ST.scarce + 2.1, -4.4, [0, 1], [0, 20], U, [0, 1], [10, 5]);
    const out = asm('outputs', root, { title: "生產了什麼", sub: "各自投入的資源所生產的魚與船" });
    const fishBar = block(out, 'blue', "魚的產量"), boatBar = block(out, 'blue', "船的產量");
    const wa = asm('wants', root, { title: "人們想要什麼", sub: "比資源的任何用途所能生產的都多" });
    barOn(G1, block(wa, 'dark', "魚的需求量", { opacity: 0.16, tone: 'faint' }), 0.2, 0.8, M.WANT.fish, 0.05);
    barOn(G2, block(wa, 'dark', "船的需求量", { opacity: 0.16, tone: 'faint' }), 0.2, 0.8, M.WANT.boats, 0.05);
    let n = 0;
    labels.push(...G1.tickLabels({ xTicks: false, xName: '', yName: '' }).slice(0, -2), ...G2.tickLabels({ xTicks: false, xName: '', yName: '' }).slice(0, -2),
      mark('fishing', () => V(xf + W / 2, y0 + H + 0.45, 0), 'board'), mark('boatbuilding', () => V(xb + W / 2, y0 + H + 0.45, 0), 'board'),
      ...M.FACTORS.map((f, r) => mark(f, () => V((xf + W + xb) / 2, y0 + (3.5 - r) * RH, 0))),
      mark("魚(千噸)", () => G1.P(0.5, 0).add(V(0, -0.45, 0)), 'board'), mark('boats', () => G2.P(0.5, 0).add(V(0, -0.45, 0)), 'board'),
      mark(`wanted ${M.WANT.fish}`, () => G1.P(1, M.WANT.fish).add(V(0.95, 0, 0)), "vec grey"), mark(`wanted ${M.WANT.boats}`, () => G2.P(1, M.WANT.boats).add(V(0.75, 0, 0)), "vec grey"),
      live(() => G1.P(1, M.fishOf(n)).add(V(0.6, 0, 0)), () => f1(M.fishOf(n)), "vec blue"),
      live(() => G2.P(1, M.boats(M.fishOf(n))).add(V(0.6, 0, 0)), () => `${f1(M.boats(M.fishOf(n)))}`, "vec blue"));
    const red = shadeMat('red'), paper = shadeMat('paper');
    ups.push(s => {
      n = M.tokN(M.clk(s, 'scarce'));
      const k = Math.floor(n), p = M.smooth(0.1, 0.9, n - k);
      toks.forEach((m, i) => {
        const a = slot(xb, i), b = slot(xf, i), u = i < k ? 1 : i === k ? p : 0;
        m.position.lerpVectors(a, b, u); m.position.z += 1.4 * Math.sin(Math.PI * u);
        m.material = i === k && p > 0.01 && p < 0.99 ? red : paper;
      });
      barOn(G1, fishBar, 0.25, 0.75, M.fishOf(n), 0.4);
      barOn(G2, boatBar, 0.25, 0.75, M.boats(M.fishOf(n)), 0.4);
    });
  }

  // ---------- 1.2 inside, on and outside the frontier; and a straight one ----------
  {
    const B = board(root, ST.eff - 6.8, -3, [0, 6], [0, 16], [0.95, 0.36], [0.5, 1], [1, 5]);
    const fr = asm('effcurve', root, { title: "生產可能界線與其所圍的範圍", sub: "在曲線上或曲線內:可達成;曲線外:以現有資源無法達成" });
    curve(B, fr, M.boats, 0, M.MAXF, { r: 0.045, pal: 'ink', name: "生產可能曲線" });
    region(B, fr, { pal: 'blue', opacity: 0.1, name: "可達成" }).set(() => 0, M.boats, 0, M.MAXF);
    const mv = asm('mover', root, { title: "一個生產點", sub: "依序顯示曲線內、曲線上與曲線外" });
    const ball = moved(dot(mv, { r: 0.2, pal: 'red', name: "生產點" }));
    const L = board(root, ST.eff + 1.8, -3, [0, 5], [0, 10], [0.66, 0.36], [0.5, 1], [1, 2]);
    const cn = asm('constant', root, { title: "固定的機會成本", sub: "資源在兩種商品上同樣好用:一條直線" });
    setRod(rod(cn, { r: 0.045, pal: 'ink', name: "直線型生產可能界線" }), L.P(0, M.LIN.boats, 0.04), L.P(M.LIN.fish, 0, 0.04));
    for (let k = 0; k < M.LIN.fish; k++) {
      setRod(rod(cn, { r: 0.035, pal: 'blue', name: "多一單位的魚" }), L.P(k, M.linB(k), 0.06), L.P(k + 1, M.linB(k), 0.06));
      const a = L.P(k + 1, M.linB(k + 1)), b = L.P(k + 1, M.linB(k));
      place(block(cn, 'red', "放棄的船數"), a.x - 0.06, a.x + 0.06, a.y, b.y, 0.02, 0.2);
    }
    let at = M.effAt(0);
    labels.push(...B.tickLabels({ xName: 'fish', yName: 'boats' }), ...L.tickLabels({ xName: 'fish', yName: 'boats', skipY: [10] }),
      mark('attainable', () => B.P(1.2, 3)), mark('unattainable', () => B.P(4.6, 12)),
      mark("成本固定:直線", () => L.P(2.5, 10).add(V(0, 0.4, 0)), 'board'),
      mark(`每單位魚:${M.LIN_OC} 船`, () => L.P(3.3, 8.6)),
      live(() => B.P(3, 16).add(V(0, 0.4, 0)), () => M.STOPS[at.k].kind, 'board'));
    ups.push(s => { at = M.effAt(M.clk(s, 'eff')); putAt(B, ball, at.fish, at.boats, 0.12); });
  }

  // ---------- 1.2 the frontier shifts out, pivots, and shifts in ----------
  {
    const B = board(root, ST.grow - 3.6, -3, [0, 8], [0, 21], [0.78, 0.27], [0.5, 1], [1, 5]);
    const g0 = asm('ppc0', root, { title: "現在的生產可能界線", sub: "資源與技術維持現況" });
    curve(B, g0, M.boats, 0, M.MAXF, { r: 0.035, pal: 'dark', name: "原本的生產可能界線" });
    const g1 = asm('ppc1', root, { title: "移動後的生產可能界線", sub: "更多或更少的資源、更好的技術" });
    const cv = liveCurve(B, g1, { r: 0.05, pal: 'red', name: "新的生產可能界線" });
    let g = M.growAt(0);
    labels.push(...B.tickLabels({ xName: 'fish', yName: 'boats' }),
      mark("PPC<sub>0</sub>", () => B.P(1.6, M.boats(1.6)).add(V(-0.25, -0.35, 0)), "vec grey"),
      live(() => g.g > 0.05 ? B.P(2.4 * g.kx, M.scaled(g.kx, g.ky)(2.4 * g.kx)).add(V(0.4, 0.35, 0)) : null, () => "PPC<sub>1</sub>", "vec red"),
      live(() => B.P(4, 21).add(V(0, 0.45, 0)), () => M.GROW.cases[g.k].name, 'board'));
    ups.push(s => { g = M.growAt(M.clk(s, 'grow')); cv.set(M.scaled(g.kx, g.ky), 0, M.MAXF * g.kx); cv.visible = g.g > 0.002; });
  }

  // ---------- 1.3 two countries: specialize, trade, and consume beyond the frontier ----------
  {
    const T = M.TR, U = [0.1, 0.13], X = [0, 65], Y = [0, 35];
    const A = board(root, ST.trade - 8, -1.4, X, Y, U, [5, 5], [20, 10]);
    const Bb = board(root, ST.trade + 1.2, -1.4, X, Y, U, [5, 5], [20, 10]);
    const pa = asm('ppcA', root, { title: "A 國的生產可能界線", sub: `${T.A.wheat} 小麥或 ${T.A.cloth} 布` });
    setRod(rod(pa, { r: 0.045, pal: 'ink', name: "A 的生產可能界線" }), A.P(0, T.A.cloth, 0.04), A.P(T.A.wheat, 0, 0.04));
    const pb = asm('ppcB', root, { title: "B 國的生產可能界線", sub: `${T.B.wheat} 小麥或 ${T.B.cloth} 布` });
    setRod(rod(pb, { r: 0.045, pal: 'ink', name: "B 的生產可能界線" }), Bb.P(0, T.B.cloth, 0.04), Bb.P(T.B.wheat, 0, 0.04));
    const cs = asm('consume', root, { title: "各國消費什麼", sub: "貿易前在生產可能線上;貿易後超越生產可能線" });
    putAt(A, dot(cs, { r: 0.12, pal: 'dark', name: "A 國無貿易時" }), ...T.aut.A, 0.05);
    putAt(Bb, dot(cs, { r: 0.12, pal: 'dark', name: "B 國無貿易時" }), ...T.aut.B, 0.05);
    const da = moved(dot(cs, { r: 0.2, pal: 'red', name: "A 的消費" })), db = moved(dot(cs, { r: 0.2, pal: 'red', name: "B 的消費" }));
    const cr = asm('crates', root, { title: "貿易", sub: `用來自 A 的 ${T.sent} 小麥換取來自 B 的 ${M.GOT} 布` });
    const wc = moved(part(cr, box(0.6, 0.45, 0.45, 0.04), { pal: 'blue', tone: 'mid', name: `${T.sent} 小麥` }));
    const cc = moved(part(cr, box(0.6, 0.45, 0.45, 0.04), { pal: 'dark', tone: 'mid', name: `${M.GOT} 布` }));
    // the terms of trade: any price between the two opportunity costs helps both
    const R = board(root, ST.trade - 4.2, -4.8, [0.25, 1.25], [0, 1], [8, 0.5], [0.05, 0], [0.25, 0]);
    const tm = asm('terms', root, { title: "貿易條件", sub: "每單位小麥支付的布量:介於兩者的機會成本之間" });
    region(R, tm, { pal: 'blue', opacity: 0.22, name: "雙方都接受的條件" }).set(() => 0, () => 1, M.OCW.A, M.OCW.B);
    putAt(R, dot(tm, { r: 0.15, pal: 'red', name: "議定的條件" }), T.terms, 0.5, 0.05);
    let t = M.tradeAt(0);
    const arc = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, h * Math.sin(Math.PI * u), 0.6 * Math.sin(Math.PI * u)));
    labels.push(...A.tickLabels({ xName: 'wheat', yName: 'cloth' }), ...Bb.tickLabels({ xName: 'wheat', yName: 'cloth' }),
      mark("A 國", () => A.P(32, 35).add(V(0, 0.4, 0)), 'board'), mark("B 國", () => Bb.P(32, 35).add(V(0, 0.4, 0)), 'board'),
      mark(`1 單位小麥的成本是 ${M.OCW.A} 布`, () => A.P(36, 26)), mark(`1 單位小麥的成本是 ${M.OCW.B} 布`, () => Bb.P(38, 26)),
      ...R.tickLabels({ xName: "每單位小麥可換的布", yName: '' }),
      mark("A 的成本", () => R.P(M.OCW.A, 1).add(V(-0.3, 0.3, 0)), 'tick'), mark("B 的成本", () => R.P(M.OCW.B, 1).add(V(0.3, 0.3, 0)), 'tick'),
      mark('terms', () => R.P(T.terms, 1).add(V(0, 0.3, 0)), "vec red"),
      live(() => A.P(...t.A).add(V(0.5, 0.5, 0)), () => `(${t.A[0].toFixed(0)}, ${t.A[1].toFixed(0)})`, "vec red"),
      live(() => Bb.P(...t.B).add(V(0.5, 0.5, 0)), () => `(${t.B[0].toFixed(0)}, ${t.B[1].toFixed(0)})`, "vec red"),
      live(() => V(ST.trade - 0.4, 4.6, 0), () => t.phase, 'board'),
      live(() => t.ship > 0.02 && t.ship < 0.98 ? wc.position.clone().add(V(0, 0.45, 0)) : null, () => `${T.sent} wheat`, "vec blue"),
      live(() => t.ship > 0.02 && t.ship < 0.98 ? cc.position.clone().add(V(0, -0.45, 0)) : null, () => `${M.GOT} cloth`, "vec grey"));
    ups.push(s => {
      t = M.tradeAt(M.clk(s, 'trade'));
      putAt(A, da, ...t.A, 0.12); putAt(Bb, db, ...t.B, 0.12);
      wc.visible = cc.visible = t.ship > 0.01 && t.ship < 0.99;
      wc.position.copy(arc(A.P(T.A.wheat, 4, 0.3), Bb.P(4, 4, 0.3), t.ship, 2.6));
      cc.position.copy(arc(Bb.P(4, T.B.cloth, 0.3), A.P(T.A.wheat - 6, 14, 0.3), t.ship, 1.4));
    });
  }

  // ---------- 1.4 demand / 1.5 supply: a movement along the curve, then a shift of it ----------
  for (const [key, side] of [['demand', 'D'], ['supply', 'S']]) {
    const B = market(root, ST[key] - 3.3, -2.7);
    const isD = side === 'D', name = isD ? 'demand' : 'supply';
    const g0 = asm(`${key}0`, root, { title: `先前的 ${name} 曲線`, sub: isD ? "各價格下的需求量" : "各價格下的供給量" });
    if (isD) curve(B, g0, Q => M.pd(Q), 0, 100, { r: 0.035, pal: 'dark', name: "原本的需求" });
    else curve(B, g0, Q => M.ps(Q), 0, 100, { r: 0.035, pal: 'dark', name: "原本的供給" });
    const g1 = asm(`${key}1`, root, { title: `現在的 ${name} 曲線`, sub: isD ? "因需求的決定因素而移動" : "因供給的決定因素而移動" });
    const cv = liveCurve(B, g1, { r: 0.05, pal: 'red', name: isD ? "訴求" : "供給" });
    const pt = asm(`${key}pt`, root, { title: isD ? "價格與需求量" : "價格與供給量", sub: "曲線上的一點" });
    const ball = moved(dot(pt, { r: 0.18, pal: 'ink', name: "價格與數量" }));
    const read = readLines(B, pt);
    let a = M.alongAt(0);
    const q = () => isD ? M.qd(a.P, a.shift) : M.qs(a.P, a.shift);
    const curveAt = (P, sh) => isD ? M.qd(P, sh) : M.qs(P, sh);
    labels.push(...mktLabels(B),
      mark(`${side}<sub>0</sub>`, () => B.P(curveAt(isD ? 4.6 : 5.4, 0), isD ? 4.6 : 5.4).add(V(isD ? -0.35 : -0.4, 0, 0)), "vec grey"),
      live(() => a.mode === 'shift' && Math.abs(a.shift) > 8 ? B.P(Math.max(2, curveAt(isD ? 4.6 : 5.4, a.shift)), isD ? 4.6 : 5.4).add(V(0.4, 0, 0)) : null, () => `${side}<sub>1</sub>`, "vec red"),
      live(() => B.P(60, 6).add(V(0, 0.45, 0)), () => a.mode === 'along'
        ? `價格改變:沿著 ${side} 移動`
        : `某項決定因素改變:${side} 向${a.shift > 0 ? 'right' : 'left'}移動`, 'board'),
      ...axisReads(B, () => q(), () => a.P));
    ups.push(s => {
      a = M.alongAt(M.clk(s, key));
      (isD ? setD : setS)(cv, B, a.shift);
      putAt(B, ball, q(), a.P, 0.12); read(q(), a.P);
    });
  }

  // ---------- 1.6 equilibrium, and the price held above or below it ----------
  {
    const B = market(root, ST.eq - 3.3, -2.7);
    const mk = asm('mkt', root, { title: "需求與供給", sub: "咖啡市場" });
    curve(B, mk, Q => M.pd(Q), 0, 100, { r: 0.04, pal: 'ink', name: "訴求" });
    curve(B, mk, Q => M.ps(Q), 0, 100, { r: 0.04, pal: 'ink', name: "供給" });
    const e0 = asm('eqpt', root, { title: "平衡", sub: "需求量等於供給量之處" });
    putAt(B, dot(e0, { r: 0.17, pal: 'ink', name: "平衡" }), M.E0.Q, M.E0.P, 0.1);
    readLines(B, e0)(M.E0.Q, M.E0.P);
    const gp = asm('gap', root, { title: "短缺或過剩", sub: "在維持不變的價格下,需求量與供給量之間的差距" });
    const gap = rod(gp, { r: 0.08, pal: 'red', name: "短缺或過剩" });
    const push = arrow(gp, 'red', { r: 0.04, head: 0.22, headR: 0.11, name: "價格的壓力" });
    const pl = asm('pline', root, { title: "價格維持不變", sub: "偏離均衡的價格" });
    const line = guide(pl, COLOR.ink);
    const dd = moved(dot(pl, { r: 0.12, pal: 'ink', name: "需求量" })), ss = moved(dot(pl, { r: 0.12, pal: 'ink', name: "供給量" }));
    let P = M.E0.P;
    const gapTxt = () => { const g = M.qs(P) - M.qd(P); return Math.abs(g) < 1 ? 'equilibrium' : g > 0 ? `${g.toFixed(0)} 的過剩` : `${(-g).toFixed(0)} 的短缺`; };
    labels.push(...mktLabels(B), mark('D', () => B.P(98, 0.4).add(V(0.15, 0, 0)), 'vec'), mark('S', () => B.P(100, M.ps(100)).add(V(0.25, 0, 0)), 'vec'),
      mark(`<i>P</i>* = ${usd(M.E0.P)}`, () => B.P(0, M.E0.P).add(V(-0.95, 0, 0)), 'tick'), mark(`<i>Q</i>* = ${M.E0.Q}`, () => B.P(M.E0.Q, 0).add(V(0, -0.55, 0)), 'tick'),
      live(() => Math.abs(P - M.E0.P) > 0.12 ? B.P((M.qd(P) + M.qs(P)) / 2, P).add(V(0, P > M.E0.P ? 0.42 : -0.42, 0)) : null, gapTxt, "vec red"),
      live(() => Math.abs(P - M.E0.P) > 0.12 ? B.P(M.qd(P), P).add(V(P > M.E0.P ? -0.3 : 0.3, -0.35, 0)) : null, () => "<i>Q</i><sub>d</sub>", 'tick'),
      live(() => Math.abs(P - M.E0.P) > 0.12 ? B.P(M.qs(P), P).add(V(P > M.E0.P ? 0.3 : -0.3, -0.35, 0)) : null, () => "<i>Q</i><sub>s</sub>", 'tick'),
      live(() => B.P(120, P).add(V(0.6, 0, 0)), () => usd(P), 'vec'));
    ups.push(s => {
      P = M.heldP(M.clk(s, 'eq'));
      const a = M.qd(P), b = M.qs(P), off = Math.abs(P - M.E0.P);
      line.set(B.P(0, P, 0.03), B.P(120, P, 0.03));
      putAt(B, dd, a, P, 0.1); putAt(B, ss, b, P, 0.1);
      setRod(gap, B.P(Math.min(a, b), P, 0.08), B.P(Math.max(a, b), P, 0.08));
      const mid = B.P((a + b) / 2, P, 0.2), dir = P > M.E0.P ? -1 : 1;
      setArrow(push, mid.add(V(0, dir * 0.12, 0)), V(0, dir * Math.min(0.8, off * 0.9), 0), off > 0.12 ? 1 : 0);
    });
  }

  // ---------- 1.6 one curve shifts; the equilibrium slides to its new price and quantity ----------
  {
    const B = market(root, ST.shift - 3.3, -2.7);
    const gh = asm('ghosts', root, { title: "移動之前", sub: "原本的曲線與均衡" });
    curve(B, gh, Q => M.pd(Q), 0, 100, { r: 0.03, pal: 'dark', name: "原本的需求" });
    curve(B, gh, Q => M.ps(Q), 0, 100, { r: 0.03, pal: 'dark', name: "原本的供給" });
    putAt(B, dot(gh, { r: 0.13, pal: 'dark', name: "原本的均衡" }), M.E0.Q, M.E0.P, 0.08);
    const cd = asm('dshift', root, { title: "訴求", sub: "需求的決定因素改變時會移動" });
    const dv = liveCurve(B, cd, { r: 0.05, pal: 'ink', name: "訴求" });
    const cs = asm('sshift', root, { title: "供給", sub: "供給的決定因素改變時會移動" });
    const sv = liveCurve(B, cs, { r: 0.05, pal: 'ink', name: "供給" });
    const ep = asm('neweq', root, { title: "新的均衡", sub: "曲線現在的交點" });
    const ball = moved(dot(ep, { r: 0.2, pal: 'red', name: "平衡" }));
    const read = readLines(B, ep);
    const red = shadeMat('red'), ink = shadeMat('ink');
    let e = M.shiftAt(0);
    labels.push(...mktLabels(B),
      live(() => B.P(Math.max(0, M.qd(5.6, e.a)) + 2, 5.6).add(V(0.2, 0, 0)), () => e.which === 'D' && e.g > 0.05 ? "D<sub>1</sub>" : 'D', 'vec'),
      live(() => B.P(Math.min(120, M.qs(5.6, e.b)), 5.6).add(V(0.3, 0, 0)), () => e.which === 'S' && e.g > 0.05 ? "S<sub>1</sub>" : 'S', 'vec'),
      live(() => B.P(60, 6).add(V(0, 0.45, 0)), () => `${e.which === 'D' ? 'demand' : 'supply'} ${e.sgn > 0 ? 'increases' : 'decreases'}: ${["P ↑ Q ↑", "P ↓ Q ↓", "P ↓ Q ↑", "P ↑ Q ↓"][e.k]}`, 'board'),
      ...axisReads(B, () => e.Q, () => e.P, "vec red"));
    ups.push(s => {
      e = M.shiftAt(M.clk(s, 'shift'));
      setD(dv, B, e.a); setS(sv, B, e.b);
      dv.material = e.which === 'D' ? red : ink; sv.material = e.which === 'S' ? red : ink;
      putAt(B, ball, e.Q, e.P, 0.14); read(e.Q, e.P);
    });
  }

  // ---------- 1.6 both curves shift: four cases, each run with demand shifting more, then supply ----------
  {
    const U = [0.036, 0.55];
    M.DBL.cases.forEach((_, i) => {
      const B = board(root, ST.double - 5.6 + (i % 2) * 6.4, i < 2 ? 0.9 : -4.3, [0, 120], [0, 6], U, [10, 0.5], [40, 2]);
      const g = asm(`dbl${i}`, root, { title: M.dblNames[i], sub: M.dblSure[i] });
      putAt(B, dot(g, { r: 0.1, pal: 'dark', name: "原本的均衡" }), M.E0.Q, M.E0.P, 0.06);
      const dv = liveCurve(B, g, { r: 0.04, pal: 'red', name: "訴求" }), sv = liveCurve(B, g, { r: 0.04, pal: 'blue', name: "供給" });
      const ball = moved(dot(g, { r: 0.15, pal: 'ink', name: "平衡" }));
      const read = readLines(B, g);
      let e = M.dblAt(0, i);
      const dir = (v, w) => Math.abs(v - w) < 0.02 ? '–' : v > w ? '↑' : '↓';
      labels.push(...B.tickLabels({ xName: "<i>Q</i>", yName: "<i>P</i>", skipY: [6] }),
        mark(M.dblNames[i], () => B.P(60, 6).add(V(0, 0.4, 0)), 'board'),
        live(() => B.P(60, 0).add(V(0, -0.75, 0)), () => `${e.half ? 'supply' : 'demand'} 移動較多:<i>P</i> ${dir(e.P, M.E0.P)},<i>Q</i> ${dir(e.Q, M.E0.Q)}`));
      ups.push(s => { e = M.dblAt(M.clk(s, 'double'), i); setD(dv, B, e.a); setS(sv, B, e.b); putAt(B, ball, e.Q, e.P, 0.1); read(e.Q, e.P); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
