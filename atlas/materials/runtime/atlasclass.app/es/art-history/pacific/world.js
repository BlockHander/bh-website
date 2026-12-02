// The figure for The Pacific, 700–1980 CE: one scene per page along +x, the camera flying between them. Each work is
// built to its real form and proportions (the shapes and ratios are cited in model.js and beside each scene).
// Colour code. The cover (a schematic chart of the Pacific): each work is a pin that rises at its place when the clock
// reaches its date, red once it has; blue the Polynesian triangle. 9.1 the feather cape: red the ʻiʻiwi feathers tied on
// row by row (the yellow ones paper), blue the olonā net they are tied to. The Nukuoro figure: red the featureless head.
// Hiapo: blue the bark strips being beaten, red the freehand painting. 9.2 the staff god: red the bark-cloth wrapping,
// blue the carved wood it hides. The buk: red the turtle-shell plates and the face they make, blue the fibre stitches
// that join them. Tamati Waka Nene: blue the photograph and the grid that carries it to the canvas, red the figure's
// lines (the club, the tā moko) as they are painted. The stick chart: blue the swells, red the curved sticks that record
// their bending round an island. The 1953 presentation: red the mats and the bark cloth, blue the guest who receives
// them. 9.3 Nan Madol: red the basalt columns, blue the coral rubble that fills them. The moai: red the statue being
// 'walked' and its ropes, blue the sea behind the ahu. Malagan: red the carvings, blue the tatanua mask danced before
// them. Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, liveTube, TONE, V } from '../engine/parts.js';
import { rod, setRod, dot } from '../kit.js';
import { ground, gable, slab, stepped, panel, guide, outline, mannequin, pose, grow } from '../art.js';
import { work } from '../works.js';
import * as M from './model.js';

export const ST = { map: 0, cape: 50, deity: 70, hiapo: 88, staff: 110, buk: 134, nene: 154, chart: 178, fiji: 204, madol: 236, moai: 270, malagan: 306 };
const TAU = 2 * Math.PI;
const { smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const T1 = V(), T2 = V(), UP = V(0, 1, 0);
const ends = u => smooth(0, 0.04, u) * (1 - smooth(0.95, 1, u));
// a material of its own, so one part can fade
const own = (m, o = 1) => { m.material = m.material.clone(); m.material.transparent = true; m.material.uniforms.uOpacity.value = o; return m; };
const fade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; m.material.depthWrite = o > 0.99; };
// the same for every mesh under a group
const ownAll = g => { g.traverse(o => { if (o.isMesh) own(o); }); return g; };
const fadeAll = (g, o) => { g.traverse(m => { if (m.isMesh) { m.material.uniforms.uOpacity.value = o; m.material.depthWrite = o > 0.99; } }); g.visible = o > 0.01; };
// a solid cylinder from a to b (a limb, a stick), fixed once built
function seg(parent, a, b, r, o = {}) {
  const A = V(...a), B = V(...b), d = B.clone().sub(A), m = part(parent, cyl(r, d.length(), 16, o.r2 ?? r), { ...o, pos: A.clone().lerp(B, 0.5).toArray() });
  m.quaternion.setFromUnitVectors(UP, d.normalize()); return m;
}
// a scene's turntable: a low drum the object stands on, and the group that turns
function turntable(root, X, { r = 1.6, name = "Pedestal" } = {}) {
  part(root, cyl(r, 0.2, 48), { pal: 'base', tone: 'lo', name, pos: [X, 0.1, 0] });
  const g = new THREE.Group(); g.position.set(X, 0.2, 0); root.add(g); return g;
}
// a ring sector in the xy plane between radii r0 and r1, angles a0 → a1: the cape's net
function sector(r0, r1, a0, a1, depth = 0.06) {
  const s = new THREE.Shape();
  s.moveTo(r0 * Math.cos(a0), r0 * Math.sin(a0)); s.lineTo(r1 * Math.cos(a0), r1 * Math.sin(a0)); s.absarc(0, 0, r1, a0, a1, false);
  s.lineTo(r0 * Math.cos(a1), r0 * Math.sin(a1)); s.absarc(0, 0, r0, a1, a0, true);
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 24 });
}
// shapes: a lathe from [r, y] pairs (a round body), an outline [x, y] extruded d thick about z = 0 (with holes: openwork),
// an ellipse's points, a smooth tube through points
const lathe = (prof, n = 32) => new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(Math.max(r, 1e-3), y)), n);
function extrude(pts, d, holes = []) {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  for (const h of holes) s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y))));
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 12 }).translate(0, 0, -d / 2);
}
const oval = (cx, cy, rx, ry, n = 20) => Array.from({ length: n }, (_, k) => [cx + rx * Math.cos(TAU * k / n), cy + ry * Math.sin(TAU * k / n)]);
const tube = (pts, r, closed = false, n = 96) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p)), closed), n, r, 8, closed);
// one geometry many times (columns, feathers, stitches): one hoverable part, instances in the order given, shown up to .count
const MX = (p, q = new THREE.Quaternion(), s = V(1, 1, 1)) => new THREE.Matrix4().compose(p, q, s);
function many(parent, geo, pal, mats, { name, tone = 'mid' }) {
  const im = new THREE.InstancedMesh(geo, shadeMat(pal), Math.max(mats.length, 1));
  mats.forEach((m, i) => im.setMatrixAt(i, m)); im.count = mats.length;
  im.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  im.computeBoundingSphere(); parent.add(im); return im;
}
// a flat shape painted on a panel: [u, v] points (fractions of its width and height), raised a little off its face, kept
// with its parent (an assembly); its origin at its centre, so grow() swells it from there
function blob(parent, pan, pts, { pal = 'base', tone = 'mid', name = "Área", lift = 0.03, d = 0.03 } = {}) {
  const xy = pts.map(([u, v]) => [(u - 0.5) * pan.w, v * pan.h]), cx = xy.reduce((a, p) => a + p[0], 0) / xy.length, cy = xy.reduce((a, p) => a + p[1], 0) / xy.length;
  const m = part(pan.group, extrude(xy.map(([x, y]) => [x - cx, y - cy]), d), { pal, tone, name, pos: [cx, cy, 0.03 + lift + d / 2] });
  if (parent !== pan.group) { pan.group.updateWorldMatrix(true, false); parent.attach(m); }
  m.userData.home = null; return m;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover: a schematic chart of the Pacific, each work rising at its place when the clock reaches its date ----------
  // (longitude and latitude to scale, coastlines simplified; a hex map wide enough for Rapa Nui and Aotearoa is all sea)
  {
    const X = ST.map, C = M.CHART, K = C.k, lonC = (C.lon[0] + C.lon[1]) / 2, latC = (C.lat[0] + C.lat[1]) / 2;
    const at = (lo, la, y = 0) => V(X + (lo - lonC) * K, y, -(la - latC) * K);
    ground(root, { at: [X, 0, 0], w: (C.lon[1] - C.lon[0]) * K + 0.6, d: (C.lat[1] - C.lat[0]) * K + 0.6, name: "El océano Pacífico (una carta esquemática)" });
    // the land the islands sit beside, simplified: Australia, New Guinea, Aotearoa's two islands
    const LAND = [
      ["Australia", [[129, -14.5], [131, -11.5], [136.5, -12], [137.5, -16], [140.5, -17.5], [142, -10.7], [145.5, -15], [146.5, -19.5], [150.5, -22.5], [153.5, -28], [150, -37.5], [146.5, -39], [140, -38], [137.5, -35], [135, -34.5], [131, -31.5], [129, -31.7]]],
      ["Nueva Guinea", [[131, -1.2], [134, -0.8], [138, -1.6], [141, -2.6], [145.8, -4.5], [148, -6], [150.5, -10.5], [147.5, -10.2], [144, -7.8], [141, -9.1], [138.5, -8.3], [137.8, -5], [134.5, -4], [132, -2.8]]],
      ["Aotearoa Nueva Zelanda (Isla del Norte)", [[172.7, -34.4], [174.5, -36], [176, -37.5], [178.5, -37.7], [177.9, -39.2], [176.8, -39.6], [175.3, -41.5], [174.6, -41.2], [174.6, -39.8], [173.8, -39.2], [174.6, -38], [174.3, -36.8]]],
      ["Aotearoa Nueva Zelanda (Isla del Sur)", [[172.7, -40.5], [174.3, -41.4], [173.4, -42.8], [172.8, -43.8], [171.2, -44.5], [170.6, -45.9], [169, -46.7], [166.5, -46], [167.5, -44.6], [170.5, -43], [171.6, -41.7]]],
    ];
    for (const [nm, poly] of LAND) slab(root, poly.map(([lo, la]) => { const p = at(lo, la); return [p.x, p.z]; }), { at: [0, 0, 0], h: 0.14, pal: 'base', tone: 'mid', name: nm });
    // the Polynesian triangle, Hawaiʻi to Aotearoa to Rapa Nui
    const tg = asm('triangle', root, { title: "El triángulo polinesio", sub: "Hawaiʻi, Aotearoa Nueva Zelanda y Rapa Nui en sus vértices" });
    M.TRIANGLE.forEach((p, i) => setRod(rod(tg, { r: 0.04, pal: 'blue', tone: 'mid', name: "El triángulo polinesio" }), at(...p, 0.1), at(...M.TRIANGLE[(i + 1) % 3], 0.1)));
    const pins = Object.entries(M.SITE).map(([n, [lo, la]]) => {
      const w = work(+n), g = asm(`w${n}`, root, { title: w.title, sub: `${w.place || w.culture} · ${w.date}` });
      const p = new THREE.Group(); p.position.copy(at(lo, la)); g.add(p);
      part(p, cyl(0.06, 1.0, 10), { pal: 'red', tone: 'hi', name: w.title, pos: [0, 0.5, 0] });
      part(p, new THREE.SphereGeometry(0.2, 18, 12), { pal: 'red', tone: 'hi', name: w.title, pos: [0, 1.05, 0] });
      p.userData.home = null;
      return { n: +n, w, p };
    });
    let year = M.MAP.from;
    const NUDGE = { 213: [-1.8, -0.4], 214: [0, 0.8], 215: [0, -0.6], 216: [1.8, 0.5], 217: [-2.2, -0.2], 218: [-1.6, 0.2], 219: [-0.3, -0.7], 220: [-1.6, 0], 221: [1.9, -0.4], 222: [-1.9, 0.5], 223: [-1.8, 0.3] };
    const short = { 213: "Nan Madol", 214: "Moai sobre ahu", 215: "‘Ahu ‘ula", 216: "Dios-bastón", 217: "Deidad femenina", 218: "Buk", 219: "Hiapo", 220: "Tamati Waka Nene", 221: "Carta de navegación", 222: "Malagan", 223: "Fiyi, 1953" };
    labels.push(...pins.map(({ n, w }) => mark(`${n}. ${short[n]}`, () => year >= w.y[0] ? at(...M.SITE[n], 1.5).add(V(NUDGE[n][0], 0, NUDGE[n][1])) : null, 'axis')),
      mark("Micronesia", () => at(166, 18, 0.2), 'tick'), mark("Melanesia", () => at(160, -14, 0.2), 'tick'), mark("Polinesia", () => at(222, -8, 0.2), 'tick'),
      { ...mark('', () => at(140, -44, 0.2), 'board'), text: () => M.fmtYear(year) });
    ups.push(s => {
      year = M.mapYear(M.U(s, 'map'));
      for (const p of pins) grow(p.p, smooth(p.w.y[0] - 40, p.w.y[0] + 20, year));
    });
  }


  // ---------- 9.1 the feather cape: a crescent of olonā net, feather bundles tied on in overlapping rows from the hem up ----------
  // laid flat as museums show it: the neck at the centre, the front edges rising a little above the shoulders; a yellow
  // neckband, hem and front edges, a red field crossed by a yellow crescent
  {
    const X = ST.cape, R0 = 0.75, R1 = 3.0, Y = 3.5, rows = M.CAPE.rows, dr = (R1 - R0) / rows, A0 = Math.PI - M.CAPE.lift, A1 = TAU + M.CAPE.lift;
    part(root, box(0.12, Y + 0.5, 0.12, 0.02), { pal: 'dark', tone: 'lo', name: "Soporte de exhibición", pos: [X, (Y + 0.5) / 2, -0.3] });
    part(root, box(1.9, 0.1, 0.12, 0.02), { pal: 'dark', tone: 'lo', name: "Soporte de exhibición", pos: [X, Y + 0.2, -0.3] });
    const g0 = new THREE.Group(); g0.position.set(X, Y, 0); root.add(g0);
    // the net: a backing of fibre and its mesh, radial and round
    const ng = asm('net', g0, { title: "La red olonā (nae)", sub: "fibra anudada, la base de la capa" });
    part(ng, sector(R0, R1, A0, A1, 0.03), { pal: 'base', tone: 'lo', name: "Red de fibra olonā", pos: [0, 0, -0.02] });
    for (let j = 0; j <= 18; j++) { const a = A0 + (A1 - A0) * j / 18; setRod(rod(ng, { r: 0.016, pal: 'blue', tone: 'mid', name: "Malla de la red" }), V(R0 * Math.cos(a), R0 * Math.sin(a), 0.03), V(R1 * Math.cos(a), R1 * Math.sin(a), 0.03)); }
    for (let i = 0; i <= rows; i++) part(ng, new THREE.TorusGeometry(R0 + i * dr, 0.016, 6, 64, A1 - A0).rotateZ(A0), { pal: 'blue', tone: 'mid', name: "Malla de la red", pos: [0, 0, 0.03] });
    // the ties at the neck
    for (const s of [-1, 1]) part(ng, tube([[s * R0 * 0.95, 0.25, 0.08], [s * 0.45, 0.6, 0.12], [s * 0.2, 0.35, 0.1]], 0.02, false, 16), { pal: 'dark', tone: 'mid', name: "Cordón para atar la capa al cuello" });
    // the feathers: a bundle is a small flat leaf, tip pointing down the cape; rows nearer the neck lie over the ones below
    const yellow = (i, a) => { const x = (R0 + (i + 0.5) * dr) * Math.cos(a), y = (R0 + (i + 0.5) * dr) * Math.sin(a);
      return i === 0 || i === rows - 1 || a < A0 + 0.13 || a > A1 - 0.13 || (Math.hypot(x, y + 0.6) < 1.95 && Math.hypot(x, y) > 1.78); };
    const leaf = new THREE.SphereGeometry(1, 10, 6), Q = new THREE.Quaternion(), Z = V(0, 0, 1);
    const red = [], yel = [];
    for (let i = 0; i < rows; i++) {
      const r = R0 + (i + 0.55) * dr, n = Math.round((A1 - A0) * r / 0.19), da = (A1 - A0) / n;
      for (let j = 0; j < n; j++) {
        const a = A0 + (j + 0.5) * da, w = da * r * 0.68, l = dr * 0.8;
        const mx = MX(V(r * Math.cos(a), r * Math.sin(a), 0.07 + 0.012 * (rows - i)), Q.setFromAxisAngle(Z, a - Math.PI / 2).clone(), V(w, l, 0.035));
        (yellow(i, a) ? yel : red).push({ mx, k: (rows - 1 - i) + j / n });   // tied from the hem upward, row by row
      }
    }
    const sorted = l => l.sort((a, b) => a.k - b.k);
    const rg = asm('iiwi', g0, { title: "Plumas rojas", sub: "del ʻiʻiwi, atadas en pequeños manojos" });
    const yg = asm('oo', g0, { title: "Plumas amarillas", sub: "del ʻōʻō y del mamo (aquí, de papel)" });
    const reds = sorted(red), yels = sorted(yel);
    const rim = many(rg, leaf, 'red', reds.map(c => c.mx), { name: "Plumas rojas (ʻiʻiwi), atadas en manojos" });
    const yim = many(yg, leaf, 'paper', yels.map(c => c.mx), { name: "Plumas amarillas (ʻōʻō), atadas en manojos" });
    let fill = 0;
    labels.push(mark("red de olonā", () => V(X - R1 - 0.3, Y + 0.6, 0.3)), mark("plumas rojas de ʻiʻiwi", () => V(X + 1.0, Y - 1.25, 0.4)),
      mark("media luna amarilla", () => fill > 0.6 ? V(X - 1.2, Y - 2.6, 0.4) : null, 'axis'), mark('neckband', () => fill > 0.95 ? V(X, Y + 0.95, 0.3) : null, 'axis'));
    ups.push(s => { fill = M.capeFill(M.U(s, 'cape')); const k = fill * rows; rim.count = reds.filter(c => c.k < k).length; yim.count = yels.filter(c => c.k < k).length; });
  }

  // ---------- 9.1 the female deity from Nukuoro: smooth planes and volumes, the head an egg with no face ----------
  // proportions from the figures in Honolulu and Auckland: the head about a sixth of the height, a long neck, broad square
  // shoulders, a long flat torso, arms hanging free of it to the hips, short legs with the knees bent, on a block
  {
    const g0 = turntable(root, ST.deity, { r: 1.2 }), g = asm('deity', g0, { title: work(217).title, sub: `${work(217).place} · ${work(217).medium}` });
    const o = { pal: 'paper', tone: 'mid' };
    part(g, box(0.9, 0.2, 0.62, 0.04), { ...o, name: "Bloque de base, tallado en una sola pieza con la figura", pos: [0, 0.1, 0] });
    // the torso: a lathe pressed flat front to back: wide hips, a narrow waist, broad square shoulders
    part(g, lathe([[0, 1.12], [0.3, 1.16], [0.36, 1.32], [0.3, 1.62], [0.29, 1.9], [0.33, 2.3], [0.44, 2.62], [0.46, 2.72], [0.32, 2.82], [0.1, 2.86], [0, 2.86]], 40).scale(1, 1, 0.42),
      { ...o, name: "Torso: una losa larga y plana, con los hombros anchos y cuadrados" });
    for (const sx of [-1, 1]) {
      part(g, new THREE.SphereGeometry(0.11, 16, 10), { ...o, name: "Hombro", pos: [sx * 0.48, 2.68, 0] });
      seg(g, [sx * 0.49, 2.68, 0], [sx * 0.5, 1.55, 0.05], 0.1, { ...o, name: "Brazo, colgando separado del cuerpo", r2: 0.085 });
      part(g, new THREE.SphereGeometry(0.085, 14, 10).scale(1, 0.6, 1), { ...o, name: "Manecilla", pos: [sx * 0.5, 1.55, 0.05] });
      part(g, new THREE.SphereGeometry(0.075, 14, 10).scale(1, 1, 0.8), { ...o, name: "Pecho", pos: [sx * 0.15, 2.3, 0.14] });
      // short legs, the knees bent forward, the buttocks set back
      seg(g, [sx * 0.16, 1.2, -0.02], [sx * 0.17, 0.7, 0.13], 0.15, { ...o, name: "Muslo, con la rodilla doblada", r2: 0.17 });
      part(g, new THREE.SphereGeometry(0.13, 16, 10), { ...o, name: "Rodilla", pos: [sx * 0.17, 0.7, 0.13] });
      seg(g, [sx * 0.17, 0.7, 0.13], [sx * 0.16, 0.24, 0.0], 0.13, { ...o, name: "Pantorrilla", r2: 0.1 });
      part(g, box(0.2, 0.08, 0.36, 0.03), { ...o, name: "Pie", pos: [sx * 0.16, 0.24, 0.06] });
    }
    part(g, new THREE.SphereGeometry(0.33, 20, 12).scale(1, 0.55, 0.62), { ...o, name: "Glúteos", pos: [0, 1.24, -0.06] });
    part(g, extrude([[-0.15, 0.1], [0.15, 0.1], [0, -0.08]], 0.03), { ...o, name: "Triángulo púbico", pos: [0, 1.22, 0.15] });
    part(g, cyl(0.085, 0.38, 16, 0.1), { ...o, name: "Cuello, largo y redondo", pos: [0, 3.0, 0] });
    // the head: an egg, broad at the crown and pointed at the chin, tipped so the chin juts forward; no features at all
    const head = part(g, lathe([[0, -0.34], [0.1, -0.3], [0.17, -0.2], [0.22, -0.06], [0.245, 0.08], [0.23, 0.2], [0.17, 0.3], [0.08, 0.36], [0, 0.37]], 32).scale(1, 1, 1.15),
      { pal: 'red', tone: 'hi', name: "Cabeza: un óvalo sin rostro", pos: [0, 3.48, 0.08], rot: [-0.45, 0, 0], ex: [0, 0.6, 0] });
    labels.push(mark("una cabeza sin rostro", () => head.getWorldPosition(T1).add(V(0.75, 0.35, 0))), mark("rodillas flexionadas", () => V(ST.deity + 0.75, 0.9, 0.5), 'axis'),
      mark("brazos separados del cuerpo", () => V(ST.deity - 1.05, 2.0, 0.3), 'axis'));
    ups.push(s => { g0.rotation.y = 0.9 * Math.sin(M.turn(s, 'deity')); });
  }

  // ---------- 9.1 hiapo: strips of inner bark beaten into one sheet, then painted freehand: borders, a grid of panels, motifs ----------
  // laid out as Niuean hiapo are: a ruled border filled with small triangles, the field divided into large panels, each
  // filled with circles (rosettes), rows of small rings, or cross-hatching
  {
    const X = ST.hiapo, W = 5, Hh = 3.4, z0 = 1.6, n = M.HIAPO.strips;
    ground(root, { at: [X, 0, 0], w: 7, d: 5, name: "Estera para trabajar" });
    panel(root, { at: [X, 0.06, z0], w: W, h: Hh, frame: 0, pal: 'paper', name: "Hiapo: tela de corteza", flat: true, ex: [0, 0, 0] });
    const P = (u, v, y = 0.1) => V(X + (u - 0.5) * W, y + 0.06, z0 - v * Hh);
    const bg = asm('bark', root, { title: "Tiras de corteza interior", sub: "morera de papel, remojada y golpeada" });
    const strips = Array.from({ length: n }, (_, k) => { const m = own(part(bg, box(W / n, 0.05, Hh, 0.01), { pal: 'blue', tone: 'mid', name: "Corteza interior de la morera de papel", pos: P((k + 0.5) / n, 0.5, 0.09).toArray() })); m.userData.home = null; return m; });
    const ig = asm('ike', root, { title: "El mazo", sub: "un mazo de madera acanalado" });
    const ike = new THREE.Group(); ig.add(ike);
    part(ike, box(1.0, 0.26, 0.26, 0.03), { pal: 'dark', tone: 'mid', name: "Mazo de madera: la cabeza acanalada", pos: [0.15, 0, 0] }).userData.home = null;
    part(ike, cyl(0.07, 0.8, 12).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Mazo de madera: el mango", pos: [-0.75, 0, 0] }).userData.home = null;
    for (let k = 0; k < 5; k++) part(ike, box(0.03, 0.02, 0.27, 0.005), { pal: 'ink', tone: 'mid', name: "Ranura del mazo", pos: [-0.2 + 0.17 * k, -0.13, 0] }).userData.home = null;
    // the painting: border lines and the panel grid ruled freehand, then the border's triangles, then each panel's motifs
    const pg = asm('paint', root, { title: "Pintado a mano alzada", sub: "líneas y motivos finos, sin plantilla ni tabla de frotado" });
    const U0 = 0.09, U1 = 0.91, V0 = 0.11, V1 = 0.89, uu = i => U0 + (U1 - U0) * i / 3;
    const lines = [[[0.03, 0.04], [0.97, 0.04]], [[0.97, 0.04], [0.97, 0.96]], [[0.97, 0.96], [0.03, 0.96]], [[0.03, 0.96], [0.03, 0.04]],
      [[U0, V0], [U1, V0]], [[U1, V0], [U1, V1]], [[U1, V1], [U0, V1]], [[U0, V1], [U0, V0]], [[uu(1), V0], [uu(1), V1]], [[uu(2), V0], [uu(2), V1]], [[U0, 0.5], [U1, 0.5]]];
    const gl = lines.map(([a, b]) => { const m = rod(pg, { r: 0.02, pal: 'red', tone: 'hi', name: "Línea pintada" }); return { m, a: P(...a, 0.16), b: P(...b, 0.16) }; });
    // the border: a band of small triangles all the way round
    const tri = extrude([[-0.5, 0], [0.5, 0], [0, 0.85]], 0.03).rotateX(-Math.PI / 2), Qy = new THREE.Quaternion(), tris = [];
    const band = (a, b, k, ang) => { for (let i = 0; i < k; i++) { const p = P(a[0] + (b[0] - a[0]) * (i + 0.5) / k, a[1] + (b[1] - a[1]) * (i + 0.5) / k, 0.16); tris.push(MX(p, Qy.setFromAxisAngle(UP, ang).clone(), V(0.17, 1, 0.17))); } };
    band([0.03, 0.07], [0.97, 0.07], 26, 0); band([0.97, 0.93], [0.03, 0.93], 26, Math.PI); band([0.06, 0.12], [0.06, 0.88], 15, -Math.PI / 2); band([0.94, 0.88], [0.94, 0.12], 15, Math.PI / 2);
    const border = many(pg, tri, 'red', tris, { name: "Borde pintado de triángulos pequeños", tone: 'hi' });
    // the panels' motifs, each panel a group that appears in turn
    const ringG = r => new THREE.TorusGeometry(r, 0.018, 4, 40).rotateX(Math.PI / 2);
    const pw = (U1 - U0) * W / 3, ph = (V1 - V0) * Hh / 2, o = { pal: 'red', tone: 'hi' };
    const MOT = {
      rose: g => { for (const r of [0.18, 0.38, 0.56]) part(g, ringG(r), { ...o, name: "Círculo pintado" }); for (let k = 0; k < 12; k++) part(g, box(0.18, 0.02, 0.025, 0.005).translate(0.47, 0, 0), { ...o, name: "Rayo pintado", rot: [0, TAU * k / 12, 0] }); part(g, cyl(0.07, 0.02, 16), { ...o, name: "Punto pintado" }); },
      rings: g => { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const p = [(i - 1) * pw / 3, 0, (j - 0.5) * ph / 2]; part(g, ringG(0.17), { ...o, name: "Anillo pintado", pos: p }); part(g, cyl(0.05, 0.02, 12), { ...o, name: "Punto pintado", pos: p }); } },
      hatch: g => { for (const s of [-1, 1]) for (let k = -3; k <= 3; k++) { const L = pw * 0.85 - Math.abs(k) * 0.2; part(g, box(L, 0.02, 0.022, 0.005), { ...o, name: "Rayado cruzado pintado", pos: [0, 0, k * 0.13], rot: [0, s * Math.PI / 4, 0] }); } },
    };
    const panels = [['rose', 0, 0], ['hatch', 1, 0], ['rose', 2, 0], ['rings', 0, 1], ['rose', 1, 1], ['rings', 2, 1]].map(([k, i, j]) => {
      const g = new THREE.Group(); g.position.copy(P((uu(i) + uu(i + 1)) / 2, V0 + (V1 - V0) * (j + 0.5) / 2, 0.16)); pg.add(g); MOT[k](g);
      g.traverse(m => { if (m.isMesh) m.userData.home = null; }); return g;
    });
    labels.push(mark("tiras de corteza", () => P(0.1, 1.08, 0.3)), mark('beater', () => ike.visible ? ike.position.clone().add(V(0, 0.5, 0)) : null), mark("pintado a mano alzada", () => P(0.9, -0.08, 0.3)),
      mark("borde de triángulos", () => border.count > 40 ? P(0.3, 1.04, 0.3) : null, 'axis'));
    ups.push(s => {
      const u = M.U(s, 'hiapo'), b = M.beatU(u), p = M.paintU(u);
      strips.forEach(m => { m.scale.x = 0.35 + 0.65 * b; fade(m, ends(u) * (1 - smooth(0.34, 0.4, u))); });
      // the beater works across the strips, rising and striking
      const along = M.HIAPO.beat, w = smooth(along[0], along[1], u), hit = Math.abs(Math.sin(Math.PI * M.HIAPO.strikes * w));
      ike.position.copy(P(0.08 + 0.84 * w, 0.5, 0.3 + 0.6 * hit)); ike.rotation.z = 0.25 * hit; ike.visible = u < 0.4;
      gl.forEach(({ m, a, b: e }, k) => { const t = smooth(k / gl.length * 0.35, (k + 1) / gl.length * 0.35, p); m.visible = t > 0.01; if (m.visible) setRod(m, a, a.clone().lerp(e, t)); });
      border.count = Math.round(tris.length * smooth(0.35, 0.55, p));
      panels.forEach((g, k) => grow(g, smooth(0.55 + k / panels.length * 0.43, 0.55 + (k + 1) / panels.length * 0.43, p)));
    });
  }

  // ---------- 9.2 the staff god: standing, as the British Museum shows it: the god's head on top, a column of small figures,
  // the great roll of bark cloth bound with cord round the shaft, more figures below and the pointed end ----------
  {
    const X = ST.staff, b = { pal: 'blue', tone: 'mid' };
    ground(root, { at: [X, 0, 0], w: 7, d: 4, name: "Piso" });
    part(root, box(1.4, 0.14, 1.0, 0.03), { pal: 'base', tone: 'lo', name: "Soporte de museo: base", pos: [X, 0.07, 0] });
    part(root, box(0.08, 6.6, 0.08, 0.01), { pal: 'dark', tone: 'lo', name: "Soporte de museo: varilla", pos: [X, 3.4, -0.75] });
    for (const y of [1.6, 5.6]) part(root, box(0.06, 0.06, 0.66, 0.01), { pal: 'dark', tone: 'lo', name: "Soporte de museo: ménsula", pos: [X, y, -0.42] });
    const cg = asm('carving', root, { title: "La madera tallada", sub: "la cabeza del dios y una columna de figuras pequeñas: generaciones de ancestros" });
    // a small figure, frontal or in profile: bent legs, hands on the belly, a big head with large eyes
    const tiki = (y, s, prof) => {
      const t = new THREE.Group(); t.position.set(X, y, 0); if (prof) t.rotation.y = Math.PI / 2; cg.add(t);
      const nm = prof ? "Figura pequeña de perfil" : "Figura pequeña de frente";
      for (const sx of [-1, 1]) {
        part(t, box(0.12 * s, 0.3 * s, 0.14 * s, 0.03 * s), { ...b, name: `${nm}: pierna doblada`, pos: [sx * 0.11 * s, 0.17 * s, 0.05 * s], rot: [0.45, 0, 0] });
        part(t, box(0.08 * s, 0.26 * s, 0.1 * s, 0.02 * s), { ...b, name: `${nm}: brazo`, pos: [sx * 0.2 * s, 0.5 * s, 0.07 * s], rot: [-0.6, 0, 0] });
        part(t, new THREE.TorusGeometry(0.055 * s, 0.018 * s, 6, 16), { ...b, name: `${nm}: ojo`, pos: [sx * 0.08 * s, 0.86 * s, 0.14 * s] });
      }
      part(t, box(0.32 * s, 0.34 * s, 0.22 * s, 0.05 * s), { ...b, name: `${nm}: cuerpo`, pos: [0, 0.5 * s, 0] });
      part(t, box(0.36 * s, 0.32 * s, 0.26 * s, 0.08 * s), { ...b, name: `${nm}: cabeza`, pos: [0, 0.84 * s, 0] });
    };
    // the head of the god: a tall block rounded at the crown, great eyes, a jutting mouth
    part(cg, box(0.7, 1.5, 0.74, 0.28), { ...b, name: "Cabeza del dios", pos: [X, 7.65, 0] });
    for (const sx of [-1, 1]) {
      part(cg, new THREE.TorusGeometry(0.15, 0.045, 8, 24), { ...b, name: "Cabeza del dios: ojo grande", pos: [X + sx * 0.18, 7.9, 0.38] });
      part(cg, new THREE.SphereGeometry(0.07, 12, 8), { ...b, name: "Cabeza del dios: pupila", pos: [X + sx * 0.18, 7.9, 0.39] });
    }
    part(cg, box(0.68, 0.1, 0.16, 0.02), { ...b, name: "Cabeza del dios: ceja", pos: [X, 8.12, 0.37] });
    part(cg, box(0.5, 0.28, 0.3, 0.06), { ...b, name: "Cabeza del dios: boca saliente", pos: [X, 7.2, 0.42] });
    part(cg, box(0.3, 0.035, 0.06, 0.01), { pal: 'ink', tone: 'mid', name: "Cabeza del dios: los labios entreabiertos", pos: [X, 7.2, 0.58] });
    [4.95, 5.6, 6.25].forEach((y, k) => tiki(y, 0.68, k % 2 === 1));
    [0.8, 1.45].forEach((y, k) => tiki(y, 0.68, k % 2 === 0));
    seg(cg, [X, 0.8, 0], [X, 7.0, 0], 0.1, { ...b, name: "El fuste" });
    part(cg, new THREE.ConeGeometry(0.11, 0.5, 14).rotateX(Math.PI), { ...b, name: "Extremo puntiagudo del asta", pos: [X, 0.55, 0] });
    // inside the wrapping, at its heart: red feathers and a string of polished pearl shell (the god's spirit)
    const kg = asm('core', root, { title: "Dentro de la envoltura", sub: "plumas rojas y trozos de concha nácar" });
    const core = new THREE.Group(); kg.add(core);
    part(core, box(0.36, 0.7, 0.34, 0.1), { pal: 'dark', tone: 'mid', name: "Manojo de plumas rojas", pos: [X, 3.55, 0] }).userData.home = null;
    for (let k = 0; k < 9; k++) { const a = TAU * k / 4.5; part(core, new THREE.SphereGeometry(0.06, 10, 8).scale(1, 0.5, 1), { pal: 'paper', tone: 'hi', name: "Concha de perla, en un cordel", pos: [X + 0.24 * Math.cos(a), 3.0 + 0.12 * k, 0.24 * Math.sin(a)] }).userData.home = null; }
    // the wrapping: a roll of bark cloth with cord bound round it criss-cross; scaled in by the clock as it is wound off
    const tg = asm('tapa', root, { title: "La envoltura", sub: "un gran rollo de tela de corteza alrededor del fuste" });
    const wrap = new THREE.Group(); wrap.position.set(X, 3.55, 0); tg.add(wrap);
    part(wrap, cyl(1, 2.7, 40), { pal: 'red', tone: 'mid', name: "Rollo de tela de corteza (tapa)" }).userData.home = null;
    for (const s of [-1, 1]) part(wrap, tube(Array.from({ length: 41 }, (_, i) => [1.03 * Math.cos(s * TAU * 2.5 * i / 40), -1.3 + 2.6 * i / 40, 1.03 * Math.sin(s * TAU * 2.5 * i / 40)]), 0.025, false, 160), { pal: 'red', tone: 'hi', name: "Cordón que ata la envoltura" }).userData.home = null;
    ownAll(wrap);
    const pile = new THREE.Group(); pile.position.set(X + 1.5, 0, 0.9); tg.add(pile);
    for (let k = 0; k < 4; k++) part(pile, box(1.1 - 0.08 * k, 0.12, 0.8, 0.03), { pal: 'red', tone: 'mid', name: "Tela de corteza, desenrollada y doblada", pos: [0.03 * k, 0.06 + 0.12 * k, 0], rot: [0, 0.08 * (k % 2 ? 1 : -1), 0] }).userData.home = null;
    let w0 = 1;
    labels.push(mark("envoltura de tela de corteza", () => w0 > 0.5 ? V(X + 0.9 * w0 + 0.5, 4.6, 0) : null), mark("cabeza del dios", () => V(X + 1.1, 8.0, 0)),
      mark("figuras pequeñas", () => V(X - 0.9, 5.5, 0), 'axis'), mark("plumas y concha nácar", () => w0 < 0.3 ? V(X + 0.9, 3.4, 0.2) : null), mark("extremo puntiagudo", () => V(X + 0.7, 0.5, 0), 'axis'));
    ups.push(s => {
      w0 = M.wrapU(M.U(s, 'staff'));
      const r = 0.12 + 0.62 * w0; wrap.scale.set(r, 1, r); fadeAll(wrap, w0 > 0.02 ? 1 : 0);
      pile.children.forEach((m, k) => { m.visible = (1 - w0) * 4 > k + 0.2; });
      core.visible = w0 < 0.9;
    });
  }

  // ---------- 9.2 the buk: plates of turtle shell brought together into a face and sewn; a frigate bird above, a fringe below ----------
  // the face a long oval of vertical plates, a heavy brow, almond eyes, a long nose, the mouth open on its teeth, ears
  // at the sides; above, a frigate bird with long bent wings and forked tail; the fringe hung from the lower edge
  {
    const X = ST.buk, R = 1.05, cy = 2.0, n = M.BUK.plates, span = 2.4, f = { pal: 'red', tone: 'mid' };
    ground(root, { at: [X, 0, 0.5], w: 7, d: 5, name: "Piso" });
    const sg = asm('shell', root, { title: "Placas de caparazón de tortuga", sub: "calentadas, moldeadas, taladradas y cosidas" });
    const plates = Array.from({ length: n }, (_, k) => {
      const a = -span / 2 + span * (k + 0.5) / n, w = 2 * R * Math.sin(span / n / 2), h = 2.3 * Math.sqrt(1 - (a / (span / 2 + 0.25)) ** 2);
      const m = part(sg, box(w * 0.98, h, 0.05, 0.01), { ...f, name: "Placa de caparazón de tortuga" }); m.userData.home = null;
      const home = V(X + R * Math.sin(a), cy + (2.3 - h) * 0.25, R * Math.cos(a) - R + 0.3), q1 = new THREE.Quaternion().setFromAxisAngle(UP, a);
      const flat = V(X - 2.4 + 0.8 * k, 0.05, 2.2), q0 = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
      return { m, home, q1, flat, q0, a };
    });
    // the face's features, shaped in shell once the plates are joined
    const face = new THREE.Group(); sg.add(face);
    const fz = 0.34;
    for (const sx of [-1, 1]) {
      part(face, box(0.62, 0.11, 0.12, 0.03), { ...f, name: "Ceja marcada", pos: [X + sx * 0.33, cy + 0.62, fz], rot: [0, -sx * 0.3, sx * 0.12] });
      part(face, new THREE.SphereGeometry(0.17, 18, 10).scale(1.3, 0.55, 0.4), { pal: 'paper', tone: 'hi', name: "Ojo (almendrado)", pos: [X + sx * 0.35, cy + 0.38, fz - 0.03] });
      part(face, new THREE.SphereGeometry(0.06, 10, 8), { pal: 'ink', tone: 'mid', name: "Alumno", pos: [X + sx * 0.35, cy + 0.38, fz + 0.04] });
      part(face, extrude(oval(0, 0, 0.18, 0.32, 16).filter(([x]) => x >= -0.01), 0.06), { ...f, name: "Oreja", pos: [X + sx * (R + 0.02), cy + 0.25, -0.35], rot: [0, sx > 0 ? 0 : Math.PI, 0] });
    }
    part(face, extrude([[-0.08, 0.5], [0.08, 0.5], [0.17, -0.12], [0, -0.2], [-0.17, -0.12]], 0.2), { ...f, name: "Nariz larga", pos: [X, cy + 0.05, fz + 0.06] });
    part(face, box(0.7, 0.2, 0.06, 0.05), { pal: 'ink', tone: 'mid', name: "Boca abierta", pos: [X, cy - 0.45, fz] });
    for (let k = 0; k < 6; k++) part(face, box(0.07, 0.12, 0.05, 0.01), { pal: 'paper', tone: 'mid', name: "Dientes", pos: [X - 0.25 + 0.1 * k, cy - 0.42, fz + 0.04] });
    part(face, box(0.84, 0.07, 0.1, 0.03), { ...f, name: "Labio", pos: [X, cy - 0.58, fz + 0.02] });
    face.traverse(m => { if (m.isMesh) m.userData.home = null; });
    // the stitches along every seam
    const kg = asm('stitch', root, { title: "Puntadas de fibra", sub: "a través de orificios taladrados a lo largo de los bordes de las placas" });
    const sm = [];
    for (let j = 0; j < 6; j++) for (let k = 1; k < n; k++) { const a = -span / 2 + span * k / n; sm.push(MX(V(X + R * Math.sin(a) * 1.03, cy - 0.75 + 0.3 * j, (R * Math.cos(a) - R) * 1.03 + 0.33))); }
    const stitches = many(kg, new THREE.SphereGeometry(0.045, 10, 8), 'blue', sm, { name: "Puntada de fibra", tone: 'hi' });
    // the frigate bird on two struts, wings bent at the wrist, tail forked, beak hooked
    const bg = asm('bird', root, { title: "El ave fragata sobre el rostro", sub: "quizá el tótem del héroe: un humano y un animal en una sola máscara" });
    const by = cy + 1.75, o = { pal: 'paper', tone: 'mid' };
    for (const sx of [-1, 1]) {
      seg(bg, [X + sx * 0.3, cy + 1.0, 0.1], [X + sx * 0.2, by - 0.1, 0.1], 0.04, { ...o, name: "Puntal" });
      part(bg, extrude([[0, 0], [0.75, 0.32], [0.85, 0.18], [1.6, -0.25], [1.5, -0.32], [0.7, -0.05], [0.1, -0.15]].map(([x, y]) => [sx * x, y]), 0.08), { ...o, name: "Ave fragata: ala larga y curvada", pos: [X + sx * 0.2, by + 0.05, 0.05] });
      part(bg, box(0.07, 0.04, 0.7, 0.01), { ...o, name: "Ave fragata: cola bifurcada", pos: [X + sx * 0.1, by, -0.6], rot: [0, sx * 0.25, 0] });
    }
    part(bg, new THREE.SphereGeometry(0.3, 20, 12).scale(0.75, 0.6, 1.6), { ...o, name: "Ave fragata: cuerpo", pos: [X, by, 0.05] });
    part(bg, new THREE.SphereGeometry(0.15, 14, 10), { ...o, name: "Ave fragata: cabeza", pos: [X, by + 0.12, 0.55] });
    part(bg, new THREE.ConeGeometry(0.05, 0.45, 10).rotateX(Math.PI / 2), { ...o, name: "Ave fragata: pico ganchudo", pos: [X, by + 0.08, 0.86] });
    part(bg, new THREE.SphereGeometry(0.09, 12, 8).scale(1, 1.3, 1), { pal: 'red', tone: 'mid', name: "Ave fragata: bolsa de la garganta", pos: [X, by - 0.05, 0.6] });
    // the fringe of cassowary feathers along the lower edge
    const fg = asm('fringe', root, { title: "El fleco", sub: "plumas de casuario que antes colgaban de la máscara" });
    const fm = [];
    for (let k = 0; k < 30; k++) { const a = -span / 2 + span * (k + 0.5) / 30; fm.push(MX(V(X + R * Math.sin(a), cy - 1.2 - 0.12 * Math.cos(5 * a), R * Math.cos(a) - R + 0.3), new THREE.Quaternion(), V(1, 0.8 + 0.3 * Math.abs(Math.sin(7 * k)), 1))); }
    const fringe = many(fg, cyl(0.012, 0.8, 6, 0.03).translate(0, -0.4, 0), 'dark', fm, { name: "Pluma de casuario", tone: 'lo' });
    let sew = 0;
    labels.push(mark("placas de caparazón de tortuga", () => V(X - R - 0.7, cy - 0.3, 0.3)), mark('stitches', () => sew > 0.5 ? V(X + R + 0.5, cy - 0.3, 0.2) : null), mark("ave fragata", () => V(X + 1.4, by + 0.5, 0), 'axis'),
      mark("un rostro humano", () => face.visible ? V(X + 0.8, cy + 0.9, 0.5) : null, 'axis'));
    ups.push(s => {
      const u = M.U(s, 'buk'), t0 = M.bukU(u); sew = M.sewU(u);
      plates.forEach(({ m, home, q1, flat, q0 }, k) => {
        const t = smooth(k / n * 0.5, 0.5 + k / n * 0.5, t0);
        m.position.copy(flat).lerp(home, t); m.position.y += 1.2 * Math.sin(Math.PI * t); m.quaternion.copy(q0).slerp(q1, t);
      });
      face.visible = t0 > 0.98; fringe.visible = t0 > 0.98;
      stitches.count = Math.round(sm.length * sew);
    });
  }

  // ---------- 9.2 Tamati Waka Nene: a photograph squared up onto a canvas, then the portrait blocked in over the grid ----------
  // the composition of Lindauer's canvas (880 × 700 mm): sky and low hills, the chief half-length in a heavy flax cloak,
  // head turned a little to his left, a greenstone pendant at the ear, his bare arm across holding the tewhatewha upright,
  // its blade at the top with a bunch of feathers
  {
    const X = ST.nene, CW = 2.8, CH = CW * M.NENE.mm[0] / M.NENE.mm[1], PW = 0.9, PH = PW * M.NENE.mm[0] / M.NENE.mm[1];
    ground(root, { at: [X, 0, 0], w: 8, d: 4, name: "Piso del estudio" });
    for (const sx of [-1, 1]) seg(root, [X + 0.9 + sx * 1.0, 0, -0.2], [X + 0.9 + sx * 0.6, 4.9, -0.2], 0.05, { pal: 'dark', tone: 'lo', name: "Pata del caballete" });
    seg(root, [X + 0.9, 0, -1.0], [X + 0.9, 4.6, -0.15], 0.05, { pal: 'dark', tone: 'lo', name: "Pata del caballete" });
    part(root, box(3.4, 0.1, 0.4, 0.02), { pal: 'dark', tone: 'lo', name: "Repisa del caballete", pos: [X + 0.9, 0.85, 0.2] });
    const ca = asm('canvas', root, { title: "El lienzo", sub: `óleo sobre lienzo, ${M.NENE.painted}` });
    const can = panel(ca, { at: [X + 0.9, 0.9, 0], w: CW, h: CH, frame: 0.06, pal: 'board', name: "Lienzo", ex: [0, 0, 0] });
    const ph = asm('photo', root, { title: "La fotografía", sub: "Lindauer pintaba a partir de fotografías, a menudo después de la muerte del retratado" });
    const pho = panel(ph, { at: [X - 2.4, 1.6, 0.6], w: PW, h: PH, frame: 0.05, pal: 'blue', name: "Fotografía", ex: [0, 0, 0] });
    pho.group.rotation.y = 0.35;
    part(ph, box(0.1, 1.6, 0.1, 0.02), { pal: 'dark', tone: 'lo', name: "Soporte de la fotografía", pos: [X - 2.4, 0.8, 0.5] });
    // the grid on both, and the lines that carry the photograph's corners to the canvas
    const G = [[0, 0], [1, 0], [1, 1], [0, 1]];
    const proj = G.map(() => rod(ph, { r: 0.012, pal: 'blue', tone: 'lo', name: "Cuadriculado: de la fotografía al lienzo" }));
    const grid = [...[1, 2, 3].map(i => [[i / 4, 0], [i / 4, 1]]), ...[1, 2, 3, 4].map(i => [[0, i / 5], [1, i / 5]])];
    const pgr = grid.map(([a, b]) => guide(ph, pho, a, b, { pal: 'blue', r: 0.008, name: "Cuadrícula sobre la fotografía" }));
    const cgr = grid.map(([a, b]) => guide(ph, can, a, b, { pal: 'blue', r: 0.012, name: "Cuadrícula sobre el lienzo" }));
    // the same composition, small, on the photograph
    blob(ph, pho, oval(0.47, 0.76, 0.13, 0.14), { pal: 'paper', name: "Fotografía: la cabeza", d: 0.01 });
    blob(ph, pho, [[0.02, 0], [0.04, 0.4], [0.16, 0.58], [0.46, 0.6], [0.76, 0.57], [0.9, 0.3], [0.93, 0]], { pal: 'paper', name: "Fotografía: la capa", d: 0.01 });
    // the painting, blocked in: each area appears in turn
    const fg = asm('figure', root, { title: "Tamati Waka Nene, pintado", sub: "capa de lino, colgante de piedra verde, tewhatewha, tā moko" });
    const areas = [
      blob(fg, can, [[0, 0.3], [0, 0.37], [0.1, 0.41], [0.2, 0.39], [0.22, 0.3]], { pal: 'base', tone: 'lo', name: "Colinas bajas" }),
      blob(fg, can, [[0.78, 0.3], [0.8, 0.41], [0.9, 0.44], [1, 0.42], [1, 0.3]], { pal: 'base', tone: 'lo', name: "Colinas bajas" }),
      blob(fg, can, [[0.01, 0.01], [0.01, 0.28], [0.06, 0.48], [0.14, 0.58], [0.3, 0.62], [0.46, 0.6], [0.62, 0.6], [0.76, 0.57], [0.86, 0.5], [0.9, 0.3], [0.94, 0.01]], { pal: 'dark', name: "Capa de lino (kaitaka), con sus borlas colgando" }),
      blob(fg, can, [[0.14, 0.58], [0.3, 0.64], [0.62, 0.62], [0.78, 0.58], [0.76, 0.54], [0.62, 0.57], [0.3, 0.58], [0.16, 0.53]], { pal: 'ink', name: "Capa: el cuello tejido", lift: 0.06 }),
      blob(fg, can, [[0.28, 0.2], [0.31, 0.28], [0.5, 0.35], [0.58, 0.42], [0.67, 0.42], [0.69, 0.35], [0.6, 0.31], [0.5, 0.26], [0.33, 0.19]], { pal: 'base', name: "Brazo descubierto cruzado sobre el cuerpo", lift: 0.06 }),
      blob(fg, can, [[0.41, 0.58], [0.42, 0.66], [0.53, 0.66], [0.55, 0.59]], { pal: 'base', name: "Cuello", lift: 0.06 }),
      blob(fg, can, oval(0.47, 0.76, 0.125, 0.14), { pal: 'base', name: "Rostro, vuelto un poco hacia su izquierda", lift: 0.08 }),
      blob(fg, can, [[0.33, 0.78], [0.35, 0.87], [0.42, 0.92], [0.53, 0.91], [0.6, 0.86], [0.55, 0.85], [0.45, 0.86], [0.38, 0.8], [0.37, 0.72]], { pal: 'dark', name: "Cabello canoso y rizado", lift: 0.1 }),
      blob(fg, can, [[0.555, 0.0], [0.585, 0.0], [0.775, 0.8], [0.745, 0.8]], { pal: 'red', name: "Tewhatewha: el asta larga", lift: 0.1 }),
      blob(fg, can, [[0.72, 0.74], [0.73, 0.88], [0.9, 0.9], [0.89, 0.84], [0.86, 0.78], [0.78, 0.73]], { pal: 'red', name: "Tewhatewha: la hoja", lift: 0.1 }),
      blob(fg, can, [[0.76, 0.73], [0.73, 0.6], [0.78, 0.5], [0.84, 0.55], [0.9, 0.62], [0.86, 0.73]], { pal: 'dark', tone: 'hi', name: "Manojo de plumas colgado de la hoja", lift: 0.12 }),
      blob(fg, can, [[0.565, 0.33], [0.565, 0.43], [0.64, 0.44], [0.66, 0.34]], { pal: 'base', name: "Mano que sujeta la maza", lift: 0.14 }),
      blob(fg, can, [[0.365, 0.57], [0.385, 0.57], [0.39, 0.67], [0.37, 0.67]], { pal: 'blue', tone: 'hi', name: "Colgante de oreja de piedra verde (pounamu)", lift: 0.12 }),
    ];
    // tā moko, painted line by line: spirals on the cheeks and nose, curves on the brow
    const spiral = (cu, cv, r, turns, sx) => Array.from({ length: 14 }, (_, k) => { const t = k / 13, a = sx * TAU * turns * t; return [cu + r * (1 - 0.8 * t) * Math.cos(a) * 0.8, cv + r * (1 - 0.8 * t) * Math.sin(a)]; });
    const moko = [spiral(0.41, 0.72, 0.05, 1.3, 1), spiral(0.53, 0.72, 0.05, 1.3, -1), [[0.4, 0.83], [0.44, 0.85], [0.47, 0.83]], [[0.47, 0.83], [0.5, 0.85], [0.54, 0.83]], [[0.44, 0.66], [0.47, 0.68], [0.5, 0.66]]]
      .flatMap(pts => pts.slice(0, -1).map((p, k) => guide(fg, can, p, pts[k + 1], { r: 0.012, name: "Tā moko (tatuaje) en el rostro", lift: 0.13 })));
    labels.push(mark('photograph', () => pho.P(0.5, 1.12, 0.1)), mark('grid', () => can.P(1.06, 0.9, 0.1), 'axis'), mark("tā moko", () => can.P(0.22, 0.86, 0.2)), mark('cloak', () => can.P(0.1, 0.2, 0.2), 'axis'),
      mark('tewhatewha', () => can.P(1.04, 0.72, 0.2), 'axis'), mark("colgante de piedra verde", () => can.P(0.2, 0.65, 0.2), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'nene'), g = M.gridU(u), p = M.paintNU(u);
      proj.forEach((r, k) => { r.visible = g > 0.01; if (r.visible) setRod(r, pho.P(...G[k], 0.02), pho.P(...G[k], 0.02).lerp(can.P(...G[k], 0.02), g)); });
      [...pgr, ...cgr].forEach(m => { m.visible = g > 0.5; });
      areas.forEach((m, k) => grow(m, smooth(k / areas.length * 0.8, (k + 1) / areas.length * 0.8, p)));
      moko.forEach((m, k) => { m.visible = p > 0.8 + 0.2 * k / moko.length; });
    });
  }

  // ---------- 9.2 the stick chart: a lattice of lashed midribs, cowrie shells for islands; swells crossing it bend round them ----------
  {
    const X = ST.chart, S = 2.4;
    ground(root, { at: [X, 0, 0], w: 9, d: 7, name: "El mar (esquemático)" });
    const fg = asm('sticks', root, { title: "El armazón de varillas", sub: "nervaduras centrales de hojas de cocotero, amarradas con fibra" });
    const y = 0.12, P = (x, z) => V(X + x, y, z);
    const STK = [[[-S, -S], [S, -S]], [[S, -S], [S, S]], [[S, S], [-S, S]], [[-S, S], [-S, -S]], [[-S, -S], [S, S]], [[-S, S], [S, -S]], [[-S, 0], [S, 0]], [[0, -S], [0, S]],
      [[-S, -S / 2], [S, -S / 2]], [[-S, S / 2], [S, S / 2]], [[-S / 2, -S], [-S / 2, S]], [[S / 2, -S], [S / 2, S]]];
    for (const [a, b] of STK) setRod(rod(fg, { r: a[0] === b[0] || a[1] === b[1] ? (Math.abs(a[0]) === S && a[0] === b[0]) || (Math.abs(a[1]) === S && a[1] === b[1]) ? 0.05 : 0.03 : 0.035, pal: 'dark', tone: 'mid', name: "Vara recta (una nervadura central de hoja de cocotero)" }), P(...a), P(...b));
    // lashings of fibre where the main sticks cross
    const lm = [];
    for (const x of [-S, -S / 2, 0, S / 2, S]) for (const z of [-S, -S / 2, 0, S / 2, S]) if (Math.abs(x) === S || Math.abs(z) === S || x === z || x === -z || x === 0 || z === 0) lm.push(MX(P(x, z).add(V(0, 0.02, 0))));
    many(fg, new THREE.TorusGeometry(0.07, 0.025, 6, 12).rotateX(Math.PI / 2), 'dark', lm, { name: "Amarre de fibra" });
    // islands: cowrie shells lashed where the sticks cross
    const ISL = [[0.6, 0.2], [-1.5, -1.3], [1.6, -1.6], [-1.2, 1.5]];
    const sh = asm('shells', root, { title: "Conchas", sub: "islas, o atolones, a lo largo de la ruta" });
    ISL.forEach(([x, z]) => {
      part(sh, new THREE.SphereGeometry(0.17, 18, 10).scale(0.75, 0.55, 1.2), { pal: 'paper', tone: 'hi', name: "Concha de cauri: una isla", pos: [X + x, y + 0.1, z] });
      part(sh, box(0.03, 0.03, 0.26, 0.01), { pal: 'ink', tone: 'mid', name: "Concha de cauri: su hendidura", pos: [X + x, y + 0.2, z] });
    });
    // curved sticks: swells bent round the islands
    const cv = asm('curves', root, { title: "Varillas curvas", sub: "olas que se doblan alrededor de una isla" });
    const arc = (i, r, a0, a1) => part(cv, new THREE.TorusGeometry(r, 0.045, 8, 32, a1 - a0).rotateZ(a0).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "Varilla curva: una ola que se dobla", pos: [X + ISL[i][0], y + 0.05, ISL[i][1]] });
    arc(0, 0.75, -2.2, 2.2); arc(0, 1.2, -2.0, 2.0); arc(2, 0.6, 0.6, 3.2); arc(3, 0.6, -2.6, 0.2);
    // the swells: crests moving +x, slowed and bent where they pass an island
    const sw = asm('swells', root, { title: "Oleaje del océano", sub: "se lee con el cuerpo del navegante dentro de la canoa" });
    const N = 40, swells = Array.from({ length: M.CHARTS.swells }, () => { const geo = liveTube(N, 0.035), m = own(part(sw, geo, { pal: 'blue', tone: 'hi', name: "Ola (cresta)" })); m.userData.home = null; return { m, geo, pts: Array.from({ length: N + 1 }, () => V()) }; });
    labels.push(mark("palos curvos", () => V(X + ISL[0][0] + 1.4, 0.5, ISL[0][1] + 0.9)), mark("concha: una isla", () => V(X + ISL[0][0], 0.6, ISL[0][1]), 'axis'), mark('swells', () => V(X - S - 0.4, 0.5, -S + 0.2)),
      mark('lashings', () => V(X + S + 0.5, 0.4, S), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'chart');
      swells.forEach(({ m, geo, pts }, k) => {
        const f = M.swellX(u, k), x0 = -S - 0.6 + (2 * S + 1.2) * f;
        for (let i = 0; i <= N; i++) {
          const z = -S + 2 * S * i / N;
          let x = x0;
          for (const [ix, iz] of ISL) x -= 0.9 * Math.exp(-((z - iz) ** 2) / 0.5) * smooth(ix - 0.8, ix + 0.6, x0) * Math.exp(-Math.max(x0 - ix, 0) / 2.5);
          pts[i].set(X + x, y + 0.18, z);
        }
        geo.update(pts); fade(m, smooth(0, 0.08, f) * (1 - smooth(0.88, 1, f)));
      });
    });
  }

  // ---------- 9.2 1953: women in fibre skirts carrying a long painted masi in procession; mats laid before the guest on her dais ----------
  {
    const X = ST.fiji, nW = M.FIJI.women, z = 0.6, gap = 0.9;
    ground(root, { at: [X, 0, 0], w: 13, d: 6, name: "El terreno ceremonial" });
    const gg = asm('guest', root, { title: "La invitada de honor", sub: `Reina Isabel II, ${M.FIJI.year}` });
    part(gg, box(1.8, 0.3, 1.8, 0.03), { pal: 'base', tone: 'lo', name: "Estrado", pos: [X + 4.9, 0.15, z] });
    for (const [dx, dz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) part(gg, cyl(0.05, 2.6, 10), { pal: 'paper', tone: 'lo', name: "Poste del techo", pos: [X + 4.9 + dx, 1.6, z + dz] });
    part(gg, box(2.0, 0.12, 2.0, 0.03), { pal: 'paper', tone: 'lo', name: "Cabina", pos: [X + 4.9, 2.95, z] });
    part(gg, box(0.7, 0.45, 0.7, 0.04), { pal: 'blue', tone: 'lo', name: "Asiento", pos: [X + 5.0, 0.52, z] });
    part(gg, box(0.12, 0.9, 0.7, 0.03), { pal: 'blue', tone: 'lo', name: "Respaldo del asiento", pos: [X + 5.35, 1.0, z] });
    const q = mannequin(gg, { at: [X + 5.0, 0.32, z], s: 1.6, pal: 'blue', name: "La invitada" }); pose(q, { sit: 1 }); q.group.rotation.y = -Math.PI / 2;
    const wg = asm('women', root, { title: "Las que ofrecen", sub: "mujeres en procesión, con cantos y aceite perfumado" });
    const women = Array.from({ length: nW }, () => {
      const m = mannequin(wg, { s: 1.6, name: "Mujer que ofrece" }); m.group.rotation.y = Math.PI / 2;
      part(m.pelvis, cyl(0.32 * m.k, 0.5 * m.k, 16, 0.17 * m.k), { pal: 'base', tone: 'mid', name: "Presentadora: falda de fibra (liku)", pos: [0, -0.2 * m.k, 0] }).userData.home = null;
      return m;
    });
    // the masi: a long length of bark cloth, painted in dark bands of small motifs, held overhead by the line of women
    const mg = asm('masi', root, { title: "Masi: tela de corteza", sub: "una pieza larga que lleva la fila de mujeres" });
    const masi = new THREE.Group(); mg.add(masi);
    const ML = gap * (nW - 1) + 0.6;
    part(masi, box(ML, 0.04, 0.7, 0.01), { pal: 'red', tone: 'mid', name: "Masi (tela de corteza de Fiyi)" }).userData.home = null;
    for (let k = 0; k < 9; k++) part(masi, box(0.12, 0.02, 0.66, 0.005), { pal: 'ink', tone: 'mid', name: "Masi: una banda pintada", pos: [-ML / 2 + 0.3 + (ML - 0.6) * k / 8, 0.03, 0] }).userData.home = null;
    for (const sz of [-1, 1]) part(masi, box(ML, 0.02, 0.05, 0.005), { pal: 'ink', tone: 'mid', name: "Masi: borde pintado", pos: [0, 0.03, sz * 0.3] }).userData.home = null;
    ownAll(masi);
    const tg = asm('mats', root, { title: "Esteras de pandano", sub: "finamente tejidas, apiladas ante la invitada" });
    const mats = Array.from({ length: 5 }, (_, k) => { const m = part(tg, box(1.1, 0.07, 0.8, 0.02), { pal: 'red', tone: 'mid', name: "Estera de pandano", pos: [X + 3.4, 0.04 + 0.08 * k, z], rot: [0, 0.1 * (k % 2 ? 1 : -1), 0] }); m.userData.home = null; return m; });
    labels.push(mark("masi (tela de corteza)", () => masi.position.clone().add(V(0, 0.5, 0))), mark('mats', () => V(X + 3.4, 0.9, z + 0.5)), mark("invitada de honor", () => V(X + 4.9, 3.4, z), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'fiji'), w = M.walkU(u), lay = M.layU(u), head = X - 1.6 + 3.6 * w;
      women.forEach((m, k) => {
        const x = head - gap * k, st = w < 0.999 ? 0.35 * Math.sin(TAU * 16 * u + k) : 0;
        m.group.position.set(x, 0, z);
        pose(m, { step: st, armL: 2.9 * (1 - lay), armR: 2.9 * (1 - lay), foreL: 0.2, foreR: 0.2 });
      });
      // the masi spans the line overhead, then is laid down along the path
      const x0 = head - gap * (nW - 1) - 0.3, hy = 1.6 * 1.45 * (1 - lay) + 0.04;
      masi.position.set(x0 + ML / 2, hy, z - 0.9 * lay); fadeAll(masi, 1 - smooth(0.93, 1, u));
      mats.forEach((m, k) => { m.visible = lay > (k + 0.5) / mats.length; });
    });
  }

  // ---------- 9.3 Nan Madol: Nandauwas raised course by course: an outer and an inner enclosure of basalt columns crossed like
  // logs, coral rubble between, the corners sweeping up, each wall open on the canal side, the tomb at the centre ----------
  {
    const X = ST.madol, C = M.MADOL.courses, UPC = M.MADOL.rise, r = 0.12, hC = 2 * r * 0.95;
    ground(root, { at: [X, 0, 0], w: 12, d: 11, name: "Plataforma del arrecife" });
    part(root, box(11.6, 0.06, 1.2, 0.02), { pal: 'base', tone: 'faint', name: "Canal de marea", pos: [X, 0.03, 4.9] });
    part(root, box(8.2, 0.3, 8.2, 0.05), { pal: 'base', tone: 'lo', name: "El islote: una plataforma de basalto y coral", pos: [X, 0.15, 0] });
    // each wall: a square ring of side L and thickness T, its courses alternating headers (across) and stretchers (along);
    // above the wall's height, courses go on only near the corners, each shorter, so the corners sweep up; a door on the front
    const logs = [], fill = [];
    const ring = (L, T, nC, { from = 0, door = 0 } = {}) => {
      for (let c = 0; c < nC + UPC; c++) {
        const yy = 0.3 + r + c * hC, cc = c + from, corner = c >= nC, cw = 1.5 - 0.35 * (c - nC);   // corner reach above the wall
        const keep = (t, side) => (!corner || Math.abs(t) > L / 2 - cw) && !(side === 0 && door && Math.abs(t) < door / 2);
        for (let side = 0; side < 4; side++) {
          const ang = side * Math.PI / 2, ax = V(Math.cos(ang), 0, -Math.sin(ang)), nx = V(Math.sin(ang), 0, Math.cos(ang));   // along the side, outward
          const mid = nx.clone().multiplyScalar(L / 2 - T / 2);
          if (c % 2 === 0) { const n = Math.round(L / 0.42); for (let i = 0; i < n; i++) { const t = -L / 2 + (i + 0.5) * L / n; if (keep(t, side)) logs.push({ c: cc, p: mid.clone().addScaledVector(ax, t).setY(yy), dir: nx, len: T }); } }
          else {
            const n = Math.max(4, Math.round(L / 0.9));
            for (const o of [-1, 1]) for (let i = 0; i < n; i++) { const t = -L / 2 + (i + 0.5) * L / n; if (keep(t, side)) logs.push({ c: cc, p: mid.clone().addScaledVector(nx, o * (T / 2 - r)).addScaledVector(ax, t).setY(yy), dir: ax, len: L / n - 0.04 }); }
            for (let i = 0; i < n; i++) { const t = -L / 2 + (i + 0.5) * L / n; if (keep(t, side) && Math.abs(t) < L / 2 - T / 2) fill.push({ c: cc, p: mid.clone().addScaledVector(ax, t).setY(yy), ax, w: L / n, d: T - 4 * r }); }
          }
        }
      }
    };
    ring(7.4, 1.0, C, { door: 1.4 }); ring(3.8, 0.7, C / 2 + 1, { from: 1, door: 0.9 });
    // steps up to the doors from the canal
    for (let k = 0; k < 3; k++) part(root, box(1.4, 0.12, 0.35, 0.02), { pal: 'base', tone: 'lo', name: "Escalones desde el canal", pos: [X, 0.36 + 0.12 * k, 4.0 - 0.3 * k] });
    const bg = asm('basalt', root, { title: "Columnas de basalto", sub: "prismas naturales, colocados a soga y a tizón" });
    const Q = new THREE.Quaternion(), S3 = V();
    logs.sort((a, b) => a.c - b.c); fill.sort((a, b) => a.c - b.c);
    const im = many(bg, cyl(r, 1, 6), 'red', logs.map(l => MX(l.p, Q.setFromUnitVectors(UP, l.dir).clone(), S3.set(1, l.len, 1).clone())), { name: "Columna de basalto (un prisma natural)" });
    const cg = asm('coral', root, { title: "Escombros de coral", sub: "que rellenan el núcleo de los muros" });
    const fm = many(cg, box(1, 1, 1, 0.02), 'blue', fill.map(f => MX(f.p, Q.setFromUnitVectors(V(1, 0, 0), f.ax).clone(), V(f.w, hC * 0.9, f.d))), { name: "Relleno de escombros de coral", tone: 'lo' });
    im.position.x = fm.position.x = X;
    // the tomb: a sunken chamber roofed with basalt columns laid across it
    const kg = asm('tomb', root, { title: "La tumba central", sub: "una cámara techada con columnas de basalto" });
    part(kg, box(1.3, 0.5, 1.0, 0.04), { pal: 'dark', tone: 'mid', name: "Cámara funeraria", pos: [X, 0.55, 0] });
    for (let k = 0; k < 7; k++) part(kg, cyl(0.08, 1.5, 6).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Techo de columnas de basalto", pos: [X - 0.6 + 0.2 * k, 0.88, 0], ex: [0, 0.5 + 0.05 * k, 0] });
    let course = 0;
    labels.push(mark("columnas de basalto", () => V(X - 3.6, 0.6 + Math.min(course, C) * hC, 3.9)), mark("relleno de coral", () => course > 2 ? V(X + 3.5, 0.6 + Math.min(course, C) * hC, -1) : null, 'axis'),
      mark('tomb', () => V(X, 1.3, 0), 'axis'), mark("esquinas curvadas hacia arriba", () => course > C + 1 ? V(X - 3.7, 0.5 + (C + UPC) * hC + 0.3, -3.7) : null, 'axis'),
      mark("entrada desde el canal", () => V(X + 1.6, 0.6, 4.6), 'axis'), { ...mark('', () => V(X - 4.5, 0.2, 4.6), 'board'), text: () => `hilada ${Math.min(Math.ceil(course * C / (C + UPC)), C)} de ${C}` });
    ups.push(s => {
      course = M.buildU(M.U(s, 'madol')) * (C + UPC);
      im.count = logs.filter(l => l.c < course).length; fm.count = fill.filter(f => f.c < course).length;
    });
  }

  // ---------- 9.3 the moai: seven on their ahu with their backs to the sea, four with pukao (Ahu Nau Nau); one more 'walked'
  // upright toward it, rocked side to side by ropes ----------
  {
    const X = ST.moai, z = 1.8, AL = 15;
    ground(root, { at: [X, 0, 0], w: 18, d: 9, name: "Rapa Nui" });
    const sea = asm('sea', root, { title: "El mar", sub: "detrás del ahu: los moai miran hacia el interior" });
    part(sea, box(18, 0.06, 1.8, 0.02), { pal: 'blue', tone: 'lo', name: "El mar", pos: [X, 0.03, -4.2] });
    const ag = asm('ahu', root, { title: "El ahu", sub: "una plataforma de piedra; los moai se yerguen sobre ella, de espaldas al mar" });
    stepped(ag, [[AL, 1.7, 0.45], [AL - 0.4, 1.4, 0.35]], { at: [X + 1.5, 0, -2.3], pal: 'base', name: "Ahu (plataforma de piedra ensamblada)" });
    // the paved ramp sloping down on the landward side, in front of the statues
    part(ag, extrude([[0, 0], [1.9, 0], [0, 0.45]], AL - 0.6).rotateY(-Math.PI / 2), { pal: 'base', tone: 'lo', name: "Ahu: la rampa pavimentada del lado de tierra firme", pos: [X + 1.5, 0, -1.45] });
    // a moai as solids, from its profile: a flat back, the head about as tall as the body, a heavy brow over deep sockets,
    // a long concave nose, pursed lips and a jutting chin, long ears, arms carved close to the sides, hands meeting at the
    // belly, the body ending at the hips; a cylinder of red scoria (pukao) on some
    const G = {
      body: extrude([[-0.32, 0], [0.34, 0], [0.37, 0.5], [0.33, 0.95], [0.26, 1.25], [0.16, 1.38], [-0.26, 1.38], [-0.31, 0.9]], 1.05).rotateY(-Math.PI / 2),
      head: extrude([[-0.27, 1.2], [-0.27, 2.86], [-0.2, 3.0], [0.22, 3.0], [0.32, 2.88], [0.32, 2.8], [0.22, 2.7], [0.22, 2.05], [0.3, 1.92], [0.24, 1.8], [0.37, 1.62], [0.2, 1.45], [0.08, 1.2]], 0.82).rotateY(-Math.PI / 2),
      nose: extrude([[0.2, 2.72], [0.44, 2.04], [0.38, 1.96], [0.2, 1.98]], 0.32).rotateY(-Math.PI / 2),
      socket: box(0.26, 0.13, 0.04, 0.02), lips: box(0.4, 0.05, 0.05, 0.02),
      ear: box(0.08, 0.95, 0.2, 0.03), arm: box(0.08, 1.0, 0.2, 0.03), hand: box(0.36, 0.07, 0.08, 0.02), pukao: cyl(0.36, 0.4, 24, 0.4),
    };
    const moai = (parent, { pal = 'paper', s = 1, pukao = false, name = "Moai" } = {}) => {
      const g = new THREE.Group(); g.scale.setScalar(s); parent.add(g);
      const o = { pal, tone: 'mid' };
      part(g, G.body, { ...o, name: `${name}: cuerpo, que termina en las caderas` });
      part(g, G.head, { ...o, name: `${name}: cabeza, con la ceja pesada y la barbilla saliente` });
      part(g, G.nose, { ...o, name: `${name}: nariz larga` });
      for (const sx of [-1, 1]) {
        part(g, G.socket, { pal: 'dark', tone: 'mid', name: `${name}: cuenca del ojo, profunda bajo la ceja`, pos: [sx * 0.21, 2.63, 0.22] });
        part(g, G.ear, { ...o, name: `${name}: oreja larga`, pos: [sx * 0.43, 2.25, -0.02] });
        part(g, G.arm, { ...o, name: `${name}: brazo, pegado al costado`, pos: [sx * 0.54, 0.85, 0.05], rot: [-0.25, 0, 0] });
        part(g, G.hand, { ...o, name: `${name}: mano, con los dedos que se juntan en el vientre`, pos: [sx * 0.3, 0.3, 0.35] });
      }
      part(g, G.lips, { pal: 'dark', tone: 'mid', name: `${name}: labios fruncidos`, pos: [0, 1.86, 0.29] });
      if (pukao) part(g, G.pukao, { pal: 'dark', tone: 'mid', name: "Pukao (moño de escoria roja)", pos: [0, 3.2, -0.04] });
      g.traverse(m => { if (m.isMesh) m.userData.home = null; });
      return g;
    };
    const HS = [1.0, 0.95, 1.05, 1.0, 0.92, 1.0, 0.9];   // the seven differ a little in height
    for (let k = 0; k < M.MOAI.ahu; k++) { const m = moai(ag, { s: HS[k], pukao: [1, 2, 3, 5].includes(k), name: "Moai sobre su ahu" }); m.position.set(X + 1.5 + (k - 3) * 1.95, 0.8, -2.3); }
    const wg = asm('walker', root, { title: "Un moai que “camina”", sub: "mecido de lado a lado y hacia adelante con cuerdas" });
    const walker = new THREE.Group(); wg.add(walker);
    const w = moai(walker, { pal: 'red', s: 0.85, name: "Moai en traslado" }); w.rotation.y = Math.PI / 2;
    const ropes = [0, 1, 2].map(() => rod(wg, { r: 0.025, pal: 'red', tone: 'hi', name: "Cuerda" }));
    // the rope teams: six people to a rope, each a small body and head
    const crews = [0, 1, 2].map(() => { const g = new THREE.Group(); wg.add(g); for (let i = 0; i < 6; i++) { part(g, cyl(0.1, 0.55, 10, 0.13), { pal: 'paper', tone: 'mid', name: "Equipo de cuerdas", pos: [-0.3 * i, 0.28, 0] }).userData.home = null; part(g, new THREE.SphereGeometry(0.09, 10, 8), { pal: 'paper', tone: 'mid', name: "Equipo de cuerdas", pos: [-0.3 * i, 0.65, 0] }).userData.home = null; } return g; });
    labels.push(mark('ropes', () => walker.position.clone().add(V(0.6, 2.8, -1.3))), mark('ahu', () => V(X + 1.5 + 6.5, 1.0, -1.2), 'axis'), mark("el mar detrás", () => V(X + 7.0, 0.3, -4.2), 'axis'),
      mark("mira hacia el interior", () => V(X + 1.5 + 3.9, 4.3, -2.0), 'axis'), mark('pukao', () => V(X + 1.5 - 3.9, 4.4, -2.3), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'moai'), p = M.walkM(u), rock = Math.sin(TAU * M.MOAI.steps * p);
      walker.position.set(X - 7 + 7.5 * p, 0, z); walker.rotation.set(0.12 * rock, 0.18 * rock, 0);
      walker.visible = ends(u) > 0.02;
      const top = V(0, 2.2, 0).applyEuler(walker.rotation).add(walker.position);
      const anchors = [V(1.6, 0.5, -2.0), V(1.6, 0.5, 2.0), V(-2.2, 0.5, 0)].map((a, k) => a.add(walker.position).add(V(0, 0, k < 2 ? -0.3 * (k ? -rock : rock) : 0)));
      ropes.forEach((r, k) => { setRod(r, top, anchors[k]); r.visible = walker.visible; });
      crews.forEach((c, k) => { c.position.copy(anchors[k]).setY(0); c.rotation.y = Math.atan2(-(anchors[k].z - walker.position.z), anchors[k].x - walker.position.x); c.visible = walker.visible; });
    });
  }

  // ---------- 9.3 malagan: carved behind a screen, unveiled in a display house, danced before, then let go ----------
  // the display: tall openwork figures (a standing ancestor, arms out, a bird on its head and a fish below, all inside a
  // pierced frame) and a horizontal frieze of fish; the tatanua mask: a pale face with shell eyes, bared teeth, side
  // panels, and a crest of fibre down the middle, the head shorn on one side
  {
    const X = ST.malagan;
    ground(root, { at: [X, 0, 0], w: 12, d: 7, name: "El claro" });
    const hg = asm('house', root, { title: "La casa de exhibición", sub: "construida para la ceremonia, abierta a la vista en la presentación" });
    part(hg, box(5.4, 3.2, 0.12, 0.02), { pal: 'base', tone: 'lo', name: "Muro del fondo de hojas", pos: [X, 1.6, -1.2] });
    for (const x of [-2.7, 2.7]) part(hg, box(0.14, 3.4, 0.14, 0.02), { pal: 'paper', tone: 'mid', name: "Poste", pos: [X + x, 1.7, 0.6] });
    gable(hg, { at: [X, 3.4, 0], w: 6.2, d: 2.4, h: 1.0, pal: 'base', tone: 'mid', name: "Techo de paja", ex: [0, 0.8, 0] }).rotation.y = Math.PI / 2;
    hg.children[hg.children.length - 1].rotation.y = 0;
    const screen = own(part(hg, box(5.6, 3.0, 0.08, 0.02), { pal: 'paper', tone: 'lo', name: "Biombo de hojas que oculta las tallas", pos: [X, 1.6, 0.7] }), 0.35); screen.userData.home = null;
    const mg = asm('malagan', root, { title: "Las tallas malagan", sub: "talladas para una sola ceremonia, en memoria de los muertos" });
    const o = { pal: 'red', tone: 'mid' };
    // a tall openwork figure, h high, its parts in a group whose base is at y = 0
    const figure = (x, h, nm) => {
      const g = new THREE.Group(); g.position.set(X + x, 0.1, -0.9); mg.add(g);
      const w = 0.62, holes = [0.18, 0.4, 0.62, 0.8].flatMap(v => [oval(-0.17, v * h, 0.08, 0.06 * h, 10), oval(0.17, v * h, 0.08, 0.06 * h, 10)]);
      part(g, extrude([[-w / 2, 0], [w / 2, 0], [w / 2, h * 0.9], [0, h], [-w / 2, h * 0.9]], 0.08, holes), { ...o, name: `${nm}: el marco calado (trabajo de calado)`, pos: [0, 0, -0.08] });
      part(g, box(0.26, 0.4 * h, 0.16, 0.05), { ...o, name: `${nm}: el cuerpo del ancestro`, pos: [0, 0.48 * h, 0.06] });
      part(g, box(0.3, 0.13 * h, 0.2, 0.06), { ...o, name: `${nm}: la cabeza del ancestro`, pos: [0, 0.75 * h, 0.06] });
      for (const sx of [-1, 1]) {
        part(g, new THREE.SphereGeometry(0.04, 10, 8), { pal: 'paper', tone: 'hi', name: `${nm}: ojo de concha de caracol marino`, pos: [sx * 0.07, 0.76 * h, 0.17] });
        part(g, box(0.5, 0.06, 0.08, 0.02), { ...o, name: `${nm}: brazo extendido`, pos: [sx * 0.3, 0.6 * h, 0.08], rot: [0, 0, sx * 0.25] });
        part(g, box(0.08, 0.2 * h, 0.1, 0.02), { ...o, name: `${nm}: pierna`, pos: [sx * 0.08, 0.18 * h, 0.06] });
      }
      part(g, extrude([[-0.3, 0], [0.3, 0.08], [0.1, 0.1], [0.05, 0.22], [-0.05, 0.1], [-0.3, 0.05]], 0.1), { ...o, name: `${nm}: ave en la cabeza`, pos: [0, 0.82 * h, 0.08] });
      part(g, extrude([[-0.28, 0], [0.12, 0.08], [0.28, 0.16], [0.28, -0.16], [0.12, -0.08]], 0.08), { ...o, name: `${nm}: pez`, pos: [0, 0.06 * h, 0.1] });
      return g;
    };
    const frieze = () => {
      const g = new THREE.Group(); g.position.set(X, 3.0, -0.9); mg.add(g);
      const fish = (cx, s) => [[cx - 0.45 * s, 0], [cx, 0.14], [cx + 0.3 * s, 0.05], [cx + 0.45 * s, 0.14], [cx + 0.45 * s, -0.14], [cx + 0.3 * s, -0.05], [cx, -0.14]];
      part(g, extrude([[-2.2, -0.25], [2.2, -0.25], [2.2, 0.25], [-2.2, 0.25]], 0.1, [-1.5, -0.5, 0.5, 1.5].map((c, k) => fish(c, k % 2 ? 1 : -1))), { ...o, name: "Friso horizontal: peces calados" });
      return g;
    };
    const carv = [[-1.6, 2.4, "Figura malagan, calada"], [0, 2.8, "Figura malagan, calada (la central)"], [1.6, 2.4, "Figura malagan, calada"]].map(([x, h, nm]) => ({ g: figure(x, h, nm), h }));
    carv.push({ g: frieze(), h: 0.5, frieze: true });
    for (const c of carv) { ownAll(c.g); c.g.traverse(m => { if (m.isMesh) m.userData.home = null; }); }
    const dg = asm('tatanua', root, { title: "Máscara tatanua, bailada", sub: "madera, fibra y concha, que lleva un bailarín" });
    const b = { pal: 'blue', tone: 'hi' };
    const dancers = [-1.4, 1.4].map(x => {
      const m = mannequin(dg, { at: [X + x, 0, 2.0], s: 1.7, pal: 'paper', name: "Bailarín" }), k = m.k, add = (geo, nm, pos, pal = 'blue') => { part(m.neck, geo, { pal, tone: 'hi', name: `Máscara tatanua: ${nm}`, pos }).userData.home = null; };
      add(box(0.24 * k, 0.3 * k, 0.24 * k, 0.08 * k), 'the face', [0, 0.13 * k, 0.03 * k]);
      add(box(0.06 * k, 0.24 * k, 0.4 * k, 0.03 * k), 'the crest of fibre, down the middle', [0.02 * k, 0.33 * k, -0.02 * k]);
      add(box(0.02 * k, 0.26 * k, 0.12 * k, 0.01 * k), 'side panel', [-0.13 * k, 0.1 * k, 0.04 * k]); add(box(0.02 * k, 0.26 * k, 0.12 * k, 0.01 * k), 'side panel', [0.13 * k, 0.1 * k, 0.04 * k]);
      for (const sx of [-1, 1]) add(new THREE.SphereGeometry(0.035 * k, 10, 8), 'eye of shell (opercula)', [sx * 0.06 * k, 0.17 * k, 0.15 * k], 'paper');
      add(box(0.12 * k, 0.03 * k, 0.02 * k, 0.005 * k), 'bared teeth', [0, 0.05 * k, 0.16 * k], 'paper');
      return m;
    });
    let st = '';
    labels.push(mark("tallas malagan", () => V(X, 3.6, -0.5)), mark('openwork', () => V(X + 2.6, 1.6, -0.6), 'axis'), mark("máscara tatanua", () => dancers[1].group.position.clone().add(V(0.6, 2.0, 0))), { ...mark('', () => V(X - 4.6, 0.2, 3.0), 'board'), text: () => st });
    ups.push(s => {
      const u = M.U(s, 'malagan'), A = M.MAL; st = M.malStage(u);
      const carve = smooth(...A.carve, u), rev = smooth(...A.reveal, u), gone = smooth(...A.gone, u), dance = smooth(A.dance[0], A.dance[0] + 0.03, u) * (1 - smooth(A.dance[1] - 0.03, A.dance[1], u));
      carv.forEach(({ g, frieze }, k) => { const t = smooth(k * 0.15, 0.55 + k * 0.15, carve); g.scale.y = Math.max(t, 1e-3); if (frieze) g.scale.x = Math.max(t, 1e-3); fadeAll(g, (1 - gone) * (t > 0.01 ? 1 : 0)); });
      screen.position.y = 1.6 - 3.2 * rev; fade(screen, 0.35 * (1 - rev) + 0.35 * smooth(0.95, 1, u));
      screen.position.y = rev > 0.999 && u > 0.95 ? 1.6 : screen.position.y;
      dancers.forEach((m, k) => { const bb = Math.sin(TAU * 10 * u + k * Math.PI); m.group.visible = dance > 0.02; m.group.position.y = 0.05 * Math.abs(bb); pose(m, { step: 0.3 * bb, armL: 0.6 + 0.4 * bb, armR: 0.6 - 0.4 * bb, foreL: 0.8, foreR: 0.8, hip: 0.06 * bb }); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
