// The figure for Personal saving and borrowing: one scene per idea along +x, the camera flying between them. Money is
// drawn on graph paper from the calculus kit (time across, dollars up) or as paper blocks whose height is the amount.
// Colour code: red is what the page is about, blue the second quantity; scene by scene:
//   open      $200 a month for 40 years: blue the deposits, red the interest they earn
//   save      a month's net pay: red the part saved, which fills three blue goals month by month
//   interest  $1,000 at 5%: blue simple interest, red compound, the red band the interest on interest
//   apy       $1,000 doubling at 3% (grey), 6% (red) and 9% (blue)
//   incent    a $200 pre-tax contribution: blue what it costs in take-home pay, grey the tax saved, red the match
//   barrier   income (ink) against spending that rises with it (red) or is held (blue); the bands are what is saved
//   pestel    $10,000 at 1%: blue its dollars, red what they buy at 3% inflation
//   plan      saving for a $6,000 goal: blue deposits, red interest
//   vehicles  a year's interest less fees in three accounts: blue a gain, red a loss
//   access    where money sits, by access and interest: blue federally insured, red not
//   lend      blue deposits and the interest paid on them; red loans and their repayments with interest
//   secured   APRs: blue secured loans, red unsecured
//   protect   the Truth in Lending box: red the APR, blue the finance charge
//   credit    APR by credit score: red the range the borrower is in
//   score     FICO's five factors: red payment history, blue amounts owed
//   loan      an amortized car loan: each payment blue principal and red interest; the balance falling
//   card      a $3,000 card balance: red paying the minimum, blue paying $150 a month
//   terms     a $25,000 car: grey the down payment, blue the amount borrowed, red the interest
// Every loop closes on M.RUN (24 s).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, region, putAt, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const ST = { open: 0, save: 34, interest: 68, apy: 100, incent: 132, barrier: 164, pestel: 196, plan: 228, vehicles: 260, access: 292, lend: 326, secured: 360, protect: 392, credit: 426, score: 458, loan: 494, card: 532, terms: 564 };
const { smooth, clamp, money } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const k$ = v => money(v * 1000);
// graph paper W × H in the world, its data range's lower-left corner at (X − W/2, oy)
const paper = (parent, X, x, y, grid, ticks, { W = 6.6, H = 5.2, oy = -2.6 } = {}) => {
  const ux = W / (x[1] - x[0]), uy = H / (y[1] - y[0]);
  return graphBoard(parent, { at: [X - W / 2 - x[0] * ux, oy - y[0] * uy, 0], x, y, unit: [ux, uy], grid, ticks });
};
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
// a box sized and placed every frame: a bar segment, a block of money
const unit = new THREE.BoxGeometry(1, 1, 1);
const slab = (parent, pal, name, tone = 'mid') => moved(part(parent, unit, { pal, tone, name }));
const place = (m, x0, x1, y0, y1, z0, z1) => {
  m.visible = x1 - x0 > 1e-3 && y1 - y0 > 1e-3;
  m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
};
// a bar segment on board B from (xa, ya) to (xb, yb), standing out of the paper
const bar = (B, m, xa, xb, ya, yb, depth = 0.16) => { const p = B.P(xa, Math.min(ya, yb)), q = B.P(xb, Math.max(ya, yb)); place(m, p.x, q.x, p.y, q.y, 0.01, 0.01 + depth); };
const floor = (parent, X, w, d, y = -2.6) => part(parent, box(w, 0.08, d, 0.02), { pal: 'board', tone: 'faint', name: "Piso", pos: [X, y - 0.04, 0] });
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const env = u => smooth(0, 0.15, u) * (1 - smooth(0.85, 1, u));   // a turn's rise and fall
// axis lines for a board whose range does not include 0 (graphBoard draws axes only through 0)
const frame = (B, parent) => lines(parent, [...B.P(B.x0, B.y0, 0.004).toArray(), ...B.P(B.x1, B.y0, 0.004).toArray(), ...B.P(B.x0, B.y0, 0.004).toArray(), ...B.P(B.x0, B.y1, 0.004).toArray()], COLOR.axis);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: $200 a month for 40 years, the deposits and the interest on them ----------
  {
    const X = ST.open, O = M.OPEN, B = paper(root, X, [0, O.years], [0, 320], [5, 40], [10, 80]);
    const dp = asm('deposits', root, { title: "Depósitos", sub: `${money(O.d)} al mes, ${money(O.d * 12)} al año` });
    const it = asm('interest', root, { title: "Interés", sub: "ganados sobre los depósitos y sobre los intereses ya ganados" });
    const n = O.years / O.step, dB = [], iB = [];
    for (let k = 0; k < n; k++) { dB.push(slab(dp, 'blue', `Depósitos al año ${O.step * (k + 1)}`)); iB.push(slab(it, 'red', `Intereses al año ${O.step * (k + 1)}`)); }
    const bl = asm('balance', root, { title: "La balanza", sub: `${M.pc(O.apr, 0)} de APR, capitalizado mensualmente` });
    const cv = liveCurve(B, bl, { r: 0.035, pal: 'ink', name: "Balanza" }), ball = moved(dot(bl, { r: 0.14, pal: 'ink', name: "Saldo actual" }));
    let yr = 0;
    labels.push(...B.tickLabels({ xName: 'years', yName: "miles de $" }),
      live(() => B.P(yr, M.openBal(yr) / 1000).add(V(-0.9, 0.35, 0)), () => yr > 1 ? money(M.openBal(yr)) : '', 'vec'),
      live(() => yr > 34 ? B.P(37.5, M.openIn(O.years) / 2000) : null, () => 'deposits', "vec blue"),
      live(() => yr > 34 ? B.P(37.5, (M.OPEN_END + M.OPEN_IN) / 2000) : null, () => 'interest', "vec red"));
    ups.push(s => {
      yr = O.years * M.grow(M.clk(s), 0.04, 0.8);
      for (let k = 0; k < n; k++) {
        const y1 = O.step * (k + 1), y = Math.min(yr, y1), on = yr > y1 - O.step, d = M.openIn(y) / 1000, b = M.openBal(y) / 1000;
        if (!on) { dB[k].visible = iB[k].visible = false; continue; }
        bar(B, dB[k], y1 - 4.3, y1 - 0.7, 0, d); bar(B, iB[k], y1 - 4.3, y1 - 0.7, d, b);
      }
      cv.set(y => M.openBal(y) / 1000, 0, Math.max(yr, 0.01)); putAt(B, ball, yr, M.openBal(yr) / 1000, 0.25);
    });
  }

  // ---------- 3.1 why save: a month's net pay, the part saved, and the goals it fills ----------
  {
    const X = ST.save, P = M.PAY, base = -2.6, u = 1;   // one world unit of height per $1,000
    floor(root, X, 15, 4.5, base);
    const pay = asm('pay', root, { title: "Pago neto", sub: `${money(P.net)} al mes, después de impuestos` });
    part(pay, box(1.2, P.net / 1000 * u, 1.2, 0.03), { pal: 'paper', name: "Pago neto", pos: [X - 6, base + P.net / 2000 * u, 0] });
    const sp = asm('spend', root, { title: "Gasto", sub: "necesidades y deseos: alquiler, comida, transporte, diversión" });
    part(sp, box(1.2, P.spend / 1000 * u, 1.2, 0.03), { pal: 'paper', name: "Gasto", pos: [X - 3.8, base + P.spend / 2000 * u, 0] });
    const sv = asm('saving', root, { title: "Ahorrar", sub: `${money(M.SAVE)} al mes: ${M.pc(M.SAVE_RATE, 0)} del pago neto` });
    const svTop = base + P.spend / 1000 * u;
    part(sv, box(1.2, M.SAVE / 1000 * u, 1.2, 0.03), { pal: 'red', tone: 'hi', name: "Ahorrar", pos: [X - 3.8, svTop + 0.12 + M.SAVE / 2000 * u, 0] });
    // three goals: a glass column for a year of saving toward each, filling blue
    const gx = [X + 0.6, X + 3.2, X + 5.8], fills = [], chips = [];
    P.goals.forEach(([name, amt], i) => {
      const g = asm(`g${i}`, root, { title: name[0].toUpperCase() + name.slice(1), sub: `${money(amt)} al mes para ello` });
      part(g, cyl(0.62, amt * P.months / 1000 * u, 40), { pal: 'paper', tone: 'lo', name: `${name}: la meta de un año`, pos: [gx[i], base + amt * P.months / 2000 * u, 0], mat: shadeMat('paper', { opacity: 0.22 }) });
      fills.push(moved(part(g, cyl(0.56, 1, 40), { pal: 'blue', name: `Ahorrado para el ${name}` })));
      chips.push(moved(part(sv, box(0.5, amt / 1000 * u, 0.5, 0.02), { pal: 'red', name: `El ahorro de este mes para el ${name}` })));
    });
    let m = 0;
    labels.push(mark(`pago neto<br>${money(P.net)}`, () => V(X - 6, base + P.net / 1000 * u + 0.45, 0)),
      mark(`spending ${money(P.spend)}`, () => V(X - 3.8, base + 1.1, 0.8)),
      mark(`saving ${money(M.SAVE)}`, () => V(X - 3.8, svTop + 0.95, 0.4), "vec red"),
      ...P.goals.map(([name, amt], i) => live(() => V(gx[i], base + amt * P.months / 1000 * u + 0.45, 0), () => `${name}<br>${money(amt * Math.floor(m + 1e-6))}`)),
      live(() => V(X + 3.2, base - 0.6, 1.6), () => `month ${Math.min(P.months, Math.floor(m) + 1)}`, 'board'));
    ups.push(s => {
      const c = M.clk(s); m = P.months * M.grow(c, 0.03, 0.85);
      const v = M.frac(m), k = Math.floor(m), going = k < P.months;
      P.goals.forEach(([, amt], i) => {
        const h = Math.max(amt * Math.min(m, P.months) / 1000 * u, 1e-3); fills[i].scale.set(1, h, 1); fills[i].position.set(gx[i], base + h / 2, 0); fills[i].visible = m > 0.01;
        // a chip of this month's saving flies from the saving block to its goal, and drops in
        const t = smooth(0.1, 0.8, v), a = V(X - 3.8, svTop + 0.5, 0), b = V(gx[i], base + amt * (k + 1) / 1000 * u + 0.6, 0);
        chips[i].position.lerpVectors(a, b, t).add(V(0, 1.4 * Math.sin(Math.PI * t), 0)); chips[i].visible = going && v > 0.1 && v < 0.82;
      });
    });
  }

  // ---------- 3.1 simple against compound interest ----------
  {
    const X = ST.interest, S = M.SI, B = paper(root, X, [0, S.years], [0, 5], [2, 0.5], [5, 1]);
    const si = asm('simple', root, { title: "Interés simple", sub: `${M.pc(S.r, 0)} del principal de ${money(S.P)}, cada año` });
    const cs = liveCurve(B, si, { r: 0.04, pal: 'blue', name: "Interés simple" }), ds = moved(dot(si, { r: 0.13, pal: 'blue', name: "Simple: saldo actual" }));
    const co = asm('compound', root, { title: "Interés compuesto", sub: `${M.pc(S.r, 0)} de todo el saldo, intereses incluidos` });
    const cc = liveCurve(B, co, { r: 0.045, pal: 'red', name: "Interés compuesto" }), dc = moved(dot(co, { r: 0.14, pal: 'red', name: "Compuesto: saldo actual" }));
    const ii = asm('ioi', root, { title: "Interés sobre interés", sub: "la diferencia entre compuesto y simple" });
    const band = region(B, ii, { pal: 'red', opacity: 0.22, name: "Interés sobre interés" });
    guide(root, COLOR.lo).set(B.P(0, 1, 0.03), B.P(S.years, 1, 0.03));
    const simp = y => M.simple(S.P, S.r, y) / 1000, comp = y => M.fv(S.P, S.r, 1, y) / 1000;
    let yr = 0;
    labels.push(...B.tickLabels({ xName: 'years', yName: "miles de $" }),
      mark('principal', () => B.P(26, 1).add(V(0, -0.25, 0)), 'tick'),
      live(() => yr > 3 ? B.P(yr, comp(yr)).add(V(-0.3, 0.4, 0)) : null, () => money(1000 * comp(yr)), "vec red"),
      live(() => yr > 3 ? B.P(yr, simp(yr)).add(V(0.5, -0.3, 0)) : null, () => money(1000 * simp(yr)), "vec blue"));
    ups.push(s => {
      yr = S.years * M.grow(M.clk(s), 0.04, 0.8);
      const e = Math.max(yr, 0.01);
      cs.set(simp, 0, e); cc.set(comp, 0, e); band.set(simp, comp, 0, e);
      putAt(B, ds, yr, simp(yr), 0.12); putAt(B, dc, yr, comp(yr), 0.14);
    });
  }

  // ---------- 3.1 doubling time at three rates ----------
  {
    const X = ST.apy, B = paper(root, X, [0, 24], [0, 8], [2, 1], [4, 1]);
    const pals = ['dark', 'red', 'blue'], cvs = [], dts = [], dbl = [];
    M.DBL.forEach((r, i) => {
      const g = asm(`r${i}`, root, { title: `${M.pc(r, 0)} al año`, sub: `se duplica en unos ${M.DBL72[i]} años (72 ÷ ${100 * r})` });
      cvs.push(liveCurve(B, g, { r: i === 1 ? 0.045 : 0.035, pal: pals[i], name: `${M.pc(r, 0)} al año` }));
      dts.push(moved(dot(g, { r: 0.12, pal: pals[i], name: `${M.pc(r, 0)}: saldo actual` })));
      const t2 = M.dblExact(r); dbl.push(t2);
      const d = dot(g, { r: 0.09, pal: 'ink', name: `${M.pc(r, 0)}: duplicado` }); putAt(B, d, t2, 2, 0.1);
    });
    for (const y of [2, 4]) guide(root, COLOR.mid).set(B.P(0, y, 0.03), B.P(24, y, 0.03));
    let yr = 0;
    labels.push(...B.tickLabels({ xName: 'years', yName: "miles de $" }),
      mark('doubled', () => B.P(22.5, 2).add(V(0, 0.22, 0)), 'tick'), mark("duplicado dos veces", () => B.P(22, 4).add(V(0, 0.22, 0)), 'tick'),
      ...M.DBL.map((r, i) => live(() => yr > 2 ? B.P(Math.min(yr, Math.log(7.6) / Math.log(1 + r)), Math.min(7.6, (1 + r) ** yr)).add(V(0.45, 0, 0)) : null, () => M.pc(r, 0), `vec ${['grey', 'red', 'blue'][i]}`)));
    ups.push(s => {
      yr = 24 * M.grow(M.clk(s), 0.04, 0.8);
      M.DBL.forEach((r, i) => { const f = y => (1 + r) ** y; cvs[i].set(f, 0, Math.max(Math.min(yr, Math.log(8) / Math.log(1 + r)), 0.01)); const y = Math.min(yr, Math.log(8) / Math.log(1 + r)); putAt(B, dts[i], y, f(y), 0.12); });
    });
  }

  // ---------- 3.1 incentives: what a $200 pre-tax contribution costs, and what it saves ----------
  {
    const X = ST.incent, I = M.INC, B = paper(root, X, [0, 4], [0, 320], [0, 40], [1, 40]);
    const tk = asm('take', root, { title: "Tu propio dinero", sub: `el pago neto baja ${money(M.INC_TAKE)}, no ${money(I.contrib)}` });
    const a = slab(tk, 'blue', "Pago neto al que se renuncia"), b = slab(tk, 'blue', "Tu aportación, del pago neto");
    const tx = asm('taxsave', root, { title: "Impuesto ahorrado", sub: `${M.pc(I.tax, 0)} de impuesto sobre la renta no pagado sobre los ${money(I.contrib)}` });
    const c = slab(tx, 'dark', "Impuesto ahorrado");
    const mt = asm('match', root, { title: "Aportación del empleador", sub: `${M.pc(I.match, 0)} de lo que pones` });
    const d = slab(mt, 'red', "Aportación del empleador", 'hi');
    let g = [0, 0, 0];
    labels.push(...B.tickLabels({ yName: "$ por cheque de pago", xTicks: false, xName: '' }),
      mark("tu pago neto<br>baja", () => B.P(1, 0).add(V(0, -0.55, 0)), 'tick'), mark("tus ahorros<br>para la jubilación suben", () => B.P(3, 0).add(V(0, -0.55, 0)), 'tick'),
      live(() => B.P(1, M.INC_TAKE * g[0]).add(V(0, 0.3, 0)), () => g[0] > 0.9 ? money(M.INC_TAKE) : '', "vec blue"),
      live(() => B.P(3.5, M.INC_TAKE / 2).add(V(0.95, 0, 0)), () => g[0] > 0.9 ? `${money(M.INC_TAKE)} yours` : '', "vec blue"),
      live(() => B.P(3.5, M.INC_TAKE + M.INC_TAXSAVE / 2).add(V(0.95, 0, 0)), () => g[1] > 0.9 ? `${money(M.INC_TAXSAVE)} de impuesto ahorrado` : '', "vec grey"),
      live(() => B.P(3.5, I.contrib + M.INC_MATCH / 2).add(V(0.85, 0, 0)), () => g[2] > 0.9 ? `${money(M.INC_MATCH)} match` : '', "vec red"),
      live(() => g[2] > 0.9 ? B.P(3, M.INC_TOTAL).add(V(0, 0.3, 0)) : null, () => money(M.INC_TOTAL), 'vec'));
    ups.push(s => {
      const u = M.runU(M.clk(s)), out = 1 - smooth(0.9, 0.99, u);
      g = [smooth(0.04, 0.24, u) * out, smooth(0.3, 0.46, u) * out, smooth(0.52, 0.7, u) * out];
      bar(B, a, 0.5, 1.5, 0, M.INC_TAKE * g[0]); bar(B, b, 2.5, 3.5, 0, M.INC_TAKE * g[0]);
      bar(B, c, 2.5, 3.5, M.INC_TAKE, M.INC_TAKE + M.INC_TAXSAVE * g[1]); bar(B, d, 2.5, 3.5, I.contrib, I.contrib + M.INC_MATCH * g[2]);
      c.visible = c.visible && g[1] > 0.01; d.visible = d.visible && g[2] > 0.01;
    });
  }

  // ---------- 3.1 barriers: lifestyle inflation ----------
  {
    const X = ST.barrier, L = M.LIFE, B = paper(root, X, [0, L.years], [30, 70], [1, 5], [2, 10]);
    frame(B, root);
    const inc = asm('income', root, { title: "Ingreso", sub: `${money(L.inc0)} al año, con aumentos de ${M.pc(L.g, 0)} al año` });
    const ci = liveCurve(B, inc, { r: 0.04, pal: 'ink', name: "Ingreso" });
    const la = asm('lifestyle', root, { title: "Gasto que sigue el ritmo", sub: "inflación del estilo de vida: cada aumento se gasta" });
    const ca = liveCurve(B, la, { r: 0.045, pal: 'red', name: "Gasto, que sube con el ingreso" }), ga = region(B, la, { pal: 'red', opacity: 0.25, name: "Ahorrado, si el gasto sigue el ritmo" });
    const lb = asm('held', root, { title: "Gasto limitado", sub: `subiendo ${M.pc(L.held, 0)} al año, con los precios` });
    const cb = liveCurve(B, lb, { r: 0.04, pal: 'blue', name: "Gasto, limitado" }), gb = region(B, lb, { pal: 'blue', opacity: 0.2, name: "Ahorro extra, si se limita el gasto" });
    const k = y => y / 1000;
    let yr = 0;
    labels.push(...B.tickLabels({ xName: 'years', yName: "miles de $ al año" }),
      live(() => yr > 1 ? B.P(yr, k(M.lifeInc(yr))).add(V(0.2, 0.35, 0)) : null, () => 'income', 'vec'),
      live(() => yr > 1 ? B.P(yr, k(M.lifeA(yr))).add(V(0.75, 0.1, 0)) : null, () => "el gasto sigue el ritmo", "vec red"),
      live(() => yr > 1 ? B.P(yr, k(M.lifeB(yr))).add(V(0.6, -0.25, 0)) : null, () => "gasto limitado", "vec blue"));
    ups.push(s => {
      yr = L.years * M.grow(M.clk(s), 0.04, 0.8); const e = Math.max(yr, 0.01);
      ci.set(t => k(M.lifeInc(t)), 0, e); ca.set(t => k(M.lifeA(t)), 0, e); cb.set(t => k(M.lifeB(t)), 0, e);
      ga.set(t => k(M.lifeA(t)), t => k(M.lifeInc(t)), 0, e); gb.set(t => k(M.lifeB(t)), t => k(M.lifeA(t)), 0, e);
    });
  }

  // ---------- 3.1 inflation: dollars against what they buy ----------
  {
    const X = ST.pestel, F = M.INF, B = paper(root, X, [0, F.years], [0, 14], [2, 1], [4, 2]);
    const nm = asm('nominal', root, { title: "El saldo en dólares", sub: `${money(F.P)} que ganan ${M.pc(F.rate, 0)} al año` });
    const cn = liveCurve(B, nm, { r: 0.04, pal: 'blue', name: "Saldo en dólares" }), dn = moved(dot(nm, { r: 0.13, pal: 'blue', name: "Dólares actuales" }));
    const rl = asm('real', root, { title: "Poder adquisitivo", sub: `el saldo en dólares de hoy, con precios que suben ${M.pc(F.infl, 0)} al año` });
    const cr = liveCurve(B, rl, { r: 0.045, pal: 'red', name: "Poder adquisitivo" }), dr = moved(dot(rl, { r: 0.14, pal: 'red', name: "Poder adquisitivo actual" }));
    const ls = asm('lost', root, { title: "Poder adquisitivo perdido", sub: "lo que los dólares ya no compran" });
    const band = region(B, ls, { pal: 'red', opacity: 0.2, name: "Poder adquisitivo perdido" });
    guide(root, COLOR.lo).set(B.P(0, F.P / 1000, 0.03), B.P(F.years, F.P / 1000, 0.03));
    const n = t => M.infNom(t) / 1000, r = t => M.infReal(t) / 1000;
    let yr = 0;
    labels.push(...B.tickLabels({ xName: 'years', yName: "miles de $" }),
      live(() => yr > 2 ? B.P(yr, n(yr)).add(V(0, 0.4, 0)) : null, () => money(1000 * n(yr)), "vec blue"),
      live(() => yr > 2 ? B.P(yr, r(yr)).add(V(0, -0.4, 0)) : null, () => `buys ${money(1000 * r(yr))}`, "vec red"));
    ups.push(s => {
      yr = F.years * M.grow(M.clk(s), 0.04, 0.8); const e = Math.max(yr, 0.01);
      cn.set(n, 0, e); cr.set(r, 0, e); band.set(r, n, 0, e); putAt(B, dn, yr, n(yr), 0.12); putAt(B, dr, yr, r(yr), 0.14);
    });
  }

  // ---------- 3.1 a savings plan: monthly deposits toward a goal ----------
  {
    const X = ST.plan, G = M.GOAL, B = paper(root, X, [0, G.months], [0, 7], [2, 1], [4, 1]);
    const dp = asm('pdep', root, { title: "Depósitos", sub: `${money(M.GOAL_DEP, 2)} al mes` });
    const it = asm('pint', root, { title: "Interés", sub: `${M.pc(G.apr, 0)} de APR, capitalizado mensualmente` });
    const gl = asm('goal', root, { title: "La meta", sub: `${money(G.amt)} en ${G.months} meses` });
    guide(gl, COLOR.ink).set(B.P(0, G.amt / 1000, 0.03), B.P(G.months, G.amt / 1000, 0.03));
    const db = [], ib = [];
    for (let m = 1; m <= G.months; m++) { db.push(slab(dp, 'blue', `Depósitos al mes ${m}`)); ib.push(slab(it, 'red', `Intereses al mes ${m}`)); }
    let mm = 0;
    labels.push(...B.tickLabels({ xName: 'months', yName: "miles de $" }),
      mark(`goal ${money(G.amt)}`, () => B.P(4, G.amt / 1000).add(V(0, 0.25, 0)), 'vec'),
      live(() => mm > 1 ? B.P(Math.ceil(mm) - 0.5, M.goalBal(Math.ceil(mm)) / 1000).add(V(0, 0.35, 0)) : null, () => money(M.goalBal(Math.min(G.months, Math.floor(mm + 1e-6)))), 'vec'));
    ups.push(s => {
      mm = G.months * M.grow(M.clk(s), 0.04, 0.8);
      for (let m = 1; m <= G.months; m++) {
        const f = clamp(mm - (m - 1)), d = M.GOAL_DEP * m / 1000 * f, b = M.goalBal(m) / 1000 * f;
        bar(B, db[m - 1], m - 0.85, m - 0.15, 0, d); bar(B, ib[m - 1], m - 0.85, m - 0.15, d, b);
        db[m - 1].visible &&= f > 0.01; ib[m - 1].visible &&= f > 0.01;
      }
    });
  }

  // ---------- 3.1 savings vehicles: a year's interest less fees, on two balances ----------
  {
    const X = ST.vehicles, B = paper(root, X, [0, 8], [-150, 250], [0, 50], [1, 50]);
    const xs = [[0.4, 1.4], [1.6, 2.6], [2.8, 3.8]], bs = [M.VEH_BIG, M.VEH_SMALL];
    const segs = M.VEH.map((v, i) => {
      const g = asm(`v-${v.key}`, root, { title: v.name[0].toUpperCase() + v.name.slice(1), sub: `${M.pc(v.apy, 2)} de APY${v.fee ? `; ${money(v.fee)} al mes por debajo de ${money(v.waive)}` : ''}${v.lock ? `; bloqueado ${v.lock} meses` : ''}` });
      return bs.map((b, j) => slab(g, M.vehNet(v, b) < 0 ? 'red' : 'blue', `${v.name}: ${money(b)} en un año`));
    });
    let f = 0;
    const short = ['savings', "mercado<br>monetario", 'CD'];
    labels.push(...B.tickLabels({ yName: "$ en un año", xTicks: false, xName: '' }),
      ...bs.flatMap((b, j) => M.VEH.map((v, i) => mark(short[i], () => B.P((xs[i][0] + xs[i][1]) / 2 + 4 * j, 0).add(V(0, M.vehNet(v, b) < 0 ? 0.35 : -0.35, 0)), 'tick'))),
      ...bs.map((b, j) => mark(`${money(b)} por un año`, () => B.P(2.1 + 4 * j, 250).add(V(0, 0.3, 0)), 'board')),
      ...bs.flatMap((b, j) => M.VEH.map((v, i) => live(() => f > 0.9 ? B.P((xs[i][0] + xs[i][1]) / 2 + 4 * j, M.vehNet(v, b)).add(V(0, M.vehNet(v, b) < 0 ? -0.3 : 0.3, 0)) : null, () => `${M.vehNet(v, b) < 0 ? '−' : '+'}${money(Math.abs(M.vehNet(v, b)), 2)}`, M.vehNet(v, b) < 0 ? "vec red" : "vec blue"))));
    ups.push(s => {
      f = M.grow(M.clk(s), 0.04, 0.7);
      M.VEH.forEach((v, i) => bs.forEach((b, j) => bar(B, segs[i][j], xs[i][0] + 4 * j, xs[i][1] + 4 * j, 0, M.vehNet(v, b) * f)));
    });
  }

  // ---------- 3.1 where else money sits: access against interest ----------
  {
    const X = ST.access, B = paper(root, X, [0, 10], [0, 10], [2, 2], [2, 2]);
    const ins = asm('insured', root, { title: "Asegurado por el gobierno federal", sub: "depósitos en bancos asegurados por la FDIC y en cooperativas de crédito aseguradas por la NCUA" });
    const uns = asm('uninsured', root, { title: "Sin seguro federal", sub: "efectivo, saldos de aplicaciones de pago y criptomonedas, salvo que estén en una institución asegurada" });
    const dots = M.SPOTS.map(p => { const d = moved(dot(p.ins ? ins : uns, { r: 0.2, pal: p.ins ? 'blue' : 'red', name: p.name })); putAt(B, d, p.acc, p.int, 0.15); return d; });
    // label offsets in the crowded low-interest corner
    const OFF = { checking: [-0.3, 0.42], app: [-0.9, 0.45], cash: [0.1, -0.45], crypto: [0, -0.45] };
    let t = { k: 0, u: 0 };
    labels.push({ cls: 'axis', html: "acceso al efectivo →", at: () => B.P(10, 0).add(V(-0.7, -0.85, 0)) }, { cls: 'axis', html: "intereses pagados →", at: () => B.P(0, 10).add(V(0.75, 0.3, 0)) },
      ...M.SPOTS.map((p, i) => live(() => B.P(p.acc, p.int).add(V(...(OFF[p.key] || [0, 0.42]), 0)), () => t.k === i ? `<b>${p.name}</b>` : p.name, p.ins ? "vec blue" : "vec red")));
    ups.push(s => { t = M.turn(M.clk(s), M.SPOTS.length); dots.forEach((d, i) => sc(d, 1 + 0.6 * (i === t.k ? env(t.u) : 0))); });
  }

  // ---------- 3.2 a bank between savers and borrowers; and the other lenders ----------
  {
    const X = ST.lend, base = -1.6;
    floor(root, X, 17, 9, base);
    const sv = asm('savers', root, { title: "Ahorradores", sub: "hogares, empresas y otros con depósitos" });
    const br = asm('borrowers', root, { title: "Prestatarias", sub: "consumidores, empresas, organizaciones sin fines de lucro, gobiernos" });
    for (let i = 0; i < 3; i++) {
      part(sv, box(1, 1.2, 1, 0.04), { pal: 'blue', name: "Un ahorrador", pos: [X - 6.5, base + 0.6, -1.6 + 1.6 * i] });
      part(br, box(1, 1.2, 1, 0.04), { pal: 'red', name: "Un prestatario", pos: [X + 6.5, base + 0.6, -1.6 + 1.6 * i] });
    }
    const bk = asm('bank', root, { title: "Un banco o una cooperativa de crédito", sub: `paga ${M.pc(M.BANK.dep, 0)} por los depósitos y presta a ${M.pc(M.BANK.loan, 0)}` });
    part(bk, box(3, 2.6, 3, 0.05), { pal: 'paper', name: "Orilla", pos: [X, base + 1.3, 0] });
    part(bk, box(3.4, 0.3, 3.4, 0.04), { pal: 'paper', name: "Orilla", pos: [X, base + 2.75, 0] });
    const ot = asm('others', root, { title: "Otros prestamistas", sub: "empresas de tarjetas de crédito, tiendas, prestamistas hipotecarios, servicios financieros alternativos" });
    M.LENDERS.forEach((n, i) => part(ot, box(1.6, 0.9, 0.8, 0.03), { pal: n === 'payday lender' || n === 'check casher' || n === 'instant tax refund' ? 'dark' : 'paper', name: n[0].toUpperCase() + n.slice(1), pos: [X - 5.5 + 2.2 * i, base + 0.45, -4.0] }));
    // chips of money along two lanes: forward (deposits in, loans out) and back (repayments with interest, interest to savers)
    const N = 3, lanes = [
      { pal: 'blue', a: X - 5.8, b: X - 1.6, z: 0.9, name: "Un depósito" }, { pal: 'red', a: X + 1.6, b: X + 5.8, z: 0.9, name: "Un préstamo" },
      { pal: 'red', a: X + 5.8, b: X + 1.6, z: 2.0, name: "Un reembolso, con intereses" }, { pal: 'blue', a: X - 1.6, b: X - 5.8, z: 2.0, name: "Intereses pagados a un ahorrador" }];
    const chips = lanes.map(l => Array.from({ length: N }, () => moved(part(l.pal === 'blue' ? sv : br, box(0.42, 0.18, 0.3, 0.03), { pal: l.pal, name: l.name }))));
    labels.push(mark('savers', () => V(X - 6.5, base + 1.9, 2.2), "vec blue"), mark('borrowers', () => V(X + 6.5, base + 1.9, 2.2), "vec red"), mark('bank', () => V(X, base + 3.3, 1.6), 'board'),
      mark("depósitos →", () => V(X - 3.7, base + 0.75, 0.9), 'tick'), mark("préstamos →", () => V(X + 3.7, base + 0.75, 0.9), 'tick'),
      mark("← intereses", () => V(X - 3.7, base + 0.75, 2.6), 'tick'), mark("← pagos + intereses", () => V(X + 3.7, base + 0.75, 2.6), 'tick'),
      ...M.LENDERS.map((n, i) => mark(n, () => V(X - 5.5 + 2.2 * i, base + 1.25, -4.0), 'tick')));
    ups.push(s => {
      const c = M.clk(s);
      lanes.forEach((l, j) => chips[j].forEach((m, k) => {
        const u = M.frac(c / (M.RUN / 4) + k / N + j * 0.13);
        m.position.set(l.a + (l.b - l.a) * u, base + 0.12, l.z); m.visible = u > 0.04 && u < 0.96;
      }));
    });
  }

  // ---------- 3.2 secured and unsecured APRs ----------
  {
    const X = ST.secured, B = paper(root, X, [0, 4], [0, 25], [0, 2.5], [1, 5]);
    const se = asm('secured', root, { title: "Préstamos garantizados", sub: "respaldados por una garantía que el prestamista puede quedarse: la casa, el auto" });
    const un = asm('unsecured', root, { title: "Préstamos no garantizados", sub: "respaldados solo por la promesa del prestatario de pagar" });
    const bs = M.KINDS.map(([n, , s]) => slab(s ? se : un, s ? 'blue' : 'red', n[0].toUpperCase() + n.slice(1)));
    let g = M.KINDS.map(() => 0);
    labels.push(...B.tickLabels({ yName: "APR, %", xTicks: false, xName: '' }),
      ...M.KINDS.map(([n, , s], i) => mark(`${n}<br><span>${s ? 'secured' : 'unsecured'}</span>`, () => B.P(i + 0.5, 0).add(V(0, -0.5, 0)), 'tick')),
      ...M.KINDS.map(([, r, s], i) => live(() => g[i] > 0.9 ? B.P(i + 0.5, 100 * r).add(V(0, 0.3, 0)) : null, () => M.pc(r, 1), s ? "vec blue" : "vec red")));
    ups.push(s => {
      const u = M.runU(M.clk(s)), out = 1 - smooth(0.9, 0.99, u);
      M.KINDS.forEach(([, r], i) => { g[i] = smooth(0.04 + 0.14 * i, 0.16 + 0.14 * i, u) * out; bar(B, bs[i], i + 0.15, i + 0.85, 0, 100 * r * g[i]); });
    });
  }

  // ---------- 3.2 the Truth in Lending box, and the three laws ----------
  {
    const X = ST.protect, base = -2.4, L = M.LOAN;
    floor(root, X, 13, 5, base);
    const tiles = [['apr', "Tasa de porcentaje anual", "el costo del crédito como una tasa anual", M.pc(L.apr, 2), 'red'],
      ['fincharge', "Cargo financiero", "el monto en dólares que costará el crédito", money(M.LOAN_INT, 2), 'blue'],
      ['financed', "Monto financiado", "el monto del crédito otorgado", money(L.P, 2), 'paper'],
      ['totalpay', "Total de pagos", `después de los ${L.n} pagos programados`, money(M.LOAN_TOTAL, 2), 'paper']];
    const ts = tiles.map(([key, title, sub, , pal], i) => moved(part(asm(key, root, { title, sub }), box(2.5, 2.2, 0.3, 0.04), { pal, tone: pal === 'paper' ? 'mid' : 'hi', name: title })));
    const lw = asm('laws', root, { title: "Leyes de protección al consumidor", sub: "condiciones de crédito claras, cobro justo de deudas, sin discriminación" });
    const laws = ["Truth in Lending Act", "Fair Debt Collection Practices Act", "Equal Credit Opportunity Act"];
    laws.forEach((n, i) => part(lw, box(3.6, 0.6, 1.2, 0.04), { pal: 'dark', name: n, pos: [X - 4 + 4 * i, base + 0.3, 1.4] }));
    let t = { k: 0, u: 0 };
    const tx = i => X - 4.05 + 2.7 * i;
    labels.push(...tiles.map(([, title, , val, pal], i) => live(() => V(tx(i), ts[i].position.y + 0.15, 0.3), () => `${title}<br><b>${val}</b>`, pal === 'red' ? "vec red" : pal === 'blue' ? "vec blue" : 'mark')),
      ...laws.map((n, i) => mark(n, () => V(X - 4 + 4 * i, base + 0.3, 2.1), 'tick')),
      mark("Divulgaciones federales de la Ley de Veracidad en los Préstamos (Truth in Lending)", () => V(X, 2.4, 0), 'board'));
    ups.push(s => {
      t = M.turn(M.clk(s), tiles.length);
      ts.forEach((m, i) => m.position.set(tx(i), base + 1.6 + 0.5 * (i === t.k ? env(t.u) : 0), 0));
    });
  }

  // ---------- 3.2 creditworthiness: the APR offered at each credit score ----------
  {
    const X = ST.credit, B = paper(root, X, [300, 850], [0, 20], [50, 2], [100, 4]);
    const tr = asm('tiers', root, { title: "APR según el rango de puntaje", sub: "tasas hipotéticas de préstamos para auto en los rangos de puntaje de FICO" });
    M.TIERS.forEach(([a, b, , r]) => setRod(rod(tr, { r: 0.04, pal: 'ink', name: "APR ofrecida" }), B.P(a, 100 * r, 0.04), B.P(b, 100 * r, 0.04)));
    M.TIERS.slice(1).forEach(([a, , , r], i) => guide(tr, COLOR.lo).set(B.P(a, 100 * M.TIERS[i][3], 0.03), B.P(a, 100 * r, 0.03)));
    const yo = asm('you', root, { title: "Un prestatario", sub: "mejor puntaje, tasa más baja" });
    const hot = rod(yo, { r: 0.07, pal: 'red', name: "El rango de puntaje del prestatario" }), ball = moved(dot(yo, { r: 0.16, pal: 'red', name: "El prestatario" }));
    let scr = 300;
    labels.push(...B.tickLabels({ xName: "puntaje FICO", yName: "APR, %" }),
      ...M.TIERS.map(([a, b, n, r]) => mark(n, () => B.P((a + b) / 2, 100 * r).add(V(0, 0.32, 0)), 'tick')),
      live(() => B.P(scr, 100 * M.rateAt(scr)).add(V(0, 0.75, 0)), () => `${Math.round(scr)}: ${M.pc(M.rateAt(scr), 0)}`, "vec red"));
    ups.push(s => {
      scr = 300 + 549 * M.grow(M.clk(s), 0.04, 0.8);
      const t = M.TIERS.find(x => scr < x[1]) || M.TIERS.at(-1);
      setRod(hot, B.P(t[0], 100 * t[3], 0.06), B.P(t[1], 100 * t[3], 0.06)); putAt(B, ball, scr, 100 * t[3], 0.12);
    });
  }

  // ---------- 3.2 what goes into a FICO score: five factors as a ring ----------
  {
    const X = ST.score, R0 = 1.5, R1 = 2.9, cx = X, cy = 0.2;
    let a0 = Math.PI / 2;
    const segs = M.FICO.map(([n, w], i) => {
      const a1 = a0 - 2 * Math.PI * w, sh = new THREE.Shape();
      sh.absarc(0, 0, R1, a0 - 0.02, a1 + 0.02, true); sh.absarc(0, 0, R0, a1 + 0.02, a0 - 0.02, false);
      const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.6, bevelEnabled: false, curveSegments: 48 });
      const g = asm(`f${i}`, root, { title: n[0].toUpperCase() + n.slice(1), sub: `${M.pc(w, 0)} de un puntaje FICO` });
      const m = moved(part(g, geo, { pal: i === 0 ? 'red' : i === 1 ? 'blue' : 'paper', tone: i < 2 ? 'hi' : 'mid', name: n[0].toUpperCase() + n.slice(1) }));
      const mid = (a0 + a1) / 2; a0 = a1;
      return { m, mid, n, w };
    });
    let t = { k: 0, u: 0 };
    labels.push(...segs.map((s, i) => live(() => { const r = R1 + 0.9 + (i === t.k ? 0.5 * env(t.u) : 0); return V(cx + r * Math.cos(s.mid), cy + r * Math.sin(s.mid), 0.6); },
      () => `${s.n}<br><b>${M.pc(s.w, 0)}</b>`, i === 0 ? "vec red" : i === 1 ? "vec blue" : 'mark')),
      mark("Puntaje FICO<br>300–850", () => V(cx, cy, 0.4), 'board'));
    ups.push(s => {
      t = M.turn(M.clk(s), segs.length);
      segs.forEach((g, i) => { const o = i === t.k ? 0.45 * env(t.u) : 0; g.m.position.set(cx + o * Math.cos(g.mid), cy + o * Math.sin(g.mid), 0); });
    });
  }

  // ---------- 3.2 an amortized loan: each payment split, and the balance ----------
  {
    const X = ST.loan, L = M.LOAN, rows = M.LS.rows;
    const A = paper(root, X - 3.5, [0, L.n], [0, 450], [5, 50], [12, 100], { W: 5.6, H: 4.6, oy: -2.3 });
    const R = paper(root, X + 3.7, [0, L.n], [0, 20], [5, 2], [12, 4], { W: 5.6, H: 4.6, oy: -2.3 });
    const pr = asm('lprin', root, { title: "Capital", sub: "la parte de cada pago que reduce el saldo" });
    const it = asm('lint', root, { title: "Interés", sub: `${M.pc(L.apr, 0)} APR ÷ 12 sobre el saldo que aún se debe` });
    const pB = rows.map(r => slab(pr, 'blue', `Mes ${r.k}: capital`)), iB = rows.map(r => slab(it, 'red', `Mes ${r.k}: interés`));
    const bl = asm('lbal', root, { title: "La balanza", sub: `${money(L.P)} al inicio, $0 después de ${L.n} pagos` });
    const bal = m => (m <= 0 ? L.P : rows[Math.min(L.n, Math.ceil(m)) - 1].bal + (Math.ceil(m) - m) * rows[Math.min(L.n, Math.ceil(m)) - 1].prin) / 1000;
    const cv = liveCurve(R, bl, { r: 0.04, pal: 'ink', name: "Balanza" }), ball = moved(dot(bl, { r: 0.13, pal: 'ink', name: "Saldo actual" }));
    let mm = 0;
    labels.push(...A.tickLabels({ xName: 'month', yName: "$ al mes" }), ...R.tickLabels({ xName: 'month', yName: "$ miles adeudados" }),
      mark(`payment ${money(M.LOAN_PAY, 2)}`, () => A.P(30, M.LOAN_PAY).add(V(0, 0.32, 0)), 'vec'),
      live(() => mm > 3 ? A.P(Math.min(mm, 54), M.LOAN_PAY - rows[Math.max(0, Math.ceil(mm) - 1)].int / 2).add(V(0.9, 0, 0.3)) : null, () => 'interest', "vec red"),
      live(() => mm > 3 ? A.P(Math.min(mm, 54) - 3, M.LOAN_PAY * 0.5) : null, () => 'principal', "vec blue"),
      live(() => R.P(mm, bal(mm)).add(V(0.7, 0.3, 0)), () => money(1000 * bal(mm)), 'vec'));
    ups.push(s => {
      mm = L.n * M.grow(M.clk(s), 0.04, 0.8);
      rows.forEach((r, i) => {
        const on = mm > i + 0.5;
        if (!on) { pB[i].visible = iB[i].visible = false; return; }
        bar(A, pB[i], r.k - 0.9, r.k - 0.1, 0, r.prin, 0.12); bar(A, iB[i], r.k - 0.9, r.k - 0.1, r.prin, M.LOAN_PAY, 0.12);
      });
      cv.set(bal, 0, Math.max(mm, 0.01)); putAt(R, ball, mm, bal(mm), 0.12);
    });
  }

  // ---------- 3.2 a credit card balance: the minimum payment against a fixed one ----------
  {
    const X = ST.card, C = M.CARD, B = paper(root, X, [0, 180], [0, 3.2], [12, 0.4], [24, 0.8]);
    const mn = asm('minpay', root, { title: "Pagar el mínimo", sub: `${M.pc(C.minPct, 0)} del saldo, al menos ${money(C.floor)}` });
    const fx = asm('fixpay', root, { title: `Pagando ${money(C.fixed)} al mes`, sub: "la misma cantidad cada mes hasta saldar la deuda" });
    const at = (p, m) => { const k = Math.min(Math.floor(m), p.length - 1), f = m - k; return (k + 1 < p.length ? p[k] + (p[k + 1] - p[k]) * f : p[k]) / 1000; };
    const cm = liveCurve(B, mn, { n: 240, r: 0.045, pal: 'red', name: "Saldo, pagando el mínimo" }), dm = moved(dot(mn, { r: 0.14, pal: 'red', name: "Mínimo: saldo actual" }));
    const cf = liveCurve(B, fx, { r: 0.04, pal: 'blue', name: `Saldo, pagando ${money(C.fixed)}` }), df = moved(dot(fx, { r: 0.13, pal: 'blue', name: `${money(C.fixed)} al mes: saldo actual` }));
    const pm = M.CARD_MIN.path, pf = M.CARD_FIX.path;
    let mm = 0;
    labels.push(...B.tickLabels({ xName: 'months', yName: "$ miles adeudados" }),
      live(() => mm > M.CARD_FIX.months ? B.P(M.CARD_FIX.months, 0).add(V(0.9, 0.35, 0)) : null, () => `saldado: ${M.CARD_FIX.months} meses`, "vec blue"),
      live(() => mm > 8 ? B.P(Math.min(mm, M.CARD_MIN.months), at(pm, Math.min(mm, M.CARD_MIN.months))).add(V(0, 0.4, 0)) : null, () => mm >= M.CARD_MIN.months ? `saldado: ${M.CARD_MIN.months} meses` : money(1000 * at(pm, mm)), "vec red"));
    ups.push(s => {
      mm = 180 * M.grow(M.clk(s), 0.04, 0.82);
      const a = Math.min(mm, M.CARD_MIN.months), b = Math.min(mm, M.CARD_FIX.months);
      cm.set(m => at(pm, m), 0, Math.max(a, 0.01)); cf.set(m => at(pf, m), 0, Math.max(b, 0.01));
      putAt(B, dm, a, at(pm, a), 0.14); putAt(B, df, b, at(pf, b), 0.13);
    });
  }

  // ---------- 3.2 better terms: down payment and credit score on the cost of a car ----------
  {
    const X = ST.terms, B = paper(root, X, [0, 3], [0, 36], [0, 4], [1, 4]);
    const dn = asm('down', root, { title: "Pago inicial", sub: "pagado con ahorros: menos que pedir prestado" });
    const bo = asm('borrowed', root, { title: "Monto prestado", sub: `el precio menos el pago inicial, reembolsado en ${M.CAR.n} meses` });
    const it = asm('tint', root, { title: "Intereses pagados", sub: "el costo de pedir prestado: menor con una mejor tasa o un préstamo más pequeño" });
    const segs = M.CAR_CASES.map(c => [slab(dn, 'dark', `${c.name}: pago inicial`), slab(bo, 'blue', `${c.name}: prestado`), slab(it, 'red', `${c.name}: interés`, 'hi')]);
    let g = [0, 0, 0];
    labels.push(...B.tickLabels({ yName: "miles de $", xTicks: false, xName: '' }),
      ...M.CAR_CASES.map((c, i) => mark(c.name.replace(', ', ',<br>'), () => B.P(i + 0.5, 0).add(V(0, -0.5, 0)), 'tick')),
      ...M.CAR_CASES.map((c, i) => live(() => g[i] > 0.9 ? B.P(i + 0.5, (M.CAR.price + c.int) / 1000).add(V(i ? 0 : 0.35, 0.55, 0)) : null, () => `${M.pc(c.r, 0)} APR<br>intereses ${money(c.int)}`, "vec red")));
    ups.push(s => {
      const u = M.runU(M.clk(s)), out = 1 - smooth(0.9, 0.99, u);
      M.CAR_CASES.forEach((c, i) => {
        g[i] = smooth(0.04 + 0.2 * i, 0.2 + 0.2 * i, u) * out;
        const d = c.down / 1000, p = M.CAR.price / 1000, top = (M.CAR.price + c.int) / 1000, h = g[i];
        bar(B, segs[i][0], i + 0.2, i + 0.8, 0, d * h); bar(B, segs[i][1], i + 0.2, i + 0.8, d * h, p * h); bar(B, segs[i][2], i + 0.2, i + 0.8, p * h, top * h);
        segs[i][0].visible &&= d > 0;
      });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
