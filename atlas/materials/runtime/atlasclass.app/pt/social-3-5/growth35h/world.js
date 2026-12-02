// The figure: the United States as paper relief of hex tiles (../maps.js): one map where the country grows piece by
// piece, and one where the page's journey is traced, the camera above, north toward −z. Colour code: red is what the
// page reads (the land just added, the Louisiana Purchase, the travellers and their route); blue is the second thing
// (the land already held; the Pacific goal, gold, the Union Pacific, the arriving ship); the rest paper. Every date,
// number and place comes from model.js.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap, ship, pawn } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { grow: 0, routes: 50 };
const W = 30, CROP = [-126, -66, 24, 50];
export function mapPt(which, lon, lat) {
  const m = MAPS.na, cosR = Math.cos(m.ref * Math.PI / 180), k = W / ((m.lon[1] - m.lon[0]) * cosR);
  return [ST[which] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, -(lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const loose = m => { m.userData.home = null; return m; };
const usa = t => t.country === 'USA';
// a covered wagon: a box, a white arched cover, four wheels
function wagon(parent, { s = 1, name = "Carroça coberta", pal = 'red' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  loose(part(g, box(0.6 * s, 0.18 * s, 0.3 * s, 0.02), { pal, tone: 'mid', name, pos: [0, 0.16 * s, 0] }));
  loose(part(g, new THREE.CylinderGeometry(0.17 * s, 0.17 * s, 0.56 * s, 16, 1, false, -Math.PI / 2, Math.PI).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'mid', name, pos: [0, 0.25 * s, 0] }));
  for (const [dx, dz] of [[-0.2, -0.17], [0.2, -0.17], [-0.2, 0.17], [0.2, 0.17]]) loose(part(g, cyl(0.08 * s, 0.03 * s, 12).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name, pos: [dx * s, 0.08 * s, dz * s] }));
  return g;
}
function train(parent, { s = 1, name = "Trem", pal = 'red' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  loose(part(g, box(0.5 * s, 0.2 * s, 0.22 * s, 0.03), { pal, tone: 'mid', name, pos: [0, 0.15 * s, 0] }));
  loose(part(g, box(0.18 * s, 0.18 * s, 0.22 * s, 0.03), { pal, tone: 'mid', name, pos: [-0.15 * s, 0.33 * s, 0] }));
  loose(part(g, cyl(0.05 * s, 0.16 * s, 10), { pal: 'dark', tone: 'mid', name, pos: [0.16 * s, 0.33 * s, 0] }));
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0, gy = 1780, route = 0;

  // ---------- cover and 8.1: the United States grows, 1783–1853 ----------
  {
    const g = asm('namap', root, { title: "América do Norte", sub: "os Estados Unidos, 1783–1853" });
    const map = hexMap(g, 'na', { at: [ST.grow, 0, 0], width: W, crop: CROP });
    const held = asm('land', root, { title: "Os Estados Unidos", sub: "a terra que possuíam naquele ano" });
    const lp = asm('purchase', root, { title: "A Compra da Louisiana, 1803", sub: `comprada da França por US$ ${M.LOUISIANA.price} milhões` });
    const Y = new Map(map.tiles.map(t => [t.i, usa(t) ? M.acquired(t) : Infinity]));
    const old = map.layer(held, { where: t => Y.get(t.i) < Infinity, pal: 'blue', lift: 0.25, name: "terra dos Estados Unidos" });
    const lou = map.layer(lp, { where: t => Y.get(t.i) === 1803, pal: 'red', lift: 0.45, name: "Compra da Louisiana" });
    const nw = map.layer(held, { where: t => Y.get(t.i) < Infinity, pal: 'red', lift: 0.45, name: "Terra recém-acrescentada" });
    let last = -1;
    ups.push((c, look) => {
      gy = M.coverYear(c);
      // on the Louisiana page the purchase has its own red layer; elsewhere it is one piece among the others
      const lp = (look.lp ?? 0) > 0.5, yr = Math.round(gy * 4) / 4 + (lp ? 1e4 : 0);
      if (yr !== last) {
        last = yr;
        const fresh = y => gy >= y && gy < y + 6, skip = y => lp && y === M.LOUISIANA.year;   // the newest piece stands up red for six years
        old.set(t => { const y = Y.get(t.i); return gy >= y && !skip(y) && (lp || !fresh(y)) ? M.smooth(y, y + 2, gy) : 0; });
        nw.set(t => { const y = Y.get(t.i); return !lp && fresh(y) ? M.smooth(y, y + 2, gy) : 0; });
        lou.set(() => lp ? M.smooth(1803, 1805, gy) : 0);
      }
      map.flush();
    });
    labels.push({ cls: 'board', html: '', at: () => map.P(-70, 30, 0.3), text: () => `${Math.round(gy)}` },
      { cls: 'vec red', html: '', at: () => { const a = M.acqAt(gy); if (!a) return null; const pos = { 1783: [-84, 38], 1803: [-98, 42], 1819: [-82, 28.5], 1845: [-99, 31.5], 1846: [-120, 45], 1848: [-116, 38], 1853: [-110, 32] }[a[0]]; return map.P(...pos, 1.0); }, text: () => (a => a ? `${a[1]}, ${a[0]}` : '')(M.acqAt(gy)) },
      mark("Rio Mississippi", () => map.P(-90.6, 35.5, 0.7), 'tick'), mark("Oceano Pacífico", () => map.P(-124.5, 32, 0.1)), mark("Oceano Atlântico", () => map.P(-69, 37, 0.1)));
  }

  // ---------- 8.2–8.5: one map, the page's journey traced on it ----------
  {
    const g = asm('routemap', root, { title: "Os Estados Unidos", sub: "rotas dos anos 1800" });
    const map = hexMap(g, 'na', { at: [ST.routes, 0, 0], width: W, crop: CROP });
    map.layer(g, { where: usa, pal: 'paper', lift: 0.08, grow: 0, name: "Os Estados Unidos" }).all(1); map.flush();
    const make = (key, pts, title, sub, traveller, extra) => {
      const rg = asm(key, root, { title, sub });
      const r = map.growRoute(rg, pts, { pal: 'red', r: 0.1, lift: 0.12, name: title });
      const tv = traveller(rg); tv.traverse(o => { if (o.isMesh) loose(o); });
      const more = extra ? extra(rg) : null;
      return { rg, r, tv, more };
    };
    const lc = make('lewis', M.LEWIS, "A expedição de Lewis e Clark", `${M.LC.left} to ${M.LC.back}`, rg => { const p = new THREE.Group(); rg.add(p); for (const dx of [-0.25, 0, 0.25]) pawn(p, { pal: 'red', s: 2.2, name: "Corpo de Descoberta" }).position.set(dx, 0, 0); return p; },
      rg => { const p = map.pin(rg, -123.88, 46.13, { pal: 'blue', s: 2.2, name: "Fort Clatsop, no Pacífico" }); return p; });
    const or = make('oregon', M.OREGON, "A Trilha do Oregon", `cerca de ${M.TRAIL.miles.toLocaleString('en-US')} milhas de carroça coberta`, rg => wagon(rg, { s: 2.2 }),
      rg => map.pin(rg, ...M.TRAIL.mill, { pal: 'blue', s: 2.2, name: "Moinho de Sutter: ouro, 1848" }));
    const te = make('tears', M.TEARS, "A Trilha das Lágrimas", `os cherokees forçados a ir para o oeste, ${M.REMOVAL.march}`, rg => { const p = new THREE.Group(); rg.add(p); for (let i = 0; i < 5; i++) pawn(p, { pal: 'red', s: 1.9, name: "Povo cherokee" }).position.set(-0.25 * i, 0, 0.12 * (i % 2)); return p; });
    const rr = make('rail', M.CP, "A ferrovia transcontinental", `joined ${M.RAIL.met}`, rg => train(rg, { s: 2.4, pal: 'red', name: "Trem da Central Pacific" }),
      rg => { const up = map.growRoute(rg, M.UP, { pal: 'blue', r: 0.1, lift: 0.12, name: "Union Pacific" }); const t = train(rg, { s: 2.4, pal: 'blue', name: "Trem da Union Pacific" }); t.traverse(o => { if (o.isMesh) loose(o); });
        const sh = ship(rg, { pal: 'paper', sail: 'blue', s: 2, masts: 2, name: "Navio trazendo imigrantes" }); sh.traverse(o => { if (o.isMesh) loose(o); });
        map.pin(rg, ...M.ELLIS.at, { pal: 'blue', s: 2.2, name: "Ellis Island" }); return { up, t, sh }; });
    const all = [lc, or, te, rr];
    const T = V();
    const face = (obj, curve, u) => { T.copy(curve.at(Math.min(u + 0.01, 1))).sub(curve.at(Math.max(u - 0.01, 0))); obj.rotation.y = Math.atan2(-T.z, T.x); };
    ups.push((c, look) => {
      route = Math.round(look.route ?? 0);
      const u = M.travel(c);
      all.forEach((R, i) => { R.rg.visible = i === route; });
      const R = all[route];
      R.r.set(Math.max(u, 0.004)); R.tv.position.copy(R.r.at(u)); face(R.tv, R.r, u);
      if (route === 3) { const { up, t, sh } = R.more; up.set(Math.max(u, 0.004)); t.position.copy(up.at(u)); face(t, up, u); sh.position.copy(map.P(-72.6 + 3.5 * (1 - M.smooth(0, 0.6, M.U(c))), 40.0, 0)); }
    });
    const on = k => () => route === k;
    labels.push(
      mark("St. Louis", () => on(0)() ? map.P(-90.2, 38.6, 0.6) : null, 'tick'), mark("Oceano Pacífico", () => on(0)() || on(1)() ? map.P(-125, 44, 0.3) : null, "vec blue"),
      mark("Independence, Missouri", () => on(1)() ? map.P(-94.4, 38.6, 0.6) : null, 'tick'), mark("Oregon City", () => on(1)() ? map.P(-122.6, 44.8, 0.6) : null, 'tick'),
      mark("ouro, 1848", () => on(1)() ? map.P(...M.TRAIL.mill, 1.6) : null, "vec blue"),
      mark("Terra natal dos cherokees", () => on(2)() ? map.P(-84.4, 34.3, 0.6) : null, 'tick'), mark("Território Indígena", () => on(2)() ? map.P(-96.5, 35.2, 0.6) : null, 'tick'),
      mark("Promontory Summit", () => on(3)() ? map.P(-112.55, 42.4, 1.0) : null, 'vec'), mark("Sacramento", () => on(3)() ? map.P(-121.49, 38.1, 0.6) : null, 'tick'),
      mark("Omaha", () => on(3)() ? map.P(-95.94, 40.8, 0.6) : null, 'tick'), mark("Ellis Island", () => on(3)() ? map.P(-73.4, 41.3, 1.4) : null, "vec blue"),
      mark("Rio Mississippi", () => map.P(-90.6, 33, 0.5), 'tick'));
  }

  return { labels, update(s, look) { now = s.c; for (const u of ups) u(s.c, look); } };
}
