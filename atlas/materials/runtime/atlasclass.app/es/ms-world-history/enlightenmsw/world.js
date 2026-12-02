// The figure for the Scientific Revolution and the Enlightenment: one scene per idea along +x, the camera flying between them.
// Colour code. Europe (cover, 13.4): red the places where new ideas were published, rising as the years reach them.
// The sky (13.1): red the body at the center (the Earth, then the Sun), blue the Earth once it moves. Newton's cannon
// (13.2): red the shot in flight, gray the shots before it, blue the Earth. The method (13.3): red the step the cycle is
// at, blue reason and evidence at its center. The branches (13.5): red the check being used, paper the three branches.
// The timeline (13.6): red the years reached, blue the founding documents. Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { hexMap, pawn, placed, camAt as cam, mark, mover, sc, smooth, strip, block, temple, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { eu: 0, sky: 44, cannon: 76, method: 108, branches: 140, time: 176 };
const MAP = { eu: { key: 'europe', w: 24, crop: [-11, 32, 36, 62] } };
export const camAt = (lon, lat) => cam(MAP.eu.key, ST.eu, MAP.eu.w, MAP.eu.crop, lon, lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- cover, 13.4: Europe, and where the new ideas were published ----------
  {
    const map = hexMap(asm('land', root, { title: "Europa", sub: "donde comenzaron la Revolución científica y la Ilustración" }), MAP.eu.key, { ...placed(MAP.eu.key, ST.eu, MAP.eu.w, MAP.eu.crop), name: "Tierra" });
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const pg = asm('places', root, { title: "Lugares de las nuevas ideas", sub: "ciudades donde se escribieron grandes libros de ciencia y de política" });
    const posts = M.PLACES.map(p => { const g = new THREE.Group(); g.position.copy(P(p.lon, p.lat, 0)); pg.add(g);
      part(g, cyl(0.06, 1, 10), { pal: 'red', tone: 'hi', name: `${p.name}, ${p.y}: ${p.who}`, pos: [0, 0.5, 0] });
      part(g, new THREE.SphereGeometry(0.16, 16, 10), { pal: 'red', tone: 'hi', name: `${p.name}, ${p.y}: ${p.who}`, pos: [0, 1.05, 0] });
      g.userData.home = null; g.traverse(o => { o.userData.home = null; }); return g; });
    labels.push(...M.PLACES.map((p, i) => mark(`${p.name}<br><small>${p.y}</small>`, () => M.placeOn(p, now) > 0.5 ? P(p.lon, p.lat, 1.5).add(V(0, 0, -0.2)) : null)),
      { ...mark('', () => P(-6, 60, 0.5), 'board'), text: () => `${Math.round(M.euYear(now))}` });
    ups.push(s => { M.PLACES.forEach((p, i) => { const u = M.placeOn(p, s.c); posts[i].visible = u > 0.01; posts[i].scale.set(1, Math.max(u, 1e-3), 1); }); map.flush(); });
  }

  // ---------- 13.1 the sky: the Earth at the center, then the Sun ----------
  {
    const X = ST.sky;
    const og = asm('orbits', root, { title: "Órbitas", sub: "círculos aquí; Kepler demostró en 1609 que son elipses (no está a escala)" });
    for (const [, r] of M.ORBITS) part(og, new THREE.TorusGeometry(r, 0.02, 6, 96), { pal: 'dark', tone: 'faint', name: "Órbita", pos: [X, 0, 0], rot: [Math.PI / 2, 0, 0] });
    const cg = asm('center', root, { title: "El centro", sub: "la visión antigua puso aquí la Tierra; Copérnico puso el Sol" });
    const sunM = mover(cg, new THREE.SphereGeometry(0.6, 32, 20), { pal: 'red', tone: 'mid', name: "El Sol" });
    const eg = asm('earth', root, { title: "La Tierra", sub: "en el centro en la visión antigua; un planeta más entre otros en la nueva" });
    const earthM = mover(eg, new THREE.SphereGeometry(0.3, 24, 16), { pal: 'blue', tone: 'mid', name: "La Tierra" });
    const pg = asm('planets', root, { title: "Los planetas", sub: "los más cercanos al Sol: Mercurio, Venus, Marte" });
    const others = M.ORBITS.map(([nm, r, t], k) => nm === 'Earth' ? null : { r, t, k, m: mover(pg, new THREE.SphereGeometry(0.17, 18, 12), { pal: 'paper', tone: 'mid', name: nm }) }).filter(Boolean);
    const [, rE, tE] = M.ORBITS[2];
    labels.push(mark("Sol", () => sunM.position.clone().add(V(0, 1.0, 0))), mark('Earth', () => earthM.position.clone().add(V(0, 0.7, 0))),
      { ...mark('', () => V(X, 0, 4.6), 'board'), text: () => M.helio(now) > 0.5 ? `el Sol en el centro<br><small>Copérnico, ${M.COPERNICUS}</small>` : "la Tierra en el centro<br><small>la visión antigua, enseñada desde la antigua Grecia</small>" });
    ups.push(s => {
      const h = M.helio(s.c), a = M.orbitAngle(tE, s.c, 2);
      // the Sun and the Earth trade places: the one at the center stays put, the other goes round on the Earth's orbit
      const ring = V(X + Math.cos(a) * rE, 0, -Math.sin(a) * rE), mid = V(X, 0, 0);
      sunM.position.copy(ring.clone().lerp(mid, h)); earthM.position.copy(mid.clone().lerp(ring, h));
      for (const o of others) { const b = M.orbitAngle(o.t, s.c, o.k); o.m.position.set(X + Math.cos(b) * o.r, 0, -Math.sin(b) * o.r); }
    });
  }

  // ---------- 13.2 Newton's cannon on a mountain ----------
  {
    const X = ST.cannon, { R, H } = M.CANNON;
    const eg = asm('globe', root, { title: "La Tierra", sub: "la gravedad atrae todo hacia su centro" });
    part(eg, new THREE.SphereGeometry(R, 48, 32), { pal: 'blue', tone: 'lo', name: "La Tierra", pos: [X, 0, 0] });
    const mg = asm('mountain', root, { title: "Una montaña muy alta", sub: "Newton imaginó un cañón en la cima, por encima del aire" });
    part(mg, new THREE.ConeGeometry(0.5, H + 0.15, 16), { pal: 'paper', tone: 'mid', name: "Montaña", pos: [X, R + (H + 0.15) / 2 - 0.1, 0] });
    part(mg, box(0.3, 0.08, 0.08, 0.01), { pal: 'dark', tone: 'mid', name: "Cañón", pos: [X + 0.12, R + H + 0.08, 0] });
    const shots = M.CANNON.shots.map(f => M.path(f).map(([x, y]) => V(X + x, y, 0)));
    const tg = asm('paths', root, { title: "Trayectorias de los tiros", sub: "cada tiro más rápido cae más lejos" });
    const tubes = shots.map((pts, i) => mover(tg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.filter((_, j) => j % 8 === 0 || j === pts.length - 1)), 200, 0.035, 6), { pal: 'dark', tone: 'mid', name: `Tiro ${i + 1}` }));
    const bg = asm('ball', root, { title: "El tiro en vuelo", sub: "cae hacia la Tierra todo el tiempo y se mueve de lado muy rápido" });
    const ball = mover(bg, new THREE.SphereGeometry(0.13, 16, 12), { pal: 'red', tone: 'hi', name: "Bala de cañón" });
    labels.push(mark('mountain', () => V(X - 0.9, R + H + 0.3, 0), 'tick'), mark('Earth', () => V(X, -R - 0.6, 0)),
      { ...mark('', () => V(X, R + 2.2, 0), 'board'), text: () => M.shotOf(now) === M.CANNON.shots.length - 1 ? "lo bastante rápido: cae todo el camino alrededor, una órbita" : `tiro ${M.shotOf(now) + 1}: vuelve a caer al suelo` });
    ups.push(s => {
      const i = M.shotOf(s.c), u = M.shotU(s.c), pts = shots[i];
      tubes.forEach((t, j) => { t.visible = j < i; });
      sc(ball, 1); ball.position.copy(pts[Math.min(pts.length - 1, Math.floor(u * (pts.length - 1)))]);
    });
  }

  // ---------- 13.3 the scientific method, a cycle ----------
  {
    const X = ST.method, R = 5, n = M.METHOD.length;
    const at = i => { const a = Math.PI / 2 - i * 2 * Math.PI / n; return V(X + R * Math.cos(a), R * Math.sin(a), 0); };
    const rg = asm('cycle', root, { title: "El método científico", sub: "preguntar, probar, observar, concluir y volver a preguntar" });
    part(rg, new THREE.TorusGeometry(R, 0.06, 8, 120), { pal: 'paper', tone: 'lo', name: "El ciclo", pos: [X, 0, -0.2] });
    const steps = M.METHOD.map((t, i) => part(rg, box(2.4, 1.2, 0.4, 0.06), { pal: 'paper', tone: 'mid', name: t, pos: at(i).toArray() }));
    const ng = asm('step', root, { title: "El paso ahora", sub: "cada idea se pone a prueba antes de creerla" });
    const lit = mover(ng, box(2.5, 1.3, 0.44, 0.06), { pal: 'red', tone: 'hi', name: "Este paso" });
    const token = mover(ng, new THREE.SphereGeometry(0.28, 20, 14), { pal: 'red', tone: 'hi', name: "El ciclo gira" });
    const cg = asm('reason', root, { title: "Razón y evidencia", sub: `Bacon (${M.BACON}): aprender de los experimentos; Descartes (${M.DESCARTES}): dudar y luego razonar paso a paso` });
    part(cg, cyl(1.6, 0.3, 48), { pal: 'blue', tone: 'mid', name: "Razón y evidencia", pos: [X, 0, 0], rot: [Math.PI / 2, 0, 0] });
    const who = [pawn(cg, { pal: 'paper', name: "Francis Bacon", s: 2.4 }), pawn(cg, { pal: 'paper', name: "René Descartes", s: 2.4 })];
    who[0].position.set(X - 0.6, -0.6, 0.3); who[1].position.set(X + 0.6, -0.6, 0.3);
    labels.push(...M.METHOD.map((t, i) => mark(`${i + 1}. ${M.METHOD_SHORT[i]}`, () => at(i).add(V(0, 0, 0.6)))), mark("Bacon", () => V(X - 0.8, -2.1, 0.6), 'tick'), mark("Descartes", () => V(X + 0.8, -2.1, 0.6), 'tick'));
    ups.push(s => {
      const u = M.cycU(s.c), i = M.cycStep(s.c), a = Math.PI / 2 - u * 2 * Math.PI;
      token.position.set(X + R * Math.cos(a), R * Math.sin(a), 0.1);
      lit.position.copy(at(i)).add(V(0, 0, 0.25)); steps.forEach((m, j) => { m.visible = j !== i; });
    });
  }

  // ---------- 13.5 separation of powers: three branches, checking each other ----------
  {
    const X = ST.branches, xs = [-5, 0, 5].map(d => X + d);
    part(root, box(18, 0.2, 9, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.1, 0] });
    const bg = asm('branches', root, { title: "Tres poderes", sub: "Montesquieu: ninguna persona ni grupo debe tener todos los poderes" });
    const lg = new THREE.Group(); lg.position.set(xs[0], 0, 0); bg.add(lg); temple(lg, { w: 2.6, d: 1.6, h: 1.4, cols: 6, rows: 3, name: "El poder legislativo: hace las leyes" });
    block(bg, { w: 2.2, d: 1.6, h: 1.6, name: "El poder ejecutivo: ejecuta las leyes", pos: [xs[1], 0, 0] });
    const jg = new THREE.Group(); jg.position.set(xs[2], 0, 0); bg.add(jg); temple(jg, { w: 2.2, d: 1.6, h: 1.2, cols: 4, rows: 3, name: "El poder judicial: juzga los casos" });
    const kg = asm('check', root, { title: "Un control", sub: "un poder que limita a otro" });
    const arr = arrow(kg, 'red', { r: 0.07, head: 0.4, headR: 0.18, name: "Un control sobre otro poder" });
    const top = i => V(xs[i], 2.2, 0);
    labels.push(...M.BRANCHES.map(([n, what, who], i) => mark(`${n}<br><small>${what} · ${who}</small>`, () => V(xs[i], -0.2, 1.6))),
      { ...mark('', () => V(X, 4.4, 0), 'board'), text: () => M.CHECKS[M.chkI(now)][2] });
    ups.push(s => {
      const [a, b] = M.CHECKS[M.chkI(s.c)], u = smooth(0.1, 0.6, M.chkU(s.c)), from = top(a), to = top(b);
      const lift = V(0, 1.2 + 0.4 * Math.abs(a - b), a < b ? 0.5 : -0.5), p0 = from.clone().add(lift.clone().multiplyScalar(0.3));
      const d = to.clone().add(V(0, 0.2, 0)).sub(p0).multiplyScalar(Math.max(u, 0.02));
      setArrow(arr, p0, d);
    });
  }

  // ---------- 13.6 ideas into government: a timeline ----------
  {
    const X = ST.time, T = M.TL;
    const tg = asm('timeline', root, { title: "De la nueva ciencia a los nuevos gobiernos", sub: `${T.from} a ${T.to}` });
    const tl = strip(tg, { at: [X, 0, 0], from: T.from, to: T.to, width: 14, step: 10, label: 50, name: "Línea de tiempo" });
    const sg = asm('ideas', root, { title: "Libros de ciencia y de ideas", sub: "De Copérnico a Rousseau" });
    for (const [y, t] of M.EVENTS) if (!M.DOCS.some(d => d.y === y)) part(sg, cyl(0.05, 0.7, 8), { pal: 'dark', tone: 'mid', name: `${y}: ${t}`, pos: [tl.X(y).x, 0.4, -0.3] });
    const dg = asm('docs', root, { title: "Documentos fundacionales", sub: "ideas de la Ilustración escritas en la ley" });
    const docs = M.DOCS.map((d, i) => part(dg, box(0.5, 0.06, 0.7, 0.01), { pal: 'blue', tone: 'mid', name: `${d.y}: ${d.name}`, pos: [tl.X(d.y).x, 0.12 + i * 0.07, 0.6] }));
    const cg = asm('cursor', root, { title: "El año", sub: "avanzando de 1530 hacia 1800" });
    const cur = mover(cg, new THREE.ConeGeometry(0.16, 0.4, 16).rotateX(Math.PI), { pal: 'red', tone: 'hi', name: "El año" });
    const span = mover(cg, box(1, 0.04, 0.2, 0.01), { pal: 'red', tone: 'mid', name: "Años transcurridos" });
    labels.push(...tl.tickLabels(y => `${y}`), { ...mark('', () => V(X, 2.6, 0), 'board'), text: () => { const y = M.tlYear(now), e = M.eventAt(y); return `${Math.round(y)}<br><small>${e ? `${e[0]}: ${e[1]}` : ''}</small>`; } });
    ups.push(s => {
      const y = M.tlYear(s.c), w = (y - T.from) * tl.u;
      cur.position.copy(tl.X(y, 0.9)); span.scale.set(Math.max(w, 1e-3), 1, 1); span.position.copy(tl.X(T.from, 0.02)).add(V(w / 2, 0, -0.05)); span.visible = w > 0.02;
      docs.forEach((m, i) => { m.visible = y >= M.DOCS[i].y; });
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s); } };
}
