// The figure for Industrial and economic development: one scene per topic along +x, the camera flying between them.
// Colour code (history/maps.js: red what the page is about, blue the second quantity, dark a third, paper the rest).
//   cover   each country raised to its Human Development Index, 1990–2023: red very high, paper high, dark medium, blue low
//   7.1     red the countries as the Industrial Revolution reaches them (Rostow's take-off dates); blue the raw materials
//           shipped to Europe's mills; on graph paper red Britain's share of world manufacturing, blue India's
//   7.2     stacked columns of employment: dark primary, blue secondary, red tertiary; Weber's triangle with the factory
//           (red) pulled toward the heaviest corner, each pull as thick as its tonnes
//   7.3     the HDI (red) as the geometric mean of its three parts (dark), and blue the HDI after inequality
//   7.4     women's labor force participation (red) beside men's (blue); a microlender (blue) lending to women (red)
//   7.5     Wallerstein's world-system: red core, paper semi-periphery, blue periphery, goods moving between them; and
//           Rostow's five stairs, a country (red) climbing them
//   7.6     each trade bloc in turn raised red, the others dark; blue the IMF, World Bank and WTO
//   7.7     each country raised to its industry share of jobs: red where it fell since 1991, blue where it rose; blue pins
//           the export zones; on graph paper red Britain, blue China
//   7.8     the seventeen Sustainable Development Goals, each lit red in turn; red the share of the world in extreme poverty
// Every scene's loop closes on its run (model.js), and things fade at the ends, so nothing jumps.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, putAt, rod, setRod, bars } from '../kit.js';
import { hexMap, pawn, house, factory } from '../maps.js';
import * as M from './model.js';

export const ST = { cover: 0, ir: 60, sectors: 120, measures: 175, women: 230, theory: 290, trade: 360, change: 420, sdg: 480 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark', text) => ({ cls, html, at, text });
const ends = (u, e = 0.05) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const Y = y => `${Math.floor(y)}`;
const short = n => n === 'USA' || n === 'United States' ? 'US' : n === 'United Kingdom' ? 'UK' : n;
// the world as paper relief, cropped to the inhabited latitudes; 40 units for the whole 360°
const CROP = [-130, 156, -45, 64.5];
const worldMap = (parent, X, z = 0) => hexMap(parent, 'world', { at: [X, 0, z], width: 40, crop: CROP, graticule: 15, name: "Tierra" });
// a board on an easel, leaning back by `lean` so a camera above sees it face on; W(v) → world
function easel(parent, at, lean) {
  const g = new THREE.Group(); g.position.set(...at); g.rotation.x = -lean; parent.add(g);
  g.W = v => (g.updateMatrixWorld(true), g.localToWorld(v));
  return g;
}
const onEasel = (g, L) => L.map(l => ({ ...l, at: () => { const p = l.at(); return p && g.W(p); } }));
// a graph that draws itself with the year: a curve from its first year to the year, a dot riding its tip
function drawn(B, parent, S, { pal = 'red', name, r = 0.05 } = {}) {
  const cv = liveCurve(B, parent, { r, pal, name });
  const tip = dot(parent, { r: 0.11, pal, name: `${name}: este año` }); tip.userData.home = null;
  const f = y => M.at(S, y), y0 = S[0][0], y1 = S[S.length - 1][0];
  return { cv, tip, set(y, e) {
    cv.visible = e > 0.02 && y > y0 + 0.3; if (cv.visible) cv.set(f, y0, Math.min(y, y1));
    sc(tip, e * smooth(y0, y0 + 1, y)); if (tip.visible) putAt(B, tip, Math.min(y, y1), f(y), 0.08);
  } };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- cover: the Human Development Index, 1990–2023, each country raised to its value ----------
  {
    const X = ST.cover, map = worldMap(root, X);
    const PAL = { vhigh: 'red', high: 'paper', medium: 'dark', low: 'blue' };
    const L = M.TIERS.map(t => ({ t, L: map.layer(asm(t.key, root, { title: `${t.name[0].toUpperCase()}${t.name.slice(1)} desarrollo humano`, sub: t.key === 'vhigh' ? "IDH de 0.800 o más" : t.key === 'low' ? "IDH menor de 0.550" : `IDH de ${M.f3(t.lo)} a ${M.f3(M.TIERS[M.TIERS.indexOf(t) - 1].lo - 0.001)}` }),
      { pal: PAL[t.key], name: `Desarrollo humano ${t.name}`, lift: 1.5, grow: 0, where: tl => tl.country in M.HDIS }) }));
    let year = M.COVER.from, e = 0;
    labels.push(
      mark('', () => e > 0.3 ? map.P(-112, -34, 0.4) : null, 'board', () => `${Y(year)}   IDH mundial ${M.f3(M.at(M.WORLD_HDI, year))}`),
      mark('Norway', () => e > 0.3 ? map.P(9, 64, 2) : null), mark("Sudán del Sur", () => e > 0.3 ? map.P(30, 2, 0.9) : null),
      mark('India', () => e > 0.3 ? map.P(78, 18, 1.4) : null), mark('Brazil', () => e > 0.3 ? map.P(-52, -10, 1.5) : null));
    ups.push(s => {
      year = M.coverYear(s.c); e = ends(M.runU(s.c));
      const h = {}; for (const n in M.HDIS) h[n] = M.hdiAt(n, year);
      for (const { t, L: lay } of L) lay.set(tl => { const v = h[tl.country]; return v != null && M.tierOf(v) === t.key ? e * (v - 0.25) / 0.75 : 0; });
      map.flush();
    });
  }

  // ---------- 7.1 the Industrial Revolution: take-off country by country; raw materials to the mills ----------
  {
    const X = ST.ir, map = worldMap(root, X);
    const T = Object.fromEntries(M.TAKEOFF.map(t => [t.country, t]));
    const L = map.layer(asm('takeoff', root, { title: "Despegue industrial", sub: "cada país desde su fecha de despegue de Rostow" }), { pal: 'red', name: "País en industrialización", where: t => t.country in T });
    const rg = asm('raw', root, { title: "Materias primas para los molinos", sub: "algodón, yute y caucho enviados a Europa" });
    const routes = M.RAW.map(r => ({ r, m: map.growRoute(rg, r.pts, { pal: 'blue', r: 0.07, lift: 0.12, name: `${r.name} desde ${r.y}: ${r.who}` }) }));
    const mg = asm('manchester', root, { title: "Mánchester, “Cottonopolis”", sub: "la primera ciudad industrial: molinos de algodón movidos por carbón" });
    const pin = map.pin(mg, ...M.MANCHESTER, { pal: 'red', name: "Los molinos de algodón de Mánchester", s: 1.6 });
    // share of world manufacturing on graph paper behind the map
    const lean = 0.5, eg = easel(root, [X, 0.3, -8.4], lean), ux = 0.1, uy = 0.28;
    const Bd = graphBoard(eg, { at: [-7.5 - 1750 * ux, 0, 0], x: [1750, 1900], y: [0, 35], unit: [ux, uy], grid: [10, 5], ticks: [50, 10] });
    const ug = asm('mfguk', eg, { title: "Participación de Gran Bretaña en la manufactura mundial", sub: "%, 1750–1900 (Bairoch)" }), ig = asm('mfgindia', eg, { title: "Participación de la India en la manufactura mundial", sub: "%, 1750–1900 (Bairoch)" });
    const uk = drawn(Bd, ug, M.MFG.uk, { pal: 'red', name: "Gran Bretaña" }), ind = drawn(Bd, ig, M.MFG.india, { pal: 'blue', name: 'India' });
    let year = M.IR.from, e = 0;
    labels.push(...onEasel(eg, [...Bd.tickLabels({ xName: 'year', yName: "% del mundo", skipY: [30] }),
      mark('', () => e > 0.3 ? Bd.P(Math.min(year, 1900), M.at(M.MFG.uk, year), 0.1).add(V(0.3, 0.4, 0)) : null, "vec red", () => `Gran Bretaña ${M.at(M.MFG.uk, year).toFixed(1)}%`),
      mark('', () => e > 0.3 ? Bd.P(Math.min(year, 1900), M.at(M.MFG.india, year), 0.1).add(V(0.3, 0.45, 0)) : null, "vec blue", () => `India ${M.at(M.MFG.india, year).toFixed(1)}%`)]),
      mark('', () => e > 0.3 ? map.P(-112, -38, 0.4) : null, 'board', () => Y(year)),
      mark("Mánchester", () => e > 0.3 ? map.P(-14, 58, 0.9) : null),
      ...M.TAKEOFF.filter(t => ['France', 'USA', 'Japan', 'Russia', 'India'].includes(t.country)).map(t => {
        const P = { France: [-4, 44], USA: [-98, 38], Japan: [146, 38], Russia: [70, 58], India: [79, 20] }[t.country];
        return mark(`${short(t.name)} ${t.a}`, () => e > 0.3 && year >= t.a ? map.P(...P, 0.9) : null); }),
      ...routes.map(q => mark(`${q.r.name} ${q.r.y}`, () => e > 0.3 && year >= q.r.y + 8 ? q.m.at(0.42).add(V(0, 0.5, 0)) : null, "vec blue")));
    ups.push(s => {
      year = M.irYear(s.c); e = ends(M.runU(s.c));
      L.set(t => { const k = T[t.country]; return e * smooth(k.a, k.a + 4, year) * (0.6 + 0.6 * smooth(k.a, (k.b || k.a + 20), year)); });
      for (const q of routes) q.m.set(e * smooth(q.r.y, q.r.y + 8, year));
      sc(pin, e * smooth(1770, 1775, year));
      uk.set(year, e); ind.set(year, e);
      map.flush();
    });
  }

  // ---------- 7.2 economic sectors (stacked columns) and Weber's least cost theory (a triangle) ----------
  {
    const X = ST.sectors, n = M.SECTORS.length;
    const Bd = graphBoard(root, { at: [X - 14.6, 0, 0], x: [0, n], y: [0, 100], unit: [1.8, 0.07], grid: [1, 10], ticks: [1, 20] });
    const SEC = [['p', 'dark', "Primario (agricultura, pesca, silvicultura, minería)"], ['s', 'blue', "Secundario (industria)"], ['t', 'red', "Terciario (servicios)"]];
    const cols = SEC.map(([k, pal, nm]) => { const g = asm(`sec_${k}`, root, { title: nm.split(' (')[0] + " sector", sub: nm.includes('(') ? nm.slice(nm.indexOf('(') + 1, -1) : '' });
      return { k, list: M.SECTORS.map(r => { const m = part(g, new THREE.BoxGeometry(1, 1, 1), { pal, tone: 'mid', name: `${nm}, ${r.name}: ${r[k]}% de los empleos` }); m.userData.home = null; return m; }) }; });
    // Weber's triangle on a board leaning toward the camera; 1 world unit = 85 km
    const tg = easel(root, [X + 6.0, 0.8, 1.0], -0.95), KM = 1 / 72, W = (x, y) => V((x - 240) * KM, 0.06, -(y - 160) * KM);
    const wg = asm('weber', tg, { title: "La teoría del menor costo de Weber", sub: "la fábrica se instala donde mover sus insumos y su producto cuesta menos" });
    part(wg, box(8.6, 0.08, 7.2, 0.03), { pal: 'board', tone: 'faint', name: "La región (hipotética)", pos: [0, 0, -0.3] });
    const corners = [['A', M.WEBER.A, 'dark'], ['B', M.WEBER.B, 'dark'], ['C', M.WEBER.C, 'blue']].map(([k, p, pal]) => {
      const g = new THREE.Group(); g.position.copy(W(...p)); wg.add(g);
      if (k === 'C') for (const [dx, dz] of [[-0.25, 0], [0.22, 0.1], [0, -0.3]]) house(g, { pal: 'blue', roof: 'base', name: "El mercado (una ciudad)", w: 0.38, d: 0.32, h: 0.3 }).position.set(dx, 0, dz);
      else { part(g, cyl(0.42, 0.34, 6), { pal, tone: 'mid', name: k === 'A' ? "Insumo A (una mina o planta)" : "Insumo B (una mina o planta)", pos: [0, 0.17, 0] }); part(g, cyl(0.26, 0.26, 6), { pal: 'base', tone: 'mid', name: k === 'A' ? "Insumo A" : "Insumo B", pos: [0, 0.46, 0] }); }
      return { k, p, g };
    });
    const pulls = corners.map(c => ({ c, m: rod(wg, { r: 0.05, pal: c.k === 'C' ? 'blue' : 'dark', tone: 'hi', name: c.k === 'C' ? "Producto al mercado" : `Insumo ${c.k} a la fábrica` }) }));
    const fg = asm('factory', tg, { title: "La fábrica", sub: "en el punto de menor costo" });
    const fx = factory(fg, { pal: 'red', s: 0.9, teeth: 2, name: "Fábrica" });
    const lift = V(0, 0.4, 0);
    let w = M.weberAt(0), su = 0;
    const kt = x => `${+x.toFixed(2)} t`;
    labels.push(...Bd.tickLabels({ xName: 'country', yName: "% de los empleos", xTicks: false, skipY: [100] }),
      ...M.SECTORS.map((r, i) => mark(short(r.name), () => Bd.P(i + 0.5, 0, 0.1).add(V(0, i % 2 ? -0.62 : -0.3, 0)), 'tick')),
      mark('tertiary', () => su > 0.5 ? Bd.P(n + 0.55, 85, 0.2) : null, "vec red"), mark('secondary', () => su > 0.3 ? Bd.P(n + 0.55, 70, 0.2) : null, "vec blue"), mark('primary', () => su > 0.1 ? Bd.P(n + 0.55, 55, 0.2) : null, "vec grey"),
      ...onEasel(tg, [
        mark('', () => W(240, 540).add(V(0, 0.2, 0)), 'board', () => w.ind.name), mark('', () => W(240, 610).add(V(0, 0.2, 0)), 'tick', () => w.ind.kind),
        mark('', () => W(...M.WEBER.A).add(V(0, 0.1, 1.0)), 'mark', () => `${w.ind.A} · ${kt(w.wA)}`),
        mark('', () => W(...M.WEBER.B).add(V(0, 0.1, 1.0)), 'mark', () => `${w.ind.B} · ${kt(w.wB)}`),
        mark('', () => W(...M.WEBER.C).add(V(0, 1.2, -0.3)), 'mark', () => `mercado · ${kt(w.wC)} de producto`),
        mark('', () => W(...w.p).add(V(w.m > 0.5 ? 2.2 : 0, w.m > 0.5 ? 0.6 : 1.9, 0)), "vec red", () => `fábrica: $${w.cost.toFixed(0)} por tonelada`)]));
    ups.push(s => {
      const u = M.sectorU(s.c), e = ends(u); su = u < 0.9 ? smooth(0.04, 0.6, u) : e;
      const g = [smooth(0.04, 0.24, u), smooth(0.24, 0.42, u), smooth(0.42, 0.6, u)].map(v => v * (1 - smooth(0.9, 0.99, u)));
      M.SECTORS.forEach((r, i) => {
        let base = 0;
        cols.forEach(({ k, list }, j) => {
          const h = r[k] * g[j], m = list[i]; m.visible = h > 0.05;
          if (m.visible) { m.scale.set(1.25, h * Bd.uy, 0.4); m.position.copy(Bd.P(i + 0.5, base + h / 2, 0.22)); }
          base += h;
        });
      });
      w = M.weberAt(s.c);
      fx.position.copy(W(...w.p)); fx.position.y = 0.06;
      const tot = w.wA + w.wB + w.wC;
      pulls.forEach(({ c, m }) => {
        const wt = c.k === 'A' ? w.wA : c.k === 'B' ? w.wB : w.wC, a = W(...w.p).add(lift), b = W(...c.p).add(lift);
        setRod(m, a, b); const t = 0.4 + 3.2 * wt / tot; m.scale.x = m.scale.z = t; if (a.distanceTo(b) < 0.05) m.visible = false;
      });
    });
  }

  // ---------- 7.3 the HDI: three parts and their geometric mean; the HDI after inequality ----------
  {
    const X = ST.measures, n = M.HDI8.length, sp = 3;
    const Bd = graphBoard(root, { at: [X - 11.5, 0, 0], x: [0, n * sp], y: [0, 1], unit: [0.95, 6.2], grid: [sp, 0.1], ticks: [sp, 0.2] });
    const pg = asm('parts', root, { title: "Las tres partes", sub: "índices de salud, educación e ingreso, cada uno de 0 a 1" });
    const hg = asm('hdibar', root, { title: "Índice de Desarrollo Humano", sub: "la media geométrica de las tres partes" });
    const qg = asm('ihdi', root, { title: "IDH ajustado por desigualdad", sub: "el IDH descontado por el reparto desigual" });
    const P3 = bars(Bd, pg, n * 3, { pal: 'dark', name: "Índices de salud, educación e ingreso", depth: 0.1 });
    const HB = bars(Bd, hg, n, { pal: 'red', name: "IDH, 2023", depth: 0.2 }), QB = bars(Bd, qg, n, { pal: 'blue', name: "IDH ajustado por desigualdad, 2023", depth: 0.16 });
    const PT = M.HDI8.map(M.parts);
    let mu = 0, u0 = 0;
    labels.push(...Bd.tickLabels({ xName: '', yName: 'index', xTicks: false, skipY: [1] }),
      ...M.HDI8.map((r, i) => mark(short(r.name), () => Bd.P(sp * i + 1.5, 0, 0.1).add(V(0, -0.3, 0)), 'tick')),
      ...M.HDI8.map((r, i) => mark(M.f3(r.hdi), () => mu > 0.6 ? Bd.P(sp * i + 1.6, r.hdi, 0.25).add(V(0, 0.25, 0)) : null, "vec red")),
      mark("salud · educación · ingreso", () => u0 > 0.1 ? Bd.P(12, 1.08, 0.1) : null, 'tick'));
    ups.push(s => {
      const u = M.measureU(s.c), out = 1 - smooth(0.9, 0.99, u); u0 = u;
      const a = smooth(0.04, 0.3, u) * out, b = smooth(0.32, 0.52, u) * out, c = smooth(0.56, 0.74, u) * out; mu = b;
      P3.set(PT.flatMap((p, i) => p.map((v, j) => [sp * i + 0.2 + 0.32 * j, sp * i + 0.48 + 0.32 * j, v * a])));
      HB.set(M.HDI8.map((r, i) => [sp * i + 1.2, sp * i + 2.0, r.hdi * b]));
      QB.set(M.HDI8.map((r, i) => [sp * i + 2.05, sp * i + 2.75, r.ihdi * c]));
    });
  }

  // ---------- 7.4 women and economic development: labor force participation; a microlender ----------
  {
    const X = ST.women, n = M.WOMEN.length, sp = 2.4;
    const Bd = graphBoard(root, { at: [X - 11, 0, 0], x: [0, n * sp], y: [0, 100], unit: [0.85, 0.058], grid: [sp, 10], ticks: [sp, 20] });
    const fgp = asm('women', root, { title: "Mujeres en la fuerza laboral", sub: "% de las mujeres de 15 años o más, 2023 (PNUD)" });
    const mgp = asm('men', root, { title: "Hombres en la fuerza laboral", sub: "% de los hombres de 15 años o más, 2023 (PNUD)" });
    const FB = bars(Bd, fgp, n, { pal: 'red', name: "Participación laboral de las mujeres", depth: 0.18 }), MB = bars(Bd, mgp, n, { pal: 'blue', name: "Participación laboral de los hombres", depth: 0.14 });
    // the microlender: a bank and six women; a loan (a coin) goes out to each, and comes back repaid, LOANS.rounds times a run
    const bx = X + 6.2, bz = 1.4, lg = asm('grameen', root, { title: "Una institución de microcréditos", sub: "pequeños préstamos a mujeres sin garantía (el modelo Grameen)" });
    const bank = house(lg, { pal: 'blue', roof: 'base', name: "Sucursal del Banco Grameen", w: 1.3, d: 1.0, h: 0.8 }); bank.position.set(bx, 0, bz - 1.8);
    const bg = asm('borrowers', root, { title: "Prestatarias", sub: "grupos de mujeres que responden por los préstamos de las demás" });
    const seats = Array.from({ length: M.LOANS.n }, (_, k) => { const a = Math.PI * (0.15 + 0.7 * k / (M.LOANS.n - 1)); return V(bx - 2.4 * Math.cos(a), 0, bz - 1.4 + 2.4 * Math.sin(a)); });
    seats.forEach((p, k) => { const w = pawn(bg, { pal: 'red', name: `Prestataria ${k + 1}`, s: 2.2 }); w.position.copy(p); });
    const coins = seats.map(() => { const m = part(lg, cyl(0.16, 0.05, 20), { pal: 'blue', tone: 'hi', name: "Un préstamo, pagado en abonos semanales" }); m.userData.home = null; return m; });
    part(root, box(6.6, 0.05, 4.4, 0.02), { pal: 'board', tone: 'faint', name: "Una aldea", pos: [bx, -0.03, bz - 0.6] });
    labels.push(...Bd.tickLabels({ xName: '', yName: "% en la fuerza laboral", xTicks: false, skipY: [100] }),
      ...M.WOMEN.map((r, i) => mark(short(r.name), () => Bd.P(sp * i + 1.2, 0, 0.1).add(V(0, -0.3, 0)), 'tick')),
      ...M.WOMEN.map((r, i) => mark(M.f3(r.gii), () => Bd.P(sp * i + 1.2, 0, 0.1).add(V(0, -0.62, 0)), 'tick')), mark('GII', () => Bd.P(-0.5, 0, 0.1).add(V(0, -0.62, 0)), 'tick'),
      mark('women', () => Bd.P(sp * 2, 108, 0.2), "vec red"), mark('men', () => Bd.P(sp * 3, 108, 0.2), "vec blue"),
      mark('microlender', () => V(bx, 1.7, bz - 1.8)));
    ups.push(s => {
      const u = M.womenU(s.c), out = 1 - smooth(0.9, 0.99, u);
      FB.set(M.WOMEN.map((r, i) => [sp * i + 0.3, sp * i + 1.15, r.f * smooth(0.06, 0.4, u) * out]));
      MB.set(M.WOMEN.map((r, i) => [sp * i + 1.25, sp * i + 2.1, r.m * smooth(0.04, 0.3, u) * out]));
      const home = V(bx, 0.3, bz - 1.2);
      coins.forEach((m, k) => {
        const v = frac(M.LOANS.rounds * s.c / M.LOANS.run + k / M.LOANS.n), go = v < 0.5 ? smooth(0.05, 0.4, v) : 1 - smooth(0.6, 0.95, v);
        m.position.copy(home).lerp(seats[k].clone().add(V(0, 0.9, 0)), go); m.position.y += 0.5 * Math.sin(Math.PI * go);
        sc(m, Math.sin(Math.PI * smooth(0.02, 0.98, v)) ** 0.3);
      });
    });
  }

  // ---------- 7.5 theories of development: Wallerstein's world-system on the map, Rostow's stairs in front ----------
  {
    const X = ST.theory, map = worldMap(root, X);
    const core = new Set(M.CORE), semi = new Set(M.SEMI);
    const C = map.layer(asm('core', root, { title: "Núcleo", sub: "producción de alta calificación, salarios altos e intensiva en capital" }), { pal: 'red', name: "Núcleo", lift: 1, where: t => core.has(t.country) });
    const S = map.layer(asm('semi', root, { title: "Semiperiferia", sub: "en industrialización; explotada por el centro, explota a la periferia" }), { pal: 'paper', name: "Semiperiferia", lift: 1, where: t => semi.has(t.country) });
    const Pp = map.layer(asm('periphery', root, { title: "Periferia", sub: "trabajo de salarios bajos e intensivo en mano de obra; materias primas para exportar" }), { pal: 'blue', name: "Periferia", lift: 1, where: t => !core.has(t.country) && !semi.has(t.country) });
    const fgp = asm('flows', root, { title: "Intercambio desigual", sub: "materias primas al centro (azul), bienes terminados de regreso (rojo)" });
    const flows = M.FLOWS.map(f => ({ f, r: map.route(fgp, f.pts, { pal: 'dark', tone: 'lo', r: 0.035, lift: 0.5, name: `${f.name}: ${f.from} a ${f.to}` }),
      beads: [0, 1, 2, 3].map(j => { const m = part(fgp, new THREE.SphereGeometry(0.17, 14, 10), { pal: j % 2 ? 'red' : 'blue', tone: 'hi', name: j % 2 ? "Bienes manufacturados y capital" : `${f.name} en bruto` }); m.userData.home = null; return m; }) }));
    // Rostow's stairs, standing in front of the map (south of it), rising to the right
    const rg = asm('rostow', root, { title: "Las etapas del crecimiento económico de Rostow", sub: "cinco peldaños que se decía que todo país subía (1960)" });
    const SD = 1.5, SH = 0.6, SW = 11, z0 = 15.2, xs = X - 4;   // step k's tread centred at z0 − k·SD
    M.STAGES.forEach((st, k) => part(rg, box(SW, SH * (k + 1), SD - 0.04, 0.03), { pal: k === 2 ? 'base' : 'paper', tone: 'mid', name: `${k + 1}. ${st.name}: ${st.what}`, pos: [xs, SH * (k + 1) / 2, z0 - k * SD] }));
    const climber = pawn(rg, { pal: 'red', name: "Un país que sube", s: 3 }); climber.userData.home = null;
    let e = 0;
    labels.push(...M.STAGES.map((st, k) => mark(`${k + 1}. ${st.name}`, () => V(xs + 1.2, SH * (k + 1) + 0.05, z0 - k * SD), 'tick')),
      mark('core', () => e > 0.3 ? map.P(-100, 46, 1.6) : null, "vec red"), mark('core', () => e > 0.3 ? map.P(10, 55, 1.6) : null, "vec red"),
      mark('semi-periphery', () => e > 0.3 ? map.P(-55, -12, 1.5) : null), mark('semi-periphery', () => e > 0.3 ? map.P(100, 32, 1.5) : null),
      mark('periphery', () => e > 0.3 ? map.P(22, 4, 1.4) : null, "vec blue"));
    ups.push(s => {
      const u = M.theoryU(s.c); e = ends(u);
      const a = smooth(0.02, 0.14, u) * e, b = smooth(0.1, 0.22, u) * e, c = smooth(0.18, 0.3, u) * e;
      Pp.all(0.25 * a); S.all(0.55 * b); C.all(1.0 * c);
      for (const q of flows) q.beads.forEach((m, j) => {
        const v = frac(2 * s.c / M.RUN + j / 4), at = j % 2 ? 1 - v : v;   // blue beads out to the core, red beads back
        m.position.copy(q.r.at(at)); sc(m, c * Math.sin(Math.PI * v) ** 0.4);
      });
      const k = M.climbAt(s.c), i = Math.floor(k + 1e-6), f = k - i;
      const hop = smooth(0.2, 0.8, f), y = SH * (i + 1 + hop * (i < M.STAGES.length - 1 ? 1 : 0)) + 0.5 * Math.sin(Math.PI * hop) * (i < M.STAGES.length - 1 ? 1 : 0);
      climber.position.set(xs - SW / 2 + 1.2, y, z0 - (i + hop) * SD);
      map.flush();
    });
  }

  // ---------- 7.6 trade and the world economy: the blocs in turn; the institutions ----------
  {
    const X = ST.trade, map = worldMap(root, X);
    const blocs = M.BLOCS.map(b => { const set = new Set(b.members), g = asm(b.key, root, { title: b.name, sub: b.note });
      return { b, R: map.layer(g, { pal: 'red', name: b.name, lift: 1, where: t => set.has(t.country) }), D: map.layer(g, { pal: 'dark', name: b.name, lift: 1, where: t => set.has(t.country) }) }; });
    const ig = asm('institutions', root, { title: "El FMI, el Banco Mundial y la OMC", sub: "las instituciones de la economía mundial" });
    const pins = M.INSTITUTIONS.map(r => map.pin(ig, ...r.at, { pal: 'blue', name: `${r.name}, ${r.where}: ${r.what}`, s: 1.8 }));
    let k = 0, e = 0;
    labels.push(mark('', () => e > 0.3 ? map.P(-112, -38, 0.4) : null, 'board', () => `${M.BLOCS[k].name} (${M.BLOCS[k].y})`),
      ...M.BLOCS.map(b => mark(b.name, () => e > 0.3 ? map.P(...b.at, 1.6) : null)),
      mark("FMI, Banco Mundial", () => e > 0.3 ? map.P(-58, 28, 1.2) : null, "vec blue"), mark('WTO', () => e > 0.3 ? map.P(-24, 44, 1.2) : null, "vec blue"));
    ups.push(s => {
      const u = M.runU(s.c); e = ends(u, 0.02); k = M.blocShown(s.c);
      const v = M.blocU(s.c), up = smooth(0.0, 0.25, v) * (1 - smooth(0.8, 1, v));
      blocs.forEach(({ R, D }, j) => { R.all(j === k ? e * (0.3 + 0.9 * up) : 0); D.all(j === k ? 0 : e * 0.3); });
      pins.forEach(p => sc(p, e));
      map.flush();
    });
  }

  // ---------- 7.7 changes: industry's share of jobs, 1991–2023, falling in the old core and rising in Asia ----------
  {
    const X = ST.change, map = worldMap(root, X);
    const fell = n => M.INDS[n][3] < M.INDS[n][0];
    const R = map.layer(asm('deind', root, { title: "En desindustrialización", sub: "la proporción de empleos en la industria bajó, 1991–2023" }), { pal: 'red', name: "Proporción industrial a la baja", lift: 1.8, grow: 0, where: t => t.country in M.INDS && fell(t.country) });
    const B = map.layer(asm('newind', root, { title: "En industrialización", sub: "la proporción de empleos en la industria subió, 1991–2023" }), { pal: 'blue', name: "Proporción industrial al alza", lift: 1.8, grow: 0, where: t => t.country in M.INDS && !fell(t.country) });
    const zg = asm('zones', root, { title: "Zonas de exportación y centros de subcontratación", sub: "maquiladoras, zonas económicas especiales, ZPE, centros de llamadas" });
    const zones = M.ZONES.map(z => ({ z, g: map.pin(zg, ...z.at, { pal: 'blue', name: `${z.name} (${z.kind}, ${z.y}): ${z.what}`, s: 2.0 }) }));
    const lean = 0.5, eg = easel(root, [X, 0.3, -8.4], lean), ux = 0.42, uy = 0.2;
    const Bd = graphBoard(eg, { at: [-6.7 - 1990 * ux, 0, 0], x: [1990, 2024], y: [0, 35], unit: [ux, uy], grid: [2, 5], ticks: [10, 10] });
    const ukg = asm('ukind', eg, { title: "Proporción de empleos en la industria, Reino Unido", sub: "%, 1991–2023 (OIT, según el Banco Mundial)" }), cng = asm('cnind', eg, { title: "Proporción de empleos en la industria, China", sub: "%, 1991–2023 (OIT, según el Banco Mundial)" });
    const uk = drawn(Bd, ukg, M.UKIND, { pal: 'red', name: 'United Kingdom' }), cn = drawn(Bd, cng, M.CNIND, { pal: 'blue', name: 'China' });
    let year = M.CHANGE.from, e = 0;
    const OFF = { juarez: [-6, 2], shenzhen: [6, -3], chittagong: [0, 5], bengaluru: [-4, -5], manila: [9, 0] };
    labels.push(...onEasel(eg, [...Bd.tickLabels({ xName: 'year', yName: "% de los empleos", skipY: [30], skipX: [1990] }),
      mark('', () => e > 0.3 ? Bd.P(Math.min(year, 2023), M.at(M.UKIND, year), 0.1).add(V(0.3, -0.35, 0)) : null, "vec red", () => `Reino Unido ${M.at(M.UKIND, year).toFixed(1)}%`),
      mark('', () => e > 0.3 ? Bd.P(Math.min(year, 2023), M.at(M.CNIND, year), 0.1).add(V(0.3, 0.4, 0)) : null, "vec blue", () => `China ${M.at(M.CNIND, year).toFixed(1)}%`)]),
      mark('', () => e > 0.3 ? map.P(-112, -38, 0.4) : null, 'board', () => Y(year)),
      ...zones.map(q => mark(q.z.name, () => e > 0.3 && year >= Math.max(q.z.y, M.CHANGE.from) ? map.P(q.z.at[0] + OFF[q.z.key][0], q.z.at[1] + OFF[q.z.key][1], 1.0) : null)));
    ups.push(s => {
      year = M.changeYear(s.c); e = ends(M.runU(s.c));
      R.set(t => e * M.indAt(M.INDS[t.country], year) / 40); B.set(t => e * M.indAt(M.INDS[t.country], year) / 40);
      for (const q of zones) sc(q.g, e);
      uk.set(year, e); cn.set(year, e);
      map.flush();
    });
  }

  // ---------- 7.8 sustainable development: the seventeen goals; extreme poverty falling toward the 2030 goal ----------
  {
    const X = ST.sdg, ux = 0.24, uy = 0.15;
    const Bd = graphBoard(root, { at: [X - 11 - 1990 * ux, 0, 0], x: [1990, 2030], y: [0, 45], unit: [ux, uy], grid: [5, 5], ticks: [10, 10] });
    const pg = asm('poverty', root, { title: "Pobreza extrema, mundo", sub: "% de la población que vive con menos de 3 dólares al día (Banco Mundial)" });
    const pov = drawn(Bd, pg, M.POVERTY, { pal: 'red', name: "Pobreza extrema" });
    const goal = rod(pg, { r: 0.025, pal: 'dark', tone: 'mid', name: "La meta para 2030: menos de 3%" }); setRod(goal, Bd.P(2015, M.POV_GOAL, 0.05), Bd.P(2030, M.POV_GOAL, 0.05));
    const adopt = rod(pg, { r: 0.025, pal: 'blue', tone: 'mid', name: "Los ODS adoptados, 2015" }); setRod(adopt, Bd.P(M.SDG.adopted, 0, 0.05), Bd.P(M.SDG.adopted, 44, 0.05));
    // the goals as seventeen tiles in three rows, on a board laid back toward the camera
    const gg = asm('goals', root, { title: "Los Objetivos de Desarrollo Sostenible", sub: "diecisiete objetivos para 2030, adoptados por la ONU en 2015" });
    const T = 1.5, tiles = M.SDGS.map((nm, i) => { const r = Math.floor(i / 6), c = i % 6, m = part(gg, box(T - 0.14, T - 0.14, 0.3, 0.04), { pal: 'paper', tone: 'mid', name: `Objetivo ${i + 1}: ${nm}`, pos: [X + 1.6 + c * T, 0.9 + (2 - r) * T, 0] }); m.userData.home = null; return { m, i, base: m.position.clone() }; });
    const lit = tiles.map(({ base, i }) => { const m = part(gg, box(T - 0.14, T - 0.14, 0.3, 0.04), { pal: 'red', tone: 'hi', name: `Objetivo ${i + 1}: ${M.SDGS[i]}` }); m.userData.home = null; m.position.copy(base); m.visible = false; return m; });
    let year = 1990, e = 0, k = 0, up = 0;
    labels.push(...Bd.tickLabels({ xName: 'year', yName: "% de la población", skipY: [45], skipX: [1990] }),
      mark("meta: menos de 3% para 2030", () => Bd.P(2016, M.POV_GOAL + 2.5, 0.1), 'tick'), mark("ODS adoptados", () => Bd.P(M.SDG.adopted + 0.4, 41, 0.1), "vec blue"),
      mark('', () => e > 0.3 ? Bd.P(Math.min(year, 2024), M.at(M.POVERTY, year), 0.1).add(V(0.35, 0.4, 0)) : null, "vec red", () => `${M.at(M.POVERTY, year).toFixed(1)}%`),
      ...tiles.map(t => mark(`${t.i + 1}`, () => t.base.clone().add(V(0, 0, 0.25 + (t.i === k ? 0.8 * up : 0))), 'tick')),
      mark('', () => V(X + 1.6 + 2.5 * T, -0.6, 0.3), 'board', () => `Objetivo ${k + 1}: ${M.SDGS[k]}`));
    ups.push(s => {
      const u = M.runU(s.c); year = M.sdgYear(s.c); e = ends(u); k = M.sdgLit(s.c);
      pov.set(year, e);
      const v = frac(u * M.SDGS.length); up = Math.sin(Math.PI * v) ** 0.6;
      tiles.forEach(({ m, i, base }) => { m.visible = i !== k; m.position.copy(base); });
      lit.forEach((m, i) => { m.visible = i === k; if (m.visible) m.position.copy(tiles[i].base).add(V(0, 0, 0.8 * up)); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
