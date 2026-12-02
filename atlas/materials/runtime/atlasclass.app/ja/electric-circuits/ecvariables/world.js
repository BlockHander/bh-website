// The figure: one sheet per page, spread along +x so the camera can fly from one to the next. Schematics are drawn
// in ink on plain paper; graphs on graph paper beside them. Colour code: red is current and the thing the page is
// about (the current arrow, the charge dots, the absorbed power, the 4 Ω line); blue is the second quantity (charge
// q, the electrons, the delivered power, the current source). Every number comes from model.js.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, setLineThrough, region, bars, V } from '../kit.js';
import { part, box, shadeMat } from '../engine/parts.js';
import { sheet, schem } from '../schem.js';
import * as M from './model.js';

const fmt = (v, n = 2) => (v < 0 && +Math.abs(v).toFixed(n) ? '−' : '') + +Math.abs(v).toFixed(n);

// where each page's sheet sits (its centre, in world metres); pages.js aims the camera from these
export const SPOT = { open: [0, 0], current: [30, 0], power: [60, 0], energy: [90, 0], sources: [120, 0], ohm: [150, 0], balance: [180, 0] };

// a graph board centred at world c, y drawn k times taller than x
function board(root, { c, x, y, unit = 1, k = 1, grid = [1, 1], ticks = grid, names = {}, skipX = [], skipY = [] }) {
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1] - (y[0] + y[1]) / 2 * k * unit, 0];
  const S = graphBoard(root, { at, x, y, unit: [unit, unit * k], grid, ticks });
  return Object.assign(S, { k, labels: S.tickLabels({ ...names, skipX, skipY }) });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });

  // ---------- opener: a 12 V source and a 4 Ω resistor, charge going round ----------
  {
    const S = sheet(root, { c: SPOT.open, x: [-3.2, 3.2], y: [-2.4, 2.4], unit: 0.85 }), K = schem(S);
    const src = asm('opSrc', root, { title: `${M.OPEN.V} V の電源`, sub: "+ 端子を − 端子より 12 V 高く保つ" });
    K.vs(src, [-2, -1.6], [-2, 1.6]);
    const res = asm('opR', root, { title: `${M.OPEN.R} Ω の抵抗`, sub: "電気エネルギーを熱に変える" });
    K.R(res, [2, 1.6], [2, -1.6]);
    const w = asm('opFlow', root, { title: "流れ", sub: `${M.OPEN_I} A、+ 端子から出て回路を一巡する` });
    K.wire(w, [[-2, 1.6], [2, 1.6]]); K.wire(w, [[2, -1.6], [-2, -1.6]]);
    const f = K.flow(w, [[-2, -1.6], [-2, 1.6], [2, 1.6], [2, -1.6]], { n: 20 });
    K.headed(w, [-0.5, 1.95], [0.5, 1.95], { pal: 'red', name: "電流の矢印" });
    updates.push(c => f.set(M.flowPhase(c, 6)));
    mark(`<i>i</i> = ${M.OPEN_I} A`, () => S.P(0, 2.3), "vec red");
    mark(`${M.OPEN.V} V`, () => S.P(-2.75, 0)); mark(`${M.OPEN.R} Ω`, () => S.P(2.6, 0));
    mark('+', () => S.P(-1.7, 0.75), 'vec'); mark('−', () => S.P(-1.7, -0.75), 'vec');
    mark('+', () => S.P(1.65, 1.0), 'vec'); mark('−', () => S.P(1.65, -1.0), 'vec');
  }

  // ---------- 1.1 charge and current: a wire with drifting electrons, and q(t), i(t) ----------
  {
    const [cx, cy] = SPOT.current;
    // the wire, seen from the side: a translucent tube, a slice through it, electrons drifting left
    const wr = asm('cuWire', root, { title: "電流が流れる導線", sub: `${M.WIRE_I} A：断面を毎秒およそ ${(M.WIRE_N / 1e18).toFixed(1)} × 10¹⁸ 個の電子が通る` });
    const tube = new THREE.CylinderGeometry(0.55, 0.55, 5, 40, 1, true).rotateZ(Math.PI / 2);
    part(wr, tube, { pal: 'paper', tone: 'lo', name: "銅線", pos: [cx - 3.9, cy, 0], mat: shadeMat('paper', { opacity: 0.3 }) });
    const sl = part(wr, new THREE.TorusGeometry(0.56, 0.035, 10, 40).rotateY(Math.PI / 2), { pal: 'red', tone: 'hi', name: "電荷が横切る断面", pos: [cx - 3.9, cy, 0] }); void sl;
    const el = asm('cuElectrons', root, { title: "電子", sub: "負の電荷で、電流と逆向きにドリフトする" });
    const N = 18, ds = []; let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let k = 0; k < N; k++) { const m = dot(el, { pal: 'blue', r: 0.07, name: "電子" }); m.userData.home = null; ds.push([m, rand() * 5, (rand() - 0.5) * 0.8, (rand() - 0.5) * 0.8]); }
    const ar = asm('cuArrow', root, { title: "従来の電流", sub: "正の電荷が流れる向き：電子と逆" });
    const a = part(ar, new THREE.CylinderGeometry(0.05, 0.05, 1.6, 12).rotateZ(Math.PI / 2), { pal: 'red', tone: 'hi', name: "電流の矢印", pos: [cx - 3.9, cy + 1.05, 0] });
    part(ar, new THREE.ConeGeometry(0.13, 0.3, 20).rotateZ(-Math.PI / 2), { pal: 'red', tone: 'hi', name: "電流の矢印", pos: [cx - 3.9 + 0.95, cy + 1.05, 0] }); void a;
    updates.push(c => ds.forEach(([m, x0, y, z]) => { const x = 2.5 - frac5(x0 + 5 * M.U(c) * 2); m.position.set(cx - 3.9 + x, cy + y, z); }));
    mark("<i>i</i>", () => V(cx - 3.9, cy + 1.45, 0), "vec red"); mark('electrons', () => V(cx - 3.9, cy - 0.95, 0), "vec blue");
    // the graph: q in mC (blue), i in mA (red), and the tangent to q whose slope is i
    const S = board(root, { c: [cx + 2.6, cy], x: [0, 8], y: [0, 11], unit: 0.62, k: 0.62, grid: [1, 1], ticks: [2, 2], names: { xName: "<i>t</i> (s)", yName: "<span><i>q</i> (mC), <i>i</i> (mA)</span>" } });
    labels.push(...S.labels);
    const gq = asm('cuQ', root, { title: "電荷 q(t)", sub: "ここまでに断面を通った量" });
    curve(S, gq, M.q1, 0, 8, { pal: 'blue', name: 'q(t)' });
    const gi = asm('cuI', root, { title: "電流 i(t) = dq/dt", sub: "電荷が通る速さ：q の傾き" });
    curve(S, gi, M.i1, 0, 8, { pal: 'red', name: 'i(t)' });
    const tg = asm('cuTan', root, { title: "q の傾き", sub: "その時刻の i に等しい" });
    const line = rod(tg, { r: 0.022, pal: 'ink', name: "q の接線" }), P = dot(tg, { pal: 'blue', r: 0.08, name: "(t, q)" }), Q = dot(tg, { pal: 'red', r: 0.08, name: "(t, i)" });
    updates.push(c => { const t = M.t1(c); putAt(S, P, t, M.q1(t)); putAt(S, Q, t, M.i1(t)); setLineThrough(S, line, t, M.q1(t), M.i1(t), Math.max(0, t - 1.4), Math.min(8, t + 1.4)); });
    mark("<i>q</i>", () => S.P(7.4, M.q1(7.4) + 0.7), "vec blue"); mark("<i>i</i>", () => S.P(7.4, M.i1(7.4) + 0.7), "vec red");
  }

  // ---------- 1.2 two elements: one absorbing power, one delivering it ----------
  {
    const [cx, cy] = SPOT.power;
    const S = sheet(root, { c: SPOT.power, x: [-4.2, 4.2], y: [-2.6, 2.6], unit: 0.85 }), K = schem(S);
    const el = (key, x, title, sub, up) => {
      const g = asm(key, root, { title, sub });
      part(g, box(1.2 * S.ux, 1.7 * S.ux, 0.3, 0.06), { pal: 'paper', tone: 'mid', name: title, pos: [S.P(x, 0).x, cy, 0.15] });
      K.wire(g, [[x, 0.85], [x, 2]]); K.wire(g, [[x, -0.85], [x, -2]]);
      const f = K.flow(g, up ? [[x, -2.2], [x, 2.2]] : [[x, 2.2], [x, -2.2]], { n: 8, closed: false });
      updates.push(c => f.set(M.flowPhase(c, 4)));
      K.headed(g, up ? [x + 0.45, -1.9] : [x + 0.45, 1.9], up ? [x + 0.45, -1.1] : [x + 0.45, 1.1], { pal: 'red', name: "電流の矢印" });
      mark('+', () => S.P(x - 0.85, 0.6), 'vec'); mark('−', () => S.P(x - 0.85, -0.6), 'vec');
      mark(`<i>v</i> = ${M.VA} V`, () => S.P(x - 1.55, 0)); mark(`<i>i</i> = ${M.IA} A`, () => S.P(x + 1.05, up ? -1.5 : 1.5), "vec red");
      return g;
    };
    el('pwA', -2, "素子 A：吸収する", `電流は + 端子に入る：p = vi = +${M.PA} W`, false);
    el('pwB', 2, "素子 B：供給する", `電流は + 端子から出る：p = −vi = ${fmt(M.PB)} W`, true);
    mark('absorbs', () => S.P(-2, 2.45), 'board'); mark('delivers', () => S.P(2, 2.45), 'board');
    void cx;
  }

  // ---------- 1.3 energy: the heater's power, and the energy as the area under it ----------
  {
    const [cx, cy] = SPOT.energy;
    const P = board(root, { c: [cx - 2.9, cy], x: [0, 2.4], y: [0, 2], unit: 1.9, k: 1.2, grid: [0.25, 0.25], ticks: [0.5, 0.5], names: { xName: "<i>t</i>（時間）", yName: "<span><i>p</i> (kW)</span>" } });
    const W = board(root, { c: [cx + 2.9, cy], x: [0, 2.4], y: [0, 2.5], unit: 1.9, k: 0.96, grid: [0.25, 0.25], ticks: [0.5, 0.5], names: { xName: "<i>t</i>（時間）", yName: "<span><i>w</i> (kWh)</span>" } });
    labels.push(...P.labels, ...W.labels);
    const gp = asm('enP', root, { title: "電力 p(t)", sub: `1時間は ${M.HI3} kW、そのあとは ${M.LO3} kW` });
    curve(P, gp, M.p3, 0, M.T3[0] - 1e-6, { n: 20, name: 'p(t)' }); curve(P, gp, M.p3, M.T3[0], M.T3[1] - 1e-6, { n: 20, name: 'p(t)' }); curve(P, gp, () => 0, M.T3[1], 2.4, { n: 10, name: 'p(t)' });
    const ga = asm('enArea', root, { title: "p の下の面積", sub: "ここまでに使ったエネルギー：w = ∫p dt" });
    const reg = region(P, ga, { pal: 'red', name: "エネルギー" });
    const gw = asm('enW', root, { title: "エネルギー w(t)", sub: `電力に等しい速さで増え、合計 ${M.W3} kWh` });
    curve(W, gw, M.w3, 0, 2.4, { pal: 'blue', name: 'w(t)' });
    const pt = asm('enNow', root, { title: "現在", sub: "面積が到達した瞬間" });
    const A = dot(pt, { pal: 'red', r: 0.09, name: "(t, p)" }), Bd = dot(pt, { pal: 'blue', r: 0.09, name: "(t, w)" });
    updates.push(c => { const t = M.t3(c); reg.set(() => 0, M.p3, 0, Math.max(t, 1e-3)); putAt(P, A, t, M.p3(t)); putAt(W, Bd, t, M.w3(t)); });
  }

  // ---------- 1.4 ideal sources: the four dependent kinds, and the characteristics of two independent ones ----------
  {
    const [cx, cy] = SPOT.sources;
    const S = sheet(root, { c: [cx - 3.1, cy], x: [-2.6, 2.6], y: [-2.6, 2.6], unit: 0.8 }), K = schem(S);
    const ind = asm('srcInd', root, { title: "独立電源", sub: "一定の電圧（+ と − のある円）または一定の電流（矢印のある円）" });
    K.vs(ind, [-1.4, 0.4], [-1.4, 2.2]); K.is(ind, [1.4, 0.4], [1.4, 2.2], { pal: 'blue' });
    const dep = asm('srcDep', root, { title: "従属電源", sub: "ひし形：回路のほかの場所の電圧や電流で決まる" });
    K.dep(dep, [-1.4, -2.2], [-1.4, -0.4]); K.dep(dep, [1.4, -2.2], [1.4, -0.4], { kind: 'i' });
    mark(`${M.VS4} V`, () => S.P(-0.65, 1.3)); mark(`${M.IS4} A`, () => S.P(2.05, 1.3), "vec blue");
    mark("<i>μv<sub>x</sub></i> または <i>ri<sub>x</sub></i>", () => S.P(-1.4, -2.5)); mark("<i>gv<sub>x</sub></i> または <i>βi<sub>x</sub></i>", () => S.P(1.4, -2.5));
    // i–v: the voltage source is a horizontal line, the current source a vertical one; a load line v = Ri crosses each
    const G = board(root, { c: [cx + 3.1, cy], x: [0, 4.5], y: [0, 26], unit: 1.05, k: 0.19, grid: [0.5, 2], ticks: [1, 4], names: { xName: "<i>i</i> (A)", yName: "<span><i>v</i> (V)</span>" } });
    labels.push(...G.labels);
    const lv = asm('srcVline', root, { title: `理想的な ${M.VS4} V の電源`, sub: "負荷がどれだけ電流を引いても v は 6 V のまま" });
    curve(G, lv, () => M.VS4, 0, 4.5, { pal: 'red', name: "v = 6 V" });
    const li = asm('srcIline', root, { title: `理想的な ${M.IS4} A の電源`, sub: "負荷がどれだけ電圧を必要としても i は 2 A のまま" });
    const vl = rod(li, { r: 0.035, pal: 'blue', name: "i = 2 A" }); setRod(vl, G.P(M.IS4, 0, 0.03), G.P(M.IS4, 26, 0.03));
    const ld = asm('srcLoad', root, { title: "負荷線", sub: "v = Ri：電源の直線と交わるところが動作点" });
    const ll = rod(ld, { r: 0.018, pal: 'dark', tone: 'mid', name: "負荷線 v = Ri" });
    const Pv = dot(ld, { pal: 'red', r: 0.09, name: "電圧源の場合" }), Pi = dot(ld, { pal: 'blue', r: 0.09, name: "電流源の場合" });
    updates.push(c => { const R = M.load4(c), [i1, v1] = M.vsOp(R), [i2, v2] = M.isOp(R); putAt(G, Pv, i1, v1); putAt(G, Pi, i2, v2); setLineThrough(G, ll, 0, 0, R, 0, 4.5); });
  }

  // ---------- 1.5 Ohm's law: i–v lines of three resistors ----------
  {
    const G = board(root, { c: SPOT.ohm, x: [-8, 8], y: [-4.5, 4.5], unit: 0.42, k: 1.25, grid: [1, 0.5], ticks: [2, 1], names: { xName: "<i>v</i> (V)", yName: "<span><i>i</i> (A)</span>" } });
    labels.push(...G.labels);
    const pal = ['dark', 'red', 'blue'];
    M.RS5.forEach((R, k) => {
      const g = asm(`ohm${R}`, root, { title: `${R} Ω`, sub: `i = v/${R}：原点を通る、傾き 1/${R} S の直線` });
      curve(G, g, v => v / R, -8, 8, { pal: pal[k], name: `${R} Ω` });
      const P = dot(g, { pal: pal[k], r: 0.09, name: `動作点、${R} Ω` });
      updates.push(c => { const v = M.v5(c); putAt(G, P, v, v / R); });
      mark(`${R} Ω`, () => G.P(7.2, 7.2 / R + 0.45), pal[k] === 'dark' ? 'mark' : `vec ${pal[k]}`);
    });
  }

  // ---------- 1.6 power balance: one source, two resistors in parallel, and the power bars ----------
  {
    const [cx, cy] = SPOT.balance;
    const S = sheet(root, { c: [cx - 2.8, cy], x: [-3, 3], y: [-2.4, 2.4], unit: 0.8 }), K = schem(S);
    const src = asm('balSrc', root, { title: `${M.BAL.V} V の電源`, sub: `${M.IS6} A を供給：p = ${fmt(M.PS6)} W（負：供給している）` });
    K.vs(src, [-2.2, -1.6], [-2.2, 1.6]);
    const r1 = asm('balR1', root, { title: `${M.BAL.R1} Ω`, sub: `${M.I61} A、${M.P61} W を吸収` }); K.R(r1, [0, 1.6], [0, -1.6]);
    const r2 = asm('balR2', root, { title: `${M.BAL.R2} Ω`, sub: `${M.I62} A、${M.P62} W を吸収` }); K.R(r2, [2.2, 1.6], [2.2, -1.6]);
    const w = asm('balWires', root, { title: "2つの節点", sub: "上と下：2つの抵抗は同じ 12 V の間につながれている" });
    K.wire(w, [[-2.2, 1.6], [2.2, 1.6]]); K.wire(w, [[-2.2, -1.6], [2.2, -1.6]]); K.node(w, [0, 1.6]); K.node(w, [0, -1.6]);
    const f1 = K.flow(w, [[-2.2, -1.6], [-2.2, 1.6], [0, 1.6], [0, -1.6]], { n: 12 }), f2 = K.flow(w, [[-2.2, -1.6], [-2.2, 1.6], [2.2, 1.6], [2.2, -1.6]], { n: 12 });
    updates.push(c => { f1.set(M.flowPhase(c, 6)); f2.set(M.flowPhase(c, 4)); });
    mark(`${M.BAL.V} V`, () => S.P(-2.9, 0)); mark(`${M.BAL.R1} Ω`, () => S.P(0.6, 0)); mark(`${M.BAL.R2} Ω`, () => S.P(2.8, 0));
    const G = board(root, { c: [cx + 3.1, cy], x: [0, 3], y: [-70, 70], unit: 1.25, k: 0.026, grid: [0, 10], ticks: [10, 20], names: { xName: '', yName: "<span><i>p</i> (W)</span>" } });
    labels.push(...G.labels.filter(l => l.cls !== 'tick' || !/^[0-9]$/.test(l.html)));
    const bp = asm('balBars', root, { title: "吸収される電力", sub: `${fmt(M.PS6)} + ${M.P61} + ${M.P62} = 0：電力は釣り合っている` });
    const bb = bars(G, bp, 3, { pal: 'red', name: "吸収される電力" }); bb.set([[0.2, 0.8, M.PS6], [1.2, 1.8, M.P61], [2.2, 2.8, M.P62]]);
    mark('source', () => G.P(0.5, 8)); mark(`${M.BAL.R1} Ω`, () => G.P(1.5, -8)); mark(`${M.BAL.R2} Ω`, () => G.P(2.5, -8));
  }

  return {
    labels,
    update(s) { for (const u of updates) u(s.c); },
  };
}

const frac5 = x => x - 5 * Math.floor(x / 5);
void liveCurve;
