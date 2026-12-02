// The figure: maps as paper relief and small paper models, one scene per page along +x, the ground in the xz plane
// (north toward −z, the camera above). Colour code: red is the thing the page is reading (the compass's pointer, the
// walker and the route, the ruler, the city's pin and the equator, the continent named, the theme in play); blue the
// second thing (water: the river; the prime meridian); the rest paper. Every number comes from model.js.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { hexMap, house, pawn } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { cover: 0, town: 50, scale: 80, world: 130, themes: 190 };
export const MAP = { cover: { key: 'na', width: 30, crop: [-126, -64, 23, 50] }, world: { key: 'world', width: 46 } };
// a map's world point [x, z] for (lon, lat), the projection hexMap uses: for cameras set up in pages.js
export function mapPt(which, lon, lat) {
  const { key, width } = MAP[which], m = MAPS[key], cosR = Math.cos(m.ref * Math.PI / 180), k = width / ((m.lon[1] - m.lon[0]) * cosR);
  return [ST[which] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, -(lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const MAT = { paper: shadeMat('paper'), red: shadeMat('red'), base: shadeMat('base'), blue: shadeMat('blue') };
// a group's meshes painted in one palette colour while its idea is read, and back to their own after
const paint = (g, pal) => g.traverse(o => { if (o.isMesh && o.userData.mat0) o.material = pal ? MAT[pal] : o.userData.mat0; });
const remember = g => g.traverse(o => { if (o.isMesh) o.userData.mat0 = o.material; });
const flat = (shape, d) => new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false }).rotateX(-Math.PI / 2);   // shape +y → north (−z)
const loose = m => { m.userData.home = null; return m; };

// a compass rose lying on the ground: four long points, four short, and the N point inked; radius r
function compass(parent, at, r, name = "Rosa dos ventos") {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  const pts = [];
  for (let i = 0; i < 16; i++) { const a = Math.PI / 2 - i * Math.PI / 8, R = i % 4 === 0 ? r : i % 2 === 0 ? r * 0.55 : r * 0.17; pts.push(new THREE.Vector2(R * Math.cos(a), R * Math.sin(a))); }
  part(g, flat(new THREE.Shape(pts), 0.06), { pal: 'paper', tone: 'hi', name });
  part(g, flat(new THREE.Shape([[0, r], [-r * 0.17 * 0.7, r * 0.17 * 0.7], [r * 0.17 * 0.7, r * 0.17 * 0.7]].map(([x, y]) => new THREE.Vector2(x, y))), 0.08), { pal: 'ink', tone: 'hi', name: `${name}: norte` });
  part(g, cyl(r * 0.08, 0.1, 20), { pal: 'dark', tone: 'mid', name, pos: [0, 0.05, 0] });
  return g;
}
// a flat arrow lying on the ground, pointing to −z (north) before it is turned; length L
function pointer(parent, L, { pal = 'red', name = "Ponteiro" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const w = L * 0.07, sh = new THREE.Shape([[-w, 0], [w, 0], [w, L * 0.72], [w * 2.6, L * 0.72], [0, L], [-w * 2.6, L * 0.72], [-w, L * 0.72]].map(([x, y]) => new THREE.Vector2(x, y)));
  loose(part(g, flat(sh, 0.07), { pal, tone: 'hi', name, pos: [0, 0.12, 0] }));
  return g;
}
function tree(parent, x, z, s = 1, name = "Árvore") {
  part(parent, cyl(0.04 * s, 0.22 * s, 8), { pal: 'dark', tone: 'mid', name, pos: [x, 0.11 * s, z] });
  part(parent, new THREE.ConeGeometry(0.2 * s, 0.5 * s, 12), { pal: 'paper', tone: 'mid', name, pos: [x, 0.45 * s, z] });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- cover: the United States, and a compass whose pointer names the directions ----------
  {
    const g = asm('usmap', root, { title: "Um mapa dos Estados Unidos", sub: "o norte fica no alto" });
    const map = hexMap(g, MAP.cover.key, { at: [ST.cover, 0, 0], width: MAP.cover.width, crop: MAP.cover.crop });
    // the United States raised a little over Canada and Mexico, so its borders are inked
    map.layer(g, { where: t => t.country === 'USA', pal: 'paper', lift: 0.12, grow: 0, name: "Os Estados Unidos" }).all(1); map.flush();
    const cg = asm('rose', root, { title: "A rosa dos ventos", sub: "norte, leste, sul e oeste" });
    const C = map.P(-69.5, 30.5, 0.05), R = 2.6;
    compass(cg, [C.x, C.y, C.z], R);
    const ptr = pointer(cg, R * 1.15, { name: "Ponteiro" });
    ptr.position.copy(C);
    ups.push(c => { ptr.rotation.y = -M.bearing(c) * Math.PI / 180; });
    const at = (deg, d) => () => V(C.x + d * Math.sin(deg * Math.PI / 180), C.y + 0.3, C.z - d * Math.cos(deg * Math.PI / 180));
    for (const [, s, deg] of M.DIRS) labels.push(mark(s, at(deg, deg % 90 ? R * 0.75 : R + 0.45), deg % 90 ? 'tick' : 'vec'));
    labels.push(mark("Oceano Pacífico", () => map.P(-123, 30, 0.1)), mark("Oceano Atlântico", () => map.P(-66, 36, 0.1)), mark("Golfo do México", () => map.P(-90.5, 25.5, 0.1)),
      mark("Canadá", () => map.P(-100, 51, 0.2)), mark('Mexico', () => map.P(-104, 25, 0.2)), mark("Estados Unidos", () => map.P(-99, 39, 0.3), 'board'));
  }

  // ---------- 1.1 a made-up town: streets, a key, a scale, a compass, and a walk from home to school ----------
  {
    const X = ST.town, B = 2, W = M.TOWN.cols - 1, H = M.TOWN.rows - 1;
    const cx = c => X - W * B / 2 + c * B, cz = r => H * B / 2 - r * B;   // a corner's world x, z ([avenue, street])
    const bd = asm('town', root, { title: "Um mapa de uma cidade", sub: "inventada para esta página" });
    part(bd, box(W * B + 3, 0.1, H * B + 3, 0.03), { pal: 'board', tone: 'faint', name: "Papel do mapa", pos: [X, -0.05, 0] });
    for (let c = 0; c <= W; c++) part(bd, box(0.3, 0.04, H * B + 0.3, 0.01), { pal: 'base', tone: 'lo', name: "Avenida", pos: [cx(c), 0.02, 0] });
    for (let r = 0; r <= H; r++) part(bd, box(W * B + 0.3, 0.045, 0.3, 0.01), { pal: 'base', tone: 'lo', name: "Rua", pos: [X, 0.022, cz(r)] });
    const river = asm('river', root, { title: "O rio", sub: "uma linha azul no mapa" });
    part(river, box(0.6, 0.05, H * B + 3, 0.02), { pal: 'blue', tone: 'mid', name: "Rio", pos: [cx(0) - 1.05, 0.025, 0] });
    // houses in some blocks, a park, and the school
    for (const [c, r] of [[1, 0], [2, 1], [0, 1], [3, 0], [1, 2], [4, 1], [2, 2]]) { const h = house(bd, { w: 0.5, d: 0.4, h: 0.3, name: "Câmara" }); h.position.set(cx(c) + 0.6, 0, cz(r) - 0.6); }
    for (const [dx, dz] of [[0.5, -0.5], [1.4, -0.6], [0.9, -1.4], [1.5, -1.5]]) tree(bd, cx(3) + dx, cz(2) + dz, 1, "Parque");
    const sc = asm('school', root, { title: "The school", sub: "onde o caminho termina" });
    const sch = house(sc, { w: 1.1, d: 0.7, h: 0.45, roof: 'dark', name: "Escola" }); sch.position.set(cx(M.SCHOOL[0]) + 0.85, 0, cz(M.SCHOOL[1]) - 0.75);
    // the key, standing at the east edge
    const key = asm('key', root, { title: "A legenda do mapa", sub: "o que cada símbolo significa" });
    const kx = X + W * B / 2 + 2.8;
    part(key, box(2.2, 0.08, 3.4, 0.03), { pal: 'board', tone: 'lo', name: "Legenda do mapa", pos: [kx, 0.04, -0.2] });
    house(key, { w: 0.3, d: 0.25, h: 0.18, name: "Legenda: casa" }).position.set(kx - 0.6, 0.08, -1.3);
    house(key, { w: 0.42, d: 0.28, h: 0.2, roof: 'dark', name: "Legenda: escola" }).position.set(kx - 0.6, 0.08, -0.55);
    tree(key, kx - 0.6, 0.2, 0.7, "Legenda: parque");
    part(key, box(0.5, 0.04, 0.16, 0.01), { pal: 'blue', tone: 'mid', name: "Legenda: rio", pos: [kx - 0.6, 0.1, 0.9] });
    labels.push(mark("Legenda", () => V(kx, 0.2, -2.25), 'board'), mark('house', () => V(kx + 0.25, 0.2, -1.3), 'tick'), mark('school', () => V(kx + 0.25, 0.2, -0.55), 'tick'),
      mark('park', () => V(kx + 0.25, 0.2, 0.2), 'tick'), mark('river', () => V(kx + 0.25, 0.2, 0.9), 'tick'));
    // the scale bar: one block, and the compass
    const sb = asm('bar', root, { title: "A escala", sub: "um comprimento da barra = um quarteirão" });
    const z0 = H * B / 2 + 1.0;
    part(sb, box(B, 0.06, 0.16, 0.01), { pal: 'ink', tone: 'hi', name: "Barra de escala", pos: [cx(3) + B / 2, 0.05, z0] });
    part(sb, box(B, 0.06, 0.16, 0.01), { pal: 'paper', tone: 'hi', name: "Barra de escala", pos: [cx(4) + B / 2, 0.05, z0] });
    labels.push(mark('0', () => V(cx(3), 0.15, z0 + 0.3), 'tick'), mark("1 quarteirão", () => V(cx(4), 0.15, z0 + 0.3), 'tick'), mark("2 quarteirões", () => V(cx(5), 0.15, z0 + 0.3), 'tick'));
    const cr = asm('rose1', root, { title: "A rosa dos ventos", sub: "o norte fica no alto" });
    compass(cr, [cx(0) + 0.6, 0.05, z0 - 0.1], 0.7);
    labels.push(mark('N', () => V(cx(0) + 0.6, 0.2, z0 - 1.05), 'vec'));
    // the walker and the route walked so far
    const wk = asm('walk', root, { title: "O caminho até a escola", sub: `${M.EAST1} quarteirões para o leste e depois ${M.NORTH1} para o norte` });
    const p = pawn(wk, { pal: 'red', s: 2.2, name: "Pedestre" }); p.children.forEach(loose);
    const A = rod(wk, { r: 0.07, pal: 'red', name: "Rota para o leste" }), Bn = rod(wk, { r: 0.07, pal: 'red', name: "Rota para o norte" });
    const at = (bx, by) => V(cx(M.HOME[0] + bx), 0.08, cz(M.HOME[1] + by));
    ups.push(c => { const w = M.walker(c); p.position.copy(at(w.x, w.y)); setRod(A, at(0, 0), at(w.x, 0)); setRod(Bn, at(M.EAST1, 0), at(M.EAST1, w.y)); Bn.visible = w.y > 0.02; });
    labels.push(mark('home', () => at(0, 0).add(V(-0.2, 0.9, 0.5)), 'vec red'), mark('school', () => V(cx(M.SCHOOL[0]) + 0.85, 1.3, cz(M.SCHOOL[1]) - 0.75)));
  }

  // ---------- 1.2 scale: a county map, two towns, and a ruler laid in scale lengths ----------
  {
    const X = ST.scale, L = 2.4, n = M.SCALE.lengths, x0 = X - n * L / 2;
    const bd = asm('county', root, { title: "Um mapa de condado", sub: "duas cidades, inventadas para esta página" });
    part(bd, box(n * L + 4, 0.1, 6, 0.03), { pal: 'board', tone: 'faint', name: "Papel do mapa", pos: [X, -0.05, 0] });
    part(bd, box(n * L + 3.6, 0.045, 0.26, 0.01), { pal: 'base', tone: 'lo', name: "Estrada", pos: [X, 0.02, 0.6] });
    for (const [x, nm] of [[x0, "Millbrook"], [x0 + n * L, "Pine Hill"]]) for (const [dx, dz] of [[-0.35, -0.2], [0.3, -0.35], [0, 0.15]]) house(bd, { w: 0.4, d: 0.3, h: 0.25, name: nm }).position.set(x + dx, 0, dz - 0.4);
    labels.push(mark("Millbrook", () => V(x0, 0.9, -1.2)), mark("Pine Hill", () => V(x0 + n * L, 0.9, -1.2)));
    const sb = asm('bar2', root, { title: "A barra de escala", sub: `1 comprimento = ${M.SCALE.miles} milhas` });
    for (let k = 0; k < 2; k++) part(sb, box(L, 0.06, 0.18, 0.01), { pal: k ? 'paper' : 'ink', tone: 'hi', name: "Barra de escala", pos: [x0 + (k + 0.5) * L, 0.05, 2.3] });
    labels.push(mark('0', () => V(x0, 0.15, 2.65), 'tick'), mark(`${M.SCALE.miles} miles`, () => V(x0 + L, 0.15, 2.65), 'tick'), mark(`${2 * M.SCALE.miles} miles`, () => V(x0 + 2 * L, 0.15, 2.65), 'tick'));
    const rl = asm('ruler', root, { title: "Medindo com a escala", sub: `${n} comprimentos × ${M.SCALE.miles} milhas = ${M.MILES2} milhas` });
    const segs = Array.from({ length: n }, (_, k) => loose(part(rl, box(L * 0.97, 0.1, 0.22, 0.02), { pal: k % 2 ? 'paper' : 'red', tone: 'hi', name: `Comprimento da escala ${k + 1}`, pos: [x0 + (k + 0.5) * L, 0.12, -0.15] })));
    ups.push(c => { const d = M.ruler2(c); segs.forEach((s, k) => { const f = Math.min(Math.max(d - k, 0), 1); s.visible = f > 0.01; s.scale.x = Math.max(f, 0.01); s.position.x = x0 + k * L + f * L / 2; }); });
    for (let k = 1; k <= n; k++) labels.push(mark(`${k * M.SCALE.miles}`, () => M.ruler2(now) >= k - 0.05 ? V(x0 + k * L, 0.5, -0.15) : null, 'vec red'));
  }

  // ---------- 1.3 and 1.4 the world: continents and oceans, then the grid of latitude and longitude ----------
  let grid = 0;
  {
    const g = asm('world', root, { title: "Um mapa do mundo", sub: "achatado no papel" });
    const map = hexMap(g, MAP.world.key, { at: [ST.world, 0, 0], width: MAP.world.width, graticule: 15 });
    const cg = asm('cont', root, { title: "Os continentes", sub: "sete grandes áreas de terra" });
    const cont = new Map(map.tiles.map(t => [t.i, M.continentOf(t)]));
    const L = map.layer(cg, { pal: 'red', name: "Continente", lift: 0.25 });
    let last = '';
    const eq = asm('equator', root, { title: "O equador", sub: "latitude 0°, a meio caminho entre os polos" });
    const pm = asm('meridian', root, { title: "O meridiano de Greenwich", sub: "longitude 0°, por Greenwich, Londres" });
    const m = MAPS.world, e = rod(eq, { r: 0.09, pal: 'red', name: "Equador" }), q = rod(pm, { r: 0.09, pal: 'blue', name: "Meridiano de Greenwich" });
    setRod(e, map.P(m.lon[0], 0, 0.15), map.P(m.lon[1], 0, 0.15)); setRod(q, map.P(0, m.lat[0], 0.15), map.P(0, m.lat[1], 0.15));
    const pg = asm('city', root, { title: "Uma cidade na grade", sub: "sua latitude e longitude" });
    const pins = M.CITIES.map(cy => { const p = map.pin(pg, cy.lon, cy.lat, { name: cy.name, pal: 'red', s: 3 }); p.children.forEach(loose); p.userData.y0 = p.position.y; return p; });
    ups.push((c, look) => {
      grid = look.grid ?? 0;
      const name = grid < 0.5 ? M.contAt(c) : '';
      if (name !== last) { last = name; L.set(t => cont.get(t.i) === name ? 1 : 0); }
      e.visible = q.visible = grid > 0.5;
      const { k, drop } = M.cityAt(c);
      pins.forEach((p, i) => { p.visible = grid > 0.5 && i === k; p.position.y = p.userData.y0 + 2.5 * (1 - drop); });
      map.flush();
    });
    const W = (lon, lat, html) => mark(html, () => grid < 0.5 ? map.P(lon, lat, 0.3) : null);
    labels.push(W(-160, 5, "Oceano Pacífico"), W(-38, 25, "Oceano Atlântico"), W(78, -22, "Índico"), W(10, 74, "Oceano Ártico"), W(-30, -50, "Oceano Austral"),
      ...["América do Norte", "América do Sul", "Europa", "África", "Ásia", "Austrália"].map((n, i) => { const [lo, la] = [[-102, 44], [-60, -14], [18, 54], [20, 5], [95, 48], [134, -25]][i];
        return mark(n, () => grid < 0.5 ? map.P(lo, la, 0.5) : null, 'board'); }),
      mark("equador 0°", () => grid > 0.5 ? map.P(-120, 2.5, 0.4) : null, 'vec red'), mark("meridiano de Greenwich 0°", () => grid > 0.5 ? map.P(3, 70, 0.4) : null, "vec blue"),
      mark('N', () => grid > 0.5 ? map.P(175, 40, 0.3) : null, 'tick'), mark('S', () => grid > 0.5 ? map.P(175, -40, 0.3) : null, 'tick'),
      mark('W', () => grid > 0.5 ? map.P(-60, 72, 0.3) : null, 'tick'), mark('E', () => grid > 0.5 ? map.P(60, 72, 0.3) : null, 'tick'));
    labels.push({ cls: 'vec red', html: '', at: () => { if (grid < 0.5) return null; const cy = M.CITIES[M.cityAt(now).k]; return map.P(cy.lon, cy.lat, 2.2); }, text: () => M.CITIES[M.cityAt(now).k].name });
  }

  // ---------- 1.5 the five themes in a river valley ----------
  {
    const X = ST.themes;
    const bd = asm('valley', root, { title: "Um vale de rio", sub: "inventada para esta página" });
    part(bd, box(14, 0.1, 9, 0.03), { pal: 'board', tone: 'faint', name: "Solo", pos: [X, -0.05, 0] });
    // the river: a blue tube winding north to south
    const rv = new THREE.CatmullRomCurve3([[-1, -4.4], [-0.2, -2], [-1.3, 0.3], [-0.4, 2.4], [-1, 4.4]].map(([x, z]) => V(X + x, 0.06, z)));
    part(bd, new THREE.TubeGeometry(rv, 80, 0.28, 8), { pal: 'blue', tone: 'mid', name: "Rio" }).scale.y = 0.3;
    // each theme's things, painted red while that theme is read
    const th = M.THEMES.map(([name]) => { const g = new THREE.Group(); bd.add(g); g.userData.theme = name; return g; });
    // location: a pin on the town, by the river
    const pin = new THREE.Group(); th[0].add(pin); pin.position.set(X + 1.6, 0, -1.6);
    part(pin, cyl(0.04, 1.3, 8), { pal: 'dark', tone: 'mid', name: "Pino de localização", pos: [0, 0.65, 0] });
    part(pin, new THREE.SphereGeometry(0.2, 16, 10), { pal: 'paper', tone: 'hi', name: "Pino de localização", pos: [0, 1.35, 0] });
    for (const [dx, dz] of [[1.0, -2.3], [2.0, -2.2], [1.2, -1.1], [2.3, -1.2], [0.7, -0.3]]) house(bd, { w: 0.45, d: 0.35, h: 0.28, name: "Cidade" }).position.set(X + dx, 0, dz);
    // place: hills to the west
    for (const [dx, dz, r, h] of [[-5.2, -2.6, 1.3, 1.4], [-4.0, -3.3, 1.0, 1.0], [-5.4, -0.6, 0.9, 0.8]]) part(th[1], new THREE.ConeGeometry(r, h, 24), { pal: 'paper', tone: 'mid', name: "Colinas", pos: [X + dx, h / 2, dz] });
    // human–environment interaction: fields ploughed in rows, and a bridge over the river
    for (let i = 0; i < 6; i++) part(th[2], box(3.2, 0.06, 0.32, 0.02), { pal: 'paper', tone: 'mid', name: "Campos agrícolas", pos: [X + 3.9, 0.04, 1.2 + i * 0.5] });
    part(th[2], box(1.6, 0.14, 0.5, 0.03), { pal: 'paper', tone: 'mid', name: "Ponte de comando", pos: [X - 0.75, 0.2, 0.3] });
    // movement: a road east–west, a truck on it, a boat on the river
    part(bd, box(13, 0.04, 0.4, 0.01), { pal: 'base', tone: 'lo', name: "Estrada", pos: [X, 0.02, 0.3] });
    const tk = new THREE.Group(); th[3].add(tk);
    loose(part(tk, box(0.6, 0.3, 0.3, 0.04), { pal: 'paper', tone: 'mid', name: "Caminhão", pos: [0, 0.2, 0] })); loose(part(tk, box(0.25, 0.22, 0.3, 0.04), { pal: 'paper', tone: 'mid', name: "Caminhão", pos: [0.42, 0.16, 0] }));
    const bt = new THREE.Group(); th[3].add(bt);
    loose(part(bt, box(0.5, 0.14, 0.22, 0.05), { pal: 'paper', tone: 'mid', name: "Barco", pos: [0, 0.12, 0] }));
    // region: the farm region, a low plate over the fields
    part(th[4], box(4.2, 0.03, 3.6, 0.02), { pal: 'paper', tone: 'lo', name: "Região agrícola", pos: [X + 3.9, 0.015, 2.45] });
    th.forEach(remember);
    const tg = asm('themes', root, { title: "Os cinco temas da geografia", sub: "cinco jeitos de olhar para um lugar" });
    tg.add(...th);
    ups.push(c => {
      const k = M.themeAt(c);
      th.forEach((g, i) => paint(g, i === k ? 'red' : null));
      tk.position.set(X - 6 + 12 * M.truck(c), 0, 0.3);
      const p = rv.getPointAt(0.1 + 0.8 * M.boat(c)); bt.position.set(p.x, 0, p.z);
    });
    labels.push({ cls: 'board', html: '', at: () => V(X, 0.2, -5.0), text: () => { const k = M.themeAt(now); return `${k + 1}. ${M.THEMES[k][0]}`; } },
      mark('town', () => V(X + 2.4, 0.9, -2.6)), mark('hills', () => V(X - 5, 1.8, -2.6)), mark('fields', () => V(X + 3.9, 0.4, 4.3)), mark('river', () => V(X - 1.6, 0.4, 3.6)));
  }

  return { labels, update(s, look) { now = s.c; for (const u of ups) u(s.c, look); } };
}
