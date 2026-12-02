// The figure: a timeline, maps of paper relief (../maps.js) and paper dioramas, the ground in the xz plane, north toward
// −z. Colour code: red is Britain (its colonies and land, its soldiers, the tea it taxed); blue is the Patriots and the
// new United States' allies of the moment (the militia, the Continental Army; on the 1754 map, France); dark is Spain;
// ink the Proclamation Line. On the last map the United States of 1783 is red, as the page is about it. Every date
// and number comes from model.js.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap, ship, army, house, timeline, pawn } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { line: 0, war: 40, party: 90, march: 120, decl: 150, win: 190 };
const W = 30, CROP = [-120, -58, 24, 52];
export function mapPt(which, lon, lat) {
  const m = MAPS.na, cosR = Math.cos(m.ref * Math.PI / 180), k = W / ((m.lon[1] - m.lon[0]) * cosR);
  return [ST[which] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, -(lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const loose = m => { m.userData.home = null; return m; };
const board = (g, x, w, d, name = "Suelo") => part(g, box(w, 0.12, d, 0.03), { pal: 'board', tone: 'faint', name, pos: [x, -0.06, 0] });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0, ly = M.FROM, wy = 1752;

  // ---------- cover: the road to independence, 1754–1783 ----------
  {
    const g = asm('timeline', root, { title: "De la guerra a la independencia", sub: `${M.FROM}–${M.TO}` });
    const tl = timeline(g, { at: [ST.line, 0, 0], from: M.FROM - 1, to: M.TO + 1, width: 18, step: 1, label: 5 });
    labels.push(...tl.tickLabels());
    const eg = asm('events', root, { title: "Los sucesos, en orden", sub: "cada uno, un paso hacia la independencia" });
    const posts = M.EVENTS.map(([y], i) => { const p = new THREE.Group(); p.position.copy(tl.X(y)); eg.add(p);
      loose(part(p, cyl(0.03, 0.8 + 0.5 * (i % 3), 8), { pal: 'dark', tone: 'mid', name: M.EVENTS[i][1], pos: [0, (0.8 + 0.5 * (i % 3)) / 2, -0.2] }));
      loose(part(p, new THREE.SphereGeometry(0.14, 14, 10), { pal: 'red', tone: 'hi', name: M.EVENTS[i][1], pos: [0, 0.8 + 0.5 * (i % 3), -0.2] })); return p; });
    const cur = loose(part(eg, new THREE.ConeGeometry(0.18, 0.4, 12).rotateX(Math.PI), { pal: 'blue', tone: 'hi', name: "Ahora" }));
    ups.push(c => {
      ly = M.lineYear(c);
      posts.forEach((p, i) => { const s = M.smooth(M.EVENTS[i][0] - 0.3, M.EVENTS[i][0] + 0.3, ly); p.scale.set(1, Math.max(s, 0.001), 1); p.visible = s > 0.01; });
      cur.position.copy(tl.X(ly)).add(V(0, 0.35, 0.45));
    });
    // each post's year on its head; the latest event's name above the line
    M.EVENTS.forEach(([y], i) => labels.push(mark(String(y), () => ly >= y ? tl.X(y).add(V(0, 1.05 + 0.5 * (i % 3), -0.2)) : null, 'tick')));
    labels.push({ cls: 'board', html: '', at: () => M.eventAt(ly) ? tl.X((M.FROM + M.TO) / 2).add(V(0, 2.8, -0.2)) : null, text: () => M.eventAt(ly)?.[1] ?? '' });
  }

  // ---------- 5.1 the French and Indian War: North America in 1754 and after 1763 ----------
  {
    const g = asm('namap', root, { title: "América del Norte", sub: "1754, y después de 1763" });
    const map = hexMap(g, 'na', { at: [ST.war, 0, 0], width: W, crop: CROP });
    const bg = asm('britain', root, { title: "Tierras británicas", sub: "las colonias, luego Canadá y las tierras hasta el Mississippi" });
    const fg = asm('france', root, { title: "Tierras francesas", sub: "perdidas en 1763" });
    const sg = asm('spain', root, { title: "Tierras españolas", sub: "Luisiana, al oeste del Mississippi, desde 1763" });
    const lay = (parent, who, pal) => map.layer(parent, { where: t => M.holder(t, 1754) === who || M.holder(t, 1770) === who, pal, lift: who === 'brit' ? 0.35 : 0.2, name: parent.userData.title });
    const L = { brit: lay(bg, 'brit', 'red'), france: lay(fg, 'france', 'blue'), spain: lay(sg, 'spain', 'dark') };
    const pl = asm('proclamation', root, { title: "La Línea de la Proclamación de 1763", sub: "se les dijo a los colonos que no se establecieran al oeste de ella" });
    const line = map.route(pl, M.PROCLAMATION, { pal: 'ink', r: 0.09, lift: 0.5, name: "Línea de la Proclamación" });
    let last = null;
    ups.push(c => {
      wy = M.warYear(c);
      const after = wy >= M.WAR.to;
      if (after !== last) { last = after; for (const [k, Lk] of Object.entries(L)) Lk.set(t => M.holder(t, after ? 1770 : 1754) === k ? 1 : 0); }
      line.visible = after;
      map.flush();
    });
    labels.push({ cls: 'board', html: '', at: () => map.P(-66, 31, 0.3), text: () => `${Math.round(wy)}` },
      mark("colonias británicas", () => map.P(-77.5, 40.5, 0.8), "vec red"), mark("Nueva Francia", () => wy < M.WAR.to ? map.P(-88, 44, 0.6) : null, "vec blue"),
      mark("Línea de la Proclamación", () => wy >= M.WAR.to ? map.P(-88.5, 33, 0.9) : null, 'vec'), mark("España", () => wy >= M.WAR.to ? map.P(-99, 38, 0.6) : null),
      mark("Río Misisipi", () => map.P(-91, 33, 0.6), 'tick'));
  }

  // ---------- 5.2 the Boston Tea Party: chests over the side of a ship at Griffin's Wharf ----------
  {
    const X = ST.party, g = asm('harbor', root, { title: "Puerto de Boston", sub: M.PARTY.date });
    board(g, X, 12, 8, "Muelle");
    part(g, box(12, 0.06, 4, 0.02), { pal: 'blue', tone: 'lo', name: "Puerto de Boston", pos: [X, 0.03, 2] });
    for (const [dx, dz] of [[-4.4, -2.6], [-3.4, -2.8], [-2.2, -2.6]]) house(g, { w: 0.8, d: 0.6, h: 0.6, name: "Boston" }).position.set(X + dx, 0, dz);
    const sg = asm('teaship', root, { title: "Un barco del té", sub: "el Dartmouth, uno de los tres" });
    const sh = ship(sg, { pal: 'paper', sail: 'paper', s: 4, masts: 2, name: "Barco del té" }); sh.position.set(X, 0.05, 1.2);
    const cg = asm('tea', root, { title: "Cajas de té", sub: `${M.PARTY.chests} arrojadas al puerto` });
    const chests = Array.from({ length: M.CRATES }, (_, i) => loose(part(cg, box(0.3, 0.26, 0.3, 0.02), { pal: 'red', tone: 'hi', name: "Cofre de té" })));
    const crew = asm('patriots', root, { title: "Hijos de la Libertad", sub: "colonos que abordaron los barcos" });
    const men = [-0.9, 0, 0.9].map(dx => { const p = pawn(crew, { pal: 'blue', s: 2, name: "Hijos de la Libertad" }); p.children.forEach(loose); p.position.set(X + dx, 0.9, 1.0); return p; });
    ups.push(c => {
      const d = M.dumped(c);
      chests.forEach((m, i) => {
        const t = M.clamp01(d - i), x = X - 1.4 + (i % 6) * 0.5, z = 1.05 + Math.floor(i / 6) * 0.35;
        // on deck, lifted over the rail, then into the water, sinking
        const arc = Math.sin(Math.PI * Math.min(t, 0.6) / 0.6);
        m.position.set(x, 0.95 + 0.8 * arc - 0.9 * M.smooth(0.6, 1, t), z + 2.0 * M.smooth(0, 0.6, t));
        m.rotation.x = 2.5 * t; m.visible = t < 0.98;
      });
      men.forEach((p, i) => { p.rotation.y = 0.5 * Math.sin(2 * Math.PI * (3 * M.U(c) + i / 3)); });
    });
    labels.push(mark("Boston", () => V(X - 3.4, 1.4, -2.7)), mark('tea', () => V(X + 1.8, 1.4, 2.6), "vec red"), mark("Hijos de la Libertad", () => V(X - 1.6, 1.8, 0.8), "vec blue"));
  }

  // ---------- 5.3 Lexington and Concord: British soldiers march out from Boston and back ----------
  {
    const X = ST.march, g = asm('road', root, { title: "El camino a Concord", sub: M.BATTLE.date });
    board(g, X, 14, 6, "Campo de Massachusetts");
    // the places along a schematic road, west (left) of Boston
    const xs = { Boston: X + 5.5, Lexington: X - 0.5, Concord: X - 5 };
    part(g, box(11, 0.04, 0.3, 0.01), { pal: 'base', tone: 'lo', name: "Camino", pos: [X + 0.25, 0.02, 0] });
    for (const [n, x] of Object.entries(xs)) for (const [dx, dz] of [[-0.3, -0.9], [0.4, -1.0], [0, 0.9]]) house(g, { w: 0.5, d: 0.4, h: 0.35, name: n }).position.set(x + dx, 0, dz);
    const rg = asm('redcoats', root, { title: "Soldados británicos", sub: "enviados a quitar las armas de los colonos en Concord" });
    const red = army(rg, { pal: 'red', s: 2, name: "Soldados británicos (casacas rojas)" }); red.traverse(o => { if (o.isMesh) loose(o); });
    const mg = asm('militia', root, { title: "Milicia colonial", sub: "minutemen, listos con un minuto de aviso" });
    for (const n of ["Lexington", "Concord"]) { const a = army(mg, { pal: 'blue', s: 1.6, name: `Milicia en ${n}` }); a.position.set(xs[n], 0, 1.6); a.rotation.y = Math.PI / 2; }
    ups.push(c => { const u = M.march(c); red.position.set(xs.Boston - 1 - (xs.Boston - 1 - xs.Concord) * u, 0, -0.1); red.rotation.y = M.U(c) < 0.5 ? Math.PI : 0; });
    for (const [n, x] of Object.entries(xs)) labels.push(mark(n, () => V(x, 1.2, -1.2)));
    labels.push(mark('redcoats', () => red.position.clone().add(V(0, 1.6, 0)), "vec red"), mark('militia', () => V(xs.Lexington, 1.4, 2.2), "vec blue"));
  }

  // ---------- 5.4 the Declaration of Independence: a sheet, its lines, and the signatures filling in ----------
  {
    const X = ST.decl, g = asm('declaration', root, { title: "La Declaración de Independencia", sub: `adoptada el ${M.DECL.date}` });
    part(g, box(5.2, 0.06, 6.8, 0.03), { pal: 'paper', tone: 'mid', name: "Pergamino", pos: [X, 0.03, 0] });
    let s = 7;
    const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 22; i++) part(g, box(4.2 - (i % 5 === 4 ? 1.6 : 0.4 * r()), 0.01, 0.05, 0.005), { pal: 'dark', tone: 'faint', name: "Texto", pos: [X - 0.1, 0.07, -2.9 + i * 0.16] });
    part(g, box(3.4, 0.012, 0.14, 0.005), { pal: 'ink', tone: 'lo', name: "Título", pos: [X, 0.07, -3.15] });
    const sg = asm('signers', root, { title: "Los firmantes", sub: `${M.DECL.signers} delegados al Congreso Continental` });
    const sigs = Array.from({ length: M.DECL.signers }, (_, i) => { const col = i % 6, row = Math.floor(i / 6);
      return loose(part(sg, box(0.55 + 0.2 * r(), 0.012, 0.06, 0.005), { pal: 'red', tone: 'hi', name: "Firma", pos: [X - 2.0 + col * 0.8, 0.075, 0.9 + row * 0.24] })); });
    const quill = asm('quill', root, { title: "Una pluma de ave", sub: "mojada en tinta" });
    const q = loose(part(quill, cyl(0.02, 1.2, 6), { pal: 'paper', tone: 'hi', name: "Pluma", rot: [0.5, 0, 0.3] }));
    ups.push(c => { const n = M.signed(c); sigs.forEach((m, i) => { m.visible = i < n; }); const k = Math.min(n, M.DECL.signers - 1), p = sigs[k].position; q.position.set(p.x + 0.3, 0.6, p.z - 0.2); });
    labels.push(mark("IN CONGRESS, JULY 4, 1776", () => V(X, 0.3, -3.5), 'tick'), mark('signatures', () => V(X + 3.2, 0.3, 1.8), "vec red"));
  }

  // ---------- 5.5 winning independence: the United States of 1783, and Yorktown ----------
  {
    const g = asm('usmap', root, { title: "América del Norte, 1783", sub: "después del Tratado de París" });
    const map = hexMap(g, 'na', { at: [ST.win, 0, 0], width: W, crop: CROP });
    const ug = asm('us1783', root, { title: "Estados Unidos, 1783", sub: "del Atlántico al Misisipi" });
    const L = map.layer(ug, { where: t => t.country === 'USA' && M.in1783(t), pal: 'red', lift: 0.4, name: "Estados Unidos" });
    const yk = asm('yorktown', root, { title: "Yorktown, Virginia", sub: `el ejército británico se rindió, ${M.WIN.yorktown}` });
    const pin = map.pin(yk, ...M.YORKTOWN, { pal: 'blue', s: 2.4, name: "Yorktown" }); pin.position.y += 0.4;
    const sea = asm('fleet', root, { title: "La flota francesa", sub: "impidieron que los barcos británicos llegaran a Yorktown" });
    const fl = ship(sea, { pal: 'paper', sail: 'blue', s: 2, masts: 3, name: "buque de guerra francés" }); fl.traverse(o => { if (o.isMesh) loose(o); });
    const P0 = map.P(-74.8, 36.9, 0.05);
    ups.push(c => { const u = M.grow1783(c); L.set(t => M.clamp01(u * 3 - Math.max(0, -76 - t.lon) / 8)); fl.position.copy(P0).add(V(0.6 * Math.sin(2 * Math.PI * M.U(c)), 0, 0)); map.flush(); });
    labels.push(mark("Estados Unidos", () => map.P(-82, 39.5, 1.0), 'board'), mark("Yorktown, 1781", () => map.P(...M.YORKTOWN, 2.4), "vec blue"),
      mark("Canadá británico", () => map.P(-80, 49, 0.3)), mark("Luisiana española", () => map.P(-98, 38, 0.3)), mark("Florida española", () => map.P(-82, 27.5, 0.3)), mark("Río Misisipi", () => map.P(-90.6, 41, 0.6), 'tick'));
  }

  return { labels, update(s) { now = s.c; for (const u of ups) u(s.c); } };
}
