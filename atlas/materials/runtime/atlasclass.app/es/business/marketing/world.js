// The figure for Marketing: one scene per idea along +x, the camera flying between them.
// Colour code: red the thing the page is about (the target customer, a leaked record, the target segment, the loyal
// customer's spending, the lit principle, a purchase, per-unit profit, revenue after a price rise, the indirect channel's
// goods); blue the second thing (demographic tags, the one-time customer, the decision being made, an outside change, the
// direct channel); paper, base, dark and ink the rest.
//   mix       a target customer in the middle; the four Ps on plinths around them, one raised each turn
//   data      customers → the sources of data → a store of records; late in the run the unsecured store leaks
//   seg       24 shoppers scattered, then sorted into four segments; the target segment red, its profile card rising
//   cac       graph paper: the year's acquisition costs stacked; a loyal and a one-time customer's spending, CAC dashed
//   decide    a buyer with four influences pointing in; a long rational path to a home, a short habitual one to a coffee
//   pattern   graph paper: twelve weeks of one household's purchases, a technology and then a law changing the pattern
//   cialdini  seven plinths around a shopper, one principle raised each turn
//   dfv       three translucent circles, desirable, feasible, viable; their overlap red
//   research  secondary sources stacked; primary methods on a board (opinions↔behavior, few↔many); an A/B test's bars
//   bias      a town of 60 in three groups; a sample of 10 drawn from one café, then in proportion
//   viz       one juice market as a bar chart, a stacked bar chart, a line graph and a pie chart
//   dev       six stages as plinths; the product travelling through them, from an idea to boxes shipped
//   plc       graph paper: sales over the product life cycle; beside it a brand and a generic on a shelf
//   price     graph paper: four strategies' prices against one per-unit cost line, profit red above it
//   power     graph paper, twice: revenue before and after the same 10% rise, for responsive and less responsive buyers
//   place     a maker, a direct road to customers and an indirect one through a wholesaler and a retailer
//   promo     a business, an audience, and the five tools of the promotional mix in turn; data flowing back
// Every loop closes on M.RUN (24 s): turns divide it, sweeps go out and back.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt, region } from '../kit.js';
import * as M from './model.js';

export const ST = { mix: 0, data: 50, seg: 92, cac: 132, decide: 174, pattern: 214, cialdini: 254, dfv: 292, research: 330, bias: 372, viz: 414, dev: 458, plc: 500, price: 542, power: 580, place: 622, promo: 664 };
const { smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const cap = s => s[0].toUpperCase() + s.slice(1);
const env = u => smooth(0, 0.15, u) * (1 - smooth(0.85, 1, u));   // a turn's rise and fall, so the next turn starts from rest
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const unitBox = box(1, 1, 1, 0.03);
// a block sized each frame with place(); moved by update, so the explode spring leaves it alone
function block(parent, pal, name, { tone = 'mid', opacity = 1 } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
const floor = (parent, x, y, w, d, name = "Piso", z = 0) => part(parent, box(w, 0.08, d, 0.02), { pal: 'board', tone: 'faint', name, pos: [x, y - 0.04, z] });
// a person: a paper pawn (body and head), as the history and government books draw people
function pawn(parent, { pal = 'paper', name = "Persona", s = 1, tone = 'mid' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.09 * s, 0.26 * s, 20, 0.05 * s), { pal, tone, name, pos: [0, 0.13 * s, 0] });
  part(g, new THREE.SphereGeometry(0.07 * s, 16, 12), { pal, tone, name, pos: [0, 0.33 * s, 0] });
  g.children.forEach(m => (m.userData.home = null));
  return g;
}
const paint = (g, pal) => g.children.forEach(m => (m.material = shadeMat(pal)));
const lerp3 = (a, b, t) => V().lerpVectors(a, b, t);
// a point along a hop from a to b, lifted h at the middle
const hop = (a, b, t, h) => lerp3(a, b, t).add(V(0, h * Math.sin(Math.PI * t), 0));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let seed = 20261114; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  // ---------- opener: the four Ps around one target customer ----------
  {
    const X = ST.mix, n = M.MIX.length;
    floor(root, X, 0, 16, 11);
    const tg = asm('target', root, { title: "El cliente objetivo", sub: "el comprador para quien se diseña la mezcla de marketing" });
    pawn(tg, { pal: 'red', name: "Cliente objetivo", s: 5, tone: 'hi' }).position.set(X, 0, 0);
    part(tg, cyl(1.4, 0.12, 40), { pal: 'paper', name: "Cliente objetivo", pos: [X, 0.06, 0] });
    const mx = asm('mix', root, { title: "Las cuatro P", sub: "producto, precio, plaza y promoción" });
    const at = M.MIX.map((_, i) => { const a = Math.PI * (0.25 + 0.5 * i) + Math.PI; return V(X + 5.2 * Math.cos(a), 0, 3.4 * Math.sin(a)); });
    const pl = M.MIX.map((m, i) => block(mx, 'base', cap(m.k)));
    const ln = M.MIX.map(m => rod(mx, { r: 0.05, pal: 'blue', name: `${cap(m.k)}, para el cliente` }));
    let t = M.mixNow(0);
    labels.push(...M.MIX.map((m, i) => live(() => at[i].clone().add(V(0, (i === t.k ? 1 + 1.6 * env(t.u) : 1) + 0.5, 0)), () => `<b>${cap(m.k)}</b>`)),
      live(() => V(X - 6.5, 3.6, -4.6), () => `<b>${cap(M.MIX[t.k].k)}</b> (${M.MIX[t.k].topic}): ${M.MIX[t.k].what}`, 'board'));
    ups.push(s => {
      t = M.mixNow(M.clk(s));
      pl.forEach((m, i) => { const h = 1 + (i === t.k ? 1.6 * env(t.u) : 0); place(m, at[i].x - 1.1, at[i].x + 1.1, 0, h, at[i].z - 1.1, at[i].z + 1.1); m.material = shadeMat(i === t.k ? 'paper' : 'base'); });
      ln.forEach((r, i) => { const on = i === t.k ? env(t.u) : 0; r.visible = on > 0.05; if (r.visible) setRod(r, at[i].clone().add(V(0, 1 + 1.6 * on, 0)), lerp3(at[i].clone().add(V(0, 1 + 1.6 * on, 0)), V(X, 1.7, 0), on)); });
    });
  }

  // ---------- 2.1 customer data: in from the sources, then out through a breach ----------
  {
    const X = ST.data, nS = M.SOURCES.length;
    floor(root, X, 0, 26, 10);
    const cu = asm('customers', root, { title: "Clientes", sub: "cada uno descrito con datos demográficos y psicográficos" });
    const who = Array.from({ length: 12 }, (_, i) => V(X - 11 + (i % 3) * 1.1, 0, -3 + Math.floor(i / 3) * 2));
    who.forEach(p => pawn(cu, { pal: 'paper', name: "Cliente", s: 3 }).position.copy(p));
    const sr = asm('sources', root, { title: "Fuentes de datos de clientes", sub: "herramientas digitales, investigación tradicional y datos comprados a otras empresas" });
    const cz = i => -3.9 + i * (7.8 / (nS - 1));
    const cards = M.SOURCES.map((s, i) => part(sr, box(2.6, 0.18, 0.7, 0.03), { pal: s.kind === 'bought' ? 'dark' : s.kind === 'traditional' ? 'base' : 'paper', name: cap(s.k), pos: [X - 2.5, 0.09, cz(i)] }));
    cards.forEach(m => (m.userData.home = null));
    const st = asm('store', root, { title: "El almacén de datos de clientes", sub: "registros reunidos y conservados por la empresa" });
    const disks = [0, 1, 2].map(j => part(st, cyl(1.5, 0.8, 40), { pal: 'paper', name: "Registros almacenados", pos: [X + 5, 0.45 + j * 0.95, 0], ex: [0, j * 0.6, 0] }));
    // records in flight: demographic (blue) and psychographic (red)
    const NR = 16, recs = Array.from({ length: NR }, (_, i) => { const m = part(sr, box(0.36, 0.08, 0.26, 0.02), { pal: i % 2 ? 'red' : 'blue', name: i % 2 ? "Registro psicográfico" : "Registro demográfico" }); m.userData.home = null; return m; });
    const lk = asm('leak', root, { title: "Una violación de datos", sub: "registros sustraídos de un almacén sin protección" });
    const NL = 10, out = Array.from({ length: NL }, () => { const m = part(lk, box(0.36, 0.08, 0.26, 0.02), { pal: 'red', tone: 'hi', name: "Registro filtrado" }); m.userData.home = null; return m; });
    let d = M.dataNow(0);
    labels.push(mark('customers', () => V(X - 10, 0, 4.3), 'board'), mark("el almacén", () => V(X + 5, 3.6, 0), 'board'),
      ...M.SOURCES.map((s, i) => live(() => (d.src === s && d.leak < 0.05 ? V(X - 2.5, 0.9, cz(i)) : null), () => `<b>${s.k}</b>`, 'mark')),
      mark('demographic', () => V(X + 1, 2.6, -4.3), "vec blue"), mark('psychographic', () => V(X + 1, 2.0, -4.3), "vec red"),
      live(() => (d.leak > 0.05 ? V(X + 9, 2.6, 0) : null), () => "violación: fraude, robo de identidad", "vec red"));
    const s0 = V(X + 5, 2.9, 0);
    ups.push(s => {
      d = M.dataNow(M.clk(s));
      const k = M.SOURCES.indexOf(d.src), mid = V(X - 2.5, 0.4, cz(k)), on = 1 - smooth(M.BREACH[0] - 0.04, M.BREACH[0], d.u);
      cards.forEach((m, i) => { m.position.y = 0.09 + (i === k && on > 0.5 ? 0.25 : 0); });
      recs.forEach((m, i) => {
        const p = M.frac(d.u * 6 + i / NR), a = who[i % who.length].clone().add(V(0, 1.2, 0));
        m.position.copy(p < 0.5 ? hop(a, mid, p * 2, 0.8) : hop(mid, s0, p * 2 - 1, 1.2)); sc(m, on * smooth(0, 0.08, p) * (1 - smooth(0.92, 1, p)));
      });
      out.forEach((m, i) => {
        const p = M.frac(d.u * 9 + i / NL), b = V(X + 11, 0.2, -2 + (i % 5));
        m.position.copy(hop(s0, b, p, 1.2)); m.rotation.z = p * 3; sc(m, d.leak * smooth(0, 0.1, p) * (1 - smooth(0.85, 1, p)));
      });
      disks[2].rotation.z = 0.12 * d.leak; disks[2].position.y = 0.45 + 2 * 0.95 + 0.2 * d.leak;
    });
  }

  // ---------- 2.1 segmentation: shoppers sorted by age and by why they ride; the target segment and its profile ----------
  {
    const X = ST.seg, cx = j => X - 3.6 + 7.2 * j, cz = i => -2.1 + 4.6 * i;   // columns: why they ride; rows: age
    const sh = asm('shoppers', root, { title: "Los compradores encuestados", sub: `${M.SEG_N} compradores en cuatro segmentos` });
    floor(sh, X, 0, 17, 10.5, "Piso");
    const tiles = M.SEGS.map((g, i) => part(i === M.TARGET ? root : sh, box(6.2, 0.1, 4, 0.03), { pal: 'base', name: `${M.SEG_AGE[g.age]}, ${M.SEG_RIDE[g.ride]}`, pos: [cx(g.ride), 0.05, cz(g.age)] }));
    const ts = asm('targetseg', root, { title: "El segmento objetivo", sub: `${M.SEG_AGE[0]} que ${M.SEG_RIDE[0]}` });
    ts.add(tiles[M.TARGET]); tiles[M.TARGET].userData.home = null;
    const ppl = [];
    M.SEGS.forEach((g, gi) => { for (let j = 0; j < g.n; j++) {
      const p = pawn(gi === M.TARGET ? ts : sh, { pal: 'paper', name: gi === M.TARGET ? "Joven que se desplaza al trabajo" : "Comprador", s: 3.2 });
      const home = V(cx(g.ride) - 2.2 + (j % 4) * 1.45, 0.1, cz(g.age) - 1 + Math.floor(j / 4) * 1.0);
      const start = V(X - 7 + rand() * 14, 0.1, -4 + rand() * 8);
      ppl.push({ p, home, start, gi });
    } });
    const pf = asm('profile', root, { title: "El perfil del cliente", sub: `${M.PROFILE.name}, ${M.PROFILE.age}: un cliente ficticio que representa al segmento` });
    const card = part(pf, box(4.2, 2.6, 0.12, 0.04), { pal: 'paper', name: "Perfil del cliente" }); card.userData.home = null;
    let g = M.segNow(0);
    labels.push(...M.SEG_RIDE.map((r, j) => live(() => (g.sort > 0.5 ? V(cx(j), 0.1, 5.1) : null), () => r, 'board')),
      ...M.SEG_AGE.map((a, i) => live(() => (g.sort > 0.5 ? V(X - 8.6, 0.1, cz(i)) : null), () => a, 'board')),
      live(() => (g.sort > 0.5 ? V(X, 0.1, -5.4) : null), () => "por qué andan en bicicleta: psicográfica · edad: demográfica", 'mark'),
      live(() => (g.pick > 0.5 ? card.position.clone().add(V(-1.9, 0.9, 0.1)) : null), () => `<b>${M.PROFILE.name}, ${M.PROFILE.age}</b><br>${M.PROFILE.lines.join('<br>')}`, 'mark'));
    ups.push(s => {
      g = M.segNow(M.clk(s));
      ppl.forEach(({ p, home, start, gi }) => { p.position.copy(lerp3(start, home, g.sort)); paint(p, gi === M.TARGET && g.pick > 0.5 ? 'red' : 'paper'); });
      tiles[M.TARGET].material = shadeMat(g.pick > 0.5 ? 'paper' : 'base');
      card.position.set(cx(0), 0.2 + 2.6 * g.pick, cz(0) - 2.6); card.visible = g.pick > 0.02; card.scale.setScalar(Math.max(g.pick, 1e-3));
    });
  }

  // ---------- 2.1 relationships: the costs of acquiring customers, and what a customer spends over time ----------
  {
    const X = ST.cac;
    const A = graphBoard(root, { at: [X - 13, -3.4, 0], x: [0, 3], y: [0, 12], unit: [1.4, 0.6], grid: [0, 2], ticks: [1, 2] });
    const co = asm('costs', root, { title: "Costos de adquisición", sub: `publicidad, marketing y ventas: ${M.usd(M.ACQ_COST)} en el año` });
    const parts = [['advertising', M.ACQ.ads, 'dark'], ['marketing', M.ACQ.marketing, 'base'], ['sales', M.ACQ.sales, 'paper']];
    const seg = parts.map(([k, , pal]) => block(co, pal, cap(k)));
    const B = graphBoard(root, { at: [X - 4, -3.4, 0], x: [0, 5], y: [0, 400], unit: [2.6, 0.018], grid: [1, 50], ticks: [1, 100] });
    const ly = asm('loyal', root, { title: "Un cliente leal", sub: `${M.usd(M.YEAR_SPEND)} al año durante ${M.LTV.loyal} años: valor de por vida ${M.usd(M.LTV_LOYAL)}` });
    const lc = liveCurve(B, ly, { r: 0.06, pal: 'red', name: "Gasto del cliente leal" }), ld = dot(ly, { r: 0.16, pal: 'red', name: "Gastado hasta ahora" }); ld.userData.home = null;
    const on = asm('once', root, { title: "Un cliente de una sola compra", sub: `se va después de un año: valor de por vida ${M.usd(M.LTV_ONCE)}` });
    const oc = liveCurve(B, on, { r: 0.05, pal: 'blue', name: "Gasto del cliente de una sola compra" }), od = dot(on, { r: 0.14, pal: 'blue', name: "Gastado hasta ahora" }); od.userData.home = null;
    const cl = asm('cacline', root, { title: "Costo de adquisición de clientes", sub: `${M.usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} clientes = ${M.usd(M.CAC)}` });
    for (let x = 0; x < 5; x += 0.25) setRod(rod(cl, { r: 0.03, pal: 'ink', name: "CAC" }), B.P(x, M.CAC, 0.05), B.P(x + 0.15, M.CAC, 0.05));
    let t = 0, gr = 0;
    labels.push(...A.tickLabels({ xName: '', yName: "miles de $", xTicks: false, skipY: [12] }), ...B.tickLabels({ xName: 'years', yName: '$', skipY: [400] }),
      ...parts.map(([k], i) => live(() => (gr > 0.3 ? A.P(2.3, parts.slice(0, i).reduce((a, p) => a + p[1], 0) / 1000 + parts[i][1] / 2000) : null), () => k, 'mark')),
      live(() => (gr > 0.9 ? A.P(1.5, 11.2) : null), () => `${M.usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = <b>${M.usd(M.CAC)}</b>`, 'board'),
      mark(`CAC ${M.usd(M.CAC)}`, () => B.P(4.3, M.CAC + 25, 0.1), 'vec'),
      live(() => B.P(Math.min(t, M.LTV.loyal), M.spendAt(t, M.LTV.loyal) + 30, 0.1), () => M.usd(Math.round(M.spendAt(t, M.LTV.loyal))), "vec red"),
      live(() => (t > 1.2 ? B.P(Math.min(t, 5) - 0.1, M.spendAt(t, M.LTV.once) + 30, 0.1) : null), () => `one-time ${M.usd(M.LTV_ONCE)}`, "vec blue"));
    ups.push(s => {
      const c = M.clk(s), u = M.runU(c); t = M.ltvT(c); gr = smooth(0.02, 0.25, u) * (1 - smooth(0.92, 0.99, u));
      let y = 0; parts.forEach(([, v], i) => { const h = v / 1000 * smooth(i / 3, (i + 1) / 3, gr); const p = A.P(0.6, y), q = A.P(1.4, y + h); place(seg[i], p.x, q.x, p.y, q.y, 0.02, 0.5); seg[i].visible = h > 0.01; y += h; });
      lc.set(x => M.spendAt(x, M.LTV.loyal), 0, Math.max(t, 1e-3)); putAt(B, ld, t, M.spendAt(t, M.LTV.loyal), 0.08);
      oc.set(x => M.spendAt(x, M.LTV.once), 0, Math.max(t, 1e-3)); putAt(B, od, t, M.spendAt(t, M.LTV.once), 0.08);
      lc.visible = ld.visible = oc.visible = od.visible = t > 0.02;
    });
  }

  // ---------- 2.2 decisions: influences into the buyer; a long rational path and a short habitual one ----------
  {
    const X = ST.decide, me = V(X - 4, 0, 0);
    floor(root, X, 0, 22, 11);
    const by = asm('buyer', root, { title: "El consumidor", sub: "decidiendo qué comprar" });
    pawn(by, { pal: 'red', name: "Consumidor", s: 4.5, tone: 'hi' }).position.copy(me);
    const inf = asm('influences', root, { title: "Influencias en la compra", sub: M.INFLUENCES.map(f => f.k).join(', ') });
    const fat = M.INFLUENCES.map((_, i) => { const a = Math.PI * (0.25 + 0.5 * i); return V(me.x + 4.2 * Math.cos(a), 0, 3.4 * Math.sin(a)); });
    const fb = fat.map((p, i) => block(inf, 'base', cap(M.INFLUENCES[i].k)));
    const fa = arrow(inf, 'blue', { r: 0.07, head: 0.45, headR: 0.22, name: "Influencia" });
    const ra = asm('rational', root, { title: "El proceso racional", sub: M.RATIONAL.join(' → ') });
    const steps = M.RATIONAL.map((r, i) => part(ra, cyl(0.55, 0.16, 28), { pal: 'paper', name: cap(r), pos: [X + 0.5 + i * 2.1, 0.08, -2.6 - i * 0.2] }));
    part(ra, box(1.8, 1.2, 1.6, 0.04), { pal: 'paper', name: "Un hogar", pos: [X + 9.3, 0.6, -3.6] });
    part(ra, new THREE.ConeGeometry(1.4, 0.8, 4).rotateY(Math.PI / 4), { pal: 'base', name: "Un hogar", pos: [X + 9.3, 1.6, -3.6] });
    const hb = asm('habit', root, { title: "Una compra habitual", sub: "rutina: sin búsqueda, sin comparación" });
    part(hb, cyl(0.55, 0.16, 28), { pal: 'paper', name: "Hábito", pos: [X + 1.5, 0.08, 2.6] });
    part(hb, cyl(0.35, 0.9, 24, 0.28), { pal: 'paper', name: "Un café", pos: [X + 3.6, 0.45, 2.8] });
    const tok = dot(by, { r: 0.28, pal: 'blue', name: "La decisión" }); tok.userData.home = null;
    let d = M.decideNow(0);
    const lp = [me.clone().add(V(0.5, 0.5, -0.5)), ...steps.map(m => m.position.clone().add(V(0, 0.35, 0))), V(X + 9.3, 2.2, -3.6)];
    const sp = [me.clone().add(V(0.5, 0.5, 0.5)), V(X + 1.5, 0.45, 2.6), V(X + 3.6, 1.2, 2.8)];
    let at = -1;
    labels.push(...M.RATIONAL.map((r, i) => live(() => (at === i ? steps[i].position.clone().add(V(0, 1.4, 0)) : null), () => `<b>${r}</b>`, 'mark')),
      mark("una casa: racional", () => V(X + 9.3, 2.6, -3.6), 'board'), mark("un café: habitual", () => V(X + 3.6, 1.4, 3.6), 'board'),
      ...M.INFLUENCES.map((f, i) => live(() => fat[i].clone().add(V(0, 1.4 + (i === d.inf.k ? 1 : 0), 0)), () => `${i === d.inf.k ? '<b>' : ''}${f.k}${i === d.inf.k ? '</b>' : ''}`)),
      live(() => V(X - 10.5, 4.6, -3), () => `<b>${cap(M.INFLUENCES[d.inf.k].k)}</b>: ${M.INFLUENCES[d.inf.k].eg}`, 'board'));
    ups.push(s => {
      d = M.decideNow(M.clk(s));
      fb.forEach((m, i) => { const h = 0.8 + (i === d.inf.k ? env(d.inf.u) : 0); place(m, fat[i].x - 0.8, fat[i].x + 0.8, 0, h, fat[i].z - 0.8, fat[i].z + 0.8); m.material = shadeMat(i === d.inf.k ? 'paper' : 'base'); });
      const from = fat[d.inf.k].clone().add(V(0, 1.2, 0)), to = me.clone().add(V(0, 1.4, 0));
      setArrow(fa, from, to.sub(from).multiplyScalar(0.8), env(d.inf.u));
      // the long path takes most of its half; the habit is over in a moment
      const path = d.half ? sp : lp, q = d.half ? smooth(0.1, 0.3, d.v) : smooth(0.05, 0.85, d.v), n = path.length - 1, k = Math.min(Math.floor(q * n), n - 1), f = q * n - k;
      at = d.half ? -1 : k - 1 + (f > 0.5 ? 1 : 0);
      tok.position.copy(hop(path[k], path[k + 1], f, 0.5)); sc(tok, smooth(0, 0.04, d.v) * (1 - smooth(0.94, 1, d.v)));
    });
  }

  // ---------- 2.2 a purchasing pattern over twelve weeks ----------
  {
    const X = ST.pattern;
    const B = graphBoard(root, { at: [X - 8, -3.2, 0], x: [0, 12.5], y: [0, 3], unit: [1.45, 2.1], grid: [1, 1], ticks: [1, 1] });
    const rowY = r => 2.5 - r;
    const bs = asm('buys', root, { title: "Las compras", sub: "cuándo, con qué frecuencia y cuánto: el patrón de compra" });
    const dots = M.BUYS.map(([w, r, q]) => { const m = dot(bs, { r: 0.2 * Math.sqrt(q), pal: 'red', name: q > 1 ? `Semana ${w}: ${q} paquetes, ${M.ROWS[r]}` : `Semana ${w}: 1 paquete, ${M.ROWS[r]}` }); putAt(B, m, w, rowY(r), 0.25); m.userData.home = null; return m; });
    const ev = asm('events', root, { title: "Cambios externos", sub: "una nueva tecnología y luego una nueva ley" });
    M.EVENTS.forEach(([w]) => setRod(rod(ev, { r: 0.05, pal: 'blue', name: "Un cambio externo" }), B.P(w, 0, 0.1), B.P(w, 3, 0.1)));
    const cur = rod(root, { r: 0.03, pal: 'ink', name: "Esta semana" });
    let w = 0;
    labels.push(...Array.from({ length: M.WEEKS }, (_, i) => mark(`${i + 1}`, () => B.P(i + 1, 0).add(V(0, -0.4, 0)), 'mark')),
      mark('week', () => B.P(12.5, 0).add(V(0.9, -0.4, 0)), 'axis'),
      ...M.ROWS.map((r, i) => mark(r, () => B.P(0, rowY(i)).add(V(-0.25, 0, 0)), 'tick')),
      ...M.EVENTS.map(([x, , kind, short]) => mark(`<b>${kind}</b>: ${short}`, () => B.P(x, 3).add(V(0, kind === 'legal' ? 1.2 : 0.55, 0)), "vec blue")),
      ...M.BUYS.map(([wk, r, q], i) => ({ cls: 'mark', html: `${q}`, at: () => (w >= wk ? B.P(wk, rowY(r)).add(V(0, 0.6, 0.3)) : null) })));
    ups.push(s => {
      w = M.weekAt(M.clk(s));
      setRod(cur, B.P(w, 0, 0.15), B.P(w, 3, 0.15));
      dots.forEach((m, i) => sc(m, smooth(M.BUYS[i][0] - 0.3, M.BUYS[i][0], w)));
    });
  }

  // ---------- 2.2 Cialdini's seven principles around a shopper ----------
  {
    const X = ST.cialdini, n = M.CIALDINI.length;
    floor(root, X, 0, 20, 11);
    const sp = asm('shopper', root, { title: "El comprador", sub: "la persona a la que apunta una táctica" });
    pawn(sp, { pal: 'paper', name: "Comprador", s: 4.5 }).position.set(X, 0, 1.6);
    const pr = asm('principles', root, { title: "Principios de influencia", sub: M.CIALDINI.map(p => p.k).join(', ') });
    const at = M.CIALDINI.map((_, i) => { const a = Math.PI * (1.08 + 0.84 * i / (n - 1)); return V(X + 7.4 * Math.cos(a), 0, 1.6 + 5.2 * Math.sin(a)); });
    const pl = at.map((p, i) => block(pr, 'base', cap(M.CIALDINI[i].k)));
    const ar = arrow(pr, 'red', { r: 0.07, head: 0.45, headR: 0.22, name: "La táctica" });
    let t = M.cialNow(0);
    labels.push(...M.CIALDINI.map((p, i) => live(() => at[i].clone().add(V(0, 1.3 + (i === t.k ? 1.8 * env(t.u) : 0), 0)), () => `${i === t.k ? '<b>' : ''}${p.k}${i === t.k ? '</b>' : ''}`)),
      live(() => V(X - 6, 0.2, 4.6), () => `<b>${cap(M.CIALDINI[t.k].k)}</b>: ${M.CIALDINI[t.k].rule}<br>${M.CIALDINI[t.k].tactic}`, 'board'));
    ups.push(s => {
      t = M.cialNow(M.clk(s)); const e = env(t.u);
      pl.forEach((m, i) => { const h = 0.9 + (i === t.k ? 1.8 * e : 0); place(m, at[i].x - 0.75, at[i].x + 0.75, 0, h, at[i].z - 0.75, at[i].z + 0.75); m.material = shadeMat(i === t.k ? 'red' : 'base'); });
      const from = at[t.k].clone().add(V(0, 0.9 + 1.8 * e, 0)), to = V(X, 1.5, 1.6);
      setArrow(ar, from, to.sub(from).multiplyScalar(0.82 * smooth(0.15, 0.4, t.u)), e);
    });
  }

  // ---------- 2.3 desirable, feasible, viable ----------
  {
    const X = ST.dfv, R = 3.1, off = 1.9;
    const at = [0, 1, 2].map(i => { const a = Math.PI / 2 + i * 2 * Math.PI / 3; return V(X + off * Math.cos(a), 0, -off * Math.sin(a)); });
    floor(root, X, 0, 15, 13);
    const ci = asm('circles', root, { title: "Deseable, factible, viable", sub: "tres pruebas de un producto nuevo" });
    const pals = ['blue', 'dark', 'base'], ops = [0.35, 0.35, 0.7];
    const discs = at.map((p, i) => { const m = part(ci, cyl(R, 0.12, 64), { pal: pals[i], name: cap(M.DFV[i].k), mat: shadeMat(pals[i], { opacity: ops[i] }), pos: [p.x, 0.1 + 0.02 * i, p.z] }); m.userData.home = null; return m; });
    const ov = asm('overlap', root, { title: "El solapamiento", sub: "un producto que vale la pena lanzar" });
    const core = part(ov, cyl(0.7, 0.3, 40), { pal: 'red', tone: 'hi', name: "Deseable, factible y viable" }); core.userData.home = null;
    let t = M.dfvNow(0);
    labels.push(...M.DFV.map((d, i) => live(() => at[i].clone().multiplyScalar(1).add(at[i].clone().sub(V(X, 0, 0)).multiplyScalar(1.15)).add(V(0, 0.5 + (i === t.k ? 0.8 * env(t.u) : 0), 0)), () => `<b>${d.k}</b>`, 'board')),
      live(() => V(X - 5.5, 0.2, -6.2), () => (t.k < 3 ? `<b>${cap(M.DFV[t.k].k)}</b>: ${M.DFV[t.k].test}` : "<b>los tres</b>: vale la pena comprometer recursos"), 'board'));
    ups.push(s => {
      t = M.dfvNow(M.clk(s)); const e = env(t.u);
      discs.forEach((m, i) => { m.position.y = 0.1 + 0.02 * i + (i === t.k ? 0.7 * e : 0); });
      const g = t.k === 3 ? e : 0; core.position.set(X, 0.75 + 0.8 * g, 0); core.scale.set(1 + 0.4 * g, 1 + 3 * g, 1 + 0.4 * g);
    });
  }

  // ---------- 2.3 secondary sources, primary methods, and an A/B test ----------
  {
    const X = ST.research;
    floor(root, X, 0, 24, 12);
    const se = asm('secondary', root, { title: "Fuentes secundarias", sub: "publicaciones y bases de datos gubernamentales, comerciales y académicas" });
    [[2.4, 0.5, 1.8], [2.2, 0.4, 1.6], [2.6, 0.6, 1.9], [2.0, 0.35, 1.5], [2.3, 0.45, 1.7]].reduce((y, [w, h, d], i) => { part(se, box(w, h, d, 0.04), { pal: i % 2 ? 'paper' : 'base', name: ["Datos gubernamentales", "Informe del sector", "Estudio académico", "Publicación especializada", "Base de datos"][i], pos: [X - 10.5, y + h / 2, (i % 2 ? 0.2 : -0.1)], ex: [0, i * 0.5, 0] }); return y + h; }, 0);
    const mt = asm('methods', root, { title: "Métodos de investigación primaria", sub: "ubicados según los datos que dan" });
    const BX = X - 1.6, mx = x => BX - 3.6 + 7.2 * x, mz = z => -2.8 + 5.6 * z;
    part(mt, box(9, 0.1, 7.4, 0.03), { pal: 'board', tone: 'lo', name: "De las opiniones a la conducta; de pocos a muchos", pos: [BX, 0.05, 0] });
    const tk = M.METHODS.map(m => block(mt, 'paper', cap(m.k)));
    const hy = asm('hyp', root, { title: "La hipótesis", sub: "el envío gratis vende mejor que un descuento" });
    part(hy, box(4.2, 0.12, 1.4, 0.03), { pal: 'paper', name: "Hipótesis", pos: [X + 8, 0.06, 4.2] });
    const B = graphBoard(root, { at: [X + 5.6, 0, -1], x: [0, 2], y: [0, 8], unit: [2.4, 0.6], grid: [0, 1], ticks: [1, 2] });
    const ab = asm('abbars', root, { title: "La prueba A/B", sub: `${M.AB.visitors.toLocaleString('en-US')} visitantes a cada versión` });
    const ba = block(ab, 'dark', `Versión A: ${M.pct(M.AB_RATE.A)}`), bb = block(ab, 'red', `Versión B: ${M.pct(M.AB_RATE.B)}`);
    let t = M.methNow(0), g = 0;
    labels.push(mark('secondary', () => V(X - 10.5, 2.9, 0), 'vec'), mark('primary', () => V(BX, 0.1, -4.6), 'vec'),
      mark('opinions', () => V(BX - 3.6, 0.1, 4.4), 'mark'), mark('behavior', () => V(BX + 3.6, 0.1, 4.4), 'mark'),
      mark("pocas, a fondo", () => V(BX - 4.7, 0.1, mz(0)), 'tick'), mark('many', () => V(BX - 4.7, 0.1, mz(1)), 'tick'),
      ...M.METHODS.map((m, i) => live(() => (i === t.k ? V(mx(m.x), 2.6, mz(m.z)) : null), () => `<b>${m.k}</b>`)),
      ...B.tickLabels({ xName: '', yName: "pedidos por visitante (%)", xTicks: false }),
      mark('A', () => B.P(0.5, 0).add(V(0, -0.45, 0.3)), 'mark'), mark('B', () => B.P(1.5, 0).add(V(0, -0.45, 0.3)), 'mark'),
      live(() => (g > 0.9 ? B.P(0.5, 100 * M.AB_RATE.A).add(V(0, 0.4, 0.4)) : null), () => M.pct(M.AB_RATE.A), 'vec'),
      live(() => (g > 0.9 ? B.P(1.5, 100 * M.AB_RATE.B).add(V(0, 0.4, 0.4)) : null), () => M.pct(M.AB_RATE.B), "vec red"),
      mark("hipótesis: B vende más", () => V(X + 8, 0.2, 4.2), 'mark'));
    ups.push(s => {
      const c = M.clk(s); t = M.methNow(c); g = M.abG(c);
      tk.forEach((m, i) => { const h = 0.5 + (i === t.k ? 1.4 * env(t.u) : 0), p = M.METHODS[i]; place(m, mx(p.x) - 0.45, mx(p.x) + 0.45, 0.1, 0.1 + h, mz(p.z) - 0.45, mz(p.z) + 0.45); m.material = shadeMat(i === t.k ? 'paper' : 'base'); });
      const a0 = B.P(0.2, 0), a1 = B.P(0.8, 100 * M.AB_RATE.A * g), b0 = B.P(1.2, 0), b1 = B.P(1.8, 100 * M.AB_RATE.B * g);
      place(ba, a0.x, a1.x, a0.y, Math.max(a1.y, a0.y + 0.01), -0.98, -0.5); place(bb, b0.x, b1.x, b0.y, Math.max(b1.y, b0.y + 0.01), -0.98, -0.5);
      ba.visible = bb.visible = g > 0.01;
    });
  }

  // ---------- 2.3 sampling: a town of 60 and two samples of 10 ----------
  {
    const X = ST.bias, cols = 10, pals = ['paper', 'blue', 'dark'];
    floor(root, X, 0, 26, 10);
    const tw = asm('town', root, { title: "Los clientes del pueblo", sub: M.POP.map(p => `${p.n} ${p.k}`).join(', ') });
    const spots = [];
    M.POP.forEach((p, gi) => { const c0 = M.POP.slice(0, gi).reduce((a, q) => a + q.n, 0) / 6; for (let j = 0; j < p.n; j++) {
      const at = V(X - 12 + (c0 + Math.floor(j / 6)) * 1.1, 0, -3 + (j % 6) * 1.2);
      spots.push({ gi, at, p: pawn(tw, { pal: pals[gi], name: cap(p.k), s: 2.8 }) }); spots.at(-1).p.position.copy(at);
    } });
    const cafe = part(tw, box(1.6, 1.2, 1.4, 0.05), { pal: 'red', name: "Cafetería del campus", pos: [X - 13.6, 0.6, -3.6] });
    const sa = asm('sample', root, { title: "La muestra", sub: `${M.SAMPLE} personas encuestadas` });
    part(sa, box(7.4, 0.12, 2.6, 0.03), { pal: 'paper', name: "Muestra", pos: [X + 7.5, 0.06, 0] });
    // which town spots each sample takes: the café's nearest (students first), or each group in proportion
    const pickFrom = counts => counts.flatMap((n, gi) => spots.filter(x => x.gi === gi).slice(0, n));
    const picks = [pickFrom(M.SKEWED), pickFrom(M.FAIR)];
    const sp = Array.from({ length: M.SAMPLE }, () => pawn(sa, { pal: 'paper', name: "Encuestados", s: 2.8 }));
    let st = M.sampNow(0);
    labels.push(...M.POP.map((p, gi) => mark(p.k, () => { const xs = spots.filter(x => x.gi === gi).map(x => x.at.x); return V((Math.min(...xs) + Math.max(...xs)) / 2, 0.1, 4.3); }, 'mark')),
      mark("cafetería del campus", () => V(X - 13.6, 1.8, -3.6), "vec red"),
      live(() => V(X + 4, 1.6, -1.7), () => (st.half ? "<b>muestra justa</b>: en proporción" : "<b>muestra de la cafetería</b>: sesgada"), 'board'),
      live(() => V(X + 7.5, 0.1, 2.2), () => M.POP.map((p, i) => `${p.k} ${(st.half ? M.FAIR : M.SKEWED)[i]}`).join(' · '), 'mark'));
    ups.push(s => {
      st = M.sampNow(M.clk(s));
      const pk = picks[st.half];
      spots.forEach(x => sc(x.p, pk.includes(x) && st.g > 0.05 ? 0.001 : 1));
      sp.forEach((p, i) => { const from = pk[i].at, to = V(X + 4.2 + i * 0.73, 0.12, 0); p.position.copy(hop(from, to, st.g, 2)); paint(p, pals[pk[i].gi]); sc(p, st.g > 0.05 ? 1 : 0.001); });
    });
  }

  // ---------- 2.3 four charts of one juice market ----------
  {
    const X = ST.viz, w = 8.6;
    const B1 = graphBoard(root, { at: [X - 13.5, 0.9, 0], x: [0, 4], y: [0, 450], unit: [2.2, 0.009], grid: [0, 100], ticks: [1, 100] });
    const B2 = graphBoard(root, { at: [X + 2.4, 0.9, 0], x: [0, 4], y: [0, 350], unit: [1.6, 0.0115], grid: [0, 50], ticks: [1, 100] });
    const B3 = graphBoard(root, { at: [X - 13.5, -7.4, 0], x: [0, 4], y: [0, 4500], unit: [2.2, 0.0009], grid: [0, 1000], ticks: [1, 1000] });
    const ba = asm('bar', root, { title: "Gráfica de barras", sub: M.VIZ[0].what }), st = asm('stacked', root, { title: "Gráfica de barras apiladas", sub: M.VIZ[1].what });
    const ln = asm('line', root, { title: "Gráfica de líneas", sub: M.VIZ[2].what }), pi = asm('pie', root, { title: "Gráfica circular", sub: M.VIZ[3].what });
    const bars = M.RIVALS.map(([k], i) => block(ba, i === 1 ? 'red' : 'paper', k));
    const LP = ['paper', 'red', 'dark'];
    const stk = M.YEARS.map(y => M.LINES.map(([k], j) => block(st, LP[j], `${y}: ${k}`)));
    const lc = liveCurve(B3, ln, { r: 0.05, pal: 'blue', name: "Clientes" }), lds = M.CUSTOMERS.map((v, i) => { const d = dot(ln, { r: 0.13, pal: 'blue', name: `${M.YEARS[i]}: ${v.toLocaleString('en-US')}` }); d.userData.home = null; return d; });
    // the pie: wedges of a disc facing the reader, ours (red) pulled out
    const PC = V(X + 6.6, -5.0, 0), wedges = []; let a0 = Math.PI / 2;
    M.SHARE.forEach(([k, v], i) => { const g = new THREE.CylinderGeometry(2.4, 2.4, 0.3, 48, 1, false, a0, v * 2 * Math.PI); g.rotateX(Math.PI / 2); const m = part(pi, g, { pal: i === 1 ? 'red' : ['paper', 'red', 'base', 'dark'][i], name: `${k}: ${M.pct(v)}` }); m.userData.home = null; m.position.copy(PC); wedges.push({ m, mid: a0 + v * Math.PI }); a0 += v * 2 * Math.PI; });
    let t = M.vizNow(0);
    const xi = i => i + 0.5;
    labels.push(...B1.tickLabels({ xName: '', yName: "ingresos ($ miles)", xTicks: false }), ...B2.tickLabels({ xName: '', yName: "nuestras ventas ($ miles)", xTicks: false }), ...B3.tickLabels({ xName: '', yName: 'customers', xTicks: false }),
      ...M.RIVALS.map(([k], i) => mark(k.replace(' (ours)', ''), () => B1.P(xi(i), 0).add(V(0, -0.45, 0.2)), 'mark')),
      ...M.YEARS.map((y, i) => mark(`${y}`, () => B2.P(xi(i), 0).add(V(0, -0.45, 0.2)), 'mark')), ...M.YEARS.map((y, i) => mark(`${y}`, () => B3.P(xi(i), 0).add(V(0, -0.45, 0.2)), 'mark')),
      ...M.LINES.map(([k], j) => mark(k, () => B2.P(4.05, M.LINES.slice(0, j).reduce((a, [, v]) => a + v[3], 0) + M.LINES[j][1][3] / 2).add(V(1.1, 0, 0)), 'mark')),
      ...wedges.map(({ mid }, i) => mark(`${M.SHARE[i][0].replace(' (ours)', '')} ${M.pct(M.SHARE[i][1])}`, () => PC.clone().add(V(3.9 * Math.sin(mid), -3.2 * Math.cos(mid), 0.3)), 'mark')),
      ...M.VIZ.map((v, i) => live(() => [B1.P(0, 450), B2.P(0, 350), B3.P(0, 4500), PC.clone().add(V(-2.4, 3.3, 0))][i].add(V(0.1, 0.75, 0)), () => (i === t.k ? `<b>${v.k}</b>` : v.k), 'board')));
    ups.push(s => {
      t = M.vizNow(M.clk(s)); const grow = i => (i === t.k ? 0.15 + 0.85 * smooth(0, 0.35, t.u) : 1);
      M.RIVALS.forEach(([, v], i) => { const p = B1.P(xi(i) - 0.3, 0), q = B1.P(xi(i) + 0.3, v * grow(0)); place(bars[i], p.x, q.x, p.y, q.y, 0.02, 0.4); });
      M.YEARS.forEach((_, i) => { let y = 0; M.LINES.forEach(([, v], j) => { const h = v[i] * grow(1), p = B2.P(xi(i) - 0.3, y), q = B2.P(xi(i) + 0.3, y + h); place(stk[i][j], p.x, q.x, p.y, q.y, 0.02, 0.4); y += h; }); });
      const n = 3 * grow(2);
      lc.set(x => { const k = Math.min(Math.floor(x - 0.5), 2), f = x - 0.5 - k; return M.CUSTOMERS[k] + (M.CUSTOMERS[k + 1] - M.CUSTOMERS[k]) * f; }, 0.5, 0.5 + Math.max(n, 1e-3));
      lds.forEach((d, i) => { putAt(B3, d, xi(i), M.CUSTOMERS[i], 0.08); sc(d, i <= n + 1e-6 ? 1 : 0.001); });
      wedges.forEach(({ m, mid }, i) => { const o = i === 1 ? 0.5 * (t.k === 3 ? env(t.u) : 0.4) : 0; m.position.set(PC.x + o * Math.sin(mid), PC.y - o * Math.cos(mid), PC.z); });
    });
  }

  // ---------- 2.4 the six stages, and the product travelling through them ----------
  {
    const X = ST.dev, n = M.STAGES.length, sx = i => X - 8.5 + i * 3.4;
    floor(root, X, 0, 24, 9);
    const sg = asm('stages', root, { title: "Desarrollo de productos", sub: M.STAGES.map(s => s.k).join(' → ') });
    const pl = M.STAGES.map(s => block(sg, 'base', cap(s.k)));
    const pv = asm('mvp', root, { title: "El producto", sub: "una idea, un MVP, un prototipo, un producto con un mensaje, unidades terminadas" });
    const idea = dot(pv, { r: 0.45, pal: 'red', name: "Una idea" }); idea.userData.home = null;
    const mvp = block(pv, 'red', "Producto mínimo viable"), proto = block(pv, 'red', "Prototipo"), tag = block(pv, 'blue', "Propuesta de valor");
    const units = Array.from({ length: 6 }, () => block(pv, 'red', "Unidad terminada"));
    const cus = asm('launchbuyers', root, { title: "El segmento objetivo", sub: "los clientes a quienes se dirige el marketing del lanzamiento" });
    const cp = [0, 1, 2].map(i => V(X + 10.6, 0, -1.6 + i * 1.6)); cp.forEach(p => pawn(cus, { pal: 'paper', name: "Cliente", s: 3.2 }).position.copy(p));
    let t = M.devNow(0);
    labels.push(...M.STAGES.map((s, i) => live(() => V(sx(i), 0.1, 2.3), () => `${i === t.k ? '<b>' : ''}${i + 1}. ${s.k}${i === t.k ? '</b>' : ''}`, 'mark')),
      live(() => V(X - 10, 4.6, -2), () => `<b>${cap(M.STAGES[t.k].k)}</b>: ${M.STAGES[t.k].focus}`, 'board'),
      live(() => (t.k === 1 ? V(sx(1), 2.6, 0) : null), () => 'MVP', "vec red"));
    ups.push(s => {
      t = M.devNow(M.clk(s)); const e = env(t.u), top = 1 + 0.5 * e;
      pl.forEach((m, i) => { const h = i === t.k ? top : 1; place(m, sx(i) - 1.3, sx(i) + 1.3, 0, h, -1.3, 1.3); m.material = shadeMat(i === t.k ? 'paper' : 'base'); });
      const x = sx(t.k), y = top;
      sc(idea, t.k === 0 ? e : 0.001); idea.position.set(x, y + 0.6, 0);
      mvp.visible = t.k === 1 && e > 0.02; place(mvp, x - 0.4 * e, x + 0.4 * e, y, y + 0.6 * e, -0.3, 0.3);
      proto.visible = (t.k === 2 || t.k === 3) && e > 0.02; place(proto, x - 0.6 * e, x + 0.6 * e, y, y + 1.0 * e, -0.5, 0.5);
      tag.visible = t.k === 3 && e > 0.02; place(tag, x + 0.6, x + 0.62 + 0.5 * e, y + 0.3, y + 0.8, -0.2, 0.2);
      units.forEach((m, i) => {
        const prod = t.k === 4, go = t.k === 5, k = Math.min(Math.floor(i / 2), 2);
        m.visible = (prod && e * 6 > i) || (go && e > 0.02);
        const home = V(x - 0.5 + (i % 2) * 1.0, y + 0.3 + Math.floor(i / 2) * 0.62, 0), dest = cp[k].clone().add(V(0.8, 0.3 + (i % 2) * 0.6, 0));
        const p = go ? hop(V(sx(4) - 0.5 + (i % 2), 1.3 + Math.floor(i / 2) * 0.62, 0), dest, smooth(0.15, 0.7, t.u), 1.5) : home;
        place(m, p.x - 0.4, p.x + 0.4, p.y - 0.3, p.y + 0.3, -0.4, 0.4);
      });
    });
  }

  // ---------- 2.4 the product life cycle; a brand and a generic ----------
  {
    const X = ST.plc;
    const B = graphBoard(root, { at: [X - 14, -3.4, 0], x: [0, 10], y: [0, 100], unit: [2, 0.075], grid: [1, 20], ticks: [1, 20] });
    const cy = asm('cycle', root, { title: "El ciclo de vida del producto", sub: "introducción, crecimiento, madurez, declive" });
    curve(B, cy, M.sales, 0, 10, { r: 0.04, pal: 'ink', name: "Ventas" });
    const area = region(B, cy, { pal: 'red', opacity: 0.22, name: "Ventas hasta ahora" });
    const pt = dot(cy, { r: 0.2, pal: 'red', name: "Ventas ahora" }); pt.userData.home = null;
    M.PHASES.slice(1).forEach(p => { for (let y = 0; y < 100; y += 8) setRod(rod(cy, { r: 0.02, pal: 'dark', tone: 'lo', name: "Límite de etapa" }), B.P(p.from, y, 0.02), B.P(p.from, y + 5, 0.02)); });
    // the shelf: a brand (red label) and a generic beside it
    part(root, box(6, 0.25, 2.4, 0.03), { pal: 'base', name: "Estante", pos: [X + 11, 0, 0] });
    const br = asm('brand', root, { title: "Una marca", sub: `un nombre y un símbolo que generan lealtad: ${M.usd(M.BRAND.brand)}` });
    part(br, cyl(0.85, 2.6, 36), { pal: 'paper', name: "Frasco de marca", pos: [X + 9.6, 1.42, 0] });
    part(br, cyl(0.88, 1.0, 36), { pal: 'red', name: "Etiqueta de marca", pos: [X + 9.6, 1.5, 0] });
    const ge = asm('generic', root, { title: "Un genérico", sub: `el mismo tipo de producto, sin marca: ${M.usd(M.BRAND.generic)}` });
    part(ge, cyl(0.85, 2.6, 36), { pal: 'paper', name: "Frasco genérico", pos: [X + 12.4, 1.42, 0] });
    part(ge, cyl(0.88, 1.0, 36), { pal: 'base', name: "Etiqueta sencilla", pos: [X + 12.4, 1.5, 0] });
    let t = 0;
    labels.push(...B.tickLabels({ xName: 'years', yName: "ventas (miles de unidades al año)", skipY: [100] }),
      ...M.PHASES.map(p => mark(p.k, () => B.P((p.from + p.to) / 2, 108), 'mark')),
      live(() => B.P(t, M.sales(t) + 8, 0.1), () => `<b>${M.phaseAt(t).k}</b>`, "vec red"),
      mark(`brand ${M.usd(M.BRAND.brand)}`, () => V(X + 9.6, 3.4, 0), 'mark'), mark(`generic ${M.usd(M.BRAND.generic)}`, () => V(X + 12.4, 4.1, 0), 'mark'));
    ups.push(s => {
      t = M.plcT(M.clk(s));
      area.set(() => 0, M.sales, 0, Math.max(t, 1e-3)); putAt(B, pt, t, M.sales(t), 0.08);
    });
  }

  // ---------- 2.5 four prices against one per-unit cost ----------
  {
    const X = ST.price, n = M.STRATS.length;
    const B = graphBoard(root, { at: [X - 7, -3.4, 0], x: [0, 4.4], y: [0, 32], unit: [3.2, 0.24], grid: [0, 4], ticks: [1, 4] });
    const uc = asm('unitcost', root, { title: "Costo por unidad", sub: `${M.usd(M.UNIT)} para fabricar y entregar una botella` });
    setRod(rod(uc, { r: 0.05, pal: 'ink', name: "Costo por unidad" }), B.P(0, M.UNIT, 0.5), B.P(4.4, M.UNIT, 0.5));
    const pb = asm('pricebar', root, { title: "El precio que fija cada estrategia", sub: M.STRATS.map(s => s.k).join(', ') });
    const base = M.STRATS.map(s => block(pb, 'paper', cap(s.k))), top = M.STRATS.map(s => block(pb, 'red', `${cap(s.k)}: ganancia por unidad`));
    const loss = block(pb, 'red', "Penetración: una pérdida en cada unidad", { opacity: 0.35 });
    const later = rod(pb, { r: 0.04, pal: 'blue', name: `Precio posterior, ${M.usd(M.PEN.later)}` });
    let t = M.priceNow(0);
    const xi = i => 0.2 + i * 1.05 + 0.4;
    labels.push(...B.tickLabels({ xName: '', yName: "precio ($)", xTicks: false }),
      ...M.STRATS.map((s, i) => mark(s.k, () => B.P(xi(i), 0).add(V(0, -0.5, 0.3)), 'mark')),
      mark(`costo por unidad ${M.usd(M.UNIT)}`, () => B.P(4.4, M.UNIT).add(V(1.6, 0, 0)), 'vec'),
      ...M.STRATS.map((s, i) => live(() => B.P(xi(i), (i === t.k ? s.price * smooth(0, 0.3, t.u) : s.price) + 1.6, 0.4), () => (i === t.k ? `<b>${M.usd(s.price)}</b>` : M.usd(s.price)), 'vec')),
      live(() => (t.k === 3 ? B.P(xi(3), M.PEN.later + 1.4, 0.4) : null), () => `later ${M.usd(M.PEN.later)}`, "vec blue"),
      live(() => B.P(0, 32).add(V(0.2, 0.7, 0)), () => `<b>${M.STRATS[t.k].k}</b>: ${M.STRATS[t.k].why}`, 'board'));
    ups.push(s => {
      t = M.priceNow(M.clk(s));
      M.STRATS.forEach((st, i) => {
        const P = i === t.k ? st.price * (0.05 + 0.95 * smooth(0, 0.3, t.u)) : st.price, lo = Math.min(P, M.UNIT), a = B.P(xi(i) - 0.4, 0), b = B.P(xi(i) + 0.4, lo), c = B.P(xi(i) + 0.4, P);
        place(base[i], a.x, b.x, a.y, b.y, 0.02, 0.45);
        top[i].visible = P > M.UNIT + 0.01; if (top[i].visible) place(top[i], a.x, b.x, b.y, c.y, 0.02, 0.45);
        if (i === 3) { loss.visible = P < M.UNIT - 0.01; place(loss, a.x, b.x, B.P(0, P).y, B.P(0, M.UNIT).y, 0.02, 0.45); }
      });
      later.visible = t.k === 3; setRod(later, B.P(xi(3) - 0.5, M.PEN.later, 0.5), B.P(xi(3) + 0.5, M.PEN.later, 0.5));
    });
  }

  // ---------- 2.5 the same price rise to responsive and less responsive customers ----------
  {
    const X = ST.power;
    const mk = (ox, key, title, sub, Q1) => {
      const B = graphBoard(root, { at: [ox, -3.2, 0], x: [0, 1200], y: [0, 26], unit: [0.0068, 0.25], grid: [200, 2], ticks: [200, 4] });
      const g = asm(key, root, { title, sub });
      const before = block(g, 'dark', "Ingresos antes", { opacity: 0.35 }), after = block(g, 'red', "Ingresos después", { opacity: 0.55 });
      const p0 = B.P(0, 0), p1 = B.P(M.POW.Q0, M.POW.P0); place(before, p0.x, p1.x, p0.y, p1.y, 0.02, 0.1);
      return { B, after, Q1 };
    };
    const L = mk(X - 10, 'revel', "Clientes sensibles (elásticos)", `una subida del 10%: ${M.POW.Q0} → ${M.POW.elastic} unidades`, M.POW.elastic);
    const R = mk(X + 1.5, 'revin', "Clientes menos sensibles (inelásticos)", `una subida del 10%: ${M.POW.Q0} → ${M.POW.inelastic} unidades`, M.POW.inelastic);
    let g = 0;
    for (const [S, rev, name] of [[L, () => M.REV.elastic, "clientes sensibles"], [R, () => M.REV.inelastic, "clientes menos sensibles"]])
      labels.push(...S.B.tickLabels({ xName: 'units', yName: "precio ($)" }), mark(name, () => S.B.P(600, 26).add(V(0, 0.8, 0)), 'board'),
        live(() => S.B.P(Math.max(S.Q1, 300) / 2, 12, 0.4), () => `${M.usd(M.POW.P0 + (M.POW.P1 - M.POW.P0) * g)} × ${Math.round(M.POW.Q0 + (S.Q1 - M.POW.Q0) * g)} = <b>${M.usd(Math.round((M.POW.P0 + (M.POW.P1 - M.POW.P0) * g) * (M.POW.Q0 + (S.Q1 - M.POW.Q0) * g)))}</b>`, 'vec'),
        live(() => (g > 0.95 ? S.B.P(S.Q1 + 40, 24.5, 0.4) : null), () => `${rev() > M.REV.before ? '+' : '−'}${M.usd(Math.abs(rev() - M.REV.before))}`, "vec red"));
    ups.push(s => {
      g = M.powG(M.clk(s));
      for (const S of [L, R]) { const P = M.POW.P0 + (M.POW.P1 - M.POW.P0) * g, Q = M.POW.Q0 + (S.Q1 - M.POW.Q0) * g, a = S.B.P(0, 0), b = S.B.P(Q, P); place(S.after, a.x, b.x, a.y, b.y, 0.12, 0.3); }
    });
  }

  // ---------- 2.6 a direct road and an indirect one ----------
  {
    const X = ST.place, mk = V(X - 9, 0, 0), zI = 2.6, zD = -2.6;
    floor(root, X, 0, 24, 10);
    const mkr = asm('maker', root, { title: "El fabricante", sub: `${M.usd(M.MAKE)} para fabricar cada mochila` });
    part(mkr, box(2.6, 2.2, 2.6, 0.06), { pal: 'paper', name: "Fabricante", pos: [mk.x, 1.1, 0] });
    const ind = asm('indirect', root, { title: "El canal indirecto", sub: "fabricante → mayorista → minorista → cliente" });
    const hubs = [V(X - 2.5, 0, zI), V(X + 3.5, 0, zI)];
    part(ind, box(2.2, 1.6, 1.8, 0.05), { pal: 'base', name: "Mayorista", pos: [hubs[0].x, 0.8, zI] });
    part(ind, box(2.0, 1.3, 1.6, 0.05), { pal: 'base', name: "Minorista", pos: [hubs[1].x, 0.65, zI] });
    const dr = asm('direct', root, { title: "El canal directo", sub: "el sitio web del propio fabricante, directo al cliente" });
    part(dr, box(1.4, 1.0, 0.12, 0.03), { pal: 'blue', name: "El sitio web del fabricante", pos: [X + 0.5, 0.9, zD] });
    part(dr, box(0.3, 0.4, 0.3, 0.02), { pal: 'blue', name: "El sitio web del fabricante", pos: [X + 0.5, 0.2, zD] });
    const by = asm('buyers', root, { title: "Clientes", sub: "el final del canal" });
    const cp = Array.from({ length: 8 }, (_, i) => V(X + 9 + (i % 2) * 1.1, 0, -3.6 + Math.floor(i / 2) * 2.4));
    cp.forEach(p => pawn(by, { pal: 'paper', name: "Cliente", s: 3 }).position.copy(p));
    const NI = 9, ND = 2;
    const goI = Array.from({ length: NI }, () => block(ind, 'red', "Una mochila")), goD = Array.from({ length: ND }, () => block(dr, 'blue', "Una mochila"));
    const pathI = [mk.clone().add(V(1.3, 0.4, 0.6)), hubs[0].clone().add(V(0, 1.8, 0)), hubs[1].clone().add(V(0, 1.5, 0))], pathD = [mk.clone().add(V(1.3, 0.4, -0.6)), V(X + 0.5, 1.7, zD)];
    labels.push(mark('maker', () => V(mk.x, 2.8, 0), 'board'), mark('wholesaler', () => V(hubs[0].x, 0.1, zI + 1.9), 'board'), mark('retailer', () => V(hubs[1].x, 0.1, zI + 1.9), 'board'),
      mark(`sitio web: ${M.usd(M.DIRECT.price)}, menos ${M.usd(M.DIRECT.cost)} por unidad de operación`, () => V(X + 0.5, 2.3, zD), "vec blue"), mark('customers', () => V(X + 9.5, 1.6, 4.4), 'board'),
      mark(`${M.usd(M.CHAIN[0][1])}`, () => V(X - 5.8, 2.0, zI), "vec red"), mark(`${M.usd(M.CHAIN[1][1])}`, () => V(X + 0.5, 2.3, zI), "vec red"), mark(`${M.usd(M.CHAIN[2][1])}`, () => V(X + 6.4, 2.0, zI), "vec red"));
    const go = (m, pts, end, p) => { const n = pts.length, seg = p * n, k = Math.min(Math.floor(seg), n - 1), f = seg - k, a = pts[k], b = k + 1 < n ? pts[k + 1] : end; const q = hop(a, b, f, 0.6); place(m, q.x - 0.3, q.x + 0.3, q.y - 0.2, q.y + 0.2, q.z - 0.25, q.z + 0.25); m.visible = p > 0.01 && p < 0.99; };
    ups.push(s => {
      const u = M.placeNow(M.clk(s));
      goI.forEach((m, i) => go(m, pathI, cp[i % 8].clone().add(V(0, 1.2, 0)), M.frac(u * 4 + i / NI)));
      goD.forEach((m, i) => go(m, pathD, cp[(i * 3) % 8].clone().add(V(0, 1.2, 0)), M.frac(u * 4 + i / ND)));
    });
  }

  // ---------- 2.7 the promotional mix, and data flowing back ----------
  {
    const X = ST.promo, bz = V(X - 8, 0, 0), n = M.TOOLS.length;
    floor(root, X, 0, 24, 12);
    const bi = asm('biz', root, { title: "La empresa", sub: "que realiza la campaña" });
    part(bi, box(2.6, 2.4, 2.6, 0.06), { pal: 'paper', name: "Negocios", pos: [bz.x, 1.2, 0] });
    const au = asm('audience', root, { title: "Clientes potenciales", sub: "alcanzados de una u otra manera" });
    const ppl = Array.from({ length: 20 }, (_, i) => { const p = pawn(au, { pal: 'paper', name: "Cliente potencial", s: 2.8 }); p.position.set(X + 2 + (i % 5) * 1.5, 0, -3.2 + Math.floor(i / 5) * 1.6); return p; });
    // who each tool reaches: everyone; one person; the shoppers in the store (front rows); one segment (a column pair); no one directly
    const reach = [ppl.map((_, i) => i), [7], [10, 11, 12, 13, 14, 15, 16, 17, 18, 19], [0, 5, 10, 15, 1, 6, 11, 16], []];
    const tl = asm('tools', root, { title: "La mezcla promocional", sub: M.TOOLS.map(t => t.k).join(', ') });
    const tx = i => X - 8 + i * 3.6;
    const plates = M.TOOLS.map(t => block(tl, 'base', cap(t.k)));
    const ar = arrow(tl, 'red', { r: 0.08, head: 0.5, headR: 0.26, name: "El mensaje" });
    const press = part(tl, box(1.4, 1.0, 1.0, 0.04), { pal: 'paper', name: "La prensa", pos: [X - 2.5, 0.5, -4] });
    const back = Array.from({ length: 12 }, () => { const d = dot(au, { r: 0.12, pal: 'blue', name: "Datos de respuesta" }); d.userData.home = null; return d; });
    let t = M.toolNow(0);
    labels.push(...M.TOOLS.map((tt, i) => live(() => V(tx(i), 0.2, 5.8), () => `${i === t.k ? '<b>' : ''}${tt.k}${i === t.k ? '</b>' : ''}`, 'mark')),
      live(() => V(X - 10, 4.8, -2), () => `<b>${cap(M.TOOLS[t.k].k)}</b> (${M.TOOLS[t.k].eg}): ${M.TOOLS[t.k].when}`, 'board'),
      mark("la prensa", () => V(X - 2.5, 1.6, -4), 'mark'), mark("datos de respuesta", () => V(X - 4.5, 4.6, 0), "vec blue"));
    ups.push(s => {
      const c = M.clk(s); t = M.toolNow(c); const e = env(t.u), R = reach[t.k];
      plates.forEach((m, i) => { const h = 0.3 + (i === t.k ? 0.6 * e : 0); place(m, tx(i) - 1.4, tx(i) + 1.4, 0, h, 4.2, 5.0); m.material = shadeMat(i === t.k ? 'paper' : 'base'); });
      ppl.forEach((p, i) => paint(p, R.includes(i) && e > 0.3 ? 'red' : 'paper'));
      // the message goes to the centre of who it reaches; public relations goes to the press, which tells everyone
      const to = R.length ? R.reduce((a, i) => a.add(ppl[i].position), V()).multiplyScalar(1 / R.length).add(V(0, 1.2, 0)) : press.position.clone().add(V(0, 0.8, 0));
      const from = bz.clone().add(V(1.4, 1.8, 0));
      setArrow(ar, from, to.sub(from).multiplyScalar(0.9 * smooth(0.1, 0.4, t.u)), e);
      press.material = shadeMat(t.k === 4 && e > 0.3 ? 'red' : 'paper');
      // data flowing back from whoever was reached (digital tools record every response)
      back.forEach((d, i) => { const src = R.length ? ppl[R[i % R.length]].position : press.position, p = M.frac(t.u * 2 + i / back.length); d.position.copy(hop(src.clone().add(V(0, 1, 0)), from, p, 1.5)); sc(d, e * smooth(0, 0.1, p) * (1 - smooth(0.9, 1, p))); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
