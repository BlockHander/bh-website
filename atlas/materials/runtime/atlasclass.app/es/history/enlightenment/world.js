// The figure for Scientific, philosophical and political developments, c. 1648–1815: one scene per topic along +x, the
// camera flying between them. Colour code. The cover (Europe): red the lands round each new academy of science, rising in
// its founding year. 4.1 (the strip): red the works of the Scientific Revolution, blue the works of the Enlightenment,
// dark the earlier changes that set the stage. 4.2 (the heavens and the body): red the Sun, blue Earth, dark Mars; in
// Harvey's circuit, red blood from the lungs, blue blood from the body. 4.3 (the salon): red the hostess and the
// Encyclopédie's volumes of text, blue the guests and its volumes of plates. 4.4 (society): red the fodder crops that
// ended the fallow (turnips, clover), blue the town and the people moving to it, dark England's population. 4.5 (culture):
// blue the Baroque church, red the Neoclassical Panthéon, dark the press and the later literacy bars. 4.6 (Europe,
// 1740–1800): red Prussia, blue the Habsburg monarchy, dark Russia, paper raised Poland-Lithuania. 4.7 (the web of causes):
// dark the earlier changes, red the Scientific Revolution, blue the Enlightenment, paper its effects. Every loop closes on
// its scene's run (model.js).
// ponytail: the map regions are rules on tile, country and [lon, lat] (model.js), a schematic of control; polities() is
// copied from world/tapestry. Move it to history/maps.js if more European chapters want it.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, TONE, V } from '../engine/parts.js';
import { hexMap, pawn, house, timeline } from '../maps-europe.js';
import { MAPS } from '../geo-europe.js';
import * as M from './model.js';

export const ST = { cover: 0, context: 44, science: 76, salon: 106, society: 134, arts: 164, power: 202, cause: 246 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const homeless = g => { g.traverse(o => { if (o.userData) o.userData.home = null; }); return g; };
const MX = new THREE.Matrix4(), QI = new THREE.Quaternion(), SV = V(), T1 = V(), UP = V(0, 1, 0);
// a rod from a to b (a cylinder along +y, set each frame)
const rodTo = (m, a, b) => { const d = T1.subVectors(b, a), L = d.length(); m.visible = L > 1e-3; if (!m.visible) return; m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); m.scale.set(1, L, 1); };
const ring = (g, r, { pal = 'dark', tone = 'faint', name, y = 0.08, t = 0.012, pos } = {}) => { const m = part(g, new THREE.TorusGeometry(r, t, 6, 96), { pal, tone, name, pos: pos || [0, y, 0], rot: [Math.PI / 2, 0, 0] }); return m; };
const inst = (g, geo, pal, n, name, tone = 'mid') => { const m = new THREE.InstancedMesh(geo, shadeMat(pal), n); m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() }; m.frustumCulled = false; m.count = 0; g.add(m); return m; };

// a map cropped to `crop` [lon0, lon1, lat0, lat1], the crop `w` units wide and centred at x = X, z = 0
function placed(key, X, w, crop) {
  const m = MAPS[key], cosR = Math.cos(m.ref * Math.PI / 180), k = w / ((crop[1] - crop[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2;
  return { at: [X - ((crop[0] + crop[1]) / 2 - lonC) * cosR * k, 0, ((crop[2] + crop[3]) / 2 - latC) * k], width: k * (m.lon[1] - m.lon[0]) * cosR, crop, graticule: 10 };
}

// who rules each tile, year by year: the rules (model.js) turned into each tile's run of coloured segments
// [from, to, layer], computed once. A tile's colour sinks just before it changes hands and the new one rises just after
// (over W years), so a conquest reads as a front running across the map. palOf(rule) → a palette name or null.
const W = 3;
function polities(map, rules, palOf, groups) {
  const PALS = Object.keys(groups);
  const segs = map.tiles.map(t => {
    const own = [];
    for (const e of rules) if (M.pass(e.where, t) && e.where(t)) own.push({ s: e.seed ? e.d0 + (e.d1 - e.d0) * Math.min(M.dist(t, ...e.seed) / e.far, 1) : e.a ?? -Infinity, b: e.b ?? Infinity, p: palOf(e) });
    if (!own.length) return [];
    const at = y => { for (const o of own) if (o.s <= y && y < o.b) return o.p; return null; };
    const ts = [...new Set(own.flatMap(o => [o.s, o.b]).filter(Number.isFinite))].sort((a, b) => a - b), out = [];
    let from = -Infinity, prev = at(-1e9);
    for (const x of ts) { const p = at(x); if (p !== prev) { if (prev) out.push([from, x, PALS.indexOf(prev)]); from = x; prev = p; } }
    if (prev) out.push([from, Infinity, PALS.indexOf(prev)]);
    return out;
  });
  const layers = PALS.map((p, j) => map.layer(groups[p].g, { pal: p, name: groups[p].name, where: t => segs[t.i].some(s => s[2] === j) }));
  const cp = new Int8Array(map.tiles.length), cu = new Float32Array(map.tiles.length);
  return {
    set(y) {
      for (let i = 0; i < segs.length; i++) {
        cp[i] = -1;
        for (const s of segs[i]) if (s[0] <= y && y < s[1]) { cp[i] = s[2]; cu[i] = (s[0] > -Infinity ? smooth(s[0], s[0] + W, y) : 1) * (s[1] < Infinity ? 1 - smooth(s[1] - W, s[1], y) : 1); break; }
      }
      layers.forEach((L, j) => L.set(t => cp[t.i] === j ? cu[t.i] : 0));
    },
  };
}
const riseU = (p, y) => (p.y ? smooth(p.y - 0.5, p.y + 2, y) : 1);

// ---------- small dioramas, standing on y = 0 ----------
function baroque(g, pal) {          // a Baroque church: a tall centre bay, scrolled wings, a broken pediment, a dome behind
  const nm = "Fachada", S = { pal, tone: 'mid' };
  part(g, box(2.0, 0.12, 1.4, 0.02), { pal: 'base', tone: 'mid', name: "Pasos", pos: [0, 0.06, 0] });
  part(g, box(0.9, 1.5, 0.3, 0.02), { ...S, name: nm, pos: [0, 0.87, 0.45], ex: [0, 0, 0.4] });
  for (const s of [-1, 1]) {
    part(g, box(0.5, 0.95, 0.26, 0.02), { ...S, name: "Alas", pos: [s * 0.68, 0.6, 0.38], ex: [s * 0.3, 0, 0.3] });
    part(g, new THREE.CylinderGeometry(0.2, 0.2, 0.2, 20, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(Math.PI / 2), { ...S, name: "Volutas", pos: [s * 0.52, 1.07, 0.4], rot: [0, 0, s * 0.0], ex: [s * 0.3, 0.2, 0.3] });
    part(g, new THREE.CylinderGeometry(0.05, 0.05, 1.2, 14), { pal: 'paper', tone: 'mid', name: "Columnas pareadas", pos: [s * 0.36, 0.72, 0.64], ex: [s * 0.2, 0, 0.6] });
    part(g, box(0.36, 0.08, 0.3, 0.01).rotateZ(s * -0.45), { ...S, name: "Frontón partido", pos: [s * 0.3, 1.72, 0.45], ex: [s * 0.2, 0.3, 0.4] });
  }
  part(g, box(1.6, 1.1, 0.9, 0.02), { pal: 'paper', tone: 'mid', name: "Nave", pos: [0, 0.67, -0.2] });
  part(g, cyl(0.42, 0.42, 28), { pal: 'paper', tone: 'mid', name: "Tambor", pos: [0, 1.43, -0.3], ex: [0, 0.4, 0] });
  part(g, new THREE.SphereGeometry(0.44, 28, 14, 0, TAU, 0, Math.PI / 2), { ...S, name: "Cúpula", pos: [0, 1.64, -0.3], ex: [0, 0.6, 0] });
  part(g, cyl(0.07, 0.24, 12), { pal: 'paper', tone: 'mid', name: "Linterna", pos: [0, 2.18, -0.3], ex: [0, 0.8, 0] });
}
function pantheon(g, pal) {         // the Panthéon, Paris: a temple portico of columns, a Greek-cross block, a colonnaded drum and dome
  const S = { pal, tone: 'mid' };
  part(g, box(2.1, 0.08, 2.2, 0.02), { pal: 'base', tone: 'mid', name: "Estilóbato (escalones)", pos: [0, 0.04, 0] });
  part(g, box(1.5, 1.0, 1.3, 0.02), { pal: 'paper', tone: 'mid', name: "Bloque de planta de cruz griega", pos: [0, 0.58, -0.3] });
  for (let k = 0; k < 6; k++) part(g, cyl(0.055, 0.95, 14), { ...S, name: "Columnas del pórtico", pos: [-0.6 + 0.24 * k, 0.555, 0.7], ex: [0, 0, 0.5] });
  part(g, box(1.5, 0.1, 0.6, 0.01), { pal: 'paper', tone: 'mid', name: "Entablamento", pos: [0, 1.08, 0.55], ex: [0, 0.2, 0.5] });
  const tri = new THREE.Shape([new THREE.Vector2(-0.78, 0), new THREE.Vector2(0.78, 0), new THREE.Vector2(0, 0.32)]);
  part(g, new THREE.ExtrudeGeometry(tri, { depth: 0.6, bevelEnabled: false }).translate(0, 0, -0.3), { ...S, name: "Frontón", pos: [0, 1.13, 0.55], ex: [0, 0.4, 0.5] });
  part(g, cyl(0.5, 0.42, 32), { pal: 'paper', tone: 'mid', name: "Tambor", pos: [0, 1.29, -0.3], ex: [0, 0.4, 0] });
  for (let k = 0; k < 16; k++) { const a = TAU * k / 16; part(g, cyl(0.025, 0.42, 8), { ...S, name: "Columnata alrededor del tambor", pos: [0.58 * Math.cos(a), 1.29, -0.3 + 0.58 * Math.sin(a)], ex: [0, 0.4, 0] }); }
  part(g, box(1.3, 0.05, 1.3, 0.01), { pal: 'paper', tone: 'mid', name: "Cornisa del tambor", pos: [0, 1.52, -0.3], ex: [0, 0.5, 0] });
  part(g, new THREE.SphereGeometry(0.46, 28, 14, 0, TAU, 0, Math.PI / 2), { ...S, name: "Cúpula", pos: [0, 1.55, -0.3], ex: [0, 0.7, 0] });
  part(g, cyl(0.07, 0.22, 12), { pal: 'paper', tone: 'mid', name: "Linterna", pos: [0, 2.1, -0.3], ex: [0, 0.9, 0] });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const yearBoard = (P, get) => ({ ...mark('', P, 'board'), text: () => `${Math.round(get())}` });

  // ---------- the cover: Europe's academies of science, 1648 to 1815 ----------
  {
    const X = ST.cover, map = hexMap(root, 'europe', { name: "Tierra", ...placed('europe', X, 30, [-11, 41, 35.5, 64]) });
    const arr = map.tiles.map(M.arrival);
    const lay = map.layer(asm('academies', root, { title: "Academias de ciencias", sub: "sociedades reales y nacionales, 1652–1785" }), { pal: 'red', name: "Tierras alrededor de una nueva academia", where: t => Number.isFinite(arr[t.i]) });
    const pg = asm('acadpins', root, { title: "Las academias", sub: "dónde se reunía cada una, que crece en su año de fundación" });
    const pins = M.ACADEMIES.map(a => ({ a, g: map.pin(pg, a.lon, a.lat, { pal: 'ink', name: `${a.name}, ${a.city} (${a.y})`, s: 1.3 }) }));
    let year = M.PERIOD.from;
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const SHOW = { 'royal-society': [-1.3, 0], 'academie': [0, 0.55], 'berlin': [0, -0.55], 'petersburg': [0, -0.55], 'stockholm': [0.2, -0.55], 'copenhagen': [-1.2, -0.1],
      'lisbon': [0, 0.55], 'barcelona': [0.4, 0.55], 'cimento': [1.1, 0.25], 'munich': [0.4, 0.55], 'dublin': [-0.9, 0.3], 'trondheim': [0, -0.55], 'edinburgh': [-0.4, -0.55] };
    labels.push(yearBoard(() => P(-7, 61, 0.2), () => year),
      ...pins.filter(({ a }) => SHOW[a.key]).map(({ a }) => mark(a.city, () => riseU(a, year) > 0.6 ? P(a.lon, a.lat, 0.9).add(V(...[SHOW[a.key][0], 0, SHOW[a.key][1]])) : null)));
    ups.push(s => {
      year = M.yearOf(s.c);
      lay.set(t => smooth(arr[t.i], arr[t.i] + 2, year));
      for (const { a, g } of pins) sc(g, riseU(a, year));
      map.flush();
    });
  }

  // ---------- 4.1 the works on one strip, 1440–1800: earlier changes, the Scientific Revolution, the Enlightenment ----------
  {
    const X = ST.context, Y0 = M.STRIP.from, Y1 = M.STRIP.to, WD = 20, ux = WD / (Y1 - Y0);
    const xOf = y => X + (y - (Y0 + Y1) / 2) * ux;
    // four lanes: the earlier changes; astronomy; the body and method; the Enlightenment
    const LZ = [-2.1, -0.7, 0.7, 2.1], laneOf = w => w.k === 'ctx' ? 0 : w.k === 'enl' ? 3 : ["Copérnico", "Kepler", "Galileo", "Newton"].includes(w.short) ? 1 : 2;
    const LN = ["cambios anteriores", 'astronomy', "cuerpo y método", "Ilustración"];
    const groups = { ctx: asm('ctxworks', root, { title: "Los cambios anteriores", sub: "la imprenta, los viajes, la Reforma, Westfalia" }),
      sci: asm('sciworks', root, { title: "La Revolución científica", sub: "De Copérnico (1543) a Newton (1687)" }),
      enl: asm('enlworks', root, { title: "La Ilustración", sub: "De Locke (1689) a Wollstonecraft (1792)" }) };
    const sg = asm('strip', root, { title: "La franja, 1440–1800", sub: "un libro se levanta en el año en que apareció" });
    part(sg, box(WD + 0.8, 0.06, 5.6, 0.02), { pal: 'board', tone: 'faint', name: "La franja", pos: [X, 0.03, 0] });
    for (const z of LZ) part(sg, box(WD, 0.02, 0.04, 0.005), { pal: 'dark', tone: 'faint', name: "Pista", pos: [X, 0.07, z] });
    const tl = timeline(sg, { at: [X, 0, 3.4], from: Y0, to: Y1, width: WD, step: 10, label: 50 });
    const pal = { ctx: 'dark', sci: 'red', enl: 'blue' };
    // which books are named on the strip, above (−1) or below (1) their lane: the others are too close to name (hover them)
    const LBL = { 'Gutenberg Bible': -1, Columbus: 1, Luther: -1, Westphalia: 1, Copernicus: -1, Galileo: 1, Newton: -1, Vesalius: -1, Harvey: 1, Descartes: -1, Locke: -1, Montesquieu: 1, Rousseau: -1 };
    const books = M.WORKS.map(w => { const l = laneOf(w), dz = M.WORKS.filter(v => laneOf(v) === l && v.y === w.y).indexOf(w) * 0.3;
      const g = new THREE.Group(); groups[w.k].add(g); g.position.set(xOf(w.y), 0.06, LZ[l] - 0.13 + dz);
      part(g, box(0.26, 0.42, 0.2, 0.02), { pal: pal[w.k], tone: 'mid', name: `${w.text} (${w.y})`, pos: [0, 0.21, 0], ex: [0, 0.4, 0] });
      homeless(g); return { w, g, l, side: LBL[w.short] }; });
    const cur = part(sg, box(0.05, 0.3, 5.0, 0.01), { pal: 'red', tone: 'hi', name: "El año" }); cur.userData.home = null;
    let yr = Y0;
    labels.push(...tl.tickLabels(),
      ...LN.map((n, i) => mark(n, () => V(X - WD / 2 - 0.3 - 0.06 * n.length, 0.1, LZ[i]), 'axis')),
      ...books.filter(b => b.side).map(({ w, g, side }) => mark(w.short === 'Gutenberg Bible' ? "Gutenberg" : w.short, () => yr > w.y + 1 ? V(g.position.x, 0.5, g.position.z + (side < 0 ? -0.42 : 0.55)) : null, 'tick')),
      { ...mark('', () => V(xOf(yr), 0.5, -3.1), 'board'), text: () => `${Math.round(yr)}` });
    ups.push(s => {
      yr = M.yearOf(s.c, Y0, Y1);
      for (const { w, g } of books) sc(g, smooth(w.y, w.y + 4, yr));
      cur.position.set(xOf(yr), 0.16, 0);
    });
  }

  // ---------- 4.2 Ptolemy's heavens and Copernicus's, side by side; Harvey's circuit of the blood ----------
  {
    const X = ST.science, GX = X - 3.1, HX = X + 3.1, Y = 0.22;
    const pg = asm('ptolemy', root, { title: "Ptolomeo: la Tierra en el centro", sub: "Marte en un epiciclo que recorre un deferente, para explicar sus bucles" });
    const cg = asm('copernicus', root, { title: "Copérnico: el Sol en el centro", sub: "Marte hace un bucle hacia atrás solo cuando la Tierra lo rebasa" });
    for (const [g, x, n] of [[pg, GX, "El modelo geocéntrico"], [cg, HX, "El modelo heliocéntrico"]]) part(g, cyl(2.85, 0.08, 64), { pal: 'board', tone: 'faint', name: n, pos: [x, 0.04, 0] });
    // heliocentric: the Sun, Earth's and Mars's orbits, and the line of sight from Earth through Mars to the fixed stars
    part(cg, new THREE.SphereGeometry(0.26, 24, 16), { pal: 'red', tone: 'mid', name: "El Sol", pos: [HX, Y, 0] });
    ring(cg, M.SKY.rE, { name: "Órbita de la Tierra", pos: [HX, Y, 0] }); ring(cg, M.SKY.rM, { name: "Órbita de Marte", pos: [HX, Y, 0] });
    ring(cg, 2.65, { name: "Las estrellas fijas", pos: [HX, Y, 0], tone: 'lo', t: 0.02 });
    const hE = part(cg, new THREE.SphereGeometry(0.12, 18, 12), { pal: 'blue', tone: 'mid', name: "Tierra" }); hE.userData.home = null;
    const hM = part(cg, new THREE.SphereGeometry(0.1, 18, 12), { pal: 'dark', tone: 'mid', name: "Marte" }); hM.userData.home = null;
    const sight = part(cg, cyl(0.014, 1, 6), { pal: 'ink', tone: 'hi', name: "Línea de visión hacia Marte" }); sight.userData.home = null;
    const star = part(cg, box(0.1, 0.1, 0.1, 0.02), { pal: 'dark', tone: 'hi', name: "Dónde aparece Marte entre las estrellas" }); star.userData.home = null;
    // geocentric: Earth still; the Sun round it; Mars on its epicycle (radius Earth's orbit) round a deferent (Mars's)
    part(pg, new THREE.SphereGeometry(0.2, 22, 14), { pal: 'blue', tone: 'mid', name: "La Tierra, inmóvil", pos: [GX, Y, 0] });
    ring(pg, M.SKY.rE, { name: "El círculo del Sol", pos: [GX, Y, 0] }); ring(pg, M.SKY.rM, { name: "Deferente (el gran círculo de Marte)", pos: [GX, Y, 0] });
    const gS = part(pg, new THREE.SphereGeometry(0.2, 22, 14), { pal: 'red', tone: 'mid', name: "El Sol" }); gS.userData.home = null;
    const gM = part(pg, new THREE.SphereGeometry(0.1, 18, 12), { pal: 'dark', tone: 'mid', name: "Marte" }); gM.userData.home = null;
    const epi = ring(pg, M.SKY.rE, { name: "Epiciclo", tone: 'lo', t: 0.016 }); epi.userData.home = null;
    const arm = part(pg, cyl(0.012, 1, 6), { pal: 'dark', tone: 'lo', name: "Brazo del epiciclo" }); arm.userData.home = null;
    const loop = []; for (let i = 0; i <= 240; i++) { const [x, z] = M.marsFromEarth(M.SKY.t0 + M.SKY.mars * i / 240); loop.push(V(GX + x, Y, -z)); }
    part(pg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(loop, true), 240, 0.018, 6, true), { pal: 'dark', tone: 'lo', name: "La trayectoria de Marte vista desde la Tierra, con su bucle" });
    // Harvey: the blood's figure-eight, body to heart to lungs to heart to body; red from the lungs, blue from the body
    const hg = asm('harvey', root, { title: "Harvey: la circulación de la sangre", sub: `Sobre el movimiento del corazón y de la sangre, ${M.work("Harvey").y}` });
    const HZ = 4.3, A = 2.0, lem = t => { const d = 1 + Math.sin(t) ** 2; return V(X + A * Math.cos(t) / d, 0.25, HZ + A * Math.sin(t) * Math.cos(t) / d); };
    part(hg, box(5.2, 0.06, 1.9, 0.02), { pal: 'board', tone: 'faint', name: "El circuito de Harvey", pos: [X, 0.03, HZ] });
    part(hg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 160 }, (_, i) => lem(TAU * i / 160)), true), 200, 0.05, 8, true), { pal: 'paper', tone: 'lo', name: "Arterias y venas" });
    part(hg, new THREE.SphereGeometry(0.24, 22, 14), { pal: 'red', tone: 'mid', name: "El corazón: una bomba", pos: [X, 0.3, HZ], ex: [0, 0.4, 0] });
    for (const dz of [-0.24, 0.24]) part(hg, new THREE.SphereGeometry(0.3, 18, 12).scale(1.0, 0.6, 0.8), { pal: 'paper', tone: 'mid', name: "Los pulmones", pos: [X - A + 0.05, 0.25, HZ + dz], ex: [-0.3, 0.2, dz] });
    pawn(hg, { pal: 'paper', name: "El cuerpo", s: 2.2 }).position.set(X + A + 0.25, 0.06, HZ);
    const NB = 16, dot = new THREE.SphereGeometry(0.075, 12, 8), redB = inst(hg, dot, 'red', NB, "Sangre de los pulmones"), blueB = inst(hg, dot, 'blue', NB, "Sangre del cuerpo");
    const P3 = (c, x, z) => V(c + x, Y, -z);
    labels.push(mark("Ptolomeo: la Tierra en el centro", () => V(GX, 0.3, -3.2)), mark("Copérnico: el Sol en el centro", () => V(HX, 0.3, -3.2)),
      mark("Sol", () => V(HX, 0.75, 0)), mark("Tierra", () => hE.position.clone().add(V(0, 0.45, 0))), mark("Marte", () => hM.position.clone().add(V(0, 0.4, 0))),
      mark("Tierra", () => V(GX, 0.7, 0)), mark("Sol", () => gS.position.clone().add(V(0, 0.5, 0))), mark("Marte", () => gM.position.clone().add(V(0, 0.4, 0))),
      mark("las estrellas", () => V(HX + 1.9, 0.4, 1.9), 'tick'), mark('epicycle', () => epi.position.clone().add(V(0, 0.35, 0)), 'tick'),
      { ...mark('', () => gM.position.clone().add(V(0, 0.75, 0)), 'tick'), text: () => retro ? "bucle hacia atrás" : '' },
      mark('lungs', () => V(X - A, 0.8, HZ - 0.65)), mark('heart', () => V(X, 0.85, HZ - 0.35)), mark('body', () => V(X + A + 0.25, 0.95, HZ - 0.5)));
    let retro = false;
    ups.push(s => {
      const e = M.earthAt(s.c), m = M.marsAt(s.c), r = M.marsFromEarth(s.c);
      hE.position.copy(P3(HX, e[0], e[1])); hM.position.copy(P3(HX, m[0], m[1]));
      const d = V(r[0], 0, -r[1]).normalize(), far = hE.position.clone();
      // the sight line from Earth, through Mars, out to where it meets the stars' ring (|E + t d| = 2.65)
      const ex = e[0], ez = -e[1], bq = ex * d.x + ez * d.z, t = -bq + Math.sqrt(bq * bq - (ex * ex + ez * ez - 2.65 ** 2));
      far.addScaledVector(d, t); rodTo(sight, hE.position, far); star.position.copy(far);
      gS.position.copy(P3(GX, -e[0], -e[1])); gM.position.copy(P3(GX, r[0], r[1]));
      epi.position.copy(P3(GX, m[0], m[1])); rodTo(arm, epi.position, gM.position);
      retro = M.retrograde(s.c);
      // the blood: NB beads round the figure-eight, three laps a run; red from the lungs to the body, blue back
      redB.count = blueB.count = 0; let nr = 0, nb = 0;
      for (let k = 0; k < NB; k++) {
        const tt = TAU * frac(s.c / M.HEART.lap + k / NB), p = lem(tt);
        T1.set(p.x, 0.25, p.z); MX.compose(T1, QI, SV.set(1, 1, 1));
        if (tt < Math.PI) blueB.setMatrixAt(nb++, MX); else redB.setMatrixAt(nr++, MX);
      }
      redB.count = nr; blueB.count = nb; redB.instanceMatrix.needsUpdate = blueB.instanceMatrix.needsUpdate = true;
    });
  }

  // ---------- 4.3 a Paris salon, and the Encyclopédie filling its shelves, 1751–1772 ----------
  {
    const X = ST.salon, TX = X - 1.6;
    const rg = asm('salon', root, { title: "El salón", sub: "la sala de una anfitriona, donde escritores, nobles y funcionarios conversaban sobre ideas" });
    part(rg, box(5.4, 0.1, 4.6, 0.02), { pal: 'board', tone: 'faint', name: "La sala", pos: [TX, 0.05, 0] });
    part(rg, box(5.4, 1.1, 0.08, 0.02), { pal: 'base', tone: 'lo', name: "La pared", pos: [TX, 0.6, -2.3] });
    part(rg, cyl(0.62, 0.06, 40), { pal: 'paper', tone: 'mid', name: "La tabla", pos: [TX, 0.44, 0] });
    part(rg, cyl(0.07, 0.36, 12), { pal: 'dark', tone: 'mid', name: "La tabla", pos: [TX, 0.26, 0] });
    for (const [x, z, r] of [[-0.2, 0.1, 0.3], [0.18, -0.15, -0.5], [0.05, 0.25, 0.9]]) part(rg, box(0.22, 0.05, 0.16, 0.01), { pal: 'paper', tone: 'mid', name: "Libros y cartas", pos: [TX + x, 0.495, z], rot: [0, r, 0] });
    const hostG = asm('hostess', root, { title: "La salonnière", sub: "la anfitriona: elegía a los invitados y dirigía la conversación" });
    const guestG = asm('guests', root, { title: "Los invitados", sub: "philosophes, nobles, funcionarios, visitantes extranjeros" });
    const N = 1 + M.SALON.guests, R = 1.25;
    const seats = Array.from({ length: N }, (_, k) => { const a = Math.PI / 2 + TAU * k / N; return V(TX + R * Math.cos(a), 0.1, R * Math.sin(a)); });
    const people = seats.map((p, k) => { const g = new THREE.Group(); (k ? guestG : hostG).add(g); pawn(g, { pal: k ? 'blue' : 'red', name: k ? "Un invitado" : "La anfitriona", s: k ? 1.6 : 1.8 }); g.position.copy(p); homeless(g); return g; });
    // the Encyclopédie: seventeen volumes of text on the upper shelf, eleven of plates below, each standing up in its year
    const eg = asm('encyclopedie', root, { title: "La Encyclopédie", sub: `${M.ENCY.textVols} volúmenes de texto y ${M.ENCY.plateVols} de láminas, ${M.ENCY.from}–${M.ENCY.to}` });
    const BX = X + 2.4;
    part(eg, box(2.9, 2.0, 0.5, 0.02), { pal: 'base', tone: 'lo', name: "Librero", pos: [BX, 1.0, -0.55] });
    for (const y of [0.1, 1.0, 1.95]) part(eg, box(3.0, 0.06, 0.62, 0.01), { pal: 'paper', tone: 'mid', name: "Estante", pos: [BX, y, -0.45] });
    const vols = [...M.TEXT_YEARS.map((y, i) => ({ y, i, t: 1 })), ...M.PLATE_YEARS.map((y, i) => ({ y, i, t: 0 }))].map(v => {
      const w = v.t ? 0.14 : 0.2, h = v.t ? 0.72 : 0.78, x = BX - 1.32 + (v.t ? v.i * 0.155 : v.i * 0.235), y0 = v.t ? 1.03 : 0.13;
      const m = part(eg, box(w, h, 0.4, 0.015).translate(0, h / 2, 0), { pal: v.t ? 'red' : 'blue', tone: 'mid', name: v.t ? `Volumen ${v.i + 1} de texto (${v.y})` : `Volumen ${v.i + 1} de láminas (${v.y})`, pos: [x, y0, -0.4] });
      m.userData.home = null; return { ...v, m };
    });
    let year = M.ENCY_RUN.from, who = 0;
    labels.push(mark("la anfitriona", () => people[0].position.clone().add(V(0, 0.95, 0.35))), mark('guests', () => V(TX - 1.6, 1.05, -1.0)),
      { ...mark('', () => people[who].position.clone().add(V(0, 1.15, 0)), 'tick'), text: () => who ? 'speaking' : "la anfitriona habla" },
      mark("Encyclopédie", () => V(BX, 2.35, -0.5)), mark('text', () => V(BX - 1.75, 1.4, -0.4), 'tick'), mark('plates', () => V(BX - 1.75, 0.5, -0.4), 'tick'),
      yearBoard(() => V(BX, 0.3, 0.9), () => year));
    ups.push(s => {
      // one speaker at a time, five seconds each; the others lean toward them
      const v = s.c / M.SALON.turn, k = Math.floor(v) % N, w = frac(v), on = ends(w, 0.18); who = k;
      people.forEach((g, j) => {
        if (j === k) { g.position.y = 0.1 + 0.14 * on; g.rotation.set(0, 0, 0); return; }
        g.position.y = 0.1; const d = V().subVectors(seats[k], seats[j]).normalize(), ax = V(d.z, 0, -d.x);
        g.quaternion.setFromAxisAngle(ax, -0.2 * on);
      });
      year = M.yearOf(s.c, M.ENCY_RUN.from, M.ENCY_RUN.to);
      for (const v of vols) { const u = smooth(v.y - 0.6, v.y + 0.4, year); v.m.scale.set(1, Math.max(u, 1e-3), 1); v.m.visible = u > 1e-3; }
    });
  }

  // ---------- 4.4 the Norfolk rotation, migrants on the road, the town growing; England's people ----------
  {
    const X = ST.society, FZ = -1.5, FW = 1.8, FD = 2.4, FX = [0, 1, 2, 3].map(i => X - 5.1 + i * 2.0);
    const fg = asm('fields', root, { title: "Los cuatro campos", sub: "trigo, nabos, cebada, trébol: ningún año en barbecho" });
    part(fg, box(8.4, 0.1, 3.0, 0.02), { pal: 'board', tone: 'faint', name: "La granja", pos: [X - 2.1, 0.05, FZ] });
    FX.forEach((x, i) => part(fg, box(FW, 0.04, FD, 0.01), { pal: i % 2 ? 'base' : 'paper', tone: 'lo', name: M.FIELDS4[i], pos: [x, 0.12, FZ] }));
    const PER = 20, stalkG = cyl(0.05, 1, 6).translate(0, 0.5, 0), budG = new THREE.SphereGeometry(0.09, 10, 6);
    const stalks = inst(fg, stalkG, 'paper', 4 * PER, "Grano (trigo, cebada)", 'mid'), fodder = inst(fg, budG, 'red', 4 * PER, "Cultivos forrajeros (nabos, trébol)", 'mid');
    const SP = []; FX.forEach((x, i) => { for (let j = 0; j < PER; j++) SP.push([i, x - FW / 2 + 0.2 + (j % 5) * (FW - 0.4) / 4, FZ - FD / 2 + 0.25 + Math.floor(j / 5) * (FD - 0.5) / 3]); });
    const shg = asm('sheep', root, { title: "Ovejas en los nabos", sub: "los cultivos forrajeros alimentaban a más animales, cuyo abono nutría los campos" });
    const flock = [0, 1, 2].map(() => { const g = new THREE.Group(); shg.add(g);
      part(g, box(0.34, 0.16, 0.2, 0.06), { pal: 'paper', tone: 'mid', name: "Ovejas", pos: [0, 0.2, 0] }); part(g, box(0.12, 0.12, 0.11, 0.03), { pal: 'dark', tone: 'mid', name: "Ovejas", pos: [0.22, 0.27, 0] });
      for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) part(g, cyl(0.02, 0.12, 6), { pal: 'dark', tone: 'mid', name: "Ovejas", pos: [a * 0.11, 0.06, b * 0.06] });
      homeless(g); return g; });
    // the road to town, and the people on it
    const road = new THREE.CatmullRomCurve3([V(X - 1.0, 0.13, 0.4), V(X + 0.2, 0.13, 1.3), V(X + 1.6, 0.13, 0.9), V(X + 2.6, 0.13, 0.2)]);
    const mg = asm('migrants', root, { title: "A la ciudad", sub: "se necesitaban menos manos en el campo; la gente iba a la ciudad en busca de trabajo" });
    part(mg, new THREE.TubeGeometry(road, 60, 0.1, 6), { pal: 'base', tone: 'lo', name: "El camino a la ciudad" });
    const walkers = [0, 1, 2, 3].map(() => { const p = pawn(mg, { pal: 'blue', name: "Gente que se muda a la ciudad", s: 1.2 }); homeless(p); return p; });
    // the town: houses fill in as London grows (30 houses at its 1801 size)
    const tg = asm('town', root, { title: "La ciudad en crecimiento", sub: `Londres: ${M.LONDON[0][1].toLocaleString('en-US')} habitantes en ${M.LONDON[0][0]}, ${M.LONDON[2][1].toLocaleString('en-US')} en ${M.LONDON[2][0]}` });
    part(tg, box(3.8, 0.1, 3.6, 0.02), { pal: 'board', tone: 'faint', name: "El pueblo", pos: [X + 4.4, 0.05, -0.5] });
    const houses = Array.from({ length: M.TOWN.houses }, (_, i) => { const r = Math.floor(i / 6), q = i % 6, h = house(tg, { pal: 'paper', roof: 'blue', name: "Casas", w: 0.42, d: 0.36, h: 0.3 + 0.1 * ((i * 7) % 3) });
      const d = Math.hypot(q - 2.5, r - 2), ord = d + 0.01 * i; h.position.set(X + 2.95 + q * 0.58, 0.1, -2.0 + r * 0.66); return { h, ord }; }).sort((a, b) => a.ord - b.ord);
    part(tg, cyl(0.14, 1.2, 14), { pal: 'blue', tone: 'mid', name: "Campanario", pos: [X + 4.4, 0.7, -0.68], ex: [0, 0.4, 0] });
    // England's people: a bar per census-style estimate, standing up in its year
    const pg = asm('population', root, { title: "La población de Inglaterra", sub: "estimaciones de Wrigley y Schofield, en millones" });
    const bars = M.ENGLAND.map(([y, v], i) => { const m = part(pg, box(0.5, 1, 0.5, 0.02).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: `Inglaterra, ${y}: ${v} millones`, pos: [X - 4.2 + i * 1.0, 0.1, 2.6] }); m.userData.home = null; return { y, v, m }; });
    part(pg, box(3.4, 0.1, 1.2, 0.02), { pal: 'board', tone: 'faint', name: "La población de Inglaterra", pos: [X - 3.2, 0.05, 2.6] });
    let year = M.TOWN.from, now = M.farmNow(0);
    labels.push(...M.FIELDS4.map((f, i) => ({ ...mark('', () => V(FX[i], 0.2, FZ + FD / 2 + 0.25), 'board'), text: () => M.CROPS[now.crops[i]].key })),
      mark("la ciudad", () => V(X + 4.4, 1.6, -2.5)), mark("a la ciudad", () => V(X + 0.6, 0.6, 1.55), 'tick'),
      ...bars.map(b => mark(`${b.v}`, () => year >= b.y ? V(b.m.position.x, 0.4 + b.v * 0.25, 2.6) : null, 'tick')), ...bars.map(b => mark(`${b.y}`, () => V(b.m.position.x, 0.12, 3.25), 'tick')),
      mark("Inglaterra, millones", () => V(X - 3.2, 0.2, 3.75), 'axis'),
      yearBoard(() => V(X + 4.4, 0.3, 1.8), () => year));
    ups.push(s => {
      const f = M.farmNow(s.c); now = f;
      const grow = smooth(0.05, 0.45, f.w) * (1 - smooth(0.86, 0.97, f.w));
      let ns = 0, nf = 0;
      for (const [i, x, z] of SP) { const c = M.CROPS[f.crops[i]], h = c.h * grow;
        if (h < 1e-3) continue;
        if (c.fodder) { T1.set(x, 0.14 + 0.06 * h, z); MX.compose(T1, QI, SV.set(h * 2.2, c.key === 'clover' ? h * 1.2 : h * 3, h * 2.2)); fodder.setMatrixAt(nf++, MX); }
        else { T1.set(x, 0.14, z); MX.compose(T1, QI, SV.set(1, 0.6 * h, 1)); stalks.setMatrixAt(ns++, MX); } }
      stalks.count = ns; fodder.count = nf; stalks.instanceMatrix.needsUpdate = fodder.instanceMatrix.needsUpdate = true;
      // the flock grazes the turnip field, and moves on to the next one as the year turns
      const fieldOfCrop = (k, crop) => [0, 1, 2, 3].find(i => M.cropOf(i, k) === crop), a = FX[fieldOfCrop(f.k, 1)], b = FX[fieldOfCrop(f.k + 1, 1)], mv = smooth(0.9, 1, f.w);
      flock.forEach((g, j) => { g.position.set(a + (b - a) * mv - 0.5 + 0.5 * j, 0.12, FZ + 0.6 * Math.sin(TAU * (s.c / 15 + j / 3))); g.rotation.y = mv > 0.01 && mv < 0.99 ? (b > a ? 0 : Math.PI) : Math.PI * (j % 2); });
      walkers.forEach((p, j) => { const u = frac(s.c / M.TOWN.walk + j / walkers.length); p.position.copy(road.getPointAt(u)); sc(p, 1.2 * ends(u, 0.1)); });
      year = M.yearOf(s.c, M.TOWN.from, M.TOWN.to);
      const n = Math.round(M.TOWN.houses * M.lerpData(M.LONDON, year) / M.LONDON[2][1]);
      houses.forEach(({ h }, i) => sc(h, i < n ? 1 : 0));
      for (const b of bars) { const u = smooth(b.y - 1, b.y + 3, year); b.m.scale.set(1, Math.max(b.v * 0.25 * u, 1e-3), 1); b.m.visible = u > 1e-3; }
    });
  }

  // ---------- 4.5 from Baroque to Neoclassical; the press and its readers ----------
  {
    const X = ST.arts;
    const bg = asm('baroque', root, { title: 'Baroque', sub: "drama y movimiento para la Iglesia y la corona, hasta cerca de 1750" });
    const b = new THREE.Group(); bg.add(b); baroque(b, 'blue'); b.position.set(X - 3.6, 0, -0.4);
    const ng = asm('pantheon', root, { title: "Neoclásico: el Panteón", sub: "La iglesia de Sainte-Geneviève de Soufflot (iniciada en 1757), un templo a los grandes ciudadanos desde 1791" });
    const n = new THREE.Group(); ng.add(n); pantheon(n, 'red'); n.position.set(X - 0.3, 0, -0.4);
    // the press: a sheet goes in, the platen comes down, the sheet comes out onto the pile; once every PRESS.pull s
    const prg = asm('press', root, { title: "La imprenta", sub: "periódicos, publicaciones periódicas, folletos y libros para un público lector" });
    const PX = X + 3.3, PZ = -0.4;
    for (const s of [-1, 1]) part(prg, box(0.12, 1.9, 0.14, 0.02), { pal: 'dark', tone: 'mid', name: "Marco", pos: [PX + s * 0.42, 0.95, PZ] });
    part(prg, box(1.0, 0.16, 0.2, 0.02), { pal: 'dark', tone: 'mid', name: "Cabeza", pos: [PX, 1.82, PZ] });
    part(prg, box(1.3, 0.5, 0.7, 0.02), { pal: 'paper', tone: 'mid', name: "Mesa con los tipos", pos: [PX, 0.25, PZ] });
    const screw = part(prg, cyl(0.05, 0.6, 12), { pal: 'ink', tone: 'mid', name: "Tornillo" }); screw.userData.home = null;
    const platen = part(prg, box(0.7, 0.08, 0.5, 0.02), { pal: 'dark', tone: 'mid', name: "Platina" }); platen.userData.home = null;
    const sheet = part(prg, box(0.5, 0.012, 0.38, 0.004), { pal: 'paper', tone: 'hi', name: "Una hoja impresa" }); sheet.userData.home = null;
    for (let k = 0; k < 7; k++) part(prg, box(0.5, 0.012, 0.38, 0.004), { pal: 'paper', tone: 'lo', name: "La pila de hojas impresas", pos: [PX + 1.15, 0.02 + 0.016 * k, PZ + 0.5], rot: [0, 0.06 * ((k * 5) % 3 - 1), 0] });
    // literacy in France: the share who could sign their marriage register, 1686–1690 and 1786–1790
    const lg = asm('literacy', root, { title: "Quiénes sabían firmar su nombre, Francia", sub: "registros de matrimonio, 1686–1690 y 1786–1790 (la encuesta de Maggiolo)" });
    part(lg, box(4.0, 0.08, 1.3, 0.02), { pal: 'board', tone: 'faint', name: "La alfabetización en Francia", pos: [X - 0.3, 0.04, 2.6] });
    const L = M.LITERACY, LB = [['men', 0, L.men[0]], ['men', 1, L.men[1]], ['women', 0, L.women[0]], ['women', 1, L.women[1]]];
    LB.forEach(([who, p, v], i) => part(lg, box(0.42, v * 0.025, 0.42, 0.02), { pal: p ? 'dark' : 'base', tone: 'mid', name: `${who}, ${L.periods[p]}: ${v}%`, pos: [X - 1.8 + i * 0.85 + (i > 1 ? 0.3 : 0), 0.08 + v * 0.0125, 2.6], ex: [0, 0.3, 0] }));
    labels.push(mark('Baroque', () => V(X - 3.6, 2.7, -0.4)), mark('Neoclassical', () => V(X - 0.3, 2.6, -0.4)), mark("la prensa", () => V(PX, 2.3, PZ)),
      ...LB.map(([who, p, v], i) => mark(`${v}%`, () => V(X - 1.8 + i * 0.85 + (i > 1 ? 0.3 : 0), 0.3 + v * 0.025, 2.6), 'tick')),
      mark('men', () => V(X - 1.37, 0.2, 3.5), 'axis'), mark('women', () => V(X + 0.6, 0.2, 3.5), 'axis'));
    ups.push(s => {
      const u = frac(s.c / M.PRESS.pull), down = smooth(0.25, 0.4, u) * (1 - smooth(0.5, 0.65, u)), py = 1.25 - 0.7 * down;
      platen.position.set(PX, py, PZ); screw.position.set(PX, (py + 1.74) / 2, PZ); screw.scale.set(1, (1.74 - py) / 0.6, 1); screw.rotation.y = TAU * down;
      // the sheet: slides in over [0, .2], printed under the platen, out to the pile over [.7, .95]
      const inn = smooth(0.02, 0.2, u), out = smooth(0.7, 0.95, u);
      sheet.position.set(PX - 1.0 + 1.0 * inn + 1.15 * out, 0.51 + (0.14 - 0.51) * smooth(0.85, 0.95, u), PZ + 0.5 * out);
      sheet.visible = u < 0.97;
    });
  }

  // ---------- 4.6 Europe, 1740–1800: Prussia, the Habsburgs and Russia grow; Poland-Lithuania is partitioned away ----------
  {
    const X = ST.power, map = hexMap(root, 'europe', { name: "Tierra", ...placed('europe', X, 26, [4, 42, 43, 61.5]) });
    const pol = polities(map, M.POWERS, e => ({ prussia: 'red', habsburg: 'blue', russia: 'dark', poland: 'paper' })[e.pow], {
      red: { g: asm('prussia', root, { title: 'Prussia', sub: "Federico II, 1740–1786: Silesia, luego las tierras polacas" }), name: 'Prussia' },
      blue: { g: asm('habsburg', root, { title: "La monarquía de los Habsburgo", sub: "María Teresa (1740–1780) y José II (1780–1790)" }), name: "La monarquía de los Habsburgo" },
      dark: { g: asm('russia', root, { title: 'Russia', sub: "Catalina II, 1762–1796" }), name: 'Russia' },
      paper: { g: asm('poland', root, { title: "Polonia-Lituania", sub: `repartida en ${M.PART.join(', ')}` }), name: "Polonia-Lituania" } });
    const cg = asm('capitals', root, { title: "Capitales", sub: "Berlín, Viena, San Petersburgo, Varsovia, Moscú" });
    const caps = M.POWER_PLACES.map(p => ({ p, g: map.pin(cg, p.lon, p.lat, { pal: p.pal, name: p.name, s: 1.3 }) }));
    let year = M.POWER.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const win = (html, lo, la, a, b = Infinity) => mark(html, () => year >= a && year < b ? P(lo, la) : null);
    const OFF = { berlin: [0, -0.55], vienna: [0, 0.55], petersburg: [0, -0.55], warsaw: [0, -0.55], moscow: [0, -0.55] };
    labels.push(yearBoard(() => P(7, 59, 0.2), () => year),
      win('Prussia', 21.2, 54.35, -Infinity), win('Habsburg monarchy', 17.5, 47.3, -Infinity), win('Russia', 36, 58.2, -Infinity), win('Poland-Lithuania', 25.5, 53.1, -Infinity, 1795),
      win("Silesia", 16.4, 50.9, 1742), win("Galitzia", 23.8, 49.6, 1773), win("Crimea", 34.2, 45.1, 1784), win("Imperio otomano", 27.5, 43.6, -Infinity),
      ...caps.map(({ p }) => mark(p.name, () => P(p.lon, p.lat, 0.85).add(V(OFF[p.key][0], 0, OFF[p.key][1])))));
    ups.push(s => {
      year = M.yearOf(s.c, M.POWER.from, M.POWER.to);
      pol.set(year);
      map.flush();
    });
  }

  // ---------- 4.7 the web of causes: earlier changes → the Scientific Revolution → the Enlightenment → its effects ----------
  {
    const X = ST.cause, CX = [-6.3, -2.1, 2.1, 6.3].map(d => X + d), ZR = r => (r - 1.5) * 1.6;
    const groups = [asm('causes', root, { title: "Los cambios anteriores", sub: "humanismo, imprenta, viajes, Reforma" }),
      asm('scirev', root, { title: "La Revolución científica", sub: "un método y un universo de leyes naturales" }),
      asm('enlight', root, { title: "La Ilustración", sub: "la razón vuelta hacia la sociedad, la religión y el Estado" }),
      asm('effects', root, { title: "Sus efectos", sub: "reforma desde arriba, tolerancia, libre comercio, revolución" })];
    const PAL = ['dark', 'red', 'blue', 'paper'];
    part(groups[0], box(17.4, 0.06, 7.2, 0.02), { pal: 'board', tone: 'faint', name: "La red de causas", pos: [X, 0.03, 0] });
    const nodes = Object.fromEntries(M.NODES.map(n => { const m = part(groups[n.col], box(3.0, 0.16, 0.9, 0.04), { pal: PAL[n.col], tone: 'mid', name: n.name, pos: [CX[n.col], 0.14, ZR(n.row)] }); m.userData.home = null; return [n.key, { n, m, at: V(CX[n.col], 0.14, ZR(n.row)) }]; }));
    const edges = M.EDGES.map(([a, b]) => { const A = nodes[a], B = nodes[b], p0 = A.at.clone().add(V(1.5, 0.12, 0)), p1 = B.at.clone().add(V(-1.5, 0.12, 0));
      const c = new THREE.CubicBezierCurve3(p0, p0.clone().add(V(0.6, 0.15, 0)), p1.clone().add(V(-0.6, 0.15, 0)), p1);
      part(groups[A.n.col], new THREE.TubeGeometry(c, 40, 0.03, 6), { pal: 'dark', tone: 'lo', name: `${A.n.name} → ${B.n.name}` });
      const bead = part(groups[A.n.col], new THREE.SphereGeometry(0.11, 14, 10), { pal: PAL[A.n.col] === 'paper' ? 'dark' : PAL[A.n.col], tone: 'hi', name: "Una causa en acción" }); bead.userData.home = null;
      return { A, B, c, bead }; });
    const HEAD = ["cambios anteriores", "Revolución científica", "Ilustración", 'effects'];
    labels.push(...HEAD.map((h, i) => mark(h, () => V(CX[i], 0.3, -3.25), 'axis')), ...M.NODES.map(n => mark(n.short || n.key, () => nodes[n.key].at.clone().add(V(0, 0.35, 0)), 'tick')));
    ups.push(s => {
      const { k, w } = M.causeNow(s.c), u = smooth(0.1, 0.75, w), f = ends(w, 0.1);
      for (const e of edges) { const on = e.A.n.col === k; e.bead.visible = on && f > 0.02; if (e.bead.visible) { e.bead.position.copy(e.c.getPointAt(u)); e.bead.scale.setScalar(f); } }
      // a node lifts as the pulses reach it, and settles before the next stage
      for (const { n, m, at } of Object.values(nodes)) { const hit = n.col === k + 1 ? smooth(0.7, 0.8, w) * (1 - smooth(0.9, 1, w)) : 0; m.position.set(at.x, at.y + 0.18 * hit, at.z); }
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
