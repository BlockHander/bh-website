// The figure for Period 7, 1890–1945: one scene per topic, spread along +x, the camera flying between them.
// Colour code, the same on every page: red is the United States and what it does (its territory, ships, troops, laws,
// programmes, its imperialists); blue the other party (Spain in 1898, the Central Powers, the Axis, the Soviet sphere,
// the anti-imperialists, the Court that struck laws down); dark a third (Filipino revolutionaries, Britain buying
// for cash, neutrals, Vichy France, Allied zones). Maps are hex relief (../maps.js): who holds a tile is set per frame
// from a date clock, each tile's dates precomputed at build from a few dated fronts. Charts are graph paper (../kit.js).
// Shared maps (the Atlantic, North America, Europe, the Pacific) switch what they show by the page's look keys.
import * as THREE from 'three';
import { part, box, cyl, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, bars, dot, putAt, rod, setRod } from '../kit.js';
import { hexMap, inPoly, ship, army, pawn, crowd, house, factory, timeline } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

const { smooth, frac, lin, D } = M;
const TAU = 2 * Math.PI;
export const ST = { atl: 0, debate: 46, na: 92, prog: 142, eu: 196, ford: 246, quota: 276, dep: 306, nd: 342, tl: 380 };
// where each map sits (hexMap options), so pages.js can aim the camera at a place without building the map
export const MAPAT = {
  atl: { key: 'atlantic', at: [ST.atl, 0, 0], width: 34, crop: [-105, 32, 0, 62] },
  na: { key: 'na', at: [ST.na, 0, 0], width: 26 },
  eu: { key: 'europe', at: [ST.eu, 0, 0], width: 24 },
};
const geoK = name => { const o = MAPAT[name], m = MAPS[o.key]; return { m, o, k: o.width / ((m.lon[1] - m.lon[0]) * Math.cos(m.ref * Math.PI / 180)) }; };
// the world point of (lon, lat) on a named map, as hexMap's P (land top at y = 0.3)
export function geo(name, lon, lat, y = 0) {
  const { m, o, k } = geoK(name), cosR = Math.cos(m.ref * Math.PI / 180);
  return [o.at[0] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, o.at[1] + 0.3 + y, o.at[2] - (lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
// the Pacific maps: one inset by the Caribbean (1898), one south of Europe (1941–45). Placed from the maps above.
const pk = w => w / ((MAPS.pacific.lon[1] - MAPS.pacific.lon[0]) * Math.cos(MAPS.pacific.ref * Math.PI / 180));
{
  const c = geo('na', -79, 13), k = pk(18), cos = Math.cos(22 * Math.PI / 180);
  MAPAT.pin = { key: 'pacific', width: 18, crop: [114, 206, 4, 30], at: [c[0] - (160 - 149) * cos * k, 0, c[2] + 3.6 - (18 - 17) * k] };
  const e = geo('eu', 18, 33), kp = pk(22);
  MAPAT.pac = { key: 'pacific', width: 22, crop: [95, 206, -12, 50], at: [ST.eu, 0, e[2] + 1.6 + (50 - 18) * kp] };
}
const E180 = lon => lon < 0 ? lon + 360 : lon;          // the Pacific maps run 92°E–206°E
const tlon = (t, pac) => pac && t.lon < 0 ? t.lon + 360 : t.lon;

let seed = 18981917;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V();
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const fadeMat = (pal, op = 1) => { const m = shadeMat(pal, { opacity: 0.999 }); m.uniforms.uOpacity.value = op; return m; };
const ramp = (t, a, r) => smooth(a, a + r, t);
const pct = x => `${Math.round(x * 100)}%`;
// a token (ship, army) turned to face its direction of travel, from its point now and a moment later
const face = (g, p, q) => { const dx = q.x - p.x, dz = q.z - p.z; if (dx * dx + dz * dz > 1e-8) g.rotation.set(0, Math.atan2(-dz, dx), 0); };
// how far along a dated route [d0, d1, …] at date t (0–1), easing in and out of each waypoint so a token pauses there
const progress = (ds, t) => { if (t <= ds[0]) return 0; for (let i = 1; i < ds.length; i++) if (t <= ds[i]) return (i - 1 + smooth(0, 1, (t - ds[i - 1]) / (ds[i] - ds[i - 1]))) / (ds.length - 1); return 1; };

// per-tile spans from dated frames [[date, has(tile), from?]]: tiles that join (or leave) at frame k do so in a wave over
// the interval since frame k−1, ordered by their distance from `from` ([lon, lat]) when given, else by steps from the
// tiles held before (so a front moves rather than flips). Returns spans[i] = [[on, off], …].
function chrono(map, frames, pac = false) {
  const T = map.tiles, n = T.length;
  const sets = frames.map(([, f]) => { const s = new Uint8Array(n); for (const t of T) s[t.i] = f(t) ? 1 : 0; return s; });
  const spans = Array.from({ length: n }, () => []), open = new Float64Array(n).fill(NaN);
  const order = (seedSet, into, from) => {
    const d = new Float64Array(n).fill(-1);
    if (from) { for (let i = 0; i < n; i++) if (into[i]) d[i] = Math.hypot((tlon(T[i], pac) - from[0]) * Math.cos(T[i].lat * Math.PI / 180), T[i].lat - from[1]); }
    else {
      const q = [];
      for (let i = 0; i < n; i++) if (into[i] && T[i].nb.some(j => seedSet[j])) { d[i] = 0; q.push(i); }
      for (let h = 0; h < q.length; h++) for (const j of T[q[h]].nb) if (into[j] && d[j] < 0) { d[j] = d[q[h]] + 1; q.push(j); }
      for (let i = 0; i < n; i++) if (into[i] && d[i] < 0) d[i] = 0;
    }
    let lo = Infinity, hi = -Infinity; for (let i = 0; i < n; i++) if (into[i]) { lo = Math.min(lo, d[i]); hi = Math.max(hi, d[i]); }
    return i => hi > lo ? (d[i] - lo) / (hi - lo) : 0.5;
  };
  for (let i = 0; i < n; i++) if (sets[0][i]) open[i] = frames[0][0] - 50;
  for (let k = 1; k < frames.length; k++) {
    const a = frames[k - 1][0], b = frames[k][0], prev = sets[k - 1], cur = sets[k], from = frames[k][2];
    const gain = new Uint8Array(n), lose = new Uint8Array(n), notPrev = new Uint8Array(n);
    for (let i = 0; i < n; i++) { gain[i] = cur[i] && !prev[i]; lose[i] = !cur[i] && prev[i]; notPrev[i] = !prev[i]; }
    const og = order(prev, gain, from), ol = order(notPrev, lose, from);
    for (let i = 0; i < n; i++) {
      if (gain[i]) open[i] = a + (b - a) * (0.08 + 0.84 * og(i));
      if (lose[i]) { spans[i].push([open[i], a + (b - a) * (0.08 + 0.84 * ol(i))]); open[i] = NaN; }
    }
  }
  for (let i = 0; i < n; i++) if (!Number.isNaN(open[i])) spans[i].push([open[i], 1e9]);   // not Infinity: smooth() would make NaN
  return spans;
}
const held = (sp, t, r = 0.05) => { let u = 0; for (const [a, b] of sp) u = Math.max(u, ramp(t, a, r) * (1 - ramp(t, b, r))); return u; };

// a small island (too small for the map's tiles), as one raised hex: Guam, Wake, Midway, Saipan, Iwo Jima, Okinawa
const HEXG = (() => { const g = new THREE.CylinderGeometry(1, 1, 1, 6); g.translate(0, 0.5, 0); return g; })();
function isle(parent, map, lon, lat, { pal = 'red', name = "Isla", s = 0.8 } = {}) {
  const m = part(parent, HEXG, { pal, tone: 'mid', name }); m.userData.home = null;
  const p = map.P(lon, lat, -map.h); m.position.copy(p);
  m.show = u => { m.visible = u > 0.01; const g = smooth(0, 0.35, u); m.scale.set(map.R * s * g, map.h + 0.12 * u, map.R * s * g); };   // grows out from its centre, as the kit's tiles do
  m.show(0); return m;
}
// a pin that pops up on its date (scale from 0), red by default
function popPin(parent, map, lon, lat, { pal = 'red', name = "Lugar", s = 1 } = {}) {
  const g = map.pin(parent, lon, lat, { pal, name, s }); g.userData.home = null;
  g.pop = u => { g.visible = u > 0.01; g.scale.setScalar(Math.max(u, 1e-3)); };
  g.pop(0); return g;
}
// a route followed by a date: [[date, lon, lat], …] → the world point at date t (held at the ends)
const along = (map, pts) => t => {
  if (t <= pts[0][0]) return map.P(pts[0][1], pts[0][2]);
  for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [a, x0, y0] = pts[i - 1], [b, x1, y1] = pts[i], w = smooth(0, 1, (t - a) / (b - a)); return map.P(x0 + (x1 - x0) * w, y0 + (y1 - y0) * w); }
  const l = pts.at(-1); return map.P(l[1], l[2]);
};
// ships along a fixed sea route, n of them evenly spaced, k laps per run; facing their heading
function fleet(parent, map, pts, n, { pal = 'red', sail = 'paper', s = 0.55, name = "Barcos", arc = 0 } = {}) {
  const r = map.route(parent, pts, { pal: 'dark', tone: 'faint', r: 0.012, lift: 0.01, arc, name: name + " (ruta)" });
  const ships = Array.from({ length: n }, () => { const g = ship(parent, { pal, sail, s, name, masts: 1 }); g.userData.home = null; g.traverse(o => { if (o.userData) o.userData.home = null; }); return g; });
  r.visible = false;
  return {
    route: r,
    set(u, on, count = n) {   // u: the fleet's phase (laps); on: 0–1 visibility
      r.visible = false;   // ponytail: the track is left out; the ships alone read as a crossing
      ships.forEach((g, k) => {
        const w = frac(u + k / n), vis = on * M.clamp01(count - k) * smooth(0, 0.06, w) * (1 - smooth(0.94, 1, w));   // count may be fractional: the next ship fades in
        g.visible = vis > 0.01; if (!g.visible) return;
        g.position.copy(r.at(w)); T2.copy(r.at(Math.min(w + 0.01, 1))).sub(g.position);
        g.rotation.set(0, Math.atan2(-T2.z, T2.x), 0); g.scale.setScalar(vis);
      });
    },
  };
}
const cnt = (...names) => t => names.includes(t.country);
const st = (...codes) => t => codes.includes(t.state);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let LK = {};                                        // this frame's look, for labels that belong to one page of a shared map
  const on = (key, p) => () => (LK[key] || 0) > 0.5 ? p() : null;

  // ======================= the Atlantic: the cover (1890–1945) and 7.11 (1935–41) =======================
  {
    const A = MAPAT.atl, g = asm('atlmap', root, { title: "El mundo atlántico", sub: "Estados Unidos, Europa y el Caribe" });
    const map = hexMap(g, A.key, { at: A.at, width: A.width, crop: A.crop, graticule: 10 });
    const ug = asm('usa', root, { title: "Estados Unidos", sub: "y sus posesiones del Caribe" });
    const usL = map.layer(ug, { where: cnt('USA'), pal: 'red', name: "Estados Unidos", lift: 0.1 });
    const prL = map.layer(ug, { where: cnt('Puerto Rico', "Panamá"), pal: 'red', name: "Puerto Rico y la Zona del Canal", lift: 0.1, inset: 0.8 });
    const cubaL = map.layer(ug, { where: cnt('Cuba'), pal: 'dark', name: "Cuba: un protectorado (Enmienda Platt)", lift: 0.06 });
    const eg = asm('enemy', root, { title: "Las Potencias Centrales, luego el Eje", sub: "los rivales a los que EE. UU. combatió en Europa" });
    const enL = map.layer(eg, { where: t => t.lon > -12 && t.lat > 29, pal: 'blue', name: "Potencias Centrales (1914–18) / Eje (1939–45)", lift: 0.14 });
    // who the enemy held in Europe, by country (coarse tiles: a cover, not a campaign map). [countries, from, to] per war
    const WWI = [[['Germany', 'Austria', "Hungría", "Chequia", 'Slovakia', "Eslovenia", "Croacia", "Bosnia y Herz."], 1914.58, 1918.86], [["Turquía", "Siria", "Irak"], 1914.84, 1918.83],
      [["Bélgica", "Luxemburgo"], 1914.62, 1918.86], [['Bulgaria'], 1915.78, 1918.75], [['Poland', 'Lithuania'], 1915.6, 1918.86], [["Serbia", "Montenegro", "Kosovo", "Macedonia"], 1915.9, 1918.8], [['Romania'], 1916.95, 1918.86], [['Ukraine', 'Belarus', 'Latvia', "Estonia"], 1918.2, 1918.86]];
    const WWII = [[['Germany', 'Austria'], 1938.2, 1945.35], [["Chequia"], 1939.2, 1945.36], [['Slovakia'], 1939.2, 1945.3], [["Italia"], 1939.0, 1944.6], [['Albania'], 1939.27, 1944.9], [['Poland'], 1939.72, 1945.1],
      [["Dinamarca", "Noruega"], 1940.27, 1945.35], [["Países Bajos", "Bélgica", "Luxemburgo"], 1940.37, 1944.75], [['France'], 1940.47, 1944.68], [["Hungría", 'Romania'], 1940.88, 1944.7], [['Bulgaria'], 1941.17, 1944.7],
      [["Serbia", "Croacia", "Eslovenia", "Bosnia y Herz.", "Montenegro", "Kosovo", "Macedonia", "Grecia"], 1941.3, 1944.85], [['Lithuania', 'Latvia', "Estonia", 'Belarus', 'Ukraine', "Moldavia"], 1941.5, 1944.5], [['Russia'], 1941.75, 1943.6],
      [['Libya'], 1939.0, 1943.1], [["Túnez"], 1942.88, 1943.37]];
    const spans = map.tiles.map(t => {
      const out = [];
      for (const [cs, a, b] of [...WWI, ...WWII]) if (cs.includes(t.country) && !(t.country === 'Russia' && (t.lon > 42 || t.lat > 60)) && !(t.country === 'Libya' && t.lon > 25)) out.push([a + 0.12 * lin(-10, 40, t.lon) * (t.country === 'Russia' ? 1 : 0.4), b - 0.15 * lin(-10, 40, t.lon)]);
      return out;
    });
    // the Caribbean and the canal: Puerto Rico from 1898, the Canal Zone from 1903 (the canal opens 1914)
    const sg = asm('convoys', root, { title: "Barcos a través del Atlántico", sub: "transportes de tropas 1917–18; pago al contado y Préstamo y Arriendo 1939–45" });
    const wwiF = fleet(sg, map, [[-74, 40.4], [-60, 42], [-40, 45], [-20, 47], [-4.6, 48.3]], 6, { name: "Transportes de tropas a Francia (AEF)" });
    const wwiiF = fleet(sg, map, [[-74, 40.4], [-58, 45], [-35, 52], [-15, 55], [-3.2, 53.5]], 6, { name: "Convoyes a Gran Bretaña" });
    const torchF = fleet(sg, map, [[-74, 40.4], [-50, 36], [-25, 34], [-7.6, 33.7]], 3, { name: "Convoyes al norte de África (1942)" });
    const cg = asm('canal', root, { title: "El Canal de Panamá", sub: "abierto el 15 de agosto de 1914" });
    const canalF = fleet(cg, map, [[-74, 40.4], [-73, 30], [-75, 18], [-79.9, 9.5], [-79.5, 8.6], [-90, 5]], 2, { name: "Barco a través del canal", pal: 'paper' });
    // 7.11: British ships buying for cash (dark), destroyers and Lend-Lease (red), US ships kept home (dark, idle)
    const lg = asm('lend', root, { title: "De la neutralidad al Préstamo y Arriendo", sub: "1935–41: lo que cruzó el Atlántico y en barcos de quién" });
    const cashF = fleet(lg, map, [[-74, 40.4], [-58, 45], [-35, 52], [-15, 54], [-3.2, 53.5]], 4, { name: "Barcos británicos: pago al contado", pal: 'dark' });
    const desF = fleet(lg, map, [[-66, 44.5], [-50, 50], [-30, 55], [-5, 56.5]], 3, { name: "50 destructores a cambio de bases", s: 0.45 });
    const llF = fleet(lg, map, [[-74, 40.4], [-56, 47], [-35, 54], [-14, 56], [-4.5, 55.8]], 6, { name: "Convoyes de Préstamo y Arriendo" });
    const idle = [0, 1, 2].map(k => { const s = ship(lg, { pal: 'dark', s: 0.45, masts: 1, name: "Barcos mercantes de EE. UU., fuera de las zonas de guerra" }); s.position.copy(map.P(-73.2 + 0.7 * k, 39.6 - 0.5 * k, -map.h)); s.traverse(o => { o.userData.home = null; }); return s; });
    const bases = [[-53.97, 47.3], [-64.75, 32.3], [-77.3, 25.0], [-76.8, 18.0], [-61.8, 17.1], [-61.0, 13.9], [-61.5, 10.6], [-58.2, 6.8]].map(([lo, la]) => popPin(lg, map, lo, la, { name: "Base arrendada a EE. UU. (1940)", s: 0.8 }));
    const charter = popPin(lg, map, -54, 47.6, { name: "La Carta del Atlántico, bahía de Placentia", pal: 'blue', s: 1.1 });
    // the strip under the map: 1890–1945, a marker for the year
    const tl = timeline(g, { at: [map.P(-36, 0).x, 0, map.P(-36, -1).z + 1.8], from: 1890, to: 1946, width: 24, step: 5, label: 10, name: "Cronología, 1890–1945" });
    const tg = asm('eras', root, { title: '1890–1945', sub: "dos guerras, dos eras de reforma, un auge y una depresión" });
    for (const [a, b, nm, row] of M.ERAS) tl.span(a, b, { pal: ['red', 'blue', 'dark'][row], row: row - 1, name: nm });
    const cur = part(tg, cyl(0.07, 0.6, 16), { pal: 'red', tone: 'hi', name: "El año" }); cur.userData.home = null;
    let year = 1890, date = 1935;
    labels.push(...tl.tickLabels().map(l => ({ ...l, at: on('cover', l.at) })),
      mark("Estados Unidos", on('cover', () => map.P(-98, 40, 0.5))), mark("Europa", on('cover', () => map.P(14, 58, 0.5))),
      mark("Canal de Panamá", on('cover', () => year > 1903.9 ? map.P(-80, 8, 0.4) : null)), mark('Puerto Rico', on('cover', () => year > 1898.5 ? map.P(-66, 19.5, 0.4) : null)),
      { cls: 'vec red', html: '', at: on('cover', () => cur.position.clone().add(V(0, 0.55, 0))), text: () => `${Math.floor(year)}` },
      mark('cash-and-carry', on('lend', () => date > 1939.84 && date < 1941.3 ? map.P(-32, 50.5, 0.6) : null)),
      mark('Lend-Lease', on('lend', () => date > 1941.3 ? map.P(-28, 58, 0.6) : null)),
      mark("bases a cambio de destructores", on('lend', () => date > 1940.67 ? map.P(-66, 27, 0.5) : null)),
      mark("Carta del Atlántico", on('lend', () => date > 1941.62 ? map.P(-54, 49.5, 0.6) : null)),
      mark("La Europa del Eje", on('lend', () => date > 1940.5 ? map.P(12, 49, 0.6) : null)));
    ups.push((s, look) => {
      const cv = look.cover || 0, ld = look.lend || 0, which = ld > cv ? 'lend' : 'cover';
      year = M.coverYear(s.c); date = M.lendDate(s.c);
      const t = which === 'cover' ? year : date, w = Math.max(cv, ld);
      usL.all(w);
      prL.set(x => w * (x.country === 'Puerto Rico' ? ramp(t, 1898.56, 0.5) : 0.6 * ramp(t, 1903.88, 0.6)));
      cubaL.set(() => w * ramp(t, 1898.62, 0.5) * (1 - ramp(t, 1934.4, 0.6)));
      enL.set(x => w * held(spans[x.i], t, 0.35));
      // the strip and its marker rise out of the page with the cover's look, and flatten away after it
      cur.position.copy(tl.X(Math.min(year, 1946), 0.3)); cur.scale.setScalar(Math.max(cv, 1e-3)); cur.visible = cv > 0.01;
      tl.group.scale.y = Math.max(cv, 1e-3); tl.group.visible = cv > 0.01;
      const u = M.runU(s.c, M.COVER.run, 0.3), lap = u * 4;
      // the cover: a fleet sails only while its war (or the canal) is on; under the lend look, the 1939–41 ships
      wwiF.set(lap, cv * ramp(year, 1917.45, 0.15) * (1 - ramp(year, 1918.95, 0.1)));
      wwiiF.set(lap, Math.max(cv * ramp(year, 1941.95, 0.15) * (1 - ramp(year, 1945.4, 0.1)), ld * ramp(date, 1941.93, 0.04)));
      torchF.set(lap, cv * ramp(year, 1942.75, 0.1) * (1 - ramp(year, 1943.5, 0.2)));
      canalF.set(lap / 2, cv * ramp(year, 1914.6, 0.2));
      const lu = M.runU(s.c, M.LEND.run, 0.3) * 8;
      cashF.set(lu, ld * ramp(date, 1939.84, 0.1) * (1 - ramp(date, 1941.25, 0.1)));
      desF.set(lu / 2, ld * ramp(date, 1940.67, 0.05) * (1 - ramp(date, 1941.0, 0.1)));
      llF.set(lu, ld * ramp(date, 1941.19, 0.08));
      idle.forEach((x, k) => { const v = ld * (1 - ramp(date, 1939.8, 0.15)); x.visible = v > 0.01; x.scale.setScalar(Math.max(v, 1e-3)); x.position.y = map.P(0, 0).y - map.h + 0.02 * Math.sin(TAU * (lu + k / 3)); });
      bases.forEach((b, k) => b.pop(ld * ramp(date, 1940.67 + k * 0.012, 0.05)));
      charter.pop(ld * ramp(date, 1941.62, 0.04));
      map.flush();
    });
  }

  // ======================= 7.2 the debate: a balance, and the Senate's vote =======================
  {
    const X = ST.debate, bg = asm('balance', root, { title: "El debate sobre el imperio", sub: "los argumentos a favor y en contra, 1898–99" });
    part(bg, box(5.6, 0.25, 2.2, 0.06), { pal: 'base', tone: 'mid', name: "Base", pos: [X, 0.125, 0] });
    part(bg, cyl(0.16, 4.2, 24), { pal: 'dark', tone: 'mid', name: "Poste", pos: [X, 2.35, 0] });
    const piv = new THREE.Group(); piv.position.set(X, 4.45, 0); bg.add(piv);
    part(piv, box(7.2, 0.16, 0.3, 0.05), { pal: 'ink', tone: 'mid', name: "Viga" });
    part(piv, new THREE.SphereGeometry(0.2, 20, 14), { pal: 'dark', tone: 'mid', name: "Pivote" });
    const pans = [-1, 1].map(sx => {
      const p = new THREE.Group(); bg.add(p);
      const pg = asm(sx < 0 ? 'pro' : 'con', root, sx < 0 ? { title: "Los imperialistas", sub: "Mahan, Roosevelt, Lodge, Beveridge, Strong" } : { title: "Los antiimperialistas", sub: "la Liga Antiimperialista: Twain, Carnegie, Addams, Schurz" });
      part(p, cyl(1.35, 0.12, 40), { pal: sx < 0 ? 'red' : 'blue', tone: 'mid', name: sx < 0 ? "La bandeja de los imperialistas" : "La bandeja de los antiimperialistas" });
      for (const a of [0, 1, 2]) { const r = rod(p, { r: 0.018, pal: 'dark', name: "Cadena" }); r.userData.a = a; }
      const items = (sx < 0 ? M.PRO : M.CON).map(([nm, why, w], k) => { const m = part(pg, box(0.9 * Math.sqrt(w), 0.42 * w, 0.8, 0.05), { pal: sx < 0 ? 'red' : 'blue', tone: 'mid', name: `${nm}: ${why}` }); m.userData.home = null; return { m, w, k }; });
      return { p, sx, items, chains: p.children.filter(o => o.userData.a !== undefined) };
    });
    // the Senate, 6 February 1899: 84 seats in a half-ring; yeas red, nays blue; 56 needed
    const sg = asm('senate', root, { title: "El Senado vota el Tratado de París", sub: `6 de febrero de 1899: ${M.TREATY.yea}–${M.TREATY.nay}, se necesitaban ${M.TREATY_NEED}` });
    const nT = M.TREATY.yea + M.TREATY.nay, yea = crowd(sg, M.TREATY.yea, { pal: 'red', tone: 'mid', name: "Sí", o: [X, 0, 4.2], r: 5 }), nay = crowd(sg, M.TREATY.nay, { pal: 'blue', tone: 'mid', name: "No", o: [X, 0, 4.2], r: 5 });
    const seat = k => { const row = k % 3, i = Math.floor(k / 3), n = Math.ceil(nT / 3), a = Math.PI * (0.06 + 0.88 * i / (n - 1)), r = 2.2 + row * 0.55; return [X - r * Math.cos(a), 0, 3.0 + r * Math.sin(a) * 0.75]; };
    part(sg, box(5.9, 0.08, 2.8, 0.04), { pal: 'board', tone: 'faint', name: "Pleno del Senado", pos: [X, 0.04, 4.35] });
    const needle = part(sg, box(0.05, 0.5, 0.05, 0.01), { pal: 'ink', tone: 'hi', name: "Dos tercios" }); needle.position.set(...seat(M.TREATY_NEED - 1)).add(V(0, 0.3, 0));
    let du = 0, last = '', swap = false;
    labels.push(mark('imperialists', () => pans[0].p.position.clone().add(V(-0.2, -0.55, 1.3))), mark('anti-imperialists', () => pans[1].p.position.clone().add(V(0.2, -0.55, 1.3))),
      mark("dos tercios", () => du > 0.6 ? needle.position.clone().add(V(0, 0.45, 0)) : null),
      { cls: 'vec grey', html: '', at: () => du < 0.6 && last && !swap ? V(X, 5.5, 0) : null, text: () => last });
    ups.push(s => {
      const u = du = M.debateU(s.c), e = ends(u, 0.04);
      // ten blocks drop in turn, imperialists first; the beam tips toward the heavier pan
      let wl = 0, wr = 0; last = ''; swap = false;
      const all = [];
      M.PRO.forEach((_, k) => all.push([0, k])); M.CON.forEach((_, k) => all.push([1, k]));
      all.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
      const drop = all.map((x, j) => smooth(0.04 + j * 0.052, 0.04 + j * 0.052 + 0.045, u));
      all.forEach(([side, k], j) => { const w = (side ? M.CON : M.PRO)[k][2] * drop[j]; if (side) wr += w; else wl += w; if (drop[j] > 0.85 && u < 0.6) last = (side ? M.CON : M.PRO)[k][1]; if (drop[j] > 0.3 && drop[j] <= 0.85) swap = true; });   // hidden while the next block falls, so the text changes unseen
      const ang = 0.16 * Math.tanh((wl - wr) * 1.4) * e;
      piv.rotation.z = ang;
      pans.forEach(({ p, sx, items, chains }) => {
        const end = V(sx * 3.4 * Math.cos(ang), 4.45 + sx * 3.4 * Math.sin(ang), 0).add(V(X, 0, 0)), base = end.clone().add(V(0, -2.2, 0));
        p.position.copy(base);
        chains.forEach((c, a) => { const q = TAU * a / 3; setRod(c, V(Math.cos(q) * 1.25, 0.05, Math.sin(q) * 1.25), V(end.x - base.x, 2.2, 0)); });
        items.forEach(({ m, w, k }) => {
          const j = all.findIndex(x => x[0] === (sx < 0 ? 0 : 1) && x[1] === k), d = drop[j];
          const tx = (k % 3 - 1) * 0.85, tz = (Math.floor(k / 3) - 0.5) * 0.8, ty = 0.06 + 0.21 * w + (k >= 3 ? 0.0 : 0);
          const sc = smooth(0, 0.25, d) * e;
          m.visible = sc > 0.01; m.scale.setScalar(Math.max(sc, 1e-3));
          m.position.set(base.x + tx, base.y + ty + 3.2 * (1 - d) * (1 - d), tz);
        });
      });
      // the vote, after the arguments
      const v = smooth(0.62, 0.8, u) * e, ny = Math.round(v * M.TREATY.yea), nn = Math.round(v * M.TREATY.nay);
      yea.begin(); for (let k = 0; k < ny; k++) { const [x, y, z] = seat(k); yea.put(x, y + 0.08, z, 1.6); } yea.end();
      nay.begin(); for (let k = 0; k < nn; k++) { const [x, y, z] = seat(M.TREATY.yea + k); nay.put(x, y + 0.08, z, 1.6); } nay.end();
      needle.scale.y = Math.max(smooth(0.3, 0.6, v), 1e-3); needle.visible = v > 0.3;
    });
  }

  // ======================= North America: 7.3 (the Caribbean, 1898), 7.6 (the Great Migration), 7.12 (the West) =======================
  {
    const A = MAPAT.na, g = asm('namap', root, { title: "América del Norte", sub: "y el Caribe" });
    const map = hexMap(g, A.key, { at: A.at, width: A.width, graticule: 5 });
    // ---- 7.3: Cuba and Puerto Rico, Spanish (blue) then American (red); Cuba independent under the Platt Amendment (dark)
    const wg = asm('war98', root, { title: "La guerra en el Caribe, 1898", sub: "Cuba y Puerto Rico" });
    const usNa = map.layer(wg, { where: t => t.country === 'USA', pal: 'red', name: "Estados Unidos", lift: 0.04 });
    const spain = map.layer(wg, { where: cnt('Cuba', 'Puerto Rico'), pal: 'blue', name: "Las colonias de España", lift: 0.12 });
    const usC = map.layer(wg, { where: cnt('Cuba', 'Puerto Rico'), pal: 'red', name: "Tomado por EE. UU.", lift: 0.16 });
    const cubaI = map.layer(wg, { where: cnt('Cuba'), pal: 'dark', name: "Cuba, independiente (1902) bajo la Enmienda Platt", lift: 0.1 });
    const prG = M.EV98.find(e => e[2] === 'pr')[3];
    const sh = asm('fleets98', root, { title: "Las flotas y el ejército, 1898", sub: "El bloqueo de Sampson, el V Cuerpo de Shafter, la escuadra de Cervera" });
    const shafter = ship(sh, { pal: 'red', s: 0.5, name: "V Cuerpo de Shafter, desde Tampa" }), sampson = ship(sh, { pal: 'red', s: 0.5, name: "Escuadra de Sampson" }), cervera = ship(sh, { pal: 'blue', s: 0.5, name: "Escuadra de Cervera (España)" }), miles = ship(sh, { pal: 'red', s: 0.45, name: "Expedición de Miles a Puerto Rico" });
    [shafter, sampson, cervera, miles].forEach(x => x.traverse(o => { o.userData.home = null; }));
    // each voyage a dated route, drawn behind its ship as it sails: [[date, lon, lat], …]
    const voyage = (m, g, pts, pal) => { const r = m.growRoute(sh, pts.map(p => [p[1], p[2]]), { pal, r: 0.022, lift: 0.015, name: "Ruta: " + g.children[0].userData.part }); return { g, r, ds: pts.map(p => p[0]) }; };
    const shP = voyage(map, shafter, [[D(1898, 6, 14), -82.5, 27.6], [D(1898, 6, 18), -83.2, 24.0], [D(1898, 6, 21), -77, 20.6], [D(1898, 6, 22), -75.6, 19.75]], 'red');
    const saP = voyage(map, sampson, [[D(1898, 4, 22), -81.8, 24.4], [D(1898, 4, 28), -82.3, 23.4], [D(1898, 5, 28), -79, 21.6], [D(1898, 6, 1), -75.9, 19.75]], 'red');
    const ceP = voyage(map, cervera, [[D(1898, 5, 10), -61, 15.5], [D(1898, 5, 15), -68, 16.2], [D(1898, 5, 19), -75.85, 19.95]], 'blue');
    const miP = voyage(map, miles, [[D(1898, 7, 21), -75.15, 19.9], [D(1898, 7, 23), -71, 18.9], [D(1898, 7, 25), -66.95, 17.85]], 'red');
    const pins98 = M.EV98.filter(e => e[3] && e[3][0] < -60).map(e => [e[0], popPin(wg, map, e[3][0], e[3][1], { name: e[1], pal: e[2] === 'maine' ? 'ink' : 'red', s: 0.9 })]);
    // ---- the Pacific inset: the Philippines (Spanish → revolutionaries → American), Guam, Hawaii, Wake
    const P = MAPAT.pin, pg = asm('pac98', root, { title: "La guerra en el Pacífico, 1898–1902", sub: "La bahía de Manila, Guam, Hawái y la guerra filipino-estadounidense" });
    const pm = hexMap(pg, P.key, { at: P.at, width: P.width, crop: P.crop, graticule: 10 });
    const MAN = [120.98, 14.6];
    const phSp = pm.layer(pg, { where: cnt('Philippines'), pal: 'blue', name: "Filipinas española", lift: 0.12 });
    const phRev = pm.layer(pg, { where: cnt('Philippines'), pal: 'dark', name: "En poder de los revolucionarios de Aguinaldo", lift: 0.12 });
    const phUS = pm.layer(pg, { where: cnt('Philippines'), pal: 'red', name: "En poder del Ejército de EE. UU.", lift: 0.16 });
    const hiL = pm.layer(pg, { where: st('HI'), pal: 'red', name: "Hawái (anexado el 7 de julio de 1898)", lift: 0.14 });
    const dist = t => Math.hypot(t.lon - MAN[0], t.lat - MAN[1]), dMax = Math.max(...pm.tiles.filter(cnt('Philippines')).map(dist));
    const guam = isle(pg, pm, 144.8, 13.45, { pal: 'blue', name: "Guam" }), guamR = isle(pg, pm, 144.8, 13.45, { pal: 'red', name: "Guam (de EE. UU. desde el 20 de junio de 1898)" });
    const hawI = isle(pg, pm, 202.0, 21.4, { pal: 'red', name: "Hawái" }), hawD = isle(pg, pm, 202.0, 21.4, { pal: 'dark', name: "La República de Hawái (desde 1894)" });
    const wake = isle(pg, pm, 166.6, 19.3, { pal: 'red', name: "Isla Wake (reclamada en enero de 1899)", s: 0.6 });
    const dewey = ship(pg, { pal: 'red', s: 0.32, name: "Escuadra Asiática de Dewey" }); dewey.traverse(o => { o.userData.home = null; });
    const deP = { g: dewey, r: pm.growRoute(pg, [[114.4, 22.2], [118.2, 19.2], [119.5, 16.5], [120.75, 14.55]], { pal: 'red', r: 0.02, lift: 0.015, name: "Ruta: Dewey desde Hong Kong" }), ds: [D(1898, 4, 27), D(1898, 4, 28.5), D(1898, 4, 30), D(1898, 5, 1)] };
    const manPin = popPin(pg, pm, 120.85, 14.55, { name: "Bahía de Manila, 1 de mayo de 1898", s: 0.6 });
    let t98 = 1898;
    labels.push(mark('Cuba', on('w98', () => map.P(-79.5, 22.6, 0.5))), mark('Puerto Rico', on('w98', () => map.P(-66.5, 18.9, 0.5))), mark("La Habana", on('w98', () => map.P(-82.35, 23.4, 0.7))),
      mark("Santiago", on('w98', () => map.P(-75.8, 19.6, 0.7))), mark("Tampa", on('w98', () => map.P(-82.4, 28.3, 0.5))),
      mark('Philippines', on('w98', () => pm.P(131.0, 12.6, 0.4))), mark("Guam", on('w98', () => pm.P(144.8, 14.6, 0.4))), mark("Hawái", on('w98', () => pm.P(201, 22.8, 0.4))),
      mark("Manila", on('w98', () => pm.P(117.4, 14.4, 0.4))), mark("Wake", on('w98', () => t98 > 1899.02 ? pm.P(166.6, 20.5, 0.3) : null)));

    // ---- 7.6: the Great Migration, from the rural South to northern cities (red people)
    const mg = asm('migration', root, { title: "La Gran Migración", sub: `unos ${M.MIGR.first / 1e6} millones de afroamericanos del sur se mudaron al norte y al oeste, 1910–40` });
    const southL = map.layer(mg, { where: st('MS', 'AL', 'GA', 'SC', 'LA', 'AR', 'TN', 'NC', 'VA', 'FL', 'TX'), pal: 'dark', name: "La antigua Confederación: Jim Crow, aparcería, el picudo del algodón", lift: 0.04 });
    const cityL = map.layer(mg, { where: t => M.NORTH.some(([, lo, la]) => Math.hypot(t.lon - lo, t.lat - la) < 0.55), pal: 'red', name: "Ciudades industriales del norte", lift: 0.24 });
    const NM = 150, ppl = crowd(mg, NM, { pal: 'red', tone: 'mid', name: "Migrantes", o: map.P(-84, 37).toArray(), r: 12 });
    const paths = Array.from({ length: NM }, (_, k) => {
      const o = M.SOUTH[k % M.SOUTH.length], d = M.NORTH[(k * 7 + Math.floor(k / M.SOUTH.length)) % M.NORTH.length];
      const a = map.P(o[0] + (rand() - 0.5) * 1.5, o[1] + (rand() - 0.5) * 1.2, 0), b = map.P(d[1], d[2], 0), m = a.clone().lerp(b, 0.5).add(V((rand() - 0.5) * 1.2, 0.5, 0));
      return { c: new THREE.QuadraticBezierCurve3(a, m, b), ph: rand(), sp: 1 + (rand() * 2 | 0) };
    });
    const mPins = M.NORTH.map(([nm, lo, la]) => map.pin(mg, lo, la, { name: nm, s: 0.8 }));
    // Mexicans crossing to the Southwest (dark), fewer and on their own roads
    const NX = 28, mex = crowd(mg, NX, { pal: 'dark', tone: 'mid', name: "Migrantes mexicanos, a las granjas y los ferrocarriles del suroeste", o: map.P(-104, 29).toArray(), r: 10 });
    const mexP = Array.from({ length: NX }, (_, k) => { const o = M.MEX.from[k % M.MEX.from.length], d = M.MEX.to[(k * 3 + (k >> 2)) % M.MEX.to.length];
      const a = map.P(o[0] + (rand() - 0.5), o[1] + (rand() - 0.5), 0), b = map.P(d[0] + (rand() - 0.5) * 0.6, d[1] + (rand() - 0.5) * 0.5, 0);
      return { c: new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).add(V(0, 0.4, 0)), b), ph: rand() }; });
    let myear = 1910;
    labels.push(...M.NORTH.slice(0, 4).map(([nm, lo, la]) => mark(nm, on('migr', () => map.P(lo + (nm === 'New York' ? 1.2 : 0), la + 0.9, 0.6)))),
      mark("el Sur", on('migr', () => map.P(-87.5, 31.5, 0.4))), mark("de México, al suroeste", on('migr', () => map.P(-101.5, 27.2, 0.4))));
    // ---- 7.12: the West Coast exclusion zone, the ten camps, and war production
    const xg = asm('exclusion', root, { title: "Orden Ejecutiva 9066", sub: `19 de febrero de 1942: unos ${M.EO9066.n.toLocaleString('en-US')} japoneses estadounidenses fueron expulsados` });
    const zone = map.layer(xg, { where: t => (t.state === 'CA') || ((t.state === 'WA' || t.state === 'OR') && t.lon < -120.8) || (t.state === 'AZ' && t.lat < 33.6), pal: 'red', name: "La zona de exclusión", lift: 0.06 });
    const cg = asm('camps', root, { title: "Los diez campos de la War Relocation Authority", sub: "barracones tras alambre de púas, 1942–46" });
    // each camp: rows of tar-paper barracks and a guard tower
    const camps = M.CAMPS.map(([nm, lo, la]) => {
      const c = new THREE.Group(); c.position.copy(map.P(lo, la)); cg.add(c); c.userData.home = null;
      for (let i = 0; i < 3; i++) { const h = house(c, { pal: 'paper', roof: 'red', name: `${nm}: barracones`, w: 0.42, d: 0.12, h: 0.1, ex: [0, 0.2, 0] }); h.position.set(-0.05, 0, -0.17 + i * 0.17); }
      part(c, cyl(0.014, 0.42, 6), { pal: 'dark', tone: 'mid', name: `${nm}: torre de vigilancia`, pos: [0.3, 0.21, 0.2], ex: [0, 0.3, 0] });
      part(c, box(0.1, 0.06, 0.1, 0.01), { pal: 'dark', tone: 'mid', name: `${nm}: torre de vigilancia`, pos: [0.3, 0.44, 0.2], ex: [0, 0.3, 0] });
      return c;
    });
    const NJ = 120, jp = crowd(xg, NJ, { pal: 'paper', tone: 'mid', name: "Japoneses estadounidenses (dos tercios ciudadanos de EE. UU.)", o: map.P(-117, 39).toArray(), r: 10 });
    const jpPath = Array.from({ length: NJ }, (_, k) => { const o = M.COAST[k % M.COAST.length], c = M.CAMPS[(k * 3 + (k / M.COAST.length | 0)) % M.CAMPS.length]; return { a: map.P(o[0] - 0.3 + rand() * 0.4, o[1] + (rand() - 0.5) * 0.8), b: map.P(c[1] + (rand() - 0.5) * 0.6, c[2] + (rand() - 0.5) * 0.5), d: rand() * 0.25 }; });
    const bP = map.P(-112.5, 51.5);
    const B = graphBoard(root, { at: [bP.x - 3.3 - 1939.5 * 1.05, 0.6, bP.z - 1.4], x: [1939.5, 1945.5], y: [0, 100], unit: [1.05, 0.042], grid: [1, 20], ticks: [1, 20] });
    const pg2 = asm('planes', root, { title: "Aviones militares fabricados", sub: `${M.PLANES_TOTAL.toLocaleString('en-US')} en 1940–45 (miles por año)` });
    const pb = bars(B, pg2, M.PLANES.length, { pal: 'red', name: "Aviones fabricados ese año (miles)", depth: 0.14 });
    let wyear = 1940;
    labels.push(...B.tickLabels({ xName: 'year', yName: "aviones fabricados (miles)" }).map(l => ({ ...l, html: l.cls === 'tick' && /^\d{4}$/.test(l.html) === false && l.html.includes('.') ? '' : l.html, at: on('west', l.at) })),
      // each year's count over its bar once it is built
      ...M.PLANES.map(([y, n]) => mark(`${Math.round(n / 1000)}k`, on('west', () => wyear > y + 0.3 ? B.P(y, n / 1000 + 7) : null), 'tick')),
      mark("zona de exclusión", on('west', () => map.P(-125.6, 36.2, 0.5))), ...M.CAMPS.filter((_, k) => [0, 1, 4, 6, 8].includes(k)).map(([nm, lo, la]) => mark(nm, on('west', () => map.P(lo, la + 0.8, 0.5)))));

    ups.push((s, look) => {
      const w98 = look.w98 || 0, mi = look.migr || 0, we = look.west || 0;
      // 7.3
      const t = t98 = M.war98Date(s.c), on98 = w98 > 0.02, k98 = on98 ? w98 : 0;
      usNa.all(0.6 * k98);
      // Cuba changes hands from the east: Santiago surrenders on 17 July, the west after the armistice of 12 August
      const cubaD = x => D(1898, 7, 17) + (D(1898, 8, 12) - D(1898, 7, 17)) * lin(-75.5, -84.5, x.lon), prD = x => D(1898, 7, 25) + 0.05 * lin(-67.3, -65.5, x.lon);
      spain.set(x => k98 * (1 - ramp(t, x.country === 'Cuba' ? cubaD(x) : prD(x), 0.03)));
      usC.set(x => k98 * (x.country === 'Cuba' ? ramp(t, cubaD(x), 0.03) * (1 - ramp(t, D(1902, 5, 20), 0.12)) : ramp(t, prD(x), 0.03)));
      cubaI.set(() => k98 * ramp(t, D(1902, 5, 20), 0.12));
      // a ship grows in as it sails, rides its route turned along it, and sinks or shrinks away after
      const sail = (v, a, b, sunk = false) => {
        const p = progress(v.ds, t), sc = k98 * ramp(t, a - 0.012, 0.012) * (1 - ramp(t, b - 0.012, 0.012));
        v.r.set(p * k98); v.g.visible = sc > 0.01; if (!v.g.visible) return;
        v.g.scale.setScalar(sc); v.g.position.copy(v.r.at(p)); face(v.g, v.r.at(Math.max(p - 0.01, 0)), v.r.at(Math.min(p + 0.01, 1)));
        if (sunk) v.g.position.y -= 0.6 * ramp(t, D(1898, 7, 3), 0.02);
      };
      sail(shP, D(1898, 6, 14), D(1898, 7, 20)); sail(saP, D(1898, 4, 22), D(1898, 8, 15)); sail(ceP, D(1898, 5, 10), D(1898, 7, 5), true); sail(miP, D(1898, 7, 21), D(1898, 8, 20));
      for (const [d, p] of pins98) p.pop(k98 * ramp(t, d, 0.03));
      // the Philippines: revolutionaries spread from Cavite (June–August 1898); the US Army spreads from Manila (1899–1902)
      phSp.set(x => k98 * (1 - ramp(t, D(1898, 6, 12) + 0.18 * dist(x) / dMax, 0.03)));
      phRev.set(x => k98 * ramp(t, D(1898, 6, 12) + 0.18 * dist(x) / dMax, 0.03) * (1 - ramp(t, D(1899, 2, 10) + 3.2 * Math.pow(dist(x) / dMax, 0.8), 0.06)));
      phUS.set(x => k98 * (ramp(t, D(1899, 2, 10) + 3.2 * Math.pow(dist(x) / dMax, 0.8), 0.06) + (dist(x) < 0.35 ? ramp(t, D(1898, 8, 13), 0.02) : 0)));
      hiL.set(() => k98 * ramp(t, D(1898, 7, 7), 0.04));
      guam.show(k98 * (1 - ramp(t, D(1898, 6, 20), 0.04))); guamR.show(k98 * ramp(t, D(1898, 6, 20), 0.04));
      hawD.show(k98 * (1 - ramp(t, D(1898, 7, 7), 0.04))); hawI.show(k98 * ramp(t, D(1898, 7, 7), 0.04));
      wake.show(k98 * ramp(t, D(1899, 1, 17), 0.03));
      sail(deP, D(1898, 4, 27), 9999);
      manPin.pop(k98 * ramp(t, D(1898, 5, 1), 0.03));
      pm.flush();
      // 7.6
      const yr = myear = M.migrYear(s.c), uu = M.runU(s.c, M.MIGR.run, 0.4);
      // the cities rise as they fill: Chicago's Black population grew about sixfold, 1910–40
      southL.all(mi > 0.02 ? 0.5 * mi : 0); cityL.all(mi > 0.02 ? mi * (0.45 + 0.9 * smooth(1910, 1940, yr)) : 0);
      mPins.forEach(p => { p.visible = mi > 0.01; p.scale.setScalar(Math.max(mi, 1e-3)); });
      ppl.begin();
      if (mi > 0.02) for (const p of paths) { const w = frac(uu * p.sp * 2 + p.ph), sc = 1.1 * smooth(0, 0.08, w) * (1 - smooth(0.9, 1, w)); p.c.getPoint(w, T1); ppl.put(T1.x, T1.y, T1.z, 0.5 * sc * mi); }
      ppl.end();
      mex.begin();
      if (mi > 0.02) for (const p of mexP) { const w = frac(uu * 2 + p.ph), sc = smooth(0, 0.1, w) * (1 - smooth(0.88, 1, w)); p.c.getPoint(w, T1); mex.put(T1.x, T1.y, T1.z, 0.5 * sc * mi); }
      mex.end();
      // 7.12
      const wy = wyear = M.mobYear(s.c);
      zone.all(we * ramp(wy, 1942.15, 0.2) * (1 - ramp(wy, 1945.0, 0.3)));
      camps.forEach((h, k) => { const v = we * ramp(wy, 1942.35 + k * 0.03, 0.12) * (1 - ramp(wy, 1945.75 + k * 0.02, 0.15)); h.visible = v > 0.01; h.scale.setScalar(Math.max(v, 1e-3)); });
      jp.begin();
      if (we > 0.02) for (const p of jpPath) {
        const go = smooth(1942.25 + p.d * 0.5, 1942.75 + p.d * 0.5, wy), back = smooth(1945.0 + p.d, 1945.7 + p.d, wy), w = go * (1 - back);
        T1.copy(p.a).lerp(p.b, w); T1.y += 0.35 * Math.sin(Math.PI * w);
        jp.put(T1.x, T1.y, T1.z, 0.45 * we * ramp(wy, 1941.95, 0.15));
      }
      jp.end();
      B.group.visible = we > 0.01; B.group.scale.y = Math.max(we, 1e-3);   // the board stands up out of the ground with the page
      pb.set(we > 0.01 ? M.PLANES.map(([y, n]) => [y - 0.36, y + 0.36, n / 1000 * smooth(y - 0.6, y + 0.3, wy) * we]) : []);
      map.flush();
    });
  }

  // ======================= 7.4 the Progressives: 1900–1920, what passed =======================
  // Three lanes behind a timeline (cities and states, Congress, amendments); each reform drops into its lane on its date,
  // reforms passed together stack. In front, the presidents, the one in office raised. The 1912 election stands behind
  // and rises as the year comes round.
  {
    const X = ST.prog, W = 18, TZ = 2.5, tl = timeline(root, { at: [X, 0, TZ], from: 1900, to: 1921, width: W, step: 1, label: 5, name: "Cronología, 1900–1921" });
    const LZ = [0.9, -1.5, -3.9], LH = [0.8, 1.0, 1.5];   // lane z, block height per lane
    const rows = [["ciudades y estados", 'dark', 'local', "Ciudades y estados", "la Idea de Wisconsin, comisiones, la iniciativa, el referéndum y la revocación"], ["Congreso", 'blue', 'laws', "Congreso", "regulación: ferrocarriles, alimentos y medicamentos, bancos, monopolios"], ['amendments', 'red', 'amend', "Cuatro enmiendas", "de la 16.ª a la 19.ª, 1913–20"]];
    const groups = rows.map(([, , key, title, sub]) => asm(key, root, { title, sub }));
    rows.forEach((r, k) => part(root, box(W + 3.6, 0.04, 1.6, 0.02), { pal: 'board', tone: 'faint', name: `${r[3]}: el carril`, pos: [X + 1.6, 0.02, LZ[k]] }));
    // in date order; a block within a block's width of an earlier one in its lane sits on top of it
    const order = M.REFORMS.map((r, i) => i).sort((i, j) => M.REFORMS[i][0] - M.REFORMS[j][0]);
    const blocks = [], BW = 0.5;
    for (const i of order) {
      const [d, nm, row, what] = M.REFORMS[i], x = tl.X(d).x, h = LH[row];
      const under = blocks.filter(b => b.row === row && Math.abs(b.x - x) < BW + 0.06);
      const m = part(groups[row], box(BW, h, 0.62, 0.04), { pal: rows[row][1], tone: 'mid', name: `${nm}: ${what}` });
      m.userData.home = null;
      blocks.push({ m, d, row, h, nm, x, base: under.reduce((a, b) => a + b.h, 0), under, k: blocks.filter(b => b.row === row && !b.under.length).length });
    }
    // the presidents, a strip in front of the timeline; the one in office lifts
    const PR = M.PRES.map(([d, nm], k) => [Math.max(d, 1900), Math.min((M.PRES[k + 1] || [1921])[0], 1921), nm]).filter(([a, b]) => b > a);
    const pg = asm('presProg', root, { title: "Los presidentes", sub: "McKinley, Theodore Roosevelt, Taft, Wilson" });
    const pres = PR.map(([a, b, nm], k) => { const m = part(pg, box((b - a) * tl.u - 0.04, 0.1, 0.36, 0.02), { pal: k % 2 ? 'base' : 'paper', tone: 'mid', name: nm }); m.userData.home = null; return { m, a, b, nm, x: (tl.X(a).x + tl.X(b).x) / 2 }; });
    // the 1912 election, on a board that rises behind the early lanes as the election comes round
    const EG = new THREE.Group(); EG.position.set(X - 4.6, 1.2, -5.4); root.add(EG);
    const B = graphBoard(EG, { at: [-3.4, 0, 0], x: [0, 4], y: [0, 7], unit: [1.7, 0.36], grid: [0, 1], ticks: [1, 1] });
    const eg = asm('e1912', EG, { title: "La elección de 1912", sub: "voto popular, millones: cuatro candidatos que se decían reformistas" });
    const ew = bars(B, eg, 1, { pal: 'red', name: "Voto popular de Wilson (millones)" }), eb = bars(B, eg, 3, { pal: 'dark', name: "Voto popular (millones)" });
    const EP = (x, y) => B.P(x, y).multiplyScalar(EG.scale.x).add(EG.position);
    const cur = part(root, box(0.04, 0.05, 7.2, 0.01), { pal: 'ink', tone: 'hi', name: "El año" }); cur.userData.home = null;
    let yr = 1900, es = 0;
    const latest = (y = yr) => { let r = null; for (const b of blocks) if (b.d <= y && (!r || b.d > r.d)) r = b; return r; };
    // the caption lags half a year: it fades out as a new reform lands, and back in with the new text
    const LAG = 0.5, cap = () => latest(yr - LAG);
    const shown = b => ramp(yr, b.d, 0.35) > 0.6;
    labels.push(...tl.tickLabels(), ...rows.map(([nm], k) => mark(nm, () => V(X + W / 2 + 1.7, 0.1, LZ[k]))),
      // each block's name in front of it, every other one a line lower so close neighbours don't collide; a block
      // stacked on another is named on top
      ...blocks.map(b => ({ cls: 'tick', html: b.nm, at: () => shown(b) ? (b.under.length ? V(b.x, b.base + b.h + 0.25, LZ[b.row]) : V(b.x, 0.05, LZ[b.row] + 0.5 + (b.k % 2) * 0.4)) : null })),
      ...pres.map((p, k) => ({ cls: 'tick', html: p.nm, at: () => V(p.x, 0.05, TZ + 0.95 + (k % 2) * 0.3) })),
      { cls: 'vec red', html: '', at: () => V(tl.X(yr).x, 0.1, TZ + 1.75), text: () => `${Math.floor(yr)}` },
      { cls: 'vec grey', html: '', at: () => cap() && cap() === latest() ? V(X + 3.6, 3.6, -5.2) : null, text: () => { const r = cap(); return r ? `${Math.floor(r.d)}: ${M.REFORMS.find(x => x[1] === r.nm)[3]}` : ''; } },
      ...M.E1912.map(([nm, v], k) => mark(nm.split(' (')[0].replace('T. Roosevelt', 'TR'), () => es > 0.95 ? EP(k + 0.5, 0).add(V(0, -0.32, 0)) : null, 'tick')),
      ...M.E1912.map(([, v], k) => mark(pct(v / M.E1912_TOTAL), () => es > 0.95 && yr > 1913 ? EP(k + 0.5, v / 1e6 + 0.7) : null, 'tick')),
      mark('1912', () => es > 0.95 ? EP(2, 7.4) : null, 'board'));
    ups.push(s => {
      yr = M.progYear(s.c);
      for (const b of blocks) {
        // drops from above and settles; the one under it has landed first
        const u = ramp(yr, b.d, 0.35), sc = smooth(0, 0.3, u);
        b.m.visible = sc > 0.01; if (!b.m.visible) continue;
        b.m.scale.setScalar(Math.max(sc, 1e-3)); b.m.position.set(b.x, b.base + b.h / 2 + 2.4 * (1 - u) * (1 - u), LZ[b.row]);
      }
      for (const p of pres) { const on = ramp(yr, p.a, 0.12) * (1 - ramp(yr, p.b, 0.12)); p.m.position.set(p.x, 0.05 + 0.12 * on, TZ + 0.55); p.m.scale.y = 1 + 1.4 * on; }
      cur.position.set(tl.X(yr).x, 0.06, -1.25);
      es = smooth(1912.3, 1912.75, yr); EG.scale.setScalar(Math.max(es, 1e-3)); EG.visible = es > 0.01;
      const g = smooth(1912.8, 1913.15, yr);
      ew.set([[0.15, 0.85, M.E1912[0][1] / 1e6 * g]]);
      eb.set(M.E1912.slice(1).map(([, v], k) => [k + 1.15, k + 1.85, v / 1e6 * g]));
    });
  }

  // ======================= Europe: 7.5 (the Western Front, 1914–18), 7.13 (with the Pacific, 1939–45), 7.14 (zones) =======================
  {
    const A = MAPAT.eu, g = asm('eumap', root, { title: "Europa", sub: "Del Atlántico a los Urales" });
    const map = hexMap(g, A.key, { at: A.at, width: A.width, graticule: 5 });
    const C = (...cs) => t => cs.includes(t.country);
    // ---- 7.5: the Central Powers (blue) and what they occupied, from dated fronts
    const CP = C('Germany', 'Austria', "Hungría", "Chequia", 'Slovakia', "Eslovenia", "Croacia", "Bosnia y Herz.");
    const prewar = t => CP(t) || (t.country === 'Poland' && (t.lon < 17.5 || t.lat > 53.6 || t.lat < 50.3)) || (t.country === 'Ukraine' && t.lon < 26 && t.lat < 49.6) || (t.country === 'Russia' && t.lon < 23 && t.lat < 55.5) || (t.country === 'France' && t.lon > 6.3 && t.lat > 47.7 && t.lat < 49.5 && t.lon > 6.3 + (49.5 - t.lat) * 0.25);
    const OW14 = [[2.6, 51.2], [2.9, 50.85], [2.85, 50.3], [2.8, 50.0], [2.95, 49.6], [3.3, 49.42], [4.0, 49.3], [4.95, 49.18], [5.45, 49.2], [5.55, 48.9], [6.05, 48.88], [6.6, 48.6], [7.0, 48.25], [7.1, 47.55], [9, 47.5], [9, 52], [4, 52]];
    const OW18 = [[2.6, 51.2], [2.85, 50.85], [2.6, 50.65], [2.8, 50.28], [2.6, 50.0], [2.5, 49.65], [2.85, 49.45], [3.1, 49.25], [3.4, 49.02], [3.75, 49.05], [3.95, 49.15], [4.05, 49.25], [4.5, 49.2], [4.95, 49.18], [5.45, 49.2], [5.55, 48.9], [6.05, 48.88], [6.6, 48.6], [7.0, 48.25], [7.1, 47.55], [9, 47.5], [9, 52], [4, 52]];
    const OWAR = [[3.6, 51.3], [3.75, 51.05], [3.55, 50.6], [3.95, 50.45], [4.0, 50.25], [4.1, 49.92], [4.9, 49.72], [5.2, 49.5], [5.45, 49.3], [5.85, 49.05], [6.05, 48.9], [6.6, 48.6], [7.0, 48.25], [7.1, 47.55], [9, 47.5], [9, 52], [4.5, 52]];
    const west = poly => t => C('France', "Bélgica", "Luxemburgo")(t) && inPoly(poly, t.lon, t.lat);
    const east15 = t => (t.country === 'Poland') || (t.country === 'Lithuania') || (t.country === 'Latvia' && t.lon < 24.5) || (t.country === 'Belarus' && t.lon < 26);
    const balk = C("Serbia", "Montenegro", "Kosovo", "Macedonia");
    const rom = t => t.country === 'Romania' && t.lat < 45.6;
    const east18 = t => C('Ukraine', 'Belarus', 'Latvia', "Estonia", 'Lithuania', 'Poland', "Moldavia")(t) && !(t.country === 'Ukraine' && t.lon > 38.5) || (t.country === 'Russia' && t.lon < 31 && t.lat > 52 && t.lat < 59.5);
    const ottoman = t => C("Turquía", "Siria", "Irak", "Líbano", "Jordania")(t);
    const W1 = M.WWI;
    const wwi = chrono(map, [
      [W1.d0 - 0.01, prewar], [D(1914, 11, 1), t => prewar(t) || west(OW14)(t) || ottoman(t), [6, 50.5]],
      [D(1915, 10, 1), t => prewar(t) || west(OW14)(t) || ottoman(t) || east15(t) || t.country === 'Bulgaria', [18, 51]],
      [D(1916, 1, 10), t => prewar(t) || west(OW14)(t) || ottoman(t) || east15(t) || t.country === 'Bulgaria' || balk(t)],
      [D(1917, 1, 5), t => prewar(t) || west(OW14)(t) || ottoman(t) || east15(t) || t.country === 'Bulgaria' || balk(t) || rom(t)],
      [D(1918, 3, 15), t => prewar(t) || west(OW14)(t) || ottoman(t) || east15(t) || t.country === 'Bulgaria' || balk(t) || rom(t) || east18(t), [24, 52]],
      [D(1918, 7, 15), t => prewar(t) || west(OW18)(t) || ottoman(t) || east15(t) || t.country === 'Bulgaria' || balk(t) || rom(t) || east18(t), [7, 50]],
      [D(1918, 11, 11), t => prewar(t) || west(OWAR)(t) || ottoman(t) || east15(t) || balk(t) || rom(t) || east18(t), [0, 49]],
    ]);
    const cg = asm('cp', root, { title: "Las Potencias Centrales", sub: "Alemania, Austria-Hungría, el Imperio otomano, Bulgaria y lo que ocupaban" });
    const cpL = map.layer(cg, { where: t => wwi[t.i].length > 0, pal: 'blue', name: "Potencias Centrales y territorio ocupado", lift: 0.14 });
    const ag = asm('aef', root, { title: "Las Fuerzas Expedicionarias Estadounidenses", sub: `General Pershing: ${(M.AEF.overseas / 1e6).toFixed(2)} millones de hombres zarparon hacia Francia` });
    const aefShips = fleet(ag, map, [[-13, 47.6], [-9, 47.9], [-4.7, 48.25]], 5, { name: "Transportes de tropas a Brest", s: 0.5 });
    const aefShips2 = fleet(ag, map, [[-13, 46.4], [-7, 46.8], [-2.4, 47.2]], 4, { name: "Transportes de tropas a Saint-Nazaire", s: 0.5 });
    const a1 = army(ag, { pal: 'red', s: 0.75, name: "1.ª y 2.ª Divisiones" }), a2 = army(ag, { pal: 'red', s: 0.75, name: "Primer Ejército" });
    [a1, a2].forEach(x => x.traverse(o => { o.userData.home = null; }));
    const a1P = along(map, [[D(1917, 6, 26), -2.2, 47.27], [D(1917, 10, 20), 6.0, 48.7], [D(1918, 4, 25), 2.3, 49.6], [D(1918, 5, 28), 2.49, 49.66], [D(1918, 6, 2), 3.3, 49.1], [D(1918, 7, 18), 3.35, 49.3], [D(1918, 9, 12), 5.6, 48.92], [D(1918, 9, 26), 5.05, 49.25], [D(1918, 11, 7), 4.95, 49.65]]);
    const a2P = along(map, [[D(1918, 3, 1), -4.49, 48.39], [D(1918, 6, 10), 3.0, 48.9], [D(1918, 9, 10), 5.75, 48.75], [D(1918, 9, 26), 5.2, 49.15], [D(1918, 11, 10), 5.25, 49.55]]);
    const bp = M.EV14.filter(e => e[2]).map(e => [e[0], popPin(ag, map, e[2][0], e[2][1], { name: e[1], pal: e[0] < 1917 || /Brest/.test(e[1]) ? 'blue' : 'red', s: 0.75 })]);
    // the AEF as it built up in France, a figure for every 50,000 men landed, in ranks on the Bay of Biscay
    const NA = Math.ceil(M.AEF.overseas / M.AEF.fig), aefN = crowd(ag, NA, { pal: 'red', tone: 'mid', name: `La AEF en Francia: cada figura ${M.AEF.fig.toLocaleString('en-US')} hombres`, o: map.P(-7, 45.4).toArray(), r: 4 });
    const rank = k => map.P(-5.7 + (k % 6) * 0.62, 46.5 - Math.floor(k / 6) * 0.42);
    let t14 = 1914.6;
    labels.push(mark("Frente Occidental", on('wwi', () => t14 > 1914.8 ? map.P(1.2, 50.6, 0.6) : null)), mark('Germany', on('wwi', () => map.P(10.5, 51.6, 0.6))), mark('France', on('wwi', () => map.P(2.2, 47, 0.5))),
      mark("Gran Bretaña", on('wwi', () => map.P(-1.8, 52.8, 0.5))), mark("Brest", on('wwi', () => t14 > 1917.4 ? map.P(-4.5, 48.9, 0.5) : null)),
      mark('Austria-Hungary', on('wwi', () => map.P(17.5, 47.5, 0.6))), mark('Russia', on('wwi', () => map.P(36, 56, 0.5))),
      mark("Lusitania", on('wwi', () => t14 > 1915.35 ? map.P(-8.5, 51.0, 0.6) : null)), mark('Meuse–Argonne', on('wwi', () => t14 > 1918.73 ? map.P(5.4, 49.6, 0.7) : null)),
      mark(`AEF: cada figura ${M.AEF.fig.toLocaleString('en-US')} hombres`, on('wwi', () => t14 > 1917.6 ? map.P(0.6, 43.0, 0.5) : null), 'tick'));

    // ---- 7.13: Axis Europe 1939–45 (blue), neutrals and Vichy (dark), the Western Allies' way in (red)
    const AX0 = C('Germany', 'Austria', "Chequia");
    const occFr = [[-5, 48.5], [-1.5, 43.3], [-0.4, 44.0], [0.15, 45.6], [0.7, 46.3], [2.07, 47.22], [3.33, 46.57], [4.85, 46.78], [5.5, 47.1], [6.1, 46.2], [7.5, 47.6], [8.2, 49], [2.5, 51.2], [-5, 49.5]];
    const sov41 = [[30.5, 60.5], [33, 58.5], [35, 56.5], [36, 55], [36.5, 52], [37.5, 49], [39.7, 47.2], [34, 44.3], [20, 44], [20, 60.5]];
    const sov42 = [[30.5, 60.5], [33, 58], [34.5, 56], [35.5, 54], [37, 52.5], [39, 51], [42, 49.6], [44.6, 48.7], [45.5, 46.5], [44, 43.6], [40, 43.3], [37, 44.6], [20, 44], [20, 60.5]];
    const sov43 = [[30.5, 60.5], [31, 58], [32.5, 56], [34, 54], [35, 52], [36.2, 50], [37.8, 48], [38.8, 47.2], [35.5, 45.5], [33, 44.3], [20, 44], [20, 60.5]];
    const sov44a = [[29, 59.5], [30, 57], [30.5, 55], [30.5, 52], [30, 50], [33, 48], [34, 46.5], [33.5, 44.3], [20, 44], [20, 60.5]];
    const sov44b = [[27.5, 58.5], [24, 57], [23.5, 54.5], [21.5, 52.3], [21.5, 50], [23, 48.5], [21.5, 46.5], [19, 46], [16, 47], [16, 55], [20, 58.5]];
    const sov45 = [[14.6, 54], [14.7, 53], [14.8, 52.3], [15, 51.4], [16, 50.6], [18, 49.6], [19, 48.5], [18, 47.6], [17, 46.4], [16, 46], [13.5, 46], [9.5, 47.5], [6, 47.5], [6, 51.8], [7, 53.5], [9, 55], [14.6, 55]];
    const inSov = poly => t => C('Russia', 'Ukraine', 'Belarus', 'Lithuania', 'Latvia', "Estonia", "Moldavia")(t) && inPoly(poly, t.lon, t.lat);
    const BAL = C("Serbia", "Croacia", "Eslovenia", "Bosnia y Herz.", "Montenegro", "Kosovo", "Macedonia", "Grecia", 'Albania');
    const it = C("Italia"), lowC = C("Países Bajos", "Bélgica", "Luxemburgo"), nord = C("Dinamarca", "Noruega");
    const pol = t => t.country === 'Poland' || (t.country === 'Russia' && t.lon < 23 && t.lat < 55.5) || (t.country === 'Lithuania' && t.lon < 21.4);
    const tunis = C("Túnez"), allies2 = C("Hungría", 'Romania', 'Bulgaria', 'Slovakia');
    const finl = t => false;
    const frames = [
      [D(1939, 8, 31), t => AX0(t) || it(t) || t.country === 'Slovakia' || t.country === 'Albania'],
      [D(1939, 10, 6), t => AX0(t) || it(t) || C('Slovakia', 'Albania')(t) || (pol(t) && t.lon < 22.8), [15, 52]],
      [D(1940, 6, 22), t => AX0(t) || it(t) || C('Slovakia', 'Albania')(t) || (pol(t) && t.lon < 22.8) || lowC(t) || nord(t) || (t.country === 'France' && inPoly(occFr, t.lon, t.lat)), [8, 51]],
      [D(1941, 6, 1), t => AX0(t) || it(t) || C('Slovakia', 'Albania')(t) || (pol(t) && t.lon < 22.8) || lowC(t) || nord(t) || (t.country === 'France' && inPoly(occFr, t.lon, t.lat)) || allies2(t) || BAL(t), [17, 47]],
      [D(1941, 12, 5), t => AX0(t) || it(t) || C('Slovakia', 'Albania')(t) || pol(t) || lowC(t) || nord(t) || (t.country === 'France' && inPoly(occFr, t.lon, t.lat)) || allies2(t) || BAL(t) || inSov(sov41)(t), [22, 52]],
      [D(1942, 11, 19), t => AX0(t) || it(t) || C('Slovakia', 'Albania')(t) || pol(t) || lowC(t) || nord(t) || t.country === 'France' || allies2(t) || BAL(t) || inSov(sov42)(t) || (tunis(t) && t.lon > 9), [30, 50]],
      [D(1943, 8, 20), t => AX0(t) || (it(t) && t.lat > 38.3) || C('Slovakia', 'Albania')(t) || pol(t) || lowC(t) || nord(t) || t.country === 'France' || allies2(t) || BAL(t) || inSov(sov43)(t), [45, 47]],
      [D(1944, 1, 30), t => AX0(t) || (it(t) && t.lat > 41.4) || C('Slovakia', 'Albania')(t) || pol(t) || lowC(t) || nord(t) || t.country === 'France' || allies2(t) || BAL(t) || inSov(sov44a)(t), [40, 50]],
      [D(1944, 9, 15), t => AX0(t) || (it(t) && t.lat > 43.8) || C('Slovakia', 'Albania', "Hungría")(t) || (pol(t) && t.lon < 21.5) || C("Países Bajos")(t) || nord(t) || (t.country === 'France' && t.lon > 6 && t.lat > 47.5) || BAL(t) || inSov(sov44b)(t), [-0.6, 49.3]],
      [D(1945, 2, 15), t => AX0(t) && inPoly(sov45, t.lon, t.lat) || (it(t) && t.lat > 44.2) || C('Slovakia')(t) || C("Países Bajos")(t) || nord(t) || (C("Croacia", "Eslovenia", "Bosnia y Herz.")(t)) || (C("Hungría")(t) && t.lon < 18) || (pol(t) && t.lon < 16.5), [25, 50]],
      [D(1945, 5, 8), () => false, [13, 51]],
    ];
    const ww2 = chrono(map, frames);
    const xg = asm('axis', root, { title: "El Eje en Europa", sub: "Alemania, Italia y sus aliados, y el territorio que ocuparon" });
    const axL = map.layer(xg, { where: t => ww2[t.i].length > 0, pal: 'blue', name: "Eje y territorio ocupado por el Eje", lift: 0.14 });
    const ng = asm('neutral', root, { title: "Neutrales y la Francia de Vichy", sub: "España, Portugal, Suiza, Suecia, Irlanda, Turquía; Vichy hasta noviembre de 1942" });
    const neutral = C("España", "Portugal", "Suiza", "Suecia", "Irlanda", "Turquía");
    const vichy = t => t.country === 'France' && !inPoly(occFr, t.lon, t.lat);
    const nuL = map.layer(ng, { where: t => neutral(t) || vichy(t) || C("Marruecos", "Argelia", "Túnez")(t), pal: 'dark', name: "Neutral o de la Francia de Vichy", lift: 0.05 });
    const wg = asm('allied', root, { title: "El camino de los Aliados occidentales", sub: "Norte de África 1942, Sicilia e Italia 1943, Normandía 1944, el Rin 1945" });
    const r1 = map.growRoute(wg, [[-7.6, 33.6], [3.0, 36.7], [10.2, 36.8], [14.2, 37.4], [14.8, 40.7], [12.5, 41.9], [11.2, 43.8], [11.3, 44.5]], { pal: 'red', r: 0.06, lift: 0.18, name: "Norte de África, Sicilia, Italia" });
    const r2 = map.growRoute(wg, [[-0.6, 49.35], [2.35, 48.86], [4.4, 50.0], [5.9, 50.2], [7.2, 50.6], [10.5, 51.0], [12.9, 51.55]], { pal: 'red', r: 0.06, lift: 0.18, name: "De Normandía al Elba" });
    const R1D = [D(1942, 11, 8), D(1943, 5, 13), D(1943, 7, 10), D(1943, 9, 9), D(1944, 6, 4), D(1944, 8, 31), D(1945, 4, 21), D(1945, 4, 30)], R2D = [D(1944, 6, 6), D(1944, 8, 25), D(1944, 9, 10), D(1944, 12, 16), D(1945, 3, 7), D(1945, 4, 11), D(1945, 4, 25)];
    const euPins = M.EV39.filter(e => e[2] === 'eu' && e[3]).map(e => [e[0], popPin(wg, map, e[3][0], e[3][1], { name: e[1], s: 0.75 })]);

    // ---- the Pacific, south of Europe: Japan's empire (blue) grows to mid-1942, then is rolled back; the US (red)
    const PA = MAPAT.pac, pg = asm('pacmap', root, { title: "Asia y el Pacífico", sub: "El imperio de Japón y la guerra contra él" });
    const pm = hexMap(pg, PA.key, { at: PA.at, width: PA.width, crop: PA.crop, graticule: 10 });
    const L = t => tlon(t, true);
    const CHINA_OCC = [[112, 41], [114, 35], [111, 31], [113.5, 29.5], [114, 28], [113, 24], [112, 22], [115, 22.5], [117, 24], [120, 27.5], [122, 30.5], [121.5, 32], [120.5, 34.5], [119, 36], [122.5, 37.5], [121, 39], [124, 40], [125, 42], [130.5, 42.5], [134.5, 48.5], [127.5, 53.5], [120, 53], [116, 49.8], [117.5, 46.5], [113, 44.5], [111, 43]];
    const J0 = t => C("Japón", "Corea del Norte", "Corea del Sur", "Taiwán")(t) || (t.country === 'China' && inPoly(CHINA_OCC, L(t), t.lat)) || (t.country === 'China' && t.lat < 20.2 && L(t) > 108) || (t.country === 'Russia' && L(t) > 141.5 && t.lat < 50);
    const indo = C("Vietnam", "Laos", "Camboya");
    const south = t => C('Philippines', 'Malaysia', "Brunéi", 'Indonesia', 'Myanmar', "Tailandia", "Hong Kong", 'Timor-Leste')(t) || (t.country === 'Papua New Guinea' && (t.lat > -6.5 || L(t) > 148)) || (t.country === 'Solomon Is.');
    const pframes = [
      [D(1939, 8, 31), J0],
      [D(1941, 7, 28), t => J0(t) || indo(t), [106, 21]],
      [D(1942, 5, 20), t => J0(t) || indo(t) || south(t), [110, 15]],
      [D(1943, 2, 9), t => J0(t) || indo(t) || (south(t) && !(t.country === 'Solomon Is.' && t.lat < -8.5) && !(t.country === 'Papua New Guinea' && t.lat < -7)), [160, -9.5]],
      [D(1944, 2, 20), t => J0(t) || indo(t) || (south(t) && !C('Solomon Is.')(t) && !(t.country === 'Papua New Guinea' && L(t) > 145)), [155, -6]],
      [D(1944, 8, 15), t => J0(t) || indo(t) || (south(t) && !C('Solomon Is.', 'Papua New Guinea')(t) && !(t.country === 'Indonesia' && L(t) > 134)), [146, -4]],
      [D(1945, 3, 10), t => J0(t) || indo(t) || (south(t) && !C('Solomon Is.', 'Papua New Guinea', 'Philippines')(t) && !(t.country === 'Indonesia' && L(t) > 134) && !(t.country === 'Myanmar' && t.lat > 21.5)), [125, 11]],
      [D(1945, 6, 30), t => J0(t) || indo(t) || (south(t) && !C('Solomon Is.', 'Papua New Guinea', 'Philippines', 'Myanmar', "Brunéi")(t) && !(t.country === 'Indonesia' && L(t) > 134) && !(t.country === 'Malaysia' && L(t) > 112)), [97, 17]],
      [D(1945, 8, 15), t => C("Japón")(t), [128, 40]],
      [D(1945, 9, 2), () => false, [139.7, 35.4]],
    ];
    const jsp = chrono(pm, pframes, true);
    const jg = asm('japan', root, { title: "El imperio de Japón", sub: "Corea y Taiwán; Manchuria desde 1931; China desde 1937; sudeste asiático 1941–42" });
    const jL = pm.layer(jg, { where: t => jsp[t.i].length > 0, pal: 'blue', name: "Japón y lo que ocupaba", lift: 0.14 });
    const ug = asm('uspac', root, { title: "Estados Unidos en el Pacífico", sub: "Hawái, Filipinas, Guam, Wake, Midway; luego las campañas de salto de isla en isla" });
    const usP = pm.layer(ug, { where: t => t.state === 'HI' || t.country === 'Philippines', pal: 'red', name: "Territorio de EE. UU.: Hawái y Filipinas", lift: 0.1 });
    const ISL = [["Guam", 144.8, 13.45, D(1941, 12, 10), D(1944, 8, 10)], ["Wake", 166.6, 19.3, D(1941, 12, 23), D(1945, 9, 4)], ["Midway", 182.63, 28.2, 9999, 9999], ["Saipán", 145.75, 15.18, 0, D(1944, 7, 9)], ["Tarawa", 172.98, 1.42, D(1941, 12, 10), D(1943, 11, 23)], ["Iwo Jima", 141.3, 24.78, 0, D(1945, 3, 26)], ["Okinawa", 127.8, 26.3, 0, D(1945, 6, 22)], ["Kwajalein", 167.7, 8.7, 0, D(1944, 2, 4)]];
    const isles = ISL.map(([nm, lo, la, jOn, jOff]) => ({ j: isle(jg, pm, lo, la, { pal: 'blue', name: `${nm} (en poder de Japón)` }), u: isle(ug, pm, lo, la, { pal: 'red', name: nm }), jOn, jOff, us: !["Saipán", "Iwo Jima", "Okinawa", "Kwajalein"].includes(nm) || true, start: ["Guam", "Wake", "Midway"].includes(nm) }));
    const nimitz = pm.growRoute(ug, [[202.05, 21.35], [172.98, 1.42], [167.7, 8.7], [145.75, 15.18], [141.3, 24.78], [127.8, 26.3]], { pal: 'red', r: 0.05, lift: 0.18, name: "Nimitz: por el Pacífico central" });
    const macA = pm.growRoute(ug, [[147.2, -9.4], [145.8, -5.2], [140.7, -2.5], [134.5, -1], [125.0, 11.0], [121.0, 14.6]], { pal: 'red', r: 0.05, lift: 0.18, name: "MacArthur: de Nueva Guinea a Filipinas" });
    const NIM = [D(1943, 11, 20), D(1944, 2, 1), D(1944, 6, 15), D(1945, 2, 19), D(1945, 4, 1)], MAC = [D(1942, 9, 1), D(1943, 9, 1), D(1944, 4, 22), D(1944, 7, 30), D(1944, 10, 20), D(1945, 3, 3)];
    // a token at the head of each advance, turned along it: armies in Europe, a fleet and an army in the Pacific
    const tok = (g, mk) => { const o = mk(g); o.traverse(c => { c.userData.home = null; }); return o; };
    const heads = [[r1, R1D, tok(wg, g => army(g, { pal: 'red', s: 0.6, name: "Ejércitos aliados: Italia" }))], [r2, R2D, tok(wg, g => army(g, { pal: 'red', s: 0.6, name: "Ejércitos aliados: Francia y Alemania" }))],
      [nimitz, NIM, tok(ug, g => ship(g, { pal: 'red', s: 0.38, masts: 1, name: "Flota del Pacífico de Nimitz" }))], [macA, MAC, tok(ug, g => army(g, { pal: 'red', s: 0.5, name: "Fuerzas de MacArthur" }))]];
    // Hiroshima and Nagasaki: a ring spreading from each, once
    const bombs = [[132.45, 34.4, D(1945, 8, 6)], [129.87, 32.75, D(1945, 8, 9)]].map(([lo, la, d]) => { const m = part(ug, new THREE.TorusGeometry(1, 0.04, 6, 48), { pal: 'red', tone: 'hi', name: "Bomba atómica", mat: fadeMat('red', 1), rot: [Math.PI / 2, 0, 0] }); m.userData.home = null; m.position.copy(pm.P(lo, la, 0.2)); return { m, d }; });
    const pPins = M.EV39.filter(e => e[2] === 'pac' && e[3]).map(e => [e[0], popPin(ug, pm, E180(e[3][0]), e[3][1], { name: e[1], pal: e[0] < 1942.3 ? 'blue' : 'red', s: 0.65 })]);
    let t39 = 1939.7;
    labels.push(mark('Germany', on('ww2', () => map.P(10.5, 51.6, 0.6))), mark('USSR', on('ww2', () => map.P(38, 57, 0.5))), mark("Normandía", on('ww2', () => t39 > 1944.42 ? map.P(-1.5, 48.6, 0.6) : null)),
      mark("Stalingrado", on('ww2', () => t39 > 1942.6 && t39 < 1943.4 ? map.P(44.5, 49.4, 0.6) : null)), mark("Norte de África", on('ww2', () => t39 > 1942.85 && t39 < 1943.5 ? map.P(2, 34.5, 0.5) : null)),
      mark("Japón", on('ww2', () => pm.P(141, 38.5, 0.6))), mark('China', on('ww2', () => pm.P(106, 32, 0.4))), mark('Philippines', on('ww2', () => pm.P(125, 15.8, 0.5))),
      mark("Pearl Harbor", on('ww2', () => pm.P(201.5, 23, 0.5))), mark("Midway", on('ww2', () => t39 > 1942.4 ? pm.P(182.6, 29.8, 0.4) : null)),
      mark("Hiroshima", on('ww2', () => t39 > 1945.59 ? pm.P(131.5, 33, 0.5) : null)));

    // ---- 7.14: Germany in four zones, the Soviet sphere; the United Nations, to the east
    const ZS = [[10.9, 54.2], [10.6, 53.4], [11.0, 52.9], [10.8, 52.4], [10.6, 51.9], [10.1, 51.3], [9.95, 50.9], [10.1, 50.6], [10.8, 50.3], [11.9, 50.4], [12.3, 50.1], [16, 50], [16, 55]];
    const zone = t => {
      if (!(t.country === 'Germany' || t.country === 'Austria')) return null;
      if (t.country === 'Austria') return t.lon > 15.4 || (t.lat > 48.2 && t.lon > 14.3) ? 'sov' : t.lon < 11 ? 'fr' : t.lon > 13.6 && t.lat < 47.8 ? 'uk' : 'us';
      if (inPoly(ZS, t.lon, t.lat)) return 'sov';
      if (t.lat > 51.3 || (t.lat > 50.6 && t.lon < 8.2)) return 'uk';
      if ((t.lon < 8.2 && t.lat > 49.0) || (t.lat < 48.7 && t.lon < 10.0)) return 'fr';
      return 'us';
    };
    const sphere = C('Poland', "Chequia", 'Slovakia', "Hungría", 'Romania', 'Bulgaria', 'Albania', "Serbia", "Croacia", "Eslovenia", "Bosnia y Herz.", "Montenegro", "Kosovo", "Macedonia");
    const ussr = C('Russia', 'Ukraine', 'Belarus', 'Lithuania', 'Latvia', "Estonia", "Moldavia", "Georgia", "Armenia", "Azerbaiyán", "Kazajistán");
    const zg = asm('zones', root, { title: "Alemania y Austria en cuatro zonas", sub: "acordadas en Yalta, febrero de 1945: estadounidense, británica, francesa y soviética" });
    const zUS = map.layer(zg, { where: t => zone(t) === 'us', pal: 'red', name: "Zona estadounidense", lift: 0.2 }), zSov = map.layer(zg, { where: t => zone(t) === 'sov', pal: 'blue', name: "Zona soviética", lift: 0.2 });
    const zUK = map.layer(zg, { where: t => zone(t) === 'uk', pal: 'dark', name: "Zona británica", lift: 0.2 }), zFr = map.layer(zg, { where: t => zone(t) === 'fr', pal: 'dark', name: "Zona francesa", lift: 0.12, inset: 0.86 });
    const sg = asm('sphere', root, { title: "La esfera soviética", sub: "la URSS y la Europa oriental que sus ejércitos ocupaban en 1945" });
    const sphL = map.layer(sg, { where: t => sphere(t) || ussr(t), pal: 'blue', name: "La URSS y la Europa oriental ocupada por los soviéticos", lift: 0.08, inset: 0.86 });
    const berlin = map.pin(zg, 13.4, 52.52, { pal: 'ink', name: "Berlín, también dividida en cuatro", s: 1 });
    // the United Nations: the Security Council's eleven seats round a table, five of them permanent (taller), and the
    // General Assembly's 51 founding members in a half-ring behind
    const UX = map.P(12, 0).x, UZ = map.P(0, 64).z - 4.2;
    const un = asm('un', root, { title: "Las Naciones Unidas", sub: `Carta firmada el 26 de junio de 1945; ${M.UN.founding} miembros fundadores` });
    part(un, cyl(1.6, 0.18, 48), { pal: 'base', tone: 'mid', name: "La mesa del Consejo de Seguridad", pos: [UX, 0.09, UZ + 1.2] });
    const seats = Array.from({ length: M.UN.council }, (_, k) => {
      const perm = k < 5, pal = k === 0 ? 'red' : k === 1 ? 'blue' : perm ? 'dark' : 'paper', a = TAU * k / M.UN.council - Math.PI / 2;
      const m = part(un, box(0.42, perm ? 0.9 : 0.5, 0.42, 0.05), { pal, tone: 'mid', name: perm ? `Miembro permanente, con derecho de veto: ${M.UN.permanent[k]}` : "Miembro electo (mandato de dos años)" });
      m.userData.home = null; return { m, h: perm ? 0.9 : 0.5, x: UX + 2.05 * Math.cos(a), z: UZ + 1.2 + 2.05 * Math.sin(a) };
    });
    const ga = crowd(un, M.UN.founding, { pal: 'paper', tone: 'mid', name: "La Asamblea General: una nación, un voto", o: [UX, 0, UZ - 2], r: 6 });
    let pu = 0;
    labels.push(mark("Zona estadounidense", on('post', () => map.P(11, 49.0, 0.7))), mark("Zona soviética", on('post', () => map.P(13.2, 51.8, 0.7))), mark("británica", on('post', () => map.P(8.6, 53.2, 0.7))), mark("francesa", on('post', () => map.P(7.0, 48.3, 0.7))),
      mark("Berlín", on('post', () => map.P(13.4, 53.3, 0.7))), mark("Esfera soviética", on('post', () => map.P(24, 49.5, 0.5))),
      mark("Consejo de Seguridad", on('post', () => V(UX, 1.6, UZ + 3.9))), mark("Asamblea General", on('post', () => V(UX, 1.1, UZ - 4.8))), mark("Yalta", on('post', () => map.P(34.2, 44.5, 0.5))));
    const yalta = map.pin(zg, 34.16, 44.5, { pal: 'red', name: "Yalta, febrero de 1945", s: 0.9 });

    ups.push((s, look) => {
      const w1 = look.wwi || 0, w2 = look.ww2 || 0, po = look.post || 0;
      // 7.5
      const t = t14 = M.wwiDate(s.c);
      cpL.set(x => w1 * held(wwi[x.i], t, 0.1));
      const n = M.aef(t) / M.AEF.overseas, uu = M.runU(s.c, M.WWI.run, 0.3) * 6;
      aefShips.set(uu, w1 * ramp(t, D(1917, 6, 10), 0.05) * (1 - ramp(t, D(1918, 11, 11), 0.05)), 1 + Math.round(4 * n));
      aefShips2.set(uu + 0.1, w1 * ramp(t, D(1917, 6, 10), 0.05) * (1 - ramp(t, D(1918, 11, 11), 0.05)), 1 + Math.round(3 * n));
      // the armies grow in where they land and turn along their march; they stand down after the armistice
      const march = (a, f, d0) => { const v = w1 * ramp(t, d0, 0.03) * (1 - ramp(t, D(1918, 11, 13), 0.02)); a.visible = v > 0.01; if (!a.visible) return; a.scale.setScalar(v); a.position.copy(f(t)); face(a, f(t - 0.01), f(t + 0.01)); };
      march(a1, a1P, D(1917, 6, 26)); march(a2, a2P, D(1918, 3, 1));
      for (const [d, p] of bp) p.pop(w1 * ramp(t, d, 0.02));
      aefN.begin();
      if (w1 > 0.02) { const m = M.aef(t) / M.AEF.fig; for (let k = 0; k < NA; k++) { const sc = M.clamp01(m - k); if (sc > 0) { const q = rank(k); aefN.put(q.x, q.y, q.z, 0.75 * sc * w1); } } }
      aefN.end();
      // 7.13
      const t2 = t39 = M.ww2Date(s.c);
      axL.set(x => w2 * held(ww2[x.i], t2, 0.1));
      nuL.set(x => w2 * (neutral(x) ? 1 : (vichy(x) || C("Marruecos", "Argelia", "Túnez")(x)) ? ramp(t2, D(1940, 6, 22), 0.08) * (1 - ramp(t2, D(1942, 11, 10), 0.08)) : 0));
      r1.set(w2 * progress(R1D, t2)); r2.set(w2 * progress(R2D, t2));
      for (const [d, p] of euPins) p.pop(w2 * ramp(t2, d, 0.04));
      jL.set(x => w2 * held(jsp[x.i], t2, 0.1));
      usP.set(x => w2 * (x.state === 'HI' ? 1 : (1 - ramp(t2, D(1941, 12, 22) + 0.3 * lin(17, 6, x.lat), 0.08)) + ramp(t2, D(1944, 10, 20) + 0.4 * lin(11, 18, x.lat) + 0.3 * lin(11, 6, x.lat), 0.08)));
      isles.forEach(o => { const jh = w2 > 0.02 ? ramp(t2, o.jOn, 0.02) * (1 - ramp(t2, o.jOff, 0.02)) : 0; o.j.show(jh); o.u.show(w2 > 0.02 ? (o.start ? 1 - jh : ramp(t2, o.jOff, 0.02)) * (1 - jh) : 0); });
      nimitz.set(w2 * progress(NIM, t2)); macA.set(w2 * progress(MAC, t2));
      for (const [r, ds, g] of heads) {
        const p = progress(ds, t2), v = (w2 > 0.02 ? w2 : 0) * ramp(t2, ds[0] - 0.02, 0.02) * (1 - ramp(t2, ds.at(-1) + 0.05, 0.05));
        g.visible = v > 0.01; if (!g.visible) continue;
        g.scale.setScalar(v); g.position.copy(r.at(p)); g.position.y -= 0.16; face(g, r.at(Math.max(p - 0.01, 0)), r.at(Math.min(p + 0.01, 1)));
      }
      for (const b of bombs) { const w = lin(b.d, b.d + 0.03, t2); b.m.visible = w2 > 0.01 && w > 0 && w < 1; b.m.scale.setScalar(0.1 + 1.1 * w); b.m.material.uniforms.uOpacity.value = w2 * smooth(0, 0.15, w) * (1 - w); }
      for (const [d, p] of pPins) p.pop(w2 * ramp(t2, d, 0.04));   // the Pacific map itself stays: plain land when the page isn't on
      // 7.14
      const u = pu = M.postU(s.c), e = Math.min(po, 1) * ends(u, 0.05);
      zUS.all(e * smooth(0.05, 0.2, u)); zUK.all(e * smooth(0.08, 0.23, u)); zFr.all(e * smooth(0.11, 0.26, u)); zSov.all(e * smooth(0.14, 0.29, u));
      sphL.set(x => e * smooth(0.3 + 0.12 * lin(14, 40, x.lon), 0.36 + 0.12 * lin(14, 40, x.lon), u));
      for (const p of [berlin, yalta]) { p.visible = po > 0.01; p.scale.setScalar(Math.max(po, 1e-3)); }
      un.visible = po > 0.01; un.scale.y = Math.max(po, 1e-3);   // the UN rises out of the ground with the page
      seats.forEach((q, k) => { const v = e * smooth(0.45 + k * 0.02, 0.5 + k * 0.02, u); q.m.visible = v > 0.01; q.m.scale.set(1, Math.max(v, 1e-3), 1); q.m.position.set(q.x, 0.18 + q.h * v / 2, q.z); });
      ga.begin(); const na = Math.round(M.UN.founding * e * smooth(0.6, 0.85, u)); for (let k = 0; k < na; k++) { const row = k % 3, i = Math.floor(k / 3), a = Math.PI * (0.08 + 0.84 * i / 16); ga.put(UX - (2.6 + row * 0.45) * Math.cos(a), 0, UZ - 0.8 - (2.6 + row * 0.45) * Math.sin(a) * 0.8, 1.5); } ga.end();
      pm.flush(); map.flush();
    });
  }

  // ======================= 7.7 the 1920s: the moving assembly line, and radio =======================
  {
    const X = ST.ford, L = 10, Y = 0.55;
    const lg = asm('line', root, { title: "La línea de ensamblaje móvil", sub: `Ford, Highland Park, 1913–14: un chasis en ${M.FORD.mins1914} minutos, no en ${M.FORD.hours1913} horas` });
    part(lg, box(L + 1.2, 0.3, 1.3, 0.05), { pal: 'red', tone: 'mid', name: "La banda transportadora", pos: [X, Y - 0.15, 0] });
    for (let i = 0; i <= 10; i++) part(lg, cyl(0.07, 1.25, 12), { pal: 'dark', tone: 'lo', name: "Rodillo", pos: [X - L / 2 + i * L / 10, Y + 0.02, 0], rot: [Math.PI / 2, 0, 0] });
    part(root, box(L + 3, 0.1, 5, 0.03), { pal: 'board', tone: 'faint', name: "Piso de la fábrica", pos: [X, 0.05, 0] });
    // cleats on the belt, carried at the cars' speed, so the line visibly moves
    const NC = 24, cleats = Array.from({ length: NC }, () => { const m = part(lg, box(0.08, 0.05, 1.2, 0.01), { pal: 'ink', tone: 'lo', name: "La banda transportadora" }); m.userData.home = null; return m; });
    const STN = [0.12, 0.3, 0.48, 0.66, 0.84];
    const stations = ["bastidor y ejes", 'wheels', 'engine', 'body', "capota y asiento"];
    const wg = asm('workers', root, { title: "Obreros en estaciones fijas", sub: `cada uno hace una tarea mientras la línea le trae el trabajo; el día de $${M.FORD.wage} (${M.FORD.wageYear})` });
    const workers = STN.flatMap((f, k) => [-1, 1].map(sz => { const p = pawn(wg, { pal: 'paper', name: `Obrero: ${stations[k]}`, s: 1.7 }); p.position.set(X - L / 2 + f * L, 0.1, sz * 1.15); p.traverse(o => { o.userData.home = null; }); return { p, k, sz }; }));
    const cg = asm('cars', root, { title: "El Modelo T", sub: `$${M.FORD.price1908} en 1908, $${M.FORD.price1925} en 1925; ${(M.FORD.total / 1e6).toFixed(0)} millones fabricados hasta 1927` });
    const cars = Array.from({ length: M.FORD.n }, () => {
      const c = new THREE.Group(); cg.add(c);
      const pp = (geo, o) => { const m = part(c, geo, o); m.userData.home = null; return m; };
      const frame = pp(box(1.3, 0.1, 0.55, 0.02), { pal: 'dark', tone: 'mid', name: "Bastidor del chasis", pos: [0, 0.2, 0] });
      const wheels = [[-0.45, -0.32], [-0.45, 0.32], [0.45, -0.32], [0.45, 0.32]].map(([x, z]) => pp(cyl(0.2, 0.08, 20), { pal: 'ink', tone: 'mid', name: "Rueda", pos: [x, 0.2, z], rot: [Math.PI / 2, 0, 0] }));
      const engine = pp(box(0.36, 0.28, 0.4, 0.03), { pal: 'dark', tone: 'mid', name: "Motor", pos: [0.42, 0.39, 0] });
      const body = pp(box(0.85, 0.32, 0.6, 0.04), { pal: 'paper', tone: 'mid', name: "Carrocería", pos: [-0.12, 0.41, 0] });
      const top = pp(box(0.6, 0.06, 0.6, 0.02), { pal: 'ink', tone: 'mid', name: "Arriba", pos: [-0.2, 0.86, 0] });
      const posts = [-0.45, 0.05].map(x => pp(cyl(0.02, 0.3, 6), { pal: 'ink', tone: 'mid', name: "Arriba", pos: [x, 0.71, 0.27] }));
      return { c, parts: [[frame], wheels, [engine], [body], [top, ...posts]] };
    });
    // radio: a mast and its widening rings (KDKA, 1920)
    const rg = asm('radio', root, { title: "Radio", sub: `KDKA, Pittsburgh, 2 de noviembre de 1920; el ${Math.round(M.RADIO.share1930 * 100)}% de los hogares tenía un aparato en 1930` });
    const RX = X + L / 2 + 2.6;
    part(rg, cyl(0.05, 4.2, 10, 0.12), { pal: 'dark', tone: 'mid', name: "Mástil transmisor", pos: [RX, 2.1, -1.4] });
    const rings = [0, 1, 2].map(() => { const m = part(rg, new THREE.TorusGeometry(1, 0.025, 6, 64), { pal: 'blue', tone: 'hi', name: "Ondas de radio", mat: fadeMat('blue', 1), rot: [Math.PI / 2, 0, 0] }); m.userData.home = null; return m; });
    // homes at different distances; each one's set pulses as a wave passes over it
    const homes = [[0.5, 0.2], [1.9, 0.7], [-0.7, 1.7]].map(([dx, z]) => {
      const hh = house(rg, { pal: 'paper', roof: 'base', name: "Una casa con radio", w: 0.8, d: 0.6, h: 0.5 }); hh.position.set(RX + dx, 0.1, z);
      const set = part(rg, box(0.22, 0.26, 0.16, 0.03), { pal: 'blue', tone: 'mid', name: "El aparato de radio", pos: [RX + dx, 0.24, z + 0.42] }); set.userData.home = null;
      return { set, d: Math.hypot(dx, z + 1.4), y: 0.24 };
    });
    let fu = 0;
    labels.push(...stations.map((nm, k) => mark(nm, () => V(X - L / 2 + STN[k] * L, 2.0, -0.5), 'tick')),
      mark('KDKA', () => V(RX, 4.6, -1.4)), mark("Modelo T", () => V(X + L / 2 - 0.2, 0.1, 1.7)));
    ups.push(s => {
      const u = fu = M.fordU(s.c);
      cars.forEach(({ c, parts }, k) => {
        const f = frac(u + k / M.FORD.n), x = X - L / 2 - 0.3 + f * (L + 0.6), sc = smooth(0, 0.05, f) * (1 - smooth(0.95, 1, f));
        c.position.set(x, Y, 0); c.scale.setScalar(Math.max(sc, 1e-3)); c.visible = sc > 0.01;
        parts.forEach((ms, j) => { const v = smooth(STN[j] - 0.06, STN[j] + 0.02, f); for (const m of ms) { m.visible = v > 0.01; m.scale.setScalar(Math.max(v, 1e-3)); } });
      });
      workers.forEach(({ p, k, sz }) => { p.position.y = 0.1 + 0.05 * Math.max(0, Math.sin(TAU * (u * M.FORD.n + k * 0.2))); });
      cleats.forEach((m, k) => { const f = frac(u + k / NC), sc = smooth(0, 0.03, f) * (1 - smooth(0.97, 1, f)); m.position.set(X - L / 2 - 0.3 + f * (L + 0.6), Y + 0.02, 0); m.scale.set(1, Math.max(sc, 1e-3), 1); });
      // three waves out at a time, reaching past the farthest home; a set pulses as a ring crosses it
      const R = w => 0.3 + 3.2 * w;
      rings.forEach((r, k) => { const w = frac(u * 2 + k / 3); r.scale.setScalar(R(w)); r.position.set(RX, 3.9 - 0.5 * w, -1.4); r.material.uniforms.uOpacity.value = 0.9 * (1 - w) * smooth(0, 0.08, w); });
      homes.forEach(h => { let p = 0; for (let k = 0; k < 3; k++) { const w = frac(u * 2 + k / 3); p = Math.max(p, Math.exp(-(((R(w) - h.d) / 0.35) ** 2))); } h.set.scale.setScalar(1 + 0.35 * p); h.set.position.y = h.y + 0.04 * p; });
    });
  }

  // ======================= 7.8 the 1920s: the quotas of 1921 and 1924 =======================
  {
    const X = ST.quota, B = graphBoard(root, { at: [X - 6.2, -2.4, 0], x: [0, 7], y: [0, 80], unit: [1.6, 0.082], grid: [0, 10], ticks: [1, 20] });
    const qg = asm('quotas', root, { title: "Cuotas de inmigración, 1921 y 1924", sub: "lugares anuales por país de nacimiento, miles" });
    const ne = bars(B, qg, 3, { pal: 'blue', name: "Norte y oeste de Europa (miles al año)", depth: 0.18 });
    const se = bars(B, qg, 4, { pal: 'red', name: "Sur y este de Europa (miles al año)", depth: 0.18 });
    const ghosts = M.QUOTAS.map(([nm, a]) => { const m = part(qg, box(0.62 * 1.6, 0.05, 0.24, 0.01), { pal: 'ink', tone: 'hi', name: `${nm}: la cuota de 1921` }); m.userData.home = null; m.position.copy(B.P(M.QUOTAS.findIndex(q => q[0] === nm) + 0.5, a / 1000, 0.12)); return m; });
    let w = 0;
    labels.push(...B.tickLabels({ xName: '', yName: "cuota (miles al año)", xTicks: false }), mark("nivel de 1921", () => w > 0.6 ? B.P(3.5, M.QUOTAS[3][1] / 1000 + 4.5, 0.2) : null, 'tick'),
      ...M.QUOTAS.map(([nm], k) => mark(nm === 'Great Britain and Ireland' ? "Reino Unido, Irlanda" : nm, () => B.P(k + 0.5, 0).add(V(-0.35, -0.42, 0)), 'tick')),
      ...M.QUOTAS.map(([, a, b], k) => ({ cls: 'mark', html: '', at: () => B.P(k + 0.5, (a + (b - a) * w) / 1000 + 3.5, 0.2), text: () => Math.round(a + (b - a) * w).toLocaleString('en-US') })),
      { cls: 'board', html: '', at: () => B.P(3.5, 86), text: () => w < 0.5 ? `1921: ${M.QUOTA_TOTAL.y1921.toLocaleString('en-US')} lugares, 3% de los nacidos en el extranjero de 1910` : `1924: ${M.QUOTA_TOTAL.y1924.toLocaleString('en-US')} lugares, 2% de los nacidos en el extranjero de 1890` });
    ups.push(s => {
      w = M.quotaW(s.c);
      const h = ([, a, b]) => (a + (b - a) * w) / 1000;
      ghosts.forEach(m => { const v = smooth(0.05, 0.4, w); m.visible = v > 0.01; m.scale.set(Math.max(v, 1e-3), 1, 1); });
      ne.set(M.QUOTAS.slice(0, 3).map((q, k) => [k + 0.18, k + 0.82, h(q)]));
      se.set(M.QUOTAS.slice(3).map((q, k) => [k + 3.18, k + 3.82, h(q)]));
    });
  }

  // ======================= 7.9 the Great Depression: the Dow, unemployment, and the Dust Bowl =======================
  {
    const X = ST.dep;
    const B1 = graphBoard(root, { at: [X - 9.6 - 1929 * 1.9, 3.2, 0], x: [1929, 1933], y: [0, 400], unit: [1.9, 0.0105], grid: [0.25, 50], ticks: [1, 100] });
    const dg = asm('dow', root, { title: "El índice industrial Dow Jones", sub: `${M.DOW[1][1]} el 3 de septiembre de 1929; ${M.DOW[9][1]} el 8 de julio de 1932: −${Math.round(M.DOW_FALL * 100)}%` });
    const dc = liveCurve(B1, dg, { pal: 'red', name: "El Dow, cierre diario", r: 0.04 });
    const dd = dot(dg, { pal: 'red', r: 0.1, name: "Hoy" }); dd.userData.home = null;
    const B2 = graphBoard(root, { at: [X - 9.6 - 1928.5 * 0.585, -3.2, 0], x: [1928.5, 1941.5], y: [0, 26], unit: [0.585, 0.17], grid: [0, 5], ticks: [2, 5] });
    const ug = asm('unemp', root, { title: "Desempleo", sub: `${M.UNEMP[4][1]}% en 1933; todavía ${M.UNEMP[12][1]}% en 1941` });
    const ub = bars(B2, ug, M.UNEMP.length, { pal: 'blue', name: "Desempleados, % de la fuerza laboral", depth: 0.14 });
    // the Dust Bowl: a farm on the southern Plains, a black blizzard rolling over it
    const FX = X + 3.2;
    const fg = asm('farm', root, { title: "El Dust Bowl", sub: `sequía y exceso de arado en las Grandes Planicies del sur, ${M.DUST.years}` });
    part(fg, box(7, 0.2, 6, 0.04), { pal: 'base', tone: 'mid', name: "Pradera arada", pos: [FX, -0.1, 0] });
    for (let i = 0; i < 9; i++) part(fg, box(6.4, 0.06, 0.12, 0.02), { pal: 'dark', tone: 'faint', name: "Surcos", pos: [FX, 0.03, -2.6 + i * 0.65] });
    const fh = house(fg, { pal: 'paper', roof: 'base', name: "Casa de campo", w: 1.1, d: 0.9, h: 0.75 }); fh.position.set(FX + 1.2, 0, -0.6);
    for (let i = 0; i < 7; i++) part(fg, cyl(0.03, 0.5, 6), { pal: 'dark', tone: 'mid', name: "Cerca, medio enterrada", pos: [FX - 2.6 + i * 0.7, 0.2, 1.8] });
    const dust = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), shadeMat('dark', { opacity: 0.55 }), 220);
    dust.userData = { tone: TONE.faint, baseTone: TONE.faint, part: "Una tormenta negra", home: null, ex: V() }; dust.frustumCulled = false; fg.add(dust);
    const puffs = Array.from({ length: 220 }, () => ({ x: rand(), y: rand(), z: rand() * 2 - 1, s: 0.25 + rand() * 0.45, ph: rand() }));
    const drift = part(fg, box(5.8, 0.4, 0.6, 0.15), { pal: 'dark', tone: 'mid', name: "Tierra amontonada" }); drift.userData.home = null;
    // a windmill pumping for the farm, its wheel turning (four turns a run)
    const WX = FX - 1.6, WZ = -1.4;
    for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) part(fg, cyl(0.02, 2.4, 6), { pal: 'dark', tone: 'mid', name: "Torre del molino de viento", pos: [WX + dx * 0.6, 1.2, WZ + dz * 0.6], rot: [dz * 0.18, 0, -dx * 0.18] });
    const wheel = new THREE.Group(); wheel.position.set(WX, 2.45, WZ + 0.12); fg.add(wheel);
    for (let i = 0; i < 12; i++) part(wheel, box(0.09, 0.48, 0.015, 0.005), { pal: 'paper', tone: 'mid', name: "Aspas del molino de viento", pos: [0.28 * Math.sin(TAU * i / 12), 0.28 * Math.cos(TAU * i / 12), 0], rot: [0, 0.4, -TAU * i / 12] });
    part(fg, box(0.6, 0.18, 0.02, 0.01), { pal: 'paper', tone: 'mid', name: "Veleta del molino de viento", pos: [WX, 2.45, WZ - 0.35], rot: [0, Math.PI / 2, 0] });
    let yr = 1929, dt = 1929;
    labels.push(...B1.tickLabels({ xName: '', yName: "Dow" }), ...B2.tickLabels({ xName: '', yName: "desempleados (%)" }),
      mark("Índice Dow Jones", () => B1.P(1931.4, 360), 'board'), mark('unemployment', () => B2.P(1935, 28.5), 'board'),
      mark("Martes Negro", () => dt > 1929.82 ? B1.P(1930.0, 140, 0.1) : null, 'tick'), mark("el fondo, julio de 1932", () => dt > 1932.52 ? B1.P(1932.0, 22, 0.1) : null, 'tick'),
      { cls: 'vec red', html: '', at: () => B1.P(dt, M.dowAt(dt) + 32, 0.1), text: () => `${Math.round(M.dowAt(dt))}` },
      ...M.UNEMP.map(([y, v]) => mark(`${Math.round(v)}`, () => yr > y + 0.5 ? B2.P(y, v + 2.2, 0.1) : null, 'tick')),
      mark("el Dust Bowl", () => V(FX - 0.5, 4.2, -1)));
    ups.push(s => {
      const u = M.depU(s.c);
      dt = M.D(1929, 1, 2) + (M.D(1932, 12, 31) - M.D(1929, 1, 2)) * (u < 0.88 ? lin(0.03, 0.45, u) : 1 - smooth(0.88, 0.995, u));
      dc.set(M.dowAt, M.D(1929, 1, 2), Math.max(dt, M.D(1929, 1, 3))); putAt(B1, dd, dt, M.dowAt(dt), 0.08);
      yr = 1929 + 13 * (u < 0.88 ? lin(0.08, 0.8, u) : 1 - smooth(0.88, 0.995, u));
      ub.set(M.UNEMP.map(([y, v]) => [y - 0.38, y + 0.38, v * smooth(y - 0.2, y + 0.6, yr)]));
      // the cloud rolls across once per run, carrying the soil with it
      const cx = FX - 5 + 10 * lin(0.1, 0.9, u), m = dust;
      let k = 0;
      for (const p of puffs) {
        const x = cx - p.x * 3.2, y = 0.3 + p.y * 3.2 * (1 - 0.5 * p.x), sc = p.s * (1 + 0.15 * Math.sin(TAU * (u * 3 + p.ph))) * smooth(FX - 4.2, FX - 3.2, x) * (1 - smooth(FX + 3.2, FX + 4.2, x));
        if (sc < 0.02) continue;
        P3.set(x, y, p.z * 2.6); S3.set(sc, sc * 0.8, sc); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
      }
      m.count = k; m.instanceMatrix.needsUpdate = true;
      wheel.rotation.z = -TAU * 4 * u;
      const dr = lin(0.15, 0.9, u) * (1 - smooth(0.92, 1, u)); drift.position.set(FX, 0.1 + 0.25 * dr, 1.5); drift.scale.set(1, Math.max(dr, 1e-3), 1); drift.visible = dr > 0.01;
    });
  }

  // ======================= 7.10 the New Deal: relief, recovery, reform =======================
  {
    const X = ST.nd, COLS = [['relief', "Alivio", "para los desempleados de inmediato"], ['recovery', "Recuperación", "reactivar el campo y la industria"], ['reform', "Reforma", "para que no vuelva a ocurrir"]];
    const SP = 5.0, BW = 2.2;   // column spacing, block width: the gap left of each stack holds its blocks' names
    part(root, box(17, 0.2, 4, 0.04), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X + 1.2, -0.1, 0] });
    const groups = COLS.map(([key, title, sub]) => asm(key, root, { title, sub }));
    COLS.forEach((c, k) => part(groups[k], box(BW + 0.4, 0.3, 2.2, 0.04), { pal: 'base', tone: 'mid', name: `${c[1]}: la base`, pos: [X + (k - 1) * SP, 0.15, 0] }));
    const cg = asm('court', root, { title: "La Corte Suprema", sub: "Schechter (1935) acabó con la NRA; Butler (1936) con la primera AAA" });
    const CX = X + 2 * SP - 0.6;
    part(cg, box(2.4, 0.25, 1.6, 0.04), { pal: 'blue', tone: 'mid', name: "La Corte: escalinata", pos: [CX, 0.12, -1.2] });
    for (let i = 0; i < 6; i++) part(cg, cyl(0.1, 1.3, 12), { pal: 'blue', tone: 'mid', name: "La Corte: columnas", pos: [CX - 1.0 + i * 0.4, 0.9, -0.75] });
    part(cg, box(2.5, 0.3, 1.6, 0.04), { pal: 'blue', tone: 'mid', name: "La Corte: frontón", pos: [CX, 1.7, -1.2] });
    const extra = Array.from({ length: M.COURT.add }, (_, i) => { const m = part(cg, cyl(0.08, 1.3, 12), { pal: 'blue', tone: 'lo', name: "El plan para la Corte: hasta seis jueces más (1937)", mat: fadeMat('blue', 0.5) }); m.userData.home = null; m.position.set(CX + 1.45 + (i % 2) * 0.3, 0.9, -1.55 + Math.floor(i / 2) * 0.38); return m; });
    const blocks = M.AGENCIES.map(([d, nm, col, what, struck], j) => {
      const m = part(groups[col], box(BW, 0.52, 1.7, 0.06), { pal: 'red', tone: 'mid', name: `${nm}: ${what}` }); m.userData.home = null;
      return { m, d, col, struck, nm, j };
    });
    let nd = M.ND.from;
    const stackY = b => { let h = 0; for (const o of blocks) if (o.col === b.col && o.j < b.j && !(o.struck && nd > o.struck + 0.05)) h += ramp(nd, o.d, 0.12); return 0.3 + 0.28 + h * 0.56; };
    labels.push(...COLS.map(([, nm], k) => mark(nm, () => V(X + (k - 1) * SP, -0.2, 1.6))), mark("Corte Suprema", () => V(CX, 2.3, -1.2)), mark("plan para la Corte, 1937", () => nd > M.COURT.plan + 0.05 && nd < M.COURT.killed ? V(CX + 1.6, 1.9, -1.2) : null, 'tick'),
      // each name to the left of its block, on clear paper (a tick label ends at its point), while the block sits in its stack
      ...blocks.map(b => ({ cls: 'tick', html: b.nm.replace('Emergency ', ''), at: () => b.m.visible && b.m.scale.y > 0.8 && b.m.rotation.z > -0.01 ? b.m.position.clone().add(V(-BW / 2 - 0.15, 0, 0.85)) : null })));
    ups.push(s => {
      nd = M.ndDate(s.c);
      const cp = ramp(nd, M.COURT.plan, 0.12) * (1 - ramp(nd, M.COURT.killed, 0.15));
      extra.forEach((m, i) => { const v = smooth(i * 0.08, 0.6 + i * 0.08, cp); m.visible = v > 0.01; m.scale.set(1, Math.max(v, 1e-3), 1); m.position.y = 0.25 + 0.65 * v; });
      for (const b of blocks) {
        const u = ramp(nd, b.d, 0.12), gone = b.struck ? smooth(b.struck, b.struck + 0.25, nd) : 0;
        b.m.visible = u > 0.01 && gone < 0.99; if (!b.m.visible) continue;
        const x = X + (b.col - 1) * SP + gone * (CX - 1 - (X + (b.col - 1) * SP)), y = stackY(b) + 2.5 * (1 - u) - gone * stackY(b);
        b.m.position.set(x, Math.max(y, 0.3), gone * 1.5); b.m.scale.set(1 - 0.5 * gone, Math.max(u * (1 - 0.6 * gone), 1e-3), 1 - 0.5 * gone);
        b.m.rotation.z = -0.5 * gone;
      }
    });
  }

  // ======================= 7.15 the period at a glance =======================
  // Three lanes behind a timeline: wars (red), reform (blue), the economy (grey); each era grows along its lane as the
  // year passes and stands a little proud while it lasts. In front, the presidents, the one in office raised. A fourth
  // row marks the three Senate votes on the nation's role in the world. Behind, the two world wars compared.
  {
    const X = ST.tl, W = 22, TZ = 2.6, tl = timeline(root, { at: [X, 0, TZ], from: 1890, to: 1946, width: W, step: 1, label: 10, name: "Cronología, 1890–1946" });
    const LZ = [1.3, -0.5, -2.3], RZ = -3.9;   // lanes: wars, reform, economy; the role-in-the-world row
    const eg = asm('erasT', root, { title: "Guerras, reforma, auge y caída", sub: "rojo: las guerras; azul: las dos eras de reforma; gris: la economía" });
    ['wars', 'reform', "la economía"].forEach((nm, k) => part(root, box(W + 3.8, 0.04, 1.3, 0.02), { pal: 'board', tone: 'faint', name: `Carril: ${nm}`, pos: [X + 1.7, 0.02, LZ[k]] }));
    const sp = M.ERAS.map(([a, b, nm, row], j) => {
      const m = part(eg, box(1, 0.3, 0.56, 0.03), { pal: ['red', 'blue', 'dark'][row], tone: 'mid', name: nm }); m.userData.home = null;
      return { m, a, b, row, nm, w: (b - a) * tl.u, k: M.ERAS.filter((e, i) => i < j && e[3] === row).length };
    });
    const pg = asm('presT', root, { title: "Los presidentes", sub: "de Benjamin Harrison a Truman" });
    const PR = M.PRES.map(([d, nm], k) => [Math.max(d, 1890), Math.min((M.PRES[k + 1] || [1946])[0], 1946), nm]).filter(([a, b]) => b > a);
    const pres = PR.map(([a, b, nm], k) => { const m = part(pg, box((b - a) * tl.u - 0.03, 0.08, 0.32, 0.02), { pal: k % 2 ? 'base' : 'paper', tone: 'mid', name: nm }); m.userData.home = null; return { m, a, b, nm, x: (tl.X(a).x + tl.X(b).x) / 2 }; });
    const rg = asm('role', root, { title: "El papel de la nación en el mundo", sub: "tres votaciones del Senado: el Tratado de París, Versalles, la Carta de la ONU" });
    part(root, box(W + 3.8, 0.04, 0.9, 0.02), { pal: 'board', tone: 'faint', name: "Carril: el papel en el mundo", pos: [X + 1.7, 0.02, RZ] });
    const role = M.ROLE.map(([d, , what], k) => { const p = new THREE.Group(); p.position.set(tl.X(d).x, 0.04, RZ); rg.add(p); p.userData.home = null;
      part(p, cyl(0.025, 0.5, 8), { pal: 'dark', tone: 'mid', name: what, pos: [0, 0.25, 0] }); part(p, new THREE.SphereGeometry(0.11, 16, 10), { pal: k === 1 ? 'blue' : 'red', tone: 'hi', name: what, pos: [0, 0.52, 0] }); return { p, d }; });
    const cur = part(root, box(0.04, 0.05, 7.4, 0.01), { pal: 'ink', tone: 'hi', name: "El año" }); cur.userData.home = null;
    // the two wars compared, behind: served (millions) and dead (thousands), each pair rising when its war ends
    const B = graphBoard(root, { at: [X - 8.6, 0.6, -5.4], x: [0, 5], y: [0, 18], unit: [1.0, 0.2], grid: [0, 2], ticks: [1, 4] });
    const B2 = graphBoard(root, { at: [X + 2.6, 0.6, -5.4], x: [0, 5], y: [0, 450], unit: [1.0, 0.008], grid: [0, 50], ticks: [1, 100] });
    const cg = asm('compare', root, { title: "Las dos guerras mundiales comparadas", sub: "Estadounidenses que sirvieron y que murieron (VA)" });
    const s1 = bars(B, cg, 2, { pal: 'red', name: "Sirvieron (millones)" }), d1 = bars(B2, cg, 2, { pal: 'red', name: "Murieron en servicio (miles)" });
    let yr = 1890, g1 = 0, g2 = 0;
    const mil1 = x => (x / 1e6).toFixed(1);
    labels.push(...tl.tickLabels(), ...B.tickLabels({ xName: '', yName: "sirvieron (millones)", xTicks: false }), ...B2.tickLabels({ xName: '', yName: "murieron en servicio (miles)", xTicks: false }),
      // lane titles at each lane's right end, past 1945
      ...['wars', 'reform', "la economía"].map((nm, k) => mark(nm, () => V(X + W / 2 + 1.8, 0.1, LZ[k]))), mark("papel en el mundo", () => V(X + W / 2 + 1.8, 0.1, RZ)),
      ...['WWI', 'WWII'].flatMap((nm, k) => [mark(nm, () => B.P(2 + 2 * k, 0).add(V(0, -0.3, 0)), 'tick'), mark(nm, () => B2.P(2 + 2 * k, 0).add(V(0, -0.3, 0)), 'tick')]),
      ...[[M.WARS.ww1, () => g1, 2], [M.WARS.ww2, () => g2, 4]].flatMap(([w, g, x]) => [mark(mil1(w.served), () => g() > 0.95 ? B.P(x, w.served / 1e6 + 1.6) : null, 'tick'), mark(w.dead.toLocaleString('en-US'), () => g() > 0.95 ? B2.P(x, w.dead / 1e3 + 40) : null, 'tick')]),
      // an era's name in front of its bar once it begins; neighbours in a lane alternate front and back
      ...sp.map(o => mark(o.nm, () => yr > o.a ? V(Math.max(tl.X((o.a + o.b) / 2).x, X - W / 2 + 3), 0.35, LZ[o.row] + (o.k % 2 ? -0.5 : 0.55)) : null, 'tick')),
      ...pres.map((p, k) => ({ cls: 'tick', html: p.nm, at: () => V(p.x, 0.05, TZ + 0.85 + (k % 2) * 0.32) })),
      ...M.ROLE.map(([d, nm]) => mark(nm, () => yr > d ? V(Math.min(tl.X(d).x, X + W / 2 - 1.4), 0.75, RZ - 0.45) : null, 'tick')),
      { cls: 'vec red', html: '', at: () => V(tl.X(Math.min(yr, 1946)).x, 0.1, TZ + 1.85), text: () => `${Math.floor(Math.min(yr, 1945))}` });
    ups.push(s => {
      yr = M.tlYear(s.c);
      for (const o of sp) {
        // grows from its start to the year, and stands proud while it lasts
        const u = lin(o.a, o.b, yr), on = ramp(yr, o.a, 0.4) * (1 - ramp(yr, o.b, 0.6)), x0 = tl.X(o.a).x;
        o.m.visible = u > 0; if (!o.m.visible) continue;
        o.m.scale.set(Math.max(o.w * u, 0.04), 1 + 0.6 * on, 1); o.m.position.set(x0 + o.w * u / 2, 0.15 + 0.09 * on, LZ[o.row]);
      }
      for (const p of pres) { const on = ramp(yr, p.a, 0.2) * (1 - ramp(yr, p.b, 0.2)); p.m.position.set(p.x, 0.04 + 0.08 * on, TZ + 0.5); p.m.scale.y = 1 + 1.6 * on; }
      for (const r of role) { const u = ramp(yr, r.d, 0.5); r.p.visible = u > 0.01; r.p.scale.setScalar(Math.max(u, 1e-3)); }
      cur.position.set(tl.X(Math.min(yr, 1946)).x, 0.06, -0.9);
      g1 = smooth(1918.9, 1919.8, yr); g2 = smooth(1945.0, 1945.75, yr);
      s1.set([[1.5, 2.5, M.WARS.ww1.served / 1e6 * g1], [3.5, 4.5, M.WARS.ww2.served / 1e6 * g2]]);
      d1.set([[1.5, 2.5, M.WARS.ww1.dead / 1e3 * g1], [3.5, 4.5, M.WARS.ww2.dead / 1e3 * g2]]);
    });
  }

  return { labels, update: (s, look) => { LK = look; for (const f of ups) f(s, look); } };
}
