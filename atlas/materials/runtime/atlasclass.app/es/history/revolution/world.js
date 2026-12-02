// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Two maps are shared:
// North America (the Seven Years' War, 3.2; the West after independence, 3.12) and the Atlantic seaboard (the war, 3.5;
// abolition in the North, 3.6; ratification, 3.8); each page picks its layers through a look key.
// Colour code: red is what the page follows. Before independence (3.2, 3.3) red is Britain and its acts, blue France
// (3.2) or the colonists' answers (3.3), dark Spain. From 3.4 on red is the American cause and then the United States
// (Common Sense, the Patriots, free states, ratified states, the program a page is about), blue Britain or the other
// side (Anti-Federalist refusals, the private share), dark a third party (France in 1781, Spain, slavery's states).
// Every moving thing runs on its scene's run, so the motion never jumps; maps sweep a date there and back.
import * as THREE from 'three';
import { part, box, cyl, lines, arrow, setArrow, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, putAt, rod, setRod } from '../kit.js';
import { hexMap, inPoly, ship, army, pawn, crowd, house, timeline } from '../maps.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x (maps are about 24 wide; neighbours at least 40 apart from them)
export const ST = { snake: 0, na: 44, tax: 88, press: 126, east: 170, art: 214, con: 250, debt: 286, ident: 320, syn: 356 };

const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// a fade at both ends of a run u ∈ [0, 1]
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// show a group at a scale (hidden when ~0)
const grow = (o, s) => { o.visible = s > 1e-3; o.scale.setScalar(Math.max(s, 1e-3)); };
const T1 = V(), T2 = V();
// a pulse that rises and settles once, as a thing happens at date d (a pin planted, a tile taken): 0 → 1 → 0 over w
const pulse = (y, d, w = 0.5) => Math.sin(Math.PI * smooth(d, d + w, y));
// the turn (about y) that points a token's +x along a world direction
const yawOf = d => Math.atan2(-d.z, d.x);
// many small beads at once (a march's trail): put(p, s) between begin() and end(); one InstancedMesh, one part
const M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), S0 = V();
function beads(parent, n, { pal = 'ink', tone = 'mid', name = "Rastro", r = 0.07 } = {}) {
  const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 8), shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (p, sc = 1) => { if (k >= n || sc < 1e-3) return; S0.setScalar(sc); M4.compose(p, Q0, S0); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state, look) => void

  // ---------- page 0, the cover: “Join, or Die”, the snake cut in eight pieces, joining ----------
  {
    const X = ST.snake, R = M.SNAKE;
    const gz = asm('gazette', root, { title: "The Pennsylvania Gazette", sub: `${R.date}: el periódico de Franklin` });
    part(gz, box(15, 0.08, 7.6, 0.02), { pal: 'board', tone: 'faint', name: "Página del periódico", pos: [X, -0.04, 0.4] });
    const seg = [];
    for (let i = 0; i < 9; i++) seg.push(X - 7.2 + i * 1.8, 0.002, -3.2, X - 7.2 + i * 1.8, 0.002, 4.0);   // the page's columns
    lines(gz, seg, COLOR.grid);
    const sg = asm('snake', root, { title: "Join, or Die", sub: "ocho colonias como una sola serpiente, cortada en pedazos" });
    const rad = s => 0.13 + 0.27 * s ** 0.8;
    const path = s => V(X - 6.0 + 11.4 * s, rad(s) + 0.55 * smooth(0.9, 1, s), 0.2 + 1.3 * Math.sin(TAU * 1.15 * s + 0.5));
    const pieces = R.parts.map((ab, k) => {
      const s0 = k === 7 ? 0 : 1 - (k + 1) / 8 + 0.004, s1 = 1 - k / 8 - (k === 0 ? 0 : 0.004), sm = (s0 + s1) / 2, C = path(sm), r = rad(sm);
      const g = new THREE.Group(); g.position.copy(C); sg.add(g);
      const pts = Array.from({ length: 25 }, (_, i) => path(s0 + (s1 - s0) * i / 24).sub(C));
      const name = `${R.names[k]} (${ab})`;
      part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 20), { pal: 'red', tone: 'mid', name, ex: [0, 0.6, 0] });
      for (const p of [pts[0], pts[24]]) part(g, new THREE.SphereGeometry(k === 7 && p === pts[0] ? r * 0.6 : r, 20, 14), { pal: 'red', tone: 'mid', name, pos: p.toArray(), ex: [0, 0.6, 0] });
      let tongue = null;
      if (k === 0) {   // the head, raised and looking right, with a forked tongue that flicks
        const H = path(1).sub(C), d = path(1).sub(path(0.985)).normalize(), yaw = Math.atan2(-d.z, d.x);
        const head = part(g, new THREE.SphereGeometry(1, 28, 18), { pal: 'red', tone: 'mid', name: "Cabeza (Nueva Inglaterra)", pos: H.clone().addScaledVector(d, 0.32).toArray(), ex: [0.4, 0.6, 0] });
        head.scale.set(0.62, 0.36, 0.44); head.rotation.y = yaw;
        part(g, new THREE.SphereGeometry(0.07, 12, 8), { pal: 'ink', tone: 'hi', name: "Ojo", pos: H.clone().addScaledVector(d, 0.5).add(V(0, 0.22, 0.2)).toArray(), ex: [0.4, 0.6, 0] });
        tongue = new THREE.Group(); tongue.position.copy(H.clone().addScaledVector(d, 0.9).add(V(0, -0.05, 0))); g.add(tongue);
        for (const sd of [-1, 1]) {
          const t = part(tongue, cyl(0.022, 0.5, 8), { pal: 'ink', tone: 'hi', name: "Lengua", pos: d.clone().multiplyScalar(0.25).add(V(0, 0, sd * 0.07)).toArray(), rot: [sd * 0.25, yaw, Math.PI / 2], ex: [0.6, 0.6, 0] });
          t.userData.home = null;
        }
      }
      const off = V((k - 3.5) * 0.32, 0, (k % 2 ? 1 : -1) * (0.85 + 0.25 * (k % 3))), rot = (k % 2 ? 1 : -1) * (0.22 + 0.06 * (k % 3));
      return { g, C, r, off, rot, ab, k, tongue };
    });
    // the page around the woodcut: lines of type above it, as it ran in the Gazette
    const type = [];
    for (let c = 3; c < 8; c++) for (let i = 0; i < 6; i++) { const z = -3.05 + 0.14 * i, x0 = X - 7.2 + c * 1.8 + 0.15; type.push(x0, 0.003, z, x0 + ((i + c) % 4 === 3 ? 0.8 : 1.5), 0.003, z); }   // a short line ends each paragraph
    lines(gz, type, COLOR.faint);
    let j = 0;
    pieces.forEach(p => labels.push(mark(p.ab, () => p.g.position.clone().add(V(0, p.r + 0.55, -0.15 - p.r)))));
    labels.push(mark("JOIN, or DIE.", () => V(X + 0.6, 0.1, 3.3), 'board'),
      // one caption per state, each present only in its stretch, so the CSS fade crossfades them
      ...[["cortada en pedazos: cada colonia sola", () => j < 0.03], ['joining', () => j >= 0.03 && j <= 0.97], ["unidas: un solo cuerpo", () => j > 0.97]]
        .map(([t, when]) => mark(t, () => when() ? V(X - 6.6, 0.1, -2.7) : null, 'board')));
    ups.push(s => {
      j = M.snakeJoin(s.c);
      // each piece slides home in turn; while apart it writhes a little (twice a run, so the loop closes)
      for (const p of pieces) {
        const a = 1 - M.snakePiece(s.c, p.k), w = Math.sin(TAU * 2 * s.c / R.run + 1.3 * p.k);
        p.g.position.copy(p.C).addScaledVector(p.off, a); p.g.position.y += 0.12 * a * Math.max(w, 0);
        p.g.rotation.y = p.rot * a + 0.09 * a * w;
        if (p.tongue) p.tongue.scale.setScalar(0.2 + 0.8 * Math.max(0, Math.sin(TAU * 4 * s.c / R.run)) ** 0.5);   // flicks four times a run
      }
    });
  }

  // ---------- North America: 3.2 the claims of 1754 → 1763; 3.12 the West, 1783 → 1800 ----------
  {
    const X = ST.na;
    const lg = asm('na', root, { title: "América del Norte", sub: "la tierra, en casillas hexagonales" });
    const map = hexMap(lg, 'na', { at: [X, 0, 0], width: 26, crop: [-128, -56, 18, 53], graticule: 10 });
    const east = (t, line) => t.lon > M.lonAt(line, t.lat);
    const westOfRiver = t => t.lon < M.lonAt(M.MISSISSIPPI, t.lat);
    const SPAIN = ["Cuba", "Rep. Dominicana", "Puerto Rico", 'Mexico', "Guatemala", "Honduras", "Nicaragua", "El Salvador", "Belice"], BRIT = ["Bahamas", "Jamaica", "Islas Turcas y Caicos"];
    const own54 = t => {
      const c = t.country, s = t.state;
      if (c === 'Haiti') return 'F';
      if (SPAIN.includes(c)) return 'S';
      if (BRIT.includes(c)) return 'B';
      if (c === 'Canada') {
        if (t.lat > 50.5 && t.lon < -79) return 'B';                                                   // Hudson's Bay Company
        if (t.lon > -66.4 && t.lat > 43.3 && t.lat < 45.9 && !(t.lon > -61.6 && t.lat > 45.5)) return 'B';   // Nova Scotia, not Cape Breton
        if (t.lon > -59.5 && t.lat > 46.6) return 'B';                                                 // Newfoundland
        return 'F';
      }
      if (c !== 'USA') return null;
      if (s === 'FL') return 'S';
      if (east(t, M.DIVIDE)) return 'B';
      if (['TX', 'NM', 'AZ', 'CA', 'NV', 'UT'].includes(s)) return 'S';
      if (t.lon > -106) return 'F';
      return t.lat < 42 ? 'S' : null;
    };
    const own63 = t => {
      const c = t.country, s = t.state;
      if (c === 'Haiti') return 'F';
      if (SPAIN.includes(c)) return 'S';
      if (BRIT.includes(c) || c === 'Canada') return 'B';
      if (c !== 'USA') return null;
      if (s === 'FL') return 'B';
      if (!westOfRiver(t)) return s === 'LA' && t.lat < 30.25 ? 'S' : 'B';     // the Isle of Orleans went to Spain
      return t.lon > -106 || t.lat < 42 ? 'S' : null;
    };
    const T = M.TRANSFER;
    const change = (t, a, b) => {
      if (a === b) return Infinity;
      if (b === 'S') return T.fontainebleau;
      if (a === 'S') return T.paris;
      if (t.country === 'Canada') return t.lon > -61.8 && t.lat > 45.4 && t.lat < 47.2 ? T.louisbourg : t.lon > -72.6 && t.lat > 45.6 ? T.quebec : T.montreal;
      if (t.lat > 38.3 && t.lat < 42.3 && t.lon > -82.5 && t.lon < -77) return T.duquesne;
      if (t.lat >= 42.3 && t.lat < 44.6 && t.lon > -80.5 && t.lon < -75.5) return T.niagara;
      return T.paris;
    };
    // each tile that changed hands turns over a little after its date, the farther from where the change began the
    // later, so a conquest flows outward across the land rather than flipping at once
    const keyOf = Object.fromEntries(Object.entries(T).map(([k, v]) => [v, k]));
    for (const t of map.tiles) {
      t.o54 = own54(t); t.o63 = own63(t); t.chg = change(t, t.o54, t.o63);
      if (t.chg < Infinity) { const at = M.TRANSFER_AT[keyOf[t.chg]]; t.chg += 0.035 * map.deg(t, at[0], at[1]); }
    }
    // a tile's height under owner o at date y: the old owner's tile sinks, then the new owner's rises in its place
    const W = 0.6, holdSYW = (t, o, y) => t.chg === Infinity ? (t.o54 === o ? 1 : 0)
      : (t.o54 === o ? 1 - smooth(t.chg, t.chg + W / 2, y) : 0) + (t.o63 === o ? smooth(t.chg + W / 2, t.chg + W, y) : 0);
    const sywL = [['B', 'britain', 'red', "Norteamérica británica", "trece colonias, Nueva Escocia, Bahía de Hudson; todo Canadá después de 1760"],
      ['F', 'france', 'blue', "Nueva Francia y Luisiana", "el San Lorenzo, los Grandes Lagos, el Ohio y el Misisipi"],
      ['S', 'spain', 'dark', "América española", "Nueva España y Florida; Luisiana al oeste del Misisipi después de 1762"]].map(([o, key, pal, title, sub]) => {
      const g = asm(key, root, { title, sub });
      return { o, L: map.layer(g, { where: t => t.o54 === o || t.o63 === o, pal, name: title, lift: 0.5 }) };
    });
    const pg = asm('proc', root, { title: "La Línea de la Proclamación de 1763", sub: "ningún asentamiento al oeste de la divisoria de los Apalaches" });
    const procR = map.growRoute(pg, M.DIVIDE.map(([la, lo]) => [lo, la]), { pal: 'ink', r: 0.07, lift: 0.4, name: "Línea de la Proclamación" });
    procR.set(0);
    const eg = asm('sywpins', root, { title: "Batallas y tratados", sub: "la guerra en Norteamérica, 1754–1763" });
    const sywPins = M.SYW_EVENTS.filter(e => e[2] !== null).map(e => ({ e, p: map.pin(eg, e[2], e[3], { name: e[1], s: 1.4 }) }));
    // the British campaigns: a route drawn as the force moves, a token on its head, the route taken up after
    const cmg = asm('campaigns', root, { title: "Campañas británicas", sub: "Braddock 1755, Forbes 1758, Wolfe 1759, Amherst 1760" });
    const camps = M.CAMPAIGNS.map(c => {
      const r = map.growRoute(cmg, c.pts, { pal: 'red', r: 0.05, lift: 0.56, name: `${c.name}: ruta` });
      const o = c.kind === 'ship' ? ship(cmg, { pal: 'red', s: 1.3, name: c.name, masts: 3 }) : army(cmg, { pal: 'red', s: 1.3, name: c.name });
      o.traverse(m => { if (m.isMesh) m.userData.home = null; });
      grow(o, 0); r.set(0);
      return { c, r, o };
    });
    // 3.12: the United States to the Mississippi, Britain to the north, Spain west and south; settlers crossing over
    const ORIG = ['NH', 'MA', 'ME', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'WV', 'NC', 'SC', 'GA'];
    const yazoo = t => ['AL', 'MS'].includes(t.state) && t.lat < M.YAZOO;
    const usLand = t => t.country === 'USA' && t.state !== 'FL' && !westOfRiver(t) && t.lat >= M.SPAIN_SOUTH + 0.1;
    // how far a tile has become part of a state at date y (0 → 1 over the months after admission)
    const admitted = (t, y) => { const a = M.ADMITTED.find(r => r[0] === t.state); return a ? smooth(a[1], a[1] + 0.4, y) : ORIG.includes(t.state) ? 1 : 0; };
    const WG = M.WEST_EVENTS.find(e => e[0] === M.WEST.greenville);
    const gvAt = t => M.WEST.greenville + 0.05 * map.deg(t, WG[2], WG[3]);   // the cession fills in outward from Greenville
    const sg = asm('us', root, { title: "Estados Unidos", sub: "estados elevados; territorios más bajos; la cesión de Greenville rellenada" });
    const stL = map.layer(sg, { where: t => usLand(t) && (ORIG.includes(t.state) || M.ADMITTED.some(r => r[0] === t.state)), pal: 'red', name: "Estados", lift: 0.5 });
    const trL = map.layer(sg, { where: usLand, pal: 'red', name: "Territorio", lift: 0.5, inset: 0.78, grow: 0.25 });   // held at 0.3: grow below that
    const bw = asm('brit', root, { title: "Canadá británico", sub: "y fuertes británicos en suelo de EE. UU. hasta 1796" });
    const brL = map.layer(bw, { where: t => t.country === 'Canada' || BRIT.includes(t.country), pal: 'blue', name: "Norteamérica británica", lift: 0.5 });
    const forts = [["Detroit", -83.05, 42.33], ["Niágara", -79.06, 43.26], ["Oswego", -76.51, 43.46], ["Michilimackinac", -84.73, 45.85]].map(([n, lo, la]) => map.pin(bw, lo, la, { name: `Fuerte ${n} (británico)`, pal: 'blue', s: 1.2 }));
    const sw = asm('spainw', root, { title: "América española", sub: "Luisiana, Florida, Nueva España y California" });
    const spL = map.layer(sw, { where: t => SPAIN.includes(t.country) || (t.country === 'USA' && (t.state === 'FL' || (westOfRiver(t) && (t.lon > -106 || t.lat < 42)) || (!westOfRiver(t) && t.lat < M.SPAIN_SOUTH + 0.1) || yazoo(t))), pal: 'dark', name: "Territorio español", lift: 0.5 });
    const mg = asm('missions', root, { title: "Las misiones de California", sub: `${M.WEST.missionsBy1800} hacia 1800, desde San Diego (${M.WEST.firstMission}) hacia el norte` });
    const missions = M.MISSIONS.map(([n, y0, lo, la]) => ({ y0, p: map.pin(mg, lo, la, { name: `Misión ${n} (${y0})`, pal: 'dark', s: 0.8 }) }));
    const rg = asm('settlers', root, { title: "Colonos cruzando las montañas", sub: "el Camino de la Wilderness, el río Ohio, el camino a Nashville" });
    const routes = Object.values(M.ROUTES).map(pts => map.growRoute(rg, pts, { pal: 'red', r: 0.05, lift: 0.36, name: "Camino o ruta fluvial" }));
    routes.forEach(r => r.set(0));
    const NS = 8, folk = crowd(rg, routes.length * NS, { pal: 'paper', tone: 'mid', name: "Colonos", o: [X + 5, 0, -2], r: 6 });
    const wp = asm('westpins', root, { title: "Guerra y diplomacia en el Oeste", sub: '1785–1798' });
    const westPins = M.WEST_EVENTS.map(e => ({ e, p: map.pin(wp, e[2], e[3], { name: e[1], s: 1.3 }) }));

    let mode = null, y = M.SYW.from;
    const on = m => mode === m;
    labels.push(
      live(() => on('syw') ? map.P(-97, 47.5, 1.2) : on('west') ? map.P(-112, 47, 1.2) : null, () => `${Math.floor(y)}`, 'board'),
      mark("Línea de la Proclamación", () => on('syw') && y >= T.proclamation ? map.P(-80.2, 36.4, 0.9) : null),
      mark("Nueva España", () => on('syw') || on('west') ? map.P(-104, 27.5, 0.8) : null, 'axis'),
      mark("Compañía de la Bahía de Hudson", () => on('syw') ? map.P(-92, 52, 0.8) : null, 'axis'),
      // names that change with the war: the old one fades out as the new one fades in
      mark("Luisiana (francesa)", () => on('syw') && y < T.fontainebleau ? map.P(-89, 44.2, 0.8) : null, 'axis'),
      mark("a España, 1762", () => on('syw') && y >= T.fontainebleau ? map.P(-89, 44.2, 0.8) : null, 'axis'),
      mark("Nueva Francia", () => on('syw') && y < T.montreal ? map.P(-75.5, 49.5, 0.8) : null, 'axis'),
      mark("Quebec (británico)", () => on('syw') && y >= T.montreal ? map.P(-75.5, 49.5, 0.8) : null, 'axis'),
      ...camps.map(({ c, o }) => mark(c.name, () => on('syw') && o.visible && o.scale.x > 0.5 ? o.position.clone().add(V(0, 1.1, 0)) : null, 'tick')),
      ...sywPins.map(({ e, p }) => mark(e[1], () => on('syw') && y >= e[0] && y < e[0] + 1.2 ? p.top().add(V(0, 0.45, 0)) : null)),
      mark("Kentucky", () => on('west') ? map.P(-85.5, 37.6, 0.9) : null, 'axis'), mark("Tennessee", () => on('west') ? map.P(-86.6, 35.75, 0.9) : null, 'axis'),
      mark("Territorio del Noroeste", () => on('west') ? map.P(-87.5, 41.4, 0.9) : null, 'axis'),
      mark("Luisiana española", () => on('west') ? map.P(-97, 38, 0.8) : null, 'axis'),
      mark('missions', () => on('west') ? map.P(-121.5, 33.3, 0.8) : null),
      mark("fuertes británicos", () => on('west') && y < M.WEST.jay ? map.P(-79.5, 44.6, 0.9) : null),
      ...westPins.map(({ e, p }) => mark(e[1], () => on('west') && y >= e[0] && y < e[0] + 1.6 ? p.top().add(V(0, 0.45, 0)) : null)));
    ups.push((s, look) => {
      if (Math.max(look.syw || 0, look.west || 0) < 0.02) return;   // far away: leave the map as it is
      // each page's layers grow in over the second half of the scroll onto it (and out over the first half away), so
      // the map is bare at the crossing and nothing switches in one frame
      const wS = smooth(0.5, 0.95, look.syw || 0), wW = smooth(0.5, 0.95, look.west || 0);
      mode = wS > 0.3 ? 'syw' : wW > 0.3 ? 'west' : null;
      if (wS > 0) {
        y = M.sywYear(s.c);
        for (const { o, L } of sywL) L.set(t => wS * holdSYW(t, o, y));
        procR.set(wS * smooth(T.proclamation - 0.02, T.proclamation + 0.12, y));
        for (const { e, p } of sywPins) grow(p, wS * smooth(e[0] - 0.04, e[0] + 0.12, y) * (1 + 0.5 * pulse(y, e[0])));
        for (const { c, r, o } of camps) {
          const u = smooth(c.from, c.arrive, y), done = smooth(c.to + 0.15, c.to + 0.75, y);
          r.set(u * wS, Math.min(done, u) * wS);
          grow(o, wS * smooth(c.from - 0.06, c.from, y) * (1 - smooth(c.to + 0.05, c.to + 0.3, y)));
          if (o.visible) { o.position.copy(r.at(u)).add(V(0, -0.04, 0)); o.rotation.y = yawOf(r.curve.getTangentAt(Math.min(u, 0.999))); }
        }
      } else { for (const { L } of sywL) L.all(0); procR.set(0); for (const { p } of sywPins) grow(p, 0); for (const { r, o } of camps) { r.set(0); grow(o, 0); } }
      if (wW > 0) {
        y = M.westYear(s.c);
        const pk = M.WEST.pinckney;
        stL.set(t => wW * admitted(t, y));
        trL.set(t => wW * (1 - admitted(t, y)) * (yazoo(t) ? smooth(pk + 0.3, pk + 0.7, y) : 1) * (inPoly(M.GREENVILLE, t.lon, t.lat) ? 0.3 + 0.45 * smooth(gvAt(t), gvAt(t) + 0.4, y) : 0.3));
        brL.all(wW); forts.forEach(f => grow(f, wW * (1 - smooth(M.WEST.jay, M.WEST.jay + 0.3, y))));
        spL.set(t => wW * (t.country === 'USA' && yazoo(t) && t.lat >= M.SPAIN_SOUTH ? 1 - smooth(pk, pk + 0.3, y) : 1));   // the Yazoo strip: Spain's tile shrinks away, the territory's grows in
        for (const m of missions) grow(m.p, wW * smooth(m.y0 - 0.3, m.y0, y) * (1 + 0.5 * pulse(y, m.y0 - 0.15)));
        for (const { e, p } of westPins) grow(p, wW * smooth(e[0] - 0.04, e[0] + 0.12, y) * (1 + 0.5 * pulse(y, e[0])));
        const w = wW * smooth(M.WEST.from, M.WEST.from + 1, y), u0 = frac(s.c / M.WEST.run * 8);
        routes.forEach(r => r.set(w));
        folk.begin();
        routes.forEach((r, i) => { for (let k = 0; k < NS; k++) { const v = frac(u0 + k / NS + i * 0.13); const p = r.at(v); folk.put(p.x, p.y - 0.3, p.z, 1.6 * w * ends(v, 0.12)); } });
        folk.end();
      } else {
        stL.all(0); trL.all(0); brL.all(0); spL.all(0); forts.forEach(f => grow(f, 0)); missions.forEach(m => grow(m.p, 0)); westPins.forEach(({ p }) => grow(p, 0));
        routes.forEach(r => r.set(0)); folk.begin(); folk.end();
      }
      map.flush();
    });
  }

  // ---------- 3.3 taxation without representation: the acts (red, behind) and the answers (blue, in front) ----------
  // each stands on its own leader off its date: the acts in one row behind, the answers (closer together) in two
  // staggered rows in front; the years are labelled behind the line so the front row's names have the space
  {
    const X = ST.tax, tl = timeline(root, { at: [X, 0, 0], from: 1763, to: 1776, width: 26, step: 1, label: 1, name: "Cronología, 1763–1776" });
    for (let yy = 1763; yy <= 1776; yy++) labels.push({ cls: 'tick', html: `${yy}`, at: () => tl.X(yy).add(V(0.12, 0, -0.45)) });
    const items = M.ACTS.map(a => ({ a, g: asm(a.key, root, { title: a.name, sub: `${Math.floor(a.y)}: ${a.kind === 'act' ? "Leyes del Parlamento" : "respuesta de los colonos"}` }) }));
    const by = k => items.find(i => i.a.key === k);
    // the answers' rows, set by hand so close neighbours (the Tea Party, the Congress, Lexington) each get room for a name
    const ROW = { stampcongress: 0, boycott: 1, massacre: 0, committees: 1, tea: 0, continental: 2, lexington: 1 }, SHORT = { lexington: "Lexington, Concord" };
    const LOFF = { lexington: V(0.5, 2.4, -1.0), coercive: V(0, 3.3, -0.2) };   // names moved off a neighbour's, or off a tall mast
    const nth = it => it.a.kind === 'act' ? M.ACTS.filter(a => a.kind === 'act').indexOf(it.a) : ROW[it.a.key];
    const row = it => it.a.kind === 'act' ? -2.6 : 3.2 + 2.6 * nth(it);
    const lead = box(0.04, 0.025, 1, 0.005); lead.translate(0, 0, 0.5);
    const place = it => {
      const o = new THREE.Group(); o.position.copy(tl.X(it.a.y)); it.z = row(it); o.position.z = it.z; o.position.y = 0.06; it.g.add(o); it.o = o;
      it.lead = part(it.g, lead, { pal: 'dark', tone: 'lo', name: "Líder hasta su fecha" }); it.lead.userData.home = null; it.lead.position.copy(tl.X(it.a.y)).add(V(0, 0.02, 0)); it.lead.rotation.y = it.z < 0 ? Math.PI : 0;
      return o;
    };
    const P = (o, geo, pal, name, pos, rot, ex = [0, 0.4, 0]) => part(o, geo, { pal, tone: 'mid', name, pos, rot, ex });
    const moving = [];   // parts update() moves itself
    // the acts
    { const it = by('sugar'), o = place(it);   // a molasses barrel, staves and hoops
      P(o, cyl(0.34, 0.8, 28, 0.3), 'red', "Barril de melaza", [0, 0.4, 0]);
      for (const h of [0.12, 0.4, 0.68]) P(o, new THREE.TorusGeometry(0.33 + 0.03 * (h === 0.4), 0.025, 8, 32), 'ink', "Aro", [0, h, 0], [Math.PI / 2, 0, 0]);
      P(o, cyl(0.05, 0.1, 12), 'base', "Tapón", [0, 0.4, 0.36], [Math.PI / 2, 0, 0], [0, 0.4, 0.3]); }
    let stampDie;
    { const it = by('stamp'), o = place(it);   // a hand stamp beating on a sheet of taxed paper
      P(o, box(0.9, 0.02, 1.1, 0.005), 'paper', "Papel gravado", [0, 0.01, 0], null, [0, 0, 0]);
      P(o, box(0.34, 0.012, 0.34, 0.004), 'red', "El timbre", [0.15, 0.03, 0.15], null, [0, 0, 0]);
      stampDie = new THREE.Group(); stampDie.position.set(0.15, 0, 0.15); o.add(stampDie);
      [P(stampDie, box(0.42, 0.14, 0.42, 0.02), 'red', "Troquel del timbre", [0, 0.55, 0]), P(stampDie, cyl(0.07, 0.45, 16), 'base', "Manija", [0, 0.85, 0]),
        P(stampDie, new THREE.SphereGeometry(0.13, 16, 10), 'base', "Perilla", [0, 1.12, 0])].forEach(m => { m.userData.home = null; }); }
    { const it = by('declaratory'), o = place(it);   // a rolled act of Parliament with its seal and ribbon
      P(o, cyl(0.16, 1.0, 20), 'paper', "La ley, enrollada", [0, 0.18, 0], [0, 0, Math.PI / 2]);
      P(o, box(0.06, 0.02, 0.5, 0.005), 'red', "Cinta", [0.42, 0.06, 0.12], [0, 0.3, 0]);
      P(o, cyl(0.13, 0.04, 20), 'red', "Sello", [0.52, 0.18, 0], [0, 0, Math.PI / 2]); }
    { const it = by('townshend'), o = place(it);   // five crates: glass, lead, paint, paper, tea; the tea on top
      ["Vidrio", "Plomo", "Pintura", "Papel"].forEach((n, k) => P(o, box(0.3, 0.3, 0.3, 0.02), 'red', `Caja de ${n.toLowerCase()}`, [(k - 1.5) * 0.34, 0.15, 0], null, [(k - 1.5) * 0.15, 0.4, 0]));
      P(o, box(0.3, 0.3, 0.3, 0.02), 'red', "Caja de té", [0, 0.46, 0], null, [0, 0.9, 0]); }
    const rocks = [];
    { const it = by('coercive'), o = place(it);   // Boston's port shut: a ship riding outside a boom
      const sh = ship(o, { pal: 'red', s: 1.1, name: "Barco, mantenido fuera" }); sh.position.set(0, 0, -0.35); rocks.push(sh);
      P(o, cyl(0.04, 1.6, 10), 'ink', "Cadena a través del puerto", [0, 0.12, 0.25], [0, 0, Math.PI / 2]);
      for (const x of [-0.8, 0.8]) P(o, cyl(0.07, 0.4, 12), 'ink', "Poste", [x, 0.2, 0.25]); }
    // the answers
    { const it = by('stampcongress'), o = place(it);
      house(o, { pal: 'paper', roof: 'blue', w: 0.8, d: 0.55, h: 0.42, name: "Ayuntamiento, Nueva York" });
      P(o, cyl(0.05, 0.3, 10), 'paper', "Cúpula", [0, 0.85, 0], null, [0, 0.6, 0]); }
    { const it = by('boycott'), o = place(it);   // bolts of homespun cloth, and the wheel that spun it
      [[0, 0.13, 0], [0.3, 0.13, 0.05], [0.15, 0.37, 0.02]].forEach((p, k) => P(o, cyl(0.13, 0.55, 18), 'blue', "Rollo de tela casera", p, [Math.PI / 2, 0, 0], [0, 0.3 + 0.2 * k, 0]));
      const wh = P(o, new THREE.TorusGeometry(0.3, 0.025, 8, 36), 'dark', "Rueca", [-0.55, 0.42, 0], null, [-0.3, 0.3, 0]); wh.userData.home = null; moving.push(wh);
      P(o, box(0.06, 0.4, 0.06, 0.01), 'dark', "Poste de la rueda", [-0.55, 0.2, 0], null, [-0.3, 0.3, 0]); }
    { const it = by('massacre'), o = place(it);   // five killed; the soldiers' line behind them
      for (let k = 0; k < M.TAX.killed; k++) { const pw = pawn(o, { pal: 'blue', s: 1.1, name: "Uno de los cinco muertos" }); pw.position.set((k - 2) * 0.24, 0.1, 0.25 + (k % 2) * 0.18); pw.rotation.z = Math.PI / 2; }
      for (let k = 0; k < M.TAX.soldiers; k++) pawn(o, { pal: 'red', s: 0.9, name: "Un soldado del Regimiento 29" }).position.set((k - 3.5) * 0.17, 0, -0.4); }
    { const it = by('committees'), o = place(it);   // letters
      for (let k = 0; k < 4; k++) P(o, box(0.5, 0.025, 0.34, 0.01), 'blue', "Carta", [0.05 * k, 0.03 + 0.03 * k, -0.04 * k], [0, 0.2 * k, 0], [0, 0.2 + 0.15 * k, 0]); }
    let teaChests;
    { const it = by('tea'), o = place(it);   // a ship, tea chests going over the side
      const sh = ship(o, { pal: 'paper', s: 1.2, name: "El Dartmouth" }); sh.position.set(-0.2, 0, -0.2); rocks.push(sh);
      teaChests = Array.from({ length: 6 }, (_, k) => { const m = part(o, box(0.18, 0.16, 0.18, 0.02), { pal: 'blue', tone: 'mid', name: "Cofre de té" }); m.userData.home = null; return { m, k }; });
      P(o, box(1.4, 0.02, 1.1, 0.01), 'base', "Puerto de Boston", [0.1, 0.0, 0.1], null, [0, 0, 0]); }
    { const it = by('continental'), o = place(it);   // a table, twelve delegations
      P(o, box(1.0, 0.08, 0.5, 0.02), 'base', "Mesa", [0, 0.3, 0]);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) P(o, box(0.05, 0.3, 0.05, 0.01), 'base', "Pata de mesa", [sx * 0.42, 0.15, sz * 0.18]);
      for (let k = 0; k < 12; k++) { const pw = pawn(o, { pal: 'blue', s: 0.8, name: "Delegado" }); const a = TAU * k / 12; pw.position.set(0.7 * Math.cos(a), 0, 0.45 * Math.sin(a)); } }
    { const it = by('lexington'), o = place(it);
      const a1 = army(o, { pal: 'blue', s: 1.1, name: "Minutemen" }); a1.position.set(-0.4, 0, 0.15);
      const a2 = army(o, { pal: 'red', s: 1.1, name: "Soldados británicos regulares" }); a2.position.set(0.45, 0, -0.15); a2.rotation.y = Math.PI; }
    const cg = asm('taxline', root, { title: "Los años, 1763–1776", sub: "el cursor va del fin de la Guerra de los Siete Años al inicio de la guerra" });
    const cur = part(cg, new THREE.ConeGeometry(0.16, 0.36, 20), { pal: 'ink', tone: 'hi', name: "Ahora", rot: [Math.PI, 0, 0] }); cur.userData.home = null;
    let yT = M.TAX.from;
    labels.push(mark("Parlamento", () => tl.X(1763.3).add(V(-1.0, 0.2, -2.6)), 'axis'), mark("las colonias", () => tl.X(1763.3).add(V(-1.0, 0.2, 4.4)), 'axis'),
      // acts: above, at two heights in turn; answers: the near row above (toward the line), the far row below
      ...items.map(it => { const k = nth(it), off = LOFF[it.a.key] || (it.a.kind === 'act' ? V(0, 2.7 + 0.8 * (k % 2), -0.2) : k ? V(0, 0, 1.3) : V(0, 2.4, -1.0));
        return mark(SHORT[it.a.key] || it.a.name, () => yT >= it.a.y + 0.05 ? it.o.getWorldPosition(V()).add(off) : null); }));
    ups.push(s => {
      const c = s.c, u = frac(c / M.TAX.run), fade = 1 - smooth(0.93, 0.99, u);
      yT = M.taxYear(c);
      for (const it of items) {
        const k = smooth(it.a.y - 0.02, it.a.y + 0.35, yT) * fade;
        grow(it.o, 1.9 * k * (1 + 0.15 * pulse(yT, it.a.y, 0.6)));   // arrives with a small bounce, then settles
        it.lead.visible = k > 1e-3; it.lead.scale.set(1, 1, Math.max(Math.abs(it.z) * smooth(0, 0.6, k), 1e-3));
      }
      cur.position.copy(tl.X(yT)).add(V(0, 0.45, 0)); cur.scale.setScalar(Math.max(fade, 1e-3));
      // secondary motion, each a whole number of times a run: the die beats, the ships ride, the wheel turns, the tea goes over
      stampDie.position.y = -0.44 * Math.sin(Math.PI * smooth(0.4, 0.6, frac(5 * u)));
      for (const [i, sh] of rocks.entries()) { sh.rotation.x = 0.06 * Math.sin(TAU * 6 * u + i); sh.position.y = 0.03 * Math.sin(TAU * 6 * u + i + 1); }
      for (const w of moving) w.rotation.z = -TAU * 10 * u;
      const tu = frac(u * 6);
      for (const { m, k } of teaChests) { const v = frac(tu + k / 6); m.position.set(0.35 + 0.35 * v, 0.45 - 0.55 * v * v, 0.1 + 0.1 * Math.sin(k)); m.rotation.set(2 * v, k, 3 * v); m.scale.setScalar(Math.max(ends(v, 0.15), 1e-3)); }
    });
  }

  // ---------- 3.4 the press: Common Sense printed sheet by sheet; the books behind it; the Declaration hung to dry ----------
  {
    const X = ST.press;
    const pg = asm('press', root, { title: "Una prensa común", sub: "una prensa de mano de madera, como las usaban los impresores de Filadelfia" });
    const W = (geo, name, pos, rot, ex = [0, 0, 0], pal = 'base') => part(pg, geo, { pal, tone: 'mid', name, pos, rot, ex });
    for (const sx of [-1, 1]) W(box(0.28, 3.4, 0.36, 0.03), "Montante (vertical)", [X + sx * 0.85, 1.7, 0], null, [sx * 0.6, 0, 0]);
    W(box(2.1, 0.38, 0.5, 0.03), "Cabeza", [X, 3.05, 0], null, [0, 0.6, 0]);
    W(box(2.0, 0.22, 0.5, 0.03), "Invierno", [X, 1.05, 0], null, [0, -0.3, 0]);
    for (const sz of [-1, 1]) W(box(2.3, 0.14, 0.32, 0.02), "Pie", [X, 0.07, sz * 0.9], null, [0, -0.2, sz * 0.4]);
    for (const sx of [-1, 1]) W(box(0.1, 0.1, 4.2, 0.02), "Larguero", [X + sx * 0.45, 1.2, 0.9], null, [sx * 0.3, 0, 0]);
    const screw = W(cyl(0.09, 0.9, 16), "Tornillo", [X, 2.5, 0], null, [0, 0.5, 0], 'dark'); screw.userData.home = null;
    for (let i = 0; i < 6; i++) { const th = W(new THREE.TorusGeometry(0.1, 0.018, 6, 20), "Rosca del tornillo", [X, 2.2 + 0.11 * i, 0], [Math.PI / 2, 0, 0], [0, 0.5, 0], 'dark'); th.userData.home = null; }
    const platen = W(box(1.0, 0.12, 0.8, 0.02), "Platina", [X, 1.95, 0], null, [0, 0.3, 0], 'dark'); platen.userData.home = null;
    const bar = new THREE.Group(); bar.position.set(X, 2.35, 0); pg.add(bar);
    part(bar, cyl(0.04, 1.4, 10), { pal: 'dark', tone: 'mid', name: "Barra (palanca)", pos: [0.7, 0, 0], rot: [0, 0, Math.PI / 2] });
    part(bar, cyl(0.06, 0.3, 12), { pal: 'base', tone: 'mid', name: "Mango de la barra", pos: [1.5, 0, 0], rot: [0, 0, Math.PI / 2] });
    const bed = new THREE.Group(); pg.add(bed);
    part(bed, box(1.2, 0.1, 1.5, 0.02), { pal: 'base', tone: 'mid', name: "Cama (carro)", pos: [0, 0, 0] });
    part(bed, box(0.8, 0.08, 1.0, 0.02), { pal: 'ink', tone: 'mid', name: "Forma: el tipo, entintado", pos: [0, 0.09, 0] });
    // the tympan, hinged at the bed's outer end: it holds the sheet and folds down over the type before each pull
    const tym = new THREE.Group(); tym.position.set(0, 0.16, 0.74); bed.add(tym);
    part(tym, box(0.95, 0.03, 1.2, 0.01), { pal: 'paper', tone: 'mid', name: "Timpano (sostiene la hoja)", pos: [0, 0, -0.62] });
    for (const sx of [-1, 1]) part(tym, box(0.05, 0.05, 1.2, 0.01), { pal: 'base', tone: 'mid', name: "Marco del timpano", pos: [sx * 0.47, 0.01, -0.62] });
    bed.traverse(m => { if (m.isMesh) m.userData.home = null; });
    // the rounce: the crank that runs the bed in and out, turning as it travels
    const rounce = new THREE.Group(); rounce.position.set(X + 0.62, 1.2, 1.25); pg.add(rounce);
    part(rounce, cyl(0.28, 0.06, 24), { pal: 'base', tone: 'mid', name: "Rounce (manivela)", rot: [0, 0, Math.PI / 2] });
    part(rounce, cyl(0.03, 0.5, 8), { pal: 'dark', tone: 'mid', name: "Mango del rounce", pos: [0.05, 0.22, 0], rot: [0, 0, Math.PI / 2] });
    rounce.traverse(m => { if (m.isMesh) m.userData.home = null; });
    // the ink balls: two leather dabbers on handles that ink the type while the bed is out
    const ink = new THREE.Group(); pg.add(ink);
    for (const sz of [-1, 1]) {
      part(ink, new THREE.SphereGeometry(0.2, 18, 10, 0, TAU, 0, Math.PI / 2), { pal: 'ink', tone: 'mid', name: "Tampón de tinta", pos: [0, 0.2, sz * 0.28], rot: [Math.PI, 0, 0] });
      part(ink, cyl(0.035, 0.45, 8), { pal: 'base', tone: 'mid', name: "Mango del tampón de tinta", pos: [0, 0.42, sz * 0.28] });
    }
    ink.traverse(m => { if (m.isMesh) m.userData.home = null; });
    part(pg, box(0.9, 1.4, 0.9, 0.02), { pal: 'base', tone: 'mid', name: "Bloque de tinta (donde descansan los tampones)", pos: [X - 2.0, 0.7, 1.7], ex: [-0.4, 0, 0] });
    const cs = asm('pamphlets', root, { title: "Common Sense", sub: `Thomas Paine, ${M.PRESS.cs.date}: ${M.PRESS.cs.pages} páginas` });
    const SH = 0.015, PILE = 0.05;   // a sheet's thickness in the press; a pile's step (so the pile reads)
    const sheet = part(cs, box(0.82, SH, 1.05, 0.004), { pal: 'red', tone: 'mid', name: "Hoja impresa" }); sheet.userData.home = null;
    part(cs, box(1.1, 0.5, 1.3, 0.02), { pal: 'base', tone: 'mid', name: "Mesa", pos: [X + 2.3, 0.25, 0.9] });
    const stack = Array.from({ length: M.PRESS.pulls }, (_, k) => { const m = part(cs, box(0.82, PILE, 1.05, 0.01), { pal: 'red', tone: 'mid', name: "Hojas impresas" }); m.userData.home = null; m.position.set(X + 2.3, 0.53 + k * 0.055, 0.9); return m; });
    const bk = asm('books', root, { title: "Las ideas detrás", sub: "derechos naturales, poderes separados, una república" });
    M.PRESS.books.forEach(([a, t, yy], k) => {
      if (a === 'Paine') return;
      part(bk, box(0.75, 0.16, 1.0, 0.02), { pal: 'paper', tone: 'mid', name: `${a}, ${t} (${yy})`, pos: [X + 2.5, 0.08 + 0.17 * k, -1.2 - 0.05 * k], rot: [0, 0.15 * k, 0], ex: [0, 0.3 + 0.3 * k, 0] });
    });
    const dc = asm('broadside', root, { title: "La Declaración de Independencia", sub: `El cartel de John Dunlap, ${M.PRESS.dunlap.date}` });
    part(dc, cyl(0.025, 2.4, 8), { pal: 'dark', tone: 'mid', name: "Cuerda de secado", pos: [X + 0.3, 3.75, -1.0], rot: [0, 0, Math.PI / 2] });
    // sheets hung on the line to dry, each swinging a little from its pegs
    const hang = (g, w, h, x, pal, name, ex) => { const o = new THREE.Group(); o.position.set(x, 3.73, -1.0); g.add(o);
      const m = part(o, box(w, h, 0.02, 0.005), { pal, tone: 'mid', name, pos: [0, -h / 2, 0], ex }); m.userData.home = null; return o; };
    const swing = [hang(dc, 0.95, 1.35, X + 0.9, 'blue', "El cartel", [0, 0, 0.6]), hang(cs, 0.6, 0.82, X - 0.65, 'red', "Hoja de Sentido común, secándose"), hang(cs, 0.6, 0.82, X - 0.0, 'red', "Hoja de Sentido común, secándose")];
    labels.push(mark("la prensa", () => V(X - 1.5, 2.6, 0.3)), mark("Common Sense", () => V(X + 2.3, 1.1, 1.3)),
      mark("Locke · Montesquieu", () => V(X + 3.3, 0.55, -1.0)), mark("la Declaración", () => V(X + 2.2, 3.4, -1.0)));
    ups.push(s => {
      const u = M.pressU(s.c), n = M.pulls(s.c) % M.PRESS.pulls, loopEnd = frac(s.c / M.PRESS.run);
      // one pull: lay the sheet, fold the tympan down, run the bed in, pull, run it out, open the tympan, take the sheet
      const lay = smooth(0, 0.06, u), fold = smooth(0.05, 0.13, u) * (1 - smooth(0.68, 0.76, u));
      const inn = smooth(0.12, 0.28, u) * (1 - smooth(0.5, 0.68, u)), press = Math.sin(Math.PI * smooth(0.3, 0.5, u));
      const bz = 1.7 - 1.7 * inn;
      bed.position.set(X, 1.32, bz); tym.rotation.x = 1.9 * (1 - fold);
      rounce.rotation.x = -2.6 * inn;
      platen.position.y = 1.95 - 0.42 * press; bar.rotation.y = -1.0 * press; screw.rotation.y = -1.0 * press;
      // the ink balls come in from the left and dab the type while the bed is out and the tympan open
      const go = smooth(0.74, 0.82, u), back = smooth(0.92, 0.99, u), dab = Math.abs(Math.sin(TAU * 1.5 * smooth(0.82, 0.92, u)));
      ink.position.set(X - 2.0 + 2.0 * (go - back), 1.42 + 0.4 * (Math.sin(Math.PI * go) + Math.sin(Math.PI * back)) + 0.22 * dab, 1.7);
      // the sheet comes down onto the tympan, rides the bed, then is lifted to the pile, where it settles as one more sheet
      const lift = smooth(0.76, 0.97, u), top = 0.53 + n * 0.055;
      if (u < 0.76) sheet.position.set(X, 1.5 + 0.5 * (1 - lay), bz);
      else sheet.position.set(X + 2.3 * lift, 1.5 + 0.6 * Math.sin(Math.PI * lift) + (top - 1.5) * lift, bz + (0.9 - bz) * lift);
      sheet.scale.set(Math.max(lay, 1e-3), 1 + (PILE / SH - 1) * lift, Math.max(lay, 1e-3));
      // the pile: one sheet more each pull; the five of the last loop are carried off as the next begins
      const off = n === 0 ? 1 - smooth(0, 0.09, loopEnd) : 0;
      stack.forEach((m, k) => { const sc = k < n ? 1 : off; m.visible = sc > 1e-3; m.scale.setScalar(Math.max(sc, 1e-3)); m.position.x = X + 2.3 + (k < n ? 0 : 0.8 * (1 - off)); });
      swing.forEach((o, i) => { o.rotation.x = 0.06 * Math.sin(TAU * 2 * loopEnd + 1.7 * i); });
    });
  }

  // ---------- the Atlantic seaboard: 3.5 the war, 3.6 abolition in the North, 3.8 ratification ----------
  {
    const X = ST.east;
    const lg = asm('east', root, { title: "La costa atlántica", sub: "De Quebec a Florida, de la costa al Misisipi" });
    const map = hexMap(lg, 'east', { at: [X, 0, 0], width: 22, graticule: 5 });
    const COL = ['NH', 'MA', 'ME', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'WV', 'NC', 'SC', 'GA', 'VT'];
    // war layers
    const pa = asm('patriots', root, { title: "Territorio en manos patriotas", sub: "los trece estados, menos lo que ocupan los británicos" });
    const paL = map.layer(pa, { where: t => COL.includes(t.state), pal: 'red', name: "En manos patriotas", lift: 0.5 });
    const bo = asm('occupied', root, { title: "Territorio en manos británicas", sub: "Canadá, Florida y las ciudades y regiones ocupadas" });
    const boL = map.layer(bo, { where: t => COL.includes(t.state) || t.country === 'Canada' || t.state === 'FL', pal: 'blue', name: "En manos británicas", lift: 0.5 });
    const ar = asm('armies', root, { title: "El Ejército Continental", sub: "El ejército principal de Washington; Greene en el Sur" });
    const rc = asm('redcoats', root, { title: "Ejércitos británicos", sub: "Howe y Clinton, Burgoyne, Cornwallis" });
    const fr = asm('french', root, { title: "Los franceses", sub: "El ejército de Rochambeau y la flota de De Grasse, 1780–81" });
    // a token per army or fleet, and a trail of beads behind it (where it was over the last months)
    // (beads in ink: a side's colour would vanish on its own ground)
    const trails = { red: beads(ar, 160, { pal: 'ink', name: "Línea de marcha del Ejército Continental", r: 0.08 }), blue: beads(rc, 200, { pal: 'ink', name: "Línea de marcha británica", r: 0.08 }),
      dark: beads(fr, 80, { pal: 'ink', name: "Línea de marcha francesa", r: 0.08 }) };
    const tok = (g, key, pal, name, kind = 'army') => {
      const o = kind === 'army' ? army(g, { pal, s: 2.4, name }) : ship(g, { pal, sail: 'paper', s: 2.0, name, masts: 3 });
      o.traverse(m => { if (m.isMesh) m.userData.home = null; });
      const lift = kind === 'army' ? 0.52 : -0.28;   // armies stand on the raised land; ships sit at the sea
      const keys = M.MOVES[key], pts = keys.map(k => map.P(k[1], k[2], lift));
      // each leg's heading; a leg spent standing still keeps the last heading it had on the move
      const hd = []; let last = V(1, 0, 0);
      for (let i = 1; i < pts.length; i++) { const d = pts[i].clone().sub(pts[i - 1]); if (d.length() > 1e-3) last = d.normalize(); hd.push(last.clone()); }
      hd.unshift(hd.find(h => h) || last);
      return { o, keys, name, pal, hd, lift, side: pal === 'red' ? 1 : -1 };
    };
    const P2 = (k, yy) => { const p = M.along(k.keys, Math.min(Math.max(yy, k.keys[0][0]), k.keys[k.keys.length - 1][0])); return map.P(p[0], p[1], k.lift); };
    const legAt = (k, yy) => { let i = 1; while (i < k.keys.length - 1 && yy > k.keys[i][0]) i++; return i; };
    const toks = [tok(ar, 'washington', 'red', "Washington"), tok(ar, 'greene', 'red', "Greene"), tok(rc, 'howe', 'blue', "Howe, luego Clinton"), tok(rc, 'burgoyne', 'blue', "Burgoyne"),
      tok(rc, 'cornwallis', 'blue', "Cornwallis"), tok(fr, 'rochambeau', 'dark', "Rochambeau"), tok(fr, 'degrasse', 'dark', "De Grasse", 'ship'), tok(rc, 'graves', 'blue', "Graves", 'ship')];
    const bt = asm('battles', root, { title: "Batallas", sub: "1775–1781, cada una se ilumina al librarse" });
    const battles = M.BATTLES.map(b => ({ b, p: map.pin(bt, b[2], b[3], { name: b[1], s: 2.2, pal: 'ink' }) }));
    // abolition layers
    const fg = asm('free', root, { title: "Esclavitud abolida, o encaminada a la abolición", sub: "estado por estado, 1777–1804" });
    const ab = new Map(M.ABOLITION.map(r => [r[0], r]));
    const abOf = t => ab.get(t.state === 'ME' ? 'MA' : t.state);
    const frL = map.layer(fg, { where: t => !!abOf(t), pal: 'red', name: "Estado libre (o en vías de serlo)", lift: 0.5 });
    const nw = asm('nwo', root, { title: "El Territorio del Noroeste", sub: `esclavitud prohibida por la Ordenanza del Noroeste, ${M.NWO.date}` });
    const nwL = map.layer(nw, { where: t => ['OH', 'IN', 'IL', 'MI', 'WI'].includes(t.state), pal: 'red', name: "Territorio del Noroeste", lift: 0.5, inset: 0.78 });
    const sl = asm('slave', root, { title: "Donde la esclavitud permaneció", sub: "los estados del Sur, de Delaware a Georgia, y las tierras al oeste de ellos" });
    const slL = map.layer(sl, { where: t => M.SLAVE_STATES.includes(t.state), pal: 'dark', name: "Estado esclavista", lift: 0.5 });
    // ratification layers (Maine with Massachusetts, Kentucky and West Virginia with Virginia, Tennessee with North Carolina)
    const parent = { ME: 'MA', WV: 'VA', KY: 'VA', TN: 'NC' }, rOf = t => M.RATIFY.find(r => r[0] === (parent[t.state] || t.state));
    const yg = asm('yes', root, { title: "Ratificada", sub: "cada estado se eleva en su día, más alto cuanto mayor el margen" });
    const yL = map.layer(yg, { where: t => !!rOf(t), pal: 'red', name: "Ratificada", lift: 0.6 });
    const ng = asm('no', root, { title: "Todavía no: los reticentes", sub: "Carolina del Norte y Rhode Island, hasta 1789 y 1790" });
    const nL = map.layer(ng, { where: t => ['NC', 'TN', 'RI'].includes(t.state), pal: 'blue', name: "Se negaron, por ahora", lift: 0.6 });
    const ratAt = { DE: [-75.2, 38.8], PA: [-77.7, 40.9], NJ: [-74.2, 39.7], GA: [-83.4, 32.4], CT: [-72.9, 40.85], MA: [-71.9, 42.45], MD: [-76.9, 38.4], SC: [-80.6, 33.7],
      NH: [-71.6, 44.3], VA: [-78.8, 37.4], NY: [-75.4, 42.8], NC: [-79.2, 35.5], RI: [-70.4, 41.15] };
    const abAt = { VT: [-73.0, 44.6], PA: [-77.7, 40.9], MA: [-69.9, 42.35], NH: [-71.5, 43.9], CT: [-72.9, 40.85], RI: [-70.4, 41.15], NY: [-75.4, 42.8], NJ: [-74.2, 39.7] };

    let mode = null, y = M.WAR.from;
    for (const k of toks) k.o.visible = false;
    const on = m => mode === m;
    labels.push(
      // a side's names stand to its side (Patriots inland, the British seaward), so two armies on one city don't overprint
      ...toks.map(k => mark(k.name, () => on('war') && k.o.visible && k.o.scale.x > 0.5 ? k.o.position.clone().add(V(-1.7 * k.side, 1.5, 0.45 * k.side)) : null)),
      ...battles.map(({ b, p }) => mark(b[1], () => on('war') && y >= b[0] && y < b[0] + 0.5 ? p.top().add(V(0, 0.5, 0)) : null, 'tick')),
      live(() => on('war') ? map.P(-86, 46.4, 1.0) : null, () => `${Math.floor(y)}`, 'board'),
      mark("Canadá británico", () => on('war') ? map.P(-73.5, 46.9, 0.9) : null, 'axis'),
      ...M.ABOLITION.map(([s, d]) => mark(`${s} ${Math.floor(d)}`, () => on('abol') && y >= d ? map.P(...abAt[s], 1.0) : null, 'tick')),
      mark("Ordenanza del Noroeste", () => on('abol') && y >= M.ABOL.nwo ? map.P(-85.6, 40.6, 0.9) : null, 'axis'),
      mark("la esclavitud continúa", () => on('abol') ? map.P(-81.5, 34.6, 0.9) : null, 'axis'),
      ...M.RATIFY.map(([s, d, a, b]) => mark(`${s} ${a}–${b}`, () => on('ratify') && y >= d ? map.P(...ratAt[s], 1.6) : null, 'tick')),
      live(() => on('abol') ? map.P(-79.6, 46.2, 1.0) : on('ratify') ? map.P(-86, 46.4, 1.0) : null, () => on('abol') ? `${Math.floor(y)}` : `${M.ratifiedBy(y)} de 13`, 'board'));
    // how far a tile is held by the British at date y: each occupation spreads out from its city over a few weeks and
    // is given up from the edge in (smooth, so the front flows across the tiles instead of flipping)
    const occ = (t, y) => { let a = 0;
      for (const [, lo, la, r, f, to] of M.OCCUPIED) { const d = map.deg(t, lo, la) / r; if (d >= 1) continue;
        a = Math.max(a, smooth(f + 0.1 * d, f + 0.1 * d + 0.3, y) * (1 - smooth(to + 0.1 * (1 - d), to + 0.1 * (1 - d) + 0.3, y))); }
      return a; };
    // a state taking its new status: the tiles turn in a wave out from the state's label point, over a few months
    const wave = (t, d, at, w = 0.25, k = 0.03) => { const e = d + k * map.deg(t, at[0], at[1]); return smooth(e, e + w, y); };
    ups.push((s, look) => {
      if (Math.max(look.war || 0, look.abol || 0, look.ratify || 0) < 0.02) return;
      // 3.5 and 3.6 are neighbours on this map: each page's layers grow in over the second half of the scroll onto it,
      // so the map is bare at the crossing rather than one set of layers switching for the other
      const wt = { war: smooth(0.5, 0.95, look.war || 0), abol: smooth(0.5, 0.95, look.abol || 0), ratify: smooth(0.5, 0.95, look.ratify || 0) };
      mode = ['war', 'abol', 'ratify'].find(m => wt[m] > 0.3) || null;
      if (wt.war > 0) {
        const w = wt.war;
        y = M.warYear(s.c);
        // the old holder's tile shrinks away, the new one's grows in (the dip carries the change across the land as a wave)
        const oc = new Float32Array(map.tiles.length);
        for (const t of paL.tiles) oc[t.i] = occ(t, y);
        paL.set(t => w * Math.max(0, 1 - 2 * oc[t.i]));
        boL.set(t => w * (!COL.includes(t.state) ? 1 : Math.max(0, 2 * oc[t.i] - 1)));
        for (const tr of Object.values(trails)) tr.begin();
        for (const k of toks) {
          const k0 = k.keys[0][0], k1 = k.keys[k.keys.length - 1][0];
          // a force fades in where it starts and out where it ends (Burgoyne at Saratoga), rather than blinking
          grow(k.o, w * smooth(k0 - 0.12, k0, y) * (k1 >= M.WAR.to - 1e-6 ? 1 : 1 - smooth(k1, k1 + 0.15, y)));
          if (!k.o.visible) continue;
          const p = P2(k, y);
          k.o.position.copy(p);
          // facing: the way it is moving, blended into its leg's heading as it slows, so it turns rather than snaps
          const v = P2(k, y + 0.03).sub(P2(k, y - 0.03)), i = legAt(k, y), lv = v.length(), a = smooth(0, 0.25, lv);
          const h = k.hd[i].clone().multiplyScalar(1 - a); if (lv > 1e-6) h.addScaledVector(v, a / lv);
          if (h.lengthSq() > 1e-8) k.o.rotation.y = yawOf(h);
          // the trail: beads at fortnightly steps back over the last months, shrinking with age
          for (let j = 1; j <= 14; j++) { const yy = y - 0.04 * j; if (yy < k0) break; const q = P2(k, yy); if (q.distanceToSquared(p) < 0.04) continue; trails[k.pal].put(q.add(V(0, 0.04, 0)), k.o.scale.x * (1 - j / 15)); }
        }
        for (const tr of Object.values(trails)) tr.end();
        for (const { b, p } of battles) grow(p, w * smooth(b[0] - 0.04, b[0] + 0.1, y) * (1 + 0.6 * pulse(y, b[0], 0.4)));
      } else { paL.all(0); boL.all(0); for (const k of toks) grow(k.o, 0); for (const tr of Object.values(trails)) { tr.begin(); tr.end(); } for (const { p } of battles) grow(p, 0); }
      if (wt.abol > 0) {
        const w = wt.abol;
        y = M.abolYear(s.c);
        frL.set(t => { const r = abOf(t); return w * wave(t, r[1], abAt[r[0]], 0.8); });
        nwL.set(t => w * 0.6 * wave(t, M.ABOL.nwo, [-81.5, 40.5], 0.8)); slL.all(0.6 * w);
      } else { frL.all(0); nwL.all(0); slL.all(0); }
      if (wt.ratify > 0) {
        const w = wt.ratify;
        y = M.ratYear(s.c);
        // a state rises on its convention's day, in a wave from its label, to a height set by its margin; a holdout's
        // refusal sinks back as it ratifies
        yL.set(t => { const r = rOf(t); return w * wave(t, r[1], ratAt[r[0]], 0.2, 0.012) * (0.4 + 1.6 * r[2] / (r[2] + r[3])); });
        nL.set(t => { const st = parent[t.state] || t.state, d = M.REFUSED[st], r = rOf(t); return w * 0.7 * wave(t, d, ratAt[st], 0.2, 0.012) * (1 - smooth(r[1] - 0.15, r[1], y)); });
      } else { yL.all(0); nL.all(0); }
      map.flush();
    });
  }

  // ---------- 3.7 the Articles: thirteen equal states, a weak Congress; the township grid; Shays' Rebellion ----------
  {
    const X = ST.art, C0 = V(X - 2.2, 0, 0.6);
    const sg = asm('states13', root, { title: "Trece estados, un voto cada uno", sub: "las medidas importantes necesitan nueve; una enmienda, los trece" });
    const blocks = M.STATES13.map((st, k) => {
      const a = Math.PI * (0.08 + 0.84 * k / 12), p = V(C0.x - 4.0 * Math.cos(a), 0, C0.z - 2.9 * Math.sin(a));
      const g = new THREE.Group(); g.position.copy(p); sg.add(g);
      part(g, box(0.8, 0.8, 0.8, 0.05), { pal: 'paper', tone: 'mid', name: `${st}: un voto`, pos: [0, 0.4, 0], ex: [0, 0.5, 0] });
      const cap = part(g, box(0.82, 0.12, 0.82, 0.03), { pal: 'red', tone: 'mid', name: `${st}: sí` }); cap.userData.home = null;
      return { st, g, cap, p };
    });
    const cgr = asm('congress', root, { title: "El Congreso de la Confederación", sub: "una cámara; sin ejecutivo, sin tribunales nacionales, sin poder para cobrar impuestos" });
    part(cgr, box(1.6, 0.3, 0.8, 0.04), { pal: 'base', tone: 'mid', name: "Congreso", pos: [C0.x, 0.15, C0.z] });
    const measure = part(cgr, box(0.5, 0.25, 0.3, 0.03), { pal: 'paper', tone: 'mid', name: "La medida", pos: [C0.x, 0.43, C0.z], ex: [0, 0.4, 0] }); measure.userData.home = null;
    // the township: 6 × 6 sections of a square mile, surveyed row by row; section 16 kept for schools
    const TX = X + 5.4, TZ = 0.4, sz = 0.6;
    const tg = asm('township', root, { title: "Un municipio (township), Ordenanza de Tierras de 1785", sub: `${M.LAND.township} millas cuadradas: ${M.LAND.sections} secciones de ${M.LAND.acres} acres` });
    const secNo = (r, c) => r % 2 === 0 ? r * 6 + 6 - c : r * 6 + 1 + c;   // numbered back and forth from the northeast corner
    const secs = [];
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
      const n = secNo(r, c), m = part(tg, box(sz - 0.04, 0.12, sz - 0.04, 0.02), { pal: n === M.LAND.school ? 'red' : 'paper', tone: 'mid', name: n === M.LAND.school ? "Sección 16: para las escuelas" : `Sección ${n}` });
      m.userData.home = null; m.position.set(TX + (c - 2.5) * sz, 0.06, TZ + (r - 2.5) * sz); secs.push({ m, r, c, n });
    }
    part(tg, box(6 * sz + 0.2, 0.04, 6 * sz + 0.2, 0.01), { pal: 'board', tone: 'faint', name: "La tierra", pos: [TX, 0.0, TZ] });
    // the survey party: two chainmen walking the rows back and forth, as the sections are numbered, a chain between them
    const chainmen = [0, 1].map(() => { const pw = pawn(tg, { pal: 'dark', s: 1.0, name: "Cadenero (agrimensor)" }); pw.traverse(m => { if (m.isMesh) m.userData.home = null; }); return pw; });
    const chain = rod(tg, { r: 0.012, pal: 'ink', name: "Cadena de Gunter" });
    const walk = q => { const r = Math.min(Math.floor(q), 5), f = q - r, e = r % 2 === 0 ? 1 - f : f;   // even rows run east to west
      return V(TX + (e * 6 - 3) * sz, 0.12, TZ + (r - 2.5 + smooth(0.92, 1, f) * (r < 5 ? 1 : 0)) * sz); };
    // Shays' Rebellion: a crowd of farmers marching on the courthouse (off to the left, clear of the states)
    const SX = X - 8.6, SZ = -0.6;
    const sh = asm('shays', root, { title: "La Rebelión de Shays, 1786–87", sub: "agricultores endeudados de Massachusetts cierran los tribunales" });
    const ct = house(sh, { pal: 'paper', roof: 'base', w: 1.1, d: 0.8, h: 0.6, name: "Juzgado" }); ct.position.set(SX, 0, SZ);
    const farmers = crowd(sh, 14, { pal: 'blue', tone: 'mid', name: "Agricultores (los hombres de Shays)", o: [SX, 0, SZ + 1.4], r: 3 });
    let v = M.artVote(0);
    labels.push(...blocks.map(b => mark(b.st, () => b.g.position.clone().add(V(0, 1.25 + b.g.position.y * 0, 0)), 'tick')),
      live(() => V(C0.x - 2.8, 3.5, C0.z - 3.6), () => `${v.half ? "una enmienda (el impuesto de importación de 1781)" : "una medida importante"}: ${v.yes} sí, ${v.need} necesarios${v.done ? (v.passed ? " · se aprueba" : " · fracasa") : ''}`, 'board'),
      mark("Rhode Island: no", () => v.half && v.done ? blocks[2].g.position.clone().add(V(0, 1.7, 0)) : null),
      mark("rojo: sección 16, para las escuelas", () => V(TX, 0.2, TZ + 3 * sz + 1.0)), mark("6 millas", () => V(TX, 0.2, TZ + 3 * sz + 0.45), 'axis'),
      mark("1 milla cuadrada = 640 acres", () => V(TX + 1.6, 0.4, TZ - 3 * sz - 0.3), 'axis'), mark("Rebelión de Shays", () => V(SX, 1.4, SZ)));
    ups.push(s => {
      v = M.artVote(s.c);
      const order = v.half ? M.STATES13.filter(st => st !== M.IMPOST.refused) : M.STATES13.slice(0, M.ARTICLES.major);
      const end = 1 - smooth(0.92, 1, v.v);
      // each state rises as its vote is counted (the count ticks when its block is up), its cap growing on top
      for (const b of blocks) {
        const i = order.indexOf(b.st), r = i < 0 ? 0 : smooth(i + 0.3, i + 1, v.kf) * end;
        b.g.position.y = 0.35 * r;
        b.cap.position.set(0, 0.86, 0); grow(b.cap, r);
      }
      // the measure on the table: carried up when it passes; when it fails it sinks back into the table
      const out = smooth(0.79, 0.88, v.v) * end;
      measure.position.set(C0.x, 0.43 + (v.passed ? 0.7 : -0.22) * out, C0.z); measure.rotation.z = v.passed ? 0 : 0.35 * out;
      const lu = frac(s.c / M.LAND.run), surv = smooth(0.05, 0.6, lu) * 6, fade = 1 - smooth(0.9, 1, lu);
      for (const q of secs) { const k = smooth(q.r, q.r + 1, surv) * fade; q.m.scale.set(1, Math.max(k, 1e-3), 1); q.m.visible = k > 1e-3; q.m.position.y = 0.06 * k; }
      const cm = smooth(0.0, 0.05, lu) * (1 - smooth(0.6, 0.66, lu)), qs = Math.min(surv, 5.999);
      chainmen.forEach((pw, i) => { grow(pw, cm); pw.position.copy(walk(Math.max(qs - 0.12 * i, 0))); });
      setRod(chain, chainmen[0].position.clone().add(V(0, 0.18, 0)), chainmen[1].position.clone().add(V(0, 0.18, 0))); chain.visible = chain.visible && cm > 0.05;
      const m = M.sweep(s.c, 0, 1, M.ARTICLES.run / 2), step = Math.abs(Math.sin(TAU * s.c / (M.ARTICLES.run / 2)));   // the crowd's pace: a walk while it moves
      farmers.begin();
      for (let k = 0; k < 14; k++) farmers.put(SX - 0.7 + (k % 5) * 0.32 + 0.05 * Math.sin(k), 0.06 * step * Math.abs(Math.sin(TAU * 20 * s.c / M.ARTICLES.run + k)), SZ + 2.8 - 1.6 * m + Math.floor(k / 5) * 0.3, 1.5);
      farmers.end();
    });
  }

  // ---------- 3.9 the Constitution: three branches on a national platform, the states below; checks as arrows ----------
  {
    const X = ST.con;
    const fg = asm('states', root, { title: "Los estados", sub: "federalismo: los poderes no delegados les quedan reservados" });
    const SN = Object.keys(M.SEATS);
    SN.forEach((st, k) => part(fg, box(0.62, 0.22, 0.62, 0.03), { pal: 'base', tone: 'mid', name: st, pos: [X - 5.6 + k * 0.8, 0.11, 3.4], ex: [0, 0.3, 0.4] }));
    part(root, box(13.6, 0.3, 5.0, 0.04), { pal: 'board', tone: 'faint', name: "El gobierno nacional", pos: [X, 0.45, -0.4] });
    const BASE = 0.6, cw = 0.24, ch = 0.16;
    const hg = asm('house', root, { title: "La Cámara de Representantes", sub: `escaños según la población: ${M.HOUSE_1792} tras el censo de 1790` });
    SN.forEach((st, k) => {
      const n = M.SEATS[st], e = M.EXTRA[st];
      for (let i = 0; i < n; i++) part(hg, box(cw, ch - 0.02, cw, 0.02), { pal: i >= n - e ? 'blue' : 'paper', tone: 'mid', name: i >= n - e ? `${st}: escaño debido al conteo de tres quintos` : `${st}: escaño`, pos: [X - 6.1 + k * 0.29, BASE + ch / 2 + i * ch, 0.6], ex: [0, 0.08 * i, 0.3] });
    });
    const se = asm('senate', root, { title: "El Senado", sub: "dos senadores por cada estado, grande o pequeño" });
    SN.forEach((st, k) => { for (let i = 0; i < 2; i++) part(se, box(cw, ch - 0.02, cw, 0.02), { pal: 'red', tone: 'mid', name: `${st}: senador`, pos: [X - 6.1 + k * 0.29, BASE + ch / 2 + i * ch, 1.5], ex: [0, 0.1 * i, 0.4] }); });
    const ex = asm('exec', root, { title: "El presidente", sub: "el ejecutivo: hace cumplir las leyes, manda el ejército, hace tratados" });
    part(ex, box(1.5, 1.1, 1.5, 0.05), { pal: 'paper', tone: 'mid', name: "La rama ejecutiva", pos: [X + 0.9, BASE + 0.55, 0] });
    const pr = pawn(ex, { pal: 'paper', s: 2.4, name: "El presidente" }); pr.position.set(X + 0.9, BASE + 1.1, 0);
    const jd = asm('jud', root, { title: "La Corte Suprema", sub: `la rama judicial: ${M.CON.justices} jueces según la Ley Judicial de 1789` });
    const JX = X + 4.4;
    part(jd, box(2.6, 0.2, 1.6, 0.03), { pal: 'paper', tone: 'mid', name: "Pasos", pos: [JX, BASE + 0.1, 0] });
    for (let i = 0; i < M.CON.justices; i++) part(jd, cyl(0.1, 1.2, 16), { pal: 'paper', tone: 'mid', name: "Columna (una por juez, 1789)", pos: [JX - 1.0 + i * 0.4, BASE + 0.8, 0.5], ex: [0, 0, 0.3] });
    part(jd, box(2.5, 1.2, 0.8, 0.03), { pal: 'base', tone: 'mid', name: "El tribunal", pos: [JX, BASE + 0.8, -0.25] });
    part(jd, box(2.7, 0.18, 1.6, 0.02), { pal: 'paper', tone: 'mid', name: 'Entablature', pos: [JX, BASE + 1.49, 0], ex: [0, 0.3, 0] });
    const tri = new THREE.Shape([new THREE.Vector2(-1.35, 0), new THREE.Vector2(1.35, 0), new THREE.Vector2(0, 0.5)]);
    const pd = new THREE.ExtrudeGeometry(tri, { depth: 1.6, bevelEnabled: false }); pd.translate(0, 0, -0.8);
    part(jd, pd, { pal: 'paper', tone: 'mid', name: 'Pediment', pos: [JX, BASE + 1.58, 0], ex: [0, 0.6, 0] });
    const kg = asm('checks', root, { title: "Frenos y contrapesos", sub: "cada rama puede detener a las otras" });
    const A = { legis: V(X - 4.0, 4.0, 0), exec: V(X + 0.9, 2.95, 0), jud: V(JX, 2.9, 0) };
    const arr = arrow(kg, 'red', { r: 0.05, head: 0.32, headR: 0.15, name: "Un control" });
    let k = 0;
    labels.push(mark("Cámara de Representantes", () => V(X - 4.0, BASE + 3.4, 1.0)), mark("Senado", () => V(X - 1.5, BASE + 0.4, 1.6)), mark("Presidente", () => V(X + 0.9, BASE + 2.75, 0.6)),
      mark("Corte Suprema", () => V(JX, BASE + 2.75, 0.6)), mark("los estados", () => V(X, 0.1, 4.2)),
      mark("azul: escaños debidos al conteo de tres quintos", () => V(X - 4.0, 0.3, 2.3)),
      live(() => { const [, , a, b] = M.CHECKS[k]; return show > 0.3 ? A[a].clone().lerp(A[b], 0.5).add(V(0, 1.3, 0)) : null; }, () => M.CHECKS[k][1]));
    // the branch a check lands on gives a little under it, then settles
    const branchOf = { legis: [hg, se], exec: [ex], jud: [jd] };
    let show = 0;
    ups.push(s => {
      k = M.checkAt(s.c);
      const [, , a, b] = M.CHECKS[k], u = frac(frac(s.c / M.CON.run) * M.CHECKS.length);
      // each check: the arrow reaches out, holds, and draws back before the next, so one never jumps into the next
      show = smooth(0.04, 0.3, u) * (1 - smooth(0.82, 0.97, u));
      const from = A[a].clone().add(V(0, 0.25, 0)), to = A[b].clone().add(V(0, 0.25, 0)), d = to.sub(from);
      setArrow(arr, from.addScaledVector(d.clone().normalize(), 0.3), d.setLength(Math.max(d.length() - 0.6, 0.1) * show), show);
      const hit = Math.sin(Math.PI * smooth(0.26, 0.5, u));
      for (const [key, gs] of Object.entries(branchOf)) for (const g of gs) g.position.y = key === b ? -0.12 * hit : 0;
    });
  }

  // ---------- 3.10 Hamilton's plan on graph paper; the whiskey excise ----------
  {
    const X = ST.debt;
    const B = graphBoard(root, { at: [X - 5.2, 0, 0], x: [0, 6], y: [0, 80], unit: [1.05, 0.07], grid: [1, 10], ticks: [1, 20] });
    labels.push(...B.tickLabels({ xName: '', yName: "millones de $", xTicks: false }));
    const stackBox = (g, pal, name) => { const m = part(g, new THREE.BoxGeometry(1, 1, 1), { pal, tone: 'mid', name }); m.userData.home = null; return m; };
    const setBar = (m, x0, x1, y0, y1) => { const h = Math.max(y1 - y0, 0); m.visible = h > 0.01; if (!m.visible) return; m.scale.set((x1 - x0) * B.ux - 0.02, h * B.uy, 0.25); m.position.copy(B.P((x0 + x1) / 2, (y0 + y1) / 2, 0.14)); };
    const dg = asm('debts', root, { title: "Las deudas, enero de 1790", sub: `Informe sobre el Crédito Público: unos $${M.DEBT_ALL} millones en total` });
    const fd = stackBox(dg, 'dark', "Deuda externa"), dd = stackBox(dg, 'blue', "Deuda federal interna"), sd = stackBox(dg, 'red', "Deudas de los estados (por asumir)");
    const ag = asm('assume', root, { title: "Asunción", sub: `la Ley de Consolidación de 1790 asumió hasta $${M.DEBT.assumed} millones de deudas estatales` });
    const asd = stackBox(ag, 'red', "Deudas estatales asumidas");
    const bg = asm('bank', root, { title: "El Banco de los Estados Unidos", sub: `autorizado en ${M.BANK.chartered}: capital de $${M.BANK.capital} millones` });
    const bgv = stackBox(bg, 'red', "Parte del gobierno"), bpv = stackBox(bg, 'blue', "Parte de los inversionistas privados");
    // the still: a pot, its head, and the coiled worm
    const SX = X + 3.6;
    const wg = asm('still', root, { title: "El impuesto sobre el whisky, 1791", sub: `un impuesto federal sobre los licores destilados; los agricultores del oeste se alzaron contra él en ${M.WHISKEY.rising}` });
    part(wg, cyl(0.62, 0.9, 28, 0.5), { pal: 'red', tone: 'mid', name: "Alambique", pos: [SX, 0.45, 0] });
    part(wg, new THREE.SphereGeometry(0.42, 24, 12, 0, TAU, 0, Math.PI / 2), { pal: 'red', tone: 'mid', name: "Cabeza", pos: [SX, 0.9, 0], ex: [0, 0.4, 0] });
    const coil = new THREE.CatmullRomCurve3([V(SX + 0.2, 1.2, 0), V(SX + 0.9, 1.3, 0), ...Array.from({ length: 30 }, (_, i) => V(SX + 1.5 + 0.35 * Math.cos(i * 0.7), 1.1 - i * 0.03, 0.35 * Math.sin(i * 0.7)))]);
    part(wg, new THREE.TubeGeometry(coil, 120, 0.05, 8), { pal: 'dark', tone: 'mid', name: "Serpentín (condensador)", ex: [0.4, 0, 0] });
    part(wg, cyl(0.38, 0.6, 20), { pal: 'paper', tone: 'mid', name: "Barril de whisky", pos: [SX + 1.5, 0.3, 0.9], ex: [0.3, 0, 0.4] });
    const mil = asm('militia', root, { title: "El ejército de milicias, 1794", sub: `unos ${M.fmt(M.WHISKEY.militia)} hombres de cuatro estados, conducidos al oeste por Washington` });
    const mils = Array.from({ length: 3 }, () => { const a = army(mil, { pal: 'dark', s: 1.4, name: "Milicia federalizada" }); a.rotation.y = Math.PI; a.traverse(m => { if (m.isMesh) m.userData.home = null; }); return a; });
    let u = 0;
    const ph = [[0.04, 0.16], [0.16, 0.3], [0.3, 0.42], [0.46, 0.58], [0.62, 0.7], [0.7, 0.8]];   // growth of each piece
    const g = i => smooth(ph[i][0], ph[i][1], u) * (1 - smooth(0.93, 1, u));
    labels.push(mark("deudas por consolidar", () => B.P(1.1, -6), 'axis'), mark('assumed', () => B.P(3.0, -6), 'axis'), mark("el Banco", () => B.P(4.9, -6), 'axis'),
      live(() => g(0) > 0.5 ? B.P(1.75, M.DEBT.foreign / 2, 0.3) : null, () => `externa $${M.DEBT.foreign}M`, 'board'),
      live(() => g(1) > 0.5 ? B.P(1.75, M.DEBT.foreign + M.DEBT.domestic / 2, 0.3) : null, () => `interna $${M.DEBT.domestic}M`, 'board'),
      live(() => g(2) > 0.5 && (u < ph[3][0] || u > ph[3][1]) ? B.P(1.75, M.DEBT.foreign + M.DEBT.domestic + (u < ph[3][0] ? M.DEBT.state / 2 : M.DEBT.state - M.DEBT.assumed + 3), 0.3) : null, () => u < ph[3][0] ? `estatales $${M.DEBT.state}M` : "estatales, no asumidas", 'board'),
      live(() => g(3) > 0.9 ? B.P(3.6, M.DEBT.assumed + 4, 0.3) : null, () => `$${M.DEBT.assumed}M`, 'tick'),
      live(() => g(5) > 0.5 ? B.P(4.3, M.BANK.capital + 14, 0.3) : null, () => `$${M.BANK.capital}M: ${M.BANK.gov} públicos, ${M.BANK.capital - M.BANK.gov} privados`, 'board'),
      mark("impuesto sobre el whisky", () => V(SX + 0.5, 2.0, 0)), mark(`militia, ${M.WHISKEY.rising}`, () => mm > 0.6 ? V(SX - 0.75 + 2.4 * (1 - mm), -0.1, 2.9) : null));
    let mm = 0;
    ups.push(s => {
      u = M.debtU(s.c);
      const F = M.DEBT.foreign, D = M.DEBT.domestic, S = M.DEBT.state;
      // assumption: the assumed part of the states' debts lifts off the stack and is carried across to its own column
      // what is not assumed settles down onto the stack in its place
      const A = M.DEBT.assumed, e = smooth(ph[3][0], ph[3][1], u), x0 = 0.5 + 1.9 * e, y0 = (F + D) * (1 - e) + 14 * Math.sin(Math.PI * e), off = e > 0 ? A * g(2) : 0;
      setBar(fd, 0.5, 1.7, 0, F * g(0)); setBar(dd, 0.5, 1.7, F, F + D * g(1)); setBar(sd, 0.5, 1.7, F + D + off * (1 - e), F + D + (S * g(2) - off * e));
      setBar(asd, x0, x0 + 1.2, y0, y0 + off);
      setBar(bgv, 4.3, 5.5, 0, M.BANK.gov * g(4)); setBar(bpv, 4.3, 5.5, M.BANK.gov, M.BANK.gov + (M.BANK.capital - M.BANK.gov) * g(5));
      // the militia marches in from the east as the run closes on 1794, and leaves before it starts again
      mm = smooth(0.6, 0.82, u) * (1 - smooth(0.92, 0.99, u));
      mils.forEach((a, i) => { grow(a, smooth(0, 0.3, mm)); a.position.set(SX - 1.5 + i * 0.75 + 2.4 * (1 - mm), 0.04 * Math.abs(Math.sin(TAU * 9 * u + i)) * Math.sin(Math.PI * smooth(0.6, 0.82, u)), 1.9); });
    });
  }

  // ---------- 3.11 an American identity: the Bank of the United States going up in the Federal style; books; a portrait ----------
  {
    const X = ST.ident;
    const bh = asm('bankhall', root, { title: "El Primer Banco de los Estados Unidos", sub: `${M.BANKHALL.city}, terminado en ${M.BANKHALL.done}: el estilo federal` });
    // built in the order of BUILD: each step laid, the walls raised, the columns stood up one by one, then the
    // entablature and the pediment lowered onto them
    const piece = () => { const o = new THREE.Group(); bh.add(o); return o; };
    const add = (o, geo, name, pos, pal, ex) => { return part(o, geo, { pal: pal || 'paper', tone: 'mid', name, pos, ex: ex || [0, 0, 0] }); };
    const steps = [0, 1, 2].map(i => { const o = piece(); add(o, box(5.6 - i * 0.3, 0.16, 4.6 - i * 0.3, 0.02), 'Marble steps', [X, 0.08 + i * 0.16, 0.1 + i * 0.06], 'base', [0, -0.2, 0.3]); return o; });
    const walls = piece();
    add(walls, box(4.8, 2.6, 3.0, 0.03), 'Walls', [X, 0.48 + 1.3, -0.5], 'base', [0, 0, -0.6]);
    for (const sx of [-1, 1]) for (const sy of [0, 1]) add(walls, box(0.5, 0.8, 0.04, 0.01), 'Window', [X + sx * 1.6, 1.3 + sy * 1.1, 1.02], 'dark', [0, 0, -0.4]);
    add(walls, box(0.7, 1.3, 0.05, 0.01), 'Door', [X, 0.48 + 0.65, 1.02], 'dark', [0, 0, -0.4]);
    add(walls, box(0.9, 0.12, 0.08, 0.01), 'Lintel over the door', [X, 0.48 + 1.36, 1.04], 'paper', [0, 0, -0.4]);
    const cols = Array.from({ length: M.BANKHALL.columns }, (_, i) => {
      const o = piece(), x = X - 1.85 + i * 0.74;
      add(o, box(0.4, 0.1, 0.4, 0.01), 'Column base', [x, 0.53, 1.4], 'paper', [0, 0, 0.5]);
      add(o, cyl(0.15, 2.14, 20, 0.17), 'Column (Corinthian)', [x, 0.58 + 1.07, 1.4], 'paper', [0, 0, 0.5]);
      add(o, box(0.42, 0.16, 0.42, 0.02), 'Capital', [x, 0.58 + 2.14 + 0.08, 1.4], 'paper', [0, 0.2, 0.5]);
      return o;
    });
    const ent = piece();
    add(ent, box(4.9, 0.36, 1.5, 0.02), 'Entablature', [X, 0.48 + 2.4 + 0.18, 0.95], 'paper', [0, 0.4, 0]);
    for (let i = 0; i < 24; i++) add(ent, box(0.08, 0.08, 0.06, 0.01), 'Dentil', [X - 2.3 + i * 0.2, 0.48 + 2.4 + 0.02, 1.72], 'base', [0, 0.4, 0]);
    const ped = piece();
    const tri = new THREE.Shape([new THREE.Vector2(-2.45, 0), new THREE.Vector2(2.45, 0), new THREE.Vector2(0, 0.85)]);
    const pg = new THREE.ExtrudeGeometry(tri, { depth: 1.5, bevelEnabled: false }); pg.translate(0, 0, -0.75);
    add(ped, pg, 'Pediment', [X, 0.48 + 2.78, 0.95], 'red', [0, 0.8, 0]);
    add(ped, box(4.8, 0.2, 3.0, 0.02), 'Roof', [X, 0.48 + 2.7, -0.5], 'base', [0, 0.5, -0.4]);
    // [group, start in BUILD's phase, how it arrives: 'up' grows from the ground, 'down' is lowered from above]
    const order = [...steps.map((o, i) => [o, M.BUILD[0][0] + 0.04 * i, 'up']), [walls, M.BUILD[1][0], 'up'],
      ...cols.map((o, i) => [o, M.BUILD[2][0] + 0.022 * i, 'up']), [ent, M.BUILD[3][0], 'down', 3.06], [ped, M.BUILD[4][0], 'down', 3.4]];
    const wk = asm('books2', root, { title: "Letras estadounidenses", sub: "los libros de una nueva nación" });
    M.WORKS.forEach(([a, t, yy], k) => part(wk, box(0.9, 0.18, 1.2, 0.02), { pal: k === 0 ? 'red' : 'paper', tone: 'mid', name: `${a}, ${t} (${yy})`, pos: [X + 4.3, 0.09 + 0.19 * k, 1.2 - 0.06 * k], rot: [0, -0.2 + 0.2 * k, 0], ex: [0, 0.35 * (k + 1), 0] }));
    const pt = asm('portrait', root, { title: "Un retrato de Franklin", sub: `Charles Willson Peale, ${M.PEALE}: un héroe estadounidense, pintado en casa` });
    part(pt, box(1.3, 1.6, 0.1, 0.02), { pal: 'base', tone: 'mid', name: "Marco", pos: [X - 4.3, 1.6, 0.6] });
    part(pt, box(1.0, 1.3, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: "Lienzo", pos: [X - 4.3, 1.6, 0.67], ex: [0, 0, 0.3] });
    pawn(pt, { pal: 'paper', s: 2.2, name: "Franklin (el modelo)" }).position.set(X - 4.3, 1.05, 0.72);
    for (const sx of [-1, 1]) part(pt, cyl(0.04, 2.2, 8), { pal: 'dark', tone: 'mid', name: "Caballete", pos: [X - 4.3 + sx * 0.5, 1.05, 0.45], rot: [0.12, 0, sx * 0.15] });
    let u = 0;
    labels.push(...M.BUILD.map(([a, t], i) => mark(t, () => u >= a && u < (M.BUILD[i + 1] || [0.9])[0] ? V(X, 4.6, 0.9) : null, 'board')),   // each stage named while it lasts
      mark("Crèvecoeur · Webster · Brown", () => V(X + 4.3, 1.0, 1.4)), mark("El Franklin de Peale", () => V(X - 4.3, 2.75, 0.6)));
    ups.push(s => {
      u = M.identU(s.c);
      // at the end the building is taken down top first, so the run returns to bare ground without a cut
      const n = order.length;
      order.forEach(([o, a, how, yc], i) => {
        const k = smooth(a, a + 0.1, u) * (1 - smooth(0.9 + 0.08 * (n - 1 - i) / n, 0.92 + 0.08 * (n - 1 - i) / n, u));
        o.visible = k > 1e-3;
        if (how === 'up') { o.scale.set(1, Math.max(k, 1e-3), 1); o.position.y = 0; }
        else { const sy = Math.max(smooth(0, 0.35, k), 1e-3); o.scale.set(1, sy, 1); o.position.y = yc * (1 - sy) + 2.2 * (1 - smooth(0, 1, k)); }   // thickens about its own height as it comes down
      });
    });
  }

  // ---------- 3.13 the period whole: a timeline of eras and events under the population curve ----------
  {
    const X = ST.syn, from = 1750, to = 1801, W = 20;
    const tl = timeline(root, { at: [X, 0, 2.2], from, to, width: W, step: 5, label: 10, name: "Cronología, 1750–1800" });
    labels.push(...tl.tickLabels());
    const eg = asm('eras', root, { title: "Guerras y gobiernos", sub: "los lapsos del período" });
    M.SPANS.forEach(([a, b, n, pal, row]) => { const m = tl.span(a, b, { pal, name: n, row }); eg.attach(m); });
    const u = tl.u, B = graphBoard(root, { at: [tl.X(from).x, 0.6, 0], x: [0, to - from], y: [0, 6], unit: [u, 0.75], grid: [5, 1], ticks: [10, 1] });   // its years line up with the timeline's below
    labels.push(...B.tickLabels({ xName: '', yName: "habitantes (millones)", xTicks: false }));
    const pg = asm('popcurve', root, { title: "Población, 1750–1800", sub: "las colonias continentales, luego los Estados Unidos" });
    const lc = liveCurve(B, pg, { pal: 'red', r: 0.05, name: "Población" }); lc.userData.home = null;
    const pd = dot(pg, { pal: 'red', r: 0.13, name: "Este año" }); pd.userData.home = null;
    const now = rod(pg, { r: 0.018, pal: 'dark', name: "Este año, en la cronología" });   // ties the curve's point to its date
    for (const [yy, p] of M.POPS) putAt(B, dot(pg, { pal: 'ink', r: 0.07, name: `${yy}: ${p} millones` }), yy - from, p, 0.05);
    const ev = asm('events', root, { title: "Eventos", sub: "Del Plan de Albany a la elección de 1800" });
    const pins = M.SYN_EVENTS.map(([yy, n], k) => {
      const g = new THREE.Group(); g.position.copy(tl.X(yy)).add(V(0, 0, 0.35)); ev.add(g);
      part(g, cyl(0.02, 0.5 + 0.35 * (k % 2), 8), { pal: 'dark', tone: 'mid', name: n, pos: [0, 0.25 + 0.17 * (k % 2), 0] });
      part(g, new THREE.SphereGeometry(0.08, 14, 10), { pal: 'ink', tone: 'hi', name: n, pos: [0, 0.5 + 0.35 * (k % 2), 0] });
      return { yy, n, g, k };
    });
    let y = M.SYN.from;
    labels.push(mark("Guerra de los Siete Años", () => tl.X(1758.5).add(V(0, 0.35, 0.05)), 'tick'), mark("Revolución", () => tl.X(1779).add(V(0, 0.35, 0.05)), 'tick'),
      mark("Artículos", () => tl.X(1785).add(V(0, 0.35, 0.25)), 'tick'), mark("Constitución", () => tl.X(1795).add(V(0, 0.35, 0.25)), 'tick'),
      // only the latest event is named (the readout says it too), so close events never overprint
      ...pins.map((p, i) => mark(p.n, () => y >= p.yy && (i === pins.length - 1 || y < pins[i + 1].yy) && y < p.yy + 3.2 ? p.g.position.clone().add(V(0, 0, 1.4)) : null)),   // under the line, clear of the curve and the year's rod
      live(() => B.P(y - from, M.popAt(y), 0.1).add(V(0.25, 0.35, 0)), () => `${M.popAt(y).toFixed(2)} million`, 'board'));
    ups.push(s => {
      y = M.synYear(s.c);
      lc.set(x => M.popAt(from + x), 0, Math.max(y - from, 0.01));
      putAt(B, pd, y - from, M.popAt(y), 0.08);
      setRod(now, tl.X(y, 0.05), pd.position);
      for (const p of pins) grow(p.g, smooth(p.yy - 0.2, p.yy + 0.3, y) * (1 + 0.4 * pulse(y, p.yy, 0.8)));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
