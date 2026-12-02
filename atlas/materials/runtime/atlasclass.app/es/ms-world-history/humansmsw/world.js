// The figure for Early humans and the farming revolution: one scene per idea along +x, the camera flying between them.
// Colour code. Peopling the world (cover, 1.2, 1.3): blue Africa, our species' home; red the lands people reach as the
// years pass, and the paths they spread along. The dig (1.1): red the find being uncovered now. The farming map (1.4):
// red the places farming began, spreading out from each. The village (1.5, 1.6): red the stored surplus and the
// specialists it feeds, blue the grain in the fields. Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { hexMap, pawn, placed, camAt as cam, mark, mover, sc, smooth, block, temple, wall, rng, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { spread: 0, dig: 52, farm: 96, village: 148 };
const MAP = { key: 'world', w: 36, crop: [-170, 190, -56, 76] };
// the world point over (lon, lat) on the scene's map, for the pages' cameras
export const camAt = (scene, lon, lat) => cam(MAP.key, ST[scene], MAP.w, MAP.crop, lon, lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapAt = (X, parent) => hexMap(parent, MAP.key, { ...placed(MAP.key, X, MAP.w, MAP.crop), graticule: 30, name: "Tierra" });

  // ---------- cover, 1.2, 1.3: our species spreads out of Africa ----------
  {
    const X = ST.spread, map = mapAt(X, asm('land', root, { title: "El mundo", sub: "con las costas de hoy; en la era glacial, los mares estaban más bajos" }));
    const ya = map.tiles.map(t => M.nearestWay(t.lon, t.lat).ya);
    const hg = asm('home', root, { title: "África", sub: `el hogar de nuestra especie: los fósiles más antiguos tienen unos ${M.k(M.SAPIENS)} años` });
    const home = map.layer(hg, { pal: 'blue', name: "África", where: t => ya[t.i] > M.SPREAD.from, grow: 0 }).all(1);
    const pg = asm('people', root, { title: "Tierras que alcanza la gente", sub: "cazadores-recolectores, algunas decenas a la vez, a lo largo de decenas de miles de años" });
    const spread = map.layer(pg, { pal: 'red', name: "Alcanzado por las personas", where: t => ya[t.i] <= M.SPREAD.from });
    const rg = asm('paths', root, { title: "Rutas de la expansión", sub: "a lo largo de costas y valles fluviales, y por puentes de tierra que quedaron al descubierto en la era glacial" });
    const paths = M.PATHS.map(p => ({ p, r: map.growRoute(rg, p.pts, { pal: 'red', r: 0.07, lift: 0.12, name: "Ruta de la expansión", n: 120 }), who: pawn(rg, { pal: 'red', name: "Cazadores-recolectores", s: 1.6 }) }));
    paths.forEach(q => q.who.traverse(o => { if (o.userData) o.userData.home = null; }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    labels.push(mark("África", () => P(20, 2)), mark("Europa", () => P(15, 56)), mark("Asia", () => P(95, 50)), mark("Australia", () => P(134, -30)),
      mark("las Américas", () => P(-95, 5)), mark("Beringia →", () => P(172, 58), 'tick'), mark("← desde Siberia", () => P(-150, 72), 'tick'));
    ups.push(s => {
      spread.set(t => M.reached(ya[t.i], s.c)); home.all(1);
      const y = M.yaOf(s.c), fade = 1 - smooth(0.93, 0.99, M.spreadU(s.c));
      for (const q of paths) {
        const u = Math.min(Math.max((q.p.a - y) / (q.p.a - q.p.b), 0), 1);
        q.r.set(u * fade > 0 ? u : 0); q.r.visible = q.r.visible && fade > 0.02;
        const live = u > 0.01 && u < 0.999 && fade > 0.5;
        sc(q.who, live ? 1 : 0); if (live) q.who.position.copy(q.r.at(u));
      }
      map.flush();
    });
  }

  // ---------- 1.1 the dig: the deeper the layer, the older it is ----------
  {
    const X = ST.dig, W = 9, D = 4, H = 1.1, n = M.LAYERS.length;
    const pals = ['paper', 'base', 'dark', 'base'];
    const lg = asm('layers', root, { title: "Capas de suelo", sub: "depositadas una sobre otra: cuanto más profundas, más antiguas" });
    // each layer: a left and a right slab that stay, and a middle slab the dig takes away
    const mids = M.LAYERS.map((L, i) => {
      const y = -i * H - H / 2;
      for (const sx of [-1, 1]) part(lg, box((W - 2.4) / 2, H * 0.98, D, 0.02), { pal: pals[i], tone: 'mid', name: `Capa: ${L.name}`, pos: [X + sx * (W + 2.4) / 4, y, 0] });
      part(lg, box(2.4, H * 0.98, D / 2 - 0.6, 0.02), { pal: pals[i], tone: 'mid', name: `Capa: ${L.name}`, pos: [X, y, -D / 4 - 0.3] });
      return mover(lg, box(2.4, H * 0.98, D / 2 + 0.6, 0.02), { pal: pals[i], tone: 'mid', name: `Capa: ${L.name}`, pos: [X, y, D / 4 - 0.3] });
    });
    // the finds, one in each layer, at the middle of the dig
    const fg = asm('finds', root, { title: "Artefactos", sub: "cosas que la gente hizo y dejó" });
    const coin = part(fg, cyl(0.22, 0.05, 24), { pal: 'paper', tone: 'mid', name: "Una moneda moderna" });
    const pot = new THREE.Group(); fg.add(pot);
    const dbl = shadeMat('paper').clone(); dbl.side = THREE.DoubleSide;   // curved sherds: both faces show
    for (const [a, dx] of [[0, -0.25], [1.2, 0.2], [2.6, 0.05]]) part(pot, new THREE.CylinderGeometry(0.4, 0.34, 0.3, 16, 1, true, a, 1.1), { pal: 'paper', tone: 'mid', name: "Pedazos de vasijas de barro", pos: [dx, 0.15, 0], mat: dbl });
    const seeds = new THREE.Group(); fg.add(seeds);
    const r = rng(41); for (let i = 0; i < 14; i++) part(seeds, new THREE.SphereGeometry(0.06, 10, 8), { pal: 'dark', tone: 'mid', name: "Semillas de trigo carbonizadas", pos: [(r() - 0.5) * 0.7, 0.06, (r() - 0.5) * 0.5] });
    const point = part(fg, new THREE.ConeGeometry(0.16, 0.7, 4), { pal: 'base', tone: 'mid', name: "Una punta de lanza de piedra", rot: [0, 0, Math.PI / 2] });
    const finds = [coin, pot, seeds, point];
    finds.forEach(f => { f.userData.home = null; f.traverse(o => { if (o.userData) o.userData.home = null; }); });
    // the red copy of each find, shown while it is the one being uncovered
    const ng = asm('newfind', root, { title: "El hallazgo que se descubre", sub: "su capa lo fecha: cuanto más profunda, más antigua" });
    const now = mover(ng, new THREE.SphereGeometry(0.12, 16, 12), { pal: 'red', tone: 'hi', name: "El hallazgo que se descubre" });
    const ag = asm('archaeologist', root, { title: "El arqueólogo", sub: "excava capa por capa y registra dónde está cada cosa" });
    const who = pawn(ag, { pal: 'blue', name: "Arqueólogo", s: 3 }); who.position.set(X - 2.2, 0, 1.2);
    labels.push(...M.LAYERS.map((L, i) => mark(`${L.name}<br><small>${i ? `hace unos ${M.k(L.ya)} años` : 'today'}</small>`, () => V(X + W / 2 + 1.6, -i * H - H / 2, 0), 'tick')),
      mark("más antiguo ↓", () => V(X - W / 2 - 1.0, -n * H / 2, 0), 'axis'));
    ups.push(s => {
      const d = M.digDepth(s.c), cur = M.digLayer(s.c);
      // each find rides the floor of the dig down through its layer, and shows once the dig is most of the way through it
      mids.forEach((m, i) => { const left = 1 - Math.min(Math.max(d - i, 0), 1); m.scale.set(1, Math.max(left, 1e-3), 1); m.position.y = -(i + 1) * H + H * 0.98 * left / 2; m.visible = left > 0.01;
        finds[i].position.set(X, -(i + 1) * H + H * 0.98 * left + (i === 3 ? 0.16 : 0.02), 0.6); finds[i].visible = d > i + 0.55; });
      const show = d > cur + 0.55 && d < n - 0.02; now.visible = show;
      if (show) now.position.copy(finds[cur].position).add(V(0, 0.7, 0));
    });
  }

  // ---------- 1.4 the farming revolution: farming begins on its own in several places, then spreads ----------
  {
    const X = ST.farm, map = mapAt(X, asm('farmland', root, { title: "El mundo", sub: "donde la agricultura comenzó por sí sola" }));
    const cg = asm('centers', root, { title: "Dónde comenzó la agricultura", sub: "en al menos cinco lugares, cada uno por su cuenta" });
    const near = map.tiles.map(t => { let b = null, d = Infinity; for (const f of M.FARMS) { const e = Math.hypot((t.lon - f.lon) * Math.cos(t.lat * Math.PI / 180), t.lat - f.lat); if (e < d) { d = e; b = f; } } return { f: b, d }; });
    const fl = map.layer(cg, { pal: 'red', name: "Tierras de cultivo", where: t => near[t.i].d < 11 });
    const pins = M.FARMS.map(f => map.pin(cg, f.lon, f.lat, { pal: 'ink', name: `${f.where}: ${f.crops}`, s: 1.6 }));
    const P = (lo, la, y = 0.9) => map.P(lo, la, y);
    labels.push(...M.FARMS.map(f => ({ ...mark('', () => M.farmOn(f, now) > 0.5 ? P(f.lon, f.lat) : null), text: () => `${f.where}<br><small>${M.bce(f.y)}</small>` })));
    let now = 0;
    ups.push(s => {
      now = s.c; const y = M.farmYear(s.c), out = 1 - smooth(0.93, 0.99, M.farmU(s.c));
      fl.set(t => { const { f, d } = near[t.i]; const r = Math.max(0, (y - f.y) / 450); return d < r ? out : 0; });
      M.FARMS.forEach((f, i) => sc(pins[i], M.farmOn(f, s.c)));
      map.flush();
    });
  }

  // ---------- 1.5, 1.6 a farming village: fields, houses, the stored surplus, and the jobs it feeds ----------
  {
    const X = ST.village;
    part(root, box(16, 0.2, 9, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.1, 0] });
    // fields of grain: rows of stalks that grow and are cut each year
    const gg = asm('fields', root, { title: "Campos de grano", sub: "trigo y cebada, sembrados y cosechados cada año" });
    const stalk = new THREE.CylinderGeometry(0.03, 0.05, 1, 6); stalk.translate(0, 0.5, 0);
    const stalks = [];
    for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) stalks.push(mover(gg, stalk, { pal: 'blue', tone: 'lo', name: "Grano", pos: [X - 7 + i * 0.36, 0, -3.6 + j * 0.42] }));
    for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) stalks.push(mover(gg, stalk, { pal: 'blue', tone: 'lo', name: "Grano", pos: [X - 7 + i * 0.36, 0, 0.8 + j * 0.42] }));
    // houses packed wall to wall, entered by ladders through the roof (as at Çatalhöyük)
    const hg = asm('houses', root, { title: "Casas de adobe", sub: "pegadas unas a otras, con entrada por el techo" });
    const HOUSES = [[0, -1.2], [1.1, -1.2], [2.2, -1.2], [0, 0], [1.1, 0], [2.2, 0], [3.3, -0.6], [0.55, 1.2], [1.65, 1.2]];
    for (const [hx, hz] of HOUSES) {
      block(hg, { w: 1.05, d: 1.15, h: 0.7, pal: 'paper', name: "Casa de adobe", pos: [X + hx, 0, hz] });
      part(hg, box(0.04, 0.6, 0.2, 0.01), { pal: 'dark', tone: 'mid', name: "Escalera del techo", pos: [X + hx + 0.2, 0.95, hz], rot: [0, 0, 0.35] });
    }
    // the storeroom and its baskets of surplus grain
    const sg = asm('surplus', root, { title: "El excedente", sub: `grano más allá de lo que come la aldea: aquí, ${M.SURPLUS} canastas al año (hipotético)` });
    block(sg, { w: 1.6, d: 1.2, h: 0.5, pal: 'base', name: "Almacén", pos: [X + 5.2, 0, -1.2] });
    const baskets = Array.from({ length: M.SURPLUS * M.VILLAGE.years }, (_, i) => mover(sg, cyl(0.16, 0.26, 14, 0.2), { pal: 'red', tone: 'mid', name: "Canasta de grano", pos: [X + 4.65 + (i % 4) * 0.37, 0.63, -1.6 + Math.floor(i / 4) * 0.4] }));
    // farmers, and the specialists the surplus can feed
    const pg = asm('farmers', root, { title: "Agricultores", sub: "la mayoría de la gente de una aldea agrícola producía alimentos" });
    const farmers = Array.from({ length: 5 }, () => pawn(pg, { pal: 'paper', name: "Campesino", s: 2.2 }));
    farmers.forEach(f => f.traverse(o => { if (o.userData) o.userData.home = null; }));
    const jg = asm('specialists', root, { title: "Especialistas", sub: "personas alimentadas por el excedente, libres para hacer otros trabajos" });
    const jobs = M.JOBS.map((j, i) => { const p = pawn(jg, { pal: 'red', name: j[0].toUpperCase() + j.slice(1), s: 2.2 }); p.position.set(X + 4.6 + i * 0.6, 0, 0.6); p.traverse(o => { if (o.userData) o.userData.home = null; }); return p; });
    // the town it becomes: a wall and a temple (1.6)
    const tg = asm('town', root, { title: "De aldea a ciudad", sub: "murallas, un templo y líderes que los dirigen" });
    const townParts = [wall(tg, [X - 1.4, -2.2], [X + 6.6, -2.2]), wall(tg, [X - 1.4, 2.4], [X + 6.6, 2.4]), wall(tg, [X - 1.4, -2.2], [X - 1.4, 2.4]), wall(tg, [X + 6.6, -2.2], [X + 6.6, 2.4]),
      (() => { const t = temple(tg, { w: 1.6, d: 1.1, h: 0.95, cols: 4, rows: 3, name: "Templo" }); t.position.set(X + 4.7, 0, 1.6); return t; })()];
    townParts.forEach(o => o.traverse(m => { if (m.userData) m.userData.home = null; }));
    labels.push(mark('fields', () => V(X - 5.6, 0.4, -4.4)), mark('houses', () => V(X + 1.1, 1.5, -2.0)), mark('storeroom', () => V(X + 5.2, 1.4, -2.2)),
      { ...mark('', () => V(X, 3.8, 0), 'board'), text: () => `año ${M.villYear(now) + 1}: ${M.season(now)}<br><small>excedente almacenado: ${Math.floor(M.stored(now) + 1e-6)} canastas</small>` });
    let now = 0;
    ups.push((s, lk) => {
      now = s.c; const g = M.grain(s.c), st = M.stored(s.c), city = lk.city || 0;
      for (const m of stalks) { m.scale.set(1, Math.max(g * 0.75, 1e-3), 1); m.visible = g > 0.02; }
      baskets.forEach((b, i) => sc(b, Math.min(Math.max(st - i, 0), 1)));
      // farmers walk out to the fields at planting and harvest, home in between
      const work = Math.max(smooth(0, 0.08, M.seasonU(s.c)) * (1 - smooth(0.2, 0.3, M.seasonU(s.c))), smooth(0.55, 0.62, M.seasonU(s.c)) * (1 - smooth(0.74, 0.8, M.seasonU(s.c))));
      farmers.forEach((f, i) => f.position.set(X - 0.6 - work * (4.4 - i * 0.4), 0, -0.4 + (i - 2) * 0.9 * (0.4 + work)));
      // a specialist appears for every four baskets in store (more once the village is a town)
      jobs.forEach((p, i) => sc(p, Math.max(Math.min(st / 4 - i, 1), city)));
      townParts.forEach(o => sc(o, city));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
