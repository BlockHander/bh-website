// The figure: two maps along +x, the camera flying between them page by page.
// The seaboard: the thirteen colonies rise one by one as the years run from 1600 to 1740 (drawn with today's state
// lines, so Maine is with Massachusetts and West Virginia with Virginia). The Atlantic: the trade routes of the
// colonial economy, a ship sailing each.
// Colour code: red is the region or route the page is about; blue the other colonies, or the rest of the triangle
// trade; dark the trade with England. Every moving thing runs on its scene's run, so the loop never jumps.
import * as THREE from 'three';
import { part, box } from '../engine/parts.js';
import { fitMap, proj, ship, own, grow, ends, mark, live, smooth, V } from '../ush.js';
import * as M from './model.js';

// where each scene sits along x, and each map's crop and width (pages.js aims its cameras with the same numbers)
export const ST = { map: 0, trade: 52 };
export const SEA = { crop: [-86, -66, 30, 46.5], W: 22 };
export const ATL = { crop: [-100, 15, 0, 60], W: 34 };
export const EP = proj('east', SEA.crop, SEA.W, ST.map);
export const AP = proj('atlantic', ATL.crop, ATL.W, ST.trade);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- the seaboard: the thirteen colonies, founded one by one ----------
  {
    const land = asm('land', root, { title: "La costa atlántica", sub: "la costa este de Norteamérica, como relieve de papel" });
    const map = fitMap(land, 'east', SEA.crop, SEA.W, ST.map, 0, { graticule: 5, name: "Tierra" });
    const groups = Object.fromEntries(Object.entries(M.REGIONS).map(([k, name]) =>
      [k, asm(k, root, { title: name[0].toUpperCase() + name.slice(1), sub: M.inRegion(k).map(c => c[0]).join(', ') })]));
    const cols = M.COLONIES.map(([name, codes, year, reg, town]) => {
      const where = t => codes.includes(t.state);
      const red = map.layer(groups[reg], { where, pal: 'red', name, lift: 0.5 }), blue = map.layer(groups[reg], { where, pal: 'blue', name, lift: 0.5 });
      const pin = map.pin(groups[reg], town[1], town[2], { name: `${town[0]} (${year})`, s: 1.1 }); own(pin);
      const ts = map.tiles.filter(t => t.state === codes[0]), c = V();
      for (const t of ts) c.add(V(t.x, 0, t.z)); c.multiplyScalar(1 / ts.length);
      return { name, codes, year, reg, red, blue, pin, c, base: pin.position.clone() };
    });
    // the colony's two letters over its land once it rises; New England's small ones sit just offshore
    const OFF = { MA: [1.1, 0.9], NH: [0.5, -0.6], CT: [-0.2, 0.9], RI: [0.8, 1.0], DE: [0.9, 0.3], NJ: [0.9, 0], MD: [0.2, 0.5] };
    for (const k of cols) labels.push(mark(k.codes[0], () => M.rise(now, k.year) > 0.5 ? k.c.clone().add(V(...(OFF[k.codes[0]] ? [OFF[k.codes[0]][0], 0, OFF[k.codes[0]][1]] : [0, 0, 0]))).setY(1.2) : null));
    const [lx, , lz] = EP(-86, 46);
    labels.push(live(V(lx + 0.5, 0.6, lz + 0.8), () => `${Math.floor(M.foundYear(now))}`, 'board'));
    ups.push((s, look) => {
      for (const k of cols) {
        const u = M.rise(s.c, k.year), on = (look[k.reg] ?? 0) > 0.5;
        k.red.all(on ? u : 0); k.blue.all(on ? 0 : u);
        grow(k.pin, smooth(0, 0.6, u)); k.pin.position.copy(k.base).setY(k.base.y + 0.5 * u);
      }
      map.flush();
    });
  }

  // ---------- the Atlantic: the triangle trade, the Middle Passage, and trade with England ----------
  {
    const land = asm('atlantic', root, { title: "El mundo atlántico", sub: "América, Europa y África" });
    const map = fitMap(land, 'atlantic', ATL.crop, ATL.W, ST.trade, 0, { graticule: 10, name: "Tierra" });
    const G = { passage: asm('passage', root, { title: "El Pasaje del Medio", sub: "africanos esclavizados llevados a través del Atlántico" }),
      triangle: asm('triangle', root, { title: "El comercio triangular", sub: "Nueva Inglaterra, África Occidental y las Indias Occidentales" }),
      england: asm('england', root, { title: "El comercio con Inglaterra", sub: "materias primas hacia allá, productos manufacturados de regreso" }) };
    const pal = r => r.key === 'passage' ? 'red' : r.leg ? 'blue' : 'dark';
    const grp = r => r.key === 'passage' ? G.passage : r.leg ? G.triangle : G.england;
    const legs = M.ROUTES.map(r => {
      const pts = [M.PORTS[r.from], ...r.via, M.PORTS[r.to]];
      const route = map.route(grp(r), pts, { pal: pal(r), r: 0.07, lift: 0.08, name: `${r.goods}` });
      const sh = own(ship(grp(r), { pal: pal(r), sail: 'paper', s: 1.5, name: `Un barco que lleva ${r.goods}`, masts: 2 }));
      return { r, route, sh };
    });
    const portName = { boston: "Boston", africa: "África Occidental", jamaica: "las Indias Occidentales", london: "Londres", charles: "Charles Town" };
    for (const [k, [lo, la]] of Object.entries(M.PORTS)) { map.pin(land, lo, la, { name: portName[k], s: 1.4 }); labels.push(mark(portName[k], map.P(lo, la, 0.9).add(V(0, 0, -0.6)))); }
    labels.push(mark("el pasaje medio", map.P(-30, 9, 0.6), "vec red"));
    const T = V();
    ups.push(s => {
      for (const { r, route, sh } of legs) {
        const u = M.shipU(s.c, r), local = r.leg ? M.tradeU(s.c) * 3 - (r.leg - 1) : 0.5;
        const vis = r.leg ? (local >= 0 && local <= 1 ? ends(local, 0.12) : 0) : ends(u, 0.1);
        grow(sh, vis);
        sh.position.copy(route.at(u)).setY(0.3);
        T.copy(route.at(Math.min(u + 0.01, 1))).sub(route.at(Math.max(u - 0.01, 0)));
        sh.rotation.y = Math.atan2(-T.z, T.x);
      }
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
