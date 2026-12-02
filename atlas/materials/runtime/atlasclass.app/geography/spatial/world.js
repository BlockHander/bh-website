// The figure for Thinking geographically (AP Human Geography, Unit 1): one scene per topic along +x, the camera flying
// between them page by page. Maps are history/maps.js's paper relief; colour code (red what the page is about, blue the
// second quantity, dark a third, paper the rest):
//   cover   red each country raised by its population density, one class at a time (a choropleth drawn as prisms)
//   1.1     four projections of the same land: red Greenland and the circle of one true size sliding north; blue Africa
//   1.2     a GIS of Egypt in layers: red where people live, blue the Nile and the GPS satellites; the red satellite scans
//   1.3     the 2020 census: red the states that gained House seats, blue those that lost; a paper disc per state, by seats
//   1.4     distance decay: red the shoppers who walk to the market town from each ring, grey the rest; three patterns
//   1.5     a polder below the sea, red (land people made), the sea and the pumped water blue; red rice terraces
//   1.6     the 2020 election at two scales: the nation one blue block, then each state red or blue
//   1.7     three regions in turn: blue the formal South, red Atlanta's functional region, dark the perceptual South
// Every scene's loop closes on its run (model.js); things fade at the ends.
import * as THREE from 'three';
import { part, box, cyl, lines, shadeMat, TONE, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { graphBoard, curve, bars } from '../kit.js';
import { hexMap, house, crowd } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { cover: 0, maps: 70, data: 135, power: 190, concepts: 250, hei: 305, scale: 360, regions: 420 };
const TAU = 2 * Math.PI, D = Math.PI / 180;
const { smooth, frac } = M;
const mark = (html, at, cls = 'mark', text) => ({ cls, html, at, text });
const ends = (u, e = 0.04) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
let seed = 20261111; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const n = x => x.toLocaleString('en-US');

// a hexMap whose place (lon, lat) sits at world (X, 0, 0)
function centred(parent, key, { X, lon, lat, width, ...o }) {
  const m = MAPS[key], cosR = Math.cos(m.ref * D), k = width / ((m.lon[1] - m.lon[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2;
  return hexMap(parent, key, { at: [X - (lon - lonC) * cosR * k, 0, (lat - latC) * k], width, ...o });
}
const worldMap = (parent, X) => centred(parent, 'world', { X, lon: 13, lat: 15, width: 40, crop: [-170, 190, -56, 78], graticule: 15, name: 'Land' });
const usMap = (parent, X) => centred(parent, 'atlantic', { X, lon: -96, lat: 37, width: 68, crop: [-125, -66.5, 24.3, 49.5], graticule: 5, name: 'Land' });
const stateCentre = (map, st) => { const ts = map.tiles.filter(t => t.state === st); if (!ts.length) return null; return V(ts.reduce((a, t) => a + t.x, 0) / ts.length, map.h, ts.reduce((a, t) => a + t.z, 0) / ts.length); };

// many hex tiles of one colour, placed by the scene (the projected maps, a GIS layer)
const HEX = (() => { const g = new THREE.CylinderGeometry(1, 1, 1, 6); g.translate(0, 0.5, 0); return g; })();
function hexes(parent, count, { pal = 'paper', tone = 'mid', name, opacity = 1 }) {
  const m = new THREE.InstancedMesh(HEX, shadeMat(pal, { opacity }), Math.max(count, 1));
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.frustumCulled = false; m.count = 0; parent.add(m);
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = V(), S = V();
  let k = 0;
  m.put = (x, y, z, sx, h, sz) => { P.set(x, y, z); S.set(sx, h, sz); M4.compose(P, Q, S); m.setMatrixAt(k++, M4); };
  m.done = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// the world map's tiles as [lon, lat, country], read from geo.js as hexMap reads them
function worldTiles() {
  const m = MAPS.world, dLat = m.s * Math.sqrt(3) / 2, dLon = m.s / Math.cos(m.ref * D), out = [];
  m.cells.forEach((row, r) => { let c = 0; for (const tok of row.split(' ')) { const [a, k] = tok.split('.'); if (a !== '') for (let j = 0; j < +k; j++) {
    const lon = m.lon[0] + (c + j + (r & 1) / 2) * dLon, lat = m.lat[1] - r * dLat;
    out.push({ lon: lon > 180 ? lon - 360 : lon, lat, country: m.regions[+a].split('|')[1] });
  } c += +k; } });
  return { tiles: out, dLat, dLon };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- cover: the world's population density, a class at a time ----------
  {
    const X = ST.cover, map = worldMap(root, X);
    const L = map.layer(asm('density', root, { title: 'Population density', sub: 'people per km² of land, 2022 (World Bank)' }), { pal: 'red', name: 'Population density, by country', lift: 0.42, grow: 0, where: t => M.DENSITY[t.country] !== undefined && M.classOf(M.DENSITY[t.country]) > 0 });
    const cls = t => M.classOf(M.DENSITY[t.country]);
    const PICK = [['Bangladesh', 90, 24], ['India', 78, 20], ['Japan', 139, 36], ['Netherlands', 5, 52], ['Nigeria', 8, 9], ['Mongolia', 103, 47], ['Canada', -106, 58], ['Australia', 134, -25], ['Brazil', -52, -10], ['Egypt', 30, 27]];
    let cc = 0, ce = 0;
    labels.push(mark('', () => ce > 0.3 ? map.P(-150, -30, 0.3) : null, 'board', () => 'people per km² of land, 2022'),
      ...PICK.map(([c, lo, la]) => mark(`${c} ${n(Math.round(M.DENSITY[c]))}`, () => M.coverRise(cc, M.classOf(M.DENSITY[c])) > 0.5 ? map.P(lo, la, 0.4 + 0.42 * M.classOf(M.DENSITY[c])) : null)));
    ups.push(s => {
      cc = s.c; ce = ends(M.runU(s.c));
      L.set(t => { const k = cls(t); return k * M.coverRise(s.c, k); });
      map.flush();
    });
  }

  // ---------- 1.1 four projections of one world: Greenland, Africa and a circle of one true size ----------
  {
    const X = ST.maps, Rw = 1.4, { tiles, dLat, dLon } = worldTiles(), AF = new Set(M.AFRICA);
    const SLOT = { mercator: [-5.2, -3.5], robinson: [5.2, -3.5], peters: [-5.2, 3.4], goode: [5.2, 3.4] };
    const tg = asm('tissot', root, { title: 'A circle of one true size', sub: '10° across, sliding from 60° S to 70° N' });
    const gg = asm('greenland', root, { title: 'Greenland', sub: '2.2 million km²' }), ag = asm('africa', root, { title: 'Africa', sub: '30.4 million km², 14 times Greenland' });
    const boards = M.PROJ.map(p => {
      const g = asm(p.key, root, { title: `${p.name} projection, ${p.y}`, sub: `keeps ${p.keeps}` });
      // centre the board on the projected world, 60° S to 80° N
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (let lo = -180; lo <= 180; lo += 10) for (let la = -60; la <= 80; la += 5) { const [x, y] = p.f(lo * D, la * D); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const cx = X + SLOT[p.key][0], cz = SLOT[p.key][1], mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      const W = (lo, la, y = 0) => { const [x, yy] = p.f(lo * D, la * D); return V(cx + (x - mx) * Rw, y, cz - (yy - my) * Rw); };
      part(g, box((x1 - x0) * Rw + 0.6, 0.06, (y1 - y0) * Rw + 0.6, 0.02), { pal: 'board', tone: 'faint', name: `${p.name}: the sheet`, pos: [cx, -0.03, cz] });
      // the graticule every 30°, drawn on the projection (each Goode lobe its own meridians)
      const seg = [], add = pts => { for (let i = 1; i < pts.length; i++) seg.push(...pts[i - 1].toArray(), ...pts[i].toArray()); };
      for (const la of [-60, -30, 0, 30, 60]) {
        const cuts = p.key === 'goode' ? (la >= 0 ? M.GOODE_N : M.GOODE_S) : [[-180, 180]];
        for (const [a, b] of cuts) add(Array.from({ length: 41 }, (_, i) => W(a + (b - a) * i / 40 + (i === 0 ? 1e-6 : i === 40 ? -1e-6 : 0), la, 0.005)));
      }
      for (let lo = -180; lo <= 180; lo += 30) for (const [a, b] of [[-60, 0], [0, 80]]) add(Array.from({ length: 21 }, (_, i) => W(lo === 180 ? 179.999 : lo === -180 ? -179.999 : lo, a + (b - a) * i / 20 + (i === 0 && a === 0 ? 1e-6 : 0), 0.005)));
      lines(g, seg, COLOR.grid);
      // the land: each tile where the projection puts it, stretched as the projection stretches it there
      const land = hexes(g, tiles.length, { pal: 'paper', tone: 'mid', name: `${p.name}: land` });
      const red = hexes(gg, 120, { pal: 'red', tone: 'mid', name: `Greenland on the ${p.name}` }), blue = hexes(ag, 500, { pal: 'blue', tone: 'mid', name: `Africa on the ${p.name}` });
      for (const t of tiles) {
        const s = M.scales(p.f, t.lon * D, t.lat * D), at = W(t.lon, t.lat);
        const sx = s.k * Math.cos(t.lat * D) * dLon * D * Rw / Math.sqrt(3) * 1.04, sz = s.h * dLat * D * Rw / 1.5 * 1.04;
        const m = t.country === 'Greenland' ? red : AF.has(t.country) ? blue : land;
        m.put(at.x, 0, at.z, sx, m === land ? 0.14 : 0.2, sz);
      }
      land.done(); red.done(); blue.done();
      // fixed circles of one true size (5°) every 30° and 60°: Tissot's indicatrix
      for (const la of [-60, -30, 0, 30, 60]) for (const lo of [-120, -60, 0, 60, 120]) {
        const s = M.scales(p.f, lo * D, la * D), r = 5 * D * Rw, at = W(lo, la, 0.22);
        part(tg, new THREE.TorusGeometry(1, 0.035, 6, 40).rotateX(Math.PI / 2), { pal: 'dark', tone: 'faint', name: 'Circles of one true size (Tissot’s indicatrix)', pos: at.toArray() }).scale.set(r * s.k, 1, r * s.h);
      }
      const disc = part(tg, cyl(1, 0.08, 40), { pal: 'red', tone: 'hi', name: `The moving circle on the ${p.name}` }); disc.userData.home = null;
      labels.push(mark(`${p.name} · ${p.y}`, () => V(cx - (x1 - x0) * Rw / 2 + 0.2, 0.1, cz - (y1 - y0) * Rw / 2 - 0.55), 'board'));
      return { p, W, disc };
    });
    const mer = boards[0];
    let lat = 0;
    labels.push(mark('Greenland', () => mer.W(-5, 74, 0.3)), mark('Africa', () => mer.W(20, -40, 0.3)), mark('Greenland', () => boards[2].W(-5, 76, 0.3)), mark('Africa', () => boards[2].W(20, -42, 0.3)),
      mark('', () => mer.W(44, lat, 0.4), 'vec red', () => `${M.mercArea(lat).toFixed(1)}×`));
    ups.push(s => {
      lat = M.tissotLat(s.c);
      for (const b of boards) { const k = M.scales(b.p.f, 20 * D, lat * D), r = 5 * D * Rw; b.disc.position.copy(b.W(20, lat, 0.26)); b.disc.scale.set(r * k.k, 1, r * k.h); }
    });
  }

  // ---------- 1.2 geographic data: a GIS of Egypt in layers; a satellite scanning; GPS ----------
  {
    const X = ST.data, map = centred(root, 'africa', { X, lon: 30.5, lat: 26.8, width: 60, crop: [24.6, 36.6, 21.6, 32], graticule: 2, name: 'Land' });
    const { x0, x1, z0, z1 } = map.bounds, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, Wd = x1 - x0, Hd = z1 - z0;
    const nearNile = t => { const pts = [...M.NILE, ...M.DELTA.flat()]; for (let i = 1; i < pts.length; i++) {   // within ~0.45° of the river, or in the delta
      const [a, b] = [pts[i - 1], pts[i]], dx = b[0] - a[0], dy = b[1] - a[1], u = Math.max(0, Math.min(1, ((t.lon - a[0]) * dx + (t.lat - a[1]) * dy) / (dx * dx + dy * dy)));
      if (Math.hypot(t.lon - a[0] - u * dx, t.lat - a[1] - u * dy) < 0.45) return true; } return t.lat > 30.0 && t.lat < 31.6 && t.lon > 30.1 && t.lon < 32.3; };
    const LAY = [
      { key: 'cities', title: 'Cities', sub: 'points: Cairo, Alexandria, Luxor, Aswan, Asyut', y: 6.6 },
      { key: 'people', title: 'Where people live', sub: 'about 95% of Egyptians, on about 5% of the land', y: 4.4 },
      { key: 'nile', title: 'The Nile', sub: 'a line: the river and its delta', y: 2.2 },
    ];
    const lay = Object.fromEntries(LAY.map(l => { const g = asm(l.key, root, { title: l.title, sub: l.sub }), o = new THREE.Group(); g.add(o);
      const sheet = part(o, box(Wd + 0.4, 0.04, Hd + 0.4, 0.02), { pal: 'board', tone: 'faint', name: `GIS layer: ${l.title.toLowerCase()}`, pos: [cx, map.h - 0.02, cz], mat: shadeMat('board', { opacity: 0.35 }) });
      return [l.key, { ...l, g: o, sheet }]; }));
    const ppl = map.tiles.filter(t => t.country === 'Egypt' && nearNile(t)), ph = hexes(lay.people.g, ppl.length, { pal: 'red', tone: 'mid', name: 'Where people live (Nile valley and delta)' });
    for (const t of ppl) ph.put(t.x, map.h, t.z, map.R * 1.01, 0.22, map.R * 1.01); ph.done();
    map.route(lay.nile.g, M.NILE, { pal: 'blue', r: 0.09, lift: 0.04, name: 'The Nile' });
    for (const b of M.DELTA) map.route(lay.nile.g, b, { pal: 'blue', r: 0.07, lift: 0.04, name: 'The Nile’s delta branches' });
    for (const c of M.CITIES) map.pin(lay.cities.g, c.lon, c.lat, { pal: 'ink', name: c.name, s: 1.8 });
    // the remote-sensing satellite: crosses south to north twice a run, its swath a red strip on the ground
    const sg = asm('satellite', root, { title: 'A remote-sensing satellite', sub: 'Landsat-like: images the ground in strips (since 1972)' });
    const sat = new THREE.Group(); sg.add(sat);
    part(sat, box(0.5, 0.5, 0.8, 0.04), { pal: 'red', tone: 'mid', name: 'Satellite: sensor', ex: [0, 0.3, 0] });
    for (const s of [-1, 1]) part(sat, box(1.4, 0.04, 0.5, 0.01), { pal: 'dark', tone: 'mid', name: 'Satellite: solar panels', pos: [s * 0.95, 0, 0], ex: [s * 0.6, 0, 0] });
    sat.traverse(o => { if (o.userData) o.userData.home = null; });
    const swath = part(sg, box(3.2, 0.03, 1, 0.01), { pal: 'red', tone: 'lo', name: 'The swath it images', mat: shadeMat('red', { opacity: 0.3 }) }); swath.userData.home = null;
    // GPS: four satellites in view of a receiver in Cairo
    const gpg = asm('gps', root, { title: 'GPS', sub: '24 satellites; a receiver needs four in view' }), rx = map.P(M.CITIES[0].lon, M.CITIES[0].lat, 0.7);
    const GPOS = [[-7, 11, -5], [6, 12, -6], [-6, 10.5, 6], [8, 10, 4]];
    for (const [dx, y, dz] of GPOS) { const p = V(cx + dx, y, cz + dz);
      part(gpg, new THREE.SphereGeometry(0.32, 16, 10), { pal: 'blue', tone: 'mid', name: 'GPS satellite', pos: p.toArray() });
      const d = rx.clone().sub(p), L = d.length(), r = part(gpg, cyl(0.02, 1, 6), { pal: 'blue', tone: 'lo', name: 'Signal: its time and position' });
      r.position.copy(p).addScaledVector(d, 0.5); r.scale.y = L; r.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }
    let sp = 1, gu = 0, sy = 0;
    labels.push(...LAY.map(l => mark(l.title.toLowerCase(), () => sp > 0.4 ? V(x0 - 0.3, map.h + l.y * sp, z1) : null, 'board')),
      mark('land', () => sp > 0.4 ? V(x0 - 0.3, map.h, z1 + 0.3) : null, 'board'),
      ...M.CITIES.slice(0, 2).map(c => mark(c.name, () => map.P(c.lon, c.lat, 1.0 + lay.cities.y * sp).add(V(c.name === 'Alexandria' ? -1.2 : 1.0, 0, 0)))),
      mark('', () => sat.position.clone().add(V(0.9, 0.6, 0)), 'vec red', () => `${sy.toFixed(1)}° N`));
    ups.push(s => {
      sp = M.gisSpread(s.c); gu = M.satU(s.c);
      for (const l of LAY) { const L2 = lay[l.key]; L2.g.position.y = l.y * sp; L2.sheet.visible = sp > 0.02; L2.sheet.scale.set(1, 1, 1); }
      const z = z1 + 1 - (Hd + 2) * gu, x = cx + 1.2; sy = 21.6 + (32 - 21.6) * Math.min(Math.max((z1 - z) / Hd, 0), 1);
      sat.position.set(x, 9.2, z); swath.position.set(x, map.h + 0.3, Math.min(Math.max(z, z0), z1));
      sc(sat, ends(gu, 0.06)); swath.visible = z < z1 && z > z0;
      map.flush();
    });
  }

  // ---------- 1.3 the power of data: the 2020 census moves seats in the House ----------
  {
    const X = ST.power, map = usMap(root, X);
    const G = map.layer(asm('gain', root, { title: 'States that gained seats', sub: 'Texas +2; Colorado, Florida, Montana, North Carolina, Oregon +1' }), { pal: 'red', name: 'Gained seats in 2020', lift: 0.35, where: t => (M.CHANGE[t.state] || 0) > 0 });
    const Lo = map.layer(asm('loss', root, { title: 'States that lost a seat', sub: 'California, Illinois, Michigan, New York, Ohio, Pennsylvania, West Virginia' }), { pal: 'blue', name: 'Lost a seat in 2020', lift: 0.35, where: t => (M.CHANGE[t.state] || 0) < 0 });
    const sg = asm('seats', root, { title: 'Seats in the House, by state', sub: 'a disc’s area for its seats: 435 in all' });
    const discs = Object.keys(M.SEATS).map(st => { const p = stateCentre(map, st); if (!p) return null;
      const d = part(sg, cyl(1, 0.12, 36), { pal: 'dark', tone: 'mid', name: `${st}: seats` }); d.userData.home = null; return { st, d, p }; }).filter(Boolean);
    const CH = Object.keys(M.CHANGE).map(st => ({ st, p: stateCentre(map, st) }));
    let hu = 0, he = 0;
    labels.push(mark('', () => he > 0.3 ? map.P(-123, 26.5, 0.3) : null, 'board', () => hu > 0.5 ? 'the House after the 2020 census' : 'the House after the 2010 census'),
      ...CH.map(({ st, p }) => mark(`${M.CHANGE[st] > 0 ? '+' : '−'}${Math.abs(M.CHANGE[st])} ${st}`, () => hu > 0.6 && p ? p.clone().add(V(0, 1.0, 0.45)) : null, M.CHANGE[st] > 0 ? 'vec red' : 'vec blue')));
    ups.push(s => {
      hu = M.houseU(s.c); he = ends(M.runU(s.c));
      G.set(t => he * M.CHANGE[t.state] * smooth(0.3, 1, hu)); Lo.set(t => he * smooth(0.3, 1, hu));
      for (const { st, d, p } of discs) { const v = M.seats2010(st) + (M.SEATS[st] - M.seats2010(st)) * smooth(0, 0.6, hu), r = 0.13 * Math.sqrt(v);
        const top = M.CHANGE[st] ? map.h + 0.35 * Math.abs(M.CHANGE[st]) * smooth(0.3, 1, hu) * he : map.h;
        d.position.set(p.x, top + 0.08, p.z); d.scale.set(r, 1, r); d.visible = he > 0.01; }
      map.flush();
    });
  }

  // ---------- 1.4 spatial concepts: distance decay around a market town; patterns of points ----------
  {
    const X = ST.concepts, R = M.DECAY.rings;
    const tg = asm('town', root, { title: 'A market town', sub: 'the node shoppers travel to' });
    part(tg, cyl(R + 0.3, 0.08, 72), { pal: 'board', tone: 'faint', name: 'The country around it', pos: [X, -0.04, 0] });
    const town = house(tg, { pal: 'red', roof: 'red', name: 'Market town', w: 0.8, d: 0.6, h: 0.45 }); town.position.set(X, 0, 0);
    const ring = []; for (let k = 1; k <= R; k++) for (let i = 0; i < 96; i++) { const a = TAU * i / 96, b = TAU * (i + 1) / 96; ring.push(X + k * Math.cos(a), 0.01, k * Math.sin(a), X + k * Math.cos(b), 0.01, k * Math.sin(b)); }
    lines(tg, ring, COLOR.lo);
    // residents: 3 to a unit of area, spread evenly; in each ring the share who shop in town walk there and back
    const people = [];
    for (let k = 1; k <= R; k++) { const nk = Math.round(3 * M.ringArea(k)), go = Math.round(nk * M.shoppers(k) / 100);
      for (let j = 0; j < nk; j++) { const a = TAU * rand(), r = Math.sqrt((k - 1) ** 2 + rand() * (2 * k - 1)); people.push({ k, a, r: Math.max(r, 0.75), go: j < go }); } }
    const stay = crowd(tg, people.length, { pal: 'base', tone: 'lo', name: 'People who shop elsewhere', o: [X, 0, 0], r: R + 1 });
    const dg = asm('decay', root, { title: 'Distance decay', sub: 'the farther away, the fewer come (hypothetical)' });
    const walk = crowd(dg, people.length, { pal: 'red', tone: 'mid', name: 'Shoppers walking to town', o: [X, 0, 0], r: R + 1 });
    stay.begin(); for (const p of people) if (!p.go) stay.put(X + p.r * Math.cos(p.a), 0, p.r * Math.sin(p.a), 0.8); stay.end();
    // the decay on graph paper behind: of every 100 people k km away, how many come
    const B = graphBoard(root, { at: [X - 4.2, 0.6, -R - 2.2], x: [0, 5.5], y: [0, 70], unit: [1.3, 0.06], grid: [1, 10], ticks: [1, 20] });
    const gb = asm('curve', root, { title: 'Shoppers per 100 people, by distance', sub: 'halving with each kilometre (hypothetical)' });
    const br = bars(B, gb, R, { pal: 'red', name: 'Shoppers per 100, each ring' });
    br.set(Array.from({ length: R }, (_, i) => [i + 0.15, i + 0.85, M.shoppers(i + 1)]));
    curve(B, gb, x => M.DECAY.near * M.DECAY.ratio ** (x - 0.5), 0.2, 5.4, { pal: 'ink', name: 'Distance decay curve' });
    // three patterns of the same number of points: clustered, random, dispersed
    const PX = X + R + 2.8, pts = { clustered: [], random: [], dispersed: [] }, N = M.PATTERN_N, S = 2.4;
    for (let i = 0; i < N; i++) { const c = [[-0.5, -0.4], [0.55, 0.45]][i % 2], a = TAU * rand(), r = 0.32 * Math.sqrt(rand()); pts.clustered.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); }
    for (let i = 0; i < N; i++) pts.random.push([(rand() - 0.5) * 2 * 0.92, (rand() - 0.5) * 2 * 0.92]);
    for (let i = 0; i < N; i++) { const r = Math.floor(i / 6), c = i % 6; pts.dispersed.push([-0.83 + c * 0.333 + (r & 1) * 0.16, -0.72 + r * 0.48]); }
    const pg = asm('patterns', root, { title: 'Pattern', sub: 'clustered, random, dispersed: 24 points each' });
    Object.entries(pts).forEach(([key, list], i) => { const cz = -3.3 + i * 3.3;
      part(pg, box(S + 0.3, 0.06, S + 0.3, 0.02), { pal: 'board', tone: 'faint', name: `${key[0].toUpperCase() + key.slice(1)} pattern`, pos: [PX, -0.03, cz] });
      for (const [x, z] of list) part(pg, cyl(0.07, 0.12, 14), { pal: key === 'clustered' ? 'red' : key === 'random' ? 'dark' : 'blue', tone: 'mid', name: `${key[0].toUpperCase() + key.slice(1)} pattern`, pos: [PX + x * S / 2, 0.06, cz + z * S / 2] });
      labels.push(mark(key, () => V(PX - S / 2, 0.1, cz - S / 2 - 0.3), 'board')); });
    labels.push(...B.tickLabels({ xName: 'km', yName: 'per 100', skipY: [] }), mark('market town', () => V(X, 1.2, 0)),
      ...Array.from({ length: R }, (_, i) => mark(`${i + 1} km`, () => V(X + (i + 1) * Math.cos(0.5), 0.15, (i + 1) * Math.sin(0.5)), 'tick')));
    ups.push(s => {
      walk.begin();
      people.forEach((p, j) => { if (!p.go) return; const v = M.walkU(s.c, j), w = v < 0.5 ? smooth(0, 0.5, v) : 1 - smooth(0.5, 1, v), r = p.r + (0.55 - p.r) * w;
        walk.put(X + r * Math.cos(p.a), 0, r * Math.sin(p.a), 0.95); });
      walk.end();
    });
  }

  // ---------- 1.5 human–environment interaction: a polder below the sea; rice terraces ----------
  {
    const X = ST.hei, u = 0.32, Y = m => m * u, Z = 1.6;   // metres to world units (vertical exaggeration); the section's depth
    const ext = (pts, depth = 2 * Z) => { const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2); return g; };
    const bed = Y(-9), crest = Y(M.SECTION.crest), floor = Y(M.SECTION.floor);
    const sg = asm('sea', root, { title: 'The North Sea', sub: 'its surface is 0 m' });
    part(sg, box(4.6, -bed, 2 * Z, 0.02), { pal: 'blue', tone: 'lo', name: 'The sea', pos: [X - 6.8, bed / 2, 0], mat: shadeMat('blue', { opacity: 0.45 }) });
    part(sg, box(5.2, 0.3, 2 * Z, 0.02), { pal: 'dark', tone: 'faint', name: 'The seabed', pos: [X - 6.5, bed - 0.15, 0] });
    const kg = asm('dike', root, { title: 'The dike', sub: 'an earth bank holding back the sea' });
    part(kg, ext([[X - 4.6, bed], [X - 1.9, crest], [X - 1.1, crest], [X + 1.2, floor], [X + 1.2, bed], [X - 4.6, bed]]), { pal: 'base', tone: 'mid', name: 'Dike (clay and sand)' });
    const pg = asm('polder', root, { title: 'The polder', sub: 'land drained from the sea, below sea level' });
    const dit = Y(M.SECTION.ditch);
    part(pg, box(6.1, floor - bed, 2 * Z, 0.02), { pal: 'red', tone: 'mid', name: 'Polder (reclaimed land)', pos: [X + 5.35, (floor + bed) / 2, 0] });
    // the ditch at the dike's foot, cut below the fields; its water rises with rain and seepage until the mill lifts it out
    part(pg, box(1.1, dit - bed, 2 * Z, 0.02), { pal: 'red', tone: 'mid', name: 'Drainage ditch', pos: [X + 1.75, (dit + bed) / 2, 0] });
    const ditchW = part(pg, box(1.06, 1, 2 * Z - 0.04, 0.01), { pal: 'blue', tone: 'mid', name: 'Water in the ditch' }); ditchW.userData.home = null;
    // a few houses and a road on the polder
    for (const [dx, dz] of [[3.8, -0.6], [5.0, 0.7], [6.6, -0.3]]) { const h = house(pg, { pal: 'paper', roof: 'base', name: 'Farmhouse on the polder', w: 0.5, d: 0.4, h: 0.3 }); h.position.set(X + dx, floor, dz); }
    // the windmill on the dike's inner foot: a tower, a cap and four sails
    const mg = asm('mill', root, { title: 'The drainage mill', sub: 'wind (later steam, now electric pumps) lifts the water out' });
    part(mg, cyl(0.3, 2.4, 20, 0.5), { pal: 'paper', tone: 'mid', name: 'Mill tower', pos: [X + 2.7, floor + 1.2, -0.9] });
    part(mg, new THREE.ConeGeometry(0.42, 0.5, 20), { pal: 'dark', tone: 'mid', name: 'Mill cap', pos: [X + 2.7, floor + 2.65, -0.9], ex: [0, 0.4, 0] });
    const sails = new THREE.Group(); sails.position.set(X + 2.7, floor + 2.3, -0.42); mg.add(sails);
    for (let k = 0; k < 4; k++) { const a = part(sails, box(0.14, 1.5, 0.03, 0.01), { pal: 'paper', tone: 'hi', name: 'Sails', pos: [0, 0.8, 0] }); const pv = new THREE.Group(); pv.rotation.z = k * Math.PI / 2; pv.add(a); sails.add(pv); a.userData.home = null; }
    // water lifted from the ditch over the crest to the sea
    const path = new THREE.CatmullRomCurve3([V(X + 1.75, Y(-6.8), 0.8), V(X + 1.0, Y(-1), 0.8), V(X - 1.5, crest + 0.25, 0.8), V(X - 3.6, Y(-0.4), 0.8), V(X - 5.2, -0.05, 0.8)]);
    const drops = Array.from({ length: 10 }, (_, j) => { const m = part(mg, new THREE.SphereGeometry(0.11, 12, 8), { pal: 'blue', tone: 'mid', name: 'Water pumped out to sea' }); m.userData.home = null; return { m, j }; });
    // the sea's level carried over the land as a line, so the polder reads as below it
    lines(root, [X - 9.1, 0.002, Z + 0.01, X + 8.6, 0.002, Z + 0.01], COLOR.axis);
    // Banaue's rice terraces: a hill cut into steps, each step's paddy flooded
    const TX = X + 12, tg = asm('terraces', root, { title: 'Rice terraces, Banaue (Ifugao, the Philippines)', sub: `a hillside cut into flooded steps (UNESCO, ${M.TERRACE.unesco})` });
    const NS = M.TERRACE.steps;
    for (let i = 0; i < NS; i++) { const w = 5 - i * 0.75, h = 0.55;
      part(tg, box(w, h, 2 * Z, 0.02), { pal: 'red', tone: 'mid', name: 'Terraced hillside (earth and stone walls)', pos: [TX, floor + h * (i + 0.5), 0], ex: [0, 0.15 * i, 0] });
      part(tg, box(w - 0.3, 0.05, 2 * Z - 0.2, 0.01), { pal: 'blue', tone: 'lo', name: 'Flooded paddy', pos: [TX, floor + h * (i + 1) + 0.025, 0], ex: [0, 0.15 * i, 0] }); }
    const fall = Array.from({ length: NS * 2 }, (_, j) => { const m = part(tg, new THREE.SphereGeometry(0.09, 10, 8), { pal: 'blue', tone: 'mid', name: 'Water running down from step to step' }); m.userData.home = null; return { m, j }; });
    let lev = M.ditch(0);
    labels.push(mark('sea level, 0 m', () => V(X - 8.2, 0.25, Z), 'tick'), mark('the sea', () => V(X - 6.8, Y(-4), Z), 'vec blue'),
      mark('dike', () => V(X - 1.5, crest + 0.4, Z)), mark(`polder, −${-M.SECTION.floor} m`, () => V(X + 5.2, floor + 0.2, Z + 0.2)),
      mark('', () => V(X + 1.75, Y(lev) + 0.35, Z), 'vec blue', () => `ditch −${(-lev).toFixed(1)} m`), mark('rice terraces', () => V(TX, floor + 0.55 * NS + 0.6, 0)));
    ups.push(s => {
      lev = M.ditch(s.c);
      const top = Y(lev), base = Y(M.SECTION.ditch); ditchW.position.set(X + 1.75, (top + base) / 2, 0); ditchW.scale.y = Math.max(top - base, 0.01);
      sails.rotation.z = -TAU * M.sailTurns * s.c / M.RUN;
      for (const { m, j } of drops) { const v = frac(3 * s.c / M.RUN + j / drops.length); m.position.copy(path.getPointAt(v)); sc(m, Math.sin(Math.PI * v) ** 0.3); }
      for (const { m, j } of fall) { const v = frac(2 * s.c / M.RUN + j / fall.length), i = Math.floor(v * NS), f = v * NS - i, step = NS - 1 - i, w = 5 - step * 0.75;
        m.position.set(TX + w / 2 - 0.05 + 0.2 * f, floor + 0.55 * (step + 1) - 0.55 * f * f + 0.06, 0.4 - 0.8 * (j & 1)); sc(m, 1); }
    });
  }

  // ---------- 1.6 scales of analysis: the 2020 election, the nation and its states ----------
  {
    const X = ST.scale, map = usMap(root, X), B = new Set(M.BIDEN), T = new Set(M.TRUMP);
    const N = map.layer(asm('nation', root, { title: 'The nation, one result', sub: 'Biden 51.3%, Trump 46.8% of the popular vote' }), { pal: 'blue', name: 'The national result', lift: 0.15, grow: 0, where: t => !!t.state });
    const sg = asm('states', root, { title: 'The states, each its own result', sub: '25 for Biden (and DC), 25 for Trump' });
    const Bl = map.layer(sg, { pal: 'blue', name: 'States won by Biden', lift: 0.4, where: t => B.has(t.state) }), Tr = map.layer(sg, { pal: 'red', name: 'States won by Trump', lift: 0.4, where: t => T.has(t.state) });
    // the popular vote as one block, the nation's scale, standing south of the map
    const vg = asm('vote', root, { title: 'The popular vote, 2020', sub: '158.4 million votes' }), vz = map.P(-96, 23.2).z + 1.6, VW = 16, vx = X - VW / 2;
    const parts = [['biden', 'blue', 'Biden'], ['trump', 'red', 'Trump'], ['other', 'dark', 'Others']];
    let xx = vx; const vblk = [];
    for (const [k, pal, nm] of parts) { const v = k === 'other' ? VOTE_OTHER() : M.VOTE[k], w = VW * v / M.VOTE.total;
      vblk.push({ k, x: xx + w / 2 }); part(vg, box(w - 0.04, 0.5, 0.8, 0.02), { pal, tone: 'mid', name: `${nm}: ${(100 * v / M.VOTE.total).toFixed(1)}%`, pos: [xx + w / 2, 0.25, vz] }); xx += w; }
    // a scale bar: 500 km on this map
    const kmU = M.KM_BAR / 111.2 * map.k, bz = map.P(-123, 25.5).z, bx = map.P(-123, 25.5).x;
    const bg = asm('scalebar', root, { title: 'Scale bar', sub: `${M.KM_BAR} km on this map` });
    part(bg, box(kmU / 2, 0.08, 0.16, 0.01), { pal: 'ink', tone: 'mid', name: 'Scale bar', pos: [bx + kmU / 4, map.h + 0.04, bz] });
    part(bg, box(kmU / 2, 0.08, 0.16, 0.01), { pal: 'paper', tone: 'mid', name: 'Scale bar', pos: [bx + 3 * kmU / 4, map.h + 0.04, bz] });
    let su = 0, se = 0;
    labels.push(mark('', () => se > 0.3 ? map.P(-124, 30.5, 0.3) : null, 'board', () => su > 0.5 ? 'scale of analysis: the states' : 'scale of analysis: the nation'),
      mark('0', () => V(bx, map.h + 0.2, bz + 0.35), 'tick'), mark(`${M.KM_BAR} km`, () => V(bx + kmU, map.h + 0.2, bz + 0.35), 'tick'),
      ...vblk.slice(0, 2).map(b => mark(`${b.k === 'biden' ? 'Biden' : 'Trump'} ${M.share(b.k).toFixed(1)}%`, () => V(b.x, 0.8, vz), b.k === 'biden' ? 'vec blue' : 'vec red')));
    ups.push(s => {
      su = M.splitU(s.c); se = ends(M.runU(s.c));
      N.all(se * (1 - smooth(0, 0.5, su))); Bl.all(se * smooth(0.3, 1, su)); Tr.all(se * smooth(0.3, 1, su));
      map.flush();
    });
  }
  function VOTE_OTHER() { return M.VOTE.total - M.VOTE.biden - M.VOTE.trump; }

  // ---------- 1.7 regions: formal, functional, perceptual, one after another over the same states ----------
  {
    const X = ST.regions, map = usMap(root, X), S = new Set(M.SOUTH);
    const F = map.layer(asm('formal', root, { title: 'A formal region: the South', sub: 'the Census Bureau’s 16 states and DC: one rule, a sharp edge' }), { pal: 'blue', name: 'The Census South', lift: 0.3, where: t => S.has(t.state) });
    const fg = asm('functional', root, { title: 'A functional region: Atlanta’s', sub: 'the area tied to one node by daily flows' });
    const dist = t => map.deg(t, M.NODE.lon, M.NODE.lat);
    const Fn = map.layer(fg, { pal: 'red', name: 'Atlanta’s functional region', lift: 0.7, grow: 0, where: t => dist(t) < M.NODE.reach });
    const node = map.pin(fg, M.NODE.lon, M.NODE.lat, { pal: 'red', name: 'Atlanta: the node', s: 2.2 });
    const rts = M.LINKS.map(l => map.growRoute(fg, [[M.NODE.lon, M.NODE.lat], [l.lon, l.lat]], { pal: 'ink', r: 0.05, lift: 0.9, arc: 0.12, name: `Flows to and from ${l.name}` }));
    const P = map.layer(asm('perceptual', root, { title: 'A perceptual region: “the South”', sub: 'as people imagine it: a core, then a fading edge (illustrative)' }), { pal: 'dark', name: 'The South people perceive', lift: 0.9, grow: 0, where: t => t.state in M.PERCEIVED });
    let rc = 0;
    labels.push(mark('', () => map.P(-124, 30.5, 0.3), 'board', () => `${M.REGION_KIND[M.regionNow(rc)]} region`), mark('Atlanta', () => M.regionW(rc, 1) > 0.3 ? map.P(M.NODE.lon + 1.2, M.NODE.lat + 1.3, 2.4) : null, 'vec red'));
    ups.push(s => {
      rc = s.c; const w0 = M.regionW(s.c, 0), w1 = M.regionW(s.c, 1), w2 = M.regionW(s.c, 2);
      F.all(w0); Fn.set(t => w1 * Math.max(0, 1 - dist(t) / M.NODE.reach) ** 0.7); P.set(t => w2 * M.PERCEIVED[t.state]);
      sc(node, w1); const v = M.runU(s.c) * 3 - 1;
      rts.forEach((r, i) => r.set(w1 > 0.01 ? smooth(0.02 + 0.02 * i, 0.3 + 0.02 * i, v) * w1 : 0));
      map.flush();
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
