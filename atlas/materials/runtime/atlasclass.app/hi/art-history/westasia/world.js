// The figure for West and Central Asia, 500 BCE–1980 CE: one scene per page along +x, the camera flying between them.
// Colour code. The cover (the region): each work's site is a pin that rises when the clock reaches its date, red once it
// has. The basin: red the frieze of figures, blue the four roundels with horsemen. Bahram Gur: red the circuit the eye
// travels round the hero, blue the karg. The Ardabil Carpet: red the medallion and its pendants, blue the two lamps and
// the lines of sight to them. The Kaaba: red the band of gold-embroidered text (the hizam) and the Black Stone's corner,
// blue the pilgrims of the tawaf. The Jowo: red the image, blue the pilgrims on their three circuits. Isfahan: red the
// four iwans, blue the hypostyle's piers. Gayumars: red the triangle of the three protagonists, blue the landscape
// breaking into the margins. Petra: red the Hellenistic facade, blue the urn. Bamiyan: red the western Buddha, blue the
// eastern. The Dome of the Rock: red the geometry of the plan and the dome, blue the two ambulatories. The Qur'an folio:
// red the long horizontal strokes of the Kufic script, blue the illuminated sura title. Every loop closes on its run.
// Each scene is blocked in after the work itself (photographs, plans and published sizes, cited in model.js).
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V, TONE } from '../engine/parts.js';
import { rod, setRod, dot } from '../kit.js';
import { hexMap, pawn } from '../maps.js';
import { MAPS } from '../geo.js';
import { ground, column, gable, drum, walls, slab, panel, guide, outline, mark as pt, grow } from '../art.js';
import { work } from '../works.js';
import * as M from './model.js';

export const ST = { map: 0, basin: 60, bahram: 80, ardabil: 100, kaaba: 125, jowo: 150, isfahan: 178, gayumars: 206, petra: 226, bamiyan: 250, dome: 280, quran: 304 };
const TAU = 2 * Math.PI;
const { smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const T1 = V();
const short = n => work(n).title.split(/[,:(]/)[0].trim();
let seed = 7;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;

// where the map sits (the crop is centred on [x, 0, 0]), so pages.js can aim at it
export const MAPAT = { map: { key: 'islam', x: ST.map, width: 58, crop: [28, 93, 14, 45] } };
function placeOf(name) {
  const o = MAPAT[name], m = MAPS[o.key], cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2, c = o.crop || [...m.lon, ...m.lat];
  return { o, k, at: [o.x - ((c[0] + c[1]) / 2 - lonC) * cosR * k, 0, ((c[2] + c[3]) / 2 - latC) * k] };
}
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "भूमि" }); };
function turntable(root, X, { r = 1.6, name = "चबूतरा" } = {}) {
  part(root, cyl(r, 0.2, 48), { pal: 'base', tone: 'lo', name, pos: [X, 0.1, 0] });
  const g = new THREE.Group(); g.position.set(X, 0.2, 0); root.add(g); return g;
}
// a panel's patches and discs, made inside an assembly: a copy of the panel's frame in that assembly, so they light with it
const mirrors = new Map();
function on(pan, g) {
  const key = pan.group.uuid + g.uuid;
  if (!mirrors.has(key)) { const m = new THREE.Group(); m.position.copy(pan.group.position); m.quaternion.copy(pan.group.quaternion); g.add(m); mirrors.set(key, m); }
  return mirrors.get(key);
}
// a disc (or a sector of one) on a panel's face at (u, v), radius r in world units; sy stretches it along v
const disc = (pan, g, [u, v], r, { pal = 'red', tone = 'mid', name = "चकती", a0 = 0, a = TAU, lift = 0.05, sy = 1 } = {}) =>
  part(on(pan, g), new THREE.CylinderGeometry(r, r, 0.04, 40, 1, false, a0, a).rotateX(Math.PI / 2).scale(1, sy, 1), { pal, tone, name, pos: [(u - 0.5) * pan.w, v * pan.h, 0.03 + lift] });
// a block on a panel (u0..u1 × v0..v1), raised a little: a text block, a figure's place, a border
const pat = (pan, g, [u0, v0, u1, v1], { pal = 'base', tone = 'mid', name = "क्षेत्रफल", lift = 0.03, d = 0.04 } = {}) =>
  part(on(pan, g), box(Math.abs(u1 - u0) * pan.w, Math.abs(v1 - v0) * pan.h, d, 0.01), { pal, tone, name, pos: [((u0 + u1) / 2 - 0.5) * pan.w, (v0 + v1) / 2 * pan.h, 0.03 + lift + d / 2] });
// a ring of pawns walking a circle (r) at the angle a(i) set each frame; returned for update
const ring = (parent, n, r, { pal = 'blue', s = 0.7, name = "तीर्थयात्री" } = {}) => Array.from({ length: n }, (_, i) => { const p = pawn(parent, { pal, s, name }); p.traverse(o => { if (o.userData) o.userData.home = null; }); return { p, a0: TAU * i / n + 0.3 * rand(), r: r + 0.25 * (rand() - 0.5) }; });
const walk = (list, X, Z, a) => { for (const w of list) { const t = w.a0 + a; w.p.position.set(X + w.r * Math.cos(t), 0, Z - w.r * Math.sin(t)); w.p.rotation.y = t; } };
// many copies of one shape, placed once at build, in one draw call: each [x, y, z, ry, s, sy]
const M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), E4 = new THREE.Euler(0, 0, 0, 'YXZ'), S4 = V(), P4 = V();
function many(parent, geo, list, { pal = 'paper', tone = 'mid', name, ex = [0, 0, 0] } = {}) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), list.length);
  list.forEach(([x, y, z, ry = 0, s = 1, sy = s, rx = 0], i) => m.setMatrixAt(i, M4.compose(P4.set(x, y, z), Q4.setFromEuler(E4.set(rx, ry, 0)), S4.set(s, sy, s))));
  m.computeBoundingSphere();
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: m.position.clone(), ex: V(...ex) };
  parent.add(m); return m;
}
const V2 = (x, y) => new THREE.Vector2(x, y);
// a pointed (two-centred) arch of span w springing at height s and rising `rise` above it: its points from the right
// foot of the curve over the crown to the left (rise = w/2 is a round arch)
function archPts(w, s, rise, n = 10) {
  const c = (rise * rise - w * w / 4) / w, R = w / 2 + c, a1 = Math.atan2(rise, c), pts = [];
  for (let i = 0; i <= n; i++) { const a = a1 * i / n; pts.push([-c + R * Math.cos(a), s + R * Math.sin(a)]); }
  return [...pts, ...pts.slice(0, -1).reverse().map(([x, y]) => [-x, y])];
}
// a wall w wide, h high, t thick (facing +z, its bottom centre at the origin), with arched openings to the ground at
// `doors` [{ x, w, s, rise }] and arched windows `wins` [{ x, y, w, s, rise }] (s, the springing, from the opening's foot)
function pierced(w, h, t, doors = [], wins = []) {
  const pts = [[-w / 2, 0]];
  for (const o of [...doors].sort((a, b) => a.x - b.x)) pts.push([o.x - o.w / 2, 0], ...archPts(o.w, o.s, o.rise).reverse().map(([x, y]) => [o.x + x, y]), [o.x + o.w / 2, 0]);
  pts.push([w / 2, 0], [w / 2, h], [-w / 2, h]);
  const sh = new THREE.Shape(pts.map(([x, y]) => V2(x, y)));
  for (const o of wins) sh.holes.push(new THREE.Path([[o.w / 2, 0], ...archPts(o.w, o.s, o.rise), [-o.w / 2, 0]].map(([x, y]) => V2(o.x + x, o.y + y))));
  return new THREE.ExtrudeGeometry(sh, { depth: t, bevelEnabled: false, curveSegments: 6 }).translate(0, 0, -t / 2);
}
// a solid of revolution from a profile [[r, y], ...] (a dome, a vessel, a robed body)
const lathe = (prof, seg = 48) => new THREE.LatheGeometry(prof.map(([r, y]) => V2(r, y)), seg);
// a material of one's own, so a thing can fade without fading every other thing of its colour
function fader(group, pal) { const mat = shadeMat(pal).clone(); group.traverse(o => { if (o.isMesh && o.material.uniforms) o.material = mat; }); return v => { mat.uniforms.uOpacity.value = v; mat.transparent = v < 0.999; mat.depthWrite = v >= 0.999; }; }

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover: the unit's eleven works, each rising at its site when the clock reaches its date ----------
  {
    const map = mapOf(root, 'map');
    const pins = Object.entries(M.SITE).map(([n, [lo, la]]) => {
      const w = work(+n), g = asm(`w${n}`, root, { title: w.title, sub: `${w.place || w.culture} · ${w.date}` });
      return { n: +n, w, pin: map.pin(g, lo, la, { pal: 'red', name: w.title, s: 1.6 }) };
    });
    let year = M.MAP.from;
    // 'axis' labels hang to the left of their anchor (their right edge is on it): those placed right of a pin are moved by
    // about their own width
    const NUDGE = { 181: [3.3, 0.3], 185: [5.9, 0], 188: [3.4, -0.75], 183: [3.9, 0], 187: [4.4, -0.75], 186: [5.0, 0.8], 189: [-0.4, -0.7], 190: [-0.4, 0.2], 191: [6.4, -0.4], 182: [-0.4, 0], 184: [-0.4, 0] };
    const SHORT = { 187: "क़ुरआन का पृष्ठ", 189: "बहराम गूर", 190: "गयूमर्स का दरबार", 191: "अर्दबील क़ालीन", 182: "बामियान के बुद्ध" };
    labels.push(...pins.map(({ n, w }) => mark(`${n}. ${SHORT[n] || short(n)}`, () => year >= w.y[0] ? map.P(...M.SITE[n], 1.0).add(V(NUDGE[n][0], 0, NUDGE[n][1])) : null, 'axis')),
      { ...mark('', () => map.P(30, 16, 0.2), 'board'), text: () => M.fmtYear(year) });
    ups.push(s => {
      year = M.mapYear(M.U(s, 'map'));
      for (const p of pins) grow(p.pin, smooth(p.w.y[0] - 40, p.w.y[0] + 40, year));
      map.flush();
    });
  }

  // ---------- 7.1 the basin: a brass basin turning, its frieze and roundels; silver hammered into a cut ----------
  {
    const X = ST.basin, R = 1.9, H = 2 * R * M.BASIN.h / M.BASIN.d, B = M.BASIN;
    const g0 = turntable(root, X, { r: 2.2 }), bg = asm('basin', g0, { title: work(188).title, sub: `${work(188).medium} · ${B.d} सेमी चौड़ा` });
    // the profile (after the Louvre's photographs): a flat base about two-thirds the rim's width, the wall flaring almost
    // straight to an everted lip; outside, from the rim down: a band of running animals, the main frieze with its four
    // roundels, a second band of animals; inside, fish and water creatures on the bottom
    const prof = [[0.64, 0], [0.67, 0.03], [0.82, 0.45], [0.95, 0.92], [1, 1]].map(([r, v]) => new THREE.Vector2(R * r, H * v));
    // a shell: up the outside, over the lip, down the inside (so the inner face faces in, and hides what is behind)
    const shell = [new THREE.Vector2(0, 0), ...prof, ...prof.slice().reverse().map(p => new THREE.Vector2(p.x - 0.05, Math.max(p.y, 0.04))), new THREE.Vector2(0, 0.04)];
    part(bg, new THREE.LatheGeometry(shell, 64), { pal: 'paper', tone: 'mid', name: "पीटकर बनाया पीतल का हौज़" });
    const radAt = v => { for (let i = 1; i < prof.length; i++) if (v * H <= prof[i].y) { const a = prof[i - 1], b = prof[i], t = (v * H - a.y) / (b.y - a.y); return a.x + (b.x - a.x) * t; } return R; };
    const tilt = v => Math.atan2(radAt(v + 0.02) - radAt(v - 0.02), 0.04 * H);
    const band = (g, v0, v1, pal, name) => part(g, new THREE.CylinderGeometry(radAt(v1) + 0.02, radAt(v0) + 0.02, (v1 - v0) * H, 64, 1, true), { pal, tone: 'mid', name, pos: [0, (v0 + v1) / 2 * H, 0] });
    const onWall = (a, v, out = 0.05) => [(radAt(v) + out) * Math.sin(a), v * H, (radAt(v) + out) * Math.cos(a)];
    const fg = asm('frieze', g0, { title: "बाहरी पट्टी", sub: `पैदल चलती ${B.onFoot} आकृतियाँ, चाँदी और सोने की जड़ाई वाली` });
    band(fg, 0.3, 0.8, 'red', "पैदल चलती आकृतियों की पट्टी");
    // the twenty figures, in four groups of five between the roundels: a robed body and a head each
    const who = Array.from({ length: B.onFoot }, (_, i) => { const grp = Math.floor(i / 5), j = i % 5; return Math.PI / 4 + grp * Math.PI / 2 + (j - 2) * 0.2; });
    many(fg, cyl(0.075, 0.3, 12, 0.045), who.map(a => [...onWall(a, 0.5, 0.06), a, 1, 1, tilt(0.5)]), { pal: 'paper', tone: 'mid', name: "पैदल चलती एक आकृति (चाँदी की जड़ाई)" });
    many(fg, new THREE.SphereGeometry(0.05, 12, 8), who.map(a => [...onWall(a, 0.68, 0.06), a]), { pal: 'paper', tone: 'mid', name: "पैदल चलती एक आकृति (चाँदी की जड़ाई)" });
    const ag = asm('animals', g0, { title: "दौड़ते जानवरों की पट्टियाँ", sub: "मुख्य पट्टी के ऊपर और नीचे" });
    band(ag, 0.84, 0.94, 'base', "दौड़ते जानवरों की पट्टी"); band(ag, 0.15, 0.26, 'base', "दौड़ते जानवरों की पट्टी");
    for (const v of [0.89, 0.205]) many(ag, box(0.15, 0.06, 0.03, 0.01), Array.from({ length: 26 }, (_, i) => { const a = TAU * i / 26; return [...onWall(a, v, 0.04), a, 1, 1, tilt(v)]; }), { pal: 'paper', tone: 'lo', name: "दौड़ता हुआ एक पशु" });
    const rg = asm('roundels', g0, { title: `${B.roundels} गोल पदक`, sub: "हर एक घुड़सवार: शिकारी, एक चौगान खिलाड़ी, एक तीरंदाज़" });
    const rounds = Array.from({ length: B.roundels }, (_, i) => { const a = TAU * i / B.roundels, g = new THREE.Group(); g.position.set(...onWall(a, 0.55, 0.05)); g.rotation.order = 'YXZ'; g.rotation.set(tilt(0.55), a, 0); rg.add(g);
      part(g, cyl(0.3, 0.04, 32).rotateX(Math.PI / 2), { pal: 'blue', tone: 'hi', name: "घुड़सवार वाला गोल पदक", ex: [0, 0, 0.5] });
      part(g, box(0.26, 0.1, 0.03, 0.01), { pal: 'paper', tone: 'mid', name: "घोड़ा", pos: [0, -0.04, 0.04], ex: [0, 0, 0.5] });
      part(g, cyl(0.03, 0.14, 8), { pal: 'paper', tone: 'mid', name: "सवार", pos: [0.02, 0.07, 0.04], ex: [0, 0, 0.5] });
      return g; });
    // inside, on the bottom: fish and water creatures
    many(bg, new THREE.SphereGeometry(0.1, 12, 8).scale(1.6, 0.25, 0.6), Array.from({ length: 11 }, (_, i) => { const a = TAU * i / 11, r = i % 2 ? 0.5 : 0.9; return [r * Math.cos(a), 0.035, r * Math.sin(a), -a]; }), { pal: 'dark', tone: 'lo', name: "मछलियाँ और जल-जीव (भीतर, तल पर)" });
    // the inlay: a brass block with a cut, and a strip of silver hammered into it, four times a loop
    const ig = asm('inlay', root, { title: "जड़ाई", sub: "चाँदी और सोना पीतल के कटावों में पीटकर बैठाए गए" });
    part(ig, box(1.2, 0.3, 0.7, 0.02), { pal: 'base', tone: 'mid', name: "पीतल (कटा हुआ खंड)", pos: [X + 3.4, 0.15, 0.4] });
    part(ig, box(0.5, 0.05, 0.72, 0.005), { pal: 'dark', tone: 'mid', name: "कटाव (एक खाँचा, नीचे से चौड़ा)", pos: [X + 3.4, 0.29, 0.4] });
    const strip = part(ig, box(0.46, 0.05, 0.6, 0.005), { pal: 'paper', tone: 'hi', name: "चाँदी की पट्टी" }); strip.userData.home = null;
    const ham = part(ig, box(0.3, 0.22, 0.3, 0.03), { pal: 'dark', tone: 'mid', name: "हथौड़ा (योजनाबद्ध)" }); ham.userData.home = null;
    labels.push(mark("आकृतियों की पट्टी", () => V(X + R + 0.6, 0.2 + 0.55 * H, 0), 'axis'), mark('roundel', () => rounds[0].getWorldPosition(T1).add(V(0, 0.5, 0))), mark("चाँदी पीटकर बैठाई गई", () => V(X + 3.4, 1.2, 0.4), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'basin'); g0.rotation.y = TAU * u;
      const k = Math.abs(Math.sin(Math.PI * 4 * u)), seat = smooth(0.05, 0.4, u) * (1 - smooth(0.9, 1, u));
      strip.position.set(X + 3.4, 0.33 + 0.4 * (1 - seat), 0.4); ham.position.set(X + 3.4, 0.47 + 0.4 * (1 - seat) + 0.35 * k, 0.4);
    });
  }

  // ---------- 7.1 Bahram Gur: a folio, text above and below, and the circuit the eye travels round the hero ----------
  {
    const X = ST.bahram, B = M.BAHRAM, ph = 4.2, pw = ph * B.w / B.h;
    const pan = panel(root, { at: [X, 0, 0], w: pw, h: ph, frame: 0.05, name: "पृष्ठ" });
    const tg = asm('text', root, { title: "पाठ", sub: "फ़िरदौसी की पंक्तियाँ छह स्तंभों में, चित्र के ऊपर और नीचे" });
    for (const [v0, v1] of [[0.79, 0.95], [0.05, 0.21]]) {
      pat(pan, tg, [0.07, v0, 0.93, v1], { pal: 'base', name: "पाठ-खंड" });
      for (let c = 1; c < 6; c++) guide(tg, pan, [0.07 + 0.86 * c / 6, v0], [0.07 + 0.86 * c / 6, v1], { pal: 'dark', r: 0.008, name: "स्तंभ-रेखा" });
    }
    // the painting, blocked in after the Harvard folio: the ruled frame between the text blocks, the karg sprawled across
    // the foreground with its head turned to us at the centre, Bahram on his horse at the right, his crown cut by the
    // frame, and the tree on the left arching its branch over the scene
    const ell = (g, [u, v], ru, rv, rot, o) => { const m = disc(pan, g, [u, v], ru * pw, { ...o, sy: rv * ph / (ru * pw) }); m.rotation.z = rot || 0; return m; };
    const kg = asm('karg', root, { title: "कार्ग", sub: "एक सींगदार भेड़िया; उसका शरीर आँख को बाईं ओर खींचता है" });
    ell(kg, [0.3, 0.33], 0.21, 0.045, 0.06, { pal: 'blue', name: "कर्ग का शरीर, बाईं ओर फैला हुआ" });
    pt(kg, pan, [0.5, 0.36], { pal: 'blue', r: 0.13, name: "कर्ग का सिर, हमारे निकट, बीच में, खून टपकाता हुआ" });
    guide(kg, pan, [0.5, 0.38], [0.4, 0.5], { pal: 'blue', r: 0.03, name: "कार्ग का सींग" });
    for (const [a, b2] of [[[0.16, 0.31], [0.13, 0.25]], [[0.22, 0.3], [0.24, 0.24]], [[0.38, 0.31], [0.36, 0.25]], [[0.44, 0.31], [0.47, 0.25]], [[0.1, 0.33], [0.04, 0.38]]])
      guide(kg, pan, a, b2, { pal: 'blue', r: 0.022, name: "कर्ग की टाँगें और पूँछ" });
    for (const [a, b2] of [[[0.24, 0.35], [0.29, 0.43]], [[0.33, 0.36], [0.39, 0.42]]]) guide(kg, pan, a, b2, { pal: 'ink', r: 0.01, name: "कर्ग में धँसा एक तीर" });
    const hg = asm('hero', root, { title: "बहराम गूर", sub: `एक ससानी राजा (${B.reign[0]}–${B.reign[1]}), मुकुट पहने, घोड़े पर` });
    ell(hg, [0.76, 0.47], 0.12, 0.045, 0.12, { pal: 'base', tone: 'hi', name: "घोड़ा, कर्ग की ओर पिछली टाँगों पर खड़ा" });
    guide(hg, pan, [0.67, 0.49], [0.61, 0.57], { pal: 'base', r: 0.05, name: "घोड़े की गर्दन" });
    ell(hg, [0.6, 0.57], 0.035, 0.02, 0.5, { pal: 'base', name: "घोड़े का सिर" });
    for (const [a, b2] of [[[0.84, 0.44], [0.87, 0.3]], [[0.8, 0.43], [0.8, 0.3]], [[0.69, 0.45], [0.6, 0.42]], [[0.7, 0.44], [0.7, 0.31]], [[0.87, 0.49], [0.92, 0.42]]])
      guide(hg, pan, a, b2, { pal: 'base', r: 0.028, name: "घोड़े की टाँगें, एक कर्ग के ऊपर उठी हुई" });
    pat(pan, hg, [0.71, 0.5, 0.8, 0.68], { pal: 'base', name: "बहराम गुर, कवच पहने", lift: 0.08 });
    pt(hg, pan, [0.755, 0.735], { pal: 'base', r: 0.11, name: "बहराम गुर का सिर" });
    pat(pan, hg, [0.725, 0.76, 0.785, 0.82], { pal: 'base', name: "उसका मुकुट, चौखटे के ऊपरी किनारे से कटा हुआ" });
    guide(hg, pan, [0.72, 0.65], [0.64, 0.7], { pal: 'base', r: 0.03, name: "उसकी बाँह, तलवार उठाते हुए" });
    guide(hg, pan, [0.64, 0.7], [0.58, 0.64], { pal: 'ink', r: 0.014, name: "तलवार" });
    const tr = asm('tree', root, { title: "एक गाँठदार पेड़", sub: "चीनी भू-दृश्य चित्रकला के अनुसार" });
    outline(tr, pan, [[0.07, 0.22], [0.93, 0.22], [0.93, 0.78], [0.07, 0.78]], { pal: 'dark', r: 0.01, name: "चित्र का रेखांकित चौखटा" });
    pat(pan, tr, [0.07, 0.22, 0.93, 0.29], { pal: 'base', tone: 'lo', name: "ज़मीन: घास और चट्टानों की ढलान", lift: 0, d: 0.02 });
    [[0.13, 0.22], [0.11, 0.36], [0.16, 0.48], [0.15, 0.58], [0.2, 0.64], [0.26, 0.68], [0.36, 0.71], [0.46, 0.73]].reduce((a, b2) => (guide(tr, pan, a, b2, { pal: 'dark', r: 0.045, name: "पेड़ और डाल" }), b2));
    guide(tr, pan, [0.16, 0.5], [0.08, 0.62], { pal: 'dark', r: 0.03, name: "पेड़ और डाल" });
    for (const [u, v, r] of [[0.46, 0.74, 0.07], [0.33, 0.73, 0.06], [0.09, 0.64, 0.05], [0.22, 0.68, 0.05]]) ell(tr, [u, v], r, r * 0.45, 0, { pal: 'dark', tone: 'lo', name: "पत्तियाँ, तेज़ तूलिका-स्पर्श में", lift: 0.02 });
    // the circuit: horn → branch → hero → his gaze → the horse → the karg's head → the horn
    const C = [[0.4, 0.5], [0.26, 0.66], [0.46, 0.72], [0.7, 0.75], [0.58, 0.55], [0.78, 0.48], [0.5, 0.36], [0.4, 0.5]];
    const cg = asm('circuit', root, { title: "नायक के चारों ओर एक चक्र", sub: "सींग, डाल, नायक, दृष्टि, घोड़ा, फिर कार्ग तक" });
    const segs = C.slice(1).map(() => guide(cg, pan, [0, 0], [0, 0], { pal: 'red', r: 0.028, name: "आँख का रास्ता" }));
    const tip = pt(cg, pan, C[0], { pal: 'red', r: 0.09, name: "आँख, यात्रा करती हुई" });
    const L = C.slice(1).map((p, i) => Math.hypot(p[0] - C[i][0], (p[1] - C[i][1]) * ph / pw)), tot = L.reduce((a, b) => a + b);
    labels.push(mark("बहराम गूर", () => pan.P(0.72, 0.84, 0.3)), mark('karg', () => pan.P(0.22, 0.27, 0.3)), mark("पाठ के छह स्तंभ", () => pan.P(0.5, 0.99, 0.3), 'axis'), mark('tree', () => pan.P(0.08, 0.55, 0.3), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'bahram'), d = smooth(0.05, 0.8, u) * tot, gone = smooth(0.9, 1, u);
      let acc = 0;
      segs.forEach((g, i) => { const t = Math.min(Math.max((d - acc) / L[i], 0), 1); acc += L[i]; g.visible = t > 0.001 && gone < 0.99; if (g.visible) g.set(C[i], [C[i][0] + (C[i + 1][0] - C[i][0]) * t, C[i][1] + (C[i + 1][1] - C[i][1]) * t]); });
      let a = 0, i = 0; while (i < L.length - 1 && a + L[i] < d) a += L[i++];
      const t = Math.min((d - a) / L[i], 1), p = [C[i][0] + (C[i + 1][0] - C[i][0]) * t, C[i][1] + (C[i + 1][1] - C[i][1]) * t];
      tip.position.copy(pan.P(p[0], p[1], 0.1)); tip.visible = gone < 0.99;
    });
  }

  // ---------- 7.1 the Ardabil Carpet: woven row by row on the loom, then seen from its end ----------
  {
    const X = ST.ardabil, C = M.CARPET, K = 0.006, Lc = C.l * K, Wc = C.w * K;
    const pan = panel(root, { at: [X, 0, Lc / 2], w: Wc, h: Lc, flat: true, frame: 0.07, name: "करघा और क़ालीन" });
    pan.face.userData.home = null;
    // each thing shows once the weaving line has passed its near edge (v, a fraction of the length)
    const items = [], put = (m, v) => { m.userData.home = null; items.push({ m, v }); return m; };
    // the borders (after the V&A's photograph): the main border about a tenth of the width on every side
    const bu = 0.1, bv = bu * Wc / Lc;
    // things that grow with the weaving (the field, the side borders): [mesh, v0, v1]
    const rolls = [], roll = (m, v0, v1) => { m.userData.home = null; const r = { m, v0, v1, y: m.position.y }; rolls.push(r); return r; };
    // a flat shape lying on the carpet at (u, v), turned by rot (radians, 0 = its +y toward the far end)
    const flat = (g, shape, [u, v], { pal = 'red', tone = 'mid', name, rot = 0, lift = 0.05 } = {}) => {
      const m = part(on(pan, g), new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false, curveSegments: 12 }), { pal, tone, name, pos: [(u - 0.5) * pan.w, v * pan.h, 0.03 + lift] }); m.rotation.z = rot; return m; };
    const fld = asm('field', root, { title: "खेत", sub: "गहरा नीला, कुंडलित बेल-बूटों की दो परतों से भरा" });
    roll(pat(pan, fld, [bu, bv, 1 - bu, 1 - bv], { pal: 'dark', tone: 'lo', name: "कुंडलित बेल-बूटों का गहरा नीला क्षेत्र", lift: 0, d: 0.02 }), bv, 1 - bv);
    const mg = asm('medallion', root, { title: "केंद्रीय पदक", sub: `${C.pendants} अंडाकार लटकनों वाला सूर्यमंडल (शम्सा)` });
    // the sunburst: a medallion with sixteen points, a pool of lotuses at its heart
    const sun = new THREE.Shape(Array.from({ length: 128 }, (_, i) => { const t = TAU * i / 128, r = 0.55 * (0.84 + 0.16 * Math.abs(Math.cos(C.pendants / 2 * t))); return V2(r * Math.cos(t), r * Math.sin(t)); }));
    put(flat(mg, sun, [0.5, 0.5], { name: "केंद्रीय पदक, एक सूर्य-किरण आकृति (कालीन में पीली)" }), 0.5 - 0.55 / Lc);
    put(disc(pan, mg, [0.5, 0.5], 0.15, { pal: 'base', name: "पदक के केंद्र में कमलों वाला एक कुंड", lift: 0.08 }), 0.5 - 0.15 / Lc);
    for (let i = 0; i < C.pendants; i++) { const a = TAU * (i + 0.5) / C.pendants, rr = i % 2 ? 1.05 : 0.95, u = 0.5 + rr * Math.cos(a) / Wc, v = 0.5 + 1.15 * rr * Math.sin(a) / Lc;
      const m = disc(pan, mg, [u, v], i % 2 ? 0.07 : 0.09, { name: "अंडाकार लटकन", sy: 1.6 }); m.rotation.z = a - Math.PI / 2; put(m, v - 0.03); }
    for (const [u, v, a0] of [[bu, bv, 0], [1 - bu, bv, Math.PI / 2], [1 - bu, 1 - bv, Math.PI], [bu, 1 - bv, 1.5 * Math.PI]]) put(disc(pan, mg, [u, v], 0.55, { name: "कोने में चौथाई पदक", a0: a0 + Math.PI / 2, a: Math.PI / 2, lift: 0.04 }), v > 0.5 ? 1 - bv - 0.55 / Lc : bv);
    const bg = asm('border', root, { title: "किनारे की पट्टियाँ", sub: "कार्तूश और गुलाब-बूटे, और दो संकरी घुमावदार पट्टियाँ" });
    for (const [u0, v0, u1, v1] of [[0, 0, 1, bv], [0, 1 - bv, 1, 1]]) put(pat(pan, bg, [u0, v0, u1, v1], { pal: 'base', name: "किनारा" }), v0);
    for (const [u0, u1] of [[0, bu], [1 - bu, 1]]) roll(pat(pan, bg, [u0, 0, u1, 1], { pal: 'base', name: "किनारा" }), 0, 1);
    // along the main border, long cartouches between round rosettes
    for (const side of [bu / 2, 1 - bu / 2]) for (let i = 0; i < 12; i++) { const v = 0.05 + 0.9 * (i + 0.5) / 12, rose = i % 2;
      put(disc(pan, bg, [side, v], rose ? 0.1 : 0.08, { pal: 'paper', name: rose ? "गुलाबनुमा अलंकरण (रोज़ेट)" : "कार्तूश", sy: rose ? 1 : 2.4, lift: 0.08 }), v); }
    for (const end of [bv / 2, 1 - bv / 2]) for (let i = 0; i < 5; i++) { const u = bu + (1 - 2 * bu) * (i + 0.5) / 5, rose = i % 2;
      const m = disc(pan, bg, [u, end], rose ? 0.1 : 0.08, { pal: 'paper', name: rose ? "गुलाबनुमा अलंकरण (रोज़ेट)" : "कार्तूश", sy: rose ? 1 : 2.4, lift: 0.08 }); m.rotation.z = Math.PI / 2; put(m, end - 0.01); }
    for (const [a, b] of [[[bu, bv], [1 - bu, bv]], [[bu, 1 - bv], [1 - bu, 1 - bv]]]) put(guide(bg, pan, a, b, { pal: 'dark', r: 0.012, name: "मियांडर की संकरी किनारी" }), a[1]);
    for (const u of [bu, 1 - bu]) roll(guide(bg, pan, [u, bv], [u, 1 - bv], { pal: 'dark', r: 0.012, name: "मियांडर की संकरी किनारी" }), 0.035, 0.965).u = u;
    // at the near end, the panel with Hafiz's couplet, the date and Maqsud of Kashan's name
    const ig = asm('inscription', root, { title: "अभिलेख", sub: `हाफ़िज़ का एक दोहा, तिथि AH ${C.ah} और कारीगर का नाम` });
    put(pat(pan, ig, [0.4, bv + 0.012, 0.6, bv + 0.04], { pal: 'paper', name: "अभिलेख-पट्टिका (दोहा, तिथि और कारीगर का नाम)", lift: 0.03 }), bv + 0.012);
    const lg = asm('lamps', root, { title: "दो लटके हुए दीपक", sub: "एक दूसरे से बड़ा, लंबी धुरी पर" });
    // a mosque lamp: a flared neck, a round body, a foot; its neck toward the medallion it hangs from
    const LAMP = [[0.25, -1], [0.2, -0.85], [0.55, -0.45], [0.6, -0.1], [0.45, 0.2], [0.22, 0.35], [0.25, 0.7], [0.45, 1]];
    const lampShape = r => new THREE.Shape([...LAMP, ...LAMP.slice().reverse().map(([x, y]) => [-x, y])].map(([x, y]) => V2(x * r, y * r)));
    const lamps = M.LAMPS.map(l => { const r = l.s * Wc;
      put(flat(lg, lampShape(r), [0.5, l.v], { pal: 'blue', tone: 'hi', name: l.name, rot: l.v < 0.5 ? 0 : Math.PI }), l.v - r / Lc);
      put(guide(lg, pan, [0.5, l.v + (l.v < 0.5 ? 1 : -1) * r / Lc], [0.5, l.v < 0.5 ? 0.5 - 0.55 / Lc : 0.5 + 0.55 / Lc], { pal: 'blue', r: 0.015, name: "दीपक की ज़ंजीर" }), Math.min(l.v, 0.5)); return { l }; });
    // the loom's beam, moving up the carpet as the rows go in
    const beam = rod(root, { r: 0.05, pal: 'ink', name: "बुनाई की रेखा (अब तक गाँठी गई पंक्तियाँ)" });
    // the viewer at the near end, and the lines of sight to each lamp's two edges
    const eye = V(X, 1.0, Lc / 2 + 1.3), sg = asm('sight', root, { title: "सिरे से देखा गया", sub: "निकट का दीपक छोटा है: यहाँ से दोनों एक जैसे दिखते हैं" });
    const viewer = pawn(sg, { pal: 'dark', s: 3, name: "गलीचे के सिरे पर एक दर्शक" }); viewer.position.set(X, 0, Lc / 2 + 1.3);
    const rays = lamps.flatMap(({ l }) => [-1, 1].map(sx => ({ r: rod(sg, { r: 0.012, pal: 'blue', name: "दृष्टि-रेखा" }), p: pan.P(0.5 + sx * l.s, l.v, 0.05) })));
    let woven = 0;
    labels.push(mark('medallion', () => pan.P(0.5, 0.5, 0.6)), ...lamps.map(({ l }) => mark(l.v < 0.5 ? "छोटा दीपक" : "बड़ा दीपक", () => woven > l.v ? pan.P(0.82, l.v, 0.3) : null, 'axis')),
      mark("बुनाई की रेखा", () => woven > 0.02 && woven < 0.99 ? pan.P(1.12, woven, 0.2) : null, 'axis'));
    ups.push(s => {
      const u = M.U(s, 'ardabil'), w = M.weaveU(u), sight = M.sightU(u); woven = w;
      for (const { m, v } of items) m.visible = w > v + 0.005;
      for (const r of rolls) { const t = Math.min(Math.max((w - r.v0) / (r.v1 - r.v0), 0), 1); r.m.visible = t > 0.002; if (r.m.visible && r.u != null) r.m.set([r.u, r.v0], [r.u, r.v0 + t * (r.v1 - r.v0)]); else if (r.u == null) { r.m.scale.y = Math.max(t, 1e-3); r.m.position.y = r.y + (t - 1) * (r.v1 - r.v0) * Lc / 2; } }
      pan.face.scale.y = Math.max(w, 1e-3); pan.face.position.y = Lc * w / 2; pan.face.visible = w > 0.002;
      beam.visible = w > 0.002 && w < 0.999; if (beam.visible) setRod(beam, pan.P(-0.03, w, 0.08), pan.P(1.03, w, 0.08));
      viewer.visible = sight > 0.01; for (const { r, p } of rays) { r.visible = sight > 0.01; if (r.visible) setRod(r, eye, eye.clone().lerp(p, sight)); }
    });
  }

  // ---------- 7.2 the Kaaba: the cube in its kiswa, its door, the Hijr Ismail, and the tawaf, seven circuits counterclockwise ----------
  {
    // north is −z, east +x; the corners point roughly to the compass, so the walls face the diagonals: the long northeast
    // wall (with the door) and the short northwest wall (with the Hijr Ismail) face the way we look from
    const X = ST.kaaba, k = 0.2, K = M.KAABA, A = M.KAABA_AT, a = K.d * k, b = K.w * k, h = (K.h[0] + K.h[1]) / 2 * k;
    part(root, cyl(4.6, 0.06, 64), { pal: 'board', tone: 'faint', name: "मताफ़ (परिक्रमा का संगमरमर का फ़र्श)", pos: [X, 0.03, 0] });
    const th = Math.atan(b / a), cg = asm('kaaba', root, { title: work(183).title, sub: "ग्रेनाइट की चिनाई किस्वा में, काले रेशम की" });
    // local +x is the northeast wall, local −z the northwest; the corner (a/2, b/2) is the eastern one, at +x
    const g = new THREE.Group(); g.position.set(X, 0.06, 0); g.rotation.y = th; cg.add(g);
    part(g, box(a, h, b, 0.02), { pal: 'dark', tone: 'mid', name: "काबा अपनी किस्वा (काले रेशम) में", pos: [0, h / 2, 0] });
    part(g, box(a + 0.14, 0.1, b + 0.14, 0.03), { pal: 'paper', tone: 'mid', name: "शाद्हरवान, उसका ढालू संगमरमर का आधार", pos: [0, 0.05, 0] });
    // the door, raised above the pavement near the eastern corner, under its curtain (the sitara), embroidered in gold
    const dz = b / 2 - A.doorFromCorner * k;
    part(g, box(0.05, (A.doorH + 0.9) * k, (A.doorW + 0.9) * k, 0.01), { pal: 'base', tone: 'mid', name: "दरवाज़े का परदा (सितारा), सोने की कढ़ाई वाला", pos: [a / 2 + 0.03, (A.doorUp + A.doorH / 2 + 0.2) * k, dz], ex: [0.5, 0, 0] });
    part(g, box(0.06, A.doorH * k, A.doorW * k, 0.01), { pal: 'paper', tone: 'mid', name: "सोने का दरवाज़ा, फ़र्श से लगभग 2 m ऊपर", pos: [a / 2 + 0.06, (A.doorUp + A.doorH / 2) * k, dz], ex: [0.7, 0, 0] });
    // the golden rainspout (mizab) over the Hijr
    part(g, box(0.07, 0.06, 0.36, 0.01), { pal: 'paper', tone: 'mid', name: "सोने का वर्षा-प्रणाल (मीज़ाब)", pos: [0, h - 0.08, -b / 2 - 0.16] });
    // under the hizam, the kiswa's panels of verses at the corners
    for (const [x, z, ry] of [[a / 2, b / 2 - 0.3, 0], [a / 2, -b / 2 + 0.3, 0], [-a / 2, b / 2 - 0.3, 0], [-a / 2, -b / 2 + 0.3, 0], [a / 2 - 0.3, -b / 2, Math.PI / 2], [-a / 2 + 0.3, -b / 2, Math.PI / 2], [a / 2 - 0.3, b / 2, Math.PI / 2], [-a / 2 + 0.3, b / 2, Math.PI / 2]])
      part(g, box(0.03, 0.34, 0.22, 0.01), { pal: 'base', tone: 'lo', name: "किस्वा पर आयतों की एक पट्टिका", pos: [x + Math.sign(x) * 0.01 * (ry ? 0 : 1), h * K.band - 0.32, z + Math.sign(z) * 0.01 * (ry ? 1 : 0)], rot: [0, ry, 0] });
    const hz = asm('hizam', cg, { title: "हिज़ाम", sub: "सोने में कढ़ी क़ुरआनी पाठ की एक पट्टी" });
    part(hz, box(a + 0.05, 0.18, b + 0.05, 0.01), { pal: 'red', tone: 'hi', name: "हिज़ाम: सुनहरे धागे में क़ुरआनी पाठ", pos: [X, 0.06 + h * K.band, 0], rot: [0, th, 0], ex: [0, 0.5, 0] });
    const bs = asm('stone', cg, { title: "काला पत्थर", sub: "पूर्वी कोने में जड़ा, जहाँ से हर परिक्रमा शुरू होती है" });
    const L = Math.hypot(a, b), corner = V(X + L / 2 + 0.03, 0.06 + A.stoneUp * k, 0);
    part(bs, new THREE.SphereGeometry(0.11, 18, 12), { pal: 'red', tone: 'hi', name: "काला पत्थर", pos: corner.toArray() });
    part(bs, new THREE.TorusGeometry(0.13, 0.03, 8, 24).rotateY(Math.PI / 2), { pal: 'red', tone: 'hi', name: "उसका चाँदी का चौखटा", pos: corner.toArray() });
    // the Hijr Ismail: a low semicircular wall off the northwest wall, open at both ends
    const hr = A.hijrOut * k * 0.62, hs = new THREE.Shape(); hs.absarc(0, 0, hr + 0.1, 0.12, Math.PI - 0.12, false); hs.absarc(0, 0, hr, Math.PI - 0.12, 0.12, true);
    part(g, new THREE.ExtrudeGeometry(hs, { depth: A.hijrH * k, bevelEnabled: false, curveSegments: 32 }).rotateX(-Math.PI / 2), { pal: 'paper', tone: 'mid', name: "हिज्र इस्माईल (हतीम), एक नीची मुड़ी दीवार", pos: [0, 0, -b / 2 - A.hijrOut * k + hr + 0.05] });
    // the Maqam Ibrahim: a small gilded shrine in front of the door
    const mq = V(a / 2 + A.maqam * k * 0.95, 0, dz - 0.5).applyAxisAngle(V(0, 1, 0), th).add(V(X, 0.06, 0));
    part(cg, cyl(0.16, 0.26, 16), { pal: 'paper', tone: 'mid', name: "मक़ाम इब्राहीम (उसका आधार)", pos: [mq.x, mq.y + 0.13, mq.z] });
    part(cg, cyl(0.1, 0.24, 16), { pal: 'paper', tone: 'mid', name: "मक़ाम इब्राहीम (सुनहरा खोल)", pos: [mq.x, mq.y + 0.38, mq.z] });
    part(cg, new THREE.SphereGeometry(0.1, 16, 8, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "मक़ाम इब्राहीम (उसका गुंबद)", pos: [mq.x, mq.y + 0.5, mq.z] });
    const start = rod(root, { r: 0.025, pal: 'ink', name: "काले पत्थर के कोने से: जहाँ से हर परिक्रमा शुरू होती है" });
    setRod(start, V(X + L / 2 + 0.2, 0.08, 0), V(X + 4.5, 0.08, 0));
    const pg = asm('tawaf', root, { title: "तवाफ़", sub: `${K.circuits} परिक्रमाएँ, वामावर्त` });
    const crowd = [...ring(pg, 18, 2.6), ...ring(pg, 24, 3.3), ...ring(pg, 28, 4.0)];
    const one = pawn(pg, { pal: 'ink', s: 0.8, name: "एक तीर्थयात्री, जिसका पीछा चारों ओर किया गया" }); one.traverse(o => { if (o.userData) o.userData.home = null; });
    let u0 = 0;
    const hijrAt = V(0, 0, -b / 2 - A.hijrOut * k).applyAxisAngle(V(0, 1, 0), th).add(V(X, 0.5, 0));
    labels.push(mark("काला पत्थर", () => corner.clone().add(V(0.5, 0.5, 0))), mark('hizam', () => V(X, 0.06 + h * K.band + 0.35, 0).add(V(a / 2 + 0.3, 0, -b / 4).applyAxisAngle(V(0, 1, 0), th)), 'axis'),
      mark('door', () => V(a / 2 + 0.3, (A.doorUp + A.doorH) * k + 0.2, dz).applyAxisAngle(V(0, 1, 0), th).add(V(X, 0, 0)), 'axis'),
      mark("हिज्र इस्माईल", () => hijrAt, 'axis'), mark("मक़ाम इब्राहीम", () => mq.clone().add(V(0, 0.9, 0)), 'axis'),
      { ...mark('', () => V(X - 3.6, 0.3, 4.6), 'board'), text: () => `${K.circuits} में से परिक्रमा ${M.circuitOf(u0)}` });
    ups.push(s => {
      u0 = M.U(s, 'kaaba'); const a = TAU * K.circuits * u0;   // counterclockwise seen from above: the angle grows
      walk(crowd, X, 0, a);
      one.position.set(X + 3.0 * Math.cos(a), 0, -3.0 * Math.sin(a)); one.rotation.y = a;
    });
  }

  // ---------- 7.2 the Jowo Rinpoche: the image in its chapel, and the three pilgrim circuits of Lhasa ----------
  {
    const X = ST.jowo, J = M.JOWO;
    part(root, cyl(6.2, 0.06, 64), { pal: 'board', tone: 'faint', name: "पुराना ल्हासा (रेखाचित्र)", pos: [X, 0.03, 0] });
    const jg = asm('jowo', root, { title: work(184).title, sub: `${work(184).medium.split(';')[0]}` });
    // the image as it sits today: Shakyamuni cross-legged on a lotus throne, the right hand touching the earth, the left
    // in the lap holding the bowl, crowned (the crown Tsongkhapa first offered), before a nimbus, under a canopy on pillars
    const o = new THREE.Group(); o.position.set(X, 0.06, -0.35); jg.add(o);
    const seg = (g, A, B, r, opt) => { const d = V(...B).sub(V(...A)), m = part(g, cyl(r, d.length(), 12, r * 0.85), { ...opt, pos: V(...A).add(V(...B)).multiplyScalar(0.5).toArray() }); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return m; };
    const red = { pal: 'red', tone: 'mid' };
    part(o, box(1.5, 0.36, 1.0, 0.03), { pal: 'base', tone: 'mid', name: "सिंहासन", pos: [0, 0.18, 0.1] });
    part(o, cyl(0.6, 0.14, 32, 0.48), { pal: 'base', tone: 'mid', name: "कमलासन", pos: [0, 0.43, 0.1] });
    part(o, new THREE.SphereGeometry(1, 28, 14).scale(0.52, 0.16, 0.34), { ...red, name: "जोवो: पैर मुड़े हुए (पद्मासन)", pos: [0, 0.58, 0.12] });
    part(o, lathe([[0, 0], [0.21, 0], [0.22, 0.15], [0.25, 0.36], [0.24, 0.46], [0.12, 0.53], [0, 0.53]], 32).scale(1, 1, 0.68), { ...red, name: "जोवो: धड़, वस्त्र और रत्नों से सजा", pos: [0, 0.6, 0] });
    part(o, cyl(0.06, 0.12, 12), { ...red, name: "जोवो: गर्दन", pos: [0, 1.17, 0] });
    part(o, new THREE.SphereGeometry(0.13, 20, 14), { ...red, name: "जोवो: सिर (लगभग बारह वर्ष के बुद्ध)", pos: [0, 1.3, 0.01] });
    part(o, new THREE.TorusGeometry(0.2, 0.025, 8, 32).rotateX(Math.PI / 2).scale(1, 1, 0.7), { pal: 'red', tone: 'hi', name: "अर्पित रत्नों के हार", pos: [0, 1.05, 0.04] });
    part(o, new THREE.TorusGeometry(0.135, 0.02, 8, 24).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: `मुकुट (पहली बार त्सोंगखापा ने अर्पित किया, ${J.crowned})`, pos: [0, 1.39, 0.01] });
    for (let i = -2; i <= 2; i++) { const t = i * 0.42; part(o, box(0.09, 0.17, 0.02, 0.01), { pal: 'red', tone: 'hi', name: `मुकुट (पहली बार त्सोंगखापा ने अर्पित किया, ${J.crowned})`, pos: [0.14 * Math.sin(t), 1.47, 0.01 + 0.14 * Math.cos(t)], rot: [-0.2, t, 0] }); }
    // right hand (on our left) down over the knee, touching the earth; left hand in the lap with the bowl
    seg(o, [-0.24, 1.05, 0], [-0.31, 0.8, 0.05], 0.055, { ...red, name: "जोवो: दायीं बाँह" });
    seg(o, [-0.31, 0.8, 0.05], [-0.36, 0.56, 0.36], 0.045, { ...red, name: "जोवो: दायाँ हाथ, भूमि को छूता हुआ" });
    seg(o, [0.24, 1.05, 0], [0.3, 0.8, 0.04], 0.055, { ...red, name: "जोवो: बायीं बाँह" });
    seg(o, [0.3, 0.8, 0.04], [0.05, 0.7, 0.22], 0.045, { ...red, name: "जोवो: बायाँ हाथ, गोद में" });
    part(o, new THREE.SphereGeometry(0.09, 16, 8, 0, TAU, Math.PI / 2, Math.PI / 2), { ...red, name: "भिक्षा-पात्र", pos: [0.01, 0.76, 0.24] });
    // the nimbus behind, and the canopy on its two pillars
    const nb = new THREE.Shape([[0.7, 0], ...archPts(1.4, 1.25, 0.8), [-0.7, 0]].map(([x, y]) => V2(x, y)));
    part(o, new THREE.ExtrudeGeometry(nb, { depth: 0.06, bevelEnabled: false }), { pal: 'base', tone: 'lo', name: "प्रभामंडल (तराशी और सुनहरी पृष्ठभूमि)", pos: [0, 0.36, -0.42] });
    part(o, cyl(0.3, 0.04, 32).rotateX(Math.PI / 2), { pal: 'paper', tone: 'lo', name: "प्रभामंडल", pos: [0, 1.32, -0.33] });
    for (const sx of [-1, 1]) part(o, cyl(0.06, 2.5, 12), { pal: 'paper', tone: 'mid', name: "चंदोवे का स्तंभ (ड्रैगन उकेरे हुए)", pos: [sx * 0.95, 1.25, 0.25] });
    part(o, box(2.2, 0.16, 0.7, 0.02), { pal: 'paper', tone: 'mid', name: "कैनोपी", pos: [0, 2.55, 0] });
    part(o, new THREE.ConeGeometry(1.3, 0.5, 4).rotateY(Math.PI / 4).scale(1, 1, 0.45), { pal: 'paper', tone: 'mid', name: "चंदोवे की सुनहरी छत", pos: [0, 2.88, 0] });
    const chapel = asm('chapel', root, { title: "जोवो का कक्ष", sub: "जोखांग के हृदय में" });
    walls(chapel, [[-1.25, 0.9], [-1.25, -0.95], [1.25, -0.95], [1.25, 0.9]], { at: [X, 0.06, 0], h: 2.2, t: 0.1, pal: 'paper', name: "कक्ष की दीवारें" });
    const tg = asm('temple', root, { title: "जोखांग", sub: `इसका सबसे पुराना भाग ${J.temple}` });
    walls(tg, [[-2.2, 2.2], [-2.2, -2.2], [2.2, -2.2], [2.2, 2.2], [0.5, 2.2]], { at: [X, 0.06, 0], h: 0.7, t: 0.14, pal: 'paper', name: "मंदिर की दीवारें" });
    for (const [x, z] of [[-2.9, 2.6], [-2.5, -3.0], [3.0, -2.4], [2.8, 2.7], [0.2, -3.95], [-3.95, -0.3]]) part(root, box(0.8, 0.4, 0.6, 0.03), { pal: 'base', tone: 'lo', name: "पुराने नगर के घर (रेखाचित्र)", pos: [X + x, 0.26, z] });
    const R = [1.6, 3.1, 5.0], N = [8, 14, 22], LAPS = [2, 1, 1], NAME = ["नांगखोर", "बरखोर", "लिंगखोर"];
    const rings = R.map((r, i) => { const g = asm(`ring${i}`, root, { title: `${NAME[i]}`, sub: ["मंदिर के भीतर की परिक्रमा", `मंदिर के चारों ओर, लगभग ${J.barkhorKm} km`, "पुराने नगर के चारों ओर"][i] });
      part(g, new THREE.TorusGeometry(r, 0.03, 8, 96).rotateX(Math.PI / 2), { pal: 'base', tone: 'lo', name: `${NAME[i]} पथ`, pos: [X, 0.07, 0] });
      return ring(g, N[i], r, { s: 0.6, name: `${NAME[i]} पर तीर्थयात्री` }); });
    labels.push(mark("जोवो", () => V(X, 3.5, -0.35)), ...R.map((r, i) => mark(NAME[i], () => V(X + r * 0.71, 0.4, r * 0.71 + 0.3), 'axis')));
    ups.push(s => { const u = M.U(s, 'jowo'); rings.forEach((g, i) => walk(g, X, 0, -TAU * LAPS[i] * u)); });   // clockwise from above: the angle falls
  }

  // ---------- 7.2 the Great Mosque of Isfahan: the plan built up in its stages ----------
  {
    const X = ST.isfahan, b = 0.5, cx = 1.75, cz = 2.0;   // court half-width and half-depth; qibla toward −z
    const zq = -cz - M.BAYS.qibla * b, zb = cz + M.BAYS.back * b, xs = cx + M.BAYS.side * b;
    slab(root, [[-xs, zb], [xs, zb], [xs, zq], [-xs, zq]], { at: [X, 0, 0], h: 0.06, name: "मस्जिद का फ़र्श" });
    walls(root, [[-xs, zb], [xs, zb], [xs, zq], [-xs, zq], [-xs, zb]], { at: [X, 0.06, 0], h: 0.5, t: 0.08, pal: 'paper', tone: 'lo', name: "बाहरी दीवार" });
    part(root, box(2 * cx - 0.1, 0.02, 2 * cz - 0.1, 0.01), { pal: 'board', tone: 'faint', name: "आँगन (सहन)", pos: [X, 0.07, 0] });
    const hy = asm('hypostyle', root, { title: "हाइपोस्टाइल", sub: `ईंट के स्तंभ, बगलों में ${M.BAYS.side} खाने गहरे, क़िबले के सामने ${M.BAYS.back}, उस पर ${M.BAYS.qibla}` });
    // which stage takes each pier away: the south dome, the iwans
    const gone = (x, z) => (Math.abs(x) < 0.8 && z < zq + 1.6) ? 1 : (Math.abs(x) < 0.65 && (z < -cz && z > -cz - 1.2 || z > cz && z < cz + 1.0)) || (Math.abs(z) < 0.65 && Math.abs(x) > cx && Math.abs(x) < cx + 1.0) ? 3 : 99;
    const piers = [];
    for (let x = -xs + b / 2; x < xs; x += b) for (let z = zq + b / 2; z < zb; z += b) {
      if (Math.abs(x) < cx && Math.abs(z) < cz) continue;
      const m = part(hy, cyl(0.07, 0.7, 10), { pal: 'blue', tone: 'mid', name: "ईंट का स्तंभ", pos: [X + x, 0.41, z] }); m.userData.home = null;
      piers.push({ m, at: gone(x, z) });
    }
    const dg = asm('domes', root, { title: "दो सल्जूक़ गुंबद", sub: `दक्षिण वाला मिहराब के ऊपर (${M.STAGES[1].when}), उत्तर वाला (${M.STAGES[2].when})` });
    // a Seljuk dome chamber: a square room, an octagonal zone of transition (the squinches, lined with muqarnas), and a
    // slightly pointed dome
    const domeAt = (z, s, nm) => { const g = new THREE.Group(); g.position.set(X, 0.06, z); dg.add(g);
      part(g, box(1.5 * s, 1.0 * s, 1.5 * s, 0.02), { pal: 'paper', tone: 'mid', name: `${nm}: वर्गाकार कक्ष`, pos: [0, 0.5 * s, 0] });
      part(g, new THREE.CylinderGeometry(0.72 * s, 0.78 * s, 0.25 * s, 8).rotateY(Math.PI / 8), { pal: 'paper', tone: 'mid', name: `${nm}: संक्रमण क्षेत्र (मुक़र्नस स्क्विंच)`, pos: [0, 1.12 * s, 0] });
      part(g, lathe(archPts(1.36 * s, 0, 0.82 * s).slice(0, 11), 40), { pal: 'paper', tone: 'mid', name: `${nm}: गुंबद, थोड़ा नुकीला`, pos: [0, 1.245 * s, 0], ex: [0, 0.8, 0] }); return g; };
    const south = domeAt(zq + 0.8, 1, "निज़ाम अल-मुल्क का गुंबद"), north = domeAt(zb + 0.7, 0.75, "ताज अल-मुल्क का गुंबद");
    const ig = asm('iwans', root, { title: "चार ईवान", sub: "आँगन की ओर खुले तिजोरीदार कक्ष, हर तरफ़ एक" });
    // an iwan: a tall screen (the pishtaq) on the court with a pointed arch, and the vaulted hall behind it; the south one,
    // toward the mihrab dome, the largest
    const IW = [[0, -cz, 0, 1.5, 1.9], [0, cz, Math.PI, 1.1, 1.4], [cx, 0, -Math.PI / 2, 1.1, 1.4], [-cx, 0, Math.PI / 2, 1.1, 1.4]];
    const iw = IW.map(([x, z, ry, wd, hh]) => { const g = new THREE.Group(); g.position.set(X + x, 0.06, z); g.rotation.y = ry; ig.add(g);
      const door = [{ x: 0, w: wd * 0.62, s: hh * 0.5, rise: hh * 0.32 }];
      part(g, pierced(wd, hh, 0.14, door), { pal: 'red', tone: 'mid', name: "पिश्ताक: आँगन की ओर इवान का ऊँचा पर्दा", pos: [0, 0, 0] });
      part(g, pierced(wd * 0.8, hh * 0.88, 0.9, door), { pal: 'red', tone: 'mid', name: "इवान: आँगन की ओर खुला मेहराबदार कक्ष, मुकर्नस से सजा", pos: [0, 0, -0.5] });
      return g; });
    const tg = asm('minarets', root, { title: "सफ़ावी मीनारें और टाइलें", sub: "दक्षिणी इवान पर दो मीनारें, 17वीं शताब्दी" });
    // the two minarets stand on the south iwan's screen
    const mins = [-1, 1].map(sx => { const g = new THREE.Group(); g.position.set(X + sx * 0.64, 0.06 + IW[0][4], -cz); tg.add(g);
      part(g, cyl(0.07, 1.1, 16, 0.06), { pal: 'paper', tone: 'mid', name: "मीनार (सफ़ावी)", pos: [0, 0.55, 0] });
      part(g, cyl(0.1, 0.06, 16), { pal: 'paper', tone: 'mid', name: "मीनार की बालकनी", pos: [0, 1.0, 0] });
      part(g, new THREE.ConeGeometry(0.06, 0.16, 16), { pal: 'paper', tone: 'mid', name: "मीनार की टोपी", pos: [0, 1.18, 0] });
      return g; });
    // the court's two-storey arcades between the iwans, faced in glazed tile
    const arcades = [];
    for (const [x, z, ry, L, wd] of [[0, -cz, 0, 2 * cx, IW[0][3]], [0, cz, Math.PI, 2 * cx, IW[1][3]], [cx, 0, -Math.PI / 2, 2 * cz, IW[2][3]], [-cx, 0, Math.PI / 2, 2 * cz, IW[3][3]]])
      for (const sd of [-1, 1]) { const l = (L - wd) / 2 - 0.02, n = Math.max(2, Math.round(l / 0.32)), xs0 = Array.from({ length: n }, (_, i) => -l / 2 + l * (i + 0.5) / n), ow = l / n * 0.62;
        const g = new THREE.Group(); g.position.set(X + x, 0.06, z); g.rotation.y = ry; tg.add(g);
        part(g, pierced(l, 0.9, 0.1, xs0.map(x => ({ x, w: ow, s: 0.24, rise: 0.16 })), xs0.map(x => ({ x, y: 0.5, w: ow, s: 0.18, rise: 0.14 }))), { pal: 'paper', tone: 'mid', name: "आँगन का दो मंज़िला मेहराबदार गलियारा, चमकीली टाइलों से मढ़ा", pos: [sd * (wd / 2 + l / 2 + 0.01), 0, -0.06] });
        arcades.push(g); }
    const qg = asm('qibla', root, { title: "क़िबला", sub: "मक्का की दिशा, जिसकी ओर हर नमाज़ पढ़ी जाती है" });
    const qa = rod(qg, { r: 0.04, pal: 'ink', name: "क़िबला-धुरी (मक्का की ओर)" }); setRod(qa, V(X, 0.12, 0.8), V(X, 0.12, zq - 0.9));
    part(qg, new THREE.ConeGeometry(0.14, 0.35, 16).rotateX(-Math.PI / 2), { pal: 'ink', tone: 'hi', name: "क़िबला-धुरी (मक्का की ओर)", pos: [X, 0.12, zq - 1.0] });
    let st = 0;
    labels.push(mark('qibla', () => V(X, 0.5, zq - 1.4), 'axis'), mark('court', () => V(X, 0.3, 0.6), 'axis'), mark('iwan', () => st >= 3 ? V(X + cx, 1.8, 0) : null),
      mark("मिहराब का गुंबद", () => st >= 1 ? V(X, 2.6, zq + 0.8) : null, 'axis'), mark("उत्तरी गुंबद", () => st >= 2 ? V(X, 2.0, zb + 0.7) : null, 'axis'),
      { ...mark('', () => V(X - xs - 0.3, 0.3, zb + 1.4), 'board'), text: () => `${M.STAGES[st].when}: ${M.STAGES[st].name}` });
    ups.push(s => {
      const u = M.U(s, 'isfahan'), end = 1 - smooth(0.93, 1, u), at = i => smooth(M.STAGE_U[i], M.STAGE_U[i] + 0.06, u) * end;
      st = Math.max(M.stageOf(u), 0);
      for (const p of piers) grow(p.m, at(0) * (p.at < 99 ? 1 - at(p.at) : 1));
      grow(south, at(1)); grow(north, at(2)); iw.forEach(a => grow(a, at(3))); mins.forEach(m => grow(m, at(4))); arcades.forEach(m => grow(m, at(4)));
    });
  }

  // ---------- 7.2 the Court of Gayumars: the triangle of three figures, and the landscape breaking into the margins ----------
  {
    const X = ST.gayumars, G = M.GAYU, ph = 4.4, pw = ph * G.w / G.h;
    const pan = panel(root, { at: [X, 0, 0], w: pw, h: ph, frame: 0.05, name: "पृष्ठ" });
    const P0 = [0.14, 0.1], P1 = [0.86, 0.88];
    const ell = (g, [u, v], ru, rv, rot, o) => { const m = disc(pan, g, [u, v], ru * pw, { ...o, sy: rv * ph / (ru * pw) }); m.rotation.z = rot || 0; return m; };
    const fg = asm('frame', root, { title: "रेखांकित चौखटा", sub: "चित्र की किनारी, जिसे चित्र तोड़ देता है" });
    outline(fg, pan, [[P0[0], P0[1]], [P1[0], P0[1]], [P1[0], P1[1]], [P0[0], P1[1]]], { pal: 'dark', r: 0.015, name: "चित्र का रेखांकित चौखटा" });
    const mg = asm('margin', root, { title: "हाशियों में", sub: "भू-दृश्य और सुनहरा आकाश तीन ओर चौखटे से आगे निकल जाते हैं" });
    const spill = [[0.14, 0.1], [0.04, 0.3], [0.06, 0.62], [0.02, 0.86], [0.2, 0.97], [0.5, 0.95], [0.78, 0.98], [0.97, 0.84], [0.93, 0.55], [0.96, 0.3], [0.86, 0.1]];
    const sp = spill.slice(1).map(() => guide(mg, pan, [0, 0], [0, 0], { pal: 'blue', r: 0.022, name: "चित्र का किनारा, चौखटे के पार" }));
    const tg = asm('triangle', root, { title: "तीन मुख्य पात्र", sub: "गयूमर्स, उसका पुत्र सियामक, देवदूत सुरूश" });
    const who = [[0.5, 0.74, "गयूमर्स, चट्टानी सिंहासन पर"], [0.3, 0.42, "सियामक, उसका पुत्र"], [0.7, 0.44, "सुरूश, वह देवदूत जो उसे चेतावनी देता है"]];
    // a figure on the page: a robed body and a head (seated: shorter and wider)
    const person = (g, [u, v], { pal = 'paper', name, sit = false, s = 1, lift = 0.06 } = {}) => {
      pat(pan, g, sit ? [u - 0.055 * s, v - 0.045 * s, u + 0.055 * s, v + 0.025 * s] : [u - 0.028 * s, v - 0.07 * s, u + 0.028 * s, v + 0.02 * s], { pal, name, lift });
      disc(pan, g, [u, v + 0.04 * s], 0.075 * s, { pal, name, lift: lift + 0.01 }); };
    who.forEach(([u, v, nm], i) => person(tg, [u, v], { pal: 'red', name: nm, sit: i === 0, s: i === 0 ? 1.3 : 1.15, lift: 0.08 }));
    const tri = who.map(() => guide(tg, pan, [0, 0], [0, 0], { pal: 'red', r: 0.026, name: "तीनों आकृतियों से बना त्रिभुज" }));
    // the mountain: rocks heaped in a cone from the stream at the bottom up to Gayumars's throne, under a gold sky that
    // runs out over the top margin; trees at either side
    const rg = asm('rocks', root, { title: "चट्टानों में चेहरे", sub: "पत्थर में छिपे दर्जनों मानव और पशु चेहरे" });
    const half = v => 0.37 - 0.36 * (v - 0.14) / 0.62, rocks = [];
    for (let i = 0; i < 70; i++) { const v = 0.15 + 0.58 * Math.sqrt(rand()), u = 0.5 + (2 * rand() - 1) * half(v); rocks.push([u, v, 0.05 + 0.06 * rand(), rand() * Math.PI]); }
    const hill = new THREE.Shape([[0.1, 0.14], [0.2, 0.3], [0.17, 0.4], [0.27, 0.5], [0.25, 0.6], [0.36, 0.66], [0.4, 0.74], [0.5, 0.79], [0.6, 0.74], [0.66, 0.67], [0.76, 0.6], [0.74, 0.5], [0.83, 0.41], [0.8, 0.3], [0.9, 0.14]].map(([u, v]) => V2((u - 0.5) * pw, v * ph)));
    part(on(pan, rg), new THREE.ExtrudeGeometry(hill, { depth: 0.02, bevelEnabled: false }), { pal: 'base', tone: 'lo', name: "पर्वत", pos: [0, 0, 0.035] });
    const rockGeo = new THREE.CylinderGeometry(1, 1, 0.15, 9).rotateX(Math.PI / 2);
    for (const [k, pal] of [[0, 'base'], [1, 'board']]) many(on(pan, rg), rockGeo, rocks.filter((_, i) => i % 2 === k).map(([u, v, r]) => [(u - 0.5) * pw, v * ph, 0.05 + 0.01 * k, 0, r * pw, r * pw * 0.7]), { pal, tone: 'mid', name: "चट्टानें, नीले से हरे में बदलती हुई" });
    const mg2 = asm('court', root, { title: "न्यायालय", sub: "गयूमर्स के लोग तेंदुए की खाल में, पर्वत के चारों ओर घेरा बनाए" });
    for (let i = 0; i < 14; i++) { const t = Math.PI * (0.08 + 0.84 * i / 13), u = 0.5 + 0.32 * Math.cos(t + Math.PI), v = 0.5 - 0.22 * Math.sin(t) + 0.08 * (i % 2);
      person(mg2, [u, v], { pal: 'paper', name: "तेंदुए की खाल पहने एक दरबारी", s: 0.8 }); }
    for (let i = 0; i < 5; i++) person(mg2, [0.36 + 0.07 * i, 0.62 + 0.03 * Math.abs(i - 2)], { pal: 'paper', name: "तेंदुए की खाल पहने एक दरबारी", s: 0.75 });
    pat(pan, mg, [0.14, 0.76, 0.86, 0.88], { pal: 'base', tone: 'lo', name: "सुनहरा आकाश", lift: 0, d: 0.02 });
    pat(pan, mg, [0.22, 0.88, 0.8, 0.95], { pal: 'base', tone: 'lo', name: "सुनहरा आकाश, चौखटे के पार", lift: 0, d: 0.02 });
    for (const [x, x2, top] of [[0.12, 0.08, 0.8], [0.88, 0.94, 0.7]]) { guide(mg, pan, [x, 0.1], [x2, top], { pal: 'dark', r: 0.022, name: "एक पेड़, चौखटे के पार जाता हुआ" }); ell(mg, [x2, top], 0.045, 0.035, 0, { pal: 'dark', tone: 'lo', name: "पत्तियाँ", lift: 0.02 }); }
    [[0.18, 0.13], [0.32, 0.16], [0.46, 0.12], [0.6, 0.16], [0.74, 0.12], [0.84, 0.15]].reduce((a, b2) => (guide(mg, pan, a, b2, { pal: 'dark', r: 0.012, name: "पर्वत की तलहटी की धारा" }), b2));
    const faces = Array.from({ length: 18 }, (_, i) => { const [u, v] = rocks[i * 3]; return pt(rg, pan, [u, v], { pal: 'dark', r: 0.065, name: "चट्टान में छिपा एक चेहरा" }); });
    labels.push(mark("गयूमर्स", () => pan.P(0.5, 0.82, 0.3)), mark("सियामक", () => pan.P(0.22, 0.36, 0.3), 'axis'), mark("सुरूश", () => pan.P(0.8, 0.38, 0.3), 'axis'), mark("चौखटे के पार", () => pan.P(1.12, 0.7, 0.3), 'axis'));
    const lerp2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    ups.push(s => {
      const u = M.U(s, 'gayumars'), end = 1 - smooth(0.93, 1, u), a = smooth(0.05, 0.35, u) * end, b = smooth(0.38, 0.62, u) * end;
      tri.forEach((g, i) => { const A = who[i], Bv = who[(i + 1) % 3], t = Math.min(Math.max(a * 3 - i, 0), 1); g.visible = t > 0.001; if (g.visible) g.set([A[0], A[1]], lerp2(A, Bv, t)); });
      const n = spill.length - 1;
      sp.forEach((g, i) => { const t = Math.min(Math.max(b * n - i, 0), 1); g.visible = t > 0.001; if (g.visible) g.set(spill[i], lerp2(spill[i], spill[i + 1], t)); });
      faces.forEach((f, i) => grow(f, smooth(0.62 + 0.015 * i, 0.64 + 0.015 * i, u) * end));
    });
  }

  // ---------- 7.3 Petra: the Treasury's facade, freed from the cliff it is cut from ----------
  {
    // proportions after the published elevation (about 24 m wide, 39 m high): the lower storey (six Corinthian columns,
    // a pediment over the middle four) about half the height; an attic; the upper storey's tholos between two pavilions,
    // each carrying half of a broken pediment; the tholos's tent roof, a capital and the urn on top
    const X = ST.petra, k = 0.13, W = M.PETRA.w * k, H = M.PETRA.h * k, zb = -0.35;
    // the cliff, with the facade sunk into it: a back face, wings either side and the rock overhead
    part(root, box(W + 5, H + 1.6, 2.2, 0.06), { pal: 'base', tone: 'lo', name: "बलुआ पत्थर की चट्टान", pos: [X, (H + 1.6) / 2, zb - 1.1] });
    for (const sx of [-1, 1]) part(root, box(2.3, H + 1.6, 1.1, 0.06), { pal: 'base', tone: 'lo', name: "बलुआ पत्थर की चट्टान", pos: [X + sx * (W / 2 + 1.25), (H + 1.6) / 2, zb + 0.55] });
    part(root, box(W + 0.2, 1.0, 0.9, 0.06), { pal: 'base', tone: 'lo', name: "बलुआ पत्थर की चट्टान", pos: [X, H + 1.1, zb + 0.45] });
    ground(root, { at: [X, 0, 1.5], w: W + 5, d: 5, name: "सिक का फ़र्श" });
    const fg = asm('facade', root, { title: "ख़ज़ाना (अल-ख़ज़ना)", sub: `चट्टान से तराशा गया, लगभग ${M.PETRA.w} m चौड़ा, ${Math.round(M.PETRA.h / 10) * 10} m के क़रीब ऊँचा` });
    const F = { pal: 'red', tone: 'mid' }, colX = [-0.46, -0.29, -0.1, 0.1, 0.29, 0.46].map(f => X + f * W);
    // lower storey: steps, six columns, the portico's back wall with its door, the Dioscuri between the outer pairs
    part(fg, box(W, 0.16, 1.0, 0.02), { ...F, name: "सीढ़ियाँ और चबूतरा", pos: [X, 0.08, 0] });
    for (const x of colX) column(fg, { at: [x, 0.16, 0.25], h: 1.95, r: 0.12, order: 'corinthian', pal: 'red', name: "कोरिंथियाई स्तंभ (निचला ओसारा)" });
    part(fg, box(W, 2.1, 0.12, 0.02), { ...F, name: "ड्योढ़ी की पिछली दीवार", pos: [X, 1.21, zb + 0.06] });
    part(fg, box(0.55, 1.15, 0.06, 0.01), { pal: 'dark', tone: 'mid', name: "भीतरी कक्ष का द्वार (एक सादा कमरा)", pos: [X, 0.74, zb + 0.13] });
    for (const sx of [-1, 1]) part(fg, box(0.36, 0.95, 0.08, 0.02), { pal: 'paper', tone: 'mid', name: "घोड़े के साथ डायोस्क्यूरी में से एक का उभारदार शिल्प", pos: [X + sx * 0.375 * W, 0.95, zb + 0.16] });
    part(fg, box(W, 0.3, 0.62, 0.02), { ...F, name: "एंटैब्लेचर, जिसमें अंगूर की बेलों का फ़्रीज़ है", pos: [X, 2.26, 0.15] });
    gable(fg, { at: [X, 2.41, 0.33], w: 0.66 * W, d: 0.3, h: 0.5, pal: 'red', name: "बीच के चार स्तंभों के ऊपर पेडिमेंट" });
    part(fg, box(W, 0.3, 0.3, 0.02), { ...F, name: "अटारी", pos: [X, 2.56, -0.1] });
    // upper storey: the tholos in the middle, the two pavilions with half pediments
    const y2 = 2.71, ch = 1.45;
    part(fg, box(W, 0.1, 0.8, 0.02), { ...F, name: "ऊपरी मंज़िल का फ़र्श", pos: [X, y2 - 0.05, 0] });
    drum(fg, { at: [X, y2, 0], r: 0.38, h: ch + 0.2, pal: 'red', name: "थोलोस (एक गोल मंडप), जिसमें एक देवी का उभारदार शिल्प है", ex: [0, 0, 0.6] });
    for (let i = 0; i < 7; i++) { const t = -Math.PI / 2 + Math.PI * i / 6; column(fg, { at: [X + 0.48 * Math.sin(t), y2, 0.48 * Math.cos(t)], h: ch, r: 0.065, order: 'corinthian', pal: 'red', name: "थोलोस का स्तंभ" }); }
    part(fg, cyl(0.56, 0.18, 32), { ...F, name: "थोलोस का एंटैब्लेचर", pos: [X, y2 + ch + 0.09, 0], ex: [0, 0.3, 0.6] });
    part(fg, new THREE.ConeGeometry(0.55, 0.5, 32), { ...F, name: "थोलोस की तंबूनुमा छत", pos: [X, y2 + ch + 0.43, 0], ex: [0, 0.4, 0.6] });
    part(fg, cyl(0.1, 0.12, 16, 0.14), { ...F, name: "छत पर शीर्ष", pos: [X, y2 + ch + 0.74, 0], ex: [0, 0.4, 0.6] });
    for (const sx of [-1, 1]) {
      const px = X + sx * 0.34 * W, pw = 0.3 * W;
      part(fg, box(pw, ch, 0.12, 0.02), { ...F, name: "मंडप की पिछली दीवार, जिस पर एक अमेज़न का उभारदार शिल्प है", pos: [px, y2 + ch / 2, -0.28] });
      for (const dx of [-0.4, 0.4]) column(fg, { at: [px + dx * pw, y2, 0.1], h: ch, r: 0.07, order: 'corinthian', pal: 'red', name: "स्तंभ (ऊपरी मंज़िल)" });
      part(fg, box(pw + 0.1, 0.18, 0.6, 0.02), { ...F, name: "मंडप का एंटैब्लेचर", pos: [px, y2 + ch + 0.09, -0.05] });
      // half of a pediment whose middle is broken out: low at the outer end, rising toward the tholos
      const L = pw + 0.05, half = new THREE.Shape([V2(0, 0), V2(L, 0), V2(sx > 0 ? 0 : L, 0.42)]);
      part(fg, new THREE.ExtrudeGeometry(half, { depth: 0.5, bevelEnabled: false }).translate(-L / 2, 0, -0.25), { ...F, name: "टूटे पेडिमेंट का आधा भाग", pos: [px, y2 + ch + 0.18, -0.05], ex: [sx * 0.5, 0.3, 0] });
    }
    const ug = asm('urn', root, { title: "कलश", sub: "ठोस पत्थर; भीतर ख़ज़ाने की किंवदंती ने नाम दिया" });
    part(ug, lathe([[0, 0], [0.08, 0], [0.06, 0.04], [0.15, 0.12], [0.16, 0.2], [0.1, 0.3], [0.06, 0.33], [0, 0.35]], 24), { pal: 'blue', tone: 'hi', name: "कलश (ठोस बलुआ पत्थर)", pos: [X, y2 + ch + 0.8, 0], ex: [0, 0.6, 0.4] });
    // the rock still to come away: a block filling the recess, thinning as the cutters work it back from the top down
    const rock = part(root, box(W + 0.2, H + 0.6, 1, 0.04), { pal: 'base', tone: 'lo', name: "चट्टान जिसे अभी काटना है", mat: shadeMat('base', { opacity: 0.35 }) }); rock.userData.home = null;
    labels.push(mark('tholos', () => V(X + 0.9, y2 + ch + 0.3, 0.5), 'axis'), mark("टूटा पेडिमेंट", () => V(X - W / 2 - 0.3, y2 + ch + 0.6, 0.4), 'axis'), mark("कोरिंथियाई स्तंभ", () => V(X + W / 2 + 0.6, 1.0, 0.6), 'axis'), mark('urn', () => V(X, y2 + ch + 1.35, 0.3)));
    ups.push(s => { const c = M.cutU(M.U(s, 'petra')), dz = 1.4 * (1 - c); rock.visible = dz > 0.02; rock.scale.z = Math.max(dz, 1e-3); rock.position.set(X, (H + 0.6) / 2, zb + dz / 2); });
  }

  // ---------- 7.3 Bamiyan: two standing Buddhas in their niches, and the empty niches since 2001 ----------
  {
    const X = ST.bamiyan, k = 0.07, B = M.BAMIYAN, hw = B.west * k, he = B.east * k, xw = X - 2.8, xe = X + 2.8;
    const NW = [xw, B.nicheW * k, 1.7], NE = [xe, he * 1.06, 1.15];   // each niche: x, height, width (round-headed)
    // the cliff face, cut through by the two niches, and the rock behind
    part(root, pierced(10, 4.9, 0.9, [NW, NE].map(([x, nh, nw]) => ({ x: x - X, w: nw, s: nh - nw / 2, rise: nw / 2 }))), { pal: 'base', tone: 'lo', name: "बामियान घाटी की चट्टान", pos: [X, 0, -0.45] });
    part(root, box(10, 4.9, 0.7, 0.04), { pal: 'base', tone: 'lo', name: "बामियान घाटी की चट्टान", pos: [X, 2.45, -1.25] });
    for (const [x, nh, nw] of [NW, NE]) part(root, box(nw + 0.1, nh, 0.02, 0.005), { pal: 'dark', tone: 'lo', name: "ताक की पिछली दीवार (कभी रंगी हुई)", pos: [x, nh / 2, -0.89] });
    ground(root, { at: [X, 0, 1.6], w: 11, d: 3.6, name: "घाटी का तल" });
    for (let i = 0; i < 26; i++) { const x = X - 4.6 + 9.2 * rand(), y = 0.3 + 3.8 * rand(); if (Math.abs(x - xw) < 1.2 || Math.abs(x - xe) < 0.9) continue; part(root, box(0.22, 0.16, 0.03, 0.01), { pal: 'dark', tone: 'faint', name: "भिक्षुओं की गुफ़ा", pos: [x, y, 0.01] }); }
    // a standing Buddha in his robe (the Gandharan monastic robe, its folds raised as ridges), arms broken at the elbow,
    // feet showing under the hem; s its height, set into the niche's back
    const buddha = (g, x, s, pal, title) => {
      const o = new THREE.Group(); o.position.set(x, 0, -0.5); g.add(o); const F = { pal, tone: 'mid' };
      const prof = [[0, 0.17], [0.15, 0.17], [0.162, 0.22], [0.166, 0.4], [0.158, 0.56], [0.162, 0.7], [0.172, 0.78], [0.15, 0.825], [0.06, 0.85], [0, 0.85]];
      part(o, lathe(prof.map(([r, y]) => [r * s, y * s]), 32).scale(1, 1, 0.55), { ...F, name: `${title}: चोगा` });
      for (let i = 0; i < 6; i++) { const y = (0.26 + 0.08 * i) * s, r = 0.166 * s;
        part(o, new THREE.TorusGeometry(r, 0.004 * s, 6, 20, Math.PI).rotateX(Math.PI / 2).scale(1, 1, 0.55).rotateX(0.18), { ...F, name: `${title}: चोगे की सिलवट (उभरी हुई डोरी)`, pos: [0, y, 0.01] }); }
      for (const sx of [-1, 1]) {
        part(o, box(0.07 * s, 0.04 * s, 0.11 * s, 0.01), { ...F, name: `${title}: पाँव`, pos: [sx * 0.065 * s, 0.02 * s, 0.03 * s] });
        part(o, cyl(0.05 * s, 0.15 * s, 12, 0.045 * s), { ...F, name: `${title}: टाँग, किनारी के नीचे`, pos: [sx * 0.065 * s, 0.11 * s, 0] });
        const up = part(o, cyl(0.04 * s, 0.17 * s, 12, 0.045 * s), { ...F, name: `${title}: बाँह, कोहनी पर टूटी हुई`, pos: [sx * 0.19 * s, 0.7 * s, 0.01 * s] }); up.rotation.z = sx * 0.1;
      }
      part(o, cyl(0.04 * s, 0.05 * s, 12), { ...F, name: `${title}: गर्दन`, pos: [0, 0.87 * s, 0] });
      part(o, new THREE.SphereGeometry(0.065 * s, 18, 12).scale(1, 1.15, 0.9), { ...F, name: `${title}: सिर (चेहरा 2001 से बहुत पहले काट दिया गया था)`, pos: [0, 0.93 * s, 0] });
      part(o, new THREE.SphereGeometry(0.035 * s, 14, 10), { ...F, name: `${title}: उष्णीष (कपाल का उभार)`, pos: [0, 1.0 * s, -0.01 * s] });
      return o; };
    const fig = (x, hgt, pal, key, title) => { const g = asm(key, root, { title, sub: `${key === 'west' ? B.west : B.east} m: ${work(182).medium.toLowerCase()}` });
      const o = buddha(g, x, hgt, pal, title); return { g, fade: fader(o, pal) }; };
    const W = fig(xw, hw, 'red', 'west', "पश्चिमी बुद्ध"), Ea = fig(xe, he, 'blue', 'east', "पूर्वी बुद्ध");
    const pg = asm('person', root, { title: "पैमाने के लिए एक व्यक्ति", sub: `लगभग ${B.person} m` });
    pawn(pg, { pal: 'ink', s: 0.32, name: "पैमाने के लिए एक व्यक्ति" }).position.set(xw + 1.05, 0, 0.9);
    let g0 = 0;
    labels.push(mark(`${B.west} m`, () => V(xw - 1.25, hw * 0.55, 0.4), 'axis'), mark(`${B.east} m`, () => V(xe + 0.95, he * 0.55, 0.4), 'axis'), mark('person', () => V(xw + 1.05, 0.5, 0.9), 'axis'),
      { ...mark('', () => V(X, 5.4, 0), 'board'), text: () => g0 > 0.5 ? `${B.destroyed} से: ताख ख़ाली` : `लगभग ${B.eastC14[0]}–${B.westC14[1]} ईस्वी` });
    ups.push(s => { const u = M.U(s, 'bamiyan'); g0 = M.goneU(u); const op = 1 - 0.9 * g0; W.fade(op); Ea.fade(op); });
  }

  // ---------- 7.3 the Dome of the Rock: two squares make the octagon; walls and supports rise; the dome comes down ----------
  {
    const X = ST.dome, D = M.DOME, Ro = 2.9, Ra = 1.95, Rd = 1.12;   // outer octagon, arcade, drum (circumradii)
    ground(root, { at: [X, 0, 0], w: 8, d: 8, name: "चबूतरा (हरम अल-शरीफ़)" });
    const pg = asm('plan', root, { title: "योजना की ज्यामिति", sub: "एक वृत्त में दो वर्ग अष्टभुज बनाते हैं" });
    const sq = a => Array.from({ length: 4 }, (_, i) => [a + TAU * i / 4, a + TAU * (i + 1) / 4]);
    const P = (a, r = Ro) => V(X + r * Math.cos(a), 0.07, -r * Math.sin(a));
    const edges = [...sq(Math.PI / 8 + Math.PI / 4), ...sq(Math.PI / 8)].map(([a, b2]) => ({ a, b: b2, m: rod(pg, { r: 0.025, pal: 'red', name: "दोनों वर्गों में से एक की भुजा" }) }));
    const circ = part(pg, new THREE.TorusGeometry(Ro, 0.02, 8, 96).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "वह वृत्त जिसमें वर्ग बनाए गए हैं", pos: [X, 0.07, 0] }); circ.userData.home = null;
    const og = asm('octagon', root, { title: "अष्टभुज", sub: "बाहरी दीवारें, और 24 स्तंभाधारों और स्तंभों का मेहराबी गलियारा" });
    const oct = r => Array.from({ length: 9 }, (_, i) => { const a = Math.PI / 8 + TAU * i / 8; return [r * Math.cos(a), -r * Math.sin(a)]; });
    const wallG = new THREE.Group(); wallG.position.set(X, 0, 0); og.add(wallG);
    // each of the eight sides: a wall about 11 m high with five arched windows; a door with its porch on the four sides
    // that face the compass points; then the low roof sloping up to the drum
    const side = 2 * Ro * Math.sin(Math.PI / 8), ap = Ro * Math.cos(Math.PI / 8), wh = 1.2, win = x => ({ x, y: 0.62, w: 0.17, s: 0.22, rise: 0.1 });
    for (let i = 0; i < 8; i++) { const f = TAU * i / 8, door = i % 2 === 0, g = new THREE.Group(); g.position.set(ap * Math.cos(f), 0, -ap * Math.sin(f)); g.rotation.y = f + Math.PI / 2; wallG.add(g);
      part(g, pierced(side + 0.08, wh, 0.12, door ? [{ x: 0, w: 0.42, s: 0.42, rise: 0.21 }] : [], (door ? [-0.8, -0.4, 0.4, 0.8] : [-0.8, -0.4, 0, 0.4, 0.8]).map(win)), { pal: 'paper', tone: 'mid', name: "अष्टभुज की बाहरी दीवार (नीचे संगमरमर, ऊपर टाइलें)" });
      if (door) { part(g, box(0.9, 0.06, 0.5, 0.01), { pal: 'paper', tone: 'mid', name: "द्वार के ऊपर मुखमंडप", pos: [0, 0.78, 0.3] }); for (const sx of [-1, 1]) part(g, cyl(0.03, 0.75, 8), { pal: 'paper', tone: 'mid', name: "मुखमंडप का स्तंभ", pos: [sx * 0.38, 0.375, 0.5] }); } }
    part(wallG, new THREE.CylinderGeometry(Rd + 0.12, ap / Math.cos(Math.PI / 8), 0.26, 8).rotateY(Math.PI / 8), { pal: 'base', tone: 'lo', name: "परिक्रमा-पथों के ऊपर नीची छत (पारदर्शी दिखाई गई)", pos: [0, wh + 0.13, 0], mat: shadeMat('base', { opacity: 0.3 }) });
    const sup = (r, n, every, h, nm, off) => Array.from({ length: n }, (_, i) => { const a = TAU * i / n + off, pier = i % every === 0;
      const m = part(og, pier ? box(0.24, h, 0.24, 0.02) : cyl(0.06, h, 12), { pal: 'paper', tone: 'mid', name: pier ? `${nm}: स्तंभाधार` : `${nm}: स्तंभ`, pos: [X + r * Math.cos(a), h / 2, -r * Math.sin(a)] }); m.userData.home = null; m.userData.y = h / 2; return m; });
    const arc = sup(Ra, D.arcade, D.arcade / D.arcadePiers, 1.1, "अष्टभुजाकार मेहराबी गलियारा", Math.PI / 8);
    const drs = sup(Rd, D.drum, D.drum / D.drumPiers, 1.3, "ड्रम के आधार", 0);
    const rk = asm('rock', root, { title: "चट्टान", sub: "वह नंगा पत्थर जिसे इमारत घेरती है" });
    part(rk, new THREE.DodecahedronGeometry(0.62, 0).scale(1.2, 0.35, 1), { pal: 'dark', tone: 'mid', name: "चट्टान (आधार-शिला)", pos: [X, 0.14, 0] });
    const dg = asm('dome', root, { title: "गुंबद", sub: `लगभग ${D.d} m चौड़ा; पवित्र समाधि-गिरजे का ${D.sepulchre} m है` });
    const cap = new THREE.Group(); cap.position.set(X, 0, 0); dg.add(cap);
    // the drum, with its sixteen windows, and the dome: a slightly pointed profile, gilded, with its finial
    const dh = 1.1, dr = Rd + 0.08;
    drum(cap, { at: [0, 0, 0], r: dr, h: dh, pal: 'paper', name: "खिड़कियों वाला ड्रम", ex: [0, 0, 0] });
    for (let i = 0; i < D.drum; i++) { const t = TAU * (i + 0.5) / D.drum; part(cap, box(0.14, 0.32, 0.04, 0.01), { pal: 'dark', tone: 'lo', name: "ड्रम की एक खिड़की", pos: [dr * Math.sin(t), dh * 0.62, dr * Math.cos(t)], rot: [0, t, 0] }); }
    part(cap, lathe(archPts(2 * dr, 0, 1.06 * dr).slice(0, 11), 48), { pal: 'red', tone: 'mid', name: "सुनहरा गुंबद", pos: [0, dh, 0], ex: [0, 0.6, 0] });
    part(cap, cyl(0.025, 0.4, 8), { pal: 'red', tone: 'mid', name: "कलश-शिखर", pos: [0, dh + 1.06 * dr + 0.18, 0], ex: [0, 0.6, 0] });
    const ag = asm('ambulatories', root, { title: "दो प्रदक्षिणा-पथ", sub: "चट्टान के चारों ओर चलने के मार्ग के घेरे" });
    const ringM = (r0, r1, nm) => part(ag, new THREE.RingGeometry(r0, r1, 64).rotateX(-Math.PI / 2), { pal: 'blue', tone: 'mid', name: nm, pos: [X, 0.09, 0], mat: shadeMat('blue', { opacity: 0.35 }) });
    const rings = [ringM(Rd + 0.15, Ra * 0.9 - 0.15, "भीतरी प्रदक्षिणा-पथ"), ringM(Ra * 0.95 + 0.12, Ro * 0.92 - 0.1, "बाहरी प्रदक्षिणा-पथ")];
    labels.push(mark("दो वर्ग", () => V(X + Ro + 0.4, 0.3, -1.5), 'axis'), mark("चट्टान", () => V(X, 0.6, 0.8), 'axis'), mark('dome', () => V(X, 4.4, 0)), mark('ambulatories', () => V(X - Ro - 0.3, 0.3, 1.8), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'dome'), e = M.endU(u), p = M.planU(u) * e, r = M.riseU(u) * e, c = M.capU(u) * e;
      edges.forEach(({ a, b: b2, m }, i) => { const t = Math.min(Math.max(p * 8 - i, 0), 1); m.visible = t > 0.001; if (m.visible) setRod(m, P(a), P(a).lerp(P(b2), t)); });
      grow(circ, p);
      wallG.scale.y = Math.max(r, 1e-3); wallG.visible = r > 1e-3;
      for (const m of [...arc, ...drs]) { m.scale.y = Math.max(r, 1e-3); m.position.y = m.userData.y * r; m.visible = r > 1e-3; }
      cap.position.y = 1.3 + 3 * (1 - c); cap.visible = c > 0.001;
      rings.forEach(m => { m.visible = r > 0.5; });
    });
  }

  // ---------- 7.3 the Qur'an folio: a horizontal page, its text block, and the Kufic line written right to left ----------
  {
    const X = ST.quran, F = M.FOLIO, ph = 2.6, pw = 3.9;
    const pan = panel(root, { at: [X, 0.3, 0], w: pw, h: ph, frame: 0.05, pal: 'paper', name: "चर्मपत्र का पृष्ठ" });
    part(root, box(4.4, 0.3, 1.0, 0.03), { pal: 'base', tone: 'lo', name: "स्टैंड", pos: [X, 0.15, 0.1] });
    const bw = ph / pw, bh = F.block[0] / F.block[1];   // the block's width is the page's height (a fraction ph/pw of its width); its height 2/3 of that
    const u0 = 0.5 - bw / 2, u1 = 0.5 + bw / 2, v0 = 0.5 - bh / 2, v1 = 0.5 + bh / 2;
    const bg = asm('block', root, { title: "पाठ-खंड", sub: `${F.block[0]} ऊँचा, ${F.block[1]} चौड़ा; इसकी चौड़ाई पृष्ठ की ऊँचाई के बराबर है` });
    outline(bg, pan, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], { pal: 'dark', r: 0.008, name: "पाठ-खंड (पृष्ठ पर कोई रेखा नहीं: आँख और मापांक से बिछाया गया)" });
    const sura = 5, lineV = i => v1 - (i + 0.8) * (bh / F.lines);
    const sg = asm('sura', root, { title: "सूरा का शीर्षक", sub: "सोने में, चौखटे में, हाशिये तक फैले पामेट के साथ" });
    pat(pan, sg, [u0, lineV(sura) - 0.005, u1, lineV(sura) + 0.05], { pal: 'blue', name: "सोने की बेल के चौखटे में सोने से लिखा सूरा का शीर्षक" });
    disc(pan, sg, [u0 - 0.06, lineV(sura) + 0.025], 0.11, { pal: 'blue', name: "हाशिये में पामेट" });
    const kg = asm('kufic', root, { title: "कूफ़ी लिपि", sub: "सीधी आधार-रेखा पर लंबी क्षैतिज रेखाएँ, छोटी खड़ी रेखाएँ" });
    const lines = [];
    for (let i = 0; i < F.lines; i++) {
      if (i === sura) continue;
      const v = lineV(i), strokes = [];
      // right to left: strokes of even weight, a few stretched long (mashq), uprights (the alif) between them
      let u = u1 - 0.01;
      while (u > u0 + 0.04) { const len = rand() < 0.18 ? 0.12 + 0.08 * rand() : 0.02 + 0.04 * rand(), a = Math.max(u - len, u0 + 0.01);
        strokes.push({ g: guide(kg, pan, [u, v], [a, v], { pal: 'red', r: 0.022, name: len > 0.1 ? "रेखा के साथ खींचा गया अक्षर (मश्क़)" : "आधार-रेखा पर रेखा" }), u, a, up: rand() < 0.45 ? guide(kg, pan, [a, v], [a, v + 0.06], { pal: 'ink', r: 0.014, name: "खड़ी रेखा (अलिफ़)" }) : null,
          dot: rand() < 0.4 ? pt(kg, pan, [a + 0.01, v + 0.075], { pal: 'dark', r: 0.022, name: "स्वर-चिह्न (पांडुलिपि में लाल बिंदु)" }) : null });
        u = a - 0.02 - 0.03 * rand(); }
      lines.push({ i, v, strokes });
    }
    const pen = pt(root, pan, [u1, lineV(0)], { pal: 'ink', r: 0.05, name: "सरकंडे की क़लम" });
    labels.push(mark("दाएँ से बाएँ", () => pan.P(u1 - 0.05, v1 + 0.04, 0.3), 'axis'), mark("सूरा का शीर्षक", () => pan.P(1.03, lineV(sura), 0.3), 'axis'), mark('palmette', () => pan.P(u0 - 0.08, lineV(sura) - 0.08, 0.3), 'axis'),
      mark('baseline', () => pan.P(-0.04, lineV(1), 0.3), 'axis'));
    ups.push(s => {
      const uu = M.U(s, 'quran'), w = M.penU(uu) * F.lines, end = 1 - smooth(0.93, 1, uu);
      for (const { i, v, strokes } of lines) {
        const t = Math.min(Math.max(w - i, 0), 1), at = u1 - t * (u1 - u0);   // the pen's place on this line
        for (const k of strokes) { const on = at < k.u && end > 0.01; k.g.visible = on; if (on) k.g.set([k.u, v], [Math.max(at, k.a), v]); const done = at <= k.a && end > 0.01; if (k.up) k.up.visible = done; if (k.dot) k.dot.visible = done; }
        if (w >= i && w < i + 1) pen.position.copy(pan.P(at, v + 0.02, 0.12));
      }
      pen.visible = end > 0.01 && w < F.lines;
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
