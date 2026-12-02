// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Every market is drawn
// on the calculus kit's graph paper, the way the AP exam draws it (straight demand and supply lines, price on the
// vertical axis); money and accounts are paper blocks standing out of the paper.
// Colour code: red is what the page is about — the current account, the curve that shifts, the gap, net exports, the
// currency's new value; blue the second quantity — the capital and financial account, the capital that flows in, the
// other currency. Old positions stay in grey.
import * as THREE from 'three';
import { graphBoard, curve, dot, rod, setRod, setLineThrough, putAt, bars, V } from '../kit.js';
import { part, box, cyl, zAxis, arrow, setArrow, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { bop: 0, rate: 34, fx: 64, shift: 94, nx: 124, chain: 158 };
export const NOW = { supply: 0 };                  // the 6.4 page's case (look.supply), for the plates

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const f2 = v => (v < 0 ? '−' : '') + Math.abs(v).toFixed(2);
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v));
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
const place = (m, x0, x1, y0, y1, z0, z1) => { m.visible = Math.abs(x1 - x0) > 1e-3 && Math.abs(y1 - y0) > 1e-3; m.scale.set(Math.max(Math.abs(x1 - x0), 1e-3), Math.max(Math.abs(y1 - y0), 1e-3), z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a straight market line y = f(x) (f linear) drawn as a rod, clipped to the board
const mline = (B, m, f, lift = 0.05) => { const s = f(1) - f(0), ym = (B.y0 + B.y1) / 2; setLineThrough(B, m, (ym - f(0)) / s, ym, s, B.x0, B.x1, lift); };
// a market line: ink (or another palette) rod, thicker than the grid
const mrod = (parent, name, pal = 'ink', r = 0.035) => rod(parent, { r, pal, name });
// dashed guides from a point on board B across to the price axis and down to the quantity axis
function dropTo(parent, B) {
  const h = guide(parent), v = guide(parent);
  return (x, y) => { h.set(B.P(B.x0, y, 0.03), B.P(x, y, 0.03)); v.set(B.P(x, B.y0, 0.03), B.P(x, y, 0.03)); };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 6.1 the balance of payments as a ledger: a waterfall of credits (right) and debits (left) ----------
  {
    const ROWS = 9, rowY = i => ROWS - 0.5 - i, H = 0.62, D = 0.5;
    const B = board(root, ST.bop - 4.2, -3.9, [-100, 300], [0, ROWS], [0.028, 0.86], [50, 0], [100, 0]);
    const ca = asm('caentries', root, { title: "La cuenta corriente", sub: "comercio de bienes y servicios, ingresos y transferencias" });
    const cf = asm('cfaentries', root, { title: "La cuenta de capital y financiera", sub: "activos comprados y vendidos a través de la frontera" });
    const caB = asm('cabar', root, { title: "Saldo de la cuenta corriente", sub: `${sg(M.CA)} mil millones: un déficit` });
    const cfB = asm('cfabar', root, { title: "Saldo de la cuenta de capital y financiera", sub: `${sg(M.CFA)} mil millones: un superávit` });
    const sm = asm('sum', root, { title: "La balanza de pagos", sub: "CA + CFA = 0" });
    // the six entries: CA rows 0–3, CFA rows 5–6
    const rowOf = i => i < 4 ? i : i + 1;
    const blocks = M.BOP.map((e, i) => block(e.acct === 'ca' ? ca : cf, e.acct === 'ca' ? 'red' : 'blue', e.name, { opacity: 0.5 }));
    const links = M.BOP.map((e, i) => guide(e.acct === 'ca' ? ca : cf, COLOR.axis));
    const caBar = block(caB, 'red', "Saldo de la cuenta corriente"), cfBar = block(cfB, 'blue', "Saldo de la cuenta de capital y financiera");
    const zero = block(sm, 'ink', "Balanza de pagos: cero");
    const zdot = dot(sm, { r: 0.2, pal: 'ink', name: "Balanza de pagos" }); zdot.userData.home = null;
    let a = M.bopAt(0);
    const NAMES = ['exports', 'imports', "ingreso neto del exterior", "transferencias unilaterales netas", "<b>cuenta corriente</b>", "compras extranjeras de activos del país local", "compras del país local de activos extranjeros", "<b>cuenta de capital y financiera</b>", "<b>balanza de pagos</b>"];
    labels.push(...B.tickLabels({ xName: "miles de millones de dólares", yName: '' }),
      ...NAMES.map((n, i) => ({ cls: 'axis', html: n, at: () => B.P(-100, rowY(i)).add(V(-0.25, 0, 0)) })),
      mark("débitos ←", () => B.P(-50, ROWS).add(V(0, 0.4, 0))), mark("→ créditos", () => B.P(50, ROWS).add(V(0, 0.4, 0))),
      ...M.BOP.map((e, i) => live(() => a.e[i] > 0.6 ? B.P(Math.max(M.RUNNING[i], M.RUNNING[i + 1]), rowY(rowOf(i))).add(V(0.5, 0, D)) : null, () => sg(e.v), 'mark')),
      live(() => a.ca > 0.6 ? B.P(0, rowY(4)).add(V(1.5, 0, D)) : null, () => `${sg(M.CA)}: déficit`, "vec red"),
      live(() => a.cfa > 0.6 ? B.P(M.CFA, rowY(7)).add(V(1.4, 0, D)) : null, () => `${sg(M.CFA)}: superávit`, "vec blue"),
      live(() => a.sum > 0.6 ? B.P(0, rowY(8)).add(V(1.7, 0, D)) : null, () => `${sg(M.CA)} ${M.CFA >= 0 ? '+' : '−'} ${Math.abs(M.CFA)} = 0`, 'vec'));
    ups.push(s => {
      a = M.bopAt(M.uOf(s, 'bop'));
      M.BOP.forEach((e, i) => {
        const x0 = M.RUNNING[i], x1 = x0 + e.v * a.e[i], y = rowY(rowOf(i)), p = B.P(x0, y), q = B.P(x1, y);
        place(blocks[i], p.x, q.x, y * B.uy + B.P(0, 0).y - H / 2, y * B.uy + B.P(0, 0).y + H / 2, 0.02, D);
        // the running total carried down to the next row
        const nxt = i === 3 ? 5 : rowOf(i) + 1, vis = a.e[i] > 0.98 && i < 5;
        links[i].visible = vis;
        if (vis) links[i].set(B.P(M.RUNNING[i + 1], y - H / 2 / B.uy, D), B.P(M.RUNNING[i + 1], rowY(nxt) + H / 2 / B.uy, D));
      });
      const z = B.P(0, 0);
      const ry = i => rowY(i) * B.uy + z.y;
      place(caBar, z.x, B.P(M.CA * a.ca, 0).x, ry(4) - H / 2, ry(4) + H / 2, 0.02, D + 0.15);
      place(cfBar, z.x, B.P(M.CFA * a.cfa, 0).x, ry(7) - H / 2, ry(7) + H / 2, 0.02, D + 0.15);
      // the zero line, lit once both balances are in, and the sum's dot on it
      place(zero, z.x - 0.03, z.x + 0.03, B.P(0, 0).y, B.P(0, ROWS * a.sum).y, 0.02, 0.08);
      zdot.position.copy(B.P(0, rowY(8), D)); zdot.scale.setScalar(Math.max(a.sum, 1e-3));
    });
  }

  // ---------- 6.2 the exchange rate both ways over a hypothetical year, and what it does to two prices ----------
  {
    const T = [0, 12];
    const A = board(root, ST.rate - 6.2, 0.7, T, [0.6, 1.1], [0.62, 6], [1, 0.05], [3, 0.1]);
    const Bm = board(root, ST.rate - 6.2, -4.6, T, [0.8, 1.5], [0.62, 4.3], [1, 0.05], [3, 0.1]);
    const eu = asm('eur', root, { title: "Euros por dólar", sub: "el precio de un dólar, en euros" });
    curve(A, eu, M.eAtMonth, 0, 12, { pal: 'red', r: 0.04, name: "Euros por dólar" });
    const da = dot(eu, { r: 0.17, pal: 'red', name: "Este mes" }); da.userData.home = null;
    const us = asm('usd', root, { title: "Dólares por euro", sub: "el mismo tipo de cambio invertido: 1 ÷ (euros por dólar)" });
    curve(Bm, us, m => 1 / M.eAtMonth(m), 0, 12, { pal: 'blue', r: 0.04, name: "Dólares por euro" });
    const db = dot(us, { r: 0.17, pal: 'blue', name: "Este mes" }); db.userData.home = null;
    const ga = guide(root), gb = guide(root);
    // two price tags: Home's $40 jeans in euros (red), Europe's €30 cheese in dollars (blue)
    const P = board(root, ST.rate + 2.6, -4.6, [0, 2], [0, 50], [1.5, 0.15], [0, 5], [0, 10]);
    const tg = asm('tags', root, { title: "Dos etiquetas de precio", sub: `jeans de $${M.TAGS.usGood} hechos en el país local y un queso de €${M.TAGS.euGood} hecho en Europa` });
    const bj = block(tg, 'red', `jeans de $${M.TAGS.usGood}, en euros`), bc = block(tg, 'blue', `queso de €${M.TAGS.euGood}, en dólares`);
    let m = 0, e = M.eAtMonth(0), up = true;
    labels.push(...A.tickLabels({ xName: 'month', yName: "euros por dólar", skipY: [1.1] }), ...Bm.tickLabels({ xName: 'month', yName: "dólares por euro", skipY: [1.5] }),
      ...P.tickLabels({ xTicks: false, xName: '', yName: '', skipY: [50] }),
      mark(`jeans de $${M.TAGS.usGood}<br>en euros`, () => P.P(0.5, 0).add(V(0, -0.55, 0))), mark(`queso de €${M.TAGS.euGood}<br>en dólares`, () => P.P(1.5, 0).add(V(0, -0.55, 0))),
      live(() => A.P(m, e).add(V(0, 0.5, 0)), () => `€${e.toFixed(2)}`, "vec red"),
      live(() => Bm.P(m, 1 / e).add(V(0, 0.5, 0)), () => `$${(1 / e).toFixed(2)}`, "vec blue"),
      live(() => P.P(0.5, M.inEuros(M.TAGS.usGood, e)).add(V(0, 0.35, 0.5)), () => `€${M.inEuros(M.TAGS.usGood, e).toFixed(2)}`, 'mark'),
      live(() => P.P(1.5, M.inDollars(M.TAGS.euGood, e)).add(V(0, 0.35, 0.5)), () => `$${M.inDollars(M.TAGS.euGood, e).toFixed(2)}`, 'mark'),
      live(() => A.P(0.2, 1.1).add(V(0, 0.55, 0)), () => up ? "el dólar se aprecia" : "el dólar se deprecia", 'board'),
      live(() => Bm.P(0.2, 1.5).add(V(0, 0.55, 0)), () => up ? "el euro se deprecia" : "el euro se aprecia", 'board'));
    ups.push(s => {
      const u = M.uOf(s, 'rate');
      m = M.monthAt(s); e = M.eAtMonth(m); up = M.eAtMonth(m + 0.01) > e;
      const k = Math.max(Math.min(u / 0.04, (1 - u) / 0.04, 1), 1e-3);   // the dots shrink away at the year's end
      putAt(A, da, m, e, 0.1); putAt(Bm, db, m, 1 / e, 0.1); da.scale.setScalar(k); db.scale.setScalar(k);
      ga.set(A.P(m, 0.6, 0.02), A.P(m, e, 0.02)); gb.set(Bm.P(m, 0.8, 0.02), Bm.P(m, 1 / e, 0.02));
      const j0 = P.P(0.2, 0), j1 = P.P(0.8, M.inEuros(M.TAGS.usGood, e)), c0 = P.P(1.2, 0), c1 = P.P(1.8, M.inDollars(M.TAGS.euGood, e));
      place(bj, j0.x, j1.x, j0.y, j1.y, 0, 0.5); place(bc, c0.x, c1.x, c0.y, c1.y, 0, 0.5);
    });
  }

  // ---------- 6.3 the market for dollars: demand, supply, and a rate away from equilibrium ----------
  {
    const B = board(root, ST.fx - 4.6, -3.6, [0, 400], [0, 1.4], [0.023, 5.0], [25, 0.1], [100, 0.2]);
    const dd = asm('dd', root, { title: "Demanda de dólares", sub: "de los europeos que compran bienes, servicios y activos del país local" });
    mline(B, mrod(dd, "Demanda de dólares"), q => M.eD(q));
    const ss = asm('ss', root, { title: "Oferta de dólares", sub: "de los residentes del país local que compran bienes, servicios y activos europeos" });
    mline(B, mrod(ss, "Oferta de dólares"), q => M.eS(q));
    const gp = asm('gap', root, { title: "Excedente o escasez", sub: "la diferencia entre la cantidad ofrecida y la demandada a este tipo de cambio" });
    const gap = rod(gp, { r: 0.07, pal: 'red', name: "Excedente o escasez de dólares" });
    const pd = dot(gp, { r: 0.13, pal: 'ink', name: "Cantidad demandada" }), ps = dot(gp, { r: 0.13, pal: 'ink', name: "Cantidad ofrecida" });
    pd.userData.home = ps.userData.home = null;
    const line = guide(gp, COLOR.red);
    const eq = asm('eq', root, { title: "Equilibrio", sub: "la cantidad demandada es igual a la cantidad ofrecida" });
    const ed = dot(eq, { r: 0.2, pal: 'blue', name: "Equilibrio" }); putAt(B, ed, M.E0.q, M.E0.e, 0.12);
    dropTo(eq, B)(M.E0.q, M.E0.e);
    let e = M.E0.e;
    labels.push(...B.tickLabels({ xName: "cantidad de dólares", yName: "euros por dólar", skipY: [0.8, 1.4] }),
      mark("<i>D</i><sub>$</sub>", () => B.P(M.Qd(0.12), 0.12).add(V(0.35, 0.1, 0)), 'vec'), mark("<i>S</i><sub>$</sub>", () => B.P(M.Qs(1.32), 1.32).add(V(0.35, 0, 0)), 'vec'),
      mark(`<i>e</i>* = ${M.E0.e.toFixed(2)}`, () => B.P(0, M.E0.e).add(V(-0.25, 0, 0)), 'tick'),
      mark(`<i>Q</i>* = ${M.E0.q}`, () => B.P(M.E0.q, 0).add(V(0, -0.5, 0))),
      live(() => Math.abs(e - M.E0.e) > 0.02 ? B.P(Math.max(M.Qd(e), M.Qs(e)), e).add(V(0.3, 0.32, 0.1)) : null,
        () => `${e > M.E0.e ? 'surplus' : 'shortage'} of ${Math.abs(M.Qs(e) - M.Qd(e)).toFixed(0)}`, 'board'));
    ups.push(s => {
      e = M.fxRate(M.uOf(s, 'fx'));
      const off = Math.abs(e - M.E0.e) > 0.004;
      putAt(B, pd, M.Qd(e), e, 0.1); putAt(B, ps, M.Qs(e), e, 0.1);
      pd.visible = ps.visible = line.visible = off;
      setRod(gap, B.P(M.Qd(e), e, 0.1), B.P(M.Qs(e), e, 0.1)); gap.visible = gap.visible && off;
      line.set(B.P(0, e, 0.03), B.P(400, e, 0.03));
    });
  }

  // ---------- 6.4 a shifter: the market for dollars (top) and its mirror, the market for euros (bottom) ----------
  {
    const B = board(root, ST.shift - 4.4, 0.9, [0, 500], [0, 1.4], [0.017, 3.1], [25, 0.1], [100, 0]);
    const C = board(root, ST.shift - 4.4, -5.6, [0, 350], [0, 2.4], [0.0243, 1.8], [25, 0.2], [100, 0]);
    const dm = asm('dmkt', root, { title: "El mercado de dólares", sub: "con precio en euros por dólar" });
    mline(B, mrod(dm, "Demanda de dólares, antes"), q => M.eD(q)); mline(B, mrod(dm, "Oferta de dólares, antes"), q => M.eS(q));
    const e1 = dot(dm, { r: 0.13, pal: 'dark', name: "Equilibrio anterior" }); putAt(B, e1, M.E0.q, M.E0.e, 0.1);
    const mv = asm('dmove', root, { title: "El desplazamiento", sub: "un cambio en la demanda o en la oferta de dólares" });
    const dNew = mrod(mv, "Demanda de dólares, después", 'red', 0.045), sNew = mrod(mv, "Oferta de dólares, después", 'red', 0.045);
    const e2 = dot(mv, { r: 0.18, pal: 'red', name: "Nuevo equilibrio" }); e2.userData.home = null;
    const drop2 = dropTo(mv, B);
    const ap = asm('apprec', root, { title: "El nuevo tipo de cambio", sub: "el precio del dólar en euros, antes y después" });
    const arr = arrow(ap, 'red', { r: 0.045, head: 0.3, headR: 0.13, name: "Cambio en el valor del dólar" });
    const em = asm('emkt', root, { title: "El mercado de euros", sub: "su reflejo: con precio en dólares por euro" });
    mline(C, mrod(em, "Demanda de euros, antes"), q => M.pD(q, 0)); mline(C, mrod(em, "Oferta de euros, antes"), q => M.pS(q, 0));
    const c1 = dot(em, { r: 0.13, pal: 'dark', name: "Equilibrio anterior" }); putAt(C, c1, M.EU.q0, M.EU.p0, 0.1);
    const dEu = mrod(em, "Demanda de euros, después", 'blue', 0.045), sEu = mrod(em, "Oferta de euros, después", 'blue', 0.045);
    const c2 = dot(em, { r: 0.18, pal: 'blue', name: "Nuevo equilibrio" }); c2.userData.home = null;
    const dropC = dropTo(em, C);
    const arrC = arrow(em, 'blue', { r: 0.045, head: 0.3, headR: 0.13, name: "Cambio en el valor del euro" });
    let st = { sD: 0, sS: 0, e: M.E0.e, eu: M.euroMkt(M.E0.e), qd: M.E0.q };
    const on = v => v > 0.02;
    labels.push(...B.tickLabels({ xName: "cantidad de dólares", yName: "euros por dólar" }), ...C.tickLabels({ xName: "cantidad de euros", yName: "dólares por euro" }),
      mark("<i>D</i><sub>$1</sub>", () => B.P(M.Qd(0.3), 0.3).add(V(-0.45, -0.1, 0)), "vec grey"), mark("<i>S</i><sub>$1</sub>", () => B.P(M.Qs(1.33), 1.33).add(V(-0.45, 0, 0)), "vec grey"),
      live(() => on(st.sD) ? B.P(M.Qd(0.3, st.sD), 0.3).add(V(0.45, 0.1, 0)) : null, () => "<i>D</i><sub>$2</sub>", "vec red"),
      live(() => on(st.sS) ? B.P(M.Qs(1.33, st.sS), 1.33).add(V(0.45, 0, 0)) : null, () => "<i>S</i><sub>$2</sub>", "vec red"),
      mark("<i>D</i><sub>€1</sub>", () => C.P(M.EU.q0 + M.EU.slope * (M.EU.p0 - 0.6), 0.6).add(V(-0.45, -0.1, 0)), "vec grey"), mark("<i>S</i><sub>€1</sub>", () => C.P(M.EU.q0 + M.EU.slope * (2.25 - M.EU.p0), 2.25).add(V(-0.45, 0, 0)), "vec grey"),
      live(() => on(st.eu.kD) ? C.P(M.EU.q0 + M.EU.slope * (M.EU.p0 - 0.6) + st.eu.kD, 0.6).add(V(0.45, 0.1, 0)) : null, () => "<i>D</i><sub>€2</sub>", "vec blue"),
      live(() => on(st.eu.kS) ? C.P(M.EU.q0 + M.EU.slope * (2.25 - M.EU.p0) + st.eu.kS, 2.25).add(V(0.45, 0, 0)) : null, () => "<i>S</i><sub>€2</sub>", "vec blue"),
      mark(`<i>e</i><sub>1</sub> ${M.E0.e.toFixed(2)}`, () => B.P(0, M.E0.e).add(V(-0.25, 0, 0)), 'tick'),
      live(() => Math.abs(st.e - M.E0.e) > 0.07 ? B.P(0, st.e).add(V(-0.25, 0, 0)) : null, () => `<i>e</i><sub>2</sub> ${st.e.toFixed(2)}`, 'tick'),
      mark(`<i>p</i><sub>1</sub> ${M.EU.p0.toFixed(2)}`, () => C.P(0, M.EU.p0).add(V(-0.25, 0, 0)), 'tick'),
      live(() => Math.abs(st.eu.p - M.EU.p0) > 0.12 ? C.P(0, st.eu.p).add(V(-0.25, 0, 0)) : null, () => `<i>p</i><sub>2</sub> ${st.eu.p.toFixed(2)}`, 'tick'),
      live(() => on(st.sD + st.sS) ? B.P(500, 1.4).add(V(0.4, -0.3, 0)) : null, () => st.e > M.E0.e ? "el dólar<br>se aprecia" : "el dólar<br>se deprecia", 'board'),
      live(() => on(st.sD + st.sS) ? C.P(350, 2.4).add(V(0.4, -0.3, 0)) : null, () => st.e > M.E0.e ? "el euro<br>se deprecia" : "el euro<br>se aprecia", 'board'));
    ups.push((s, look) => {
      const u = M.shiftU(M.uOf(s, 'shift')), w = NOW.supply = look.supply || 0;
      st.sD = u * (1 - w); st.sS = u * w;
      const eqm = M.fxEq(st.sD, st.sS); st.e = eqm.e; st.eu = M.euroMkt(st.e);
      dNew.visible = on(st.sD); if (dNew.visible) mline(B, dNew, q => M.eD(q, st.sD));
      sNew.visible = on(st.sS); if (sNew.visible) mline(B, sNew, q => M.eS(q, st.sS));
      putAt(B, e2, eqm.q, eqm.e, 0.12); drop2(eqm.q, eqm.e);
      setArrow(arr, B.P(0, M.E0.e, 0.15).add(V(-0.12, 0, 0)), V(0, (st.e - M.E0.e) * B.uy, 0), Math.abs(st.e - M.E0.e) > 0.02 ? 1 : 0);
      const q2 = M.EU.q0 + M.EU.slope * (M.EU.p0 - st.eu.p) + st.eu.kD;
      dEu.visible = on(st.eu.kD); if (dEu.visible) mline(C, dEu, q => M.pD(q, st.eu.kD));
      sEu.visible = on(st.eu.kS); if (sEu.visible) mline(C, sEu, q => M.pS(q, st.eu.kS));
      putAt(C, c2, q2, st.eu.p, 0.12); dropC(q2, st.eu.p);
      setArrow(arrC, C.P(0, M.EU.p0, 0.15).add(V(-0.12, 0, 0)), V(0, (st.eu.p - M.EU.p0) * C.uy, 0), Math.abs(st.eu.p - M.EU.p0) > 0.04 ? 1 : 0);
    });
  }

  // ---------- 6.5 the exchange rate, exports and imports, net exports, and aggregate demand ----------
  {
    const G = board(root, ST.nx - 6.6, 3.5, [0.6, 1.0], [0, 0.2], [9.5, 1], [0.05, 0], [0.1, 0]);
    const ga = asm('gauge', root, { title: "El tipo de cambio", sub: "euros por dólar, en movimiento" });
    const gd = dot(ga, { r: 0.2, pal: 'red', name: "Euros por dólar" }); gd.userData.home = null;
    const T = board(root, ST.nx - 6.6, -3.2, [0, 3], [-100, 350], [1.27, 0.0118], [0, 50], [0, 100]);
    const tr = asm('trade', root, { title: "Exportaciones e importaciones", sub: "miles de millones de dólares al año" });
    const bx = block(tr, 'dark', "Exportaciones"), bm = block(tr, 'dark', "Importaciones");
    const nb = asm('nxbar', root, { title: "Exportaciones netas", sub: "exportaciones − importaciones" });
    const bn = block(nb, 'red', "Exportaciones netas");
    const A = board(root, ST.nx - 1.6, -3.2, [3600, 4600], [86, 114], [0.0068, 0.2], [50, 2], [200, 4]);
    const as = asm('adas', root, { title: "Demanda y oferta agregadas", sub: "Nivel de precios y PIB real del país" });
    const lras = mrod(as, "Oferta agregada de largo plazo", 'dark'); setRod(lras, A.P(M.ADAS.yf, 86, 0.05), A.P(M.ADAS.yf, 114, 0.05));
    mline(A, mrod(as, "Oferta agregada de corto plazo"), M.pAS);
    mline(A, mrod(as, "Demanda agregada, antes", 'dark'), y => M.pAD(y, 0));
    const ad = asm('adshift', root, { title: "Demanda agregada ahora", sub: "desplazada por el cambio en las exportaciones netas × el multiplicador" });
    const adr = mrod(ad, "Demanda agregada, ahora", 'red', 0.045);
    const ae = dot(ad, { r: 0.17, pal: 'red', name: "Equilibrio" }); ae.userData.home = null;
    const adrop = dropTo(ad, A);
    let e = M.TRADE.e0, sh = 0;
    labels.push(...G.tickLabels({ xName: '', yName: '' }), mark("euros por dólar", () => G.P(0.8, 0).add(V(0, -0.65, 0))),
      live(() => G.P(e, 0.2).add(V(0, 0.5, 0)), () => `€${e.toFixed(2)}`, "vec red"),
      ...T.tickLabels({ xTicks: false, xName: '', yName: 'billions', skipY: [300] }),
      ...['exports', 'imports', "exportaciones netas"].map((n, i) => mark(n, () => T.P(i + 0.5, -100).add(V(0, -0.4, 0)))),
      live(() => T.P(2.5, Math.max(M.nxAt(e), 0)).add(V(0, 0.35, 0.5)), () => sg(M.nxAt(e)), "vec red"),
      ...A.tickLabels({ xName: "PIB real", yName: "nivel de precios", skipY: [114] }),
      mark("<i>LRAS</i>", () => A.P(M.ADAS.yf, 114).add(V(0, 0.3, 0)), "vec grey"), mark("<i>SRAS</i>", () => A.P(4320, M.pAS(4320)).add(V(0.4, 0, 0)), 'vec'),
      mark("<i>AD</i><sub>1</sub>", () => A.P(4250, 90).add(V(0.45, 0, 0)), "vec grey"),
      live(() => Math.abs(sh) > 20 ? A.P(3950 + sh, 102).add(V(0.45, 0, 0)) : null, () => "<i>AD</i><sub>2</sub>", "vec red"));
    ups.push(s => {
      e = M.nxRate(s); sh = M.MULT * M.nxAt(e);
      putAt(G, gd, e, 0.1, 0.12);
      const w = 0.62, put = (m, i, v) => { const a = T.P(i + 0.5 - w / 2, 0), b = T.P(i + 0.5 + w / 2, v); place(m, a.x, b.x, Math.min(a.y, b.y), Math.max(a.y, b.y), 0, 0.6); };
      put(bx, 0, M.exportsAt(e)); put(bm, 1, M.importsAt(e)); put(bn, 2, M.nxAt(e));
      adr.visible = true; mline(A, adr, y => M.pAD(y, sh));
      const q = M.adEq(sh); putAt(A, ae, q.y, q.p, 0.12); adrop(q.y, q.p);
    });
  }

  // ---------- 6.6 the chain: loanable funds → capital inflow → the dollar → net exports → aggregate demand ----------
  {
    const X = ST.chain;
    const L = board(root, X - 7.2, 0.8, [0, 1200], [0, 8], [0.0052, 0.5], [100, 1], [400, 2]);
    const F = board(root, X + 1.0, 0.8, [0, 500], [0, 1.4], [0.0124, 2.86], [25, 0.1], [100, 0.2]);
    const N = board(root, X - 7.2, -5.6, [0, 3], [-100, 300], [2.08, 0.01], [0, 50], [0, 100]);
    const A = board(root, X + 1.0, -5.6, [3600, 4800], [88, 116], [0.0052, 0.143], [50, 2], [400, 4]);
    // 1 loanable funds
    const lf = asm('lf', root, { title: "1 · Fondos prestables", sub: "el endeudamiento del gobierno aumenta la demanda de fondos" });
    mline(L, mrod(lf, "Demanda de fondos prestables, antes", 'dark'), q => M.rD(q, 0)); mline(L, mrod(lf, "Oferta de fondos prestables, antes", 'dark'), q => M.rS(q, 0));
    const dl = mrod(lf, "Demanda de fondos prestables, después", 'red', 0.045), sl = mrod(lf, "Oferta de fondos prestables, con la entrada de capital", 'blue', 0.045);
    const le = dot(lf, { r: 0.15, pal: 'red', name: "Equilibrio" }); le.userData.home = null;
    const ldrop = dropTo(lf, L);
    // 2 the capital inflow: coins from the rest of the world into Home's loanable funds
    const fl = asm('inflow', root, { title: "2 · Entra capital financiero", sub: "los ahorradores extranjeros compran dólares para comprar bonos del país local" });
    const pad = part(fl, box(1.6, 0.5, 1.2, 0.05), { pal: 'blue', tone: 'mid', name: "Resto del mundo", pos: [X + 9.6, 5.6, 0.3] });
    const coinGeo = zAxis(cyl(0.2, 0.06, 28)), coins = Array.from({ length: 9 }, () => { const c = part(fl, coinGeo, { pal: 'blue', tone: 'hi', name: "Capital financiero" }); c.userData.home = null; return c; });
    const from = V(X + 9.6, 6.0, 0.4), to = L.P(820, 6, 0.4), mid = V((from.x + to.x) / 2, 8.4, 2.6), tmp = V();
    // 2 the market for dollars
    const fx = asm('fxc', root, { title: "2 · El mercado de dólares", sub: "comprar bonos del país local significa comprar dólares" });
    mline(F, mrod(fx, "Demanda de dólares, antes", 'dark'), q => M.eD(q)); mline(F, mrod(fx, "Oferta de dólares"), q => M.eS(q));
    const df = mrod(fx, "Demanda de dólares, después", 'red', 0.045), fe = dot(fx, { r: 0.15, pal: 'red', name: "Equilibrio" }); fe.userData.home = null;
    const fdrop = dropTo(fx, F);
    // 3 net exports
    const nx = asm('nxc', root, { title: "3 · Exportaciones netas", sub: "un dólar más caro: las exportaciones caen, las importaciones suben" });
    const bx = block(nx, 'dark', "Exportaciones"), bm = block(nx, 'dark', "Importaciones"), bn = block(nx, 'red', "Exportaciones netas");
    // 4 aggregate demand
    const ad = asm('adc', root, { title: "4 · Demanda agregada", sub: "empujada a la derecha por el gasto, jalada hacia atrás por las exportaciones netas" });
    const lr = mrod(ad, "Oferta agregada de largo plazo", 'dark'); setRod(lr, A.P(M.ADAS.yf, 88, 0.05), A.P(M.ADAS.yf, 116, 0.05));
    mline(A, mrod(ad, "Oferta agregada de corto plazo"), M.pAS); mline(A, mrod(ad, "Demanda agregada, antes", 'dark'), y => M.pAD(y, 0));
    const push = mrod(ad, "Demanda agregada solo con el gasto", 'dark', 0.03), adr = mrod(ad, "Demanda agregada, ahora", 'red', 0.045);
    const ae = dot(ad, { r: 0.15, pal: 'red', name: "Equilibrio" }); ae.userData.home = null;
    let a = M.chainAt(0), v = M.chainVals(a);
    const on = x => x > 0.02;
    labels.push(...L.tickLabels({ xName: "cantidad de fondos prestables", yName: "tasa de interés real (%)", skipY: [8] }),
      ...F.tickLabels({ xName: "cantidad de dólares", yName: "euros por dólar", skipY: [1.4] }),
      ...N.tickLabels({ xTicks: false, xName: '', yName: 'billions', skipY: [300] }),
      ...A.tickLabels({ xName: "PIB real", yName: "nivel de precios", skipY: [116] }),
      mark("1 · fondos prestables", () => L.P(0, 8).add(V(0, 1.0, 0)), 'board'), mark("2 · el mercado de dólares", () => F.P(0, 1.4).add(V(0, 1.0, 0)), 'board'),
      mark("3 · exportaciones netas", () => N.P(0, 300).add(V(0, 1.0, 0)), 'board'), mark("4 · demanda agregada", () => A.P(3700, 116).add(V(0, 1.0, 0)), 'board'),
      mark("resto del mundo", () => V(X + 9.6, 5.0, 0.3)),
      mark("<i>D</i><sub>LF</sub>", () => L.P(M.LF.d0 - M.LF.ds * 2.2, 2.2).add(V(-0.45, -0.1, 0)), "vec grey"), mark("<i>S</i><sub>LF</sub>", () => L.P(M.LF.s0 + M.LF.ss * 0.8, 0.8).add(V(-0.45, 0, 0)), "vec grey"),
      live(() => on(a.borrow) ? L.P(M.LF.d0 + M.LF.borrow * a.borrow - M.LF.ds * 2.2, 2.2).add(V(0.5, 0.1, 0)) : null, () => "<i>D</i><sub>LF2</sub>", "vec red"),
      live(() => on(a.slf) ? L.P(M.LF.s0 + M.LF.inflow * a.slf + M.LF.ss * 7.4, 7.4).add(V(0.45, 0, 0)) : null, () => "<i>S</i><sub>LF2</sub>", "vec blue"),
      mark("<i>D</i><sub>$1</sub>", () => F.P(M.Qd(0.35), 0.35).add(V(-0.45, -0.1, 0)), "vec grey"), mark("<i>S</i><sub>$</sub>", () => F.P(M.Qs(1.32), 1.32).add(V(0.35, 0, 0)), 'vec'),
      live(() => on(a.fx) ? F.P(M.Qd(0.35, a.fx), 0.35).add(V(0.5, 0.1, 0)) : null, () => "<i>D</i><sub>$2</sub>", "vec red"),
      ...['exports', 'imports', "exportaciones netas"].map((n, i) => mark(n, () => N.P(i + 0.5, -100).add(V(0, -0.4, 0)))),
      live(() => N.P(2.5, Math.max(v.nx, 0)).add(V(0, 0.35, 0.5)), () => sg(v.nx), "vec red"),
      mark("<i>LRAS</i>", () => A.P(M.ADAS.yf, 116).add(V(0, 0.3, 0)), "vec grey"), mark("<i>SRAS</i>", () => A.P(4380, M.pAS(4380)).add(V(0.45, -0.1, 0)), 'vec'),
      mark("<i>AD</i><sub>1</sub>", () => A.P(4200, 92).add(V(0.45, 0, 0)), "vec grey"),
      live(() => on(a.ad) ? A.P(4700, 96).add(V(0.2, 0, 0)) : null, () => "solo el<br>gasto", 'board'),
      live(() => on(a.borrow) ? A.P(3700 + v.shift, 112).add(V(a.ad > 0.3 ? -0.45 : 0.45, 0, 0)) : null, () => "<i>AD</i><sub>2</sub>", "vec red"));
    ups.push(s => {
      a = M.chainAt(M.uOf(s, 'chain')); v = M.chainVals(a);
      dl.visible = on(a.borrow); if (dl.visible) mline(L, dl, q => M.rD(q, M.LF.borrow * a.borrow));
      sl.visible = on(a.slf); if (sl.visible) mline(L, sl, q => M.rS(q, M.LF.inflow * a.slf));
      putAt(L, le, v.q, v.r, 0.12); ldrop(v.q, v.r);
      // the coins: each rides the arc a little behind the one before
      const t0 = (a.u - 0.18) / 0.26;
      coins.forEach((c, k) => {
        const p = (t0 - k * 0.07) / 0.44;
        c.visible = p > 0 && p < 1;
        if (!c.visible) return;
        const w = M.smooth(0, 1, p);
        tmp.copy(from).multiplyScalar((1 - w) ** 2).addScaledVector(mid, 2 * w * (1 - w)).addScaledVector(to, w * w);
        c.position.copy(tmp); c.scale.setScalar(Math.min(1, p / 0.1, (1 - p) / 0.1));
      });
      df.visible = on(a.fx); if (df.visible) mline(F, df, q => M.eD(q, a.fx));
      const fq = M.fxEq(a.fx); putAt(F, fe, fq.q, fq.e, 0.12); fdrop(fq.q, fq.e);
      const w = 0.9, put = (m, i, val) => { const p = N.P(i + 0.5 - w / 2, 0), q = N.P(i + 0.5 + w / 2, val); place(m, p.x, q.x, Math.min(p.y, q.y), Math.max(p.y, q.y), 0, 0.6); };
      put(bx, 0, v.x); put(bm, 1, v.m); put(bn, 2, v.nx);
      push.visible = on(a.ad); if (push.visible) mline(A, push, y => M.pAD(y, M.PUSH));
      adr.visible = on(a.borrow); if (adr.visible) mline(A, adr, y => M.pAD(y, v.shift));
      const q = M.adEq(v.shift); putAt(A, ae, q.y, q.p, 0.12);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
