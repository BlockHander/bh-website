// The figure for Africa, 1100–1980 CE: one scene per page along +x, the camera flying between them. Each work is built
// as a paper model at its own proportions (sizes in model.js): the mosque's plan and its three towers, the plaque's
// figures in relief, the stool's saddle seat, each carved figure's pose and canon, each mask's face and coiffure.
// Colour code. The cover (Africa): each work's home region is a pin that rises when the clock reaches its date, red
// once it has. Djenné: red the fresh mud the town plasters on each spring, blue the Bani's flood held off by the
// platform. The Benin plaque: red the chief, blue the warriors, paper the attendants (scale by rank). The Golden Stool:
// red the stool, blue the stool it rests on. The ndop: red the king's emblem (ibol, a drum), blue the head's share of the
// figure. The nkisi: red the nails, blue the medicine pack and its mirror. Pwo: red the scarification, blue the fibre
// coiffure; Ikenga: red the ram's horns, blue the knife. Aka: red the beaded triangles, blue the elephant's ears. The
// veranda post: red the senior wife, blue the king; a ghost block is the wood carved away. Mblo: red the mask, blue the
// woman it portrays. Sowei: red the neck rings, blue the water. Lukasa: red the reader's path, blue the large beads in their rings.
// Byeri: red the guardian figure, blue the bark box of relics. Great Zimbabwe: red the conical tower, paper the wall
// rising course by course. Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V, TONE } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { hexMap } from '../maps.js';
import { ground, walls, mannequin, pose, grow } from '../art.js';
import { work } from '../works.js';
import * as M from './model.js';

export const ST = { map: 0, djenne: 60, benin: 88, stool: 108, ndop: 126, nkisi: 142, pwo: 160, ikenga: 180, aka: 196, olowe: 214, mblo: 236, sowei: 254, lukasa: 270, byeri: 288, zimbabwe: 310 };
const TAU = 2 * Math.PI;
const { smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const T1 = V(), T2 = V(), UP = V(0, 1, 0), M4 = new THREE.Matrix4(), QQ = new THREE.Quaternion(), EE = new THREE.Euler();
// seeded PRNGs, for the nails' and beads' places: the same every build
let seed = 7;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
// fade a scene's moving things in and out at its run's ends, so the loop closes without a jump
const ends = (u, a = 0.04, b = 0.94) => smooth(0, a, u) * (1 - smooth(b, 1, u));
const two = m => { m.material = m.material.clone(); m.material.side = THREE.DoubleSide; return m; };
const ghost = (pal, o) => shadeMat(pal, { opacity: o });

// ---------- carving helpers: the shapes the figures and masks are cut from ----------
// an ellipsoid (a head, a breast, a bead), r scaled by sx, sy, sz
const ell = (r, sx = 1, sy = 1, sz = 1, w = 24, h = 16) => new THREE.SphereGeometry(r, w, h).scale(sx, sy, sz);
// a turned solid from a profile of [radius, height] points, bottom first (a torso, a stool, a cap); sz flattens it front to back
const lathe = (g, prof, { sz = 1, seg = 32, ...o } = {}) => part(g, new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), seg).scale(1, 1, sz), o);
// a limb between two points, tapering from r0 to r1
function limb(g, a, b, r0, r1 = r0, o = {}) {
  const A = V(...a), d = V(...b).sub(A), len = d.length();
  const m = part(g, cyl(r0, len, 16, r1), { ...o, pos: A.clone().addScaledVector(d, 0.5).toArray() });
  m.quaternion.setFromUnitVectors(UP, d.normalize()); return m;
}
// a tube along a smooth path, tapering from r0 to r1: a ram's horn, a tusk, a horn blown
function horn(g, pts, r0, r1, o = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => V(...p))), n = 40, rad = 12;
  const geo = new THREE.TubeGeometry(c, n, 1, rad, false), p = geo.attributes.position, P = V(), C = V();
  for (let i = 0; i <= n; i++) {
    c.getPointAt(i / n, C); const r = r0 + (r1 - r0) * i / n;
    for (let j = 0; j <= rad; j++) { const k = i * (rad + 1) + j; P.fromBufferAttribute(p, k).sub(C).multiplyScalar(r).add(C); p.setXYZ(k, P.x, P.y, P.z); }
  }
  geo.computeVertexNormals(); return part(g, geo, o);
}
// many fixed copies of one shape (pinnacles, toron, beads, rosettes): rows [x, y, z, rx, ry, rz, sx, sy, sz] or matrices
function inst(parent, geo, rows, { pal = 'paper', tone = 'mid', name } = {}) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), Math.max(rows.length, 1));
  rows.forEach((r, i) => m.setMatrixAt(i, r.isMatrix4 ? r : M4.compose(V(r[0], r[1], r[2]), QQ.setFromEuler(EE.set(r[3] || 0, r[4] || 0, r[5] || 0)), V(r[6] ?? 1, r[7] ?? r[6] ?? 1, r[8] ?? r[6] ?? 1))));
  m.count = rows.length;
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.frustumCulled = false; parent.add(m); return m;
}
// a mask's face: the front half of an ellipsoid, a thin shell facing +z; chin > 0 narrows the lower half to a point
function faceGeo(r, sx, sy, sz, chin = 0) {
  const g = new THREE.SphereGeometry(r, 36, 24, 0, Math.PI).scale(sx, sy, sz), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / (r * sy); if (y < 0) p.setX(i, p.getX(i) * (1 + chin * y)); }
  g.computeVertexNormals(); return g;
}
const face = (g, { r = 0.5, sx = 0.8, sy = 1.2, sz = 0.6, chin = 0, pal = 'paper', tone = 'mid', name = "Cara", pos = [0, 0, 0], ex = [0, 0, 0] } = {}) =>
  two(part(g, faceGeo(r, sx, sy, sz, chin), { pal, tone, name, pos, ex }));
// the face's surface depth at (x, y) (its own frame): where the eyes, nose and marks sit on it
const faceZ = (r, sx, sy, sz, chin = 0) => (x, y) => { const yy = y / (r * sy), xx = x / (r * sx * (1 + chin * Math.min(yy, 0))); return r * sz * Math.sqrt(Math.max(1 - xx * xx - yy * yy, 0)); };
// a scene's turntable: a low drum the object stands on, and the group that turns
function turntable(root, X, { r = 1.6, name = "Pedestal" } = {}) {
  part(root, cyl(r, 0.2, 48), { pal: 'base', tone: 'lo', name, pos: [X, 0.1, 0] });
  const g = new THREE.Group(); g.position.set(X, 0.2, 0); root.add(g); return g;
}
// an Asante stool (dwa), centred on its own middle: a stepped base, a waisted central column with four corner posts, and
// the saddle seat, its ends curving up (a side profile extruded through the depth)
function stool(g, { w = 1.4, d = 0.7, h = 1.2, pal = 'paper', tone = 'mid', name = "Taburete" } = {}) {
  const y0 = -h / 2, bh = 0.16 * h, t = 0.1 * h, lift = 0.2 * h, a = w / 2, sb = y0 + h - lift - t;
  part(g, box(w * 0.8, bh * 0.55, d, 0.02), { pal, tone, name: `${name}: base`, pos: [0, y0 + bh * 0.275, 0] });
  part(g, box(w * 0.66, bh * 0.45, d * 0.82, 0.02), { pal, tone, name: `${name}: base`, pos: [0, y0 + bh * 0.775, 0] });
  const s = new THREE.Shape(); s.moveTo(-a, lift); s.quadraticCurveTo(0, -lift, a, lift); s.lineTo(a, lift + t); s.quadraticCurveTo(0, t - lift, -a, lift + t); s.lineTo(-a, lift);
  part(g, new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1, curveSegments: 24 }).translate(0, 0, -d / 2), { pal, tone, name: `${name}: asiento de la silla`, pos: [0, sb, 0] });
  const ch = sb - (y0 + bh);
  lathe(g, [[d * 0.24, 0], [d * 0.17, ch * 0.3], [d * 0.14, ch * 0.5], [d * 0.17, ch * 0.7], [d * 0.24, ch]], { pal, tone, name: `${name}: columna central`, pos: [0, y0 + bh, 0] });
  for (const f of [0.3, 0.7]) part(g, new THREE.TorusGeometry(d * 0.165, d * 0.03, 8, 24).rotateX(Math.PI / 2), { pal, tone, name: `${name}: banda de la columna`, pos: [0, y0 + bh + ch * f, 0] });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const x = sx * a * 0.55, top = sb + lift * 0.3; limb(g, [x, y0 + bh, sz * d * 0.3], [x * 1.05, top, sz * d * 0.3], d * 0.05, d * 0.05, { pal, tone, name: `${name}: poste de esquina` }); }
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover: the unit's fourteen works, each rising in its home region when the clock reaches its date ----------
  {
    const map = hexMap(root, 'africa', { at: [ST.map, 0, 0], width: 40, name: "Tierra" });
    const pins = Object.entries(M.SITE).map(([n, [lo, la]]) => {
      const w = work(+n), g = asm(`w${n}`, root, { title: w.title, sub: `${w.culture || w.place} · ${w.date}` });
      return { n: +n, w, pin: map.pin(g, lo, la, { pal: 'red', name: w.title, s: 1.4 }) };
    });
    let year = M.MAP.from;
    // the label's offset from its pin [x, z]: West Africa and the Congo basin are crowded
    const NUDGE = { 167: [1.6, 0.4], 168: [0, -0.7], 169: [-0.6, 0.9], 170: [-1.2, 0.7], 171: [1.0, -0.6], 172: [-1.7, 0], 173: [-1.4, 0.6], 174: [-1.4, -0.4], 175: [-1.4, 0], 176: [0.3, 1.5], 177: [1.4, 0], 178: [1.6, -0.5], 179: [1.4, 0.4], 180: [-0.4, -0.8] };
    labels.push(...pins.map(({ n, w }) => mark(`${n}. ${M.SITE[n][2]}`, () => year >= w.y[0] ? map.P(M.SITE[n][0], M.SITE[n][1], 0.9).add(V(NUDGE[n][0], 0, NUDGE[n][1])) : null, 'axis')),
      { ...mark('', () => map.P(-12, -24, 0.2), 'board'), text: () => `${year} CE` });
    ups.push(s => {
      year = M.mapYear(M.U(s, 'map'));
      for (const p of pins) grow(p.pin, smooth(p.w.y[0] - 15, p.w.y[0] + 15, year));
      map.flush();
    });
  }

  // ---------- 6.1 Djenné: the mosque on its platform; the spring replastering and the autumn flood ----------
  // plan: the qibla wall faces east (+z, the market), north is +x; the prayer hall behind the qibla wall, the courtyard
  // west of it, the main entrance on the north side. Drawn at 0.12 per metre; the platform's height ×1.6 to read.
  {
    const X = ST.djenne, k = 0.12, D = M.DJENNE, S = D.side * k, P = D.plat * k * 1.6;
    ground(root, { at: [X, 0, 0], w: S + 9, d: S + 7, name: "Djenné: la plaza del mercado" });
    const fg = asm('flood', root, { title: "El Bani crecido", sub: "la temporada de lluvias convierte Djenné en una isla" });
    const flood = part(fg, box(S + 8.6, 0.06, S + 6.6, 0.02), { pal: 'blue', tone: 'lo', name: "Aguas de la crecida del Bani", mat: ghost('blue', 0.55) }); flood.userData.home = null;
    const pg = asm('platform', root, { title: "La plataforma", sub: `unos ${D.side} m por lado, ${D.plat} m sobre el mercado` });
    part(pg, box(S, P, S, 0.04), { pal: 'base', tone: 'mid', name: "Plataforma elevada (mantiene la mezquita por encima de la crecida)", pos: [X, P / 2, 0] });
    const HW = D.hall[0] * k, HD = D.hall[1] * k, CD = D.court * k, HH = D.wallH * k, TH = D.towerH * k, fz = S / 2 - 0.7, hz = fz - HD / 2;
    // stairs: two flights up from the market, one on the north to the main entrance
    const stairs = (x, z, dx, dz) => { for (let i = 0; i < 4; i++) part(pg, box(dx ? 0.24 : 1.0, P * (4 - i) / 5, dx ? 1.0 : 0.24, 0.01), { pal: 'base', tone: 'lo', name: "Escalera que sube a la plataforma", pos: [x + dx * (0.12 + 0.24 * i), P * (4 - i) / 10, z + dz * (0.12 + 0.24 * i)] }); };
    stairs(X - 2.4, S / 2, 0, 1); stairs(X + 2.4, S / 2, 0, 1); stairs(X + S / 2, hz, 1, 0);
    const mg = asm('mosque', root, { title: work(168).title, sub: `adobe: ladrillo de barro secado al sol, mortero de barro, revoque de barro` });
    part(mg, box(HW, HH, HD, 0.03), { pal: 'paper', tone: 'mid', name: "Sala de oración (un bosque de pilares de barro en el interior)", pos: [X, P + HH / 2, hz] });
    // the courtyard, walled, west of the hall
    walls(mg, [[-HW / 2, fz - HD], [-HW / 2, fz - HD - CD], [HW / 2, fz - HD - CD], [HW / 2, fz - HD]], { at: [X, P, 0], h: HH * 0.7, t: 0.18, name: "Muro del patio" });
    const pin = [], tor = [], coats = [], cone = new THREE.LatheGeometry([[0, 0], [0.075, 0], [0.072, 0.18], [0.05, 0.32], [0, 0.42]].map(([r, y]) => new THREE.Vector2(r, y)), 10);
    // the three towers of the qibla wall: each a cluster of tall engaged pilasters, the middle one highest, each ending in
    // a cone; an ostrich egg on the top of each tower
    const TX = [-1, 0, 1].map(i => i * HW * 0.31), TD = 0.6;
    for (const [ti, tx] of TX.entries()) {
      const th = TH * (ti === 1 ? 1 : 0.9);
      for (const [dx, w, f] of [[0, 0.4, 1], [-0.3, 0.2, 0.86], [0.3, 0.2, 0.86], [-0.48, 0.16, 0.72], [0.48, 0.16, 0.72]]) {
        const h = th * f, z = fz + TD / 2 - 0.02 - (f < 1 ? 0.05 : 0);
        part(mg, box(w, h, TD, 0.02), { pal: 'paper', tone: 'mid', name: "Torre en el muro de la qibla", pos: [X + tx + dx, P + h / 2, z], ex: [0, 0.4, 0.5] });
        const ps = Math.min(w / 0.16, 1.8); pin.push([X + tx + dx, P + h - 0.02, z, 0, 0, 0, ps]);
        coats.push({ x: X + tx + dx, z, w, d: TD, h });
        if (f === 1) part(mg, ell(0.07, 1, 1.3, 1), { pal: 'paper', tone: 'mid', name: "Huevo de avestruz en el pináculo", pos: [X + tx, P + h + 0.8, z], ex: [0, 0.9, 0.5] });
        for (let y = 0.25 + (w < 0.3 ? 0.11 : 0); y < h - 0.15; y += 0.22) tor.push([X + tx + dx, P + y, z + TD / 2 + 0.1, Math.PI / 2]);
      }
    }
    // the rest of the qibla wall: engaged buttresses rising above the roof as pinnacles, toron between them
    for (let x = -HW / 2 + 0.12; x <= HW / 2 - 0.1; x += 0.36) {
      if (TX.some(t => Math.abs(x - t) < 0.72)) continue;
      part(mg, box(0.14, HH + 0.28, 0.14, 0.02), { pal: 'paper', tone: 'mid', name: "Contrafuerte, que se eleva sobre el techo como pináculo", pos: [X + x, P + (HH + 0.28) / 2, fz + 0.06] });
      pin.push([X + x, P + HH + 0.26, fz + 0.06]);
      for (const [i, y] of [0.22, 0.44, 0.66, 0.88, 1.08].entries()) tor.push([X + x + 0.12 + (i % 2) * 0.12, P + y, fz + 0.12, Math.PI / 2]);
    }
    // pinnacles along the parapets of the hall's sides and the courtyard walls
    for (let x = -HW / 2; x <= HW / 2 + 0.01; x += 0.5) pin.push([X + x, P + HH * 0.7 - 0.02, fz - HD - CD, 0, 0, 0, 0.8]);
    for (const sx of [-1, 1]) {
      for (let z = fz - 0.3; z > fz - HD; z -= 0.45) pin.push([X + sx * HW / 2, P + HH - 0.02, z, 0, 0, 0, 0.8]);
      for (let z = fz - HD - 0.4; z > fz - HD - CD; z -= 0.5) pin.push([X + sx * HW / 2, P + HH * 0.7 - 0.02, z, 0, 0, 0, 0.8]);
    }
    // the main entrance, on the north side: a gate block rising above the wall, a dark doorway, its own pinnacles
    part(mg, box(0.5, HH + 0.45, 1.3, 0.02), { pal: 'paper', tone: 'mid', name: "Entrada norte (la puerta principal)", pos: [X + HW / 2 + 0.2, P + (HH + 0.45) / 2, hz] });
    part(mg, box(0.06, 0.6, 0.4, 0.01), { pal: 'ink', tone: 'mid', name: "Portal", pos: [X + HW / 2 + 0.46, P + 0.3, hz] });
    for (const dz of [-0.5, 0, 0.5]) pin.push([X + HW / 2 + 0.2, P + HH + 0.43, hz + dz]);
    inst(mg, cone, pin, { name: "Pináculo" });
    for (const sx of [-1, 1]) for (const y of [0.35, 0.7]) for (let z = fz - 0.4; z > fz - HD; z -= 0.5) tor.push([X + sx * (HW / 2 + 0.12), P + y, z, 0, 0, Math.PI / 2]);
    inst(mg, cyl(0.025, 0.26, 5), tor, { pal: 'dark', name: "Toron (haces de madera de palma): andamio para el reenlucido" });
    // the replastering: fresh mud spreading up the qibla wall and its towers from the foot
    const cg = asm('plaster', root, { title: "El reenlucido (crépissage)", sub: "cada año, todo el pueblo, antes de las lluvias" });
    const unit = box(1, 1, 1, 0.01);
    const coatWall = part(cg, unit, { pal: 'red', tone: 'hi', name: "Revoque fresco de barro" }); coatWall.userData.home = null;
    coats.push({ wall: true, x: X, z: fz + 0.15, w: HW + 0.04, d: 0.04, h: HH + 0.28 });
    for (const c of coats) { c.m = c.wall ? coatWall : part(cg, unit, { pal: 'red', tone: 'hi', name: "Revoque fresco de barro" }); c.m.userData.home = null; }
    let u0 = 0;
    labels.push(mark("muro de la qibla, frente al mercado", () => V(X, P + TH + 0.9, fz)), mark('platform', () => V(X - S / 2 - 0.6, P, S / 2), 'axis'),
      mark('toron', () => V(X + TX[2] + 1.0, P + TH * 0.6, fz + 0.8), 'axis'), mark("entrada norte", () => V(X + HW / 2 + 0.6, P + HH + 1.0, hz), 'axis'),
      { ...mark('', () => V(X - S / 2 - 1.5, 0.3, S / 2 + 2.6), 'board'), text: () => `${M.monthOf(u0)}${M.plasterU(u0) > 0.02 && M.plasterU(u0) < 0.999 ? ": la crecida" : M.floodU(u0) > 0.5 ? ": la crecida" : ''}` });
    ups.push(s => {
      u0 = M.U(s, 'djenne');
      const p = M.plasterU(u0) * TH, hold = 1 - smooth(0.5, 0.56, u0);   // the fresh coat dries to the wall's colour by June
      for (const c of coats) {
        const h = Math.min(p, c.h); c.m.visible = h > 0.01 && hold > 0.01;
        if (c.m.visible) { c.m.scale.set(c.w + 0.05 * hold - 0.01, h, c.d + 0.05 * hold - 0.01); c.m.position.set(c.x, P + h / 2, c.z); }
      }
      flood.position.set(X, 0.02 + M.floodU(u0) * (P - 0.08), 0); flood.visible = M.floodU(u0) > 0.01;
    });
  }

  // ---------- 6.1 the Benin plaque: the chief, the warriors and the attendants, sized by rank; plaques on a palace pillar ----------
  {
    const X = ST.benin, W = 3.0, H = W * M.PLAQUE.cm / M.PLAQUE.w, z = 0.6;
    ground(root, { at: [X, 0, -0.4], w: 9, d: 6, name: "El patio del palacio" });
    // a wooden pillar of the palace, plaques nailed up in two columns
    const pl = asm('pillar', root, { title: "Un pilar del palacio del Oba", sub: `cubierto de placas de latón; sobreviven unas ${M.PLAQUE.n}` });
    part(pl, box(1.5, 6.4, 0.9, 0.04), { pal: 'dark', tone: 'mid', name: "Pilar de madera del palacio", pos: [X - 2.8, 3.2, -1.6] });
    for (let r = 0; r < 6; r++) for (const c of [-1, 1]) part(pl, box(0.6, 0.75, 0.06, 0.01), { pal: 'base', tone: 'mid', name: "Placa de latón", pos: [X - 2.8 + c * 0.36, 0.7 + r * 0.95, -1.12] });
    // the plaque: a brass board with turned-back flanges, its ground incised with four-petalled rosettes (river leaves)
    const bg = asm('plaque', root, { title: work(169).title, sub: `${work(169).medium} · ${work(169).date} · ${M.PLAQUE.cm} cm de alto` });
    const g = new THREE.Group(); g.position.set(X + 0.8, 0.2, z); g.rotation.y = -0.18; root.add(g);
    part(bg, box(W + 0.3, 0.4, 0.6, 0.03), { pal: 'base', tone: 'lo', name: "Soporte", pos: [X + 0.8, 0.2, z] });
    const parts = [part(g, box(W, H, 0.12, 0.02), { pal: 'paper', tone: 'mid', name: "La placa (latón fundido)", pos: [0, 0.2 + H / 2, 0] })];
    for (const y of [0.2, 0.2 + H]) parts.push(part(g, box(W, 0.08, 0.32, 0.02), { pal: 'paper', tone: 'mid', name: "Reborde (doblado hacia atrás, perforado para clavos)", pos: [0, y, -0.1] }));
    const ros = [];
    for (let i = 0; i < 7; i++) for (let j = 0; j < 9; j++) { const x = (-0.5 + (i + 0.5) / 7) * W, y = 0.2 + (j + 0.5) / 9 * H; for (let q = 0; q < 4; q++) { const a = q * Math.PI / 2 + Math.PI / 4; ros.push([x + 0.07 * Math.cos(a), y + 0.07 * Math.sin(a), 0.07, 0, 0, a - Math.PI / 2, 1, 1.9, 1]); } }
    parts.push(inst(g, new THREE.CylinderGeometry(0.035, 0.035, 0.02, 4).rotateX(Math.PI / 2), ros, { pal: 'base', tone: 'faint', name: "Fondo incisado: hojas de río" }));
    for (const m of parts) bg.attach(m);
    // a figure in relief, 1 tall at its feet's level: a wrapper flaring at the hips, a high coral collar, a coral helmet;
    // what it holds names its role. Flattened front to back, as a relief is.
    function bfig(par, { pal, tone, name, hold }) {
      const o = new THREE.Group(); par.add(o); const f = new THREE.Group(); f.scale.z = 0.55; o.add(f);
      const P = { pal, tone, name };
      for (const sx of [-1, 1]) { limb(f, [sx * 0.065, 0.02, 0], [sx * 0.06, 0.3, 0], 0.045, 0.05, P); part(f, box(0.07, 0.03, 0.12, 0.01), { ...P, pos: [sx * 0.065, 0.015, 0.03] }); }
      lathe(f, [[0, 0.27], [0.2, 0.27], [0.21, 0.31], [0.15, 0.46], [0.11, 0.56], [0, 0.56]], P);
      part(f, box(0.13, 0.06, 0.06, 0.02), { ...P, name: `${name}: la rígida aleta de cadera del envoltorio`, pos: [0.21, 0.5, 0], rot: [0, 0, 0.5] });
      part(f, box(0.22, 0.2, 0.12, 0.04), { ...P, pos: [0, 0.66, 0] });
      for (let i = 0; i < 3; i++) part(f, new THREE.TorusGeometry(0.075 - 0.004 * i, 0.016, 6, 18).rotateX(Math.PI / 2), { ...P, name: `${name}: collar de cuentas de coral`, pos: [0, 0.77 + 0.025 * i, 0] });
      part(f, ell(0.085, 0.95, 1.15, 0.9), { ...P, pos: [0, 0.9, 0] });
      lathe(f, [[0.08, 0.93], [0.092, 0.97], [0.07, 1.01], [0.02, 1.04], [0, 1.04]], { ...P, name: `${name}: casco de cuentas de coral` });
      const arm = (sx, el, hd) => { limb(f, [sx * 0.12, 0.74, 0], el, 0.032, 0.03, P); limb(f, el, hd, 0.03, 0.026, P); };
      if (hold === 'horn') { arm(1, [0.17, 0.66, 0.04], [0.09, 0.86, 0.08]); arm(-1, [-0.17, 0.66, 0.04], [-0.02, 0.86, 0.1]); horn(f, [[-0.04, 0.88, 0.1], [-0.14, 0.86, 0.1], [-0.24, 0.8, 0.08]], 0.018, 0.04, { ...P, name: "Cuerno de soplo lateral (una trompeta de marfil)" }); return o; }
      if (hold === 'fan') { arm(1, [0.18, 0.62, 0.04], [0.14, 0.52, 0.06]); arm(-1, [-0.18, 0.66, 0.04], [-0.2, 0.8, 0.06]); limb(f, [-0.2, 0.74, 0.07], [-0.2, 0.92, 0.07], 0.01, 0.01, P); part(f, cyl(0.08, 0.015, 20).rotateX(Math.PI / 2), { ...P, name: "Ventilador", pos: [-0.2, 0.98, 0.07] }); return o; }
      // the chief and the warriors: a spear in the right hand (the viewer's left)
      arm(-1, [-0.19, 0.64, 0.03], [-0.22, 0.78, 0.06]);
      limb(f, [-0.22, 0.04, 0.07], [-0.22, 1.08, 0.07], 0.012, 0.012, { ...P, name: "Lanza" }); part(f, new THREE.ConeGeometry(0.025, 0.1, 8), { ...P, name: "Lanza", pos: [-0.22, 1.13, 0.07] });
      if (hold === 'eben') { arm(1, [0.19, 0.66, 0.03], [0.22, 0.8, 0.06]); part(f, ell(0.04, 1, 2.6, 0.3), { ...P, name: "Eben (una espada ceremonial, en alto)", pos: [0.23, 0.95, 0.07] }); }
      else { arm(1, [0.18, 0.64, 0.03], [0.16, 0.56, 0.08]); part(f, box(0.16, 0.26, 0.025, 0.02), { ...P, name: "Escudo", pos: [0.2, 0.55, 0.1] }); }
      return o;
    }
    const PAL = { chief: 'red', warriors: 'blue', attendants: 'base' };
    const SLOT = { chief: [[0.5, 'eben', 0.16]], warriors: [[0.24, 'shield', 0.09], [0.76, 'shield', 0.09]], attendants: [[0.1, 'horn', 0.2], [0.9, 'fan', 0.2]] };
    const figs = M.RANKS.map((r, i) => {
      const fg = asm(r.key, g, { title: r.name, sub: `${Math.round(r.h * 100)}% de la altura de la placa` });
      const ms = SLOT[r.key].map(([u, hold, zz]) => { const o = bfig(fg, { pal: PAL[r.key], tone: r.key === 'attendants' ? 'mid' : 'hi', name: r.name, hold }); o.position.set((u - 0.5) * W, 0.2 + 0.02 * H, zz); return o; });
      const line = rod(g, { r: 0.018, pal: r.key === 'attendants' ? 'dark' : PAL[r.key], name: `Altura de la cabeza: ${r.name.toLowerCase()}` });
      return { r, i, ms, line };
    });
    labels.push(mark('chief', () => g.localToWorld(T1.set(0, 0.2 + H * 0.99, 0.3)).clone()), mark('warriors', () => g.localToWorld(T2.set(-W * 0.26, 0.2 + H * 0.78, 0.3)).clone(), 'axis'),
      mark('attendants', () => g.localToWorld(V(W * 0.62, 0.2 + H * 0.42, 0.3)), 'axis'), mark("placas en un pilar", () => V(X - 2.8, 6.9, -1.6), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'benin');
      for (const { r, i, ms, line } of figs) {
        const k = M.rankU(u, i), h = Math.max(k * r.h * H * 0.96, 1e-3);
        for (const o of ms) { o.visible = k > 0.01; o.scale.setScalar(h / 1.04); }
        line.visible = k > 0.98; if (line.visible) setRod(line, V(-W / 2 - 0.25, 0.2 + 0.02 * H + h, 0.3), V(W / 2 + 0.25, 0.2 + 0.02 * H + h, 0.3));
      }
    });
  }

  // ---------- 6.1 the Golden Stool: called down from the sky, laid on its side on its own stool ----------
  {
    const X = ST.stool, g0 = turntable(root, X, { r: 1.8 }), S = M.STOOL, h = 1.1, w = h * S.w / S.cm, d = h * S.d / S.cm;
    const og = asm('ownstool', g0, { title: "El taburete sobre el que descansa", sub: "el Trono de Oro nunca toca el suelo" });
    const own = new THREE.Group(); own.position.set(0, 0.6, 0); og.add(own);
    stool(own, { w: 1.7, d: 0.85, h: 1.2, pal: 'blue', name: "Su propio banquillo (el banquillo de un jefe)" });
    const sg = asm('goldstool', root, { title: work(170).title, sub: `${work(170).culture} · ${work(170).date}` });
    const gs = new THREE.Group(); gs.rotation.order = 'YXZ'; sg.add(gs); g0.rotation.y = 0.5;   // both seen three-quarter on
    stool(gs, { w, d, h, pal: 'red', tone: 'hi', name: "El Trono de Oro" });
    // brass bells and small cast-gold masks hung from the seat's two ends on chains
    for (const sx of [-1, 1]) for (const [dz, kind] of [[-0.18, 'bell'], [0, 'mask'], [0.18, 'bell']]) {
      const x = sx * w * 0.42, top = 0.5 * h - 0.08, bot = top - (kind === 'bell' ? 0.42 : 0.3);
      limb(gs, [x, top, dz], [x + sx * 0.04, bot, dz], 0.008, 0.008, { pal: 'dark', tone: 'mid', name: "Cadena" });
      if (kind === 'bell') lathe(gs, [[0, 0.16], [0.03, 0.15], [0.05, 0.08], [0.08, 0], [0.07, -0.01]], { pal: 'red', tone: 'hi', name: "Bell", pos: [x + sx * 0.04, bot - 0.16, dz] });
      else part(gs, ell(0.07, 0.8, 1, 0.4), { pal: 'red', tone: 'hi', name: "Máscara de oro fundido (un enemigo derrotado)", pos: [x + sx * 0.04, bot - 0.07, dz + 0.03] });
    }
    for (const o of gs.children) o.userData.home = null;
    const rest = 0.2 + 0.6 + 0.6 - 0.24 * (w / 1.7) ** 2 + d / 2 + 0.02;   // in the dip of its own stool's saddle seat
    labels.push(mark("el Taburete de Oro, de lado", () => gs.position.clone().add(V(0, 1.0, 0))), mark("su propio taburete", () => V(X + 1.7, 1.0, 0.4), 'axis'), mark('bells', () => gs.position.clone().add(V(-w * 0.5 - 0.5, -0.3, 0.3)), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'stool'), dd = M.descendU(u), t = M.tipU(u);
      gs.position.set(X, rest + 4.5 * (1 - dd) + 0.7 * (1 - t) * dd, 0);
      gs.rotation.set(-Math.PI / 2 * t, 0.5 + 0.6 * (1 - dd), 0);
      grow(gs, ends(u, 0.03, 0.95));
    });
  }

  // ---------- 6.1 the ndop: a king seated cross-legged on his pedestal, his head a third of him, his emblem before him ----------
  {
    const X = ST.ndop, g0 = turntable(root, X, { r: 1.7 });
    const g = asm('ndop', g0, { title: work(171).title, sub: `${work(171).medium} · ${work(171).date} · ${M.NDOP.cm} cm` });
    const P = { pal: 'paper', tone: 'mid', name: "El rey" };
    part(g, box(1.5, 0.5, 1.3, 0.04), { ...P, name: "Pedestal (tallado junto con la figura)", pos: [0, 0.25, 0] });
    // the pedestal's carved band: interlace, drawn as a row of lozenges
    const lz = [];
    for (let i = 0; i < 11; i++) { lz.push([-0.65 + 0.13 * i, 0.25, 0.66, 0, 0, Math.PI / 4]); }
    for (const sx of [-1, 1]) for (let i = 0; i < 9; i++) lz.push([sx * 0.76, 0.25, -0.55 + 0.1375 * i, 0, Math.PI / 2, Math.PI / 4]);
    inst(g, box(0.07, 0.07, 0.03, 0.01), lz, { name: "Entrelazado tallado en el pedestal" });
    const y0 = 0.5, FH = 2.2, chin = y0 + FH - FH * M.NDOP.head;
    // cross-legged: the shins cross in front, the knees wide
    for (const sx of [-1, 1]) { part(g, ell(0.15, 1, 0.85, 1), { ...P, pos: [sx * 0.52, y0 + 0.14, 0.08] }); limb(g, [sx * 0.52, y0 + 0.13, 0.12], [-sx * 0.3, y0 + 0.1 + (sx > 0 ? 0.06 : 0), 0.5], 0.13, 0.1, P); part(g, ell(0.09, 1.4, 0.7, 0.9), { ...P, name: "El rey: pie", pos: [-sx * 0.38, y0 + 0.08 + (sx > 0 ? 0.06 : 0), 0.52] }); }
    part(g, ell(0.42, 1, 0.5, 0.8), { ...P, name: "El rey: caderas", pos: [0, y0 + 0.22, 0] });
    const sh = chin - 0.16;
    lathe(g, [[0, y0 + 0.2], [0.42, y0 + 0.22], [0.45, y0 + 0.42], [0.4, y0 + 0.7], [0.36, sh - 0.35], [0.39, sh - 0.1], [0.32, sh], [0.14, sh + 0.06], [0, sh + 0.06]], { ...P, sz: 0.78, name: "El rey: cuerpo" });
    for (const yb of [y0 + 0.36, y0 + 0.44]) part(g, new THREE.TorusGeometry(0.44, 0.03, 8, 40).rotateX(Math.PI / 2).scale(1, 1, 0.8), { ...P, name: "Cinturón (conchas de cauri)", pos: [0, yb, 0] });
    for (const sx of [-1, 1]) {
      part(g, new THREE.TorusGeometry(0.1, 0.035, 8, 20).rotateY(Math.PI / 2), { ...P, name: "Adorno del hombro", pos: [sx * 0.39, sh - 0.06, 0] });
      const el = [sx * 0.52, sh - 0.48, 0.12], hd = [sx * 0.34, y0 + 0.3, 0.46];
      limb(g, [sx * 0.4, sh - 0.08, 0], el, 0.1, 0.085, P); limb(g, el, hd, 0.085, 0.07, P);
      part(g, new THREE.TorusGeometry(0.095, 0.025, 8, 20), { ...P, name: "Brazalete", pos: [sx * 0.46, sh - 0.3, 0.06], rot: [Math.PI / 2, 0, sx * 0.3] });
      part(g, ell(0.08, 1, 0.7, 1.3), { ...P, name: "El rey: mano sobre la rodilla", pos: [hd[0], hd[1], hd[2] + 0.04] });
    }
    // in the left hand a knife of office, its blade across the knee
    part(g, box(0.06, 0.03, 0.42, 0.01), { ...P, name: "Cuchillo (ikula, signo de paz)", pos: [0.34, y0 + 0.36, 0.5], rot: [0, 0.4, 0] });
    limb(g, [0, sh, 0], [0, chin + 0.02, 0], 0.15, 0.14, P);
    // the head, a third of the figure: closed eyes, the hairline cut sharp at the temples, the hat with its visor (shody)
    const hg = asm('head', g, { title: "La cabeza", sub: `cerca de un tercio de la figura: la sede de la sabiduría` });
    const HP = { pal: 'paper', tone: 'mid', name: "La cabeza" }, hr = FH * M.NDOP.head * 0.42, hc = chin + hr * 1.1;
    part(hg, ell(hr, 1, 1.1, 0.95), { ...HP, pos: [0, hc, 0] });
    const fz = (x, y) => 0.95 * hr * Math.sqrt(Math.max(1 - (x / hr) ** 2 - ((y - hc) / (1.1 * hr)) ** 2, 0));
    for (const sx of [-1, 1]) {
      part(hg, box(0.13, 0.025, 0.03, 0.01), { pal: 'ink', tone: 'mid', name: "Ojo, cerrado", pos: [sx * 0.11, hc, fz(sx * 0.11, hc) + 0.005] });
      part(hg, box(0.03, 0.2, 0.03, 0.01), { pal: 'ink', tone: 'mid', name: "Línea del cabello, cortada en ángulo recto en la sien", pos: [sx * 0.22, hc + 0.2, fz(sx * 0.22, hc + 0.2)] });
      part(hg, ell(0.06, 0.6, 1, 0.8), { ...HP, name: "Oreja", pos: [sx * hr * 0.98, hc - 0.02, 0] });
    }
    part(hg, box(0.44, 0.03, 0.03, 0.01), { pal: 'ink', tone: 'mid', name: "Línea del cabello", pos: [0, hc + 0.3, fz(0, hc + 0.3)] });
    part(hg, ell(0.05, 0.9, 2, 1.1), { ...HP, name: "Nariz", pos: [0, hc - 0.09, fz(0, hc - 0.09) + 0.02] });
    part(hg, box(0.13, 0.03, 0.04, 0.015), { ...HP, name: "Boca", pos: [0, hc - 0.22, fz(0, hc - 0.22)] });
    const top = hc + hr * 1.1;
    part(hg, cyl(hr * 0.95, 0.09, 32, hr * 0.85), { ...HP, name: "Sombrero real (shody)", pos: [0, top - 0.02, -0.02] });
    part(hg, box(hr * 1.5, 0.05, 0.26, 0.02), { ...HP, name: "La visera del sombrero, sobre la frente", pos: [0, top - 0.06, hr * 0.85], rot: [-0.3, 0, 0] });
    // the ibol carved on the pedestal's front: a drum with a hand on it
    const ig = asm('ibol', g, { title: "El ibol", sub: "el emblema propio del rey, que lo nombra: un tambor con una mano" });
    lathe(ig, [[0, 0], [0.13, 0], [0.11, 0.06], [0.15, 0.2], [0.17, 0.32], [0.17, 0.36], [0, 0.36]], { pal: 'red', tone: 'hi', name: "Ibol: un tambor", pos: [0, 0.05, 0.72], ex: [0, 0.3, 0.6] });
    part(ig, ell(0.07, 1.2, 0.35, 1.5), { pal: 'red', tone: 'hi', name: "Ibol: la mano sobre el tambor", pos: [0.02, 0.43, 0.74], ex: [0, 0.5, 0.6] });
    for (let i = 0; i < 4; i++) part(ig, box(0.022, 0.02, 0.09, 0.008), { pal: 'red', tone: 'hi', name: "Ibol: la mano sobre el tambor", pos: [-0.045 + 0.03 * i, 0.43, 0.86], ex: [0, 0.5, 0.6] });
    // the bracket: the figure's height, and the head's share of it (blue), in the turntable's frame
    g0.updateMatrixWorld(true);
    const bh = new THREE.Box3().setFromObject(hg);
    const xb = -1.3, tp = bh.max.y - 0.2, hlow = chin;
    const all = rod(hg, { r: 0.022, pal: 'dark', name: "La altura de la figura sobre el pedestal" }), hd = rod(hg, { r: 0.04, pal: 'blue', name: "La cabeza y el sombrero" });
    setRod(all, V(xb, y0, 0.6), V(xb, tp + 0.03, 0.6)); setRod(hd, V(xb + 0.06, hlow, 0.6), V(xb + 0.06, tp + 0.03, 0.6));
    labels.push(mark("ibol: un tambor", () => g0.localToWorld(T1.set(0.9, 0.45, 1.0)).clone()), mark(`cabeza ≈ ⅓`, () => g0.localToWorld(T2.set(xb - 0.5, (hlow + tp) / 2, 0.6)).clone(), 'axis'),
      mark("sombrero con visera", () => g0.localToWorld(V(0.9, top + 0.25, 0.3)), 'axis'));
    ups.push(s => { g0.rotation.y = 0.7 * Math.sin(M.turn(s, 'ndop')); });
  }

  // ---------- 6.1 the nkisi n'kondi: a figure that collects a nail for every oath ----------
  // the Mangaaka stance: knees bent, hands on hips, leaning forward; a cap, a beard, the open mouth; the medicine pack
  // on the belly behind a mirror; nails and blades driven into the body
  {
    const X = ST.nkisi, g0 = turntable(root, X, { r: 1.6 });
    const g = asm('nkisi', g0, { title: work(172).title, sub: `${work(172).medium} · ${work(172).date} · ${M.NKISI.cm} cm` });
    const P = { pal: 'paper', tone: 'mid', name: "La figura" };
    for (const sx of [-1, 1]) {
      part(g, ell(0.16, 1, 0.5, 1.5), { ...P, name: "La figura: pie", pos: [sx * 0.24, 0.08, 0.1] });
      limb(g, [sx * 0.23, 0.1, 0.02], [sx * 0.28, 0.62, 0.2], 0.13, 0.15, P); part(g, ell(0.16), { ...P, pos: [sx * 0.28, 0.64, 0.2] });
      limb(g, [sx * 0.28, 0.64, 0.2], [sx * 0.24, 1.12, 0], 0.17, 0.2, P);
    }
    part(g, ell(0.4, 1, 0.5, 0.75), { ...P, name: "La figura: caderas", pos: [0, 1.15, 0] });
    const ub = new THREE.Group(); ub.position.set(0, 1.15, 0); ub.rotation.x = 0.12; g.add(ub);
    const prof = [[0, 0], [0.36, 0], [0.38, 0.2], [0.36, 0.5], [0.4, 0.8], [0.42, 0.95], [0.3, 1.05], [0, 1.08]], SZ = 0.8;
    lathe(ub, prof, { ...P, sz: SZ, name: "La figura: cuerpo" });
    for (const sx of [-1, 1]) {
      const el = [sx * 0.66, 0.55, -0.08], hd = [sx * 0.36, 0.12, 0.14];
      part(ub, ell(0.13), { ...P, pos: [sx * 0.4, 0.92, 0] }); limb(ub, [sx * 0.4, 0.92, 0], el, 0.11, 0.09, P); part(ub, ell(0.09), { ...P, pos: el }); limb(ub, el, hd, 0.09, 0.075, P);
      part(ub, ell(0.1, 1, 0.7, 1.2), { ...P, name: "La figura: mano en la cadera", pos: hd });
    }
    // the head, thrust forward: open mouth, beard, the cap (mpu) of a chief
    const hp = new THREE.Group(); hp.position.set(0, 1.04, 0.06); ub.add(hp);
    limb(hp, [0, 0, 0], [0, 0.18, 0.04], 0.15, 0.14, P);
    part(hp, ell(0.3, 0.95, 1.08, 1), { ...P, name: "La figura: cabeza", pos: [0, 0.38, 0.06] });
    part(hp, ell(0.14, 1, 1.2, 0.7), { ...P, name: "Barba", pos: [0, 0.12, 0.26] });
    part(hp, box(0.17, 0.05, 0.04, 0.02), { pal: 'ink', tone: 'mid', name: "Boca, abierta", pos: [0, 0.25, 0.35] });
    part(hp, ell(0.06, 0.8, 1.6, 1), { ...P, name: "Nariz", pos: [0, 0.34, 0.38] });
    for (const sx of [-1, 1]) { part(hp, ell(0.055, 1.2, 0.8, 0.5), { pal: 'ink', tone: 'mid', name: "Ojo (de vidrio, blanco con pupila oscura)", pos: [sx * 0.11, 0.44, 0.33] }); part(hp, ell(0.07, 0.5, 1, 0.8), { ...P, name: "Oreja", pos: [sx * 0.28, 0.38, 0.06] }); }
    lathe(hp, [[0, 0.55], [0.3, 0.55], [0.33, 0.68], [0.3, 0.82], [0.16, 0.9], [0, 0.91]], { ...P, name: "Gorro (mpu), signo de un jefe", pos: [0, 0, 0.04] });
    for (let i = 0; i < 2; i++) part(ub, new THREE.TorusGeometry(0.26 - 0.03 * i, 0.025, 6, 28).rotateX(Math.PI / 2).scale(1, 1, 0.85), { ...P, name: "Collar", pos: [0, 0.98 - 0.06 * i, 0.04] });
    // the medicine pack on the belly, sealed with a mirror
    const mg = asm('mirror', ub, { title: "El paquete de medicina", sub: "bilongo, sellado tras un espejo" });
    part(mg, box(0.44, 0.36, 0.18, 0.04), { pal: 'blue', tone: 'mid', name: "Bolsa de medicina (bilongo), rellena de resina", pos: [0, 0.44, 0.3], ex: [0, 0, 0.5] });
    const mirror = part(mg, box(0.3, 0.24, 0.03, 0.01), { pal: 'blue', tone: 'hi', name: "Espejo sobre la medicina (bilongo)", pos: [0, 0.44, 0.4], ex: [0, 0, 0.6] });
    // nails and blades: points on the body's surface, mostly front and sides, never over the mirror; shown in a shuffled order
    const ng = asm('nails', ub, { title: "Clavos y hojas", sub: "cada uno clavado para sellar un juramento o poner la figura en acción" });
    const rAt = y => { for (let i = 1; i < prof.length; i++) if (y <= prof[i][1]) { const [r0, y0] = prof[i - 1], [r1, y1] = prof[i]; return r0 + (r1 - r0) * (y - y0) / (y1 - y0); } return 0; };
    const nails = [], blades = [], kind = [], N = V(), Pp = V(), Sc = V();
    while (kind.length < M.NKISI.nails) {
      const y = 0.06 + rand() * 0.92, th = rand() < 0.82 ? (rand() * 2 - 1) * 2.0 : Math.PI + (rand() - 0.5) * 1.6, r = rAt(y);
      const x = r * Math.sin(th), zz = r * SZ * Math.cos(th);
      if (Math.abs(x) < 0.27 && y > 0.22 && y < 0.66 && zz > 0) continue;
      N.set(Math.sin(th), (rand() - 0.5) * 0.25, Math.cos(th) / SZ).normalize(); QQ.setFromUnitVectors(UP, N);
      const blade = rand() < 0.3, len = blade ? 0.1 + rand() * 0.1 : 0.12 + rand() * 0.16;
      Pp.set(x, y, zz).addScaledVector(N, -0.04);
      (blade ? blades : nails).push(new THREE.Matrix4().compose(Pp, QQ.clone(), Sc.set(1, len, 1))); kind.push(blade);
    }
    const nm = inst(ng, cyl(0.01, 1, 6, 0.024).translate(0, 0.5, 0), nails, { pal: 'red', tone: 'hi', name: "Clavo (un juramento sellado)" });
    const bm = inst(ng, box(0.07, 1, 0.012, 0.004).translate(0, 0.5, 0), blades, { pal: 'red', tone: 'hi', name: "Aspa" });
    const pre = [[0, 0]]; kind.forEach(b => { const [a, c] = pre[pre.length - 1]; pre.push(b ? [a, c + 1] : [a + 1, c]); });
    labels.push(mark("clavos y hojas", () => ub.localToWorld(T1.set(0.95, 0.9, 0)).clone()), mark('mirror', () => mirror.getWorldPosition(T2).add(V(-0.8, -0.1, 0.3)), 'axis'),
      mark("gorro (mpu)", () => hp.localToWorld(V(-0.6, 0.95, 0)), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'nkisi'), out = smooth(0.94, 1, u) > 0.5, [a, c] = pre[out ? 0 : M.nailsIn(u)];
      nm.count = a; bm.count = c;
      g0.rotation.y = 0.5 * Math.sin(TAU * u);
    });
  }

  // ---------- 6.1 the Pwo mask: the face of an ideal woman, worn by a man in the dance ----------
  {
    const X = ST.pwo, g0 = turntable(root, X, { r: 1.3 });
    part(g0, cyl(0.08, 1.4, 12), { pal: 'dark', tone: 'lo', name: "Soporte", pos: [0, 0.7, 0] });
    const g = asm('pwo', g0, { title: work(173).title, sub: `${work(173).culture} · ${work(173).date}` });
    const mk = new THREE.Group(); mk.position.set(0, 2.0, 0); g.add(mk);
    const F = [0.62, 0.82, 1.15, 0.7, 0.35], fz = faceZ(...F), P = { pal: 'paper', tone: 'mid' };
    face(mk, { r: F[0], sx: F[1], sy: F[2], sz: F[3], chin: F[4], name: "El rostro (madera tallada)" });
    for (const sx of [-1, 1]) {
      // the eyes: deep sockets under a heavy lid, the lids almost shut
      part(mk, ell(0.13, 1, 0.6, 0.3), { pal: 'dark', tone: 'mid', name: "Cuenca del ojo, honda y redondeada", pos: [sx * 0.2, 0.08, fz(sx * 0.2, 0.08) - 0.03] });
      part(mk, box(0.17, 0.025, 0.04, 0.01), { pal: 'ink', tone: 'mid', name: "Ojos entornados", pos: [sx * 0.2, 0.07, fz(sx * 0.2, 0.07) + 0.01] });
      part(mk, ell(0.06, 0.6, 1, 0.7), { ...P, name: "Oreja", pos: [sx * 0.5, -0.02, 0.06] });
      part(mk, new THREE.TorusGeometry(0.05, 0.015, 8, 16), { pal: 'dark', tone: 'mid', name: "Pendiente (metal)", pos: [sx * 0.52, -0.14, 0.06], rot: [0, Math.PI / 2, 0] });
    }
    part(mk, ell(0.05, 0.9, 2.6, 1.3), { ...P, name: "Nariz, pequeña y recta", pos: [0, -0.08, fz(0, -0.08) + 0.02] });
    part(mk, ell(0.1, 1.3, 0.55, 0.6), { ...P, name: "Labios", pos: [0, -0.34, fz(0, -0.34)] });
    part(mk, box(0.15, 0.04, 0.04, 0.015), { pal: 'ink', tone: 'mid', name: "Boca: abierta", pos: [0, -0.34, fz(0, -0.34) + 0.04] });
    for (let i = 0; i < 5; i++) part(mk, box(0.02, 0.025, 0.02, 0.005), { ...P, name: "Dientes, limados en punta", pos: [-0.05 + 0.025 * i, -0.33, fz(0, -0.34) + 0.06] });
    // scarification in relief: the cingelyengelye, a cross with flaring arms on the forehead; tears below the eyes
    const sg = asm('marks', mk, { title: "Escarificación", sub: "una cruz en la frente, lágrimas bajo los ojos" });
    for (const a of [0, Math.PI / 2, Math.PI, 1.5 * Math.PI]) part(sg, new THREE.CylinderGeometry(0.045, 0.012, 0.13, 4).rotateZ(-a), { pal: 'red', tone: 'hi', name: "Marca en la frente (cingelyengelye, una cruz)", pos: [0.07 * Math.sin(a), 0.4 + 0.07 * Math.cos(a), fz(0, 0.4) + 0.01], rot: [-0.35, 0, 0], ex: [0, 0.4, 0.5] });
    part(sg, ell(0.03), { pal: 'red', tone: 'hi', name: "Marca en la frente (cingelyengelye, una cruz)", pos: [0, 0.4, fz(0, 0.4) + 0.02], ex: [0, 0.4, 0.5] });
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const x = sx * (0.14 + 0.06 * i), y = -0.1 - 0.02 * i; part(sg, box(0.016, 0.1, 0.02, 0.006), { pal: 'red', tone: 'hi', name: "Marcas de las mejillas (lágrimas)", pos: [x, y, fz(x, y) + 0.005], ex: [sx * 0.3, 0, 0.5] }); }
    // the coiffure: a fibre cap, rolled coils across the crown, side rolls at the temples
    const cg = asm('coif', mk, { title: "El peinado", sub: "fibra trenzada, teñida con arcilla" });
    two(part(cg, new THREE.SphereGeometry(0.62, 28, 14, 0, TAU, 0, Math.PI / 2.1).scale(0.92, 0.72, 0.86), { pal: 'blue', tone: 'mid', name: "Peinado de fibra", pos: [0, 0.42, -0.06], ex: [0, 0.6, 0] }));
    const coil = [];
    for (const [rr, yy, n] of [[0.5, 0.78, 11], [0.36, 0.98, 9], [0.18, 1.1, 5]]) for (let i = 0; i < n; i++) { const a = -1.45 + 2.9 * i / (n - 1); coil.push([rr * Math.sin(a), yy, rr * 0.86 * Math.cos(a) - 0.06]); }
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) coil.push([sx * 0.5, 0.42 - 0.12 * i, 0.12]);
    for (const c of coil) part(cg, ell(0.075, 1, 0.8, 1), { pal: 'blue', tone: 'mid', name: "Rollo enrollado de fibra", pos: c, ex: [0, 0.6, 0] });
    // the dancer: a man in the mask, a netted costume and a fibre skirt, dancing a woman's steps
    const dg = asm('dancer', root, { title: "El bailarín", sub: "un hombre, con la máscara y un traje de mujer" });
    const d = mannequin(dg, { at: [X + 2.6, 0, -0.6], s: 2.6, name: "Bailarín" });
    face(d.neck, { r: 0.13, sx: 0.85, sy: 1.15, sz: 0.7, chin: 0.35, pal: 'red', name: "La máscara, puesta", pos: [0, 0.14, 0.04] });
    part(d.neck, new THREE.SphereGeometry(0.13, 16, 8, 0, TAU, 0, Math.PI / 2).scale(0.95, 0.75, 0.9), { pal: 'blue', tone: 'mid', name: "El peinado de la máscara", pos: [0, 0.2, 0.01] }).userData.home = null;
    const skirt = lathe(d.pelvis, [[0, 0.05], [0.24, 0.05], [0.34, -0.25], [0.4, -0.5], [0, -0.5]], { pal: 'base', tone: 'mid', name: "Falda de fibra" }); skirt.userData.home = null;
    labels.push(mark("cruz de la frente", () => mk.localToWorld(T1.set(0, 0.4, 0.5)).clone().add(V(-1.1, 0, 0))), mark('coiffure', () => mk.localToWorld(T2.set(0, 1.1, 0)).clone().add(V(0, 0.3, 0)), 'axis'),
      mark("un hombre la baila", () => V(X + 2.6, 3.1, -0.6), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'pwo'); g0.rotation.y = 0.75 * Math.sin(TAU * u);
      const w = Math.sin(TAU * 4 * u);
      pose(d, { hip: 0.08 * w, shoulder: -0.06 * w, armL: 0.9 + 0.3 * w, armR: 0.9 - 0.3 * w, foreL: 1.0, foreR: 1.0, step: 0.12 * w, head: 0.2 * w });
    });
  }

  // ---------- 6.1 Ikenga: a man seated on his stool, ram's horns sweeping back, knife raised in his right hand ----------
  {
    const X = ST.ikenga, g0 = turntable(root, X, { r: 1.6 });
    const g = asm('ikenga', g0, { title: work(176).title, sub: `${work(176).culture} · ${work(176).medium}` });
    const P = { pal: 'paper', tone: 'mid', name: "La figura" };
    lathe(g, [[0, 0], [0.5, 0], [0.5, 0.08], [0.26, 0.16], [0.2, 0.42], [0.42, 0.56], [0.46, 0.64], [0, 0.66]], { ...P, name: "Taburete (tallado junto con la figura)" });
    part(g, ell(0.32, 1, 0.45, 0.8), { ...P, name: "La figura: caderas", pos: [0, 0.76, 0] });
    for (const sx of [-1, 1]) {
      limb(g, [sx * 0.16, 0.78, 0], [sx * 0.18, 0.8, 0.5], 0.13, 0.11, P); part(g, ell(0.11), { ...P, pos: [sx * 0.18, 0.8, 0.5] });
      limb(g, [sx * 0.18, 0.8, 0.5], [sx * 0.16, 0.08, 0.56], 0.1, 0.075, P);
      part(g, ell(0.09, 1, 0.5, 1.6), { ...P, name: "La figura: pie", pos: [sx * 0.16, 0.05, 0.64] });
    }
    lathe(g, [[0, 0.74], [0.3, 0.76], [0.27, 1.05], [0.3, 1.4], [0.33, 1.56], [0.2, 1.66], [0, 1.68]], { ...P, sz: 0.72, name: "La figura: cuerpo" });
    limb(g, [0, 1.62, 0], [0, 1.78, 0.02], 0.1, 0.1, P);
    const hc = 1.98;
    part(g, ell(0.24, 0.9, 1.12, 1), { ...P, name: "La figura: cabeza", pos: [0, hc, 0.02] });
    for (const sx of [-1, 1]) part(g, box(0.1, 0.022, 0.03, 0.01), { pal: 'ink', tone: 'mid', name: "Ojo", pos: [sx * 0.08, hc + 0.02, 0.24] });
    part(g, ell(0.04, 1, 2, 1.2), { ...P, name: "Nariz", pos: [0, hc - 0.07, 0.26] });
    part(g, box(0.12, 0.03, 0.04, 0.015), { pal: 'ink', tone: 'mid', name: "Boca", pos: [0, hc - 0.17, 0.22] });
    for (let i = 0; i < 5; i++) part(g, box(0.018, 0.12, 0.02, 0.006), { pal: 'ink', tone: 'mid', name: "Marcas ichi (las cicatrices de un hombre con título)", pos: [-0.08 + 0.04 * i, hc + 0.15, 0.22] });
    part(g, cyl(0.17, 0.08, 24, 0.2), { ...P, name: "Tocado", pos: [0, hc + 0.27, -0.02] });
    const hg = asm('horns', g, { title: "Cuernos de carnero", sub: "empuje y determinación" });
    for (const sx of [-1, 1]) horn(hg, [[sx * 0.1, hc + 0.22, 0], [sx * 0.15, hc + 0.6, -0.06], [sx * 0.22, hc + 0.98, -0.2], [sx * 0.34, hc + 1.18, -0.45], [sx * 0.46, hc + 1.08, -0.68], [sx * 0.48, hc + 0.86, -0.66]], 0.09, 0.022, { pal: 'red', tone: 'hi', name: "Cuerno de carnero", ex: [sx * 0.4, 0.5, 0] });
    // the right arm (the viewer's left) raises the knife; the left holds a tusk
    const el = [-0.46, 1.22, 0.18], hd = [-0.4, 1.5, 0.42];
    limb(g, [-0.33, 1.52, 0], el, 0.085, 0.075, P); limb(g, el, hd, 0.075, 0.065, P); part(g, ell(0.07), { ...P, name: "La mano derecha", pos: hd });
    const kg = asm('knife', g, { title: "El cuchillo", sub: "alzado en la mano derecha: la mano que actúa" });
    part(kg, cyl(0.03, 0.18, 10), { pal: 'blue', tone: 'hi', name: "Cuchillo: el mango", pos: [-0.4, 1.5, 0.42] });
    part(kg, new THREE.CylinderGeometry(0.02, 0.07, 0.62, 4, 1).scale(1, 1, 0.2), { pal: 'blue', tone: 'hi', name: "Cuchillo (en la mano derecha)", pos: [-0.4, 1.9, 0.44], ex: [0, 0.4, 0.3] });
    const el2 = [0.46, 1.2, 0.14], hd2 = [0.36, 1.0, 0.42];
    limb(g, [0.33, 1.52, 0], el2, 0.085, 0.075, P); limb(g, el2, hd2, 0.075, 0.065, P); part(g, ell(0.07), { ...P, name: "La mano izquierda", pos: hd2 });
    horn(g, [[0.36, 0.94, 0.44], [0.42, 1.15, 0.6], [0.4, 1.4, 0.64], [0.32, 1.55, 0.58]], 0.06, 0.018, { pal: 'base', tone: 'mid', name: "Colmillo (en la mano izquierda)" });
    labels.push(mark("cuernos de carnero", () => g0.localToWorld(T1.set(0, hc + 1.35, -0.5)).clone()), mark('knife', () => g0.localToWorld(T2.set(-0.4, 2.25, 0.44)).clone().add(V(-0.6, 0, 0)), 'axis'),
      mark('tusk', () => g0.localToWorld(V(0.85, 1.4, 0.6)), 'axis'));
    ups.push(s => { g0.rotation.y = -0.4 + 0.8 * Math.sin(M.turn(s, 'ikenga')); });
  }

  // ---------- 6.1 the Aka elephant mask: a beaded hood, ears like discs, a trunk-like panel front and back ----------
  {
    const X = ST.aka, g0 = turntable(root, X, { r: 1.7 });
    part(g0, cyl(0.08, 2.2, 12), { pal: 'dark', tone: 'lo', name: "Soporte", pos: [0, 1.1, 0] });
    const g = asm('aka', g0, { title: work(178).title, sub: `${work(178).culture.replace(/ \(.*/, '')} · ${work(178).medium}` });
    const hy = 3.1, P = { pal: 'paper', tone: 'mid' };
    part(g, ell(0.6, 1, 1.05, 1), { ...P, name: "Capucha (tela sobre la cabeza del bailarín)", pos: [0, hy, 0] });
    // the face: a beaded rim, great round eyes, an open mouth at the head of the trunk
    part(g, new THREE.TorusGeometry(0.5, 0.05, 8, 40), { pal: 'base', tone: 'mid', name: "Borde de cuentas del rostro", pos: [0, hy, 0.36] });
    for (const sx of [-1, 1]) { part(g, new THREE.TorusGeometry(0.13, 0.045, 8, 24), { pal: 'ink', tone: 'mid', name: "Ojo (un aro de cuentas)", pos: [sx * 0.21, hy + 0.14, 0.55] }); part(g, cyl(0.07, 0.04, 16).rotateX(Math.PI / 2), { ...P, name: "Ojo (un aro de cuentas)", pos: [sx * 0.21, hy + 0.14, 0.56] }); }
    part(g, new THREE.TorusGeometry(0.1, 0.04, 8, 20), { pal: 'ink', tone: 'mid', name: "Boca", pos: [0, hy - 0.22, 0.58] });
    // the panels: the trunk down the front, narrowing; a second down the back
    const panel = (wt, wb, L) => { const s = new THREE.Shape(); s.moveTo(-wt / 2, 0); s.lineTo(wt / 2, 0); s.lineTo(wb / 2, -L + wb / 2); s.absarc(0, -L + wb / 2, wb / 2, 0, -Math.PI, true); s.lineTo(-wt / 2, 0); return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false, curveSegments: 16 }); };
    const PH = 2.4;
    part(g, panel(0.66, 0.44, PH), { ...P, name: "Panel delantero (la trompa)", pos: [0, hy - 0.32, 0.6], ex: [0, 0, 0.5] });
    part(g, panel(0.76, 0.56, PH * 0.85), { ...P, name: "Panel trasero", pos: [0, hy - 0.1, -0.68], ex: [0, 0, -0.5] });
    const eg = asm('ears', g, { title: "Las orejas", sub: "dos grandes discos: el elefante" });
    for (const sx of [-1, 1]) {
      const e = new THREE.Group(); e.position.set(sx * 1.0, hy + 0.05, 0.05); e.rotation.y = sx * 0.35; eg.add(e);
      part(e, cyl(0.64, 0.06, 40).rotateX(Math.PI / 2), { pal: 'blue', tone: 'mid', name: "Oreja (un disco de cuentas)", ex: [sx * 0.6, 0, 0] });
      for (const rr of [0.62, 0.42, 0.22]) part(e, new THREE.TorusGeometry(rr, 0.025, 6, 40), { pal: 'blue', tone: 'hi', name: "Oreja: bandas concéntricas de cuentas", pos: [0, 0, 0.04], ex: [sx * 0.6, 0, 0] });
    }
    // the beaded triangles down both panels, alternating up and down: the leopard
    const tg = asm('beads', g, { title: "Triángulos de cuentas", sub: "cuentas de vidrio importadas: las manchas del leopardo" });
    const tri = new THREE.CylinderGeometry(0.1, 0.1, 0.03, 3).rotateX(Math.PI / 2), rows = [];
    for (let r = 0; r < 8; r++) for (const c of [-1, 0, 1]) {
      const wf = 1 - 0.3 * r / 7;
      rows.push([c * 0.2 * wf, hy - 0.45 - r * 0.27, 0.67, 0, 0, (r + c) % 2 ? Math.PI : 0, wf * (c ? 0.8 : 1)]);
      if (r < 7) rows.push([c * 0.22 * wf, hy - 0.25 - r * 0.27, -0.7, 0, 0, (r + c) % 2 ? 0 : Math.PI, wf * (c ? 0.8 : 1)]);
    }
    inst(tg, tri, rows, { pal: 'red', tone: 'hi', name: "Triángulo de cuentas" });
    labels.push(mark('ears', () => g0.localToWorld(T1.set(1.6, hy + 0.9, 0)).clone()), mark("panel de cuentas (trompa)", () => g0.localToWorld(T2.set(0.8, hy - 1.9, 0.9)).clone(), 'axis'));
    ups.push(s => { g0.rotation.y = 0.8 * Math.sin(M.turn(s, 'aka')); });
  }

  // ---------- 6.1 Olowe's veranda post: the senior wife carries the roof, the king enthroned before her ----------
  // Yoruba figures carved free of the post, necks and heads drawn long: the wife's crested coiffure reaches the roof beam
  {
    const X = ST.olowe, RH = 5.2, b = 0.45;
    ground(root, { at: [X, 0, 0], w: 11, d: 6, name: "El patio del palacio, Ikere" });
    const vg = asm('veranda', root, { title: "La veranda", sub: "un techo sobre postes tallados alrededor del patio del palacio" });
    part(vg, box(10, 0.2, 2.8, 0.03), { pal: 'paper', tone: 'mid', name: "Techo de la veranda", pos: [X, RH + 0.1, -0.6], ex: [0, 0.8, 0] });
    for (const dx of [-3.6, 3.6]) part(vg, box(0.45, RH, 0.45, 0.04), { pal: 'paper', tone: 'mid', name: "Otro poste de la veranda", pos: [X + dx, RH / 2, 0] });
    part(vg, box(1.4, b, 1.3, 0.03), { pal: 'base', tone: 'mid', name: "Base del poste", pos: [X, b / 2, 0] });
    // the senior wife: standing behind the throne, breasts forward, hands reaching to the throne, her crest under the roof
    const wg = asm('wife', root, { title: "La esposa principal", sub: "la figura más alta: ella sostiene el techo" });
    const W = { pal: 'red', tone: 'hi', name: "Esposa principal" }, wz = -0.35;
    for (const sx of [-1, 1]) { limb(wg, [X + sx * 0.14, b, wz], [X + sx * 0.15, 1.6, wz], 0.09, 0.12, W); part(wg, ell(0.1, 1, 0.5, 1.6), { ...W, pos: [X + sx * 0.14, b + 0.04, wz + 0.08] }); }
    lathe(wg, [[0, 1.5], [0.32, 1.5], [0.34, 1.95], [0.3, 2.45], [0.24, 2.8], [0, 2.8]], { ...W, sz: 0.75, name: "Esposa principal: envoltorio", pos: [X, 0, wz] });
    lathe(wg, [[0, 2.75], [0.24, 2.75], [0.22, 3.15], [0.3, 3.62], [0.2, 3.74], [0, 3.76]], { ...W, sz: 0.7, name: "Esposa principal: cuerpo", pos: [X, 0, wz] });
    for (const sx of [-1, 1]) part(wg, ell(0.11, 1, 1.1, 1.2), { ...W, name: "Esposa principal: pechos", pos: [X + sx * 0.12, 3.4, wz + 0.17] });
    for (const sx of [-1, 1]) { const el = [X + sx * 0.42, 3.0, wz + 0.05], hd = [X + sx * 0.3, 2.38, wz + 0.4]; limb(wg, [X + sx * 0.29, 3.62, wz], el, 0.07, 0.06, W); limb(wg, el, hd, 0.06, 0.05, W); }
    limb(wg, [X, 3.72, wz], [X, 4.12, wz + 0.04], 0.1, 0.09, { ...W, name: "Esposa principal: cuello largo" });
    for (let i = 0; i < 3; i++) part(wg, new THREE.TorusGeometry(0.1, 0.02, 6, 18).rotateX(Math.PI / 2), { ...W, name: "Esposa principal: anillos del cuello", pos: [X, 3.82 + 0.1 * i, wz + 0.02] });
    part(wg, ell(0.22, 0.85, 1.15, 1), { ...W, name: "Esposa principal: cabeza", pos: [X, 4.3, wz + 0.06] });
    part(wg, box(0.16, 0.72, 0.62, 0.07), { ...W, name: "Esposa principal: peinado con cresta", pos: [X, 4.8, wz - 0.02] });
    for (const sx of [-1, 1]) part(wg, box(0.08, 0.5, 0.5, 0.04), { ...W, name: "Esposa principal: peinado con cresta", pos: [X + sx * 0.13, 4.72, wz - 0.02] });
    // the king, enthroned in front of her: a tall conical beaded crown with a fringe, a bird at its top
    const kg = asm('king', root, { title: "El rey (el Ogoga de Ikere)", sub: "entronizado, con una alta corona de cuentas" });
    const K = { pal: 'blue', tone: 'mid', name: "Rey" }, kz = 0.2, seat = 1.35;
    part(kg, box(0.9, seat - b, 0.8, 0.03), { ...K, name: "Trono", pos: [X, (seat + b) / 2, kz] });
    part(kg, ell(0.27, 1, 0.45, 0.8), { ...K, pos: [X, seat + 0.08, kz] });
    for (const sx of [-1, 1]) {
      limb(kg, [X + sx * 0.13, seat + 0.08, kz], [X + sx * 0.15, seat + 0.1, kz + 0.5], 0.1, 0.09, K);
      limb(kg, [X + sx * 0.15, seat + 0.1, kz + 0.5], [X + sx * 0.14, b + 0.06, kz + 0.55], 0.08, 0.06, K);
      part(kg, ell(0.07, 1, 0.5, 1.5), { ...K, pos: [X + sx * 0.14, b + 0.04, kz + 0.62] });
      const el = [X + sx * 0.33, 1.85, kz + 0.18], hd = [X + sx * 0.17, seat + 0.18, kz + 0.5];
      limb(kg, [X + sx * 0.25, 2.15, kz], el, 0.07, 0.06, K); limb(kg, el, hd, 0.06, 0.05, K);
    }
    lathe(kg, [[0, seat], [0.26, seat + 0.02], [0.24, 1.8], [0.27, 2.12], [0.15, 2.22], [0, 2.24]], { ...K, sz: 0.75, name: "Rey: cuerpo", pos: [X, 0, kz] });
    limb(kg, [X, 2.2, kz], [X, 2.42, kz + 0.02], 0.08, 0.075, K);
    part(kg, ell(0.18, 0.85, 1.1, 1), { ...K, name: "Rey: cabeza", pos: [X, 2.56, kz + 0.04] });
    lathe(kg, [[0, 0], [0.17, 0], [0.15, 0.25], [0.1, 0.55], [0.05, 0.75], [0, 0.78]], { pal: 'blue', tone: 'hi', name: "Corona de cuentas (cónica)", pos: [X, 2.66, kz + 0.02] });
    const fr = [];
    for (let i = 0; i < 16; i++) { const a = TAU * i / 16; if (Math.cos(a) > 0.2) fr.push([X + 0.17 * Math.sin(a), 2.58, kz + 0.02 + 0.17 * Math.cos(a)]); }
    inst(kg, cyl(0.01, 0.16, 4), fr, { pal: 'blue', name: "Flecos de cuentas (velan el rostro del rey)" });
    part(kg, ell(0.1, 1.5, 0.75, 0.75), { pal: 'ink', tone: 'hi', name: "Un pájaro sobre la corona (la protección de las madres ancestrales)", pos: [X, 3.48, kz + 0.02] });
    const bird = part(kg, new THREE.ConeGeometry(0.03, 0.26, 8).rotateX(-Math.PI / 2 - 0.5), { pal: 'ink', tone: 'hi', name: "El largo pico del ave, hacia la esposa", pos: [X, 3.48, kz - 0.14] });
    // a junior wife kneeling and a flute player at the king's feet, small
    const JW = { pal: 'paper', tone: 'mid', name: "Esposa menor, arrodillada" }, jx = X + 0.62, jz = 0.48;
    for (const sx of [-1, 1]) limb(root, [jx + sx * 0.07, b + 0.06, jz + 0.25], [jx + sx * 0.07, b + 0.06, jz - 0.05], 0.06, 0.05, JW);
    lathe(root, [[0, b + 0.05], [0.14, b + 0.05], [0.12, b + 0.4], [0.13, b + 0.58], [0, b + 0.62]], { ...JW, sz: 0.75, pos: [jx, 0, jz] });
    part(root, ell(0.09, 0.9, 1.1, 1), { ...JW, pos: [jx, b + 0.78, jz + 0.02] });
    part(root, box(0.06, 0.2, 0.2, 0.03), { ...JW, name: "Esposa menor: peinado", pos: [jx, b + 0.92, jz] });
    const FP = { pal: 'paper', tone: 'mid', name: "Flautista (un mensajero de la corte, o Eshu)" }, fx = X - 0.62, fzz = 0.5;
    for (const sx of [-1, 1]) limb(root, [fx + sx * 0.06, b, fzz], [fx + sx * 0.06, b + 0.45, fzz], 0.045, 0.055, FP);
    lathe(root, [[0, b + 0.42], [0.12, b + 0.42], [0.1, b + 0.75], [0, b + 0.78]], { ...FP, sz: 0.75, pos: [fx, 0, fzz] });
    part(root, ell(0.08, 0.9, 1.1, 1), { ...FP, pos: [fx, b + 0.88, fzz + 0.02] });
    limb(root, [fx, b + 0.85, fzz + 0.08], [fx - 0.06, b + 0.55, fzz + 0.3], 0.015, 0.015, { ...FP, name: "Flauta" });
    // the log the post was carved from: a ghost block, the wood the carver took away
    const bk = asm('log', root, { title: "La madera retirada", sub: "las figuras están talladas en profundidad, libres del poste" });
    const blk = part(bk, box(1.7, RH - b, 1.6, 0.04), { pal: 'base', tone: 'lo', name: "El bloque del que se talló el poste", pos: [X, b + (RH - b) / 2, 0], mat: ghost('base', 0.6) });
    blk.userData.home = null;
    labels.push(mark("esposa principal", () => V(X - 1.3, RH * 0.75, -0.3)), mark('king', () => V(X + 1.3, 2.4, 0.4), 'axis'), mark('bird', () => bird.getWorldPosition(T1).add(V(0.6, 0.15, 0)), 'axis'),
      mark("esposa menor", () => V(jx + 0.9, b + 0.5, jz), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'olowe'), c = smooth(0.08, 0.5, u) * (1 - smooth(0.9, 1, u));   // the wood comes away, then the block returns
      blk.material.uniforms.uOpacity.value = 0.35 * (1 - c); blk.visible = c < 0.99;
    });
  }

  // ---------- 6.2 Mblo: the portrait mask, and the dancer in it beside the woman it portrays ----------
  {
    const X = ST.mblo;
    ground(root, { at: [X, 0, 0], w: 9, d: 6, name: "El terreno de baile" });
    // a Baule portrait mask, s high: tall forehead, arched brows over half-shut eyes, a long thin nose, a small mouth,
    // raised marks at the temples, a coiffure of three lobes (a crest between two side lobes)
    function mblo(par, s, name, tone = 'hi') {
      const F = [0.5 * s, 0.72, 1.3, 0.62, 0.4], fz = faceZ(...F), r = F[0], P = { pal: 'red', tone, name };
      face(par, { r, sx: F[1], sy: F[2], sz: F[3], chin: F[4], pal: 'red', tone, name });
      for (const sx of [-1, 1]) {
        const ex = sx * 0.16 * s, ey = 0.04 * s;
        part(par, ell(0.09 * s, 1, 0.45, 0.4), { ...P, name: `${name}: párpado, entrecerrado`, pos: [ex, ey, fz(ex, ey)] });
        part(par, box(0.14 * s, 0.014 * s, 0.02 * s, 0.003), { pal: 'ink', tone: 'mid', name: `${name}: ojo, mirando hacia abajo`, pos: [ex, ey - 0.012 * s, fz(ex, ey) + 0.02 * s] });
        part(par, new THREE.TorusGeometry(0.1 * s, 0.012 * s, 6, 20, 2.2).rotateZ(0.47), { ...P, name: `${name}: ceja arqueada`, pos: [ex, ey, fz(ex, ey + 0.08 * s) + 0.005] });
        for (let i = 0; i < 3; i++) { const tx = sx * 0.28 * s, ty = (0.06 - 0.06 * i) * s; part(par, ell(0.018 * s), { pal: 'ink', tone: 'mid', name: `${name}: marcas en relieve en las sienes`, pos: [tx, ty, fz(tx, ty)] }); }
      }
      part(par, box(0.05 * s, 0.32 * s, 0.07 * s, 0.01), { ...P, name: `${name}: nariz larga y delgada`, pos: [0, -0.14 * s, fz(0, -0.14 * s) + 0.02 * s] });
      part(par, ell(0.05 * s, 1.2, 0.8, 1), { ...P, name: `${name}: boca pequeña`, pos: [0, -0.4 * s, fz(0, -0.4 * s)] });
      part(par, ell(0.2 * s, 0.6, 1.1, 1.5), { ...P, name: `${name}: peinado, cresta central`, pos: [0, 0.68 * s, -0.04 * s] });
      for (const sx of [-1, 1]) part(par, ell(0.17 * s, 0.9, 1, 1.4), { ...P, name: `${name}: peinado, lóbulo lateral`, pos: [sx * 0.24 * s, 0.56 * s, -0.06 * s] });
    }
    const dg = asm('mblo', root, { title: work(174).title, sub: `${work(174).culture} · ${work(174).date}` });
    // the mask itself, large, on a stand at the front
    part(dg, cyl(0.06, 1.3, 12), { pal: 'dark', tone: 'lo', name: "Soporte", pos: [X, 0.65, 1.3] });
    const big = new THREE.Group(); big.position.set(X, 1.95, 1.3); dg.add(big); mblo(big, 1.3, "Máscara-retrato (Mblo)");
    // and on the dancer
    const d = mannequin(dg, { at: [X - 1.5, 0, -0.5], s: 3, pal: 'paper', name: "Bailarín" });
    const mk = new THREE.Group(); d.neck.add(mk); mk.position.set(0, 0.15, 0.04); mblo(mk, 0.26, "La máscara, puesta", 'mid');
    mk.traverse(o => { if (o.isMesh) o.userData.home = null; });
    const skirt = lathe(d.pelvis, [[0, 0.05], [0.26, 0.05], [0.34, -0.3], [0.4, -0.55], [0, -0.55]], { pal: 'base', tone: 'mid', name: "Traje del bailarín (envoltorio de tela)" }); skirt.userData.home = null;
    const sg = asm('sitter', root, { title: "La mujer a la que retrata", sub: "puede bailar junto a su máscara" });
    const w = mannequin(sg, { at: [X + 1.5, 0, -0.5], s: 2.8, pal: 'blue', name: "La mujer retratada" });
    const wr = lathe(w.pelvis, [[0, 0.05], [0.22, 0.05], [0.26, -0.3], [0.28, -0.6], [0, -0.6]], { pal: 'blue', tone: 'mid', name: "La mujer retratada: envoltorio" }); wr.userData.home = null;
    labels.push(mark("la máscara", () => big.getWorldPosition(T1).add(V(-1.0, 0.7, 0))), mark("la mujer a la que retrata", () => V(X + 1.5, 3.4, -0.5), 'axis'), mark("usada por un hombre", () => V(X - 1.5, 3.5, -0.5), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'mblo'), a = Math.sin(TAU * 4 * u), bb = Math.sin(TAU * 4 * u + 0.6);
      pose(d, { hip: 0.08 * a, shoulder: -0.06 * a, armL: 0.6 + 0.4 * a, armR: 0.6 - 0.4 * a, foreL: 0.9, foreR: 0.9, step: 0.15 * a, head: 0.25 * Math.sin(TAU * 2 * u) });
      pose(w, { hip: 0.05 * bb, armL: 0.4 + 0.25 * bb, armR: 0.4 - 0.25 * bb, foreL: 0.8, foreR: 0.8, step: 0.1 * bb, head: -0.2 });
      d.group.rotation.y = 0.3; w.group.rotation.y = -0.3;
    });
  }

  // ---------- 6.2 the Sowei mask: the spirit rising from the water, rings round its neck ----------
  // a helmet of black wood: the ringed neck, a small face low on the front, the broad smooth forehead, the braided coiffure
  // in three crests front to back
  {
    const X = ST.sowei;
    ground(root, { at: [X, 0, 0], w: 8, d: 6, name: "Orilla del río" });
    const wg = asm('water', root, { title: "El agua", sub: "Sowo emerge de las profundidades del río" });
    part(wg, cyl(1.9, 0.08, 48), { pal: 'blue', tone: 'mid', name: "Agua del río", pos: [X, 0.06, 0] });
    const rings = [0, 1, 2].map(() => { const r = part(wg, new THREE.TorusGeometry(1, 0.03, 6, 48).rotateX(Math.PI / 2), { pal: 'blue', tone: 'hi', name: "Onda", pos: [X, 0.12, 0] }); r.userData.home = null; return r; });
    const g = asm('sowei', root, { title: work(175).title, sub: `${work(175).culture.replace(/ \(.*/, '')} · ${work(175).medium}` });
    const mk = new THREE.Group(); g.add(mk);
    const rg = asm('rings', mk, { title: "Los anillos del cuello", sub: "pliegues de carne sana; ondas del agua" });
    for (let i = 0; i < 4; i++) part(rg, new THREE.TorusGeometry(0.6 - 0.035 * i, 0.085, 12, 40).rotateX(Math.PI / 2).scale(1, 1, 0.9), { pal: 'red', tone: 'hi', name: "Anillo del cuello", pos: [0, 0.1 + 0.16 * i, 0], ex: [0, -0.3 + 0.1 * i, 0] });
    const D = { pal: 'dark', tone: 'mid' };
    lathe(mk, [[0.48, 0.66], [0.47, 0.85], [0.5, 1.15], [0.54, 1.45], [0.52, 1.65], [0.42, 1.85], [0.24, 1.97], [0, 2.0]], { ...D, sz: 0.92, name: "Casco (se lleva sobre toda la cabeza): la frente ancha y lisa" });
    // the small face, low on the front: narrow eyes, a small nose, a small closed mouth
    const zf = (y, x = 0) => { const r = y < 1.15 ? 0.47 + 0.03 * (y - 0.85) / 0.3 : 0.5; return 0.92 * Math.sqrt(Math.max(r * r - x * x, 0)); };
    for (const sx of [-1, 1]) { part(mk, ell(0.08, 1, 0.45, 0.5), { ...D, name: "Párpado, pesado", pos: [sx * 0.15, 1.08, zf(1.08, sx * 0.15)] }); part(mk, box(0.12, 0.012, 0.02, 0.004), { pal: 'paper', tone: 'mid', name: "Ojo, una rendija estrecha", pos: [sx * 0.15, 1.07, zf(1.07, sx * 0.15) + 0.04] }); }
    part(mk, ell(0.04, 1, 1.8, 1.2), { ...D, name: "Nariz pequeña", pos: [0, 0.96, zf(0.96) + 0.02] });
    part(mk, ell(0.05, 1.3, 0.6, 0.8), { ...D, name: "Boca pequeña y cerrada", pos: [0, 0.83, zf(0.83)] });
    for (const sx of [-1, 1]) part(mk, ell(0.06, 0.6, 1, 0.8), { ...D, name: "Oreja", pos: [sx * 0.5, 1.05, 0] });
    // the coiffure: three crests front to back, braided rows between, a small knot at the crown
    for (const [x, h, w] of [[0, 0.5, 0.16], [-0.24, 0.36, 0.12], [0.24, 0.36, 0.12]]) part(mk, box(w, h, 0.9, 0.05), { ...D, name: "Peinado trenzado (una cresta)", pos: [x, 1.84 + h / 2, -0.04], ex: [x * 1.2, 0.6, 0] });
    const br = [];
    for (let i = 0; i < 6; i++) for (const sx of [-1, 1]) br.push([sx * 0.12, 1.9, -0.36 + 0.13 * i, 0, 0, Math.PI / 2, 1]);
    inst(mk, cyl(0.03, 0.12, 8), br, { ...D, name: "Trenzas" });
    part(mk, ell(0.09), { ...D, name: "Nudo en la coronilla", pos: [0, 2.4, 0.3] });
    for (const o of mk.children) if (o.isMesh) o.userData.home = null;
    labels.push(mark("anillos del cuello", () => mk.localToWorld(T1.set(0.85, 0.4, 0.4)).clone()), mark('water', () => V(X + 2.0, 0.3, 1.4), 'axis'),
      mark('coiffure', () => mk.localToWorld(T2.set(-0.7, 2.4, 0)).clone(), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'sowei'), up = smooth(0.04, 0.36, u) * (1 - smooth(0.86, 0.98, u));
      mk.position.set(X, -2.5 + 2.5 * up, 0); mk.visible = up > 0.01; mk.rotation.y = 0.5 * Math.sin(TAU * u);
      rings.forEach((r, i) => { const t = M.frac(3 * u + i / 3); r.scale.set(0.6 + 1.2 * t, 1, 0.6 + 1.2 * t); r.visible = t < 0.95 && up > 0.05 && up < 0.99; });
    });
  }

  // ---------- 6.2 the lukasa: a reader's finger moving bead to bead, reciting ----------
  {
    const X = ST.lukasa, Hb = 3.4;
    ground(root, { at: [X, 0, 0], w: 8, d: 6, name: "Suelo" });
    const g0 = new THREE.Group(); g0.position.set(X, 0.9, 0); g0.rotation.x = -0.75; root.add(g0);
    part(root, cyl(0.12, 0.9, 12), { pal: 'dark', tone: 'lo', name: "Soporte", pos: [X, 0.45, 0] });
    const lg = asm('lukasa', g0, { title: work(177).title, sub: `${work(177).culture.replace(/ \(.*/, '')} · ${work(177).medium}` });
    // the board: an hourglass, its ends rounded and wide, pinched at the waist to fit the left hand
    const wAt = v => 0.92 - 0.42 * Math.sin(Math.PI * v) ** 1.4;
    const sh = new THREE.Shape(); const N = 32;
    for (let i = 0; i <= N; i++) { const v = i / N; i ? sh.lineTo(wAt(v), v * Hb) : sh.moveTo(wAt(v), 0); }
    sh.quadraticCurveTo(0, Hb + 0.22, -wAt(1), Hb);
    for (let i = N - 1; i >= 0; i--) { const v = i / N; sh.lineTo(-wAt(v), v * Hb); }
    sh.quadraticCurveTo(0, -0.22, wAt(0), 0);
    part(lg, new THREE.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2, curveSegments: 16 }).translate(0, -Hb / 2, -0.14), { pal: 'paper', tone: 'mid', name: "La tabla (madera tallada)" });
    // the back: carved chevrons, seen at the edge as ridges
    inst(lg, box(0.5, 0.05, 0.05, 0.01), Array.from({ length: 10 }, (_, i) => [0, -Hb / 2 + 0.2 + i * 0.33, -0.2, 0, 0, i % 2 ? 0.5 : -0.5]), { pal: 'paper', tone: 'lo', name: "Chevrones tallados en la espalda" });
    // beads, shells and pins: small beads in clusters and in lines (roads, migrations), metal pins
    let s2 = 11; const r2 = () => (s2 = s2 * 16807 % 2147483647) / 2147483647;
    const STOPS = [[0, 0.88], [-0.5, 0.78], [0.45, 0.7], [0, 0.56], [-0.22, 0.42], [0.25, 0.32], [-0.45, 0.2], [0.4, 0.12], [0, 0.06]].slice(0, M.LUKASA.stops);
    const at = ([x, v]) => [x * wAt(v) / 0.92, v * Hb - Hb / 2];
    const small = [], pins = [];
    for (let c = 0; c < 7; c++) { const v = 0.08 + 0.84 * r2(), cx = (r2() * 2 - 1) * (wAt(v) - 0.3); for (let i = 0; i < 6; i++) small.push([cx + (r2() - 0.5) * 0.25, v * Hb - Hb / 2 + (r2() - 0.5) * 0.25, 0.06]); }
    for (const [a, b] of [[1, 2], [3, 4], [5, 6]]) { const [x0, y0] = at(STOPS[a]), [x1, y1] = at(STOPS[b]); for (let i = 1; i < 6; i++) small.push([x0 + (x1 - x0) * i / 6 + 0.12, y0 + (y1 - y0) * i / 6 - 0.1, 0.06]); }
    for (let i = 0; i < 14; i++) { const v = 0.05 + 0.9 * r2(); pins.push([(r2() * 2 - 1) * (wAt(v) - 0.15), v * Hb - Hb / 2, 0.08, Math.PI / 2]); }
    inst(lg, ell(0.045, 1, 1, 1, 10, 8), small, { pal: 'base', name: "Cuenta pequeña (una persona, un lugar, un suceso)" });
    inst(lg, cyl(0.02, 0.1, 6), pins, { pal: 'dark', name: "Clavija de metal" });
    const big = STOPS.map(p => { const [x, y] = at(p); return part(lg, ell(0.12, 1, 1, 1, 14, 10), { pal: 'blue', tone: 'mid', name: "Una cuenta grande dentro de un aro de cuentas pequeñas (un jefe, un lugar sagrado)", pos: [x, y, 0.06], ex: [0, 0, 0.6] }); });
    const ring = [];
    for (const b of big) for (let j = 0; j < 8; j++) { const a = TAU * j / 8; ring.push([b.position.x + 0.22 * Math.cos(a), b.position.y + 0.22 * Math.sin(a), 0.06]); }
    inst(lg, ell(0.045, 1, 1, 1, 8, 6), ring, { pal: 'blue', name: "Aro de cuentas pequeñas" });
    const pg = asm('path', g0, { title: "Una lectura", sub: "el dedo del lector pasa de cuenta en cuenta mientras recita" });
    const legs = big.slice(1).map(() => { const r = rod(pg, { r: 0.03, pal: 'red', name: "El recorrido del lector" }); r.userData.home = null; return r; });
    const finger = part(pg, new THREE.SphereGeometry(0.11, 14, 10), { pal: 'red', tone: 'hi', name: "La yema del dedo del lector" }); finger.userData.home = null;
    labels.push(mark("cuentas en aro: jefes, lugares sagrados", () => big[2].getWorldPosition(T1).add(V(1.0, 0.3, 0))), mark("dedo del lector", () => finger.getWorldPosition(T2).add(V(-1.0, 0.4, 0)), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'lukasa'), p = M.readU(u) * (big.length - 1), on = 1 - smooth(0.92, 0.99, u);
      legs.forEach((r, i) => { const t = Math.min(Math.max(p - i, 0), 1); r.visible = t > 0.01 && on > 0.5; if (r.visible) setRod(r, big[i].position.clone().add(V(0, 0, 0.12)), big[i].position.clone().lerp(big[i + 1].position, t).add(V(0, 0, 0.12))); });
      const i = Math.min(Math.floor(p), big.length - 2), t = smooth(0.15, 0.85, Math.min(p - i, 1));
      finger.position.copy(big[i].position).lerp(big[i + 1].position, t).add(V(0, 0, 0.3)); finger.visible = on > 0.5;
    });
  }

  // ---------- 6.2 the byeri: a guardian figure on the bark box of the ancestors' bones ----------
  // the Fang canon: an infant's large head and short legs on an adult's long, muscled torso; a crested coiffure with
  // plaits down the back; the face a concave heart; both hands holding an offering horn before the chest
  {
    const X = ST.byeri, g0 = turntable(root, X, { r: 1.6 });
    const bg = asm('box', g0, { title: "La caja relicario (nsekh byeri)", sub: "corteza, que guarda los cráneos y huesos de los antepasados" });
    part(bg, cyl(0.8, 1.5, 36), { pal: 'blue', tone: 'mid', name: "Caja de corteza", pos: [0, 0.75, 0], mat: ghost('blue', 0.35) });
    part(bg, cyl(0.84, 0.1, 36), { pal: 'blue', tone: 'mid', name: "Tapa", pos: [0, 1.55, 0] });
    for (const yb of [0.3, 1.2]) part(bg, new THREE.TorusGeometry(0.81, 0.025, 6, 48).rotateX(Math.PI / 2), { pal: 'blue', tone: 'mid', name: "Atadura alrededor de la caja", pos: [0, yb, 0] });
    for (const [x, z] of [[-0.3, 0.1], [0.3, -0.1], [0, 0.3]]) part(bg, new THREE.SphereGeometry(0.24, 16, 12).scale(1, 0.9, 1.15), { pal: 'paper', tone: 'mid', name: "Cráneo de un antepasado", pos: [x, 0.3, z] });
    part(bg, cyl(0.05, 0.9, 8).rotateZ(1.2), { pal: 'paper', tone: 'mid', name: "Hueso", pos: [0, 0.7, -0.2] });
    const fg = asm('byeri', g0, { title: work(179).title, sub: `${work(179).culture.replace(/ \(.*/, '')} · ${work(179).date}` });
    const fig = new THREE.Group(); fg.add(fig);
    const R = { pal: 'red', tone: 'hi', name: "Figura guardiana" };
    // y = 0 is the seat on the lid; legs bent over the box's front edge
    part(fig, ell(0.25, 1, 0.45, 0.8), { ...R, name: "Figura guardiana: caderas", pos: [0, 0.06, 0] });
    for (const sx of [-1, 1]) {
      limb(fig, [sx * 0.13, 0.06, 0.05], [sx * 0.15, 0.1, 0.42], 0.11, 0.1, R); part(fig, ell(0.1), { ...R, pos: [sx * 0.15, 0.1, 0.42] });
      limb(fig, [sx * 0.15, 0.1, 0.42], [sx * 0.12, -0.38, 0.48], 0.09, 0.07, R);
      part(fig, ell(0.07, 1, 0.5, 1.5), { ...R, name: "Figura guardiana: pie", pos: [sx * 0.12, -0.42, 0.55] });
    }
    lathe(fig, [[0, 0.04], [0.24, 0.06], [0.2, 0.3], [0.22, 0.55], [0.3, 0.85], [0.3, 0.95], [0.12, 1.02], [0, 1.03]], { ...R, sz: 0.72, name: "Figura guardiana: torso largo" });
    part(fig, ell(0.035), { ...R, name: "Figura guardiana: ombligo", pos: [0, 0.32, 0.16] });
    for (const sx of [-1, 1]) {
      part(fig, ell(0.1), { ...R, name: "Figura guardiana: hombro", pos: [sx * 0.3, 0.9, 0] });
      const el = [sx * 0.34, 0.5, 0.12], hd = [sx * 0.07, 0.58, 0.3];
      limb(fig, [sx * 0.3, 0.9, 0], el, 0.08, 0.065, R); limb(fig, el, hd, 0.065, 0.055, R);
    }
    horn(fig, [[0, 0.5, 0.33], [0, 0.6, 0.32], [0.02, 0.72, 0.28]], 0.05, 0.02, { ...R, name: "Cuerno de ofrendas, sostenido con ambas manos" });
    limb(fig, [0, 0.98, 0], [0, 1.14, 0.02], 0.09, 0.09, R);
    // the head, an infant's in proportion: domed forehead over a concave heart-shaped face, a pouting mouth
    const hc = 1.36;
    part(fig, ell(0.28, 0.88, 1.08, 0.95), { ...R, name: "Figura guardiana: cabeza", pos: [0, hc, 0] });
    const hs = new THREE.Shape(); hs.moveTo(0, -0.24); hs.quadraticCurveTo(0.22, 0.0, 0.18, 0.13); hs.quadraticCurveTo(0.1, 0.22, 0, 0.12); hs.quadraticCurveTo(-0.1, 0.22, -0.18, 0.13); hs.quadraticCurveTo(-0.22, 0, 0, -0.24);
    part(fig, new THREE.ExtrudeGeometry(hs, { depth: 0.02, bevelEnabled: false, curveSegments: 12 }), { pal: 'red', tone: 'mid', name: "Rostro: un corazón cóncavo", pos: [0, hc - 0.02, 0.25] });
    for (const sx of [-1, 1]) part(fig, cyl(0.035, 0.02, 12).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "Ojo (un disco de metal)", pos: [sx * 0.08, hc + 0.02, 0.29] });
    part(fig, ell(0.05, 1.2, 0.7, 1.1), { ...R, name: "Boca, haciendo puchero", pos: [0, hc - 0.17, 0.28] });
    part(fig, box(0.12, 0.5, 0.6, 0.05), { ...R, name: "Peinado: la cresta", pos: [0, hc + 0.27, -0.06] });
    for (const sx of [-1, 0, 1]) limb(fig, [sx * 0.12, hc + 0.05, -0.22], [sx * 0.13, hc - 0.4, -0.26], 0.04, 0.03, { ...R, name: "Peinado: trenzas a lo largo de la espalda" });
    const sitY = 1.6;
    labels.push(mark("figura guardiana", () => fig.localToWorld(T1.set(0, 1.95, 0)).clone()), mark("caja de corteza con reliquias", () => g0.localToWorld(T2.set(1.5, 0.9, 0.6)).clone(), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'byeri'), lift = smooth(0.25, 0.4, u) * (1 - smooth(0.68, 0.82, u)), dance = smooth(0.4, 0.45, u) * (1 - smooth(0.62, 0.67, u));
      fig.position.set(0, sitY + 1.4 * lift + 0.15 * dance * Math.abs(Math.sin(TAU * 6 * u)), 0.38 + 0.4 * lift);
      fig.rotation.set(0, dance * 0.6 * Math.sin(TAU * 3 * u), 0.12 * dance * Math.sin(TAU * 6 * u));
      g0.rotation.y = 0.4 * Math.sin(TAU * u);
    });
  }

  // ---------- 6.3 Great Zimbabwe: the Great Enclosure's wall rising course by course, the conical tower inside ----------
  // the enclosure about 90 × 68 m (0.12 per metre); the outer wall battered (narrowing as it rises) and highest on the
  // side by the tower, where a chevron band runs along its top; the parallel passage between it and an inner wall
  {
    const X = ST.zimbabwe, k = 0.12, Z = M.ZIMB, H = Z.h * k, A = 5.4, B = 4.1, NC = Z.courses;
    ground(root, { at: [X, 0, 0], w: 15, d: 12, name: "El valle bajo el Complejo de la Colina" });
    const ell2 = (a, b, t0, t1, n) => Array.from({ length: n + 1 }, (_, i) => { const t = t0 + (t1 - t0) * i / n; return [a * Math.cos(t), b * Math.sin(t)]; });
    // a wall along a path as courses: instances ordered course by course, so drawing the first c·n shows c courses
    function coursed(par, path, { t, full, name }) {
      const segs = [];
      for (let i = 0; i < path.length - 1; i++) { const [x0, z0] = path[i], [x1, z1] = path[i + 1], cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; segs.push({ cx, cz, len: Math.hypot(x1 - x0, z1 - z0), ry: -Math.atan2(z1 - z0, x1 - x0), h: full(cx, cz) }); }
      const rows = [];
      for (let c = 0; c < NC; c++) for (const s of segs) { const ch = s.h / NC; rows.push([X + s.cx, ch * (c + 0.5), s.cz, 0, s.ry, 0, s.len + t * 0.6, ch * 0.9, t * (1 - 0.4 * c / NC)]); }
      return { m: inst(par, box(1, 1, 1, 0.01), rows, { pal: 'paper', tone: 'mid', name }), n: segs.length, segs };
    }
    const hOut = (x, z) => H * (0.6 + 0.4 * Math.max(Math.cos(Math.atan2(z / B, x / A) - 0.2), 0));
    const wg = asm('wall', root, { title: "El muro exterior del Gran Recinto", sub: `granito en hiladas, sin mortero: unos ${Z.len} m de largo, hasta ${Z.h} m de alto` });
    // three entrances: north, north-west and west (gaps in the ring)
    const outer = [[0.25, 2.2], [2.45, 4.2], [4.45, 6.1]].map(([t0, t1]) => coursed(wg, ell2(A, B, t0, t1, 22), { t: 0.5, full: hOut, name: "Muro exterior (bloques de granito en hiladas)" }));
    // the chevron band along the top of the wall's highest stretch, toward the tower
    const chev = [];
    for (const { segs } of outer) for (const s of segs) {
      const ang = Math.atan2(s.cz / B, s.cx / A); if (Math.cos(ang - 0.2) < 0.75) continue;
      const nx = s.cx / (A * A), nz = s.cz / (B * B), nl = Math.hypot(nx, nz), ox = nx / nl, oz = nz / nl, tx = -oz, tz = ox;
      for (let j = -1; j <= 1; j++) for (const sg of [-1, 1]) chev.push([X + s.cx + ox * 0.22 + tx * (j * 0.2 + sg * 0.05), s.h * 0.86, s.cz + oz * 0.22 + tz * (j * 0.2 + sg * 0.05), 0, s.ry, sg * 0.8]);
    }
    const chevM = inst(wg, box(0.04, 0.16, 0.04, 0.01), chev, { pal: 'dark', name: "Banda de chevrones (un zigzag de piedras engastadas)" });
    const pg = asm('passage', root, { title: "El pasaje paralelo", sub: "un callejón estrecho amurallado dentro del muro exterior" });
    const inner = coursed(pg, ell2(A - 0.75, B - 0.75, -0.9, 1.1, 12), { t: 0.28, full: () => H * 0.7, name: "Muro interior del pasaje paralelo" });
    const tg = asm('tower', root, { title: "La torre cónica", sub: `unos ${Z.tower} m de alto, ${Z.towerD} m de ancho en la base` });
    const TH = Z.tower * k, TR = Z.towerD * k / 2, tx = X + A - 1.6;
    const tower = lathe(tg, [[0, 0], [TR, 0], [TR * 0.93, TH * 0.5], [TR * 0.78, TH * 0.95], [TR * 0.74, TH], [0, TH]], { pal: 'red', tone: 'hi', name: "Torre cónica (granito macizo)", pos: [tx, 0, 0.4] });
    tower.userData.home = null;
    const small = lathe(tg, [[0, 0], [TR * 0.55, 0], [TR * 0.45, TH * 0.45], [0, TH * 0.45]], { pal: 'base', tone: 'mid', name: "La pequeña torre cónica a su lado", pos: [tx - 0.62, 0, 0.75] });
    small.userData.home = null;
    let u0 = 0;
    labels.push(mark("torre cónica", () => V(tx, TH + 0.9, 0.4)), mark("muro exterior", () => V(X - A - 0.4, H + 0.4, 0.8), 'axis'), mark("pasaje paralelo", () => V(X + A + 0.4, 0.6, 1.8), 'axis'),
      mark("banda de chevrones", () => V(X + A + 0.6, H + 0.6, -0.4), 'axis'),
      { ...mark('', () => V(X - 2.5, 0.3, B + 1.6), 'board'), text: () => { const r = M.readingAt(u0); return M.smooth(0.46, 0.5, u0) > 0.5 ? `${r.y}, ${r.who}: ${r.said}` : `hiladas colocadas: ${Math.round(M.courseU(u0) * NC)} de ${NC}`; } });
    ups.push(s => {
      u0 = M.U(s, 'zimbabwe');
      const c = smooth(0.96, 1, u0) > 0.5 ? 0 : Math.round(M.courseU(u0) * NC);
      for (const w of [...outer, inner]) w.m.count = c * w.n;
      chevM.visible = c === NC;
      const t = Math.max(smooth(0.3, 0.5, u0) * (1 - smooth(0.96, 1, u0)), 1e-3);
      for (const m of [tower, small]) { m.scale.y = t; m.visible = t > 0.01; }
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
