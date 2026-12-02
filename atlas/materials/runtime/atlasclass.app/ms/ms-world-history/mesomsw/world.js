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
    const X = ST.map, map = hexMap(asm('land', root, { title: "Asia Barat Daya", sub: "Bulan Sabit Subur dan tanah di sekelilingnya" }), MAP.key, { ...placed(MAP.key, X, MAP.w, MAP.crop), name: "Daratan" });
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const cg = asm('crescent', root, { title: "Bulan Sabit Subur", sub: "lengkungan tanah pertanian dari Teluk Parsi ke Mediterranean" });
    const cres = map.layer(cg, { pal: 'red', name: "Bulan Sabit Subur", where: t => inPoly(M.CRESCENT, t.lon, t.lat), grow: 0 });
    const eg = asm('empires', root, { title: "Empayar", sub: "seorang pemerintah ke atas banyak negara kota dan bangsa" });
    const emps = M.EMPIRES.map(e => map.layer(eg, { pal: 'red', name: e.name[0].toUpperCase() + e.name.slice(1), where: t => inPoly(e.poly, t.lon, t.lat), lift: 0.16 }));
    const rg = asm('rivers', root, { title: "Sungai Tigris dan Eufrat", sub: "ia banjir setiap musim bunga, apabila salji mencair di pergunungan di utara" });
    map.route(rg, M.TIGRIS, { pal: 'blue', tone: 'hi', r: 0.08, lift: 0.06, name: "Sungai Tigris" });
    map.route(rg, M.EUPHRATES, { pal: 'blue', tone: 'hi', r: 0.08, lift: 0.06, name: "Sungai Eufrat" });
    const pg = asm('cities', root, { title: "Bandar", sub: "Uruk, Ur, Babylon, Nineveh" });
    for (const c of M.CITIES) map.pin(pg, c.lon, c.lat, { pal: 'ink', name: `${c.name}: ${c.what}`, s: 1.5 });
    // Phoenician ships sail west from Tyre and back (2.6)
    const fg = asm('phoenicians', root, { title: "Pedagang Phoenicia", sub: "belayar di Laut Mediterranean dari Tyre, Sidon dan Byblos" });
    const tyre = [35.2, 33.27], lane = map.route(fg, [tyre, [33.6, 33.5], [31.8, 33.8], [30.2, 34.0]], { pal: 'blue', tone: 'lo', r: 0.03, lift: 0.04, name: "Laluan laut" });
    map.pin(fg, ...tyre, { pal: 'blue', name: "Tyre", s: 1.2 });
    const boats = [0, 1].map(() => { const b = ship(fg, { s: 1.1, masts: 1, sail: 'blue', name: "Kapal Phoenicia" }); b.traverse(o => { if (o.userData) o.userData.home = null; }); return b; });
    const MARK = { uruk: [0.9, 0.3], ur: [0.9, 0.9], babylon: [-1.2, 0], nineveh: [-1.2, 0] };
    labels.push(...M.CITIES.map(c => mark(c.name, () => P(c.lon, c.lat, 0.9).add(V(MARK[c.key][0], 0, MARK[c.key][1])))),
      mark("Tigris", () => P(43.6, 35.2, 0.3).add(V(0.9, 0, 0)), 'tick'), mark("Efrat", () => P(40.2, 34.6, 0.3).add(V(0, 0, 0.7)), 'tick'),
      mark("Teluk Parsi", () => P(51, 27.5, 0)), mark("Laut Mediterranean", () => P(32.2, 35.4, 0)), mark("Phoenicia", () => (lk.emp || 0) > 0.5 ? P(36.6, 34.2, 0.4) : null, 'tick'));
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
    part(root, box(15, 0.3, 9.5, 0.03), { pal: 'board', tone: 'faint', name: "Tanah", pos: [X, -0.15, 0.4] });
    const rg = asm('river', root, { title: "Sungai", sub: "naik setiap musim bunga dengan salji yang mencair dari pergunungan" });
    const river = mover(rg, box(15, 0.3, 1.6, 0.03), { pal: 'blue', tone: 'mid', name: "Sungai" });
    for (const z of [-3.8, -1.6]) part(rg, box(15, 0.36, 0.3, 0.03), { pal: 'base', tone: 'mid', name: "Benteng: tebing tanah", pos: [X, 0.18, z] });
    const fm = fadeMat('blue', 0), floodSheet = mover(rg, box(14, 0.06, 7, 0.02), { pal: 'blue', tone: 'lo', name: "Air banjir", mat: fm });
    floodSheet.position.set(X, 0.32, 1.3);
    // canals: a main canal from the river, and branches between the fields
    const cg = asm('canals', root, { title: "Terusan pengairan", sub: "digali dan dibersihkan oleh petani yang bekerja bersama, di bawah pemimpin bandar" });
    const CAN = [[[X - 2.6, -1.45], [X - 2.6, 4.4]], [[X - 6.6, 1.2], [X + 6.6, 1.2]], [[X - 6.6, 3.6], [X + 6.6, 3.6]]];
    for (const [[x0, z0], [x1, z1]] of CAN) part(cg, box(Math.abs(x1 - x0) + 0.3, 0.06, Math.abs(z1 - z0) + 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "Saluran air", pos: [(x0 + x1) / 2, 0.03, (z0 + z1) / 2] });
    const gate = part(cg, box(0.5, 0.5, 0.2, 0.02), { pal: 'base', tone: 'mid', name: "Pintu air: dibuka untuk membenarkan air masuk", pos: [X - 2.6, 0.25, -1.45] });
    const drops = Array.from({ length: 18 }, () => mover(cg, new THREE.SphereGeometry(0.12, 12, 8), { pal: 'red', tone: 'hi', name: "Air untuk ladang" }));
    // the path a drop takes: through the gate, down the main canal, then along one branch
    const paths = [1.2, 3.6].flatMap(zb => [-1, 1].map(dir => [V(X - 2.6, 0.12, -1.4), V(X - 2.6, 0.12, zb), V(X - 2.6 + dir * 4, 0.12, zb)]));
    const along = (p, u) => { const a = p[0].distanceTo(p[1]), b = p[1].distanceTo(p[2]), d = u * (a + b); return d < a ? p[0].clone().lerp(p[1], d / a) : p[1].clone().lerp(p[2], (d - a) / b); };
    // fields of grain between the canals, and the silt the flood leaves on them
    const fg = asm('fields', root, { title: "Ladang", sub: "barli dan gandum, ditanam dengan air terusan" });
    const sg = asm('silt', root, { title: "Kelodak", sub: "lumpur kaya yang ditinggalkan banjir: ia menjadikan tanah subur" });
    const stalk = new THREE.CylinderGeometry(0.03, 0.05, 1, 6); stalk.translate(0, 0.5, 0);
    const stalks = [], silts = [];
    for (const zc of [-0.1, 2.4]) for (const xc of [X - 4.8, X - 0.4, X + 4.0]) {
      part(fg, box(3.4, 0.05, 1.9, 0.02), { pal: 'base', tone: 'lo', name: "Medan", pos: [xc, 0.02, zc] });
      silts.push(mover(sg, box(3.3, 0.05, 1.8, 0.02), { pal: 'dark', tone: 'lo', name: "Kelodak", pos: [xc, 0.05, zc] }));
      for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) stalks.push(mover(fg, stalk, { pal: 'paper', tone: 'lo', name: "Bijirin", pos: [xc - 1.4 + i * 0.47, 0.06, zc - 0.7 + j * 0.47] }));
    }
    const farmers = [0, 1, 2].map(i => { const p = pawn(fg, { pal: 'paper', name: "Petani", s: 2 }); p.position.set(X - 6.6 + i * 6.2, 0, 5.1); return p; });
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
    part(root, box(15, 0.2, 11, 0.03), { pal: 'board', tone: 'faint', name: "Tanah", pos: [X + 1.5, -0.1, 0] });
    const zg = asm('ziggurat', root, { title: "Ziggurat", sub: "kuil bertingkat daripada batu bata lumpur; tuhan bandar itu disembah di kuil kecil di puncak" });
    const zig = tiers(zg, { n: M.ZIG.tiers, w0: 4.4, w1: 2.0, d0: 3.2, d1: 1.4, h: 0.75, pal: 'base', name: "Ziggurat" });
    zig.group.position.set(X, 0, -0.6);
    part(zg, box(0.7, 0.05, 2.5, 0.02), { pal: 'paper', tone: 'mid', name: "Tangga", pos: [X, 0.75, 1.75], rot: [0.62, 0, 0] });
    part(zg, box(1.0, 0.55, 0.8, 0.02), { pal: 'red', tone: 'mid', name: "Kuil kecil tuhan bandar", pos: [X, 2.25 + 0.27, -0.6] });
    const wg = asm('citywall', root, { title: "Tembok bandar", sub: `tembok Uruk sepanjang kira-kira ${M.URUK_WALL} km` });
    const W = [[X - 5, -4.4], [X + 5, -4.4], [X + 5, 4.4], [X - 5, 4.4]];
    W.forEach((a, i) => { const b = W[(i + 1) % 4]; if (i === 2) { wall(wg, a, [X + 0.8, 4.4], { h: 0.55 }); wall(wg, [X - 0.8, 4.4], b, { h: 0.55 }); } else wall(wg, a, b, { h: 0.55 }); });
    const hg = asm('homes', root, { title: "Rumah dan bengkel", sub: "batu bata lumpur, mengelilingi halaman, di sepanjang jalan yang sempit" });
    for (const [hx, hz] of [[-3.8, -3.2], [-2.7, -3.2], [-3.8, -2.1], [3.6, -3.2], [3.6, -2.1], [2.5, -3.2], [-3.8, 1.6], [-2.7, 2.7], [-3.8, 2.7], [3.6, 1.6], [3.6, 2.7], [2.5, 2.7]])
      block(hg, { w: 0.95, d: 0.95, h: 0.45 + 0.15 * ((hx * 7 + hz * 3) % 2 === 0), pal: 'paper', name: "Rumah bata lumpur", pos: [X + hx, 0, hz] });
    // people walk in through the gate with offerings and climb to the shrine
    const pg = asm('worshippers', root, { title: "Orang membawa persembahan", sub: "bijirin, haiwan dan barangan untuk tuhan dan bilik simpanan kuil" });
    const walkers = Array.from({ length: M.CITY.walkers }, () => { const p = pawn(pg, { pal: 'paper', name: "Penyembah", s: 1.6 }); p.traverse(o => { if (o.userData) o.userData.home = null; }); return p; });
    const route = [V(X, 0, 6.2), V(X, 0, 4.4), V(X, 0, 2.9), V(X, 0.75, 1.75 - 0.9), V(X, 1.5, 0.6), V(X, 2.25, -0.1)];
    const curve = new THREE.CatmullRomCurve3(route);
    // the social classes, as a stack of slabs beside the city (widest at the bottom: most people)
    const kg = asm('classes', root, { title: "Kelas sosial", sub: "segelintir di puncak; kebanyakan orang bertani" });
    M.CLASSES.forEach(([nm], i) => part(kg, box(3.2 - 0.6 * i, 0.5, 1.2, 0.03), { pal: i === 0 ? 'base' : 'paper', tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [X + 8.4, 0.25 + 0.5 * (M.CLASSES.length - 1 - i), 0] }));
    labels.push(mark('ziggurat', () => V(X - 2.8, 2.6, -0.6)), mark('shrine', () => V(X, 3.3, -0.6), 'tick'), mark("tembok bandar", () => V(X + 5.2, 1.1, -4.6), 'tick'),
      ...M.CLASSES.map(([nm], i) => mark(nm, () => V(X + 11.6, 0.3 + 0.5 * (M.CLASSES.length - 1 - i), 0), 'tick')));
    ups.push(s => {
      walkers.forEach((p, i) => { const u = M.frac(s.c / M.CITY.run + i / walkers.length); p.position.copy(curve.getPointAt(Math.min(u / 0.9, 1))); sc(p, smooth(0, 0.06, u) * (1 - smooth(0.86, 0.92, u))); });
    });
  }

  // ---------- 2.3 writing and inventions; 2.5 Hammurabi's stele ----------
  {
    const X = ST.tablet;
    const tg = asm('tablet', root, { title: "Tablet tanah liat", sub: "tanah liat basah, ditekan dengan stilus buluh, kemudian dikeringkan sehingga keras" });
    part(tg, box(3.6, 0.3, 2.6, 0.12), { pal: 'base', tone: 'mid', name: "Tablet tanah liat", pos: [X - 3, 0.15, 0] });
    const wedge = new THREE.ConeGeometry(0.09, 0.3, 3); wedge.rotateZ(Math.PI / 2);
    const wedges = Array.from({ length: M.WEDGES }, (_, i) => { const r = Math.floor(i / M.TABLET.per), c = i % M.TABLET.per;
      return mover(tg, wedge, { pal: 'ink', tone: 'mid', name: "Baji", pos: [X - 4.5 + c * 0.45 + (r % 2) * 0.12, 0.33, -0.85 + r * 0.55] }); });
    const ng = asm('newwedge', root, { title: "Baji sedang ditekan", sub: "cuneiform bermaksud “berbentuk baji”" });
    const fresh = mover(ng, wedge, { pal: 'red', tone: 'hi', name: "Baji baharu" });
    const stylus = mover(ng, cyl(0.05, 1.8, 10, 0.02), { pal: 'paper', tone: 'mid', name: "Stilus buluh" });
    // a cart on solid wheels, rolling back and forth (the wheel, about 3500 BCE)
    const wg = asm('wheel', root, { title: "Roda", sub: "roda kayu padu, kira-kira 3500 BCE" });
    const cart = new THREE.Group(); wg.add(cart);
    part(cart, box(1.6, 0.35, 0.9, 0.04), { pal: 'paper', tone: 'mid', name: "Kereta", pos: [0, 0.55, 0] });
    const wheels = [-0.5, 0.5].flatMap(x => [-0.52, 0.52].map(z => { const w = part(cart, cyl(M.CART.r, 0.1, 24), { pal: 'blue', tone: 'mid', name: "Roda", pos: [x, M.CART.r, z], rot: [Math.PI / 2, 0, 0] }); w.userData.home = null; return w; }));
    cart.traverse(o => { if (o.userData) o.userData.home = null; });
    // the stele: a stone pillar, the king before the sun god at the top, the laws below
    const sg = asm('stele', root, { title: "Stele Hammurabi", sub: `kira-kira ${M.HAMMURABI.laws} undang-undang diukir pada batu, untuk dilihat semua orang` });
    part(sg, box(1.7, 3.6, 0.6, 0.06), { pal: 'dark', tone: 'mid', name: "Stele", pos: [X + 4.6, 1.8, 0] });
    part(sg, new THREE.CylinderGeometry(0.85, 0.85, 0.6, 32, 1, false, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Stele", pos: [X + 4.6, 3.6, 0] });
    for (const [dx, h] of [[-0.3, 0.75], [0.3, 0.6]]) part(sg, cyl(0.12, h, 12), { pal: 'paper', tone: 'mid', name: dx < 0 ? "Hammurabi" : "Shamash, tuhan keadilan", pos: [X + 4.6 + dx, 3.15 + h / 2, 0.32] });
    const lines = Array.from({ length: M.STELE.lines }, (_, i) => part(sg, box(1.3, 0.06, 0.04, 0.01), { pal: 'paper', tone: 'lo', name: "Satu undang-undang yang diukir", pos: [X + 4.6, 2.9 - i * 0.18, 0.31] }));
    const lg = asm('law', root, { title: "Undang-undang sedang dibacakan", sub: "hukuman bergantung pada siapa yang dicederakan" });
    const lit = mover(lg, box(1.36, 0.1, 0.06, 0.01), { pal: 'red', tone: 'hi', name: "Undang-undang dibacakan" });
    labels.push(mark("tablet tanah liat", () => V(X - 3, 0.5, 1.8)), mark('stylus', () => V(X - 1.0, 2.2, 0), 'tick'), mark("roda", () => V(X + 1.2, 1.4, 2.6)),
      mark("Stele Hammurabi", () => V(X + 4.6, 4.9, 0)),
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
