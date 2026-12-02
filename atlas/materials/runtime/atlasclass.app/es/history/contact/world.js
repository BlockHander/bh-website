// The figure for Contact and conquest: one scene per idea along +x, the camera flying between them page by page.
// Colour code. On the Atlantic map (cover, 1.3): red is Spain (its rule spreading, Columbus's voyage), blue Portugal,
// dark the late-comers (England, France). On North America (1.2): red is maize farming spreading north, blue the
// peoples who hunted, fished and gathered. 1.4: red what crossed to the Americas (and the population it killed),
// blue what crossed to Europe, Africa and Asia. 1.5: red the coerced (Native labor, enslaved Africans), blue the
// Spanish-born elite. 1.6: red the Europeans' ways, blue the Native Americans'. 1.7: red Spain, blue Portugal, dark
// England and France, ink Europe at large. Every loop closes on its scene's run (model.js).
// ponytail: the small dioramas (pyramid, pueblo, mound, longhouse, tipi, plank house, animals, crops) are built here;
// move them to history/maps.js if other chapters want them.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, putAt, rod, setRod, bars } from '../kit.js';
import { hexMap, ship, pawn, crowd, house, timeline } from '../maps.js';
import * as M from './model.js';

export const ST = { atl: 0, na: 50, ex: 100, labor: 140, views: 182, time: 222 };
const TAU = 2 * Math.PI;
const { frac, smooth, clamp01 } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const T1 = V(), T2 = V();
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
// a part's own see-through material, so a route or line can fade with the page (look) rather than switch
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = m.visible && a > 0.01; }; return m; };
// point a solid that faces +x along the direction a → b on the map plane
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };

// ---------- small dioramas ----------
function stepped(g, steps, { pal = 'paper', name, at = [0, 0, 0] }) {   // [w, d, h] per level, bottom first
  let y = at[1];
  steps.forEach(([w, d, h], i) => { part(g, box(w, h, d, 0.01), { pal, tone: 'mid', name, pos: [at[0], y + h / 2, at[2]], ex: [0, 0.12 * i, 0] }); y += h; });
  return y;
}
const tri = (w, h, d) => { const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };
function templo(g, pal) {         // the Templo Mayor: a stepped pyramid with twin shrines on top
  const y = stepped(g, [[0.9, 0.9, 0.1], [0.74, 0.74, 0.1], [0.58, 0.58, 0.1], [0.44, 0.44, 0.1]], { pal: 'paper', name: "Templo Mayor" });
  part(g, box(0.12, 0.16, 0.6, 0.01), { pal: 'base', tone: 'mid', name: "Escalinata", pos: [0, 0.2, 0.36], rot: [0.75, 0, 0] });
  for (const x of [-0.11, 0.11]) part(g, box(0.16, 0.14, 0.2, 0.01), { pal, tone: 'mid', name: "Santuarios gemelos", pos: [x, y + 0.07, 0], ex: [x, 0.3, 0] });
}
function pueblo(g, pal) {         // terraced rooms round a plaza, a ladder, and a round kiva
  [[-0.3, 0, 3], [0, -0.28, 3], [0.3, 0, 2], [-0.3, 0.28, 1]].forEach(([x, z, n]) => { for (let k = 0; k < n; k++) part(g, box(0.28 - 0.04 * k, 0.12, 0.26 - 0.04 * k, 0.005), { pal: 'paper', tone: 'mid', name: "Habitaciones (adobe y piedra)", pos: [x, 0.06 + 0.12 * k, z - 0.02 * k], ex: [0, 0.1 * k, 0] }); });
  part(g, cyl(0.12, 0.05, 24), { pal, tone: 'mid', name: "Kiva", pos: [0.12, 0.025, 0.18], ex: [0.2, 0.2, 0.2] });
  for (const dx of [-0.03, 0.03]) part(g, cyl(0.008, 0.36, 6), { pal: 'dark', tone: 'mid', name: "Escalera", pos: [-0.18 + dx, 0.2, -0.12], rot: [0.25, 0, 0] });
}
function mound(g, pal) {          // Monks Mound: terraces of earth, a building on top; smaller mounds by it
  const y = stepped(g, [[1.0, 0.8, 0.14], [0.72, 0.6, 0.12], [0.4, 0.36, 0.1]], { pal: 'base', name: "Monks Mound" });
  const h = house(g, { pal, roof: pal, name: "Templo", w: 0.22, d: 0.18, h: 0.12 }); h.position.set(0.02, y, -0.02);
  for (const [x, z, r] of [[-0.75, 0.45, 0.16], [0.7, 0.5, 0.13], [0.0, 0.72, 0.12]]) part(g, new THREE.ConeGeometry(r, r * 0.8, 20), { pal: 'base', tone: 'mid', name: "Montículo", pos: [x, r * 0.4, z] });
}
function longhouse(g, pal) {      // bark longhouses inside a palisade
  const geo = new THREE.CylinderGeometry(0.15, 0.15, 0.85, 20, 1, false, 0, Math.PI); geo.rotateZ(Math.PI / 2); geo.rotateX(-Math.PI / 2);
  for (const z of [-0.18, 0.18]) part(g, geo, { pal, tone: 'mid', name: "Casa larga", pos: [0, 0, z], ex: [0, 0.2, z] });
  for (let k = 0; k < 26; k++) { const a = TAU * k / 26; part(g, cyl(0.014, 0.2, 6), { pal: 'dark', tone: 'lo', name: "Empalizada", pos: [0.62 * Math.cos(a), 0.1, 0.45 * Math.sin(a)] }); }
}
function quad(g, { pal = 'paper', name, L = 0.4, H = 0.16, leg = 0.16, horns = false, hump = false, neck = true }) {   // a toy animal
  const b = new THREE.Group(); g.add(b);
  part(b, box(L, H, H * 0.8, 0.04), { pal, tone: 'mid', name, pos: [0, leg + H / 2, 0] });
  for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) part(b, cyl(0.022, leg, 6), { pal, tone: 'mid', name, pos: [x * (L / 2 - 0.05), leg / 2, z * H * 0.28] });
  if (neck) part(b, box(0.08, 0.2, 0.08, 0.02), { pal, tone: 'mid', name, pos: [L / 2 - 0.02, leg + H + 0.04, 0], rot: [0, 0, -0.5] });
  part(b, box(0.13, 0.08, 0.08, 0.02), { pal, tone: 'mid', name, pos: [L / 2 + (neck ? 0.08 : 0.05), leg + H * (neck ? 1.35 : 0.65), 0] });
  if (horns) for (const z of [-0.05, 0.05]) part(b, cyl(0.01, 0.1, 6), { pal: 'dark', tone: 'mid', name, pos: [L / 2 + 0.06, leg + H * 1.4, z], rot: [z * 12, 0, 0] });
  if (hump) part(b, new THREE.SphereGeometry(H * 0.75, 16, 10), { pal, tone: 'mid', name, pos: [L / 6, leg + H * 0.9, 0] });
  return b;
}
function tipi(g, pal, x, z) { part(g, new THREE.ConeGeometry(0.15, 0.36, 18), { pal, tone: 'mid', name: "Tipi (piel de búfalo)", pos: [x, 0.18, z] }); }
function plankhouse(g, pal) {     // a cedar plank house and a carved pole
  const h = house(g, { pal: 'paper', roof: 'base', name: "Casa de tablones de cedro", w: 0.7, d: 0.46, h: 0.2 }); h.position.set(0, 0, 0);
  part(g, cyl(0.035, 0.6, 12), { pal, tone: 'mid', name: "Poste tallado", pos: [0.48, 0.3, 0.18], ex: [0.2, 0.2, 0] });
  for (let k = 0; k < 3; k++) part(g, cyl(0.05, 0.05, 12), { pal, tone: 'mid', name: "Poste tallado", pos: [0.48, 0.2 + 0.16 * k, 0.18], ex: [0.2, 0.2, 0] });
  const canoe = new THREE.SphereGeometry(1, 20, 8, 0, TAU, Math.PI / 2, Math.PI / 2); canoe.scale(0.3, 0.06, 0.06);
  part(g, canoe, { pal: 'base', tone: 'mid', name: 'Dugout canoe', pos: [-0.1, 0.06, 0.45] });
}
// the crops and the germ, about 0.4 across
function ear(g, pal, name) { const m = part(g, new THREE.CapsuleGeometry(0.07, 0.22, 6, 14), { pal, tone: 'mid', name, pos: [0, 0.2, 0], rot: [0, 0, 0.35] }); for (const s of [-1, 1]) part(g, box(0.03, 0.26, 0.09, 0.01), { pal: 'paper', tone: 'mid', name, pos: [s * 0.06, 0.16, 0], rot: [0, 0, 0.35 - s * 0.35] }); return m; }
function crop(key, g, pal, name) {
  const P = (geo, pos, rot) => part(g, geo, { pal, tone: 'mid', name, pos, rot });
  if (key === 'maize' || key === 'corn') return ear(g, pal, name);
  if (key === 'potato') { for (const [x, y, z, r] of [[0, 0.09, 0, 0.1], [0.14, 0.07, 0.06, 0.08], [-0.1, 0.07, 0.08, 0.07]]) { const m = P(new THREE.SphereGeometry(r, 14, 10), [x, y, z]); m.scale.set(1.3, 0.85, 1); } return; }
  if (key === 'tomato') { for (const [x, z] of [[-0.08, 0], [0.09, 0.04]]) { P(new THREE.SphereGeometry(0.09, 18, 12), [x, 0.09, z]).scale.y = 0.8; } return; }
  if (key === 'cacao') { const m = P(new THREE.SphereGeometry(0.08, 16, 12), [0, 0.12, 0], [0, 0, 1.2]); m.scale.set(1, 2.1, 1); return; }
  if (key === 'tobacco' || key === 'leaf') { P(cyl(0.012, 0.36, 6), [0, 0.18, 0]); for (let k = 0; k < 3; k++) { const m = P(new THREE.SphereGeometry(0.1, 14, 8), [0.06 * (k % 2 ? 1 : -1), 0.12 + 0.09 * k, 0], [0, 0, (k % 2 ? -1 : 1) * 0.9]); m.scale.set(0.45, 1.2, 0.12); } return; }
  if (key === 'wheat') { for (let k = 0; k < 7; k++) { const a = TAU * k / 7, r = k ? 0.035 : 0; P(cyl(0.008, 0.32, 5), [r * Math.cos(a), 0.16, r * Math.sin(a)], [r * 4 * Math.sin(a), 0, -r * 4 * Math.cos(a)]); P(new THREE.CapsuleGeometry(0.018, 0.06, 4, 8), [r * 2.2 * Math.cos(a), 0.36, r * 2.2 * Math.sin(a)]); } return; }
  if (key === 'cane') { for (const x of [-0.07, 0, 0.07]) for (let k = 0; k < 4; k++) P(cyl(0.022, 0.09, 10, 0.026), [x, 0.05 + 0.095 * k, 0]); return; }
  if (key === 'pox') { P(new THREE.SphereGeometry(0.12, 20, 14), [0, 0.15, 0]); for (let k = 0; k < 14; k++) { const t = Math.acos(1 - 2 * (k + 0.5) / 14), a = k * 2.4; P(new THREE.SphereGeometry(0.03, 8, 6), [0.13 * Math.sin(t) * Math.cos(a), 0.15 + 0.13 * Math.cos(t), 0.13 * Math.sin(t) * Math.sin(a)]); } return; }
  if (key === 'kettle') { P(new THREE.SphereGeometry(0.11, 18, 10, 0, TAU, Math.PI / 2.6, Math.PI / 1.6), [0, 0.14, 0]); P(new THREE.TorusGeometry(0.09, 0.008, 6, 20, Math.PI), [0, 0.2, 0]); return; }
  if (key === 'gun') { P(cyl(0.012, 0.42, 8), [0, 0.1, 0], [0, 0, Math.PI / 2]); P(box(0.14, 0.05, 0.04, 0.01), [-0.22, 0.08, 0], [0, 0, -0.2]); return; }
}
const animal = (key, g, pal, name) => key === 'horse' ? quad(g, { pal, name, L: 0.38, H: 0.13, leg: 0.17 }) : key === 'cattle' ? quad(g, { pal, name, L: 0.4, H: 0.17, leg: 0.11, horns: true })
  : quad(g, { pal, name, L: 0.32, H: 0.14, leg: 0.07, neck: false });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the Atlantic world: the cover (who rules where, by year) and 1.3 (the voyages) ----------
  {
    const X = ST.atl, map = hexMap(root, 'atlantic', { at: [X, 0, 0], width: 30, name: "Tierra" });
    // each tile's date of Spanish, Portuguese (or English) rule: the first region that holds it, spread from its seed
    const date = new Float32Array(map.tiles.length).fill(Infinity), pow = new Array(map.tiles.length).fill(null);
    for (const r of M.RULE) {
      const mine = map.tiles.filter(t => pow[t.i] === null && (r.near ? map.deg(t, ...r.seed) < r.near : r.where(t)));
      const far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...r.seed)));
      for (const t of mine) { pow[t.i] = r.pow; date[t.i] = r.d0 + (r.d1 - r.d0) * map.deg(t, ...r.seed) / far; }
    }
    const es = map.layer(asm('spain', root, { title: "España y su imperio", sub: "conquista y asentamiento, 1492–1607" }), { pal: 'red', name: "Dominio español", where: t => pow[t.i] === 'es' });
    const pt = map.layer(asm('portugal', root, { title: "Portugal y su imperio", sub: "fuertes africanos y Brasil" }), { pal: 'blue', name: "Dominio portugués", where: t => pow[t.i] === 'pt' });
    const rv = map.layer(asm('rivals', root, { title: "Inglaterra, Francia, los Países Bajos", sub: "rivales que llegaron tarde" }), { pal: 'dark', name: "Potencias rivales", where: t => pow[t.i] === 'en' || (M.RIVALS.includes(t.country) && t.lat > 40) });
    const tg = asm('tordesillas', root, { title: "La línea de Tordesillas, 1494", sub: "370 leguas al oeste de las islas de Cabo Verde" });
    const line = rod(tg, { r: 0.03, pal: 'ink', name: "Línea de Tordesillas" });
    const fg = asm('fleet', root, { title: "Las flotas", sub: "personas, mercancías y plata a través del océano" });
    const fleets = ['es', 'pt'].map(k => {
      const r = fader(map.route(fg, M.FLEETS[k], { pal: 'dark', tone: 'lo', r: 0.02, lift: 0.04, name: k === 'es' ? "Ruta de la flota española" : "Ruta portuguesa" }), 'dark');
      const s = ship(fg, { s: 0.8, sail: k === 'es' ? 'red' : 'blue', name: k === 'es' ? "Galeón español" : "Barco portugués" });
      return { r, s, k };
    });
    // 1.3: the voyages, each its own assembly, a ship riding its tip
    const voy = M.VOY.map(v => {
      const g = asm(v.key, root, { title: `${v.who}, ${v.years}`, sub: `para ${v.pow}: ${v.what}` });
      const r = fader(map.growRoute(g, v.pts, { pal: v.pal, r: 0.055, lift: 0.08, name: `Ruta de ${v.who}` }), v.pal);
      const s = ship(g, { s: 0.75, sail: v.pal, name: `Barco de ${v.who}` });
      return { v, r, s };
    });
    // the places: a pin each, rising as the year reaches it (Roanoke sinks again when it is found deserted)
    const pg = asm('places', root, { title: "Ciudades, fuertes y capitales", sub: "cada una surge en el año en que se fundó o se tomó" });
    const ppal = { es: 'red', pt: 'blue', en: 'dark' };
    const places = M.PLACES.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: ppal[p.pow], name: `${p.name}, ${p.y}`, s: 1.1 }) }));
    // labels off the tiles where they can be: out to sea, west of the Andes and Mexico, east of Brazil
    const placeU = (p, y) => smooth(p.y - 0.5, p.y + 2, y) * (p.end ? 1 - smooth(p.end, p.end + 2, y) : 1);
    const LBL_OFF = { gama: [-1.4, 0], cartier: [-1.3, 0.45] };
    let year = M.PERIOD.from, look = 0, vc = 0;
    const P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const when = (cond, p) => () => cond() ? p : null;
    labels.push(
      mark('Spain', when(() => look < 0.5, P(-6, 45.2, 0.4))), mark('Portugal', when(() => look < 0.5, P(-21, 38, 0.4))),
      mark('Brazil', when(() => look < 0.5 && year >= 1500, P(-46, -6, 0.5))),
      mark("línea de Tordesillas", when(() => look < 0.5 && year >= M.TORDESILLAS.y, P(M.TORDESILLAS.lon, 52, 0.3))),
      { ...mark('', when(() => look < 0.5, P(-33, 50, 0.3)), 'board'), text: () => `${Math.round(year)}` },
      // a place's label from the year it rises; Roanoke's gives way to Jamestown's, a step to the north
      ...places.map(({ p }) => { const [dx, dz] = p.off || [0, -0.3]; return mark(`${p.name} ${p.y}`, () => look < 0.5 && placeU(p, year) > 0.6 && !(p.name === 'Roanoke' && year >= 1607) ? P(p.lon, p.lat, 0.75).add(V(dx, 0, dz)) : null); }),
      // a voyage's name rides its ship ... (LBL_OFF: where it settles at the end, off the crowded landfalls), and stays at the landfall until the wipe
      ...voy.map(({ v, r }, i) => mark(`${v.who.split(' ').pop()} ${v.y}`, () => { const u = M.voyU(vc, i), [dx, dz] = LBL_OFF[v.key] || [0, 0], k = smooth(0.82, 1, u); return look > 0.5 && u > 0.02 && M.voyWipe(vc) < 0.05 ? r.at(v.key === 'gama' ? Math.min(u, 0.86) : u).clone().add(V(dx * k, 0.5, dz * k)) : null; })));
    ups.push((s, lk) => {
      look = lk.voy || 0; vc = s.c; year = M.coverYear(s.c);
      const show = 1 - look, ramp = t => smooth(date[t.i], date[t.i] + 3, year);   // a short window, so the front flows across tiles
      es.set(t => show * ramp(t)); pt.set(t => show * ramp(t)); rv.set(t => show * (pow[t.i] === 'en' ? ramp(t) : 0.5));
      const L = smooth(M.TORDESILLAS.y, M.TORDESILLAS.y + 2, year) * show;
      line.visible = L > 0.01; if (line.visible) setRod(line, P(M.TORDESILLAS.lon, -5 - 33 * L, 0.03), P(M.TORDESILLAS.lon, -5 + 67 * L, 0.03));
      fleets.forEach(({ r, s: sh, k }, j) => {
        r.visible = true; r.fade(show);
        const u = frac(s.c / M.ATL.fleet + j * 0.37), on = smooth(1495, 1500, year) * show;
        sc(sh, on * 1); if (!sh.visible) return;
        sh.position.copy(r.at(u)); face(sh, r.at(u), r.at(Math.min(u + 0.01, 1)));
        sh.rotation.z = 0.05 * Math.sin(TAU * s.c / (M.ATL.fleet / 5) + j);   // a slow roll on the swell, five a crossing
      });
      for (const { p, g } of places) sc(g, show * placeU(p, year));
      const wipe = M.voyWipe(s.c);
      voy.forEach(({ r, s: sh }, i) => {
        const u = M.voyU(s.c, i);
        if (look < 0.01) { r.visible = false; sc(sh, 0); return; }
        r.set(u, Math.min(wipe, u)); r.fade(look);
        sc(sh, look * smooth(0, 0.02, u) * (1 - wipe)); if (!sh.visible) return;
        const p = r.at(u); sh.position.copy(p).y -= 0.05; face(sh, r.at(Math.max(u - 0.02, 0)), r.at(Math.max(u, 0.02)));
      });
      map.flush();
    });
  }

  // ---------- 1.2 North America before contact: maize spreading north; six societies as dioramas ----------
  {
    const X = ST.na, map = hexMap(root, 'na', { at: [X, 0, 0], width: 24, name: "Tierra" });
    const date = new Float32Array(map.tiles.length).fill(Infinity);
    for (const r of M.MAIZE) {
      const mine = map.tiles.filter(t => date[t.i] === Infinity && r.where(t)), far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...r.seed)));
      for (const t of mine) date[t.i] = r.d0 + (r.d1 - r.d0) * map.deg(t, ...r.seed) / far;
    }
    const mz = map.layer(asm('maize', root, { title: "Cultivo del maíz", sub: "desde Mesoamérica hacia el norte, durante miles de años" }), { pal: 'red', name: "Pueblos agricultores de maíz", where: t => date[t.i] < Infinity });
    const fo = map.layer(asm('foragers', root, { title: "Cazadores, pescadores y recolectores", sub: "móviles en las Llanuras y la Gran Cuenca; sedentarios en la costa del Pacífico" }), { pal: 'blue', name: "Pueblos cazadores y recolectores", where: t => ['USA', 'Canada', 'Mexico', "Guatemala", "Belice", "Honduras", "El Salvador", "Nicaragua"].includes(t.country) });
    const S = M.SOC, dio = [];
    const add = (key, title, sub, build, pal, s, appear) => {
      const g = asm(key, root, { title, sub }), o = new THREE.Group(); g.add(o); build(o, pal); o.scale.setScalar(s);
      const t = map.near(S[key].lon, S[key].lat); dio.push({ o, t, s, appear, key });
    };
    add('aztec', 'Tenochtitlan', `the Mexica capital, founded ${S.aztec.founded}`, templo, 'red', 2.4, S.aztec.founded);
    add('pueblo', 'Chaco Canyon', `Ancestral Puebloan towns, ${S.pueblo.from}–${S.pueblo.to}`, pueblo, 'red', 2.6, S.pueblo.from);
    add('cahokia', 'Cahokia', `the Mississippian city, at its height ${S.cahokia.peak}`, mound, 'red', 2.2, 1050);
    add('iroquois', 'Haudenosaunee longhouses', 'farming villages of the Five Nations', longhouse, 'red', 2.2, 1000);
    const bison = [], herd = (o, pal) => { tipi(o, pal, -0.25, 0); tipi(o, pal, 0.05, -0.2); for (const [x, z] of [[0.3, 0.2], [0.55, 0.05]]) { const b = quad(o, { pal: 'dark', name: "Bisonte", L: 0.36, H: 0.16, leg: 0.1, hump: true }); b.position.set(x, 0, z); b.scale.setScalar(x > 0.4 ? 0.8 : 1); bison.push({ b, x, z }); } };
    add('plains', 'The Great Plains', 'hunting bison, on foot until the Spanish brought horses', herd, 'blue', 2.4, -Infinity);
    add('chinook', 'The Chinook', 'settled fishers of the Northwest coast', plankhouse, 'blue', 2.2, -Infinity);
    const canoe = dio[dio.length - 1].o.children.find(m => m.userData.part === 'Dugout canoe'); canoe.userData.home = null;
    // trade into Cahokia: copper down from Lake Superior, shells up from the Gulf, a trader's canoe on each river
    const tg = asm('natrade', root, { title: "Comercio de larga distancia", sub: "cobre, conchas e ideas llevados por río" });
    const tr = M.NA_TRADE.map(r => ({ r, m: map.growRoute(tg, r.pts, { pal: 'ink', tone: 'mid', r: 0.03, lift: 0.1, name: `Ruta de ${r.name}` }),
      boat: part(tg, new THREE.CapsuleGeometry(0.05, 0.22, 4, 10).rotateZ(Math.PI / 2), { pal: 'base', tone: 'mid', name: `Canoa de comerciante (${r.name})` }) }));
    tr.forEach(q => { q.boat.userData.home = null; });
    let year = M.NA.y0;
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);
    // labels sit beside each diorama, clear of it (dx, dz in world units)
    const off = { aztec: [-2.6, 0.6], pueblo: [0.3, -1.5], cahokia: [0, 1.7], iroquois: [0, 1.4], plains: [1.8, 1.0], chinook: [2.7, 0] };
    labels.push(mark("Mesoamérica", () => P(-93, 15.5)), mark("el Suroeste", () => P(-115, 31)), mark("Bosques del Este", () => P(-82, 33.5)),
      mark("Grandes Llanuras", () => P(-101, 47)), mark("Gran Cuenca", () => P(-117, 40)), mark("Noroeste del Pacífico", () => P(-119, 51)),
      { ...mark('', () => P(-126, 17, 0.2), 'board'), text: () => M.yearText(year) },
      ...tr.map(q => mark(q.r.name, () => year >= q.r.y + 40 ? P(...q.r.pts[0], 0.3).add(V(q.r.key === 'copper' ? 0 : -0.9, 0, q.r.key === 'copper' ? -0.5 : 0.4)) : null)),
      ...dio.map(d => mark(M.SOC[d.key].label, () => year >= d.appear + 40 ? P(M.SOC[d.key].lon, M.SOC[d.key].lat, 0.6).add(V(off[d.key][0], 0, off[d.key][1])) : null)));
    ups.push(s => {
      year = M.naYear(s.c);
      // each tile's turn: the hunters' blue sinks to the land just before it, maize red rises just after, so the
      // front reads as a ripple running north rather than tiles switching colour
      const W = 220, red = d => d < Infinity ? smooth(d, d + W, year) : 0, blue = d => d < Infinity ? 0.5 * (1 - smooth(d - W, d, year)) : 0.5;   // 0.5: past the kit's grow, so a steady blue tile is full size
      mz.set(t => red(date[t.i]));
      fo.set(t => blue(date[t.i]));
      for (const d of dio) {
        const k = smooth(d.appear, d.appear + 160, year);
        sc(d.o, d.s * (d.appear === -Infinity ? 1 : k));
        const u = Math.max(red(date[d.t.i]), blue(date[d.t.i]));
        d.o.position.copy(map.P(d.t.lon, d.t.lat, 0.12 * u));
      }
      // bison graze back and forth (twice a run); the canoe paddles out and back (three times)
      for (const { b, x, z } of bison) { const w = M.sweep(s.c, 0, 1, M.NA.run / 2); b.position.set(x - 0.2 * w, 0, z + 0.04 * Math.sin(TAU * 2 * s.c / M.NA.run)); const f = frac(2 * s.c / M.NA.run); b.rotation.y = Math.PI * smooth(0, 0.06, f) * (1 - smooth(0.46, 0.54, f)); }   // turn at each end
      canoe.position.x = -0.1 + M.sweep(s.c, -0.25, 0.25, M.NA.run / 3);
      for (const q of tr) {
        const g = smooth(q.r.y, q.r.y + 150, year);
        q.m.set(g);
        const u = smooth(0.1, 0.9, frac(s.c / M.NA_CARRY + (q.r.key === 'shell' ? 0.5 : 0)));
        sc(q.boat, g > 0.99 ? ends(frac(s.c / M.NA_CARRY + (q.r.key === 'shell' ? 0.5 : 0)), 0.1) : 0);
        if (q.boat.visible) { q.boat.position.copy(q.m.at(u)); face(q.boat, q.m.at(Math.max(u - 0.01, 0)), q.m.at(Math.min(u + 0.01, 1))); }
      }
      map.flush();
    });
  }

  // ---------- 1.4 the Columbian Exchange: cargo crossing both ways; central Mexico's population on graph paper ----------
  {
    const X = ST.ex, A = V(X - 2.6, 0, 0), B = V(X + 2.6, 0, 0);
    part(asm('americas', root, { title: "Las Américas", sub: "lo que recibieron: rojo" }), box(4.2, 0.3, 3.0, 0.05), { pal: 'base', tone: 'mid', name: "Las Américas", pos: [A.x, -0.15, 0] });
    part(asm('oldworld', root, { title: "Europa, África y Asia", sub: "lo que recibieron: azul" }), box(4.2, 0.3, 3.0, 0.05), { pal: 'base', tone: 'mid', name: "Europa, África y Asia", pos: [B.x, -0.15, 0] });
    const ga = asm('toamericas', root, { title: "Hacia las Américas", sub: "ganado, trigo, caña de azúcar y enfermedades" }), gb = asm('toworld', root, { title: "Hacia Europa, África y Asia", sub: "maíz, papas, tomates, cacao, tabaco" });
    let ia = 0, ib = 0;
    const items = M.CARGO.map((c, i) => {
      const am = c.to === 'am', g = new THREE.Group(); (am ? ga : gb).add(g);
      if (['horse', 'cattle', 'pig'].includes(c.key)) animal(c.key, g, 'red', c.name); else crop(c.key, g, am ? 'red' : 'blue', c.name);
      const k = am ? ia++ : ib++, from = am ? B : A, to = am ? A : B, z = am ? -0.65 : 0.65, dx = -1.55 + 0.62 * k;
      return { c, g, i, S: V(from.x + dx, 0, z), D: V(to.x + dx, 0, z), am, k };
    });
    const pos = (q, w, out) => out.copy(q.S).lerp(q.D, w).setY(1.7 * Math.sin(Math.PI * w));
    // central Mexico on graph paper: Cook and Borah's series drawing itself, and the spread of the estimates
    const ux = 0.05, uy = 0.12, Bd = graphBoard(root, { at: [X - 3 - 1500 * ux, 2.3, -2.4], x: [1500, 1620], y: [0, 30], unit: [ux, uy], grid: [10, 5], ticks: [20, 10] });
    const cg = asm('collapse', root, { title: "La población del centro de México", sub: "Estimaciones de Borah y Cook, 1518–1605" });
    const cv = liveCurve(Bd, cg, { r: 0.045, pal: 'red', name: "Población (Borah y Cook)" });
    const pts = M.MEXPOP.map(([y, p]) => { const d = dot(cg, { r: 0.08, pal: 'red', name: `${y}: ${p} millones` }); d.userData.home = null; putAt(Bd, d, y, p); return { d, y }; });
    const rg = asm('range', root, { title: "¿Cuántos?", sub: "las estimaciones de los historiadores difieren varias veces" });
    for (const [y, [lo, hi]] of Object.entries(M.MEX_RANGE)) {
      const r = part(rg, cyl(0.03, 1, 10), { pal: 'dark', tone: 'mid', name: `Estimaciones para ${y}` }); r.userData.home = null; setRod(r, Bd.P(+y, lo, 0.05), Bd.P(+y, hi, 0.05));
      for (const v of [lo, hi]) putAt(Bd, part(rg, box(0.24, 0.03, 0.03, 0.01), { pal: 'dark', tone: 'mid', name: `Estimaciones para ${y}` }), +y, v, 0.05);
    }
    // the curve's tip: a dot riding it with its live value
    const tip = dot(cg, { r: 0.11, pal: 'red', name: "Este año" }); tip.userData.home = null;
    // the people of central Mexico on the Americas' board, one pawn per million, each sinking away as the curve falls
    // past its count, so the board empties as the graph does
    const NP = Math.round(M.MEXPOP[0][1]), folk = crowd(asm('people', root, { title: "La gente del centro de México", sub: "una figura por millón (Borah y Cook)" }), NP, { pal: 'paper', tone: 'mid', name: "Nativos del centro de México", o: [A.x, 0, 0], r: 3 });
    const spot = Array.from({ length: NP }, (_, k) => [A.x - 1.9 + 0.158 * k, 1.3]);   // one row along the front edge, low enough not to hide the cargo
    let yr = M.MEXPOP[0][0], u0 = 0;
    labels.push(...Bd.tickLabels({ xName: 'year', yName: 'millions' }),
      { ...mark('', () => yr > M.MEXPOP[0][0] + 0.5 ? Bd.P(yr, M.mexPop(yr), 0.1).add(V(0.25, 0.35, 0)) : null, 'board'), text: () => `${Math.round(yr)}: ${M.mexPop(yr).toFixed(1)} millones` },
      mark("las Américas", () => V(A.x, -0.1, 2.0)), mark("Europa, África, Asia", () => V(B.x, -0.1, 2.0)),
      mark("estimaciones, 1519", () => Bd.P(1519, 30.6, 0.1).add(V(0.9, 0.3, 0))), mark("estimaciones, 1595", () => Bd.P(1590, 8.5, 0.1)),
      mark("centro de México", () => yr > 1522 ? Bd.P(1540, 20, 0.1) : null),
      ...items.map(q => mark(q.c.name, () => { const w = M.cargoU(u0, q.i); return w > 0.999 && frac(u0 / M.EX.run) < 0.92 ? q.D.clone().add(V(0, 0.75 + (q.k % 2) * 0.28, q.am ? -0.5 : 0.5)) : null; })));
    ups.push(s => {
      u0 = s.c; const u = frac(s.c / M.EX.run);
      for (const q of items) {
        const w = M.cargoU(s.c, q.i);
        pos(q, w, q.g.position); q.g.rotation.y = q.am ? Math.PI : 0;
        sc(q.g, smooth(0, 0.03, u) * (1 - smooth(0.92, 0.99, u)));
      }
      yr = M.chartYear(s.c);
      cv.visible = yr > M.MEXPOP[0][0] + 0.5; if (cv.visible) cv.set(M.mexPop, M.MEXPOP[0][0], yr);
      for (const p of pts) sc(p.d, smooth(p.y - 1, p.y, yr + (p.y === M.MEXPOP[0][0] ? 1 : 0)) * (cv.visible || p.y === M.MEXPOP[0][0] ? 1 : 0));
      sc(tip, smooth(0, 1.5, yr - M.MEXPOP[0][0]) * (1 - smooth(M.MEXPOP[M.MEXPOP.length - 1][0] - 1, M.MEXPOP[M.MEXPOP.length - 1][0], yr) * 0.4)); putAt(Bd, tip, yr, M.mexPop(yr), 0.08);
      const pop = M.mexPop(yr), on = smooth(0, 0.03, u) * (1 - smooth(0.95, 0.995, u));
      folk.begin();
      for (let k = 0; k < NP; k++) { const v = smooth(k, k + 0.8, pop); folk.put(spot[k][0], -0.25 * (1 - v), spot[k][1], 0.6 * on * v); }
      folk.end();
    });
  }

  // ---------- 1.5 labor, slavery and caste: the slave trade on graph paper, the casta pyramid, Potosí's mine ----------
  {
    const X = ST.labor;
    const ux = 0.045, uy = 0.022, Bd = graphBoard(root, { at: [X - 1.6 - 1500 * ux, 3.6, -2.6], x: [1500, 1600], y: [0, 160], unit: [ux, uy], grid: [25, 20], ticks: [25, 40] });
    const tg = asm('trade', root, { title: "La trata atlántica de esclavos", sub: "africanos esclavizados embarcados hacia las Américas, 1501–1600" });
    const br = bars(Bd, tg, 4, { pal: 'red', name: "Africanos esclavizados embarcados", depth: 0.2 });
    // the casta pyramid: a step per rank, its people standing at the ends of each tread, its name on the riser
    const PX = X - 1.4, H = 0.4, cg = asm('casta', root, { title: "El sistema de castas", sub: "rango por nacimiento y ascendencia, Nueva España y Perú" });
    const stepsWD = M.CASTA.map((_, i) => [5.0 - 0.66 * i, 3.2 - 0.42 * i]);
    stepsWD.forEach(([w, d], i) => part(cg, box(w, H, d, 0.02), { pal: 'base', tone: 'mid', name: `Rango: ${M.CASTA[i].name}`, pos: [PX, H * i + H / 2, 0], ex: [0, 0.25 * i, 0] }));
    const folk = { red: crowd(cg, 40, { pal: 'red', tone: 'mid', name: "Nativos y africanos esclavizados", o: [PX, 1, 0], r: 4 }), paper: crowd(cg, 30, { pal: 'paper', tone: 'mid', name: "Personas de ascendencia mixta", o: [PX, 1, 0], r: 4 }), blue: crowd(cg, 20, { pal: 'blue', tone: 'mid', name: "Españoles, nacidos en España o en América", o: [PX, 1, 0], r: 4 }) };
    Object.values(folk).forEach(f => f.begin());
    M.CASTA.forEach((c, i) => {
      const [w, d] = stepsWD[i], [, d2] = stepsWD[i + 1] || [0, 0], top = i === M.CASTA.length - 1, z = top ? 0 : (d2 / 2 + d / 2) / 2;
      for (let k = 0; k < c.n; k++) {
        const side = k % 2 ? 1 : -1, j = k >> 1, x = top ? PX + side * (0.2 + 0.3 * j) : PX + side * (w / 2 - 0.22 - 0.27 * j);
        folk[c.pal].put(x, H * (i + 1), z + (top ? (j % 2 ? 0.2 : -0.2) : 0), 1.0);
      }
    });
    Object.values(folk).forEach(f => f.end());
    // Potosí: the silver mountain, mita workers walking in, silver going to the ship
    const MX = X + 3.6, mg = asm('mine', root, { title: "Potosí", sub: `plata desde ${M.LABOR.potosi}; la mita reclutó mano de obra nativa desde ${M.LABOR.mita}` });
    part(mg, new THREE.ConeGeometry(1.4, 2.3, 40), { pal: 'paper', tone: 'mid', name: "Cerro Rico (el «cerro rico»)", pos: [MX, 1.15, -0.6] });
    part(mg, box(0.3, 0.36, 0.2, 0.02), { pal: 'ink', tone: 'mid', name: "Entrada de la mina", pos: [MX - 0.2, 0.18, 0.62] });
    // the hill was honeycombed: adits up its face, and a switchback track the ore came down
    const onCone = (x, y, dz = 0) => { const r = 1.4 * (1 - y / 2.3); return [MX + x, y, -0.6 + Math.sqrt(Math.max(r * r - x * x, 0)) + dz]; };
    for (const [x, y] of [[0.35, 0.55], [-0.45, 0.8], [0.15, 1.15], [-0.15, 1.55]]) part(mg, box(0.13, 0.15, 0.08, 0.01), { pal: 'ink', tone: 'mid', name: "Galerías (socavones)", pos: onCone(x, y, 0.02), ex: [x, 0.3, 0.3] });
    const track = new THREE.CatmullRomCurve3([[-0.2, 0.36], [0.4, 0.45], [0.35, 0.55], [-0.35, 0.72], [-0.45, 0.8], [0.15, 1.1], [0.15, 1.15], [-0.15, 1.55]].map(([x, y]) => V(...onCone(x, y, 0.03))));
    part(mg, new THREE.TubeGeometry(track, 80, 0.018, 6), { pal: 'base', tone: 'mid', name: "Vía del mineral", ex: [0, 0.3, 0.3] });
    const walkers = crowd(mg, 10, { pal: 'red', tone: 'mid', name: "Trabajadores de la mita", o: [MX, 0, 1.2], r: 4 });
    const W0 = V(PX + 2.4, 0, 1.5), W1 = V(MX - 0.2, 0, 0.75);
    const sg = asm('silver', root, { title: "Plata hacia España", sub: "enviada a Sevilla en las flotas del tesoro" });
    const SX = X + 6.4, boat = ship(sg, { s: 1.1, sail: 'paper', name: "Barco del tesoro" }); boat.position.set(SX, 0, 0.6);
    part(sg, box(2.0, 0.04, 1.8, 0.01), { pal: 'dark', tone: 'faint', name: "Mar", mat: shadeMat('dark', { opacity: 0.16 }), pos: [SX, -0.02, 0.6] });
    const ingots = [0, 1, 2].map(() => { const m = part(sg, box(0.2, 0.08, 0.1, 0.01), { pal: 'base', tone: 'hi', name: "Lingote de plata" }); m.userData.home = null; return m; });
    const I0 = V(MX + 0.3, 0.05, 0.75), I1 = V(SX - 0.1, 0.25, 0.6);
    let c0 = 0;
    labels.push(...Bd.tickLabels({ xName: 'year', yName: 'thousands', skipY: [160] }),
      ...M.CASTA.map((c, i) => mark(c.short, () => V(PX, H * i + H * 0.5, stepsWD[i][1] / 2 + 0.05))),
      mark("Potosí", () => V(MX, 2.65, -0.6)), mark('mita', () => V((W0.x + W1.x) / 2 + 0.2, 0.7, 1.5)), mark("hacia Sevilla", () => V(SX, 1.4, 0.6)),
      { ...mark('', () => Bd.P(1503, 186, 0.1), 'board'), text: () => `${M.embarkedSoFar(c0).toLocaleString('en-US')} embarked` });
    ups.push(s => {
      c0 = s.c;
      br.set(M.EMBARKED.map(([a, b, n], i) => [a - 1, b, n / 1000 * M.barU(s.c, i)]));
      walkers.begin();
      // a file of drafted men, each stepping (a bob per stride) and slowing as he reaches the mine
      for (let k = 0; k < 6; k++) { const u = frac(s.c / M.LAB.walk + k / 6), w = 0.85 * u + 0.15 * smooth(0, 1, u); T1.copy(W0).lerp(W1, w); walkers.put(T1.x, 0.025 * Math.abs(Math.sin(TAU * 6 * u)), T1.z + 0.06 * Math.sin(TAU * 4 * u), ends(u, 0.06)); }
      walkers.end();
      // ingots lifted out, carried over and set down on the deck: eased, so each settles rather than snaps
      ingots.forEach((m, k) => { const v = frac(s.c / (M.LAB.run / 4) + k / 3), u = smooth(0.08, 0.85, v); m.position.copy(I0).lerp(I1, u); m.position.y += 0.7 * Math.sin(Math.PI * u); m.rotation.y = 0.6 * u; sc(m, ends(v, 0.08)); });
      boat.position.y = 0.03 * Math.sin(TAU * s.c / (M.LAB.run / 2)); boat.rotation.z = 0.03 * Math.sin(TAU * 2 * s.c / M.LAB.run);
    });
  }

  // ---------- 1.6 worldviews: Europe's ways on the left, Native America's on the right, a row at a time ----------
  {
    const X = ST.views, LX = X - 3.3, RX = X + 3.3, ZR = [-3.3, -1.1, 1.1, 3.3];
    const eg = asm('europe', root, { title: "Costumbres europeas", sub: "tal como las trajeron los colonizadores" }), ng = asm('native', root, { title: "Costumbres nativas americanas", sub: "tal como vivían muchos pueblos del este (variaban)" });
    part(eg, box(5.6, 0.2, 9.2, 0.04), { pal: 'board', tone: 'faint', name: "Europa", pos: [LX, -0.1, 0] });
    part(ng, box(5.6, 0.2, 9.2, 0.04), { pal: 'board', tone: 'faint', name: "América nativa", pos: [RX, -0.1, 0] });
    const rows = ZR.map(() => ({ l: new THREE.Group(), r: new THREE.Group() })), fires = [], hoers = [];
    let team = null;
    rows.forEach((r, i) => { eg.add(r.l); ng.add(r.r); r.l.position.set(LX, 0, ZR[i]); r.r.position.set(RX, 0, ZR[i]); });
    const hills = (g, n, pal) => { for (let k = 0; k < n; k++) { const x = -1.1 + 0.45 * (k % 4), z = -0.35 + 0.5 * (k >> 2); part(g, new THREE.SphereGeometry(0.13, 14, 8, 0, TAU, 0, Math.PI / 2), { pal: 'base', tone: 'mid', name: "Montículo de maíz", pos: [x, 0, z] }); ear(g, pal, "Maíz, frijoles y calabaza").position.set(x, 0, z); } };
    // land: a fenced, furrowed field and a house | an open field of maize hills and a longhouse
    { const g = rows[0].l;
      for (let k = 0; k < 5; k++) part(g, box(1.9, 0.05, 0.08, 0.01), { pal: 'base', tone: 'mid', name: "Surcos arados", pos: [-0.3, 0.025, -0.4 + 0.2 * k] });
      for (const [x, z] of [[-1.4, -0.65], [0.8, -0.65], [-1.4, 0.55], [0.8, 0.55], [-0.3, -0.65], [-0.3, 0.55]]) part(g, cyl(0.03, 0.34, 6), { pal: 'red', tone: 'mid', name: "Cerca (propiedad privada)", pos: [x, 0.17, z] });
      for (const z of [-0.65, 0.55]) part(g, box(2.2, 0.03, 0.03, 0.005), { pal: 'red', tone: 'mid', name: "Cerca (propiedad privada)", pos: [-0.3, 0.26, z] });
      for (const x of [-1.4, 0.8]) part(g, box(0.03, 0.03, 1.2, 0.005), { pal: 'red', tone: 'mid', name: "Cerca (propiedad privada)", pos: [x, 0.26, -0.05] });
      house(g, { name: "Casa de campo", w: 0.6, d: 0.5, h: 0.4 }).position.set(1.6, 0, 0); }
    { const g = rows[0].r; hills(g, 8, 'blue'); const lh = new THREE.Group(); g.add(lh); longhouse(lh, 'blue'); lh.position.set(1.4, 0, 0); lh.scale.setScalar(1.1); }
    // religion: a church with a cross | a ring of posts, a sacred fire, and the natural world
    { const g = rows[1].l, h = house(g, { name: "Iglesia", w: 0.9, d: 0.6, h: 0.5 }); h.position.set(0, 0, 0);
      part(g, box(0.32, 1.1, 0.32, 0.01), { pal: 'paper', tone: 'mid', name: "Torre de la iglesia", pos: [-0.62, 0.55, 0] });
      part(g, box(0.04, 0.34, 0.04, 0.005), { pal: 'red', tone: 'mid', name: "Cruz", pos: [-0.62, 1.27, 0] }); part(g, box(0.2, 0.04, 0.04, 0.005), { pal: 'red', tone: 'mid', name: "Cruz", pos: [-0.62, 1.32, 0] });
      for (const x of [0.9, 1.4]) pawn(g, { pal: 'paper', name: "Misionero", s: 1.4 }).position.set(x, 0, 0.3); }
    { const g = rows[1].r;
      for (let k = 0; k < 12; k++) { const a = TAU * k / 12; part(g, cyl(0.04, 0.5, 8), { pal: 'paper', tone: 'mid', name: "Círculo de postes", pos: [-0.5 + 0.7 * Math.cos(a), 0.25, 0.55 * Math.sin(a)] }); }
      fires.push(part(g, new THREE.ConeGeometry(0.14, 0.26, 14).translate(0, 0.13, 0), { pal: 'blue', tone: 'mid', name: "Fuego sagrado", pos: [-0.5, 0, 0] }));
      quad(g, { pal: 'paper', name: "Ciervo (espíritus en el mundo natural)", L: 0.34, H: 0.12, leg: 0.18 }).position.set(1.1, 0, -0.2);
      part(g, cyl(0.05, 0.5, 8), { pal: 'base', tone: 'mid', name: "Árbol", pos: [1.6, 0.25, 0.25] }); part(g, new THREE.SphereGeometry(0.28, 16, 12), { pal: 'paper', tone: 'mid', name: "Árbol", pos: [1.6, 0.68, 0.25] }); }
    // work and family: a man and an ox at the plow | women working the maize, the men off hunting
    { const g = rows[2].l; team = new THREE.Group(); g.add(team);
      quad(team, { pal: 'paper', name: "Buey", L: 0.5, H: 0.22, leg: 0.16, horns: true }).position.set(-0.2, 0, 0);
      part(team, box(0.5, 0.05, 0.05, 0.01), { pal: 'dark', tone: 'mid', name: "Arado", pos: [-0.75, 0.15, 0], rot: [0, 0, -0.35] });
      pawn(team, { pal: 'red', name: "Agricultor (cabeza de familia)", s: 1.5 }).position.set(-1.2, 0, 0);
      for (let k = 0; k < 4; k++) part(g, box(1.6, 0.04, 0.07, 0.01), { pal: 'base', tone: 'mid', name: "Surcos", pos: [-0.6, 0.02, -0.45 + 0.3 * k] });
      for (const [x, s] of [[1.3, 1.3], [1.65, 1.0]]) pawn(g, { pal: 'paper', name: "Hogar", s }).position.set(x, 0, 0.1); }
    { const g = rows[2].r; hills(g, 8, 'paper');
      for (const x of [-0.85, -0.05, 0.75]) { const w = pawn(g, { pal: 'blue', name: "Mujeres agricultoras", s: 1.4 }); w.position.set(x, 0, 0.6); hoers.push(w); }
      for (const x of [1.6, 1.9]) pawn(g, { pal: 'paper', name: "Hombres, cazando", s: 1.3 }).position.set(x, 0, -0.2); }
    // power: a crowned monarch on a throne | a council in a circle
    { const g = rows[3].l; stepped(g, [[1.0, 0.8, 0.12], [0.6, 0.5, 0.12]], { pal: 'base', name: "Estrado" });
      part(g, box(0.36, 0.5, 0.1, 0.02), { pal: 'paper', tone: 'mid', name: "Trono", pos: [0, 0.49, -0.15] });
      pawn(g, { pal: 'red', name: "Monarca", s: 1.5 }).position.set(0, 0.24, 0);
      part(g, new THREE.CylinderGeometry(0.11, 0.09, 0.08, 8, 1, true), { pal: 'red', tone: 'hi', name: "Copa", mat: (() => { const m = shadeMat('red').clone(); m.side = THREE.DoubleSide; return m; })(), pos: [0, 0.82, 0] });
      for (const x of [-1.3, -1.0, 1.0, 1.3]) pawn(g, { pal: 'paper', name: "Materias", s: 1.1 }).position.set(x, 0, 0.35); }
    { const g = rows[3].r;
      for (let k = 0; k < 8; k++) { const a = TAU * k / 8; pawn(g, { pal: 'blue', name: "Consejo (sachems; las madres de clan los elegían)", s: 1.3 }).position.set(0.6 * Math.cos(a), 0, 0.5 * Math.sin(a)); }
      fires.push(part(g, new THREE.ConeGeometry(0.12, 0.22, 14).translate(0, 0.11, 0), { pal: 'paper', tone: 'mid', name: "Fuego del consejo", pos: [0, 0, 0] })); }
    // trade across the middle: kettles and guns going to Native peoples; maize and tobacco to Europeans
    const xg = asm('exchange', root, { title: "Lo que adoptó cada bando", sub: "bienes de comercio en un sentido, cultivos y saberes en el otro" });
    const tr = M.TRADE.map((t, k) => { const g = new THREE.Group(); xg.add(g); crop(t.key, g, t.to === 'na' ? 'red' : 'blue', t.name); return { t, g, k }; });
    let c0 = 0;
    labels.push(mark("Europeos", () => V(LX, 0.4, -5.3)), mark("Nativos americanos", () => V(RX, 0.4, -5.3)), mark('trade', () => V(LX - 3.0, 0.2, 5.0), 'axis'),
      ...M.ROWS.map((r, i) => mark(r.name, () => V(LX - 3.0, 0.2, ZR[i]), 'axis')));
    ups.push(s => {
      c0 = s.c;
      // each row rises out of its board as it grows, so it arrives rather than pops
      rows.forEach((r, i) => { const k = M.rowU(s.c, i); sc(r.l, k); sc(r.r, k); r.l.position.y = r.r.position.y = -0.3 * (1 - k); });
      // the plow team works down the furrows and back (three passes a run); fires flicker; the women hoe
      team.position.x = M.sweep(s.c, 0, 0.9, M.VIEWS.run / 3);
      fires.forEach((f, j) => { f.scale.y = 1 + 0.18 * Math.sin(TAU * s.c / 1.5 + j * 2) + 0.08 * Math.sin(TAU * s.c / 0.6 + j); });
      hoers.forEach((w, j) => { w.rotation.x = 0.22 * Math.max(0, Math.sin(TAU * s.c / 2 + j * 1.3)); });
      for (const q of tr) {
        const v = frac(s.c / (M.VIEWS.run / 2) + q.k / M.TRADE.length), u = smooth(0.06, 0.94, v), toNa = q.t.to === 'na';
        q.g.position.set(toNa ? LX + 1.2 + (RX - LX - 2.4) * u : RX - 1.2 - (RX - LX - 2.4) * u, 0.1 + 0.9 * Math.sin(Math.PI * u), 5.0);
        sc(q.g, 1.5 * ends(v, 0.12));
      }
    });
  }

  // ---------- 1.7 the period on one strip: Spain's events rise above it, everyone else's hang below, as the year passes ----------
  {
    const X = ST.time, tl = timeline(root, { at: [X, 0, 0], from: M.TIME.from, to: M.TIME.to, width: 20, step: 10 });
    const tg = asm('timeline', root, { title: "Contacto y conquista, 1491–1607", sub: "los puntos de inflexión del período" });
    const pal = { es: 'red', pt: 'blue', en: 'dark', fr: 'dark', eu: 'ink' };
    for (const sp of M.SPANS) tl.span(sp.a, sp.b, { pal: pal[sp.pow], name: sp.name, row: M.SPANS.indexOf(sp) % 2 ? 1 : -1, h: 0.08 });
    // each label ends at its pin (right-anchored) and a pin stands one step above every earlier pin of its row that
    // its label would reach over, so no stem ever crosses a label. CH: the strip's units per character of a label.
    const CH = 0.18, STEP = 0.5, show = M.EVENTS.filter(e => e.tl), placed = [];
    const pins = show.map(e => {
      const up = e.pow === 'es' ? 1 : -1, text = `${e.y} ${e.short}`, x = tl.X(e.y).x, w = text.length * CH + 0.3;
      const lvl = placed.filter(q => q.up === up && q.x > x - w).reduce((m, q) => Math.max(m, q.lvl + 1), 0);
      placed.push({ up, x, lvl });
      const g = new THREE.Group(); tg.add(g); const hgt = 0.6 + STEP * lvl;
      const stem = part(g, cyl(0.02, 1, 8).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: e.text }); stem.userData.home = null;
      const head = part(g, new THREE.SphereGeometry(0.1, 16, 10), { pal: pal[e.pow], tone: 'hi', name: e.text }); head.userData.home = null;
      g.position.copy(tl.X(e.y)); g.position.z -= 0.1; if (up < 0) g.position.y -= 0.06;
      return { e, g, stem, head, hgt, up, text };
    });
    const cur = part(tg, box(0.05, 1, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "El año" }); cur.userData.home = null;
    const TOP = 0.6 + STEP * Math.max(...placed.map(q => q.up > 0 ? q.lvl : 0)) + 0.5, BOT = 0.6 + STEP * Math.max(...placed.map(q => q.up < 0 ? q.lvl : 0)) + 0.4;
    cur.scale.y = TOP + BOT;
    let yr = M.TIME.from;
    labels.push(...tl.tickLabels(), ...pins.map(p => mark(p.text, () => yr >= p.e.y + 0.5 ? p.g.position.clone().add(V(-0.16, p.up * p.hgt, 0)) : null, 'axis')),
      { ...mark('', () => tl.X(yr).add(V(0.12, TOP + 0.1, 0.15)), 'board'), text: () => `${Math.round(yr)}` });
    ups.push(s => {
      yr = M.timeYear(s.c);
      cur.position.copy(tl.X(yr)).add(V(0, (TOP - BOT) / 2, 0.15));
      // the stem grows to its height, then the head swells on top of it
      for (const p of pins) {
        const a = smooth(p.e.y - 0.5, p.e.y + 1.2, yr), b = smooth(p.e.y + 0.6, p.e.y + 2, yr);
        p.stem.visible = a > 1e-3; p.stem.scale.y = Math.max(a * p.hgt, 1e-3); p.stem.rotation.x = p.up < 0 ? Math.PI : 0;
        sc(p.head, b); p.head.position.y = p.up * a * p.hgt;
      }
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
