// The figure for Globalization, c. 1900–present: one scene per topic along +x, the camera flying between them page by page.
// Colour code (history/maps.js: red what the page is about, blue the second party, dark a third, paper the rest).
//   cover   red the links that joined the world, each from the year it opened; blue the world's people, a disc a billion
//   9.1     red the fastest crossing of the Atlantic in its day (the jet lit), the radio signal in ink; red the cereal yield
//   9.2     red life expectancy and the epidemics; blue the share of children dying before five, and the cures
//   9.3     red the CO₂ burned each year; blue the CO₂ in the air; the factory paper, its smoke dark
//   9.4     red trade as a share of world output, and the governments that turned to the market; blue Asia's new factories
//   9.5     red each country from the year it had universal suffrage for men and women; dark the states that never had it
//   9.6     red the World Cup's hosts, the latest raised; blue the places popular culture spread from, rings going out
//   9.7     red the movements against globalization's costs; blue the trade bloc and the WTO they protested
//   9.8     red each state from the year it joined the United Nations, and the count on graph paper
//   9.9     the period on one strip: red the economy and technology, blue institutions and rights, dark disease and the
//           environment, ink resistance; wars as dark bars
// Every scene's year runs forward once a run and back at its end (model.js yearOf), and things fade at the ends, so no
// loop jumps.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, putAt, rod, setRod, bars } from '../kit.js';
import { hexMap, crowd, factory, timeline } from '../maps-world.js';
import * as M from './model.js';

export const ST = { cover: 0, tech: 60, health: 110, env: 160, econ: 210, rights: 270, culture: 330, resist: 390, inst: 450, time: 510 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark', text) => ({ cls, html, at, text });
const ends = (u, e = 0.05) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const runU = c => frac(c / M.RUN);
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const Y = y => `${Math.floor(y)}`;
// the world as paper relief, cropped to the inhabited latitudes (north of 64.5° the world map's rows carry a stray band
// of Russia, as history/present notes); 40 units for the whole 360°
const CROP = [-130, 156, -45, 64.5];
const worldMap = (parent, X, z = 0) => hexMap(parent, 'world', { at: [X, 0, z], width: 40, crop: CROP, graticule: 15, name: "Tierra" });
// a board on an easel, leaning back by `lean` so a camera above sees the graph paper face on; W(v) → world
function easel(parent, at, lean) {
  const g = new THREE.Group(); g.position.set(...at); g.rotation.x = -lean; parent.add(g);
  g.W = v => (g.updateMatrixWorld(true), g.localToWorld(v));
  return g;
}
const onEasel = (g, L) => L.map(l => ({ ...l, at: () => { const p = l.at(); return p && g.W(p); } }));
// a graph that draws itself with the year: a red (or blue) curve from x0 to the year, a dot riding its tip
function drawn(B, parent, S, { pal = 'red', name, r = 0.05 } = {}) {
  const cv = liveCurve(B, parent, { r, pal, name });
  const tip = dot(parent, { r: 0.11, pal, name: `${name}: este año` }); tip.userData.home = null;
  const f = y => M.at(S, y);
  return { cv, tip, set(y, e) {
    cv.visible = e > 0.02 && y > S[0][0] + 0.3; if (cv.visible) cv.set(f, S[0][0], Math.min(y, S[S.length - 1][0]));
    sc(tip, e * smooth(S[0][0], S[0][0] + 1, y)); if (tip.visible) putAt(B, tip, Math.min(y, S[S.length - 1][0]), f(y), 0.08);
  } };
}

// ---------- small solids for 9.1: the craft that crossed the Atlantic, each facing +x, about 1 long ----------
function liner(g, pal) {
  const hull = new THREE.Shape([[-0.6, 0.1], [0.66, 0.1], [0.52, -0.08], [-0.55, -0.08]].map(([x, y]) => new THREE.Vector2(x, y)));
  const hg = new THREE.ExtrudeGeometry(hull, { depth: 0.24, bevelEnabled: false }); hg.translate(0, 0.08, -0.12);
  part(g, hg, { pal: 'paper', tone: 'mid', name: "Casco", ex: [0, -0.15, 0] });
  part(g, box(0.86, 0.1, 0.18, 0.01), { pal: 'paper', tone: 'mid', name: "Cubiertas", pos: [-0.02, 0.23, 0], ex: [0, 0.15, 0] });
  for (let k = 0; k < 4; k++) part(g, cyl(0.04, 0.2, 14), { pal, tone: 'mid', name: "Chimeneas (turbinas de vapor de carbón)", pos: [-0.3 + 0.2 * k, 0.38, 0], ex: [0, 0.35, 0] });
}
function biplane(g, pal) {
  part(g, box(0.7, 0.1, 0.1, 0.02), { pal: 'paper', tone: 'mid', name: "Fuselaje", ex: [0, 0, 0] });
  for (const y of [-0.06, 0.12]) part(g, box(0.16, 0.025, 1.1, 0.008), { pal, tone: 'mid', name: "Alas (dos, con tirantes)", pos: [0.08, y, 0], ex: [0, y * 3, 0] });
  for (const z of [-0.3, 0.3]) part(g, cyl(0.05, 0.1, 12), { pal: 'dark', tone: 'mid', name: "Motores (dos hélices)", pos: [0.16, 0.03, z], rot: [0, 0, Math.PI / 2], ex: [0.2, 0, z * 0.4] });
  part(g, box(0.1, 0.12, 0.3, 0.01), { pal, tone: 'mid', name: "Cola", pos: [-0.36, 0.06, 0], ex: [-0.3, 0, 0] });
}
function jet(g, pal, sst = false) {
  const body = new THREE.CapsuleGeometry(sst ? 0.05 : 0.07, sst ? 1.05 : 0.86, 6, 14); body.rotateZ(Math.PI / 2);
  part(g, body, { pal: 'paper', tone: 'mid', name: "Fuselaje" });
  if (sst) {   // a delta wing
    const d = new THREE.Shape([[0.15, 0], [-0.5, 0.36], [-0.5, -0.36]].map(([x, z]) => new THREE.Vector2(x, z)));
    const dg = new THREE.ExtrudeGeometry(d, { depth: 0.02, bevelEnabled: false }); dg.rotateX(Math.PI / 2); dg.translate(0, -0.02, 0);
    part(g, dg, { pal, tone: 'mid', name: "Ala delta", ex: [0, -0.2, 0] });
  } else {     // swept wings and four engines
    for (const s of [-1, 1]) {
      part(g, box(0.22, 0.02, 0.62, 0.008), { pal, tone: 'mid', name: "Alas en flecha", pos: [-0.05, -0.03, s * 0.34], rot: [0, s * 0.55, 0], ex: [0, 0, s * 0.3] });
      for (const z of [0.2, 0.4]) part(g, cyl(0.03, 0.12, 10), { pal: 'dark', tone: 'mid', name: "Motores a reacción (cuatro)", pos: [0.02 - 0.12 * z, -0.07, s * z], rot: [0, 0, Math.PI / 2], ex: [0, -0.15, s * 0.3] });
    }
  }
  part(g, box(0.16, 0.18, 0.02, 0.006), { pal, tone: 'mid', name: "Aleta de cola", pos: [sst ? -0.5 : -0.44, 0.12, 0], ex: [-0.2, 0.2, 0] });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- cover: the links that joined the world, 1900–2024, and the world's people ----------
  {
    const X = ST.cover, map = worldMap(root, X);
    const lg = asm('links', root, { title: "Vínculos a través de la distancia", sub: "radio, aviación, cable, contenedores, reactores, la Web" });
    const links = M.LINKS.map(l => ({ l, r: map.growRoute(lg, l.pts, { pal: 'red', r: 0.07, lift: 0.12, arc: l.key === 'suez' || l.key === 'web' ? 0 : 0.06, name: `${l.name}, ${l.y}` }),
      a: map.pin(lg, ...l.pts[0], { pal: 'red', name: l.who, s: 1.1 }), b: map.pin(lg, ...l.pts[l.pts.length - 1], { pal: 'red', name: l.who, s: 1.1 }) }));
    // the world's people: one blue disc per billion, the top one growing, standing in the south Pacific
    const pg = asm('people', root, { title: "La población del mundo", sub: "un disco por cada mil millones" }), base = map.P(-112, -32);
    const discs = Array.from({ length: 9 }, (_, k) => { const m = part(pg, cyl(0.85, 0.24, 40), { pal: 'blue', tone: 'mid', name: `Mil millones n.º ${k + 1}`, pos: [base.x, base.y + 0.13 + 0.26 * k, base.z], ex: [0, 0.12 * k, 0] }); m.userData.home = null; return { m, k }; });
    let year = M.COVER.from, e = 0;
    const latest = y => { let k = null; for (const q of links) if (q.l.y <= y) k = q; return k; };
    labels.push(
      mark('', () => e > 0.3 ? map.P(-112, -32, 2.9) : null, 'board', () => `${(M.at(M.POP, year)).toFixed(1)} mil millones de personas`),
      mark('', () => e > 0.3 ? map.P(-112, -42, 0.4) : null, 'board', () => Y(year)),
      mark('', () => { const q = latest(year); return q && e > 0.3 && year > q.l.y + 1 ? q.r.at(0.5).add(V(0, 0.7, 0)) : null; }, "vec red", () => { const q = latest(year); return q ? `${q.l.name}, ${q.l.y}` : ''; }));
    ups.push(s => {
      const u = runU(s.c); year = M.coverYear(s.c); e = ends(u);
      for (const q of links) {
        const w = smooth(q.l.y, q.l.y + 4, year) * e;
        q.r.set(w); sc(q.a, e * smooth(q.l.y - 0.5, q.l.y, year)); sc(q.b, e * smooth(q.l.y + 3, q.l.y + 4, year));
      }
      const pop = M.at(M.POP, year);
      for (const { m, k } of discs) { const f = Math.min(Math.max(pop - k, 0), 1) * e; m.visible = f > 1e-3; m.scale.set(1, Math.max(f, 1e-3), 1); m.position.y = base.y + 0.26 * k + 0.12 * f; }
      map.flush();
    });
  }

  // ---------- 9.1 the shrinking Atlantic (crossings at their real speeds) and the Green Revolution's yields ----------
  {
    const X = ST.tech, W = 4.4, LANE = [2.1, 0.8, -0.5, -1.8], craftY = [0.12, 0.7, 0.9, 1.1];
    const sg = asm('shores', root, { title: "El Atlántico Norte", sub: "de Nueva York a Europa, unos 5,600 km" });
    part(sg, box(2.2, 0.36, 6.2, 0.04), { pal: 'base', tone: 'mid', name: "América del Norte", pos: [X - W - 1.1, 0.18 - 0.36, 0.1] });
    part(sg, box(2.2, 0.36, 6.2, 0.04), { pal: 'base', tone: 'mid', name: "Europa", pos: [X + W + 1.1, 0.18 - 0.36, 0.1] });
    part(sg, box(2 * W, 0.04, 6.2, 0.01), { pal: 'dark', tone: 'faint', name: "El océano", pos: [X, -0.04, 0.1], mat: shadeMat('dark', { opacity: 0.16 }) });
    const build = [liner, biplane, (g, p) => jet(g, p), (g, p) => jet(g, p, true)];
    const crafts = M.CROSS.map((r, k) => {
      const g = asm(r.key, root, { title: `${r.who}, ${r.y}`, sub: `${r.name}: unas ${r.h} horas de travesía` });
      const o = new THREE.Group(); g.add(o); build[k](o, 'red'); o.scale.setScalar(k ? 1.2 : 1.6);
      return { r, k, o };
    });
    // the radio signal: an ink pulse that crosses in an instant, six times a run
    const rg = asm('signal', root, { title: "Una señal de radio, desde 1901", sub: "a través del océano en cerca de una centésima de segundo" });
    const sl = rod(rg, { r: 0.012, pal: 'dark', tone: 'lo', name: "Trayectoria de la radio" }); setRod(sl, V(X - W, 1.6, -3.0), V(X + W, 1.6, -3.0));
    for (const s of [-1, 1]) part(rg, cyl(0.04, 1.6, 8), { pal: 'dark', tone: 'mid', name: s < 0 ? "Antena, Terranova" : "Antena, Cornualles", pos: [X + s * W, 0.8, -3.0] });
    const pulse = part(rg, new THREE.SphereGeometry(0.16, 16, 10), { pal: 'ink', tone: 'hi', name: "La señal" }); pulse.userData.home = null;
    // the Green Revolution: world cereal yield on graph paper behind the ocean
    const ux = 0.13, uy = 0.62, Bd = graphBoard(root, { at: [X - 4.2 - 1960 * ux, 2.2, -4.4], x: [1960, 2025], y: [0, 5], unit: [ux, uy], grid: [5, 1], ticks: [10, 1] });
    const yg = asm('yield', root, { title: "Rendimiento mundial de cereales", sub: "toneladas por hectárea, 1961–2023 (FAO)" });
    const yc = drawn(Bd, yg, M.YIELD, { pal: 'red', name: "Rendimiento de cereales" });
    let yy = 1961, ye = 0;
    labels.push(...Bd.tickLabels({ xName: 'year', yName: "t / ha", skipX: [1960], skipY: [5] }),
      mark("América del Norte", () => V(X - W - 1.1, 0.3, 3.6)), mark("Europa", () => V(X + W + 1.1, 0.3, 3.6)),
      mark("radio, 1901", () => V(X, 1.95, -3.0), 'tick'),
      ...M.CROSS.map((r, k) => mark(`${r.y} · ${r.h} h`, () => V(X - W - 1.1, 0.05 + craftY[k] * 0.4, LANE[k]), 'tick')),
      mark('', () => ye > 0.3 ? Bd.P(Math.min(yy, 2023), M.at(M.YIELD, yy), 0.1).add(V(0.2, 0.42, 0)) : null, "vec red", () => `${M.at(M.YIELD, yy).toFixed(2)} t`));
    ups.push(s => {
      const u = runU(s.c);
      for (const { k, o } of crafts) {
        const v = M.crossU(s.c, k), w = smooth(0.04, 0.96, v);
        o.position.set(X - W + 0.6 + (2 * W - 1.2) * w, craftY[k] + (k ? 0.12 * Math.sin(Math.PI * w) : 0.02 * Math.sin(TAU * 5 * w)), LANE[k]);
        sc(o, (k ? 1.2 : 1.6) * ends(v, k ? 0.05 : 0.02));
      }
      const p = frac(M.TECH.signal * s.c / M.TECH.run), q = smooth(0.0, 0.04, p);
      pulse.position.set(X - W + 2 * W * q, 1.6, -3.0); sc(pulse, Math.sin(Math.PI * Math.min(p / 0.04, 1)) ** 0.5 * (p < 0.04 ? 1 : 0));
      yy = M.yieldYear(s.c); ye = ends(u); yc.set(yy, ye);
    });
  }

  // ---------- 9.2 disease and health: life expectancy and child mortality, 1900–2024, with the epidemics and the cures ----------
  {
    // life expectancy stacked over child mortality, the same years under each other
    const X = ST.health, ux = 0.062, B1 = graphBoard(root, { at: [X - 3.9 - 1900 * ux, 5.7, 0], x: [1900, 2025], y: [0, 80], unit: [ux, 0.06], grid: [10, 10], ticks: [25, 20] });
    const B2 = graphBoard(root, { at: [X - 3.9 - 1900 * ux, 0, 0], x: [1900, 2025], y: [0, 45], unit: [ux, 0.1067], grid: [10, 5], ticks: [25, 10] });
    const lg = asm('life', root, { title: "Esperanza de vida al nacer, mundo", sub: "años, 1900–2023 (Riley; ONU)" });
    const cg = asm('child', root, { title: "Niños que mueren antes de los cinco años, mundo", sub: "porcentaje, 1900–2024 (Gapminder; UN IGME)" });
    const life = drawn(B1, lg, M.LIFE, { pal: 'red', name: "Esperanza de vida" }), child = drawn(B2, cg, M.CHILD, { pal: 'blue', name: "Mortalidad infantil" });
    // the epidemics hang below the curve (red), the cures stand above it (blue): a stem from the curve to its label
    const tg = asm('threats', root, { title: "Epidemias", sub: "influenza, VIH/sida, ébola, COVID-19" }), kg = asm('cures', root, { title: "Curas", sub: "antibióticos, vacunas, erradicación" });
    const LBL = { 1918: 16, 1928: 58, 1955: 68, 1980: 77, 1981: 42, 2014: 50, 2020: 30 };
    const pins = M.HEALTH.map(h => {
      const g = h.pal === 'red' ? tg : kg, stem = rod(g, { r: 0.022, pal: 'dark', tone: 'mid', name: h.name }), ball = dot(g, { r: 0.1, pal: h.pal, name: `${h.name}, ${h.y}` });
      ball.userData.home = null; return { h, stem, ball, top: LBL[h.y] };
    });
    let hy = 1900, he = 0;
    labels.push(...B1.tickLabels({ xName: 'year', yName: 'years', skipY: [80] }), ...B2.tickLabels({ xName: 'year', yName: '%', skipY: [40] }),
      mark("esperanza de vida", () => B1.P(1962, 26, 0.1)), mark("niños que mueren antes de los cinco años", () => B2.P(1975, 38, 0.1)),
      ...pins.map(p => mark(`${p.h.name}`, () => he > 0.3 && hy >= p.h.y + 1 ? B1.P(p.h.y, p.top, 0.1).add(V(0, p.top > M.at(M.LIFE, p.h.y) ? 0.22 : -0.22, 0)) : null, 'tick')),
      mark('', () => he > 0.3 ? B1.P(Math.min(hy, 2023), M.at(M.LIFE, hy), 0.1).add(V(0.3, 0.35, 0)) : null, "vec red", () => `${M.at(M.LIFE, hy).toFixed(1)}`),
      mark('', () => he > 0.3 ? B2.P(Math.min(hy, 2024), M.at(M.CHILD, hy), 0.1).add(V(0.3, 0.35, 0)) : null, "vec blue", () => `${M.at(M.CHILD, hy).toFixed(1)}%`));
    ups.push(s => {
      const u = runU(s.c); hy = M.healthYear(s.c); he = ends(u);
      life.set(hy, he); child.set(hy, he);
      for (const p of pins) {
        const k = smooth(p.h.y, p.h.y + 2, hy) * he, v = M.at(M.LIFE, p.h.y);
        p.stem.visible = k > 0.01; if (p.stem.visible) setRod(p.stem, B1.P(p.h.y, v, 0.05), B1.P(p.h.y, v + (p.top - v) * k, 0.05));
        sc(p.ball, k); putAt(B1, p.ball, p.h.y, v + (p.top - v) * k, 0.07);
      }
    });
  }

  // ---------- 9.3 the environment: CO₂ burned each year and CO₂ in the air; a factory smoking in proportion ----------
  {
    // emissions stacked over the concentration; the factory stands to the right
    const X = ST.env, ux = 0.062, B1 = graphBoard(root, { at: [X - 6 - 1900 * ux, 6.0, -1.5], x: [1900, 2025], y: [0, 40], unit: [ux, 0.12], grid: [10, 5], ticks: [25, 10] });
    const B2 = graphBoard(root, { at: [X - 6 - 1900 * ux, 0.5 - 260 * 0.0267, -1.5], x: [1900, 2025], y: [260, 440], unit: [ux, 0.0267], grid: [10, 20], ticks: [25, 40] });
    const eg = asm('emissions', root, { title: "CO₂ de los combustibles fósiles y la industria", sub: "miles de millones de toneladas al año (Global Carbon Budget)" });
    const pg = asm('ppm', root, { title: "CO₂ en la atmósfera", sub: "partes por millón (núcleos de hielo, luego NOAA)" });
    const em = drawn(B1, eg, M.CO2, { pal: 'red', name: "CO₂ emitido" }), cc = drawn(B2, pg, M.PPM, { pal: 'blue', name: "CO₂ en el aire" });
    const pre = rod(pg, { r: 0.02, pal: 'dark', tone: 'mid', name: "Antes de la industria: unos 280 ppm" }); setRod(pre, B2.P(1900, M.PREIND, 0.04), B2.P(2025, M.PREIND, 0.04));
    // the factory: its smoke puffs (dark) come thicker as the year's emissions grow
    const fg = asm('factory', root, { title: "Industria", sub: "carbón, petróleo y gas quemados para producir energía y bienes" });
    const fx = factory(fg, { s: 2.2, teeth: 4, name: "Fábrica" }); fx.position.set(X + 4.6, 0, 1.0);
    const stackTop = V(X + 4.6 + 0.32 * 4 * 2.2 / 2 - 0.12 * 2.2, 1.76, 1.0 - 0.6 * 2.2 / 4);
    const puffs = Array.from({ length: M.ENV.puffs * 2 }, (_, k) => { const m = part(fg, new THREE.SphereGeometry(0.22, 14, 10), { pal: 'dark', tone: 'lo', name: "Humo (CO₂ y hollín)", mat: shadeMat('dark', { opacity: 0.6 }) }); m.userData.home = null; return { m, k }; });
    let ey = 1900, ee = 0;
    labels.push(...B1.tickLabels({ xName: 'year', yName: "mil millones t", skipY: [40] }), ...B2.tickLabels({ xName: 'year', yName: 'ppm', skipY: [440] }),
      mark("antes de la industria", () => B2.P(1960, M.PREIND + 7, 0.1), 'tick'),
      mark('', () => ee > 0.3 ? B1.P(Math.min(ey, 2024), M.at(M.CO2, ey), 0.1).add(V(0.3, 0.35, 0)) : null, "vec red", () => `${M.at(M.CO2, ey).toFixed(1)} mil millones t`),
      mark('', () => ee > 0.3 ? B2.P(Math.min(ey, 2024), M.at(M.PPM, ey), 0.1).add(V(0.3, 0.35, 0)) : null, "vec blue", () => `${Math.round(M.at(M.PPM, ey))} ppm`));
    ups.push(s => {
      const u = runU(s.c); ey = M.envYear(s.c); ee = ends(u);
      em.set(ey, ee); cc.set(ey, ee);
      const rate = M.at(M.CO2, ey) / M.CO2[M.CO2.length - 1][1];   // 0.05 in 1900 to 1 now
      for (const { m, k } of puffs) {
        const v = frac(s.c / 5 + k / puffs.length), on = k < Math.ceil(puffs.length * rate) ? 1 : 0;
        m.position.copy(stackTop).add(V(0.9 * v, 2.6 * v, -0.2 * v));
        sc(m, on * ee * (0.5 + 1.4 * v) * Math.sin(Math.PI * v) ** 0.5);
      }
    });
  }

  // ---------- 9.4 the global economy: the turn to the market, Asia's factories, and trade as a share of output ----------
  {
    const X = ST.econ, map = worldMap(root, X);
    const lib = Object.fromEntries(M.LIBERAL.map(r => [r.country, r.y])), mk = Object.fromEntries(M.MAKERS.map(r => [r.country, r.y]));
    const L = map.layer(asm('liberal', root, { title: "El giro hacia el mercado", sub: "Chile, China, Gran Bretaña, Estados Unidos, México, India, Rusia" }), { pal: 'red', name: "Reformas de libre mercado", where: t => t.country in lib });
    const A = map.layer(asm('makers', root, { title: "Las fábricas exportadoras de Asia", sub: "desde los “Tigres Asiáticos”" }), { pal: 'blue', name: "Manufactura de exportación", where: t => t.country in mk });
    const lean = 0.5, eg = easel(root, [X, 0.3, -8.4], lean), ux = 0.105, uy = 0.075;
    const Bd = graphBoard(eg, { at: [-8.1 - 1870 * ux, 0, 0], x: [1870, 2025], y: [0, 70], unit: [ux, uy], grid: [10, 10], ticks: [20, 10] });
    const tg = asm('trade', eg, { title: "Comercio mundial", sub: "exportaciones más importaciones, % de la producción mundial, 1870–2024" });
    const tr = drawn(Bd, tg, M.TRADE, { pal: 'red', name: "Comercio, % de la producción mundial" });
    let ty = 1870, te = 0;
    const latest = y => { let k = null; for (const r of M.LIBERAL) if (r.y <= y) k = r; return k; };
    labels.push(...onEasel(eg, Bd.tickLabels({ xName: 'year', yName: "% de la producción" })),
      ...onEasel(eg, [mark('1913', () => te > 0.3 && ty > 1915 ? Bd.P(1913, 34, 0.1) : null, 'tick'), mark('1945', () => te > 0.3 && ty > 1947 ? Bd.P(1945, 5, 0.1) : null, 'tick'),
        mark('2008', () => te > 0.3 && ty > 2010 ? Bd.P(2008, 66, 0.1) : null, 'tick'),
        mark('', () => te > 0.3 ? Bd.P(Math.min(ty, 2024), M.at(M.TRADE, ty), 0.1).add(V(0.35, 0.4, 0)) : null, "vec red", () => `${M.at(M.TRADE, ty).toFixed(0)}%`)]),
      ...M.LIBERAL.map(r => { const [lo, la] = r.at;
        return mark(`${r.country === 'USA' ? 'US' : r.country === 'United Kingdom' ? "Gran Bretaña" : r.country} ${r.y}`, () => te > 0.3 && ty >= r.y + 0.5 ? map.P(lo, la, 0.6) : null); }),
      mark("Las fábricas de Asia", () => te > 0.3 && ty > 1970 ? map.P(118, 6, 0.6) : null));
    ups.push(s => {
      const u = runU(s.c); ty = M.econYear(s.c); te = ends(u); tr.set(ty, te);
      L.set(t => te * smooth(lib[t.country], lib[t.country] + 1.5, ty));
      A.set(t => te * 0.6 * smooth(mk[t.country], mk[t.country] + 3, ty));
      map.flush();
    });
  }

  // ---------- 9.5 rights: universal suffrage for men and women, country by country ----------
  {
    const X = ST.rights, map = worldMap(root, X);
    const S = map.layer(asm('suffrage', root, { title: "Sufragio universal", sub: "hombres y mujeres, según el Lexical Index" }), { pal: 'red', name: "Sufragio universal", where: t => t.country in M.SUFFRAGE });
    const N = map.layer(asm('never', root, { title: "Sin voto universal en 2024", sub: "Arabia Saudita, Catar, Emiratos Árabes Unidos" }), { pal: 'dark', name: "Sin sufragio universal", where: t => M.NEVER.includes(t.country) });
    const ug = asm('udhr', root, { title: "La Declaración Universal de los Derechos Humanos", sub: "adoptada en París, 10 de diciembre de 1948" });
    const up = map.pin(ug, 2.35, 48.86, { pal: 'blue', name: "Palacio de Chaillot, París", s: 1.6 });
    const nC = M.sufLands;
    let ry = 1890, re = 0;
    labels.push(mark('', () => re > 0.3 ? map.P(-112, -38, 0.4) : null, 'board', () => `${Y(ry)}: ${M.sufCount(ry)} de ${nC}`),
      mark("Nueva Zelanda 1893", () => re > 0.3 && ry > 1894 ? map.P(150, -44, 0.5) : null),
      mark("EE. UU. 1965", () => re > 0.3 && ry > 1966 ? map.P(-98, 38, 0.6) : null), mark("Suiza 1971", () => re > 0.3 && ry > 1972 ? map.P(-8, 44, 0.5) : null),
      mark("Sudáfrica 1994", () => re > 0.3 && ry > 1995 ? map.P(24, -36, 0.6) : null), mark("Declaración Universal, 1948", () => re > 0.3 && ry > M.RIGHTS.udhr ? map.P(2.35, 51.5, 1.4) : null));
    ups.push(s => {
      const u = runU(s.c); ry = M.sufYear(s.c); re = ends(u);
      S.set(t => re * smooth(M.SUFFRAGE[t.country], M.SUFFRAGE[t.country] + 1.5, ry));
      N.all(re * 0.5);
      sc(up, re * smooth(M.RIGHTS.udhr, M.RIGHTS.udhr + 1, ry));
      map.flush();
    });
  }

  // ---------- 9.6 culture: the World Cup goes round the world; popular culture broadcast from many places ----------
  {
    const X = ST.culture, map = worldMap(root, X);
    const hosts = {}; for (const [y, cs] of M.CUPS) for (const c of cs) (hosts[c] ||= []).push(y);
    const C = map.layer(asm('cups', root, { title: "Las sedes de la Copa Mundial de la FIFA", sub: "1930–2022: la más reciente, en lo alto" }), { pal: 'red', name: "Sedes de la Copa Mundial", lift: 0.3, where: t => t.country in hosts });
    const sg = asm('sources', root, { title: "De dónde vino la cultura popular", sub: "Hollywood, reggae, Bollywood, anime, telenovelas, K-pop" });
    const src = M.SOURCES.map(p => {
      const pin = map.pin(sg, p.lon, p.lat, { pal: 'blue', name: `${p.name}: ${p.what}`, s: 1.3 });
      const rings = [0, 1].map(() => { const r = part(sg, new THREE.TorusGeometry(1, 0.035, 6, 48).rotateX(Math.PI / 2), { pal: 'blue', tone: 'mid', name: `${p.name}, dando la vuelta al mundo`, mat: shadeMat('blue', { opacity: 0.999 }) }); r.userData.home = null; return r; });
      return { p, pin, rings, at: map.P(p.lon, p.lat, 0.1) };
    });
    let cy = 1926, ce = 0;
    const OFF = { hollywood: [0, 0.9], reggae: [1.5, 0.3], bollywood: [-1.2, 0.5], anime: [1.2, 0.6], kpop: [-0.2, -0.8], telenovela: [1.9, 0.2] };
    labels.push(mark('', () => ce > 0.3 ? map.P(-112, -38, 0.4) : null, 'board', () => { const k = M.cupNow(cy); return k ? `Copa Mundial ${k[0]}: ${M.CUP_HOST[k[0]] || k[1][0]}` : `${Y(cy)}`; }),
      ...src.map(q => mark(`${q.p.name} ${q.p.y}`, () => ce > 0.3 && cy >= q.p.y + 1 ? q.at.clone().add(V(OFF[q.p.key][0], 0.7, OFF[q.p.key][1])) : null)));
    ups.push(s => {
      const u = runU(s.c); cy = M.cupYear(s.c); ce = ends(u);
      const now = M.cupNow(cy);
      // each host rises in its year; the latest stands high until the next, then settles to show it has hosted
      C.set(t => { const ys = hosts[t.country].filter(y => y <= cy + 1e-6); if (!ys.length) return 0; const y = ys[ys.length - 1]; return ce * (0.5 + 1.5 * (now && now[1].includes(t.country) && now[0] === y ? smooth(y, y + 0.8, cy) : 0)) * smooth(ys[0], ys[0] + 0.8, cy); });
      for (const q of src) {
        const on = ce * smooth(q.p.y, q.p.y + 2, cy); sc(q.pin, on);
        q.rings.forEach((r, j) => { const v = frac(s.c / 5 + j / 2 + q.p.lon / 360); r.position.copy(q.at); r.scale.setScalar(Math.max(0.2 + 2.2 * v, 1e-3) * (on > 0.01 ? 1 : 1e-3)); r.visible = on > 0.01; r.material.uniforms.uOpacity.value = on * (1 - v); });
      }
      map.flush();
    });
  }

  // ---------- 9.7 resistance: movements against globalization's costs; the Seattle protest of 1999 ----------
  {
    const X = ST.resist, map = worldMap(root, X);
    const pg = asm('protests', root, { title: "Movimientos y protestas", sub: "ambientales y económicos, 1971–2011" });
    const pins = M.PROTESTS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'red', name: `${p.name}, ${p.y}: ${p.what}`, s: 1.5 }) }));
    const NAFTA = ['USA', "Canadá", 'Mexico'];
    const ng = asm('nafta', root, { title: "El TLCAN y la OMC", sub: "los acuerdos comerciales protestados, 1994 y 1995" });
    const B = map.layer(ng, { pal: 'blue', name: "TLCAN (1994)", where: t => NAFTA.includes(t.country) });
    const wto = map.pin(ng, 6.14, 46.2, { pal: 'blue', name: "Sede de la OMC, Ginebra (1995)", s: 1.4 });
    // Seattle, 1999: protesters circling the convention centre where the WTO met, set out in the Pacific beside the map
    const sx = map.P(-130, 30).x - 3.2, sz = map.P(-130, 30).z;
    const seg = asm('seattle', root, { title: "Seattle, 30 de noviembre de 1999", sub: "los manifestantes impiden que comience la reunión de la OMC" });
    part(seg, box(1.6, 0.6, 1.0, 0.03), { pal: 'blue', tone: 'mid', name: "Centro de convenciones (la reunión de la OMC)", pos: [sx, 0.3, sz] });
    part(seg, box(4.2, 0.06, 3.4, 0.02), { pal: 'board', tone: 'faint', name: "Centro de Seattle", pos: [sx, -0.03, sz] });
    const NP = 36, folk = crowd(seg, NP, { pal: 'red', tone: 'mid', name: "Manifestantes (decenas de miles)", o: [sx, 0, sz], r: 4 });
    let py = 1965, pe = 0;
    const latest = y => { let k = null; for (const q of pins) if (q.p.y <= y) k = q; return k; };
    const OFF = { greenpeace: [-0.6, -1.0], chipko: [0, -0.9], greenbelt: [1.8, 0], zapatista: [1.4, 0.8], seattle: [1.6, 0.6], occupy: [1.6, 0] };
    labels.push(mark('', () => pe > 0.3 ? map.P(-112, -38, 0.4) : null, 'board', () => Y(py)),
      ...pins.map(q => mark(`${q.p.name} ${q.p.y}`, () => pe > 0.3 && py >= q.p.y + 0.5 ? map.P(q.p.lon, q.p.lat, 0.9).add(V(OFF[q.p.key][0], 0, OFF[q.p.key][1])) : null)),
      mark("Seattle, 1999", () => V(sx, 0.1, sz + 2.1)), mark('WTO', () => pe > 0.3 && py >= 1995.5 ? map.P(6.14, 43.5, 0.9) : null));
    ups.push(s => {
      const u = runU(s.c); py = M.resYear(s.c); pe = ends(u);
      for (const q of pins) sc(q.g, pe * smooth(q.p.y, q.p.y + 1, py));
      B.all(pe * 0.5 * smooth(1994, 1995, py)); sc(wto, pe * smooth(1995, 1996, py));
      const k = pe * smooth(1999, 2000, py);
      folk.begin();
      for (let j = 0; j < NP; j++) { const a = TAU * (j / NP + s.c / M.RUN), r = 1.1 + 0.25 * (j % 3); folk.put(sx + r * 1.4 * Math.cos(a), 0.02 * Math.abs(Math.sin(TAU * 8 * s.c / M.RUN + j)), sz + r * Math.sin(a), k); }
      folk.end();
      map.flush();
    });
  }

  // ---------- 9.8 institutions: the United Nations grows from 51 members to 193 ----------
  {
    const X = ST.inst, map = worldMap(root, X);
    const U = map.layer(asm('unmap', root, { title: "Miembros de las Naciones Unidas", sub: "cada Estado desde el año que indica la ONU" }), { pal: 'red', name: "Estados miembros de la ONU", where: t => t.country in M.UNJOIN });
    const lean = 0.5, eg = easel(root, [X, 0.3, -8.4], lean), ux = 0.2, uy = 0.026;
    const Bd = graphBoard(eg, { at: [-7.5 - 1940 * ux, 0, 0], x: [1940, 2015], y: [0, 200], unit: [ux, uy], grid: [5, 25], ticks: [10, 50] });
    const mg = asm('members', eg, { title: "Cuántos miembros", sub: "de 51 en 1945 a 193 en 2011 (ONU)" });
    const br = bars(Bd, mg, M.UNGROW.length, { pal: 'red', name: "Miembros de la ONU", depth: 0.14 });
    let uy0 = 1940, ue = 0;
    labels.push(...onEasel(eg, [...Bd.tickLabels({ xName: 'year', yName: 'members', skipY: [200] }),
      mark('', () => ue > 0.3 && uy0 >= 1945 ? Bd.P(Math.min(uy0, 2014), M.unAt(uy0) + 22, 0.1) : null, "vec red", () => `${M.unAt(uy0)}`)]),
      mark('', () => ue > 0.3 ? map.P(-112, -38, 0.4) : null, 'board', () => Y(uy0)));
    ups.push(s => {
      const u = runU(s.c); uy0 = M.unYear(s.c); ue = ends(u);
      U.set(t => ue * smooth(M.UNJOIN[t.country], M.UNJOIN[t.country] + 1, uy0));
      br.set(M.UNGROW.map(([y, n], i) => { const b = (M.UNGROW[i + 1] || [2015])[0]; return [y, Math.min(b, Math.max(uy0, y)), n * ue * smooth(y, y + 0.6, uy0)]; }));
      map.flush();
    });
  }

  // ---------- 9.9 the period on one strip: the events rise as the year reaches them; wars as dark bars ----------
  {
    const X = ST.time, tl = timeline(root, { at: [X, 0, 0], from: M.TIME.from, to: M.TIME.to, width: 26, step: 5, label: 10 });
    const tg = asm('timeline', root, { title: "Globalización, 1900–2024", sub: "los puntos de inflexión del período" });
    const pal = { tech: 'red', inst: 'blue', ill: 'dark', resist: 'ink', war: 'dark' };
    M.SPANS.forEach((sp, i) => tl.span(sp.a, sp.b, { pal: sp.kind === 'war' ? 'dark' : pal[sp.kind], name: sp.name, row: i % 2 ? 1 : -1, h: 0.08 }));
    // as in history/contact: each label ends at its pin, and a pin stands a step above every earlier pin of its row that its
    // label would reach over. Technology and the economy rise above the strip; everything else hangs below.
    const CH = 0.17, STEP = 0.5, show = M.EVENTS.filter(e => e.tl), placed = [];
    const pins = show.map(e => {
      const up = e.kind === 'tech' || e.kind === 'resist' ? 1 : -1, text = `${e.y} ${e.short}`, x = tl.X(e.y).x, w = text.length * CH + 0.3;
      const lvl = placed.filter(q => q.up === up && q.x > x - w).reduce((m, q) => Math.max(m, q.lvl + 1), 0);
      placed.push({ up, x, lvl });
      const g = new THREE.Group(); tg.add(g); const hgt = 0.6 + STEP * lvl;
      const stem = part(g, cyl(0.02, 1, 8).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: e.text }); stem.userData.home = null;
      const head = part(g, new THREE.SphereGeometry(0.1, 16, 10), { pal: pal[e.kind], tone: 'hi', name: e.text }); head.userData.home = null;
      g.position.copy(tl.X(e.y)); g.position.z -= 0.1; if (up < 0) g.position.y -= 0.06;
      return { e, g, stem, head, hgt, up, text };
    });
    const cur = part(tg, box(0.05, 1, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "El año" }); cur.userData.home = null;
    const TOP = 0.6 + STEP * Math.max(...placed.map(q => q.up > 0 ? q.lvl : 0)) + 0.5, BOT = 0.6 + STEP * Math.max(...placed.map(q => q.up < 0 ? q.lvl : 0)) + 0.4;
    cur.scale.y = TOP + BOT;
    let yr = M.TIME.from;
    labels.push(...tl.tickLabels(), ...pins.map(p => mark(p.text, () => yr >= p.e.y + 0.5 ? p.g.position.clone().add(V(-0.16, p.up * p.hgt, 0)) : null, 'axis')),
      mark('', () => tl.X(yr).add(V(0.12, TOP + 0.1, 0.15)), 'board', () => Y(yr)));
    ups.push(s => {
      yr = M.timeYear(s.c);
      cur.position.copy(tl.X(yr)).add(V(0, (TOP - BOT) / 2, 0.15));
      for (const p of pins) {
        const a = smooth(p.e.y - 0.5, p.e.y + 1.2, yr), b = smooth(p.e.y + 0.6, p.e.y + 2, yr);
        p.stem.visible = a > 1e-3; p.stem.scale.y = Math.max(a * p.hgt, 1e-3); p.stem.rotation.x = p.up < 0 ? Math.PI : 0;
        sc(p.head, b); p.head.position.y = p.up * a * p.hgt;
      }
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
