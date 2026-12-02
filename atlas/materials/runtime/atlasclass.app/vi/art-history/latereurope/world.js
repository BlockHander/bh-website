// The figure for Later Europe and Americas, 1750–1980 CE: one scene per work along +x, the camera flying between them.
// Colour code. The cover: a timeline, each work a red pin rising in its year, one row per topic. A painting, print or
// photograph is a board on which its real composition is cut out as flat silhouettes (figures, hills, architecture, in
// paper, base, dark and ink tones) and its organising lines drawn, block by block, once per loop: red
// the thing the page is about (the swords of the Horatii, Olympia's gaze, the stenciled letters, the stain), blue the
// thing set against it (the women, the maid, the storm, the ship), paper and base the rest of the picture. Buildings are
// paper models raised in stages: red the structure or feature the page is about (the dome, the steel frame, the pilotis,
// the cantilevers, the bronze mullions, the arched screen), blue the older form or second system (the portico, the
// symmetrical plan, the ribbon window, the cast-iron ornament). Sculpture and objects stand on turntables: red what the
// page is about (the fasces, the fur, the signature, the lipstick), blue what it is set against (the plow, the plinth).
// Spiral Jetty: red the coil, blue the lake that drowns and uncovers it. Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V, TONE } from '../engine/parts.js';
import { rod, setRod, dot } from '../kit.js';
import { ground, column, gable, arch, panel, guide, mannequin, pose, grow } from '../art.js';
import { work } from '../works.js';
import * as M from './model.js';

const TAU = 2 * Math.PI;
const { smooth, stage } = M;
const lab = (html, at, cls = 'mark') => ({ cls, html, at });
const T1 = V();
const lerp2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;

// each work's scene, in page order, 30 apart; the cover's timeline at 0
export const ST = { cover: 0 };
M.ORDER.forEach((n, i) => { ST[M.SCENE[n]] = 70 + 30 * i; });

// a flat work's board, w × h, in proportion to the picture (rounded); the camera frames it
const SIZE = {
  sorjuana: [3.3, 4.6], swing: [3.3, 4.2], horatii: [5.2, 4.0], vigee: [3.5, 4.3], odalisque: [5.6, 3.15], liberty: [5.2, 4.15], stonebreakers: [5.6, 3.6],
  lazare: [5.2, 3.8], velasco: [5.6, 3.8], starry: [5.2, 4.15], coiffure: [3.2, 4.4], scream: [3.55, 4.4], gauguin: [6.8, 6.8 * M.GAUGUIN.h / M.GAUGUIN.w], victoire: [5.2, 4.1],
  demoiselles: [4.3, 4.3 * M.DEMOISELLES.h / M.DEMOISELLES.w], klimt: [4.3, 4.3], portuguese: [3.2, 4.6], kandinsky: [5.6, 3.85], kirchner: [3.9, 4.4], mondrian: [4.2, 4.2], jungle: [4.3, 4.47],
  goya: [5, 4.2], oxbow: [5.8, 3.9], slaveship: [5.4, 4.0], olympia: [5.8, 4.0], kollwitz: [5.4, 3.8], stepanova: [3.3, 4.4], alameda: [7.4, 7.4 * M.ALAMEDA.h / M.ALAMEDA.w], woman: [3.5, 4.6],
  steerage: [3.6, 4.5], bay: [4.4, 4.4], fridas: [4.4, 4.4],
};
const flatCam = k => { const [w, h] = SIZE[k]; return { target: [ST[k], h / 2, 0], az: 0, el: 4, dist: 2.75 * Math.max(w, 1.3 * h) + 2 }; };
// the camera for each scene
export const CAM = {
  ...Object.fromEntries(Object.keys(SIZE).map(k => [k, flatCam(k)])),
  cover: { target: [-0.4, 0, -0.6], az: 0, el: 64, dist: 76 },
  bay: { target: [ST.bay, 0, 0], az: 0, el: 62, dist: 19 },
  orrery: { target: [ST.orrery, 1.2, 0], az: 12, el: 30, dist: 22 },
  monticello: { target: [ST.monticello, 1.2, 0.6], az: 22, el: 16, dist: 20 },
  washington: { target: [ST.washington, 1.4, 0], az: 16, el: 8, dist: 12 },
  westminster: { target: [ST.westminster + 0.4, 1.7, 0], az: 14, el: 14, dist: 33 },
  goldfish: { target: [ST.goldfish, 1.2, 0], az: 10, el: 22, dist: 16 },
  newcastle: { target: [ST.newcastle, 1.6, 0], az: 26, el: 12, dist: 22 },
  burghers: { target: [ST.burghers, 1.5, 0.4], az: 20, el: 14, dist: 17 },
  savoye: { target: [ST.savoye, 1.4, 0], az: 30, el: 22, dist: 23 },
  fur: { target: [ST.fur, 0.6, 0], az: 10, el: 26, dist: 11 },
  migration: { target: [ST.migration + 1.1, 2.0, 0], az: 0, el: 4, dist: 36 },
  fountain: { target: [ST.fountain, 1.1, 0], az: 24, el: 14, dist: 12 },
  lipstick: { target: [ST.lipstick, 2.2, 0], az: 24, el: 12, dist: 20 },
  daguerre: { target: [ST.daguerre - 1.0, 1.0, 0], az: 10, el: 24, dist: 27 },
  nadar: { target: [ST.nadar, 2.6, 0], az: 16, el: 18, dist: 26 },
  muybridge: { target: [ST.muybridge, 1.4, 0.4], az: 6, el: 24, dist: 44 },
  carson: { target: [ST.carson, 2.8, 0], az: 28, el: 12, dist: 26 },
  brancusi: { target: [ST.brancusi, 1.0, 0], az: 20, el: 10, dist: 11 },
  fallingwater: { target: [ST.fallingwater, 1.2, 0], az: 30, el: 18, dist: 23 },
  seagram: { target: [ST.seagram, 3.4, -1], az: 26, el: 14, dist: 30 },
  marilyn: { target: [ST.marilyn, 2.0, 0], az: 0, el: 4, dist: 22 },
  narcissus: { target: [ST.narcissus, 0.6, 0], az: 14, el: 34, dist: 22 },
  jetty: { target: [ST.jetty - 1, 0, 0], az: 0, el: 58, dist: 26 },
};

// a block on a board (fractions u0..u1 × v0..v1), raised a little; rz tilts it in the picture plane
function blk(g, pan, [u0, v0, u1, v1], { pal = 'base', tone = 'mid', name = "Diện tích", d = 0.05, lift = 0.03, rz = 0 } = {}) {
  const n = V(0, 0, 0.5).applyQuaternion(pan.group.quaternion);
  const m = part(g, box(Math.max(Math.abs(u1 - u0) * pan.w, 0.03), Math.max(Math.abs(v1 - v0) * pan.h, 0.03), d, 0.01), { pal, tone, name, ex: [n.x, n.y, n.z] });
  m.position.copy(pan.P((u0 + u1) / 2, (v0 + v1) / 2, lift + d / 2)); m.quaternion.copy(pan.group.quaternion); if (rz) m.rotateZ(rz);
  m.userData.home = m.position.clone(); return m;
}
// a flat silhouette on a board: a polygon of (u, v) points cut from card and laid on it (a figure, a hill, a sail)
function shp(g, pan, pts, { pal = 'base', tone = 'mid', name = "Diện tích", d = 0.04, lift = 0.03 } = {}) {
  const cu = pts.reduce((a, p) => a + p[0], 0) / pts.length, cv = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  const geo = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([u, v]) => new THREE.Vector2((u - cu) * pan.w, (v - cv) * pan.h))), { depth: d, bevelEnabled: false, curveSegments: 4 }).translate(0, 0, -d / 2);
  const n = V(0, 0, 0.5).applyQuaternion(pan.group.quaternion);
  const m = part(g, geo, { pal, tone, name, ex: [n.x, n.y, n.z] });
  m.position.copy(pan.P(cu, cv, lift + d / 2)); m.quaternion.copy(pan.group.quaternion);
  m.userData.home = m.position.clone(); return m;
}
// a polyline on a board, drawn from its first point to its last as t goes 0 → 1
function path(g, pan, pts, o = {}) {
  const segs = pts.slice(1).map((p, i) => guide(g, pan, pts[i], p, { lift: 0.32, ...o }));
  const draw = t => { const k = t * segs.length; segs.forEach((s, i) => { const f = Math.min(Math.max(k - i, 0), 1); if (f > 0.01) s.set(pts[i], lerp2(pts[i], pts[i + 1], f)); s.visible = f > 0.01; }); };
  return { segs, pts, draw };
}
// a dot on a board, standing clear of its blocks
function pt(g, pan, [u, v], { pal, name, r }) { const d = dot(g, { r, pal, name }); d.userData.home = null; d.position.copy(pan.P(u, v, 0.3)); return d; }
// geometry on a w × h board, in board fractions: a circle (or arc) of world radius r, a spiral, an even grid of cells
const shapes = (w, h) => ({
  circ: (cu, cv, r, n = 24, a0 = 0, a1 = TAU) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cu + r * Math.cos(a) / w, cv + r * Math.sin(a) / h]; }),
  spiral: (cu, cv, r0, r1, turns, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, a = TAU * turns * t, r = r0 + (r1 - r0) * t; return [cu + r * Math.cos(a) / w, cv + r * Math.sin(a) / h]; }),
  // a closed ellipse (world radii rx, ry, turned rot) for a silhouette: a head, a halo, a bowl
  ov: (cu, cv, rx, ry = rx, rot = 0, n = 20) => Array.from({ length: n }, (_, i) => { const a = TAU * i / n, x = rx * Math.cos(a), y = ry * Math.sin(a); return [cu + (x * Math.cos(rot) - y * Math.sin(rot)) / w, cv + (x * Math.sin(rot) + y * Math.cos(rot)) / h]; }),
});

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [], FL = {};
  const U = (s, k) => M.U(s, k);

  // a flat work: its board, and its composition (items) drawn in stages over the scene's run. An item is
  // { k: 'b' block [u0, v0, u1, v1] | 'p' point [u, v] | 'l' line or path [[u, v], …], g: 'r' red (the page's
  // assembly) | 'b' blue (the second one) | 'o' the rest, t: [a, b] when in the run it draws itself, name }.
  function flat(key, cfg) {
    const { n, red, blue, items, marks = [], up, lay = false } = cfg, [w, h] = SIZE[key], X = ST[key];
    const pan = panel(root, { at: lay ? [X, 0.1, h / 2] : [X, 0, 0], w, h, frame: 0.06, flat: lay, name: `${work(n).title}: bức tranh` });
    const G = { r: asm(key, root, red), b: blue ? asm(`${key}2`, root, blue) : null, o: root };
    const list = typeof items === 'function' ? items(shapes(w, h)) : items;
    // red over blue over the rest, and each block a hair above the one before, so overlaps never fight for depth
    const els = list.map((it, i) => {
      const gk = it.g || 'r', g = G[gk], pal = it.pal || { r: 'red', b: 'blue', o: 'base' }[gk], name = it.name || "Phần";
      const lift = 0.03 + (it.lv ?? { o: 0, b: 0.06, r: 0.12 }[gk]) + 0.004 * i;
      const e = it.k === 'b' ? { m: blk(g, pan, it.d, { pal, name, rz: it.rz, d: it.depth || 0.04, lift }) } : it.k === 's' ? { m: shp(g, pan, it.d, { pal, name, d: it.depth || 0.04, lift }) } : it.k === 'p' ? { m: pt(g, pan, it.d, { pal, name, r: it.r || 0.09 }) } : path(g, pan, it.d, { pal, name, r: it.r || 0.028, ...(it.lift != null ? { lift: it.lift } : {}) });
      return Object.assign(e, { it, t: it.t || [0.05, 0.3] });
    });
    labels.push(...marks.map(([html, [u, v], cls = 'mark']) => lab(html, () => pan.P(u, v, 0.45), cls)));
    ups.push(s => {
      const u = U(s, key);
      for (const e of els) { const t = stage(u, ...e.t); if (e.draw) e.draw(t); else grow(e.m, t); }
      if (up) up(u, els, pan, s);
    });
    return (FL[key] = { pan, els, G });
  }
  const B = (d, g, name, t, x = {}) => ({ k: 'b', d, g, name, t, ...x });
  const P = (d, g, name, t, x = {}) => ({ k: 'p', d, g, name, t, ...x });
  const L = (d, g, name, t, x = {}) => ({ k: 'l', d, g, name, t, ...x });
  const Y = (d, g, name, t, x = {}) => ({ k: 's', d, g, name, t, ...x });
  const W = n => work(n).title;
  // a scene's turntable: a low drum, and the group that turns
  function turntable(X, { r = 1.6, name = "Bệ đỡ" } = {}) {
    part(root, cyl(r, 0.2, 48), { pal: 'base', tone: 'lo', name, pos: [X, 0.1, 0] });
    const g = new THREE.Group(); g.position.set(X, 0.2, 0); root.add(g); return g;
  }
  const opaq = (m, a) => { m.material.uniforms.uOpacity.value = a; m.material.transparent = a < 0.999; };
  const clear = (m, a) => { m.material = m.material.clone(); opaq(m, a); return m; };

  // ---------- the cover: 1750 → 1980, each work a pin rising in its year, one row per topic ----------
  {
    const x0 = -11, x1 = 11, xOf = y => x0 + (x1 - x0) * (y - M.TL.from) / (M.TL.to - M.TL.from), zOf = i => -3.3 + 2.2 * i;
    // laid out with the years running along x and the topics along z, then turned so the years run up the page
    const C = (x, y, z) => V(z, y, -x);
    part(root, box(11.5, 0.1, x1 - x0 + 6, 0.03), { pal: 'board', tone: 'faint', name: "Dòng thời gian, 1750–1980", pos: [0.3, -0.05, 0] });
    const axis = rod(root, { r: 0.04, pal: 'ink', name: "Các năm, 1750–1980" }); setRod(axis, C(x0, 0.05, 5.2), C(x1, 0.05, 5.2));
    const pins = [];
    M.TOPICS.forEach((T, i) => {
      const g = asm(`t${i + 1}`, root, { title: `${T.t} ${T.name}`, sub: `${T.works.length} tác phẩm` });
      let last = -99, dz = 0;
      [...T.works].sort((a, b) => work(a).y[0] - work(b).y[0]).forEach(n => {
        const x = xOf(work(n).y[0]); dz = x - last < 0.5 ? (dz + 0.55) % 1.65 : 0; last = x;
        const m = part(g, cyl(0.2, 1.1, 16), { pal: 'red', tone: 'hi', name: `${n}. ${work(n).title}, ${work(n).date}`, pos: C(x, 0.55, zOf(i) + dz).toArray() });
        m.userData.home = null; pins.push({ m, y: work(n).y[0] });
      });
      labels.push(lab(T.t, () => C(x0 - 1.6, 0.3, zOf(i)), 'axis'));
    });
    let year = M.TL.from;
    for (let y = 1750; y <= 1950; y += 50) { const t = rod(root, { r: 0.03, pal: 'ink', name: "Vạch chia" }); setRod(t, C(xOf(y), 0.05, 5.0), C(xOf(y), 0.05, 5.5)); labels.push(lab(`${y}`, () => C(xOf(y), 0.1, 6.4), 'tick')); }
    M.ISMS.forEach(([nm, y], i) => labels.push(lab(nm, () => year >= y ? C(xOf(y), 0.2, -6.4) : null, 'axis')));
    labels.push({ ...lab('', () => C(x1 + 1.6, 0.2, 4.0), 'board'), text: () => `${Math.round(year)}` });
    ups.push(s => { year = M.tlYear(U(s, 'cover')); for (const p of pins) grow(p.m, smooth(p.y - 4, p.y + 4, year)); });
  }

  // ---------- 4.1 ----------
  // Sor Juana: seated in an armchair before her library, in the white habit, black veil and scapular of a Hieronymite
  // nun, the badge on her chest, one hand on an open book on the desk beside her; a curtain swag at the top, a cartouche
  flat('sorjuana', { n: 99, red: { title: "Sor Juana như một học giả", sub: "huy hiệu nữ tu, cuốn sách mở, cây bút" }, blue: { title: "Thư viện của bà", sub: "thần học, khoa học, triết học" },
    items: ({ ov }) => {
      seed = 31; const books = [];
      for (const v0 of [0.58, 0.72, 0.86]) for (let u = 0.04; u < 0.94;) { const bw = 0.025 + 0.025 * rand(), bh = 0.08 + 0.04 * rand(); books.push(B([u, v0, u + bw, v0 + bh], 'b', "Sách trên các kệ", [0.12 + 0.3 * (v0 - 0.58), 0.3 + 0.3 * (v0 - 0.58)], { depth: 0.03, lv: 0 })); u += bw + 0.006; }
      return [B([0.02, 0.54, 0.98, 0.98], 'o', "Kệ sách thư viện", [0, 0.08]), ...[0.57, 0.71, 0.85].map(v => B([0.02, v - 0.012, 0.98, v + 0.004], 'o', "Kệ", [0, 0.08], { pal: 'paper' })),
        ...books, Y([[0, 1], [0.34, 1], [0.28, 0.9], [0.12, 0.84], [0.04, 0.72], [0, 0.6]], 'o', "Một nếp rèm vắt", [0.02, 0.1], { pal: 'dark' }),
        B([0.14, 0.18, 0.5, 0.74], 'o', "Chiếc ghế bành của bà", [0.02, 0.12], { pal: 'dark' }),
        Y([[0.33, 0.66], [0.26, 0.6], [0.21, 0.3], [0.16, 0.03], [0.62, 0.03], [0.56, 0.3], [0.52, 0.6], [0.45, 0.66]], 'o', "Sor Juana, ngồi, trong áo dòng trắng của một nữ tu dòng Hieronymô", [0.04, 0.14], { pal: 'paper' }),
        Y([[0.36, 0.6], [0.43, 0.6], [0.45, 0.05], [0.34, 0.05]], 'o', "Áo choàng vai đen", [0.06, 0.16], { pal: 'ink' }),
        Y([[0.31, 0.79], [0.28, 0.66], [0.25, 0.56], [0.53, 0.56], [0.5, 0.66], [0.47, 0.79], [0.39, 0.83]], 'o', "Khăn voan đen", [0.06, 0.16], { pal: 'ink' }),
        Y(ov(0.39, 0.72, 0.2, 0.26), 'o', "Khuôn mặt bà, được khung bởi chiếc khăn trùm cổ màu trắng", [0.08, 0.18], { pal: 'paper' }),
        B([0.56, 0.03, 0.98, 0.4], 'o', "Bàn viết", [0.06, 0.14], { pal: 'base' }), B([0.03, 0.03, 0.15, 0.3], 'o', "Khung chạm ghi lại cuộc đời bà", [0.06, 0.16], { pal: 'paper' }),
        Y(ov(0.39, 0.52, 0.24), 'r', "Escudo de monja: huy hiệu nữ tu, vẽ cảnh Truyền Tin", [0.45, 0.55]),
        Y([[0.55, 0.4], [0.66, 0.43], [0.77, 0.4], [0.77, 0.44], [0.66, 0.47], [0.55, 0.44]], 'r', "Một cuốn sách mở", [0.5, 0.6]),
        L([[0.52, 0.48], [0.6, 0.44]], 'r', "Bàn tay bà đặt trên cuốn sách mở", [0.55, 0.65], { r: 0.06 }), P([0.88, 0.43], 'r', "Lọ mực", [0.62, 0.7], { r: 0.1 }), L([[0.88, 0.43], [0.93, 0.56]], 'r', "Bút lông ngỗng", [0.64, 0.72])];
    },
    marks: [['books', [0.5, 1.02]], ["huy hiệu nữ tu", [0.22, 0.48]], ["cuốn sách mở", [0.66, 0.5], 'axis'], ['quill', [0.92, 0.6], 'axis']] });
  // the orrery (after Wright of Derby): a brass planetary machine on a round table, its great armillary rings crossing
  // over it, the lamp for the Sun at its centre hidden from us by a boy in silhouette; the listeners round it, lit from
  // the middle: two children leaning on the rail, a girl, a young couple, a man taking notes, the lecturer standing behind
  {
    const X = ST.orrery, C = V(X, 1.25, 0);
    part(root, box(9, 0.1, 8, 0.03), { pal: 'dark', tone: 'lo', name: "Căn phòng tối", pos: [X, -0.05, 0] });
    const g = asm('orrery', root, { title: "Orrery", sub: "một ngọn đèn thay Mặt Trời, các hành tinh trên những cánh tay bằng đồng thau" });
    part(g, cyl(1.5, 0.12, 40), { pal: 'base', tone: 'mid', name: "Mặt bàn tròn của mô hình hệ Mặt Trời (orrery), vành khắc các cung hoàng đạo", pos: [X, 0.85, 0] });
    part(g, cyl(1.2, 0.8, 32, 1.35), { pal: 'base', tone: 'lo', name: "Chân bàn", pos: [X, 0.4, 0] });
    part(g, cyl(0.06, 0.35, 8), { pal: 'base', tone: 'mid', name: "Trụ giữa", pos: [X, 1.05, 0] });
    const lamp = part(g, new THREE.SphereGeometry(0.17, 20, 14), { pal: 'red', tone: 'lit', name: "Ngọn đèn: Mặt Trời", pos: C.toArray() });
    // the armillary: three great brass rings crossed over the machine
    for (const [rx, rz] of [[Math.PI / 2, 0], [Math.PI / 2, 0.5], [0.4, 0]]) { const r = part(g, new THREE.TorusGeometry(1.35, 0.025, 6, 64), { pal: 'base', tone: 'mid', name: "Vòng thiên cầu (đồng thau)", pos: C.toArray() }); r.rotation.set(rx, 0, rz); }
    for (const r of [0.45, 0.75, 1.05]) part(g, new THREE.TorusGeometry(r, 0.012, 5, 48).rotateX(Math.PI / 2), { pal: 'base', tone: 'lo', name: "Quỹ đạo của một hành tinh", pos: [X, 0.93, 0] });
    const pl = [[0.45, 4, 0.06, 0], [0.75, 2, 0.09, 0], [1.05, 1, 0.12, 1]].map(([r, k, s, ring]) => { const m = part(g, new THREE.SphereGeometry(s, 14, 10), { pal: 'red', tone: 'hi', name: ring ? "Sao Thổ, cùng vành đai của nó" : "Một hành tinh trên cánh tay đồng thau của nó" }); m.userData.home = null; const arm = rod(g, { r: 0.012, pal: 'base', name: "Cánh tay đồng thau" }); let rg = null; if (ring) { rg = part(g, new THREE.TorusGeometry(0.2, 0.02, 4, 24).rotateX(1.2), { pal: 'red', tone: 'hi', name: "Vành đai của sao Thổ" }); rg.userData.home = null; } return { r, k, m, arm, rg }; });
    // the boy in the foreground, his back to us, hiding the lamp
    part(root, box(0.5, 0.9, 0.3, 0.12), { pal: 'dark', tone: 'mid', name: "Một cậu bé hiện trong bóng, che ngọn đèn", pos: [X + 0.1, 0.95, 1.75] });
    part(root, new THREE.SphereGeometry(0.19, 16, 12), { pal: 'dark', tone: 'mid', name: "Một cậu bé hiện trong bóng, che ngọn đèn", pos: [X + 0.1, 1.6, 1.75] });
    const a = asm('orrery2', root, { title: "Thính giả", sub: "những gương mặt được ngọn đèn chiếu sáng, mỗi người phản ứng khác nhau" });
    // [angle round the table, distance, height of the head, name]: from the front left, round the back, to the front right
    const WHO = [[2.35, 2.2, 1.9, "Một người đàn ông đang ghi chép"], [2.0, 2.1, 2.25, "Một chàng trai, trong cặp đôi"], [1.8, 2.15, 2.15, "Một cô gái trẻ, trong cặp đôi"], [1.2, 2.2, 2.75, "Nhà triết học, đang thuyết giảng"], [0.5, 2.0, 1.75, "Một bé gái, đang quan sát"], [0.75, 1.75, 1.35, "Một đứa trẻ tựa vào lan can"], [0.25, 1.75, 1.3, "Một đứa trẻ tựa vào lan can"]];
    for (const [t, d, hy, nm] of WHO) { const x = X + d * Math.cos(t), z = -d * Math.sin(t) * 0.8 + (t < 1 ? 1.2 : 0);
      part(a, box(0.55, hy - 0.45, 0.32, 0.12), { pal: 'blue', tone: 'mid', name: nm, pos: [x, (hy - 0.45) / 2, z], ex: [0, 0.4, 0] });
      part(a, new THREE.SphereGeometry(0.2, 18, 12), { pal: 'blue', tone: 'mid', name: `${nm}: khuôn mặt, được chiếu sáng từ giữa`, pos: [x, hy - 0.2, z], ex: [0, 0.4, 0] }); }
    labels.push(lab("ngọn đèn: Mặt Trời", () => lamp.getWorldPosition(T1).add(V(0, 0.45, 0))), lab("nhà triết học", () => V(X + 2.2 * Math.cos(1.2), 3.2, -2.2 * Math.sin(1.2) * 0.8), 'axis'), lab("những gương mặt trong ánh đèn", () => V(X - 2.6, 2.6, -1.3), 'axis'), lab("các vòng thiên cầu", () => V(X + 1.6, 2.7, 0), 'axis'));
    ups.push(s => { const u = U(s, 'orrery'); for (const p of pl) { const an = TAU * p.k * u; p.m.position.set(X + p.r * Math.cos(an), 1.02, -p.r * Math.sin(an)); setRod(p.arm, V(X, 1.02, 0), p.m.position); if (p.rg) p.rg.position.copy(p.m.position); } });
  }
  // The Swing: a bower of dark foliage opening on a pale sky; the woman in pink rides the swing out of the shadow, her
  // slipper flying toward a statue of Cupid at the left; her lover sprawls in the roses below, an older man works the
  // ropes from the shadows at the right; stone putti on a pedestal between them
  flat('swing', { n: 101, red: { title: "Người phụ nữ trên xích đu", sub: "chiếc giày của nàng văng ra" }, blue: { title: "Chàng trai trong bụi cây", sub: "nhìn lên" },
    items: ({ ov }) => [
      Y([[0, 0], [0, 1], [1, 1], [1, 0], [0.86, 0], [0.9, 0.4], [0.84, 0.72], [0.66, 0.88], [0.46, 0.86], [0.3, 0.74], [0.22, 0.5], [0.3, 0.3], [0.4, 0]], 'o', "Tán lá sẫm: một lùm cây", [0, 0.08], { pal: 'dark', depth: 0.02 }),
      Y([[0.4, 0], [0.32, 0.28], [0.36, 0.42], [0.52, 0.38], [0.7, 0.3], [0.86, 0.3], [0.86, 0]], 'o', "Bụi thấp và hoa hồng được chiếu sáng", [0.02, 0.1], { pal: 'base' }),
      B([0.07, 0.36, 0.17, 0.48], 'o', "Bệ của thần tình yêu", [0.04, 0.12], { pal: 'paper' }), Y([...ov(0.12, 0.6, 0.13, 0.16).slice(0, 11), [0.07, 0.48], [0.17, 0.48]], 'o', "Tượng thần Cupid, ngón tay đặt lên môi", [0.05, 0.15], { pal: 'paper' }),
      B([0.55, 0.16, 0.7, 0.24], 'o', "Bệ có các putti bằng đá", [0.06, 0.14], { pal: 'paper' }), Y(ov(0.6, 0.28, 0.13), 'o', "Các putti bằng đá", [0.06, 0.14], { pal: 'paper' }), Y(ov(0.66, 0.28, 0.12), 'o', "Các putti bằng đá", [0.06, 0.14], { pal: 'paper' }),
      Y([[0.74, 0.06], [0.76, 0.3], [0.82, 0.34], [0.86, 0.26], [0.86, 0.06]], 'o', "Một người đàn ông lớn tuổi trong bóng tối, kéo dây", [0.08, 0.2], { pal: 'ink' }),
      Y([[0.04, 0.1], [0.08, 0.2], [0.18, 0.26], [0.3, 0.24], [0.32, 0.18], [0.2, 0.12]], 'b', "Người yêu của nàng, nằm tựa trong những bông hồng", [0.08, 0.2]),
      Y(ov(0.27, 0.27, 0.14), 'b', "Gương mặt người yêu của nàng, ngước lên", [0.1, 0.22]), L([[0.25, 0.27], [0.3, 0.42]], 'b', "Cánh tay và chiếc mũ của chàng, giơ về phía nàng", [0.15, 0.25], { r: 0.05 })],
    marks: [['lover', [0.12, 0.32], 'axis'], ["Cupid", [0.12, 0.8], 'axis'], ['husband', [0.8, 0.4], 'axis']] });
  {
    // the woman rides the seat on its two ropes, one swing per loop; her slipper flies to the Cupid and comes back
    const F = FL.swing, pan = F.pan, pv = [0.74, 0.97];
    const rope = [0, 1].map(() => guide(root, pan, [0, 0], [0, 1], { pal: 'base', name: "Dây xích đu", lift: 0.14 }));
    const dress = shp(F.G.r, pan, [[-0.03, 0.02], [-0.02, 0.12], [0.03, 0.12], [0.06, 0.02], [0.12, -0.06], [0.04, -0.07], [-0.08, -0.03], [-0.12, -0.08]], { pal: 'red', name: "Người phụ nữ trên xích đu, trong lụa hồng", lift: 0.15 }); dress.userData.home = null;
    const head = part(F.G.r, new THREE.SphereGeometry(0.12, 16, 12), { pal: 'red', tone: 'hi', name: "Gương mặt nàng, dưới chiếc mũ rơm" }); head.userData.home = null;
    const slip = part(F.G.r, new THREE.SphereGeometry(0.07, 12, 8).scale(1.6, 0.8, 0.8), { pal: 'red', tone: 'hi', name: "Chiếc giày của nàng, văng về phía thần Cupid" }); slip.userData.home = null;
    labels.push(lab('slipper', () => slip.position.clone().add(V(0, 0.25, 0.2)), 'axis'));
    ups.push(s => { const u = U(s, 'swing'), th = 0.45 * Math.sin(TAU * u), q = [pv[0] - 0.5 * Math.sin(th), pv[1] - 0.5 * Math.cos(th)];
      rope[0].set(pv, q); rope[1].set([pv[0] + 0.03, pv[1]], [q[0] + 0.03, q[1]]); dress.position.copy(pan.P(q[0], q[1], 0.17)); dress.rotation.z = -th;
      head.position.copy(pan.P(q[0] + 0.02, q[1] + 0.15, 0.2)); const f = stage(u, 0.2, 0.55), foot = [q[0] - 0.1, q[1] - 0.06], c = [0.16, 0.76];
      const p = lerp2(foot, c, f); slip.position.copy(pan.P(p[0], p[1] + 0.12 * Math.sin(Math.PI * f), 0.22)); slip.rotation.z = 6 * f; });
  }
  // Monticello, its west front (the view on the nickel) toward us: one apparent story (the upper floor hidden behind
  // low windows and the balustrade), wings ending in octagonal bays, the portico of four Doric columns, and the dome on
  // its octagonal drum over the west parlour, with a round window in every face and a skylight on top
  {
    const X = ST.monticello, H = 1.5, cw = 2.4, cd = 3.0, wd = 2.2, oc = 1.95, oi = wd / 2;
    ground(root, { at: [X, 0, 0], w: 12, d: 9, name: "Đỉnh núi" });
    const house = new THREE.Group(); house.position.set(X, 0, 0); root.add(house);
    const hp = (geo, name, pos, pal = 'paper', tone = 'mid') => part(house, geo, { pal, tone, name, pos });
    hp(box(cw, H, cd, 0.02), "Khối nhà giữa (gạch, hai tầng được làm cho trông như một)", [0, H / 2, 0]);
    for (const sx of [-1, 1]) {
      hp(box(oc - cw / 2, H, wd, 0.02), "Cánh", [sx * (oc + cw / 2) / 2, H / 2, 0]);
      hp(cyl(oi / Math.cos(Math.PI / 8), H, 8).rotateY(Math.PI / 8), "Phần lồi hình bát giác ở đầu ngôi nhà", [sx * oc, H / 2, 0]);
      hp(cyl(oi / Math.cos(Math.PI / 8) + 0.06, 0.1, 8).rotateY(Math.PI / 8), "Gờ mái", [sx * oc, H + 0.05, 0]);
      hp(box(oc - cw / 2, 0.1, wd + 0.12, 0.01), "Gờ mái", [sx * (oc + cw / 2) / 2, H + 0.05, 0]);
      hp(box(oc - cw / 2 + 0.4, 0.2, 0.05, 0.01), "Lan can", [sx * (oc + cw / 2) / 2, H + 0.2, wd / 2 + 0.02], 'paper', 'lo');
      // a tall sash window below and a low square one above it, on each wing and on the bay's front faces
      for (const x of [sx * (cw / 2 + 0.38), sx * oc]) {
        hp(box(0.3, 0.72, 0.03, 0.01), "Cửa sổ trượt cao (tầng trệt)", [x, 0.5, oi + 0.02], 'dark', 'lo');
        hp(box(0.3, 0.2, 0.03, 0.01), "Cửa sổ thấp của tầng trên ẩn", [x, 1.2, oi + 0.02], 'dark', 'lo');
      }
      hp(box(0.22, 0.5, 0.22, 0.02), "Ống khói", [sx * 0.9, H + 0.6, -0.9], 'paper', 'lo');
    }
    hp(box(cw + 0.12, 0.1, cd + 0.12, 0.01), "Gờ mái", [0, H + 0.05, 0]);
    hp(new THREE.ConeGeometry(cw * 0.75, 0.55, 4, 1).rotateY(Math.PI / 4).scale(1, 1, cd / cw), "Mái bốn mái dốc thấp", [0, H + 0.38, 0], 'base', 'lo');
    for (const x of [-0.85, 0.85]) hp(box(0.3, 0.72, 0.03, 0.01), "Cửa sổ trượt cao (tầng trệt)", [x, 0.5, cd / 2 + 0.02], 'dark', 'lo');
    hp(box(0.42, 0.95, 0.03, 0.01), "Cửa kính vào sảnh", [0, 0.48, cd / 2 + 0.02], 'dark', 'lo');
    // the portico: steps, four Doric columns, the entablature and the pediment
    const pg = asm('monticello2', root, { title: "Hiên cột", sub: `${M.MONTICELLO.columns} cột và một đầu hồi: mặt trước kiểu đền thờ` });
    const pc = new THREE.Group(); pg.add(pc); pc.position.set(X, 0, cd / 2);
    part(pc, box(2.5, 0.12, 1.25, 0.01), { pal: 'blue', tone: 'lo', name: "Sàn và bậc thềm của hiên cột", pos: [0, 0.06, 0.6] });
    for (let i = 0; i < M.MONTICELLO.columns; i++) column(pc, { at: [-0.95 + 1.9 * i / (M.MONTICELLO.columns - 1), 0.12, 1.05], h: H - 0.12, r: 0.1, order: 'doric', pal: 'blue', name: "Cột Doric của hiên cột" });
    part(pc, box(2.45, 0.22, 1.2, 0.01), { pal: 'blue', tone: 'mid', name: "Đà ngang (entablature) (diềm Doric)", pos: [0, H + 0.11, 0.6] });
    gable(pc, { at: [0, H + 0.22, 0.6], w: 2.6, d: 1.25, h: 0.5, pal: 'blue', name: "Đầu hồi, có cửa sổ bán nguyệt" });
    part(pc, cyl(0.16, 0.03, 20, 0.16).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "Cửa sổ bán nguyệt trên đầu hồi", pos: [0, H + 0.3, 1.24] });
    // the dome: octagonal drum with round windows, a low dome, the skylight on top
    const dg = asm('monticello', root, { title: "Mái vòm", sub: "trên một tang trống bát giác, theo mẫu La Mã và Palladio" });
    const dc = new THREE.Group(); dg.add(dc); dc.position.set(X, H + 0.1, 0.35);
    part(dc, cyl(0.95, 0.42, 8).rotateY(Math.PI / 8), { pal: 'red', tone: 'mid', name: "Tang trống bát giác", pos: [0, 0.21, 0] });
    for (let i = 0; i < 8; i++) { const a = TAU * i / 8; part(dc, cyl(0.11, 0.03, 16).rotateX(Math.PI / 2).rotateY(a), { pal: 'dark', tone: 'lo', name: "Cửa sổ tròn (oculus) trên tang trống", pos: [0.89 * Math.sin(a), 0.21, 0.89 * Math.cos(a)] }); }
    part(dc, new THREE.SphereGeometry(0.92, 8, 6, Math.PI / 8, TAU, 0, Math.PI / 2).scale(1, 0.55, 1), { pal: 'red', tone: 'hi', name: "Mái vòm", pos: [0, 0.42, 0] });
    part(dc, cyl(0.2, 0.1, 16), { pal: 'red', tone: 'mid', name: "Cửa trời (oculus) ở đỉnh", pos: [0, 0.94, 0] });
    labels.push(lab('dome', () => V(X, 3.0, 0.4)), lab('portico', () => V(X - 1.8, 2.2, 2.6), 'axis'), lab("phần lồi hình bát giác", () => V(X + 3.4, 1.9, 0.8), 'axis'));
    ups.push(s => { const u = U(s, 'monticello'); grow(house, Math.max(stage(u, 0.02, 0.2), 1e-3)); grow(pc, stage(u, 0.25, 0.45)); grow(dc, stage(u, 0.5, 0.7)); });
  }
  // The Oath of the Horatii: a shallow stage before an arcade of three arches on Tuscan columns, in three bays; at the
  // left the three brothers braced in a wedge, arms out; in the centre their father holding up the three swords, at the
  // vanishing point of the tiled floor; at the right the women, slumped, and the mother with the children behind
  flat('horatii', { n: 103, red: { title: "Lời thề", sub: "ba anh em, ba thanh gươm" }, blue: { title: "Những người phụ nữ", sub: "đau buồn, ở bên phải" },
    items: ({ circ, ov }) => {
      const VP = [0.5, 0.62], wall = 0.14, soldier = (u0, dv) => [[0, 0], [0.035, 0], [0.09, 0.2], [0.15, 0], [0.19, 0], [0.13, 0.3], [0.14, 0.5], [0.12, 0.57], [0.07, 0.58], [0.05, 0.5], [0.06, 0.3]].map(([u, v]) => [u0 + u, 0.05 + dv + v]);
      return [B([0, wall, 1, 0.92], 'o', "Bức tường phía sau, trong bóng tối", [0, 0.08], { pal: 'base', depth: 0.02 }),
        ...[0.17, 0.5, 0.83].map(c => Y([...circ(c, 0.58, 0.8, 16, 0, Math.PI), [c - 0.155, wall], [c + 0.155, wall]], 'o', "Một trong ba cổng vòm, mở vào bóng tối", [0, 0.12], { pal: 'dark' })),
        ...[0.335, 0.665].map(c => B([c - 0.02, wall, c + 0.02, 0.58], 'o', "Cột Tuscan", [0.02, 0.12], { pal: 'paper' })),
        ...[0, 0.15, 0.3, 0.7, 0.85, 1].map(u => L([[u, 0], lerp2([u, 0], VP, wall / VP[1])], 'o', "Gạch lát sàn, lùi dần về điểm tụ", [0, 0.1], { pal: 'base', r: 0.015, lift: 0.04 })),
        Y([[0.86, 0.05], [0.84, 0.36], [0.88, 0.48], [0.94, 0.48], [0.98, 0.3], [0.98, 0.05]], 'o', "Người mẹ, che chở hai đứa cháu", [0.06, 0.18], { pal: 'dark' }),
        Y([[0.42, 0.05], [0.58, 0.05], [0.56, 0.36], [0.54, 0.58], [0.47, 0.6], [0.44, 0.44]], 'o', "Người cha của các em, trong áo choàng đỏ, giơ cao những thanh kiếm", [0.08, 0.2], { pal: 'paper' }), Y(ov(0.5, 0.65, 0.17, 0.2), 'o', "Đầu người cha", [0.08, 0.2], { pal: 'paper' }),
        Y([[0.62, 0.05], [0.64, 0.24], [0.7, 0.36], [0.76, 0.34], [0.78, 0.2], [0.76, 0.05]], 'b', "Camilla, đã đính hôn với một người phía địch, gục xuống", [0.14, 0.28]), Y(ov(0.71, 0.38, 0.14), 'b', "Đầu Camilla, cúi xuống", [0.14, 0.28]),
        Y([[0.72, 0.05], [0.74, 0.28], [0.8, 0.38], [0.86, 0.32], [0.88, 0.05]], 'b', "Sabina, mang dòng máu nhà Curiatii, ngả vào nàng", [0.16, 0.3]), Y(ov(0.82, 0.42, 0.14), 'b', "Đầu Sabina, cúi xuống", [0.16, 0.3]),
        ...[0.04, 0.09, 0.14].flatMap((u0, i) => [Y(soldier(u0, 0.01 * i), 'r', "Một trong ba anh em nhà Horatii, đứng vững thành hình chêm", [0.08 + 0.04 * i, 0.22 + 0.04 * i]), Y(ov(u0 + 0.11, 0.66 + 0.01 * i, 0.15, 0.18), 'r', "Đầu đội mũ sắt của một người anh em", [0.08 + 0.04 * i, 0.22 + 0.04 * i])]),
        ...[0, 1, 2].map(i => L([[0.17 + 0.05 * i, 0.6 + 0.01 * i], [0.48, 0.64 + 0.015 * i]], 'r', "Một cánh tay duỗi ra, tuyên thệ", [0.35 + 0.06 * i, 0.5 + 0.06 * i], { r: 0.045 })),
        ...[-1, 0, 1].map(i => L([[0.5, 0.6], [0.5 + 0.035 * i, 0.78]], 'r', `${M.HORATII.brothers} thanh gươm: tiêu điểm`, [0.55, 0.7], { r: 0.035 })),
        P(VP, 'r', "Điểm tụ: bàn tay người cha đặt trên những thanh kiếm", [0.6, 0.72], { r: 0.1 })];
    },
    marks: [['brothers', [0.18, 0.78]], ['swords', [0.5, 0.84]], ['women', [0.76, 0.5], 'axis'], ["ba vòm cuốn", [0.5, 0.86], 'axis']] });
  // Houdon's Washington: life-size, in his general's uniform (coat with skirts, waistcoat, breeches, riding boots), in
  // contrapposto; his right hand on a cane, his left on the fasces with his cloak and sword hung on it; a plow behind
  {
    const X = ST.washington, g0 = turntable(X, { r: 1.5 });
    const fg = asm('washington', g0, { title: work(104).title, sub: `Houdon · ${work(104).medium} · ${work(104).date}` });
    const m = mannequin(fg, { s: 2.6, name: "Washington" }), k = m.k;
    pose(m, { hip: 0.1, shoulder: -0.07, armL: 0.2, foreL: 0.5, armR: 0.05, foreR: 0.25, head: 0.2 });
    m.arms[1].sh.rotation.z = 0.34;
    const add = (j, geo, name, pos) => { const p = part(j, geo, { pal: 'paper', tone: 'mid', name: `Washington: ${name}`, pos }); p.userData.home = null; return p; };
    add(m.pelvis, cyl(0.29 * k, 0.5 * k, 20, 0.22 * k), 'coat skirts, open at the front', [0, -0.2 * k, -0.01 * k]);
    add(m.chest, box(0.44 * k, 0.24 * k, 0.25 * k, 0.04 * k), 'waistcoat and coat front', [0, 0.14 * k, 0.01 * k]);
    for (const sx of [-1, 1]) add(m.chest, box(0.1 * k, 0.04 * k, 0.12 * k, 0.01 * k), 'epaulette', [sx * 0.21 * k, 0.53 * k, 0]);
    add(m.chest, cyl(0.075 * k, 0.07 * k, 14), 'stock (neckcloth)', [0, 0.55 * k, 0]);
    add(m.neck, new THREE.SphereGeometry(0.045 * k, 10, 8), 'hair, tied back in a queue', [0, 0.1 * k, -0.1 * k]);
    m.legs.forEach(l => add(l.knee, cyl(0.065 * k, 0.34 * k, 14, 0.07 * k), 'riding boot', [0, -0.27 * k, 0]));
    // the cane: from the right hand to the ground
    const hand = new THREE.Object3D(); hand.position.set(0, -0.3 * k, 0); m.arms[0].el.add(hand); fg.updateMatrixWorld(true);
    const h0 = fg.worldToLocal(hand.getWorldPosition(V()));
    const cane = rod(fg, { r: 0.022, pal: 'dark', name: "Gậy chống" }); setRod(cane, h0, V(h0.x - 0.12, 0, h0.z + 0.12));
    // the fasces: thirteen rods bound with straps, his cloak and sword hung over it
    const fz = asm('fasces', g0, { title: "Bó fasces", sub: `${M.HOUDON.rods} thanh buộc lại với nhau: các bang như một` });
    const FX = 0.66, FZ = 0.02, FH = 1.25;
    for (let i = 0; i < M.HOUDON.rods; i++) { const a = TAU * i / M.HOUDON.rods; part(fz, cyl(0.026, FH, 8), { pal: 'red', tone: 'hi', name: `Fasces: một trong ${M.HOUDON.rods} thanh`, pos: [FX + 0.11 * Math.cos(a), FH / 2, FZ + 0.11 * Math.sin(a)], ex: [0.5, 0, 0] }); }
    for (const y of [0.25, 0.65, 1.05]) part(fz, new THREE.TorusGeometry(0.14, 0.025, 6, 24).rotateX(Math.PI / 2), { pal: 'red', tone: 'mid', name: "Dây buộc các thanh que", pos: [FX, y, FZ], ex: [0.5, 0, 0] });
    part(fz, cyl(0.2, 0.45, 16, 0.12), { pal: 'paper', tone: 'mid', name: "Áo choàng quân đội của ông, vắt trên bó fasces", pos: [FX + 0.03, FH - 0.15, FZ], ex: [0.5, 0.3, 0] });
    const sw = rod(fz, { r: 0.022, pal: 'dark', name: "Thanh kiếm của ông, treo trên bó fasces: đã đặt xuống" }); setRod(sw, V(FX + 0.2, FH - 0.2, FZ + 0.16), V(FX + 0.32, 0.2, FZ + 0.22));
    // the plow behind his right leg: beam, share and two handles
    const pw = asm('washington2', g0, { title: "Chiếc cày", sub: "người nông dân đã từ bỏ quyền lực, như Cincinnatus" });
    const pl = (geo, name, pos, rot) => part(pw, geo, { pal: 'blue', tone: 'mid', name, pos, rot, ex: [-0.3, 0, -0.5] });
    pl(box(1.2, 0.08, 0.08, 0.02), "Càng cày", [-0.3, 0.32, -0.62], [0, 0.3, 0.32]);
    pl(new THREE.ConeGeometry(0.1, 0.32, 4).rotateZ(Math.PI / 2), "Lưỡi cày", [0.24, 0.1, -0.78]);
    for (const dz of [-0.12, 0.12]) pl(box(0.06, 0.7, 0.06, 0.02), "Tay cầm cày", [-0.82, 0.42, -0.42 + dz], [0, 0, 0.75]);
    labels.push(lab('fasces', () => V(X + 1.0, 1.7, 0.3)), lab('plow', () => V(X - 1.1, 0.75, -0.8), 'axis'), lab('cane', () => V(X - 0.75, 0.4, 0.6), 'axis'));
    ups.push(s => { g0.rotation.y = 0.7 * Math.sin(M.turn(s, 'washington')); });
  }
  // Vigée Le Brun: three-quarter length, turned toward the easel at the right, head turned back to us; dark dress, white
  // ruff, red sash, curls under a white scarf; palette and brushes low at the left, the brush hand raised to the canvas,
  // on which the queen's profile is sketched in chalk
  flat('vigee', { n: 105, red: { title: "Họa sĩ đang làm việc", sub: "bút vẽ giơ lên, mắt nhìn chúng ta" }, blue: { title: "Tấm vải bố trên giá vẽ", sub: "chân dung Marie Antoinette" },
    items: ({ ov }) => [B([0, 0, 1, 1], 'o', "Phông nền sẫm trơn", [0, 0.08], { pal: 'base', depth: 0.02 }),
      Y([[0.06, 0], [0.1, 0.36], [0.18, 0.56], [0.28, 0.64], [0.48, 0.64], [0.58, 0.54], [0.6, 0.3], [0.64, 0]], 'o', "Chiếc áo vẽ sẫm màu của bà", [0.02, 0.12], { pal: 'dark' }),
      Y(ov(0.38, 0.62, 0.5, 0.15), 'o', "Cổ áo xếp nếp bằng ren trắng", [0.04, 0.14], { pal: 'paper' }), Y(ov(0.37, 0.8, 0.46, 0.4), 'o', "Những lọn tóc xoăn dưới khăn trùm trắng", [0.04, 0.14], { pal: 'paper' }),
      Y(ov(0.38, 0.74, 0.3, 0.38), 'o', "Đầu bà, quay về phía chúng ta", [0.06, 0.16], { pal: 'paper' }),
      Y([[0.06, 0.18], [0.22, 0.26], [0.3, 0.2], [0.24, 0.1], [0.1, 0.08]], 'o', "Bảng màu, cầm thấp", [0.1, 0.2], { pal: 'paper' }), ...[0, 1, 2].map(i => L([[0.14 + 0.03 * i, 0.12], [0.08 + 0.04 * i, 0.42]], 'o', "Cọ vẽ, cầm cùng bảng màu", [0.12, 0.22], { pal: 'ink', r: 0.02 })),
      B([0.68, 0.06, 1.0, 0.84], 'b', "Tấm vải trên giá vẽ: hoàng hậu Marie Antoinette, mới phác hình", [0.15, 0.3]), Y(ov(0.85, 0.6, 0.22, 0.28), 'b', "Đầu nữ hoàng, nhìn nghiêng", [0.25, 0.35], { pal: 'paper' }), L([[0.75, 0.34], [0.82, 0.46], [0.94, 0.44], [0.98, 0.3]], 'b', "Đôi vai bà, phác bằng phấn", [0.25, 0.35], { pal: 'paper', r: 0.025 }),
      Y([[0.22, 0.42], [0.58, 0.38], [0.58, 0.44], [0.22, 0.48]], 'r', "Một dải thắt lưng đỏ", [0.3, 0.42]),
      L([[0.5, 0.58], [0.6, 0.46], [0.68, 0.52]], 'r', "Cánh tay bà, giơ lên tấm toan", [0.35, 0.5], { pal: 'paper', r: 0.06 }), L([[0.66, 0.51], [0.74, 0.56]], 'r', "Cây cọ của bà, giơ lên chạm vào tấm vải", [0.4, 0.55]), P([0.38, 0.76], 'r', "Ánh nhìn của nàng, hướng ra người xem", [0.5, 0.6], { r: 0.08 })],
    marks: [["chân dung hoàng hậu", [0.84, 0.9], 'axis'], ['brush', [0.74, 0.62], 'axis'], ["ánh nhìn của bà", [0.38, 0.96]], ['palette', [0.12, 0.04], 'axis']] });

  // La Grande Odalisque: she lies along the canvas with her back to us, head at the left turned over her shoulder, legs
  // to the right; a blue curtain hangs at the right, the fan lies in her hand, the hookah stands at the lower right
  flat('odalisque', { n: 107, red: { title: "Tấm lưng dài", sub: `“thừa hai hoặc ba đốt sống” (Salon năm ${M.ODALISQUE.salon})` }, blue: { title: "Một tấm lưng có chiều dài bình thường", sub: "và những đạo cụ mang phong cách Phương Đông" },
    items: ({ ov }) => [B([0, 0, 1, 1], 'o', "Một bức tường sẫm phía sau", [0, 0.08], { pal: 'dark', depth: 0.02 }),
      Y([[0.74, 1], [1, 1], [1, 0.3], [0.9, 0.36], [0.86, 0.6], [0.8, 0.8]], 'o', "Tấm rèm nặng ở bên phải", [0, 0.1], { pal: 'base' }),
      B([0, 0, 1, 0.3], 'o', "Chiếc đi-văng, lụa và lông thú", [0, 0.1], { pal: 'paper' }), Y([[0.02, 0.28], [0.06, 0.52], [0.24, 0.56], [0.28, 0.3]], 'o', "Những chiếc gối dưới cánh tay bà", [0.02, 0.12], { pal: 'base' }),
      Y([[0.2, 0.56], [0.27, 0.64], [0.34, 0.65], [0.46, 0.57], [0.58, 0.49], [0.66, 0.5], [0.73, 0.46], [0.84, 0.38], [0.96, 0.32], [0.93, 0.27], [0.8, 0.3], [0.68, 0.33], [0.56, 0.34], [0.44, 0.38], [0.32, 0.44], [0.22, 0.5]], 'o', "Thân bà, nằm tựa, quay lưng về phía chúng ta", [0.04, 0.16], { pal: 'paper' }),
      Y(ov(0.22, 0.68, 0.26, 0.3), 'o', "Đầu nàng, ngoảnh lại qua vai", [0.06, 0.16], { pal: 'paper' }), Y(ov(0.2, 0.75, 0.3, 0.14, 0.2), 'o', "Khăn xếp", [0.06, 0.16], { pal: 'base' }),
      L([[0.3, 0.58], [0.42, 0.42], [0.56, 0.3]], 'o', "Cánh tay bà, buông xuống chạm chiếc quạt", [0.08, 0.18], { pal: 'paper', r: 0.06 }),
      L([[0.28, 0.62], [0.42, 0.56], [0.56, 0.48], [0.66, 0.42]], 'b', "Một tấm lưng có chiều dài bình thường (để so sánh)", [0.1, 0.3], { lift: 0.2 }),
      Y([[0.56, 0.3], [0.66, 0.36], [0.7, 0.26], [0.62, 0.2]], 'b', "Quạt lông công", [0.5, 0.6]), L([[0.9, 0.04], [0.9, 0.26], [0.86, 0.3]], 'b', "Ống điếu nước (hookah)", [0.55, 0.65], { r: 0.04 }),
      L([[0.28, 0.62], [0.42, 0.56], [0.56, 0.48], [0.7, 0.45], [0.66 + M.ODALISQUE.extra, 0.38]], 'r', "Tấm lưng của nàng được kéo dài: cột sống mà Ingres đã vẽ", [0.35, 0.6], { r: 0.04 })],
    marks: [["tấm lưng dài", [0.6, 0.6]], ["chiều dài bình thường", [0.44, 0.36], 'axis'], ['fan', [0.63, 0.14], 'axis'], ['hookah', [0.9, 0.34], 'axis']] });

  // Liberty Leading the People: a pyramid of bodies from the dead in the foreground to the flag at its apex; Liberty
  // strides out of the smoke with the tricolor and a bayoneted musket, the man in the top hat at her right, the boy with
  // pistols at her left, a wounded worker kneeling at her feet; the towers of Notre-Dame far off at the right
  flat('liberty', { n: 108, red: { title: "Nữ thần Tự do và kim tự tháp", sub: "đỉnh của một hình tam giác tạo bởi các thân người" }, blue: { title: "Paris", sub: "lá cờ ba màu và các tháp của Notre-Dame" },
    items: ({ ov }) => [Y([[0, 0.2], [0.2, 0.7], [0.4, 0.86], [0.7, 0.8], [0.9, 0.62], [1, 0.3], [1, 0.2]], 'o', "Khói của trận chiến", [0, 0.1], { pal: 'base' }),
      Y([[0.02, 0.18], [0.14, 0.22], [0.5, 0.2], [0.98, 0.16], [0.98, 0.24], [0.6, 0.28], [0.12, 0.3]], 'o', "Chiến lũy: đá lát đường và gỗ", [0, 0.12], { pal: 'dark' }),
      Y([[0.02, 0.02], [0.08, 0.14], [0.28, 0.18], [0.36, 0.1], [0.3, 0.03]], 'o', "Người chết ở tiền cảnh: một thi thể bị lột gần hết quần áo", [0, 0.12], { pal: 'paper' }), Y([[0.66, 0.02], [0.7, 0.12], [0.96, 0.14], [0.98, 0.04]], 'o', "Người chết ở tiền cảnh: một người lính mặc quân phục", [0, 0.12], { pal: 'paper' }),
      Y([[0.22, 0.18], [0.26, 0.5], [0.3, 0.6], [0.36, 0.58], [0.38, 0.42], [0.36, 0.18]], 'o', "Người đàn ông đội mũ chóp cao cầm súng hỏa mai: giai cấp tư sản", [0.05, 0.16], { pal: 'paper' }), B([0.28, 0.62, 0.35, 0.7], 'o', "Chiếc mũ chóp cao của ông", [0.05, 0.16], { pal: 'ink' }),
      Y([[0.12, 0.2], [0.16, 0.42], [0.22, 0.48], [0.24, 0.24]], 'o', "Một người công nhân cầm kiếm cong", [0.05, 0.16], { pal: 'base' }),
      Y([[0.36, 0.14], [0.38, 0.28], [0.44, 0.34], [0.48, 0.24], [0.46, 0.14]], 'o', "Một người công nhân bị thương, quỳ, ngước nhìn nàng", [0.06, 0.18], { pal: 'paper' }),
      Y([[0.62, 0.2], [0.64, 0.46], [0.7, 0.54], [0.74, 0.44], [0.74, 0.2]], 'o', "Cậu bé cầm hai khẩu súng lục: tuổi trẻ", [0.06, 0.18], { pal: 'paper' }),
      B([0.8, 0.46, 0.83, 0.62], 'b', "Các tháp của Notre-Dame", [0.25, 0.38]), B([0.85, 0.46, 0.88, 0.62], 'b', "Các tháp của Notre-Dame", [0.25, 0.38]),
      Y([[0.5, 0.86], [0.52, 0.98], [0.66, 0.97], [0.64, 0.86]], 'b', "Lá cờ ba màu", [0.2, 0.34]), L([[0.5, 0.62], [0.51, 0.98]], 'b', "Cán cờ", [0.2, 0.34], { pal: 'ink', r: 0.025 }),
      Y([[0.4, 0.2], [0.44, 0.44], [0.46, 0.62], [0.52, 0.66], [0.56, 0.6], [0.56, 0.42], [0.6, 0.22]], 'r', "Nữ thần Tự do: ngực trần, trong chiếc váy vàng, sải bước tiến lên", [0.15, 0.3]),
      Y(ov(0.51, 0.7, 0.16, 0.2), 'r', "Đầu nữ thần Tự do, đội mũ Phrygia, quay về phía dân chúng", [0.15, 0.3]), L([[0.45, 0.48], [0.36, 0.6]], 'r', "Khẩu súng hỏa mai có lưỡi lê của nàng", [0.2, 0.32], { r: 0.035 }),
      L([[0.05, 0.05], [0.51, 0.97], [0.95, 0.05], [0.05, 0.05]], 'r', "Hình kim tự tháp của bố cục", [0.35, 0.65])],
    marks: [["Tự do", [0.42, 0.78]], ["kim tự tháp", [0.82, 0.26], 'axis'], ['Notre-Dame', [0.84, 0.68], 'axis'], ["những người chết", [0.18, 0.2], 'axis']] });
  // the Palace of Westminster from across the Thames (about 25 m to a unit): Barry's long, regular river front with its
  // end pavilions and the ranges behind it, the Victoria Tower (about 98 m) at the south end, the octagonal Central
  // Tower over the Central Lobby, the Clock Tower (about 96 m) at the north; and Pugin's Gothic skin rising over it all
  {
    const X = ST.westminster, FL = 10.6, FH = 1.0, FZ = 0.9;
    ground(root, { at: [X, 0, 0], w: 15, d: 9, name: "Bờ kè" });
    part(root, box(15, 0.04, 2.2, 0.01), { pal: 'base', tone: 'faint', name: "Sông Thames", pos: [X, 0.02, 3.2] });
    const bp = (geo, name, pos, pal = 'paper', tone = 'mid') => part(root, geo, { pal, tone, name, pos });
    bp(box(FL, FH, 1.0, 0.02), "Mặt bên sông: một dãy dài, đều đặn, đối xứng", [X, FH / 2, FZ]);
    bp(box(9.0, 0.9, 3.4, 0.02), "Các dãy nhà và sân phía sau mặt bên sông", [X, 0.45, -1.3]);
    gable(root, { at: [X, FH, FZ], w: 1.0, d: FL - 0.4, h: 0.4, pal: 'dark', name: "Mái đá phiến dốc" }).rotation.y = Math.PI / 2;
    for (const x of [-5.0, -2.3, 2.3, 5.0]) { bp(box(0.9, 1.4, 1.3, 0.02), "Tòa nhà của mặt bên sông", [X + x, 0.7, FZ + 0.15]); bp(new THREE.ConeGeometry(0.62, 0.45, 4).rotateY(Math.PI / 4), "Mái đình", [X + x, 1.62, FZ + 0.15], 'dark', 'lo'); }
    // the Victoria Tower: a square tower with corner turrets
    const VX = X - 5.0, VZ = -1.6;
    bp(box(0.92, 3.6, 0.92, 0.02), "Tháp Victoria (khoảng 98 m)", [VX, 1.8, VZ]);
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { bp(cyl(0.1, 3.85, 8), "Tháp góc của Tháp Victoria", [VX + 0.46 * dx, 1.925, VZ + 0.46 * dz]); bp(new THREE.ConeGeometry(0.11, 0.35, 8), "Mũ của tháp nhỏ", [VX + 0.46 * dx, 4.02, VZ + 0.46 * dz], 'dark', 'lo'); }
    bp(box(0.5, 0.95, 0.04, 0.01), "Cổng vòm hoàng gia", [VX, 0.48, VZ + 0.47], 'dark', 'lo');
    // the Central Tower: an octagon and its spire over the Central Lobby, the palace's middle
    bp(cyl(0.42, 2.7, 8).rotateY(Math.PI / 8), "Tháp Trung tâm, phía trên Sảnh Trung tâm", [X, 1.35, -1.2]);
    bp(new THREE.ConeGeometry(0.42, 0.95, 8).rotateY(Math.PI / 8), "Chóp của Tháp Trung tâm", [X, 3.18, -1.2], 'dark', 'lo');
    // the Clock Tower: shaft, clock stage with four faces, belfry, spire
    const CX = X + 5.7, CZ = 0.5;
    bp(box(0.5, 2.3, 0.5, 0.02), "Tháp Đồng hồ (Tháp Elizabeth, “Big Ben”)", [CX, 1.15, CZ]);
    bp(box(0.62, 0.5, 0.62, 0.02), "Tầng đồng hồ", [CX, 2.55, CZ]);
    for (const a of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) bp(cyl(0.21, 0.03, 24).rotateX(Math.PI / 2).rotateY(a), "Mặt đồng hồ (mỗi bên một cái)", [CX + 0.32 * Math.sin(a), 2.55, CZ + 0.32 * Math.cos(a)], 'dark', 'lo');
    bp(box(0.5, 0.3, 0.5, 0.02), "Tháp chuông (Big Ben, chiếc chuông)", [CX, 2.95, CZ]);
    bp(new THREE.ConeGeometry(0.4, 0.95, 4).rotateY(Math.PI / 4), "Chóp tháp Đồng hồ", [CX, 3.58, CZ], 'dark', 'lo');
    const bg = asm('westminster2', root, { title: "Bản đồ mặt bằng của Barry", sub: "đều đặn và đối xứng qua Đại sảnh Trung tâm" });
    part(bg, box(10.8, 0.04, 4.6, 0.01), { pal: 'blue', tone: 'lo', name: "Mặt bằng: một dấu chân công trình đối xứng", pos: [X, 0.02, -0.6] });
    const ax = rod(bg, { r: 0.04, pal: 'blue', name: "Trục đối xứng" }); setRod(ax, V(X, 0.06, -3.5), V(X, 0.06, 2.6));
    // Pugin's skin: buttress strips and tracery on every bay of the front, a pinnacle on every buttress
    const rg = asm('westminster', root, { title: "Lớp vỏ Gothic của Pugin", sub: "trụ chống, tháp nhọn và hoa văn đá trang trí phủ khắp công trình" });
    const strips = [], NS = 35;
    for (let i = 0; i < NS; i++) { const x = X - FL / 2 + 0.15 + (FL - 0.3) * i / (NS - 1), pav = [-5.0, -2.3, 2.3, 5.0].some(p => Math.abs(p - (x - X)) < 0.45), h = pav ? 1.4 : FH, z = pav ? FZ + 0.82 : FZ + 0.52;
      const m = part(rg, box(0.06, h, 0.06, 0.01), { pal: 'red', tone: 'mid', name: "Dải trụ chống và hoa văn đá trang trí kiểu Gothic", pos: [x, h / 2, z] }); m.userData.home = null; m.userData.h = h; strips.push(m);
      const p = part(rg, new THREE.ConeGeometry(0.06, 0.3, 4), { pal: 'red', tone: 'hi', name: "Tháp nhọn nhỏ", pos: [x, h + 0.15, z] }); p.userData.home = null; p.userData.h = 0; strips.push(p); }
    for (let i = 0; i < NS - 1; i++) { const x = X - FL / 2 + 0.15 + (FL - 0.3) * (i + 0.5) / (NS - 1); const m = part(rg, box(0.16, 0.05, 0.05, 0.01), { pal: 'red', tone: 'lo', name: "Ô hoa văn đá giữa các trụ chống", pos: [x, 0.55, FZ + 0.52] }); m.userData.home = null; m.userData.h = 0; strips.push(m); }
    labels.push(lab("Tháp Victoria", () => V(VX, 4.6, VZ), 'axis'), lab("Tháp Đồng hồ", () => V(CX, 4.4, CZ), 'axis'), lab("Tháp Trung tâm", () => V(X, 4.0, -1.2), 'axis'), lab("Chi tiết kiểu Gothic (Pugin)", () => V(X - 1.2, 1.9, 1.6)), lab("trục đối xứng", () => V(X, 0.2, 2.9), 'axis'));
    ups.push(s => { const u = U(s, 'westminster'); strips.forEach((m, i) => { const j = Math.floor(i / 2) % NS, t = stage(u, 0.1 + 0.5 * j / NS, 0.2 + 0.5 * j / NS); m.scale.set(1, Math.max(t, 1e-3), 1); m.visible = t > 0.01; }); });
  }
  // The Stone Breakers: a dark hillside fills the picture, with a scrap of sky at the upper right; at the left the boy,
  // bent under a basket of stones; at the right the old man kneeling on one knee in a straw hat, hammer raised
  flat('stonebreakers', { n: 113, red: { title: "Ông lão", sub: "đập đá bằng búa" }, blue: { title: "Cậu bé", sub: "mang một giỏ đá" },
    items: ({ ov }) => [Y([[0, 0.3], [0, 1], [0.8, 1], [0.9, 0.9], [1, 0.86], [1, 0.3]], 'o', "Sườn đồi che kín tầm nhìn", [0, 0.1], { pal: 'dark' }),
      B([0, 0, 1, 0.14], 'o', "Con đường và những viên đá vỡ", [0, 0.1]), ...[[0.46, 0.08], [0.5, 0.12], [0.88, 0.1], [0.94, 0.06], [0.42, 0.04]].map(p => P(p, 'o', "Một viên đá vỡ", [0.04, 0.12], { r: 0.1, pal: 'paper' })),
      Y([[0.12, 0.06], [0.16, 0.3], [0.2, 0.5], [0.26, 0.62], [0.34, 0.62], [0.38, 0.5], [0.36, 0.3], [0.4, 0.06], [0.34, 0.06], [0.28, 0.26], [0.2, 0.06]], 'b', "Cậu bé, quay đi, trong chiếc áo rách", [0.12, 0.26]),
      Y(ov(0.3, 0.68, 0.18, 0.2), 'b', "Đầu cậu bé, quay đi", [0.12, 0.26]), Y(ov(0.39, 0.38, 0.3, 0.2), 'b', "Một giỏ đá, kê trên đầu gối cậu", [0.14, 0.28], { pal: 'paper' }),
      Y([[0.56, 0.06], [0.6, 0.28], [0.62, 0.46], [0.7, 0.54], [0.78, 0.48], [0.8, 0.3], [0.88, 0.24], [0.88, 0.06]], 'r', "Ông lão, quỳ làm việc, khuôn mặt bị che khuất", [0.08, 0.22]),
      Y(ov(0.71, 0.6, 0.34, 0.1), 'r', "Chiếc mũ rơm của cậu, che khuất mặt", [0.08, 0.22])],
    marks: [["ông lão", [0.72, 0.76]], ['boy', [0.26, 0.78], 'axis'], ["ngọn đồi chắn mất bầu trời", [0.4, 0.94], 'axis']] });
  {
    const F = FL.stonebreakers, hm = guide(F.G.r, F.pan, [0, 0], [0, 1], { pal: 'red', r: 0.04, name: "Chiếc búa của ông, giơ lên rồi giáng xuống", lift: 0.3 });
    ups.push(s => { const a = 1.1 * (0.5 + 0.5 * Math.sin(TAU * 4 * U(s, 'stonebreakers'))); hm.set([0.66, 0.4], [0.66 - 0.14 * Math.cos(a), 0.4 + 0.3 * Math.sin(a)]); });
  }

  // The Saint-Lazare Station: inside the shed, its iron-and-glass roof rising to a peak at the centre; through the open
  // end, the apartment buildings of the Batignolles in light; a locomotive arriving at the centre-left, tracks running in
  flat('lazare', { n: 116, red: { title: "Mái vòm nhà ga", sub: "sắt và kính: Paris hiện đại" },
    items: [Y([[0, 0.6], [0.5, 0.94], [0.5, 1], [0, 1]], 'o', "Mái kính, nhìn từ bên dưới", [0, 0.1], { pal: 'dark' }), Y([[1, 0.6], [0.5, 0.94], [0.5, 1], [1, 1]], 'o', "Mái kính, nhìn từ bên dưới", [0, 0.1], { pal: 'dark' }),
      ...[[0.3, 0.4, 0.4, 0.62], [0.4, 0.4, 0.52, 0.7], [0.52, 0.4, 0.62, 0.66], [0.62, 0.4, 0.72, 0.6]].map(d => B(d, 'o', "Các tòa nhà chung cư phía sau nhà ga, trong ánh nắng", [0.02, 0.12], { pal: 'paper' })),
      B([0, 0, 0.26, 0.2], 'o', "Bệ quay", [0, 0.1]), ...[0.3, 0.42, 0.6, 0.75, 0.9].map(u => L([[u, 0], [0.5 + (u - 0.5) * 0.25, 0.38]], 'o', "Đường ray, chạy vào nhà ga", [0.02, 0.12], { pal: 'base', r: 0.015, lift: 0.04 })),
      Y([[0.34, 0.08], [0.34, 0.34], [0.38, 0.38], [0.38, 0.46], [0.42, 0.46], [0.42, 0.38], [0.54, 0.36], [0.54, 0.08]], 'o', "Một đầu máy đang tiến vào, nhìn chính diện", [0.05, 0.15], { pal: 'ink' }),
      B([0.72, 0.18, 0.98, 0.36], 'o', "Một đoàn tàu đang đứng ở bên phải", [0.05, 0.15], { pal: 'dark' }), ...[0.08, 0.14, 0.62].map(u => B([u, 0.12, u + 0.025, 0.24], 'o', "Hành khách trên sân ga", [0.06, 0.16], { pal: 'ink' })),
      L([[0, 0.6], [0.5, 0.94], [1, 0.6]], 'r', "Mái của nhà ga: giàn sắt và kính", [0.1, 0.3], { r: 0.04 }), ...[0.12, 0.25, 0.75, 0.88].map(u => L([[u, 0.6 + 0.68 * Math.min(u, 1 - u)], [u, 0.6]], 'r', "Thanh chống giàn sắt", [0.18, 0.32])),
      L([[0, 0.6], [1, 0.6]], 'r', "Thanh giằng sắt", [0.15, 0.3]), L([[0.05, 0.0], [0.05, 0.6]], 'r', "Cột sắt", [0.2, 0.3]), L([[0.95, 0.0], [0.95, 0.6]], 'r', "Cột sắt", [0.2, 0.3])],
    marks: [["sắt và kính", [0.5, 1.02]], ['steam', [0.3, 0.74], 'axis'], ['locomotive', [0.44, 0.03], 'axis'], ["thành phố", [0.66, 0.68], 'axis']] });
  {
    const F = FL.lazare, g = asm('lazare2', root, { title: "Hơi nước", sub: "khói và ánh sáng, thay đổi ngay khi bạn nhìn" });
    const puffs = Array.from({ length: 6 }, (_, i) => { const m = blk(g, F.pan, [0, 0, 0.12, 0.08], { pal: 'blue', name: "Hơi nước, màu xanh xám và được chiếu sáng", lift: 0.2 }); m.userData.home = null; return { m, i }; });
    ups.push(s => { const u = U(s, 'lazare'); for (const { m, i } of puffs) { const f = M.frac(u * 2 + i / 6); m.position.copy(F.pan.P(0.4 + 0.3 * (f - 0.2) * (i % 2 ? 1 : -1), 0.46 + 0.36 * f, 0.24)); grow(m, Math.sin(Math.PI * f)); } });
  }

  // Velasco's Valley of Mexico: a high, wide panorama. The rocky hill of Santa Isabel in the foreground left, figures on
  // its path; the valley floor below; Mexico City small in the middle distance, Lake Texcoco beyond it; the volcanoes
  // Popocatépetl and Iztaccíhuatl on the far horizon; a great sky
  flat('velasco', { n: 118, red: { title: "Mexico City", sub: "thủ đô trong thung lũng của nó" }, blue: { title: "Hồ Texcoco", sub: "tàn tích của hồ nước mà thành phố được xây dựng trên đó" },
    items: [B([0, 0.26, 1, 0.48], 'o', "Đáy thung lũng, nhìn từ trên cao", [0, 0.1], { pal: 'base' }),
      Y([[0.5, 0.48], [0.6, 0.56], [0.64, 0.6], [0.68, 0.56], [0.78, 0.48]], 'o', "Popocatépetl", [0.08, 0.22], { pal: 'dark' }), Y([[0.76, 0.48], [0.82, 0.54], [0.88, 0.56], [0.96, 0.53], [1, 0.48]], 'o', "Iztaccíhuatl, “người phụ nữ ngủ”", [0.1, 0.24], { pal: 'dark' }),
      Y([[0.6, 0.56], [0.64, 0.6], [0.68, 0.56], [0.64, 0.57]], 'o', "Tuyết trên Popocatépetl", [0.12, 0.24], { pal: 'paper' }),
      Y([[0, 0], [0, 0.4], [0.12, 0.38], [0.3, 0.3], [0.5, 0.18], [0.62, 0.06], [0.64, 0]], 'o', "Sườn đồi Santa Isabel, nhiều đá, nhìn cận cảnh", [0, 0.12], { pal: 'paper' }),
      L([[0.06, 0.02], [0.14, 0.16], [0.3, 0.24], [0.42, 0.18]], 'o', "Một con đường mòn trên sườn đồi", [0.04, 0.16], { pal: 'base', r: 0.02 }), ...[[0.2, 0.2], [0.23, 0.21]].map(p => P(p, 'o', "Những hình người nhỏ trên con đường mòn", [0.06, 0.18], { r: 0.05, pal: 'ink' })),
      Y([[0.5, 0.38], [0.6, 0.42], [0.8, 0.43], [0.9, 0.4], [0.82, 0.36], [0.6, 0.35]], 'b', "Hồ Texcoco", [0.2, 0.34]),
      Y([[0.34, 0.36], [0.38, 0.4], [0.46, 0.41], [0.5, 0.38], [0.44, 0.35]], 'r', "Mexico City", [0.35, 0.45]), L([[0.14, 0.24], [0.42, 0.38]], 'r', "Toàn cảnh, từ ngọn đồi đến thành phố", [0.45, 0.65])],
    marks: [["Mexico City", [0.42, 0.46]], ["Hồ Texcoco", [0.72, 0.38], 'axis'], ["những ngọn núi lửa", [0.75, 0.64], 'axis'], ["sườn đồi", [0.18, 0.34], 'axis']] });

  // The Starry Night: the cypress, a dark flame, rising at the left over the whole height; the village low at the centre
  // and right below rolling hills, its church steeple pricking the skyline; the sky above it all: the great double swirl,
  // eleven stars in their halos, the crescent moon at the upper right
  const STARS = [[0.08, 0.86], [0.2, 0.92], [0.3, 0.8], [0.38, 0.9], [0.52, 0.86], [0.62, 0.78], [0.66, 0.92], [0.74, 0.82], [0.78, 0.66], [0.56, 0.62], [0.28, 0.62]].slice(0, M.STARRY.stars);
  const starry = flat('starry', { n: 120, red: { title: "Bầu trời", sub: `một xoáy trời, ${M.STARRY.stars} ngôi sao và một vầng trăng lưỡi liềm` }, blue: { title: "Cây bách", sub: "một ngọn lửa sẫm màu nối đất với trời" },
    items: ({ spiral, circ }) => [Y([[0, 0], [0, 0.42], [0.2, 0.38], [0.4, 0.42], [0.6, 0.46], [0.8, 0.52], [1, 0.48], [1, 0]], 'o', "Những ngọn đồi thoai thoải phía sau ngôi làng", [0, 0.1], { pal: 'dark' }),
      B([0.26, 0, 1, 0.24], 'o', "Ngôi làng, trong thung lũng", [0, 0.1], { pal: 'base' }),
      ...[[0.32, 0.12], [0.4, 0.16], [0.5, 0.1], [0.58, 0.18], [0.7, 0.12], [0.78, 0.18], [0.86, 0.1], [0.94, 0.16]].map(([u, v]) => B([u, v, u + 0.05, v + 0.04], 'o', "Một ngôi nhà, cửa sổ sáng đèn", [0.04, 0.14], { pal: 'paper' })),
      L([[0.6, 0.18], [0.6, 0.42]], 'b', "Tháp chuông nhà thờ", [0.05, 0.15], { r: 0.035 }),
      Y([[0.06, 0], [0.1, 0.3], [0.12, 0.6], [0.16, 0.85], [0.18, 0.98], [0.21, 0.82], [0.24, 0.55], [0.27, 0.28], [0.3, 0]], 'b', "Cây bách, một ngọn lửa sẫm màu", [0.15, 0.35]),
      L(spiral(0.45, 0.72, 0.1, 0.55, 1.5), 'r', "Xoáy lớn trải khắp bầu trời", [0.1, 0.45]), L(spiral(0.62, 0.66, 0.06, 0.35, 1.2), 'r', "Xoáy nhỏ hơn mà nó cuộn vào", [0.15, 0.45]),
      L([[0.0, 0.58], [0.3, 0.62], [0.6, 0.6], [1, 0.56]], 'r', "Những dải cuộn sóng của bầu trời", [0.3, 0.55]),
      ...STARS.map(p => P(p, 'r', 'A star in its halo', [0.4, 0.55], { r: 0.08 })), ...STARS.map(p => L(circ(p[0], p[1], 0.2, 14), 'r', "Quầng sáng của một ngôi sao", [0.42, 0.56], { r: 0.015 })),
      Y([...circ(0.89, 0.86, 0.32, 16, -1.2, 1.9), ...circ(0.91, 0.87, 0.24, 16, 1.7, -1.0).slice(1)], 'r', "Trăng lưỡi liềm", [0.45, 0.6])],
    marks: [['swirl', [0.45, 0.98]], ['cypress', [0.2, 1.02], 'axis'], ['steeple', [0.64, 0.46], 'axis'], ['moon', [0.9, 0.98], 'axis']],
    up: (u, els) => { for (const e of els) if (e.it.name === 'A star in its halo' && stage(u, 0.4, 0.55) > 0.99) e.m.scale.setScalar(1 + 0.25 * Math.sin(TAU * 4 * u + e.m.position.x)); } });

  // The Coiffure: a half-dressed woman seated, her back three-quarters to us, arms raised to pin up her hair before a
  // mirror; the drypoint line gives her body, the aquatint the flat tones of skirt, striped wall, chair and carpet
  flat('coiffure', { n: 121, red: { title: "Khắc điểm khô (drypoint): nét vẽ", sub: "được khắc thẳng vào tấm đồng" }, blue: { title: "Khắc aquatint: các mảng màu phẳng", sub: "các mảng màu theo lối Nhật Bản" },
    items: ({ ov }) => [B([0, 0.2, 1, 1], 'b', "Aquatint: giấy dán tường sọc nhạt màu", [0.4, 0.52], { pal: 'base', depth: 0.02, lv: 0 }),
      B([0.0, 0.0, 1, 0.22], 'b', "Aquatint: tấm thảm có hoa văn", [0.4, 0.55]), B([0.66, 0.42, 0.94, 0.9], 'b', "Aquatint: tấm gương", [0.45, 0.6]), Y(ov(0.78, 0.7, 0.2, 0.26), 'b', "Khuôn mặt cô, nhìn thấy trong gương", [0.55, 0.65], { pal: 'paper' }),
      Y([[0.24, 0.1], [0.26, 0.3], [0.3, 0.44], [0.6, 0.44], [0.64, 0.28], [0.68, 0.1]], 'b', "Aquatint: chiếc váy, một mảng màu phẳng", [0.5, 0.65]),
      Y([[0.02, 0.1], [0.04, 0.6], [0.18, 0.62], [0.2, 0.1]], 'b', "Aquatint: chiếc ghế bành có hoa văn", [0.55, 0.7]),
      L([[0.32, 0.44], [0.3, 0.6], [0.34, 0.72], [0.42, 0.78], [0.52, 0.78], [0.58, 0.68], [0.6, 0.44]], 'r', "Nét drypoint: lưng và vai người phụ nữ", [0.05, 0.3]),
      L([[0.36, 0.74], [0.34, 0.86], [0.42, 0.94], [0.5, 0.92]], 'r', "Nét drypoint: cánh tay cô giơ lên vuốt tóc", [0.15, 0.35]), L([[0.56, 0.74], [0.6, 0.86], [0.54, 0.94]], 'r', "Nét drypoint: cánh tay còn lại của cô, giơ lên", [0.15, 0.35]),
      L(ov(0.47, 0.86, 0.2, 0.24).concat([ov(0.47, 0.86, 0.2, 0.24)[0]]), 'r', "Nét drypoint: đầu và tóc cô", [0.2, 0.38])],
    marks: [["nét khắc điểm khô", [0.22, 0.7]], ["mảng tông aquatint", [0.84, 0.96], 'axis'], ['mirror', [0.8, 0.38], 'axis']] });

  // The Scream: the figure in the foreground, hands to its skull-like head, its body a wavering S; behind it the bridge
  // railing runs straight back to the left, where two figures walk on; the fjord and the blood-red sky swirl at the right
  {
    const sc = flat('scream', { n: 122, red: { title: "Hình người đang gào thét", sub: "hai tay ôm đầu, khuôn mặt như sọ người" }, blue: { title: "Bầu trời và vịnh hẹp (fjord)", sub: "những dải màu vọng lại tiếng thét" },
      items: ({ ov }) => [Y([[0, 0], [1, 0], [1, 0.2], [0, 0.62]], 'o', "Mặt cầu", [0, 0.15], { pal: 'base' }),
        Y([[0.44, 0.5], [0.6, 0.62], [0.8, 0.6], [1, 0.66], [1, 0.3], [0.7, 0.4]], 'o', "Vịnh hẹp fjord, với hai chiếc thuyền nhỏ", [0, 0.15], { pal: 'paper' }),
        ...[0, 0.05, 0.1].map(d => L([[1, 0.1 + d], [0, 0.6 + d * 0.3]], 'o', "Lan can cầu, lao sâu vào phía sau", [0, 0.15], { pal: 'dark', r: 0.03, lift: 0.1 })),
        P([0.08, 0.66], 'o', "Hai bóng người bước tiếp", [0.05, 0.2], { r: 0.08, pal: 'ink' }), P([0.13, 0.64], 'o', "Hai bóng người bước tiếp", [0.05, 0.2], { r: 0.08, pal: 'ink' }),
        Y([[0.36, 0], [0.4, 0.12], [0.44, 0.24], [0.4, 0.34], [0.44, 0.42], [0.52, 0.42], [0.54, 0.32], [0.5, 0.22], [0.54, 0.1], [0.56, 0]], 'r', "Thân hình của nhân vật, một chữ S chao đảo", [0.15, 0.35]),
        Y(ov(0.47, 0.46, 0.25, 0.33), 'r', "Đầu: một chiếc sọ, miệng há rộng", [0.3, 0.45], { pal: 'paper' }), ...[0.4, 0.54].map(u => L([[u, 0.36], [u, 0.46]], 'r', "Hai tay ép vào đầu", [0.32, 0.46], { r: 0.05 }))],
      marks: [["tiếng thét", [0.47, 0.6]], ["lan can cầu", [0.2, 0.46], 'axis'], ['sky', [0.7, 0.96], 'axis'], ['fjord', [0.84, 0.56], 'axis']] });
    const waves = Array.from({ length: 5 }, (_, j) => Array.from({ length: 10 }, (_, i) => guide(sc.G.b, sc.pan, [0, 0], [0, 1], { pal: 'blue', name: j < 3 ? "Những dải trời xoáy cuộn" : "Bờ vịnh hẹp uốn cong", lift: 0.14 })));
    ups.push(s => { const u = U(s, 'scream'), t = stage(u, 0.3, 0.5); waves.forEach((ws, j) => ws.forEach((g, i) => { const p = k => [0.3 + 0.7 * k / 10, (j < 3 ? 0.74 + 0.08 * j : 0.46 + 0.06 * (j - 3)) + 0.03 * Math.sin(TAU * (k / 4 + u * 2) + j)]; g.set(p(i), p(i + 1)); g.visible = t * 10 > i; })); });
  }

  // Gauguin's frieze, read right to left: a sleeping baby and three women at the right; at the centre a figure reaching
  // up to pick fruit; seated figures, a child eating fruit, goats and cats; the blue idol at the left with its arms raised;
  // an old woman crouched at the far left; the sea and mountains behind; yellow corners like a damaged fresco
  flat('gauguin', { n: 123, red: { title: "Đọc từ phải sang trái", sub: "từ lúc sinh ra đến khi chết đi" }, blue: { title: "Tượng thần", sub: "một vị thần màu xanh, “Cõi bên kia”" },
    items: ({ ov }) => [Y([[0, 0.55], [0.3, 0.62], [0.6, 0.6], [1, 0.66], [1, 0.84], [0, 0.84]], 'o', "Biển và những ngọn núi xa", [0, 0.1], { pal: 'base' }),
      ...[[0.62, 0.62, 0.66, 1], [0.7, 0.66, 0.73, 1], [0.32, 0.58, 0.35, 0.94]].map(d => B(d, 'o', "Một thân cây", [0, 0.1], { pal: 'dark' })),
      B([0, 0.84, 0.2, 1], 'o', "Góc màu vàng có đề tựa, như một bức bích họa bị hư hại", [0.06, 0.16], { pal: 'paper' }), B([0.82, 0.84, 1, 1], 'o', "Góc vàng có chữ kí", [0.06, 0.16], { pal: 'paper' }),
      Y(ov(0.92, 0.12, 0.3, 0.12), 'o', "Một em bé đang ngủ: chúng ta từ đâu đến?", [0, 0.12], { pal: 'paper' }),
      ...[[0.8, 0.04, 0.88, 0.36], [0.86, 0.04, 0.96, 0.4]].map(d => B(d, 'o', "Hai người phụ nữ, ngồi xổm bên em bé", [0.02, 0.14], { pal: 'paper' })),
      ...[[0.66, 0.08, 0.74, 0.5], [0.58, 0.06, 0.64, 0.38]].map(d => B(d, 'o', "Hai nhân vật trong áo choàng tím, đang bước đi", [0.02, 0.14], { pal: 'base' })),
      Y([[0.46, 0.04], [0.48, 0.5], [0.46, 0.84], [0.5, 0.96], [0.54, 0.84], [0.52, 0.5], [0.54, 0.04]], 'o', "Một người đang hái quả: chúng ta là gì?", [0.02, 0.14], { pal: 'paper' }),
      B([0.36, 0.04, 0.42, 0.28], 'o', "Một đứa trẻ đang ăn trái cây", [0.04, 0.16], { pal: 'paper' }), Y(ov(0.4, 0.06, 0.3, 0.12), 'o', "Những con dê và một con mèo", [0.04, 0.16], { pal: 'base' }),
      ...[[0.12, 0.04, 0.2, 0.34], [0.26, 0.04, 0.32, 0.3]].map(d => B(d, 'o', "Một thiếu nữ ngồi, đang suy nghĩ", [0.04, 0.16], { pal: 'paper' })),
      Y([[0.02, 0.04], [0.03, 0.24], [0.08, 0.3], [0.12, 0.24], [0.12, 0.04]], 'o', "Một bà lão gần đất xa trời: chúng ta đi về đâu?", [0.04, 0.16], { pal: 'paper' }), Y(ov(0.08, 0.06, 0.18, 0.07), 'o', "Một con chim trắng, ngậm một con thằn lằn", [0.05, 0.17], { pal: 'paper' }),
      Y([[0.2, 0.36], [0.2, 0.62], [0.17, 0.78], [0.2, 0.8], [0.24, 0.68], [0.28, 0.8], [0.31, 0.78], [0.28, 0.62], [0.28, 0.36]], 'b', "Tượng thần, hai tay giơ lên", [0.12, 0.25]),
      L([[0.96, 0.55], [0.7, 0.58], [0.5, 0.56], [0.3, 0.55], [0.06, 0.5]], 'r', "Thứ tự đọc, từ phải sang trái: sinh, sống, tử", [0.2, 0.8], { r: 0.04 })],
    marks: [['birth', [0.92, 0.22]], ['life', [0.5, 1.02]], ['death', [0.08, 0.36]], ['idol', [0.24, 0.86], 'axis']] });

  {
    // Mont Sainte-Victoire (the Philadelphia canvas): the mountain across the upper third, its peak right of centre and
    // a long slope to the left; below it the plain as a patchwork of colour planes, a few houses; patches of sky above
    const tiles = []; seed = 11;
    for (let i = 0; i < 48; i++) { const u0 = 0.02 + 0.96 * rand(), v0 = 0.02 + 0.52 * rand(); tiles.push(B([u0, v0, Math.min(u0 + 0.08, 0.98), v0 + 0.05], i % 3 ? 'o' : 'b', i % 3 ? "Một mảng màu: một mặt phẳng của vùng đất" : "Một mảng màu: xanh lam – xanh lục, một mặt phẳng trong bóng tối", [0.05 + 0.6 * i / 48, 0.1 + 0.6 * i / 48], { pal: i % 3 ? (i % 2 ? 'base' : 'paper') : 'blue' })); }
    for (let i = 0; i < 12; i++) { const u0 = 0.02 + 0.9 * rand(), v0 = 0.82 + 0.12 * rand(); tiles.push(B([u0, v0, u0 + 0.08, v0 + 0.04], i % 2 ? 'o' : 'b', "Một mảng trời, đặt như một mặt phẳng", [0.3 + 0.03 * i, 0.4 + 0.03 * i], { pal: i % 2 ? 'base' : 'blue' })); }
    for (const [u, v] of [[0.3, 0.42], [0.52, 0.36], [0.7, 0.46]]) tiles.push(B([u, v, u + 0.04, v + 0.035], 'o', "Một ngôi nhà, một khối lập phương màu đất vàng", [0.2, 0.3], { pal: 'paper' }));
    flat('victoire', { n: 125, red: { title: "Ngọn núi", sub: "Núi Sainte-Victoire, gần Aix-en-Provence" }, blue: { title: "Các mảng màu", sub: "các mặt phẳng tạo nên không gian" },
      items: [...tiles, Y([[0.0, 0.58], [0.2, 0.64], [0.4, 0.72], [0.56, 0.84], [0.62, 0.88], [0.7, 0.8], [0.84, 0.7], [1, 0.62], [1, 0.57], [0, 0.57]], 'r', "Núi Sainte-Victoire", [0.55, 0.7]),
        L([[0.4, 0.72], [0.6, 0.62]], 'r', "Một mặt phẳng của ngọn núi trong bóng tối", [0.6, 0.72], { pal: 'paper', r: 0.02 })],
      marks: [["ngọn núi", [0.62, 0.96]], ["các mặt phẳng màu", [0.2, 0.08], 'axis']] });
  }

  // Les Demoiselles d'Avignon: five women made of flat, angular planes in a shallow space of shattered curtains. At the
  // left one strides in profile, parting a curtain; two at the centre face us, arms raised behind their heads; at the right
  // one parts the curtain above, and one squats below with her back to us and her mask-face turned; fruit at the bottom
  flat('demoiselles', { n: 126, red: { title: "Những khuôn mặt như mặt nạ", sub: "hai nhân vật bên phải" }, blue: { title: "Những khuôn mặt kiểu Iberia", sub: "các nhân vật bên trái và ở giữa" },
    items: ({ ov }) => [Y([[0.18, 1], [0.28, 0.7], [0.4, 0.92], [0.5, 0.6], [0.64, 1]], 'o', "Tấm rèm xanh trắng vỡ vụn", [0, 0.1], { pal: 'dark' }), Y([[0.6, 0.0], [0.62, 0.5], [0.72, 0.44], [1, 0.6], [1, 0]], 'o', "Tấm rèm vỡ vụn phía sau nhân vật ngồi xổm", [0, 0.1], { pal: 'dark' }),
      Y([[0.03, 0.06], [0.08, 0.5], [0.06, 0.82], [0.14, 0.88], [0.2, 0.7], [0.18, 0.4], [0.22, 0.06], [0.14, 0.3]], 'o', "Nhân vật sải bước nhìn nghiêng, vén một tấm rèm", [0, 0.14], { pal: 'base' }),
      Y([[0.24, 0.08], [0.26, 0.4], [0.22, 0.66], [0.25, 0.8], [0.38, 0.8], [0.4, 0.62], [0.38, 0.36], [0.4, 0.08], [0.32, 0.3]], 'o', "Nhân vật quay mặt về phía chúng ta, hai tay giơ ra sau đầu", [0.02, 0.16], { pal: 'base' }),
      Y([[0.42, 0.1], [0.44, 0.42], [0.4, 0.66], [0.43, 0.82], [0.58, 0.82], [0.58, 0.62], [0.56, 0.4], [0.58, 0.1], [0.5, 0.36]], 'o', "Nhân vật quay mặt về phía chúng ta, hai tay giơ ra sau đầu", [0.04, 0.18], { pal: 'base' }),
      Y([[0.66, 0.44], [0.7, 0.7], [0.66, 0.9], [0.78, 0.96], [0.9, 0.86], [0.88, 0.6], [0.92, 0.44]], 'o', "Nhân vật đứng, vén tấm rèm, khuôn mặt như một chiếc mặt nạ", [0.06, 0.2], { pal: 'base' }),
      Y([[0.62, 0.06], [0.66, 0.3], [0.74, 0.42], [0.86, 0.38], [0.92, 0.2], [0.86, 0.06]], 'o', "Nhân vật ngồi xổm, quay lưng về phía ta, mặt ngoảnh lại nhìn ta", [0.08, 0.22], { pal: 'base' }),
      Y([[0.38, 0.0], [0.42, 0.12], [0.6, 0.12], [0.56, 0.0]], 'o', "Chiếc bàn nhô lên với bức tĩnh vật trái cây", [0.1, 0.24], { pal: 'dark' }), Y(ov(0.48, 0.09, 0.2, 0.08, 0.3), 'o', "Một lát dưa", [0.12, 0.26], { pal: 'paper' }),
      ...[[0.12, 0.86], [0.32, 0.84], [0.5, 0.84]].map(p => Y(ov(p[0], p[1], 0.16, 0.21), 'b', "Một khuôn mặt theo điêu khắc Iberia cổ: đôi mắt to, các mặt phẳng", [0.3, 0.45])),
      Y([[0.72, 0.82], [0.76, 0.98], [0.86, 0.96], [0.88, 0.8], [0.8, 0.72]], 'r', "Một khuôn mặt như mặt nạ châu Phi: dài, có rãnh", [0.5, 0.65]), Y([[0.74, 0.32], [0.76, 0.46], [0.86, 0.48], [0.88, 0.34], [0.8, 0.26]], 'r', "Một khuôn mặt như mặt nạ châu Phi, xoay trên thân", [0.5, 0.65])],
    marks: [["khuôn mặt như mặt nạ", [0.8, 1.04]], ["khuôn mặt kiểu Iberia", [0.3, 0.97], 'axis'], ['fruit', [0.48, 0.16], 'axis']] });

  // Klimt's Kiss: on a square of gold, the couple stands at the edge of a flowered meadow; he bends his head over hers,
  // she kneels with her face turned up, eyes closed; one golden robe wraps them, his patterned with black and white
  // rectangles, hers with circles and flowers; her bare feet curl over the meadow's edge
  {
    const its = [B([0, 0, 1, 1], 'o', "Phông nền lốm đốm vàng", [0, 0.06], { pal: 'base', depth: 0.02 }),
      Y([[0.1, 0], [0.12, 0.2], [0.3, 0.32], [0.56, 0.26], [0.72, 0.18], [0.76, 0.0]], 'o', "Đồng cỏ đầy hoa, kết thúc ở mép vách đá", [0, 0.1], { pal: 'paper' }),
      Y([[0.4, 0.9], [0.48, 0.98], [0.58, 0.94], [0.62, 0.7], [0.64, 0.42], [0.68, 0.2], [0.62, 0.15], [0.52, 0.22], [0.42, 0.36], [0.36, 0.62]], 'o', "Đôi tình nhân, được bọc trong một chiếc áo choàng vàng", [0.02, 0.14], { pal: 'paper' }),
      Y([[0.44, 0.82], [0.48, 0.92], [0.56, 0.9], [0.56, 0.8]], 'o', "Đầu ông, cúi xuống, đội vòng thường xuân", [0.08, 0.18], { pal: 'dark' }),
      Y([[0.5, 0.62], [0.54, 0.74], [0.62, 0.72], [0.6, 0.6]], 'o', "Gương mặt nàng, ngước lên, nhắm mắt", [0.1, 0.2], { pal: 'paper' }), L([[0.6, 0.17], [0.68, 0.12]], 'o', "Đôi chân trần của nàng, vắt qua mép", [0.1, 0.2], { pal: 'paper', r: 0.05 })];
    for (let i = 0; i < 12; i++) its.push(B([0.4 + 0.045 * (i % 3), 0.46 + 0.1 * Math.floor(i / 3), 0.43 + 0.045 * (i % 3), 0.52 + 0.1 * Math.floor(i / 3)], 'r', "Các hình chữ nhật đen và trắng trên áo choàng của người đàn ông", [0.2 + 0.02 * i, 0.3 + 0.02 * i], { pal: i % 2 ? 'red' : 'ink' }));
    for (let i = 0; i < 10; i++) its.push(P([0.53 + 0.04 * (i % 3), 0.24 + 0.08 * Math.floor(i / 3)], 'b', "Các hình tròn nhiều màu và những bông hoa trên áo choàng của người phụ nữ", [0.45 + 0.02 * i, 0.55 + 0.02 * i], { r: 0.09 }));
    flat('klimt', { n: 128, red: { title: "Người đàn ông", sub: "hình chữ nhật: họa tiết nam tính" }, blue: { title: "Người phụ nữ", sub: "hình tròn và hoa" }, items: its,
      marks: [['rectangles', [0.3, 0.8]], ['circles', [0.76, 0.36], 'axis'], ["nền vàng", [0.16, 0.6], 'axis'], ['meadow', [0.3, 0.12], 'axis']] });
  }

  // The Portuguese: a guitarist in a café dissolved into a grid of small shaded facets, browns and greys; the figure a
  // pyramid of planes, the guitar's sound hole and strings at its centre; stenciled letters and numbers laid flat on top
  flat('portuguese', { n: 130, red: { title: "Các chữ cái in bằng khuôn", sub: "những kí hiệu phẳng trên một bề mặt vỡ vụn" }, blue: { title: "Người chơi guitar", sub: "một kim tự tháp các mặt cắt" },
    items: () => { seed = 17; const fac = [];
      for (let i = 0; i < 22; i++) { const u = 0.05 + 0.9 * rand(), v = 0.05 + 0.9 * rand(), a = 0.04 + 0.06 * rand(); fac.push(Y([[u, v], [u + a, v + 0.02], [u + 0.02, v + a * 1.2]], 'o', "Một mặt nhỏ trong bóng tối", [0.02 * (i % 10), 0.15 + 0.02 * (i % 10)], { pal: i % 3 ? 'base' : 'dark' })); }
      return [...fac, ...[[[0, 0.2], [0.6, 1]], [[0.2, 0], [1, 0.8]], [[0, 0.6], [0.5, 0]], [[0.4, 1], [1, 0.3]], [[0.15, 1], [0.15, 0]], [[0.8, 1], [0.8, 0]], [[0, 0.45], [1, 0.45]]].map(d => L(d, 'o', "Các mặt phẳng nhiều mặt cắt: lưới của Lập thể phân tích", [0, 0.25], { pal: 'dark', r: 0.02 })),
        L([[0.25, 0.08], [0.5, 0.82], [0.75, 0.08], [0.25, 0.08]], 'b', "Nhân vật: một kim tự tháp các mặt phẳng", [0.25, 0.45]), P([0.5, 0.36], 'b', "Lỗ thoát âm của cây guitar", [0.35, 0.5], { r: 0.12 }),
        ...[0.46, 0.49, 0.52, 0.55].map(u => L([[u, 0.2], [u, 0.5]], 'b', "Dây đàn guitar", [0.4, 0.55], { r: 0.012 })),
        B([0.5, 0.86, 0.8, 0.9], 'r', "Các chữ cái in bằng khuôn: D BAL", [0.55, 0.65]), B([0.6, 0.76, 0.76, 0.8], 'r', "Các chữ cái in bằng khuôn: CO", [0.6, 0.7]), B([0.06, 0.56, 0.2, 0.6], 'r', "Các con số in bằng khuôn: 10,40", [0.65, 0.75])];
    },
    marks: [["D BAL", [0.65, 0.96]], ['10,40', [0.13, 0.66]], ['guitarist', [0.5, 0.04], 'axis']] });
  // Goldfish: a tabletop tipped up toward us, a bowl seen from the side, four red fish going round
  {
    const X = ST.goldfish;
    part(root, cyl(0.12, 1.1, 16), { pal: 'base', tone: 'lo', name: "Chân bàn", pos: [X, 0.55, 0] });
    const tg = asm('goldfish2', root, { title: "Mặt bàn và các cây cảnh", sub: "mặt bàn nhìn từ trên xuống, nghiêng về phía ta" });
    part(tg, cyl(1.5, 0.08, 40), { pal: 'blue', tone: 'mid', name: "Mặt bàn tròn, nghiêng lên", pos: [X, 1.15, 0], rot: [0.45, 0, 0], ex: [0, 0, 0.6] });
    for (let i = 0; i < 7; i++) { const a = -0.4 + 1.2 * Math.PI * i / 6; part(tg, new THREE.ConeGeometry(0.22, 1.2, 8), { pal: 'blue', tone: 'mid', name: "Cây cảnh và lá (màu xanh lục, màu bổ sung của con cá)", pos: [X + 2.2 * Math.cos(a), 0.6, -1.4 - 0.5 * Math.sin(a)], ex: [0, 0.5, 0] }); }
    const fg = asm('goldfish', root, { title: "Con cá vàng", sub: `${M.GOLDFISH.fish} con cá màu đỏ cam, bể cá nhìn từ bên cạnh` });
    const bowl = clear(part(fg, new THREE.CylinderGeometry(0.62, 0.55, 1.3, 32, 1, true), { pal: 'paper', tone: 'mid', name: "Bể thủy tinh, nhìn từ bên cạnh" }), 0.25); bowl.position.set(X, 1.9, 0); bowl.userData.home = bowl.position.clone();
    bowl.material.side = THREE.DoubleSide;
    const fish = Array.from({ length: M.GOLDFISH.fish }, (_, i) => { const m = part(fg, new THREE.SphereGeometry(0.13, 14, 10).scale(1.8, 0.8, 0.8), { pal: 'red', tone: 'hi', name: "Cá vàng" }); m.userData.home = null; return { m, i }; });
    labels.push(lab("con cá nhìn từ bên cạnh", () => V(X + 1.0, 2.8, 0)), lab("cái bàn nhìn từ trên xuống", () => V(X + 1.7, 1.3, 1.2), 'axis'));
    ups.push(s => { const u = U(s, 'goldfish'); for (const { m, i } of fish) { const a = TAU * ((i % 2 ? -1 : 1) * u * (1 + (i >> 1)) + i / 4); m.position.set(X + 0.35 * Math.cos(a), 1.55 + 0.18 * i, 0.35 * Math.sin(a)); m.rotation.y = -a + (i % 2 ? 0 : Math.PI); } });
  }

  {
    seed = 23; const its = [];
    for (let i = 0; i < 9; i++) { const a = [rand(), rand()], b = [rand(), rand()]; its.push(L([a, b], 'o', "Nét đen, vẽ nhanh", [0.03 * i, 0.03 * i + 0.12], { pal: 'ink', r: 0.02 })); }
    for (let i = 0; i < 6; i++) { const u0 = 0.05 + 0.8 * rand(), v0 = 0.05 + 0.8 * rand(); its.push(B([u0, v0, u0 + 0.1 + 0.08 * rand(), v0 + 0.08 + 0.1 * rand()], i % 2 ? 'r' : 'b', i % 2 ? "Một mảng đỏ bùng lên: một nốt nhạc vang" : "Một khoảng xanh lam: một nốt nhạc trầm", [0.3 + 0.07 * i, 0.38 + 0.07 * i], { rz: rand() - 0.5 })); }
    flat('kandinsky', { n: 132, red: { title: "Màu nóng", sub: "những nốt vang, tiến lại gần" }, blue: { title: "Màu lạnh", sub: "những nốt trầm, lùi ra xa" }, items: its,
      marks: [["màu sắc như âm nhạc", [0.5, 1.02]]],
      up: (u, els) => { els.forEach((e, i) => { if (e.m && stage(u, ...e.t) > 0.99) e.m.scale.setScalar(1 + 0.15 * Math.max(0, Math.sin(TAU * 8 * u + i))); }); } });
  }

  // Kirchner's Self-Portrait as a Soldier: the painter in the foreground in his blue uniform and cap, cigarette in his
  // mouth, blank-eyed, raising the bloody stump of his right hand; behind him a nude model and, at the right, a canvas
  flat('kirchner', { n: 133, red: { title: "Bàn tay bị cắt cụt", sub: "bàn tay cầm cọ vẽ, đã mất" }, blue: { title: "Bộ quân phục", sub: "của một người lính, với người nghệ sĩ nằm bên trong" },
    items: ({ ov }) => [B([0, 0, 1, 1], 'o', "Bức tường xưởng vẽ", [0, 0.08], { pal: 'base', depth: 0.02 }),
      Y([[0.6, 0.2], [0.58, 0.5], [0.62, 0.72], [0.7, 0.8], [0.78, 0.72], [0.8, 0.5], [0.84, 0.2]], 'o', "Một người mẫu khỏa thân phía sau ông", [0, 0.14], { pal: 'paper' }), Y(ov(0.71, 0.84, 0.22, 0.26), 'o', "Đầu người mẫu", [0, 0.14], { pal: 'paper' }),
      B([0.88, 0.18, 1.0, 0.74], 'o', "Một tấm toan chưa vẽ", [0, 0.14]),
      Y([[0.04, 0], [0.08, 0.5], [0.16, 0.66], [0.42, 0.66], [0.52, 0.5], [0.54, 0.0]], 'b', "Bộ quân phục của ông: người lính mà ông đã trở thành", [0.06, 0.2]),
      Y(ov(0.3, 0.8, 0.42, 0.52), 'o', "Khuôn mặt ông, dài và vàng", [0.1, 0.24], { pal: 'paper', lv: 0.07 }), Y([[0.16, 0.9], [0.18, 0.98], [0.42, 0.98], [0.44, 0.9]], 'b', "Chiếc mũ quân đội của ông", [0.12, 0.26]),
      ...[0.25, 0.35].map(u => P([u, 0.82], 'o', "Đôi mắt trống rỗng, không có con ngươi", [0.2, 0.3], { r: 0.06, pal: 'ink' })), L([[0.33, 0.7], [0.42, 0.66]], 'o', "Điếu thuốc", [0.2, 0.3], { pal: 'paper', r: 0.025 }),
      L([[0.46, 0.5], [0.56, 0.36], [0.62, 0.4]], 'b', "Cánh tay ông, giơ lên", [0.3, 0.4], { r: 0.09 }), Y(ov(0.64, 0.41, 0.17, 0.12, 0.5), 'r', "Cổ tay phải của ông bị cụt, đang chảy máu", [0.45, 0.55])],
    marks: [["phần cụt", [0.68, 0.5]], ['uniform', [0.3, 0.2], 'axis'], ['model', [0.71, 0.96], 'axis'], ['canvas', [0.94, 0.8], 'axis']] });
  flat('mondrian', { n: 136, red: { title: "Hình vuông đỏ", sub: "mảng lớn nhất" }, blue: { title: "Xanh lam và vàng", sub: "những mảng nhỏ cân bằng với nó" },
    items: [L([[0.3, 0], [0.3, 1]], 'o', "Nét đen", [0.02, 0.12], { pal: 'ink', r: 0.05 }), L([[0, 0.3], [1, 0.3]], 'o', "Nét đen", [0.06, 0.16], { pal: 'ink', r: 0.05 }), L([[0, 0.66], [0.3, 0.66]], 'o', "Nét đen", [0.1, 0.2], { pal: 'ink', r: 0.05 }),
      L([[0.9, 0], [0.9, 0.3]], 'o', "Nét đen", [0.12, 0.22], { pal: 'ink', r: 0.05 }), L([[0.9, 0.12], [1, 0.12]], 'o', "Nét đen", [0.14, 0.24], { pal: 'ink', r: 0.05 }),
      B([0.31, 0.31, 1, 1], 'r', "Đỏ: hình vuông lớn", [0.3, 0.45], { depth: 0.03 }), B([0, 0, 0.29, 0.29], 'b', "Xanh lam: hình vuông nhỏ", [0.45, 0.58], { depth: 0.03 }), B([0.91, 0, 1, 0.11], 'o', "Vàng: mảng nhỏ nhất", [0.55, 0.65], { depth: 0.03, pal: 'base' }),
      B([0, 0.31, 0.29, 0.65], 'o', "Mảng trắng", [0.25, 0.35], { depth: 0.02, pal: 'paper' }), B([0, 0.67, 0.29, 1], 'o', "Mảng trắng", [0.25, 0.35], { depth: 0.02, pal: 'paper' })],
    marks: [['red', [0.65, 0.66]], ['blue', [0.14, 0.14], 'axis'], ['yellow', [0.95, -0.05], 'axis']] });

  {
    // The Jungle: four tall figures packed among stalks of sugarcane, crescent-moon mask faces, small heads on long
    // bodies, huge hands and feet; one holds a pair of shears; the cane runs top to bottom, leaving no sky
    const its = [];
    for (let i = 0; i < 14; i++) its.push(L([[0.04 + 0.07 * i, 0], [0.06 + 0.07 * i, 1]], 'b', "Những thân cây mía", [0.02 * i, 0.02 * i + 0.15], { r: 0.035 }));
    for (let i = 0; i < 10; i++) its.push(Y([[0.08 * i + 0.02, 0.6 + 0.03 * (i % 3)], [0.08 * i + 0.12, 0.72 + 0.03 * (i % 3)], [0.08 * i + 0.06, 0.66 + 0.03 * (i % 3)]], 'b', "Lá mía", [0.1 + 0.02 * i, 0.25 + 0.02 * i]));
    [[0.14, 0.66], [0.38, 0.6], [0.64, 0.74], [0.86, 0.56]].forEach(([u, v], i) => {
      its.push(Y([[u - 0.07, 0.04], [u - 0.05, v - 0.3], [u - 0.03, v - 0.06], [u + 0.03, v - 0.06], [u + 0.06, v - 0.3], [u + 0.08, 0.04], [u + 0.01, v * 0.45]], 'o', "Một thân hình dài, nửa người nửa cây", [0.3 + 0.05 * i, 0.45 + 0.05 * i], { pal: i % 2 ? 'paper' : 'base' }));
      its.push(Y([[u - 0.1, 0.0], [u - 0.1, 0.06], [u - 0.02, 0.06], [u - 0.03, 0.0]], 'o', "Một bàn chân khổng lồ", [0.32 + 0.05 * i, 0.47 + 0.05 * i], { pal: 'paper' }), Y([[u + 0.06, v - 0.32], [u + 0.14, v - 0.26], [u + 0.12, v - 0.36]], 'o', "Một bàn tay khổng lồ", [0.32 + 0.05 * i, 0.47 + 0.05 * i], { pal: 'paper' }));
      its.push(Y([[u - 0.06, v + 0.02], [u - 0.02, v + 0.1], [u + 0.06, v + 0.08], [u + 0.01, v + 0.05], [u - 0.02, v - 0.02]], 'r', "Một khuôn mặt hình lưỡi liềm như mặt nạ: một orisha hay một vị thần linh của đồng mía", [0.4 + 0.05 * i, 0.5 + 0.05 * i]));
    });
    its.push(L([[0.92, 0.3], [0.98, 0.42]], 'o', "Một chiếc kéo lớn", [0.55, 0.65], { pal: 'ink', r: 0.03 }), L([[0.98, 0.3], [0.92, 0.42]], 'o', "Một chiếc kéo lớn", [0.55, 0.65], { pal: 'ink', r: 0.03 }));
    flat('jungle', { n: 142, red: { title: "Các hình", sub: "mặt như mặt nạ, nửa cây nửa người" }, blue: { title: "Cây mía", sub: "đồn điền đường, cây trồng thời thuộc địa của Cuba" }, items: its,
      marks: [["mặt nạ", [0.4, 0.86]], ['sugarcane', [0.5, 1.03], 'axis'], ['shears', [0.94, 0.48], 'axis']] });
  }
  // the House in New Castle County: a shingled gable house, and the flat arched screen standing in front of it
  {
    const X = ST.newcastle;
    ground(root, { at: [X, 0, 0], w: 11, d: 8, name: "Khu đất có rừng cây" });
    const hg = asm('newcastle2', root, { title: "Ngôi nhà phía sau", sub: "một đầu hồi rộng lợp ván, theo kiểu nhà trang trại và nhà kho của Mỹ" });
    part(hg, box(5.6, 1.8, 3.2, 0.03), { pal: 'blue', tone: 'lo', name: "Ngôi nhà: khung gỗ và vữa trát", pos: [X, 0.9, -0.4] });
    gable(hg, { at: [X, 1.8, -0.4], w: 6.0, d: 3.2, h: 1.3, pal: 'blue', name: "Mái đầu hồi lớn" });
    const sg = asm('newcastle', root, { title: "Tấm bình phong hình vòm", sub: "một mặt tiền phẳng, đặt cách xa ngôi nhà như một tấm biển" });
    const scr = new THREE.Group(); sg.add(scr); scr.position.set(X, 0, 1.3);
    for (let i = 0; i < 3; i++) arch(scr, { at: [-1.6 + 1.6 * i, 0, 0], w: 1.0, h: 1.5, t: 0.3, d: 0.12, pal: 'red', name: "Ô cửa vòm được khoét trên tấm bình phong" });
    part(scr, box(4.8, 0.9, 0.12, 0.02), { pal: 'red', tone: 'mid', name: "Phần bình phong phía trên các vòm", pos: [0, 2.3, 0] });
    labels.push(lab("bình phong hình vòm", () => V(X, 3.2, 1.4)), lab("ngôi nhà đầu hồi phía sau", () => V(X + 2.9, 3.0, -0.6), 'axis'));
    ups.push(s => { const u = U(s, 'newcastle'), t = smooth(0.2, 0.5, u) * (1 - smooth(0.8, 0.98, u)); scr.position.z = 1.3 + 1.4 * t; });
  }

  // ---------- 4.2 ----------
  // Goya, “And there’s nothing to be done”: a man bound to a post, blindfolded, sagging forward, fills the left of
  // centre; a corpse lies at his feet; behind him another prisoner at a post and a line of soldiers far off; the rifle
  // barrels of the firing squad push in from the right edge, their owners out of the picture
  flat('goya', { n: 106, red: { title: "Nạn nhân", sub: "bị trói vào một cây cột, bịt mắt" }, blue: { title: "Đội xử bắn", sub: "những khẩu súng trường từ mép tranh, không thấy mặt" },
    items: ({ ov }) => [Y([[0, 0], [0, 0.32], [0.4, 0.3], [1, 0.36], [1, 0]], 'o', "Mặt đất trơ trụi", [0, 0.1]),
      ...[0.5, 0.56, 0.62, 0.68, 0.74].map(v => L([[0.55, v], [0.98, v + 0.05]], 'o', "Nét ăn mòn tạo bóng: một bầu trời trống", [0, 0.1], { pal: 'base', r: 0.012, lift: 0.04 })),
      Y([[0.04, 0.04], [0.08, 0.12], [0.26, 0.16], [0.32, 0.1], [0.24, 0.04]], 'o', "Một thi thể đã bị bắn", [0, 0.14], { pal: 'paper' }),
      L([[0.18, 0.28], [0.18, 0.5]], 'o', "Một cây cột khác, một tù nhân khác, ở phía xa", [0.04, 0.16], { pal: 'dark', r: 0.03 }), Y(ov(0.18, 0.44, 0.12, 0.18), 'o', "Một cây cột khác, một tù nhân khác, ở phía xa", [0.04, 0.16], { pal: 'dark' }),
      ...[0.04, 0.07, 0.1, 0.13].map((u, i) => B([u, 0.3, u + 0.02, 0.4], 'o', "Những người lính, ở xa", [0.06 + 0.02 * i, 0.18 + 0.02 * i], { pal: 'ink' })),
      L([[0.46, 0.06], [0.46, 0.76]], 'o', "Cái cột", [0.05, 0.15], { pal: 'dark', r: 0.045 }),
      Y([[0.36, 0.08], [0.4, 0.3], [0.38, 0.5], [0.42, 0.62], [0.5, 0.62], [0.54, 0.46], [0.52, 0.28], [0.54, 0.08], [0.46, 0.2]], 'r', "Nạn nhân, bị trói vào cột, gục về phía trước", [0.1, 0.22]),
      Y(ov(0.45, 0.67, 0.17, 0.2), 'r', "Đầu ông, bị bịt mắt", [0.12, 0.24]), B([0.4, 0.66, 0.5, 0.7], 'o', "Dải bịt mắt", [0.2, 0.28], { pal: 'paper', lv: 0.2 }),
      ...[0.36, 0.42, 0.48, 0.54].map((v, i) => L([[1.02, v + 0.04], [0.66, v]], 'b', "Nòng súng trường", [0.3 + 0.06 * i, 0.4 + 0.06 * i], { r: 0.035 }))],
    marks: [['victim', [0.45, 0.82]], ['rifles', [0.84, 0.64], 'axis'], ["những người chết", [0.16, 0.2], 'axis']] });

  // The Oxbow: the view from Mount Holyoke split on a diagonal. At the left, the wild mountainside, its forest and a
  // storm-blasted tree under the retreating thunderstorm; at the right, the sunlit valley, cleared fields and the oxbow
  // loop of the Connecticut River; Cole himself small at his easel on the slope below
  flat('oxbow', { n: 109, red: { title: "Thung lũng đã có người định cư", sub: "những cánh đồng, dòng sông, khúc uốn hình móng ngựa" }, blue: { title: "Vùng hoang dã", sub: "cơn bão và cái cây gãy" },
    items: ({ circ }) => [Y([[0.4, 0.42], [1, 0.42], [1, 0.62], [0.7, 0.6], [0.4, 0.56]], 'o', "Những ngọn đồi xa", [0, 0.1], { pal: 'base' }),
      Y([[0, 0], [0, 0.72], [0.12, 0.66], [0.3, 0.42], [0.5, 0.18], [0.64, 0]], 'b', "Rừng hoang trên sườn núi", [0.05, 0.2]),
      L([[0.14, 0.4], [0.2, 0.62], [0.24, 0.72]], 'b', "Cái cây bị sét đánh", [0.12, 0.25], { r: 0.04 }), L([[0.2, 0.62], [0.28, 0.66]], 'b', "Cái cây bị sét đánh", [0.12, 0.25], { r: 0.03 }),
      Y([[0.48, 0.12], [0.52, 0.42], [1, 0.42], [1, 0.08]], 'r', "Cánh đồng và trang trại đã khai khẩn, trong ánh nắng", [0.3, 0.45], { pal: 'paper' }),
      ...[[0.6, 0.3, 0.7, 0.36], [0.74, 0.22, 0.86, 0.3], [0.86, 0.32, 0.96, 0.38]].map(d => B(d, 'r', "Một cánh đồng đã khai khẩn", [0.4, 0.55], { pal: 'base' })),
      L(circ(0.74, 0.28, 0.75, 20, 0.4, TAU - 0.2), 'r', "Khúc uốn hình móng ngựa của sông Connecticut", [0.25, 0.5], { r: 0.05 }),
      L([[0.06, 0.98], [0.62, 0.0]], 'o', "Đường chéo chia vùng hoang dã với vùng định cư", [0, 0.15], { pal: 'dark' }), P([0.4, 0.12], 'o', "Chính Cole, bên giá vẽ của ông", [0.5, 0.62], { r: 0.07, pal: 'ink' })],
    marks: [["khúc uốn hình móng ngựa", [0.74, 0.5]], ['wilderness', [0.12, 0.8], 'axis'], ["Cole bên giá vẽ", [0.4, 0.2], 'axis']] });
  {
    const F = FL.oxbow, clouds = [0, 1, 2].map(i => { const m = blk(F.G.b, F.pan, [0, 0, 0.24, 0.12], { pal: 'blue', name: "Mây bão, đang trôi đi" }); m.userData.home = null; return { m, i }; });
    ups.push(s => { const u = U(s, 'oxbow'); for (const { m, i } of clouds) m.position.copy(F.pan.P(0.12 + 0.2 * i + 0.06 * Math.sin(TAU * u + i), 0.84 + 0.04 * i, 0.1)); });
  }

  // Slave Ship: the setting sun a blazing vortex at the centre, its light down the sea; the ship far off at the left,
  // masts bare, heading into the storm; in the foreground at the right, a shackled leg sinking, chains, fish and gulls
  {
    const sh = flat('slaveship', { n: 111, red: { title: "Cảnh chết đuối", sub: "những chân tay bị cùm giữa sóng biển" }, blue: { title: "Con tàu", sub: "tiến thẳng vào cơn bão nhiệt đới" },
      items: ({ spiral, ov }) => [Y([[0, 0.5], [0, 1], [0.3, 1], [0.2, 0.7]], 'o', "Những đám mây giông sẫm", [0, 0.1], { pal: 'dark' }), Y([[0, 0], [0, 0.42], [0.3, 0.5], [0.6, 0.44], [1, 0.4], [1, 0]], 'o', "Biển cuộn sóng", [0, 0.1], { pal: 'base' }),
        Y([[0.44, 0.0], [0.48, 0.56], [0.56, 0.56], [0.62, 0.0]], 'o', "Ánh sáng mặt trời, một vệt sáng trải xuống các con sóng", [0.02, 0.12], { pal: 'paper' }),
        L(spiral(0.52, 0.62, 0.15, 1.4, 1.4), 'o', "Mặt trời, một xoáy ánh sáng và bão tố", [0.02, 0.3], { pal: 'paper', r: 0.04 }),
        Y([[0.1, 0.5], [0.12, 0.46], [0.26, 0.46], [0.28, 0.5]], 'b', "Thân tàu chở nô lệ", [0.1, 0.25]), ...[0.15, 0.2, 0.24].map(u => L([[u, 0.5], [u, 0.7]], 'b', "Các cột buồm của tàu, buồm đã cuộn", [0.12, 0.26], { r: 0.02 })),
        ...[[0.72, 0.12], [0.8, 0.2], [0.66, 0.06], [0.88, 0.1]].map((p, i) => Y([[p[0] - 0.02, p[1] - 0.04], [p[0] + 0.02, p[1] - 0.04], [p[0] + 0.03, p[1] + 0.06], [p[0], p[1] + 0.07]], 'r', "Một cẳng chân bị xích nhô trên mặt nước", [0.35 + 0.06 * i, 0.45 + 0.06 * i])),
        L([[0.7, 0.1], [0.78, 0.16], [0.86, 0.08]], 'r', "Xiềng xích", [0.5, 0.6], { pal: 'ink', r: 0.02 }),
        ...[[0.6, 0.16], [0.94, 0.22]].map((p, i) => Y(ov(p[0], p[1], 0.14, 0.06, 0.3), 'o', "Cá và hải âu, vây lại gần", [0.6 + 0.05 * i, 0.7 + 0.05 * i], { pal: 'dark' }))],
      marks: [["những người chết đuối", [0.78, 0.32]], ['ship', [0.19, 0.76], 'axis'], ["cơn bão nhiệt đới đang ập đến", [0.18, 0.96], 'axis'], ["mặt trời", [0.52, 0.8], 'axis']] });
    ups.push(s => { const u = U(s, 'slaveship'); sh.els.forEach((e, i) => { if (e.it.g === 'r' && e.m && stage(u, ...e.t) > 0.99) e.m.position.y = e.m.userData.home.y + 0.06 * Math.sin(TAU * 3 * u + i); }); });
  }

  // Olympia: she reclines on white sheets along the canvas, head at the left propped on pillows, a hand over her lap,
  // and looks straight out at us; behind her the dark wall and the edge of a screen; at the right the maid brings a
  // client's bouquet; at the foot of the bed a black cat arches its back
  {
    const ol = flat('olympia', { n: 115, red: { title: "ánh nhìn của Olympia", sub: "thẳng ra phía người xem" }, blue: { title: "Cô hầu gái", sub: "mang hoa của một vị khách" },
      items: ({ ov }) => [B([0.0, 0.3, 0.55, 1], 'o', "Một tấm rèm xanh lục sẫm", [0, 0.1], { pal: 'dark' }), B([0.55, 0.3, 1, 1], 'o', "Bức tường sẫm phía sau", [0, 0.1], { pal: 'dark' }),
        Y([[0, 0], [0, 0.3], [0.1, 0.36], [0.9, 0.32], [1, 0.26], [1, 0]], 'o', "Chiếc giường: ga trải giường trắng, một chiếc khăn choàng thêu", [0, 0.1], { pal: 'base' }),
        Y([[0.04, 0.32], [0.08, 0.5], [0.22, 0.52], [0.26, 0.36]], 'o', "Gối", [0.02, 0.12], { pal: 'paper' }),
        Y([[0.14, 0.46], [0.2, 0.52], [0.3, 0.5], [0.42, 0.44], [0.52, 0.42], [0.62, 0.38], [0.66, 0.33], [0.6, 0.31], [0.44, 0.33], [0.3, 0.36], [0.18, 0.4]], 'o', "Olympia, nằm dài: một kĩ nữ hiện đại", [0.04, 0.18], { pal: 'paper' }),
        Y(ov(0.2, 0.58, 0.2, 0.24), 'o', "Khuôn mặt nàng, một đóa lan cài trên tóc", [0.06, 0.2], { pal: 'paper' }),
        Y([[0.6, 0.3], [0.62, 0.62], [0.66, 0.74], [0.74, 0.74], [0.78, 0.6], [0.8, 0.3]], 'b', "Laure, cô hầu gái, mang hoa đến", [0.12, 0.26]), Y(ov(0.7, 0.8, 0.16, 0.2), 'b', "Đầu cô hầu gái, quấn khăn trùm đầu", [0.12, 0.26]),
        Y(ov(0.6, 0.58, 0.3, 0.22), 'b', "Bó hoa của một vị khách, gói trong giấy", [0.16, 0.28], { pal: 'paper' }),
        Y([[0.84, 0.34], [0.86, 0.44], [0.9, 0.46], [0.94, 0.4], [0.92, 0.34]], 'o', "Một con mèo đen, lưng cong lên (con chó của Titian thì ngủ)", [0.18, 0.3], { pal: 'ink' }),
        P([0.2, 0.6], 'r', "Đôi mắt nàng, nhìn thẳng vào người xem", [0.3, 0.4], { r: 0.07 })],
      marks: [["ánh nhìn của bà", [0.2, 0.74]], ['maid', [0.7, 0.92], 'axis'], ['cat', [0.89, 0.52], 'axis'], ['bouquet', [0.56, 0.66], 'axis']] });
    const gz = rod(ol.G.r, { r: 0.04, pal: 'red', name: "Ánh nhìn của Olympia, ra khỏi bức tranh và hướng về phía chúng ta" });
    ups.push(s => { const u = U(s, 'olympia'), t = stage(u, 0.35, 0.6), a = ol.pan.P(0.2, 0.6, 0.2); setRod(gz, a, a.clone().add(V(0.6 * t, -0.2 * t, 4 * t))); gz.visible = t > 0.01; });
  }
  // the Burghers of Calais: six men at ground level, as Rodin wanted, and the high plinth they were set on in 1895
  {
    const X = ST.burghers, H = M.BURGHERS.plinth;
    ground(root, { at: [X, 0, 0], w: 11, d: 8, name: "Quảng trường ở Calais" });
    const pg = asm('burghers2', root, { title: "Bệ", sub: `${M.BURGHERS.unveiled}: đặt lên cao, trái với ý muốn của Rodin` });
    const pl = part(pg, box(4.6, H, 3.4, 0.03), { pal: 'blue', tone: 'mid', name: "Bệ cao năm 1895", pos: [X, H / 2, 0] }); pl.userData.home = null;
    const fg = asm('burghers', root, { title: `${M.BURGHERS.men} công dân`, sub: `hiến dâng mạng sống cho Edward III, ${M.BURGHERS.siege}` });
    const grp = new THREE.Group(); grp.position.set(X, 0, 0); fg.add(grp);
    const SPOT = [[-1.5, -0.8, 0.4], [-0.4, -1.0, -0.3], [0.9, -0.7, 0.8], [1.6, 0.6, -1.2], [0.2, 0.9, 2.6], [-1.3, 0.7, 2.0]];
    const POSE = [{ head: 0.3, armL: 0.2 }, { armR: 1.4, foreR: 1.2, head: -0.2 }, { armL: 0.5, foreL: 0.9, armR: 0.5, foreR: 0.9, hip: 0.08 }, { armR: 1.0, foreR: 2.2, armL: 1.0, foreL: 2.2, head: 0.4 }, { armR: 1.1, foreR: 0.9, hip: -0.08 }, { head: -0.3, armL: 0.2, armR: 0.2 }];
    const WHO = ["Eustache de Saint-Pierre, người lớn tuổi nhất, cúi đầu", "Pierre de Wissant, quay người, giơ tay lên", "Jean d’Aire, cầm chìa khóa thành phố", "Andrieu d’Andres, ôm đầu trong hai tay", "Jean de Fiennes, dang rộng hai tay", "Jacques de Wissant, ngoái nhìn lại"];
    // each in a sackcloth robe to the ground, a rope round his neck, as Edward III demanded; Jean d'Aire carries the key
    SPOT.forEach(([x, z, r], i) => { const m = mannequin(grp, { at: [x, 0, z], s: 1.9, pal: 'red', name: `Thị dân ${i + 1}: ${WHO[i]}` }), k = m.k; m.group.rotation.y = r; pose(m, POSE[i]); m.neck.rotation.x = 0.35;
      const add = (j, geo, nm, pos) => { const p = part(j, geo, { pal: 'red', tone: 'mid', name: `Thị dân ${i + 1}: ${nm}`, pos }); p.userData.home = null; };
      add(m.pelvis, cyl(0.3 * k, 0.92 * k, 16, 0.19 * k), 'sackcloth robe, to the ground', [0, -0.5 * k, 0]);
      add(m.chest, cyl(0.22 * k, 0.5 * k, 16, 0.2 * k), 'sackcloth robe', [0, 0.25 * k, 0]);
      add(m.chest, new THREE.TorusGeometry(0.09 * k, 0.018 * k, 6, 16).rotateX(Math.PI / 2), 'the rope round his neck', [0, 0.56 * k, 0]);
      if (i === 2) add(m.chest, box(0.06 * k, 0.5 * k, 0.04 * k, 0.01), 'the great key of Calais', [0, 0.05 * k, 0.2 * k]); });
    let hi = 0;
    labels.push({ ...lab('', () => V(X + 3.2, 0.3, 2.8), 'board'), text: () => hi > 0.5 ? `${M.BURGHERS.unveiled}: trên một bệ cao` : "Ý muốn của Rodin: ngang tầm mặt đường" });
    ups.push(s => { const u = U(s, 'burghers'); hi = smooth(0.35, 0.5, u) * (1 - smooth(0.8, 0.95, u)); pl.scale.y = Math.max(hi, 1e-3); pl.position.y = H * hi / 2; pl.visible = hi > 0.01; grp.position.y = H * hi; });
  }

  {
    // Kollwitz's woodcut: Liebknecht laid out across the bottom in a white shroud, his head at the left; over him the
    // workers bend in a dense arc of grief, heads bowed, one leaning close over his face; the dedication runs along the top
    const its = [B([0, 0, 1, 1], 'o', "Nền tranh khắc gỗ đen", [0, 0.05], { pal: 'dark', depth: 0.02 }),
      Y([[0.08, 0.06], [0.06, 0.14], [0.2, 0.2], [0.9, 0.18], [0.94, 0.08]], 'r', "Liebknecht, nằm chết trong tấm vải liệm", [0.05, 0.2]), Y([[0.06, 0.14], [0.1, 0.22], [0.18, 0.22], [0.18, 0.12]], 'r', "Đầu ông, bên cạnh có một bông hoa đỏ", [0.05, 0.2])];
    [[0.12, 0.6, 0.24, 0.62], [0.26, 0.68, 0.36, 0.74], [0.4, 0.7, 0.48, 0.8], [0.52, 0.72, 0.6, 0.78], [0.66, 0.68, 0.74, 0.72], [0.82, 0.56, 0.86, 0.62]].forEach(([u0, v1, hu, hv], i) => {
      its.push(Y([[u0 - 0.06, 0.2], [u0 - 0.04, v1 - 0.12], [hu, v1], [u0 + 0.12, v1 - 0.04], [u0 + 0.14, 0.2]], 'b', "Một người công nhân, cúi xuống bên ông trong nỗi tiếc thương", [0.2 + 0.06 * i, 0.32 + 0.06 * i], { pal: i % 2 ? 'blue' : 'paper' }));
      its.push(Y([[hu - 0.05, v1 - 0.1], [hu - 0.04, v1 + 0.02], [hu + 0.05, v1 + 0.02], [hu + 0.06, v1 - 0.1]], 'b', "Một cái đầu cúi xuống", [0.22 + 0.06 * i, 0.34 + 0.06 * i], { pal: 'paper' })); });
    its.push(L([[0.14, 0.62], [0.12, 0.3]], 'b', "Một người công nhân cúi sát trên khuôn mặt ông", [0.6, 0.7], { pal: 'paper', r: 0.05 }), B([0.04, 0.9, 0.96, 0.96], 'o', "Dòng chữ khắc: “Người sống gửi người đã khuất. Để tưởng nhớ ngày 15 tháng 1 năm 1919”", [0.6, 0.75], { pal: 'paper' }));
    flat('kollwitz', { n: 134, red: { title: "Karl Liebknecht", sub: `bị giết năm ${M.KOLLWITZ.murdered}` }, blue: { title: "Những người đưa tang", sub: "những người công nhân, cúi xuống bên ông" }, items: its,
      marks: [["Liebknecht", [0.5, 0.26]], ['mourners', [0.5, 0.86], 'axis']] });
  }
  // Villa Savoye: the five points, one at a time
  {
    const X = ST.savoye, HP = 1.3;
    ground(root, { at: [X, 0, 0], w: 11, d: 10, name: "Bãi cỏ" });
    const pg = asm('savoye', root, { title: "Pilotis", sub: "những cột bê tông mảnh: khối nhà được nâng lên khỏi mặt đất" });
    const posts = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const m = part(pg, cyl(0.07, HP + 1.2, 12), { pal: 'red', tone: 'hi', name: "Piloti (cột bê tông cốt thép)", pos: [X - 2 + i, (HP + 1.2) / 2, -2 + j] }); m.userData.home = null; posts.push(m); }
    part(root, new THREE.CylinderGeometry(1.5, 1.5, HP, 32, 1, true, Math.PI * 0.5, Math.PI).translate(0, HP / 2, 0.2), { pal: 'paper', tone: 'lo', name: "Tầng trệt bằng kính uốn cong (theo bán kính quay vòng của xe hơi)", pos: [X, 0, 0] });
    const boxM = clear(part(root, box(4.6, 1.2, 4.6, 0.02), { pal: 'paper', tone: 'mid', name: "Tầng chính: những bức tường không chịu lực" }), 0.35); boxM.position.set(X, HP + 0.6, 0); boxM.userData.home = null;
    const wg = asm('savoye2', root, { title: "Cửa sổ băng ngang", sub: "một dải ngang chạy vòng quanh" });
    const win = [[0, 2.32, 4.62, 0.05], [0, -2.32, 4.62, 0.05], [2.32, 0, 0.05, 4.62], [-2.32, 0, 0.05, 4.62]].map(([x, z, w, d]) => { const m = part(wg, box(w, 0.4, d, 0.01), { pal: 'blue', tone: 'mid', name: "Cửa sổ băng ngang" }); m.position.set(X + x, HP + 0.65, z); m.userData.home = null; return m; });
    const roof = [part(root, new THREE.CylinderGeometry(0.9, 0.9, 0.9, 24, 1, true, 0, Math.PI * 1.2), { pal: 'paper', tone: 'mid', name: "Vườn trên mái: những bức tường chắn cong" }), part(root, box(2.2, 0.06, 2.2, 0.01), { pal: 'base', tone: 'lo', name: "Vườn mái" })];
    roof[0].position.set(X - 0.8, HP + 1.65, -0.8); roof[1].position.set(X + 0.8, HP + 1.23, 0.8); roof.forEach(m => { m.userData.home = null; m.material = m.material.clone(); m.material.side = THREE.DoubleSide; });
    let k = 0;
    labels.push({ ...lab('', () => V(X + 3.2, 0.3, 3.4), 'board'), text: () => `${k + 1}. ${M.FIVE[k]}` });
    ups.push(s => { const u = U(s, 'savoye'); k = Math.min(4, Math.floor(u / 0.18));
      const a = stage(u, 0.02, 0.12); posts.forEach(m => { m.scale.y = Math.max(a, 1e-3); m.position.y = (HP + 1.2) * a / 2; m.visible = a > 0.01; });
      grow(boxM, stage(u, 0.2, 0.3)); win.forEach(m => grow(m, stage(u, 0.56, 0.66))); roof.forEach(m => grow(m, stage(u, 0.74, 0.84))); });
  }

  {
    const sp = flat('stepanova', { n: 137, red: { title: "Vị lãnh tụ", sub: "một bức ảnh được cắt ra và đặt phía trên phần còn lại" }, blue: { title: "Công nhân và nhà máy", sub: "đám đông, nhà máy, các con số của kế hoạch" },
      items: [L([[0, 0.1], [1, 0.9]], 'o', "Một dải chéo: bố cục năng động của chủ nghĩa Kiến tạo (Constructivism)", [0, 0.15], { pal: 'dark', r: 0.05 })], marks: [['leader', [0.7, 0.95]], ['montage', [0.2, 0.06], 'axis']] });
    const cuts = [[0.55, 0.6, 0.92, 0.9, 'r', "Ảnh chụp vị lãnh tụ, đã cắt ra"], [0.05, 0.2, 0.45, 0.4, 'b', "Ảnh chụp một đám đông, đã cắt ra"], [0.4, 0.38, 0.7, 0.58, 'b', "Ảnh chụp một nhà máy, đã cắt ra"], [0.08, 0.52, 0.36, 0.7, 'b', "Ảnh chụp những người công nhân, đã cắt ra"], [0.6, 0.12, 0.95, 0.3, 'b', "Các con số in của kế hoạch"]]
      .map(([u0, v0, u1, v1, g, nm], i) => { const m = blk(g === 'r' ? sp.G.r : sp.G.b, sp.pan, [u0, v0, u1, v1], { pal: g === 'r' ? 'red' : 'blue', name: nm }); m.userData.home = null; return { m, c: [(u0 + u1) / 2, (v0 + v1) / 2], i }; });
    ups.push(s => { const u = U(s, 'stepanova'); for (const { m, c, i } of cuts) { const t = stage(u, 0.1 + 0.1 * i, 0.22 + 0.1 * i); m.position.copy(sp.pan.P(c[0] - 1.2 * (1 - t), c[1] - 0.6 * (1 - t), 0.12)); m.visible = t > 0.01; } });
  }

  // Object: a cup, saucer and spoon, and the fur that grows over them
  {
    const X = ST.fur, g0 = turntable(X, { r: 1.4 });
    const cg = asm('fur2', g0, { title: "Tách, đĩa lót, thìa", sub: "những vật dụng thường ngày từ một cửa hàng ở Paris" });
    part(cg, cyl(1.0, 0.06, 40), { pal: 'blue', tone: 'mid', name: "Đĩa lót", pos: [0, 0.05, 0] });
    const cup = part(cg, new THREE.CylinderGeometry(0.62, 0.45, 0.6, 32, 1, true), { pal: 'blue', tone: 'mid', name: "Tách trà", pos: [0, 0.4, 0] }); cup.material = cup.material.clone(); cup.material.side = THREE.DoubleSide;
    part(cg, box(1.1, 0.04, 0.14, 0.02), { pal: 'blue', tone: 'mid', name: "Thìa", pos: [0.55, 0.12, 0.7], rot: [0, 0.5, 0] });
    part(cg, new THREE.TorusGeometry(0.2, 0.05, 8, 20, Math.PI), { pal: 'blue', tone: 'mid', name: "Quai tách", pos: [0.62, 0.4, 0], rot: [0, 0, -Math.PI / 2] });
    const fg = asm('fur', g0, { title: "Lớp lông", sub: "của một con linh dương Trung Quốc, dán phủ lên mọi thứ" });
    const furs = [part(fg, cyl(1.04, 0.1, 40), { pal: 'red', tone: 'hi', name: "Lông trên chiếc đĩa lót", pos: [0, 0.06, 0] }), part(fg, new THREE.CylinderGeometry(0.67, 0.5, 0.62, 32, 1, true), { pal: 'red', tone: 'hi', name: "Lông trên chiếc tách", pos: [0, 0.4, 0] }), part(fg, box(1.14, 0.08, 0.18, 0.03), { pal: 'red', tone: 'hi', name: "Lông trên chiếc thìa", pos: [0.55, 0.13, 0.7], rot: [0, 0.5, 0] })];
    furs.push(part(fg, new THREE.TorusGeometry(0.2, 0.08, 8, 20, Math.PI), { pal: 'red', tone: 'hi', name: "Lông thú trên quai", pos: [0.62, 0.4, 0], rot: [0, 0, -Math.PI / 2] }));
    furs.forEach(m => { clear(m, 1); m.material.side = THREE.DoubleSide; });
    labels.push(lab('fur', () => V(X, 1.2, 0)), lab('teacup', () => V(X + 1.4, 0.7, 0.4), 'axis'));
    ups.push(s => { const u = U(s, 'fur'); g0.rotation.y = 0.5 * Math.sin(M.turn(s, 'fur')); const t = stage(u, 0.3, 0.5); furs.forEach(m => { opaq(m, t); m.visible = t > 0.01; }); });
  }

  // The Migration Series: sixty panels painted together, one colour at a time across all of them; panel 49 enlarged
  {
    const X = ST.migration, C = 10, R = M.MIGRATION.panels / C, pw = 0.55, ph = 0.42;
    part(root, box(C * (pw + 0.12) + 0.4, R * (ph + 0.14) + 0.4, 0.06, 0.02), { pal: 'board', tone: 'lo', name: "Bức tường xưởng vẽ", pos: [X - 1.4, 0.3 + R * (ph + 0.14) / 2, -0.1] });
    const bg = asm('migration2', root, { title: `${M.MIGRATION.panels} tấm bảng`, sub: "được vẽ cùng một lúc, hết màu này đến màu khác" });
    const pans = [];
    for (let k = 0; k < M.MIGRATION.panels; k++) {
      const x = X - 1.4 - (C - 1) * (pw + 0.12) / 2 + (k % C) * (pw + 0.12), y = 0.5 + (R - 1 - Math.floor(k / C)) * (ph + 0.14) + ph / 2;
      const is = k + 1 === M.MIGRATION.n;
      part(is ? root : bg, box(pw, ph, 0.04, 0.01), { pal: is ? 'red' : 'paper', tone: 'mid', name: `Tấm ${k + 1}`, pos: [x, y, 0] });
      const c = part(bg, box(pw * 0.9, ph * 0.3, 0.03, 0.01), { pal: 'blue', tone: 'lo', name: "Màu đang được phủ lên mọi tấm bảng", pos: [x, y - ph * 0.2, 0.04] }); c.userData.home = null; pans.push({ c, x });
    }
    const rg = asm('migration', root, { title: `Tấm ${M.MIGRATION.n}`, sub: "một phòng ăn bị chia cắt bởi một sợi dây thừng" });
    const pan = panel(rg, { at: [X + 5.4, 0.2, 0], w: 3.2, h: 3.6, frame: 0.06, name: `Tấm ${M.MIGRATION.n}` });
    const rope = guide(rg, pan, [0.5, 0.0], [0.5, 1.0], { pal: 'red', r: 0.05, name: "Sợi dây thừng chia đôi căn phòng" });
    blk(rg, pan, [0.08, 0.1, 0.42, 0.6], { pal: 'base', name: "Thực khách da trắng, ở một bên" }); blk(rg, pan, [0.58, 0.1, 0.92, 0.6], { pal: 'base', name: "Thực khách da đen, ở bên kia" });
    labels.push(lab(`panel ${M.MIGRATION.n}`, () => pan.P(0.5, 1.08, 0.2)), lab("sợi dây thừng", () => pan.P(0.5, 0.75, 0.3), 'axis'), lab(`cả ${M.MIGRATION.panels} tấm bảng, mỗi lần một màu`, () => V(X - 1.4, 0.55 + R * (ph + 0.14) + 0.3, 0), 'axis'));
    ups.push(s => { const u = U(s, 'migration'), f = u * M.MIGRATION.colors; for (const { c, x } of pans) { const own = M.frac(f) > (x - (X - 4.4)) / 6.5 ? 1 : 0; c.scale.set(Math.max((Math.floor(f) + own) / M.MIGRATION.colors, 1e-3), 1, 1); } rope.visible = true; });
  }

  {
    const its = [];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) its.push(B([i / 8, j / 2, (i + 1) / 8 - 0.004, (j + 1) / 2 - 0.006], 'o', "Một giornata: mảng vữa ướt hoàn thành trong một ngày", [0.02 + 0.03 * (2 * i + j), 0.06 + 0.03 * (2 * i + j)], { pal: 'paper', depth: 0.02 }));
    its.push(B([0.03, 0.1, 0.3, 0.8], 'o', "Cuộc chinh phục và thời kì thuộc địa, ở bên trái", [0.55, 0.65], { depth: 0.03 }), B([0.62, 0.1, 0.97, 0.8], 'o', "Cuộc Cải cách, thời kì Porfiriato và Cách mạng, ở bên phải", [0.55, 0.65], { depth: 0.03 }));
    its.push(B([0.46, 0.1, 0.54, 0.86], 'r', "La Catrina, một bộ xương thanh lịch", [0.6, 0.72]), B([0.4, 0.1, 0.45, 0.48], 'b', "Rivera lúc còn là cậu bé, nắm tay bà, với Frida Kahlo đứng phía sau", [0.65, 0.76]), B([0.55, 0.1, 0.61, 0.8], 'b', "José Guadalupe Posada, người đã vẽ La Catrina", [0.65, 0.76]));
    flat('alameda', { n: 143, red: { title: "La Catrina", sub: "cái chết trong bộ y phục đẹp, ở chính giữa" }, blue: { title: "Rivera, Kahlo, Posada", sub: "“gia đình nghệ thuật” của chính họa sĩ" }, items: its,
      marks: [["La Catrina", [0.5, 0.94]], ["Rivera lúc còn là cậu bé", [0.4, 0.55], 'axis'], ['giornate', [0.06, 1.08], 'axis']] });
  }

  // Fountain: the urinal turned from the wall onto its back, signed
  {
    const X = ST.fountain, g0 = turntable(X, { r: 1.4 });
    const wg = asm('fountain2', root, { title: "Bức tường mà nó được làm ra để đặt vào", sub: "một thiết bị vệ sinh, treo bằng mặt lưng" });
    const wall = clear(part(wg, box(2.6, 2.4, 0.08, 0.02), { pal: 'blue', tone: 'lo', name: "Một bức tường nhà vệ sinh (nơi thiết bị này vốn thuộc về)", pos: [X, 1.4, -0.9] }), 0.35);
    const fg = asm('fountain', g0, { title: work(144).title, sub: `được kí “R. Mutt ${M.FOUNTAIN.first}”` });
    const ob = new THREE.Group(); fg.add(ob); ob.position.set(0, 0.7, 0);
    part(ob, new THREE.SphereGeometry(0.5, 32, 16, 0, TAU, 0, Math.PI / 2).scale(1, 0.9, 1.3).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Sứ vệ sinh tráng men: một chiếc bồn tiểu Bedfordshire, thân tròn", pos: [0, 0, -0.3] });
    part(ob, box(0.9, 1.2, 0.12, 0.05), { pal: 'paper', tone: 'mid', name: "Mặt lưng phẳng để treo lên tường", pos: [0, 0, -0.36] });
    part(ob, cyl(0.06, 0.2, 12).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Cửa nối ống xả nước", pos: [0, 0.62, -0.1] });
    for (let i = 0; i < 5; i++) part(ob, cyl(0.025, 0.02, 8).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "Lỗ thoát nước", pos: [-0.1 + 0.05 * i, -0.3, 0.11] });
    part(ob, new THREE.SphereGeometry(0.3, 24, 12, 0, TAU, 0, Math.PI / 2).scale(1, 0.25, 1.2).rotateX(Math.PI / 2), { pal: 'base', tone: 'mid', name: "Cái bồn", pos: [0, 0.08, 0.1] });
    const sig = part(ob, box(0.45, 0.1, 0.04, 0.01), { pal: 'red', tone: 'hi', name: `Chữ kí: R. Mutt ${M.FOUNTAIN.first}`, pos: [-0.22, -0.48, -0.03] });
    labels.push(lab("R. Mutt 1917", () => sig.getWorldPosition(T1).add(V(0, 0.35, 0.3))), lab("như khi được lắp đặt: trên tường", () => V(X, 2.8, -0.9), 'axis'));
    ups.push(s => { const u = U(s, 'fountain'), t = smooth(0.15, 0.4, u) * (1 - smooth(0.8, 0.98, u)); ob.rotation.x = -Math.PI / 2 * t; ob.position.y = 0.7 - 0.25 * t; opaq(wall, 0.35 * (1 - t) + 0.05); g0.rotation.y = 0.4 * Math.sin(M.turn(s, 'fountain')); });
  }

  {
    seed = 41; const its = [Y([[0.2, 0.02], [0.24, 0.3], [0.22, 0.6], [0.32, 0.86], [0.7, 0.86], [0.78, 0.6], [0.76, 0.3], [0.82, 0.02], [0.6, 0.12], [0.4, 0.12]], 'o', "Người phụ nữ ngồi: một thân hình khổng lồ nhìn chính diện, hai chân dạng ra", [0.02, 0.14], { pal: 'base' }), Y([[0.4, 0.66], [0.38, 0.86], [0.64, 0.86], [0.62, 0.66]], 'o', "Đầu bà", [0.04, 0.16], { pal: 'paper' }), P([0.42, 0.78], 'o', "Đôi mắt trợn trừng", [0.1, 0.2], { r: 0.12, pal: 'ink' }), P([0.6, 0.78], 'o', "Đôi mắt trợn trừng", [0.1, 0.2], { r: 0.12, pal: 'ink' }), B([0.42, 0.62, 0.62, 0.68], 'r', "Một nụ cười nhe răng", [0.15, 0.3]), B([0.3, 0.3, 0.72, 0.56], 'o', "Bộ ngực và đôi vai khổng lồ", [0.05, 0.2], { pal: 'paper' })];
    for (let i = 0; i < 14; i++) { const cl = x => Math.min(Math.max(x, 0.05), 0.95), a = [cl(rand()), cl(rand())], b = [cl(a[0] + 0.3 * (rand() - 0.5)), cl(a[1] + 0.3 * (rand() - 0.5))]; its.push(L([a, b], i % 3 ? 'b' : 'r', i % 3 ? "Một nét vẽ mang tính cử chỉ, được nạo đi rồi vẽ lại" : "Một nét chém màu đỏ", [0.2 + 0.04 * i, 0.26 + 0.04 * i], { r: 0.05 })); }
    flat('woman', { n: 145, red: { title: "Nụ cười nhe răng và những nét chém", sub: "cử chỉ như bạo lực" }, blue: { title: "Bề mặt được vẽ đi vẽ lại", sub: "những nét cọ được phủ lên rồi nạo đi suốt hai năm" }, items: its,
      marks: [["nụ cười nhe răng", [0.52, 0.56]], ['strokes', [0.1, 0.95], 'axis']] });
  }

  // Lipstick: a lipstick on a tank's tracks, rising
  {
    const X = ST.lipstick;
    ground(root, { at: [X, 0, 0], w: 9, d: 7, name: "Quảng trường Beinecke, Yale" });
    const tg = asm('lipstick2', root, { title: "Bánh xích", sub: "bánh xích của xe tăng: chiến tranh ẩn dưới thỏi son" });
    for (const sz of [-1, 1]) { part(tg, box(3.6, 0.6, 0.6, 0.25), { pal: 'blue', tone: 'mid', name: "Bánh xích", pos: [X, 0.3, sz * 0.9], ex: [0, 0, sz * 0.6] }); for (let i = 0; i < 5; i++) part(tg, cyl(0.24, 0.62, 16).rotateX(Math.PI / 2), { pal: 'blue', tone: 'lo', name: "Bánh xe", pos: [X - 1.4 + 0.7 * i, 0.3, sz * 0.9], ex: [0, 0, sz * 0.6] }); }
    part(tg, box(3.2, 0.3, 1.6, 0.03), { pal: 'blue', tone: 'mid', name: "Bệ quay", pos: [X, 0.75, 0] });
    const lg = asm('lipstick', root, { title: "Thỏi son", sub: `đang trồi lên: đầu son bơm hơi năm ${M.LIPSTICK.installed}, bằng thép năm ${M.LIPSTICK.remade}` });
    part(lg, cyl(0.55, 1.0, 32), { pal: 'paper', tone: 'mid', name: "Vỏ thỏi son", pos: [X, 1.4, 0] });
    const tube = part(lg, cyl(0.4, 1, 32), { pal: 'red', tone: 'hi', name: "Thỏi son, đang trồi lên" }); tube.userData.home = null;
    const tip = part(lg, new THREE.SphereGeometry(0.4, 24, 14, 0, TAU, 0, Math.PI / 2), { pal: 'red', tone: 'hi', name: "Đầu son (lúc đầu là một đầu bằng nhựa vinyl bơm hơi, và bị xẹp)" }); tip.userData.home = null;
    labels.push(lab('lipstick', () => tip.getWorldPosition(T1).add(V(0.9, 0.3, 0))), lab("bánh xích xe tăng", () => V(X - 1.8, 0.9, 1.4), 'axis'));
    ups.push(s => { const u = U(s, 'lipstick'), h = 0.2 + 3.0 * smooth(0.1, 0.5, u) * (1 - smooth(0.8, 0.98, u)); tube.scale.y = h; tube.position.set(X, 1.9 + h / 2, 0); const inf = 0.75 + 0.25 * Math.sin(TAU * 2 * u); tip.scale.set(1, inf, 1); tip.position.set(X, 1.9 + h, 0); });
  }

  // ---------- 4.3 ----------
  // the daguerreotype: light from the still life, through the lens, onto a silvered plate
  {
    const X = ST.daguerre;
    ground(root, { at: [X, 0, 0], w: 9, d: 6, name: "Bàn xưởng" });
    const og = asm('daguerre2', root, { title: "Bức tĩnh vật", sub: "tượng thạch cao và đồ vật: chúng không thể cử động trong lúc phơi sáng lâu" });
    part(og, new THREE.SphereGeometry(0.4, 20, 14), { pal: 'blue', tone: 'mid', name: "Tượng đúc thạch cao (đầu một thiên thần nhỏ)", pos: [X - 3, 0.4, -0.3], ex: [0, 0.4, 0] });
    part(og, box(0.6, 1.0, 0.5, 0.05), { pal: 'blue', tone: 'mid', name: "Chai bọc liễu gai", pos: [X - 2.3, 0.5, 0.5], ex: [0, 0.4, 0] });
    part(og, cyl(0.3, 0.8, 20, 0.2), { pal: 'blue', tone: 'mid', name: "Phù điêu thạch cao và khung", pos: [X - 3.4, 0.4, 0.6], ex: [0, 0.4, 0] });
    const cg = asm('daguerre', root, { title: "Máy ảnh và tấm bản", sub: "một tấm đồng mạ bạc được làm nhạy sáng bằng iodine" });
    part(cg, box(1.6, 1.1, 1.1, 0.04), { pal: 'paper', tone: 'mid', name: "Máy ảnh (một chiếc hộp kín sáng)", pos: [X + 1.6, 0.75, 0] });
    part(cg, cyl(0.22, 0.4, 20).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Ống kính", pos: [X + 0.6, 0.75, 0] });
    const plateM = part(cg, box(0.04, 0.8, 0.8, 0.01), { pal: 'red', tone: 'hi', name: "Tấm đồng mạ bạc", pos: [X + 2.35, 0.75, 0], ex: [0.8, 0, 0] });
    const SRC = [[X - 3, 0.6, -0.3], [X - 2.3, 0.95, 0.5], [X - 3.4, 0.2, 0.6]], lens = V(X + 0.6, 0.75, 0);
    const rays = SRC.flatMap(p => { const a = V(...p), b = lens.clone().add(lens.clone().sub(a).multiplyScalar(1.75 / (lens.x - a.x))); return [[a, lens], [lens, b]].map(([p0, p1]) => ({ m: rod(cg, { r: 0.02, pal: 'red', name: "Tia sáng (hình ảnh hiện lên bị lộn ngược)" }), p0, p1 })); });
    labels.push(lab('plate', () => V(X + 2.4, 1.6, 0)), lab('lens', () => V(X + 0.6, 1.3, 0), 'axis'), lab("tĩnh vật", () => V(X - 2.9, 1.4, 0), 'axis'));
    ups.push(s => { const u = U(s, 'daguerre'); rays.forEach(({ m, p0, p1 }, i) => { const t = stage(u, 0.1 + 0.15 * (i % 2), 0.25 + 0.15 * (i % 2)); m.visible = t > 0.01; if (m.visible) setRod(m, p0, p0.clone().lerp(p1, t)); }); });
  }

  // Nadar in his balloon over a city where every building says PHOTOGRAPHIE
  {
    const X = ST.nadar;
    ground(root, { at: [X, 0, 0], w: 11, d: 9, name: "Paris" });
    const sg = asm('nadar', root, { title: "“Photographie”", sub: "tấm biển trên mọi tòa nhà ở Paris" });
    seed = 5;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const h = 0.6 + 0.8 * rand(), x = X - 4 + 1.6 * i, z = -3 + 1.5 * j; part(root, box(1.2, h, 1.1, 0.03), { pal: 'paper', tone: 'lo', name: "Một tòa nhà", pos: [x, h / 2, z] }); part(sg, box(1.0, 0.18, 0.04, 0.01), { pal: 'red', tone: 'mid', name: "Biển: PHOTOGRAPHIE", pos: [x, h - 0.15, z + 0.57], ex: [0, 0.4, 0] }); }
    const bg = asm('nadar2', root, { title: "Khinh khí cầu của Nadar", sub: "nâng nhiếp ảnh lên “tầm cao của nghệ thuật”" });
    const bal = new THREE.Group(); bg.add(bal);
    part(bal, new THREE.SphereGeometry(1.2, 28, 18).scale(1, 1.15, 1), { pal: 'blue', tone: 'mid', name: "Bóng bay" });
    part(bal, box(0.6, 0.4, 0.6, 0.05), { pal: 'blue', tone: 'mid', name: "Giỏ khinh khí cầu, với Nadar và chiếc máy ảnh của ông", pos: [0, -2.0, 0] });
    for (const [x, z] of [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]]) { const r = rod(bal, { r: 0.015, pal: 'dark', name: "Dây" }); setRod(r, V(x, -1.8, z), V(x * 3, -0.8, z * 3)); }
    labels.push(lab('PHOTOGRAPHIE', () => V(X + 3, 1.9, 3.8)), lab('balloon', () => bal.getWorldPosition(T1).add(V(1.6, 0.4, 0)), 'axis'));
    ups.push(s => { const u = U(s, 'nadar'); bal.position.set(X - 1 + 2 * Math.sin(TAU * u), 4.6 + 0.8 * Math.sin(TAU * u * 2), 0.5); });
  }

  // Muybridge: the horse runs past twelve cameras, each firing as it breaks a thread
  {
    const X = ST.muybridge, N = M.MUYBRIDGE.cameras, x0 = X - 6, x1 = X + 6;
    ground(root, { at: [X, 0, 0], w: 15, d: 6, name: "Đường đua ở Palo Alto" });
    part(root, box(14, 1.6, 0.1, 0.02), { pal: 'board', tone: 'lo', name: "Một phông nền trắng, kẻ các đường", pos: [X, 0.8, -1.2] });
    const cg = asm('muybridge2', root, { title: `${N} máy ảnh`, sub: "mỗi máy được kích hoạt bởi một sợi dây giăng ngang đường đua" });
    const cams = Array.from({ length: N }, (_, i) => { const x = x0 + 0.5 + (x1 - x0 - 1) * i / (N - 1); part(cg, box(0.4, 0.4, 0.4, 0.04), { pal: 'blue', tone: 'mid', name: "Máy ảnh", pos: [x, 0.8, 2.2] }); const th = rod(cg, { r: 0.008, pal: 'dark', name: "Sợi dây giăng ngang đường đua" }); setRod(th, V(x, 0.5, 2.0), V(x, 0.5, -1.1));
      const f = part(cg, box(0.5, 0.36, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "Một khung hình, phơi sáng trong một phần nhỏ của giây", pos: [x, 2.6, -1.2] }); f.userData.home = null; return { x, f }; });
    const hg = asm('muybridge', root, { title: "Con ngựa đang phi nước đại", sub: "cả bốn móng đều rời khỏi mặt đất, co lại dưới thân" });
    const horse = new THREE.Group(); hg.add(horse);
    part(horse, box(1.5, 0.5, 0.45, 0.2), { pal: 'red', tone: 'hi', name: "Thân ngựa" });
    part(horse, box(0.25, 0.7, 0.3, 0.08), { pal: 'red', tone: 'hi', name: "Cổ và đầu", pos: [0.85, 0.3, 0], rot: [0, 0, -0.6] });
    const legs = [[0.55, 0], [0.45, 0.5], [-0.55, 0.25], [-0.65, 0.75]].map(([lx, ph]) => ({ lx, ph, m: rod(horse, { r: 0.05, pal: 'red', name: "Chân" }) }));
    labels.push(lab("móng guốc rời khỏi mặt đất", () => horse.position.clone().add(V(0, 1.3, 0))), lab(`${N} cameras`, () => V(x1 + 0.2, 1.4, 2.2), 'axis'));
    ups.push(s => { const u = U(s, 'muybridge'), x = x0 + (x1 - x0) * u, gait = TAU * 6 * u;
      horse.position.set(x, 1.2 + 0.12 * Math.sin(2 * gait), 0.4);
      for (const l of legs) { const a = 0.6 * Math.sin(gait + TAU * l.ph), gather = Math.max(0, Math.cos(gait)) * 0.3; setRod(l.m, V(l.lx, -0.15, 0), V(l.lx + 0.75 * Math.sin(a) * (1 - gather), -0.15 - 0.85 * Math.cos(a) * (1 - 0.5 * gather), 0)); }
      for (const c of cams) grow(c.f, x > c.x ? 1 : 0); });
  }

  // Carson, Pirie, Scott: the steel frame rises floor by floor; the skin and the Chicago windows follow; ornament at the base
  {
    const X = ST.carson, F = M.CARSON.floors, FH = 0.45, Wd = 6, D = 2.6, bays = 6;
    ground(root, { at: [X, 0, 0], w: 11, d: 7, name: "Phố State, Chicago" });
    const fg = asm('carson', root, { title: "Khung thép", sub: `${F} tầng cột và dầm thép: khung chịu toàn bộ trọng lượng` });
    const sk = asm('carson2', root, { title: "Phần trang trí bằng gang", sub: "phía trên cửa kính các cửa hàng và lối vào ở góc phố" });
    const floors = [];
    for (let f = 0; f < F; f++) {
      const y = f * FH, parts = [];
      for (let i = 0; i <= bays; i++) for (const z of [-D / 2, D / 2]) { const m = part(fg, box(0.08, FH, 0.08, 0.01), { pal: 'red', tone: 'hi', name: "Cột thép", pos: [X - Wd / 2 + Wd * i / bays, y + FH / 2, z] }); parts.push(m); }
      parts.push(part(fg, box(Wd, 0.06, 0.08, 0.01), { pal: 'red', tone: 'hi', name: "Dầm thép", pos: [X, y + FH, D / 2] }));
      const skin = [];
      for (let i = 0; i < bays; i++) { skin.push(part(root, box(Wd / bays - 0.12, FH * 0.55, 0.04, 0.01), { pal: 'board', tone: 'lo', name: "Cửa sổ Chicago: một ô kính cố định rộng nằm giữa hai khung cửa mở được", pos: [X - Wd / 2 + Wd * (i + 0.5) / bays, y + FH * 0.5, D / 2 + 0.06] })); }
      skin.push(part(root, box(Wd, FH * 0.3, 0.05, 0.01), { pal: 'paper', tone: 'mid', name: "Lớp ốp đất nung trắng", pos: [X, y + FH * 0.88, D / 2 + 0.07] }));
      if (f < 2) skin.push(part(sk, box(Wd + 0.1, FH * 0.92, 0.06, 0.01), { pal: 'blue', tone: 'mid', name: "Phần trang trí bằng gang, các họa tiết thực vật theo phong cách của Sullivan", pos: [X, y + FH / 2, D / 2 + 0.11], ex: [0, 0, 0.6] }));
      floors.push({ parts, skin });
    }
    const corner = part(root, cyl(0.7, 1, 24), { pal: 'paper', tone: 'mid', name: "Tháp góc tròn phía trên lối vào" }); corner.userData.home = null;
    let k = 0;
    labels.push(lab("khung thép", () => V(X - Wd / 2 - 0.4, FH * Math.max(k, 1), D / 2)), lab("phần trang trí bằng gang", () => V(X, -0.3, D / 2 + 0.6), 'axis'), lab("Cửa sổ Chicago", () => V(X + 1, FH * Math.max(k - 3, 1), D / 2 + 0.4), 'axis'));
    ups.push(s => { const u = U(s, 'carson'), a = stage(u, 0.05, 0.55) * F, b = stage(u, 0.2, 0.7) * F; k = Math.round(a);
      floors.forEach((fl, f) => { fl.parts.forEach(m => { m.visible = a > f; }); fl.skin.forEach(m => { m.visible = b > f; }); });
      corner.visible = b > 0.1; corner.scale.y = Math.max(b * FH, 1e-3); corner.position.set(X + Wd / 2 + 0.2, b * FH / 2, D / 2 - 0.2); });
  }

  // The Steerage: a crowded lower deck below, a crowded upper deck above, and between them the white gangway slicing
  // across; a slanting mast at the upper left, an iron stair at the right, a straw boater looking down from the rail
  flat('steerage', { n: 127, red: { title: "Cầu thang lên tàu", sub: "một đường chéo chia đôi con tàu" }, blue: { title: "Boong trên", sub: "hành khách nhìn xuống" },
    items: () => { seed = 29; const low = [], up = [];
      for (let i = 0; i < 26; i++) low.push(P([0.04 + 0.92 * rand(), 0.06 + 0.4 * rand()], 'o', "Hành khách khoang hạng bét: phụ nữ quàng khăn choàng, đàn ông đội mũ lưỡi trai", [0.05, 0.18], { r: 0.08 + 0.04 * rand(), pal: i % 3 ? 'base' : 'paper' }));
      for (let i = 0; i < 14; i++) up.push(P([0.2 + 0.7 * rand(), 0.74 + 0.1 * rand()], 'b', "Hành khách boong trên, tựa vào lan can", [0.5, 0.62], { r: 0.08 + 0.03 * rand() }));
      return [B([0, 0, 1, 0.52], 'o', "Boong dưới", [0, 0.12], { pal: 'dark', depth: 0.02 }), B([0, 0.68, 1, 1], 'o', "Boong trên", [0, 0.12], { pal: 'base', depth: 0.02 }), ...low,
        Y([[0, 0.54], [1, 0.64], [1, 0.7], [0, 0.6]], 'r', "Cầu thang lên tàu, cắt ngang bức ảnh", [0.2, 0.4]), L([[0.18, 0.7], [0.34, 1.0]], 'r', "Một cột buồm nghiêng", [0.35, 0.5], { r: 0.04 }),
        ...[0, 1, 2, 3, 4].map(i => L([[0.8 + 0.03 * i, 0.06 + 0.1 * i], [0.88 + 0.03 * i, 0.06 + 0.1 * i]], 'r', "Một cầu thang sắt", [0.4, 0.55], { r: 0.02 })), L([[0.8, 0.06], [0.92, 0.52]], 'r', "Một cầu thang sắt", [0.4, 0.55], { r: 0.03 }),
        L([[0.18, 0.72], [1, 0.76]], 'b', "Lan can boong trên", [0.45, 0.6], { pal: 'paper', r: 0.025 }), ...up, P([0.42, 0.86], 'b', "Một chiếc mũ rơm phẳng đỉnh", [0.55, 0.66], { r: 0.15, pal: 'paper' })];
    },
    marks: [['gangway', [0.12, 0.66]], ["boong trên", [0.6, 0.96], 'axis'], ['steerage', [0.5, 0.04], 'axis'], ['boater', [0.42, 0.94], 'axis']] });
  // Brancusi's Kiss: two halves of one block, pressed together
  {
    const X = ST.brancusi, g0 = turntable(X, { r: 1.2 });
    const bg = asm('brancusi', g0, { title: work(129).title, sub: `${work(129).medium} · được đẽo trực tiếp` });
    const halves = [-1, 1].map(sx => { const m = part(bg, box(0.48, 1.6, 0.7, 0.06), { pal: 'paper', tone: 'mid', name: sx < 0 ? "Hình người thứ nhất, nửa khối đá" : "Hình người thứ hai, nửa khối đá" }); m.userData.home = null;
      // carved shallowly into each half: the hair line, half of the one shared eye, the lips, the other's arm across the back
      const cut = (w, h, x, y, nm) => part(m, box(w, h, 0.03, 0.01), { pal: 'dark', tone: 'lo', name: nm, pos: [x, y, 0.35] });
      cut(0.4, 0.03, 0, 0.62, "Đường chân tóc, một vòng cung trên chân mày"); cut(0.18, 0.08, -sx * 0.13, 0.44, "Một nửa của con mắt dùng chung"); cut(0.14, 0.03, -sx * 0.14, 0.22, "Đôi môi, mím chặt");
      cut(0.03, 0.6, sx * 0.1, -0.45, "Đường nét của một cái chân"); return { m, sx }; });
    const seam = part(bg, box(0.04, 1.4, 0.72, 0.01), { pal: 'red', tone: 'hi', name: "Đường nơi hai hình gặp nhau: môi, mắt, ngực" }); seam.position.set(0, 0.8, 0); seam.userData.home = null;
    const ag = asm('brancusi2', g0, { title: "Hai cánh tay", sub: "một dải liền, ôm trọn cả hai" });
    part(ag, box(1.04, 0.12, 0.76, 0.02), { pal: 'blue', tone: 'mid', name: "Hai cánh tay, ôm quanh khối đá", pos: [0, 0.9, 0], ex: [0, 0, 0.5] });
    labels.push(lab("nơi họ gặp nhau", () => V(X, 2.0, 0)), lab('arms', () => V(X + 0.9, 0.9, 0.5), 'axis'));
    ups.push(s => { const u = U(s, 'brancusi'), gap = 0.4 * (1 - stage(u, 0.1, 0.4)); for (const { m, sx } of halves) m.position.set(sx * (0.25 + gap), 0.8, 0); g0.rotation.y = 0.8 * Math.sin(M.turn(s, 'brancusi')); });
  }

  // Fallingwater, seen from downstream: Bear Run flows under the house and drops over the sandstone ledge toward us; the
  // stone core and chimney rise at the back, anchored in the rock; the reinforced-concrete terraces, each a tray with a
  // rounded parapet, reach out from it in alternate directions: the living-room terrace over the falls, the bedroom
  // terrace to the east, the top terrace above; bands of glass under them
  {
    const X = ST.fallingwater;
    ground(root, { at: [X, -1.2, 0], w: 12, d: 9, name: "Thung lũng Bear Run" });
    part(root, box(5, 1.2, 3.8, 0.1), { pal: 'base', tone: 'lo', name: "Gờ đá sa thạch", pos: [X - 0.3, -0.6, -0.5] });
    const wg = asm('fallingwater2', root, { title: "Bear Run và các thác nước", sub: "ngôi nhà nằm trên thác nước, không quay mặt về phía thác" });
    part(wg, box(2.2, 0.06, 3.8, 0.01), { pal: 'blue', tone: 'mid', name: "Dòng suối, chảy dưới ngôi nhà", pos: [X + 0.2, 0.03, -0.5] });
    part(wg, box(2.2, 1.2, 0.06, 0.01), { pal: 'blue', tone: 'mid', name: "Thác nước", pos: [X + 0.2, -0.6, 1.4] });
    part(wg, box(3.4, 0.06, 2.6, 0.01), { pal: 'blue', tone: 'mid', name: "Hồ nước bên dưới thác", pos: [X + 0.2, -1.12, 2.7] });
    const drops = Array.from({ length: 8 }, () => { const m = part(wg, new THREE.SphereGeometry(0.06, 8, 6), { pal: 'blue', tone: 'hi', name: "Nước" }); m.userData.home = null; return m; });
    part(root, box(0.9, 4.0, 0.9, 0.04), { pal: 'base', tone: 'mid', name: "Ống khói và lõi bằng đá: điểm neo của ngôi nhà", pos: [X - 1.4, 2.0, -1.4] });
    for (const [y, h] of [[0.15, 0.4], [1.05, 0.4], [1.95, 0.4]]) part(root, box(2.6, h, 1.8, 0.02), { pal: 'dark', tone: 'lo', name: "Các dải kính, lùi vào dưới các sân thượng", pos: [X - 0.2, y + h / 2, -0.5] });
    const tg = asm('fallingwater', root, { title: "Các sân thượng hẫng (cantilever)", sub: "những khay bê tông cốt thép, chỉ neo ở một đầu" });
    // [final centre x, y, z, width, depth, sliding direction (x or z), how far it reaches out]
    const trays = [[0.2, 0.55, 0.6, 3.8, 2.2, 'z', 1.6], [1.0, 1.45, -0.2, 3.4, 1.5, 'x', 1.6], [-0.4, 2.35, 0.1, 2.0, 1.5, 'z', 1.0]].slice(0, M.FALLING.terraces)
      .map(([x, y, z, w, d, dir, out], i) => { const m = part(tg, box(w, 0.32, d, 0.12), { pal: 'red', tone: 'hi', name: "Sân thượng hẫng: một khay bê tông với lan can bo tròn" }); m.userData.home = null; return { m, x, y, z, w, d, dir, out, i }; });
    labels.push(lab('cantilevers', () => V(X + 1.8, 2.6, 1)), lab('waterfall', () => V(X + 1.6, -0.8, 1.8), 'axis'), lab('chimney', () => V(X - 1.4, 4.4, -1.4), 'axis'));
    ups.push(s => { const u = U(s, 'fallingwater');
      for (const t of trays) { const e = stage(u, 0.08 + 0.15 * t.i, 0.25 + 0.15 * t.i), back = (1 - e) * t.out / 2, k = Math.max(1 - (1 - e) * t.out / (t.dir === 'z' ? t.d : t.w), 0.15);
        t.m.position.set(X + t.x - (t.dir === 'x' ? back : 0), t.y, t.z - (t.dir === 'z' ? back : 0)); t.m.scale.set(t.dir === 'x' ? k : 1, 1, t.dir === 'z' ? k : 1); }
      drops.forEach((m, i) => { const f = M.frac(u * 4 + i / 8), z = -2.2 + 3.6 * Math.min(f / 0.7, 1), y = f < 0.7 ? 0.08 : 0.08 - 1.2 * (f - 0.7) / 0.3; m.position.set(X - 0.6 + 0.25 * (i % 6), y, z); }); });
  }
  // Seagram: the plaza and its pools, the tower set back, the bronze mullions running up its face
  {
    const X = ST.seagram, F = M.SEAGRAM.floors, FH = 0.19, Wd = 3.6, D = 2.0, back = 3.2;
    part(root, box(9, 0.12, 8, 0.02), { pal: 'base', tone: 'lo', name: "Quảng trường đá granite", pos: [X, 0.06, 0] });
    const pg = asm('seagram2', root, { title: "Quảng trường", sub: `tòa tháp lùi vào khoảng ${M.SEAGRAM.back} m so với Đại lộ Park` });
    for (const sx of [-1, 1]) part(pg, box(2.4, 0.05, 1.4, 0.01), { pal: 'blue', tone: 'mid', name: "Hồ nước phản chiếu", pos: [X + sx * 2.4, 0.14, 2.2] });
    const st = rod(pg, { r: 0.05, pal: 'blue', name: `Khoảng lùi: khoảng ${M.SEAGRAM.back} m quảng trường mở` }); setRod(st, V(X + 4.2, 0.2, 3.9), V(X + 4.2, 0.2, 3.9 - back));
    const ave = rod(root, { r: 0.04, pal: 'ink', name: "Đại lộ Park (đường ranh giới phố)" }); setRod(ave, V(X - 4.5, 0.15, 4.0), V(X + 4.5, 0.15, 4.0));
    const tower = clear(part(root, box(Wd, 1, D, 0.01), { pal: 'dark', tone: 'mid', name: "Tường kính ngoài (curtain wall)" }), 0.85); tower.userData.home = null;
    const mg = asm('seagram', root, { title: "Các thanh đứng bằng đồng", sub: "Dầm chữ I ở mặt tiền: chúng thể hiện khung kết cấu nhưng không chịu lực" });
    const mul = Array.from({ length: 13 }, (_, i) => { const m = part(mg, box(0.05, 1, 0.08, 0.01), { pal: 'red', tone: 'hi', name: "Thanh đứng bằng đồng hình dầm chữ I" }); m.userData.home = null; return { m, x: X - Wd / 2 + Wd * i / 12 }; });
    let h = 0;
    labels.push(lab("các thanh đứng bằng đồng", () => V(X + Wd / 2 + 0.6, Math.max(h * 0.8, 1), 0.9 - back)), lab('plaza', () => V(X - 2.4, 0.6, 2.8), 'axis'), lab("Đại lộ Park", () => V(X - 3.6, 0.4, 4.4), 'axis'));
    ups.push(s => { const u = U(s, 'seagram'); h = F * FH * stage(u, 0.08, 0.6) + 0.01; tower.scale.y = h; tower.position.set(X, 0.12 + h / 2, -back + 0.9); for (const { m, x } of mul) { m.scale.y = h; m.position.set(x, 0.12 + h / 2, -back + 0.9 + D / 2 + 0.04); } });
  }

  // Marilyn Diptych: 25 colour images and 25 black-and-white ones, fading
  {
    const X = ST.marilyn, S = M.MARILYN.side, cw = 0.5, gap = 0.06;
    const rg = asm('marilyn', root, { title: "Tấm tranh màu", sub: `${M.MARILYN.per} khuôn mặt in lụa, màu được phủ thành các mảng phẳng` });
    const bg = asm('marilyn2', root, { title: "Tấm tranh đen trắng", sub: `${M.MARILYN.per} khuôn mặt, mực loãng dần và phai đi` });
    const fades = [];
    for (const side of [-1, 1]) for (let i = 0; i < S; i++) for (let j = 0; j < S; j++) {
      const x = X + side * (S * (cw + gap) / 2 + 0.2) + (i - (S - 1) / 2) * (cw + gap), y = 0.4 + j * (cw * 1.3 + gap) + cw * 0.65;
      const m = part(side < 0 ? rg : bg, box(cw, cw * 1.3, 0.05, 0.01), { pal: side < 0 ? 'red' : 'blue', tone: 'mid', name: side < 0 ? "Marilyn, màu" : "Marilyn, đen trắng", pos: [x, y, 0], ex: [0, 0, side < 0 ? 0.4 : 0.6] });
      if (side > 0) { clear(m, 1); fades.push({ m, k: rand(), i }); }
    }
    labels.push(lab('colour', () => V(X - 1.9, 4.8, 0)), lab("đen trắng, phai dần", () => V(X + 1.9, 4.8, 0), 'axis'));
    ups.push(s => { const u = U(s, 'marilyn'); for (const f of fades) opaq(f.m, 1 - 0.85 * smooth(0, 1, Math.sin(Math.PI * u) * (0.4 + f.k + 0.15 * f.i))); });
  }

  {
    seed = 3; const its = [B([0.0, 0.0, 1, 1], 'o', "Vải bông thô, chưa lót nền, trải trên sàn", [0, 0.05], { pal: 'paper', depth: 0.02 })];
    for (let i = 0; i < 9; i++) { const u0 = 0.15 + 0.5 * rand(), v0 = 0.15 + 0.5 * rand(); its.push(B([u0, v0, u0 + 0.15 + 0.15 * rand(), v0 + 0.15 + 0.15 * rand()], 'b', "Acrylic pha loãng, thấm vào vải: một vệt thấm, không phải một lớp phủ", [0.25 + 0.05 * i, 0.4 + 0.05 * i], { rz: rand() - 0.5, depth: 0.02 })); }
    const by = flat('bay', { n: 149, lay: true, red: { title: "Lần rót", sub: "sơn pha loãng được rót từ một cái lon" }, blue: { title: "Vệt thấm", sub: "màu thấm vào thớ vải" }, items: its,
      marks: [['stain', [0.5, 0.55], 'axis'], ["vải thô", [0.08, 0.95], 'axis']] });
    const pour = rod(by.G.r, { r: 0.05, pal: 'red', name: "Sơn được rót lên tấm vải" });
    const can = part(by.G.r, cyl(0.25, 0.4, 16), { pal: 'red', tone: 'hi', name: "Lon acrylic pha loãng" }); can.userData.home = null;
    labels.push(lab('pour', () => can.position.clone().add(V(0, 0.5, 0))));
    ups.push(s => { const u = U(s, 'bay'), p = by.pan.P(0.3 + 0.4 * u, 0.4 + 0.2 * Math.sin(TAU * u), 0.1); can.position.copy(p).add(V(0.3, 1.8, 0)); setRod(pour, can.position.clone().add(V(-0.2, -0.1, 0)), p); });
  }

  // ---------- 4.4 ----------
  // The Two Fridas: two seated Fridas hand in hand on a bench, under a stormy sky. At the left the European Frida in a
  // white lace dress, her heart cut open, a hemostat clamping the vein that drips onto her skirt; at the right the
  // Mexican Frida in a Tehuana blouse and skirt, her heart whole, holding a tiny portrait of Diego; one vein joins them
  flat('fridas', { n: 140, red: { title: "Tĩnh mạch chung", sub: "một trái tim, hai trái tim, một dòng máu" }, blue: { title: "chân dung Diego", sub: "được Frida người Mexico cầm" },
    items: ({ ov }) => [B([0, 0.4, 1, 1], 'o', "Một bầu trời giông bão", [0, 0.1], { pal: 'dark' }), B([0.04, 0, 0.96, 0.08], 'o', "Chiếc ghế dài", [0, 0.1], { pal: 'base' }),
      Y([[0.06, 0.02], [0.12, 0.4], [0.2, 0.62], [0.26, 0.66], [0.38, 0.66], [0.42, 0.56], [0.44, 0.36], [0.48, 0.02]], 'o', "Frida kiểu châu Âu, trong chiếc váy ren thời Victoria màu trắng", [0.02, 0.15], { pal: 'paper' }),
      Y([[0.52, 0.02], [0.56, 0.36], [0.58, 0.56], [0.62, 0.66], [0.74, 0.66], [0.8, 0.6], [0.86, 0.4], [0.94, 0.02]], 'o', "Frida kiểu Mexico, trong váy và áo Tehuana", [0.02, 0.15], { pal: 'base' }),
      Y(ov(0.31, 0.74, 0.2, 0.25), 'o', "Gương mặt cô, nhìn ra ngoài", [0.04, 0.17], { pal: 'paper' }), Y(ov(0.69, 0.74, 0.2, 0.25), 'o', "Gương mặt cô, nhìn ra ngoài", [0.04, 0.17], { pal: 'paper' }),
      L([[0.4, 0.36], [0.5, 0.32], [0.6, 0.36]], 'o', "Hai bàn tay nắm lấy nhau", [0.08, 0.2], { pal: 'paper', r: 0.05 }),
      Y(ov(0.31, 0.56, 0.2, 0.22), 'r', "Trái tim nàng, bị mổ xẻ", [0.2, 0.3]), Y(ov(0.69, 0.56, 0.2, 0.22), 'r', "Trái tim nàng, còn nguyên vẹn", [0.2, 0.3]),
      L([[0.31, 0.56], [0.42, 0.66], [0.58, 0.66], [0.69, 0.56]], 'r', "Tĩnh mạch nối hai trái tim", [0.35, 0.5]), L([[0.31, 0.56], [0.36, 0.4], [0.3, 0.24], [0.26, 0.2]], 'r', "Tĩnh mạch, bị cắt và kẹp bằng kẹp cầm máu, nhỏ máu xuống váy nàng", [0.45, 0.6]),
      ...[[0.26, 0.16], [0.24, 0.1], [0.28, 0.08]].map(p => P(p, 'r', "Những giọt máu trên chiếc váy trắng", [0.55, 0.65], { r: 0.05 })),
      B([0.64, 0.3, 0.7, 0.4], 'b', "Một bức chân dung nhỏ của Diego Rivera lúc còn bé", [0.5, 0.62])],
    marks: [["tĩnh mạch chung", [0.5, 0.74]], ["Diego", [0.67, 0.26], 'axis'], ["trang phục châu Âu", [0.2, 0.9], 'axis'], ["trang phục Tehuana", [0.8, 0.9], 'axis'], ['hemostat', [0.22, 0.24], 'axis']] });
  // Narcissus Garden: the field of mirror balls on the lawn, the artist among them, her sign
  {
    const X = ST.narcissus, n = M.NARCISSUS.balls, cols = 50;
    ground(root, { at: [X, 0, 0], w: 12, d: 8, name: "Bãi cỏ bên ngoài Gian trưng bày của Ý" });
    const geo = new THREE.SphereGeometry(0.075, 10, 8), bm = new THREE.InstancedMesh(geo, shadeMat('blue'), n);
    bm.userData = { tone: TONE.mid, baseTone: TONE.mid, part: `${M.NARCISSUS.balls.toLocaleString('en-US')} quả cầu gương`, home: null, ex: V() };
    const bgA = asm('narcissus2', root, { title: "Những quả cầu gương", sub: `${M.NARCISSUS.balls.toLocaleString('en-US')} quả, mỗi quả phản chiếu người xem` }); bgA.add(bm);
    const Mx = new THREE.Matrix4(), Pp = V(), Qq = new THREE.Quaternion(), Ss = V(1, 1, 1);
    const at = k => [X - 4.5 + 9 * (k % cols) / (cols - 1), -2.3 + 4.6 * Math.floor(k / cols) / (n / cols - 1)];
    const fg = asm('narcissus', root, { title: "Nữ nghệ sĩ và tấm biển của bà", sub: `“Your Narcissism for Sale”: ${M.NARCISSUS.lire.toLocaleString('en-US')} lira một quả` });
    const k = mannequin(fg, { at: [X + 0.5, 0, 3.0], s: 1.8, pal: 'red', name: "Kusama, trong bộ kimono" }); pose(k, { armR: 0.6, foreR: 0.8 });
    part(fg, box(1.4, 0.5, 0.05, 0.01), { pal: 'red', tone: 'mid', name: "Biển: NARCISSUS GARDEN, KUSAMA", pos: [X - 1.3, 0.9, 3.0] });
    part(fg, cyl(0.03, 0.7, 8), { pal: 'dark', tone: 'mid', name: "Cột biển chỉ dẫn", pos: [X - 1.3, 0.35, 3.0] });
    labels.push(lab("Your Narcissism for Sale", () => V(X - 1.3, 1.5, 3.0)), lab("quả cầu gương", () => V(X + 4.4, 0.5, -2.6), 'axis'));
    ups.push(s => { const u = U(s, 'narcissus'); for (let i = 0; i < n; i++) { const [x, z] = at(i), d = Math.hypot(x - X - 0.5, z - 3.0); Pp.set(x, 0.075 + 0.05 * Math.max(0, Math.sin(TAU * (2 * u) - d * 1.2)), z); Mx.compose(Pp, Qq, Ss); bm.setMatrixAt(i, Mx); } bm.instanceMatrix.needsUpdate = true; k.group.rotation.y = 0.6 * Math.sin(TAU * u); });
  }

  // Spiral Jetty: the coil of rock from the shore, and the lake rising over it and falling away
  {
    const X = ST.jetty, NR = 170;
    part(root, box(4, 0.3, 9, 0.05), { pal: 'base', tone: 'lo', name: "Bờ hồ ở Rozel Point", pos: [X - 7, 0.05, 0] });
    part(root, box(14, 0.06, 10, 0.02), { pal: 'board', tone: 'faint', name: "Đáy hồ", pos: [X, -0.3, 0] });
    const jg = asm('jetty', root, { title: work(151).title, sub: `khoảng ${M.JETTY.ft.toLocaleString('en-US')} ft đá, xoắn ngược chiều kim đồng hồ` });
    for (let i = 0; i < NR; i++) {
      const t = i / (NR - 1); let x, z;
      if (t < 0.22) { x = X - 5 + 3.0 * t / 0.22; z = 2.4; } else { const v = (t - 0.22) / 0.78, a = Math.PI / 2 + TAU * 1.6 * v, r = 2.4 - 2.0 * v; x = X - 2 + r * Math.cos(a); z = r * Math.sin(a); }
      part(jg, box(0.3, 0.22, 0.3, 0.05), { pal: 'red', tone: 'mid', name: "Đá bazan và đất", pos: [x, 0.0, z], rot: [0, 7 * i, 0] });
    }
    const wg = asm('jetty2', root, { title: "Hồ Muối Lớn", sub: "nước dâng cao nhấn chìm cầu tàu; nước rút để lại cầu tàu trắng muối" });
    const lake = clear(part(wg, box(13.6, 0.4, 9.6, 0.02), { pal: 'blue', tone: 'lo', name: "Mặt hồ (mực nước lên xuống theo từng năm)" }), 0.55); lake.userData.home = null;
    let lv = 0;
    labels.push(lab("vòng xoắn", () => V(X - 2, 0.6, -2.8)), lab('shore', () => V(X - 7, 0.6, -3.8), 'axis'), { ...lab('', () => V(X + 4, 0.6, 4.2), 'board'), text: () => lv > 0.6 ? "nước cao: chìm dưới nước" : lv < 0.25 ? "nước thấp: lộ ra" : "mặt hồ thay đổi" });
    ups.push(s => { lv = M.lakeLevel(U(s, 'jetty')); lake.position.set(X, -0.5 + 0.6 * lv, 0); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
