// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Every graph is graph
// paper from the kit; curves are rods (all straight lines here), equilibria are balls, amounts are paper blocks.
// Colour code: red is what the page is about, the thing that moves (the shifting curve and where the economy lands,
// the debt, the crowded-out investment, the faster growth); blue the second quantity it moves through (the interest
// rate, private investment, aggregate demand when capacity is the subject, a surplus). Ink and grey stand still.
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, putAt, liveCurve, V } from '../kit.js';
import { part, lines, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { chain: 0, gap: 30, phil: 58, expect: 86, qtm: 114, debt: 140, crowd: 168, growth: 198, rule70: 226, policy: 252 };
const EC = M.EC;

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const f1 = v => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(1);
const sp = s => `<span>${s}</span>`;      // an axis name set upright
// graph paper with its lower-left corner (of the data range) at world (ox, oy), with axes drawn along that corner
function board(parent, ox, oy, x, y, unit, grid, ticks = grid) {
  const B = graphBoard(parent, { at: [ox - x[0] * unit[0], oy - y[0] * unit[1], 0], x, y, unit, grid, ticks, axes: false });
  const a = B.P(x[0], y[0], 0.004), bx = B.P(x[1], y[0], 0.004), by = B.P(x[0], y[1], 0.004);
  lines(B.group, [a.x, a.y, a.z, bx.x, bx.y, bx.z, a.x, a.y, a.z, by.x, by.y, by.z], COLOR.ink);
  // axis names: the x name centred under the axis, the y name above the top of the y-axis (long names don't fit at the ends)
  const tl = B.tickLabels;
  B.tickLabels = ({ xName = '', yName = '', ...o } = {}) => [...tl(o).filter(l => l.cls === 'tick'),
    ...(xName ? [mark(xName, () => B.P((x[0] + x[1]) / 2, y[0]).add(V(0, -0.8, 0)), 'axis')] : []),
    ...(yName ? [mark(yName, () => B.P(x[0], y[1]).add(V(0, 0.42, 0)), 'axis')] : [])];
  return B;
}
// the part of the straight line y = fn(x) that lies on the board: [x at one end, x at the other]
function clip(B, fn) {
  const ya = fn(B.x0), s = (fn(B.x1) - ya) / (B.x1 - B.x0);
  let lo = B.x0, hi = B.x1;
  if (Math.abs(s) > 1e-9) { const p = B.x0 + (B.y0 - ya) / s, q = B.x0 + (B.y1 - ya) / s; lo = Math.max(lo, Math.min(p, q)); hi = Math.min(hi, Math.max(p, q)); }
  return [lo, hi];
}
function setLine(B, m, fn, lift = 0.05) { const [lo, hi] = clip(B, fn); setRod(m, B.P(lo, fn(lo), lift), B.P(hi, fn(hi), lift)); }
const vline = (B, m, x, lift = 0.05) => setRod(m, B.P(x, B.y0, lift), B.P(x, B.y1, lift));
// a label at the lower-right end of a line (AD, a demand curve) or its upper-right end (SRAS, a supply curve)
const endAt = (B, fn, dx = 0.3, dy = 0) => { const x = clip(B, fn)[1]; return B.P(x, fn(x)).add(V(dx, dy, 0)); };
// a thin dashed line between two world points, moved with .set(a, b)
function guide(parent, color = COLOR.mid) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.12, gapSize: 0.08 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (a, b) => { pos.set([a.x, a.y, a.z, b.x, b.y, b.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); return l; };
  return l;
}
// a block moved and sized every frame
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.visible = Math.abs(x1 - x0) > 2e-3 && Math.abs(y1 - y0) > 2e-3; m.scale.set(Math.max(Math.abs(x1 - x0), 1e-3), Math.max(Math.abs(y1 - y0), 1e-3), z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a band lying on a board's x-axis between two x values (an output gap, an amount crowded out)
function axisBand(B, m, xa, xb, h = 0.16) { const a = B.P(Math.min(xa, xb), B.y0), b = B.P(Math.max(xa, xb), B.y0); place(m, a.x, b.x, a.y + 0.02, a.y + 0.02 + h, 0.01, 0.2); }

// an AD–AS graph: LRAS, SRAS and AD as rods, the short-run equilibrium as a red ball, AD's starting place as a ghost.
// keys: [the AD assembly, the supply assembly]
function adas(root, asm, labels, ox, oy, { keys, titles, X = [880, 1120], Y = [90, 112], unit = [0.025, 0.225], adPal = 'red', asPal = 'ink', ghostAD, ghostAS, ghostLR, ticks = [40, 4] }) {
  const B = board(root, ox, oy, X, Y, unit, [20, 2], ticks);
  const gd = asm(keys[0], root, titles[0]), gs = asm(keys[1], root, titles[1]);
  const lr = rod(gs, { r: 0.04, pal: asPal === 'ink' ? 'dark' : asPal, name: "LRAS" }), sr = rod(gs, { r: 0.045, pal: asPal, name: "SRAS" });
  const ad = rod(gd, { r: 0.05, pal: adPal, name: "AD" });
  const pt = dot(gd, { r: 0.17, pal: 'red', name: "Equilibrio de corto plazo" }); pt.userData.home = null;
  const gh = rod(gd, { r: 0.025, pal: 'dark', tone: 'lo', name: "AD antes" });
  const gsr = ghostAS !== undefined ? rod(gs, { r: 0.025, pal: 'dark', tone: 'lo', name: "SRAS antes" }) : null;
  const glr = ghostLR !== undefined ? rod(gs, { r: 0.022, pal: 'dark', tone: 'lo', name: "LRAS antes" }) : null;
  if (ghostAD !== undefined) setLine(B, gh, y => M.adP(y, ghostAD), 0.03); else gh.visible = false;
  if (gsr) setLine(B, gsr, y => M.asP(y, ghostAS), 0.03);
  if (glr) vline(B, glr, ghostLR, 0.03);
  const g1 = guide(gd), g2 = guide(gd);
  const st = { s: 0, e: 0, yf: EC.yf, q: M.eq(0, 0) };
  const set = (s, e = 0, yf = EC.yf) => {
    Object.assign(st, { s, e, yf, q: M.eq(s, e) });
    setLine(B, ad, y => M.adP(y, s)); setLine(B, sr, y => M.asP(y, e)); vline(B, lr, yf);
    putAt(B, pt, st.q.y, st.q.p, 0.12);
    g1.set(B.P(st.q.y, B.y0, 0.03), B.P(st.q.y, st.q.p, 0.03)); g2.set(B.P(B.x0, st.q.p, 0.03), B.P(st.q.y, st.q.p, 0.03));
    return st.q;
  };
  labels.push(...B.tickLabels({ xName: sp("PIB real (miles de millones de $)"), yName: sp("nivel de precios"), skipX: [X[1]], skipY: [Y[1]] }),
    live(() => endAt(B, y => M.adP(y, st.s), 0.4, 0.3), () => 'AD', adPal === 'red' ? "vec red" : "vec blue"),
    live(() => endAt(B, y => M.asP(y, st.e), 0.15, 0.2), () => 'SRAS', asPal === 'red' ? "vec red" : 'mark'),
    live(() => B.P(st.yf, B.y1).add(V(0, 0.3, 0)), () => 'LRAS', asPal === 'red' ? "vec red" : 'mark'));
  return { B, set, st, gd, gs };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 5.1: expansionary monetary policy, left to right: money market → investment → AD–AS ----------
  {
    const oy = 1.4, IY = [0, 9], IU = 0.55;
    const MM = board(root, ST.chain - 6.2, oy, [120, 320], IY, [0.025, IU], [20, 1], [100, 2]);
    const IV = board(root, ST.chain + 0.9, oy, [60, 160], IY, [0.05, IU], [10, 1], [50, 2]);
    const ms = asm('ms', root, { title: "La oferta monetaria", sub: "el banco central compra bonos: suben las reservas y el dinero" });
    const md = asm('md', root, { title: "Demanda de dinero", sub: "la gente mantiene menos dinero cuando la tasa de interés es alta" });
    const msR = rod(ms, { r: 0.05, pal: 'red', name: "Oferta monetaria" }), msG = rod(ms, { r: 0.025, pal: 'dark', tone: 'lo', name: "Oferta monetaria antes" });
    vline(MM, msG, M.CH.m0, 0.03);
    setLine(MM, rod(md, { r: 0.045, pal: 'ink', name: "Demanda de dinero" }), M.iOf);
    const mp = dot(ms, { r: 0.17, pal: 'red', name: "Equilibrio del mercado de dinero" }); mp.userData.home = null;
    const inv = asm('inv', root, { title: "Demanda de inversión", sub: "las empresas piden prestado para construir cuando baja la tasa de interés" });
    setLine(IV, rod(inv, { r: 0.045, pal: 'ink', name: "Demanda de inversión" }), I => M.CH.i0 - (I - M.CH.inv0) / M.CH.invK);
    const ip = dot(inv, { r: 0.17, pal: 'blue', name: "Inversión a esta tasa" }); ip.userData.home = null;
    const dI = block(inv, 'blue', "Más inversión", { opacity: 0.7 });
    const rate = asm('rate', root, { title: "La tasa de interés", sub: "lo que lleva la política del mercado de dinero al gasto" });
    const rl = guide(rate, COLOR.blue), rl2 = guide(rate, COLOR.blue);
    const A = adas(root, asm, labels, ST.chain - 3.0, -6.6, { keys: ['ad', 'as1'], titles: [{ title: "Demanda agregada", sub: "más gasto en inversión, multiplicado" }, { title: "Oferta agregada", sub: "corto plazo y largo plazo" }], unit: [0.025, 0.225], ticks: [100, 4], ghostAD: -M.GAP.s });
    const gapB = block(A.gs, 'red', "Brecha recesiva", { opacity: 0.55 });
    let c = M.chainAt(0);
    labels.push(...MM.tickLabels({ xName: sp("dinero (miles de millones de $)"), yName: sp("tasa de interés nominal (%)"), skipX: [320], skipY: [8] }),
      ...IV.tickLabels({ xName: sp("inversión (miles de millones de $)"), yName: '', skipX: [160], skipY: [8] }),
      mark("mercado de dinero", () => MM.P(220, 9).add(V(0, 1.2, 0)), 'board'), mark("demanda de inversión", () => IV.P(110, 9).add(V(0, 1.2, 0)), 'board'),
      mark("demanda y oferta agregadas", () => A.B.P(1000, 112).add(V(0, 1.2, 0)), 'board'),
      live(() => MM.P(c.m, 9).add(V(0.15, 0.3, 0)), () => "<i>MS</i>", "vec red"), mark("<i>MD</i>", () => MM.P(300, M.iOf(300)).add(V(0.2, 0.25, 0))),
      mark("Demanda de <i>I</i>", () => IV.P(150, M.CH.i0 - 50 / M.CH.invK).add(V(0.5, 0.25, 0))),
      live(() => MM.P(320, c.i).add(V(0.35, 0.22, 0)), () => `${c.i.toFixed(1)}%`, "vec blue"),
      live(() => c.inv - M.CH.inv0 > 1 ? IV.P((c.inv + M.CH.inv0) / 2, 0).add(V(0, 0.45, 0)) : null, () => `+${n0(c.inv - M.CH.inv0)}`, "vec blue"),
      live(() => A.st.q.y < EC.yf - 4 ? A.B.P((A.st.q.y + EC.yf) / 2, 90).add(V(0, 0.7, 0)) : null, () => 'gap', "vec red"));
    ups.push(s => {
      c = M.chainAt(M.uOf(s, 'chain'));
      vline(MM, msR, c.m); putAt(MM, mp, c.m, c.i, 0.12);
      putAt(IV, ip, c.inv, c.ib, 0.12);
      rl.set(MM.P(c.m, c.i, 0.04), IV.P(IV.x0, c.i, 0.04)); rl2.set(IV.P(IV.x0, c.i, 0.04), IV.P(Math.min(M.invOf(c.i), IV.x1), c.i, 0.04));
      axisBand(IV, dI, M.CH.inv0, c.inv);
      A.set(c.s, 0);
      axisBand(A.B, gapB, A.st.q.y, EC.yf);
    });
  }

  // ---------- 5.1 closing a gap: expansionary policy on the left, contractionary on the right ----------
  {
    const T = { ad: { title: "Demanda agregada", sub: "desplazada por la política fiscal o monetaria" }, as: { title: "Oferta agregada", sub: "SRAS y LRAS, sin desplazarse" } };
    const L = adas(root, asm, labels, ST.gap - 7.4, -2.4, { keys: ['gapL', 'gapLS'], titles: [{ ...T.ad, title: "Política expansiva", sub: "G sube, los impuestos bajan o el banco central compra bonos: AD a la derecha" }, T.as], unit: [0.025, 0.21], Y: [88, 112], ticks: [100, 4], ghostAD: -M.GAP.s });
    const R = adas(root, asm, labels, ST.gap + 1.4, -2.4, { keys: ['gapR', 'gapRS'], titles: [{ ...T.ad, title: "Política contractiva", sub: "G baja, los impuestos suben o el banco central vende bonos: AD a la izquierda" }, T.as], unit: [0.025, 0.21], Y: [88, 112], ticks: [100, 4], ghostAD: M.GAP.s });
    const bl = block(L.gs, 'red', "Brecha recesiva", { opacity: 0.55 }), br = block(R.gs, 'red', "Brecha inflacionaria", { opacity: 0.55 });
    labels.push(mark("una brecha recesiva", () => L.B.P(1000, 112).add(V(0, 1.2, 0)), 'board'), mark("una brecha inflacionaria", () => R.B.P(1000, 112).add(V(0, 1.2, 0)), 'board'),
      live(() => L.st.q.y < EC.yf - 4 ? L.B.P((L.st.q.y + EC.yf) / 2, 88).add(V(0, 0.7, 0)) : null, () => 'gap', "vec red"),
      live(() => R.st.q.y > EC.yf + 4 ? R.B.P((R.st.q.y + EC.yf) / 2, 88).add(V(0, 0.7, 0)) : null, () => 'gap', "vec red"));
    ups.push(s => {
      const g = M.gapAt(M.uOf(s, 'gap'));
      L.set(g.left.s); R.set(g.right.s);
      axisBand(L.B, bl, L.st.q.y, EC.yf); axisBand(R.B, br, R.st.q.y, EC.yf);
    });
  }

  // ---------- 5.2 AD–AS beside the Phillips curve: one economy, two pictures ----------
  function pair(x0, k, at, withShift) {
    const A = adas(root, asm, labels, x0 - 7.6, -2.4, { keys: [`${k}AD`, `${k}AS`], titles: [{ title: "Demanda agregada", sub: "oscilando a la derecha y a la izquierda" }, { title: "Oferta agregada", sub: withShift ? "SRAS se desplaza hacia arriba cuando suben los precios esperados" : "SRAS y LRAS" }], X: [900, 1100], Y: [94, 110], unit: [0.03, 0.3], ticks: [50, 4], ghostAS: withShift ? 0 : undefined });
    const P = board(root, x0 + 1.2, -2.4, [0, 10], [0, 8], [0.6, 0.6], [1, 1], [1, 2]);
    const sc = asm(`${k}SRPC`, root, { title: "La curva de Phillips de corto plazo", sub: withShift ? "se desplaza hacia arriba y hacia abajo con la inflación esperada" : "la disyuntiva, para una inflación esperada dada" });
    const lc = asm(`${k}LRPC`, root, { title: "La curva de Phillips de largo plazo", sub: "vertical en la tasa natural de desempleo" });
    const curve = rod(sc, { r: 0.05, pal: 'red', name: "SRPC" });
    const ghost = withShift ? rod(sc, { r: 0.025, pal: 'dark', tone: 'lo', name: "SRPC antes" }) : null;
    if (ghost) setLine(P, ghost, u => M.srpc(u, EC.pe), 0.03);
    vline(P, rod(lc, { r: 0.045, pal: 'ink', name: "LRPC" }), EC.un);
    const pp = dot(sc, { r: 0.17, pal: 'red', name: "La economía" }); pp.userData.home = null;
    const gu = guide(sc), gp = guide(sc);
    let p = at(0);
    labels.push(...P.tickLabels({ xName: sp("tasa de desempleo (%)"), yName: sp("tasa de inflación (%)"), skipX: [10], skipY: [8] }),
      mark("demanda y oferta agregadas", () => A.B.P(1000, 110).add(V(0, 1.2, 0)), 'board'), mark("Curva de Phillips", () => P.P(5, 8).add(V(0, 1.2, 0)), 'board'),
      mark('LRPC', () => P.P(EC.un, 8).add(V(0, 0.3, 0))), mark("<i>u</i><sub>n</sub>", () => P.P(EC.un, 0).add(V(0.25, 0.4, 0)), 'mark'),
      live(() => P.P(EC.un + p.pe - 1, 1).add(V(0.75, 0.3, 0)), () => withShift && p.pe > EC.pe + 0.05 ? "SRPC<sub>2</sub>" : 'SRPC', "vec red"));
    if (withShift) labels.push(mark("SRPC<sub>1</sub>", () => P.P(0.6, M.srpc(0.6, EC.pe)).add(V(0.95, 0.15, 0)), 'mark'),
      ...Object.entries(M.PTS).map(([n, q]) => mark(n, () => P.P(q.u, q.pi).add(V(-0.3, 0.32, 0)), 'mark')),
      ...Object.entries(M.PTS).map(([n, q]) => mark(n, () => A.B.P(q.y, q.p).add(V(-0.3, 0.32, 0)), 'mark')));
    ups.push(s => {
      p = at(M.uOf(s, k));
      A.set(p.s, p.e);
      setLine(P, curve, u => M.srpc(u, p.pe));
      putAt(P, pp, p.u, p.pi, 0.12);
      gu.set(P.P(p.u, 0, 0.03), P.P(p.u, p.pi, 0.03)); gp.set(P.P(0, p.pi, 0.03), P.P(p.u, p.pi, 0.03));
    });
  }
  pair(ST.phil, 'phil', M.philAt, false);
  pair(ST.expect, 'expect', M.expectAt, true);

  // ---------- 5.3 the quantity theory: two slabs of equal area, M × V and P × Q ----------
  {
    const x0 = ST.qtm - 7.4, y0 = -2.6, SM = 0.008, SV = 0.5, SQ = 0.0025, SP = 1.6, D = 0.45;
    part(root, new THREE.BoxGeometry(14.6, 0.12, 2.2), { pal: 'base', tone: 'faint', pos: [ST.qtm - 0.4, y0 - 0.06, 0], name: "Base" });
    const mv = asm('mv', root, { title: "M × V", sub: "dinero por velocidad: gasto total" });
    const pq = asm('pq', root, { title: "P × Q", sub: "nivel de precios por producto real: PIB nominal" });
    const sM = block(mv, 'blue', "M × V"), sMg = block(mv, 'dark', "M × V antes", { opacity: 0.25 });
    const sP = block(pq, 'red', "P × Q"), sPg = block(pq, 'dark', "P × Q antes", { opacity: 0.25 });
    const xq = ST.qtm - 0.4;
    place(sMg, x0, x0 + M.QT.m0 * SM, y0, y0 + M.QT.v * SV, -D - 0.02, -D + 0.02);
    place(sPg, xq, xq + M.QT.q0 * SQ, y0, y0 + M.QT.p0 * SP, -D - 0.02, -D + 0.02);
    // the growth rates: %ΔM + %ΔV = %ΔP + %ΔY
    const rt = asm('rates', root, { title: "En tasas de crecimiento", sub: "%ΔM + %ΔV ≈ %ΔP + %ΔY" });
    const RX = ST.qtm + 6.2, RH = 0.42, keys = [['m', 'blue', "%Δ<i>M</i>"], ['v', 'blue', "%Δ<i>V</i>"], ['p', 'red', "%Δ<i>P</i>"], ['y', 'dark', "%Δ<i>Y</i>"]];
    keys.forEach(([k, pal, name], i) => { const x = RX + i * 0.75 + (i > 1 ? 0.5 : 0), h = Math.max(M.RATES[k], 0.04) * RH; place(block(rt, pal, name), x, x + 0.5, y0, y0 + h, -0.25, 0.25); labels.push(mark(name, () => V(x + 0.25, y0 - 0.35, 0.3)), mark(`${M.RATES[k]}`, () => V(x + 0.25, y0 + h + 0.3, 0.3), 'tick')); });
    labels.push(mark('=', () => V(RX + 1.5, y0 + 1.2, 0), 'board'), mark('+', () => V(RX + 0.62, y0 + 1.6, 0), 'board'), mark('+', () => V(RX + 2.62, y0 + 1.6, 0), 'board'));
    let q = M.qtmAt(0);
    labels.push(mark('=', () => V(x0 + 4.0 + (xq - x0 - 4.0) / 2, y0 + 1.1, 0), 'board'),
      live(() => V(x0 + q.m * SM / 2, y0 - 0.4, D), () => `<i>M</i> = $${n0(q.m)} mil millones`, "vec blue"),
      live(() => V(x0 - 0.7, y0 + M.QT.v * SV / 2, D), () => `<i>V</i> = ${q.v}`, "vec blue"),
      live(() => V(xq + q.q * SQ / 2, y0 - 0.4, D), () => `<i>Q</i> = $${n0(q.q)} mil millones`, "vec red"),
      live(() => V(xq + q.q * SQ + 0.9, y0 + q.p * SP / 2, D), () => `<i>P</i> = ${q.p.toFixed(2)}`, "vec red"),
      live(() => V(xq + 1.3, y0 + q.p * SP + 0.5, 0), () => `<i>P</i> × <i>Q</i> = $${n0(q.p * q.q)} mil millones` + (q.sr ? "<br>corto plazo: producto por encima del potencial" : q.m > M.QT.m0 * 1.98 ? "<br>largo plazo: solo se duplicaron los precios" : ''), 'board'),
      live(() => V(x0 + q.m * SM / 2, y0 + M.QT.v * SV + 0.45, 0), () => `<i>M</i> × <i>V</i> = $${n0(q.m * q.v)} mil millones`, 'board'));
    ups.push(s => {
      q = M.qtmAt(M.uOf(s, 'qtm'));
      place(sM, x0, x0 + q.m * SM, y0, y0 + q.v * SV, -D, D);
      place(sP, xq, xq + q.q * SQ, y0, y0 + q.p * SP, -D, D);
    });
  }

  // ---------- 5.4 the deficit each year (a flow) pours into the debt (a stock) ----------
  {
    const B = board(root, ST.debt - 7.2, -2.0, [0, 8.8], [-40, 100], [0.6, 0.035], [1, 20], [1, 20]);
    const fl = asm('flow', root, { title: "El saldo presupuestario, año por año", sub: "un déficit (rojo) o un superávit (azul): un flujo por año" });
    const bars = M.DEBT.def.map((d, i) => block(fl, d > 0 ? 'red' : 'blue', d > 0 ? `Déficit, año ${i + 1}` : `Superávit, año ${i + 1}`));
    const TK = { x: ST.debt + 2.6, w: 2.0, y: -2.4, k: 0.005, h: 5.6 };
    const sk = asm('stock', root, { title: "La deuda nacional", sub: "la suma de todos los déficits pasados, menos los superávits: un saldo" });
    place(block(sk, 'paper', "Tanque de deuda", { opacity: 0.18, tone: 'lo' }), TK.x, TK.x + TK.w, TK.y, TK.y + TK.h, -1, 1);
    const fill = block(sk, 'red', "Deuda"), base = block(sk, 'dark', "Deuda al inicio");
    place(base, TK.x + 0.05, TK.x + TK.w - 0.05, TK.y, TK.y + M.DEBT.d0 * TK.k, -0.9, 0.9);
    const yr = asm('year', root, { title: "Endeudamiento de este año", sub: "se suma a la deuda; un superávit paga una parte" });
    const fly = block(yr, 'red', "Déficit de este año"), flyS = block(yr, 'blue', "Superávit de este año");
    let a = M.debtAt(0);
    labels.push(...B.tickLabels({ xName: sp('year'), yName: sp("déficit (miles de millones de $)"), skipX: [0], skipY: [100] }),
      mark("flujo: el déficit de cada año", () => B.P(4.4, 100).add(V(0, 1.2, 0)), 'board'), mark("acervo: la deuda", () => V(TK.x + TK.w / 2, TK.y + TK.h + 0.75, 0), 'board'),
      ...[0, 500, 1000].map(v => mark(`$${n0(v)} mil millones`, () => V(TK.x + TK.w + 0.9, TK.y + v * TK.k, 1), 'tick')),
      live(() => V(TK.x - 1.0, TK.y + a.debt * TK.k, 1), () => `$${n0(a.debt)} mil millones`, "vec red"),
      live(() => a.k < M.DEBT.def.length ? B.P(a.k + 1, Math.max(M.DEBT.def[a.k], 0)).add(V(0, 0.4, 0)) : null, () => { const d = M.DEBT.def[a.k]; return d > 0 ? `+${d}` : `−${-d}`; }, "vec red"));
    ups.push(s => {
      const u = M.uOf(s, 'debt'); a = M.debtAt(u);
      const fade = 1 - a.rew;
      M.DEBT.def.forEach((d, i) => {
        const on = i < a.k || (i === a.k && a.v > 0.05);
        const p0 = B.P(i + 0.7, 0), p1 = B.P(i + 1.3, d * (i === a.k ? smoothIn(a.v) : 1));
        place(bars[i], p0.x, p1.x, Math.min(p0.y, p1.y), Math.max(p0.y, p1.y), -0.25 * fade, 0.25 * fade + 0.001);
        bars[i].visible = bars[i].visible && on && fade > 0.02;
      });
      place(fill, TK.x + 0.05, TK.x + TK.w - 0.05, TK.y, TK.y + a.debt * TK.k, -0.85, 0.85);
      // the year's block flies from its bar into the top of the tank (a surplus, out of the tank to its bar)
      const d = a.k < M.DEBT.def.length ? M.DEBT.def[a.k] : 0, h = Math.abs(d) * TK.k;
      const from = B.P(a.k + 1, d / 2), to = V(TK.x + TK.w / 2, TK.y + (M.DEBT.after[a.k] ?? 0) * TK.k + h / 2, 0);
      const f = d > 0 ? a.fly : 1 - a.fly, m = d > 0 ? fly : flyS, o = d > 0 ? flyS : fly;
      o.visible = false;
      const x = from.x + (to.x - from.x) * f, y = from.y + (to.y - from.y) * f + 2.2 * Math.sin(Math.PI * f);
      place(m, x - 0.4, x + 0.4, y - h / 2, y + h / 2, -0.3, 0.3);
      m.visible = m.visible && d !== 0 && a.fly > 0.01 && a.fly < 0.99;
    });
  }

  // ---------- 5.5 crowding out: loanable funds → private investment → growth over the years ----------
  {
    const oy = 1.4, RY = [0, 8], RU = 0.6;
    const LB = board(root, ST.crowd - 6.2, oy, [100, 300], RY, [0.025, RU], [20, 1], [100, 2]);
    const IB = board(root, ST.crowd + 0.9, oy, [100, 300], RY, [0.025, RU], [20, 1], [100, 2]);
    const GB = board(root, ST.crowd - 2.6, -6.6, [0, 20], [1000, 1900], [0.25, 0.0053], [2, 100], [5, 300]);
    const lf = asm('lf', root, { title: "El mercado de fondos prestables", sub: "el gobierno pide prestado para pagar su déficit: sube la demanda" });
    const lfS = asm('lfS', root, { title: "La oferta de fondos prestables", sub: "ahorro: se presta más a una tasa real más alta" });
    setLine(LB, rod(lfS, { r: 0.045, pal: 'ink', name: "Oferta de fondos prestables" }), q => M.LF.s * q);
    const dG = rod(lf, { r: 0.025, pal: 'dark', tone: 'lo', name: "Solo la demanda privada" });
    setLine(LB, dG, q => M.LF.a - M.LF.d * q, 0.03);
    const dR = rod(lf, { r: 0.05, pal: 'red', name: "Demanda con endeudamiento del gobierno" });
    const lp = dot(lf, { r: 0.17, pal: 'red', name: "Equilibrio" }); lp.userData.home = null;
    const pi = asm('pinv', root, { title: "Inversión privada", sub: "lo que las empresas aún piden prestado a la tasa real más alta" });
    setLine(IB, rod(pi, { r: 0.045, pal: 'ink', name: "Demanda de inversión privada" }), q => M.LF.a - M.LF.d * q);
    const ipt = dot(pi, { r: 0.17, pal: 'blue', name: "Inversión privada" }); ipt.userData.home = null;
    const cr = block(pi, 'red', "Inversión desplazada", { opacity: 0.7 });
    const rr = asm('rrate', root, { title: "La tasa de interés real", sub: "se fija en el mercado de fondos prestables y la enfrenta todo prestatario" });
    const rl = guide(rr, COLOR.blue);
    const gp = asm('paths', root, { title: "Producto potencial a lo largo de los años", sub: "menos inversión privada, menos capital, crecimiento más lento" });
    const base = liveCurve(GB, gp, { pal: 'dark', r: 0.03, name: "Sin el déficit" }); base.set(t => M.pathY(0, t), 0, 20);
    const slow = liveCurve(GB, gp, { pal: 'red', r: 0.045, name: "Con efecto desplazamiento" });
    let c = M.crowdAt(0);
    labels.push(...LB.tickLabels({ xName: sp("fondos prestables (miles de millones de $)"), yName: sp("tasa de interés real (%)"), skipX: [300], skipY: [8] }),
      ...IB.tickLabels({ xName: sp("inversión privada (miles de millones de $)"), yName: '', skipX: [300], skipY: [8] }),
      ...GB.tickLabels({ xName: sp('years'), yName: sp("PIB real potencial (miles de millones de $)"), skipX: [20], skipY: [1900] }),
      mark("fondos prestables", () => LB.P(200, 8).add(V(0, 1.2, 0)), 'board'), mark("inversión privada", () => IB.P(200, 8).add(V(0, 1.2, 0)), 'board'), mark("crecimiento a largo plazo", () => GB.P(10, 1900).add(V(0, 1.2, 0)), 'board'),
      mark("<i>S</i><sub>LF</sub>", () => LB.P(300, M.LF.s * 300).add(V(0.35, 0.1, 0))),
      live(() => endAt(LB, q => M.LF.a - M.LF.d * (q - c.b), 1.4, 0.35), () => c.b > 1 ? "<i>D</i><sub>LF</sub> + endeudamiento" : "<i>D</i><sub>LF</sub>", "vec red"),
      live(() => LB.P(300, c.r).add(V(0.35, 0.22, 0)), () => `${c.r.toFixed(1)}%`, "vec blue"),
      live(() => c.inv < M.LF.s0q - 1 ? IB.P((c.inv + M.LF.s0q) / 2, 0).add(V(0, 0.45, 0)) : null, () => `−${n0(M.LF.s0q - c.inv)}`, "vec red"),
      live(() => GB.P(20, M.pathY(c.b, 20)).add(V(1.1, -0.15, 0)), () => `${M.growthOf(c.b).toFixed(1)}% al año`, "vec red"),
      mark(`${M.LF.g0.toFixed(1)}% al año`, () => GB.P(20, M.pathY(0, 20)).add(V(1.1, 0.2, 0))));
    ups.push(s => {
      c = M.crowdAt(M.uOf(s, 'crowd'));
      setLine(LB, dR, q => M.LF.a - M.LF.d * (q - c.b));
      putAt(LB, lp, c.q, c.r, 0.12); putAt(IB, ipt, c.inv, c.r, 0.12);
      rl.set(LB.P(c.q, c.r, 0.04), IB.P(c.inv, c.r, 0.04));
      axisBand(IB, cr, c.inv, M.LF.s0q);
      slow.set(t => M.pathY(c.b, t), 0, 20);
    });
  }

  // ---------- 5.6 growth: the PPC moves out, and LRAS with it ----------
  {
    const oy = -2.4;
    const PB = board(root, ST.growth - 7.2, oy, [0, 11], [0, 8.4], [0.44, 0.58], [1, 1], [20, 20]);
    const pc = asm('ppc', root, { title: "La curva de posibilidades de producción", sub: "más recursos y mejor tecnología la desplazan hacia afuera" });
    const ppc = (k, x) => { const a = M.GR.a * k, b = M.GR.b * k; return x >= a ? 0 : b * Math.sqrt(1 - (x / a) ** 2); };
    const ghost = liveCurve(PB, pc, { pal: 'dark', r: 0.025, name: "PPC antes" }); ghost.set(x => ppc(1, x), 0, M.GR.a);
    const cur = liveCurve(PB, pc, { pal: 'red', r: 0.05, name: "PPC" });
    const pp = dot(pc, { r: 0.17, pal: 'red', name: "La economía, produciendo a plena capacidad" }); pp.userData.home = null;
    const src = asm('sources', root, { title: "Fuentes de crecimiento", sub: M.GR.steps.join(', ') });
    const SX = ST.growth - 1.2, SY = oy - 2.1, sb = M.GR.steps.map(n => block(src, 'red', n));
    lines(src, [SX, SY + 0.4, 0, SX, SY - 3 * 0.65 + 0.2, 0], COLOR.ink);
    const LB = board(root, ST.growth + 0.9, oy, [800, 1400], [0, 10], [0.0085, 0.49], [50, 1], [200, 20]);
    const lr = asm('lras', root, { title: "Oferta agregada de largo plazo", sub: "producto potencial: se mueve a la derecha cuando crece la capacidad" });
    const lG = rod(lr, { r: 0.025, pal: 'dark', tone: 'lo', name: "LRAS antes" }); vline(LB, lG, EC.yf, 0.03);
    const lR = rod(lr, { r: 0.05, pal: 'red', name: "LRAS" });
    let g = M.growthAt(0);
    labels.push(...PB.tickLabels({ xName: sp("bienes de consumo"), yName: sp("bienes de capital"), xTicks: false }).filter(l => l.cls === 'axis'),
      ...LB.tickLabels({ xName: sp("PIB real (miles de millones de $)"), yName: sp("nivel de precios"), skipX: [1400] }),
      mark("posibilidades de producción", () => PB.P(5.5, 8.4).add(V(0, 1.2, 0)), 'board'), mark("oferta agregada de largo plazo", () => LB.P(1150, 10).add(V(0, 1.2, 0)), 'board'),
      mark("FPP<sub>1</sub>", () => PB.P(2, ppc(1, 2)).add(V(0, -0.45, 0)), 'mark'),
      live(() => PB.P(M.GR.a * g.k, 0).add(V(0.25, 0.35, 0)), () => g.k > 1.01 ? "PPC<sub>2</sub>" : '', "vec red"),
      mark("LRAS<sub>1</sub>", () => LB.P(EC.yf, 10).add(V(-0.6, 0.3, 0))),
      live(() => LB.P(EC.yf * g.k, 10).add(V(0.6, 0.3, 0)), () => g.k > 1.01 ? "LRAS<sub>2</sub>" : '', "vec red"),
      live(() => LB.P(EC.yf * g.k, 0).add(V(0.95, 0.45, 0)), () => `$${n0(EC.yf * g.k)} mil millones`, "vec red"),
      ...M.GR.steps.map((n, i) => mark(n, () => V(SX - 1.2, SY - i * 0.65, 0.3))),
      ...M.GR.steps.map((n, i) => live(() => g.st[i] > 0.02 ? V(SX + 3 * g.st[i] + 0.55, SY - i * 0.65, 0.3) : null, () => `+${Math.round(100 * M.GR.each * g.st[i])}%`, "vec red")));
    ups.push(s => {
      g = M.growthAt(M.uOf(s, 'growth'));
      cur.set(x => ppc(g.k, x), 0, M.GR.a * g.k);
      const th = Math.PI / 4; putAt(PB, pp, M.GR.a * g.k * Math.cos(th), M.GR.b * g.k * Math.sin(th), 0.12);
      sb.forEach((m, i) => place(m, SX, SX + 0.02 + 3 * g.st[i], SY - i * 0.65 - 0.22, SY - i * 0.65 + 0.22, -0.25, 0.25));
      vline(LB, lR, EC.yf * g.k);
    });
  }

  // ---------- 5.6 compounding: real GDP per person at 1%, 2% and 3.5% a year, doubling ----------
  {
    const B = board(root, ST.rule70 - 4.0, -2.6, [0, 70], [0, 12], [0.1, 0.42], [5, 1], [10, 2]);
    const pals = ['dark', 'blue', 'red'], keys = ['slow', 'mid', 'fast'];
    const curves = M.R70.g.map((g, i) => {
      const a = asm(keys[i], root, { title: `Crecimiento de ${g}% al año`, sub: `se duplica aproximadamente cada ${M.rule70(g).toFixed(0)} años (70 ÷ ${g})` });
      const cv = liveCurve(B, a, { pal: pals[i], r: i === 2 ? 0.05 : 0.04, name: `${g}% al año` });
      const dots = [1, 2, 3].map(k => k * M.doubling(g)).filter(t => t <= 70).map(t => { const d = dot(a, { r: 0.14, pal: pals[i], name: "Una duplicación" }); d.userData.home = null; return { d, t, y: 2 ** Math.round(t / M.doubling(g)) }; });
      return { g, cv, dots };
    });
    const cg = asm('cursor', root, { title: "Los años hasta ahora", sub: "cada curva dibujada hasta este año" });
    const cl = guide(cg, COLOR.axis);
    [2, 4, 8].forEach(y => guide(cg, COLOR.lo).set(B.P(0, y, 0.02), B.P(70, y, 0.02)));
    let t = 0;
    labels.push(...B.tickLabels({ xName: sp('years'), yName: sp("PIB real per cápita (× inicio)"), skipX: [70], skipY: [12] }),
      ...[2, 4, 8].map(y => mark(`×${y}`, () => B.P(70, y).add(V(0.35, 0, 0)), 'tick')),
      ...curves.map((c, i) => live(() => B.P(Math.max(t, 3), (1 + c.g / 100) ** Math.max(t, 3)).add(V(0.25, i === 0 ? -0.25 : 0.25, 0)), () => `${c.g}%`, ['mark', "vec blue", "vec red"][i])),
      live(() => B.P(t, 12).add(V(0, 0.3, 0)), () => `year ${Math.round(t)}`, 'board'));
    ups.push(s => {
      t = M.r70At(M.uOf(s, 'rule70'));
      curves.forEach(c => {
        c.cv.visible = t > 0.2; c.cv.set(x => (1 + c.g / 100) ** x, 0, Math.max(t, 0.2));
        c.dots.forEach(d => { d.d.visible = t >= d.t; putAt(B, d.d, d.t, (1 + c.g / 100) ** d.t, 0.12); });
      });
      cl.set(B.P(t, 0, 0.03), B.P(t, 12, 0.03));
    });
  }

  // ---------- 5.7 policy for growth: AD first, then capacity ----------
  {
    const A = adas(root, asm, labels, ST.policy - 3.6, -2.5, { keys: ['polAD', 'polAS'], titles: [{ title: "Demanda agregada", sub: "el gasto en sí: en carreteras, escuelas, investigación" }, { title: "Oferta agregada, de corto y largo plazo", sub: "más capital, habilidades y tecnología: la capacidad crece" }], X: [900, 1120], Y: [90, 112], unit: [0.03, 0.225], adPal: 'blue', asPal: 'red', ghostAD: 0, ghostAS: 0, ghostLR: EC.yf, ticks: [50, 4] });
    labels.push(mark("demanda y oferta agregadas", () => A.B.P(1010, 112).add(V(0, 1.2, 0)), 'board'),
      live(() => A.B.P(A.st.q.y, 90).add(V(0.6, 0.45, 0)), () => `$${n0(A.st.q.y)} mil millones`, "vec red"));
    ups.push(s => { const p = M.policyAt(M.uOf(s, 'policy')); A.set(p.s, p.e, p.yf); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
const smoothIn = v => M.smooth(v / 0.2);
