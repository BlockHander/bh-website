// The figure for Mesopotamia: one scene per idea along +x, the camera flying between them.
// Colour code. The map (cover, 2.4, 2.6): blue the Tigris and Euphrates and the Phoenician ships; red the Fertile
// Crescent on the cover, then each empire in turn. Irrigation (2.1): blue the river and its flood, red the water the
// canals carry to the fields. The city (2.2): red the shrine on top of the ziggurat, where the city's god was served.
// Writing (2.3, 2.5): red the wedge being pressed and the law being read; blue the cart's wheels. Every loop closes on
// its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import { hexMap, pawn, ship, placed, camAt as cam, mark, mover, sc, smooth, fadeMat, tiers, wall, block, inPoly, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { map: 0, canal: 44, city: 82, tablet: 122 };
const MAP = { key: 'islam', w: 24, crop: [30, 56, 24, 40] };
export const camAt = (lon, lat) => cam(MAP.key, ST.map, MAP.w, MAP.crop, lon, lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- cover, 2.4, 2.6: the land between the rivers, and its empires ----------
  {
    const X = ST.map, map = hexMap(asm('land', root, { title: "Asia sudoccidental", sub: "la Media Luna Fértil y las tierras que la rodean" }), MAP.key, { ...placed(MAP.key, X, MAP.w, MAP.crop), name: "Tierra" });
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const cg = asm('crescent', root, { title: "La Media Luna Fértil", sub: "un arco de tierras de cultivo desde el golfo Pérsico hasta el Mediterráneo" });
    const cres = map.layer(cg, { pal: 'red', name: "La Media Luna Fértil", where: t => inPoly(M.CRESCENT, t.lon, t.lat), grow: 0 });
    const eg = asm('empires', root, { title: "Imperios", sub: "un gobernante sobre muchas ciudades-estado y pueblos" });
    const emps = M.EMPIRES.map(e => map.layer(eg, { pal: 'red', name: e.name[0].toUpperCase() + e.name.slice(1), where: t => inPoly(e.poly, t.lon, t.lat), lift: 0.16 }));
    const rg = asm('rivers', root, { title: "El Tigris y el Éufrates", sub: "se desbordan cada primavera, cuando se derrite la nieve de las montañas del norte" });
    map.route(rg, M.TIGRIS, { pal: 'blue', tone: 'hi', r: 0.08, lift: 0.06, name: "El Tigris" });
    map.route(rg, M.EUPHRATES, { pal: 'blue', tone: 'hi', r: 0.08, lift: 0.06, name: "El Éufrates" });
    const pg = asm('cities', root, { title: "Ciudades", sub: "Uruk, Ur, Babilonia, Nínive" });
    for (const c of M.CITIES) map.pin(pg, c.lon, c.lat, { pal: 'ink', name: `${c.name}: ${c.what}`, s: 1.5 });
    // Phoenician ships sail west from Tyre and back (2.6)
    const fg = asm('phoenicians', root, { title: "Comerciantes fenicios", sub: "navegaban por el Mediterráneo desde Tiro, Sidón y Biblos" });
    const tyre = [35.2, 33.27], lane = map.route(fg, [tyre, [33.6, 33.5], [31.8, 33.8], [30.2, 34.0]], { pal: 'blue', tone: 'lo', r: 0.03, lift: 0.04, name: "Ruta marítima" });
    map.pin(fg, ...tyre, { pal: 'blue', name: "Tiro", s: 1.2 });
    const boats = [0, 1].map(() => { const b = ship(fg, { s: 1.1, masts: 1, sail: 'blue', name: "Barco fenicio" }); b.traverse(o => { if (o.userData) o.userData.home = null; }); return b; });
    const MARK = { uruk: [0.9, 0.3], ur: [0.9, 0.9], babylon: [-1.2, 0], nineveh: [-1.2, 0] };
    labels.push(...M.CITIES.map(c => mark(c.name, () => P(c.lon, c.lat, 0.9).add(V(MARK[c.key][0], 0, MARK[c.key][1])))),
      mark("Tigris", () => P(43.6, 35.2, 0.3).add(V(0.9, 0, 0)), 'tick'), mark("Éufrates", () => P(40.2, 34.6, 0.3).add(V(0, 0, 0.7)), 'tick'),
      mark("Golfo Pérsico", () => P(51, 27.5, 0)), mark("mar Mediterráneo", () => P(32.2, 35.4, 0)), mark("Fenicia", () => (lk.emp || 0) > 0.5 ? P(36.6, 34.2, 0.4) : null, 'tick'));
    let lk = {};
    ups.push((s, look) => {
      lk = look; const emp = look.emp || 0;
      cres.all(1 - emp);
      emps.forEach((L, i) => L.all(emp * M.empOn(i, s.c)));
      boats.forEach((b, j) => { const u = M.frac(s.c / 12 + j / 2), v = u < 0.5 ? 2 * u : 2 - 2 * u; b.position.copy(lane.at(v)); b.rotation.y = u < 0.5 ? Math.PI : 0; sc(b, emp * Math.sin(Math.PI * M.frac(2 * u)) ** 0.3); });
      map.flush();
    });
  }

  // ---------- 2.1 irrigation: the flood, the silt, and canals that carry water to the fields ----------
  {
    const X = ST.canal;
    part(root, box(15, 0.3, 9.5, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.15, 0.4] });
    const rg = asm('river', root, { title: "El río", sub: "crece cada primavera con la nieve derretida de las montañas" });
    const river = mover(rg, box(15, 0.3, 1.6, 0.03), { pal: 'blue', tone: 'mid', name: "El río" });
    for (const z of [-3.8, -1.6]) part(rg, box(15, 0.36, 0.3, 0.03), { pal: 'base', tone: 'mid', name: "Dique: un bordo de tierra", pos: [X, 0.18, z] });
    const fm = fadeMat('blue', 0), floodSheet = mover(rg, box(14, 0.06, 7, 0.02), { pal: 'blue', tone: 'lo', name: "Agua de inundación", mat: fm });
    floodSheet.position.set(X, 0.32, 1.3);
    // canals: a main canal from the river, and branches between the fields
    const cg = asm('canals', root, { title: "Canales de riego", sub: "cavados y limpiados por agricultores que trabajaban juntos, bajo los líderes de la ciudad" });
    const CAN = [[[X - 2.6, -1.45], [X - 2.6, 4.4]], [[X - 6.6, 1.2], [X + 6.6, 1.2]], [[X - 6.6, 3.6], [X + 6.6, 3.6]]];
    for (const [[x0, z0], [x1, z1]] of CAN) part(cg, box(Math.abs(x1 - x0) + 0.3, 0.06, Math.abs(z1 - z0) + 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "Canal", pos: [(x0 + x1) / 2, 0.03, (z0 + z1) / 2] });
    const gate = part(cg, box(0.5, 0.5, 0.2, 0.02), { pal: 'base', tone: 'mid', name: "Compuerta: se abría para dejar entrar el agua", pos: [X - 2.6, 0.25, -1.45] });
    const drops = Array.from({ length: 18 }, () => mover(cg, new THREE.SphereGeometry(0.12, 12, 8), { pal: 'red', tone: 'hi', name: "Agua para los campos" }));
    // the path a drop takes: through the gate, down the main canal, then along one branch
    const paths = [1.2, 3.6].flatMap(zb => [-1, 1].map(dir => [V(X - 2.6, 0.12, -1.4), V(X - 2.6, 0.12, zb), V(X - 2.6 + dir * 4, 0.12, zb)]));
    const along = (p, u) => { const a = p[0].distanceTo(p[1]), b = p[1].distanceTo(p[2]), d = u * (a + b); return d < a ? p[0].clone().lerp(p[1], d / a) : p[1].clone().lerp(p[2], (d - a) / b); };
    // fields of grain between the canals, and the silt the flood leaves on them
    const fg = asm('fields', root, { title: "Campos", sub: "cebada y trigo, cultivados con agua de los canales" });
    const sg = asm('silt', root, { title: "Limo", sub: "lodo rico que deja la inundación: hacía fértil el suelo" });
    const stalk = new THREE.CylinderGeometry(0.03, 0.05, 1, 6); stalk.translate(0, 0.5, 0);
    const stalks = [], silts = [];
    for (const zc of [-0.1, 2.4]) for (const xc of [X - 4.8, X - 0.4, X + 4.0]) {
      part(fg, box(3.4, 0.05, 1.9, 0.02), { pal: 'base', tone: 'lo', name: "Campo", pos: [xc, 0.02, zc] });
      silts.push(mover(sg, box(3.3, 0.05, 1.8, 0.02), { pal: 'dark', tone: 'lo', name: "Limo", pos: [xc, 0.05, zc] }));
      for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) stalks.push(mover(fg, stalk, { pal: 'paper', tone: 'lo', name: "Grano", pos: [xc - 1.4 + i * 0.47, 0.06, zc - 0.7 + j * 0.47] }));
    }
    const farmers = [0, 1, 2].map(i => { const p = pawn(fg, { pal: 'paper', name: "Campesino", s: 2 }); p.position.set(X - 6.6 + i * 6.2, 0, 5.1); return p; });
    labels.push(mark('river', () => V(X + 6.2, 0.9, -2.7)), mark('levee', () => V(X + 6.4, 0.6, -1.4), 'tick'), mark('canal', () => V(X - 3.6, 0.5, -0.9), 'tick'), mark('fields', () => V(X + 5.6, 0.5, 0.1), 'tick'),
      { ...mark('', () => V(X, 3.6, 0), 'board'), text: () => M.yearStep(now) });
    ups.push(s => {
      const f = M.flood(s.c), w = M.water(s.c), g = M.grain(s.c), si = M.silt(s.c);
      river.position.set(X, 0.15 + 0.25 * f, -2.7); river.scale.y = 1 + 1.6 * f;
      fm.uniforms.uOpacity.value = 0.35 * f; floodSheet.visible = f > 0.02;
      silts.forEach(m => { m.scale.y = Math.max(si, 1e-3); m.visible = si > 0.02; });
      drops.forEach((d, i) => { const u = M.frac(s.c / 4 + i / drops.length); sc(d, w * Math.sin(Math.PI * u) ** 0.4); if (d.visible) d.position.copy(along(paths[i % 4], u)); });
      stalks.forEach(m => { m.scale.set(1, Math.max(0.7 * g, 1e-3), 1); m.visible = g > 0.02; });
      gate.position.y = 0.25 + 0.4 * w;
    });
  }

  // ---------- 2.2 a Sumerian city-state: a wall, houses, and the ziggurat at its heart ----------
  {
    const X = ST.city;
    part(root, box(15, 0.2, 11, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X + 1.5, -0.1, 0] });
    const zg = asm('ziggurat', root, { title: "El zigurat", sub: "un templo escalonado de adobe; al dios de la ciudad se le servía en el santuario de la cima" });
    const zig = tiers(zg, { n: M.ZIG.tiers, w0: 4.4, w1: 2.0, d0: 3.2, d1: 1.4, h: 0.75, pal: 'base', name: "Zigurat" });
    zig.group.position.set(X, 0, -0.6);
    part(zg, box(0.7, 0.05, 2.5, 0.02), { pal: 'paper', tone: 'mid', name: "Escalinata", pos: [X, 0.75, 1.75], rot: [0.62, 0, 0] });
    part(zg, box(1.0, 0.55, 0.8, 0.02), { pal: 'red', tone: 'mid', name: "Santuario del dios de la ciudad", pos: [X, 2.25 + 0.27, -0.6] });
    const wg = asm('citywall', root, { title: "La muralla de la ciudad", sub: `La de Uruk medía unos ${M.URUK_WALL} km` });
    const W = [[X - 5, -4.4], [X + 5, -4.4], [X + 5, 4.4], [X - 5, 4.4]];
    W.forEach((a, i) => { const b = W[(i + 1) % 4]; if (i === 2) { wall(wg, a, [X + 0.8, 4.4], { h: 0.55 }); wall(wg, [X - 0.8, 4.4], b, { h: 0.55 }); } else wall(wg, a, b, { h: 0.55 }); });
    const hg = asm('homes', root, { title: "Casas y talleres", sub: "adobe, alrededor de patios, a lo largo de calles estrechas" });
    for (const [hx, hz] of [[-3.8, -3.2], [-2.7, -3.2], [-3.8, -2.1], [3.6, -3.2], [3.6, -2.1], [2.5, -3.2], [-3.8, 1.6], [-2.7, 2.7], [-3.8, 2.7], [3.6, 1.6], [3.6, 2.7], [2.5, 2.7]])
      block(hg, { w: 0.95, d: 0.95, h: 0.45 + 0.15 * ((hx * 7 + hz * 3) % 2 === 0), pal: 'paper', name: "Casa de adobe", pos: [X + hx, 0, hz] });
    // people walk in through the gate with offerings and climb to the shrine
    const pg = asm('worshippers', root, { title: "Personas que llevan ofrendas", sub: "grano, animales y bienes para el dios y las bodegas del templo" });
    const walkers = Array.from({ length: M.CITY.walkers }, () => { const p = pawn(pg, { pal: 'paper', name: "Devoto", s: 1.6 }); p.traverse(o => { if (o.userData) o.userData.home = null; }); return p; });
    const route = [V(X, 0, 6.2), V(X, 0, 4.4), V(X, 0, 2.9), V(X, 0.75, 1.75 - 0.9), V(X, 1.5, 0.6), V(X, 2.25, -0.1)];
    const curve = new THREE.CatmullRomCurve3(route);
    // the social classes, as a stack of slabs beside the city (widest at the bottom: most people)
    const kg = asm('classes', root, { title: "Clases sociales", sub: "unos pocos en la cima; la mayoría cultivaba la tierra" });
    M.CLASSES.forEach(([nm], i) => part(kg, box(3.2 - 0.6 * i, 0.5, 1.2, 0.03), { pal: i === 0 ? 'base' : 'paper', tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [X + 8.4, 0.25 + 0.5 * (M.CLASSES.length - 1 - i), 0] }));
    labels.push(mark('ziggurat', () => V(X - 2.8, 2.6, -0.6)), mark('shrine', () => V(X, 3.3, -0.6), 'tick'), mark("muralla de la ciudad", () => V(X + 5.2, 1.1, -4.6), 'tick'),
      ...M.CLASSES.map(([nm], i) => mark(nm, () => V(X + 11.6, 0.3 + 0.5 * (M.CLASSES.length - 1 - i), 0), 'tick')));
    ups.push(s => {
      walkers.forEach((p, i) => { const u = M.frac(s.c / M.CITY.run + i / walkers.length); p.position.copy(curve.getPointAt(Math.min(u / 0.9, 1))); sc(p, smooth(0, 0.06, u) * (1 - smooth(0.86, 0.92, u))); });
    });
  }

  // ---------- 2.3 writing and inventions; 2.5 Hammurabi's stele ----------
  {
    const X = ST.tablet;
    const tg = asm('tablet', root, { title: "Una tablilla de arcilla", sub: "arcilla húmeda, presionada con un estilete de caña y luego secada hasta endurecer" });
    part(tg, box(3.6, 0.3, 2.6, 0.12), { pal: 'base', tone: 'mid', name: "Tablilla de arcilla", pos: [X - 3, 0.15, 0] });
    const wedge = new THREE.ConeGeometry(0.09, 0.3, 3); wedge.rotateZ(Math.PI / 2);
    const wedges = Array.from({ length: M.WEDGES }, (_, i) => { const r = Math.floor(i / M.TABLET.per), c = i % M.TABLET.per;
      return mover(tg, wedge, { pal: 'ink', tone: 'mid', name: "Sector", pos: [X - 4.5 + c * 0.45 + (r % 2) * 0.12, 0.33, -0.85 + r * 0.55] }); });
    const ng = asm('newwedge', root, { title: "La cuña al presionarse", sub: "cuneiforme significa “en forma de cuña”" });
    const fresh = mover(ng, wedge, { pal: 'red', tone: 'hi', name: "Cuña nueva" });
    const stylus = mover(ng, cyl(0.05, 1.8, 10, 0.02), { pal: 'paper', tone: 'mid', name: "Estilete de caña" });
    // a cart on solid wheels, rolling back and forth (the wheel, about 3500 BCE)
    const wg = asm('wheel', root, { title: "La rueda", sub: "ruedas macizas de madera, alrededor de 3500 a. C." });
    const cart = new THREE.Group(); wg.add(cart);
    part(cart, box(1.6, 0.35, 0.9, 0.04), { pal: 'paper', tone: 'mid', name: "Carrito", pos: [0, 0.55, 0] });
    const wheels = [-0.5, 0.5].flatMap(x => [-0.52, 0.52].map(z => { const w = part(cart, cyl(M.CART.r, 0.1, 24), { pal: 'blue', tone: 'mid', name: "Rueda", pos: [x, M.CART.r, z], rot: [Math.PI / 2, 0, 0] }); w.userData.home = null; return w; }));
    cart.traverse(o => { if (o.userData) o.userData.home = null; });
    // the stele: a stone pillar, the king before the sun god at the top, the laws below
    const sg = asm('stele', root, { title: "La estela de Hammurabi", sub: `unas ${M.HAMMURABI.laws} leyes talladas en piedra, para que todos las vieran` });
    part(sg, box(1.7, 3.6, 0.6, 0.06), { pal: 'dark', tone: 'mid', name: "Estela", pos: [X + 4.6, 1.8, 0] });
    part(sg, new THREE.CylinderGeometry(0.85, 0.85, 0.6, 32, 1, false, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Estela", pos: [X + 4.6, 3.6, 0] });
    for (const [dx, h] of [[-0.3, 0.75], [0.3, 0.6]]) part(sg, cyl(0.12, h, 12), { pal: 'paper', tone: 'mid', name: dx < 0 ? "Hammurabi" : "Shamash, dios de la justicia", pos: [X + 4.6 + dx, 3.15 + h / 2, 0.32] });
    const lines = Array.from({ length: M.STELE.lines }, (_, i) => part(sg, box(1.3, 0.06, 0.04, 0.01), { pal: 'paper', tone: 'lo', name: "Una ley tallada", pos: [X + 4.6, 2.9 - i * 0.18, 0.31] }));
    const lg = asm('law', root, { title: "La ley leída", sub: "el castigo dependía de quién resultaba lastimado" });
    const lit = mover(lg, box(1.36, 0.1, 0.06, 0.01), { pal: 'red', tone: 'hi', name: "Ley leída" });
    labels.push(mark("tablilla de arcilla", () => V(X - 3, 0.5, 1.8)), mark('stylus', () => V(X - 1.0, 2.2, 0), 'tick'), mark("la rueda", () => V(X + 1.2, 1.4, 2.6)),
      mark("La estela de Hammurabi", () => V(X + 4.6, 4.9, 0)),
      { ...mark('', () => V(X + 4.6, -0.8, 0.8), 'tick'), text: () => { const L = M.lawNow(now); return `law ${L.n}`; } });
    ups.push(s => {
      const n = M.pressed(s.c), fade = 1 - smooth(0.9, 0.96, M.tabU(s.c));
      wedges.forEach((w, i) => { w.visible = i < n - 1 && fade > 0.02; });
      const cur = Math.max(0, Math.min(n - 1, M.WEDGES - 1)), p = wedges[cur].position, bob = 0.25 * Math.abs(Math.sin(Math.PI * M.WEDGES * M.tabU(s.c) / 0.8));
      fresh.visible = n > 0 && fade > 0.02; fresh.position.copy(p);
      stylus.position.set(p.x - 0.43, p.y + 0.82 + bob, p.z); stylus.rotation.set(0, 0, 0.5);   // its lower tip on the new wedge
      const x = M.cartX(s.c); cart.position.set(X + 1.2 + x, 0, 2.6); wheels.forEach(w => { w.rotation.y = -x / M.CART.r; });
      const k = Math.floor(M.steleU(s.c) * M.STELE.lines); lit.position.set(X + 4.6, 2.9 - k * 0.18, 0.33);
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
