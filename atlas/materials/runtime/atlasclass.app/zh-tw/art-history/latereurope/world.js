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
function blk(g, pan, [u0, v0, u1, v1], { pal = 'base', tone = 'mid', name = "面積", d = 0.05, lift = 0.03, rz = 0 } = {}) {
  const n = V(0, 0, 0.5).applyQuaternion(pan.group.quaternion);
  const m = part(g, box(Math.max(Math.abs(u1 - u0) * pan.w, 0.03), Math.max(Math.abs(v1 - v0) * pan.h, 0.03), d, 0.01), { pal, tone, name, ex: [n.x, n.y, n.z] });
  m.position.copy(pan.P((u0 + u1) / 2, (v0 + v1) / 2, lift + d / 2)); m.quaternion.copy(pan.group.quaternion); if (rz) m.rotateZ(rz);
  m.userData.home = m.position.clone(); return m;
}
// a flat silhouette on a board: a polygon of (u, v) points cut from card and laid on it (a figure, a hill, a sail)
function shp(g, pan, pts, { pal = 'base', tone = 'mid', name = "面積", d = 0.04, lift = 0.03 } = {}) {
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
    const pan = panel(root, { at: lay ? [X, 0.1, h / 2] : [X, 0, 0], w, h, frame: 0.06, flat: lay, name: `${work(n).title}:圖畫` });
    const G = { r: asm(key, root, red), b: blue ? asm(`${key}2`, root, blue) : null, o: root };
    const list = typeof items === 'function' ? items(shapes(w, h)) : items;
    // red over blue over the rest, and each block a hair above the one before, so overlaps never fight for depth
    const els = list.map((it, i) => {
      const gk = it.g || 'r', g = G[gk], pal = it.pal || { r: 'red', b: 'blue', o: 'base' }[gk], name = it.name || "部分";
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
  function turntable(X, { r = 1.6, name = "底座" } = {}) {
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
    part(root, box(11.5, 0.1, x1 - x0 + 6, 0.03), { pal: 'board', tone: 'faint', name: "年表,1750–1980", pos: [0.3, -0.05, 0] });
    const axis = rod(root, { r: 0.04, pal: 'ink', name: "年份,1750–1980" }); setRod(axis, C(x0, 0.05, 5.2), C(x1, 0.05, 5.2));
    const pins = [];
    M.TOPICS.forEach((T, i) => {
      const g = asm(`t${i + 1}`, root, { title: `${T.t} ${T.name}`, sub: `${T.works.length} 件作品` });
      let last = -99, dz = 0;
      [...T.works].sort((a, b) => work(a).y[0] - work(b).y[0]).forEach(n => {
        const x = xOf(work(n).y[0]); dz = x - last < 0.5 ? (dz + 0.55) % 1.65 : 0; last = x;
        const m = part(g, cyl(0.2, 1.1, 16), { pal: 'red', tone: 'hi', name: `${n}. ${work(n).title}, ${work(n).date}`, pos: C(x, 0.55, zOf(i) + dz).toArray() });
        m.userData.home = null; pins.push({ m, y: work(n).y[0] });
      });
      labels.push(lab(T.t, () => C(x0 - 1.6, 0.3, zOf(i)), 'axis'));
    });
    let year = M.TL.from;
    for (let y = 1750; y <= 1950; y += 50) { const t = rod(root, { r: 0.03, pal: 'ink', name: "刻度" }); setRod(t, C(xOf(y), 0.05, 5.0), C(xOf(y), 0.05, 5.5)); labels.push(lab(`${y}`, () => C(xOf(y), 0.1, 6.4), 'tick')); }
    M.ISMS.forEach(([nm, y], i) => labels.push(lab(nm, () => year >= y ? C(xOf(y), 0.2, -6.4) : null, 'axis')));
    labels.push({ ...lab('', () => C(x1 + 1.6, 0.2, 4.0), 'board'), text: () => `${Math.round(year)}` });
    ups.push(s => { year = M.tlYear(U(s, 'cover')); for (const p of pins) grow(p.m, smooth(p.y - 4, p.y + 4, year)); });
  }

  // ---------- 4.1 ----------
  // Sor Juana: seated in an armchair before her library, in the white habit, black veil and scapular of a Hieronymite
  // nun, the badge on her chest, one hand on an open book on the desk beside her; a curtain swag at the top, a cartouche
  flat('sorjuana', { n: 99, red: { title: "身為學者的胡安娜修女", sub: "修女徽章、翻開的書、筆" }, blue: { title: "她的藏書室", sub: "神學、科學、哲學" },
    items: ({ ov }) => {
      seed = 31; const books = [];
      for (const v0 of [0.58, 0.72, 0.86]) for (let u = 0.04; u < 0.94;) { const bw = 0.025 + 0.025 * rand(), bh = 0.08 + 0.04 * rand(); books.push(B([u, v0, u + bw, v0 + bh], 'b', "書架上的書", [0.12 + 0.3 * (v0 - 0.58), 0.3 + 0.3 * (v0 - 0.58)], { depth: 0.03, lv: 0 })); u += bw + 0.006; }
      return [B([0.02, 0.54, 0.98, 0.98], 'o', "書架", [0, 0.08]), ...[0.57, 0.71, 0.85].map(v => B([0.02, v - 0.012, 0.98, v + 0.004], 'o', "架子", [0, 0.08], { pal: 'paper' })),
        ...books, Y([[0, 1], [0.34, 1], [0.28, 0.9], [0.12, 0.84], [0.04, 0.72], [0, 0.6]], 'o', "一條垂幔", [0.02, 0.1], { pal: 'dark' }),
        B([0.14, 0.18, 0.5, 0.74], 'o', "她的扶手椅", [0.02, 0.12], { pal: 'dark' }),
        Y([[0.33, 0.66], [0.26, 0.6], [0.21, 0.3], [0.16, 0.03], [0.62, 0.03], [0.56, 0.3], [0.52, 0.6], [0.45, 0.66]], 'o', "胡安娜修女,坐著,身穿哲羅姆會修女的白色修會服", [0.04, 0.14], { pal: 'paper' }),
        Y([[0.36, 0.6], [0.43, 0.6], [0.45, 0.05], [0.34, 0.05]], 'o', "黑色肩衣", [0.06, 0.16], { pal: 'ink' }),
        Y([[0.31, 0.79], [0.28, 0.66], [0.25, 0.56], [0.53, 0.56], [0.5, 0.66], [0.47, 0.79], [0.39, 0.83]], 'o', "黑色面紗", [0.06, 0.16], { pal: 'ink' }),
        Y(ov(0.39, 0.72, 0.2, 0.26), 'o', "她的臉,被白色頭巾框住", [0.08, 0.18], { pal: 'paper' }),
        B([0.56, 0.03, 0.98, 0.4], 'o', "書桌", [0.06, 0.14], { pal: 'base' }), B([0.03, 0.03, 0.15, 0.3], 'o', "記錄她生平的銘牌(cartouche)", [0.06, 0.16], { pal: 'paper' }),
        Y(ov(0.39, 0.52, 0.24), 'r', "Escudo de monja:修女徽章,繪有聖母領報", [0.45, 0.55]),
        Y([[0.55, 0.4], [0.66, 0.43], [0.77, 0.4], [0.77, 0.44], [0.66, 0.47], [0.55, 0.44]], 'r', "一本翻開的書", [0.5, 0.6]),
        L([[0.52, 0.48], [0.6, 0.44]], 'r', "她的手放在翻開的書上", [0.55, 0.65], { r: 0.06 }), P([0.88, 0.43], 'r', "墨水瓶", [0.62, 0.7], { r: 0.1 }), L([[0.88, 0.43], [0.93, 0.56]], 'r', "羽毛筆", [0.64, 0.72])];
    },
    marks: [['books', [0.5, 1.02]], ["修女徽章", [0.22, 0.48]], ["翻開的書", [0.66, 0.5], 'axis'], ['quill', [0.92, 0.6], 'axis']] });
  // the orrery (after Wright of Derby): a brass planetary machine on a round table, its great armillary rings crossing
  // over it, the lamp for the Sun at its centre hidden from us by a boy in silhouette; the listeners round it, lit from
  // the middle: two children leaning on the rail, a girl, a young couple, a man taking notes, the lecturer standing behind
  {
    const X = ST.orrery, C = V(X, 1.25, 0);
    part(root, box(9, 0.1, 8, 0.03), { pal: 'dark', tone: 'lo', name: "昏暗的房間", pos: [X, -0.05, 0] });
    const g = asm('orrery', root, { title: "太陽系儀", sub: "一盞燈代表太陽,行星裝在黃銅臂上" });
    part(g, cyl(1.5, 0.12, 40), { pal: 'base', tone: 'mid', name: "太陽系儀的圓桌,桌緣標有黃道十二宮", pos: [X, 0.85, 0] });
    part(g, cyl(1.2, 0.8, 32, 1.35), { pal: 'base', tone: 'lo', name: "桌座", pos: [X, 0.4, 0] });
    part(g, cyl(0.06, 0.35, 8), { pal: 'base', tone: 'mid', name: "中央柱", pos: [X, 1.05, 0] });
    const lamp = part(g, new THREE.SphereGeometry(0.17, 20, 14), { pal: 'red', tone: 'lit', name: "燈:太陽", pos: C.toArray() });
    // the armillary: three great brass rings crossed over the machine
    for (const [rx, rz] of [[Math.PI / 2, 0], [Math.PI / 2, 0.5], [0.4, 0]]) { const r = part(g, new THREE.TorusGeometry(1.35, 0.025, 6, 64), { pal: 'base', tone: 'mid', name: "渾天儀環(黃銅)", pos: C.toArray() }); r.rotation.set(rx, 0, rz); }
    for (const r of [0.45, 0.75, 1.05]) part(g, new THREE.TorusGeometry(r, 0.012, 5, 48).rotateX(Math.PI / 2), { pal: 'base', tone: 'lo', name: "行星的軌道", pos: [X, 0.93, 0] });
    const pl = [[0.45, 4, 0.06, 0], [0.75, 2, 0.09, 0], [1.05, 1, 0.12, 1]].map(([r, k, s, ring]) => { const m = part(g, new THREE.SphereGeometry(s, 14, 10), { pal: 'red', tone: 'hi', name: ring ? "土星,帶著它的環" : "黃銅臂上的一顆行星" }); m.userData.home = null; const arm = rod(g, { r: 0.012, pal: 'base', name: "黃銅臂" }); let rg = null; if (ring) { rg = part(g, new THREE.TorusGeometry(0.2, 0.02, 4, 24).rotateX(1.2), { pal: 'red', tone: 'hi', name: "土星的環" }); rg.userData.home = null; } return { r, k, m, arm, rg }; });
    // the boy in the foreground, his back to us, hiding the lamp
    part(root, box(0.5, 0.9, 0.3, 0.12), { pal: 'dark', tone: 'mid', name: "一個男孩的剪影,遮住了燈", pos: [X + 0.1, 0.95, 1.75] });
    part(root, new THREE.SphereGeometry(0.19, 16, 12), { pal: 'dark', tone: 'mid', name: "一個男孩的剪影,遮住了燈", pos: [X + 0.1, 1.6, 1.75] });
    const a = asm('orrery2', root, { title: "受眾", sub: "被燈照亮的臉,每一張的反應都不同" });
    // [angle round the table, distance, height of the head, name]: from the front left, round the back, to the front right
    const WHO = [[2.35, 2.2, 1.9, "一名正在做筆記的男子"], [2.0, 2.1, 2.25, "一位年輕男子,這對男女之一"], [1.8, 2.15, 2.15, "一位年輕女子,這對男女之一"], [1.2, 2.2, 2.75, "哲學家,正在講課"], [0.5, 2.0, 1.75, "一名女孩,在觀看"], [0.75, 1.75, 1.35, "一個孩子,倚著欄杆"], [0.25, 1.75, 1.3, "一個孩子,倚著欄杆"]];
    for (const [t, d, hy, nm] of WHO) { const x = X + d * Math.cos(t), z = -d * Math.sin(t) * 0.8 + (t < 1 ? 1.2 : 0);
      part(a, box(0.55, hy - 0.45, 0.32, 0.12), { pal: 'blue', tone: 'mid', name: nm, pos: [x, (hy - 0.45) / 2, z], ex: [0, 0.4, 0] });
      part(a, new THREE.SphereGeometry(0.2, 18, 12), { pal: 'blue', tone: 'mid', name: `${nm}:臉,由中央照亮`, pos: [x, hy - 0.2, z], ex: [0, 0.4, 0] }); }
    labels.push(lab("燈:太陽", () => lamp.getWorldPosition(T1).add(V(0, 0.45, 0))), lab("哲學家", () => V(X + 2.2 * Math.cos(1.2), 3.2, -2.2 * Math.sin(1.2) * 0.8), 'axis'), lab("燈光下的臉", () => V(X - 2.6, 2.6, -1.3), 'axis'), lab("渾天儀環", () => V(X + 1.6, 2.7, 0), 'axis'));
    ups.push(s => { const u = U(s, 'orrery'); for (const p of pl) { const an = TAU * p.k * u; p.m.position.set(X + p.r * Math.cos(an), 1.02, -p.r * Math.sin(an)); setRod(p.arm, V(X, 1.02, 0), p.m.position); if (p.rg) p.rg.position.copy(p.m.position); } });
  }
  // The Swing: a bower of dark foliage opening on a pale sky; the woman in pink rides the swing out of the shadow, her
  // slipper flying toward a statue of Cupid at the left; her lover sprawls in the roses below, an older man works the
  // ropes from the shadows at the right; stone putti on a pedestal between them
  flat('swing', { n: 101, red: { title: "鞦韆上的女人", sub: "她飛出去的鞋子" }, blue: { title: "灌木叢中的年輕男子", sub: "向上看" },
    items: ({ ov }) => [
      Y([[0, 0], [0, 1], [1, 1], [1, 0], [0.86, 0], [0.9, 0.4], [0.84, 0.72], [0.66, 0.88], [0.46, 0.86], [0.3, 0.74], [0.22, 0.5], [0.3, 0.3], [0.4, 0]], 'o', "深色葉叢:樹木形成的涼亭", [0, 0.08], { pal: 'dark', depth: 0.02 }),
      Y([[0.4, 0], [0.32, 0.28], [0.36, 0.42], [0.52, 0.38], [0.7, 0.3], [0.86, 0.3], [0.86, 0]], 'o', "被照亮的灌木叢與玫瑰", [0.02, 0.1], { pal: 'base' }),
      B([0.07, 0.36, 0.17, 0.48], 'o', "丘比特的基座", [0.04, 0.12], { pal: 'paper' }), Y([...ov(0.12, 0.6, 0.13, 0.16).slice(0, 11), [0.07, 0.48], [0.17, 0.48]], 'o', "丘比特雕像,手指抵在唇上", [0.05, 0.15], { pal: 'paper' }),
      B([0.55, 0.16, 0.7, 0.24], 'o', "有石雕小天使的基座", [0.06, 0.14], { pal: 'paper' }), Y(ov(0.6, 0.28, 0.13), 'o', "石雕小天使", [0.06, 0.14], { pal: 'paper' }), Y(ov(0.66, 0.28, 0.12), 'o', "石雕小天使", [0.06, 0.14], { pal: 'paper' }),
      Y([[0.74, 0.06], [0.76, 0.3], [0.82, 0.34], [0.86, 0.26], [0.86, 0.06]], 'o', "陰影中的年長男子,操控著繩索", [0.08, 0.2], { pal: 'ink' }),
      Y([[0.04, 0.1], [0.08, 0.2], [0.18, 0.26], [0.3, 0.24], [0.32, 0.18], [0.2, 0.12]], 'b', "她的情人,斜倚在玫瑰叢中", [0.08, 0.2]),
      Y(ov(0.27, 0.27, 0.14), 'b', "她情人的臉,向上看", [0.1, 0.22]), L([[0.25, 0.27], [0.3, 0.42]], 'b', "他的手臂與帽子,朝她舉起", [0.15, 0.25], { r: 0.05 })],
    marks: [['lover', [0.12, 0.32], 'axis'], ["丘比特", [0.12, 0.8], 'axis'], ['husband', [0.8, 0.4], 'axis']] });
  {
    // the woman rides the seat on its two ropes, one swing per loop; her slipper flies to the Cupid and comes back
    const F = FL.swing, pan = F.pan, pv = [0.74, 0.97];
    const rope = [0, 1].map(() => guide(root, pan, [0, 0], [0, 1], { pal: 'base', name: "鞦韆的繩索", lift: 0.14 }));
    const dress = shp(F.G.r, pan, [[-0.03, 0.02], [-0.02, 0.12], [0.03, 0.12], [0.06, 0.02], [0.12, -0.06], [0.04, -0.07], [-0.08, -0.03], [-0.12, -0.08]], { pal: 'red', name: "鞦韆上的女子,身穿粉紅絲綢", lift: 0.15 }); dress.userData.home = null;
    const head = part(F.G.r, new THREE.SphereGeometry(0.12, 16, 12), { pal: 'red', tone: 'hi', name: "她的臉,戴著草帽" }); head.userData.home = null;
    const slip = part(F.G.r, new THREE.SphereGeometry(0.07, 12, 8).scale(1.6, 0.8, 0.8), { pal: 'red', tone: 'hi', name: "她的鞋子,被踢向丘比特" }); slip.userData.home = null;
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
    ground(root, { at: [X, 0, 0], w: 12, d: 9, name: "山頂" });
    const house = new THREE.Group(); house.position.set(X, 0, 0); root.add(house);
    const hp = (geo, name, pos, pal = 'paper', tone = 'mid') => part(house, geo, { pal, tone, name, pos });
    hp(box(cw, H, cd, 0.02), "中央主體(磚造,兩層樓設計成看似一層)", [0, H / 2, 0]);
    for (const sx of [-1, 1]) {
      hp(box(oc - cw / 2, H, wd, 0.02), "機翼", [sx * (oc + cw / 2) / 2, H / 2, 0]);
      hp(cyl(oi / Math.cos(Math.PI / 8), H, 8).rotateY(Math.PI / 8), "房屋一端的八角形凸窗", [sx * oc, H / 2, 0]);
      hp(cyl(oi / Math.cos(Math.PI / 8) + 0.06, 0.1, 8).rotateY(Math.PI / 8), "檐口", [sx * oc, H + 0.05, 0]);
      hp(box(oc - cw / 2, 0.1, wd + 0.12, 0.01), "檐口", [sx * (oc + cw / 2) / 2, H + 0.05, 0]);
      hp(box(oc - cw / 2 + 0.4, 0.2, 0.05, 0.01), "欄杆", [sx * (oc + cw / 2) / 2, H + 0.2, wd / 2 + 0.02], 'paper', 'lo');
      // a tall sash window below and a low square one above it, on each wing and on the bay's front faces
      for (const x of [sx * (cw / 2 + 0.38), sx * oc]) {
        hp(box(0.3, 0.72, 0.03, 0.01), "高大的推拉窗(一樓)", [x, 0.5, oi + 0.02], 'dark', 'lo');
        hp(box(0.3, 0.2, 0.03, 0.01), "隱藏的上層的低矮窗", [x, 1.2, oi + 0.02], 'dark', 'lo');
      }
      hp(box(0.22, 0.5, 0.22, 0.02), "煙囪", [sx * 0.9, H + 0.6, -0.9], 'paper', 'lo');
    }
    hp(box(cw + 0.12, 0.1, cd + 0.12, 0.01), "檐口", [0, H + 0.05, 0]);
    hp(new THREE.ConeGeometry(cw * 0.75, 0.55, 4, 1).rotateY(Math.PI / 4).scale(1, 1, cd / cw), "低矮的四坡屋頂", [0, H + 0.38, 0], 'base', 'lo');
    for (const x of [-0.85, 0.85]) hp(box(0.3, 0.72, 0.03, 0.01), "高大的推拉窗(一樓)", [x, 0.5, cd / 2 + 0.02], 'dark', 'lo');
    hp(box(0.42, 0.95, 0.03, 0.01), "通往入口大廳的玻璃門", [0, 0.48, cd / 2 + 0.02], 'dark', 'lo');
    // the portico: steps, four Doric columns, the entablature and the pediment
    const pg = asm('monticello2', root, { title: "門廊", sub: `${M.MONTICELLO.columns} 根柱子和一個山形牆:神殿式的正面` });
    const pc = new THREE.Group(); pg.add(pc); pc.position.set(X, 0, cd / 2);
    part(pc, box(2.5, 0.12, 1.25, 0.01), { pal: 'blue', tone: 'lo', name: "門廊地面與台階", pos: [0, 0.06, 0.6] });
    for (let i = 0; i < M.MONTICELLO.columns; i++) column(pc, { at: [-0.95 + 1.9 * i / (M.MONTICELLO.columns - 1), 0.12, 1.05], h: H - 0.12, r: 0.1, order: 'doric', pal: 'blue', name: "門廊的多立克柱" });
    part(pc, box(2.45, 0.22, 1.2, 0.01), { pal: 'blue', tone: 'mid', name: "檐部(多立克式飾帶)", pos: [0, H + 0.11, 0.6] });
    gable(pc, { at: [0, H + 0.22, 0.6], w: 2.6, d: 1.25, h: 0.5, pal: 'blue', name: "山牆,附半圓窗" });
    part(pc, cyl(0.16, 0.03, 20, 0.16).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "山牆上的半圓窗", pos: [0, H + 0.3, 1.24] });
    // the dome: octagonal drum with round windows, a low dome, the skylight on top
    const dg = asm('monticello', root, { title: "穹頂", sub: "建在八角形鼓座上,仿羅馬與帕拉底歐的樣式" });
    const dc = new THREE.Group(); dg.add(dc); dc.position.set(X, H + 0.1, 0.35);
    part(dc, cyl(0.95, 0.42, 8).rotateY(Math.PI / 8), { pal: 'red', tone: 'mid', name: "八角形鼓座", pos: [0, 0.21, 0] });
    for (let i = 0; i < 8; i++) { const a = TAU * i / 8; part(dc, cyl(0.11, 0.03, 16).rotateX(Math.PI / 2).rotateY(a), { pal: 'dark', tone: 'lo', name: "鼓座上的圓窗(oculus)", pos: [0.89 * Math.sin(a), 0.21, 0.89 * Math.cos(a)] }); }
    part(dc, new THREE.SphereGeometry(0.92, 8, 6, Math.PI / 8, TAU, 0, Math.PI / 2).scale(1, 0.55, 1), { pal: 'red', tone: 'hi', name: "圓頂", pos: [0, 0.42, 0] });
    part(dc, cyl(0.2, 0.1, 16), { pal: 'red', tone: 'mid', name: "頂部的天窗(oculus)", pos: [0, 0.94, 0] });
    labels.push(lab('dome', () => V(X, 3.0, 0.4)), lab('portico', () => V(X - 1.8, 2.2, 2.6), 'axis'), lab("八角形凸窗", () => V(X + 3.4, 1.9, 0.8), 'axis'));
    ups.push(s => { const u = U(s, 'monticello'); grow(house, Math.max(stage(u, 0.02, 0.2), 1e-3)); grow(pc, stage(u, 0.25, 0.45)); grow(dc, stage(u, 0.5, 0.7)); });
  }
  // The Oath of the Horatii: a shallow stage before an arcade of three arches on Tuscan columns, in three bays; at the
  // left the three brothers braced in a wedge, arms out; in the centre their father holding up the three swords, at the
  // vanishing point of the tiled floor; at the right the women, slumped, and the mother with the children behind
  flat('horatii', { n: 103, red: { title: "誓言", sub: "三兄弟,三把劍" }, blue: { title: "女人們", sub: "悲痛地,在右側" },
    items: ({ circ, ov }) => {
      const VP = [0.5, 0.62], wall = 0.14, soldier = (u0, dv) => [[0, 0], [0.035, 0], [0.09, 0.2], [0.15, 0], [0.19, 0], [0.13, 0.3], [0.14, 0.5], [0.12, 0.57], [0.07, 0.58], [0.05, 0.5], [0.06, 0.3]].map(([u, v]) => [u0 + u, 0.05 + dv + v]);
      return [B([0, wall, 1, 0.92], 'o', "後牆,處於陰影中", [0, 0.08], { pal: 'base', depth: 0.02 }),
        ...[0.17, 0.5, 0.83].map(c => Y([...circ(c, 0.58, 0.8, 16, 0, Math.PI), [c - 0.155, wall], [c + 0.155, wall]], 'o', "三個拱之一,通向黑暗", [0, 0.12], { pal: 'dark' })),
        ...[0.335, 0.665].map(c => B([c - 0.02, wall, c + 0.02, 0.58], 'o', "托斯卡尼柱", [0.02, 0.12], { pal: 'paper' })),
        ...[0, 0.15, 0.3, 0.7, 0.85, 1].map(u => L([[u, 0], lerp2([u, 0], VP, wall / VP[1])], 'o', "地磚,向消失點退去", [0, 0.1], { pal: 'base', r: 0.015, lift: 0.04 })),
        Y([[0.86, 0.05], [0.84, 0.36], [0.88, 0.48], [0.94, 0.48], [0.98, 0.3], [0.98, 0.05]], 'o', "母親,護著兩個孫子", [0.06, 0.18], { pal: 'dark' }),
        Y([[0.42, 0.05], [0.58, 0.05], [0.56, 0.36], [0.54, 0.58], [0.47, 0.6], [0.44, 0.44]], 'o', "他們的父親,身披紅斗篷,高舉著劍", [0.08, 0.2], { pal: 'paper' }), Y(ov(0.5, 0.65, 0.17, 0.2), 'o', "他們父親的頭", [0.08, 0.2], { pal: 'paper' }),
        Y([[0.62, 0.05], [0.64, 0.24], [0.7, 0.36], [0.76, 0.34], [0.78, 0.2], [0.76, 0.05]], 'b', "卡蜜拉(Camilla),與敵方一人訂婚,癱倒在地", [0.14, 0.28]), Y(ov(0.71, 0.38, 0.14), 'b', "卡蜜拉的頭,低垂", [0.14, 0.28]),
        Y([[0.72, 0.05], [0.74, 0.28], [0.8, 0.38], [0.86, 0.32], [0.88, 0.05]], 'b', "薩比娜(Sabina),出身庫里亞提家族,倒靠在她身上", [0.16, 0.3]), Y(ov(0.82, 0.42, 0.14), 'b', "薩比娜的頭,低垂", [0.16, 0.3]),
        ...[0.04, 0.09, 0.14].flatMap((u0, i) => [Y(soldier(u0, 0.01 * i), 'r', "賀拉斯三兄弟之一,身體撐成楔形", [0.08 + 0.04 * i, 0.22 + 0.04 * i]), Y(ov(u0 + 0.11, 0.66 + 0.01 * i, 0.15, 0.18), 'r', "一位兄弟戴著頭盔的頭", [0.08 + 0.04 * i, 0.22 + 0.04 * i])]),
        ...[0, 1, 2].map(i => L([[0.17 + 0.05 * i, 0.6 + 0.01 * i], [0.48, 0.64 + 0.015 * i]], 'r', "一條伸出的手臂,正在宣誓", [0.35 + 0.06 * i, 0.5 + 0.06 * i], { r: 0.045 })),
        ...[-1, 0, 1].map(i => L([[0.5, 0.6], [0.5 + 0.035 * i, 0.78]], 'r', `${M.HORATII.brothers} 把劍:視覺焦點`, [0.55, 0.7], { r: 0.035 })),
        P(VP, 'r', "消失點:父親的手握在劍上", [0.6, 0.72], { r: 0.1 })];
    },
    marks: [['brothers', [0.18, 0.78]], ['swords', [0.5, 0.84]], ['women', [0.76, 0.5], 'axis'], ["三道拱門", [0.5, 0.86], 'axis']] });
  // Houdon's Washington: life-size, in his general's uniform (coat with skirts, waistcoat, breeches, riding boots), in
  // contrapposto; his right hand on a cane, his left on the fasces with his cloak and sword hung on it; a plow behind
  {
    const X = ST.washington, g0 = turntable(X, { r: 1.5 });
    const fg = asm('washington', g0, { title: work(104).title, sub: `烏東 · ${work(104).medium} · ${work(104).date}` });
    const m = mannequin(fg, { s: 2.6, name: "華盛頓" }), k = m.k;
    pose(m, { hip: 0.1, shoulder: -0.07, armL: 0.2, foreL: 0.5, armR: 0.05, foreR: 0.25, head: 0.2 });
    m.arms[1].sh.rotation.z = 0.34;
    const add = (j, geo, name, pos) => { const p = part(j, geo, { pal: 'paper', tone: 'mid', name: `華盛頓:${name}`, pos }); p.userData.home = null; return p; };
    add(m.pelvis, cyl(0.29 * k, 0.5 * k, 20, 0.22 * k), 'coat skirts, open at the front', [0, -0.2 * k, -0.01 * k]);
    add(m.chest, box(0.44 * k, 0.24 * k, 0.25 * k, 0.04 * k), 'waistcoat and coat front', [0, 0.14 * k, 0.01 * k]);
    for (const sx of [-1, 1]) add(m.chest, box(0.1 * k, 0.04 * k, 0.12 * k, 0.01 * k), 'epaulette', [sx * 0.21 * k, 0.53 * k, 0]);
    add(m.chest, cyl(0.075 * k, 0.07 * k, 14), 'stock (neckcloth)', [0, 0.55 * k, 0]);
    add(m.neck, new THREE.SphereGeometry(0.045 * k, 10, 8), 'hair, tied back in a queue', [0, 0.1 * k, -0.1 * k]);
    m.legs.forEach(l => add(l.knee, cyl(0.065 * k, 0.34 * k, 14, 0.07 * k), 'riding boot', [0, -0.27 * k, 0]));
    // the cane: from the right hand to the ground
    const hand = new THREE.Object3D(); hand.position.set(0, -0.3 * k, 0); m.arms[0].el.add(hand); fg.updateMatrixWorld(true);
    const h0 = fg.worldToLocal(hand.getWorldPosition(V()));
    const cane = rod(fg, { r: 0.022, pal: 'dark', name: "手杖" }); setRod(cane, h0, V(h0.x - 0.12, 0, h0.z + 0.12));
    // the fasces: thirteen rods bound with straps, his cloak and sword hung over it
    const fz = asm('fasces', g0, { title: "束棒", sub: `${M.HOUDON.rods} 根棒子捆在一起:各州合而為一` });
    const FX = 0.66, FZ = 0.02, FH = 1.25;
    for (let i = 0; i < M.HOUDON.rods; i++) { const a = TAU * i / M.HOUDON.rods; part(fz, cyl(0.026, FH, 8), { pal: 'red', tone: 'hi', name: `束棒:${M.HOUDON.rods} 根棒子之一`, pos: [FX + 0.11 * Math.cos(a), FH / 2, FZ + 0.11 * Math.sin(a)], ex: [0.5, 0, 0] }); }
    for (const y of [0.25, 0.65, 1.05]) part(fz, new THREE.TorusGeometry(0.14, 0.025, 6, 24).rotateX(Math.PI / 2), { pal: 'red', tone: 'mid', name: "綑紮束棒的帶子", pos: [FX, y, FZ], ex: [0.5, 0, 0] });
    part(fz, cyl(0.2, 0.45, 16, 0.12), { pal: 'paper', tone: 'mid', name: "他的軍用斗篷,披在束棒上", pos: [FX + 0.03, FH - 0.15, FZ], ex: [0.5, 0.3, 0] });
    const sw = rod(fz, { r: 0.022, pal: 'dark', name: "他的劍,掛在束棒上:已放下" }); setRod(sw, V(FX + 0.2, FH - 0.2, FZ + 0.16), V(FX + 0.32, 0.2, FZ + 0.22));
    // the plow behind his right leg: beam, share and two handles
    const pw = asm('washington2', g0, { title: "犁", sub: "放下權力的農夫,如同辛辛納圖斯" });
    const pl = (geo, name, pos, rot) => part(pw, geo, { pal: 'blue', tone: 'mid', name, pos, rot, ex: [-0.3, 0, -0.5] });
    pl(box(1.2, 0.08, 0.08, 0.02), "犁轅", [-0.3, 0.32, -0.62], [0, 0.3, 0.32]);
    pl(new THREE.ConeGeometry(0.1, 0.32, 4).rotateZ(Math.PI / 2), "犁頭", [0.24, 0.1, -0.78]);
    for (const dz of [-0.12, 0.12]) pl(box(0.06, 0.7, 0.06, 0.02), "犁柄", [-0.82, 0.42, -0.42 + dz], [0, 0, 0.75]);
    labels.push(lab('fasces', () => V(X + 1.0, 1.7, 0.3)), lab('plow', () => V(X - 1.1, 0.75, -0.8), 'axis'), lab('cane', () => V(X - 0.75, 0.4, 0.6), 'axis'));
    ups.push(s => { g0.rotation.y = 0.7 * Math.sin(M.turn(s, 'washington')); });
  }
  // Vigée Le Brun: three-quarter length, turned toward the easel at the right, head turned back to us; dark dress, white
  // ruff, red sash, curls under a white scarf; palette and brushes low at the left, the brush hand raised to the canvas,
  // on which the queen's profile is sketched in chalk
  flat('vigee', { n: 105, red: { title: "工作中的畫家", sub: "畫筆舉起,目光望向我們" }, blue: { title: "畫架上的畫布", sub: "一幅瑪麗・安東妮特的肖像" },
    items: ({ ov }) => [B([0, 0, 1, 1], 'o', "素淨的深色背景", [0, 0.08], { pal: 'base', depth: 0.02 }),
      Y([[0.06, 0], [0.1, 0.36], [0.18, 0.56], [0.28, 0.64], [0.48, 0.64], [0.58, 0.54], [0.6, 0.3], [0.64, 0]], 'o', "她深色的作畫服", [0.02, 0.12], { pal: 'dark' }),
      Y(ov(0.38, 0.62, 0.5, 0.15), 'o', "白色蕾絲皺領", [0.04, 0.14], { pal: 'paper' }), Y(ov(0.37, 0.8, 0.46, 0.4), 'o', "白頭巾下的捲髮", [0.04, 0.14], { pal: 'paper' }),
      Y(ov(0.38, 0.74, 0.3, 0.38), 'o', "她的頭,轉向我們", [0.06, 0.16], { pal: 'paper' }),
      Y([[0.06, 0.18], [0.22, 0.26], [0.3, 0.2], [0.24, 0.1], [0.1, 0.08]], 'o', "調色盤,低低地握著", [0.1, 0.2], { pal: 'paper' }), ...[0, 1, 2].map(i => L([[0.14 + 0.03 * i, 0.12], [0.08 + 0.04 * i, 0.42]], 'o', "畫筆,與調色盤一起握著", [0.12, 0.22], { pal: 'ink', r: 0.02 })),
      B([0.68, 0.06, 1.0, 0.84], 'b', "畫架上的畫布:王后瑪麗·安托瓦內特,已畫出草稿", [0.15, 0.3]), Y(ov(0.85, 0.6, 0.22, 0.28), 'b', "王后的頭,側面像", [0.25, 0.35], { pal: 'paper' }), L([[0.75, 0.34], [0.82, 0.46], [0.94, 0.44], [0.98, 0.3]], 'b', "她的肩膀,以粉筆草繪", [0.25, 0.35], { pal: 'paper', r: 0.025 }),
      Y([[0.22, 0.42], [0.58, 0.38], [0.58, 0.44], [0.22, 0.48]], 'r', "一條紅色腰帶", [0.3, 0.42]),
      L([[0.5, 0.58], [0.6, 0.46], [0.68, 0.52]], 'r', "她的手臂,舉向畫布", [0.35, 0.5], { pal: 'paper', r: 0.06 }), L([[0.66, 0.51], [0.74, 0.56]], 'r', "她的畫筆,舉向畫布", [0.4, 0.55]), P([0.38, 0.76], 'r', "她的目光,望向觀者", [0.5, 0.6], { r: 0.08 })],
    marks: [["王后的肖像", [0.84, 0.9], 'axis'], ['brush', [0.74, 0.62], 'axis'], ["她的目光", [0.38, 0.96]], ['palette', [0.12, 0.04], 'axis']] });

  // La Grande Odalisque: she lies along the canvas with her back to us, head at the left turned over her shoulder, legs
  // to the right; a blue curtain hangs at the right, the fan lies in her hand, the hookah stands at the lower right
  flat('odalisque', { n: 107, red: { title: "過長的背部", sub: `「多了兩三節脊椎」(沙龍展 ${M.ODALISQUE.salon})` }, blue: { title: "正常長度的背部", sub: "以及東方主義的道具" },
    items: ({ ov }) => [B([0, 0, 1, 1], 'o', "身後的深色牆面", [0, 0.08], { pal: 'dark', depth: 0.02 }),
      Y([[0.74, 1], [1, 1], [1, 0.3], [0.9, 0.36], [0.86, 0.6], [0.8, 0.8]], 'o', "右側厚重的帷幔", [0, 0.1], { pal: 'base' }),
      B([0, 0, 1, 0.3], 'o', "長沙發、絲綢與毛皮", [0, 0.1], { pal: 'paper' }), Y([[0.02, 0.28], [0.06, 0.52], [0.24, 0.56], [0.28, 0.3]], 'o', "她手臂下的靠墊", [0.02, 0.12], { pal: 'base' }),
      Y([[0.2, 0.56], [0.27, 0.64], [0.34, 0.65], [0.46, 0.57], [0.58, 0.49], [0.66, 0.5], [0.73, 0.46], [0.84, 0.38], [0.96, 0.32], [0.93, 0.27], [0.8, 0.3], [0.68, 0.33], [0.56, 0.34], [0.44, 0.38], [0.32, 0.44], [0.22, 0.5]], 'o', "她的身體,斜倚著,背對我們", [0.04, 0.16], { pal: 'paper' }),
      Y(ov(0.22, 0.68, 0.26, 0.3), 'o', "她的頭,越過肩膀轉回來", [0.06, 0.16], { pal: 'paper' }), Y(ov(0.2, 0.75, 0.3, 0.14, 0.2), 'o', "頭巾", [0.06, 0.16], { pal: 'base' }),
      L([[0.3, 0.58], [0.42, 0.42], [0.56, 0.3]], 'o', "她的手臂,向下垂到扇子", [0.08, 0.18], { pal: 'paper', r: 0.06 }),
      L([[0.28, 0.62], [0.42, 0.56], [0.56, 0.48], [0.66, 0.42]], 'b', "正常長度的背部(作為對照)", [0.1, 0.3], { lift: 0.2 }),
      Y([[0.56, 0.3], [0.66, 0.36], [0.7, 0.26], [0.62, 0.2]], 'b', "孔雀羽毛扇", [0.5, 0.6]), L([[0.9, 0.04], [0.9, 0.26], [0.86, 0.3]], 'b', "水煙壺", [0.55, 0.65], { r: 0.04 }),
      L([[0.28, 0.62], [0.42, 0.56], [0.56, 0.48], [0.7, 0.45], [0.66 + M.ODALISQUE.extra, 0.38]], 'r', "她被拉長的背部:安格爾所畫的脊椎", [0.35, 0.6], { r: 0.04 })],
    marks: [["過長的背部", [0.6, 0.6]], ["正常長度", [0.44, 0.36], 'axis'], ['fan', [0.63, 0.14], 'axis'], ['hookah', [0.9, 0.34], 'axis']] });

  // Liberty Leading the People: a pyramid of bodies from the dead in the foreground to the flag at its apex; Liberty
  // strides out of the smoke with the tricolor and a bayoneted musket, the man in the top hat at her right, the boy with
  // pistols at her left, a wounded worker kneeling at her feet; the towers of Notre-Dame far off at the right
  flat('liberty', { n: 108, red: { title: "自由與金字塔", sub: "由身體構成的三角形的頂點" }, blue: { title: "巴黎", sub: "三色旗與巴黎聖母院的塔樓" },
    items: ({ ov }) => [Y([[0, 0.2], [0.2, 0.7], [0.4, 0.86], [0.7, 0.8], [0.9, 0.62], [1, 0.3], [1, 0.2]], 'o', "戰場的硝煙", [0, 0.1], { pal: 'base' }),
      Y([[0.02, 0.18], [0.14, 0.22], [0.5, 0.2], [0.98, 0.16], [0.98, 0.24], [0.6, 0.28], [0.12, 0.3]], 'o', "街壘:鋪路石與木材", [0, 0.12], { pal: 'dark' }),
      Y([[0.02, 0.02], [0.08, 0.14], [0.28, 0.18], [0.36, 0.1], [0.3, 0.03]], 'o', "前景的死者:一具被剝去一半衣服的屍體", [0, 0.12], { pal: 'paper' }), Y([[0.66, 0.02], [0.7, 0.12], [0.96, 0.14], [0.98, 0.04]], 'o', "前景的死者:一名穿制服的士兵", [0, 0.12], { pal: 'paper' }),
      Y([[0.22, 0.18], [0.26, 0.5], [0.3, 0.6], [0.36, 0.58], [0.38, 0.42], [0.36, 0.18]], 'o', "戴高頂禮帽、持滑膛槍的男子:資產階級", [0.05, 0.16], { pal: 'paper' }), B([0.28, 0.62, 0.35, 0.7], 'o', "他的高頂禮帽", [0.05, 0.16], { pal: 'ink' }),
      Y([[0.12, 0.2], [0.16, 0.42], [0.22, 0.48], [0.24, 0.24]], 'o', "一名持軍刀的工人", [0.05, 0.16], { pal: 'base' }),
      Y([[0.36, 0.14], [0.38, 0.28], [0.44, 0.34], [0.48, 0.24], [0.46, 0.14]], 'o', "一名受傷的工人,跪著,抬頭望著她", [0.06, 0.18], { pal: 'paper' }),
      Y([[0.62, 0.2], [0.64, 0.46], [0.7, 0.54], [0.74, 0.44], [0.74, 0.2]], 'o', "持兩把手槍的男孩:年輕人", [0.06, 0.18], { pal: 'paper' }),
      B([0.8, 0.46, 0.83, 0.62], 'b', "巴黎聖母院的塔樓", [0.25, 0.38]), B([0.85, 0.46, 0.88, 0.62], 'b', "巴黎聖母院的塔樓", [0.25, 0.38]),
      Y([[0.5, 0.86], [0.52, 0.98], [0.66, 0.97], [0.64, 0.86]], 'b', "三色旗", [0.2, 0.34]), L([[0.5, 0.62], [0.51, 0.98]], 'b', "旗桿", [0.2, 0.34], { pal: 'ink', r: 0.025 }),
      Y([[0.4, 0.2], [0.44, 0.44], [0.46, 0.62], [0.52, 0.66], [0.56, 0.6], [0.56, 0.42], [0.6, 0.22]], 'r', "自由女神:袒胸,身穿黃色洋裝,大步向前", [0.15, 0.3]),
      Y(ov(0.51, 0.7, 0.16, 0.2), 'r', "自由女神的頭,戴著弗里吉亞帽,轉向人民", [0.15, 0.3]), L([[0.45, 0.48], [0.36, 0.6]], 'r', "她帶著刺刀的火槍", [0.2, 0.32], { r: 0.035 }),
      L([[0.05, 0.05], [0.51, 0.97], [0.95, 0.05], [0.05, 0.05]], 'r', "構圖的金字塔", [0.35, 0.65])],
    marks: [["自由", [0.42, 0.78]], ["金字塔", [0.82, 0.26], 'axis'], ['Notre-Dame', [0.84, 0.68], 'axis'], ["死者", [0.18, 0.2], 'axis']] });
  // the Palace of Westminster from across the Thames (about 25 m to a unit): Barry's long, regular river front with its
  // end pavilions and the ranges behind it, the Victoria Tower (about 98 m) at the south end, the octagonal Central
  // Tower over the Central Lobby, the Clock Tower (about 96 m) at the north; and Pugin's Gothic skin rising over it all
  {
    const X = ST.westminster, FL = 10.6, FH = 1.0, FZ = 0.9;
    ground(root, { at: [X, 0, 0], w: 15, d: 9, name: "堤岸" });
    part(root, box(15, 0.04, 2.2, 0.01), { pal: 'base', tone: 'faint', name: "泰晤士河", pos: [X, 0.02, 3.2] });
    const bp = (geo, name, pos, pal = 'paper', tone = 'mid') => part(root, geo, { pal, tone, name, pos });
    bp(box(FL, FH, 1.0, 0.02), "河畔正面:一長排規整對稱的建築", [X, FH / 2, FZ]);
    bp(box(9.0, 0.9, 3.4, 0.02), "河畔正面後方的建築排與庭院", [X, 0.45, -1.3]);
    gable(root, { at: [X, FH, FZ], w: 1.0, d: FL - 0.4, h: 0.4, pal: 'dark', name: "陡峭的石板瓦屋頂" }).rotation.y = Math.PI / 2;
    for (const x of [-5.0, -2.3, 2.3, 5.0]) { bp(box(0.9, 1.4, 1.3, 0.02), "河畔正面的亭閣", [X + x, 0.7, FZ + 0.15]); bp(new THREE.ConeGeometry(0.62, 0.45, 4).rotateY(Math.PI / 4), "亭子屋頂", [X + x, 1.62, FZ + 0.15], 'dark', 'lo'); }
    // the Victoria Tower: a square tower with corner turrets
    const VX = X - 5.0, VZ = -1.6;
    bp(box(0.92, 3.6, 0.92, 0.02), "維多利亞塔(約 98 m)", [VX, 1.8, VZ]);
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { bp(cyl(0.1, 3.85, 8), "維多利亞塔的角塔", [VX + 0.46 * dx, 1.925, VZ + 0.46 * dz]); bp(new THREE.ConeGeometry(0.11, 0.35, 8), "塔樓頂蓋", [VX + 0.46 * dx, 4.02, VZ + 0.46 * dz], 'dark', 'lo'); }
    bp(box(0.5, 0.95, 0.04, 0.01), "王室入口拱門", [VX, 0.48, VZ + 0.47], 'dark', 'lo');
    // the Central Tower: an octagon and its spire over the Central Lobby, the palace's middle
    bp(cyl(0.42, 2.7, 8).rotateY(Math.PI / 8), "中央塔,位於中央大廳上方", [X, 1.35, -1.2]);
    bp(new THREE.ConeGeometry(0.42, 0.95, 8).rotateY(Math.PI / 8), "中央塔的尖頂", [X, 3.18, -1.2], 'dark', 'lo');
    // the Clock Tower: shaft, clock stage with four faces, belfry, spire
    const CX = X + 5.7, CZ = 0.5;
    bp(box(0.5, 2.3, 0.5, 0.02), "鐘塔(伊莉莎白塔,「大笨鐘」)", [CX, 1.15, CZ]);
    bp(box(0.62, 0.5, 0.62, 0.02), "鐘面層", [CX, 2.55, CZ]);
    for (const a of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) bp(cyl(0.21, 0.03, 24).rotateX(Math.PI / 2).rotateY(a), "鐘面(每側各一個)", [CX + 0.32 * Math.sin(a), 2.55, CZ + 0.32 * Math.cos(a)], 'dark', 'lo');
    bp(box(0.5, 0.3, 0.5, 0.02), "鐘樓(大笨鐘,那口鐘)", [CX, 2.95, CZ]);
    bp(new THREE.ConeGeometry(0.4, 0.95, 4).rotateY(Math.PI / 4), "鐘塔尖頂", [CX, 3.58, CZ], 'dark', 'lo');
    const bg = asm('westminster2', root, { title: "巴里的平面", sub: "規整,並以中央大廳為軸對稱" });
    part(bg, box(10.8, 0.04, 4.6, 0.01), { pal: 'blue', tone: 'lo', name: "平面:對稱的建築基底", pos: [X, 0.02, -0.6] });
    const ax = rod(bg, { r: 0.04, pal: 'blue', name: "對稱軸" }); setRod(ax, V(X, 0.06, -3.5), V(X, 0.06, 2.6));
    // Pugin's skin: buttress strips and tracery on every bay of the front, a pinnacle on every buttress
    const rg = asm('westminster', root, { title: "普金的哥德式外皮", sub: "整體布滿扶壁、小尖塔與窗花格" });
    const strips = [], NS = 35;
    for (let i = 0; i < NS; i++) { const x = X - FL / 2 + 0.15 + (FL - 0.3) * i / (NS - 1), pav = [-5.0, -2.3, 2.3, 5.0].some(p => Math.abs(p - (x - X)) < 0.45), h = pav ? 1.4 : FH, z = pav ? FZ + 0.82 : FZ + 0.52;
      const m = part(rg, box(0.06, h, 0.06, 0.01), { pal: 'red', tone: 'mid', name: "哥德式扶壁帶與窗花格", pos: [x, h / 2, z] }); m.userData.home = null; m.userData.h = h; strips.push(m);
      const p = part(rg, new THREE.ConeGeometry(0.06, 0.3, 4), { pal: 'red', tone: 'hi', name: "小尖塔", pos: [x, h + 0.15, z] }); p.userData.home = null; p.userData.h = 0; strips.push(p); }
    for (let i = 0; i < NS - 1; i++) { const x = X - FL / 2 + 0.15 + (FL - 0.3) * (i + 0.5) / (NS - 1); const m = part(rg, box(0.16, 0.05, 0.05, 0.01), { pal: 'red', tone: 'lo', name: "扶壁之間的窗花格嵌板", pos: [x, 0.55, FZ + 0.52] }); m.userData.home = null; m.userData.h = 0; strips.push(m); }
    labels.push(lab("維多利亞塔", () => V(VX, 4.6, VZ), 'axis'), lab("鐘塔", () => V(CX, 4.4, CZ), 'axis'), lab("中央塔", () => V(X, 4.0, -1.2), 'axis'), lab("哥德式細部(普金)", () => V(X - 1.2, 1.9, 1.6)), lab("對稱軸", () => V(X, 0.2, 2.9), 'axis'));
    ups.push(s => { const u = U(s, 'westminster'); strips.forEach((m, i) => { const j = Math.floor(i / 2) % NS, t = stage(u, 0.1 + 0.5 * j / NS, 0.2 + 0.5 * j / NS); m.scale.set(1, Math.max(t, 1e-3), 1); m.visible = t > 0.01; }); });
  }
  // The Stone Breakers: a dark hillside fills the picture, with a scrap of sky at the upper right; at the left the boy,
  // bent under a basket of stones; at the right the old man kneeling on one knee in a straw hat, hammer raised
  flat('stonebreakers', { n: 113, red: { title: "老人", sub: "用鎚子敲碎石頭" }, blue: { title: "男孩", sub: "提著一籃石頭" },
    items: ({ ov }) => [Y([[0, 0.3], [0, 1], [0.8, 1], [0.9, 0.9], [1, 0.86], [1, 0.3]], 'o', "封住視野的山坡", [0, 0.1], { pal: 'dark' }),
      B([0, 0, 1, 0.14], 'o', "道路與碎石", [0, 0.1]), ...[[0.46, 0.08], [0.5, 0.12], [0.88, 0.1], [0.94, 0.06], [0.42, 0.04]].map(p => P(p, 'o', "一塊破碎的石頭", [0.04, 0.12], { r: 0.1, pal: 'paper' })),
      Y([[0.12, 0.06], [0.16, 0.3], [0.2, 0.5], [0.26, 0.62], [0.34, 0.62], [0.38, 0.5], [0.36, 0.3], [0.4, 0.06], [0.34, 0.06], [0.28, 0.26], [0.2, 0.06]], 'b', "男孩,轉過身去,穿著破襯衫", [0.12, 0.26]),
      Y(ov(0.3, 0.68, 0.18, 0.2), 'b', "男孩的頭,轉向一旁", [0.12, 0.26]), Y(ov(0.39, 0.38, 0.3, 0.2), 'b', "一籃石頭,以膝蓋頂住", [0.14, 0.28], { pal: 'paper' }),
      Y([[0.56, 0.06], [0.6, 0.28], [0.62, 0.46], [0.7, 0.54], [0.78, 0.48], [0.8, 0.3], [0.88, 0.24], [0.88, 0.06]], 'r', "老人跪著工作,臉被遮住", [0.08, 0.22]),
      Y(ov(0.71, 0.6, 0.34, 0.1), 'r', "他的草帽,遮住了臉", [0.08, 0.22])],
    marks: [["老人", [0.72, 0.76]], ['boy', [0.26, 0.78], 'axis'], ["山擋住了天空", [0.4, 0.94], 'axis']] });
  {
    const F = FL.stonebreakers, hm = guide(F.G.r, F.pan, [0, 0], [0, 1], { pal: 'red', r: 0.04, name: "他的鎚子,舉起又落下", lift: 0.3 });
    ups.push(s => { const a = 1.1 * (0.5 + 0.5 * Math.sin(TAU * 4 * U(s, 'stonebreakers'))); hm.set([0.66, 0.4], [0.66 - 0.14 * Math.cos(a), 0.4 + 0.3 * Math.sin(a)]); });
  }

  // The Saint-Lazare Station: inside the shed, its iron-and-glass roof rising to a peak at the centre; through the open
  // end, the apartment buildings of the Batignolles in light; a locomotive arriving at the centre-left, tracks running in
  flat('lazare', { n: 116, red: { title: "火車棚", sub: "鋼鐵與玻璃:現代巴黎" },
    items: [Y([[0, 0.6], [0.5, 0.94], [0.5, 1], [0, 1]], 'o', "玻璃屋頂,從下方看", [0, 0.1], { pal: 'dark' }), Y([[1, 0.6], [0.5, 0.94], [0.5, 1], [1, 1]], 'o', "玻璃屋頂,從下方看", [0, 0.1], { pal: 'dark' }),
      ...[[0.3, 0.4, 0.4, 0.62], [0.4, 0.4, 0.52, 0.7], [0.52, 0.4, 0.62, 0.66], [0.62, 0.4, 0.72, 0.6]].map(d => B(d, 'o', "棚頂另一端的公寓大樓,沐浴在陽光下", [0.02, 0.12], { pal: 'paper' })),
      B([0, 0, 0.26, 0.2], 'o', "平台", [0, 0.1]), ...[0.3, 0.42, 0.6, 0.75, 0.9].map(u => L([[u, 0], [0.5 + (u - 0.5) * 0.25, 0.38]], 'o', "鐵軌,延伸進車站", [0.02, 0.12], { pal: 'base', r: 0.015, lift: 0.04 })),
      Y([[0.34, 0.08], [0.34, 0.34], [0.38, 0.38], [0.38, 0.46], [0.42, 0.46], [0.42, 0.38], [0.54, 0.36], [0.54, 0.08]], 'o', "一輛火車頭迎面駛入", [0.05, 0.15], { pal: 'ink' }),
      B([0.72, 0.18, 0.98, 0.36], 'o', "右側停著一列火車", [0.05, 0.15], { pal: 'dark' }), ...[0.08, 0.14, 0.62].map(u => B([u, 0.12, u + 0.025, 0.24], 'o', "月台上的旅客", [0.06, 0.16], { pal: 'ink' })),
      L([[0, 0.6], [0.5, 0.94], [1, 0.6]], 'r', "火車棚的屋頂:鐵桁架與玻璃", [0.1, 0.3], { r: 0.04 }), ...[0.12, 0.25, 0.75, 0.88].map(u => L([[u, 0.6 + 0.68 * Math.min(u, 1 - u)], [u, 0.6]], 'r', "鐵桁架斜撐", [0.18, 0.32])),
      L([[0, 0.6], [1, 0.6]], 'r', "鐵拉梁", [0.15, 0.3]), L([[0.05, 0.0], [0.05, 0.6]], 'r', "鐵柱", [0.2, 0.3]), L([[0.95, 0.0], [0.95, 0.6]], 'r', "鐵柱", [0.2, 0.3])],
    marks: [["鋼鐵與玻璃", [0.5, 1.02]], ['steam', [0.3, 0.74], 'axis'], ['locomotive', [0.44, 0.03], 'axis'], ["城市", [0.66, 0.68], 'axis']] });
  {
    const F = FL.lazare, g = asm('lazare2', root, { title: "蒸汽", sub: "煙與光,隨著你的注視而變化" });
    const puffs = Array.from({ length: 6 }, (_, i) => { const m = blk(g, F.pan, [0, 0, 0.12, 0.08], { pal: 'blue', name: "蒸汽,藍灰色並被照亮", lift: 0.2 }); m.userData.home = null; return { m, i }; });
    ups.push(s => { const u = U(s, 'lazare'); for (const { m, i } of puffs) { const f = M.frac(u * 2 + i / 6); m.position.copy(F.pan.P(0.4 + 0.3 * (f - 0.2) * (i % 2 ? 1 : -1), 0.46 + 0.36 * f, 0.24)); grow(m, Math.sin(Math.PI * f)); } });
  }

  // Velasco's Valley of Mexico: a high, wide panorama. The rocky hill of Santa Isabel in the foreground left, figures on
  // its path; the valley floor below; Mexico City small in the middle distance, Lake Texcoco beyond it; the volcanoes
  // Popocatépetl and Iztaccíhuatl on the far horizon; a great sky
  flat('velasco', { n: 118, red: { title: "墨西哥城", sub: "山谷中的首都" }, blue: { title: "特斯科科湖", sub: "這座城市所建湖泊的遺跡" },
    items: [B([0, 0.26, 1, 0.48], 'o', "谷底,從上方望去", [0, 0.1], { pal: 'base' }),
      Y([[0.5, 0.48], [0.6, 0.56], [0.64, 0.6], [0.68, 0.56], [0.78, 0.48]], 'o', "波波卡特佩特火山", [0.08, 0.22], { pal: 'dark' }), Y([[0.76, 0.48], [0.82, 0.54], [0.88, 0.56], [0.96, 0.53], [1, 0.48]], 'o', "伊斯塔西瓦特爾火山(Iztaccíhuatl),「沉睡的女人」", [0.1, 0.24], { pal: 'dark' }),
      Y([[0.6, 0.56], [0.64, 0.6], [0.68, 0.56], [0.64, 0.57]], 'o', "波波卡特佩特火山(Popocatépetl)上的雪", [0.12, 0.24], { pal: 'paper' }),
      Y([[0, 0], [0, 0.4], [0.12, 0.38], [0.3, 0.3], [0.5, 0.18], [0.62, 0.06], [0.64, 0]], 'o', "聖伊莎貝爾的山坡,多岩石,近景", [0, 0.12], { pal: 'paper' }),
      L([[0.06, 0.02], [0.14, 0.16], [0.3, 0.24], [0.42, 0.18]], 'o', "山坡上的一條小徑", [0.04, 0.16], { pal: 'base', r: 0.02 }), ...[[0.2, 0.2], [0.23, 0.21]].map(p => P(p, 'o', "小徑上的小人物", [0.06, 0.18], { r: 0.05, pal: 'ink' })),
      Y([[0.5, 0.38], [0.6, 0.42], [0.8, 0.43], [0.9, 0.4], [0.82, 0.36], [0.6, 0.35]], 'b', "特斯科科湖", [0.2, 0.34]),
      Y([[0.34, 0.36], [0.38, 0.4], [0.46, 0.41], [0.5, 0.38], [0.44, 0.35]], 'r', "墨西哥城", [0.35, 0.45]), L([[0.14, 0.24], [0.42, 0.38]], 'r', "遠景,從山丘望向城市", [0.45, 0.65])],
    marks: [["墨西哥城", [0.42, 0.46]], ["特斯科科湖", [0.72, 0.38], 'axis'], ["火山", [0.75, 0.64], 'axis'], ["山坡", [0.18, 0.34], 'axis']] });

  // The Starry Night: the cypress, a dark flame, rising at the left over the whole height; the village low at the centre
  // and right below rolling hills, its church steeple pricking the skyline; the sky above it all: the great double swirl,
  // eleven stars in their halos, the crescent moon at the upper right
  const STARS = [[0.08, 0.86], [0.2, 0.92], [0.3, 0.8], [0.38, 0.9], [0.52, 0.86], [0.62, 0.78], [0.66, 0.92], [0.74, 0.82], [0.78, 0.66], [0.56, 0.62], [0.28, 0.62]].slice(0, M.STARRY.stars);
  const starry = flat('starry', { n: 120, red: { title: "天空", sub: `一道漩渦、${M.STARRY.stars} 顆星星與一彎新月` }, blue: { title: "柏樹", sub: "連接大地與天空的一道暗色火焰" },
    items: ({ spiral, circ }) => [Y([[0, 0], [0, 0.42], [0.2, 0.38], [0.4, 0.42], [0.6, 0.46], [0.8, 0.52], [1, 0.48], [1, 0]], 'o', "村莊後方起伏的丘陵", [0, 0.1], { pal: 'dark' }),
      B([0.26, 0, 1, 0.24], 'o', "山谷中的村莊", [0, 0.1], { pal: 'base' }),
      ...[[0.32, 0.12], [0.4, 0.16], [0.5, 0.1], [0.58, 0.18], [0.7, 0.12], [0.78, 0.18], [0.86, 0.1], [0.94, 0.16]].map(([u, v]) => B([u, v, u + 0.05, v + 0.04], 'o', "一間房屋,窗戶亮著燈", [0.04, 0.14], { pal: 'paper' })),
      L([[0.6, 0.18], [0.6, 0.42]], 'b', "教堂尖塔", [0.05, 0.15], { r: 0.035 }),
      Y([[0.06, 0], [0.1, 0.3], [0.12, 0.6], [0.16, 0.85], [0.18, 0.98], [0.21, 0.82], [0.24, 0.55], [0.27, 0.28], [0.3, 0]], 'b', "柏樹,一團深色的火焰", [0.15, 0.35]),
      L(spiral(0.45, 0.72, 0.1, 0.55, 1.5), 'r', "橫越天空的巨大漩渦", [0.1, 0.45]), L(spiral(0.62, 0.66, 0.06, 0.35, 1.2), 'r', "它所匯入的較小漩渦", [0.15, 0.45]),
      L([[0.0, 0.58], [0.3, 0.62], [0.6, 0.6], [1, 0.56]], 'r', "翻滾的天空條帶", [0.3, 0.55]),
      ...STARS.map(p => P(p, 'r', 'A star in its halo', [0.4, 0.55], { r: 0.08 })), ...STARS.map(p => L(circ(p[0], p[1], 0.2, 14), 'r', "一顆星星的光暈", [0.42, 0.56], { r: 0.015 })),
      Y([...circ(0.89, 0.86, 0.32, 16, -1.2, 1.9), ...circ(0.91, 0.87, 0.24, 16, 1.7, -1.0).slice(1)], 'r', "新月", [0.45, 0.6])],
    marks: [['swirl', [0.45, 0.98]], ['cypress', [0.2, 1.02], 'axis'], ['steeple', [0.64, 0.46], 'axis'], ['moon', [0.9, 0.98], 'axis']],
    up: (u, els) => { for (const e of els) if (e.it.name === 'A star in its halo' && stage(u, 0.4, 0.55) > 0.99) e.m.scale.setScalar(1 + 0.25 * Math.sin(TAU * 4 * u + e.m.position.x)); } });

  // The Coiffure: a half-dressed woman seated, her back three-quarters to us, arms raised to pin up her hair before a
  // mirror; the drypoint line gives her body, the aquatint the flat tones of skirt, striped wall, chair and carpet
  flat('coiffure', { n: 121, red: { title: "乾點針法:線條", sub: "直接刻劃在銅版上" }, blue: { title: "飛塵蝕刻法:平塗色調", sub: "日本風格的色塊區域" },
    items: ({ ov }) => [B([0, 0.2, 1, 1], 'b', "飛塵腐蝕版畫:淺色條紋壁紙", [0.4, 0.52], { pal: 'base', depth: 0.02, lv: 0 }),
      B([0.0, 0.0, 1, 0.22], 'b', "飛塵蝕刻:有花紋的地毯", [0.4, 0.55]), B([0.66, 0.42, 0.94, 0.9], 'b', "飛塵蝕刻:鏡子", [0.45, 0.6]), Y(ov(0.78, 0.7, 0.2, 0.26), 'b', "她的臉,映在鏡中", [0.55, 0.65], { pal: 'paper' }),
      Y([[0.24, 0.1], [0.26, 0.3], [0.3, 0.44], [0.6, 0.44], [0.64, 0.28], [0.68, 0.1]], 'b', "飛塵蝕刻:裙子,一整片平塗的顏色", [0.5, 0.65]),
      Y([[0.02, 0.1], [0.04, 0.6], [0.18, 0.62], [0.2, 0.1]], 'b', "飛塵腐蝕版畫:有花紋的扶手椅", [0.55, 0.7]),
      L([[0.32, 0.44], [0.3, 0.6], [0.34, 0.72], [0.42, 0.78], [0.52, 0.78], [0.58, 0.68], [0.6, 0.44]], 'r', "乾刻針線條:女子的背與肩", [0.05, 0.3]),
      L([[0.36, 0.74], [0.34, 0.86], [0.42, 0.94], [0.5, 0.92]], 'r', "乾刻針線條:她舉到頭髮上的手臂", [0.15, 0.35]), L([[0.56, 0.74], [0.6, 0.86], [0.54, 0.94]], 'r', "乾刻針線條:她另一隻舉起的手臂", [0.15, 0.35]),
      L(ov(0.47, 0.86, 0.2, 0.24).concat([ov(0.47, 0.86, 0.2, 0.24)[0]]), 'r', "乾刻針線條:她的頭與頭髮", [0.2, 0.38])],
    marks: [["乾點針線條", [0.22, 0.7]], ["飛塵蝕刻色調", [0.84, 0.96], 'axis'], ['mirror', [0.8, 0.38], 'axis']] });

  // The Scream: the figure in the foreground, hands to its skull-like head, its body a wavering S; behind it the bridge
  // railing runs straight back to the left, where two figures walk on; the fjord and the blood-red sky swirl at the right
  {
    const sc = flat('scream', { n: 122, red: { title: "尖叫的人物", sub: "雙手抱頭,臉像骷髏" }, blue: { title: "天空與峽灣", sub: "與尖叫相呼應的條帶" },
      items: ({ ov }) => [Y([[0, 0], [1, 0], [1, 0.2], [0, 0.62]], 'o', "橋面", [0, 0.15], { pal: 'base' }),
        Y([[0.44, 0.5], [0.6, 0.62], [0.8, 0.6], [1, 0.66], [1, 0.3], [0.7, 0.4]], 'o', "峽灣,有兩艘小船", [0, 0.15], { pal: 'paper' }),
        ...[0, 0.05, 0.1].map(d => L([[1, 0.1 + d], [0, 0.6 + d * 0.3]], 'o', "橋的欄杆,向後急遽退去", [0, 0.15], { pal: 'dark', r: 0.03, lift: 0.1 })),
        P([0.08, 0.66], 'o', "兩個繼續向前走的人物", [0.05, 0.2], { r: 0.08, pal: 'ink' }), P([0.13, 0.64], 'o', "兩個繼續向前走的人物", [0.05, 0.2], { r: 0.08, pal: 'ink' }),
        Y([[0.36, 0], [0.4, 0.12], [0.44, 0.24], [0.4, 0.34], [0.44, 0.42], [0.52, 0.42], [0.54, 0.32], [0.5, 0.22], [0.54, 0.1], [0.56, 0]], 'r', "人物的身體,一道搖晃的 S 形", [0.15, 0.35]),
        Y(ov(0.47, 0.46, 0.25, 0.33), 'r', "頭部:骷髏,嘴巴張開", [0.3, 0.45], { pal: 'paper' }), ...[0.4, 0.54].map(u => L([[u, 0.36], [u, 0.46]], 'r', "雙手按在頭上", [0.32, 0.46], { r: 0.05 }))],
      marks: [["尖叫", [0.47, 0.6]], ["橋欄杆", [0.2, 0.46], 'axis'], ['sky', [0.7, 0.96], 'axis'], ['fjord', [0.84, 0.56], 'axis']] });
    const waves = Array.from({ length: 5 }, (_, j) => Array.from({ length: 10 }, (_, i) => guide(sc.G.b, sc.pan, [0, 0], [0, 1], { pal: 'blue', name: j < 3 ? "旋轉的天空條帶" : "峽灣彎曲的岸線", lift: 0.14 })));
    ups.push(s => { const u = U(s, 'scream'), t = stage(u, 0.3, 0.5); waves.forEach((ws, j) => ws.forEach((g, i) => { const p = k => [0.3 + 0.7 * k / 10, (j < 3 ? 0.74 + 0.08 * j : 0.46 + 0.06 * (j - 3)) + 0.03 * Math.sin(TAU * (k / 4 + u * 2) + j)]; g.set(p(i), p(i + 1)); g.visible = t * 10 > i; })); });
  }

  // Gauguin's frieze, read right to left: a sleeping baby and three women at the right; at the centre a figure reaching
  // up to pick fruit; seated figures, a child eating fruit, goats and cats; the blue idol at the left with its arms raised;
  // an old woman crouched at the far left; the sea and mountains behind; yellow corners like a damaged fresco
  flat('gauguin', { n: 123, red: { title: "由右往左閱讀", sub: "從出生到死亡" }, blue: { title: "偶像", sub: "一尊藍色的神,「彼岸」" },
    items: ({ ov }) => [Y([[0, 0.55], [0.3, 0.62], [0.6, 0.6], [1, 0.66], [1, 0.84], [0, 0.84]], 'o', "海與遠山", [0, 0.1], { pal: 'base' }),
      ...[[0.62, 0.62, 0.66, 1], [0.7, 0.66, 0.73, 1], [0.32, 0.58, 0.35, 0.94]].map(d => B(d, 'o', "一截樹幹", [0, 0.1], { pal: 'dark' })),
      B([0, 0.84, 0.2, 1], 'o', "帶有標題的黃色角落,像受損的濕壁畫", [0.06, 0.16], { pal: 'paper' }), B([0.82, 0.84, 1, 1], 'o', "帶有簽名的黃色角落", [0.06, 0.16], { pal: 'paper' }),
      Y(ov(0.92, 0.12, 0.3, 0.12), 'o', "一個熟睡的嬰兒:我們從哪裡來?", [0, 0.12], { pal: 'paper' }),
      ...[[0.8, 0.04, 0.88, 0.36], [0.86, 0.04, 0.96, 0.4]].map(d => B(d, 'o', "兩名女子,蹲在嬰兒旁", [0.02, 0.14], { pal: 'paper' })),
      ...[[0.66, 0.08, 0.74, 0.5], [0.58, 0.06, 0.64, 0.38]].map(d => B(d, 'o', "兩個身穿紫袍、正在行走的人物", [0.02, 0.14], { pal: 'base' })),
      Y([[0.46, 0.04], [0.48, 0.5], [0.46, 0.84], [0.5, 0.96], [0.54, 0.84], [0.52, 0.5], [0.54, 0.04]], 'o', "一個摘果子的人:我們是什麼?", [0.02, 0.14], { pal: 'paper' }),
      B([0.36, 0.04, 0.42, 0.28], 'o', "一個吃水果的孩子", [0.04, 0.16], { pal: 'paper' }), Y(ov(0.4, 0.06, 0.3, 0.12), 'o', "山羊與一隻貓", [0.04, 0.16], { pal: 'base' }),
      ...[[0.12, 0.04, 0.2, 0.34], [0.26, 0.04, 0.32, 0.3]].map(d => B(d, 'o', "一位坐著、正在思考的年輕女子", [0.04, 0.16], { pal: 'paper' })),
      Y([[0.02, 0.04], [0.03, 0.24], [0.08, 0.3], [0.12, 0.24], [0.12, 0.04]], 'o', "一位接近死亡的老婦人:我們往哪裡去?", [0.04, 0.16], { pal: 'paper' }), Y(ov(0.08, 0.06, 0.18, 0.07), 'o', "一隻白鳥,抓著一隻蜥蜴", [0.05, 0.17], { pal: 'paper' }),
      Y([[0.2, 0.36], [0.2, 0.62], [0.17, 0.78], [0.2, 0.8], [0.24, 0.68], [0.28, 0.8], [0.31, 0.78], [0.28, 0.62], [0.28, 0.36]], 'b', "偶像,雙臂舉起", [0.12, 0.25]),
      L([[0.96, 0.55], [0.7, 0.58], [0.5, 0.56], [0.3, 0.55], [0.06, 0.5]], 'r', "由右往左的閱讀順序:出生、生活、死亡", [0.2, 0.8], { r: 0.04 })],
    marks: [['birth', [0.92, 0.22]], ['life', [0.5, 1.02]], ['death', [0.08, 0.36]], ['idol', [0.24, 0.86], 'axis']] });

  {
    // Mont Sainte-Victoire (the Philadelphia canvas): the mountain across the upper third, its peak right of centre and
    // a long slope to the left; below it the plain as a patchwork of colour planes, a few houses; patches of sky above
    const tiles = []; seed = 11;
    for (let i = 0; i < 48; i++) { const u0 = 0.02 + 0.96 * rand(), v0 = 0.02 + 0.52 * rand(); tiles.push(B([u0, v0, Math.min(u0 + 0.08, 0.98), v0 + 0.05], i % 3 ? 'o' : 'b', i % 3 ? "一塊色彩:土地的一個平面" : "一塊色彩:藍綠色,處於陰影中的平面", [0.05 + 0.6 * i / 48, 0.1 + 0.6 * i / 48], { pal: i % 3 ? (i % 2 ? 'base' : 'paper') : 'blue' })); }
    for (let i = 0; i < 12; i++) { const u0 = 0.02 + 0.9 * rand(), v0 = 0.82 + 0.12 * rand(); tiles.push(B([u0, v0, u0 + 0.08, v0 + 0.04], i % 2 ? 'o' : 'b', "一片天空,鋪成一個平面", [0.3 + 0.03 * i, 0.4 + 0.03 * i], { pal: i % 2 ? 'base' : 'blue' })); }
    for (const [u, v] of [[0.3, 0.42], [0.52, 0.36], [0.7, 0.46]]) tiles.push(B([u, v, u + 0.04, v + 0.035], 'o', "一間房屋,赭色的立方體", [0.2, 0.3], { pal: 'paper' }));
    flat('victoire', { n: 125, red: { title: "山", sub: "聖維克多山,靠近艾克斯-普羅旺斯" }, blue: { title: "色塊", sub: "構築空間的平面" },
      items: [...tiles, Y([[0.0, 0.58], [0.2, 0.64], [0.4, 0.72], [0.56, 0.84], [0.62, 0.88], [0.7, 0.8], [0.84, 0.7], [1, 0.62], [1, 0.57], [0, 0.57]], 'r', "《聖維克多山》", [0.55, 0.7]),
        L([[0.4, 0.72], [0.6, 0.62]], 'r', "陰影中的山的一個平面", [0.6, 0.72], { pal: 'paper', r: 0.02 })],
      marks: [["山", [0.62, 0.96]], ["色彩的平面", [0.2, 0.08], 'axis']] });
  }

  // Les Demoiselles d'Avignon: five women made of flat, angular planes in a shallow space of shattered curtains. At the
  // left one strides in profile, parting a curtain; two at the centre face us, arms raised behind their heads; at the right
  // one parts the curtain above, and one squats below with her back to us and her mask-face turned; fruit at the bottom
  flat('demoiselles', { n: 126, red: { title: "面具般的臉", sub: "右側的兩個人物" }, blue: { title: "伊比利亞式的臉", sub: "左側與中央的人物" },
    items: ({ ov }) => [Y([[0.18, 1], [0.28, 0.7], [0.4, 0.92], [0.5, 0.6], [0.64, 1]], 'o', "破碎的藍白色帷幔", [0, 0.1], { pal: 'dark' }), Y([[0.6, 0.0], [0.62, 0.5], [0.72, 0.44], [1, 0.6], [1, 0]], 'o', "蹲著人物後方破碎的帷幔", [0, 0.1], { pal: 'dark' }),
      Y([[0.03, 0.06], [0.08, 0.5], [0.06, 0.82], [0.14, 0.88], [0.2, 0.7], [0.18, 0.4], [0.22, 0.06], [0.14, 0.3]], 'o', "側面大步前行的人物,正撥開帷幔", [0, 0.14], { pal: 'base' }),
      Y([[0.24, 0.08], [0.26, 0.4], [0.22, 0.66], [0.25, 0.8], [0.38, 0.8], [0.4, 0.62], [0.38, 0.36], [0.4, 0.08], [0.32, 0.3]], 'o', "面朝我們的人物,雙臂高舉到腦後", [0.02, 0.16], { pal: 'base' }),
      Y([[0.42, 0.1], [0.44, 0.42], [0.4, 0.66], [0.43, 0.82], [0.58, 0.82], [0.58, 0.62], [0.56, 0.4], [0.58, 0.1], [0.5, 0.36]], 'o', "面朝我們的人物,雙臂高舉到腦後", [0.04, 0.18], { pal: 'base' }),
      Y([[0.66, 0.44], [0.7, 0.7], [0.66, 0.9], [0.78, 0.96], [0.9, 0.86], [0.88, 0.6], [0.92, 0.44]], 'o', "站立的人物,撥開帷幔,臉如面具", [0.06, 0.2], { pal: 'base' }),
      Y([[0.62, 0.06], [0.66, 0.3], [0.74, 0.42], [0.86, 0.38], [0.92, 0.2], [0.86, 0.06]], 'o', "蹲著的人物,背對我們,臉轉向我們", [0.08, 0.22], { pal: 'base' }),
      Y([[0.38, 0.0], [0.42, 0.12], [0.6, 0.12], [0.56, 0.0]], 'o', "向前突出的桌子,上面擺著水果靜物", [0.1, 0.24], { pal: 'dark' }), Y(ov(0.48, 0.09, 0.2, 0.08, 0.3), 'o', "一片甜瓜", [0.12, 0.26], { pal: 'paper' }),
      ...[[0.12, 0.86], [0.32, 0.84], [0.5, 0.84]].map(p => Y(ov(p[0], p[1], 0.16, 0.21), 'b', "一張仿古伊比利亞雕刻的臉:大眼睛,平面", [0.3, 0.45])),
      Y([[0.72, 0.82], [0.76, 0.98], [0.86, 0.96], [0.88, 0.8], [0.8, 0.72]], 'r', "一張如非洲面具的臉:修長,有條紋", [0.5, 0.65]), Y([[0.74, 0.32], [0.76, 0.46], [0.86, 0.48], [0.88, 0.34], [0.8, 0.26]], 'r', "一張如非洲面具的臉,在身體上轉了向", [0.5, 0.65])],
    marks: [["面具般的臉", [0.8, 1.04]], ["伊比利亞式的臉", [0.3, 0.97], 'axis'], ['fruit', [0.48, 0.16], 'axis']] });

  // Klimt's Kiss: on a square of gold, the couple stands at the edge of a flowered meadow; he bends his head over hers,
  // she kneels with her face turned up, eyes closed; one golden robe wraps them, his patterned with black and white
  // rectangles, hers with circles and flowers; her bare feet curl over the meadow's edge
  {
    const its = [B([0, 0, 1, 1], 'o', "撒有金屑的背景", [0, 0.06], { pal: 'base', depth: 0.02 }),
      Y([[0.1, 0], [0.12, 0.2], [0.3, 0.32], [0.56, 0.26], [0.72, 0.18], [0.76, 0.0]], 'o', "開滿花的草地,盡頭是懸崖邊緣", [0, 0.1], { pal: 'paper' }),
      Y([[0.4, 0.9], [0.48, 0.98], [0.58, 0.94], [0.62, 0.7], [0.64, 0.42], [0.68, 0.2], [0.62, 0.15], [0.52, 0.22], [0.42, 0.36], [0.36, 0.62]], 'o', "包裹在同一件金色長袍中的一對男女", [0.02, 0.14], { pal: 'paper' }),
      Y([[0.44, 0.82], [0.48, 0.92], [0.56, 0.9], [0.56, 0.8]], 'o', "他的頭,低垂,戴著常春藤冠", [0.08, 0.18], { pal: 'dark' }),
      Y([[0.5, 0.62], [0.54, 0.74], [0.62, 0.72], [0.6, 0.6]], 'o', "她的臉,朝上,雙眼緊閉", [0.1, 0.2], { pal: 'paper' }), L([[0.6, 0.17], [0.68, 0.12]], 'o', "她的赤腳,伸出邊緣之外", [0.1, 0.2], { pal: 'paper', r: 0.05 })];
    for (let i = 0; i < 12; i++) its.push(B([0.4 + 0.045 * (i % 3), 0.46 + 0.1 * Math.floor(i / 3), 0.43 + 0.045 * (i % 3), 0.52 + 0.1 * Math.floor(i / 3)], 'r', "男子長袍上的黑白長方形", [0.2 + 0.02 * i, 0.3 + 0.02 * i], { pal: i % 2 ? 'red' : 'ink' }));
    for (let i = 0; i < 10; i++) its.push(P([0.53 + 0.04 * (i % 3), 0.24 + 0.08 * Math.floor(i / 3)], 'b', "女子長袍上的彩色圓形與花朵", [0.45 + 0.02 * i, 0.55 + 0.02 * i], { r: 0.09 }));
    flat('klimt', { n: 128, red: { title: "男子", sub: "長方形:陽剛的圖案" }, blue: { title: "女人", sub: "圓形與花朵" }, items: its,
      marks: [['rectangles', [0.3, 0.8]], ['circles', [0.76, 0.36], 'axis'], ["金色底面", [0.16, 0.6], 'axis'], ['meadow', [0.3, 0.12], 'axis']] });
  }

  // The Portuguese: a guitarist in a café dissolved into a grid of small shaded facets, browns and greys; the figure a
  // pyramid of planes, the guitar's sound hole and strings at its centre; stenciled letters and numbers laid flat on top
  flat('portuguese', { n: 130, red: { title: "模板刻印的字母", sub: "破碎表面上的平面符號" }, blue: { title: "吉他手", sub: "由多面體構成的金字塔" },
    items: () => { seed = 17; const fac = [];
      for (let i = 0; i < 22; i++) { const u = 0.05 + 0.9 * rand(), v = 0.05 + 0.9 * rand(), a = 0.04 + 0.06 * rand(); fac.push(Y([[u, v], [u + a, v + 0.02], [u + 0.02, v + a * 1.2]], 'o', "一小片陰影面", [0.02 * (i % 10), 0.15 + 0.02 * (i % 10)], { pal: i % 3 ? 'base' : 'dark' })); }
      return [...fac, ...[[[0, 0.2], [0.6, 1]], [[0.2, 0], [1, 0.8]], [[0, 0.6], [0.5, 0]], [[0.4, 1], [1, 0.3]], [[0.15, 1], [0.15, 0]], [[0.8, 1], [0.8, 0]], [[0, 0.45], [1, 0.45]]].map(d => L(d, 'o', "多面的平面:分析立體主義的格網", [0, 0.25], { pal: 'dark', r: 0.02 })),
        L([[0.25, 0.08], [0.5, 0.82], [0.75, 0.08], [0.25, 0.08]], 'b', "人物:由平面構成的金字塔", [0.25, 0.45]), P([0.5, 0.36], 'b', "吉他的音孔", [0.35, 0.5], { r: 0.12 }),
        ...[0.46, 0.49, 0.52, 0.55].map(u => L([[u, 0.2], [u, 0.5]], 'b', "吉他的琴弦", [0.4, 0.55], { r: 0.012 })),
        B([0.5, 0.86, 0.8, 0.9], 'r', "模板刻印的字母:D BAL", [0.55, 0.65]), B([0.6, 0.76, 0.76, 0.8], 'r', "模板刻印的字母:CO", [0.6, 0.7]), B([0.06, 0.56, 0.2, 0.6], 'r', "模板刻印的數字:10,40", [0.65, 0.75])];
    },
    marks: [["D BAL", [0.65, 0.96]], ['10,40', [0.13, 0.66]], ['guitarist', [0.5, 0.04], 'axis']] });
  // Goldfish: a tabletop tipped up toward us, a bowl seen from the side, four red fish going round
  {
    const X = ST.goldfish;
    part(root, cyl(0.12, 1.1, 16), { pal: 'base', tone: 'lo', name: "桌腳", pos: [X, 0.55, 0] });
    const tg = asm('goldfish2', root, { title: "桌面與植物", sub: "從上方看到的桌面,朝我們傾斜" });
    part(tg, cyl(1.5, 0.08, 40), { pal: 'blue', tone: 'mid', name: "圓形桌面,向上傾斜", pos: [X, 1.15, 0], rot: [0.45, 0, 0], ex: [0, 0, 0.6] });
    for (let i = 0; i < 7; i++) { const a = -0.4 + 1.2 * Math.PI * i / 6; part(tg, new THREE.ConeGeometry(0.22, 1.2, 8), { pal: 'blue', tone: 'mid', name: "植物與葉子(綠色,是魚的互補色)", pos: [X + 2.2 * Math.cos(a), 0.6, -1.4 - 0.5 * Math.sin(a)], ex: [0, 0.5, 0] }); }
    const fg = asm('goldfish', root, { title: "金魚", sub: `${M.GOLDFISH.fish} 條紅橙色的魚,從側面看到的魚缸` });
    const bowl = clear(part(fg, new THREE.CylinderGeometry(0.62, 0.55, 1.3, 32, 1, true), { pal: 'paper', tone: 'mid', name: "玻璃魚缸,從側面看" }), 0.25); bowl.position.set(X, 1.9, 0); bowl.userData.home = bowl.position.clone();
    bowl.material.side = THREE.DoubleSide;
    const fish = Array.from({ length: M.GOLDFISH.fish }, (_, i) => { const m = part(fg, new THREE.SphereGeometry(0.13, 14, 10).scale(1.8, 0.8, 0.8), { pal: 'red', tone: 'hi', name: "《金魚》" }); m.userData.home = null; return { m, i }; });
    labels.push(lab("從側面看到的魚", () => V(X + 1.0, 2.8, 0)), lab("從上方看到的桌子", () => V(X + 1.7, 1.3, 1.2), 'axis'));
    ups.push(s => { const u = U(s, 'goldfish'); for (const { m, i } of fish) { const a = TAU * ((i % 2 ? -1 : 1) * u * (1 + (i >> 1)) + i / 4); m.position.set(X + 0.35 * Math.cos(a), 1.55 + 0.18 * i, 0.35 * Math.sin(a)); m.rotation.y = -a + (i % 2 ? 0 : Math.PI); } });
  }

  {
    seed = 23; const its = [];
    for (let i = 0; i < 9; i++) { const a = [rand(), rand()], b = [rand(), rand()]; its.push(L([a, b], 'o', "黑色線條,畫得很快", [0.03 * i, 0.03 * i + 0.12], { pal: 'ink', r: 0.02 })); }
    for (let i = 0; i < 6; i++) { const u0 = 0.05 + 0.8 * rand(), v0 = 0.05 + 0.8 * rand(); its.push(B([u0, v0, u0 + 0.1 + 0.08 * rand(), v0 + 0.08 + 0.1 * rand()], i % 2 ? 'r' : 'b', i % 2 ? "一抹紅色爆發:響亮的音符" : "一片藍色:低沉的音符", [0.3 + 0.07 * i, 0.38 + 0.07 * i], { rz: rand() - 0.5 })); }
    flat('kandinsky', { n: 132, red: { title: "暖色", sub: "響亮、向前推進的音符" }, blue: { title: "冷色", sub: "低沉、向後退去的音符" }, items: its,
      marks: [["色彩如音樂", [0.5, 1.02]]],
      up: (u, els) => { els.forEach((e, i) => { if (e.m && stage(u, ...e.t) > 0.99) e.m.scale.setScalar(1 + 0.15 * Math.max(0, Math.sin(TAU * 8 * u + i))); }); } });
  }

  // Kirchner's Self-Portrait as a Soldier: the painter in the foreground in his blue uniform and cap, cigarette in his
  // mouth, blank-eyed, raising the bloody stump of his right hand; behind him a nude model and, at the right, a canvas
  flat('kirchner', { n: 133, red: { title: "被砍斷的手", sub: "作畫的手,不見了" }, blue: { title: "軍服", sub: "是士兵的,藝術家就在其中" },
    items: ({ ov }) => [B([0, 0, 1, 1], 'o', "工作室的牆", [0, 0.08], { pal: 'base', depth: 0.02 }),
      Y([[0.6, 0.2], [0.58, 0.5], [0.62, 0.72], [0.7, 0.8], [0.78, 0.72], [0.8, 0.5], [0.84, 0.2]], 'o', "他身後的一名裸體模特兒", [0, 0.14], { pal: 'paper' }), Y(ov(0.71, 0.84, 0.22, 0.26), 'o', "模特兒的頭", [0, 0.14], { pal: 'paper' }),
      B([0.88, 0.18, 1.0, 0.74], 'o', "一塊尚未上色的畫布", [0, 0.14]),
      Y([[0.04, 0], [0.08, 0.5], [0.16, 0.66], [0.42, 0.66], [0.52, 0.5], [0.54, 0.0]], 'b', "他的軍服:他成為的士兵", [0.06, 0.2]),
      Y(ov(0.3, 0.8, 0.42, 0.52), 'o', "他的臉,修長而泛黃", [0.1, 0.24], { pal: 'paper', lv: 0.07 }), Y([[0.16, 0.9], [0.18, 0.98], [0.42, 0.98], [0.44, 0.9]], 'b', "他的軍帽", [0.12, 0.26]),
      ...[0.25, 0.35].map(u => P([u, 0.82], 'o', "空洞的眼睛,沒有瞳孔", [0.2, 0.3], { r: 0.06, pal: 'ink' })), L([[0.33, 0.7], [0.42, 0.66]], 'o', "香菸", [0.2, 0.3], { pal: 'paper', r: 0.025 }),
      L([[0.46, 0.5], [0.56, 0.36], [0.62, 0.4]], 'b', "他的手臂,舉起", [0.3, 0.4], { r: 0.09 }), Y(ov(0.64, 0.41, 0.17, 0.12, 0.5), 'r', "他右手的斷肢殘端,流著血", [0.45, 0.55])],
    marks: [["斷肢殘端", [0.68, 0.5]], ['uniform', [0.3, 0.2], 'axis'], ['model', [0.71, 0.96], 'axis'], ['canvas', [0.94, 0.8], 'axis']] });
  flat('mondrian', { n: 136, red: { title: "紅色方塊", sub: "最大的色塊" }, blue: { title: "藍色與黃色", sub: "使它平衡的小色塊" },
    items: [L([[0.3, 0], [0.3, 1]], 'o', "黑色線條", [0.02, 0.12], { pal: 'ink', r: 0.05 }), L([[0, 0.3], [1, 0.3]], 'o', "黑色線條", [0.06, 0.16], { pal: 'ink', r: 0.05 }), L([[0, 0.66], [0.3, 0.66]], 'o', "黑色線條", [0.1, 0.2], { pal: 'ink', r: 0.05 }),
      L([[0.9, 0], [0.9, 0.3]], 'o', "黑色線條", [0.12, 0.22], { pal: 'ink', r: 0.05 }), L([[0.9, 0.12], [1, 0.12]], 'o', "黑色線條", [0.14, 0.24], { pal: 'ink', r: 0.05 }),
      B([0.31, 0.31, 1, 1], 'r', "紅色:大方塊", [0.3, 0.45], { depth: 0.03 }), B([0, 0, 0.29, 0.29], 'b', "藍色:小方塊", [0.45, 0.58], { depth: 0.03 }), B([0.91, 0, 1, 0.11], 'o', "黃色:最小的色塊", [0.55, 0.65], { depth: 0.03, pal: 'base' }),
      B([0, 0.31, 0.29, 0.65], 'o', "白色色塊", [0.25, 0.35], { depth: 0.02, pal: 'paper' }), B([0, 0.67, 0.29, 1], 'o', "白色色塊", [0.25, 0.35], { depth: 0.02, pal: 'paper' })],
    marks: [['red', [0.65, 0.66]], ['blue', [0.14, 0.14], 'axis'], ['yellow', [0.95, -0.05], 'axis']] });

  {
    // The Jungle: four tall figures packed among stalks of sugarcane, crescent-moon mask faces, small heads on long
    // bodies, huge hands and feet; one holds a pair of shears; the cane runs top to bottom, leaving no sky
    const its = [];
    for (let i = 0; i < 14; i++) its.push(L([[0.04 + 0.07 * i, 0], [0.06 + 0.07 * i, 1]], 'b', "甘蔗的莖", [0.02 * i, 0.02 * i + 0.15], { r: 0.035 }));
    for (let i = 0; i < 10; i++) its.push(Y([[0.08 * i + 0.02, 0.6 + 0.03 * (i % 3)], [0.08 * i + 0.12, 0.72 + 0.03 * (i % 3)], [0.08 * i + 0.06, 0.66 + 0.03 * (i % 3)]], 'b', "甘蔗葉", [0.1 + 0.02 * i, 0.25 + 0.02 * i]));
    [[0.14, 0.66], [0.38, 0.6], [0.64, 0.74], [0.86, 0.56]].forEach(([u, v], i) => {
      its.push(Y([[u - 0.07, 0.04], [u - 0.05, v - 0.3], [u - 0.03, v - 0.06], [u + 0.03, v - 0.06], [u + 0.06, v - 0.3], [u + 0.08, 0.04], [u + 0.01, v * 0.45]], 'o', "一具修長的身體,半人半植物", [0.3 + 0.05 * i, 0.45 + 0.05 * i], { pal: i % 2 ? 'paper' : 'base' }));
      its.push(Y([[u - 0.1, 0.0], [u - 0.1, 0.06], [u - 0.02, 0.06], [u - 0.03, 0.0]], 'o', "一隻巨大的腳", [0.32 + 0.05 * i, 0.47 + 0.05 * i], { pal: 'paper' }), Y([[u + 0.06, v - 0.32], [u + 0.14, v - 0.26], [u + 0.12, v - 0.36]], 'o', "一隻巨大的手", [0.32 + 0.05 * i, 0.47 + 0.05 * i], { pal: 'paper' }));
      its.push(Y([[u - 0.06, v + 0.02], [u - 0.02, v + 0.1], [u + 0.06, v + 0.08], [u + 0.01, v + 0.05], [u - 0.02, v - 0.02]], 'r', "一張新月形的面具臉:奧里莎(orisha)或甘蔗之靈", [0.4 + 0.05 * i, 0.5 + 0.05 * i]));
    });
    its.push(L([[0.92, 0.3], [0.98, 0.42]], 'o', "一把剪刀", [0.55, 0.65], { pal: 'ink', r: 0.03 }), L([[0.98, 0.3], [0.92, 0.42]], 'o', "一把剪刀", [0.55, 0.65], { pal: 'ink', r: 0.03 }));
    flat('jungle', { n: 142, red: { title: "圖形", sub: "臉像面具,半是植物、半是人" }, blue: { title: "甘蔗", sub: "糖業種植園,古巴的殖民作物" }, items: its,
      marks: [["面具臉", [0.4, 0.86]], ['sugarcane', [0.5, 1.03], 'axis'], ['shears', [0.94, 0.48], 'axis']] });
  }
  // the House in New Castle County: a shingled gable house, and the flat arched screen standing in front of it
  {
    const X = ST.newcastle;
    ground(root, { at: [X, 0, 0], w: 11, d: 8, name: "樹林環繞的基地" });
    const hg = asm('newcastle2', root, { title: "後方的房子", sub: "一個寬大、覆有木瓦的山牆,仿照美國的農舍與穀倉" });
    part(hg, box(5.6, 1.8, 3.2, 0.03), { pal: 'blue', tone: 'lo', name: "房子:木構架與灰泥", pos: [X, 0.9, -0.4] });
    gable(hg, { at: [X, 1.8, -0.4], w: 6.0, d: 3.2, h: 1.3, pal: 'blue', name: "大型山形屋頂" });
    const sg = asm('newcastle', root, { title: "拱形屏牆", sub: "一面平整的正面,與房子分離,像招牌一樣立著" });
    const scr = new THREE.Group(); sg.add(scr); scr.position.set(X, 0, 1.3);
    for (let i = 0; i < 3; i++) arch(scr, { at: [-1.6 + 1.6 * i, 0, 0], w: 1.0, h: 1.5, t: 0.3, d: 0.12, pal: 'red', name: "屏牆上切出的拱形開口" });
    part(scr, box(4.8, 0.9, 0.12, 0.02), { pal: 'red', tone: 'mid', name: "拱形開口上方的屏牆", pos: [0, 2.3, 0] });
    labels.push(lab("拱形屏牆", () => V(X, 3.2, 1.4)), lab("後方的山牆房屋", () => V(X + 2.9, 3.0, -0.6), 'axis'));
    ups.push(s => { const u = U(s, 'newcastle'), t = smooth(0.2, 0.5, u) * (1 - smooth(0.8, 0.98, u)); scr.position.z = 1.3 + 1.4 * t; });
  }

  // ---------- 4.2 ----------
  // Goya, “And there’s nothing to be done”: a man bound to a post, blindfolded, sagging forward, fills the left of
  // centre; a corpse lies at his feet; behind him another prisoner at a post and a line of soldiers far off; the rifle
  // barrels of the firing squad push in from the right edge, their owners out of the picture
  flat('goya', { n: 106, red: { title: "受害者", sub: "被綁在柱子上,蒙著眼睛" }, blue: { title: "行刑隊", sub: "從畫面邊緣舉槍,臉看不見" },
    items: ({ ov }) => [Y([[0, 0], [0, 0.32], [0.4, 0.3], [1, 0.36], [1, 0]], 'o', "光禿的地面", [0, 0.1]),
      ...[0.5, 0.56, 0.62, 0.68, 0.74].map(v => L([[0.55, v], [0.98, v + 0.05]], 'o', "蝕刻的排線:空無一物的天空", [0, 0.1], { pal: 'base', r: 0.012, lift: 0.04 })),
      Y([[0.04, 0.04], [0.08, 0.12], [0.26, 0.16], [0.32, 0.1], [0.24, 0.04]], 'o', "一具已被槍殺的屍體", [0, 0.14], { pal: 'paper' }),
      L([[0.18, 0.28], [0.18, 0.5]], 'o', "遠處另一根柱子,另一名囚犯", [0.04, 0.16], { pal: 'dark', r: 0.03 }), Y(ov(0.18, 0.44, 0.12, 0.18), 'o', "遠處另一根柱子,另一名囚犯", [0.04, 0.16], { pal: 'dark' }),
      ...[0.04, 0.07, 0.1, 0.13].map((u, i) => B([u, 0.3, u + 0.02, 0.4], 'o', "遠方的士兵", [0.06 + 0.02 * i, 0.18 + 0.02 * i], { pal: 'ink' })),
      L([[0.46, 0.06], [0.46, 0.76]], 'o', "柱子", [0.05, 0.15], { pal: 'dark', r: 0.045 }),
      Y([[0.36, 0.08], [0.4, 0.3], [0.38, 0.5], [0.42, 0.62], [0.5, 0.62], [0.54, 0.46], [0.52, 0.28], [0.54, 0.08], [0.46, 0.2]], 'r', "受害者,綁在柱子上,身體前傾下垂", [0.1, 0.22]),
      Y(ov(0.45, 0.67, 0.17, 0.2), 'r', "他的頭,蒙著眼", [0.12, 0.24]), B([0.4, 0.66, 0.5, 0.7], 'o', "眼罩", [0.2, 0.28], { pal: 'paper', lv: 0.2 }),
      ...[0.36, 0.42, 0.48, 0.54].map((v, i) => L([[1.02, v + 0.04], [0.66, v]], 'b', "槍管", [0.3 + 0.06 * i, 0.4 + 0.06 * i], { r: 0.035 }))],
    marks: [['victim', [0.45, 0.82]], ['rifles', [0.84, 0.64], 'axis'], ["死者", [0.16, 0.2], 'axis']] });

  // The Oxbow: the view from Mount Holyoke split on a diagonal. At the left, the wild mountainside, its forest and a
  // storm-blasted tree under the retreating thunderstorm; at the right, the sunlit valley, cleared fields and the oxbow
  // loop of the Connecticut River; Cole himself small at his easel on the slope below
  flat('oxbow', { n: 109, red: { title: "開墾定居的山谷", sub: "田野、河流、牛軛湖般的河灣" }, blue: { title: "荒野", sub: "暴風雨與折斷的樹" },
    items: ({ circ }) => [Y([[0.4, 0.42], [1, 0.42], [1, 0.62], [0.7, 0.6], [0.4, 0.56]], 'o', "遠方的丘陵", [0, 0.1], { pal: 'base' }),
      Y([[0, 0], [0, 0.72], [0.12, 0.66], [0.3, 0.42], [0.5, 0.18], [0.64, 0]], 'b', "山坡上的原始森林", [0.05, 0.2]),
      L([[0.14, 0.4], [0.2, 0.62], [0.24, 0.72]], 'b', "遭雷劈的樹", [0.12, 0.25], { r: 0.04 }), L([[0.2, 0.62], [0.28, 0.66]], 'b', "遭雷劈的樹", [0.12, 0.25], { r: 0.03 }),
      Y([[0.48, 0.12], [0.52, 0.42], [1, 0.42], [1, 0.08]], 'r', "陽光下已開墾的田地與農莊", [0.3, 0.45], { pal: 'paper' }),
      ...[[0.6, 0.3, 0.7, 0.36], [0.74, 0.22, 0.86, 0.3], [0.86, 0.32, 0.96, 0.38]].map(d => B(d, 'r', "一塊已開墾的田", [0.4, 0.55], { pal: 'base' })),
      L(circ(0.74, 0.28, 0.75, 20, 0.4, TAU - 0.2), 'r', "康乃狄克河的牛軛彎", [0.25, 0.5], { r: 0.05 }),
      L([[0.06, 0.98], [0.62, 0.0]], 'o', "區分荒野與開墾地的對角線", [0, 0.15], { pal: 'dark' }), P([0.4, 0.12], 'o', "柯爾本人,在他的畫架前", [0.5, 0.62], { r: 0.07, pal: 'ink' })],
    marks: [["牛軛彎", [0.74, 0.5]], ['wilderness', [0.12, 0.8], 'axis'], ["柯爾在他的畫架前", [0.4, 0.2], 'axis']] });
  {
    const F = FL.oxbow, clouds = [0, 1, 2].map(i => { const m = blk(F.G.b, F.pan, [0, 0, 0.24, 0.12], { pal: 'blue', name: "暴風雲,正在離去" }); m.userData.home = null; return { m, i }; });
    ups.push(s => { const u = U(s, 'oxbow'); for (const { m, i } of clouds) m.position.copy(F.pan.P(0.12 + 0.2 * i + 0.06 * Math.sin(TAU * u + i), 0.84 + 0.04 * i, 0.1)); });
  }

  // Slave Ship: the setting sun a blazing vortex at the centre, its light down the sea; the ship far off at the left,
  // masts bare, heading into the storm; in the foreground at the right, a shackled leg sinking, chains, fish and gulls
  {
    const sh = flat('slaveship', { n: 111, red: { title: "溺水的人", sub: "浪中戴著鐐銬的四肢" }, blue: { title: "船", sub: "駛入颱風" },
      items: ({ spiral, ov }) => [Y([[0, 0.5], [0, 1], [0.3, 1], [0.2, 0.7]], 'o', "深色的暴風雲", [0, 0.1], { pal: 'dark' }), Y([[0, 0], [0, 0.42], [0.3, 0.5], [0.6, 0.44], [1, 0.4], [1, 0]], 'o', "翻湧的海", [0, 0.1], { pal: 'base' }),
        Y([[0.44, 0.0], [0.48, 0.56], [0.56, 0.56], [0.62, 0.0]], 'o', "陽光,在浪上形成一條光路", [0.02, 0.12], { pal: 'paper' }),
        L(spiral(0.52, 0.62, 0.15, 1.4, 1.4), 'o', "太陽,光與風暴的漩渦", [0.02, 0.3], { pal: 'paper', r: 0.04 }),
        Y([[0.1, 0.5], [0.12, 0.46], [0.26, 0.46], [0.28, 0.5]], 'b', "奴隸船的船身", [0.1, 0.25]), ...[0.15, 0.2, 0.24].map(u => L([[u, 0.5], [u, 0.7]], 'b', "船的桅杆,帆已收起", [0.12, 0.26], { r: 0.02 })),
        ...[[0.72, 0.12], [0.8, 0.2], [0.66, 0.06], [0.88, 0.1]].map((p, i) => Y([[p[0] - 0.02, p[1] - 0.04], [p[0] + 0.02, p[1] - 0.04], [p[0] + 0.03, p[1] + 0.06], [p[0], p[1] + 0.07]], 'r', "水面上一條戴著鐐銬的腿", [0.35 + 0.06 * i, 0.45 + 0.06 * i])),
        L([[0.7, 0.1], [0.78, 0.16], [0.86, 0.08]], 'r', "鎖鏈", [0.5, 0.6], { pal: 'ink', r: 0.02 }),
        ...[[0.6, 0.16], [0.94, 0.22]].map((p, i) => Y(ov(p[0], p[1], 0.14, 0.06, 0.3), 'o', "魚與海鷗,逐漸逼近", [0.6 + 0.05 * i, 0.7 + 0.05 * i], { pal: 'dark' }))],
      marks: [["溺水的人", [0.78, 0.32]], ['ship', [0.19, 0.76], 'axis'], ["颱風將至", [0.18, 0.96], 'axis'], ["the sun", [0.52, 0.8], 'axis']] });
    ups.push(s => { const u = U(s, 'slaveship'); sh.els.forEach((e, i) => { if (e.it.g === 'r' && e.m && stage(u, ...e.t) > 0.99) e.m.position.y = e.m.userData.home.y + 0.06 * Math.sin(TAU * 3 * u + i); }); });
  }

  // Olympia: she reclines on white sheets along the canvas, head at the left propped on pillows, a hand over her lap,
  // and looks straight out at us; behind her the dark wall and the edge of a screen; at the right the maid brings a
  // client's bouquet; at the foot of the bed a black cat arches its back
  {
    const ol = flat('olympia', { n: 115, red: { title: "奧林匹亞的目光", sub: "直直朝向觀眾" }, blue: { title: "女僕", sub: "送來客人的花" },
      items: ({ ov }) => [B([0.0, 0.3, 0.55, 1], 'o', "一塊深綠色帷幔", [0, 0.1], { pal: 'dark' }), B([0.55, 0.3, 1, 1], 'o', "身後的暗牆", [0, 0.1], { pal: 'dark' }),
        Y([[0, 0], [0, 0.3], [0.1, 0.36], [0.9, 0.32], [1, 0.26], [1, 0]], 'o', "床:白色床單,一條刺繡披肩", [0, 0.1], { pal: 'base' }),
        Y([[0.04, 0.32], [0.08, 0.5], [0.22, 0.52], [0.26, 0.36]], 'o', "枕頭", [0.02, 0.12], { pal: 'paper' }),
        Y([[0.14, 0.46], [0.2, 0.52], [0.3, 0.5], [0.42, 0.44], [0.52, 0.42], [0.62, 0.38], [0.66, 0.33], [0.6, 0.31], [0.44, 0.33], [0.3, 0.36], [0.18, 0.4]], 'o', "奧林匹亞,斜倚著:一位現代的交際花", [0.04, 0.18], { pal: 'paper' }),
        Y(ov(0.2, 0.58, 0.2, 0.24), 'o', "她的臉,頭髮上別著一朵蘭花", [0.06, 0.2], { pal: 'paper' }),
        Y([[0.6, 0.3], [0.62, 0.62], [0.66, 0.74], [0.74, 0.74], [0.78, 0.6], [0.8, 0.3]], 'b', "女僕蘿爾,正送來花束", [0.12, 0.26]), Y(ov(0.7, 0.8, 0.16, 0.2), 'b', "女僕的頭,包著頭巾", [0.12, 0.26]),
        Y(ov(0.6, 0.58, 0.3, 0.22), 'b', "客人送的花束,用紙包著", [0.16, 0.28], { pal: 'paper' }),
        Y([[0.84, 0.34], [0.86, 0.44], [0.9, 0.46], [0.94, 0.4], [0.92, 0.34]], 'o', "一隻黑貓,背部拱起(提香畫中睡的是狗)", [0.18, 0.3], { pal: 'ink' }),
        P([0.2, 0.6], 'r', "她的眼睛,直視觀者", [0.3, 0.4], { r: 0.07 })],
      marks: [["她的目光", [0.2, 0.74]], ['maid', [0.7, 0.92], 'axis'], ['cat', [0.89, 0.52], 'axis'], ['bouquet', [0.56, 0.66], 'axis']] });
    const gz = rod(ol.G.r, { r: 0.04, pal: 'red', name: "奧林匹亞的目光,穿出畫面望向我們" });
    ups.push(s => { const u = U(s, 'olympia'), t = stage(u, 0.35, 0.6), a = ol.pan.P(0.2, 0.6, 0.2); setRod(gz, a, a.clone().add(V(0.6 * t, -0.2 * t, 4 * t))); gz.visible = t > 0.01; });
  }
  // the Burghers of Calais: six men at ground level, as Rodin wanted, and the high plinth they were set on in 1895
  {
    const X = ST.burghers, H = M.BURGHERS.plinth;
    ground(root, { at: [X, 0, 0], w: 11, d: 8, name: "加萊的廣場" });
    const pg = asm('burghers2', root, { title: "底座", sub: `${M.BURGHERS.unveiled}:被抬高,違背了羅丹的意願` });
    const pl = part(pg, box(4.6, H, 3.4, 0.03), { pal: 'blue', tone: 'mid', name: "1895 年的高台座", pos: [X, H / 2, 0] }); pl.userData.home = null;
    const fg = asm('burghers', root, { title: `${M.BURGHERS.men} 位市民`, sub: `向愛德華三世獻出自己的性命,${M.BURGHERS.siege}` });
    const grp = new THREE.Group(); grp.position.set(X, 0, 0); fg.add(grp);
    const SPOT = [[-1.5, -0.8, 0.4], [-0.4, -1.0, -0.3], [0.9, -0.7, 0.8], [1.6, 0.6, -1.2], [0.2, 0.9, 2.6], [-1.3, 0.7, 2.0]];
    const POSE = [{ head: 0.3, armL: 0.2 }, { armR: 1.4, foreR: 1.2, head: -0.2 }, { armL: 0.5, foreL: 0.9, armR: 0.5, foreR: 0.9, hip: 0.08 }, { armR: 1.0, foreR: 2.2, armL: 1.0, foreL: 2.2, head: 0.4 }, { armR: 1.1, foreR: 0.9, hip: -0.08 }, { head: -0.3, armL: 0.2, armR: 0.2 }];
    const WHO = ["厄斯塔什·德·聖皮埃爾(Eustache de Saint-Pierre),最年長者,低著頭", "皮埃爾·德·維桑(Pierre de Wissant),轉身,一手舉起", "讓·代爾(Jean d’Aire),手持城門鑰匙", "安德里厄·當德爾(Andrieu d’Andres),雙手抱頭", "讓·德·菲恩(Jean de Fiennes),雙臂張開", "雅克·德·維桑(Jacques de Wissant),回頭張望"];
    // each in a sackcloth robe to the ground, a rope round his neck, as Edward III demanded; Jean d'Aire carries the key
    SPOT.forEach(([x, z, r], i) => { const m = mannequin(grp, { at: [x, 0, z], s: 1.9, pal: 'red', name: `市民 ${i + 1}:${WHO[i]}` }), k = m.k; m.group.rotation.y = r; pose(m, POSE[i]); m.neck.rotation.x = 0.35;
      const add = (j, geo, nm, pos) => { const p = part(j, geo, { pal: 'red', tone: 'mid', name: `市民 ${i + 1}:${nm}`, pos }); p.userData.home = null; };
      add(m.pelvis, cyl(0.3 * k, 0.92 * k, 16, 0.19 * k), 'sackcloth robe, to the ground', [0, -0.5 * k, 0]);
      add(m.chest, cyl(0.22 * k, 0.5 * k, 16, 0.2 * k), 'sackcloth robe', [0, 0.25 * k, 0]);
      add(m.chest, new THREE.TorusGeometry(0.09 * k, 0.018 * k, 6, 16).rotateX(Math.PI / 2), 'the rope round his neck', [0, 0.56 * k, 0]);
      if (i === 2) add(m.chest, box(0.06 * k, 0.5 * k, 0.04 * k, 0.01), 'the great key of Calais', [0, 0.05 * k, 0.2 * k]); });
    let hi = 0;
    labels.push({ ...lab('', () => V(X + 3.2, 0.3, 2.8), 'board'), text: () => hi > 0.5 ? `${M.BURGHERS.unveiled}:放在高台座上` : "羅丹的心願:放在街道的高度" });
    ups.push(s => { const u = U(s, 'burghers'); hi = smooth(0.35, 0.5, u) * (1 - smooth(0.8, 0.95, u)); pl.scale.y = Math.max(hi, 1e-3); pl.position.y = H * hi / 2; pl.visible = hi > 0.01; grp.position.y = H * hi; });
  }

  {
    // Kollwitz's woodcut: Liebknecht laid out across the bottom in a white shroud, his head at the left; over him the
    // workers bend in a dense arc of grief, heads bowed, one leaning close over his face; the dedication runs along the top
    const its = [B([0, 0, 1, 1], 'o', "黑色木刻底", [0, 0.05], { pal: 'dark', depth: 0.02 }),
      Y([[0.08, 0.06], [0.06, 0.14], [0.2, 0.2], [0.9, 0.18], [0.94, 0.08]], 'r', "李卜克內西(Liebknecht),穿著裹屍布躺臥而逝", [0.05, 0.2]), Y([[0.06, 0.14], [0.1, 0.22], [0.18, 0.22], [0.18, 0.12]], 'r', "他的頭,旁邊有一朵紅花", [0.05, 0.2])];
    [[0.12, 0.6, 0.24, 0.62], [0.26, 0.68, 0.36, 0.74], [0.4, 0.7, 0.48, 0.8], [0.52, 0.72, 0.6, 0.78], [0.66, 0.68, 0.74, 0.72], [0.82, 0.56, 0.86, 0.62]].forEach(([u0, v1, hu, hv], i) => {
      its.push(Y([[u0 - 0.06, 0.2], [u0 - 0.04, v1 - 0.12], [hu, v1], [u0 + 0.12, v1 - 0.04], [u0 + 0.14, 0.2]], 'b', "一位工人,俯身哀悼他", [0.2 + 0.06 * i, 0.32 + 0.06 * i], { pal: i % 2 ? 'blue' : 'paper' }));
      its.push(Y([[hu - 0.05, v1 - 0.1], [hu - 0.04, v1 + 0.02], [hu + 0.05, v1 + 0.02], [hu + 0.06, v1 - 0.1]], 'b', "一顆低垂的頭", [0.22 + 0.06 * i, 0.34 + 0.06 * i], { pal: 'paper' })); });
    its.push(L([[0.14, 0.62], [0.12, 0.3]], 'b', "一名工人湊近他的臉俯身", [0.6, 0.7], { pal: 'paper', r: 0.05 }), B([0.04, 0.9, 0.96, 0.96], 'o', "銘文:「生者獻給死者。紀念 1919 年一月 15 日」", [0.6, 0.75], { pal: 'paper' }));
    flat('kollwitz', { n: 134, red: { title: "卡爾・李卜克內西", sub: `遇害:${M.KOLLWITZ.murdered}` }, blue: { title: "哀悼的人", sub: "工人們,俯身看著他" }, items: its,
      marks: [["李卜克內西", [0.5, 0.26]], ['mourners', [0.5, 0.86], 'axis']] });
  }
  // Villa Savoye: the five points, one at a time
  {
    const X = ST.savoye, HP = 1.3;
    ground(root, { at: [X, 0, 0], w: 11, d: 10, name: "草坪" });
    const pg = asm('savoye', root, { title: "底層架空柱", sub: "細長的混凝土柱:盒子被抬離地面" });
    const posts = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const m = part(pg, cyl(0.07, HP + 1.2, 12), { pal: 'red', tone: 'hi', name: "底層架空柱(鋼筋混凝土柱)", pos: [X - 2 + i, (HP + 1.2) / 2, -2 + j] }); m.userData.home = null; posts.push(m); }
    part(root, new THREE.CylinderGeometry(1.5, 1.5, HP, 32, 1, true, Math.PI * 0.5, Math.PI).translate(0, HP / 2, 0.2), { pal: 'paper', tone: 'lo', name: "弧形玻璃的底層(由汽車的迴轉半徑決定)", pos: [X, 0, 0] });
    const boxM = clear(part(root, box(4.6, 1.2, 4.6, 0.02), { pal: 'paper', tone: 'mid', name: "主樓層:不承重的牆" }), 0.35); boxM.position.set(X, HP + 0.6, 0); boxM.userData.home = null;
    const wg = asm('savoye2', root, { title: "帶狀窗", sub: "一圈完整環繞的水平窗帶" });
    const win = [[0, 2.32, 4.62, 0.05], [0, -2.32, 4.62, 0.05], [2.32, 0, 0.05, 4.62], [-2.32, 0, 0.05, 4.62]].map(([x, z, w, d]) => { const m = part(wg, box(w, 0.4, d, 0.01), { pal: 'blue', tone: 'mid', name: "帶狀窗" }); m.position.set(X + x, HP + 0.65, z); m.userData.home = null; return m; });
    const roof = [part(root, new THREE.CylinderGeometry(0.9, 0.9, 0.9, 24, 1, true, 0, Math.PI * 1.2), { pal: 'paper', tone: 'mid', name: "屋頂花園:弧形的遮蔽牆" }), part(root, box(2.2, 0.06, 2.2, 0.01), { pal: 'base', tone: 'lo', name: "屋頂花園" })];
    roof[0].position.set(X - 0.8, HP + 1.65, -0.8); roof[1].position.set(X + 0.8, HP + 1.23, 0.8); roof.forEach(m => { m.userData.home = null; m.material = m.material.clone(); m.material.side = THREE.DoubleSide; });
    let k = 0;
    labels.push({ ...lab('', () => V(X + 3.2, 0.3, 3.4), 'board'), text: () => `${k + 1}. ${M.FIVE[k]}` });
    ups.push(s => { const u = U(s, 'savoye'); k = Math.min(4, Math.floor(u / 0.18));
      const a = stage(u, 0.02, 0.12); posts.forEach(m => { m.scale.y = Math.max(a, 1e-3); m.position.y = (HP + 1.2) * a / 2; m.visible = a > 0.01; });
      grow(boxM, stage(u, 0.2, 0.3)); win.forEach(m => grow(m, stage(u, 0.56, 0.66))); roof.forEach(m => grow(m, stage(u, 0.74, 0.84))); });
  }

  {
    const sp = flat('stepanova', { n: 137, red: { title: "領袖", sub: "一張照片被剪下,放在其餘部分之上" }, blue: { title: "工人與工廠", sub: "群眾、工廠、計畫的數字" },
      items: [L([[0, 0.1], [1, 0.9]], 'o', "一條對角線帶:構成主義的動態版面", [0, 0.15], { pal: 'dark', r: 0.05 })], marks: [['leader', [0.7, 0.95]], ['montage', [0.2, 0.06], 'axis']] });
    const cuts = [[0.55, 0.6, 0.92, 0.9, 'r', "領袖的照片,被剪下"], [0.05, 0.2, 0.45, 0.4, 'b', "群眾的照片,被剪下"], [0.4, 0.38, 0.7, 0.58, 'b', "工廠的照片,被剪下"], [0.08, 0.52, 0.36, 0.7, 'b', "工人的照片,被剪下"], [0.6, 0.12, 0.95, 0.3, 'b', "計畫的印刷數字"]]
      .map(([u0, v0, u1, v1, g, nm], i) => { const m = blk(g === 'r' ? sp.G.r : sp.G.b, sp.pan, [u0, v0, u1, v1], { pal: g === 'r' ? 'red' : 'blue', name: nm }); m.userData.home = null; return { m, c: [(u0 + u1) / 2, (v0 + v1) / 2], i }; });
    ups.push(s => { const u = U(s, 'stepanova'); for (const { m, c, i } of cuts) { const t = stage(u, 0.1 + 0.1 * i, 0.22 + 0.1 * i); m.position.copy(sp.pan.P(c[0] - 1.2 * (1 - t), c[1] - 0.6 * (1 - t), 0.12)); m.visible = t > 0.01; } });
  }

  // Object: a cup, saucer and spoon, and the fur that grows over them
  {
    const X = ST.fur, g0 = turntable(X, { r: 1.4 });
    const cg = asm('fur2', g0, { title: "杯子、碟子、湯匙", sub: "巴黎商店裡的平凡物品" });
    part(cg, cyl(1.0, 0.06, 40), { pal: 'blue', tone: 'mid', name: "碟子", pos: [0, 0.05, 0] });
    const cup = part(cg, new THREE.CylinderGeometry(0.62, 0.45, 0.6, 32, 1, true), { pal: 'blue', tone: 'mid', name: "茶杯", pos: [0, 0.4, 0] }); cup.material = cup.material.clone(); cup.material.side = THREE.DoubleSide;
    part(cg, box(1.1, 0.04, 0.14, 0.02), { pal: 'blue', tone: 'mid', name: "湯匙", pos: [0.55, 0.12, 0.7], rot: [0, 0.5, 0] });
    part(cg, new THREE.TorusGeometry(0.2, 0.05, 8, 20, Math.PI), { pal: 'blue', tone: 'mid', name: "杯柄", pos: [0.62, 0.4, 0], rot: [0, 0, -Math.PI / 2] });
    const fg = asm('fur', g0, { title: "毛皮", sub: "中國瞪羚的,黏在所有東西上" });
    const furs = [part(fg, cyl(1.04, 0.1, 40), { pal: 'red', tone: 'hi', name: "碟子上的毛皮", pos: [0, 0.06, 0] }), part(fg, new THREE.CylinderGeometry(0.67, 0.5, 0.62, 32, 1, true), { pal: 'red', tone: 'hi', name: "杯子上的毛皮", pos: [0, 0.4, 0] }), part(fg, box(1.14, 0.08, 0.18, 0.03), { pal: 'red', tone: 'hi', name: "湯匙上的毛皮", pos: [0.55, 0.13, 0.7], rot: [0, 0.5, 0] })];
    furs.push(part(fg, new THREE.TorusGeometry(0.2, 0.08, 8, 20, Math.PI), { pal: 'red', tone: 'hi', name: "把手上的毛皮", pos: [0.62, 0.4, 0], rot: [0, 0, -Math.PI / 2] }));
    furs.forEach(m => { clear(m, 1); m.material.side = THREE.DoubleSide; });
    labels.push(lab('fur', () => V(X, 1.2, 0)), lab('teacup', () => V(X + 1.4, 0.7, 0.4), 'axis'));
    ups.push(s => { const u = U(s, 'fur'); g0.rotation.y = 0.5 * Math.sin(M.turn(s, 'fur')); const t = stage(u, 0.3, 0.5); furs.forEach(m => { opaq(m, t); m.visible = t > 0.01; }); });
  }

  // The Migration Series: sixty panels painted together, one colour at a time across all of them; panel 49 enlarged
  {
    const X = ST.migration, C = 10, R = M.MIGRATION.panels / C, pw = 0.55, ph = 0.42;
    part(root, box(C * (pw + 0.12) + 0.4, R * (ph + 0.14) + 0.4, 0.06, 0.02), { pal: 'board', tone: 'lo', name: "工作室的牆", pos: [X - 1.4, 0.3 + R * (ph + 0.14) / 2, -0.1] });
    const bg = asm('migration2', root, { title: `${M.MIGRATION.panels} 幅畫板`, sub: "同時繪製,一種顏色接著一種顏色" });
    const pans = [];
    for (let k = 0; k < M.MIGRATION.panels; k++) {
      const x = X - 1.4 - (C - 1) * (pw + 0.12) / 2 + (k % C) * (pw + 0.12), y = 0.5 + (R - 1 - Math.floor(k / C)) * (ph + 0.14) + ph / 2;
      const is = k + 1 === M.MIGRATION.n;
      part(is ? root : bg, box(pw, ph, 0.04, 0.01), { pal: is ? 'red' : 'paper', tone: 'mid', name: `第 ${k + 1} 個面`, pos: [x, y, 0] });
      const c = part(bg, box(pw * 0.9, ph * 0.3, 0.03, 0.01), { pal: 'blue', tone: 'lo', name: "正鋪在每一幅畫板上的顏色", pos: [x, y - ph * 0.2, 0.04] }); c.userData.home = null; pans.push({ c, x });
    }
    const rg = asm('migration', root, { title: `第 ${M.MIGRATION.n} 個面`, sub: "一間被繩子隔開的餐廳" });
    const pan = panel(rg, { at: [X + 5.4, 0.2, 0], w: 3.2, h: 3.6, frame: 0.06, name: `第 ${M.MIGRATION.n} 個面` });
    const rope = guide(rg, pan, [0.5, 0.0], [0.5, 1.0], { pal: 'red', r: 0.05, name: "隔開房間的繩子" });
    blk(rg, pan, [0.08, 0.1, 0.42, 0.6], { pal: 'base', name: "白人食客,在一側" }); blk(rg, pan, [0.58, 0.1, 0.92, 0.6], { pal: 'base', name: "黑人食客,在另一側" });
    labels.push(lab(`panel ${M.MIGRATION.n}`, () => pan.P(0.5, 1.08, 0.2)), lab("繩子", () => pan.P(0.5, 0.75, 0.3), 'axis'), lab(`全部 ${M.MIGRATION.panels} 幅畫板,一次一種顏色`, () => V(X - 1.4, 0.55 + R * (ph + 0.14) + 0.3, 0), 'axis'));
    ups.push(s => { const u = U(s, 'migration'), f = u * M.MIGRATION.colors; for (const { c, x } of pans) { const own = M.frac(f) > (x - (X - 4.4)) / 6.5 ? 1 : 0; c.scale.set(Math.max((Math.floor(f) + own) / M.MIGRATION.colors, 1e-3), 1, 1); } rope.visible = true; });
  }

  {
    const its = [];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) its.push(B([i / 8, j / 2, (i + 1) / 8 - 0.004, (j + 1) / 2 - 0.006], 'o', "一日工(giornata):一天內施作的一塊濕灰泥", [0.02 + 0.03 * (2 * i + j), 0.06 + 0.03 * (2 * i + j)], { pal: 'paper', depth: 0.02 }));
    its.push(B([0.03, 0.1, 0.3, 0.8], 'o', "征服與殖民時期,在左側", [0.55, 0.65], { depth: 0.03 }), B([0.62, 0.1, 0.97, 0.8], 'o', "改革時期、波菲里奧時代與革命,在右側", [0.55, 0.65], { depth: 0.03 }));
    its.push(B([0.46, 0.1, 0.54, 0.86], 'r', "卡特琳娜(La Catrina),一具優雅的骷髏", [0.6, 0.72]), B([0.4, 0.1, 0.45, 0.48], 'b', "少年時的里維拉,牽著她的手,身後是芙烈達・卡蘿", [0.65, 0.76]), B([0.55, 0.1, 0.61, 0.8], 'b', "何塞・瓜達盧佩・波薩達,卡特琳娜的繪者", [0.65, 0.76]));
    flat('alameda', { n: 143, red: { title: "卡特里納", sub: "死神穿著華服,在中央" }, blue: { title: "里維拉、卡蘿、波薩達", sub: "畫家自己的藝術家族" }, items: its,
      marks: [["卡特里納", [0.5, 0.94]], ["少年時的里維拉", [0.4, 0.55], 'axis'], ['giornate', [0.06, 1.08], 'axis']] });
  }

  // Fountain: the urinal turned from the wall onto its back, signed
  {
    const X = ST.fountain, g0 = turntable(X, { r: 1.4 });
    const wg = asm('fountain2', root, { title: "它原本為之而作的牆", sub: "一件衛浴設備,從背面懸掛" });
    const wall = clear(part(wg, box(2.6, 2.4, 0.08, 0.02), { pal: 'blue', tone: 'lo', name: "盥洗室的牆(這件器具原本所屬的地方)", pos: [X, 1.4, -0.9] }), 0.35);
    const fg = asm('fountain', g0, { title: work(144).title, sub: `簽名為「R. Mutt ${M.FOUNTAIN.first}」` });
    const ob = new THREE.Group(); fg.add(ob); ob.position.set(0, 0.7, 0);
    part(ob, new THREE.SphereGeometry(0.5, 32, 16, 0, TAU, 0, Math.PI / 2).scale(1, 0.9, 1.3).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "上釉衛生陶瓷:貝德福郡小便斗,圓潤的器身", pos: [0, 0, -0.3] });
    part(ob, box(0.9, 1.2, 0.12, 0.05), { pal: 'paper', tone: 'mid', name: "掛在牆上的平整背面", pos: [0, 0, -0.36] });
    part(ob, cyl(0.06, 0.2, 12).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "沖水管的入口", pos: [0, 0.62, -0.1] });
    for (let i = 0; i < 5; i++) part(ob, cyl(0.025, 0.02, 8).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "排水孔", pos: [-0.1 + 0.05 * i, -0.3, 0.11] });
    part(ob, new THREE.SphereGeometry(0.3, 24, 12, 0, TAU, 0, Math.PI / 2).scale(1, 0.25, 1.2).rotateX(Math.PI / 2), { pal: 'base', tone: 'mid', name: "便器", pos: [0, 0.08, 0.1] });
    const sig = part(ob, box(0.45, 0.1, 0.04, 0.01), { pal: 'red', tone: 'hi', name: `簽名:R. Mutt ${M.FOUNTAIN.first}`, pos: [-0.22, -0.48, -0.03] });
    labels.push(lab("R. Mutt 1917", () => sig.getWorldPosition(T1).add(V(0, 0.35, 0.3))), lab("展示時的樣子:掛在牆上", () => V(X, 2.8, -0.9), 'axis'));
    ups.push(s => { const u = U(s, 'fountain'), t = smooth(0.15, 0.4, u) * (1 - smooth(0.8, 0.98, u)); ob.rotation.x = -Math.PI / 2 * t; ob.position.y = 0.7 - 0.25 * t; opaq(wall, 0.35 * (1 - t) + 0.05); g0.rotation.y = 0.4 * Math.sin(M.turn(s, 'fountain')); });
  }

  {
    seed = 41; const its = [Y([[0.2, 0.02], [0.24, 0.3], [0.22, 0.6], [0.32, 0.86], [0.7, 0.86], [0.78, 0.6], [0.76, 0.3], [0.82, 0.02], [0.6, 0.12], [0.4, 0.12]], 'o', "坐著的女人:正面的巨大身軀,雙腿張開", [0.02, 0.14], { pal: 'base' }), Y([[0.4, 0.66], [0.38, 0.86], [0.64, 0.86], [0.62, 0.66]], 'o', "她的頭", [0.04, 0.16], { pal: 'paper' }), P([0.42, 0.78], 'o', "瞪視的眼睛", [0.1, 0.2], { r: 0.12, pal: 'ink' }), P([0.6, 0.78], 'o', "瞪視的眼睛", [0.1, 0.2], { r: 0.12, pal: 'ink' }), B([0.42, 0.62, 0.62, 0.68], 'r', "露出牙齒的咧嘴笑", [0.15, 0.3]), B([0.3, 0.3, 0.72, 0.56], 'o', "巨大的胸部與肩膀", [0.05, 0.2], { pal: 'paper' })];
    for (let i = 0; i < 14; i++) { const cl = x => Math.min(Math.max(x, 0.05), 0.95), a = [cl(rand()), cl(rand())], b = [cl(a[0] + 0.3 * (rand() - 0.5)), cl(a[1] + 0.3 * (rand() - 0.5))]; its.push(L([a, b], i % 3 ? 'b' : 'r', i % 3 ? "一道有動勢的筆觸,被刮除又重畫" : "一道猛烈揮灑的紅色筆觸", [0.2 + 0.04 * i, 0.26 + 0.04 * i], { r: 0.05 })); }
    flat('woman', { n: 145, red: { title: "咧嘴笑與猛烈的筆觸", sub: "以動作表現暴力" }, blue: { title: "被反覆處理的表面", sub: "筆觸塗上又刮掉,歷時兩年" }, items: its,
      marks: [["咧嘴笑", [0.52, 0.56]], ['strokes', [0.1, 0.95], 'axis']] });
  }

  // Lipstick: a lipstick on a tank's tracks, rising
  {
    const X = ST.lipstick;
    ground(root, { at: [X, 0, 0], w: 9, d: 7, name: "耶魯大學拜內克廣場" });
    const tg = asm('lipstick2', root, { title: "履帶", sub: "坦克的履帶:口紅之下的戰爭" });
    for (const sz of [-1, 1]) { part(tg, box(3.6, 0.6, 0.6, 0.25), { pal: 'blue', tone: 'mid', name: "履帶", pos: [X, 0.3, sz * 0.9], ex: [0, 0, sz * 0.6] }); for (let i = 0; i < 5; i++) part(tg, cyl(0.24, 0.62, 16).rotateX(Math.PI / 2), { pal: 'blue', tone: 'lo', name: "車輪", pos: [X - 1.4 + 0.7 * i, 0.3, sz * 0.9], ex: [0, 0, sz * 0.6] }); }
    part(tg, box(3.2, 0.3, 1.6, 0.03), { pal: 'blue', tone: 'mid', name: "平台", pos: [X, 0.75, 0] });
    const lg = asm('lipstick', root, { title: "口紅", sub: `正在升起:充氣的尖端(${M.LIPSTICK.installed}),鋼製的尖端(${M.LIPSTICK.remade})` });
    part(lg, cyl(0.55, 1.0, 32), { pal: 'paper', tone: 'mid', name: "口紅管", pos: [X, 1.4, 0] });
    const tube = part(lg, cyl(0.4, 1, 32), { pal: 'red', tone: 'hi', name: "口紅,上升中" }); tube.userData.home = null;
    const tip = part(lg, new THREE.SphereGeometry(0.4, 24, 14, 0, TAU, 0, Math.PI / 2), { pal: 'red', tone: 'hi', name: "尖端(最初是充氣乙烯基製,會垂下來)" }); tip.userData.home = null;
    labels.push(lab('lipstick', () => tip.getWorldPosition(T1).add(V(0.9, 0.3, 0))), lab("坦克履帶", () => V(X - 1.8, 0.9, 1.4), 'axis'));
    ups.push(s => { const u = U(s, 'lipstick'), h = 0.2 + 3.0 * smooth(0.1, 0.5, u) * (1 - smooth(0.8, 0.98, u)); tube.scale.y = h; tube.position.set(X, 1.9 + h / 2, 0); const inf = 0.75 + 0.25 * Math.sin(TAU * 2 * u); tip.scale.set(1, inf, 1); tip.position.set(X, 1.9 + h, 0); });
  }

  // ---------- 4.3 ----------
  // the daguerreotype: light from the still life, through the lens, onto a silvered plate
  {
    const X = ST.daguerre;
    ground(root, { at: [X, 0, 0], w: 9, d: 6, name: "工作檯" });
    const og = asm('daguerre2', root, { title: "靜物", sub: "石膏像與物件:長時間曝光時它們無法移動" });
    part(og, new THREE.SphereGeometry(0.4, 20, 14), { pal: 'blue', tone: 'mid', name: "石膏像(一個小天使的頭)", pos: [X - 3, 0.4, -0.3], ex: [0, 0.4, 0] });
    part(og, box(0.6, 1.0, 0.5, 0.05), { pal: 'blue', tone: 'mid', name: "包著藤編的瓶子", pos: [X - 2.3, 0.5, 0.5], ex: [0, 0.4, 0] });
    part(og, cyl(0.3, 0.8, 20, 0.2), { pal: 'blue', tone: 'mid', name: "石膏浮雕與畫框", pos: [X - 3.4, 0.4, 0.6], ex: [0, 0.4, 0] });
    const cg = asm('daguerre', root, { title: "相機與感光板", sub: "鍍銀的銅板,以碘使其感光" });
    part(cg, box(1.6, 1.1, 1.1, 0.04), { pal: 'paper', tone: 'mid', name: "相機(一個不透光的盒子)", pos: [X + 1.6, 0.75, 0] });
    part(cg, cyl(0.22, 0.4, 20).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "鏡頭", pos: [X + 0.6, 0.75, 0] });
    const plateM = part(cg, box(0.04, 0.8, 0.8, 0.01), { pal: 'red', tone: 'hi', name: "鍍銀銅板", pos: [X + 2.35, 0.75, 0], ex: [0.8, 0, 0] });
    const SRC = [[X - 3, 0.6, -0.3], [X - 2.3, 0.95, 0.5], [X - 3.4, 0.2, 0.6]], lens = V(X + 0.6, 0.75, 0);
    const rays = SRC.flatMap(p => { const a = V(...p), b = lens.clone().add(lens.clone().sub(a).multiplyScalar(1.75 / (lens.x - a.x))); return [[a, lens], [lens, b]].map(([p0, p1]) => ({ m: rod(cg, { r: 0.02, pal: 'red', name: "光線(影像落在板上是上下顛倒的)" }), p0, p1 })); });
    labels.push(lab('plate', () => V(X + 2.4, 1.6, 0)), lab('lens', () => V(X + 0.6, 1.3, 0), 'axis'), lab("靜物", () => V(X - 2.9, 1.4, 0), 'axis'));
    ups.push(s => { const u = U(s, 'daguerre'); rays.forEach(({ m, p0, p1 }, i) => { const t = stage(u, 0.1 + 0.15 * (i % 2), 0.25 + 0.15 * (i % 2)); m.visible = t > 0.01; if (m.visible) setRod(m, p0, p0.clone().lerp(p1, t)); }); });
  }

  // Nadar in his balloon over a city where every building says PHOTOGRAPHIE
  {
    const X = ST.nadar;
    ground(root, { at: [X, 0, 0], w: 11, d: 9, name: "巴黎" });
    const sg = asm('nadar', root, { title: "「Photographie」", sub: "巴黎每一棟建築上的招牌" });
    seed = 5;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const h = 0.6 + 0.8 * rand(), x = X - 4 + 1.6 * i, z = -3 + 1.5 * j; part(root, box(1.2, h, 1.1, 0.03), { pal: 'paper', tone: 'lo', name: "一棟建築", pos: [x, h / 2, z] }); part(sg, box(1.0, 0.18, 0.04, 0.01), { pal: 'red', tone: 'mid', name: "招牌:PHOTOGRAPHIE", pos: [x, h - 0.15, z + 0.57], ex: [0, 0.4, 0] }); }
    const bg = asm('nadar2', root, { title: "納達爾的氣球", sub: "把攝影提升「到藝術的高度」" });
    const bal = new THREE.Group(); bg.add(bal);
    part(bal, new THREE.SphereGeometry(1.2, 28, 18).scale(1, 1.15, 1), { pal: 'blue', tone: 'mid', name: "氣球" });
    part(bal, box(0.6, 0.4, 0.6, 0.05), { pal: 'blue', tone: 'mid', name: "吊籃,裡面有納達爾和他的相機", pos: [0, -2.0, 0] });
    for (const [x, z] of [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]]) { const r = rod(bal, { r: 0.015, pal: 'dark', name: "繩子" }); setRod(r, V(x, -1.8, z), V(x * 3, -0.8, z * 3)); }
    labels.push(lab('PHOTOGRAPHIE', () => V(X + 3, 1.9, 3.8)), lab('balloon', () => bal.getWorldPosition(T1).add(V(1.6, 0.4, 0)), 'axis'));
    ups.push(s => { const u = U(s, 'nadar'); bal.position.set(X - 1 + 2 * Math.sin(TAU * u), 4.6 + 0.8 * Math.sin(TAU * u * 2), 0.5); });
  }

  // Muybridge: the horse runs past twelve cameras, each firing as it breaks a thread
  {
    const X = ST.muybridge, N = M.MUYBRIDGE.cameras, x0 = X - 6, x1 = X + 6;
    ground(root, { at: [X, 0, 0], w: 15, d: 6, name: "帕羅奧圖的跑道" });
    part(root, box(14, 1.6, 0.1, 0.02), { pal: 'board', tone: 'lo', name: "白色背景,畫著格線", pos: [X, 0.8, -1.2] });
    const cg = asm('muybridge2', root, { title: `${N} 台相機`, sub: "每台都由橫過跑道的細繩觸發" });
    const cams = Array.from({ length: N }, (_, i) => { const x = x0 + 0.5 + (x1 - x0 - 1) * i / (N - 1); part(cg, box(0.4, 0.4, 0.4, 0.04), { pal: 'blue', tone: 'mid', name: "相機", pos: [x, 0.8, 2.2] }); const th = rod(cg, { r: 0.008, pal: 'dark', name: "橫過跑道的細繩" }); setRod(th, V(x, 0.5, 2.0), V(x, 0.5, -1.1));
      const f = part(cg, box(0.5, 0.36, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "一格畫面,在不到一秒的瞬間曝光", pos: [x, 2.6, -1.2] }); f.userData.home = null; return { x, f }; });
    const hg = asm('muybridge', root, { title: "奔馳中的馬", sub: "四蹄離地,蜷縮在身下" });
    const horse = new THREE.Group(); hg.add(horse);
    part(horse, box(1.5, 0.5, 0.45, 0.2), { pal: 'red', tone: 'hi', name: "馬的身體" });
    part(horse, box(0.25, 0.7, 0.3, 0.08), { pal: 'red', tone: 'hi', name: "頸與頭", pos: [0.85, 0.3, 0], rot: [0, 0, -0.6] });
    const legs = [[0.55, 0], [0.45, 0.5], [-0.55, 0.25], [-0.65, 0.75]].map(([lx, ph]) => ({ lx, ph, m: rod(horse, { r: 0.05, pal: 'red', name: "腿" }) }));
    labels.push(lab("蹄離開地面", () => horse.position.clone().add(V(0, 1.3, 0))), lab(`${N} cameras`, () => V(x1 + 0.2, 1.4, 2.2), 'axis'));
    ups.push(s => { const u = U(s, 'muybridge'), x = x0 + (x1 - x0) * u, gait = TAU * 6 * u;
      horse.position.set(x, 1.2 + 0.12 * Math.sin(2 * gait), 0.4);
      for (const l of legs) { const a = 0.6 * Math.sin(gait + TAU * l.ph), gather = Math.max(0, Math.cos(gait)) * 0.3; setRod(l.m, V(l.lx, -0.15, 0), V(l.lx + 0.75 * Math.sin(a) * (1 - gather), -0.15 - 0.85 * Math.cos(a) * (1 - 0.5 * gather), 0)); }
      for (const c of cams) grow(c.f, x > c.x ? 1 : 0); });
  }

  // Carson, Pirie, Scott: the steel frame rises floor by floor; the skin and the Chicago windows follow; ornament at the base
  {
    const X = ST.carson, F = M.CARSON.floors, FH = 0.45, Wd = 6, D = 2.6, bays = 6;
    ground(root, { at: [X, 0, 0], w: 11, d: 7, name: "芝加哥州街" });
    const fg = asm('carson', root, { title: "鋼骨架", sub: `${F} 層樓的鋼柱與鋼梁:由骨架承擔重量` });
    const sk = asm('carson2', root, { title: "鑄鐵裝飾", sub: "位於櫥窗與轉角入口之上" });
    const floors = [];
    for (let f = 0; f < F; f++) {
      const y = f * FH, parts = [];
      for (let i = 0; i <= bays; i++) for (const z of [-D / 2, D / 2]) { const m = part(fg, box(0.08, FH, 0.08, 0.01), { pal: 'red', tone: 'hi', name: "鋼柱", pos: [X - Wd / 2 + Wd * i / bays, y + FH / 2, z] }); parts.push(m); }
      parts.push(part(fg, box(Wd, 0.06, 0.08, 0.01), { pal: 'red', tone: 'hi', name: "鋼梁", pos: [X, y + FH, D / 2] }));
      const skin = [];
      for (let i = 0; i < bays; i++) { skin.push(part(root, box(Wd / bays - 0.12, FH * 0.55, 0.04, 0.01), { pal: 'board', tone: 'lo', name: "芝加哥窗:兩扇可開啟的窗扇之間夾著一大片固定窗格", pos: [X - Wd / 2 + Wd * (i + 0.5) / bays, y + FH * 0.5, D / 2 + 0.06] })); }
      skin.push(part(root, box(Wd, FH * 0.3, 0.05, 0.01), { pal: 'paper', tone: 'mid', name: "白色赤陶外牆面材", pos: [X, y + FH * 0.88, D / 2 + 0.07] }));
      if (f < 2) skin.push(part(sk, box(Wd + 0.1, FH * 0.92, 0.06, 0.01), { pal: 'blue', tone: 'mid', name: "鑄鐵裝飾,蘇利文風格的植物造型", pos: [X, y + FH / 2, D / 2 + 0.11], ex: [0, 0, 0.6] }));
      floors.push({ parts, skin });
    }
    const corner = part(root, cyl(0.7, 1, 24), { pal: 'paper', tone: 'mid', name: "入口上方的圓角塔樓" }); corner.userData.home = null;
    let k = 0;
    labels.push(lab("鋼骨架", () => V(X - Wd / 2 - 0.4, FH * Math.max(k, 1), D / 2)), lab("鑄鐵裝飾", () => V(X, -0.3, D / 2 + 0.6), 'axis'), lab("芝加哥窗", () => V(X + 1, FH * Math.max(k - 3, 1), D / 2 + 0.4), 'axis'));
    ups.push(s => { const u = U(s, 'carson'), a = stage(u, 0.05, 0.55) * F, b = stage(u, 0.2, 0.7) * F; k = Math.round(a);
      floors.forEach((fl, f) => { fl.parts.forEach(m => { m.visible = a > f; }); fl.skin.forEach(m => { m.visible = b > f; }); });
      corner.visible = b > 0.1; corner.scale.y = Math.max(b * FH, 1e-3); corner.position.set(X + Wd / 2 + 0.2, b * FH / 2, D / 2 - 0.2); });
  }

  // The Steerage: a crowded lower deck below, a crowded upper deck above, and between them the white gangway slicing
  // across; a slanting mast at the upper left, an iron stair at the right, a straw boater looking down from the rail
  flat('steerage', { n: 127, red: { title: "舷梯", sub: "一道把船分成兩半的斜線" }, blue: { title: "上層甲板", sub: "乘客向下看" },
    items: () => { seed = 29; const low = [], up = [];
      for (let i = 0; i < 26; i++) low.push(P([0.04 + 0.92 * rand(), 0.06 + 0.4 * rand()], 'o', "統艙乘客:披著披肩的女人,戴著帽子的男人", [0.05, 0.18], { r: 0.08 + 0.04 * rand(), pal: i % 3 ? 'base' : 'paper' }));
      for (let i = 0; i < 14; i++) up.push(P([0.2 + 0.7 * rand(), 0.74 + 0.1 * rand()], 'b', "上層甲板乘客,倚著欄杆", [0.5, 0.62], { r: 0.08 + 0.03 * rand() }));
      return [B([0, 0, 1, 0.52], 'o', "下層甲板", [0, 0.12], { pal: 'dark', depth: 0.02 }), B([0, 0.68, 1, 1], 'o', "上層甲板", [0, 0.12], { pal: 'base', depth: 0.02 }), ...low,
        Y([[0, 0.54], [1, 0.64], [1, 0.7], [0, 0.6]], 'r', "斜切而過的舷梯", [0.2, 0.4]), L([[0.18, 0.7], [0.34, 1.0]], 'r', "傾斜的桅桿", [0.35, 0.5], { r: 0.04 }),
        ...[0, 1, 2, 3, 4].map(i => L([[0.8 + 0.03 * i, 0.06 + 0.1 * i], [0.88 + 0.03 * i, 0.06 + 0.1 * i]], 'r', "一道鐵梯", [0.4, 0.55], { r: 0.02 })), L([[0.8, 0.06], [0.92, 0.52]], 'r', "一道鐵梯", [0.4, 0.55], { r: 0.03 }),
        L([[0.18, 0.72], [1, 0.76]], 'b', "上層甲板的欄杆", [0.45, 0.6], { pal: 'paper', r: 0.025 }), ...up, P([0.42, 0.86], 'b', "一頂硬草帽", [0.55, 0.66], { r: 0.15, pal: 'paper' })];
    },
    marks: [['gangway', [0.12, 0.66]], ["上層甲板", [0.6, 0.96], 'axis'], ['steerage', [0.5, 0.04], 'axis'], ['boater', [0.42, 0.94], 'axis']] });
  // Brancusi's Kiss: two halves of one block, pressed together
  {
    const X = ST.brancusi, g0 = turntable(X, { r: 1.2 });
    const bg = asm('brancusi', g0, { title: work(129).title, sub: `${work(129).medium} · 直接雕刻` });
    const halves = [-1, 1].map(sx => { const m = part(bg, box(0.48, 1.6, 0.7, 0.06), { pal: 'paper', tone: 'mid', name: sx < 0 ? "第一個人形,占石塊的一半" : "第二個人形,占石塊的一半" }); m.userData.home = null;
      // carved shallowly into each half: the hair line, half of the one shared eye, the lips, the other's arm across the back
      const cut = (w, h, x, y, nm) => part(m, box(w, h, 0.03, 0.01), { pal: 'dark', tone: 'lo', name: nm, pos: [x, y, 0.35] });
      cut(0.4, 0.03, 0, 0.62, "髮際線,在眉上形成一道弧"); cut(0.18, 0.08, -sx * 0.13, 0.44, "共用的那隻眼睛的一半"); cut(0.14, 0.03, -sx * 0.14, 0.22, "嘴唇,緊閉");
      cut(0.03, 0.6, sx * 0.1, -0.45, "一條腿的線條"); return { m, sx }; });
    const seam = part(bg, box(0.04, 1.4, 0.72, 0.01), { pal: 'red', tone: 'hi', name: "兩者相接的線:嘴唇、眼睛、胸部" }); seam.position.set(0, 0.8, 0); seam.userData.home = null;
    const ag = asm('brancusi2', g0, { title: "手臂", sub: "一條環帶,環繞兩者" });
    part(ag, box(1.04, 0.12, 0.76, 0.02), { pal: 'blue', tone: 'mid', name: "手臂,環繞著石塊", pos: [0, 0.9, 0], ex: [0, 0, 0.5] });
    labels.push(lab("相接之處", () => V(X, 2.0, 0)), lab('arms', () => V(X + 0.9, 0.9, 0.5), 'axis'));
    ups.push(s => { const u = U(s, 'brancusi'), gap = 0.4 * (1 - stage(u, 0.1, 0.4)); for (const { m, sx } of halves) m.position.set(sx * (0.25 + gap), 0.8, 0); g0.rotation.y = 0.8 * Math.sin(M.turn(s, 'brancusi')); });
  }

  // Fallingwater, seen from downstream: Bear Run flows under the house and drops over the sandstone ledge toward us; the
  // stone core and chimney rise at the back, anchored in the rock; the reinforced-concrete terraces, each a tray with a
  // rounded parapet, reach out from it in alternate directions: the living-room terrace over the falls, the bedroom
  // terrace to the east, the top terrace above; bands of glass under them
  {
    const X = ST.fallingwater;
    ground(root, { at: [X, -1.2, 0], w: 12, d: 9, name: "熊溪的幽谷" });
    part(root, box(5, 1.2, 3.8, 0.1), { pal: 'base', tone: 'lo', name: "砂岩層架", pos: [X - 0.3, -0.6, -0.5] });
    const wg = asm('fallingwater2', root, { title: "熊溪與它的瀑布", sub: "房子蓋在瀑布之上,而不是面對它" });
    part(wg, box(2.2, 0.06, 3.8, 0.01), { pal: 'blue', tone: 'mid', name: "溪流,從屋子下方流過", pos: [X + 0.2, 0.03, -0.5] });
    part(wg, box(2.2, 1.2, 0.06, 0.01), { pal: 'blue', tone: 'mid', name: "瀑布", pos: [X + 0.2, -0.6, 1.4] });
    part(wg, box(3.4, 0.06, 2.6, 0.01), { pal: 'blue', tone: 'mid', name: "瀑布下方的水潭", pos: [X + 0.2, -1.12, 2.7] });
    const drops = Array.from({ length: 8 }, () => { const m = part(wg, new THREE.SphereGeometry(0.06, 8, 6), { pal: 'blue', tone: 'hi', name: "水" }); m.userData.home = null; return m; });
    part(root, box(0.9, 4.0, 0.9, 0.04), { pal: 'base', tone: 'mid', name: "石砌煙囪與核心:房屋的錨點", pos: [X - 1.4, 2.0, -1.4] });
    for (const [y, h] of [[0.15, 0.4], [1.05, 0.4], [1.95, 0.4]]) part(root, box(2.6, h, 1.8, 0.02), { pal: 'dark', tone: 'lo', name: "玻璃帶,退縮在露台下方", pos: [X - 0.2, y + h / 2, -0.5] });
    const tg = asm('fallingwater', root, { title: "懸臂露台", sub: "鋼筋混凝土托盤,一端錨定" });
    // [final centre x, y, z, width, depth, sliding direction (x or z), how far it reaches out]
    const trays = [[0.2, 0.55, 0.6, 3.8, 2.2, 'z', 1.6], [1.0, 1.45, -0.2, 3.4, 1.5, 'x', 1.6], [-0.4, 2.35, 0.1, 2.0, 1.5, 'z', 1.0]].slice(0, M.FALLING.terraces)
      .map(([x, y, z, w, d, dir, out], i) => { const m = part(tg, box(w, 0.32, d, 0.12), { pal: 'red', tone: 'hi', name: "懸挑露台:帶有圓弧欄牆的混凝土托盤" }); m.userData.home = null; return { m, x, y, z, w, d, dir, out, i }; });
    labels.push(lab('cantilevers', () => V(X + 1.8, 2.6, 1)), lab('waterfall', () => V(X + 1.6, -0.8, 1.8), 'axis'), lab('chimney', () => V(X - 1.4, 4.4, -1.4), 'axis'));
    ups.push(s => { const u = U(s, 'fallingwater');
      for (const t of trays) { const e = stage(u, 0.08 + 0.15 * t.i, 0.25 + 0.15 * t.i), back = (1 - e) * t.out / 2, k = Math.max(1 - (1 - e) * t.out / (t.dir === 'z' ? t.d : t.w), 0.15);
        t.m.position.set(X + t.x - (t.dir === 'x' ? back : 0), t.y, t.z - (t.dir === 'z' ? back : 0)); t.m.scale.set(t.dir === 'x' ? k : 1, 1, t.dir === 'z' ? k : 1); }
      drops.forEach((m, i) => { const f = M.frac(u * 4 + i / 8), z = -2.2 + 3.6 * Math.min(f / 0.7, 1), y = f < 0.7 ? 0.08 : 0.08 - 1.2 * (f - 0.7) / 0.3; m.position.set(X - 0.6 + 0.25 * (i % 6), y, z); }); });
  }
  // Seagram: the plaza and its pools, the tower set back, the bronze mullions running up its face
  {
    const X = ST.seagram, F = M.SEAGRAM.floors, FH = 0.19, Wd = 3.6, D = 2.0, back = 3.2;
    part(root, box(9, 0.12, 8, 0.02), { pal: 'base', tone: 'lo', name: "花崗岩廣場", pos: [X, 0.06, 0] });
    const pg = asm('seagram2', root, { title: "廣場", sub: `大樓從公園大道後退約 ${M.SEAGRAM.back} 公尺` });
    for (const sx of [-1, 1]) part(pg, box(2.4, 0.05, 1.4, 0.01), { pal: 'blue', tone: 'mid', name: "倒影池", pos: [X + sx * 2.4, 0.14, 2.2] });
    const st = rod(pg, { r: 0.05, pal: 'blue', name: `後退:約 ${M.SEAGRAM.back} 公尺的開放廣場` }); setRod(st, V(X + 4.2, 0.2, 3.9), V(X + 4.2, 0.2, 3.9 - back));
    const ave = rod(root, { r: 0.04, pal: 'ink', name: "公園大道(街道界線)" }); setRod(ave, V(X - 4.5, 0.15, 4.0), V(X + 4.5, 0.15, 4.0));
    const tower = clear(part(root, box(Wd, 1, D, 0.01), { pal: 'dark', tone: 'mid', name: "玻璃帷幕牆" }), 0.85); tower.userData.home = null;
    const mg = asm('seagram', root, { title: "古銅色窗框", sub: "立面上的工字梁:顯示出骨架,但不承重" });
    const mul = Array.from({ length: 13 }, (_, i) => { const m = part(mg, box(0.05, 1, 0.08, 0.01), { pal: 'red', tone: 'hi', name: "古銅色工字梁窗框" }); m.userData.home = null; return { m, x: X - Wd / 2 + Wd * i / 12 }; });
    let h = 0;
    labels.push(lab("古銅色窗框", () => V(X + Wd / 2 + 0.6, Math.max(h * 0.8, 1), 0.9 - back)), lab('plaza', () => V(X - 2.4, 0.6, 2.8), 'axis'), lab("公園大道", () => V(X - 3.6, 0.4, 4.4), 'axis'));
    ups.push(s => { const u = U(s, 'seagram'); h = F * FH * stage(u, 0.08, 0.6) + 0.01; tower.scale.y = h; tower.position.set(X, 0.12 + h / 2, -back + 0.9); for (const { m, x } of mul) { m.scale.y = h; m.position.set(x, 0.12 + h / 2, -back + 0.9 + D / 2 + 0.04); } });
  }

  // Marilyn Diptych: 25 colour images and 25 black-and-white ones, fading
  {
    const X = ST.marilyn, S = M.MARILYN.side, cw = 0.5, gap = 0.06;
    const rg = asm('marilyn', root, { title: "彩色畫板", sub: `${M.MARILYN.per} 幅絲網印刷的臉,色彩以平塗色塊疊上` });
    const bg = asm('marilyn2', root, { title: "黑白畫板", sub: `${M.MARILYN.per} 幅臉,墨色漸淡褪去` });
    const fades = [];
    for (const side of [-1, 1]) for (let i = 0; i < S; i++) for (let j = 0; j < S; j++) {
      const x = X + side * (S * (cw + gap) / 2 + 0.2) + (i - (S - 1) / 2) * (cw + gap), y = 0.4 + j * (cw * 1.3 + gap) + cw * 0.65;
      const m = part(side < 0 ? rg : bg, box(cw, cw * 1.3, 0.05, 0.01), { pal: side < 0 ? 'red' : 'blue', tone: 'mid', name: side < 0 ? "彩色的瑪麗蓮" : "黑白的瑪麗蓮", pos: [x, y, 0], ex: [0, 0, side < 0 ? 0.4 : 0.6] });
      if (side > 0) { clear(m, 1); fades.push({ m, k: rand(), i }); }
    }
    labels.push(lab('colour', () => V(X - 1.9, 4.8, 0)), lab("黑白,逐漸褪色", () => V(X + 1.9, 4.8, 0), 'axis'));
    ups.push(s => { const u = U(s, 'marilyn'); for (const f of fades) opaq(f.m, 1 - 0.85 * smooth(0, 1, Math.sin(Math.PI * u) * (0.4 + f.k + 0.15 * f.i))); });
  }

  {
    seed = 3; const its = [B([0.0, 0.0, 1, 1], 'o', "未加工、未上底料的棉布畫布,平放在地上", [0, 0.05], { pal: 'paper', depth: 0.02 })];
    for (let i = 0; i < 9; i++) { const u0 = 0.15 + 0.5 * rand(), v0 = 0.15 + 0.5 * rand(); its.push(B([u0, v0, u0 + 0.15 + 0.15 * rand(), v0 + 0.15 + 0.15 * rand()], 'b', "稀釋的壓克力,滲入畫布:是染色,不是一層顏料", [0.25 + 0.05 * i, 0.4 + 0.05 * i], { rz: rand() - 0.5, depth: 0.02 })); }
    const by = flat('bay', { n: 149, lay: true, red: { title: "澆注", sub: "從罐中倒出的稀釋顏料" }, blue: { title: "染色", sub: "色彩滲入織紋" }, items: its,
      marks: [['stain', [0.5, 0.55], 'axis'], ["生畫布", [0.08, 0.95], 'axis']] });
    const pour = rod(by.G.r, { r: 0.05, pal: 'red', name: "顏料倒在畫布上" });
    const can = part(by.G.r, cyl(0.25, 0.4, 16), { pal: 'red', tone: 'hi', name: "一罐稀釋的壓克力" }); can.userData.home = null;
    labels.push(lab('pour', () => can.position.clone().add(V(0, 0.5, 0))));
    ups.push(s => { const u = U(s, 'bay'), p = by.pan.P(0.3 + 0.4 * u, 0.4 + 0.2 * Math.sin(TAU * u), 0.1); can.position.copy(p).add(V(0.3, 1.8, 0)); setRod(pour, can.position.clone().add(V(-0.2, -0.1, 0)), p); });
  }

  // ---------- 4.4 ----------
  // The Two Fridas: two seated Fridas hand in hand on a bench, under a stormy sky. At the left the European Frida in a
  // white lace dress, her heart cut open, a hemostat clamping the vein that drips onto her skirt; at the right the
  // Mexican Frida in a Tehuana blouse and skirt, her heart whole, holding a tiny portrait of Diego; one vein joins them
  flat('fridas', { n: 140, red: { title: "共有的血管", sub: "一顆心,兩顆心,同一血液" }, blue: { title: "迪亞哥的肖像", sub: "由墨西哥的芙烈達握著" },
    items: ({ ov }) => [B([0, 0.4, 1, 1], 'o', "暴風雨的天空", [0, 0.1], { pal: 'dark' }), B([0.04, 0, 0.96, 0.08], 'o', "長椅", [0, 0.1], { pal: 'base' }),
      Y([[0.06, 0.02], [0.12, 0.4], [0.2, 0.62], [0.26, 0.66], [0.38, 0.66], [0.42, 0.56], [0.44, 0.36], [0.48, 0.02]], 'o', "歐洲的芙烈達,身穿白色維多利亞式蕾絲洋裝", [0.02, 0.15], { pal: 'paper' }),
      Y([[0.52, 0.02], [0.56, 0.36], [0.58, 0.56], [0.62, 0.66], [0.74, 0.66], [0.8, 0.6], [0.86, 0.4], [0.94, 0.02]], 'o', "墨西哥的芙烈達,身穿特萬特佩克(Tehuana)裙與上衣", [0.02, 0.15], { pal: 'base' }),
      Y(ov(0.31, 0.74, 0.2, 0.25), 'o', "她的臉,望向外面", [0.04, 0.17], { pal: 'paper' }), Y(ov(0.69, 0.74, 0.2, 0.25), 'o', "她的臉,望向外面", [0.04, 0.17], { pal: 'paper' }),
      L([[0.4, 0.36], [0.5, 0.32], [0.6, 0.36]], 'o', "她們相握的手", [0.08, 0.2], { pal: 'paper', r: 0.05 }),
      Y(ov(0.31, 0.56, 0.2, 0.22), 'r', "她的心臟,被切開", [0.2, 0.3]), Y(ov(0.69, 0.56, 0.2, 0.22), 'r', "她的心臟,完整", [0.2, 0.3]),
      L([[0.31, 0.56], [0.42, 0.66], [0.58, 0.66], [0.69, 0.56]], 'r', "連接兩顆心的血管", [0.35, 0.5]), L([[0.31, 0.56], [0.36, 0.4], [0.3, 0.24], [0.26, 0.2]], 'r', "血管被切斷並用止血鉗夾住,血滴在她的洋裝上", [0.45, 0.6]),
      ...[[0.26, 0.16], [0.24, 0.1], [0.28, 0.08]].map(p => P(p, 'r', "白色洋裝上的血滴", [0.55, 0.65], { r: 0.05 })),
      B([0.64, 0.3, 0.7, 0.4], 'b', "童年迪亞哥·里維拉的小肖像", [0.5, 0.62])],
    marks: [["共有的血管", [0.5, 0.74]], ["迪亞哥", [0.67, 0.26], 'axis'], ["歐式洋裝", [0.2, 0.9], 'axis'], ["特萬娜服飾", [0.8, 0.9], 'axis'], ['hemostat', [0.22, 0.24], 'axis']] });
  // Narcissus Garden: the field of mirror balls on the lawn, the artist among them, her sign
  {
    const X = ST.narcissus, n = M.NARCISSUS.balls, cols = 50;
    ground(root, { at: [X, 0, 0], w: 12, d: 8, name: "義大利館外的草地" });
    const geo = new THREE.SphereGeometry(0.075, 10, 8), bm = new THREE.InstancedMesh(geo, shadeMat('blue'), n);
    bm.userData = { tone: TONE.mid, baseTone: TONE.mid, part: `${M.NARCISSUS.balls.toLocaleString('en-US')} 顆鏡面球`, home: null, ex: V() };
    const bgA = asm('narcissus2', root, { title: "鏡面球", sub: `共 ${M.NARCISSUS.balls.toLocaleString('en-US')} 顆,每一顆都映出觀眾` }); bgA.add(bm);
    const Mx = new THREE.Matrix4(), Pp = V(), Qq = new THREE.Quaternion(), Ss = V(1, 1, 1);
    const at = k => [X - 4.5 + 9 * (k % cols) / (cols - 1), -2.3 + 4.6 * Math.floor(k / cols) / (n / cols - 1)];
    const fg = asm('narcissus', root, { title: "藝術家與她的牌子", sub: `「你的自戀,待價而沽」:每顆 ${M.NARCISSUS.lire.toLocaleString('en-US')} 里拉` });
    const k = mannequin(fg, { at: [X + 0.5, 0, 3.0], s: 1.8, pal: 'red', name: "草間彌生,穿著和服" }); pose(k, { armR: 0.6, foreR: 0.8 });
    part(fg, box(1.4, 0.5, 0.05, 0.01), { pal: 'red', tone: 'mid', name: "牌子:NARCISSUS GARDEN, KUSAMA", pos: [X - 1.3, 0.9, 3.0] });
    part(fg, cyl(0.03, 0.7, 8), { pal: 'dark', tone: 'mid', name: "指示牌", pos: [X - 1.3, 0.35, 3.0] });
    labels.push(lab("你的自戀,待價而沽", () => V(X - 1.3, 1.5, 3.0)), lab("鏡面球", () => V(X + 4.4, 0.5, -2.6), 'axis'));
    ups.push(s => { const u = U(s, 'narcissus'); for (let i = 0; i < n; i++) { const [x, z] = at(i), d = Math.hypot(x - X - 0.5, z - 3.0); Pp.set(x, 0.075 + 0.05 * Math.max(0, Math.sin(TAU * (2 * u) - d * 1.2)), z); Mx.compose(Pp, Qq, Ss); bm.setMatrixAt(i, Mx); } bm.instanceMatrix.needsUpdate = true; k.group.rotation.y = 0.6 * Math.sin(TAU * u); });
  }

  // Spiral Jetty: the coil of rock from the shore, and the lake rising over it and falling away
  {
    const X = ST.jetty, NR = 170;
    part(root, box(4, 0.3, 9, 0.05), { pal: 'base', tone: 'lo', name: "羅澤爾角的岸邊", pos: [X - 7, 0.05, 0] });
    part(root, box(14, 0.06, 10, 0.02), { pal: 'board', tone: 'faint', name: "湖床", pos: [X, -0.3, 0] });
    const jg = asm('jetty', root, { title: work(151).title, sub: `約 ${M.JETTY.ft.toLocaleString('en-US')} 英尺的岩石,逆時針盤捲` });
    for (let i = 0; i < NR; i++) {
      const t = i / (NR - 1); let x, z;
      if (t < 0.22) { x = X - 5 + 3.0 * t / 0.22; z = 2.4; } else { const v = (t - 0.22) / 0.78, a = Math.PI / 2 + TAU * 1.6 * v, r = 2.4 - 2.0 * v; x = X - 2 + r * Math.cos(a); z = r * Math.sin(a); }
      part(jg, box(0.3, 0.22, 0.3, 0.05), { pal: 'red', tone: 'mid', name: "玄武岩與泥土", pos: [x, 0.0, z], rot: [0, 7 * i, 0] });
    }
    const wg = asm('jetty2', root, { title: "大鹽湖", sub: "高水位淹沒防波堤;低水位則讓它布滿白色的鹽" });
    const lake = clear(part(wg, box(13.6, 0.4, 9.6, 0.02), { pal: 'blue', tone: 'lo', name: "湖(水位逐年起落)" }), 0.55); lake.userData.home = null;
    let lv = 0;
    labels.push(lab("螺旋", () => V(X - 2, 0.6, -2.8)), lab('shore', () => V(X - 7, 0.6, -3.8), 'axis'), { ...lab('', () => V(X + 4, 0.6, 4.2), 'board'), text: () => lv > 0.6 ? "高水位:被淹沒" : lv < 0.25 ? "低水位:可見" : "變化中的湖" });
    ups.push(s => { lv = M.lakeLevel(U(s, 'jetty')); lake.position.set(X, -0.5 + 0.6 * lv, 0); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
