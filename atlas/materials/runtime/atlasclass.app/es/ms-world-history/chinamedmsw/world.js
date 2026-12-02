// The figure for Medieval China and the Mongols: one scene per idea along +x, the camera flying between them.
// Colour code. The map (cover): red the land the ruling dynasty holds as the years pass, blue the two great rivers. The
// canal (10.1): blue the Grand Canal being dug, a red grain boat on it. The Tang and Song (10.2): blue the Tang about
// 750, red the Song about 1100. The exams (10.3): red the candidates who pass and climb. The inventions (10.4): red the
// inked block, the compass needle, the fire arrow and the paper notes. The Mongols (10.5): red the empire spreading from
// Karakorum. Zheng He (10.6): red the voyage under way, gray the farther routes reached before. Every loop closes on
// its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import { hexMap, pawn, crowd, ship, placed, camAt as cam, inPoly, mark, mover, sc, homeless, smooth, tiers, block, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { map: 0, exam: 48, inv: 82, mongol: 120, sea: 170 };
const MAP = { map: { key: 'asia', w: 30, crop: [70, 135, 15, 50] }, mongol: { key: 'afroeurasia', w: 36, crop: [20, 140, 15, 62] }, sea: { key: 'indian', w: 32, crop: [35, 125, -12, 35] } };
export const camAt = (s, lon, lat) => cam(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop, lon, lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (s, parent, nm = "Tierra") => hexMap(parent, MAP[s].key, { ...placed(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop), name: nm });
  let now = 0;

  // ---------- cover, 10.1, 10.2: the dynasties, the Grand Canal, the Tang and the Song ----------
  {
    const map = mapOf('map', asm('land', root, { title: "Asia oriental", sub: "China entre la estepa, las montañas y el mar" }));
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    const inD = map.tiles.map(t => M.DYN.map(d => inPoly(d.poly, t.lon, t.lat)));
    const D = Object.fromEntries(M.DYN.map((d, j) => [d.key, j]));
    const dg = asm('dyn', root, { title: "La dinastía gobernante", sub: "el territorio que domina, año por año (los contornos están simplificados)" });
    const lay = map.layer(dg, { pal: 'red', name: "Territorio de la dinastía gobernante", where: t => inD[t.i].some(Boolean) });
    const tg = asm('tang', root, { title: "Los Tang, hacia 750", sub: "un gran imperio que llegaba hasta Asia central" });
    const tang = map.layer(tg, { pal: 'blue', name: "Los Tang", where: t => inD[t.i][D.tang], grow: 0 });
    const sg = asm('song', root, { title: "Los Song, hacia 1100", sub: "más pequeño, pero más rico y más poblado que nunca" });
    const song = map.layer(sg, { pal: 'red', name: "Los Song", where: t => inD[t.i][D.song], grow: 0 });
    const rg = asm('rivers', root, { title: "Los dos grandes ríos", sub: "el Huang He en el norte, el Yangtsé en el sur" });
    for (const r of Object.values(M.RIVERS)) map.route(rg, r.pts, { pal: 'blue', tone: 'mid', r: 0.06, lift: 0.18, name: r.name });
    const cg = asm('canal', root, { title: "El Gran Canal", sub: `une el río Amarillo y el Yangtsé; los canales de los Sui se terminaron en ${M.CANAL.done}` });
    const canal = map.growRoute(cg, M.CANAL.pts, { pal: 'blue', r: 0.1, lift: 0.25, name: "El Gran Canal", n: 120 });
    const boat = homeless(ship(cg, { pal: 'red', sail: 'paper', name: "Un barco de grano", s: 0.7, masts: 1 }));
    const pg = asm('cities', root, { title: "Capitales y ciudades del canal", sub: "Chang’an y Luoyang (Tang), Kaifeng y Hangzhou (Song), Pekín (los Yuan y los Ming)" });
    for (const [n, lo, la] of Object.values(M.CITY)) map.pin(pg, lo, la, { pal: 'ink', name: n, s: 1.2 });
    let lk = {};
    const showCity = key => () => { const [, lo, la] = M.CITY[key]; return (lk.canal || 0) > 0.5 || (lk.ts || 0) > 0.5 ? P(lo, la, 1.0).add(V(0, 0, -0.5)) : null; };
    labels.push(mark("Huang He", () => P(110, 38.4)), mark("Yangtsé", () => P(106, 31)), mark("Desierto de Gobi", () => P(105, 43.5), 'tick'), mark("Meseta del Tíbet", () => P(88, 33.5), 'tick'),
      mark("Océano Pacífico", () => P(127, 27), 'tick'), ...Object.keys(M.CITY).filter(k => k !== 'luoyang').map(k => mark(M.CITY[k][0], showCity(k))),
      mark("Gran Canal", () => (lk.canal || 0) > 0.5 ? P(117.8, 35.6, 0.6).add(V(1.4, 0, 0)) : null));
    ups.push((s, look) => {
      lk = look; const cn = look.canal || 0, ts = look.ts || 0, y = M.yearOf(s.c), out = M.fadeOut(s.c);
      const plain = Math.max(0, 1 - cn - ts);
      lay.set(t => { let u = 0; M.DYN.forEach((d, j) => { if (inD[t.i][j]) u = Math.max(u, smooth(d.a - 15, d.a + 15, y) * (1 - smooth(d.b - 15, d.b + 15, y))); }); return u * out * plain; });
      const sw = M.tsSong(s.c); tang.all(ts > 0.5 ? 1 - sw : 0); song.all(ts > 0.5 ? sw : 0);
      const cu = cn > 0.5 ? M.canalU(s.c) : 0; canal.set(cu);
      const bu = M.boatU(s.c), on = cn > 0.5 && cu > 0.99;
      sc(boat, on ? 1 : 0); if (on) { const w = bu < 0.5 ? bu * 2 : 2 - bu * 2, a = canal.at(w), b = canal.at(Math.min(w + 0.01, 1)); boat.position.copy(a); boat.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); }
      map.flush();
    });
  }

  // ---------- 10.3 the exams: three levels, many candidates at the bottom, a few at the palace ----------
  {
    const X = ST.exam, H = 0.7, N = M.LEVELS.length, W = [10, 6.6, 3.4];
    part(root, box(18, 0.2, 12, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.1, 0] });
    const lg = asm('levels', root, { title: "Los tres niveles de los exámenes", sub: "cada uno más difícil, y cada uno aprobado por pocos" });
    const tw = tiers(lg, { n: N, w0: W[0], w1: W[2], d0: 6, d1: 2.4, h: H, pal: 'paper', name: "Nivel del examen" }); tw.group.position.set(X, 0, 0);
    const cg = asm('candidates', root, { title: "Candidatos", sub: "sobre todo jóvenes de familias que podían pagar años de estudio" });
    const total = M.TAKERS[0], pc = crowd(cg, total, { pal: 'paper', tone: 'mid', name: "Candidatos", o: [X, 0, 0], r: 6 });
    const ng = asm('passers', root, { title: "Quienes aprueban", sub: "los pocos que aprobaban el examen más alto obtenían altos cargos en el gobierno" });
    const pp = crowd(ng, M.TAKERS[1], { pal: 'red', tone: 'mid', name: "Candidatos que aprueban", o: [X, 0, 0], r: 6 });
    // each level's front step: the strip of tier i not covered by tier i + 1
    const spot = (lv, j, n) => { const w = W[lv] - 0.8, d = [6, 4.2, 2.4][lv], z = lv < N - 1 ? d / 2 - 0.45 : 0; return V(X - w / 2 + w * (j + 0.5) / n, H * (lv + 1), z); };
    const cells = asm('cells', root, { title: "Las celdas de examen", sub: "los candidatos eran encerrados días en celdas pequeñas para escribir sus respuestas" });
    for (let i = 0; i < 8; i++) block(cells, { w: 0.8, d: 0.8, h: 0.9, pal: 'base', name: "Celda de examen", pos: [X - 6.6 + i, 0, -4.6] });
    labels.push(...M.LEVELS.map(([n], i) => mark(n, () => V(X + W[i] / 2 + 0.9, H * (i + 1), [6, 4.2, 2.4][i] / 2 - 0.2), 'tick')), mark("celdas de examen", () => V(X - 3.1, 1.6, -4.6), 'tick'),
      { ...mark('', () => V(X, 4.0, 0), 'board'), text: () => { const a = M.onLevel(1, now), b = M.onLevel(2, now); return `${b > 0.5 ? `${M.TAKERS[2]} llegan al palacio` : a > 0.5 ? `${M.TAKERS[1]} de ${M.TAKERS[0]} aprueban el primer nivel` : `${M.TAKERS[0]} candidatos presentan el primer examen`}<br><small>los números de la figura son un modelo, no cifras reales</small>`; } });
    ups.push(s => {
      const a = M.onLevel(1, s.c), b = M.onLevel(2, s.c);
      pc.begin(); for (let j = M.TAKERS[1]; j < total; j++) { const p = spot(0, j - M.TAKERS[1], total - M.TAKERS[1]); pc.put(p.x, p.y, p.z + 0.5, 1.4); } pc.end();
      pp.begin();
      for (let j = 0; j < M.TAKERS[1]; j++) {
        const p0 = spot(0, j, M.TAKERS[1]).add(V(0, 0, 1.4)), p1 = spot(1, j, M.TAKERS[1]), top = j < M.TAKERS[2], p2 = top ? spot(2, j, M.TAKERS[2]) : p1;
        const p = p0.clone().lerp(p1, a).lerp(p2, top ? b : 0); p.y += 0.6 * Math.sin(Math.PI * (top && b > 0 && b < 1 ? b : a > 0 && a < 1 ? a : 0));
        pp.put(p.x, p.y, p.z, 1.4);
      }
      pp.end();
    });
  }

  // ---------- 10.4 four inventions: a printing block, a compass, a fire arrow, paper money ----------
  {
    const X = ST.inv, S = 3.6;
    part(root, box(22, 0.2, 7, 0.03), { pal: 'board', tone: 'faint', name: "Mesa", pos: [X, -0.1, 0] });
    const xs = M.INV.map((_, i) => X - 1.5 * S + i * S);
    // printing: an inked block presses a sheet; printed sheets pile up
    const pg = asm('print', root, { title: "Impresión con bloques de madera", sub: M.INV[0].when });
    part(pg, box(2.2, 0.06, 1.6, 0.01), { pal: 'paper', tone: 'lo', name: "Hoja de papel", pos: [xs[0], 0.03, 0] });
    const blk = mover(pg, box(1.8, 0.4, 1.3, 0.02), { pal: 'paper', tone: 'mid', name: "Bloque de madera tallado" });
    const ink = mover(pg, box(1.7, 0.04, 1.2, 0.01), { pal: 'red', tone: 'hi', name: "Cara entintada del bloque" });
    const pile = mover(pg, box(1.4, 0.04, 1.0, 0.01), { pal: 'blue', tone: 'mid', name: "Páginas impresas" });
    // the compass: a needle on a dish, swinging and settling north–south
    const cg = asm('compass', root, { title: "La brújula magnética", sub: M.INV[1].when });
    part(cg, cyl(1.0, 0.2, 40), { pal: 'paper', tone: 'mid', name: "Plato de la brújula", pos: [xs[1], 0.1, 0] });
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; part(cg, box(0.04, 0.03, 0.16, 0.005), { pal: 'dark', tone: 'mid', name: "Marcas de dirección", pos: [xs[1] + 0.82 * Math.sin(a), 0.21, 0.82 * Math.cos(a)], rot: [0, a, 0] }); }
    const ndl = mover(cg, box(0.1, 0.06, 1.5, 0.02), { pal: 'red', tone: 'hi', name: "Aguja imantada" }); ndl.position.set(xs[1], 0.26, 0);
    // gunpowder: a fire arrow on a stand, launched and reset
    const fg = asm('powder', root, { title: "Pólvora", sub: M.INV[2].when });
    part(fg, box(0.8, 0.1, 0.8, 0.01), { pal: 'base', tone: 'mid', name: "Soporte", pos: [xs[2], 0.05, 0] });
    const arrowG = new THREE.Group(); fg.add(arrowG);
    part(arrowG, cyl(0.03, 2.2, 8), { pal: 'paper', tone: 'mid', name: "Asta de la flecha", pos: [0, 1.1, 0] });
    part(arrowG, cyl(0.12, 0.6, 14), { pal: 'red', tone: 'mid', name: "Tubo de pólvora", pos: [0, 1.5, 0.12] }); homeless(arrowG);
    // paper money: a string of bronze coins shrinks as one paper note appears
    const mg = asm('money', root, { title: "Papel moneda", sub: M.INV[3].when });
    const coins = Array.from({ length: 10 }, (_, i) => mover(mg, cyl(0.22, 0.08, 20), { pal: 'paper', tone: 'mid', name: "Monedas de bronce en una sarta" }));
    const note = mover(mg, box(1.4, 0.03, 2.2, 0.01), { pal: 'red', tone: 'mid', name: "Un billete de papel" });
    labels.push(...M.INV.map((v, i) => mark(v.name, () => V(xs[i], 2.4, -1.2))), { ...mark('', () => V(xs[1], 0.2, 1.6), 'tick'), text: () => "sur ↓ norte ↑" },
      { ...mark('', () => V(xs[3], 1.6, 1.4), 'tick'), text: () => M.notes(now) > 0.5 ? "un billete" : `una sarta de ${M.k(M.COINS_PER_STRING)} monedas` });
    ups.push(s => {
      const p = M.press(s.c), y = 0.07 + 0.2 + 1.0 * (1 - p);
      blk.position.set(xs[0], y, 0); ink.position.set(xs[0], y - 0.22, 0);
      const n = Math.floor(s.c / 3) % 8; pile.scale.set(1, Math.max(n, 1e-3), 1); pile.visible = n > 0; pile.position.set(xs[0], 0.02 * n, 1.6);
      ndl.rotation.y = M.needle(s.c);
      const r = M.rocket(s.c); arrowG.position.set(xs[2], 6 * r, 0); arrowG.visible = r < 0.95;
      const m = M.notes(s.c);
      coins.forEach((o, i) => { o.position.set(xs[3] - 0.8, 0.04 + i * 0.09, 0); sc(o, Math.max(1 - 2 * m, 0)); });
      note.position.set(xs[3] + 0.4, 0.03, 0); sc(note, Math.max(2 * m - 1, 0));
    });
  }

  // ---------- 10.5 the Mongols: an empire spreading from Karakorum ----------
  {
    const map = mapOf('mongol', asm('steppe', root, { title: "Asia y Europa", sub: "las praderas de la estepa van de Mongolia a Europa" }));
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    const [, klo, kla] = M.MPL.karakorum;
    const fell = map.tiles.map(t => inPoly(M.MONGOL_POLY, t.lon, t.lat) ? M.fellIn(t.lon, t.lat, map.deg(t, klo, kla)) : null);
    const eg = asm('empire', root, { title: "El Imperio mongol", sub: `desde ${M.MONGOL.genghis[0]}: el imperio terrestre más grande que el mundo había visto (la expansión está simplificada)` });
    const lay = map.layer(eg, { pal: 'red', name: "Bajo el dominio mongol", where: t => fell[t.i] !== null });
    const pg = asm('mplaces', root, { title: "Posiciones", sub: "Karakórum, la capital; ciudades que tomaron los mongoles" });
    for (const [n, lo, la] of Object.values(M.MPL)) map.pin(pg, lo, la, { pal: n === 'Karakorum' ? 'red' : 'ink', name: n, s: 1.4 });
    labels.push(...Object.values(M.MPL).map(([n, lo, la]) => mark(n, () => P(lo, la, 0.9).add(V(0, 0, -0.6)))), mark('China', () => P(110, 31, 0.2), 'tick'), mark("Europa", () => P(25, 54, 0.2), 'tick'), mark("Persia", () => P(55, 31, 0.2), 'tick'));
    ups.push(s => { const y = M.mYear(s.c), out = 1 - smooth(0.93, 0.99, M.frac(s.c / M.MONGOL.run)); lay.set(t => fell[t.i] !== null ? smooth(fell[t.i] - 4, fell[t.i] + 4, y) * out : 0); map.flush(); });
  }

  // ---------- 10.6 Zheng He's voyages across the Indian Ocean ----------
  {
    const map = mapOf('sea', asm('ocean', root, { title: "El océano Índico", sub: "de China a la India, Arabia y África oriental" }));
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    const vg = asm('voyage', root, { title: "El viaje en curso", sub: `siete viajes, ${M.ZHENG.from}–${M.ZHENG.to}` });
    const R = Object.fromEntries(Object.entries(M.SEA).map(([key, pts]) => [key, map.growRoute(vg, pts, { pal: 'red', r: 0.07, lift: 0.2, name: `A ${M.REACH[key]}`, n: 100 })]));
    const og = asm('reached', root, { title: "Rutas alcanzadas antes", sub: "cada viaje llegó un poco más lejos" });
    const old = Object.fromEntries(['hormuz', 'africa'].map(key => [key, map.route(og, M.SEA[key], { pal: 'dark', tone: 'mid', r: 0.04, lift: 0.1, name: `Ruta anterior a ${M.REACH[key]}` })]));
    const fg = asm('fleet', root, { title: "La flota del tesoro", sub: `la primera: ${M.ZHENG.ships} grandes barcos del tesoro, más de ${M.ZHENG.small} más pequeños, unos ${M.k(M.ZHENG.men)} hombres` });
    const fleet = [0, 1, 2].map(() => homeless(ship(fg, { pal: 'paper', sail: 'red', name: "Barco del tesoro", s: 0.8, masts: 3 })));
    const pg = asm('ports', root, { title: "Puertos", sub: "donde la flota comerció y llevó regalos y enviados" });
    const PORTS = [["Nankín", 118.8, 32.06], ["Malaca", 102.25, 2.2], ["Calicut", 75.78, 11.25], ["Ormuz", 56.3, 27.1], ["Mogadiscio", 45.34, 2.04], ["Malindi", 40.1, -3.2]];
    for (const [n, lo, la] of PORTS) map.pin(pg, lo, la, { pal: 'ink', name: n, s: 1.4 });
    labels.push(...PORTS.map(([n, lo, la]) => mark(n, () => P(lo, la, 0.9).add(V(0, 0, -0.6)))), mark("Índico", () => P(75, -5, 0.1), 'tick'), mark("Arabia", () => P(47, 20, 0.2), 'tick'), mark("África", () => P(37, 6, 0.2), 'tick'));
    ups.push(s => {
      const i = M.voyI(s.c), u = M.voyU(s.c), key = M.VOY[i][1];
      const far = key === 'calicut' ? 0 : 1, a = far ? Math.min(u * 2, 1) : u, b = far ? Math.max(u * 2 - 1, 0) : 0;
      R.calicut.set(a); R.hormuz.set(key === 'hormuz' ? b : 0); R.africa.set(key === 'africa' ? b : 0);
      old.hormuz.visible = i > 3; old.africa.visible = i > 4;
      const tip = far && b > 0 ? R[key] : R.calicut, tu = far && b > 0 ? b : a;
      fleet.forEach((f, j) => { const w = Math.max(tu - j * 0.03, 0); sc(f, u > 0.01 ? 1 : 0); if (f.visible) { const p = tip.at(w), q = tip.at(Math.min(w + 0.01, 1)); f.position.copy(p); f.rotation.y = Math.atan2(-(q.z - p.z), q.x - p.x); } });
      map.flush();
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
