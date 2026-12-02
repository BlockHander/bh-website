// The figure for Islam, Africa and the Americas: one scene per idea along +x, the camera flying between them.
// Colour code. Dar al-Islam (cover, 9.1, 9.2): red the lands under Muslim rule as the years pass, and the Hijra's route.
// The Sahara (9.3): red gold going north, blue salt going south. Mali (9.4): red Mali spreading, and Mansa Musa's
// pilgrimage; blue Ghana before it. The Americas (9.5, 9.7): dark the Maya, blue the Aztec, red the Inca and their road.
// Tenochtitlan (9.6): red the chinampas being built, blue the lake. Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { hexMap, pawn, placed, camAt as cam, mark, mover, sc, homeless, smooth, frac, tiers, rng } from '../ancient.js';
import * as M from './model.js';

export const ST = { islam: 0, sahara: 50, am: 98, city: 140 };
const MAP = { islam: { key: 'islam', w: 34, crop: [-12, 80, 5, 48] }, sahara: { key: 'africa', w: 30, crop: [-20, 42, 5, 37] }, am: { key: 'americas', w: 22, crop: [-118, -60, -38, 32] } };
export const camAt = (s, lon, lat) => cam(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop, lon, lat);
const TAU = 2 * Math.PI;
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };

// a camel facing +x: body, legs, neck and head, one hump, a load slung on each side
function camel(parent, { load = 'red', loadName = "Carga", s = 1 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const P = (geo, pos, rot, pal = 'paper', nm = "Camello") => part(g, geo, { pal, tone: 'mid', name: nm, pos, rot });
  P(box(0.42, 0.14, 0.14, 0.05), [0, 0.32, 0]);
  for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) P(cyl(0.02, 0.26, 6), [x * 0.15, 0.13, z * 0.045]);
  P(box(0.07, 0.24, 0.07, 0.02), [0.24, 0.42, 0], [0, 0, -0.55]);
  P(box(0.14, 0.07, 0.07, 0.02), [0.33, 0.53, 0]);
  P(new THREE.SphereGeometry(0.075, 14, 8, 0, TAU, 0, Math.PI / 2), [-0.01, 0.38, 0]);
  for (const z of [-0.095, 0.095]) P(box(0.15, 0.11, 0.05, 0.015), [-0.02, 0.31, z], null, load, loadName);
  g.scale.setScalar(s); return homeless(g);
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (s, parent) => hexMap(parent, MAP[s].key, { ...placed(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop), name: "Tierra" });
  let now = 0;

  // ---------- cover, 9.1, 9.2: Muslim rule spreads from Arabia ----------
  {
    const map = mapOf('islam', asm('islamland', root, { title: "Asia sudoccidental, el norte de África y Europa", sub: "las tierras de los primeros califatos" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const rg = asm('rule', root, { title: "Tierras bajo dominio musulmán", sub: "Arabia en 632; de España al Indo en 750" });
    const lay = map.layer(rg, { pal: 'red', name: "Bajo dominio musulmán", where: t => M.SPREAD.some(s => s.where(t)) });
    const yOf = map.tiles.map(t => M.SPREAD.find(s => s.where(t))?.y);
    const hg = asm('hijra', root, { title: "La Hégira, 622", sub: "Mahoma y sus seguidores se trasladan de La Meca a Medina" });
    const hr = map.growRoute(hg, [M.PL.mecca, [39.2, 23], M.PL.medina], { pal: 'red', r: 0.07, lift: 0.25, name: "La Hégira", n: 60 });
    const cg = asm('cities', root, { title: "Ciudades de los califatos", sub: "La Meca y Medina; Damasco, la capital omeya; Bagdad, la capital abasí; Córdoba" });
    for (const k of ['mecca', 'medina', 'damascus', 'baghdad', 'cordoba']) map.pin(cg, ...M.PL[k], { pal: 'ink', name: k[0].toUpperCase() + k.slice(1), s: 1.4 });
    const wg = asm('wisdom', root, { title: "La Casa de la Sabiduría, Bagdad", sub: "los sabios tradujeron el saber griego, persa e indio y construyeron sobre él" });
    const books = Array.from({ length: 6 }, (_, i) => mover(wg, box(0.12, 0.42, 0.32, 0.01), { pal: i % 2 ? 'blue' : 'paper', tone: 'mid', name: "Libros" }));
    labels.push(mark("La Meca", () => P(...M.PL.mecca).add(V(0.5, 0, 0.4))), mark("Medina", () => P(...M.PL.medina).add(V(0.7, 0, 0))), mark("Damasco", () => P(...M.PL.damascus).add(V(-0.9, 0, 0))),
      mark("Bagdad", () => P(...M.PL.baghdad).add(V(0.9, 0, 0))), mark("Córdoba", () => P(...M.PL.cordoba).add(V(0, 0, 0.6))), mark("Arabia", () => P(46, 19)), mark('Spain', () => P(-4, 41)), mark("Persia", () => P(55, 32)));
    ups.push(s => {
      lay.set(t => yOf[t.i] ? M.islOn(yOf[t.i], s.c) : 0);
      hr.set(M.hijraU(s.c));
      const on = M.islOn(M.ABBASID.baghdad, s.c), b = P(...M.PL.baghdad, 0.1);
      books.forEach((m, i) => { const h = Math.min(Math.max(on * 6 - i, 0), 1); sc(m, h); m.position.set(b.x - 1.2 + i * 0.15, b.y + 0.21 * h, b.z + 0.7); });
      map.flush();
    });
  }

  // ---------- 9.3, 9.4: the Sahara's caravans; Ghana, then Mali and Mansa Musa ----------
  {
    const map = mapOf('sahara', asm('saharaland', root, { title: "África occidental y del norte", sub: "el Sahara entre el Mediterráneo y el Sahel" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const gg = asm('ghana', root, { title: "Ghana", sub: "el primer gran imperio comercial del África occidental, en su apogeo antes de c. 1076" });
    const ghana = map.layer(gg, { pal: 'blue', name: "Ghana", where: t => M.inPoly(M.GHANA.poly, t.lon, t.lat), grow: 0 });
    const mg = asm('mali', root, { title: "Malí", sub: `fundado por Sundiata hacia ${M.MALI.from}; en su apogeo bajo Mansa Musa` });
    const mali = map.layer(mg, { pal: 'red', name: "Malí", where: t => M.inPoly(M.MALI.poly, t.lon, t.lat), lift: 0.18 });
    const tg = asm('caravan', root, { title: "El camino de las caravanas", sub: "De Sijilmasa a Taghaza y a Tombuctú: unos dos meses en camello" });
    const road = map.route(tg, M.TRADE.route, { pal: 'dark', tone: 'mid', r: 0.05, lift: 0.04, name: "Camino de las caravanas" });
    const goldG = asm('gold', root, { title: "Oro, hacia el norte", sub: "de las minas al sur de Ghana y Malí, al norte de África y a Europa" });
    const saltG = asm('salt', root, { title: "Sal, hacia el sur", sub: "cortada en bloques en Taghaza, necesaria en el cálido sur para sobrevivir y conservar los alimentos" });
    const files = [0, 1].map(j => [0, 1, 2].map(() => camel(j ? saltG : goldG, { load: j ? 'blue' : 'red', loadName: j ? "Sal" : "Oro", s: 1.5 })));
    const pg = asm('places', root, { title: "Ciudades comerciales", sub: "donde las caravanas comenzaban y terminaban" });
    for (const k of ['sijilmasa', 'taghaza', 'timbuktu', 'koumbi', 'gao', 'cairo']) map.pin(pg, ...M.PL[k], { pal: 'ink', name: k[0].toUpperCase() + k.slice(1), s: 1.3 });
    const hg = asm('musa', root, { title: `La peregrinación de Mansa Musa, ${M.MUSA.hajj}`, sub: "pasando por El Cairo hasta La Meca, con tanto oro que su precio en El Cairo cayó" });
    const musa = map.growRoute(hg, M.MUSA_ROUTE, { pal: 'red', r: 0.08, lift: 0.3, name: "La ruta de Mansa Musa", n: 160 });
    const who = homeless(pawn(hg, { pal: 'red', name: "Mansa Musa", s: 2.4 }));
    labels.push(mark("Sahara", () => P(5, 25)), mark("Sijilmasa", () => P(...M.PL.sijilmasa).add(V(1.2, 0, 0))), mark("Taghaza", () => P(...M.PL.taghaza).add(V(1.1, 0, 0))),
      mark("Tombuctú", () => P(...M.PL.timbuktu).add(V(0, 0, 0.6))), mark("Koumbi Saleh", () => P(...M.PL.koumbi).add(V(-1.0, 0, -0.4))), mark("Gao", () => P(...M.PL.gao).add(V(0.6, 0, 0.3))), mark("El Cairo", () => P(...M.PL.cairo).add(V(0, 0, -0.5))),
      mark("Río Níger", () => P(-1, 13.6), 'tick'));
    ups.push((s, lk) => {
      const m = lk.mali || 0;
      ghana.all(1 - m);   // Ghana had faded before Mali rose
      mali.set(t => m * M.maliOn(t, s.c));
      const mu = m * M.musaU(s.c); musa.set(mu); musa.visible = musa.visible && m > 0.5;
      sc(who, mu > 0.01 && mu < 0.999 ? 1 : 0); if (who.visible) who.position.copy(musa.at(mu));
      files.forEach((f, j) => f.forEach((c, k) => {
        const u0 = frac(M.tradeU(s.c, j) - k * 0.025), u = j ? u0 : 1 - u0, a = (1 - m) * smooth(0, 0.06, u0) * (1 - smooth(0.94, 1, u0));
        sc(c, 1.5 * a); if (!c.visible) return;
        const p = road.curve.getPointAt(u), q = road.curve.getPointAt(Math.min(Math.max(u + (j ? 0.01 : -0.01), 0), 1));
        c.position.copy(p).add(V(j ? 0.25 : -0.25, 0, 0)); face(c, p, q);
      }));
      map.flush();
    });
  }

  // ---------- 9.5, 9.7: the Americas, 200–1560 CE: Maya, Aztec, Inca ----------
  {
    const map = mapOf('am', asm('amland', root, { title: "Mesoamérica y Sudamérica", sub: "de México a Chile" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const mg = asm('maya', root, { title: "Los mayas", sub: `ciudades-estado en Yucatán y Guatemala; período clásico c. ${M.MAYA.from}–${M.MAYA.classicEnd} d. C.` });
    const maya = map.layer(mg, { pal: 'dark', name: "Ciudades-estado mayas", where: t => M.inPoly(M.MAYA.poly, t.lon, t.lat) });
    const ag = asm('aztec', root, { title: "El Imperio azteca", sub: `desde Tenochtitlan, ${M.AZTEC.alliance}–${M.AZTEC.fall}` });
    const aztec = map.layer(ag, { pal: 'blue', name: "Imperio azteca", where: t => M.inPoly(M.AZTEC.poly, t.lon, t.lat), lift: 0.16 });
    const ig = asm('inca', root, { title: "El Imperio inca", sub: `desde el Cuzco a lo largo de los Andes, ${M.INCA.pachacuti}–${M.INCA.fall}` });
    const inca = map.layer(ig, { pal: 'red', name: "Imperio inca", where: t => M.inPoly(M.INCA.poly, t.lon, t.lat), lift: 0.16 });
    const rg = asm('road', root, { title: "El camino inca", sub: `unos ${M.INCA.roadKm.toLocaleString('en-US')} km de caminos, con puentes de cuerda y casas de descanso` });
    const road = map.growRoute(rg, [[-78.5, 0.2], [-79, -5], [-77.5, -9], [-74.2, -13.2], [-71.97, -13.53], [-69, -16.5], [-66.5, -21], [-66, -26], [-68.5, -31], [-70.6, -33.4]], { pal: 'red', r: 0.06, lift: 0.3, name: "El camino inca", n: 120 });
    const cg = asm('amcities', root, { title: "Capitales", sub: "Tikal (maya), Tenochtitlan (azteca), Cuzco (inca)" });
    for (const k of ['tikal', 'tenochtitlan', 'cuzco']) map.pin(cg, ...M.PL[k], { pal: 'ink', name: k[0].toUpperCase() + k.slice(1), s: 1.2 });
    labels.push(mark("Mayas", () => P(-88.5, 19.5)), mark("Azteca", () => P(-103, 23)), mark("Inca", () => P(-80, -18)), mark("Tikal", () => P(...M.PL.tikal).add(V(0.6, 0, 0.3)), 'tick'),
      mark("Tenochtitlan", () => P(...M.PL.tenochtitlan).add(V(-0.9, 0, 0.3)), 'tick'), mark("Cuzco", () => P(...M.PL.cuzco).add(V(0.7, 0, 0)), 'tick'), mark("Andes", () => P(-64, -27), 'tick'));
    ups.push(s => {
      maya.set(t => M.mayaOn(t, s.c)); aztec.set(t => M.aztecOn(t, s.c)); inca.set(t => M.incaOn(t, s.c));
      const y = M.amYear(s.c); road.set(smooth(M.INCA.pachacuti, M.INCA.height, y) * (1 - smooth(0.94, 0.99, M.amU(s.c))));
      map.flush();
    });
  }

  // ---------- 9.6 Tenochtitlan: an island city in a lake, ringed by chinampas ----------
  {
    const X = ST.city, R0 = 2.6;
    const lg = asm('lake', root, { title: "Lago de Texcoco", sub: "un lago poco profundo en el Valle de México" });
    part(lg, box(17, 0.12, 12, 0.03), { pal: 'blue', tone: 'lo', name: "Lago de Texcoco", pos: [X, -0.06, 0], mat: shadeMat('blue', { opacity: 0.35 }) });
    const ig = asm('island', root, { title: "Tenochtitlan", sub: `fundada hacia ${M.AZTEC.founded} en una isla; quizá 200,000 personas o más en 1519` });
    part(ig, cyl(R0, 0.2, 48), { pal: 'paper', tone: 'mid', name: "La isla", pos: [X, 0.1, 0] });
    for (const [dx, dz, w, d] of [[-5.2, 0, 6.2, 0.4], [0, 3.9, 0.4, 3.2], [0, -3.9, 0.4, 3.2]]) part(ig, box(w, 0.16, d, 0.02), { pal: 'base', tone: 'mid', name: "Calzada", pos: [X + dx, 0.08, dz] });
    const r = rng(77);
    for (let i = 0; i < 16; i++) { const a = r() * TAU, d = 1.1 + r() * 1.2; part(ig, box(0.32, 0.22, 0.32, 0.01), { pal: 'paper', tone: 'mid', name: "Casas", pos: [X + Math.cos(a) * d, 0.31, Math.sin(a) * d] }); }
    const tg = asm('templo', root, { title: "El Templo Mayor", sub: "una pirámide escalonada con dos santuarios en la cima, para los dioses de la lluvia y de la guerra" });
    const tp = tiers(tg, { n: 4, w0: 1.3, w1: 0.6, h: 0.22, pal: 'paper', name: "El Templo Mayor" }); tp.group.position.set(X, 0.2, 0);
    for (const dx of [-0.15, 0.15]) part(tg, box(0.22, 0.2, 0.3, 0.01), { pal: 'base', tone: 'mid', name: "Retablo", pos: [X + dx, 0.2 + tp.top + 0.1, 0] });
    // chinampas: long plots built out into the lake in rings round the island
    const cg = asm('chinampas', root, { title: "Chinampas", sub: "parcelas de cultivo hechas con lodo del lago y plantas, sujetas con cercas tejidas y árboles" });
    const plots = [], plantG = new THREE.ConeGeometry(0.07, 0.3, 6); plantG.translate(0, 0.15, 0);
    for (let i = 0; i < M.CITY.plots; i++) {
      const a = (i + 0.5) / M.CITY.plots * TAU, d = R0 + 0.9 + (i % 2) * 0.9;
      if (Math.abs(Math.sin(a)) < 0.12 && Math.cos(a) < 0) continue;   // the western causeway
      const m = mover(cg, box(0.75, 0.14, 0.32, 0.01), { pal: 'red', tone: 'mid', name: "Chinampa" }); m.position.set(X + Math.cos(a) * d, 0.07, Math.sin(a) * d); m.rotation.y = -a + Math.PI / 2;
      const plants = [-0.22, 0, 0.22].map(o => { const p = mover(cg, plantG, { pal: 'base', tone: 'lo', name: "Maíz, frijoles y calabaza" }); p.position.set(m.position.x + Math.cos(a + Math.PI / 2) * o, 0.14, m.position.z + Math.sin(a + Math.PI / 2) * o); return p; });
      plots.push({ m, plants, i });
    }
    const canoe = mover(lg, box(0.6, 0.08, 0.16, 0.03), { pal: 'paper', tone: 'mid', name: "Canoa" });
    labels.push(mark("Lago de Texcoco", () => V(X + 6.5, 0.3, 4.5)), mark("Templo Mayor", () => V(X, 1.6, 0)), mark('causeway', () => V(X - 6.4, 0.4, -0.5), 'tick'),
      mark('chinampas', () => V(X + 4.6, 0.4, -2.6), 'tick'), { ...mark('', () => V(X, 0.4, 6.4), 'board'), text: () => M.cityStep(now) });
    ups.push(s => {
      const n = M.plotsBuilt(s.c), g = M.crops(s.c);
      plots.forEach((p, k) => { const on = Math.min(Math.max(n - k, 0), 1); sc(p.m, on); p.plants.forEach(q => { q.scale.set(1, Math.max(g * on, 1e-3), 1); q.visible = g * on > 0.02; }); });
      const u = M.cityU(s.c) * 2 % 1, a = TAU * u; canoe.position.set(X + Math.cos(a) * 5.0, 0.04, Math.sin(a) * 4.2); canoe.rotation.y = -a;
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
