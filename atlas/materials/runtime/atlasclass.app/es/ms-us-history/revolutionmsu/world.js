// The figure: four scenes along +x, the camera flying between them page by page.
// The Declaration of Independence, a sheet standing on the page, its signers' marks filling in below the text. The
// colonists divided: Patriots, Loyalists and the undecided as pawns, some changing sides (an illustration, not a count).
// The war on the seaboard, 1775–1781, a pin for each battle as its date comes. North America after the Treaty of Paris.
// Colour code: red is the American cause (the preamble, the Patriots, their victories, the United States); blue is
// Britain (Loyalists, British victories, Canada); dark is a third power (France's fleet at Yorktown, Spain).
import * as THREE from 'three';
import { part, box } from '../engine/parts.js';
import { fitMap, proj, sheet, swarm, strip, pawn, ship, crowd, own, grow, ends, mark, live, smooth, rng, wob, TAU, V } from '../ush.js';
import { DIVIDE, MISSISSIPPI, THIRTEEN, lonAt } from '../lines.js';
import * as M from './model.js';

export const ST = { decl: 0, people: 34, war: 72, treaty: 130 };
export const SEA = { crop: [-84, -68, 31, 46.5], W: 20 };
export const NA = { crop: [-110, -54, 22, 53], W: 26 };
export const EP = proj('east', SEA.crop, SEA.W, ST.war);
export const NP = proj('na', NA.crop, NA.W, ST.treaty);
const rand = rng(1776);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- the Declaration: the text, the preamble lit, 56 marks below ----------
  {
    const X = ST.decl, W = 6.4, Hh = 8.6;
    const dg = asm('decl', root, { title: "La Declaración de Independencia", sub: `adoptada por el Congreso, ${M.DECL.adopted}` });
    sheet(dg, { w: W, h: Hh, rows: 26, name: "La Declaración", at: [X, 0, 0] });
    const pg = asm('preamble', root, { title: "El preámbulo", sub: "las ideas: igualdad, derechos naturales, consentimiento de los gobernados" });
    part(pg, box(W - 0.5, 0.95, 0.04, 0.02), { pal: 'red', tone: 'mid', name: "Todos los hombres son creados iguales", pos: [X, Hh - 1.55, 0.05] });
    const gg = asm('grievances', root, { title: "Los agravios", sub: `${M.DECL.grievances} acusaciones contra el rey Jorge III` });
    part(gg, box(W - 0.5, 3.1, 0.03, 0.02), { pal: 'blue', tone: 'lo', name: "La lista de agravios", pos: [X, Hh - 3.8, 0.04] });
    const sg = asm('signers', root, { title: "Los firmantes", sub: `${M.DECL.signers} delegados; la mayoría firmó el ${M.DECL.signed}` });
    const marks = swarm(sg, box(0.62, 0.06, 0.03, 0.01), M.DECL.signers, { pal: 'ink', tone: 'hi', name: "Una firma" });
    // six columns of signatures under the text, as on the engrossed copy (Hancock's large one in the middle, first)
    const slot = i => i === 0 ? V(X, 1.95, 0.05) : V(X - W / 2 + 0.6 + ((i - 1) % 6) * 1.04, 1.45 - Math.floor((i - 1) / 6) * 0.15, 0.05);
    labels.push(mark("IN CONGRESS, July 4, 1776.", V(X - W / 2 + 0.3, Hh + 0.35, 0), 'board'),
      mark("“all men are created equal”", V(X + W / 2 + 0.4, Hh - 1.55, 0.2), "vec red"),
      live(V(X + W / 2 + 1.8, 1.5, 0.2), () => `${M.signed(now)} de ${M.DECL.signers} firmantes`, 'mark'));
    ups.push(s => {
      const n = M.signed(s.c);
      marks.begin(); for (let i = 0; i < n; i++) { const p = slot(i); marks.put(p.x, p.y, p.z, i === 0 ? 2.2 : 1); } marks.end();
    });
  }

  // ---------- Patriots, Loyalists, the undecided: pawns drifting between three groups (illustration) ----------
  {
    const X = ST.people, N = 60;
    const fl = asm('colonists', root, { title: "Los colonos", sub: "una ilustración de un pueblo dividido, no un conteo" });
    strip(fl, 16, 7, [X, 0, 0], "Suelo");
    const G = [['patriots', 'red', "Patriotas", "a favor de la independencia", -5], ['undecided', 'paper', "Neutrales o indecisos", "esperando a ver quién ganaría", 0], ['loyalists', 'blue', "Leales a la Corona", "leales al rey", 5]];
    const sw = Object.fromEntries(G.map(([k, pal, t, sub]) => [k, crowd(asm(k, root, { title: t, sub }), N, { pal, tone: 'mid', name: t })]));
    // each pawn has a home in a group; a few cross over during the run (people changed sides as the war went on)
    const ppl = Array.from({ length: N }, (_, i) => {
      const g0 = i < 26 ? 0 : i < 44 ? 1 : 2, g1 = (i % 7 === 0 && g0 === 1) ? 0 : (i % 11 === 0 && g0 === 1) ? 2 : (i % 9 === 0 && g0 === 2) ? 1 : g0;
      const spot = () => V((rand() - 0.5) * 3.2, 0, (rand() - 0.5) * 4.6);
      return { g0, g1, a: spot(), b: spot(), ph: rand() * TAU, t: 0.2 + 0.5 * rand() };
    });
    for (const [, , t, , dx] of G) labels.push(mark(t, V(X + dx, 0.2, -3.4)));
    labels.push(mark("una ilustración, no un conteo", V(X, 0.2, 3.9), 'tick'));
    const keys = G.map(g => g[0]), P = V();
    ups.push(s => {
      const u = M.sideU(s.c);
      for (const k of keys) sw[k].begin();
      for (const p of ppl) {
        const w = smooth(p.t, p.t + 0.12, u) * (1 - smooth(0.88, 0.98, u)), g = w > 0.5 ? p.g1 : p.g0;
        const A = V(X + G[p.g0][4], 0, 0).add(p.a), B = V(X + G[p.g1][4], 0, 0).add(p.b);
        P.lerpVectors(A, B, w); P.y = 0.06 + (p.g0 !== p.g1 ? 0.25 * Math.sin(Math.PI * w) : 0);
        P.x += 0.08 * wob(u, p.ph, p.ph * 2, 1, 2);
        sw[keys[g]].put(P.x, P.y, P.z, 2);
      }
      for (const k of keys) sw[k].end();
    });
  }

  // ---------- the war on the seaboard, 1775–1781 ----------
  {
    const land = asm('seaboard', root, { title: "Los trece estados", sub: "la costa donde se libró la mayor parte de la guerra" });
    const map = fitMap(land, 'east', SEA.crop, SEA.W, ST.war, 0, { graticule: 5, name: "Tierra" });
    map.layer(land, { where: t => THIRTEEN.includes(t.state), pal: 'base', name: "Los trece estados", lift: 0.15, grow: 0 }).all(1);
    map.flush();
    const pw = asm('pwins', root, { title: "Victorias patriotas", sub: "y victorias estadounidenses y francesas" }), bw = asm('bwins', root, { title: "Victorias británicas", sub: "ciudades tomadas y batallas ganadas" });
    const pins = M.BATTLES.map(([y, n, lo, la, w]) => { const p = own(map.pin(w === 'P' ? pw : bw, lo, la, { name: `${n} (${M.monthOf(y)})`, pal: w === 'P' ? 'red' : 'blue', s: 1.6 })); p.base = p.position.clone(); return { p, y, n, lo, la }; });
    for (const { y, n, lo, la } of pins) labels.push(mark(n, () => M.warYear(now) >= y && M.warYear(now) - y < 1.3 ? map.P(lo, la, 1.1) : null));
    const fg = asm('fleet', root, { title: "La flota francesa", sub: "los barcos de De Grasse cierran la bahía de Chesapeake, septiembre de 1781" });
    const fleet = [0, 1, 2].map(i => { const sh = own(ship(fg, { pal: 'dark', s: 1.3, masts: 3, name: "buque de guerra francés" })); sh.base = V(...EP(M.YORK.bay[0] + 0.5 + 0.35 * i, M.YORK.bay[1] - 0.4 + 0.3 * i)).setY(0.32); return sh; });
    const [lx, , lz] = EP(-83.6, 46);
    labels.push(live(V(lx + 0.4, 0.6, lz + 0.8), () => M.monthOf(M.warYear(now)), 'board'));
    ups.push(s => {
      const y = M.warYear(s.c), f = M.warFade(s.c);
      for (const { p, y: py } of pins) grow(p, smooth(py, py + 0.15, y) * f);
      fleet.forEach((sh, i) => { grow(sh, smooth(1781.6, 1781.72, y) * f); sh.position.copy(sh.base).add(V(0.15 * Math.sin(TAU * s.c / 13 + i), 0, 0)); });
    });
  }

  // ---------- North America after the Treaty of Paris, 1783 ----------
  {
    const land = asm('na', root, { title: "América del Norte", sub: "la tierra, como relieve de papel" });
    const map = fitMap(land, 'na', NA.crop, NA.W, ST.treaty, 0, { graticule: 10, name: "Tierra" });
    const west = t => t.lon < lonAt(MISSISSIPPI, t.lat);
    const us = t => t.country === 'USA' && !west(t) && t.state !== 'FL' && t.lat >= 31;
    const SPAIN = ['Mexico', "Cuba", "Guatemala", "Honduras", "Nicaragua", "El Salvador", "Belice"];
    const ug = asm('usa', root, { title: "Estados Unidos, 1783", sub: "del Atlántico al Misisipi, de Canadá a Florida" });
    const usL = map.layer(ug, { where: us, pal: 'red', name: "Estados Unidos", lift: 0.5 });
    const bL = map.layer(asm('canada', root, { title: "Norteamérica británica", sub: "Canadá siguió siendo británico" }), { where: t => t.country === 'Canada', pal: 'blue', name: "Canadá británico", lift: 0.5, grow: 0 });
    const sL = map.layer(asm('spainna', root, { title: "América española", sub: "Luisiana y Florida volvieron a España" }), { where: t => SPAIN.includes(t.country) || (t.country === 'USA' && !us(t) && (t.lon > -106 || ['TX', 'NM', 'AZ', 'CA'].includes(t.state))), pal: 'dark', name: "Territorio español", lift: 0.5, grow: 0 });
    // how far west a tile is: 0 east of the Appalachian divide, 1 at the river
    for (const t of map.tiles) { const e = lonAt(DIVIDE, t.lat), w = lonAt(MISSISSIPPI, t.lat); t.d = Math.max(0, Math.min(1, (e - t.lon) / (e - w))); }
    labels.push(mark("Estados Unidos", V(...NP(-82, 37)).setY(1.2), "vec red"), mark("Canadá británico", V(...NP(-90, 50)).setY(1.2), "vec blue"),
      mark("Luisiana española", V(...NP(-99, 38)).setY(1.2)), mark("Río Misisipi", V(...NP(-91.5, 33)).setY(1.2), 'tick'));
    ups.push(s => { usL.set(t => M.peaceRise(s.c, t.d)); bL.all(1); sL.all(1); map.flush(); });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
