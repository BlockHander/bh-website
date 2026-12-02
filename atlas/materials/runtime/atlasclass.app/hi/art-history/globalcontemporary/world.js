// The figure for Global Contemporary, 1980 CE to Present: one scene per page along +x, the camera flying between them.
// Colour code. The cover (the world): each work rises at its artist's birthplace when the clock reaches its date, red
// for artists born in Africa, Asia, Oceania, Latin America and the Caribbean or First Nations, blue for Europe and the
// United States and Canada. On the work pages red is the page's subject (the words written and crossed out, the names
// on the wall, the ink, the type, the robe, the titanium, the crack, the seeds, the tins, the fabric) and blue the
// thing set against it (the figures under the words, the monuments the wall points to, the river, the scrolls, the
// drapery, the sea, the light, the old barracks, the visitor, the water). Flat works are boards carrying their
// composition; figures are paper mannequins; buildings paper models; installations a paper model of the room.
// Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V, TONE } from '../engine/parts.js';
import { rod, setRod, dot } from '../kit.js';
import { hexMap } from '../maps.js';
import { MAPS } from '../geo.js';
import { ground, panel, guide, outline, mark as pt, mannequin, pose, grow } from '../art.js';
import { work } from '../works.js';
import * as M from './model.js';

export const ST = { map: 0, horn: 50, andro: 76, louvre: 100, paik: 126, stadia: 154, wall: 182, trees: 212, book: 236, sherman: 262, earth: 286, bilbao: 314, pure: 344, darky: 370, shib: 398, maxxi: 432, seeds: 462, panther: 490, trade: 512, neshat: 538, barber: 562, pisupo: 588, wolf: 612, swing: 636, cloth: 658, mantra: 684, gates: 712, crossing: 750 };
const TAU = 2 * Math.PI;
const { smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const T1 = V(), T2 = V(), Q0 = new THREE.Quaternion(), Q1 = new THREE.Quaternion(), E1 = new THREE.Euler(), P3 = V(), S3 = V(), M4 = new THREE.Matrix4();
let seed = 20261111; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const see = (pal, opacity) => { const m = shadeMat(pal, { opacity }).clone(); m.side = THREE.DoubleSide; return m; };
const twoSided = m => { m.material = m.material.clone(); m.material.side = THREE.DoubleSide; return m; };

// where each map sits (the crop is centred on [x, 0, 0]), so pages.js can aim at it
export const MAPAT = { map: { key: 'world', x: ST.map, width: 46, crop: [-125, 185, -45, 62] } };
function placeOf(name) {
  const o = MAPAT[name], m = MAPS[o.key], cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2, c = o.crop || [...m.lon, ...m.lat];
  return { o, k, at: [o.x - ((c[0] + c[1]) / 2 - lonC) * cosR * k, 0, ((c[2] + c[3]) / 2 - latC) * k], cosR, lonC, latC };
}
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "भूमि" }); };
// a scene's turntable: a low drum the object stands on, and the group that turns
function turntable(root, X, { r = 1.6, name = "चबूतरा" } = {}) {
  part(root, cyl(r, 0.2, 48), { pal: 'base', tone: 'lo', name, pos: [X, 0.1, 0] });
  const g = new THREE.Group(); g.position.set(X, 0.2, 0); root.add(g); return g;
}
// a block on a panel (u0..u1 × v0..v1) owned by any group at the origin, so an assembly other than the panel's can hold it
function tile(parent, pan, [u0, v0, u1, v1], { pal = 'base', tone = 'mid', name = "क्षेत्रफल", lift = 0.03, d = 0.04, ex = [0, 0, 0.4], mat } = {}) {
  const m = part(parent, box(Math.abs(u1 - u0) * pan.w, Math.abs(v1 - v0) * pan.h, d, 0.01), { pal, tone, name, ex, mat });
  m.position.copy(pan.P((u0 + u1) / 2, (v0 + v1) / 2, lift + d / 2 - 0.03)); pan.group.getWorldQuaternion(m.quaternion);
  m.userData.home = m.position.clone(); return m;
}
// many copies of one shape (dots, seeds, tins, caps): put(x, y, z, s, q) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, q = Q0, sy = s) => { if (k >= n || s < 1e-3) return; P3.set(x, y, z); S3.set(s, sy, s); M4.compose(P3, q, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// a walking stride on a mannequin: legs and arms swing opposite, a full stride per unit of ph
function stride(m, ph, a = 0.45) {
  const w = Math.sin(TAU * ph);
  pose(m, { armL: -0.35 * w, armR: 0.35 * w });
  m.legs[0].hip.rotation.x = -a * w; m.legs[1].hip.rotation.x = a * w;
  m.legs[0].knee.rotation.x = 0.3 * Math.max(w, 0); m.legs[1].knee.rotation.x = 0.3 * Math.max(-w, 0);
}
const headless = m => m.neck.children.forEach(c => { c.visible = false; });
// a flat shape cut to an outline of (u, v) points on a panel, raised a little: a figure, a hill, a canoe, a chador
function sil(parent, pan, pts, { pal = 'blue', tone = 'mid', name = "आकृति", lift = 0.03, d = 0.04, ex = [0, 0, 0.4], mat } = {}) {
  const s = new THREE.Shape(pts.map(([u, v]) => new THREE.Vector2((u - 0.5) * pan.w, v * pan.h)));
  const m = part(parent, new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), { pal, tone, name, ex, mat });
  pan.group.updateWorldMatrix(true, false); m.position.copy(pan.group.localToWorld(V(0, 0, 0.03 + lift))); pan.group.getWorldQuaternion(m.quaternion);
  m.userData.home = m.position.clone(); return m;
}
// an ellipse of (u, v) points, centre (cu, cv), radii (ru, rv), from angle a0 to a1
const ring = (cu, cv, ru, rv, n = 24, a0 = 0, a1 = TAU) => Array.from({ length: n }, (_, i) => { const a = a0 + (a1 - a0) * i / (a1 - a0 < TAU ? n - 1 : n); return [cu + ru * Math.cos(a), cv + rv * Math.sin(a)]; });
// a body lofted through elliptical sections along x, each [x, y, ry, rz, z]: a torso, a bull, a panther. a0..a1 the
// part of each section drawn (0..π: the upper half, a shell open underneath)
function loft(st, { seg = 28, a0 = 0, a1 = TAU } = {}) {
  const pos = [], idx = [], n = seg + 1;
  for (const [x, y, ry, rz, z = 0] of st) for (let j = 0; j < n; j++) { const a = a0 + (a1 - a0) * j / seg; pos.push(x, y + ry * Math.sin(a), z + rz * Math.cos(a)); }
  for (let i = 0; i < st.length - 1; i++) for (let j = 0; j < seg; j++) { const a = i * n + j, b = a + n; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
// a curving volume: a plan ([x, z] points) raised h, its walls swelling (bulge), leaning ([lx, lz] at the top) and
// twisting as they rise: Gehry's titanium forms
function billow(plan, h, { bulge = 0.15, lean = [0, 0], twist = 0, steps = 10 } = {}) {
  const s = new THREE.Shape(plan.map(([x, z]) => new THREE.Vector2(x, -z)));
  const g = new THREE.ExtrudeGeometry(s, { depth: h, steps, bevelEnabled: false, curveSegments: 16 }).rotateX(-Math.PI / 2);
  const cx = plan.reduce((a, p) => a + p[0], 0) / plan.length, cz = plan.reduce((a, p) => a + p[1], 0) / plan.length, p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) / h, k = 1 + bulge * Math.sin(Math.PI * t), a = twist * t, dx = (p.getX(i) - cx) * k, dz = (p.getZ(i) - cz) * k;
    p.setXYZ(i, cx + dx * Math.cos(a) - dz * Math.sin(a) + lean[0] * t * t, p.getY(i), cz + dx * Math.sin(a) + dz * Math.cos(a) + lean[1] * t * t);
  }
  g.computeVertexNormals(); return g;
}
// a tube along points (a limb, a horn, a saxophone, a tail)
const tube = (pts, r, seg = 24) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p))), seg, r, 10);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover: the unit's 27 works, each rising at its artist's birthplace in its year ----------
  {
    const map = mapOf(root, 'map');
    const pins = Object.entries(M.BORN).map(([n, [lo, la]]) => {
      const w = work(+n), g = asm(`w${n}`, root, { title: w.title, sub: `${w.artist} · ${w.date}` });
      return { n: +n, w, pin: map.pin(g, lo, la, { pal: M.REGION[n] === 'red' ? 'red' : 'blue', name: `${w.title}, ${w.artist}`, s: 1.8 }) };
    });
    let year = M.MAP.from;
    const grouped = new Set(M.GROUPS.flat()), groups = [...M.GROUPS, ...pins.filter(p => !grouped.has(p.n)).map(p => [p.n])];
    const NUDGE = { 226: [3.4, 1.6], 225: [-1.6, -1.1], 227: [0.9, -0.9], 250: [-1.1, -0.7], 241: [1.0, 0.2], 229: [-0.6, 0.6], 249: [-0.4, 0.7], 235: [0.6, -0.6], 244: [-1.0, -0.4], 242: [0.1, -0.7], 228: [0.9, -0.4], 224: [0.9, 0.3], 245: [-0.6, 0.6], 246: [0.9, 0.0], 247: [0.8, 0.5], 248: [-0.9, 0.5], 236: [0.9, 0.3], 233: [0, -0.7], 243: [-0.9, 0.5], 234: [0, 0.7], 237: [0, 0.7] };
    labels.push(...groups.map(ns => {
      const mid = ns.reduce((a, n) => [a[0] + M.BORN[n][0] / ns.length, a[1] + M.BORN[n][1] / ns.length], [0, 0]), nu = NUDGE[ns[0]] || [0, 0.6];
      const up = () => ns.filter(n => year >= work(n).y[0]);
      return { ...mark('', () => up().length ? map.P(...mid, 0.9).add(V(nu[0], 0, nu[1])) : null, 'axis'), text: () => up().join(', ') };
    }), { ...mark('', () => map.P(-45, -32, 0.2), 'board'), text: () => `${Math.floor(year)} · ${M.UNIT.works} में से ${pins.filter(p => year >= p.w.y[0]).length} कृतियाँ` });
    ups.push(s => {
      year = M.mapYear(M.U(s, 'map'));
      for (const p of pins) grow(p.pin, smooth(p.w.y[0] - 0.6, p.w.y[0] + 0.4, year));
      map.flush();
    });
  }

  // ---------- 10.1 Horn Players: three black panels; two players; words written and crossed out ----------
  {
    const X = ST.horn, PW = 1.7, PH = 3 * PW * M.HORN.in[0] / M.HORN.in[1], gap = 0.06;
    const pg = asm('horn', root, { title: work(226).title, sub: `${work(226).artist} · ${work(226).date}` });
    const pans = [-1, 0, 1].map(i => panel(pg, { at: [X + i * (PW + gap), 0.3, 0], w: PW, h: PH, frame: 0.03, pal: 'ink', name: `${["बायाँ", "केंद्र", "सही"][i + 1]} पट्ट, काली पृष्ठभूमि` }));
    const fg = asm('players', root, { title: "दोनों वादक", sub: "चार्ली पार्कर, बाएँ; डिज़ी गिलेस्पी, दाएँ" });
    // the players cut flat, as Basquiat draws them: Parker in profile with his saxophone on the left panel, a big head
    // with bared teeth in the middle, Gillespie with puffed cheeks and his trumpet raised on the right
    const tb = (pan, pts, r, nm, pal = 'paper') => part(fg, tube(pts.map(([u, v]) => pan.P(u, v, 0.1).toArray()), r), { pal, tone: 'mid', name: nm });
    sil(fg, pans[0], ring(0.48, 0.7, 0.15, 0.07), { name: "चार्ली पार्कर, सिर" });
    sil(fg, pans[0], [[0.34, 0.62], [0.62, 0.62], [0.72, 0.42], [0.66, 0.1], [0.32, 0.1], [0.26, 0.42]], { name: "चार्ली पार्कर, शरीर" });
    tb(pans[0], [[0.6, 0.69], [0.74, 0.63], [0.76, 0.42], [0.7, 0.3], [0.6, 0.33]], 0.04, "सैक्सोफ़ोन");
    sil(fg, pans[0], ring(0.58, 0.35, 0.07, 0.03), { pal: 'paper', name: "सैक्सोफ़ोन, घंटी", lift: 0.1 });
    tb(pans[0], [[0.36, 0.56], [0.52, 0.46], [0.7, 0.48]], 0.05, "चार्ली पार्कर, बाँह", 'blue');
    sil(fg, pans[1], ring(0.5, 0.6, 0.32, 0.14), { name: "एक विशाल सिर" });
    sil(fg, pans[1], [[0.34, 0.47], [0.66, 0.47], [0.74, 0.36], [0.26, 0.36]], { name: "गर्दन और कंधे" });
    for (const u of [0.36, 0.64]) sil(fg, pans[1], ring(u, 0.65, 0.07, 0.03), { pal: 'paper', name: "एक आँख", lift: 0.08 });
    tile(fg, pans[1], [0.24, 0.52, 0.76, 0.56], { pal: 'ink', name: "मुँह", lift: 0.08 });
    for (let i = 0; i < 9; i++) tile(fg, pans[1], [0.255 + i * 0.056, 0.525, 0.3 + i * 0.056, 0.56], { pal: 'paper', name: "खुले दाँत", lift: 0.1, d: 0.03 });
    sil(fg, pans[2], ring(0.42, 0.68, 0.14, 0.07), { name: "डिज़ी गिलेस्पी, सिर" });
    for (const u of [0.3, 0.54]) sil(fg, pans[2], ring(u, 0.65, 0.07, 0.035), { pal: 'paper', name: "फूला हुआ गाल", lift: 0.08 });
    sil(fg, pans[2], [[0.28, 0.6], [0.56, 0.6], [0.64, 0.4], [0.6, 0.2], [0.3, 0.2], [0.22, 0.4]], { name: "डिज़ी गिलेस्पी, शरीर" });
    tb(pans[2], [[0.5, 0.66], [0.7, 0.71], [0.86, 0.76]], 0.03, "ट्रम्पेट");
    sil(fg, pans[2], ring(0.88, 0.765, 0.05, 0.04), { pal: 'paper', name: "तुरही, घंटी", lift: 0.1 });
    tb(pans[2], [[0.5, 0.52], [0.64, 0.6], [0.72, 0.7]], 0.05, "डिज़ी गिलेस्पी, बाँह", 'blue');
    const wg = asm('words', root, { title: "शब्द, लिखे और कटे हुए", sub: "काली पृष्ठभूमि पर पेंटस्टिक" });
    const words = M.WORDS.map((w, i) => {
      const len = Math.min(0.08 * w.t.length, 0.86), u0 = 0.5 - len / 2;
      const ln = guide(wg, pans[w.p], [u0, w.v], [u0 + len, w.v], { pal: 'red', r: 0.035, name: `“${w.t}”, पेंटस्टिक से लिखा` });
      const x = w.cross ? guide(wg, pans[w.p], [u0 - 0.03, w.v + 0.04], [u0 + len + 0.03, w.v - 0.03], { pal: 'red', r: 0.03, name: `“${w.t}”, कटा हुआ` }) : null;
      return { w, i, u0, len, ln, x, pan: pans[w.p], k: 1 };
    });
    let u0 = 0;
    labels.push(...words.map(o => ({ ...mark(o.w.t, () => M.wordU(u0, o.i) > 0.3 ? o.pan.P(0.5, o.w.v + 0.07, 0.2) : null, "vec red") })),
      mark("पार्कर", () => pans[0].P(0.5, 0.03, 0.2), 'axis'), mark("गिलेस्पी", () => pans[2].P(0.5, 0.03, 0.2), 'axis'));
    ups.push(s => {
      u0 = M.U(s, 'horn');
      for (const o of words) {
        const g = M.wordU(u0, o.i);
        o.ln.visible = g > 0.01; if (o.ln.visible) o.ln.set([o.u0, o.w.v], [o.u0 + o.len * g, o.w.v]);
        if (o.x) { const c = M.crossU(u0); o.x.visible = c > 0.01; if (o.x.visible) o.x.set([o.u0 - 0.03, o.w.v + 0.04], [o.u0 - 0.03 + (o.len + 0.06) * c, o.w.v + 0.04 - 0.07 * c]); }
      }
    });
  }

  // ---------- 10.1 Androgyne III: a hollow, headless torso on a wooden support, turning to show it is open ----------
  {
    const g0 = turntable(root, ST.andro, { r: 2.0 });
    const sg = asm('support', g0, { title: "लकड़ी का आधार", sub: "लकड़ी के लट्ठों का एक नीचा ढाँचा" });
    for (const z of [-0.35, 0.35]) part(sg, cyl(0.09, 2.8, 14).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "लकड़ी का लट्ठा (लंबा)", pos: [0, 0.55, z], ex: [0, -0.3, 0] });
    for (const x of [-1.1, -0.37, 0.37, 1.1]) { part(sg, cyl(0.07, 1.0, 12).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "लकड़ी का लट्ठा (आड़ा)", pos: [x, 0.38, 0], ex: [0, -0.3, 0] }); for (const z of [-0.35, 0.35]) part(sg, cyl(0.06, 0.38, 10), { pal: 'dark', tone: 'mid', name: "लकड़ी का पाया", pos: [x, 0.19, z], ex: [0, -0.3, 0] }); }
    const tg = asm('torso', g0, { title: work(228).title, sub: `${work(228).artist} · ${work(228).medium}` });
    // the shell: the front half of a torso lying face up (neck stump, shoulders, chest, waist, belly, hips, two thigh
    // stumps), lofted through its sections and open underneath and at every end, as the burlap husk is
    const TORSO = [[-1.32, 0.12, 0.14], [-1.22, 0.2, 0.3], [-1.05, 0.3, 0.55], [-0.72, 0.4, 0.53], [-0.4, 0.38, 0.47], [-0.1, 0.3, 0.4], [0.2, 0.34, 0.43], [0.5, 0.31, 0.5], [0.72, 0.27, 0.5]];
    const shell = (k, pal) => {
      const nm = pal === 'red' ? "भीतर का खोखलापन" : "बोरे के कपड़े और रेज़िन की त्वचा", o = { pal, tone: pal === 'red' ? 'hi' : 'mid', name: nm, pos: [0, 0.64, 0], ex: [0, pal === 'red' ? 0.4 : 0.9, 0] };
      twoSided(part(tg, loft(TORSO.map(([x, ry, rz]) => [x, 0, ry * k, rz * k]), { a1: Math.PI }), o));
      for (const z of [-0.23, 0.23]) twoSided(part(tg, loft([[0.6, 0, 0.25 * k, 0.25 * k, z], [1.0, 0, 0.23 * k, 0.22 * k, z], [1.36, 0, 0.19 * k, 0.19 * k, z * 1.1]], { a1: Math.PI }), { ...o, name: pal === 'red' ? nm : "जाँघ का ठूँठ, खोखला" }));
    };
    shell(1, 'paper'); shell(0.93, 'red');
    labels.push(mark("भीतर से खोखला", () => V(ST.andro - 1.4, 1.3, 0.3)), mark('support', () => V(ST.andro + 1.6, 0.4, 0.6), 'axis'));
    ups.push(s => { g0.rotation.y = 0.5 + 0.9 * M.sweep(s, 'andro'); g0.rotation.x = 0; });
  }

  // ---------- 10.1 Dancing at the Louvre: a quilt, its pieced border, its written panels and the dancers ----------
  {
    const X = ST.louvre, W = 4.4, H = W * M.LOUVRE.in[0] / M.LOUVRE.in[1];
    const qg = asm('quilt', root, { title: work(232).title.replace(/, from.*/, ''), sub: `${work(232).artist} · ${work(232).date}` });
    const pan = panel(qg, { at: [X, 0.2, -0.4], w: W, h: H, frame: 0, pal: 'board', name: "चित्रित कैनवस" });
    const bg = asm('border', root, { title: "जोड़ों वाली किनारी", sub: "कैनवस के चारों ओर सिले बाँधनी-रंगे कपड़े के वर्ग" });
    const nU = 14, nV = 11, du = 1 / nU, dv = 1 / nV;
    for (let i = 0; i < nU; i++) for (const v of [0, 1 - dv]) tile(bg, pan, [i * du, v, (i + 1) * du, v + dv], { pal: (i + (v ? 1 : 0)) % 2 ? 'blue' : 'paper', name: "बाँधनी-रंगे कपड़े का जोड़ा हुआ वर्ग", lift: 0.02 });
    for (let j = 1; j < nV - 1; j++) for (const u of [0, 1 - du]) tile(bg, pan, [u, j * dv, u + du, (j + 1) * dv], { pal: (j + (u ? 1 : 0)) % 2 ? 'blue' : 'paper', name: "बाँधनी-रंगे कपड़े का जोड़ा हुआ वर्ग", lift: 0.02 });
    const xg = asm('text', root, { title: "हाथ से लिखी कथा", sub: "चित्र के ऊपर और नीचे पाठ-पटल" });
    for (const v0 of [dv + 0.02, 1 - 2 * dv - 0.02]) { tile(xg, pan, [du + 0.02, v0, 1 - du - 0.02, v0 + dv - 0.02], { pal: 'base', name: "हस्तलिखित पाठ-पटल" }); for (let r = 0; r < 3; r++) guide(xg, pan, [du + 0.05, v0 + 0.02 + r * 0.022], [1 - du - 0.05, v0 + 0.02 + r * 0.022], { pal: 'dark', r: 0.012, name: "हस्तलेख की एक पंक्ति", lift: 0.1 }); }
    const mg = asm('mona', root, { title: "मोना लीसा", sub: "नाचने वालों के पीछे दीर्घा की दीवार पर" });
    tile(mg, pan, [0.44, 0.48, 0.56, 0.68], { pal: 'base', name: "मोना लीसा, चौखटे में" }); tile(mg, pan, [0.475, 0.58, 0.525, 0.64], { pal: 'dark', name: "उसका चेहरा", lift: 0.08 });
    for (const [a, b] of [[0.18, 0.32], [0.68, 0.82]]) tile(mg, pan, [a, 0.5, b, 0.66], { pal: 'base', name: "दीर्घा में एक और चित्र" });
    const dg = asm('dancers', root, { title: "नाचने वाले", sub: `एक माँ और उसकी ${M.LOUVRE.daughters} बेटियाँ, हाथ थामे हुए` });
    // in a row holding hands, the mother at the left: each spacing is two arms' reach, so the hands meet
    const SZ = [1.3, 1.0, 0.9, 0.8], reach = k => k * (0.25 + 0.62 * Math.sin(1.0));
    let x = 0; const xs = SZ.map((s, i) => (x += i ? reach(SZ[i - 1] / 2) + reach(s / 2) : 0));
    const men = SZ.map((s, i) => mannequin(dg, { at: [X + xs[i] - x / 2, 0.2 + H * 0.24, 0.05], s, pal: 'red', name: i ? "एक बेटी" : "माँ" }));
    // the gallery floor the dancers stand on
    tile(qg, pan, [du + 0.02, 2 * dv + 0.02, 1 - du - 0.02, 0.36], { pal: 'base', name: "दीर्घा का फ़र्श", lift: 0.01, d: 0.02 });
    labels.push(mark("मोना लीसा", () => pan.P(0.5, 0.71, 0.3), 'axis'), mark("जोड़ों वाली किनारी", () => pan.P(1.02, 0.55, 0.2), 'axis'), mark("हस्तलिखित कथा", () => pan.P(0.5, 1.03, 0.2), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'louvre');
      men.forEach((m, i) => {
        const w = Math.sin(TAU * 2 * u + i * 1.3), last = i === men.length - 1;
        pose(m, { hip: 0.12 * w, step: 0.25 * Math.max(w, 0), armL: i ? 0 : 2.2 + 0.4 * w, armR: last ? 2.2 - 0.4 * w : 0 });
        if (i) m.arms[0].sh.rotation.z = -1.0; if (!last) m.arms[1].sh.rotation.z = 1.0;
        m.group.position.y = 0.2 + H * 0.24 + 0.05 * Math.abs(w);
      });
    });
  }

  // ---------- 10.1 Electronic Superhighway: television sets stacked in the shape of the country, outlined in neon ----------
  {
    const X = ST.paik, c = 0.42, rows = M.USMASK, nC = rows[0].length, nR = rows.length, x0 = X - nC * c / 2, y0 = 0.3;
    const on = (r, k) => rows[r] && rows[r][k] === 'X';
    const tg = asm('tvs', root, { title: "टेलीविज़न सेट", sub: `${M.PAIK.tvs} सेट, राज्यों के आकार में ढेर किए हुए` });
    const screens = [];
    const cell = (cx, cy, nm, rk = '') => {
      part(tg, box(c * 0.94, c * 0.86, 0.36, 0.03), { pal: 'dark', tone: 'mid', name: "टेलीविज़न सेट", pos: [cx, cy, 0] });
      const sc = part(tg, box(c * 0.7, c * 0.56, 0.02, 0.01), { pal: 'blue', tone: 'mid', name: nm, pos: [cx, cy, 0.19] }); sc.userData.home = null;
      screens.push({ sc, rk, ph: (cx - x0) / (nC * c) * 0.6 + rand() * 0.15 });
    };
    for (let r = 0; r < nR; r++) for (let k = 0; k < nC; k++) if (on(r, k)) cell(x0 + (k + 0.5) * c, y0 + (nR - r - 0.5) * c, r === 3 && k === 13 ? "वाशिंगटन, D.C.: एक क्लोज़्ड-सर्किट कैमरा दर्शक को दिखाता है" : "स्क्रीन: राज्य के बारे में वीडियो", `${r},${k}`);
    // Alaska and Hawaii, set apart at the lower left as on the wall
    for (const [k, r] of [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]]) cell(x0 - 2.3 * c + k * c, y0 + (1.6 - r) * c - 1.6 * c, "स्क्रीन: अलास्का");
    for (const k of [0, 1, 2]) cell(x0 + 2.0 * c + k * c * 1.05, y0 - 1.6 * c + (k === 1 ? 0.15 : 0), "स्क्रीन: हवाई");
    const ng = asm('neon', root, { title: "नियॉन की रूपरेखाएँ", sub: `लगभग ${M.PAIK.neonFt} ft नियॉन ट्यूब` });
    // the neon: every cell edge between a set and empty space
    const z = 0.22, P = (k, r) => V(x0 + k * c, y0 + (nR - r) * c, z);
    for (let r = 0; r < nR; r++) for (let k = 0; k < nC; k++) if (on(r, k)) {
      const e = [[!on(r - 1, k), P(k, r), P(k + 1, r)], [!on(r + 1, k), P(k, r + 1), P(k + 1, r + 1)], [!on(r, k - 1), P(k, r), P(k, r + 1)], [!on(r, k + 1), P(k + 1, r), P(k + 1, r + 1)]];
      for (const [b, a, d] of e) if (b) setRod(rod(ng, { r: 0.025, pal: 'red', name: "नियॉन ट्यूब" }), a, d);
      // and between blocks of states inside, thinner
      const R = M.USREGION, inner = { r: 0.016, pal: 'red', tone: 'mid', name: "अवस्थाओं के बीच नियॉन नली" };
      if (on(r, k + 1) && R[r][k] !== R[r][k + 1]) setRod(rod(ng, inner), P(k + 1, r), P(k + 1, r + 1));
      if (on(r + 1, k) && R[r][k] !== R[r + 1][k]) setRod(rod(ng, inner), P(k, r + 1), P(k + 1, r + 1));
    }
    const live = screens.find(o => o.rk === '3,13');
    labels.push(mark("अलास्का", () => V(x0 - 1.3 * c, y0 - 2.4 * c, 0.3), 'axis'), mark("हवाई", () => V(x0 + 3.1 * c, y0 - 2.3 * c, 0.3), 'axis'), mark('neon', () => V(X + nC * c / 2 + 0.2, y0 + nR * c, 0.3)), mark("D.C.: सीधा प्रसारण करता कैमरा", () => live.sc.getWorldPosition(T2).add(V(0, 0.45, 0.3)), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'paik');
      // the screens change in a wave across the country, three times a loop
      for (const o of screens) { const f = M.frac(3 * u - o.ph); o.sc.scale.set(1, 0.25 + 0.75 * smooth(0, 0.08, f) * (1 - smooth(0.6, 0.7, f)), 1); }
      live.sc.scale.set(1, 1, 1);
    });
  }

  // ---------- 10.1 Stadia II: a stadium drawn in layers, and coloured shapes swirling into it ----------
  {
    const X = ST.stadia, W = 5.2, H = W * M.STADIA.in[0] / M.STADIA.in[1];
    const cg = asm('stadia', root, { title: work(246).title, sub: `${work(246).artist} · ${work(246).medium}` });
    const pan = panel(cg, { at: [X, 0.2, 0], w: W, h: H, frame: 0.05, pal: 'board', name: "कैनवास" });
    const ag = asm('stadium', root, { title: "स्टेडियम, रेखांकित", sub: "वास्तुशिल्पीय रेखाएँ: पंक्तियाँ, छतें, एक मैदान" });
    // the bowl in perspective: each tier further out sits lower, so the near stands swing down and the far ones rise; the
    // field at the middle, radial aisles, the roof's arc over the far side and floodlight masts at its ends
    const ell = (rx, ry, cu = 0.5, cv = 0.45, n = 32) => Array.from({ length: n }, (_, i) => [cu + rx * Math.cos(TAU * i / n), cv + ry * Math.sin(TAU * i / n)]);
    const TIERS = [[0.45, 0.33, 0.4], [0.37, 0.25, 0.43], [0.28, 0.18, 0.46], [0.19, 0.11, 0.49], [0.11, 0.06, 0.51]];
    for (const [rx, ry, cv] of TIERS) outline(ag, pan, ell(rx, ry, 0.5, cv), { pal: 'blue', r: 0.012, name: "दर्शक-दीर्घा की पंक्ति" });
    for (let i = 0; i < 20; i++) { const a = TAU * i / 20, [r0, q0, c0] = TIERS[0], [r1, q1, c1] = TIERS[3]; guide(ag, pan, [0.5 + r1 * Math.cos(a), c1 + q1 * Math.sin(a)], [0.5 + r0 * Math.cos(a), c0 + q0 * Math.sin(a)], { pal: 'blue', r: 0.008, name: "दर्शक-दीर्घा का गलियारा" }); }
    outline(ag, pan, [[0.44, 0.48], [0.56, 0.48], [0.56, 0.54], [0.44, 0.54]], { pal: 'blue', r: 0.012, name: "खेत" });
    const roof = ell(0.49, 0.4, 0.5, 0.4, 40).filter(([, v]) => v > 0.52);
    roof.sort((p, q) => p[0] - q[0]).slice(1).forEach((p, i) => guide(ag, pan, roof[i], p, { pal: 'blue', r: 0.016, name: "छत की चाप" }));
    for (const u of [roof[3][0], roof[roof.length - 4][0]]) { guide(ag, pan, [u, 0.4], [u, 0.92], { pal: 'blue', r: 0.01, name: "फ़्लडलाइट का खंभा" }); tile(ag, pan, [u - 0.025, 0.9, u + 0.025, 0.95], { pal: 'blue', name: "फ़्लडलाइटें", d: 0.02 }); }
    const vg = asm('shapes', root, { title: "रंगीन आकृतियाँ", sub: "झंडे, प्रतीक और टुकड़े, केंद्र की ओर घूमते हुए" });
    const sh = Array.from({ length: M.STADIA.shapes }, (_, i) => {
      const fw = 0.08 + 0.18 * rand(), fh = 0.05 + 0.1 * rand();
      const m = part(vg, box(fw, fh, 0.03, 0.005), { pal: i % 3 ? 'red' : i % 2 ? 'dark' : 'paper', tone: 'hi', name: i % 3 ? "झंडा या प्रतीक" : "टुकड़ा" });
      // a third are flags in stripes: a band of another colour across the middle
      if (i % 3 === 1) part(m, box(fw, fh / 3, 0.035, 0.004), { pal: i % 2 ? 'paper' : 'blue', tone: 'hi', name: "झंडा, धारीदार" });
      m.userData.home = null; return { m, a: TAU * rand(), r: 0.2 + 0.25 * rand(), k: 1 + (i % 2), tilt: rand() * 3 };
    });
    ups.push(s => {
      const u = M.U(s, 'stadia'), pull = 0.5 - 0.5 * Math.cos(TAU * u);
      pan.group.getWorldQuaternion(Q1);
      for (const o of sh) { const a = o.a + TAU * o.k * u, r = o.r * (1 - 0.75 * pull); o.m.position.copy(pan.P(0.5 + r * Math.cos(a) * 1.0, 0.45 + r * Math.sin(a) * 0.8, 0.12)); o.m.quaternion.copy(Q1); o.m.rotateZ(a + o.tilt); }
    });
  }

  // ---------- 10.2 the Vietnam Veterans Memorial: two black walls in a V, the names filling in order of death ----------
  {
    const X = ST.wall, k = 1 / 20, EXH = 3, L = M.VVM.len * k, hV = M.VVM.hVertex * k * EXH, hE = M.VVM.hEnd * k * EXH;
    const A = (180 - M.VVM.angle) / 2 * Math.PI / 180;   // each wing's angle back from the straight line
    ground(root, { at: [X, 0, 1.5], w: 30, d: 14, name: "मॉल" });
    const vx = V(X, 0, -1.5), dirE = V(Math.cos(A), 0, Math.sin(A)), dirW = V(-Math.cos(A), 0, Math.sin(A));
    const wg = asm('walls', root, { title: work(225).title, sub: `${work(225).artist} · ${work(225).medium.toLowerCase()} की दो दीवारें, ${M.VVM.angle}° के कोण पर` });
    const sh = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(L, 0), new THREE.Vector2(L, hE), new THREE.Vector2(0, hV)]);
    const wall = (d, nm) => { const m = part(wg, new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: false }).translate(0, 0, -0.08), { pal: 'ink', tone: 'mid', name: nm, pos: [vx.x, 0, vx.z] }); m.rotation.y = -Math.atan2(d.z, d.x); return m; };
    wall(dirE, "पूर्वी दीवार, पॉलिश किया काला ग्रेनाइट"); wall(dirW, "पश्चिमी दीवार, पॉलिश किया काला ग्रेनाइट");
    // the wall retains the earth: behind it the lawn stands level with its top (cut away here to show it), in front the
    // ground was dug down to the walk; dark joints between the granite panels
    const eg = asm('cut', root, { title: "ज़मीन में कटाव", sub: "दीवारें मिट्टी को थामती हैं; पीछे का घास का मैदान उनके शीर्ष के बराबर है" });
    const earth = new THREE.ExtrudeGeometry(sh, { depth: 2.2, bevelEnabled: false }).translate(0, 0, -2.28);
    for (const [d, nm] of [[dirE, "पूर्वी दीवार के पीछे की मिट्टी (कटी हुई)"], [dirW, "पश्चिमी दीवार के पीछे की मिट्टी (कटी हुई)"]]) { const m = part(eg, earth, { pal: 'board', tone: 'lo', name: nm, pos: [vx.x, 0, vx.z], ex: [0, 0.6, -0.6] }); m.rotation.y = -Math.atan2(d.z, d.x); if (d === dirW) m.scale.z = -1; }
    const walk = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(L, 0), new THREE.Vector2(L, -0.35), new THREE.Vector2(0, -0.35)]);
    for (const d of [dirE, dirW]) { const m = part(eg, new THREE.ExtrudeGeometry(walk, { depth: 0.03, bevelEnabled: false }).rotateX(Math.PI / 2), { pal: 'base', tone: 'lo', name: "दीवार के साथ चलता पथ", pos: [vx.x, 0.03, vx.z] }); m.rotation.y = -Math.atan2(d.z, d.x); if (d === dirE) m.scale.z = -1; }
    const joints = swarm(wg, box(0.03, 1, 0.1, 0.005), 2 * M.VVM.panels, { pal: 'dark', tone: 'lo', name: "ग्रेनाइट पट्टिकाओं के बीच जोड़" });
    joints.begin();
    for (const d of [dirE, dirW]) { Q1.setFromEuler(E1.set(0, -Math.atan2(d.z, d.x), 0)); for (let i = 1; i < M.VVM.panels; i++) { const t = L * i / M.VVM.panels, h = hV + (hE - hV) * t / L, p = vx.clone().addScaledVector(d, t); joints.put(p.x, h / 2, p.z, 1, Q1, h); } }
    joints.end();
    const hAt = s => hV + (hE - hV) * s / L;
    const ng = asm('names', root, { title: "नाम", sub: `हताहतों के क्रम में, ${M.VVM.from}–${M.VVM.to}` });
    const nE = [0, 1, 2].map(() => rod(ng, { r: 0.03, pal: 'red', name: "नाम, हताहतों के क्रम में" })), nW = [0, 1, 2].map(() => rod(ng, { r: 0.03, pal: 'red', name: "नाम, हताहतों के क्रम में" }));
    const on = (d, s, f) => vx.clone().addScaledVector(d, s).add(V(0, hAt(s) * f, 0)).addScaledVector(V(-d.z, 0, d.x).multiplyScalar(d === dirE ? 1 : -1), 0.06);
    const mg = asm('monuments', root, { title: "वाशिंगटन स्मारक और लिंकन स्मारक", sub: "भुजाएँ उनकी ओर इशारा करती हैं" });
    const far = 1.2, wm = vx.clone().addScaledVector(dirE, L + far), lm = vx.clone().addScaledVector(dirW, L + far);
    part(mg, cyl(0.3, 4.2, 4, 0.2).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', name: "वाशिंगटन स्मारक", pos: [wm.x, 2.1, wm.z] });
    part(mg, new THREE.ConeGeometry(0.2, 0.4, 4).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', name: "वाशिंगटन स्मारक", pos: [wm.x, 4.4, wm.z] });
    part(mg, box(2.4, 0.9, 1.6, 0.03), { pal: 'paper', tone: 'mid', name: "लिंकन स्मारक", pos: [lm.x, 0.45, lm.z], rot: [0, -Math.atan2(dirW.z, dirW.x) + Math.PI / 2, 0] });
    for (const [d, p] of [[dirE, wm], [dirW, lm]]) setRod(rod(mg, { r: 0.025, pal: 'blue', name: "भुजा की रेखा" }), vx.clone().addScaledVector(d, L), p.clone().addScaledVector(d, -1.4));
    let uu = 0;
    labels.push(mark('vertex', () => V(vx.x, hV + 0.5, vx.z), 'axis'), mark("वाशिंगटन स्मारक", () => V(wm.x, 5.0, wm.z), 'axis'), mark("लिंकन स्मारक", () => V(lm.x, 1.4, lm.z), 'axis'),
      { ...mark('', () => V(X, 0.2, 6.5), 'board'), text: () => `${M.namesYear(uu)}` }, mark(`${M.VVM.from}, ${M.VVM.to}`, () => V(vx.x, -0.15, vx.z + 0.4), 'tick'));
    ups.push(s => {
      uu = M.U(s, 'wall'); const p = M.namesU(uu) * (1 - smooth(0.94, 1, uu));
      const e = Math.min(2 * p, 1), w = Math.max(2 * p - 1, 0);
      nE.forEach((r, i) => { r.visible = e > 0.002; if (r.visible) setRod(r, on(dirE, 0.02, 0.3 + 0.2 * i), on(dirE, e * L * 0.98, 0.3 + 0.2 * i)); });
      nW.forEach((r, i) => { r.visible = w > 0.002; if (r.visible) setRod(r, on(dirW, L * 0.98, 0.3 + 0.2 * i), on(dirW, L * 0.98 - w * L * 0.96, 0.3 + 0.2 * i)); });
    });
  }

  // ---------- 10.2 Summer Trees: strokes of ink drawn down the paper, bleeding into it ----------
  {
    const X = ST.trees, W = 4.6, H = 3.0;
    const pg = asm('paper', root, { title: work(227).title, sub: `${work(227).artist} · ${work(227).medium}` });
    const pan = panel(pg, { at: [X, 0.3, 0], w: W, h: H, frame: 0.04, pal: 'board', name: "कागज़" });
    const ig = asm('ink', root, { title: "स्याही की लकीरें", sub: "शीट पर नीचे की ओर बिछाई गईं, स्याही कागज़ में फैलती हुई" });
    const st = Array.from({ length: M.TREES.strokes }, (_, i) => {
      // side by side across the sheet, overlapping; darker and longer in the middle, paler and shorter toward the edges
      const t = i / (M.TREES.strokes - 1), mid = 1 - Math.abs(2 * t - 1), u = 0.06 + 0.88 * t + 0.012 * (rand() - 0.5), w = 0.022 + 0.018 * rand(), top = 0.8 + 0.14 * mid - 0.06 * rand(), bot = 0.2 - 0.14 * mid + 0.06 * rand();
      const halo = tile(ig, pan, [u - w, bot, u + w, top], { pal: 'red', name: "कागज़ में फैलती स्याही", d: 0.02, lift: 0.03, mat: see('red', 0.35) });
      const core = tile(ig, pan, [u - w / 2, bot, u + w / 2, top], { pal: mid > 0.45 && i % 3 ? 'ink' : 'dark', name: "स्याही की एक खड़ी लकीर", d: 0.03, lift: 0.07 });
      for (const m of [halo, core]) m.userData.home = null;
      return { halo, core, top, bot, i, y0: core.position.y, hH: (top - bot) * H };
    });
    labels.push(mark("कागज़ पर स्याही", () => pan.P(0.5, 1.06, 0.2), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'trees');
      for (const o of st) {
        const k = o.i / (M.TREES.strokes - 1), g = smooth(0.04 + 0.5 * k, 0.16 + 0.5 * k, u) * (1 - smooth(0.92, 1, u)), b = smooth(0.2 + 0.5 * k, 0.85, u) * (1 - smooth(0.92, 1, u));
        for (const m of [o.core, o.halo]) { m.visible = g > 0.01; m.scale.y = Math.max(g, 1e-3); m.position.y = o.y0 + o.hH / 2 * (1 - g); }
        o.halo.scale.x = 0.6 + 0.7 * b;
      }
    });
  }

  // ---------- 10.2 A Book from the Sky: scrolls hung from the ceiling, books on the floor, a block of type printing ----------
  {
    const X = ST.book;
    ground(root, { at: [X, 0, 0], w: 9, d: 7, name: "दीर्घा का फ़र्श" });
    part(root, box(9, 4, 0.12, 0.02), { pal: 'board', tone: 'faint', name: "गैलरी की दीवार", pos: [X, 2, -3.4] });
    // the back wall papered from floor to ceiling with long printed sheets, column after column of false characters
    const wpg = asm('wallsheets', root, { title: "दीवारों पर मुद्रित चादरें", sub: "गढ़े हुए वर्णों के लंबे पृष्ठ, फ़र्श से छत तक चिपके" });
    const rows = swarm(wpg, box(0.035, 3.2, 0.01, 0.003), 12 * 8, { pal: 'dark', tone: 'faint', name: "गढ़े हुए वर्णों का एक स्तंभ" });
    rows.begin();
    for (let i = 0; i < 12; i++) { const x = X - 4.1 + i * 0.745; part(wpg, box(0.64, 3.5, 0.02, 0.005), { pal: 'base', tone: 'lo', name: "छपा हुआ पन्ना", pos: [x, 1.95, -3.32] }); for (let c = 0; c < 8; c++) rows.put(x - 0.26 + c * 0.075, 1.95, -3.3, 1); }
    rows.end();
    const scg = asm('scrolls', root, { title: "स्क्रॉल", sub: "छत से चापों में लटकी लंबी छपी शीटें" });
    for (const [z, x0, x1, sag] of [[-2.6, -3.8, 3.8, 1.2], [-1.6, -3.4, 3.4, 1.0], [-0.6, -3.0, 3.0, 0.8]]) {
      const n = 22, pts = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return V(X + x0 + (x1 - x0) * t, 3.9 - sag * 4 * t * (1 - t), z); });
      for (let i = 0; i < n; i++) { const a = pts[i], b = pts[i + 1], m = part(scg, box(a.distanceTo(b) + 0.01, 0.02, 0.6, 0.005), { pal: 'blue', tone: 'mid', name: "लटका हुआ स्क्रॉल", pos: [(a.x + b.x) / 2, (a.y + b.y) / 2, z], ex: [0, 0.8, 0] }); m.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); }
    }
    const bkg = asm('books', root, { title: "किताबें", sub: "हाथ से बाँधी हुई, फ़र्श पर पंक्तियों में खुली रखी" });
    for (let r = 0; r < 3; r++) part(bkg, box(6.4, 0.05, 0.62, 0.01), { pal: 'base', tone: 'lo', name: "नीचा चबूतरा", pos: [X - 0.5, 0.025, 0.4 + r * 0.9] });
    for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) for (const sx of [-1, 1]) {
      const m = part(bkg, box(0.34, 0.03, 0.48, 0.01), { pal: 'paper', tone: 'mid', name: "गढ़े हुए अक्षरों की खुली किताब", pos: [X - 3 + k * 1.0 + sx * 0.17, 0.06, 0.4 + r * 0.9], ex: [0, 0.3, 0] }); m.rotation.z = sx * 0.12;
    }
    const tyg = asm('type', root, { title: "चल टाइप का एक खंड", sub: `लगभग ${M.BOOK.chars.toLocaleString('en-US')} गढ़े हुए अक्षरों में से एक, लकड़ी में तराशा हुआ` });
    const blk = new THREE.Group(); tyg.add(blk);
    part(blk, box(0.7, 0.3, 0.7, 0.03), { pal: 'red', tone: 'hi', name: "लकड़ी का टाइप-खंड" });
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if ((i + 2 * j) % 4 !== 3) part(blk, box(0.14 + 0.06 * ((i + j) % 2), 0.08, 0.06, 0.01), { pal: 'red', tone: 'hi', name: "गढ़े हुए अक्षर की तराशी हुई रेखा", pos: [-0.2 + 0.2 * i, -0.19, -0.2 + 0.2 * j] });
    blk.position.set(X + 3.2, 1.2, 1.9);
    part(root, box(1.2, 0.5, 1.2, 0.02), { pal: 'base', tone: 'lo', name: "छपाई की मेज़", pos: [X + 3.2, 0.25, 1.9] });
    const print = part(tyg, box(0.6, 0.02, 0.6, 0.005), { pal: 'dark', tone: 'mid', name: "छपा हुआ अक्षर", pos: [X + 3.2, 0.51, 1.9] }); print.userData.home = null;
    labels.push(mark('scrolls', () => V(X - 3.6, 3.6, -0.6), 'axis'), mark('books', () => V(X - 3.6, 0.3, 2.4), 'axis'), mark('type', () => blk.position.clone().add(V(0, 0.55, 0))));
    ups.push(s => {
      const u = M.U(s, 'book'), f = M.frac(2 * u), press = smooth(0.25, 0.45, f) * (1 - smooth(0.5, 0.7, f));
      blk.position.y = 0.73 + 0.8 * (1 - press);
      grow(print, smooth(0.45, 0.5, f) * (1 - smooth(0.9, 1, f)));
    });
  }

  // ---------- 10.2 Untitled #228: the artist as Judith in a red robe, the head held up, drapery behind ----------
  {
    const X = ST.sherman, H = 3.8, W = H * M.SHERMAN.cm[1] / M.SHERMAN.cm[0];
    const pg = asm('photo', root, { title: work(231).title.replace(/, from.*/, ''), sub: `${work(231).artist} · ${work(231).medium}` });
    const pan = panel(pg, { at: [X, 0.2, -0.5], w: W, h: H, frame: 0.05, pal: 'board', name: "छायाचित्र" });
    const dg = asm('drapery', root, { title: "परदा", sub: "भारी कपड़े की चित्रित पृष्ठभूमि, जैसे बारोक इतिहास-चित्र में" });
    // heavy cloth hung in rounded vertical folds behind her, from the top of the picture to the floor
    for (let i = 0; i < 8; i++) { const r = W * 0.062, m = part(dg, new THREE.CylinderGeometry(r, r * 1.15, H * 0.96, 14, 1, false, -Math.PI / 2, Math.PI), { pal: 'blue', tone: 'mid', name: "परदे की सिलवट", ex: [0, 0, 0.4] }); m.position.copy(pan.P(0.06 + i * 0.125, 0.5, 0)); m.scale.z = 0.5; m.userData.home = m.position.clone(); }
    const jg = asm('judith', root, { title: "जूडिथ", sub: "स्वयं कलाकार, पोशाक और विग में" });
    const m = mannequin(jg, { at: [X, 0.2, 0.2], s: 3.0, name: "जूडिथ (कलाकार)" });
    // the gown: a full skirt to the floor, a fitted bodice, puffed sleeves that move with her arms; a sword in her right hand
    const robe = part(jg, cyl(0.78, 1.5, 36, 0.33), { pal: 'red', tone: 'hi', name: "लाल चोगा (स्कर्ट)", pos: [X, 0.95, 0.2] }); robe.userData.home = null;
    part(jg, cyl(0.31, 0.62, 28, 0.27), { pal: 'red', tone: 'hi', name: "लाल चोगा (चोली)", pos: [X, 2.0, 0.2] }).userData.home = null;
    for (const a of m.arms) part(a.sh, new THREE.SphereGeometry(0.14, 16, 12).scale(1, 1.4, 1), { pal: 'red', tone: 'hi', name: "फूली हुई आस्तीन", pos: [0, -0.14, 0] }).userData.home = null;
    part(m.arms[1].el, box(0.05, 1.1, 0.012, 0.004), { pal: 'paper', tone: 'mid', name: "तलवार", pos: [0, -1.0, 0] }).userData.home = null;
    part(m.arms[1].el, box(0.26, 0.04, 0.05, 0.01), { pal: 'dark', tone: 'mid', name: "तलवार की मूठ", pos: [0, -0.45, 0] }).userData.home = null;
    const hg = asm('head', root, { title: "होलोफ़र्नीज़ का सिर", sub: "एक कृत्रिम मुखौटा" });
    const head = part(hg, new THREE.SphereGeometry(0.22, 20, 14), { pal: 'dark', tone: 'hi', name: "होलोफ़र्नीज़ का सिर (एक मुखौटा)" }); head.userData.home = null;
    labels.push(mark("लाल चोगा", () => V(X + 0.9, 1.0, 0.6)), mark("सिर (एक मुखौटा)", () => head.position.clone().add(V(0.6, 0.3, 0)), 'axis'), mark('drapery', () => pan.P(0.95, 1.03, 0.2), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'sherman'), lift = smooth(0.1, 0.45, u) * (1 - smooth(0.8, 0.98, u));
      pose(m, { armL: 0.2 + 1.3 * lift, foreL: 0.4 * lift, armR: 0.3, foreR: 0.9, head: -0.3 * lift });
      m.arms[0].el.getWorldPosition(head.position); head.position.add(T1.set(-0.45, -0.25 + 0.4 * lift, 0.45));
    });
  }

  // ---------- 10.2 Earth's Creation: four canvases laid on the ground, layers of dots building up ----------
  {
    const X = ST.earth, PW = 1.6, PH = 2.8, gap = 0.08;
    const cg = asm('canvas', root, { title: work(234).title, sub: `${work(234).artist} · ${M.EARTH.panels} पटल` });
    const pans = [-1.5, -0.5, 0.5, 1.5].map(i => panel(cg, { at: [X + i * (PW + gap), 0.05, PH / 2], w: PW, h: PH, frame: 0, pal: 'board', name: "कैनवस पटल, ज़मीन पर बिछा हुआ", flat: true }));
    const lay = [['blue', "पहले की परत के बिंदु"], ['red', "सबसे ऊपरी परत के बिंदु"], ['paper', "ऊपर रखे हल्के बिंदु"]].map(([pal, nm], L) => {
      const dg = asm(L === 1 ? 'dots' : L === 0 ? 'under' : 'over', root, { title: nm, sub: "सिंथेटिक पॉलिमर रंग, गीले पर गीला थपथपाकर लगाया गया" });
      // the dots crowd into fields across all four panels, as hers do: the earlier layer everywhere, the top layer in
      // broad drifting patches, the pale dots in other patches over both
      const field = [() => true, (u, v) => Math.sin(7 * u + 2 * Math.sin(5 * v)) + 0.6 * Math.cos(4 * v - 3 * u) > 0.3, (u, v) => Math.sin(5 * u + 1.3) * Math.cos(6 * v + 2 * u) > 0.25][L];
      const N = [1500, 1300, 900][L], sw = swarm(dg, cyl(0.04, 0.03, 10), N, { pal, tone: 'lo', name: nm });
      const pts = [];
      while (pts.length < N) { const u = rand(), v = 0.03 + 0.94 * rand(); if (!field(u, v)) continue; const i = Math.min(Math.floor(u * 4), 3); pts.push({ p: pans[i].P(0.04 + 0.92 * (u * 4 - i), v, 0.02 + 0.02 * L), t: rand() }); }
      return { sw, pts, L };
    });
    ups.push(s => {
      const u = M.U(s, 'earth');
      for (const { sw, pts, L } of lay) {
        sw.begin();
        for (const { p, t } of pts) { const a = 0.06 + 0.24 * L + 0.24 * t; sw.put(p.x, p.y, p.z, smooth(a, a + 0.04, u) * (1 - smooth(0.9, 0.98, u)) * (L === 2 ? 0.7 : 1)); }
        sw.end();
      }
    });
  }

  // ---------- 10.2 the Guggenheim Bilbao: curved titanium volumes rising by the river, the bridge running over ----------
  {
    const X = ST.bilbao;
    ground(root, { at: [X + 0.6, 0, -0.5], w: 17, d: 9, name: "नदी का किनारा" });
    const rg = asm('river', root, { title: "नेर्वियोन नदी", sub: "संग्रहालय उसके किनारे पर खड़ा है" });
    part(rg, box(18, 0.06, 2.4, 0.01), { pal: 'blue', tone: 'lo', name: "नेर्वियोन नदी", pos: [X + 0.6, 0.03, 3.6] });
    const bg = asm('bridge', root, { title: "ला साल्वे पुल", sub: "इमारत उसके नीचे से गुज़रती है और उसके पार एक मीनार में उठती है" });
    part(bg, box(1.2, 0.2, 9, 0.02), { pal: 'base', tone: 'mid', name: "ला साल्वे पुल", pos: [X + 4.6, 1.9, 0.5] });
    for (const z of [-3.2, -0.8, 3.6]) part(bg, box(0.4, 1.8, 0.4, 0.02), { pal: 'base', tone: 'lo', name: "पुल का पाया", pos: [X + 4.6, 0.9, z] });
    const lg = asm('stone', root, { title: "चूना-पत्थर के खंड", sub: "सरल रेखीय हिस्से, पत्थर से मढ़े हुए, नगर की ओर" });
    for (const [x, z, w, d, h] of [[-4.0, -2.4, 2.0, 1.6, 1.3], [-1.6, -2.9, 2.6, 1.3, 1.7], [1.4, -2.7, 2.0, 1.5, 1.2], [3.2, -2.2, 1.4, 1.2, 0.9]]) part(lg, box(w, h, d, 0.02), { pal: 'paper', tone: 'mid', name: "चूना-पत्थर से मढ़ा खंड", pos: [X + x, h / 2, z], ex: [0, 0, -0.8] });
    const tg = asm('titanium', root, { title: "टाइटेनियम से मढ़े वक्र", sub: `लगभग ${M.BILBAO.sheets.toLocaleString('en-US')} पतली चादरें, रूप CATIA में तैयार किए गए` });
    // the curving volumes, each a plan raised, swelling, leaning and twisting as it rises: the tall atrium and the
    // petals round it, the long gallery running east along the river under the bridge, the tower beyond it, and the
    // lower galleries to the west (a schematic massing after Gehry's plans)
    const lens = (cx, cz, rx, rz, rot = 0, n = 22) => Array.from({ length: n }, (_, i) => { const a = TAU * i / n, x = rx * Math.cos(a) * (1 + 0.12 * Math.sin(3 * a)), z = rz * Math.sin(a); return [cx + x * Math.cos(rot) - z * Math.sin(rot), cz + x * Math.sin(rot) + z * Math.cos(rot)]; });
    const FORMS = [
      ["एट्रियम, एक ऊँचा घुमावदार “फूल”", lens(0, -0.7, 0.9, 0.8), 3.9, { bulge: 0.18, twist: 0.6, lean: [0.1, 0.2] }],
      ["ऐट्रियम की पंखुड़ी", lens(-0.9, -0.3, 0.6, 0.45, 0.6), 3.2, { bulge: 0.25, lean: [-0.7, 0.3], twist: -0.4 }],
      ["ऐट्रियम की पंखुड़ी", lens(0.8, -0.2, 0.6, 0.45, -0.5), 3.0, { bulge: 0.25, lean: [0.6, 0.4], twist: 0.5 }],
      ["ऐट्रियम की पंखुड़ी", lens(0.1, 0.45, 0.7, 0.4), 2.5, { bulge: 0.2, lean: [0, 0.7] }],
      ["पुल के नीचे लंबी दीर्घा", lens(3.6, 1.2, 3.3, 0.7, -0.08), 1.35, { bulge: 0.12, lean: [0.2, 0.3] }],
      ["पुल के पार मीनार", lens(7.2, 0.3, 0.55, 0.5), 3.0, { bulge: 0.15, twist: 0.9, lean: [0.3, -0.2] }],
      ["टाइटेनियम से मढ़ी दीर्घा", lens(-2.6, -0.4, 1.1, 0.8, 0.3), 2.1, { bulge: 0.25, lean: [-0.4, 0.3], twist: 0.3 }],
      ["टाइटेनियम से मढ़ी दीर्घा", lens(-4.0, 0.7, 0.9, 0.7, -0.4), 1.5, { bulge: 0.2, lean: [-0.3, 0.3] }],
      ["टाइटेनियम से मढ़ी दीर्घा", lens(-1.7, 1.1, 0.9, 0.55, 0.2), 1.6, { bulge: 0.22, lean: [0, 0.4], twist: -0.3 }],
    ];
    const forms = FORMS.map(([name, plan, h, o], i) => { const m = part(tg, billow(plan, h, o), { pal: 'red', tone: 'mid', name, pos: [X, 0, 0], ex: [0, 1.2, 0] }); m.userData.home = null; return { m, i }; });
    labels.push(mark("नेर्वियोन", () => V(X - 6, 0.3, 3.6), 'axis'), mark('bridge', () => V(X + 4.6, 2.4, 3.6), 'axis'), mark('atrium', () => V(X, 4.4, -0.7)));
    ups.push(s => {
      const u = M.U(s, 'bilbao');
      for (const f of forms) { const g = smooth(0.05 + 0.07 * f.i, 0.2 + 0.07 * f.i, u) * (1 - smooth(0.92, 1, u)); f.m.visible = g > 0.01; f.m.scale.set(1, Math.max(g, 1e-3), 1); }
    });
  }

  // ---------- 10.2 Pure Land: the artist as a goddess on a lotus over the sea, her musicians circling ----------
  {
    const X = ST.pure, W = 5.4, H = W / 2;
    const pg = asm('glass', root, { title: work(241).title, sub: `${work(241).artist} · ${work(241).medium}` });
    const pan = panel(pg, { at: [X, 0.2, -0.6], w: W, h: H, frame: 0.05, pal: 'board', name: "काँच पर फ़ोटोग्राफ़" });
    const sg = asm('sea', root, { title: "समुद्र", sub: "मृत सागर पर खींचा गया; पीछे आकाश और पर्वत" });
    tile(sg, pan, [0.01, 0.01, 0.99, 0.42], { pal: 'blue', name: "समुद्र" });
    // the low mountains across the far shore, higher at the left
    sil(sg, pan, [[0.01, 0.42], [0.01, 0.53], [0.08, 0.56], [0.16, 0.52], [0.24, 0.57], [0.33, 0.5], [0.42, 0.47], [0.5, 0.44], [0.62, 0.46], [0.72, 0.5], [0.8, 0.48], [0.9, 0.52], [0.99, 0.49], [0.99, 0.42]], { pal: 'base', name: "समुद्र के पार पहाड़" });
    const gg = asm('goddess', root, { title: "कमल पर देवी", sub: "स्वयं कलाकार, डिजिटल रूप से रूपांतरित" });
    const g0 = new THREE.Group(); gg.add(g0);
    part(g0, cyl(0.6, 0.18, 24, 0.35), { pal: 'red', tone: 'hi', name: "कमल" });
    for (let i = 0; i < 8; i++) { const a = TAU * i / 8, p = part(g0, new THREE.SphereGeometry(0.22, 12, 8).scale(1, 0.5, 2), { pal: 'red', tone: 'hi', name: "कमल की पंखुड़ी", pos: [0.55 * Math.sin(a), 0.1, 0.55 * Math.cos(a)] }); p.rotation.y = a; p.rotation.x = -0.4; }
    const m = mannequin(g0, { at: [0, 0.1, 0], s: 1.5, pal: 'red', name: "देवी (कलाकार)" });
    pose(m, { sit: 1, armL: 0.9, foreL: 0.8, armR: 0.9, foreR: 0.8 });
    // a ring of light behind her, a crown, and a robe spreading over the lotus
    part(g0, new THREE.TorusGeometry(0.62, 0.04, 10, 48), { pal: 'red', tone: 'hi', name: "प्रभामंडल", pos: [0, 1.25, -0.35] });
    part(m.neck, new THREE.CylinderGeometry(0.09, 0.07, 0.1, 12, 1, true), { pal: 'red', tone: 'hi', name: "शिखर", pos: [0, 0.24 * m.k, 0] }).material.side = THREE.DoubleSide;
    part(g0, cyl(0.5, 0.45, 24, 0.22), { pal: 'red', tone: 'hi', name: "चोगा", pos: [0, 0.32, 0.05] });
    const og = asm('musicians', root, { title: "संगीतकार", sub: `उसके चारों ओर तैरती ${M.PURE.musicians} छोटी आकृतियाँ` });
    // small round figures, each with an instrument, floating in a ring round her
    const mus = Array.from({ length: M.PURE.musicians }, (_, i) => {
      const d = new THREE.Group(); og.add(d);
      part(d, new THREE.ConeGeometry(0.16, 0.36, 16), { pal: 'paper', tone: 'mid', name: "तैरता संगीतकार: चोगा" });
      part(d, new THREE.SphereGeometry(0.1, 14, 10), { pal: 'paper', tone: 'mid', name: "तैरता संगीतकार: सिर", pos: [0, 0.26, 0] });
      part(d, i % 2 ? box(0.22, 0.04, 0.04, 0.01) : cyl(0.06, 0.08, 12), { pal: 'dark', tone: 'mid', name: i % 2 ? "एक बाँसुरी" : "एक ढोल", pos: [0.08, 0.06, 0.14] });
      d.children.forEach(c => { c.userData.home = null; }); return { d, i };
    });
    labels.push(mark("सागर", () => pan.P(0.12, 0.2, 0.2), 'axis'), mark('lotus', () => g0.position.clone().add(V(0.9, -0.1, 0.3)), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'pure');
      g0.position.set(X, 1.2 + 0.12 * Math.sin(TAU * 2 * u), 0.2);
      for (const { d, i } of mus) { const a = TAU * (u + i / M.PURE.musicians); d.position.set(X + 2.0 * Math.cos(a), 1.9 + 0.4 * Math.sin(2 * a) + 0.1 * Math.sin(TAU * 3 * u + i), 0.2 + 0.9 * Math.sin(a)); }
    });
  }

  // ---------- 10.2 Darkytown Rebellion: black cut-paper silhouettes on a wall, coloured light, and the viewer's shadow ----------
  {
    const X = ST.darky, W = 9, H = 3.6;
    ground(root, { at: [X, 0, 0.5], w: W + 1, d: 5, name: "दीर्घा का फ़र्श" });
    const wall = panel(root, { at: [X, 0, -1.6], w: W, h: H, frame: 0, pal: 'board', name: "गैलरी की दीवार" });
    const lg = asm('light', root, { title: "प्रक्षेपित रंग", sub: "ऊपर लगे प्रोजेक्टर दीवार पर रंगीन प्रकाश डालते हैं" });
    tile(lg, wall, [0.08, 0.05, 0.92, 0.98], { pal: 'blue', name: "दीवार पर रंगीन प्रकाश", d: 0.01, lift: 0.03, mat: see('blue', 0.35) });
    part(lg, box(0.6, 0.5, 0.5, 0.03), { pal: 'dark', tone: 'mid', name: "ओवरहेड प्रोजेक्टर", pos: [X, 0.25, 2.4] });
    const sg = asm('silhouettes', root, { title: "कागज़ से कटी छायाकृतियाँ", sub: "दीवार पर चिपकी काले कागज़ की आकृतियाँ" });
    // the cut figures as flattened paper mannequins in action poses (raised arms, a stride, a fall, one upside down,
    // one aloft), spread along the wall at different sizes as hers are
    const POSES = [{ armL: 2.6, armR: 2.4 }, { armL: 1.4, armR: -0.4, lean: 0.3 }, { step: 0.6, armL: 1.0, armR: -0.6 }, { armL: 3.0, foreL: 0.5, armR: 0.2, lean: -0.2 }, { sit: 1, armL: 1.6, armR: 1.6 }, { armL: 2.0, armR: 0.8, step: 0.4 }, { lean: 0.9, armL: 2.8, armR: 2.8 }];
    const FIG = [[0.05, 0, 1.6], [0.13, 0, 2.2], [0.21, 0.5, 1.5, 'aloft'], [0.29, 0, 1.9], [0.36, 0, 1.3], [0.44, 0.95, 1.7, 'upside down'], [0.52, 0, 2.3], [0.6, 0, 1.6], [0.68, 0.45, 1.4, 'aloft'], [0.76, 0, 2.0], [0.84, 0, 1.2], [0.93, 0, 1.8]];
    FIG.forEach(([u, v, sz, how], i) => {
      const h = new THREE.Group(); h.position.copy(wall.P(u, v, 0.04)); h.scale.z = 0.04; sg.add(h);
      const f = mannequin(h, { s: sz, pal: 'ink', name: `काले कागज़ की छायाकृति${how ? `, ${how}` : ''}` });
      f.group.rotation.y = i % 2 ? Math.PI / 2 : -Math.PI / 2; pose(f, POSES[i % POSES.length]);
      h.rotation.z = how === 'upside down' ? Math.PI : how === 'aloft' ? 0.9 : 0;
    });
    // more light: colour thrown in overlapping fields by projectors along the floor
    for (const [u0, u1, k] of [[0.02, 0.4, 0.3], [0.55, 0.98, 0.25]]) sil(lg, wall, [[u0, 0.02], [u1, 0.02], [u1 - 0.05, 0.98], [u0 + 0.08, 0.9]], { pal: 'blue', name: "दीवार पर रंगीन प्रकाश", d: 0.01, lift: 0.02, mat: see('blue', k) });
    for (const x of [-3, 3]) part(lg, box(0.6, 0.5, 0.5, 0.03), { pal: 'dark', tone: 'mid', name: "ओवरहेड प्रोजेक्टर", pos: [X + x, 0.25, 2.4] });
    const vg = asm('viewer', root, { title: "एक दर्शक", sub: "प्रकाश के बीच से गुज़रना" });
    const viewer = mannequin(vg, { at: [X, 0, 0.8], s: 1.8, name: "दर्शक" });
    const hg = asm('shadow', root, { title: "दर्शक की छाया", sub: "कटी आकृतियों के बीच दीवार पर पड़ती हुई" });
    const sh0 = new THREE.Group(); sh0.position.set(X, 0, -1.5); sh0.scale.z = 0.04; hg.add(sh0);
    const shadow = mannequin(sh0, { s: 2.5, pal: 'red', name: "दीवार पर दर्शक की छाया" });
    labels.push(mark('silhouettes', () => wall.P(0.43, 1.04, 0.2)), mark("आपकी छाया", () => sh0.position.clone().add(V(0.6, 2.8, 0.1)), 'axis'), mark('projector', () => V(X + 0.7, 0.6, 2.4), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'darky'), x = -3.4 * Math.cos(TAU * u);
      viewer.group.position.x = X + x; viewer.group.rotation.y = Math.sin(TAU * u) > 0 ? Math.PI / 2 : -Math.PI / 2;
      stride(viewer, 6 * u);
      // the shadow: the viewer projected from the lamp onto the wall (bigger, and shifted away from the lamp's axis)
      sh0.position.x = X + x * 1.35; shadow.group.rotation.y = viewer.group.rotation.y;
      stride(shadow, 6 * u);
    });
  }

  // ---------- 10.2 Shibboleth: a crack opening along the floor of the Turbine Hall, then filled ----------
  {
    const X = ST.shib, k = 1 / 10, L = M.SHIB.m * k;
    // the Turbine Hall at the same scale: about 155 m long, 23 m wide, 35 m high; the near wall cut away, steel columns
    // along the far one, the bridge across it, the crack running from the west entrance to the east end
    const HL = M.SHIB.hall[0] * k, HW = M.SHIB.hall[1] * k, HH = M.SHIB.hall[2] * k;
    const hg = asm('hall', root, { title: "टर्बाइन हॉल", sub: "टेट मॉडर्न, लंदन: कभी एक बिजलीघर का टर्बाइन कक्ष" });
    part(hg, box(HL, 0.1, HW, 0.02), { pal: 'board', tone: 'faint', name: "टर्बाइन हॉल का फ़र्श (कंक्रीट)", pos: [X, -0.05, 0] });
    part(hg, box(HL, HH, 0.12, 0.02), { pal: 'paper', tone: 'faint', name: "टर्बाइन हॉल की दूर की दीवार", pos: [X, HH / 2, -HW / 2 - 0.06] });
    for (const sx of [-1, 1]) part(hg, box(0.12, HH, HW, 0.02), { pal: 'paper', tone: 'faint', name: sx < 0 ? "पश्चिमी छोर (प्रवेश ढलान)" : "पूर्वी छोर", pos: [X + sx * (HL / 2 + 0.06), HH / 2, 0], mat: see('paper', 0.35) });
    for (let i = 0; i <= 10; i++) part(hg, box(0.1, HH, 0.12, 0.01), { pal: 'base', tone: 'lo', name: "इस्पात का स्तंभ", pos: [X - HL / 2 + HL * i / 10, HH / 2, -HW / 2 + 0.06] });
    part(hg, box(0.4, 0.08, HW, 0.01), { pal: 'base', tone: 'lo', name: "हॉल के आर-पार पुल", pos: [X - HL * 0.18, 1.2, 0] });
    const cg = asm('crack', root, { title: "दरार", sub: `${M.SHIB.m} m लंबी, कंक्रीट के फ़र्श में काटी गई` });
    const n = 70, pts = Array.from({ length: n + 1 }, (_, i) => V(X - HL / 2 + 0.2 + (HL - 0.4) * i / n, 0.02, 0.5 * Math.sin(i * 0.37) * Math.sin(i * 0.11) + 0.12 * (rand() - 0.5)));
    const segs = pts.slice(1).map((b, i) => { const r = rod(cg, { r: 0.025 + 0.06 * (i / n), pal: 'red', name: "दरार" }); setRod(r, pts[i], b); return { r, i, a: pts[i], b }; });
    // a branch splits off near the far end
    const br = [pts[52], V(pts[52].x + 0.8, 0.02, pts[52].z + 0.6), V(pts[52].x + 1.6, 0.02, pts[52].z + 0.8)], brs = [0, 1].map(i => { const r = rod(cg, { r: 0.025, pal: 'red', name: "दरार की एक शाखा" }); setRod(r, br[i], br[i + 1]); return r; });
    const scar = rod(root, { r: 0.008, pal: 'ink', name: "भरी हुई दरार: फ़र्श में छूटा एक निशान" }); setRod(scar, pts[0], pts[n]);
    const vg = asm('visitor', root, { title: "एक आगंतुक", sub: "असली पैमाने पर: हॉल विशाल है" });
    const vis = mannequin(vg, { at: [X + 2, 0, 0.9], s: 1.7 * k * 1.8, pal: 'blue', name: "दर्शक (असली पैमाने से लगभग दोगुना बनाया गया)" });
    let uu = 0;
    labels.push(mark(`${M.SHIB.m} m`, () => V(X, 0.3, 1.5), 'axis'), mark('crack', () => M.crackU(uu) > 0.1 && M.fillU(uu) < 0.5 ? V(X - L / 2 + 1, 0.4, 0.4) : null), mark("भरी हुई: एक निशान", () => M.fillU(uu) > 0.5 ? V(X - L / 2 + 1, 0.4, 0.4) : null, 'axis'));
    ups.push(s => {
      uu = M.U(s, 'shib'); const c = M.crackU(uu), f = M.fillU(uu) * (1 - smooth(0.96, 1, uu)) + 0, open = 1 - f;
      for (const o of segs) { const t = smooth(o.i / n - 0.02, o.i / n + 0.02, c) * open * (1 - smooth(0.96, 1, uu)); o.r.visible = t > 0.01; o.r.scale.x = o.r.scale.z = Math.max(t, 0.01); }
      for (const r of brs) { const t = smooth(0.78, 0.86, c) * open * (1 - smooth(0.96, 1, uu)); r.visible = t > 0.01; r.scale.x = r.scale.z = Math.max(t, 0.01); }
      scar.visible = M.fillU(uu) > 0.3 && uu < 0.97;
      stride(vis, 0); vis.group.position.x = X + 2 - 1.5 * Math.sin(TAU * uu);
    });
  }

  // ---------- 10.2 MAXXI: concrete galleries flowing over and under each other, the old barracks kept on the site ----------
  {
    const X = ST.maxxi;
    ground(root, { at: [X, 0, 0], w: 14, d: 9, name: "फ़्लामिनियो क्वार्टर में स्थल" });
    const bg = asm('barracks', root, { title: "पुरानी बैरकें", sub: "पूर्व सैन्य बैरक की एक इमारत, जिसे रखा और फिर से उपयोग में लाया गया" });
    part(bg, box(5.5, 1.6, 1.4, 0.02), { pal: 'blue', tone: 'mid', name: "बैरक की इमारत (रखी गई)", pos: [X - 2.5, 0.8, 3.0] });
    const sg = asm('streams', root, { title: "धाराओं के रूप में दीर्घाएँ", sub: "लंबे कंक्रीट के आयतन जो मुड़ते, एक-दूसरे को काटते और एक-दूसरे पर टिकते हैं" });
    const rect = new THREE.Shape([new THREE.Vector2(-0.45, -0.7), new THREE.Vector2(0.45, -0.7), new THREE.Vector2(0.45, 0.7), new THREE.Vector2(-0.45, 0.7)]);
    const PATHS = [
      [[-6, 0.5, -2.8], [-2, 0.5, -2.6], [1.5, 0.5, -1.8], [4.5, 0.5, -0.4], [6, 0.5, 1.2]],
      [[-6, 1.95, -1.4], [-2.5, 1.95, -1.6], [0.5, 1.95, -2.4], [3.5, 1.95, -2.6], [6, 2.2, -2.2]],
      [[-5, 3.4, -2.6], [-1.5, 3.4, -2.0], [1.5, 3.4, -0.6], [4.5, 3.6, 0.6]],
    ];
    const curves = PATHS.map((p, i) => {
      const cv = new THREE.CatmullRomCurve3(p.map(([x, y, z]) => V(X + x, y, z)));
      part(sg, new THREE.ExtrudeGeometry(rect, { steps: 80, bevelEnabled: false, extrudePath: cv }), { pal: 'red', tone: 'mid', name: `दीर्घा धारा, स्तर ${i + 1}`, ex: [0, 0.8 * i, 0.4 * i] });
      return cv;
    });
    // the roof: concrete fins across every gallery, the daylight falling between them; the top gallery's end glazed
    // where it juts out over the piazza, on slender black columns
    const rg = asm('roof', root, { title: "छत के पंख", sub: "हर दीर्घा के आर-पार कंक्रीट की धरनें, बीच में काँच, इसलिए दिन का उजाला वक्र का पीछा करता है" });
    const fins = swarm(rg, box(0.05, 0.1, 1.0, 0.01), 3 * 44, { pal: 'paper', tone: 'mid', name: "छत का पंख" });
    fins.begin();
    for (const cv of curves) for (let i = 0; i < 44; i++) { const t = (i + 0.5) / 44, p = cv.getPointAt(t), tg = cv.getTangentAt(t); Q1.setFromEuler(E1.set(0, Math.atan2(tg.x, tg.z) + Math.PI / 2, 0)); fins.put(p.x, p.y + 0.76, p.z, 1, Q1); }
    fins.end();
    { const cv = curves[2], p = cv.getPointAt(1), tg = cv.getTangentAt(1);
      const g = part(rg, box(0.06, 1.3, 0.85, 0.01), { pal: 'board', tone: 'mid', name: "सबसे ऊपरी दीर्घा का काँच जड़ा सिरा", mat: see('board', 0.6) }); g.position.copy(p).addScaledVector(tg, 0.02); g.rotation.y = Math.atan2(tg.x, tg.z) + Math.PI / 2;
      for (const t of [0.8, 0.9]) { const q = cv.getPointAt(t); part(rg, cyl(0.04, q.y - 0.7, 8), { pal: 'ink', tone: 'mid', name: "पतला काला स्तंभ", pos: [q.x, (q.y - 0.7) / 2, q.z] }); } }
    const vg = asm('route', root, { title: "एक दर्शक का मार्ग", sub: "एक धारा से होकर अगली तक" });
    const v = dot(vg, { r: 0.14, pal: 'ink', name: "आगंतुक" }); v.userData.home = null;
    labels.push(mark("पुरानी बैरक", () => V(X - 2.5, 1.9, 3.0), 'axis'), mark('galleries', () => V(X + 4.5, 4.4, 0.6)));
    ups.push(s => { const u = M.U(s, 'maxxi'), w = u < 0.5 ? smooth(0, 0.5, u) : 1 - smooth(0.5, 1, u); curves[1].getPointAt(Math.min(Math.max(w, 0.001), 0.999), v.position); v.position.y += 0.85; });
  }

  // ---------- 10.2 Kui Hua Zi: porcelain seeds poured over the hall floor, and one seed painted by hand ----------
  {
    const X = ST.seeds, W = 10, D = 5;
    part(root, box(W + 0.6, 0.1, D + 0.6, 0.02), { pal: 'board', tone: 'faint', name: "टर्बाइन हॉल का फ़र्श", pos: [X, -0.05, 0] });
    const fg = asm('field', root, { title: "फ़र्श पर बीज", sub: `लगभग ${M.SEEDS.n / 1e6} मिलियन, यहाँ बनाया गया हर एक ${(M.SEEDS.n / M.SEEDDRAW).toLocaleString('en-US')} का प्रतिनिधित्व करता है` });
    const sw = swarm(fg, new THREE.SphereGeometry(0.07, 8, 6).scale(0.6, 0.35, 1), M.SEEDDRAW, { pal: 'dark', tone: 'lo', name: "चीनी मिट्टी के सूरजमुखी के बीज" });
    const seeds = Array.from({ length: M.SEEDDRAW }, () => { const x = rand(), q = new THREE.Quaternion().setFromEuler(E1.set(0, rand() * TAU, 0)); return { x: X - W / 2 + 0.2 + (W - 2.4) * x, z: -D / 2 + 0.2 + (D - 0.4) * rand(), q, t: x }; });
    const og = asm('seed', root, { title: "एक बीज, हाथ से बना", sub: "गढ़ा हुआ, पकाया हुआ, धारियों में रंगा हुआ, फिर से पकाया हुआ" });
    part(root, cyl(0.6, 1.0, 32), { pal: 'base', tone: 'lo', name: "चबूतरा", pos: [X + W / 2 - 0.9, 0.5, 0.6] });
    part(og, new THREE.SphereGeometry(0.5, 32, 20).scale(0.6, 0.35, 1), { pal: 'paper', tone: 'mid', name: "चीनी मिट्टी का बीज (बड़ा किया हुआ)", pos: [X + W / 2 - 0.9, 1.2, 0.6] });
    const stripes = [-0.15, 0, 0.15].map(x => { const m = part(og, box(0.04, 0.05, 0.8, 0.01), { pal: 'red', tone: 'hi', name: "एक रंगी हुई धारी (हाथ से)", pos: [X + W / 2 - 0.9 + x, 1.36, 0.6] }); m.userData.home = null; return m; });
    labels.push(mark("एक बीज, बड़ा किया हुआ", () => V(X + W / 2 - 0.9, 1.9, 0.6)), mark("हॉल का फ़र्श", () => V(X - W / 2 + 1, 0.3, D / 2 + 0.3), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'seeds'), p = M.pourU(u);
      sw.begin(); for (const o of seeds) sw.put(o.x, 0.03, o.z, smooth(o.t - 0.05, o.t, p * 1.05), o.q); sw.end();
      stripes.forEach((m, i) => grow(m, smooth(0.15 + 0.15 * i, 0.25 + 0.15 * i, u) * (1 - smooth(0.92, 1, u))));
    });
  }

  // ---------- 10.3 Pink Panther: a porcelain pin-up hugging a cartoon, on a turntable ----------
  {
    const g0 = turntable(root, ST.panther, { r: 1.3 });
    // she stands in a long skirt on a low base of flowers, holding the limp panther against her left side; its head
    // rests on her shoulder, one arm over it, the other arm and both legs hanging, the tail curling behind
    const up = g => g.rotateZ(Math.PI / 2);   // a loft along x stood upright: x becomes height, its ry the half-width
    part(g0, cyl(0.62, 0.14, 32, 0.58), { pal: 'base', tone: 'lo', name: "क्षारक", pos: [0, 0.07, 0] });
    for (let i = 0; i < 12; i++) { const a = TAU * i / 12; part(g0, new THREE.SphereGeometry(0.06, 10, 8), { pal: 'paper', tone: 'mid', name: "आधार पर चीनी मिट्टी का फूल", pos: [0.55 * Math.cos(a), 0.16, 0.55 * Math.sin(a)] }); }
    const wg = asm('woman', g0, { title: "स्त्री", sub: "एक अर्धनग्न गोरी पिन-अप युवती" });
    part(wg, cyl(0.5, 1.1, 32, 0.3), { pal: 'blue', tone: 'mid', name: "पिन-अप: लंबी स्कर्ट", pos: [0, 0.69, 0] });
    part(wg, up(loft([[1.2, 0, 0.3, 0.19], [1.45, 0, 0.26, 0.17], [1.75, 0, 0.31, 0.21], [1.98, 0, 0.34, 0.19], [2.06, 0, 0.12, 0.1], [2.16, 0, 0.08, 0.08]])), { pal: 'blue', tone: 'mid', name: "पिन-अप: नंगा धड़" });
    for (const x of [-0.12, 0.12]) part(wg, new THREE.SphereGeometry(0.09, 14, 10), { pal: 'blue', tone: 'mid', name: "पिन-अप: वक्ष", pos: [x, 1.76, 0.17] });
    part(wg, new THREE.SphereGeometry(0.16, 20, 14).scale(0.9, 1.1, 1), { pal: 'blue', tone: 'mid', name: "पिन-अप: सिर", pos: [-0.04, 2.33, 0.02] });
    part(wg, new THREE.SphereGeometry(0.2, 20, 14).scale(1.05, 1, 0.9), { pal: 'base', tone: 'mid', name: "पिन-अप: सुनहरे बाल", pos: [-0.08, 2.4, -0.06] });
    part(wg, tube([[0.34, 1.98, 0], [0.5, 1.6, 0.22], [0.22, 1.36, 0.42]], 0.055), { pal: 'blue', tone: 'mid', name: "पिन-अप: बायाँ हाथ, पैंथर को थामे हुए" });
    part(wg, tube([[-0.34, 1.98, 0], [-0.32, 1.56, 0.26], [0.14, 1.66, 0.46]], 0.055), { pal: 'blue', tone: 'mid', name: "पिन-अप: दायाँ हाथ, शरीर के आर-पार" });
    const cg = asm('cartoon', g0, { title: "कार्टून वाला पैंथर", sub: "एक टेलीविज़न पात्र, उसकी बाँहों में निढाल" });
    const pc = { pal: 'red', tone: 'hi', ex: [0.5, 0, 0.3] };
    part(cg, tube([[0.3, 1.0, 0.32], [0.33, 1.5, 0.36], [0.32, 1.98, 0.3]], 0.12), { ...pc, name: "पैंथर: शरीर" });
    part(cg, new THREE.SphereGeometry(0.15, 18, 12).scale(1, 1.15, 1), { ...pc, name: "पैंथर: सिर", pos: [0.3, 2.2, 0.3] });
    part(cg, new THREE.SphereGeometry(0.08, 12, 10).scale(1.3, 0.8, 1), { ...pc, name: "पैंथर: थूथन", pos: [0.32, 2.14, 0.44] });
    for (const sx of [-1, 1]) part(cg, new THREE.ConeGeometry(0.05, 0.14, 10), { ...pc, name: "पैंथर: कान", pos: [0.3 + sx * 0.09, 2.38, 0.28] });
    part(cg, tube([[0.28, 1.95, 0.32], [0.1, 2.06, 0.0], [-0.06, 1.72, -0.24]], 0.04), { ...pc, name: "पैंथर: बाँह, उसके कंधे के ऊपर" });
    part(cg, tube([[0.42, 1.9, 0.36], [0.55, 1.42, 0.42], [0.55, 1.08, 0.44]], 0.04), { ...pc, name: "पैंथर: बाँह, लटकती हुई" });
    part(cg, tube([[0.26, 0.96, 0.34], [0.2, 0.45, 0.4], [0.22, 0.2, 0.45]], 0.045), { ...pc, name: "पैंथर: टाँग, लटकती हुई" });
    part(cg, tube([[0.38, 0.96, 0.34], [0.46, 0.5, 0.42], [0.5, 0.22, 0.46]], 0.045), { ...pc, name: "पैंथर: टाँग, लटकती हुई" });
    part(cg, tube([[0.32, 0.95, 0.2], [0.62, 0.72, 0.0], [0.8, 0.92, -0.12], [0.7, 1.22, -0.2]], 0.03), { ...pc, name: "पैंथर: पूँछ" });
    labels.push(mark('cartoon', () => V(ST.panther + 1.0, 2.6, 0)), mark('pin-up', () => V(ST.panther - 0.9, 2.5, 0), 'axis'));
    ups.push(s => { g0.rotation.y = 0.9 * M.sweep(s, 'panther'); });
  }

  // ---------- 10.3 Trade: an empty canoe painted over collage, and a line of trade goods strung above ----------
  {
    const X = ST.trade, W = 5.4, H = W * M.TRADE.in[0] / M.TRADE.in[1];
    const pg = asm('trade', root, { title: work(233).title.replace(/ \(.*/, ''), sub: `${work(233).artist} · ${work(233).date}` });
    const pan = panel(pg, { at: [X, 0.3, 0], w: W, h: H, frame: 0.04, pal: 'board', name: "कैनवास" });
    for (let i = 0; i < 26; i++) { const u = 0.04 + 0.88 * rand(), v = 0.06 + 0.8 * rand(); tile(pg, pan, [u, v, u + 0.05 + 0.05 * rand(), v + 0.08 + 0.06 * rand()], { pal: 'base', name: "कोलाज की गई अख़बार की कतरन", d: 0.02, lift: 0.01 }); }
    const cg = asm('canoe', root, { title: "डोंगी (कैनो)", sub: "ख़ाली, कैनवस के केंद्र में" });
    // a long canoe seen from the side, its bow and stern curling up, drawn over the collage and left empty
    const CANOE = [[0.18, 0.68], [0.22, 0.6], [0.28, 0.52], [0.38, 0.47], [0.5, 0.455], [0.62, 0.47], [0.72, 0.52], [0.78, 0.6], [0.82, 0.68], [0.76, 0.62], [0.66, 0.585], [0.5, 0.575], [0.34, 0.585], [0.24, 0.62]];
    sil(cg, pan, CANOE, { pal: 'paper', name: "डोंगी, खाली", lift: 0.04, d: 0.02 });
    outline(cg, pan, CANOE, { pal: 'red', r: 0.03, name: "डोंगी की रूपरेखा", lift: 0.1 });
    // paint run down the canvas in drips over the clippings
    for (let i = 0; i < 16; i++) { const u = 0.05 + 0.9 * rand(), v = 0.15 + 0.7 * rand(); tile(pg, pan, [u, v - 0.12 - 0.15 * rand(), u + 0.008, v], { pal: 'dark', name: "रंग की एक बूँद", d: 0.015, lift: 0.03 }); }
    const tg = asm('goods', root, { title: "व्यापारिक सामान", sub: "कैनवस के ऊपर एक ज़ंजीर में पिरोई वस्तुएँ" });
    const L = pan.P(0.02, 1.16, 0.2), R = pan.P(0.98, 1.16, 0.2);
    setRod(rod(tg, { r: 0.02, pal: 'ink', name: "शृंखला" }), L, R);
    const GEO = [() => box(0.22, 0.3, 0.1, 0.03), () => new THREE.SphereGeometry(0.14, 14, 10), () => new THREE.ConeGeometry(0.13, 0.32, 14), () => cyl(0.08, 0.3, 14)];
    const NAMES = ["खेल का पताका", "प्लास्टिक का खिलौना", "खिलौना शिरोभूषण", "स्मृतिचिह्न", "मनकों की वस्तु", "खिलौना तोमाहॉक", "खेल की टोपी", "प्लास्टिक का भुट्टा"];
    const goods = Array.from({ length: 9 }, (_, i) => {
      const top = L.clone().lerp(R, (i + 0.5) / 9), m = part(tg, GEO[i % 4](), { pal: 'blue', tone: 'mid', name: NAMES[i % NAMES.length] }), str = rod(tg, { r: 0.008, pal: 'ink', name: "डोरी" });
      m.userData.home = null; return { top, m, str, ph: rand() * TAU, len: 0.35 + 0.15 * (i % 3) };
    });
    labels.push(mark("व्यापारिक सामान", () => pan.P(0.5, 1.32, 0.3)), mark('canoe', () => pan.P(0.5, 0.36, 0.3), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'trade');
      for (const g of goods) { const a = 0.2 * Math.sin(TAU * 2 * u + g.ph); g.m.position.copy(g.top).add(T1.set(g.len * Math.sin(a), -g.len * Math.cos(a), 0)); g.m.rotation.z = a; setRod(g.str, g.top, g.m.position); }
    });
  }

  // ---------- 10.3 Rebellious Silence: a face framed by the chador, written over in Farsi, divided by a rifle ----------
  {
    const X = ST.neshat, W = 2.5, H = 3.5;
    const pg = asm('portrait', root, { title: work(235).title.replace(/, from.*/, ''), sub: `${work(235).artist} · ${work(235).medium}` });
    const pan = panel(pg, { at: [X, 0.2, 0], w: W, h: H, frame: 0.05, pal: 'board', name: "श्वेत-श्याम तस्वीर" });
    // on a pale ground, the black chador: a hood round the face falling to the shoulders and spreading to the bottom edge
    sil(pg, pan, [[0.97, 0], [0.9, 0.3], [0.76, 0.5], ...ring(0.5, 0.64, 0.24, 0.22, 18, 0, Math.PI), [0.24, 0.5], [0.1, 0.3], [0.03, 0]], { pal: 'ink', name: "काला चादर (chador)", lift: 0.01 });
    // her hands, holding the rifle upright in front of her
    for (const [u, v] of [[0.46, 0.3], [0.54, 0.2]]) sil(pg, pan, ring(u, v, 0.07, 0.035), { pal: 'paper', name: "राइफ़ल पर उसका हाथ", lift: 0.18 });
    const face = part(pg, cyl(0.42, 0.04, 40).rotateX(Math.PI / 2).scale(1, 1.3, 1), { pal: 'paper', tone: 'mid', name: "चेहरा", ex: [0, 0, 0.4] });
    face.position.copy(pan.P(0.5, 0.64, 0.08)); face.userData.home = face.position.clone();
    const tg = asm('script', root, { title: "फ़ारसी (Farsi) सुलेख", sub: "एक कविता, छाप पर स्याही से हाथ से लिखी गई" });
    const dash = [];
    for (let r = 0; r < 9; r++) { const v = 0.78 - r * 0.032, half = 0.13 * Math.sqrt(Math.max(1 - ((v - 0.64) / 0.16) ** 2, 0.1)); for (let j = 0; j < 4; j++) { const ua = 0.5 + half - j * half / 2, ub = ua - half / 2 + 0.012; const g = guide(tg, pan, [ua, v], [ub, v], { pal: 'red', r: 0.009, name: "फ़ारसी लिपि की एक पंक्ति", lift: 0.13 }); dash.push({ g, t: (r * 4 + j) / 36, a: [ua, v], b: [ub, v] }); } }
    const rg = asm('rifle', root, { title: "राइफ़ल", sub: "इसकी नली उसके चेहरे के बीच से ऊपर जाती है" });
    guide(rg, pan, [0.5, 0.18], [0.5, 0.86], { pal: 'blue', r: 0.035, name: "राइफ़ल की नली", lift: 0.16 });
    guide(rg, pan, [0.46, 0.0], [0.5, 0.18], { pal: 'blue', r: 0.06, name: "राइफ़ल का कुंदा", lift: 0.16 });
    labels.push(mark("फ़ारसी लिपि", () => pan.P(0.88, 0.86, 0.2)), mark('rifle', () => pan.P(0.58, 0.3, 0.2), 'axis'), mark('chador', () => pan.P(0.15, 0.3, 0.2), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'neshat');
      // written right to left, line by line
      for (const d of dash) { const g = smooth(0.05 + 0.75 * d.t, 0.08 + 0.75 * d.t, u) * (1 - smooth(0.92, 1, u)); d.g.visible = g > 0.01; if (d.g.visible) d.g.set(d.a, [d.a[0] + (d.b[0] - d.a[0]) * g, d.a[1]]); }
    });
  }

  // ---------- 10.3 No Crying Allowed in the Barbershop: the decorated chair, portraits on the wall, video monitors ----------
  {
    const X = ST.barber;
    ground(root, { at: [X, 0, 0], w: 9, d: 6, name: "दुकान का फ़र्श" });
    const wall = panel(root, { at: [X, 0, -2.6], w: 9, h: 3.6, frame: 0, pal: 'board', name: "दुकान की दीवार" });
    const pg = asm('photos', root, { title: "दीवारों पर तस्वीरें", sub: "मोहल्ले के पुरुषों और लड़कों के चित्र" });
    for (let i = 0; i < 12; i++) for (let j = 0; j < 2; j++) tile(pg, wall, [0.06 + i * 0.075, 0.62 + j * 0.15, 0.11 + i * 0.075, 0.72 + j * 0.15], { pal: 'blue', name: "एक पुरुष की तस्वीर" });
    const cg = asm('chair', root, { title: "नाई की कुर्सी", sub: "डॉयली और गुलाबों से सजी" });
    part(cg, cyl(0.35, 0.5, 20, 0.25), { pal: 'dark', tone: 'mid', name: "कुर्सी का आधार", pos: [X, 0.25, 0] });
    part(cg, box(1.0, 0.25, 0.9, 0.05), { pal: 'paper', tone: 'mid', name: "सीट", pos: [X, 0.65, 0], ex: [0, 0.3, 0] });
    part(cg, box(1.0, 1.1, 0.2, 0.05), { pal: 'paper', tone: 'mid', name: "पीठ", pos: [X, 1.3, -0.4], ex: [0, 0.3, -0.3] });
    part(cg, box(0.5, 0.3, 0.15, 0.05), { pal: 'paper', tone: 'mid', name: "सिर टेकने की जगह", pos: [X, 2.0, -0.4], ex: [0, 0.5, -0.3] });
    for (const sx of [-1, 1]) part(cg, box(0.12, 0.12, 0.8, 0.03), { pal: 'paper', tone: 'mid', name: "हत्था", pos: [X + sx * 0.5, 0.95, 0], ex: [sx * 0.3, 0.3, 0] });
    part(cg, box(0.7, 0.08, 0.35, 0.02), { pal: 'dark', tone: 'mid', name: "पैर टेकने की जगह", pos: [X, 0.25, 0.6] });
    for (let i = 0; i < 6; i++) { const a = TAU * i / 6; part(cg, new THREE.SphereGeometry(0.07, 10, 8), { pal: 'base', tone: 'mid', name: "एक गुलाब", pos: [X + 0.5 * Math.cos(a), 1.85 + 0.12 * Math.sin(a), -0.28] }); }
    const vg = asm('screens', root, { title: "वीडियो मॉनिटर", sub: "कुछ में पुरुष रोते दिखते हैं" });
    const scr = [-3.4, -2.4, -1.4, 1.4, 2.4, 3.4].map((x, i) => {
      part(vg, box(0.8, 0.6, 0.5, 0.03), { pal: 'dark', tone: 'mid', name: "वीडियो मॉनिटर", pos: [X + x, 1.0 + 0.7 * (i % 2), -2.2] });
      const m = part(vg, box(0.6, 0.42, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "स्क्रीन: रोते हुए पुरुष", pos: [X + x, 1.0 + 0.7 * (i % 2), -1.93] });
      m.userData.home = null; return { m, i, home: m.position.clone() };
    });
    part(root, box(8, 0.1, 0.7, 0.02), { pal: 'base', tone: 'lo', name: "शेल्फ़", pos: [X, 0.65, -2.2] });
    labels.push(mark('monitors', () => V(X + 2.9, 2.1, -1.9)), mark('photographs', () => wall.P(0.5, 0.98, 0.2), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'barber');
      for (const o of scr) { const g = smooth(0.06 + 0.12 * o.i, 0.12 + 0.12 * o.i, u) * (1 - smooth(0.9, 1, u)); o.m.position.copy(o.home); o.m.scale.set(1, Math.max(g, 0.06), 1); }
    });
  }

  // ---------- 10.3 Pisupo Lua Afe: a life-size bull covered in flattened corned-beef tins, the tins taken from a stack ----------
  {
    const X = ST.pisupo, g0 = turntable(root, X, { r: 2.2 });
    const bg = asm('bull', g0, { title: "साँड़", sub: "आदमकद, इसका शरीर डिब्बों से बना है" });
    // a bull's body lofted from rump to neck, the shoulder hump highest, a heavy head held low, horns curving forward,
    // legs, a hanging tail; the flattened tins are laid over the body's surface
    const BULL = [[-1.25, 1.52, 0.3, 0.28], [-1.1, 1.55, 0.46, 0.4], [-0.5, 1.55, 0.52, 0.45], [0, 1.6, 0.55, 0.47], [0.5, 1.7, 0.6, 0.46], [0.85, 1.64, 0.5, 0.4], [1.15, 1.58, 0.34, 0.3], [1.35, 1.52, 0.25, 0.23]];
    part(bg, loft(BULL), { pal: 'paper', tone: 'mid', name: "ढाँचा" });
    part(bg, new THREE.SphereGeometry(1, 20, 14).scale(0.06, 0.3, 0.28), { pal: 'paper', tone: 'mid', name: "पुट्ठा", pos: [-1.25, 1.52, 0] });
    part(bg, new THREE.SphereGeometry(1, 20, 14).scale(0.36, 0.27, 0.24), { pal: 'paper', tone: 'mid', name: "सिर", pos: [1.55, 1.42, 0], rot: [0, 0, -0.5], ex: [0.4, 0, 0] });
    part(bg, new THREE.SphereGeometry(1, 16, 12).scale(0.16, 0.15, 0.2), { pal: 'paper', tone: 'mid', name: "थूथन", pos: [1.82, 1.22, 0], ex: [0.5, 0, 0] });
    for (const sz of [-1, 1]) part(bg, tube([[1.5, 1.62, sz * 0.18], [1.56, 1.82, sz * 0.4], [1.74, 1.94, sz * 0.36]], 0.045, 12), { pal: 'paper', tone: 'mid', name: "सींग", ex: [0.4, 0.2, 0] });
    for (const [x, z] of [[-0.9, -0.24], [-0.9, 0.24], [0.75, -0.24], [0.75, 0.24]]) part(bg, tube([[x, 1.3, z], [x + 0.06, 0.62, z], [x, 0.06, z]], 0.11, 10), { pal: 'paper', tone: 'mid', name: "पैर", ex: [0, -0.2, 0] });
    part(bg, tube([[-1.27, 1.72, 0], [-1.42, 1.25, 0], [-1.36, 0.72, 0.06]], 0.035, 12), { pal: 'paper', tone: 'mid', name: "पूँछ", ex: [-0.3, 0, 0] });
    const tg = asm('tins', root, { title: "कॉर्न्ड-बीफ़ के डिब्बे", sub: "खोले हुए, चपटे किए हुए और एक-दूसरे से रिवेट किए हुए" });
    const sw = swarm(tg, box(0.19, 0.19, 0.025, 0.01), 18 * 14, { pal: 'red', tone: 'mid', name: "चपटा किया हुआ कॉर्न्ड-बीफ़ का डिब्बा" });
    const tiles = [], sec = x => { let i = 0; while (i < BULL.length - 2 && BULL[i + 1][0] < x) i++; const a = BULL[i], b = BULL[i + 1], f = (x - a[0]) / (b[0] - a[0]); return a.map((v, j) => v + (b[j] - v) * f); };
    for (let i = 0; i < 18; i++) for (let j = 0; j < 14; j++) {
      const x = -1.1 + 2.4 * i / 17, [, y, ry, rz] = sec(x), ang = TAU * j / 14;
      if (Math.sin(ang) < -0.75) continue;   // the belly underneath is left bare
      const n = V(0, Math.sin(ang) / ry, Math.cos(ang) / rz).normalize();
      tiles.push({ p: V(x, y + 1.03 * ry * Math.sin(ang), 1.03 * rz * Math.cos(ang)), q: new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), n), t: i / 18 * 0.6 + rand() * 0.4 });
    }
    const cg = asm('cans', root, { title: "बिना खुले डिब्बे", sub: "“पिसूपो”: डिब्बाबंद भोजन, और समोआ के समारोहों में एक उपहार" });
    const cans = [];
    for (let r = 0; r < 4; r++) for (let k = 0; k < 4 - r; k++) { const m = part(cg, cyl(0.17, 0.26, 18), { pal: 'blue', tone: 'mid', name: "कॉर्न्ड बीफ़ का डिब्बा", pos: [X - 3.0 + k * 0.36 + r * 0.18, 0.13 + r * 0.26, 1.9] }); m.userData.home = null; cans.push(m); }
    const T = new THREE.Vector3();
    labels.push(mark('tins', () => V(X, 2.7, 0)), mark("डिब्बों का ढेर", () => V(X - 2.5, 1.4, 1.9), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'pisupo'), p = M.tinU(u);
      g0.rotation.y = 0.15 + 0.3 * M.sweep(s, 'pisupo');
      g0.updateMatrixWorld(); Q1.setFromRotationMatrix(g0.matrixWorld);
      sw.begin(); for (const t of tiles) { T.copy(t.p).applyMatrix4(g0.matrixWorld); sw.put(T.x, T.y, T.z, smooth(t.t, t.t + 0.05, p * 1.05), Q0.copy(Q1).multiply(t.q)); } sw.end(); Q0.identity();
      cans.forEach((m, i) => { m.visible = i >= Math.round(cans.length * p); });
    });
  }

  // ---------- 10.3 Lying with the Wolf: on joined sheets hung on the wall, a woman lying on her front, her arm round a wolf ----------
  {
    const X = ST.wolf, W = 4.6, H = W * M.WOLF.cm[0] / M.WOLF.cm[1];
    const sg = asm('sheet', root, { title: work(242).title, sub: `${work(242).artist} · ${work(242).medium}` });
    const pan = panel(sg, { at: [X, 0.2, 0], w: W, h: H, frame: 0, pal: 'board', name: "जोड़ी गई काग़ज़ की चादरें" });
    // the seams of the sheets it is drawn across
    for (const u of [1 / 3, 2 / 3]) guide(sg, pan, [u, 0.01], [u, 0.99], { pal: 'dark', r: 0.008, name: "चादरों के बीच जोड़", lift: 0.02 });
    for (const v of [0.25, 0.5, 0.75]) guide(sg, pan, [0.01, v], [0.99, v], { pal: 'dark', r: 0.008, name: "चादरों के बीच जोड़", lift: 0.02 });
    // she lies along the lower half on her front, propped on her elbows, her head at the wolf's; it lies beside her,
    // facing out, its forelegs stretched ahead
    const fg = asm('wolf', root, { title: "भेड़िया", sub: "पास लेटा हुआ, उसका सिर उसके सिर के पास" });
    sil(fg, pan, ring(0.75, 0.34, 0.17, 0.11), { name: "भेड़िया: शरीर" });
    sil(fg, pan, [[0.88, 0.28], [0.97, 0.21], [0.98, 0.25], [0.9, 0.34]], { name: "भेड़िया: पूँछ" });
    sil(fg, pan, [[0.5, 0.21], [0.68, 0.21], [0.68, 0.26], [0.5, 0.25]], { name: "भेड़िया: अगली टाँगें, फैली हुई" });
    sil(fg, pan, ring(0.64, 0.53, 0.065, 0.07), { name: "भेड़िया: सिर", lift: 0.05 });
    sil(fg, pan, [[0.6, 0.48], [0.68, 0.48], [0.64, 0.42]], { name: "भेड़िया: थूथन", lift: 0.07 });
    for (const s of [-1, 1]) sil(fg, pan, [[0.64 + s * 0.02, 0.58], [0.64 + s * 0.065, 0.58], [0.64 + s * 0.05, 0.66]], { name: "भेड़िया: कान", lift: 0.05 });
    const wg = asm('sleeper', root, { title: "स्त्री", sub: "नग्न, पेट के बल लेटी हुई, उसकी बाँह भेड़िये के चारों ओर" });
    sil(wg, pan, [[0.05, 0.27], [0.2, 0.24], [0.34, 0.25], [0.46, 0.27], [0.53, 0.31], [0.56, 0.37], [0.53, 0.42], [0.46, 0.4], [0.36, 0.33], [0.22, 0.32], [0.1, 0.31], [0.05, 0.29]], { pal: 'red', name: "स्त्री: शरीर", lift: 0.08 });
    sil(wg, pan, ring(0.57, 0.45, 0.04, 0.05), { pal: 'red', name: "स्त्री: सिर", lift: 0.1 });
    sil(wg, pan, [[0.48, 0.2], [0.55, 0.2], [0.56, 0.33], [0.5, 0.33]], { pal: 'red', name: "स्त्री: अग्रबाहु, टिकी हुई", lift: 0.1 });
    const arm = sil(wg, pan, [[0.52, 0.37], [0.6, 0.47], [0.7, 0.45], [0.7, 0.42], [0.6, 0.43], [0.55, 0.34]], { pal: 'red', name: "स्त्री: बाँह भेड़िये के चारों ओर", lift: 0.12 });
    const home = arm.position.clone(); arm.userData.home = null;
    labels.push(mark('woman', () => pan.P(0.2, 0.42, 0.2)), mark('wolf', () => pan.P(0.8, 0.5, 0.2), 'axis'));
    ups.push(s => { arm.position.copy(home).add(T1.set(0.06 * M.sweep(s, 'wolf', 2), 0, 0)); });
  }

  // ---------- 10.3 The Swing (after Fragonard): a headless figure in Dutch wax print on a swing, her slipper in the air ----------
  {
    const X = ST.swing;
    ground(root, { at: [X, 0, 0], w: 7, d: 5, name: "फ़र्श" });
    // as in Fragonard's garden: a tree at the right, its branch reaching over the swing, clumps of leaves on it
    const bg = asm('branch', root, { title: "शाखा", sub: "झूला उससे लटका है, जैसे फ़्रागोनार के बाग़ में" });
    part(bg, tube([[X + 2.4, 0, -0.3], [X + 2.2, 2.4, -0.3], [X + 1.4, 4.4, -0.2], [X, 4.65, 0], [X - 1.4, 4.5, 0.1]], 0.12, 30), { pal: 'dark', tone: 'mid', name: "पेड़ और डाल" });
    for (const [x, y, z, r] of [[1.9, 4.9, -0.6, 0.35], [0.7, 5.05, -0.5, 0.38], [-0.6, 4.95, -0.4, 0.32], [-1.5, 4.75, -0.3, 0.26], [2.5, 3.8, -0.6, 0.3]]) part(bg, new THREE.IcosahedronGeometry(r, 1), { pal: 'base', tone: 'lo', name: "पत्तियाँ", pos: [X + x, y, z] });
    const piv = new THREE.Group(); piv.position.set(X, 4.55, 0); root.add(piv);
    // she swings across the view, so she faces along it, toward the left
    const hold = new THREE.Group(); hold.rotation.y = -Math.PI / 2; piv.add(hold);
    const fg = asm('figure', hold, { title: "झूले पर स्त्री", sub: "सिरविहीन, डच वैक्स छपे सूती कपड़े की पोशाक में" });
    for (const x of [-0.35, 0.35]) part(fg, cyl(0.015, 3.2, 6), { pal: 'ink', tone: 'mid', name: "रस्सी", pos: [x, -1.6, 0] });
    part(fg, box(0.9, 0.08, 0.45, 0.02), { pal: 'paper', tone: 'mid', name: "झूले की गद्दी", pos: [0, -3.2, 0] });
    const m = mannequin(fg, { at: [0, -3.2 - 1.1 * 0.54 + 0.1, -0.05], s: 2.2, name: "पुतला (सिरविहीन)" });
    pose(m, { sit: 1, armL: 0.8, armR: 1.2, foreR: 0.6 }); headless(m);
    // her left leg kicked high, the foot bare where the slipper flew off
    m.legs[0].hip.rotation.x = -2.3; m.legs[0].knee.rotation.x = 0.3;
    // the eighteenth-century gown: a fitted bodice, puffed sleeves, a full skirt billowing behind as she swings
    part(fg, cyl(0.24, 0.6, 20, 0.2), { pal: 'red', tone: 'hi', name: "डच वैक्स छपे सूती कपड़े की चोली", pos: [0, -2.75, -0.05], ex: [0, 0.3, 0] });
    for (const a of m.arms) part(a.sh, new THREE.SphereGeometry(0.11, 14, 10).scale(1, 1.3, 1), { pal: 'red', tone: 'hi', name: "झालर वाली फूली आस्तीन", pos: [0, -0.12, 0] }).userData.home = null;
    part(fg, new THREE.SphereGeometry(0.7, 28, 16, 0, TAU, 0, Math.PI / 2).scale(1, 0.75, 1.15), { pal: 'red', tone: 'hi', name: "डच वैक्स छपे सूती कपड़े की पोशाक (घाघरा)", pos: [0, -3.55, -0.12], rot: [-0.25, 0, 0], ex: [0, 0, -0.4] });
    part(fg, cyl(0.7, 0.3, 28, 0.62), { pal: 'red', tone: 'hi', name: "डच वैक्स प्रिंट सूती कपड़े की पोशाक (पेटीकोट का किनारा)", pos: [0, -3.7, -0.1], rot: [-0.25, 0, 0], ex: [0, -0.2, -0.4] });
    const sg = asm('shoe', root, { title: "उड़ती चप्पल", sub: "उछलकर हवा में लटकी हुई" });
    part(sg, box(0.28, 0.12, 0.12, 0.04), { pal: 'blue', tone: 'hi', name: "चप्पल, उड़ती हुई", pos: [X - 2.1, 2.9, 0.4], rot: [0.4, 0.2, 0.6] });
    labels.push(mark('slipper', () => V(X - 2.1, 3.3, 0.4), 'axis'), mark("बिना सिर", () => V(X + 1.0, 2.6, 0.4)));
    ups.push(s => { piv.rotation.z = 0.32 * M.sweep(s, 'swing'); });
  }

  // ---------- 10.3 Old Man's Cloth: a hanging of bottle caps joined with wire, folding differently each time it is hung ----------
  {
    const X = ST.cloth, { cols, rows } = M.CLOTH, c = 0.15, top = 4.0;
    part(root, box(cols * c + 1.2, 4.6, 0.1, 0.02), { pal: 'board', tone: 'faint', name: "गैलरी की दीवार", pos: [X, 2.3, -0.8] });
    const cg = asm('caps', root, { title: "बोतल के ढक्कन", sub: "शराब की बोतलों के एल्युमिनियम के ढक्कन, चपटे किए और जोड़े गए" });
    const red = swarm(cg, box(c * 0.92, c * 0.92, 0.02, 0.005), cols * rows, { pal: 'red', tone: 'lo', name: "चपटा किया हुआ एल्युमिनियम का बोतल-ढक्कन" });
    const pale = swarm(cg, box(c * 0.92, c * 0.92, 0.02, 0.005), cols * rows, { pal: 'dark', tone: 'lo', name: "चपटा किया हुआ एल्युमिनियम का बोतल-ढक्कन" });
    const wg = asm('wire', root, { title: "तांबे का तार", sub: "हर टुकड़े को अगले से बाँधता है, ताकि पूरी चादर लचीली बनी रहे" });
    const ties = Array.from({ length: 10 }, () => { const r = rod(wg, { r: 0.012, pal: 'blue', name: "तांबे के तार की गाँठ" }); return r; });
    // strips like the woven strips of kente: vertical bands, every other one broken into blocks
    const isRed = (i, j) => Math.floor(i / 3) % 2 === 0 ? true : Math.floor(j / 3) % 2 === 0;
    const at = (i, j, u, out) => {
      const x = (i - cols / 2 + 0.5) * c, y = top - j * c, b = 0.5 - 0.5 * Math.cos(TAU * u);
      // two hangings: folds gathered in a few deep pleats, or many shallow ones, the sheet's width changing with them
      const zA = 0.35 * Math.sin(x * 2.2) * (0.4 + j / rows), zB = 0.18 * Math.sin(x * 4.5 + 1) + 0.25 * Math.sin(y * 1.3) * (j / rows);
      return out.set(X + x * (1 - 0.12 * b * (j / rows)), y - 0.2 * b * Math.sin(x * 1.5) ** 2, 0.3 + (1 - b) * zA + b * zB);
    };
    const A = V(), B = V();
    ups.push(s => {
      const u = M.U(s, 'cloth');
      red.begin(); pale.begin();
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        at(i, j, u, A); at(Math.min(i + 1, cols - 1), j, u, B);
        Q1.setFromEuler(E1.set(0, -Math.atan2(B.z - A.z, B.x - A.x + 1e-6) * (i < cols - 1 ? 1 : 0), 0));
        (isRed(i, j) ? red : pale).put(A.x, A.y, A.z, 1, Q1);
      }
      red.end(); pale.end();
      ties.forEach((r, k) => { const i = 2 + k * 3, j = 4 + (k % 3) * 5; setRod(r, at(i, j, u, A).add(T1.set(0, 0, 0.03)), at(i + 1, j, u, B).add(T1)); });
    });
    labels.push(mark("बोतल के ढक्कन", () => V(X, top + 0.5, -0.4)), mark("तांबे का तार", () => V(X + cols * c / 2 + 0.3, 1.6, -0.3), 'axis'));
  }

  // ---------- 10.3 Preying Mantra: a figure collaged from cut pieces, the pieces flying in to their places ----------
  {
    const X = ST.mantra, W = 3.4, H = 4.2;
    const pg = asm('mylar', root, { title: work(247).title, sub: `${work(247).artist} · ${work(247).medium}` });
    const pan = panel(pg, { at: [X, 0.2, 0], w: W, h: H, frame: 0.04, pal: 'board', name: "माइलर की चादर" });
    const cg = asm('collage', root, { title: "कोलाज किए गए टुकड़े", sub: "पत्रिकाओं से काटे गए, चिपकाए और उन पर रंगे गए" });
    const SPOTS = [];
    // a figure reclining on the blanket: head and towering hair at the left, the torso leaning back, the long legs
    // bent up at sharp knees like a mantis's at the right, one arm laid along them; pieces fill each limb
    const LIMBS = [[0.24, 0.63, 0.24, 0.63, 0.06], [0.2, 0.7, 0.22, 0.76, 0.06], [0.27, 0.55, 0.42, 0.35, 0.065], [0.42, 0.35, 0.62, 0.56, 0.045], [0.62, 0.56, 0.78, 0.3, 0.035], [0.44, 0.33, 0.68, 0.46, 0.04], [0.68, 0.46, 0.84, 0.22, 0.03], [0.3, 0.52, 0.56, 0.5, 0.025]];
    const lens = LIMBS.map(([a, b, c, d, r]) => Math.hypot(c - a, d - b) + 2 * r), tot = lens.reduce((x, y) => x + y);
    for (let k = 0; k < 150; k++) {
      let q = rand() * tot, i = 0; while (q > lens[i]) q -= lens[i++];
      const [a, b, c, d, r] = LIMBS[i], t = rand(), ang = rand() * TAU, rr = r * Math.sqrt(rand());
      SPOTS.push([a + (c - a) * t + rr * Math.cos(ang) * 0.8, b + (d - b) * t + rr * Math.sin(ang)]);
    }
    const bits = SPOTS.map(([u, v], i) => {
      const m = part(cg, box(0.1 + 0.12 * rand(), 0.08 + 0.12 * rand(), 0.03, 0.01), { pal: i % 4 ? 'red' : 'dark', tone: 'hi', name: i % 4 ? "कटा हुआ टुकड़ा (त्वचा, कपड़ा, मशीन का पुर्ज़ा)" : "कटा हुआ टुकड़ा (किसी पशु के निशान)" });
      m.userData.home = null; return { m, at: pan.P(u, v, 0.1), from: pan.P(u + (rand() - 0.5) * 2, v + (rand() - 0.5) * 1.2, 2.5), t: rand() * 0.35, spin: rand() * 6 };
    });
    const bk = asm('blanket', root, { title: "नक़्क़ाशीदार कंबल", sub: "वह उस पर लेटी है; उसका नमूना कूबा कपड़े की याद दिलाता है" });
    for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2 === 0) tile(bk, pan, [0.06 + i * 0.11, 0.03 + j * 0.05, 0.17 + i * 0.11, 0.08 + j * 0.05], { pal: 'blue', name: "नक़्क़ाशीदार कंबल (कूबा कपड़े जैसा)", lift: 0.02 });
    labels.push(mark('collage', () => pan.P(0.85, 0.9, 0.3)), mark('blanket', () => pan.P(0.5, -0.04, 0.3), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'mantra');
      for (const b of bits) { const g = smooth(b.t, b.t + 0.3, u) * (1 - smooth(0.9, 1, u)) + (u > 0.9 ? 0 : 0); const f = 1 - g; b.m.position.copy(b.at).lerp(b.from, f); b.m.rotation.set(0, 0, b.spin * f); b.m.visible = u < 0.995; }
    });
  }

  // ---------- 10.4 The Gates: saffron fabric gates along a winding path in the park, a walker passing under them ----------
  {
    const X = ST.gates;
    ground(root, { at: [X, 0, 0], w: 16, d: 9, name: "सेंट्रल पार्क" });
    const path = new THREE.CatmullRomCurve3([V(X - 7, 0, 2.5), V(X - 4, 0, -1.5), V(X - 0.5, 0, 1.5), V(X + 3, 0, -1.8), V(X + 7, 0, 1.2)]);
    part(root, new THREE.TubeGeometry(path, 120, 0.45, 4).scale(1, 0.05, 1).translate(0, 0.02, 0), { pal: 'base', tone: 'lo', name: "मार्ग" });
    // the bare trees of the park in February, set back from the path
    const tr = asm('trees', root, { title: "सर्दियों में पार्क", sub: "नंगे पेड़: केसरिया रंग को उनके सामने दमकना था" });
    const along = Array.from({ length: 60 }, (_, i) => path.getPointAt(i / 59));
    for (let n = 0; n < 18;) {
      const x = X - 7.5 + 15 * rand(), z = -4 + 8 * rand();
      if (along.some(p => Math.hypot(p.x - x, p.z - z) < 1.3)) continue; n++;
      const h = 1.6 + 1.2 * rand();
      part(tr, cyl(0.08, h, 8, 0.05), { pal: 'dark', tone: 'lo', name: "नंगा पेड़", pos: [x, h / 2, z] });
      for (let b = 0; b < 3; b++) { const a = TAU * (b / 3 + rand() * 0.2); part(tr, tube([[x, h * 0.6, z], [x + 0.35 * Math.cos(a), h * 0.85, z + 0.35 * Math.sin(a)], [x + 0.6 * Math.cos(a), h * 1.15, z + 0.6 * Math.sin(a)]], 0.025, 8), { pal: 'dark', tone: 'lo', name: "नंगी शाखा" }); }
    }
    const gg = asm('gates', root, { title: "द्वार", sub: "इस्पात और विनाइल के ढाँचे, जिनके ऊपर से केसरिया कपड़ा लटकता है" });
    const fg = asm('fabric', root, { title: "कपड़े के पटल", sub: "केसरिया रंग का नायलॉन, हवा में हिलता हुआ" });
    const N = 18, panels = [];
    for (let i = 0; i < N; i++) {
      const t = (i + 0.5) / N, p = path.getPointAt(t), tg = path.getTangentAt(t), g = new THREE.Group(); g.position.copy(p); g.rotation.y = Math.atan2(tg.x, tg.z); root.add(g);
      const fr = new THREE.Group(); g.add(fr); gg.attach(fr); fr.position.copy(p); fr.rotation.y = g.rotation.y;
      for (const sx of [-1, 1]) part(fr, box(0.09, 1.8, 0.09, 0.01), { pal: 'paper', tone: 'mid', name: "द्वार का खंभा (विनाइल, इस्पात के आधार पर)", pos: [sx * 0.6, 0.9, 0] });
      part(fr, box(1.29, 0.09, 0.09, 0.01), { pal: 'paper', tone: 'mid', name: "द्वार की ऊपरी पट्टी", pos: [0, 1.8, 0] });
      const piv = new THREE.Group(); piv.position.set(p.x, 1.75, p.z); piv.rotation.y = g.rotation.y; fg.add(piv);
      const cloth = part(piv, box(1.1, 1.0, 0.02, 0.005).translate(0, -0.5, 0), { pal: 'red', tone: 'mid', name: "केसरिया नायलॉन का पटल" }); cloth.userData.home = null;
      panels.push({ piv, ph: i * 0.7 }); root.remove(g);
    }
    const wkg = asm('walker', root, { title: "एक पैदल यात्री", sub: "द्वारों के नीचे से गुज़रता हुआ" });
    const w = mannequin(wkg, { at: [0, 0, 0], s: 1.5, pal: 'blue', name: "व्यक्ति" });
    ups.push(s => {
      const u = M.U(s, 'gates');
      for (const p of panels) p.piv.rotation.x = 0.25 * Math.sin(TAU * 3 * u + p.ph) + 0.1;
      const t = 0.02 + 0.96 * (u < 0.5 ? smooth(0, 0.5, u) : 1 - smooth(0.5, 1, u)), tg = path.getTangentAt(t);
      path.getPointAt(t, w.group.position); w.group.rotation.y = Math.atan2(tg.x, tg.z) + (u < 0.5 ? 0 : Math.PI);
      stride(w, 12 * u);
    });
    labels.push(mark("केसरिया कपड़ा", () => path.getPointAt(0.3).add(V(0, 2.4, 0))), mark('path', () => path.getPointAt(0.95).add(V(0, 0.3, 1)), 'axis'));
  }

  // ---------- 10.4 The Crossing: one screen, two sides: a man walks toward us and is drowned by water, then burned away ----------
  {
    const X = ST.crossing, W = 3.2, H = 4.2;
    ground(root, { at: [X, 0, 0], w: 9, d: 7, name: "अँधेरी दीर्घा का फ़र्श" });
    const g0 = new THREE.Group(); g0.position.set(X, 0, 0); root.add(g0);
    const sg = asm('screen', g0, { title: "परदा", sub: "एक अँधेरे कमरे में एक बड़ा परदा, हर तरफ़ एक वीडियो प्रक्षेपित" });
    part(sg, box(W, H, 0.08, 0.01), { pal: 'board', tone: 'mid', name: "प्रक्षेपण परदा (दोतरफ़ा)", pos: [0, H / 2 + 0.2, 0] });
    const men = [1, -1].map(side => {
      const holder = new THREE.Group(); holder.position.set(0, 0.2, side * 0.15); holder.rotation.y = side > 0 ? 0 : Math.PI; g0.add(holder);
      const m = mannequin(holder, { at: [0, 0, 0], s: 2, pal: 'ink', name: "वह आदमी, हमारी ओर चलता हुआ" }); m.group.scale.z = 0.08; return { holder, m, side };
    });
    const wg = asm('water', g0, { title: "जल", sub: "ऊपर से एक बूँद-बूँद धारा तेज़ प्रवाह बन जाती है" });
    const water = swarm(wg, box(0.03, 0.5, 0.02, 0.005), 160, { pal: 'blue', tone: 'mid', name: "गिरता पानी" });
    const fgp = asm('fire', g0, { title: "आग", sub: "उसके पैरों के पास एक टिमटिमाहट लपटों में बदल जाती है" });
    const fire = swarm(fgp, new THREE.ConeGeometry(0.12, 0.6, 8), 90, { pal: 'red', tone: 'mid', name: "लपटें" });
    const drops = Array.from({ length: 160 }, (_, i) => ({ x: (rand() - 0.5) * W * 0.6, k: 1 + (i % 3), ph: rand(), t: rand() }));
    const flames = Array.from({ length: 90 }, () => ({ x: (rand() - 0.5) * W * 0.8, t: rand(), ph: rand() * TAU, h: 0.5 + rand() }));
    ups.push(s => {
      const u = M.U(s, 'crossing');
      g0.rotation.y = Math.PI * (smooth(0.46, 0.54, u) + smooth(0.94, 1, u));
      // each half: he walks from far (small) to near (full size) and stops; the element grows; then he is gone
      for (const o of men) {
        const a = o.side > 0 ? 0 : 0.5, h = Math.min(Math.max((u - a) / 0.46, 0), 1), near = smooth(0.0, 0.45, h), gone = smooth(0.8, 0.92, h);
        const sc = (0.35 + 0.65 * near) * (1 - gone); o.holder.visible = sc > 0.01; o.holder.scale.set(Math.max(sc, 1e-3), Math.max(sc, 1e-3), 1);
        stride(o.m, near < 1 ? 3 * h : 0, 0.3 * (1 - smooth(0.4, 0.45, h)));
      }
      const hw = Math.min(Math.max(u / 0.46, 0), 1), hf = Math.min(Math.max((u - 0.5) / 0.46, 0), 1);
      const iw = smooth(0.45, 0.6, hw) * (1 - smooth(0.88, 0.96, hw)), iF = smooth(0.45, 0.6, hf) * (1 - smooth(0.88, 0.96, hf));
      water.begin(); for (const d of drops) if (d.t < iw) water.put(d.x, H - 0.1 - M.frac(d.ph + d.k * 6 * u) * (H - 0.4), 0.2, 1); water.end();
      fire.begin(); for (const f of flames) if (f.t < iF) fire.put(f.x, 0.4 + 0.3 * f.h * iF, -0.2, 1, Q0, (0.6 + 0.4 * Math.sin(TAU * 8 * u + f.ph)) * f.h * (0.5 + 2 * iF)); fire.end();
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
