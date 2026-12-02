// The figure for Revolutions, c. 1750–1900: one scene per idea along +x, the camera flying between them page by page.
// Colour code. The Atlantic map (cover, 5.2): red the new nations, as each wins independence or unifies (and France
// while it is a revolution), blue the colonies still ruled from Europe, dark the imperial homelands. 5.1: red the books
// the revolutionary documents drew on, blue the documents. 5.3: red steam and fire, blue the condenser's cold water,
// and Britain's coal in red bars. 5.4 (the world map): pillars are shares of world manufacturing: red the West,
// blue China and India, dark Russia and Japan. 5.5: red railways, blue telegraph cables, dark steamship lines.
// 5.6: red the states that drove industry (Muhammad Ali's Egypt, Meiji Japan), dark Witte's Russia. 5.7: red capital
// flowing in, blue dividends flowing back. 5.8: red the workers, blue the law's limit on their hours. 5.9: red the
// workers' terraces, blue the middle class's villas. 5.10: red political revolutions, blue industry, dark reforms.
// Every loop closes on its scene's run (model.js: all 30 s).
// ponytail: the small solids (books, the beam engine, the exchange) are built here; move them to history/maps.js if
// other chapters want them.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, liveTube, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, putAt, rod, setRod, bars } from '../kit.js';
import { hexMap, ship, pawn, crowd, house, factory, timeline } from '../maps-world.js';
import * as M from './model.js';

export const ST = { atl: 0, books: 46, engine: 82, world: 124, state: 176, capital: 226, labor: 262, city: 300, time: 342 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const T1 = V(), T2 = V();
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const home0 = o => { o.traverse(m => { if (m.isMesh) m.userData.home = null; }); o.userData.home = null; return o; };
// a part's own see-through material, so a route can fade with the page (look) rather than switch
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = m.visible && a > 0.01; }; return m; };
// point a solid that faces +x along the direction a → b on the ground plane
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };
const yrs = y => `${Math.round(y)}`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the Atlantic world, 1750 → 1900: the cover (who is free when) and 5.2 (the revolutions as pins) ----------
  {
    const X = ST.atl, map = hexMap(root, 'atlantic', { at: [X, 0, 0], width: 30, name: "Tierra", graticule: 10 });
    const date = new Float32Array(map.tiles.length).fill(Infinity), nat = new Array(map.tiles.length).fill(null);
    for (const r of M.NATIONS) {
      const mine = map.tiles.filter(t => nat[t.i] === null && r.where(t)), far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...r.seed)));
      for (const t of mine) { nat[t.i] = r.key; date[t.i] = r.key === 'italy' ? M.italyDate(t) : r.d0 + (r.d1 - r.d0) * map.deg(t, ...r.seed) / far; }
    }
    const EU = ['greece', 'belgium', 'italy', 'germany'], amer = t => nat[t.i] && !EU.includes(nat[t.i]);
    const newL = map.layer(asm('nations', root, { title: "Nuevas naciones", sub: "libres por revolución, o unificadas, 1776–1898" }), { pal: 'red', name: "Nuevas naciones", where: t => nat[t.i] !== null, lift: 0.3 });
    const colL = map.layer(asm('colonies', root, { title: "Colonias", sub: "gobernadas desde Europa, hasta la independencia" }), { pal: 'blue', name: "Colonias", where: t => amer(t) || M.COLONIES.includes(t.country), lift: 0.3 });
    const empL = map.layer(asm('empires', root, { title: "Las potencias imperiales", sub: "Gran Bretaña, Francia, España, Portugal, los Países Bajos" }), { pal: 'dark', name: "Metrópolis imperiales", where: t => M.EMPIRES.includes(t.country), lift: 0.3 });
    const frL = map.layer(asm('revfrance', root, { title: "La Francia revolucionaria", sub: `una revolución desde ${M.FRANCE_REV[0]}; un imperio desde ${M.FRANCE_REV[1]}` }), { pal: 'red', name: "La Francia revolucionaria", where: t => t.country === 'France', lift: 0.3 });
    const pg = asm('revs', root, { title: "Revoluciones", sub: "cada marcador surge en su año" });
    const pins = M.REVS.map(r => ({ r, g: map.pin(pg, r.lon, r.lat, { pal: 'red', name: `${r.name}, ${r.y}: ${r.text}`, s: 1.5 }) }));
    let year = M.ATL.y0, look = 0;
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const when = (cond, p) => () => cond() ? p : null;
    // where each pin's label sits, off the crowded coasts (dx, dz in world units)
    const OFF = { 'philadelphia': [1.3, 0.1], 'paris': [-1.0, -0.3], 'vienna': [1.1, -0.3], 'turin': [-1.0, 0.25], 'berlin': [0.9, -0.4], 'athens': [1.0, 0.2], 'kingston': [0.4, 0.45], 'saint-domingue': [1.6, -0.25], 'havana': [-1.0, -0.3], 'dolores': [-1.3, 0], 'tinta': [-1.3, 0], 'ayacucho': [-1.6, 0.1], 'ipiranga': [1.5, 0] };
    const pinU = (r, y) => smooth(r.y - 0.5, r.y + 2, y);
    labels.push(
      { ...mark('', () => P(-40, 58, 0.3), 'board'), text: () => yrs(year) },
      mark("Estados Unidos", when(() => look < 0.5 && year >= 1783, P(-86, 40.5))), mark('Haiti', when(() => look < 0.5 && year >= 1804, P(-69.5, 21.6))),
      mark('Mexico', when(() => look < 0.5 && year >= 1821, P(-103, 25))), mark('Brazil', when(() => look < 0.5 && year >= 1823, P(-50, -9))),
      mark("La Gran Colombia", when(() => look < 0.5 && year >= 1820 && year < 1831, P(-72, 6))), mark("Canadá (británico)", when(() => look < 0.5, P(-100, 56))),
      mark('Italy', when(() => look < 0.5 && year >= 1861, P(13, 41.5))), mark('Germany', when(() => look < 0.5 && year >= 1871, P(11, 54.5))),
      mark('Greece', when(() => look < 0.5 && year >= 1830, P(24, 36.5))), mark("América española", when(() => look < 0.5 && year < 1808, P(-64, -18))),
        ...pins.map(({ r }) => { const [dx, dz] = OFF[r.key] || [0, -0.35]; return mark(`${r.name} ${r.y}`, () => look > 0.5 && pinU(r, year) > 0.6 ? P(r.lon, r.lat, 0.75).add(V(dx, 0, dz)) : null); }));
    ups.push((s, lk) => {
      look = lk.rev || 0; year = M.atlYear(s.c);
      const ramp = t => smooth(date[t.i], date[t.i] + 2, year);   // a short window, so independence flows across tiles
      const fr = smooth(M.FRANCE_REV[0], M.FRANCE_REV[0] + 1, year) * (1 - smooth(M.FRANCE_REV[1], M.FRANCE_REV[1] + 1, year));
      newL.set(t => t.country === 'France' ? 0 : ramp(t));
      colL.set(t => nat[t.i] ? 0.6 * (1 - ramp(t)) : 0.6);
      empL.set(t => t.country === 'France' ? 0.6 * (1 - fr) : 0.6);
      frL.set(() => fr);
      for (const { r, g } of pins) sc(g, look * pinU(r, year));
      map.flush();
    });
  }

  // ---------- 5.1 the Enlightenment: the books on a shelf, as their years come; the documents they fed ----------
  {
    const X = ST.books, x0 = X - 4.8, dx = 0.9, BASE = 0.2;
    part(root, box(6.6, 0.2, 1.6, 0.03), { pal: 'base', tone: 'mid', name: "Estante", pos: [x0 + 2.7, BASE - 0.1, 0] });
    part(root, box(6.6, 3.2, 0.12, 0.02), { pal: 'board', tone: 'faint', name: "Fondo del estante", pos: [x0 + 2.7, BASE + 1.5, -0.75] });
    const RED = new Set(M.DOCS.flatMap(d => d.from));
    const books = M.BOOKS.map((b, i) => {
      const g = asm(b.key, root, { title: `${b.who}, ${b.title}`, sub: `${b.y}: ${b.idea}` });
      const o = new THREE.Group(); g.add(o); o.position.set(x0 + dx * i, BASE, 0); home0(o);
      const h = 1.7 + 0.35 * ((i * 5) % 3) / 2, pal = RED.has(b.key) ? 'red' : 'paper';
      part(o, box(0.5, h, 1.2, 0.03), { pal, tone: 'mid', name: `${b.title} (${b.who}, ${b.y})`, pos: [0, h / 2, 0] });
      for (const y of [0.18, h - 0.18]) part(o, box(0.52, 0.05, 1.21, 0.01), { pal: 'paper', tone: 'mid', name: `${b.title} (${b.who}, ${b.y})`, pos: [0, y, 0] });   // the bands on the spine
      return { b, o, h, x: x0 + dx * i };
    });
    const docs = M.DOCS.map((d, j) => {
      const g = asm(d.key, root, { title: d.name, sub: `${d.y}: inspirada en ${d.from.map(k => M.BOOKS.find(b => b.key === k).who).join(', ')}` });
      const o = new THREE.Group(); g.add(o); o.position.set(X + 2.4 + 2.3 * j, 0, 0); o.rotation.x = -0.18; home0(o);
      part(o, box(1.7, 2.3, 0.06, 0.01), { pal: 'blue', tone: 'mid', name: d.name, pos: [0, 1.15, 0] });
      for (let k = 0; k < 7; k++) part(o, box(k === 0 ? 1.0 : 1.3 - 0.25 * (k % 3 === 2), 0.06, 0.02, 0.005), { pal: 'paper', tone: 'lo', name: d.name, pos: [k === 0 ? 0 : -0.1 * (k % 3 === 2), 2.0 - 0.25 * k - (k ? 0.15 : 0), 0.04] });
      return { d, o, g, x: X + 2.4 + 2.3 * j };
    });
    // a thread from each book to each document it fed, drawn when the document is written
    const links = M.DOCS.flatMap((d, j) => d.from.map(k => {
      const b = books.find(q => q.b.key === k), A = V(b.x, BASE + b.h + 0.05, 0), B = V(docs[j].x, 2.45, -0.1);
      const c = new THREE.CatmullRomCurve3([A, V((A.x + B.x) / 2, 3.6 + 0.3 * j, -0.05), B]);
      const geo = liveTube(48, 0.02, 8), m = part(docs[j].g, geo, { pal: 'ink', tone: 'hi', name: `${b.b.who} → ${d.name}` }); m.userData.home = null; m.visible = false;
      const q = Array.from({ length: 49 }, () => V());
      return { d, m, set: u => { m.visible = u > 0.01; if (!m.visible) return; for (let i = 0; i <= 48; i++) q[i].copy(c.getPointAt(u * i / 48)); geo.update(q); } };
    }));
    let year = M.BK.y0;
    labels.push({ ...mark('', () => V(x0 - 0.3, 3.9, -0.7), 'board'), text: () => yrs(year) },
      ...books.map((q, i) => mark(`${q.b.who.split(' ').pop()} ${q.b.y}`, () => year >= q.b.y + 1 ? V(q.x, i % 2 ? BASE + q.h + 0.35 : i % 4 ? -0.8 : -0.35, 0.75) : null)),
      ...docs.map(q => mark(q.d.y === 1776 ? "Independencia, 1776" : "Derechos del Hombre, 1789", () => year >= q.d.y + 1 ? V(q.x, 2.75, -0.3) : null)));
    ups.push(s => {
      year = M.bookYear(s.c);
      // a book drops onto the shelf in its year; a document stands up in its year and its threads draw
      for (const q of books) { const k = smooth(q.b.y, q.b.y + 3, year); sc(q.o, k > 0.001 ? 1 : 0); q.o.position.y = BASE + 1.6 * (1 - k); }
      for (const q of docs) { const k = smooth(q.d.y, q.d.y + 3, year); sc(q.o, k); }
      for (const l of links) l.set(smooth(l.d.y + 1, l.d.y + 8, year));
    });
  }

  // ---------- 5.3 the steam engine: a Watt beam engine; Britain's coal on graph paper ----------
  {
    const X = ST.engine, PIV = V(X, 3.0, 0), ARM = 1.3, R = 0.4, W = V(X + ARM, 1.0, 0.55), CY = X - ARM;
    part(root, box(8.6, 0.16, 3.2, 0.03), { pal: 'base', tone: 'faint', name: "Piso de la sala de máquinas", pos: [X - 0.6, -0.08, 0] });
    // the boiler, its fire beneath, and the steam pipe to the cylinder
    const bg = asm('boiler', root, { title: "La caldera", sub: "el fuego de carbón convierte el agua en vapor" });
    const bo = cyl(0.6, 1.8, 32); bo.rotateX(Math.PI / 2);
    part(bg, bo, { pal: 'paper', tone: 'mid', name: "Caldera", pos: [X - 3.2, 1.0, 0], ex: [-0.6, 0.4, 0] });
    part(bg, box(1.5, 0.4, 1.9, 0.03), { pal: 'dark', tone: 'mid', name: "Hogar (ladrillo)", pos: [X - 3.2, 0.2, 0] });
    const fire = part(bg, new THREE.ConeGeometry(0.22, 0.4, 14).translate(0, 0.2, 0), { pal: 'red', tone: 'hi', name: "Fuego de carbón", pos: [X - 3.2, 0.2, 0.96] }); fire.userData.home = null;
    const pipe = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(X - 3.2, 1.6, 0), V(X - 3.2, 2.0, 0), V(CY - 0.4, 2.0, 0), V(CY, 1.75, 0)]), 32, 0.07, 10);
    part(bg, pipe, { pal: 'red', tone: 'mid', name: "Tubo de vapor", ex: [-0.3, 0.5, 0] });
    // the cylinder, cut away: the piston, and steam filling it above or below as the engine works both ways
    const cg = asm('cylinder', root, { title: "El cilindro", sub: "el vapor empuja el pistón hacia abajo y luego hacia arriba" });
    part(cg, cyl(0.42, 1.5, 32), { pal: 'paper', tone: 'mid', name: "Cilindro", pos: [CY, 0.95, 0], mat: shadeMat('paper', { opacity: 0.35 }), ex: [0, 0, -0.8] });
    for (const y of [0.18, 1.72]) part(cg, cyl(0.46, 0.06, 32), { pal: 'paper', tone: 'mid', name: "Cilindro", pos: [CY, y, 0], ex: [0, 0, -0.8] });
    const piston = part(cg, cyl(0.38, 0.12, 28), { pal: 'dark', tone: 'hi', name: "Émbolo" }); piston.userData.home = null;
    const prod = rod(cg, { r: 0.04, pal: 'ink', name: "Vástago del pistón" });
    const steamG = cyl(0.37, 1, 28).translate(0, 0.5, 0);
    const above = part(cg, steamG, { pal: 'red', tone: 'mid', name: "Vapor", mat: shadeMat('red', { opacity: 0.55 }) }), below = part(cg, steamG, { pal: 'red', tone: 'mid', name: "Vapor", mat: shadeMat('red', { opacity: 0.55 }) });
    above.userData.home = below.userData.home = null;
    // Watt's separate condenser: the spent steam is cooled outside the cylinder, so the cylinder stays hot
    const kg = asm('condenser', root, { title: "El condensador separado", sub: `La mejora de Watt, patentada en ${M.ENGINE.watt}` });
    part(kg, cyl(0.3, 0.9, 24), { pal: 'blue', tone: 'mid', name: "Condensador (en agua fría)", pos: [CY + 0.2, 0.45, 1.2], ex: [0, 0, 0.8] });
    part(kg, box(1.1, 0.5, 0.9, 0.02), { pal: 'blue', tone: 'lo', name: "Cisterna de agua fría", pos: [CY + 0.2, 0.25, 1.2], mat: shadeMat('blue', { opacity: 0.35 }), ex: [0, 0, 0.8] });
    const cp = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(CY, 0.25, 0.3), V(CY + 0.05, 0.25, 0.8), V(CY + 0.2, 0.6, 1.1)]), 16, 0.05, 8);
    part(kg, cp, { pal: 'blue', tone: 'mid', name: "Tubo de escape al condensador", ex: [0, 0, 0.5] });
    // the beam, rocking on its column
    const bmg = asm('beam', root, { title: "El balancín", sub: "convierte el empuje del pistón en un movimiento de vaivén" });
    part(bmg, box(0.35, 3.0, 0.35, 0.03), { pal: 'paper', tone: 'mid', name: "Columna del balancín", pos: [X, 1.5, -0.3] });
    const beam = new THREE.Group(); beam.position.copy(PIV); bmg.add(beam); home0(beam);
    part(beam, box(2 * ARM + 0.3, 0.2, 0.2, 0.03), { pal: 'dark', tone: 'mid', name: "Viga" });
    part(beam, cyl(0.08, 0.5, 12).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "Pivote del balancín" });
    const conn = rod(bmg, { r: 0.045, pal: 'ink', name: "Biela" });
    // the flywheel and crank: up and down becomes round and round, to drive the mill's machines
    const fg = asm('flywheel', root, { title: "El volante", sub: `movimiento rotatorio, desde ${M.ENGINE.rotary}: fuerza para cualquier máquina` });
    const fly = new THREE.Group(); fly.position.copy(W); fg.add(fly); home0(fly);
    part(fly, new THREE.TorusGeometry(0.9, 0.08, 10, 48), { pal: 'paper', tone: 'mid', name: "Volante" });
    for (let k = 0; k < 6; k++) part(fly, cyl(0.035, 0.9, 8), { pal: 'paper', tone: 'mid', name: "Volante", pos: [0.45 * Math.cos(TAU * k / 6), 0.45 * Math.sin(TAU * k / 6), 0], rot: [0, 0, TAU * k / 6 - Math.PI / 2] });
    part(fly, box(R + 0.2, 0.12, 0.08, 0.02), { pal: 'dark', tone: 'mid', name: "Manivela", pos: [R / 2, 0, 0.12] });
    part(fg, box(0.3, 1.0, 0.3, 0.02), { pal: 'paper', tone: 'mid', name: "Cojinete del volante", pos: [W.x, 0.5, W.z - 0.25] });
    // Britain's coal output on graph paper
    const ux = 0.026, uy = 0.0155, B = graphBoard(root, { at: [X + 2.9 - 1740 * ux, 0.3, -1.0], x: [1740, 1910], y: [0, 240], unit: [ux, uy], grid: [10, 40], ticks: [50, 80] });
    const og = asm('coal', root, { title: "Producción británica de carbón", sub: "millones de toneladas largas al año (estimaciones antes de 1854)" });
    const cb = bars(B, og, M.COAL.length, { pal: 'red', name: "Producción de carbón", depth: 0.2 });
    let c0 = 0;
    labels.push(...B.tickLabels({ xName: 'year', yName: "millones de toneladas", skipX: [1750], skipY: [0] }),
      ...M.COAL.map(([y, t], i) => mark(`${t}`, () => M.coalU(c0, i) > 0.9 ? B.P(y, t + 16, 0.1) : null, 'tick')),
      mark('boiler', () => V(X - 3.2, 2.4, 0.6)), mark('cylinder', () => V(CY - 0.9, 1.6, 0.4)), mark('condenser', () => V(CY + 0.2, 1.1, 1.9)),
      mark('beam', () => V(X, 3.6, 0)), mark('flywheel', () => V(W.x + 0.2, 2.25, W.z)));
    ups.push(s => {
      c0 = s.c;
      const th = M.crank(s.c), b = Math.asin(R * Math.sin(th) / ARM);
      beam.rotation.z = b;
      const L = V(PIV.x - ARM * Math.cos(b), PIV.y - ARM * Math.sin(b), 0), Rt = V(PIV.x + ARM * Math.cos(b), PIV.y + ARM * Math.sin(b), 0);
      const py = L.y - 2.2;
      piston.position.set(CY, py, 0); setRod(prod, T1.set(CY, py, 0), L);
      fly.rotation.z = th;
      const C = V(W.x + R * Math.cos(th), W.y + R * Math.sin(th), W.z + 0.18);
      setRod(conn, T2.set(Rt.x, Rt.y, W.z + 0.18), C);
      // the piston falls while cos θ > 0: steam above it then, below it on the way up
      const dn = Math.cos(th), top = 1.69, bot = 0.21;
      above.position.set(CY, py + 0.06, 0); above.scale.set(Math.max(dn, 0) ** 0.5 + 1e-3, Math.max(top - py - 0.06, 1e-3), Math.max(dn, 0) ** 0.5 + 1e-3); above.visible = dn > 0.02;
      below.position.set(CY, bot, 0); below.scale.set(Math.max(-dn, 0) ** 0.5 + 1e-3, Math.max(py - 0.06 - bot, 1e-3), Math.max(-dn, 0) ** 0.5 + 1e-3); below.visible = dn < -0.02;
      fire.scale.set(1, 1 + 0.25 * Math.sin(TAU * s.c / 1.5) + 0.1 * Math.sin(TAU * s.c / 0.6), 1);
      cb.set(M.COAL.map(([y, t], i) => { const k = M.coalU(s.c, i); return k > 1e-3 ? [y - 4, y + 4, t * k] : null; }));
    });
  }

  // ---------- the world map: 5.4 shares of world manufacturing as pillars; 5.5 railways, cables, steamers ----------
  {
    const X = ST.world, map = hexMap(root, 'world', { at: [X, 0, 0], width: 36, name: "Tierra", graticule: 30, crop: [-170, 190, -50, 75] });
    const TALL = 3.2, TOP = 33.3;   // a pillar of the largest share (China, 1800) stands TALL high
    const lay = Object.fromEntries(Object.entries(M.SHARE).map(([k, v]) => [k, map.layer(asm(k, root, { title: v.name, sub: "participación en la producción manufacturera mundial" }),
      { where: t => M.SHARE_LANDS[k].includes(t.country) && !(k === 'france' && t.lon < -20), pal: M.SHARE_PAL[k], lift: TALL, grow: 0, name: v.name })]));
    // 5.5: each route its own assembly, a token riding it (a train, a steamer, a pulse down the cable)
    const KIND = { rail: 'red', cable: 'blue', steam: 'dark' };
    const routes = M.ROUTES.map(r => {
      const g = asm(`rt_${r.key}`, root, { title: r.name, sub: `${r.y0 ? `${r.y0}–` : ''}${r.y}` });
      const m = fader(map.growRoute(g, r.pts, { pal: KIND[r.kind], r: 0.06, lift: 0.08, name: r.name }), KIND[r.kind]);
      const tok = r.kind === 'steam' ? ship(g, { s: 0.55, name: `Vapor (${r.short})`, masts: 1 })
        : r.kind === 'rail' ? (() => { const o = new THREE.Group(); g.add(o); part(o, box(0.32, 0.16, 0.14, 0.03), { pal: 'red', tone: 'hi', name: `Tren (${r.short})`, pos: [0, 0.1, 0] }); part(o, cyl(0.03, 0.14, 8), { pal: 'ink', tone: 'mid', name: `Tren (${r.short})`, pos: [0.1, 0.24, 0] }); return o; })()
          : part(g, new THREE.SphereGeometry(0.11, 14, 10), { pal: 'blue', tone: 'hi', name: `Un mensaje (${r.short})` });
      home0(tok);
      return { r, m, tok };
    });
    let year = M.WORLD.y0, net = 0, nyear = M.NET.y0;
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const SPOT = { uk: [-8, 58], germany: [12, 55.5], russia: [70, 61], usa: [-100, 40], japan: [142, 38], china: [100, 33], india: [78, 20] };
    // where each route's name sits: off the lines, apart from its neighbours
    const LOFF = { gwr: [-35, 40], cable: [-32, 58], suez: [8, 30], redsea: [58, 8], uspac: [-110, 33], cpr: [-110, 58], india: [84, 31] };
    const top = k => P(...SPOT[k], TALL * M.shareAt(k, year) / TOP + 0.35);
    labels.push({ ...mark('', () => P(-150, -35, 0.2), 'board'), text: () => yrs(net > 0.5 ? nyear : year) },
      ...Object.keys(SPOT).map(k => ({ ...mark('', () => net < 0.5 ? top(k) : null), text: () => `${k === 'uk' ? "Gran Bretaña" : k === 'usa' ? 'U.S.' : M.SHARE[k].name.split(' ')[0]} ${M.shareAt(k, year).toFixed(1)}%` })),
      ...routes.map(({ r }) => mark(r.short, () => net > 0.5 && M.routeU(r, nyear) > 0.95 ? P(...(LOFF[r.key] || r.pts[Math.floor(r.pts.length / 2)]), 0.5) : null)));
    ups.push((s, lk) => {
      net = lk.net || 0; year = M.shareYear(s.c); nyear = M.netYear(s.c);
      for (const [k, L] of Object.entries(lay)) L.all((1 - net) * M.shareAt(k, year) / TOP);
      routes.forEach(({ r, m, tok }, j) => {
        if (net < 0.01) { m.visible = false; sc(tok, 0); return; }
        const g = M.routeU(r, nyear); m.set(g); m.fade(net);
        // the token runs the finished line end to end, three times a run (a message twice as fast)
        const v = frac(s.c / (M.RUN / (r.kind === 'cable' ? 6 : 3)) + j * 0.17), u = smooth(0.05, 0.95, v);
        sc(tok, g > 0.99 ? net * ends(v, 0.06) : 0); if (!tok.visible) return;
        tok.position.copy(m.at(u)); if (r.kind !== 'cable') face(tok, m.at(Math.max(u - 0.01, 0)), m.at(Math.min(u + 0.01, 1)));
      });
      map.flush();
    });
  }

  // ---------- 5.6 the state's hand: Egypt under Muhammad Ali, Meiji Japan, Witte's Russia and its railway ----------
  {
    const X = ST.state, map = hexMap(root, 'afroeurasia', { at: [X, 0, 0], width: 30, name: "Tierra", graticule: 10, crop: [-20, 150, 0, 62] });
    const eg = map.layer(asm('egypt', root, { title: "Egipto bajo Muhammad Ali", sub: `${M.EGYPT.from}–${M.EGYPT.to}: fábricas de algodón y arsenales estatales` }), { where: t => t.country === 'Egypt', pal: 'red', lift: 0.7, name: 'Egypt' });
    const jp = map.layer(asm('japanstate', root, { title: "El Japón Meiji", sub: `desde ${M.MEIJI.y}: el Estado construye ferrocarriles, fábricas y astilleros` }), { where: t => t.country === 'Japan', pal: 'red', lift: 0.7, name: 'Japan' });
    const ru = map.layer(asm('russiastate', root, { title: 'Russia', sub: `Serguéi Witte, ministro de Finanzas ${M.WITTE.from}–${M.WITTE.to}` }), { where: t => t.country === 'Russia', pal: 'dark', lift: 0.7, name: 'Russia' });
    const tg = asm('transsib', root, { title: "El Ferrocarril Transiberiano", sub: `iniciado en ${M.WITTE.transsib}; de Moscú a Vladivostok hacia ${M.WITTE.through}` });
    const line = map.growRoute(tg, M.TRANSSIB, { pal: 'ink', r: 0.07, lift: 0.75, name: "Ferrocarril Transiberiano" });
    const train = home0((() => { const o = new THREE.Group(); tg.add(o); part(o, box(0.4, 0.2, 0.18, 0.03), { pal: 'paper', tone: 'hi', name: "Tren" }); return o; })());
    const sp = asm('statepins', root, { title: "Fábricas, ferrocarriles y siderúrgicas", sub: "construidas o dirigidas por el Estado" });
    const pins = M.STATE_PINS.map(p => ({ p, g: map.pin(sp, p.lon, p.lat, { pal: p.pal, name: `${p.name}, ${p.y}`, s: 1.3 }) }));
    let year = M.STATE.y0;
    const P = (lo, la, y = 0.9) => map.P(lo, la, y);
    labels.push({ ...mark('', () => P(-10, 8, 0.2), 'board'), text: () => yrs(year) },
      mark('Egypt', () => P(25, 24)), mark('Japan', () => P(144, 31)), mark('Russia', () => P(60, 60.5)), mark("China de los Qing", () => P(104, 31, 0.3)), mark("Imperio otomano", () => P(34, 39.5, 0.3)),
      mark("Ferrocarril Transiberiano", () => year > M.WITTE.transsib + 3 ? P(100, 47.5) : null),
      ...pins.filter(q => q.p.pal === 'red').map(({ p }) => mark(`${p.name.split(':')[0]} ${p.y}`, () => year >= p.y + 1 ? P(p.lon, p.lat, 1.0).add(V(p.name.startsWith('Cairo') ? -1.4 : p.name.startsWith('Yawata') ? -1.6 : p.name.startsWith('Tomioka') ? 1.4 : 1.5, 0, p.name.startsWith('Tomioka') ? -0.4 : 0.2)) : null)));
    ups.push(s => {
      year = M.stateYear(s.c);
      eg.all(M.egyptPush(year)); jp.all(M.japanPush(year)); ru.all(0.15 + 0.85 * M.russiaPush(year));
      const g = M.transsibU(year); line.set(g);
      const v = frac(s.c / (M.RUN / 3)), u = g * smooth(0.05, 0.95, v);
      sc(train, g > 0.05 ? ends(v, 0.06) : 0);
      if (train.visible) { train.position.copy(line.at(u)); face(train, line.at(Math.max(u - 0.01, 0)), line.at(Math.min(u + 0.01, 1))); }
      for (const { p, g: o } of pins) sc(o, smooth(p.y - 0.5, p.y + 2, year));
      map.flush();
    });
  }

  // ---------- 5.7 capital: shareholders' money through the exchange into a company; dividends back ----------
  {
    const X = ST.capital, A = V(X - 3.8, 0.35, -0.5), Bx = V(X - 1.0, 1.9, -0.5), C = V(X + 1.7, 0.7, -0.5);
    part(root, box(10.4, 0.12, 4.4, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.06, 0] });
    const ig = asm('investors', root, { title: "Accionistas", sub: "cada uno arriesga solo lo que pagó por sus acciones" });
    for (const [x, z] of [[-4.4, -0.9], [-3.8, -0.2], [-4.3, 0.5], [-3.6, 1.1]]) pawn(ig, { pal: 'paper', name: "Accionista", s: 2.0 }).position.set(X + x, 0, z);
    // the stock exchange: a temple of commerce, steps, columns, a pediment
    const xg = asm('exchange', root, { title: "La bolsa de valores", sub: `Londres desde ${M.FINANCE.lse}; Nueva York desde ${M.FINANCE.nyse}` });
    const EX = X - 1.0;
    part(xg, box(2.6, 0.18, 1.8, 0.02), { pal: 'base', tone: 'mid', name: "Pasos", pos: [EX, 0.09, -0.5] });
    part(xg, box(2.3, 0.14, 1.5, 0.02), { pal: 'base', tone: 'mid', name: "Pasos", pos: [EX, 0.25, -0.5] });
    for (let k = 0; k < 6; k++) part(xg, cyl(0.09, 1.2, 16), { pal: 'paper', tone: 'mid', name: "Columnas", pos: [EX - 0.95 + 0.38 * k, 0.92, -0.05] });
    part(xg, box(2.1, 1.2, 1.0, 0.02), { pal: 'paper', tone: 'mid', name: "Salón de la bolsa", pos: [EX, 0.92, -0.75] });
    part(xg, box(2.4, 0.16, 1.5, 0.02), { pal: 'paper', tone: 'mid', name: "Entablamento", pos: [EX, 1.6, -0.5], ex: [0, 0.4, 0] });
    const ped = new THREE.Shape([new THREE.Vector2(-1.2, 0), new THREE.Vector2(1.2, 0), new THREE.Vector2(0, 0.45)]);
    part(xg, new THREE.ExtrudeGeometry(ped, { depth: 1.5, bevelEnabled: false }).translate(0, 1.68, -1.25), { pal: 'paper', tone: 'mid', name: "Frontón", pos: [EX, 0, 0], ex: [0, 0.6, 0] });
    const gg = asm('gold', root, { title: "El patrón oro", sub: `dinero convertible en oro: Gran Bretaña desde ${M.FINANCE.ukGold}` });
    for (let k = 0; k < 6; k++) part(gg, box(0.36, 0.14, 0.18, 0.02), { pal: 'base', tone: 'hi', name: "Reserva de oro", pos: [EX + 1.0 + (k < 3 ? 0.4 * k : 0.2 + 0.4 * (k - 3)) - 0.4, 0.07 + (k < 3 ? 0 : 0.14), 0.9] });
    const cg = asm('company', root, { title: "La empresa", sub: `responsabilidad limitada: la ley británica de ${M.FINANCE.limited}` });
    const fac = factory(cg, { name: "Fábrica", s: 1.6, teeth: 3 }); fac.position.set(C.x + 0.2, 0, -0.6);
    const mg = asm('market', root, { title: "Mercancías al mercado", sub: "producidas en masa, vendidas dentro y fuera del país" });
    const boat = ship(mg, { s: 1.4, name: "Buque de carga", masts: 1 }); boat.position.set(X + 4.6, 0, 0.3); home0(boat);
    part(mg, box(1.8, 0.04, 2.6, 0.01), { pal: 'dark', tone: 'faint', name: "Puerto", mat: shadeMat('dark', { opacity: 0.16 }), pos: [X + 4.6, -0.02, 0.3] });
    const coinG = cyl(0.13, 0.05, 20);
    const coins = Array.from({ length: 6 }, (_, k) => home0(part(xg, coinG, { pal: 'red', tone: 'hi', name: "Capital (dinero por acciones)" })));
    const divs = Array.from({ length: 4 }, (_, k) => home0(part(cg, coinG, { pal: 'blue', tone: 'hi', name: "Dividendos" })));
    const crates = Array.from({ length: 3 }, () => home0(part(mg, box(0.26, 0.22, 0.22, 0.02), { pal: 'paper', tone: 'mid', name: "Mercancías" })));
    const D0 = V(X + 1.4, 0.25, 1.2), D1 = V(X - 3.6, 0.25, 1.4), G0 = V(X + 2.6, 0.12, 0.4), G1 = V(X + 4.4, 0.45, 0.3);
    labels.push(mark('shareholders', () => V(X - 4.0, 1.4, 1.8)), mark("bolsa de valores", () => V(EX, 2.55, -0.5)), mark('company', () => V(C.x + 0.2, 2.0, -0.6)),
      mark("al mercado", () => V(X + 4.6, 1.8, 0.3)), mark("reserva de oro", () => V(EX + 1.0, 0.6, 1.4)),
      mark("entra capital", () => V(X - 2.4, 2.4, -0.5), 'axis'), mark("vuelven los dividendos", () => V(X - 1.2, 0.5, 2.0), 'axis'));
    ups.push(s => {
      // money: up from the shareholders into the exchange, then down into the company; six coins a round
      coins.forEach((m, k) => {
        const v = frac(s.c / M.CAP.per + k / 6), u = smooth(0.04, 0.96, v);
        if (u < 0.5) { const w = u / 0.5; m.position.copy(A).lerp(Bx, w); m.position.y += 0.8 * Math.sin(Math.PI * w); } else { const w = (u - 0.5) / 0.5; m.position.copy(Bx).lerp(C, w); m.position.y += 0.6 * Math.sin(Math.PI * w); }
        m.rotation.x = TAU * 2 * v; sc(m, ends(v, 0.06));
      });
      // dividends back along the front, half a round behind; goods out to the ship
      divs.forEach((m, k) => { const v = frac(s.c / M.CAP.per + k / 4 + 0.5), u = smooth(0.05, 0.95, v); m.position.copy(D0).lerp(D1, u); m.position.y += 0.5 * Math.sin(Math.PI * u); m.rotation.x = TAU * v; sc(m, ends(v, 0.06)); });
      crates.forEach((m, k) => { const v = frac(s.c / M.CAP.per + k / 3), u = smooth(0.08, 0.9, v); m.position.copy(G0).lerp(G1, u); m.position.y += 0.4 * Math.sin(Math.PI * u); sc(m, ends(v, 0.08)); });
      boat.position.y = 0.03 * Math.sin(TAU * s.c / (M.RUN / 4)); boat.rotation.z = 0.03 * Math.sin(TAU * 2 * s.c / M.RUN);
    });
  }

  // ---------- 5.8 workers: the mill, a strike at its gate; the law's limit on young people's hours ----------
  {
    const X = ST.labor, FX = X - 2.4, FZ = -0.8, FS = 2.2;
    part(root, box(8.4, 0.12, 4.6, 0.03), { pal: 'board', tone: 'faint', name: "Patio de la fábrica", pos: [X - 0.6, -0.06, 0.3] });
    const mg = asm('labmill', root, { title: "Una fábrica textil", sub: "doce horas al día era lo común antes de las Leyes Fabriles" });
    const fac = factory(mg, { name: "Fábrica de algodón", s: FS, teeth: 3 }); fac.position.set(FX, 0, FZ);
    part(mg, box(0.5, 0.5, 0.06, 0.01), { pal: 'ink', tone: 'mid', name: "Puerta de la fábrica", pos: [FX, 0.25, FZ + 0.67] });
    const CH = V(FX + 0.32 * 3 * FS / 2 - 0.12 * FS, 0.8 * FS + 0.05, FZ - 0.6 * FS / 4);
    const puffs = Array.from({ length: 5 }, () => home0(part(mg, new THREE.SphereGeometry(0.2, 14, 10), { pal: 'paper', tone: 'lo', name: "Humo", mat: shadeMat('paper', { opacity: 0.7 }) })));
    const wg = asm('strikers', root, { title: "Obreros en huelga", sub: "los sindicatos negociaban salarios y horarios" });
    const NW = 14, folk = crowd(wg, NW, { pal: 'red', tone: 'mid', name: "Obreros de la fábrica", o: [FX, 0, 1], r: 4 });
    const gate = V(FX, 0, FZ + 0.75), spot = Array.from({ length: NW }, (_, k) => { const a = Math.PI * (0.12 + 0.76 * k / (NW - 1)); return V(FX - 1.7 * Math.cos(a), 0, FZ + 0.75 + 1.3 + 0.5 * Math.sin(a) * (k % 2 ? 1 : 0.6)); });
    const ban = new THREE.Group(); ban.position.set(FX, 0, FZ + 2.6); wg.add(ban); home0(ban);
    for (const x of [-0.6, 0.6]) part(ban, cyl(0.025, 1.3, 8), { pal: 'dark', tone: 'mid', name: "Astas de las pancartas", pos: [x, 0.65, 0] });
    part(ban, box(1.25, 0.4, 0.03, 0.01), { pal: 'red', tone: 'hi', name: "Pancarta del sindicato", pos: [0, 1.1, 0] });
    // the legal week of young people (13–18) in textile mills, on graph paper: a bar per Factory Act, filling as the years pass
    const ux = 0.06, uy = 0.042, B = graphBoard(root, { at: [X + 1.2 - 1825 * ux, 0.2, -1.4], x: M.HOURS_RANGE, y: [0, 80], unit: [ux, uy], grid: [5, 10], ticks: [25, 20] });
    const hg = asm('hours', root, { title: "La semana laboral legal", sub: "jóvenes (13–18) en las fábricas textiles británicas" });
    const hb = bars(B, hg, M.HOURS.length, { pal: 'blue', name: "Máximo legal, horas a la semana", depth: 0.2 });
    let year = M.LAB.y0, c0 = 0;
    labels.push(...B.tickLabels({ xName: 'year', yName: "horas a la semana", skipY: [0, 80] }),
      ...M.HOURS.map(([y, h], i) => mark(`${y}: ${h}`, () => year >= y + 1 ? B.P((y + (M.HOURS[i + 1] || [M.HOURS_RANGE[1]])[0]) / 2 - 4, h + 6, 0.25) : null, 'tick')),
      mark("sin límite antes de 1833", () => year < 1833 ? B.P(1826, 74, 0.1) : null, 'tick'),
      { ...mark('', () => B.P(1880, 74, 0.1), 'board'), text: () => yrs(year) },
      mark('mill', () => V(FX, 2.6, FZ)), mark('strike', () => M.strikeOut(c0) > 0.7 ? V(FX, 1.9, FZ + 2.6) : null));
    ups.push(s => {
      c0 = s.c; year = M.labYear(s.c);
      const out = M.strikeOut(s.c), u = frac(s.c / M.RUN);
      // each worker walks from the gate to a place in the crowd, a little after the one before
      folk.begin();
      for (let k = 0; k < NW; k++) {
        const d = k / NW * 0.4, w = u < 0.6 ? smooth(M.STRIKE.out0 + d * 0.3, M.STRIKE.out1 + d * 0.3, u) : 1 - smooth(M.STRIKE.back0 + d * 0.3, M.STRIKE.back1 + d * 0.3 - 0.05, u);
        T1.copy(gate).lerp(spot[k], w);
        folk.put(T1.x, 0.03 * Math.abs(Math.sin(TAU * 8 * w)), T1.z, 1.6 * smooth(0, 0.08, w));
      }
      folk.end();
      sc(ban, smooth(0.3, 1, out)); ban.rotation.z = 0.04 * Math.sin(TAU * 3 * s.c / M.RUN);
      // smoke rises while the mill runs and dies away while it stands idle
      puffs.forEach((m, k) => { const v = frac(s.c / 3 + k / 5); m.position.set(CH.x + 0.4 * v, CH.y + 1.4 * v, CH.z); sc(m, (0.6 + 1.2 * v) * ends(v, 0.15) * (1 - out)); });
      hb.set(M.HOURS.map(([a, h], i) => { const b = (M.HOURS[i + 1] || [M.HOURS_RANGE[1]])[0]; return year > a ? [a, Math.min(year, b), h] : null; }));
    });
  }

  // ---------- 5.9 the industrial city: terraces crowding round the mill, villas at the edge, Manchester's growth ----------
  {
    const X = ST.city, MX = X - 1.2;
    part(root, box(10, 0.12, 6.4, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.06, 0.4] });
    const mg = asm('citymill', root, { title: "La fábrica", sub: "la ciudad creció alrededor del trabajo" });
    factory(mg, { name: "Fábrica", s: 1.6, teeth: 3 }).position.set(MX, 0, 0.2);
    const CH = V(MX + 0.32 * 3 * 1.6 / 2 - 0.12 * 1.6, 1.33, 0.2 - 0.24);
    const puffs = Array.from({ length: 5 }, () => home0(part(mg, new THREE.SphereGeometry(0.18, 14, 10), { pal: 'dark', tone: 'lo', name: "Humo de carbón", mat: shadeMat('dark', { opacity: 0.5 }) })));
    // the terraces: one house per 10,000 people, nearest the mill first
    const N = Math.ceil(M.MANCH[M.MANCH.length - 1][1] / M.CITY.perHouse), spots = [];
    for (let x = -3.4; x <= 2.7; x += 0.46) for (let z = -1.6; z <= 2.9; z += 0.5) { const dx = x - (MX - X), dz = z - 0.2; if (Math.abs(dx) < 1.0 && Math.abs(dz) < 0.75) continue; spots.push([X + x, z, Math.hypot(dx, dz * 1.2)]); }
    spots.sort((a, b) => a[2] - b[2]);
    const tg = asm('terraces', root, { title: "Casas adosadas de obreros", sub: "casas espalda con espalda, hacinadas alrededor de las fábricas" });
    const houses = spots.slice(0, N).map(([x, z]) => { const h = house(tg, { pal: 'red', roof: 'paper', name: "Casa adosada", w: 0.36, d: 0.3, h: 0.22, ex: [0, 0.15, 0] }); h.position.set(x, 0, z); home0(h); return h; });
    const vg = asm('villas', root, { title: "Villas de clase media", sub: "casas más grandes, fuera del humo" });
    const villas = Array.from({ length: 8 }, (_, k) => { const h = house(vg, { pal: 'blue', roof: 'paper', name: "Villa", w: 0.6, d: 0.5, h: 0.36, ex: [0, 0.25, 0] }); h.position.set(X + 3.6 + 0.8 * (k % 2), 0, -1.6 + 0.65 * k); home0(h); return h; });
    // Manchester's people on graph paper behind the city
    const ux = 0.05, uy = 0.0058, B = graphBoard(root, { at: [X - 0.4 - 1800 * ux, 0.25, -2.6], x: [1800, 1905], y: [0, 600], unit: [ux, uy], grid: [10, 100], ticks: [50, 200] });
    const pg = asm('manchester', root, { title: "Población de Mánchester", sub: "miles de habitantes, años de censo 1801, 1851, 1901" });
    const cv = liveCurve(B, pg, { r: 0.045, pal: 'red', name: "Población de Mánchester" });
    const pts = M.MANCH.map(([y, p]) => { const d = dot(pg, { r: 0.09, pal: 'red', name: `${y}: unos ${p},000` }); d.userData.home = null; putAt(B, d, y, p); return { d, y }; });
    let year = M.CITY.y0;
    labels.push(...B.tickLabels({ xName: 'year', yName: 'thousands', skipY: [0] }),
      { ...mark('', () => year > 1802 ? B.P(year, M.manchAt(year), 0.1).add(V(-2.4, 0.45, 0)) : null, 'board'), text: () => `${yrs(year)}: unos ${Math.round(M.manchAt(year))},000` },
      mark('mill', () => V(MX, 2.5, 0.2)), mark('terraces', () => V(X - 3.6, 0.8, 2.9)), mark('villas', () => year > M.CITY.villas + 8 ? V(X + 4.0, 1.1, 3.3) : null));
    ups.push(s => {
      year = M.cityYear(s.c);
      const pop = M.manchAt(year);
      houses.forEach((h, k) => { const v = smooth(k * M.CITY.perHouse, (k + 0.8) * M.CITY.perHouse, pop); sc(h, v); h.position.y = -0.2 * (1 - v); });
      villas.forEach((h, k) => sc(h, smooth(M.CITY.villas + 8 * k, M.CITY.villas + 8 * k + 5, year)));
      cv.visible = year > 1801.5; if (cv.visible) cv.set(M.manchAt, M.CITY.y0, year);
      for (const p of pts) sc(p.d, smooth(p.y - 1, p.y, year + 1));
      puffs.forEach((m, k) => { const v = frac(s.c / 3 + k / 5); m.position.set(CH.x + 0.5 * v, CH.y + 1.2 * v, CH.z + 0.2 * v); sc(m, (0.5 + 1.0 * v) * ends(v, 0.15) * (0.4 + 0.6 * smooth(1801, 1851, year))); });
    });
  }

  // ---------- 5.10 the period on one strip: political revolutions rise above it, industry and reform hang below ----------
  {
    const X = ST.time, tl = timeline(root, { at: [X, 0, 0], from: M.TIME.from, to: M.TIME.to, width: 22, step: 10, label: 50 });
    const tg = asm('timeline', root, { title: "Revoluciones, 1750–1900", sub: "políticas, industriales y las reacciones a ambas" });
    const pal = { rev: 'red', ind: 'blue', ref: 'dark' };
    M.SPANS.forEach((sp, i) => tl.span(sp.a, sp.b, { pal: pal[sp.kind], name: sp.name, row: i % 2 ? 1 : -1, h: 0.08 }));
    // each label ends at its pin (right-anchored); a pin stands one step above every earlier pin of its row that its
    // label would reach over, so no stem crosses a label. CH: the strip's units per character of a label.
    const CH = 0.17, STEP = 0.5, show = M.EVENTS.filter(e => e.tl), placed = [];
    const pins = show.map(e => {
      const up = e.kind === 'rev' ? 1 : -1, text = `${e.y} ${e.short}`, x = tl.X(e.y).x, w = text.length * CH + 0.3;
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
      { ...mark('', () => tl.X(yr).add(V(0.12, TOP + 0.1, 0.15)), 'board'), text: () => yrs(yr) });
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
