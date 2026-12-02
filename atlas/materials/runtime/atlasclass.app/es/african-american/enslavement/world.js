// The figure for Freedom, Enslavement, and Resistance: one scene per idea along +x, the camera flying between them page by page.
// Colour code. The Atlantic map (pages 2.1–2.2, 2.5, 2.11–2.13, 2.14–2.15, 2.16–2.18, 2.19–2.20; each page shows its own
// layers through `look`): red is slavery and the people carried into it (the African regions captives were taken from,
// the crossings to Charleston, the lower South that bought people, revolts, slave states, Brazil); blue is freedom or
// the other side of the comparison (where most captives landed instead, the upper South that sold people, refuges,
// maroon communities, emigrants' destinations, free states); dark a third party (the white-led American Colonization
// Society, Indian Territory). The ship (2.3–2.4): red the people the Brooks print drew, blue what it left out (barricade,
// nets, guns). 2.6: red enslaved people, blue cotton, dark free Black people. 2.7–2.8: red laws that bound slavery
// tighter, blue challenges and freedom; in the family, red the enslaved mothers and children, blue the free fathers.
// 2.9–2.10: red forms carried from Africa, blue forms made new in America. 2.21–2.22: red books by women, blue by men.
// 2.23: blue free Northern soldiers, red formerly enslaved soldiers. 2.24: red US freedom days, blue the West Indies'.
// Every loop closes on its scene's run (model.js, 30 s).
import * as THREE from 'three';
import { part, box, cyl, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, putAt, rod, setRod, bars } from '../kit.js';
import { hexMap, ship, pawn, crowd, house, timeline } from '../maps.js';
import * as M from './model.js';

export const ST = { atl: 0, ship: 50, eco: 90, law: 130, cult: 175, shelf: 215, war: 255, days: 295 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const T1 = V(), M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), P3 = V(), S3 = V();
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = m.visible && a > 0.01; }; return m; };
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };
// many copies of one solid, posed per frame: put(x, y, z, s, rotY) between begin() and end()
function many(parent, geo, n, { pal = 'red', tone = 'mid', name, r = 8, o = [0, 0, 0] } = {}) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0; const E = new THREE.Euler(), Q = new THREE.Quaternion();
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, ry = 0) => { if (k >= n || s < 1e-3) return; P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); Q.setFromEuler(E.set(0, ry, 0)); M4.compose(P3, Q, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// a ship's deck in plan: square stern at −x, straight sides, a pointed bow at +x; walls `h` high, `t` thick
function hull(L, W, t = 0.08) {
  const pts = (l, w) => { const a = []; a.push([-l / 2, -w / 2], [l * 0.2, -w / 2]); for (let i = 1; i <= 10; i++) { const u = i / 10; a.push([l * 0.2 + l * 0.3 * u, -w / 2 * Math.cos(u * Math.PI / 2)]); } for (let i = 9; i >= 0; i--) { const u = i / 10; a.push([l * 0.2 + l * 0.3 * u, w / 2 * Math.cos(u * Math.PI / 2)]); } a.push([-l / 2, w / 2]); return a.map(([x, y]) => new THREE.Vector2(x, y)); };
  const s = new THREE.Shape(pts(L, W)); s.holes.push(new THREE.Path(pts(L - 2 * t, W - 2 * t).reverse()));
  return { wall: h => { const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }); g.rotateX(-Math.PI / 2); return g; },
    floor: () => { const g = new THREE.ShapeGeometry(new THREE.Shape(pts(L - 2 * t, W - 2 * t))); g.rotateX(-Math.PI / 2); return g; } };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the Atlantic map: six pages' layers, each shown by its look ----------
  {
    const X = ST.atl, map = hexMap(root, 'atlantic', { at: [X, 0, 0], width: 30, name: "Tierra" });
    const P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const reg = new Int8Array(map.tiles.length).fill(-1);
    for (const t of map.tiles) M.REGIONS.forEach((r, i) => { if (reg[t.i] < 0 && r.where(t)) reg[t.i] = i; });
    const isCarib = t => ["Cuba", 'Haiti', "Rep. Dominicana", "Jamaica", "Puerto Rico", 'Bahamas', "Guyana", "Surinam", "Curazao"].includes(t.country) || (t.country === 'Venezuela' && t.lat > 8);
    const isBrazil = t => t.country === 'Brazil';
    const near = (t, lo, la, r) => map.deg(t, lo, la) < r;
    const LOOKS = ['trade', 'dom', 'revolt', 'maroon', 'emig', 'ugrr'], lk = Object.fromEntries(LOOKS.map(k => [k, 0]));
    const L = (key, title, sub, opts) => map.layer(asm(key, root, { title, sub }), opts);
    // 2.1–2.2
    const lyRegions = L('regions', "De dónde venían los cautivos", "llegadas a lo que sería EE. UU., por región africana (mapa de la CED)", { pal: 'red', name: "Regiones de origen", where: t => reg[t.i] >= 0, grow: 0 });
    const lyLand = L('landings', "Dónde desembarcó la mayoría de los cautivos", "Brasil y el Caribe", { pal: 'blue', name: "Brasil y el Caribe", where: t => isBrazil(t) || isCarib(t) });
    const cg = asm('crossings', root, { title: "Las travesías a Charleston", sub: "desde cada región de origen" });
    const cross = M.CROSS.map((pts, i) => ({ r: fader(map.growRoute(cg, pts, { pal: 'red', r: 0.05, lift: 0.08, name: `Desde ${M.REGIONS[i].name}` }), 'red'), s: ship(cg, { s: 0.6, sail: 'red', name: "Barco negrero" }) }));
    const chg = asm('charleston', root, { title: "Charleston, Carolina del Sur", sub: "El 48% de los cautivos llevados directamente desde África desembarcó aquí" });
    const chPin = map.pin(chg, ...M.CHARLESTON, { pal: 'red', name: "Charleston", s: 1.4 });
    // 2.5
    const lyLower = L('lowersouth', "El Bajo Sur", "algodón y azúcar: compraba personas", { pal: 'red', name: "Bajo Sur", where: t => M.LOWER.includes(t.state) });
    const lyUpper = L('uppersouth', "El Alto Sur", "vendía personas hacia el sur", { pal: 'blue', name: "Alto Sur", where: t => M.UPPER.includes(t.state) });
    const dg = asm('coffles', root, { title: "El comercio interno de esclavos", sub: "más de un millón de personas trasladadas al sur, 1808–1860" });
    const dom = M.COFFLES.map(c => ({ c, r: fader(map.growRoute(dg, c.pts, { pal: 'red', r: 0.04, lift: 0.06, name: c.name }), 'red') }));
    const coffle = crowd(dg, 24, { pal: 'red', tone: 'mid', name: "Una coffle: personas marchando hacia el sur encadenadas", o: [X - 9, 0, -4], r: 6 });
    const coastShip = ship(dg, { s: 0.5, sail: 'paper', name: "Barco negrero costero" });
    // 2.11–2.13
    const lyHaiti = L('haiti', "Saint-Domingue se convierte en Haití", "1791–1804: la única revuelta que derrocó a una colonia esclavista", { pal: 'red', name: 'Haiti', where: t => t.country === 'Haiti' });
    const rg = asm('revolts', root, { title: "Revueltas", sub: "levantamientos de personas esclavizadas, 1526–1841" }), fg = asm('refuges', root, { title: "Refugios", sub: "Fort Mose y las Bahamas" });
    const revs = M.REVOLTS.map(e => ({ e, pin: map.pin(e.pal === 'red' ? rg : fg, e.lon, e.lat, { pal: e.pal, name: `${e.name}, ${e.y}`, s: 1.1 }),
      m: e.march ? fader(map.growRoute(e.pal === 'red' ? rg : fg, e.march, { pal: e.pal, r: 0.05, lift: 0.12, name: `${e.name}: la marcha` }), e.pal) : null }));
    // 2.14–2.15
    const mi = new Int8Array(map.tiles.length).fill(-1);
    for (const t of map.tiles) M.MAROONS.forEach((m, i) => { if (mi[t.i] < 0 && near(t, m.lon, m.lat, m.r) && t.country !== 'Bahamas') mi[t.i] = i; });
    const plant = t => M.LOWER.includes(t.state) || M.UPPER.includes(t.state) || isCarib(t) || (isBrazil(t) && t.lat > -25 && t.lon > -48);
    const lyMaroon = L('maroons', "Comunidades cimarronas", "personas autoliberadas que vivían libres, por toda la diáspora", { pal: 'blue', name: "Comunidades cimarronas", where: t => mi[t.i] >= 0 });
    const lyPlant = L('plantations', "Sociedades esclavistas", "de lo que escapaban los cimarrones", { pal: 'red', name: "Sociedades esclavistas", where: t => plant(t) && mi[t.i] < 0 });
    // 2.16–2.18
    const lyBrazil = L('brazil', 'Brazil', "aquí desembarcó cerca de la mitad de los cautivos que sobrevivieron a la travesía; abolición en 1888", { pal: 'red', name: 'Brazil', where: isBrazil });
    const lyIT = L('indian', "Territorio Indio", "las Cinco Naciones, trasladadas por la fuerza en la década de 1830, con las personas que esclavizaban", { pal: 'dark', name: "Territorio Indio", where: t => t.state === 'OK' });
    const eg = asm('emigration', root, { title: "Emigración y colonización", sub: "Sierra Leona, Liberia, Haití, Canadá" });
    const dest = [[-13.2, 8.5, 1.8], [-10.5, 6.6, 1.8], [-72.4, 18.9, 1.6], [-81.5, 43.2, 2.2]];
    const lyDest = map.layer(eg, { pal: 'blue', name: "Destinos", where: t => dest.some(([lo, la, r]) => near(t, lo, la, r)) && !['USA'].includes(t.country) });
    const emig = M.EMIG.map(e => ({ e, r: fader(map.growRoute(eg, e.pts, { pal: e.pal, r: 0.045, lift: 0.08, arc: e.key === 'canada' ? 0 : 0.04, name: `${e.y}: a ${e.name}` }), e.pal) }));
    // 2.19–2.20
    const isFree = t => M.FREE.includes(t.state) || (t.country === 'Canada' && t.lat < 50 && t.lon < -60 && t.lon > -100) || (t.country === 'Mexico' && t.lat > 19);
    const lyFree = L('free', "Suelo libre", "los estados libres, Canadá y México", { pal: 'blue', name: "Estados libres, Canadá y México", where: isFree });
    const lySlave = L('slavestates', "Los estados esclavistas", "quince en 1860", { pal: 'red', name: "Estados esclavistas", where: t => M.LOWER.includes(t.state) || M.UPPER.includes(t.state) });
    const ug = asm('ugrr', root, { title: "El Ferrocarril Subterráneo", sub: "se calcula que 30,000 llegaron a la libertad" });
    const ugr = M.ROUTES.map(r => ({ r, m: fader(map.growRoute(ug, r.pts, { pal: 'red', r: 0.045, lift: 0.08, name: r.name }), 'red'), p: pawn(ug, { pal: 'red', name: "Una persona en busca de libertad", s: 0.9 }) }));
    ugr.forEach(q => { q.p.traverse(o => { if (o.isMesh) o.userData.home = null; }); });

    let year = 1520, cc = 0;
    const LBL = { senegambia: [-26, 15], sierra: [-24, 10], windward: [-20, 5], gold: [-12, 0.5], benin: [-9, -3.5], biafra: [-5, -7.5], angola: [1, -12], mozambique: [44, -24] };
    labels.push(
      // the regions' names out at sea, in a column down the Gulf of Guinea where the coast is crowded
      ...M.REGIONS.map((r, i) => mark(`${r.name.split(' (')[0]} ${r.share}%`, () => lk.trade > 0.5 && M.crossU(cc, i) > 0.3 ? P(...LBL[r.key], 0.6) : null)),
      mark("Charleston", () => lk.trade > 0.5 || lk.revolt > 0.5 ? P(...M.CHARLESTON, 0.8).add(V(-0.6, 0, -0.35)) : null),
      mark('Brazil', () => (lk.trade > 0.5 || lk.emig > 0.5) ? P(-48, -9, 0.5) : null), mark("el Caribe", () => lk.trade > 0.5 ? P(-68, 22.5, 0.4) : null),
      mark("Alto Sur", () => lk.dom > 0.5 ? P(-81, 38.6, 0.5) : null), mark("Bajo Sur", () => lk.dom > 0.5 ? P(-96, 31.5, 0.6) : null),
      ...dom.filter(({ c }) => c.key !== 'kentucky').map(({ c }) => mark(c.ship ? "por mar" : "a pie", () => lk.dom > 0.5 && M.U(cc) > 0.3 ? P(...c.pts[Math.floor(c.pts.length / 2)], 0.4).add(V(c.ship ? 0.7 : 0.2, 0, c.ship ? 0 : -0.45)) : null)),
      ...M.REVOLTS.map(e => mark(`${e.name} ${e.y}`, () => lk.revolt > 0.5 && year >= e.y + 2 ? P(e.lon, e.lat, 0.7).add(V(e.lon > -80 ? 0.9 : -1.0, 0, e.name === 'Fort Mose' ? 0.35 : e.name === 'Denmark Vesey' ? -0.35 : 0)) : null)),
      { ...mark('', () => lk.revolt > 0.5 ? P(-62, 33, 0.3) : null, 'board'), text: () => `${Math.round(year)}` },
      ...M.MAROONS.map((m, i) => mark(m.name, () => lk.maroon > 0.5 && M.maroonU(cc, i) > 0.5 ? P(m.lon, m.lat, 0.7).add(V(m.lon > -60 ? 1.6 : -1.6, 0, 0)) : null)),
      ...M.EMIG.map((e, i) => mark(`${e.name} ${e.y}`, () => lk.emig > 0.5 && M.emigU(cc, i) > 0.6 ? P(...e.pts.at(-1), 0.6).add(V(e.key === 'canada' ? -1.2 : e.key === 'haiti' ? 0.9 : 1.2, 0, e.key === 'liberia' ? 0.3 : e.key === 'canada' ? -0.4 : -0.2)) : null)),
      mark("Territorio Indio", () => lk.emig > 0.5 ? P(-98, 36.2, 0.6).add(V(-0.6, 0, 0)) : null),
      mark("estados libres", () => lk.ugrr > 0.5 ? P(-89, 42.5, 0.5) : null), mark('Canada', () => lk.ugrr > 0.5 ? P(-77, 46.5, 0.5) : null), mark('Mexico', () => lk.ugrr > 0.5 ? P(-103, 24, 0.5) : null),
      mark("estados esclavistas", () => lk.ugrr > 0.5 ? P(-87, 33, 0.5) : null));
    ups.push((s, look) => {
      for (const k of LOOKS) lk[k] = look[k] || 0;
      cc = s.c; const u = M.U(s.c);
      // 2.1–2.2: each region rises as its crossing is drawn, to a height set by its share of arrivals
      const tr = lk.trade;
      lyRegions.set(t => tr * M.crossU(s.c, reg[t.i]) * (0.4 + M.REGIONS[reg[t.i]].share / 6) * (1 - M.crossWipe(s.c)) + tr * 0.001);
      lyLand.set(() => 0.5 * tr);
      cross.forEach(({ r, s: sh }, i) => {
        const g = M.crossU(s.c, i), w = M.crossWipe(s.c);
        if (tr < 0.01) { r.visible = false; sc(sh, 0); return; }
        r.set(g, Math.min(w, g)); r.fade(tr);
        sc(sh, tr * smooth(0, 0.05, g) * (1 - smooth(0.9, 1, g)) * (1 - w)); if (!sh.visible) return;
        sh.position.copy(r.at(g)); face(sh, r.at(Math.max(g - 0.02, 0)), r.at(Math.max(g, 0.02)));
      });
      sc(chPin, Math.max(tr, lk.revolt) * 1.0);
      // 2.5: the trade south, over the years 1808–1860
      const dm = lk.dom;
      lyLower.set(() => 0.6 * dm); lyUpper.set(() => 0.5 * dm);
      dom.forEach(({ r, c }) => { if (dm < 0.01) { r.visible = false; return; } r.set(smooth(0.03, 0.25, u) * (1 - smooth(0.93, 0.99, u))); r.fade(dm); });
      coffle.begin();
      if (dm > 0.01) for (const [j, c] of [[0, dom[0]], [1, dom[1]]]) for (let k = 0; k < 10; k++) {
        const v = frac(s.c / M.COFFLE_WALK + j * 0.5) * 0.9 + k * 0.006;
        if (v > 1) continue; const p = c.r.at(v); coffle.put(p.x, p.y - 0.02 + 0.015 * Math.abs(Math.sin(TAU * 12 * v + k)), p.z, 0.55 * dm * ends(frac(s.c / M.COFFLE_WALK + j * 0.5), 0.06) * smooth(0.25, 0.3, u) * (1 - smooth(0.92, 0.99, u)));
      }
      coffle.end();
      { const v = frac(s.c / 15), r = dom[2].r; sc(coastShip, dm * ends(v, 0.06) * smooth(0.25, 0.3, u) * (1 - smooth(0.92, 0.99, u))); if (coastShip.visible) { coastShip.position.copy(r.at(v)); face(coastShip, r.at(Math.max(v - 0.01, 0)), r.at(Math.min(v + 0.01, 1))); } }
      // 2.11–2.13: pins rise as the year reaches them, the marches drawn after
      const rv = lk.revolt; year = M.revYear(s.c);
      lyHaiti.set(() => rv * smooth(1791, 1800, year) * 0.8);
      for (const { e, pin, m } of revs) {
        sc(pin, rv * smooth(e.y - 1, e.y + 3, year));
        if (m) { if (rv < 0.01) m.visible = false; else { m.set(smooth(e.y + 0.5, e.y + 3.5, year)); m.fade(rv); } }
      }
      // 2.14–2.15: the maroon communities appear one by one over the slave societies they escaped
      const mr = lk.maroon;
      lyPlant.set(() => 0.3 * mr);
      lyMaroon.set(t => mr * M.maroonU(s.c, mi[t.i]) * 0.9);
      // 2.16–2.18
      const em = lk.emig;
      lyBrazil.set(() => 0.6 * em); lyIT.set(() => 0.6 * em);
      lyDest.set(t => { const i = dest.findIndex(([lo, la, r]) => near(t, lo, la, r)); return em * M.emigU(s.c, i) * 0.8; });
      emig.forEach(({ r }, i) => { if (em < 0.01) { r.visible = false; return; } r.set(M.emigU(s.c, i)); r.fade(em); });
      // 2.19–2.20
      const ur = lk.ugrr;
      lyFree.set(() => 0.5 * ur); lySlave.set(() => 0.3 * ur);
      ugr.forEach(({ m, p }, i) => {
        if (ur < 0.01) { m.visible = false; sc(p, 0); return; }
        const g = M.routeU(s.c, i); m.set(g); m.fade(ur);
        sc(p, ur * smooth(0.02, 0.08, g) * (1 - smooth(0.92, 0.99, u))); if (p.visible) { p.position.copy(m.at(g)); }
      });
      map.flush();
    });
  }

  // ---------- 2.3–2.4 the slave ship in plan, after the Brooks print; the three-part journey; the toll ----------
  {
    const X = ST.ship, Lh = 9.6, Wh = 2.3, H = hull(Lh, Wh);
    const sg = asm('ship', root, { title: "El barco, en planta", sub: "dos cubiertas, según el grabado del Brooks (1789)" });
    const decks = [-1.5, 1.5];
    for (const z of decks) {
      part(sg, H.floor(), { pal: 'board', tone: 'faint', name: "Tablero", pos: [X, 0.01, z] });
      part(sg, H.wall(0.3), { pal: 'base', tone: 'mid', name: "Casco", pos: [X, 0, z] });
    }
    // people lying side by side, four rows across each deck, filled from stern to bow: one per person the print drew
    const body = new THREE.CapsuleGeometry(0.045, 0.34, 4, 8); body.rotateX(Math.PI / 2); body.translate(0, 0.05, 0);
    const cap = asm('captives', root, { title: "Las personas que dibujó el grabado", sub: `${M.BROOKS.drawn}: cerca de la mitad de lo que llevaban esos barcos` });
    const ppl = many(cap, body, M.BROOKS.drawn, { pal: 'red', name: "Cautivos, como los dibujó el grabado", o: [X, 0, 0], r: 7 });
    const spots = [];
    for (let j = 0; j < 60; j++) for (const z of decks) for (const dz of [-0.78, -0.3, 0.3, 0.78]) spots.push([X - Lh / 2 + 0.35 + j * 0.122, z + dz * (Wh / 2.3)]);
    spots.sort((a, b) => a[0] - b[0]);
    for (const z of decks) spots.push([X + Lh * 0.2 + 0.4, z]);   // the last two, at the bow
    // what the diagrams left out (CED EK 2.4.B.3): the barricade, the nets along the rails, the guns
    const om = asm('omitted', root, { title: "Lo que omitían los diagramas", sub: "barricada, redes y cañones, contra la resistencia" });
    const bar = [], nets = [];
    for (const z of decks) {
      bar.push(part(om, box(0.1, 0.7, Wh - 0.1, 0.01), { pal: 'blue', tone: 'mid', name: "Barricada (el refugio de la tripulación en una revuelta)", pos: [X + 1.2, 0.35, z] }));
      for (const sd of [-1, 1]) nets.push(part(om, box(Lh * 0.7, 0.3, 0.02, 0.005), { pal: 'blue', tone: 'lo', name: "Redes a lo largo de las barandillas (contra los saltos por la borda)", pos: [X - 0.6, 0.45, z + sd * (Wh / 2 + 0.06)], mat: shadeMat('blue', { opacity: 0.3 }) }));
      for (const dz of [-0.4, 0.4]) bar.push(part(om, cyl(0.035, 0.6, 10), { pal: 'blue', tone: 'mid', name: "Cañones giratorios sobre la barricada", pos: [X + 1.35, 0.78, z + dz], rot: [0, 0, Math.PI / 2] }));
    }
    [...bar, ...nets].forEach(m => { m.userData.home = null; });
    // the three passages, as three tablets in front of the decks
    const jg = asm('journey', root, { title: "El viaje en tres partes", sub: "marcha, Pasaje Medio, pasaje final" });
    const tabs = M.JOURNEY.map((j, i) => part(jg, box(2.6, 0.12, 1.0, 0.02), { pal: 'paper', tone: 'mid', name: j.name, pos: [X - 3.2 + 3.2 * i, 0.06, 4.0] }));
    tabs.forEach(m => { m.userData.home = null; });
    const arrows = [0, 1].map(i => part(jg, new THREE.ConeGeometry(0.16, 0.4, 16).rotateZ(-Math.PI / 2), { pal: 'dark', tone: 'mid', name: "luego", pos: [X - 1.6 + 3.2 * i, 0.2, 4.0] }));
    // the toll, on graph paper standing behind: embarked and landed, millions
    const Bd = graphBoard(root, { at: [X + 6.4, 0.2, -0.8], x: [0, 2], y: [0, 14], unit: [1.0, 0.3], grid: [1, 2], ticks: [1, 2], axes: true });
    const tg = asm('toll', root, { title: "Embarcados y desembarcados", sub: "1501–1866, estimaciones de SlaveVoyages" });
    const tb = bars(Bd, tg, 2, { pal: 'red', name: "Millones de personas", depth: 0.2 });
    let c0 = 0;
    labels.push(mark("cubierta inferior", () => V(X - Lh / 2 - 0.9, 0.3, decks[0])), mark("cubierta superior", () => V(X - Lh / 2 - 0.9, 0.3, decks[1])), mark('bow', () => V(X + Lh / 2 + 0.5, 0.3, 0)),
      ...M.JOURNEY.map((j, i) => mark(j.name, () => V(X - 3.2 + 3.2 * i, 0.4, 4.0))),
      mark('barricade', () => M.omitU(c0) > 0.5 ? V(X + 1.2, 1.15, decks[0] - 0.6) : null), mark('nets', () => M.omitU(c0) > 0.5 ? V(X - 2.5, 0.95, decks[1] + 1.35) : null),
      mark('embarked', () => Bd.P(0.5, M.TRADE.embarked / 1e6 + 1.1, 0.3)), mark('landed', () => Bd.P(1.5, M.TRADE.landed / 1e6 + 1.1, 0.3)),
      { cls: 'axis', html: 'millions', at: () => Bd.P(0, 14.6, 0.1).add(V(0.2, 0.15, 0)) },
      ...[0, 4, 8, 12].map(y => ({ cls: 'tick', html: `${y}`, at: () => Bd.P(0, y, 0).add(V(-0.12, 0, 0)) })),
      { ...mark('', () => V(X - 3.5, 0.5, -3.0), 'board'), text: () => `${M.shipFill(c0)} de ${M.BROOKS.drawn} dibujadas` });
    ups.push(s => {
      c0 = s.c; const u = M.U(s.c), k = M.shipFill(s.c);
      ppl.begin(); for (let i = 0; i < k; i++) ppl.put(spots[i][0], 0.02, spots[i][1], 1); ppl.end();
      const o = M.omitU(s.c);
      bar.forEach(m => { sc(m, o); }); nets.forEach(m => { m.visible = o > 0.01; m.scale.set(1, Math.max(o, 1e-3), 1); });
      const jn = Math.min(2, Math.floor(u * 3));
      tabs.forEach((m, i) => { m.position.y = 0.06 + (i === jn ? 0.12 * Math.sin(Math.PI * frac(u * 3)) : 0); });
      arrows.forEach((m, i) => { m.position.x = X - 1.6 + 3.2 * i + 0.12 * Math.sin(TAU * u * 3); });
      const g = smooth(0.05, 0.3, u) * (1 - smooth(0.93, 0.99, u));
      tb.set([[0.2, 0.8, M.TRADE.embarked / 1e6 * g], [1.2, 1.8, M.TRADE.landed / 1e6 * g]]);
    });
  }

  // ---------- 2.6 the census and cotton, 1790–1860, on graph paper; a figure per 250,000 people and per 250,000 bales ----------
  {
    const X = ST.eco, Bd = graphBoard(root, { at: [X - 4.2 - 1790 * 0.12, 0.6, -1.6], x: [1790, 1860], y: [0, 4], unit: [0.12, 1.2], grid: [10, 0.5], ticks: [10, 1] });
    const eg = asm('enslavedpop', root, { title: "Personas esclavizadas en EE. UU.", sub: "censo, 1790–1860" }), fg = asm('freepop', root, { title: "Personas negras libres", sub: "censo, 1790–1860" }), cg = asm('cotton', root, { title: "Algodón", sub: "pacas al año, 1800–1850" });
    const ce = liveCurve(Bd, eg, { r: 0.05, pal: 'red', name: "Personas esclavizadas (millones)" }), cf = liveCurve(Bd, fg, { r: 0.04, pal: 'dark', name: "Personas negras libres (millones)" }), cc = liveCurve(Bd, cg, { r: 0.05, pal: 'blue', name: "Algodón (millones de pacas)" });
    const dots = M.CENSUS.map(([y, f, e]) => { const d = dot(eg, { r: 0.08, pal: 'red', name: `${y}: ${M.n(e)} esclavizadas` }); d.userData.home = null; putAt(Bd, d, y, e / 1e6); return { d, y }; });
    const NE = Math.round(M.CENSUS.at(-1)[2] / 250000), NC = Math.round(M.COTTON.at(-1)[1] / 250);
    const folk = crowd(eg, NE, { pal: 'red', tone: 'mid', name: "Una figura por cada 250,000 personas esclavizadas", o: [X, 0, 2], r: 6 });
    const bale = many(cg, box(0.34, 0.26, 0.26, 0.04), NC, { pal: 'blue', name: "Una paca por cada 250,000 pacas", o: [X, 0, 3.2], r: 6 });
    let yr = 1790;
    labels.push(...Bd.tickLabels({ xName: "año del censo", yName: 'millions' }),
      mark("personas esclavizadas", () => yr > 1830 ? Bd.P(1835, 2.75, 0.1) : null), mark("algodón, pacas", () => yr > 1825 ? Bd.P(1844, 0.85, 0.1) : null), mark("personas negras libres", () => yr > 1815 ? Bd.P(1848, 0.35, 0.1) : null),
      mark("desmotadora, 1793", () => yr > 1795 ? Bd.P(M.GIN, 3.6, 0.1) : null), mark("prohibición de importar, 1808", () => yr > 1810 ? Bd.P(M.IMPORT_BAN, 3.25, 0.1) : null),
      { ...mark('', () => Bd.P(1795, 4.35, 0.1), 'board'), text: () => `${Math.round(yr)}: ${M.n(M.lerpSeries(M.CENSUS, yr, 2))} esclavizadas` });
    const ticks = [M.GIN, M.IMPORT_BAN].map(y => { const r = rod(root, { r: 0.015, pal: 'dark', name: `${y}` }); setRod(r, Bd.P(y, 0, 0.02), Bd.P(y, 3.5, 0.02)); return r; });
    ups.push(s => {
      yr = M.ecoYear(s.c);
      ce.visible = cf.visible = yr > 1790.5; if (ce.visible) { ce.set(y => M.lerpSeries(M.CENSUS, y, 2) / 1e6, 1790, yr); cf.set(y => M.lerpSeries(M.CENSUS, y, 1) / 1e6, 1790, yr); }
      cc.visible = yr > 1800.5; if (cc.visible) cc.set(y => M.lerpSeries(M.COTTON, y) / 1000, 1800, Math.min(yr, 1850));
      for (const p of dots) sc(p.d, smooth(p.y - 1, p.y, yr + (p.y === 1790 ? 1 : 0)));
      const ne = M.lerpSeries(M.CENSUS, yr, 2) / 250000, nb = yr < 1800 ? 0 : M.lerpSeries(M.COTTON, Math.min(yr, 1850)) / 250;
      folk.begin(); for (let k = 0; k < NE; k++) folk.put(X - 4 + 0.5 * k, 0, 2, 1.4 * smooth(k, k + 0.6, ne)); folk.end();
      bale.begin(); for (let k = 0; k < NC; k++) bale.put(X - 4 + 0.5 * k, 0.13, 3.2, smooth(k, k + 0.6, nb)); bale.end();
    });
  }

  // ---------- 2.7–2.8 the law on one strip, 1650–1870; partus sequitur ventrem as a family ----------
  {
    const X = ST.law, tl = timeline(root, { at: [X + 2, 0, 0], from: M.LAW.from, to: M.LAW.to, width: 20, step: 10, label: 50 });
    const tg = asm('timeline', root, { title: "Códigos, casos y enmiendas", sub: "el rojo ata más la esclavitud; el azul la cuestiona" });
    const CH = 0.17, STEP = 0.5, placed = [];
    const pins = M.LAWS.map(e => {
      const up = e.pal === 'red' ? 1 : -1, text = `${e.y} ${e.short}`, x = tl.X(e.y).x, w = text.length * CH + 0.3;
      const lvl = placed.filter(q => q.up === up && q.x > x - w).reduce((m, q) => Math.max(m, q.lvl + 1), 0);
      placed.push({ up, x, lvl });
      const g = new THREE.Group(); tg.add(g); const hgt = 0.6 + STEP * lvl;
      const stem = part(g, cyl(0.02, 1, 8).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: e.text }); stem.userData.home = null;
      const head = part(g, new THREE.SphereGeometry(0.1, 16, 10), { pal: e.pal, tone: 'hi', name: e.text }); head.userData.home = null;
      g.position.copy(tl.X(e.y)); g.position.z -= 0.1; if (up < 0) g.position.y -= 0.06;
      return { e, g, stem, head, hgt, up, text };
    });
    const cur = part(tg, box(0.05, 1, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "El año" }); cur.userData.home = null;
    const TOP = 0.6 + STEP * Math.max(...placed.map(q => q.up > 0 ? q.lvl : 0)) + 0.5, BOT = 0.6 + STEP * Math.max(0, ...placed.map(q => q.up < 0 ? q.lvl : 0)) + 0.4;
    cur.scale.y = TOP + BOT;
    // the family: three generations in a row in front of the strip, each child taking the mother's status, whatever the father's
    const fg = asm('partus', root, { title: "Partus sequitur ventrem", sub: "“that which is born follows the womb” (Virginia, 1662)" });
    const FX = X - 5.6, FZ = 4.2, gens = [];
    for (let i = 0; i < 3; i++) {
      const x = FX + 3.6 * i, g = new THREE.Group(); fg.add(g);
      pawn(g, { pal: 'red', name: i === 2 ? "Hijo: esclavizado, como la madre" : "Madre esclavizada", s: 2.2 });
      if (i < 2) { const father = pawn(g, { pal: 'blue', name: "Padre libre", s: 2.2 }); father.position.set(0.9, 0, -0.7); }
      g.position.set(x, 0, FZ); gens.push(g);
      if (i > 0) { const l = rod(fg, { r: 0.035, pal: 'red', name: "La condición pasa de la madre" }); setRod(l, V(x - 3.6 + 0.3, 0.45, FZ), V(x - 0.3, 0.45, FZ)); gens[i].line = l; }
    }
    part(fg, box(9.6, 0.06, 2.4, 0.02), { pal: 'board', tone: 'faint', name: "Tres generaciones", pos: [FX + 3.6, -0.03, FZ - 0.3] });
    let yr = M.LAW.from, c0 = 0;
    labels.push(...tl.tickLabels(), ...pins.map(p => mark(p.text, () => yr >= p.e.y + 0.5 ? p.g.position.clone().add(V(-0.16, p.up * p.hgt, 0)) : null, 'axis')),
      { ...mark('', () => tl.X(yr).add(V(0.12, TOP + 0.1, 0.15)), 'board'), text: () => `${Math.round(yr)}` },
      mark("madre, esclavizada", () => V(FX, -0.2, FZ + 0.9)), mark("padre, libre", () => V(FX + 1.2, 1.1, FZ - 0.7)),
      mark("hija, esclavizada", () => M.genU(c0, 1) > 0.5 ? V(FX + 3.6, -0.2, FZ + 0.9) : null), mark("nieto, esclavizado", () => M.genU(c0, 2) > 0.5 ? V(FX + 7.2, -0.2, FZ + 0.9) : null));
    ups.push(s => {
      yr = M.lawYear(s.c); c0 = s.c;
      cur.position.copy(tl.X(yr)).add(V(0, (TOP - BOT) / 2, 0.15));
      for (const p of pins) {
        const a = smooth(p.e.y - 0.5, p.e.y + 2, yr), b = smooth(p.e.y + 1, p.e.y + 3, yr);
        p.stem.visible = a > 1e-3; p.stem.scale.y = Math.max(a * p.hgt, 1e-3); p.stem.rotation.x = p.up < 0 ? Math.PI : 0;
        sc(p.head, b); p.head.position.y = p.up * a * p.hgt;
      }
      gens.forEach((g, i) => { const k = i === 0 ? 1 - smooth(0.92, 0.99, M.U(s.c)) : M.genU(s.c, i); sc(g, k); if (g.line) { g.line.visible = k > 0.95; } });
    });
  }

  // ---------- 2.9–2.10 five objects on plinths; the names, rising behind them ----------
  {
    const X = ST.cult, og = { af: asm('african', root, { title: "Formas traídas de África", sub: "banjo, tambor, cesto enrollado" }), am: asm('american', root, { title: "Formas nuevas hechas en América", sub: "la colcha, la vasija de David Drake" }) };
    const objs = M.OBJECTS.map((o, i) => {
      const g = new THREE.Group(); og[o.from].add(g); const pal = o.from === 'af' ? 'red' : 'blue', nm = o.name;
      part(g, box(1.4, 0.4, 1.4, 0.03), { pal: 'base', tone: 'mid', name: "Pedestal", pos: [0, 0.2, 0] });
      const t = new THREE.Group(); t.position.y = 0.4; g.add(t);
      if (o.key === 'banjo') {
        const gourd = new THREE.SphereGeometry(0.34, 24, 14, 0, TAU, 0, Math.PI / 2); gourd.rotateX(Math.PI / 2);
        part(t, gourd, { pal, tone: 'mid', name: `${nm}: cuerpo de calabaza`, pos: [-0.2, 0.36, 0], rot: [-Math.PI / 2, 0, 0] });
        part(t, cyl(0.33, 0.02, 32), { pal: 'paper', tone: 'mid', name: `${nm}: cabeza de piel`, pos: [-0.2, 0.36, 0], rot: [Math.PI / 2, 0, 0] });
        part(t, box(1.1, 0.07, 0.05, 0.01), { pal: 'paper', tone: 'mid', name: `${nm}: cuello`, pos: [0.5, 0.4, 0.02] });
        part(t, box(0.04, 0.24, 0.05, 0.01), { pal: 'base', tone: 'mid', name: `${nm}: soporte`, pos: [-0.2, 0.06, -0.1] });
      } else if (o.key === 'drum') {
        part(t, cyl(0.3, 0.8, 28, 0.22), { pal, tone: 'mid', name: `${nm}: cuerpo tallado`, pos: [0, 0.4, 0] });
        part(t, cyl(0.31, 0.03, 28), { pal: 'paper', tone: 'mid', name: `${nm}: cabeza de piel`, pos: [0, 0.81, 0] });
        for (let k = 0; k < 8; k++) { const a = TAU * k / 8; part(t, cyl(0.02, 0.18, 6), { pal: 'dark', tone: 'mid', name: `${nm}: clavijas`, pos: [0.29 * Math.cos(a), 0.68, 0.29 * Math.sin(a)] }); }
      } else if (o.key === 'basket') {
        for (let k = 0; k < 7; k++) part(t, new THREE.TorusGeometry(0.12 + 0.065 * k, 0.035, 8, 40).rotateX(Math.PI / 2), { pal, tone: 'mid', name: `${nm}: espirales de hierba dulce`, pos: [0, 0.04 + 0.012 * k * k, 0] });
        part(t, cyl(0.12, 0.05, 24), { pal, tone: 'mid', name: `${nm}: base`, pos: [0, 0.03, 0] });
      } else if (o.key === 'quilt') {
        const q = new THREE.Group(); q.position.set(0, 0.62, 0); q.rotation.x = -0.5; t.add(q);
        for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) part(q, box(0.21, 0.21, 0.03, 0.005), { pal: (a + b) % 2 ? 'paper' : (a === 2 && b === 2 ? 'blue' : (a * b) % 3 ? 'base' : 'blue'), tone: 'mid', name: `${nm}: bloques de aplicaciones`, pos: [-0.44 + 0.22 * a, -0.44 + 0.22 * b, 0] });
        part(t, box(1.1, 0.04, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: "Barra para colchas", pos: [0, 1.1, -0.27] });
      } else {
        const prof = [[0.001, 0], [0.24, 0], [0.34, 0.25], [0.38, 0.55], [0.32, 0.85], [0.2, 1.0], [0.19, 1.08], [0.22, 1.1]].map(([x, y]) => new THREE.Vector2(x, y));
        part(t, new THREE.LatheGeometry(prof, 36), { pal, tone: 'mid', name: `${nm}: gres, esmalte alcalino` });
        for (const s of [-1, 1]) part(t, new THREE.TorusGeometry(0.06, 0.02, 6, 14, Math.PI), { pal, tone: 'mid', name: `${nm}: asas de orejas`, pos: [s * 0.36, 0.85, 0], rot: [0, s > 0 ? 0 : Math.PI, Math.PI / 2] });
      }
      g.position.set(X - 4.4 + 2.2 * i, 0, 0);
      return { o, g, t, i };
    });
    // the names, on tablets behind, in the order they rose
    const ng = asm('names', root, { title: "Cómo llamarnos", sub: "los nombres en el orden en que se impusieron" });
    const tabs = M.NAMES.map((nm, i) => { const m = part(ng, box(1.9, 0.5, 0.08, 0.02), { pal: 'paper', tone: 'mid', name: `“${nm.name}”, ${nm.era}`, pos: [X - 4.4 + 2.2 * i, 0.25, -2.4] }); m.userData.home = null; return m; });
    for (let i = 0; i < 4; i++) part(ng, new THREE.ConeGeometry(0.1, 0.26, 12).rotateZ(-Math.PI / 2), { pal: 'dark', tone: 'mid', name: "luego", pos: [X - 3.3 + 2.2 * i, 0.25, -2.4] });
    let c0 = 0;
    labels.push(...objs.map(({ o, i }) => mark(o.name.split(',')[0], () => M.objU(c0, i) > 0.5 ? V(X - 4.4 + 2.2 * i, -0.15, 1.1) : null)),
      ...M.NAMES.map((nm, i) => mark(nm.name, () => M.nameU(c0, i) > 0.5 ? V(X - 4.4 + 2.2 * i, 0.3, -2.3) : null, 'board')));
    ups.push(s => {
      c0 = s.c;
      for (const { t, i } of objs) { const k = M.objU(s.c, i); sc(t, k); t.position.y = 0.4; t.rotation.y = 0.35 * Math.sin(TAU * s.c / M.RUN + i); }
      tabs.forEach((m, i) => { const k = M.nameU(s.c, i); m.scale.set(1, Math.max(k, 1e-3), 1); m.visible = k > 1e-3; m.position.y = 0.25 * k; });
    });
  }

  // ---------- 2.21–2.22 the shelf of books, by year; a carte de visite on its stand ----------
  {
    const X = ST.shelf, wg = asm('women', root, { title: "De mujeres", sub: "Wheatley, Prince, Truth, Jacobs" }), mg = asm('men', root, { title: "De hombres", sub: "Equiano, Walker, Douglass, Northup" });
    part(root, box(9.6, 0.16, 1.4, 0.02), { pal: 'base', tone: 'mid', name: "Estante", pos: [X, -0.08, 0] });
    part(root, box(9.6, 2.4, 0.1, 0.02), { pal: 'board', tone: 'faint', name: "Fondo del estante", pos: [X, 1.1, -0.72] });
    const hts = [1.5, 1.75, 1.35, 1.25, 1.65, 1.3, 1.7, 1.8], th = [0.34, 0.6, 0.28, 0.3, 0.5, 0.34, 0.62, 0.58];
    let x = X - 4.4;
    const books = M.BOOKS.map((b, i) => { const m = part(b.pal === 'red' ? wg : mg, box(th[i], hts[i], 1.0, 0.03), { pal: b.pal, tone: 'mid', name: `${b.who}, ${b.title} (${b.y})` }); m.userData.home = null; const bx = x + th[i] / 2; x += th[i] + 0.55; return { b, m, bx, h: hts[i], i }; });
    const cg = asm('carte', root, { title: "Una carte de visite", sub: "fotografías vendidas por la causa" });
    const card = new THREE.Group(); cg.add(card); card.position.set(X + 3.4, 0, 1.6);
    part(card, box(0.9, 1.4, 0.04, 0.01), { pal: 'paper', tone: 'mid', name: "Carte de visite (una fotografía montada en cartón)", pos: [0, 0.85, 0], rot: [-0.2, 0, 0] });
    const oval = new THREE.SphereGeometry(0.3, 24, 12); oval.scale(0.8, 1.1, 0.05);
    part(card, oval, { pal: 'red', tone: 'mid', name: "Vertical", pos: [0, 0.95, 0.03], rot: [-0.2, 0, 0] });
    part(card, box(0.06, 0.6, 0.06, 0.01), { pal: 'dark', tone: 'mid', name: "Soporte", pos: [0, 0.3, -0.15], rot: [0.3, 0, 0] });
    let c0 = 0;
    labels.push(...books.map(({ b, bx, h, i }) => mark(`${b.y}`, () => M.bookU(c0, i) > 0.5 ? V(bx, h + 0.25, 0.3) : null, 'axis')),
      mark("carte de visite", () => V(X + 3.4, -0.1, 2.3)), { ...mark('', () => V(X - 4.4, 2.75, -0.5), 'board'), text: () => { const b = M.bookNow(c0); return `${b.who}, ${b.y}`; } });
    ups.push(s => {
      c0 = s.c;
      // each book slides in from the front and stands up in its place
      for (const { m, bx, h, i } of books) { const k = M.bookU(s.c, i); m.visible = k > 1e-3; m.position.set(bx, h / 2, 1.6 * (1 - k)); m.rotation.x = -0.6 * (1 - k); m.scale.setScalar(Math.max(k, 1e-3)); }
      card.rotation.y = 0.25 * Math.sin(TAU * s.c / M.RUN);
    });
  }

  // ---------- 2.23 Black soldiers: a figure per 5,000 men; the pay ----------
  {
    const X = ST.war, fg = asm('freemen', root, { title: "Hombres libres del Norte", sub: "unos 50,000" }), dg = asm('freedmen', root, { title: "Hombres liberados por la guerra", sub: "unos 150,000, antes esclavizados" });
    part(root, box(9, 0.08, 4.6, 0.02), { pal: 'board', tone: 'faint', name: "Campo de desfile", pos: [X - 1, -0.04, 0] });
    const nb = M.USCT.free / M.USCT.per, nr = M.USCT.freed / M.USCT.per;
    const blue = crowd(fg, nb, { pal: 'blue', tone: 'mid', name: "Una figura por cada 5,000 soldados libres del Norte", o: [X, 0, 0], r: 6 }), red = crowd(dg, nr, { pal: 'red', tone: 'mid', name: "Una figura por cada 5,000 soldados antes esclavizados", o: [X, 0, 0], r: 6 });
    const spot = k => [X - 4.6 + 0.8 * (k % 10), -1.5 + 1.0 * Math.floor(k / 10)];
    // pay a month, graph paper standing at the right: white privates $13, Black soldiers $7 until June 1864
    const Bd = graphBoard(root, { at: [X + 4.4, 0.3, -1.2], x: [0, 2], y: [0, 14], unit: [1.3, 0.24], grid: [1, 2], ticks: [1, 2] });
    const pg = asm('pay', root, { title: "Paga mensual", sub: "$13 para los soldados blancos rasos; $7 para los soldados negros hasta 1864" });
    const pb = bars(Bd, pg, 2, { pal: 'red', name: "Dólares al mes", depth: 0.2 });
    let c0 = 0;
    labels.push(mark("norteños libres", () => V(X - 6.0, 0.3, -1.5)), mark("antes esclavizados", () => V(X - 6.0, 0.3, 0.5)),
      mark('white', () => Bd.P(0.5, -2.0, 0.3), 'axis'), mark("Black", () => Bd.P(1.5, -2.0, 0.3), 'axis'),
      mark(`$${M.USCT.payWhite}`, () => Bd.P(0.5, M.USCT.payWhite + 1.2, 0.3), 'axis'), { ...mark('', () => Bd.P(1.5, (M.U(c0) > 0.73 ? M.USCT.payWhite : M.USCT.payBlack) + 1.2, 0.3), 'axis'), text: () => M.U(c0) > 0.73 ? `$${M.USCT.payWhite} desde ${M.USCT.equalPay}` : `$${M.USCT.payBlack}` },
      { ...mark('', () => V(X - 4.6, 0.8, -2.6), 'board'), text: () => `${M.n(M.soldiersIn(c0))} of ${M.n(M.USCT.total)}` });
    ups.push(s => {
      c0 = s.c;
      for (const [cr, k0, n] of [[blue, 0, nb], [red, nb, nr]]) {
        cr.begin();
        for (let j = 0; j < n; j++) { const k = k0 + j, u = M.soldierU(s.c, k), [x, z] = spot(k); cr.put(x - 2.5 * (1 - u), 0.03 * Math.abs(Math.sin(TAU * 4 * u)), z, 1.5 * u); }
        cr.end();
      }
      const u = M.U(s.c), g = smooth(0.05, 0.25, u) * (1 - smooth(0.93, 0.99, u));
      pb.set([[0.15, 0.85, M.USCT.payWhite * g], [1.15, 1.85, (M.USCT.payBlack + (M.USCT.payWhite - M.USCT.payBlack) * smooth(0.7, 0.76, u)) * g]]);
    });
    pb.children[0].material = shadeMat('dark', { opacity: 0.85 });   // the white private's bar: the comparison, in dark
  }

  // ---------- 2.24 the year's wheel of freedom days ----------
  {
    const X = ST.days, R0 = 2.4, R1 = 3.4;
    const wg = asm('wheel', root, { title: "El año", sub: "el puntero da una vuelta en cada ciclo" });
    const MONTHS = ["ene", "feb", "mar", "abr", "mayo", "jun", "jul", "ago", "sep", "oct", "nov", "dic"], DAYS_IN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const ang = d => TAU * (d - 1) / 365 - Math.PI / 2;   // Jan 1 at the top (−z), clockwise seen from above
    let d0 = 1;
    MONTHS.forEach((m, i) => {
      const a0 = ang(d0) + 0.01, a1 = ang(d0 + DAYS_IN[i]) - 0.01;
      const sh = new THREE.Shape(); sh.absarc(0, 0, R1, -a0, -a1, true); sh.absarc(0, 0, R0, -a1, -a0, false);
      const g = new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: false }); g.rotateX(-Math.PI / 2);
      part(wg, g, { pal: i % 2 ? 'paper' : 'base', tone: 'mid', name: `${m}`, pos: [X, 0, 0] });
      d0 += DAYS_IN[i];
    });
    const ptr = rod(wg, { r: 0.04, pal: 'dark', name: "Hoy" });
    const ug = asm('usdays', root, { title: "Días de la libertad en Estados Unidos", sub: "Día de la Emancipación, Juneteenth, 5 de julio, la Decimotercera Enmienda" }), bg = asm('westindies', root, { title: "El 1 de agosto", sub: "Día de la Emancipación de las Indias Occidentales, 1834" });
    const pins = M.DAYS.map(e => { const a = ang(M.dayOfYear(e.m, e.d)), g = new THREE.Group(); (e.pal === 'red' ? ug : bg).add(g); g.position.set(X + (R0 + R1) / 2 * Math.cos(a), 0.12, (R0 + R1) / 2 * Math.sin(a));
      const stem = part(g, cyl(0.03, 1, 8).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: `${e.name} (${e.y})` }); const head = part(g, new THREE.SphereGeometry(0.16, 16, 10), { pal: e.pal, tone: 'hi', name: `${e.name} (${e.y})` });
      stem.userData.home = head.userData.home = null; return { e, g, stem, head, a, d: M.dayOfYear(e.m, e.d) }; });
    let c0 = 0;
    labels.push(...MONTHS.map((m, i) => { const mid = ang(DAYS_IN.slice(0, i).reduce((p, q) => p + q, 0) + DAYS_IN[i] / 2); return mark(m, () => V(X + (R1 + 0.45) * Math.cos(mid), 0.15, (R1 + 0.45) * Math.sin(mid)), 'tick'); }),
      // names out beyond the months, staggered where days crowd (Dec 6 by Jan 1; June 19, July 5, August 1)
      ...pins.map(p => { const r = R1 + (p.e.m === 7 ? 2.1 : 1.3), dx = p.e.m === 12 ? -1.4 : p.e.m === 1 ? 1.2 : 0; return mark(`${p.e.name}`, () => V(X + r * Math.cos(p.a) + dx, 0.6, r * Math.sin(p.a))); }),
      { ...mark('', () => V(X - 5.6, 0.3, 4.4), 'board'), text: () => { const e = M.dayNow(c0); return e ? `${e.name}: ${e.what}, ${e.y}` : "el año comienza"; } });
    ups.push(s => {
      c0 = s.c; const t = M.wheelDay(s.c), a = ang(t);
      setRod(ptr, V(X, 0.2, 0), V(X + R1 * Math.cos(a), 0.2, R1 * Math.sin(a)));
      // each pin stands tall as the pointer passes its day, and settles to a steady height after
      for (const p of pins) { const since = t - p.d, up = since >= 0 ? 0.7 + 0.5 * Math.exp(-since / 25) : 0.7; p.stem.scale.y = up; p.head.position.y = up; }
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
