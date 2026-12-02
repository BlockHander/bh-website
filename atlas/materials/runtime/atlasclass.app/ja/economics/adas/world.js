// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the kit for every AD–AS graph (price level up, real GDP across, LRAS standing at full employment);
// the multiplier's rounds of spending as bars, stacked into a column. Red is what the page is about: the curve that
// shifts, the gap it opens, the government's first round of spending, the parts of spending that answer the price
// level. Blue is the second thing: the equilibrium and its price level, the rounds of spending that follow, transfers.
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, setLineThrough, putAt, liveCurve, curve, V } from '../kit.js';
import { part, lines, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { open: 0, why: 30, mult: 64, sras: 104, lras: 134, shock: 166, adj: 196, fis: 226, stab: 258 };
const EC = M.E, U = [0.016, 0.12];                  // the AD–AS board: 600 $ bn across, 60 points of price level up

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const sg = v => (v > 1e-9 ? '+' : v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(0);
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
// a block sized and placed every frame (a bar, a slab of spending, a gap)
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.visible = Math.abs(x1 - x0) > 1e-3 && Math.abs(y1 - y0) > 1e-3; m.scale.set(Math.max(Math.abs(x1 - x0), 1e-3), Math.max(Math.abs(y1 - y0), 1e-3), z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
const sub = n => `<sub>${n}</sub>`;
// where a line's label sits: at price level `p`, or at the board's right edge if it gets there first
const adAt = sA => { const x = Math.min(1265, EC.YF + (EC.P0 + sA - 76) / EC.b); return [x, M.adP(x, sA)]; };
const srAt = sS => { const x = Math.min(1265, EC.YF + (124 - EC.P0 - sS) / EC.d); return [x, M.srasP(x, sS)]; };

// an AD–AS graph with its lower-left corner at (ox, oy). k: this scene's assembly keys and titles; red: which curve
// moves ('ad' or 'sras'). Returns set(sA, sS) to pose it, and its labels.
function adasGraph(root, asm, ox, oy, k, red) {
  const B = board(root, ox, oy, M.X, M.Y, U, [50, 5], [100, 10]);
  const L = [...B.tickLabels({ xName: "実質GDP（10億ドル）", yName: "物価水準", skipX: [1000, 1300], skipY: [130] })];
  const lr = asm(k.lras[0], root, k.lras[1]);
  setRod(rod(lr, { r: 0.05, pal: 'ink', name: "LRAS" }), B.P(EC.YF, M.Y[0], 0.05), B.P(EC.YF, M.Y[1], 0.05));
  L.push(mark('LRAS', () => B.P(EC.YF, M.Y[1]).add(V(0, 0.32, 0)), 'vec'), mark(`<i>Y</i>${sub('F')} = ${EC.YF}`, () => B.P(EC.YF, M.Y[0]).add(V(0, -0.5, 0))));
  const ad = asm(k.ad[0], root, k.ad[1]), sr = asm(k.sras[0], root, k.sras[1]);
  const adR = rod(ad, { r: 0.045, pal: red === 'ad' ? 'red' : 'ink', name: "総需要" });
  const srR = rod(sr, { r: 0.045, pal: red === 'sras' ? 'red' : 'ink', name: "短期総供給" });
  // where the moving curve started, faint
  const ghost = red === 'both' ? null : rod(red === 'ad' ? ad : sr, { r: 0.022, pal: 'dark', tone: 'lo', name: red === 'ad' ? "シフト前の AD" : "シフト前の SRAS" });
  const ghostAD = red === 'both' ? rod(ad, { r: 0.022, pal: 'dark', tone: 'lo', name: "開始時の AD" }) : null;
  const ghostSR = red === 'both' ? rod(sr, { r: 0.022, pal: 'dark', tone: 'lo', name: "開始時の SRAS" }) : null;
  const e = asm(k.eq[0], root, k.eq[1]);
  const pt = dot(e, { r: 0.17, pal: 'blue', name: "つり合いの位置" }); pt.userData.home = null;
  const gx = guide(e), gy = guide(e);
  const gap = block(e, 'red', "GDPギャップ", { opacity: 0.75 });
  const pl = block(e, 'blue', "物価水準の変化", { opacity: 0.6 });
  let sA = 0, sS = 0, q = M.eq();
  const cls = w => red === w || red === 'both' && w === 'sras' ? "vec red" : 'vec';
  L.push(
    live(() => B.P(...adAt(sA)).add(V(0.25, 0.25, 0)), () => `AD${Math.abs(sA) > 1 ? sub(1) : ''}`, cls('ad')),
    live(() => B.P(...srAt(sS)).add(V(-0.5, 0.5, 0)), () => `SRAS${Math.abs(sS) > 1 ? sub(1) : ''}`, cls('sras')),
    live(() => B.P(q.y, q.p).add(V(0.25, 0.32, 0)), () => 'E', "vec blue"),
    live(() => Math.abs(q.gap) > 20 ? B.P((q.y + EC.YF) / 2, M.Y[0]).add(V(0, 0.95, 0.5)) : null, () => q.gap < 0 ? "デフレギャップ" : "インフレギャップ", "vec red"),
    live(() => Math.abs(q.gap) > 20 ? B.P(q.y, M.Y[0]).add(V(0, -0.85, 0)) : null, () => `<i>Y</i>${sub(1)}`, "vec blue"),
    live(() => Math.abs(q.p - EC.P0) > 2 ? B.P(M.X[0], q.p).add(V(0.75, q.p > EC.P0 ? 0.3 : -0.3, 0)) : null, () => `PL${sub(1)}`, "vec blue"));
  if (ghost) L.push(live(() => {
    if (red === 'ad' ? Math.abs(sA) < 3 : Math.abs(sS) < 3) return null;
    return B.P(...(red === 'ad' ? adAt(0) : srAt(0))).add(V(0.25, 0.25, 0));
  }, () => `${red === 'ad' ? 'AD' : 'SRAS'}${sub(0)}`, "vec grey"));
  const set = (a, s) => {
    sA = a; sS = s; q = M.eq(a, s);
    setLineThrough(B, adR, EC.YF, M.adP(EC.YF, a), -EC.b, M.X[0], M.X[1], 0.06);
    setLineThrough(B, srR, EC.YF, M.srasP(EC.YF, s), EC.d, M.X[0], M.X[1], 0.06);
    if (ghost) {
      ghost.visible = true;
      if (red === 'ad') setLineThrough(B, ghost, EC.YF, EC.P0, -EC.b, M.X[0], M.X[1], 0.03); else setLineThrough(B, ghost, EC.YF, EC.P0, EC.d, M.X[0], M.X[1], 0.03);
    }
    if (ghostAD) { setLineThrough(B, ghostAD, EC.YF, EC.P0, -EC.b, M.X[0], M.X[1], 0.03); setLineThrough(B, ghostSR, EC.YF, EC.P0, EC.d, M.X[0], M.X[1], 0.03); }
    putAt(B, pt, q.y, q.p, 0.12);
    gx.set(B.P(q.y, q.p, 0.04), B.P(q.y, M.Y[0], 0.04)); gy.set(B.P(q.y, q.p, 0.04), B.P(M.X[0], q.p, 0.04));
    // the gap stands out of the paper along the real-GDP axis, from equilibrium output to full employment
    const a0 = B.P(Math.min(q.y, EC.YF), M.Y[0]), a1 = B.P(Math.max(q.y, EC.YF), M.Y[0]);
    place(gap, a0.x, a1.x, a0.y + 0.06, a0.y + 0.42, 0, 0.7); gap.visible &&= Math.abs(q.gap) > 2;
    // the price level's move from 100, on the price axis
    const b0 = B.P(M.X[0], Math.min(q.p, EC.P0)), b1 = B.P(M.X[0], Math.max(q.p, EC.P0));
    place(pl, b0.x + 0.06, b0.x + 0.36, b0.y, b1.y, 0, 0.5); pl.visible &&= Math.abs(q.p - EC.P0) > 0.2;
  };
  set(0, 0);
  return { B, labels: L, set, eqNow: () => q };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const A = (key, title, sub) => [key, { title, sub }];

  // ---------- the opener, 3.5 and 3.6: AD falls into a recession, recovers, rises into a boom ----------
  {
    const G = adasGraph(root, asm, ST.open - 4.8, -3.6, {
      lras: A('lras', "長期総供給", `完全雇用産出量で垂直、${EC.YF}`),
      ad: A('ad', "総需要", "各物価水準での C + I + G + NX。ここではシフトする"),
      sras: A('sras', "短期総供給", "右上がり：賃金と一部の価格が硬直的"),
      eq: A('gap', "均衡とGDPギャップ", "AD と SRAS が交わる点。LRAS からの距離"),
    }, 'ad');
    labels.push(...G.labels);
    ups.push(s => G.set(M.openA(M.clk(s, 'open')), 0));
  }

  // ---------- 3.1 why AD slopes down: the spending demanded at each price level ----------
  {
    const ox = ST.why - 4.8, oy = -1.6;
    const B = board(root, ox, oy, M.X, M.Y, [0.016, 0.085], [50, 5], [100, 10]);
    const ad = asm('adcurve', root, { title: "総需要", sub: "各物価水準で需要される実質GDP" });
    setLineThrough(B, rod(ad, { r: 0.045, pal: 'ink', name: "総需要" }), EC.YF, EC.P0, -EC.b, M.X[0], M.X[1], 0.06);
    const mv = asm('slide', root, { title: "AD に沿った移動", sub: "物価水準が変わり、需要される実質GDPがそれに応じて変わる" });
    const pt = dot(mv, { r: 0.17, pal: 'red', name: "この物価水準" }); pt.userData.home = null;
    const gx = guide(mv), gy = guide(mv);
    // the spending itself, laid along a real-GDP axis from 0: G fixed, C, I and NX answering the price level
    const sx = ST.why - 4.8, sy = -3.9, su = 0.008, H = 0.7, z = 0.5;
    const sp = asm('spend', root, { title: "需要される実質GDP", sub: "C + I + G + NX：物価水準に反応する3つを赤で表示" });
    const PART = [['G', 'dark', 1, "政府購入（一定）"], ['C', 'red', 1, "消費：資産効果"], ['I', 'red', 0.55, "投資：利子率効果"], ['NX', 'red', 0.3, "純輸出：為替レート効果"]];
    const segs = PART.map(([k, pal, o, n]) => block(sp, pal, n, { opacity: o }));
    lines(sp, [sx, sy - 0.12, 0, sx + 1200 * su, sy - 0.12, 0, ...[0, 400, 800, 1200].flatMap(v => [sx + v * su, sy - 0.12, 0, sx + v * su, sy - 0.22, 0])], COLOR.axis);
    let p = EC.P0, d = M.demand(p), cuts = [];
    labels.push(...B.tickLabels({ xName: "実質GDP（10億ドル）", yName: "物価水準", skipX: [1300], skipY: [130] }),
      mark('AD', () => B.P(1255, M.adP(1255)).add(V(0.25, 0.3, 0)), 'vec'),
      live(() => B.P(M.yOf(p), p).add(V(0.3, 0.3, 0)), () => `PL ${p.toFixed(0)}`, "vec red"),
      ...[0, 400, 800, 1200].map(v => ({ cls: 'tick', html: `${v}`, at: () => V(sx + v * su + 0.1, sy - 0.42, 0) })),
      mark("需要される実質GDP = C + I + G + NX", () => V(sx + 600 * su, sy - 0.95, 0)),
      ...PART.map(([k], i) => live(() => cuts[i] ? V((cuts[i][0] + cuts[i][1]) / 2, i === 3 ? sy - 0.4 : sy + H + 0.35, z) : null, () => i >= 2 ? k : `${k} ${d[k].toFixed(0)}`, i ? "vec red" : "vec grey")),
      live(() => V(sx + M.yOf(p) * su + 0.2, sy + H / 2, z), () => `${M.yOf(p).toFixed(0)}`, 'board'));
    ups.push(s => {
      p = M.whyP(M.clk(s, 'why')); d = M.demand(p);
      const y = M.yOf(p);
      putAt(B, pt, y, p, 0.12);
      gx.set(B.P(y, p, 0.04), B.P(y, M.Y[0], 0.04)); gy.set(B.P(y, p, 0.04), B.P(M.X[0], p, 0.04));
      let a = 0; cuts = [];
      PART.forEach(([k], i) => { const b = a + d[k]; place(segs[i], sx + a * su, sx + b * su - 0.02, sy, sy + H, 0, z); cuts.push([sx + a * su, sx + b * su]); a = b; });
    });
  }

  // ---------- 3.2 the multipliers: each round of spending is MPC times the last; the rounds stack up ----------
  {
    const ux = 0.42, uy = 0.07, top = 110, stackX = [15.3, 16.7];
    const ghostMat = shadeMat('dark', { opacity: 0.28 });
    // one board of rounds and its stack; first: the first round's size, total: where the stack ends
    const build = (ox, oy, key, title, subt, round, sum, first, total, lead) => {
      const B = board(root, ox, oy, [0, 17], [0, top], [ux, uy], [1, 10], [20, 20]);
      const g = asm(key, root, { title, sub: subt });
      const bars = [], fly = [];
      for (let k = 0; k < M.ROUNDS; k++) {
        bars.push(block(g, k ? 'blue' : 'red', k ? `第${k + 1}回：前回の所得の支出` : lead));
        fly.push(block(g, k ? 'blue' : 'red', k ? "合計に加わるラウンド" : "合計に含まれる第1ラウンド", { opacity: 0.85 }));
      }
      const saved = first < M.DG ? part(g, unitBox, { pal: 'dark', name: "貯蓄され、支出されない分", mat: ghostMat }) : null;
      if (saved) { saved.userData.home = null; }
      guide(g, COLOR.axis).set(B.P(14.6, total, 0.05), B.P(17, total, 0.05));
      let n = 0;
      labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "10億ドル", skipY: [top] }),
        mark("支出のラウンド →", () => B.P(7, 0).add(V(0, -0.4, 0))), mark('total', () => B.P(16, 0).add(V(0, -0.4, 0))),
        mark(`${total.toFixed(0)}`, () => B.P(17, total).add(V(0.15, 0.2, 0)), 'vec'),
        live(() => B.P(16, Math.max(sum(Math.floor(n)), 4)).add(V(-0.3, 0.35, 0.5)), () => n >= 1 ? `${sum(Math.min(Math.ceil(n - 0.4), M.ROUNDS)).toFixed(1)}` : '', "vec blue"),
        saved ? mark(`${first.toFixed(0)} を支出、${(M.DG - first).toFixed(0)} を貯蓄`, () => B.P(2.6, M.DG).add(V(0, 0.45, 0)), "vec red") : mark(`${first.toFixed(0)}`, () => B.P(0.5, first).add(V(0, 0.32, 0)), "vec red"));
      ups.push(s => {
        const c = M.clk(s, 'mult'); n = M.multN(c); const fade = M.multFade(c);
        for (let k = 0; k < M.ROUNDS; k++) {
          const h = round(k) * fade, grow = M.smooth((n - k) / 0.35), go = M.smooth((n - k - 0.35) / 0.65);
          const a = B.P(k + 0.12, 0), b = B.P(k + 0.88, h * grow);
          place(bars[k], a.x, b.x, a.y, b.y, 0, 0.3); bars[k].visible &&= n > k;
          // its copy flies from the bar to the top of the stack
          const s0 = sum(k) * fade, p0 = B.P(stackX[0], s0), p1 = B.P(stackX[1], s0 + h);
          const lx0 = a.x + (p0.x - a.x) * go, lx1 = b.x + (p1.x - b.x) * go, ly0 = a.y + (p0.y - a.y) * go;
          place(fly[k], lx0, lx1, ly0, ly0 + h * uy, 0.32, 0.62 + 0.25 * (1 - go)); fly[k].visible &&= n > k + 0.35;
        }
        if (saved) { const a = B.P(0.12, first * fade), b = B.P(0.88, M.DG * fade); place(saved, a.x, b.x, a.y, b.y, 0, 0.3); saved.visible &&= n > 0.3; }
      });
      return B;
    };
    build(ST.mult - 11.2, -3.8, 'gspend', "政府支出が 20 増加", `ΔG = ${M.DG}：積み上げは ${M.DY_G.toFixed(0)} で終わる`, M.roundG, M.sumG, M.DG, M.DY_G, "第1ラウンド：政府の購入");
    build(ST.mult - 0.6, -3.8, 'taxcut', "20 の減税", `ΔT = −${M.DT}：家計はそのうち ${(M.MPC * M.DT).toFixed(0)} を支出する。積み上げは ${M.DY_T.toFixed(0)} で終わる`, M.roundT, M.sumT, M.MPC * M.DT, M.DY_T, "第1回：家計が減税分から支出する額");
    // the balanced budget: G and taxes both up 20
    const B = board(root, ST.mult + 9.6, -3.8, [0, 3], [-100, 110], [0.75, 0.035], [0, 20], [0, 50]);
    const bb = asm('balanced', root, { title: "均衡予算", sub: `G と税がともに ${M.DG} 増える：実質GDPは ${M.DY_BB.toFixed(0)} 増える` });
    [[0, M.DY_G, 'red', "G が 20 増加：+100"], [1, -M.DY_T, 'blue', "税が 20 増加：−80"], [2, M.DY_BB, 'dark', "合計：+20"]].forEach(([i, v, pal, n]) => {
      const a = B.P(i + 0.15, 0), b = B.P(i + 0.85, v); const m = block(bb, pal, n, { opacity: 0.9 }); place(m, a.x, b.x, a.y, b.y, 0, 0.4); m.userData.home = m.position.clone();
    });
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "Δ実質GDP" }),
      mark('+G', () => B.P(0.5, M.DY_G).add(V(0, 0.3, 0)), "vec red"), mark('+T', () => B.P(1.5, -M.DY_T).add(V(0, -0.3, 0)), "vec blue"), mark('both', () => B.P(2.5, M.DY_BB).add(V(0, 0.3, 0)), 'vec'));
  }

  // ---------- 3.3 SRAS: the price level rises, the wage stays; firms produce more ----------
  {
    const ox = ST.sras - 7.4, oy = -3.6;
    const B = board(root, ox, oy, M.X, M.Y, U, [50, 5], [100, 10]);
    const sr = asm('srcurve', root, { title: "短期総供給", sub: "各物価水準での実質GDP供給量。名目賃金は固定" });
    setLineThrough(B, rod(sr, { r: 0.045, pal: 'red', name: "短期総供給" }), EC.YF, EC.P0, EC.d, M.X[0], M.X[1], 0.06);
    const lr = asm('srlras', root, { title: "長期総供給", sub: "参考：完全雇用産出量" });
    setRod(rod(lr, { r: 0.03, pal: 'dark', tone: 'lo', name: "LRAS" }), B.P(EC.YF, M.Y[0], 0.04), B.P(EC.YF, M.Y[1], 0.04));
    const mv = asm('srpoint', root, { title: "SRAS に沿った移動", sub: "物価水準が高く、名目賃金は同じ：産出量は増える" });
    const pt = dot(mv, { r: 0.17, pal: 'blue', name: "この物価水準" }); pt.userData.home = null;
    const gx = guide(mv), gy = guide(mv);
    // the two prices firms watch: what they sell for, and what they pay for labor
    const C = board(root, ST.sras + 3.6, oy, [0, 2], [0, 120], [1.7, 0.06], [0, 10], [0, 20]);
    const wc = asm('wages', root, { title: "物価水準と名目賃金", sub: "短期では賃金は契約で固定されている" });
    const pc = block(wc, 'blue', "物価水準"), wb = block(wc, 'dark', "名目賃金");
    { const a = C.P(1.2, 0), b = C.P(1.8, M.W0); place(wb, a.x, b.x, a.y, b.y, 0, 0.5); }
    let p = EC.P0;
    labels.push(...B.tickLabels({ xName: "実質GDP（10億ドル）", yName: "物価水準", skipX: [1000, 1300], skipY: [130] }), ...C.tickLabels({ xTicks: false, xName: '', yName: 'index', skipY: [120] }),
      mark('SRAS', () => B.P(1240, M.srasP(1240)).add(V(-0.2, 0.55, 0)), "vec red"), mark('LRAS', () => B.P(EC.YF, M.Y[1]).add(V(0, 0.32, 0)), "vec grey"),
      mark(`<i>Y</i>${sub('F')} = ${EC.YF}`, () => B.P(EC.YF, M.Y[0]).add(V(0, -0.5, 0))),
      mark("物価水準", () => C.P(0.5, 0).add(V(0, -0.4, 0))), mark("名目賃金", () => C.P(1.5, 0).add(V(0, -0.4, 0))),
      live(() => C.P(0.5, p).add(V(0, 0.35, 0.3)), () => `${p.toFixed(1)}`, "vec blue"), mark(`${M.W0}`, () => C.P(1.5, M.W0).add(V(0, 0.35, 0.3)), 'vec'),
      live(() => C.P(1, 120).add(V(0, 0.45, 0)), () => `実質賃金 ${M.realW(p).toFixed(1)}`, 'board'),
      live(() => B.P(M.srY(p), p).add(V(-0.9, 0.35, 0)), () => `${M.srY(p).toFixed(0)}`, "vec blue"));
    ups.push(s => {
      p = M.srP(M.clk(s, 'sras')); const y = M.srY(p);
      putAt(B, pt, y, p, 0.12);
      gx.set(B.P(y, p, 0.04), B.P(y, M.Y[0], 0.04)); gy.set(B.P(y, p, 0.04), B.P(M.X[0], p, 0.04));
      const a = C.P(0.2, 0), b = C.P(0.8, p); place(pc, a.x, b.x, a.y, b.y, 0, 0.5);
    });
  }

  // ---------- 3.4 LRAS and the production possibilities curve: growth moves both ----------
  {
    const P = board(root, ST.lras - 8.6, -3.0, [0, 14], [0, 12], [0.45, 0.45], [1, 1], [2, 2]);
    const pp = asm('ppc', root, { title: "生産可能性", sub: "曲線上のどの点もすべての資源を完全に使っている" });
    const ppc = (x, g = 0) => { const s = 1 + M.GROW * g, r = 1 - (x / (M.PPC.c * s)) ** 2; return r < 0 ? 0 : M.PPC.a * s * Math.sqrt(r); };
    curve(P, pp, x => ppc(x), 0, M.PPC.c, { r: 0.045, pal: 'ink', name: "生産可能性曲線" });
    const on = dot(pp, { r: 0.16, pal: 'blue', name: "完全雇用、曲線上" }); on.userData.home = null;
    const gr = asm('growth', root, { title: "経済成長", sub: `資源の増加や技術の向上：潜在産出量が ${(100 * M.GROW).toFixed(0)}% 増える` });
    const ppc2 = liveCurve(P, gr, { r: 0.045, pal: 'red', name: "成長後の曲線" });
    const B = board(root, ST.lras + 0.2, -3.6, [800, 1300], M.Y, U, [50, 5], [100, 10]);
    const lr = asm('lrcurve', root, { title: "長期総供給", sub: "垂直：長期では産出量は物価水準に依存しない" });
    setRod(rod(lr, { r: 0.05, pal: 'ink', name: "LRAS" }), B.P(EC.YF, M.Y[0], 0.05), B.P(EC.YF, M.Y[1], 0.05));
    const lr2 = rod(gr, { r: 0.05, pal: 'red', name: "成長後の LRAS" });
    const pY = 6;                                   // the full-employment point on the PPC: capital goods
    let u = 0, show = 0;
    labels.push(...P.tickLabels({ xName: "消費財", yName: "資本財", skipX: [14], skipY: [12] }), ...B.tickLabels({ xName: "実質GDP（10億ドル）", yName: "物価水準", skipX: [1000, 1300], skipY: [130] }),
      mark('LRAS', () => B.P(EC.YF, M.Y[1]).add(V(0, 0.32, 0)), 'vec'), mark(`<i>Y</i>${sub('F')}`, () => B.P(EC.YF, M.Y[0]).add(V(0, -0.5, 0))),
      live(() => show > 0.5 ? B.P(EC.YF + (M.YF2 - EC.YF) * u, M.Y[1]).add(V(0.15, 0.7, 0)) : null, () => `LRAS${sub(2)}`, "vec red"),
      mark('PPC', () => P.P(M.PPC.c * 0.72, ppc(M.PPC.c * 0.72)).add(V(-0.3, -0.35, 0)), 'vec'),
      live(() => show > 0.5 && u > 0.3 ? P.P(M.PPC.c * 0.9, ppc(M.PPC.c * 0.9, u)).add(V(0.35, 0.3, 0)) : null, () => `PPC${sub(2)}`, "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'lras'); u = M.lrU(c); show = M.lrShow(c);
      ppc2.set(x => ppc(x, u), 0, M.PPC.c * (1 + M.GROW * u)); ppc2.visible = show > 0.02;
      lr2.visible = show > 0.02;
      const x = EC.YF + (M.YF2 - EC.YF) * u;
      setRod(lr2, B.P(x, M.Y[0], 0.07), B.P(x, M.Y[0] + (M.Y[1] - M.Y[0]) * show, 0.07));
      // the economy's point rides out with the frontier
      const s1 = 1 + M.GROW * u * (show > 0.02 ? 1 : 0); putAt(P, on, M.PPC.c * s1 * Math.sqrt(1 - (pY / M.PPC.a) ** 2), pY * s1, 0.1);
    });
  }

  // ---------- 3.6 supply shocks: SRAS moves left (stagflation), back, right ----------
  {
    const G = adasGraph(root, asm, ST.shock - 4.8, -3.6, {
      lras: A('shlras', "長期総供給", "完全雇用産出量"),
      ad: A('shad', "総需要", "供給ショックの影響を受けない"),
      sras: A('shsras', "短期総供給", "投入価格、生産性、期待、生産者への税でシフトする"),
      eq: A('sheq', "均衡とギャップ", "負の供給ショック：物価水準は上がり、産出量は減る"),
    }, 'sras');
    labels.push(...G.labels);
    ups.push(s => G.set(0, M.shockS(M.clk(s, 'shock'))));
  }

  // ---------- 3.7 long-run self-adjustment: wages fall and SRAS slides right; then the reverse ----------
  {
    const G = adasGraph(root, asm, ST.adj - 4.8, -3.6, {
      lras: A('adjlras', "長期総供給", "すべての調整が行き着く先"),
      ad: A('adjad', "総需要", "いったん下がり、のちに回復する"),
      sras: A('adjsras', "短期総供給", "名目賃金がギャップに合わせて調整されるのに伴って動く"),
      eq: A('adjeq', "均衡とギャップ", "ギャップはひとりでにゆっくり解消する"),
    }, 'sras');
    // the shock that starts each half is AD's; mark it moving
    let st = '';
    labels.push(...G.labels, live(() => G.B.P(1012, 127), () => st, 'board'));
    ups.push(s => {
      const c = M.clk(s, 'adj'), u = M.frac(c, M.ADJ.run);
      G.set(M.adjA(c), M.adjS(c));
      st = u < 0.06 ? "長期均衡" : u < 0.16 ? "AD が減少" : u < 0.22 ? "デフレギャップ：失業率が高い" : u < 0.4 ? "名目賃金が下落：SRAS が右にシフト" : u < 0.5 ? "完全雇用に戻り、物価水準は下がる" : u < 0.6 ? "AD が増加" : u < 0.66 ? "インフレギャップ：労働力が不足" : u < 0.84 ? "名目賃金が上昇：SRAS が左にシフト" : "完全雇用に戻る";
    });
  }

  // ---------- 3.8 fiscal policy: G closes the gap; a boom, and G cut ----------
  {
    const G = adasGraph(root, asm, ST.fis - 6.8, -3.6, {
      lras: A('fislras', "長期総供給", "目標：完全雇用産出量"),
      ad: A('fisad', "総需要", "政策で動く：乗数 × ΔG"),
      sras: A('fissras', "短期総供給", 'unchanged'),
      eq: A('fiseq', "均衡とギャップ", "政策が埋めようとするギャップ"),
    }, 'ad');
    const C = board(root, ST.fis + 4.0, -3.6, [0, 1], [-40, 40], [1.1, 0.09], [0, 10], [0, 10]);
    const gc = asm('gcol', root, { title: "政策：G の変化", sub: `ΔG = ±${M.POLICY_G.toFixed(0)}、AD は ${M.KS.toFixed(0)} 倍動く` });
    const col = block(gc, 'red', "政府購入の変化");
    let g = 0, ph = '';
    labels.push(...G.labels, ...C.tickLabels({ xTicks: false, xName: '', yName: "ΔG（10億ドル）", skipY: [40] }), live(() => G.B.P(1012, 127), () => ph, 'board'),
      live(() => Math.abs(g) > 1 ? C.P(0.5, g).add(V(0, g > 0 ? 0.35 : -0.35, 0.4)) : null, () => `${sg(g)}`, "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'fis'); g = M.fisG(c); ph = M.fisPhase(c);
      G.set(M.fisA(c), 0);
      const a = C.P(0.2, 0), b = C.P(0.8, g); place(col, a.x, b.x, Math.min(a.y, b.y), Math.max(a.y, b.y), 0, 0.5);
    });
  }

  // ---------- 3.9 automatic stabilizers: taxes and transfers lean against the cycle ----------
  {
    const B = board(root, ST.stab - 9.4, -2.8, [0, 16], [920, 1080], [0.5, 0.032], [1, 20], [4, 40]);
    const cy = asm('cycle', root, { title: "実質GDPの推移", sub: "灰色：安定化装置なし、黒：あり" });
    curve(B, cy, t => EC.YF + M.gapAt(t, 1), 0, 16, { r: 0.025, pal: 'dark', tone: 'lo', name: "自動安定化装置なし" });
    curve(B, cy, t => EC.YF + M.gapAt(t), 0, 16, { r: 0.045, pal: 'ink', name: "自動安定化装置あり" });
    guide(cy, COLOR.axis).set(B.P(0, EC.YF, 0.03), B.P(16, EC.YF, 0.03));
    const nw = asm('now', root, { title: "現在の経済", sub: "そのGDPギャップが税と移転支出を決める" });
    const pt = dot(nw, { r: 0.16, pal: 'blue', name: "現在" }); pt.userData.home = null;
    // the change in taxes collected and transfers paid, from their level at full employment
    const C = board(root, ST.stab + 0.6, -2.8, [0, 2], [-25, 25], [1.5, 0.1], [0, 5], [0, 10]);
    const st = asm('stabilizers', root, { title: "税と移転支払い", sub: "新しい法律は不要：所得に応じて自動的に動く" });
    const tx = block(st, 'red', "税収の変化"), tr = block(st, 'blue', "移転支払いの変化");
    let t = 0, gap = 0;
    const dT = () => M.taxes(gap) - M.taxes(0), dTR = () => M.transfers(gap) - M.transfers(0);
    labels.push(...B.tickLabels({ xName: 'years', yName: "実質GDP（10億ドル）", skipX: [16], skipY: [1080] }), ...C.tickLabels({ xTicks: false, xName: '', yName: "変化（10億ドル）" }),
      mark(`<i>Y</i>${sub('F')}`, () => B.P(16, EC.YF).add(V(0.35, 0, 0)), 'vec'),
      mark('taxes', () => C.P(0.5, -25).add(V(0, -0.4, 0)), "vec red"), mark('transfers', () => C.P(1.5, -25).add(V(0, -0.4, 0)), "vec blue"),
      live(() => B.P(t, EC.YF + gap).add(V(0, gap < 0 ? -0.45 : 0.45, 0)), () => gap > 5 ? 'boom' : gap < -5 ? 'recession' : '', "vec blue"),
      live(() => C.P(0.5, dT()).add(V(0, dT() > 0 ? 0.35 : -0.35, 0.4)), () => sg(dT()), "vec red"),
      live(() => C.P(1.5, dTR()).add(V(0, dTR() > 0 ? 0.35 : -0.35, 0.4)), () => sg(dTR()), "vec blue"));
    ups.push(s => {
      t = M.stabT(M.clk(s, 'stab')); gap = M.gapAt(t);
      putAt(B, pt, t, EC.YF + gap, 0.12);
      for (const [m, v, i] of [[tx, dT(), 0], [tr, dTR(), 1]]) { const a = C.P(i + 0.2, 0), b = C.P(i + 0.8, v); place(m, a.x, b.x, Math.min(a.y, b.y), Math.max(a.y, b.y), 0, 0.5); }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
