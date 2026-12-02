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
function blk(g, pan, [u0, v0, u1, v1], { pal = 'base', tone = 'mid', name = "Área", d = 0.05, lift = 0.03, rz = 0 } = {}) {
  const n = V(0, 0, 0.5).applyQuaternion(pan.group.quaternion);
  const m = part(g, box(Math.max(Math.abs(u1 - u0) * pan.w, 0.03), Math.max(Math.abs(v1 - v0) * pan.h, 0.03), d, 0.01), { pal, tone, name, ex: [n.x, n.y, n.z] });
  m.position.copy(pan.P((u0 + u1) / 2, (v0 + v1) / 2, lift + d / 2)); m.quaternion.copy(pan.group.quaternion); if (rz) m.rotateZ(rz);
  m.userData.home = m.position.clone(); return m;
}
// a flat silhouette on a board: a polygon of (u, v) points cut from card and laid on it (a figure, a hill, a sail)
function shp(g, pan, pts, { pal = 'base', tone = 'mid', name = "Área", d = 0.04, lift = 0.03 } = {}) {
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
    const pan = panel(root, { at: lay ? [X, 0.1, h / 2] : [X, 0, 0], w, h, frame: 0.06, flat: lay, name: `${work(n).title}: a imagem` });
    const G = { r: asm(key, root, red), b: blue ? asm(`${key}2`, root, blue) : null, o: root };
    const list = typeof items === 'function' ? items(shapes(w, h)) : items;
    // red over blue over the rest, and each block a hair above the one before, so overlaps never fight for depth
    const els = list.map((it, i) => {
      const gk = it.g || 'r', g = G[gk], pal = it.pal || { r: 'red', b: 'blue', o: 'base' }[gk], name = it.name || "Parte";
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
  function turntable(X, { r = 1.6, name = "Pedestal" } = {}) {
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
    part(root, box(11.5, 0.1, x1 - x0 + 6, 0.03), { pal: 'board', tone: 'faint', name: "A linha do tempo, 1750–1980", pos: [0.3, -0.05, 0] });
    const axis = rod(root, { r: 0.04, pal: 'ink', name: "Os anos, 1750–1980" }); setRod(axis, C(x0, 0.05, 5.2), C(x1, 0.05, 5.2));
    const pins = [];
    M.TOPICS.forEach((T, i) => {
      const g = asm(`t${i + 1}`, root, { title: `${T.t} ${T.name}`, sub: `${T.works.length} obras` });
      let last = -99, dz = 0;
      [...T.works].sort((a, b) => work(a).y[0] - work(b).y[0]).forEach(n => {
        const x = xOf(work(n).y[0]); dz = x - last < 0.5 ? (dz + 0.55) % 1.65 : 0; last = x;
        const m = part(g, cyl(0.2, 1.1, 16), { pal: 'red', tone: 'hi', name: `${n}. ${work(n).title}, ${work(n).date}`, pos: C(x, 0.55, zOf(i) + dz).toArray() });
        m.userData.home = null; pins.push({ m, y: work(n).y[0] });
      });
      labels.push(lab(T.t, () => C(x0 - 1.6, 0.3, zOf(i)), 'axis'));
    });
    let year = M.TL.from;
    for (let y = 1750; y <= 1950; y += 50) { const t = rod(root, { r: 0.03, pal: 'ink', name: "Marca" }); setRod(t, C(xOf(y), 0.05, 5.0), C(xOf(y), 0.05, 5.5)); labels.push(lab(`${y}`, () => C(xOf(y), 0.1, 6.4), 'tick')); }
    M.ISMS.forEach(([nm, y], i) => labels.push(lab(nm, () => year >= y ? C(xOf(y), 0.2, -6.4) : null, 'axis')));
    labels.push({ ...lab('', () => C(x1 + 1.6, 0.2, 4.0), 'board'), text: () => `${Math.round(year)}` });
    ups.push(s => { year = M.tlYear(U(s, 'cover')); for (const p of pins) grow(p.m, smooth(p.y - 4, p.y + 4, year)); });
  }

  // ---------- 4.1 ----------
  // Sor Juana: seated in an armchair before her library, in the white habit, black veil and scapular of a Hieronymite
  // nun, the badge on her chest, one hand on an open book on the desk beside her; a curtain swag at the top, a cartouche
  flat('sorjuana', { n: 99, red: { title: "Sor Juana como erudita", sub: "o brasão de freira, o livro aberto, a pena" }, blue: { title: "Sua biblioteca", sub: "teologia, ciência, filosofia" },
    items: ({ ov }) => {
      seed = 31; const books = [];
      for (const v0 of [0.58, 0.72, 0.86]) for (let u = 0.04; u < 0.94;) { const bw = 0.025 + 0.025 * rand(), bh = 0.08 + 0.04 * rand(); books.push(B([u, v0, u + bw, v0 + bh], 'b', "Livros nas prateleiras", [0.12 + 0.3 * (v0 - 0.58), 0.3 + 0.3 * (v0 - 0.58)], { depth: 0.03, lv: 0 })); u += bw + 0.006; }
      return [B([0.02, 0.54, 0.98, 0.98], 'o', "Estantes da biblioteca", [0, 0.08]), ...[0.57, 0.71, 0.85].map(v => B([0.02, v - 0.012, 0.98, v + 0.004], 'o', "Estante", [0, 0.08], { pal: 'paper' })),
        ...books, Y([[0, 1], [0.34, 1], [0.28, 0.9], [0.12, 0.84], [0.04, 0.72], [0, 0.6]], 'o', "Um drapeado de cortina", [0.02, 0.1], { pal: 'dark' }),
        B([0.14, 0.18, 0.5, 0.74], 'o', "Sua poltrona", [0.02, 0.12], { pal: 'dark' }),
        Y([[0.33, 0.66], [0.26, 0.6], [0.21, 0.3], [0.16, 0.03], [0.62, 0.03], [0.56, 0.3], [0.52, 0.6], [0.45, 0.66]], 'o', "Sor Juana, sentada, com o hábito branco de freira jerônima", [0.04, 0.14], { pal: 'paper' }),
        Y([[0.36, 0.6], [0.43, 0.6], [0.45, 0.05], [0.34, 0.05]], 'o', "Escapulário preto", [0.06, 0.16], { pal: 'ink' }),
        Y([[0.31, 0.79], [0.28, 0.66], [0.25, 0.56], [0.53, 0.56], [0.5, 0.66], [0.47, 0.79], [0.39, 0.83]], 'o', "Véu preto", [0.06, 0.16], { pal: 'ink' }),
        Y(ov(0.39, 0.72, 0.2, 0.26), 'o', "Seu rosto, emoldurado pela touca branca", [0.08, 0.18], { pal: 'paper' }),
        B([0.56, 0.03, 0.98, 0.4], 'o', "Escrivaninha", [0.06, 0.14], { pal: 'base' }), B([0.03, 0.03, 0.15, 0.3], 'o', "Cartela registrando sua vida", [0.06, 0.16], { pal: 'paper' }),
        Y(ov(0.39, 0.52, 0.24), 'r', "Escudo de monja: o brasão de freira, pintado com a Anunciação", [0.45, 0.55]),
        Y([[0.55, 0.4], [0.66, 0.43], [0.77, 0.4], [0.77, 0.44], [0.66, 0.47], [0.55, 0.44]], 'r', "Um livro aberto", [0.5, 0.6]),
        L([[0.52, 0.48], [0.6, 0.44]], 'r', "Sua mão sobre o livro aberto", [0.55, 0.65], { r: 0.06 }), P([0.88, 0.43], 'r', "Tinteiro", [0.62, 0.7], { r: 0.1 }), L([[0.88, 0.43], [0.93, 0.56]], 'r', "Pena de escrever", [0.64, 0.72])];
    },
    marks: [['books', [0.5, 1.02]], ["brasão de freira", [0.22, 0.48]], ["livro aberto", [0.66, 0.5], 'axis'], ['quill', [0.92, 0.6], 'axis']] });
  // the orrery (after Wright of Derby): a brass planetary machine on a round table, its great armillary rings crossing
  // over it, the lamp for the Sun at its centre hidden from us by a boy in silhouette; the listeners round it, lit from
  // the middle: two children leaning on the rail, a girl, a young couple, a man taking notes, the lecturer standing behind
  {
    const X = ST.orrery, C = V(X, 1.25, 0);
    part(root, box(9, 0.1, 8, 0.03), { pal: 'dark', tone: 'lo', name: "A sala escurecida", pos: [X, -0.05, 0] });
    const g = asm('orrery', root, { title: "O orrery", sub: "uma lâmpada no lugar do Sol, os planetas em braços de latão" });
    part(g, cyl(1.5, 0.12, 40), { pal: 'base', tone: 'mid', name: "Mesa redonda do planetário, com a borda marcada com o zodíaco", pos: [X, 0.85, 0] });
    part(g, cyl(1.2, 0.8, 32, 1.35), { pal: 'base', tone: 'lo', name: "Base da mesa", pos: [X, 0.4, 0] });
    part(g, cyl(0.06, 0.35, 8), { pal: 'base', tone: 'mid', name: "Pilar central", pos: [X, 1.05, 0] });
    const lamp = part(g, new THREE.SphereGeometry(0.17, 20, 14), { pal: 'red', tone: 'lit', name: "A lâmpada: o Sol", pos: C.toArray() });
    // the armillary: three great brass rings crossed over the machine
    for (const [rx, rz] of [[Math.PI / 2, 0], [Math.PI / 2, 0.5], [0.4, 0]]) { const r = part(g, new THREE.TorusGeometry(1.35, 0.025, 6, 64), { pal: 'base', tone: 'mid', name: "Anel armilar (latão)", pos: C.toArray() }); r.rotation.set(rx, 0, rz); }
    for (const r of [0.45, 0.75, 1.05]) part(g, new THREE.TorusGeometry(r, 0.012, 5, 48).rotateX(Math.PI / 2), { pal: 'base', tone: 'lo', name: "Órbita de um planeta", pos: [X, 0.93, 0] });
    const pl = [[0.45, 4, 0.06, 0], [0.75, 2, 0.09, 0], [1.05, 1, 0.12, 1]].map(([r, k, s, ring]) => { const m = part(g, new THREE.SphereGeometry(s, 14, 10), { pal: 'red', tone: 'hi', name: ring ? "Saturno, com seu anel" : "Um planeta em seu braço de latão" }); m.userData.home = null; const arm = rod(g, { r: 0.012, pal: 'base', name: "Braço de latão" }); let rg = null; if (ring) { rg = part(g, new THREE.TorusGeometry(0.2, 0.02, 4, 24).rotateX(1.2), { pal: 'red', tone: 'hi', name: "Anel de Saturno" }); rg.userData.home = null; } return { r, k, m, arm, rg }; });
    // the boy in the foreground, his back to us, hiding the lamp
    part(root, box(0.5, 0.9, 0.3, 0.12), { pal: 'dark', tone: 'mid', name: "Um menino em silhueta, escondendo a lâmpada", pos: [X + 0.1, 0.95, 1.75] });
    part(root, new THREE.SphereGeometry(0.19, 16, 12), { pal: 'dark', tone: 'mid', name: "Um menino em silhueta, escondendo a lâmpada", pos: [X + 0.1, 1.6, 1.75] });
    const a = asm('orrery2', root, { title: "O público", sub: "rostos iluminados pela lâmpada, cada um com uma reação diferente" });
    // [angle round the table, distance, height of the head, name]: from the front left, round the back, to the front right
    const WHO = [[2.35, 2.2, 1.9, "Um homem tomando notas"], [2.0, 2.1, 2.25, "Um jovem, do casal"], [1.8, 2.15, 2.15, "Uma jovem, do casal"], [1.2, 2.2, 2.75, "O filósofo, dando uma palestra"], [0.5, 2.0, 1.75, "Uma menina, observando"], [0.75, 1.75, 1.35, "Uma criança apoiada no parapeito"], [0.25, 1.75, 1.3, "Uma criança apoiada no parapeito"]];
    for (const [t, d, hy, nm] of WHO) { const x = X + d * Math.cos(t), z = -d * Math.sin(t) * 0.8 + (t < 1 ? 1.2 : 0);
      part(a, box(0.55, hy - 0.45, 0.32, 0.12), { pal: 'blue', tone: 'mid', name: nm, pos: [x, (hy - 0.45) / 2, z], ex: [0, 0.4, 0] });
      part(a, new THREE.SphereGeometry(0.2, 18, 12), { pal: 'blue', tone: 'mid', name: `${nm}: rosto, iluminado a partir do centro`, pos: [x, hy - 0.2, z], ex: [0, 0.4, 0] }); }
    labels.push(lab("lâmpada: o Sol", () => lamp.getWorldPosition(T1).add(V(0, 0.45, 0))), lab("o filósofo", () => V(X + 2.2 * Math.cos(1.2), 3.2, -2.2 * Math.sin(1.2) * 0.8), 'axis'), lab("rostos à luz da lâmpada", () => V(X - 2.6, 2.6, -1.3), 'axis'), lab("anéis armilares", () => V(X + 1.6, 2.7, 0), 'axis'));
    ups.push(s => { const u = U(s, 'orrery'); for (const p of pl) { const an = TAU * p.k * u; p.m.position.set(X + p.r * Math.cos(an), 1.02, -p.r * Math.sin(an)); setRod(p.arm, V(X, 1.02, 0), p.m.position); if (p.rg) p.rg.position.copy(p.m.position); } });
  }
  // The Swing: a bower of dark foliage opening on a pale sky; the woman in pink rides the swing out of the shadow, her
  // slipper flying toward a statue of Cupid at the left; her lover sprawls in the roses below, an older man works the
  // ropes from the shadows at the right; stone putti on a pedestal between them
  flat('swing', { n: 101, red: { title: "A mulher no balanço", sub: "seu chinelo voando" }, blue: { title: "O rapaz nos arbustos", sub: "olhando para cima" },
    items: ({ ov }) => [
      Y([[0, 0], [0, 1], [1, 1], [1, 0], [0.86, 0], [0.9, 0.4], [0.84, 0.72], [0.66, 0.88], [0.46, 0.86], [0.3, 0.74], [0.22, 0.5], [0.3, 0.3], [0.4, 0]], 'o', "Folhagem escura: um caramanchão de árvores", [0, 0.08], { pal: 'dark', depth: 0.02 }),
      Y([[0.4, 0], [0.32, 0.28], [0.36, 0.42], [0.52, 0.38], [0.7, 0.3], [0.86, 0.3], [0.86, 0]], 'o', "Vegetação rasteira iluminada e rosas", [0.02, 0.1], { pal: 'base' }),
      B([0.07, 0.36, 0.17, 0.48], 'o', "Pedestal do Cupido", [0.04, 0.12], { pal: 'paper' }), Y([...ov(0.12, 0.6, 0.13, 0.16).slice(0, 11), [0.07, 0.48], [0.17, 0.48]], 'o', "Estátua de Cupido, com o dedo nos lábios", [0.05, 0.15], { pal: 'paper' }),
      B([0.55, 0.16, 0.7, 0.24], 'o', "Pedestal com putti de pedra", [0.06, 0.14], { pal: 'paper' }), Y(ov(0.6, 0.28, 0.13), 'o', "Putti de pedra", [0.06, 0.14], { pal: 'paper' }), Y(ov(0.66, 0.28, 0.12), 'o', "Putti de pedra", [0.06, 0.14], { pal: 'paper' }),
      Y([[0.74, 0.06], [0.76, 0.3], [0.82, 0.34], [0.86, 0.26], [0.86, 0.06]], 'o', "Um homem mais velho nas sombras, puxando as cordas", [0.08, 0.2], { pal: 'ink' }),
      Y([[0.04, 0.1], [0.08, 0.2], [0.18, 0.26], [0.3, 0.24], [0.32, 0.18], [0.2, 0.12]], 'b', "Seu amante, reclinado entre as rosas", [0.08, 0.2]),
      Y(ov(0.27, 0.27, 0.14), 'b', "O rosto de seu amante, olhando para cima", [0.1, 0.22]), L([[0.25, 0.27], [0.3, 0.42]], 'b', "Seu braço e chapéu, erguidos em direção a ela", [0.15, 0.25], { r: 0.05 })],
    marks: [['lover', [0.12, 0.32], 'axis'], ["Cupido", [0.12, 0.8], 'axis'], ['husband', [0.8, 0.4], 'axis']] });
  {
    // the woman rides the seat on its two ropes, one swing per loop; her slipper flies to the Cupid and comes back
    const F = FL.swing, pan = F.pan, pv = [0.74, 0.97];
    const rope = [0, 1].map(() => guide(root, pan, [0, 0], [0, 1], { pal: 'base', name: "Cordas do balanço", lift: 0.14 }));
    const dress = shp(F.G.r, pan, [[-0.03, 0.02], [-0.02, 0.12], [0.03, 0.12], [0.06, 0.02], [0.12, -0.06], [0.04, -0.07], [-0.08, -0.03], [-0.12, -0.08]], { pal: 'red', name: "A mulher no balanço, de seda rosa", lift: 0.15 }); dress.userData.home = null;
    const head = part(F.G.r, new THREE.SphereGeometry(0.12, 16, 12), { pal: 'red', tone: 'hi', name: "Seu rosto, sob um chapéu de palha" }); head.userData.home = null;
    const slip = part(F.G.r, new THREE.SphereGeometry(0.07, 12, 8).scale(1.6, 0.8, 0.8), { pal: 'red', tone: 'hi', name: "Seu chinelo, lançado na direção de Cupido" }); slip.userData.home = null;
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
    ground(root, { at: [X, 0, 0], w: 12, d: 9, name: "O topo da montanha" });
    const house = new THREE.Group(); house.position.set(X, 0, 0); root.add(house);
    const hp = (geo, name, pos, pal = 'paper', tone = 'mid') => part(house, geo, { pal, tone, name, pos });
    hp(box(cw, H, cd, 0.02), "Corpo central (tijolo, dois andares feitos para parecer um)", [0, H / 2, 0]);
    for (const sx of [-1, 1]) {
      hp(box(oc - cw / 2, H, wd, 0.02), "Asa", [sx * (oc + cw / 2) / 2, H / 2, 0]);
      hp(cyl(oi / Math.cos(Math.PI / 8), H, 8).rotateY(Math.PI / 8), "Saliência octogonal na extremidade da casa", [sx * oc, H / 2, 0]);
      hp(cyl(oi / Math.cos(Math.PI / 8) + 0.06, 0.1, 8).rotateY(Math.PI / 8), "Cornija", [sx * oc, H + 0.05, 0]);
      hp(box(oc - cw / 2, 0.1, wd + 0.12, 0.01), "Cornija", [sx * (oc + cw / 2) / 2, H + 0.05, 0]);
      hp(box(oc - cw / 2 + 0.4, 0.2, 0.05, 0.01), "Balaustrada", [sx * (oc + cw / 2) / 2, H + 0.2, wd / 2 + 0.02], 'paper', 'lo');
      // a tall sash window below and a low square one above it, on each wing and on the bay's front faces
      for (const x of [sx * (cw / 2 + 0.38), sx * oc]) {
        hp(box(0.3, 0.72, 0.03, 0.01), "Janela de guilhotina alta (térreo)", [x, 0.5, oi + 0.02], 'dark', 'lo');
        hp(box(0.3, 0.2, 0.03, 0.01), "Janela baixa do andar superior oculto", [x, 1.2, oi + 0.02], 'dark', 'lo');
      }
      hp(box(0.22, 0.5, 0.22, 0.02), "Chaminé", [sx * 0.9, H + 0.6, -0.9], 'paper', 'lo');
    }
    hp(box(cw + 0.12, 0.1, cd + 0.12, 0.01), "Cornija", [0, H + 0.05, 0]);
    hp(new THREE.ConeGeometry(cw * 0.75, 0.55, 4, 1).rotateY(Math.PI / 4).scale(1, 1, cd / cw), "Telhado baixo de quatro águas", [0, H + 0.38, 0], 'base', 'lo');
    for (const x of [-0.85, 0.85]) hp(box(0.3, 0.72, 0.03, 0.01), "Janela de guilhotina alta (térreo)", [x, 0.5, cd / 2 + 0.02], 'dark', 'lo');
    hp(box(0.42, 0.95, 0.03, 0.01), "Porta envidraçada para o saguão de entrada", [0, 0.48, cd / 2 + 0.02], 'dark', 'lo');
    // the portico: steps, four Doric columns, the entablature and the pediment
    const pg = asm('monticello2', root, { title: "O pórtico", sub: `${M.MONTICELLO.columns} colunas e um frontão: uma frente de templo` });
    const pc = new THREE.Group(); pg.add(pc); pc.position.set(X, 0, cd / 2);
    part(pc, box(2.5, 0.12, 1.25, 0.01), { pal: 'blue', tone: 'lo', name: "Piso e degraus do pórtico", pos: [0, 0.06, 0.6] });
    for (let i = 0; i < M.MONTICELLO.columns; i++) column(pc, { at: [-0.95 + 1.9 * i / (M.MONTICELLO.columns - 1), 0.12, 1.05], h: H - 0.12, r: 0.1, order: 'doric', pal: 'blue', name: "Coluna dórica do pórtico" });
    part(pc, box(2.45, 0.22, 1.2, 0.01), { pal: 'blue', tone: 'mid', name: "Entablamento (friso dórico)", pos: [0, H + 0.11, 0.6] });
    gable(pc, { at: [0, H + 0.22, 0.6], w: 2.6, d: 1.25, h: 0.5, pal: 'blue', name: "Frontão, com uma janela semicircular" });
    part(pc, cyl(0.16, 0.03, 20, 0.16).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "Janela semicircular no frontão", pos: [0, H + 0.3, 1.24] });
    // the dome: octagonal drum with round windows, a low dome, the skylight on top
    const dg = asm('monticello', root, { title: "A cúpula", sub: "sobre um tambor octogonal, segundo modelos romanos e palladianos" });
    const dc = new THREE.Group(); dg.add(dc); dc.position.set(X, H + 0.1, 0.35);
    part(dc, cyl(0.95, 0.42, 8).rotateY(Math.PI / 8), { pal: 'red', tone: 'mid', name: "Tambor octogonal", pos: [0, 0.21, 0] });
    for (let i = 0; i < 8; i++) { const a = TAU * i / 8; part(dc, cyl(0.11, 0.03, 16).rotateX(Math.PI / 2).rotateY(a), { pal: 'dark', tone: 'lo', name: "Janela redonda (óculo) no tambor", pos: [0.89 * Math.sin(a), 0.21, 0.89 * Math.cos(a)] }); }
    part(dc, new THREE.SphereGeometry(0.92, 8, 6, Math.PI / 8, TAU, 0, Math.PI / 2).scale(1, 0.55, 1), { pal: 'red', tone: 'hi', name: "Cúpula", pos: [0, 0.42, 0] });
    part(dc, cyl(0.2, 0.1, 16), { pal: 'red', tone: 'mid', name: "Claraboia (óculo) no topo", pos: [0, 0.94, 0] });
    labels.push(lab('dome', () => V(X, 3.0, 0.4)), lab('portico', () => V(X - 1.8, 2.2, 2.6), 'axis'), lab("saliência octogonal", () => V(X + 3.4, 1.9, 0.8), 'axis'));
    ups.push(s => { const u = U(s, 'monticello'); grow(house, Math.max(stage(u, 0.02, 0.2), 1e-3)); grow(pc, stage(u, 0.25, 0.45)); grow(dc, stage(u, 0.5, 0.7)); });
  }
  // The Oath of the Horatii: a shallow stage before an arcade of three arches on Tuscan columns, in three bays; at the
  // left the three brothers braced in a wedge, arms out; in the centre their father holding up the three swords, at the
  // vanishing point of the tiled floor; at the right the women, slumped, and the mother with the children behind
  flat('horatii', { n: 103, red: { title: "O juramento", sub: "três irmãos, três espadas" }, blue: { title: "As mulheres", sub: "em luto, à direita" },
    items: ({ circ, ov }) => {
      const VP = [0.5, 0.62], wall = 0.14, soldier = (u0, dv) => [[0, 0], [0.035, 0], [0.09, 0.2], [0.15, 0], [0.19, 0], [0.13, 0.3], [0.14, 0.5], [0.12, 0.57], [0.07, 0.58], [0.05, 0.5], [0.06, 0.3]].map(([u, v]) => [u0 + u, 0.05 + dv + v]);
      return [B([0, wall, 1, 0.92], 'o', "A parede do fundo, na sombra", [0, 0.08], { pal: 'base', depth: 0.02 }),
        ...[0.17, 0.5, 0.83].map(c => Y([...circ(c, 0.58, 0.8, 16, 0, Math.PI), [c - 0.155, wall], [c + 0.155, wall]], 'o', "Um dos três arcos, abrindo-se para a escuridão", [0, 0.12], { pal: 'dark' })),
        ...[0.335, 0.665].map(c => B([c - 0.02, wall, c + 0.02, 0.58], 'o', "Coluna toscana", [0.02, 0.12], { pal: 'paper' })),
        ...[0, 0.15, 0.3, 0.7, 0.85, 1].map(u => L([[u, 0], lerp2([u, 0], VP, wall / VP[1])], 'o', "Ladrilhos do piso, recuando até o ponto de fuga", [0, 0.1], { pal: 'base', r: 0.015, lift: 0.04 })),
        Y([[0.86, 0.05], [0.84, 0.36], [0.88, 0.48], [0.94, 0.48], [0.98, 0.3], [0.98, 0.05]], 'o', "A mãe, protegendo dois netos", [0.06, 0.18], { pal: 'dark' }),
        Y([[0.42, 0.05], [0.58, 0.05], [0.56, 0.36], [0.54, 0.58], [0.47, 0.6], [0.44, 0.44]], 'o', "O pai deles, de capa vermelha, erguendo as espadas", [0.08, 0.2], { pal: 'paper' }), Y(ov(0.5, 0.65, 0.17, 0.2), 'o', "A cabeça do pai deles", [0.08, 0.2], { pal: 'paper' }),
        Y([[0.62, 0.05], [0.64, 0.24], [0.7, 0.36], [0.76, 0.34], [0.78, 0.2], [0.76, 0.05]], 'b', "Camila, noiva de um dos inimigos, desabada", [0.14, 0.28]), Y(ov(0.71, 0.38, 0.14), 'b', "A cabeça de Camila, baixa", [0.14, 0.28]),
        Y([[0.72, 0.05], [0.74, 0.28], [0.8, 0.38], [0.86, 0.32], [0.88, 0.05]], 'b', "Sabina, uma Curiácia de nascimento, caída contra ela", [0.16, 0.3]), Y(ov(0.82, 0.42, 0.14), 'b', "A cabeça de Sabina, baixa", [0.16, 0.3]),
        ...[0.04, 0.09, 0.14].flatMap((u0, i) => [Y(soldier(u0, 0.01 * i), 'r', "Um dos três irmãos Horácios, firme em posição de cunha", [0.08 + 0.04 * i, 0.22 + 0.04 * i]), Y(ov(u0 + 0.11, 0.66 + 0.01 * i, 0.15, 0.18), 'r', "A cabeça de um irmão, com capacete", [0.08 + 0.04 * i, 0.22 + 0.04 * i])]),
        ...[0, 1, 2].map(i => L([[0.17 + 0.05 * i, 0.6 + 0.01 * i], [0.48, 0.64 + 0.015 * i]], 'r', "Um braço estendido, jurando o juramento", [0.35 + 0.06 * i, 0.5 + 0.06 * i], { r: 0.045 })),
        ...[-1, 0, 1].map(i => L([[0.5, 0.6], [0.5 + 0.035 * i, 0.78]], 'r', `${M.HORATII.brothers} espadas: o ponto focal`, [0.55, 0.7], { r: 0.035 })),
        P(VP, 'r', "O ponto de fuga: a mão do pai sobre as espadas", [0.6, 0.72], { r: 0.1 })];
    },
    marks: [['brothers', [0.18, 0.78]], ['swords', [0.5, 0.84]], ['women', [0.76, 0.5], 'axis'], ["três arcos", [0.5, 0.86], 'axis']] });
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
    const cane = rod(fg, { r: 0.022, pal: 'dark', name: "Bengala" }); setRod(cane, h0, V(h0.x - 0.12, 0, h0.z + 0.12));
    // the fasces: thirteen rods bound with straps, his cloak and sword hung over it
    const fz = asm('fasces', g0, { title: "Os fasces", sub: `${M.HOUDON.rods} varas atadas: os estados como um só` });
    const FX = 0.66, FZ = 0.02, FH = 1.25;
    for (let i = 0; i < M.HOUDON.rods; i++) { const a = TAU * i / M.HOUDON.rods; part(fz, cyl(0.026, FH, 8), { pal: 'red', tone: 'hi', name: `Fasces: uma de ${M.HOUDON.rods} varas`, pos: [FX + 0.11 * Math.cos(a), FH / 2, FZ + 0.11 * Math.sin(a)], ex: [0.5, 0, 0] }); }
    for (const y of [0.25, 0.65, 1.05]) part(fz, new THREE.TorusGeometry(0.14, 0.025, 6, 24).rotateX(Math.PI / 2), { pal: 'red', tone: 'mid', name: "Correia que amarra as varas", pos: [FX, y, FZ], ex: [0.5, 0, 0] });
    part(fz, cyl(0.2, 0.45, 16, 0.12), { pal: 'paper', tone: 'mid', name: "Sua capa militar, jogada sobre os fasces", pos: [FX + 0.03, FH - 0.15, FZ], ex: [0.5, 0.3, 0] });
    const sw = rod(fz, { r: 0.022, pal: 'dark', name: "Sua espada, pendurada nos fasces: deixada de lado" }); setRod(sw, V(FX + 0.2, FH - 0.2, FZ + 0.16), V(FX + 0.32, 0.2, FZ + 0.22));
    // the plow behind his right leg: beam, share and two handles
    const pw = asm('washington2', g0, { title: "O arado", sub: "o agricultor que abriu mão do poder, como Cincinato" });
    const pl = (geo, name, pos, rot) => part(pw, geo, { pal: 'blue', tone: 'mid', name, pos, rot, ex: [-0.3, 0, -0.5] });
    pl(box(1.2, 0.08, 0.08, 0.02), "Timão do arado", [-0.3, 0.32, -0.62], [0, 0.3, 0.32]);
    pl(new THREE.ConeGeometry(0.1, 0.32, 4).rotateZ(Math.PI / 2), "Relha do arado", [0.24, 0.1, -0.78]);
    for (const dz of [-0.12, 0.12]) pl(box(0.06, 0.7, 0.06, 0.02), "Cabo do arado", [-0.82, 0.42, -0.42 + dz], [0, 0, 0.75]);
    labels.push(lab('fasces', () => V(X + 1.0, 1.7, 0.3)), lab('plow', () => V(X - 1.1, 0.75, -0.8), 'axis'), lab('cane', () => V(X - 0.75, 0.4, 0.6), 'axis'));
    ups.push(s => { g0.rotation.y = 0.7 * Math.sin(M.turn(s, 'washington')); });
  }
  // Vigée Le Brun: three-quarter length, turned toward the easel at the right, head turned back to us; dark dress, white
  // ruff, red sash, curls under a white scarf; palette and brushes low at the left, the brush hand raised to the canvas,
  // on which the queen's profile is sketched in chalk
  flat('vigee', { n: 105, red: { title: "A pintora trabalhando", sub: "pincel erguido, olhos em nós" }, blue: { title: "A tela no cavalete", sub: "um retrato de Maria Antonieta" },
    items: ({ ov }) => [B([0, 0, 1, 1], 'o', "Um fundo escuro e liso", [0, 0.08], { pal: 'base', depth: 0.02 }),
      Y([[0.06, 0], [0.1, 0.36], [0.18, 0.56], [0.28, 0.64], [0.48, 0.64], [0.58, 0.54], [0.6, 0.3], [0.64, 0]], 'o', "Seu vestido escuro de pintura", [0.02, 0.12], { pal: 'dark' }),
      Y(ov(0.38, 0.62, 0.5, 0.15), 'o', "Uma gola de renda branca", [0.04, 0.14], { pal: 'paper' }), Y(ov(0.37, 0.8, 0.46, 0.4), 'o', "Cachos sob um lenço branco", [0.04, 0.14], { pal: 'paper' }),
      Y(ov(0.38, 0.74, 0.3, 0.38), 'o', "Sua cabeça, voltada para nós", [0.06, 0.16], { pal: 'paper' }),
      Y([[0.06, 0.18], [0.22, 0.26], [0.3, 0.2], [0.24, 0.1], [0.1, 0.08]], 'o', "Paleta, segurada baixa", [0.1, 0.2], { pal: 'paper' }), ...[0, 1, 2].map(i => L([[0.14 + 0.03 * i, 0.12], [0.08 + 0.04 * i, 0.42]], 'o', "Pincéis, segurados junto com a paleta", [0.12, 0.22], { pal: 'ink', r: 0.02 })),
      B([0.68, 0.06, 1.0, 0.84], 'b', "Tela no cavalete: a rainha Maria Antonieta, esboçada", [0.15, 0.3]), Y(ov(0.85, 0.6, 0.22, 0.28), 'b', "A cabeça da rainha, de perfil", [0.25, 0.35], { pal: 'paper' }), L([[0.75, 0.34], [0.82, 0.46], [0.94, 0.44], [0.98, 0.3]], 'b', "Seus ombros, esboçados a giz", [0.25, 0.35], { pal: 'paper', r: 0.025 }),
      Y([[0.22, 0.42], [0.58, 0.38], [0.58, 0.44], [0.22, 0.48]], 'r', "Uma faixa vermelha", [0.3, 0.42]),
      L([[0.5, 0.58], [0.6, 0.46], [0.68, 0.52]], 'r', "Seu braço, erguido para a tela", [0.35, 0.5], { pal: 'paper', r: 0.06 }), L([[0.66, 0.51], [0.74, 0.56]], 'r', "Seu pincel, erguido até a tela", [0.4, 0.55]), P([0.38, 0.76], 'r', "O olhar dela, voltado para o espectador", [0.5, 0.6], { r: 0.08 })],
    marks: [["o retrato da rainha", [0.84, 0.9], 'axis'], ['brush', [0.74, 0.62], 'axis'], ["seu olhar", [0.38, 0.96]], ['palette', [0.12, 0.04], 'axis']] });

  // La Grande Odalisque: she lies along the canvas with her back to us, head at the left turned over her shoulder, legs
  // to the right; a blue curtain hangs at the right, the fan lies in her hand, the hookah stands at the lower right
  flat('odalisque', { n: 107, red: { title: "As costas longas", sub: `“duas ou três vértebras a mais” (Salão de ${M.ODALISQUE.salon})` }, blue: { title: "Costas de comprimento normal", sub: "e os adereços orientalistas" },
    items: ({ ov }) => [B([0, 0, 1, 1], 'o', "Uma parede escura ao fundo", [0, 0.08], { pal: 'dark', depth: 0.02 }),
      Y([[0.74, 1], [1, 1], [1, 0.3], [0.9, 0.36], [0.86, 0.6], [0.8, 0.8]], 'o', "Cortina pesada à direita", [0, 0.1], { pal: 'base' }),
      B([0, 0, 1, 0.3], 'o', "O divã, seda e pele", [0, 0.1], { pal: 'paper' }), Y([[0.02, 0.28], [0.06, 0.52], [0.24, 0.56], [0.28, 0.3]], 'o', "Almofadas sob seu braço", [0.02, 0.12], { pal: 'base' }),
      Y([[0.2, 0.56], [0.27, 0.64], [0.34, 0.65], [0.46, 0.57], [0.58, 0.49], [0.66, 0.5], [0.73, 0.46], [0.84, 0.38], [0.96, 0.32], [0.93, 0.27], [0.8, 0.3], [0.68, 0.33], [0.56, 0.34], [0.44, 0.38], [0.32, 0.44], [0.22, 0.5]], 'o', "Seu corpo, reclinado, de costas para nós", [0.04, 0.16], { pal: 'paper' }),
      Y(ov(0.22, 0.68, 0.26, 0.3), 'o', "Sua cabeça, virada para trás sobre o ombro", [0.06, 0.16], { pal: 'paper' }), Y(ov(0.2, 0.75, 0.3, 0.14, 0.2), 'o', "Turbante", [0.06, 0.16], { pal: 'base' }),
      L([[0.3, 0.58], [0.42, 0.42], [0.56, 0.3]], 'o', "Seu braço, caído até o leque", [0.08, 0.18], { pal: 'paper', r: 0.06 }),
      L([[0.28, 0.62], [0.42, 0.56], [0.56, 0.48], [0.66, 0.42]], 'b', "Costas de comprimento normal (para comparação)", [0.1, 0.3], { lift: 0.2 }),
      Y([[0.56, 0.3], [0.66, 0.36], [0.7, 0.26], [0.62, 0.2]], 'b', "Leque de penas de pavão", [0.5, 0.6]), L([[0.9, 0.04], [0.9, 0.26], [0.86, 0.3]], 'b', "Narguilé (cachimbo de água)", [0.55, 0.65], { r: 0.04 }),
      L([[0.28, 0.62], [0.42, 0.56], [0.56, 0.48], [0.7, 0.45], [0.66 + M.ODALISQUE.extra, 0.38]], 'r', "Suas costas, alongadas: a coluna que Ingres desenhou", [0.35, 0.6], { r: 0.04 })],
    marks: [["as costas longas", [0.6, 0.6]], ["comprimento normal", [0.44, 0.36], 'axis'], ['fan', [0.63, 0.14], 'axis'], ['hookah', [0.9, 0.34], 'axis']] });

  // Liberty Leading the People: a pyramid of bodies from the dead in the foreground to the flag at its apex; Liberty
  // strides out of the smoke with the tricolor and a bayoneted musket, the man in the top hat at her right, the boy with
  // pistols at her left, a wounded worker kneeling at her feet; the towers of Notre-Dame far off at the right
  flat('liberty', { n: 108, red: { title: "A Liberdade e a pirâmide", sub: "o ápice de um triângulo de corpos" }, blue: { title: "Paris", sub: "o tricolor e as torres de Notre-Dame" },
    items: ({ ov }) => [Y([[0, 0.2], [0.2, 0.7], [0.4, 0.86], [0.7, 0.8], [0.9, 0.62], [1, 0.3], [1, 0.2]], 'o', "A fumaça da batalha", [0, 0.1], { pal: 'base' }),
      Y([[0.02, 0.18], [0.14, 0.22], [0.5, 0.2], [0.98, 0.16], [0.98, 0.24], [0.6, 0.28], [0.12, 0.3]], 'o', "A barricada: paralelepípedos e madeira", [0, 0.12], { pal: 'dark' }),
      Y([[0.02, 0.02], [0.08, 0.14], [0.28, 0.18], [0.36, 0.1], [0.3, 0.03]], 'o', "Os mortos em primeiro plano: um corpo meio despido", [0, 0.12], { pal: 'paper' }), Y([[0.66, 0.02], [0.7, 0.12], [0.96, 0.14], [0.98, 0.04]], 'o', "Os mortos em primeiro plano: um soldado uniformizado", [0, 0.12], { pal: 'paper' }),
      Y([[0.22, 0.18], [0.26, 0.5], [0.3, 0.6], [0.36, 0.58], [0.38, 0.42], [0.36, 0.18]], 'o', "Um homem de cartola com um mosquete: a burguesia", [0.05, 0.16], { pal: 'paper' }), B([0.28, 0.62, 0.35, 0.7], 'o', "Sua cartola", [0.05, 0.16], { pal: 'ink' }),
      Y([[0.12, 0.2], [0.16, 0.42], [0.22, 0.48], [0.24, 0.24]], 'o', "Um operário com um sabre", [0.05, 0.16], { pal: 'base' }),
      Y([[0.36, 0.14], [0.38, 0.28], [0.44, 0.34], [0.48, 0.24], [0.46, 0.14]], 'o', "Um operário ferido, ajoelhado, olhando para ela", [0.06, 0.18], { pal: 'paper' }),
      Y([[0.62, 0.2], [0.64, 0.46], [0.7, 0.54], [0.74, 0.44], [0.74, 0.2]], 'o', "Um menino com duas pistolas: os jovens", [0.06, 0.18], { pal: 'paper' }),
      B([0.8, 0.46, 0.83, 0.62], 'b', "Torres de Notre-Dame", [0.25, 0.38]), B([0.85, 0.46, 0.88, 0.62], 'b', "Torres de Notre-Dame", [0.25, 0.38]),
      Y([[0.5, 0.86], [0.52, 0.98], [0.66, 0.97], [0.64, 0.86]], 'b', "A bandeira tricolor", [0.2, 0.34]), L([[0.5, 0.62], [0.51, 0.98]], 'b', "Mastro da bandeira", [0.2, 0.34], { pal: 'ink', r: 0.025 }),
      Y([[0.4, 0.2], [0.44, 0.44], [0.46, 0.62], [0.52, 0.66], [0.56, 0.6], [0.56, 0.42], [0.6, 0.22]], 'r', "A Liberdade: de seios nus, em um vestido amarelo, avançando", [0.15, 0.3]),
      Y(ov(0.51, 0.7, 0.16, 0.2), 'r', "A cabeça da Liberdade, com um gorro frígio, voltada para o povo", [0.15, 0.3]), L([[0.45, 0.48], [0.36, 0.6]], 'r', "Seu mosquete com baioneta", [0.2, 0.32], { r: 0.035 }),
      L([[0.05, 0.05], [0.51, 0.97], [0.95, 0.05], [0.05, 0.05]], 'r', "A pirâmide da composição", [0.35, 0.65])],
    marks: [["Liberdade", [0.42, 0.78]], ["a pirâmide", [0.82, 0.26], 'axis'], ['Notre-Dame', [0.84, 0.68], 'axis'], ["os mortos", [0.18, 0.2], 'axis']] });
  // the Palace of Westminster from across the Thames (about 25 m to a unit): Barry's long, regular river front with its
  // end pavilions and the ranges behind it, the Victoria Tower (about 98 m) at the south end, the octagonal Central
  // Tower over the Central Lobby, the Clock Tower (about 96 m) at the north; and Pugin's Gothic skin rising over it all
  {
    const X = ST.westminster, FL = 10.6, FH = 1.0, FZ = 0.9;
    ground(root, { at: [X, 0, 0], w: 15, d: 9, name: "O aterro" });
    part(root, box(15, 0.04, 2.2, 0.01), { pal: 'base', tone: 'faint', name: "O Tâmisa", pos: [X, 0.02, 3.2] });
    const bp = (geo, name, pos, pal = 'paper', tone = 'mid') => part(root, geo, { pal, tone, name, pos });
    bp(box(FL, FH, 1.0, 0.02), "A fachada do rio: uma fileira longa, regular e simétrica", [X, FH / 2, FZ]);
    bp(box(9.0, 0.9, 3.4, 0.02), "Alas e pátios atrás da fachada do rio", [X, 0.45, -1.3]);
    gable(root, { at: [X, FH, FZ], w: 1.0, d: FL - 0.4, h: 0.4, pal: 'dark', name: "Telhado íngreme de ardósia" }).rotation.y = Math.PI / 2;
    for (const x of [-5.0, -2.3, 2.3, 5.0]) { bp(box(0.9, 1.4, 1.3, 0.02), "Pavilhão da fachada do rio", [X + x, 0.7, FZ + 0.15]); bp(new THREE.ConeGeometry(0.62, 0.45, 4).rotateY(Math.PI / 4), "Telhado do pavilhão", [X + x, 1.62, FZ + 0.15], 'dark', 'lo'); }
    // the Victoria Tower: a square tower with corner turrets
    const VX = X - 5.0, VZ = -1.6;
    bp(box(0.92, 3.6, 0.92, 0.02), "Torre Victoria (cerca de 98 m)", [VX, 1.8, VZ]);
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { bp(cyl(0.1, 3.85, 8), "Torreão de canto da Torre Victoria", [VX + 0.46 * dx, 1.925, VZ + 0.46 * dz]); bp(new THREE.ConeGeometry(0.11, 0.35, 8), "Remate do torreão", [VX + 0.46 * dx, 4.02, VZ + 0.46 * dz], 'dark', 'lo'); }
    bp(box(0.5, 0.95, 0.04, 0.01), "Arco de entrada real", [VX, 0.48, VZ + 0.47], 'dark', 'lo');
    // the Central Tower: an octagon and its spire over the Central Lobby, the palace's middle
    bp(cyl(0.42, 2.7, 8).rotateY(Math.PI / 8), "Torre Central, sobre o Saguão Central", [X, 1.35, -1.2]);
    bp(new THREE.ConeGeometry(0.42, 0.95, 8).rotateY(Math.PI / 8), "Flecha da Torre Central", [X, 3.18, -1.2], 'dark', 'lo');
    // the Clock Tower: shaft, clock stage with four faces, belfry, spire
    const CX = X + 5.7, CZ = 0.5;
    bp(box(0.5, 2.3, 0.5, 0.02), "Torre do Relógio (Torre Elizabeth, “Big Ben”)", [CX, 1.15, CZ]);
    bp(box(0.62, 0.5, 0.62, 0.02), "Andar do relógio", [CX, 2.55, CZ]);
    for (const a of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) bp(cyl(0.21, 0.03, 24).rotateX(Math.PI / 2).rotateY(a), "Mostrador do relógio (um em cada lado)", [CX + 0.32 * Math.sin(a), 2.55, CZ + 0.32 * Math.cos(a)], 'dark', 'lo');
    bp(box(0.5, 0.3, 0.5, 0.02), "Campanário (o Big Ben, o sino)", [CX, 2.95, CZ]);
    bp(new THREE.ConeGeometry(0.4, 0.95, 4).rotateY(Math.PI / 4), "Flecha da Torre do Relógio", [CX, 3.58, CZ], 'dark', 'lo');
    const bg = asm('westminster2', root, { title: "A planta de Barry", sub: "regular e simétrica em relação ao Salão Central" });
    part(bg, box(10.8, 0.04, 4.6, 0.01), { pal: 'blue', tone: 'lo', name: "A planta: uma base simétrica", pos: [X, 0.02, -0.6] });
    const ax = rod(bg, { r: 0.04, pal: 'blue', name: "Eixo de simetria" }); setRod(ax, V(X, 0.06, -3.5), V(X, 0.06, 2.6));
    // Pugin's skin: buttress strips and tracery on every bay of the front, a pinnacle on every buttress
    const rg = asm('westminster', root, { title: "A pele gótica de Pugin", sub: "contrafortes, pináculos e rendilhados por todo o conjunto" });
    const strips = [], NS = 35;
    for (let i = 0; i < NS; i++) { const x = X - FL / 2 + 0.15 + (FL - 0.3) * i / (NS - 1), pav = [-5.0, -2.3, 2.3, 5.0].some(p => Math.abs(p - (x - X)) < 0.45), h = pav ? 1.4 : FH, z = pav ? FZ + 0.82 : FZ + 0.52;
      const m = part(rg, box(0.06, h, 0.06, 0.01), { pal: 'red', tone: 'mid', name: "Faixa de contraforte gótico e rendilhado", pos: [x, h / 2, z] }); m.userData.home = null; m.userData.h = h; strips.push(m);
      const p = part(rg, new THREE.ConeGeometry(0.06, 0.3, 4), { pal: 'red', tone: 'hi', name: "Pináculo", pos: [x, h + 0.15, z] }); p.userData.home = null; p.userData.h = 0; strips.push(p); }
    for (let i = 0; i < NS - 1; i++) { const x = X - FL / 2 + 0.15 + (FL - 0.3) * (i + 0.5) / (NS - 1); const m = part(rg, box(0.16, 0.05, 0.05, 0.01), { pal: 'red', tone: 'lo', name: "Painel de tracerias entre contrafortes", pos: [x, 0.55, FZ + 0.52] }); m.userData.home = null; m.userData.h = 0; strips.push(m); }
    labels.push(lab("Torre Victoria", () => V(VX, 4.6, VZ), 'axis'), lab("Torre do Relógio", () => V(CX, 4.4, CZ), 'axis'), lab("Torre Central", () => V(X, 4.0, -1.2), 'axis'), lab("Detalhe gótico (Pugin)", () => V(X - 1.2, 1.9, 1.6)), lab("eixo de simetria", () => V(X, 0.2, 2.9), 'axis'));
    ups.push(s => { const u = U(s, 'westminster'); strips.forEach((m, i) => { const j = Math.floor(i / 2) % NS, t = stage(u, 0.1 + 0.5 * j / NS, 0.2 + 0.5 * j / NS); m.scale.set(1, Math.max(t, 1e-3), 1); m.visible = t > 0.01; }); });
  }
  // The Stone Breakers: a dark hillside fills the picture, with a scrap of sky at the upper right; at the left the boy,
  // bent under a basket of stones; at the right the old man kneeling on one knee in a straw hat, hammer raised
  flat('stonebreakers', { n: 113, red: { title: "O velho", sub: "quebrando pedras com um martelo" }, blue: { title: "O rapaz", sub: "carregando um cesto de pedras" },
    items: ({ ov }) => [Y([[0, 0.3], [0, 1], [0.8, 1], [0.9, 0.9], [1, 0.86], [1, 0.3]], 'o', "A encosta que fecha a vista", [0, 0.1], { pal: 'dark' }),
      B([0, 0, 1, 0.14], 'o', "Estrada e pedras quebradas", [0, 0.1]), ...[[0.46, 0.08], [0.5, 0.12], [0.88, 0.1], [0.94, 0.06], [0.42, 0.04]].map(p => P(p, 'o', "Uma pedra quebrada", [0.04, 0.12], { r: 0.1, pal: 'paper' })),
      Y([[0.12, 0.06], [0.16, 0.3], [0.2, 0.5], [0.26, 0.62], [0.34, 0.62], [0.38, 0.5], [0.36, 0.3], [0.4, 0.06], [0.34, 0.06], [0.28, 0.26], [0.2, 0.06]], 'b', "O menino, de costas, com a camisa rasgada", [0.12, 0.26]),
      Y(ov(0.3, 0.68, 0.18, 0.2), 'b', "A cabeça do menino, virada para o outro lado", [0.12, 0.26]), Y(ov(0.39, 0.38, 0.3, 0.2), 'b', "Um cesto de pedras, apoiado no joelho", [0.14, 0.28], { pal: 'paper' }),
      Y([[0.56, 0.06], [0.6, 0.28], [0.62, 0.46], [0.7, 0.54], [0.78, 0.48], [0.8, 0.3], [0.88, 0.24], [0.88, 0.06]], 'r', "O velho, ajoelhado em seu trabalho, com o rosto escondido", [0.08, 0.22]),
      Y(ov(0.71, 0.6, 0.34, 0.1), 'r', "Seu chapéu de palha, escondendo o rosto", [0.08, 0.22])],
    marks: [["velho", [0.72, 0.76]], ['boy', [0.26, 0.78], 'axis'], ["o morro tapa o céu", [0.4, 0.94], 'axis']] });
  {
    const F = FL.stonebreakers, hm = guide(F.G.r, F.pan, [0, 0], [0, 1], { pal: 'red', r: 0.04, name: "Seu martelo, erguido e caindo", lift: 0.3 });
    ups.push(s => { const a = 1.1 * (0.5 + 0.5 * Math.sin(TAU * 4 * U(s, 'stonebreakers'))); hm.set([0.66, 0.4], [0.66 - 0.14 * Math.cos(a), 0.4 + 0.3 * Math.sin(a)]); });
  }

  // The Saint-Lazare Station: inside the shed, its iron-and-glass roof rising to a peak at the centre; through the open
  // end, the apartment buildings of the Batignolles in light; a locomotive arriving at the centre-left, tracks running in
  flat('lazare', { n: 116, red: { title: "O galpão dos trens", sub: "ferro e vidro: a Paris moderna" },
    items: [Y([[0, 0.6], [0.5, 0.94], [0.5, 1], [0, 1]], 'o', "O teto de vidro, visto de baixo", [0, 0.1], { pal: 'dark' }), Y([[1, 0.6], [0.5, 0.94], [0.5, 1], [1, 1]], 'o', "O teto de vidro, visto de baixo", [0, 0.1], { pal: 'dark' }),
      ...[[0.3, 0.4, 0.4, 0.62], [0.4, 0.4, 0.52, 0.7], [0.52, 0.4, 0.62, 0.66], [0.62, 0.4, 0.72, 0.6]].map(d => B(d, 'o', "Prédios de apartamentos além do galpão, sob o sol", [0.02, 0.12], { pal: 'paper' })),
      B([0, 0, 0.26, 0.2], 'o', "Plataforma", [0, 0.1]), ...[0.3, 0.42, 0.6, 0.75, 0.9].map(u => L([[u, 0], [0.5 + (u - 0.5) * 0.25, 0.38]], 'o', "Trilhos, entrando na estação", [0.02, 0.12], { pal: 'base', r: 0.015, lift: 0.04 })),
      Y([[0.34, 0.08], [0.34, 0.34], [0.38, 0.38], [0.38, 0.46], [0.42, 0.46], [0.42, 0.38], [0.54, 0.36], [0.54, 0.08]], 'o', "Uma locomotiva chegando, de frente", [0.05, 0.15], { pal: 'ink' }),
      B([0.72, 0.18, 0.98, 0.36], 'o', "Um trem parado à direita", [0.05, 0.15], { pal: 'dark' }), ...[0.08, 0.14, 0.62].map(u => B([u, 0.12, u + 0.025, 0.24], 'o', "Viajantes na plataforma", [0.06, 0.16], { pal: 'ink' })),
      L([[0, 0.6], [0.5, 0.94], [1, 0.6]], 'r', "Cobertura do galpão dos trens: treliças de ferro e vidro", [0.1, 0.3], { r: 0.04 }), ...[0.12, 0.25, 0.75, 0.88].map(u => L([[u, 0.6 + 0.68 * Math.min(u, 1 - u)], [u, 0.6]], 'r', "Escora da treliça de ferro", [0.18, 0.32])),
      L([[0, 0.6], [1, 0.6]], 'r', "Tirante de ferro", [0.15, 0.3]), L([[0.05, 0.0], [0.05, 0.6]], 'r', "Coluna de ferro", [0.2, 0.3]), L([[0.95, 0.0], [0.95, 0.6]], 'r', "Coluna de ferro", [0.2, 0.3])],
    marks: [["ferro e vidro", [0.5, 1.02]], ['steam', [0.3, 0.74], 'axis'], ['locomotive', [0.44, 0.03], 'axis'], ["a cidade", [0.66, 0.68], 'axis']] });
  {
    const F = FL.lazare, g = asm('lazare2', root, { title: "Vapor", sub: "fumaça e luz, mudando enquanto você olha" });
    const puffs = Array.from({ length: 6 }, (_, i) => { const m = blk(g, F.pan, [0, 0, 0.12, 0.08], { pal: 'blue', name: "Vapor, azul-acinzentado e iluminado", lift: 0.2 }); m.userData.home = null; return { m, i }; });
    ups.push(s => { const u = U(s, 'lazare'); for (const { m, i } of puffs) { const f = M.frac(u * 2 + i / 6); m.position.copy(F.pan.P(0.4 + 0.3 * (f - 0.2) * (i % 2 ? 1 : -1), 0.46 + 0.36 * f, 0.24)); grow(m, Math.sin(Math.PI * f)); } });
  }

  // Velasco's Valley of Mexico: a high, wide panorama. The rocky hill of Santa Isabel in the foreground left, figures on
  // its path; the valley floor below; Mexico City small in the middle distance, Lake Texcoco beyond it; the volcanoes
  // Popocatépetl and Iztaccíhuatl on the far horizon; a great sky
  flat('velasco', { n: 118, red: { title: "Cidade do México", sub: "a capital em seu vale" }, blue: { title: "Lago Texcoco", sub: "os restos do lago sobre o qual a cidade foi construída" },
    items: [B([0, 0.26, 1, 0.48], 'o', "O fundo do vale, visto de cima", [0, 0.1], { pal: 'base' }),
      Y([[0.5, 0.48], [0.6, 0.56], [0.64, 0.6], [0.68, 0.56], [0.78, 0.48]], 'o', "Popocatépetl", [0.08, 0.22], { pal: 'dark' }), Y([[0.76, 0.48], [0.82, 0.54], [0.88, 0.56], [0.96, 0.53], [1, 0.48]], 'o', "Iztaccíhuatl, a “mulher adormecida”", [0.1, 0.24], { pal: 'dark' }),
      Y([[0.6, 0.56], [0.64, 0.6], [0.68, 0.56], [0.64, 0.57]], 'o', "Neve no Popocatépetl", [0.12, 0.24], { pal: 'paper' }),
      Y([[0, 0], [0, 0.4], [0.12, 0.38], [0.3, 0.3], [0.5, 0.18], [0.62, 0.06], [0.64, 0]], 'o', "A encosta de Santa Isabel, rochosa, bem de perto", [0, 0.12], { pal: 'paper' }),
      L([[0.06, 0.02], [0.14, 0.16], [0.3, 0.24], [0.42, 0.18]], 'o', "Um caminho na encosta", [0.04, 0.16], { pal: 'base', r: 0.02 }), ...[[0.2, 0.2], [0.23, 0.21]].map(p => P(p, 'o', "Pequenas figuras no caminho", [0.06, 0.18], { r: 0.05, pal: 'ink' })),
      Y([[0.5, 0.38], [0.6, 0.42], [0.8, 0.43], [0.9, 0.4], [0.82, 0.36], [0.6, 0.35]], 'b', "Lago Texcoco", [0.2, 0.34]),
      Y([[0.34, 0.36], [0.38, 0.4], [0.46, 0.41], [0.5, 0.38], [0.44, 0.35]], 'r', "Cidade do México", [0.35, 0.45]), L([[0.14, 0.24], [0.42, 0.38]], 'r', "A vista ampla, do morro até a cidade", [0.45, 0.65])],
    marks: [["Cidade do México", [0.42, 0.46]], ["Lago Texcoco", [0.72, 0.38], 'axis'], ["os vulcões", [0.75, 0.64], 'axis'], ["a encosta", [0.18, 0.34], 'axis']] });

  // The Starry Night: the cypress, a dark flame, rising at the left over the whole height; the village low at the centre
  // and right below rolling hills, its church steeple pricking the skyline; the sky above it all: the great double swirl,
  // eleven stars in their halos, the crescent moon at the upper right
  const STARS = [[0.08, 0.86], [0.2, 0.92], [0.3, 0.8], [0.38, 0.9], [0.52, 0.86], [0.62, 0.78], [0.66, 0.92], [0.74, 0.82], [0.78, 0.66], [0.56, 0.62], [0.28, 0.62]].slice(0, M.STARRY.stars);
  const starry = flat('starry', { n: 120, red: { title: "O céu", sub: `um redemoinho, ${M.STARRY.stars} estrelas e uma lua crescente` }, blue: { title: "O cipreste", sub: "uma chama escura unindo terra e céu" },
    items: ({ spiral, circ }) => [Y([[0, 0], [0, 0.42], [0.2, 0.38], [0.4, 0.42], [0.6, 0.46], [0.8, 0.52], [1, 0.48], [1, 0]], 'o', "Colinas ondulantes atrás da aldeia", [0, 0.1], { pal: 'dark' }),
      B([0.26, 0, 1, 0.24], 'o', "A aldeia, no vale", [0, 0.1], { pal: 'base' }),
      ...[[0.32, 0.12], [0.4, 0.16], [0.5, 0.1], [0.58, 0.18], [0.7, 0.12], [0.78, 0.18], [0.86, 0.1], [0.94, 0.16]].map(([u, v]) => B([u, v, u + 0.05, v + 0.04], 'o', "Uma casa, com a janela acesa", [0.04, 0.14], { pal: 'paper' })),
      L([[0.6, 0.18], [0.6, 0.42]], 'b', "A torre da igreja", [0.05, 0.15], { r: 0.035 }),
      Y([[0.06, 0], [0.1, 0.3], [0.12, 0.6], [0.16, 0.85], [0.18, 0.98], [0.21, 0.82], [0.24, 0.55], [0.27, 0.28], [0.3, 0]], 'b', "Cipreste, uma chama escura", [0.15, 0.35]),
      L(spiral(0.45, 0.72, 0.1, 0.55, 1.5), 'r', "O grande redemoinho no céu", [0.1, 0.45]), L(spiral(0.62, 0.66, 0.06, 0.35, 1.2), 'r', "O redemoinho menor em que ele se enrola", [0.15, 0.45]),
      L([[0.0, 0.58], [0.3, 0.62], [0.6, 0.6], [1, 0.56]], 'r', "Faixas onduladas do céu", [0.3, 0.55]),
      ...STARS.map(p => P(p, 'r', 'A star in its halo', [0.4, 0.55], { r: 0.08 })), ...STARS.map(p => L(circ(p[0], p[1], 0.2, 14), 'r', "O halo de uma estrela", [0.42, 0.56], { r: 0.015 })),
      Y([...circ(0.89, 0.86, 0.32, 16, -1.2, 1.9), ...circ(0.91, 0.87, 0.24, 16, 1.7, -1.0).slice(1)], 'r', "Lua crescente", [0.45, 0.6])],
    marks: [['swirl', [0.45, 0.98]], ['cypress', [0.2, 1.02], 'axis'], ['steeple', [0.64, 0.46], 'axis'], ['moon', [0.9, 0.98], 'axis']],
    up: (u, els) => { for (const e of els) if (e.it.name === 'A star in its halo' && stage(u, 0.4, 0.55) > 0.99) e.m.scale.setScalar(1 + 0.25 * Math.sin(TAU * 4 * u + e.m.position.x)); } });

  // The Coiffure: a half-dressed woman seated, her back three-quarters to us, arms raised to pin up her hair before a
  // mirror; the drypoint line gives her body, the aquatint the flat tones of skirt, striped wall, chair and carpet
  flat('coiffure', { n: 121, red: { title: "Ponta-seca: a linha", sub: "riscada diretamente na chapa de cobre" }, blue: { title: "Água-tinta: os tons chapados", sub: "áreas de cor à maneira japonesa" },
    items: ({ ov }) => [B([0, 0.2, 1, 1], 'b', "Água-tinta: o papel de parede claro listrado", [0.4, 0.52], { pal: 'base', depth: 0.02, lv: 0 }),
      B([0.0, 0.0, 1, 0.22], 'b', "Água-tinta: o tapete estampado", [0.4, 0.55]), B([0.66, 0.42, 0.94, 0.9], 'b', "Água-tinta: o espelho", [0.45, 0.6]), Y(ov(0.78, 0.7, 0.2, 0.26), 'b', "Seu rosto, visto no espelho", [0.55, 0.65], { pal: 'paper' }),
      Y([[0.24, 0.1], [0.26, 0.3], [0.3, 0.44], [0.6, 0.44], [0.64, 0.28], [0.68, 0.1]], 'b', "Água-tinta: a saia, um campo chapado de cor", [0.5, 0.65]),
      Y([[0.02, 0.1], [0.04, 0.6], [0.18, 0.62], [0.2, 0.1]], 'b', "Água-tinta: a poltrona estampada", [0.55, 0.7]),
      L([[0.32, 0.44], [0.3, 0.6], [0.34, 0.72], [0.42, 0.78], [0.52, 0.78], [0.58, 0.68], [0.6, 0.44]], 'r', "Linha de ponta-seca: as costas e os ombros da mulher", [0.05, 0.3]),
      L([[0.36, 0.74], [0.34, 0.86], [0.42, 0.94], [0.5, 0.92]], 'r', "Linha de ponta-seca: seu braço erguido até o cabelo", [0.15, 0.35]), L([[0.56, 0.74], [0.6, 0.86], [0.54, 0.94]], 'r', "Linha de ponta-seca: seu outro braço, erguido", [0.15, 0.35]),
      L(ov(0.47, 0.86, 0.2, 0.24).concat([ov(0.47, 0.86, 0.2, 0.24)[0]]), 'r', "Linha de ponta-seca: sua cabeça e cabelo", [0.2, 0.38])],
    marks: [["linha de ponta-seca", [0.22, 0.7]], ["tom de água-tinta", [0.84, 0.96], 'axis'], ['mirror', [0.8, 0.38], 'axis']] });

  // The Scream: the figure in the foreground, hands to its skull-like head, its body a wavering S; behind it the bridge
  // railing runs straight back to the left, where two figures walk on; the fjord and the blood-red sky swirl at the right
  {
    const sc = flat('scream', { n: 122, red: { title: "A figura que grita", sub: "mãos na cabeça, um rosto de caveira" }, blue: { title: "O céu e o fiorde", sub: "faixas que ecoam o grito" },
      items: ({ ov }) => [Y([[0, 0], [1, 0], [1, 0.2], [0, 0.62]], 'o', "O piso da ponte", [0, 0.15], { pal: 'base' }),
        Y([[0.44, 0.5], [0.6, 0.62], [0.8, 0.6], [1, 0.66], [1, 0.3], [0.7, 0.4]], 'o', "O fiorde, com dois barquinhos", [0, 0.15], { pal: 'paper' }),
        ...[0, 0.05, 0.1].map(d => L([[1, 0.1 + d], [0, 0.6 + d * 0.3]], 'o', "O parapeito da ponte, mergulhando para o fundo", [0, 0.15], { pal: 'dark', r: 0.03, lift: 0.1 })),
        P([0.08, 0.66], 'o', "Duas figuras que seguem caminhando", [0.05, 0.2], { r: 0.08, pal: 'ink' }), P([0.13, 0.64], 'o', "Duas figuras que seguem caminhando", [0.05, 0.2], { r: 0.08, pal: 'ink' }),
        Y([[0.36, 0], [0.4, 0.12], [0.44, 0.24], [0.4, 0.34], [0.44, 0.42], [0.52, 0.42], [0.54, 0.32], [0.5, 0.22], [0.54, 0.1], [0.56, 0]], 'r', "O corpo da figura, um S trêmulo", [0.15, 0.35]),
        Y(ov(0.47, 0.46, 0.25, 0.33), 'r', "Cabeça: uma caveira, boca aberta", [0.3, 0.45], { pal: 'paper' }), ...[0.4, 0.54].map(u => L([[u, 0.36], [u, 0.46]], 'r', "Mãos pressionadas contra a cabeça", [0.32, 0.46], { r: 0.05 }))],
      marks: [["o grito", [0.47, 0.6]], ["parapeito da ponte", [0.2, 0.46], 'axis'], ['sky', [0.7, 0.96], 'axis'], ['fjord', [0.84, 0.56], 'axis']] });
    const waves = Array.from({ length: 5 }, (_, j) => Array.from({ length: 10 }, (_, i) => guide(sc.G.b, sc.pan, [0, 0], [0, 1], { pal: 'blue', name: j < 3 ? "Faixas de céu em redemoinho" : "A margem curva do fiorde", lift: 0.14 })));
    ups.push(s => { const u = U(s, 'scream'), t = stage(u, 0.3, 0.5); waves.forEach((ws, j) => ws.forEach((g, i) => { const p = k => [0.3 + 0.7 * k / 10, (j < 3 ? 0.74 + 0.08 * j : 0.46 + 0.06 * (j - 3)) + 0.03 * Math.sin(TAU * (k / 4 + u * 2) + j)]; g.set(p(i), p(i + 1)); g.visible = t * 10 > i; })); });
  }

  // Gauguin's frieze, read right to left: a sleeping baby and three women at the right; at the centre a figure reaching
  // up to pick fruit; seated figures, a child eating fruit, goats and cats; the blue idol at the left with its arms raised;
  // an old woman crouched at the far left; the sea and mountains behind; yellow corners like a damaged fresco
  flat('gauguin', { n: 123, red: { title: "Leia da direita para a esquerda", sub: "do nascimento à morte" }, blue: { title: "O ídolo", sub: "um deus azul, o “Além”" },
    items: ({ ov }) => [Y([[0, 0.55], [0.3, 0.62], [0.6, 0.6], [1, 0.66], [1, 0.84], [0, 0.84]], 'o', "Mar e montanhas distantes", [0, 0.1], { pal: 'base' }),
      ...[[0.62, 0.62, 0.66, 1], [0.7, 0.66, 0.73, 1], [0.32, 0.58, 0.35, 0.94]].map(d => B(d, 'o', "Um tronco de árvore", [0, 0.1], { pal: 'dark' })),
      B([0, 0.84, 0.2, 1], 'o', "Canto amarelo com o título, como um afresco danificado", [0.06, 0.16], { pal: 'paper' }), B([0.82, 0.84, 1, 1], 'o', "Canto amarelo com a assinatura", [0.06, 0.16], { pal: 'paper' }),
      Y(ov(0.92, 0.12, 0.3, 0.12), 'o', "Um bebê dormindo: de onde viemos?", [0, 0.12], { pal: 'paper' }),
      ...[[0.8, 0.04, 0.88, 0.36], [0.86, 0.04, 0.96, 0.4]].map(d => B(d, 'o', "Duas mulheres, agachadas junto ao bebê", [0.02, 0.14], { pal: 'paper' })),
      ...[[0.66, 0.08, 0.74, 0.5], [0.58, 0.06, 0.64, 0.38]].map(d => B(d, 'o', "Duas figuras de mantos roxos, caminhando", [0.02, 0.14], { pal: 'base' })),
      Y([[0.46, 0.04], [0.48, 0.5], [0.46, 0.84], [0.5, 0.96], [0.54, 0.84], [0.52, 0.5], [0.54, 0.04]], 'o', "Uma figura colhendo frutos: o que somos?", [0.02, 0.14], { pal: 'paper' }),
      B([0.36, 0.04, 0.42, 0.28], 'o', "Uma criança comendo uma fruta", [0.04, 0.16], { pal: 'paper' }), Y(ov(0.4, 0.06, 0.3, 0.12), 'o', "Cabras e um gato", [0.04, 0.16], { pal: 'base' }),
      ...[[0.12, 0.04, 0.2, 0.34], [0.26, 0.04, 0.32, 0.3]].map(d => B(d, 'o', "Uma jovem sentada, pensando", [0.04, 0.16], { pal: 'paper' })),
      Y([[0.02, 0.04], [0.03, 0.24], [0.08, 0.3], [0.12, 0.24], [0.12, 0.04]], 'o', "Uma velha perto da morte: para onde vamos?", [0.04, 0.16], { pal: 'paper' }), Y(ov(0.08, 0.06, 0.18, 0.07), 'o', "Uma ave branca, segurando um lagarto", [0.05, 0.17], { pal: 'paper' }),
      Y([[0.2, 0.36], [0.2, 0.62], [0.17, 0.78], [0.2, 0.8], [0.24, 0.68], [0.28, 0.8], [0.31, 0.78], [0.28, 0.62], [0.28, 0.36]], 'b', "O ídolo, de braços erguidos", [0.12, 0.25]),
      L([[0.96, 0.55], [0.7, 0.58], [0.5, 0.56], [0.3, 0.55], [0.06, 0.5]], 'r', "A leitura, da direita para a esquerda: nascimento, vida, morte", [0.2, 0.8], { r: 0.04 })],
    marks: [['birth', [0.92, 0.22]], ['life', [0.5, 1.02]], ['death', [0.08, 0.36]], ['idol', [0.24, 0.86], 'axis']] });

  {
    // Mont Sainte-Victoire (the Philadelphia canvas): the mountain across the upper third, its peak right of centre and
    // a long slope to the left; below it the plain as a patchwork of colour planes, a few houses; patches of sky above
    const tiles = []; seed = 11;
    for (let i = 0; i < 48; i++) { const u0 = 0.02 + 0.96 * rand(), v0 = 0.02 + 0.52 * rand(); tiles.push(B([u0, v0, Math.min(u0 + 0.08, 0.98), v0 + 0.05], i % 3 ? 'o' : 'b', i % 3 ? "Uma mancha de cor: um plano da terra" : "Uma mancha de cor: azul-esverdeado, um plano na sombra", [0.05 + 0.6 * i / 48, 0.1 + 0.6 * i / 48], { pal: i % 3 ? (i % 2 ? 'base' : 'paper') : 'blue' })); }
    for (let i = 0; i < 12; i++) { const u0 = 0.02 + 0.9 * rand(), v0 = 0.82 + 0.12 * rand(); tiles.push(B([u0, v0, u0 + 0.08, v0 + 0.04], i % 2 ? 'o' : 'b', "Um trecho de céu, disposto como um plano", [0.3 + 0.03 * i, 0.4 + 0.03 * i], { pal: i % 2 ? 'base' : 'blue' })); }
    for (const [u, v] of [[0.3, 0.42], [0.52, 0.36], [0.7, 0.46]]) tiles.push(B([u, v, u + 0.04, v + 0.035], 'o', "Uma casa, um cubo de ocre", [0.2, 0.3], { pal: 'paper' }));
    flat('victoire', { n: 125, red: { title: "A montanha", sub: "Mont Sainte-Victoire, perto de Aix-en-Provence" }, blue: { title: "Manchas de cor", sub: "planos que constroem o espaço" },
      items: [...tiles, Y([[0.0, 0.58], [0.2, 0.64], [0.4, 0.72], [0.56, 0.84], [0.62, 0.88], [0.7, 0.8], [0.84, 0.7], [1, 0.62], [1, 0.57], [0, 0.57]], 'r', "Montanha Sainte-Victoire", [0.55, 0.7]),
        L([[0.4, 0.72], [0.6, 0.62]], 'r', "Um plano da montanha na sombra", [0.6, 0.72], { pal: 'paper', r: 0.02 })],
      marks: [["a montanha", [0.62, 0.96]], ["planos de cor", [0.2, 0.08], 'axis']] });
  }

  // Les Demoiselles d'Avignon: five women made of flat, angular planes in a shallow space of shattered curtains. At the
  // left one strides in profile, parting a curtain; two at the centre face us, arms raised behind their heads; at the right
  // one parts the curtain above, and one squats below with her back to us and her mask-face turned; fruit at the bottom
  flat('demoiselles', { n: 126, red: { title: "Os rostos de máscara", sub: "as duas figuras à direita" }, blue: { title: "Os rostos ibéricos", sub: "as figuras à esquerda e no centro" },
    items: ({ ov }) => [Y([[0.18, 1], [0.28, 0.7], [0.4, 0.92], [0.5, 0.6], [0.64, 1]], 'o', "Cortina azul e branca estilhaçada", [0, 0.1], { pal: 'dark' }), Y([[0.6, 0.0], [0.62, 0.5], [0.72, 0.44], [1, 0.6], [1, 0]], 'o', "Cortina estilhaçada atrás da figura agachada", [0, 0.1], { pal: 'dark' }),
      Y([[0.03, 0.06], [0.08, 0.5], [0.06, 0.82], [0.14, 0.88], [0.2, 0.7], [0.18, 0.4], [0.22, 0.06], [0.14, 0.3]], 'o', "Figura avançando de perfil, afastando uma cortina", [0, 0.14], { pal: 'base' }),
      Y([[0.24, 0.08], [0.26, 0.4], [0.22, 0.66], [0.25, 0.8], [0.38, 0.8], [0.4, 0.62], [0.38, 0.36], [0.4, 0.08], [0.32, 0.3]], 'o', "Figura voltada para nós, com os braços erguidos atrás da cabeça", [0.02, 0.16], { pal: 'base' }),
      Y([[0.42, 0.1], [0.44, 0.42], [0.4, 0.66], [0.43, 0.82], [0.58, 0.82], [0.58, 0.62], [0.56, 0.4], [0.58, 0.1], [0.5, 0.36]], 'o', "Figura voltada para nós, com os braços erguidos atrás da cabeça", [0.04, 0.18], { pal: 'base' }),
      Y([[0.66, 0.44], [0.7, 0.7], [0.66, 0.9], [0.78, 0.96], [0.9, 0.86], [0.88, 0.6], [0.92, 0.44]], 'o', "Figura em pé, afastando a cortina, com o rosto como uma máscara", [0.06, 0.2], { pal: 'base' }),
      Y([[0.62, 0.06], [0.66, 0.3], [0.74, 0.42], [0.86, 0.38], [0.92, 0.2], [0.86, 0.06]], 'o', "Figura agachada, de costas para nós, com o rosto voltado para nós", [0.08, 0.22], { pal: 'base' }),
      Y([[0.38, 0.0], [0.42, 0.12], [0.6, 0.12], [0.56, 0.0]], 'o', "Mesa projetada para cima com uma natureza-morta de frutas", [0.1, 0.24], { pal: 'dark' }), Y(ov(0.48, 0.09, 0.2, 0.08, 0.3), 'o', "Uma fatia de melão", [0.12, 0.26], { pal: 'paper' }),
      ...[[0.12, 0.86], [0.32, 0.84], [0.5, 0.84]].map(p => Y(ov(p[0], p[1], 0.16, 0.21), 'b', "Um rosto inspirado na escultura ibérica antiga: olhos grandes, planos chapados", [0.3, 0.45])),
      Y([[0.72, 0.82], [0.76, 0.98], [0.86, 0.96], [0.88, 0.8], [0.8, 0.72]], 'r', "Um rosto como uma máscara africana: longo, estriado", [0.5, 0.65]), Y([[0.74, 0.32], [0.76, 0.46], [0.86, 0.48], [0.88, 0.34], [0.8, 0.26]], 'r', "Um rosto como uma máscara africana, girado sobre o corpo", [0.5, 0.65])],
    marks: [["rostos de máscara", [0.8, 1.04]], ["Rostos ibéricos", [0.3, 0.97], 'axis'], ['fruit', [0.48, 0.16], 'axis']] });

  // Klimt's Kiss: on a square of gold, the couple stands at the edge of a flowered meadow; he bends his head over hers,
  // she kneels with her face turned up, eyes closed; one golden robe wraps them, his patterned with black and white
  // rectangles, hers with circles and flowers; her bare feet curl over the meadow's edge
  {
    const its = [B([0, 0, 1, 1], 'o', "Um fundo salpicado de ouro", [0, 0.06], { pal: 'base', depth: 0.02 }),
      Y([[0.1, 0], [0.12, 0.2], [0.3, 0.32], [0.56, 0.26], [0.72, 0.18], [0.76, 0.0]], 'o', "O prado florido, terminando na beira de um penhasco", [0, 0.1], { pal: 'paper' }),
      Y([[0.4, 0.9], [0.48, 0.98], [0.58, 0.94], [0.62, 0.7], [0.64, 0.42], [0.68, 0.2], [0.62, 0.15], [0.52, 0.22], [0.42, 0.36], [0.36, 0.62]], 'o', "O casal, envolto num único manto dourado", [0.02, 0.14], { pal: 'paper' }),
      Y([[0.44, 0.82], [0.48, 0.92], [0.56, 0.9], [0.56, 0.8]], 'o', "Sua cabeça, curvada, coroada de hera", [0.08, 0.18], { pal: 'dark' }),
      Y([[0.5, 0.62], [0.54, 0.74], [0.62, 0.72], [0.6, 0.6]], 'o', "Seu rosto, voltado para cima, de olhos fechados", [0.1, 0.2], { pal: 'paper' }), L([[0.6, 0.17], [0.68, 0.12]], 'o', "Seus pés descalços, para além da borda", [0.1, 0.2], { pal: 'paper', r: 0.05 })];
    for (let i = 0; i < 12; i++) its.push(B([0.4 + 0.045 * (i % 3), 0.46 + 0.1 * Math.floor(i / 3), 0.43 + 0.045 * (i % 3), 0.52 + 0.1 * Math.floor(i / 3)], 'r', "Retângulos pretos e brancos no manto do homem", [0.2 + 0.02 * i, 0.3 + 0.02 * i], { pal: i % 2 ? 'red' : 'ink' }));
    for (let i = 0; i < 10; i++) its.push(P([0.53 + 0.04 * (i % 3), 0.24 + 0.08 * Math.floor(i / 3)], 'b', "Círculos coloridos e flores no manto da mulher", [0.45 + 0.02 * i, 0.55 + 0.02 * i], { r: 0.09 }));
    flat('klimt', { n: 128, red: { title: "O homem", sub: "retângulos: um padrão masculino" }, blue: { title: "A mulher", sub: "círculos e flores" }, items: its,
      marks: [['rectangles', [0.3, 0.8]], ['circles', [0.76, 0.36], 'axis'], ["campo dourado", [0.16, 0.6], 'axis'], ['meadow', [0.3, 0.12], 'axis']] });
  }

  // The Portuguese: a guitarist in a café dissolved into a grid of small shaded facets, browns and greys; the figure a
  // pyramid of planes, the guitar's sound hole and strings at its centre; stenciled letters and numbers laid flat on top
  flat('portuguese', { n: 130, red: { title: "As letras de estêncil", sub: "signos chapados sobre uma superfície estilhaçada" }, blue: { title: "O guitarrista", sub: "uma pirâmide de facetas" },
    items: () => { seed = 17; const fac = [];
      for (let i = 0; i < 22; i++) { const u = 0.05 + 0.9 * rand(), v = 0.05 + 0.9 * rand(), a = 0.04 + 0.06 * rand(); fac.push(Y([[u, v], [u + a, v + 0.02], [u + 0.02, v + a * 1.2]], 'o', "Uma pequena faceta sombreada", [0.02 * (i % 10), 0.15 + 0.02 * (i % 10)], { pal: i % 3 ? 'base' : 'dark' })); }
      return [...fac, ...[[[0, 0.2], [0.6, 1]], [[0.2, 0], [1, 0.8]], [[0, 0.6], [0.5, 0]], [[0.4, 1], [1, 0.3]], [[0.15, 1], [0.15, 0]], [[0.8, 1], [0.8, 0]], [[0, 0.45], [1, 0.45]]].map(d => L(d, 'o', "Planos facetados: a grade do Cubismo analítico", [0, 0.25], { pal: 'dark', r: 0.02 })),
        L([[0.25, 0.08], [0.5, 0.82], [0.75, 0.08], [0.25, 0.08]], 'b', "A figura: uma pirâmide de planos", [0.25, 0.45]), P([0.5, 0.36], 'b', "Boca do violão", [0.35, 0.5], { r: 0.12 }),
        ...[0.46, 0.49, 0.52, 0.55].map(u => L([[u, 0.2], [u, 0.5]], 'b', "Cordas do violão", [0.4, 0.55], { r: 0.012 })),
        B([0.5, 0.86, 0.8, 0.9], 'r', "Letras de estêncil: D BAL", [0.55, 0.65]), B([0.6, 0.76, 0.76, 0.8], 'r', "Letras de estêncil: CO", [0.6, 0.7]), B([0.06, 0.56, 0.2, 0.6], 'r', "Números de estêncil: 10,40", [0.65, 0.75])];
    },
    marks: [["D BAL", [0.65, 0.96]], ['10,40', [0.13, 0.66]], ['guitarist', [0.5, 0.04], 'axis']] });
  // Goldfish: a tabletop tipped up toward us, a bowl seen from the side, four red fish going round
  {
    const X = ST.goldfish;
    part(root, cyl(0.12, 1.1, 16), { pal: 'base', tone: 'lo', name: "Perna de mesa", pos: [X, 0.55, 0] });
    const tg = asm('goldfish2', root, { title: "O tampo da mesa e as plantas", sub: "o tampo visto de cima, inclinado para nós" });
    part(tg, cyl(1.5, 0.08, 40), { pal: 'blue', tone: 'mid', name: "Tampo redondo da mesa, inclinado", pos: [X, 1.15, 0], rot: [0.45, 0, 0], ex: [0, 0, 0.6] });
    for (let i = 0; i < 7; i++) { const a = -0.4 + 1.2 * Math.PI * i / 6; part(tg, new THREE.ConeGeometry(0.22, 1.2, 8), { pal: 'blue', tone: 'mid', name: "Plantas e folhas (verde, o complementar dos peixes)", pos: [X + 2.2 * Math.cos(a), 0.6, -1.4 - 0.5 * Math.sin(a)], ex: [0, 0.5, 0] }); }
    const fg = asm('goldfish', root, { title: "Os peixes dourados", sub: `${M.GOLDFISH.fish} peixes vermelho-alaranjados, o aquário visto de lado` });
    const bowl = clear(part(fg, new THREE.CylinderGeometry(0.62, 0.55, 1.3, 32, 1, true), { pal: 'paper', tone: 'mid', name: "Aquário de vidro, visto de lado" }), 0.25); bowl.position.set(X, 1.9, 0); bowl.userData.home = bowl.position.clone();
    bowl.material.side = THREE.DoubleSide;
    const fish = Array.from({ length: M.GOLDFISH.fish }, (_, i) => { const m = part(fg, new THREE.SphereGeometry(0.13, 14, 10).scale(1.8, 0.8, 0.8), { pal: 'red', tone: 'hi', name: "Peixes-dourados" }); m.userData.home = null; return { m, i }; });
    labels.push(lab("peixes vistos de lado", () => V(X + 1.0, 2.8, 0)), lab("mesa vista de cima", () => V(X + 1.7, 1.3, 1.2), 'axis'));
    ups.push(s => { const u = U(s, 'goldfish'); for (const { m, i } of fish) { const a = TAU * ((i % 2 ? -1 : 1) * u * (1 + (i >> 1)) + i / 4); m.position.set(X + 0.35 * Math.cos(a), 1.55 + 0.18 * i, 0.35 * Math.sin(a)); m.rotation.y = -a + (i % 2 ? 0 : Math.PI); } });
  }

  {
    seed = 23; const its = [];
    for (let i = 0; i < 9; i++) { const a = [rand(), rand()], b = [rand(), rand()]; its.push(L([a, b], 'o', "Linha preta, traçada rapidamente", [0.03 * i, 0.03 * i + 0.12], { pal: 'ink', r: 0.02 })); }
    for (let i = 0; i < 6; i++) { const u0 = 0.05 + 0.8 * rand(), v0 = 0.05 + 0.8 * rand(); its.push(B([u0, v0, u0 + 0.1 + 0.08 * rand(), v0 + 0.08 + 0.1 * rand()], i % 2 ? 'r' : 'b', i % 2 ? "Uma explosão de vermelho: uma nota alta" : "Um campo de azul: uma nota profunda", [0.3 + 0.07 * i, 0.38 + 0.07 * i], { rz: rand() - 0.5 })); }
    flat('kandinsky', { n: 132, red: { title: "Cores quentes", sub: "notas altas, que avançam" }, blue: { title: "Cores frias", sub: "notas profundas, que recuam" }, items: its,
      marks: [["a cor como música", [0.5, 1.02]]],
      up: (u, els) => { els.forEach((e, i) => { if (e.m && stage(u, ...e.t) > 0.99) e.m.scale.setScalar(1 + 0.15 * Math.max(0, Math.sin(TAU * 8 * u + i))); }); } });
  }

  // Kirchner's Self-Portrait as a Soldier: the painter in the foreground in his blue uniform and cap, cigarette in his
  // mouth, blank-eyed, raising the bloody stump of his right hand; behind him a nude model and, at the right, a canvas
  flat('kirchner', { n: 133, red: { title: "A mão cortada", sub: "a mão que pinta, desaparecida" }, blue: { title: "O uniforme", sub: "de soldado, com o artista dentro" },
    items: ({ ov }) => [B([0, 0, 1, 1], 'o', "A parede do ateliê", [0, 0.08], { pal: 'base', depth: 0.02 }),
      Y([[0.6, 0.2], [0.58, 0.5], [0.62, 0.72], [0.7, 0.8], [0.78, 0.72], [0.8, 0.5], [0.84, 0.2]], 'o', "Uma modelo nua atrás dele", [0, 0.14], { pal: 'paper' }), Y(ov(0.71, 0.84, 0.22, 0.26), 'o', "A cabeça da modelo", [0, 0.14], { pal: 'paper' }),
      B([0.88, 0.18, 1.0, 0.74], 'o', "Uma tela, sem pintura", [0, 0.14]),
      Y([[0.04, 0], [0.08, 0.5], [0.16, 0.66], [0.42, 0.66], [0.52, 0.5], [0.54, 0.0]], 'b', "Seu uniforme: o soldado em que ele se tornou", [0.06, 0.2]),
      Y(ov(0.3, 0.8, 0.42, 0.52), 'o', "Seu rosto, longo e amarelo", [0.1, 0.24], { pal: 'paper', lv: 0.07 }), Y([[0.16, 0.9], [0.18, 0.98], [0.42, 0.98], [0.44, 0.9]], 'b', "Seu quepe militar", [0.12, 0.26]),
      ...[0.25, 0.35].map(u => P([u, 0.82], 'o', "Olhos vazios, sem pupilas", [0.2, 0.3], { r: 0.06, pal: 'ink' })), L([[0.33, 0.7], [0.42, 0.66]], 'o', "Cigarro", [0.2, 0.3], { pal: 'paper', r: 0.025 }),
      L([[0.46, 0.5], [0.56, 0.36], [0.62, 0.4]], 'b', "Seu braço, erguido", [0.3, 0.4], { r: 0.09 }), Y(ov(0.64, 0.41, 0.17, 0.12, 0.5), 'r', "O coto de sua mão direita, sangrando", [0.45, 0.55])],
    marks: [["o coto", [0.68, 0.5]], ['uniform', [0.3, 0.2], 'axis'], ['model', [0.71, 0.96], 'axis'], ['canvas', [0.94, 0.8], 'axis']] });
  flat('mondrian', { n: 136, red: { title: "O quadrado vermelho", sub: "o maior campo" }, blue: { title: "Azul e amarelo", sub: "campos pequenos que o equilibram" },
    items: [L([[0.3, 0], [0.3, 1]], 'o', "Linha preta", [0.02, 0.12], { pal: 'ink', r: 0.05 }), L([[0, 0.3], [1, 0.3]], 'o', "Linha preta", [0.06, 0.16], { pal: 'ink', r: 0.05 }), L([[0, 0.66], [0.3, 0.66]], 'o', "Linha preta", [0.1, 0.2], { pal: 'ink', r: 0.05 }),
      L([[0.9, 0], [0.9, 0.3]], 'o', "Linha preta", [0.12, 0.22], { pal: 'ink', r: 0.05 }), L([[0.9, 0.12], [1, 0.12]], 'o', "Linha preta", [0.14, 0.24], { pal: 'ink', r: 0.05 }),
      B([0.31, 0.31, 1, 1], 'r', "Vermelho: o quadrado grande", [0.3, 0.45], { depth: 0.03 }), B([0, 0, 0.29, 0.29], 'b', "Azul: o quadrado pequeno", [0.45, 0.58], { depth: 0.03 }), B([0.91, 0, 1, 0.11], 'o', "Amarelo: o menor campo", [0.55, 0.65], { depth: 0.03, pal: 'base' }),
      B([0, 0.31, 0.29, 0.65], 'o', "Campo branco", [0.25, 0.35], { depth: 0.02, pal: 'paper' }), B([0, 0.67, 0.29, 1], 'o', "Campo branco", [0.25, 0.35], { depth: 0.02, pal: 'paper' })],
    marks: [['red', [0.65, 0.66]], ['blue', [0.14, 0.14], 'axis'], ['yellow', [0.95, -0.05], 'axis']] });

  {
    // The Jungle: four tall figures packed among stalks of sugarcane, crescent-moon mask faces, small heads on long
    // bodies, huge hands and feet; one holds a pair of shears; the cane runs top to bottom, leaving no sky
    const its = [];
    for (let i = 0; i < 14; i++) its.push(L([[0.04 + 0.07 * i, 0], [0.06 + 0.07 * i, 1]], 'b', "Talos de cana-de-açúcar", [0.02 * i, 0.02 * i + 0.15], { r: 0.035 }));
    for (let i = 0; i < 10; i++) its.push(Y([[0.08 * i + 0.02, 0.6 + 0.03 * (i % 3)], [0.08 * i + 0.12, 0.72 + 0.03 * (i % 3)], [0.08 * i + 0.06, 0.66 + 0.03 * (i % 3)]], 'b', "Folhas de cana", [0.1 + 0.02 * i, 0.25 + 0.02 * i]));
    [[0.14, 0.66], [0.38, 0.6], [0.64, 0.74], [0.86, 0.56]].forEach(([u, v], i) => {
      its.push(Y([[u - 0.07, 0.04], [u - 0.05, v - 0.3], [u - 0.03, v - 0.06], [u + 0.03, v - 0.06], [u + 0.06, v - 0.3], [u + 0.08, 0.04], [u + 0.01, v * 0.45]], 'o', "Um corpo longo, meio humano, meio planta", [0.3 + 0.05 * i, 0.45 + 0.05 * i], { pal: i % 2 ? 'paper' : 'base' }));
      its.push(Y([[u - 0.1, 0.0], [u - 0.1, 0.06], [u - 0.02, 0.06], [u - 0.03, 0.0]], 'o', "Um pé enorme", [0.32 + 0.05 * i, 0.47 + 0.05 * i], { pal: 'paper' }), Y([[u + 0.06, v - 0.32], [u + 0.14, v - 0.26], [u + 0.12, v - 0.36]], 'o', "Uma mão enorme", [0.32 + 0.05 * i, 0.47 + 0.05 * i], { pal: 'paper' }));
      its.push(Y([[u - 0.06, v + 0.02], [u - 0.02, v + 0.1], [u + 0.06, v + 0.08], [u + 0.01, v + 0.05], [u - 0.02, v - 0.02]], 'r', "Um rosto de máscara em crescente: um orixá ou um espírito da cana", [0.4 + 0.05 * i, 0.5 + 0.05 * i]));
    });
    its.push(L([[0.92, 0.3], [0.98, 0.42]], 'o', "Um par de tesouras", [0.55, 0.65], { pal: 'ink', r: 0.03 }), L([[0.98, 0.3], [0.92, 0.42]], 'o', "Um par de tesouras", [0.55, 0.65], { pal: 'ink', r: 0.03 }));
    flat('jungle', { n: 142, red: { title: "As figuras", sub: "rosto de máscara, meio planta, meio humano" }, blue: { title: "A cana", sub: "a plantação de açúcar, a cultura colonial de Cuba" }, items: its,
      marks: [["rostos de máscara", [0.4, 0.86]], ['sugarcane', [0.5, 1.03], 'axis'], ['shears', [0.94, 0.48], 'axis']] });
  }
  // the House in New Castle County: a shingled gable house, and the flat arched screen standing in front of it
  {
    const X = ST.newcastle;
    ground(root, { at: [X, 0, 0], w: 11, d: 8, name: "O terreno arborizado" });
    const hg = asm('newcastle2', root, { title: "A casa atrás", sub: "uma ampla empena de ripas, inspirada em casas de fazenda e celeiros americanos" });
    part(hg, box(5.6, 1.8, 3.2, 0.03), { pal: 'blue', tone: 'lo', name: "A casa: estrutura de madeira e estuque", pos: [X, 0.9, -0.4] });
    gable(hg, { at: [X, 1.8, -0.4], w: 6.0, d: 3.2, h: 1.3, pal: 'blue', name: "O grande telhado de duas águas" });
    const sg = asm('newcastle', root, { title: "A tela em arco", sub: "uma frente chapada, afastada da casa como uma placa" });
    const scr = new THREE.Group(); sg.add(scr); scr.position.set(X, 0, 1.3);
    for (let i = 0; i < 3; i++) arch(scr, { at: [-1.6 + 1.6 * i, 0, 0], w: 1.0, h: 1.5, t: 0.3, d: 0.12, pal: 'red', name: "Abertura em arco recortada na tela" });
    part(scr, box(4.8, 0.9, 0.12, 0.02), { pal: 'red', tone: 'mid', name: "A tela acima dos arcos", pos: [0, 2.3, 0] });
    labels.push(lab("tela em arco", () => V(X, 3.2, 1.4)), lab("casa de empena atrás", () => V(X + 2.9, 3.0, -0.6), 'axis'));
    ups.push(s => { const u = U(s, 'newcastle'), t = smooth(0.2, 0.5, u) * (1 - smooth(0.8, 0.98, u)); scr.position.z = 1.3 + 1.4 * t; });
  }

  // ---------- 4.2 ----------
  // Goya, “And there’s nothing to be done”: a man bound to a post, blindfolded, sagging forward, fills the left of
  // centre; a corpse lies at his feet; behind him another prisoner at a post and a line of soldiers far off; the rifle
  // barrels of the firing squad push in from the right edge, their owners out of the picture
  flat('goya', { n: 106, red: { title: "A vítima", sub: "amarrada a um poste, de olhos vendados" }, blue: { title: "O pelotão de fuzilamento", sub: "fuzis vindos da borda, rostos invisíveis" },
    items: ({ ov }) => [Y([[0, 0], [0, 0.32], [0.4, 0.3], [1, 0.36], [1, 0]], 'o', "Chão nu", [0, 0.1]),
      ...[0.5, 0.56, 0.62, 0.68, 0.74].map(v => L([[0.55, v], [0.98, v + 0.05]], 'o', "Hachuras gravadas: um céu vazio", [0, 0.1], { pal: 'base', r: 0.012, lift: 0.04 })),
      Y([[0.04, 0.04], [0.08, 0.12], [0.26, 0.16], [0.32, 0.1], [0.24, 0.04]], 'o', "Um corpo já fuzilado", [0, 0.14], { pal: 'paper' }),
      L([[0.18, 0.28], [0.18, 0.5]], 'o', "Outro poste, outro prisioneiro, ao longe", [0.04, 0.16], { pal: 'dark', r: 0.03 }), Y(ov(0.18, 0.44, 0.12, 0.18), 'o', "Outro poste, outro prisioneiro, ao longe", [0.04, 0.16], { pal: 'dark' }),
      ...[0.04, 0.07, 0.1, 0.13].map((u, i) => B([u, 0.3, u + 0.02, 0.4], 'o', "Soldados, ao longe", [0.06 + 0.02 * i, 0.18 + 0.02 * i], { pal: 'ink' })),
      L([[0.46, 0.06], [0.46, 0.76]], 'o', "O poste", [0.05, 0.15], { pal: 'dark', r: 0.045 }),
      Y([[0.36, 0.08], [0.4, 0.3], [0.38, 0.5], [0.42, 0.62], [0.5, 0.62], [0.54, 0.46], [0.52, 0.28], [0.54, 0.08], [0.46, 0.2]], 'r', "A vítima, amarrada ao poste, pendendo para a frente", [0.1, 0.22]),
      Y(ov(0.45, 0.67, 0.17, 0.2), 'r', "Sua cabeça, vendada", [0.12, 0.24]), B([0.4, 0.66, 0.5, 0.7], 'o', "A venda", [0.2, 0.28], { pal: 'paper', lv: 0.2 }),
      ...[0.36, 0.42, 0.48, 0.54].map((v, i) => L([[1.02, v + 0.04], [0.66, v]], 'b', "Cano do fuzil", [0.3 + 0.06 * i, 0.4 + 0.06 * i], { r: 0.035 }))],
    marks: [['victim', [0.45, 0.82]], ['rifles', [0.84, 0.64], 'axis'], ["os mortos", [0.16, 0.2], 'axis']] });

  // The Oxbow: the view from Mount Holyoke split on a diagonal. At the left, the wild mountainside, its forest and a
  // storm-blasted tree under the retreating thunderstorm; at the right, the sunlit valley, cleared fields and the oxbow
  // loop of the Connecticut River; Cole himself small at his easel on the slope below
  flat('oxbow', { n: 109, red: { title: "O vale povoado", sub: "campos, rio, a curva em meandro" }, blue: { title: "A natureza selvagem", sub: "a tempestade e a árvore partida" },
    items: ({ circ }) => [Y([[0.4, 0.42], [1, 0.42], [1, 0.62], [0.7, 0.6], [0.4, 0.56]], 'o', "Colinas distantes", [0, 0.1], { pal: 'base' }),
      Y([[0, 0], [0, 0.72], [0.12, 0.66], [0.3, 0.42], [0.5, 0.18], [0.64, 0]], 'b', "Floresta selvagem na encosta da montanha", [0.05, 0.2]),
      L([[0.14, 0.4], [0.2, 0.62], [0.24, 0.72]], 'b', "Árvore atingida", [0.12, 0.25], { r: 0.04 }), L([[0.2, 0.62], [0.28, 0.66]], 'b', "Árvore atingida", [0.12, 0.25], { r: 0.03 }),
      Y([[0.48, 0.12], [0.52, 0.42], [1, 0.42], [1, 0.08]], 'r', "Campos e fazendas desmatados, sob o sol", [0.3, 0.45], { pal: 'paper' }),
      ...[[0.6, 0.3, 0.7, 0.36], [0.74, 0.22, 0.86, 0.3], [0.86, 0.32, 0.96, 0.38]].map(d => B(d, 'r', "Um campo desmatado", [0.4, 0.55], { pal: 'base' })),
      L(circ(0.74, 0.28, 0.75, 20, 0.4, TAU - 0.2), 'r', "A curva em meandro do rio Connecticut", [0.25, 0.5], { r: 0.05 }),
      L([[0.06, 0.98], [0.62, 0.0]], 'o', "A diagonal que separa o selvagem do povoado", [0, 0.15], { pal: 'dark' }), P([0.4, 0.12], 'o', "O próprio Cole, em seu cavalete", [0.5, 0.62], { r: 0.07, pal: 'ink' })],
    marks: [["o meandro", [0.74, 0.5]], ['wilderness', [0.12, 0.8], 'axis'], ["Cole em seu cavalete", [0.4, 0.2], 'axis']] });
  {
    const F = FL.oxbow, clouds = [0, 1, 2].map(i => { const m = blk(F.G.b, F.pan, [0, 0, 0.24, 0.12], { pal: 'blue', name: "Nuvens de tempestade, se afastando" }); m.userData.home = null; return { m, i }; });
    ups.push(s => { const u = U(s, 'oxbow'); for (const { m, i } of clouds) m.position.copy(F.pan.P(0.12 + 0.2 * i + 0.06 * Math.sin(TAU * u + i), 0.84 + 0.04 * i, 0.1)); });
  }

  // Slave Ship: the setting sun a blazing vortex at the centre, its light down the sea; the ship far off at the left,
  // masts bare, heading into the storm; in the foreground at the right, a shackled leg sinking, chains, fish and gulls
  {
    const sh = flat('slaveship', { n: 111, red: { title: "O afogamento", sub: "membros acorrentados nas ondas" }, blue: { title: "O navio", sub: "seguindo para dentro do tufão" },
      items: ({ spiral, ov }) => [Y([[0, 0.5], [0, 1], [0.3, 1], [0.2, 0.7]], 'o', "Nuvens escuras de tempestade", [0, 0.1], { pal: 'dark' }), Y([[0, 0], [0, 0.42], [0.3, 0.5], [0.6, 0.44], [1, 0.4], [1, 0]], 'o', "O mar revolto", [0, 0.1], { pal: 'base' }),
        Y([[0.44, 0.0], [0.48, 0.56], [0.56, 0.56], [0.62, 0.0]], 'o', "A luz do sol, um caminho sobre as ondas", [0.02, 0.12], { pal: 'paper' }),
        L(spiral(0.52, 0.62, 0.15, 1.4, 1.4), 'o', "O sol, um vórtice de luz e tempestade", [0.02, 0.3], { pal: 'paper', r: 0.04 }),
        Y([[0.1, 0.5], [0.12, 0.46], [0.26, 0.46], [0.28, 0.5]], 'b', "O casco do navio negreiro", [0.1, 0.25]), ...[0.15, 0.2, 0.24].map(u => L([[u, 0.5], [u, 0.7]], 'b', "Os mastros do navio, com as velas recolhidas", [0.12, 0.26], { r: 0.02 })),
        ...[[0.72, 0.12], [0.8, 0.2], [0.66, 0.06], [0.88, 0.1]].map((p, i) => Y([[p[0] - 0.02, p[1] - 0.04], [p[0] + 0.02, p[1] - 0.04], [p[0] + 0.03, p[1] + 0.06], [p[0], p[1] + 0.07]], 'r', "Uma perna acorrentada acima da água", [0.35 + 0.06 * i, 0.45 + 0.06 * i])),
        L([[0.7, 0.1], [0.78, 0.16], [0.86, 0.08]], 'r', "Correntes", [0.5, 0.6], { pal: 'ink', r: 0.02 }),
        ...[[0.6, 0.16], [0.94, 0.22]].map((p, i) => Y(ov(p[0], p[1], 0.14, 0.06, 0.3), 'o', "Peixes e gaivotas, se aproximando", [0.6 + 0.05 * i, 0.7 + 0.05 * i], { pal: 'dark' }))],
      marks: [["o afogamento", [0.78, 0.32]], ['ship', [0.19, 0.76], 'axis'], ["tufão se aproximando", [0.18, 0.96], 'axis'], ["o sol", [0.52, 0.8], 'axis']] });
    ups.push(s => { const u = U(s, 'slaveship'); sh.els.forEach((e, i) => { if (e.it.g === 'r' && e.m && stage(u, ...e.t) > 0.99) e.m.position.y = e.m.userData.home.y + 0.06 * Math.sin(TAU * 3 * u + i); }); });
  }

  // Olympia: she reclines on white sheets along the canvas, head at the left propped on pillows, a hand over her lap,
  // and looks straight out at us; behind her the dark wall and the edge of a screen; at the right the maid brings a
  // client's bouquet; at the foot of the bed a black cat arches its back
  {
    const ol = flat('olympia', { n: 115, red: { title: "O olhar de Olympia", sub: "direto para fora, para o espectador" }, blue: { title: "A criada", sub: "trazendo as flores de um cliente" },
      items: ({ ov }) => [B([0.0, 0.3, 0.55, 1], 'o', "Uma cortina verde-escura", [0, 0.1], { pal: 'dark' }), B([0.55, 0.3, 1, 1], 'o', "A parede escura ao fundo", [0, 0.1], { pal: 'dark' }),
        Y([[0, 0], [0, 0.3], [0.1, 0.36], [0.9, 0.32], [1, 0.26], [1, 0]], 'o', "A cama: lençóis brancos, um xale bordado", [0, 0.1], { pal: 'base' }),
        Y([[0.04, 0.32], [0.08, 0.5], [0.22, 0.52], [0.26, 0.36]], 'o', "Travesseiros", [0.02, 0.12], { pal: 'paper' }),
        Y([[0.14, 0.46], [0.2, 0.52], [0.3, 0.5], [0.42, 0.44], [0.52, 0.42], [0.62, 0.38], [0.66, 0.33], [0.6, 0.31], [0.44, 0.33], [0.3, 0.36], [0.18, 0.4]], 'o', "Olympia, reclinada: uma cortesã moderna", [0.04, 0.18], { pal: 'paper' }),
        Y(ov(0.2, 0.58, 0.2, 0.24), 'o', "Seu rosto, uma orquídea no cabelo", [0.06, 0.2], { pal: 'paper' }),
        Y([[0.6, 0.3], [0.62, 0.62], [0.66, 0.74], [0.74, 0.74], [0.78, 0.6], [0.8, 0.3]], 'b', "Laure, a criada, trazendo flores", [0.12, 0.26]), Y(ov(0.7, 0.8, 0.16, 0.2), 'b', "A cabeça da criada, com um lenço", [0.12, 0.26]),
        Y(ov(0.6, 0.58, 0.3, 0.22), 'b', "Um buquê de um cliente, embrulhado em papel", [0.16, 0.28], { pal: 'paper' }),
        Y([[0.84, 0.34], [0.86, 0.44], [0.9, 0.46], [0.94, 0.4], [0.92, 0.34]], 'o', "Um gato preto, de dorso arqueado (o cão de Ticiano dormia)", [0.18, 0.3], { pal: 'ink' }),
        P([0.2, 0.6], 'r', "Seus olhos, voltados para o espectador", [0.3, 0.4], { r: 0.07 })],
      marks: [["seu olhar", [0.2, 0.74]], ['maid', [0.7, 0.92], 'axis'], ['cat', [0.89, 0.52], 'axis'], ['bouquet', [0.56, 0.66], 'axis']] });
    const gz = rod(ol.G.r, { r: 0.04, pal: 'red', name: "O olhar de Olympia, para fora do quadro, para nós" });
    ups.push(s => { const u = U(s, 'olympia'), t = stage(u, 0.35, 0.6), a = ol.pan.P(0.2, 0.6, 0.2); setRod(gz, a, a.clone().add(V(0.6 * t, -0.2 * t, 4 * t))); gz.visible = t > 0.01; });
  }
  // the Burghers of Calais: six men at ground level, as Rodin wanted, and the high plinth they were set on in 1895
  {
    const X = ST.burghers, H = M.BURGHERS.plinth;
    ground(root, { at: [X, 0, 0], w: 11, d: 8, name: "A praça em Calais" });
    const pg = asm('burghers2', root, { title: "O pedestal", sub: `${M.BURGHERS.unveiled}: erguido alto, contra o desejo de Rodin` });
    const pl = part(pg, box(4.6, H, 3.4, 0.03), { pal: 'blue', tone: 'mid', name: "O alto pedestal de 1895", pos: [X, H / 2, 0] }); pl.userData.home = null;
    const fg = asm('burghers', root, { title: `${M.BURGHERS.men} burgueses`, sub: `oferecendo a vida a Eduardo III, ${M.BURGHERS.siege}` });
    const grp = new THREE.Group(); grp.position.set(X, 0, 0); fg.add(grp);
    const SPOT = [[-1.5, -0.8, 0.4], [-0.4, -1.0, -0.3], [0.9, -0.7, 0.8], [1.6, 0.6, -1.2], [0.2, 0.9, 2.6], [-1.3, 0.7, 2.0]];
    const POSE = [{ head: 0.3, armL: 0.2 }, { armR: 1.4, foreR: 1.2, head: -0.2 }, { armL: 0.5, foreL: 0.9, armR: 0.5, foreR: 0.9, hip: 0.08 }, { armR: 1.0, foreR: 2.2, armL: 1.0, foreL: 2.2, head: 0.4 }, { armR: 1.1, foreR: 0.9, hip: -0.08 }, { head: -0.3, armL: 0.2, armR: 0.2 }];
    const WHO = ["Eustache de Saint-Pierre, o mais velho, de cabeça baixa", "Pierre de Wissant, virando-se, com a mão erguida", "Jean d’Aire, segurando a chave da cidade", "Andrieu d’Andres, com a cabeça entre as mãos", "Jean de Fiennes, de braços abertos", "Jacques de Wissant, olhando para trás"];
    // each in a sackcloth robe to the ground, a rope round his neck, as Edward III demanded; Jean d'Aire carries the key
    SPOT.forEach(([x, z, r], i) => { const m = mannequin(grp, { at: [x, 0, z], s: 1.9, pal: 'red', name: `Burguês ${i + 1}: ${WHO[i]}` }), k = m.k; m.group.rotation.y = r; pose(m, POSE[i]); m.neck.rotation.x = 0.35;
      const add = (j, geo, nm, pos) => { const p = part(j, geo, { pal: 'red', tone: 'mid', name: `Burguês ${i + 1}: ${nm}`, pos }); p.userData.home = null; };
      add(m.pelvis, cyl(0.3 * k, 0.92 * k, 16, 0.19 * k), 'sackcloth robe, to the ground', [0, -0.5 * k, 0]);
      add(m.chest, cyl(0.22 * k, 0.5 * k, 16, 0.2 * k), 'sackcloth robe', [0, 0.25 * k, 0]);
      add(m.chest, new THREE.TorusGeometry(0.09 * k, 0.018 * k, 6, 16).rotateX(Math.PI / 2), 'the rope round his neck', [0, 0.56 * k, 0]);
      if (i === 2) add(m.chest, box(0.06 * k, 0.5 * k, 0.04 * k, 0.01), 'the great key of Calais', [0, 0.05 * k, 0.2 * k]); });
    let hi = 0;
    labels.push({ ...lab('', () => V(X + 3.2, 0.3, 2.8), 'board'), text: () => hi > 0.5 ? `${M.BURGHERS.unveiled}: sobre um alto pedestal` : "O desejo de Rodin: ao nível da rua" });
    ups.push(s => { const u = U(s, 'burghers'); hi = smooth(0.35, 0.5, u) * (1 - smooth(0.8, 0.95, u)); pl.scale.y = Math.max(hi, 1e-3); pl.position.y = H * hi / 2; pl.visible = hi > 0.01; grp.position.y = H * hi; });
  }

  {
    // Kollwitz's woodcut: Liebknecht laid out across the bottom in a white shroud, his head at the left; over him the
    // workers bend in a dense arc of grief, heads bowed, one leaning close over his face; the dedication runs along the top
    const its = [B([0, 0, 1, 1], 'o', "Fundo preto de xilogravura", [0, 0.05], { pal: 'dark', depth: 0.02 }),
      Y([[0.08, 0.06], [0.06, 0.14], [0.2, 0.2], [0.9, 0.18], [0.94, 0.08]], 'r', "Liebknecht, estendido morto em uma mortalha", [0.05, 0.2]), Y([[0.06, 0.14], [0.1, 0.22], [0.18, 0.22], [0.18, 0.12]], 'r', "Sua cabeça, uma flor vermelha ao lado", [0.05, 0.2])];
    [[0.12, 0.6, 0.24, 0.62], [0.26, 0.68, 0.36, 0.74], [0.4, 0.7, 0.48, 0.8], [0.52, 0.72, 0.6, 0.78], [0.66, 0.68, 0.74, 0.72], [0.82, 0.56, 0.86, 0.62]].forEach(([u0, v1, hu, hv], i) => {
      its.push(Y([[u0 - 0.06, 0.2], [u0 - 0.04, v1 - 0.12], [hu, v1], [u0 + 0.12, v1 - 0.04], [u0 + 0.14, 0.2]], 'b', "Um operário, curvado sobre ele em luto", [0.2 + 0.06 * i, 0.32 + 0.06 * i], { pal: i % 2 ? 'blue' : 'paper' }));
      its.push(Y([[hu - 0.05, v1 - 0.1], [hu - 0.04, v1 + 0.02], [hu + 0.05, v1 + 0.02], [hu + 0.06, v1 - 0.1]], 'b', "Uma cabeça baixa", [0.22 + 0.06 * i, 0.34 + 0.06 * i], { pal: 'paper' })); });
    its.push(L([[0.14, 0.62], [0.12, 0.3]], 'b', "Um operário inclinado sobre o rosto dele", [0.6, 0.7], { pal: 'paper', r: 0.05 }), B([0.04, 0.9, 0.96, 0.96], 'o', "Inscrição: “Os vivos aos mortos. Em memória de 15 de janeiro de 1919”", [0.6, 0.75], { pal: 'paper' }));
    flat('kollwitz', { n: 134, red: { title: "Karl Liebknecht", sub: `morto em ${M.KOLLWITZ.murdered}` }, blue: { title: "Os enlutados", sub: "operários, curvados sobre ele" }, items: its,
      marks: [["Liebknecht", [0.5, 0.26]], ['mourners', [0.5, 0.86], 'axis']] });
  }
  // Villa Savoye: the five points, one at a time
  {
    const X = ST.savoye, HP = 1.3;
    ground(root, { at: [X, 0, 0], w: 11, d: 10, name: "O gramado" });
    const pg = asm('savoye', root, { title: "Pilotis", sub: "finos pilares de concreto: a caixa erguida do chão" });
    const posts = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const m = part(pg, cyl(0.07, HP + 1.2, 12), { pal: 'red', tone: 'hi', name: "Pilotis (pilar de concreto armado)", pos: [X - 2 + i, (HP + 1.2) / 2, -2 + j] }); m.userData.home = null; posts.push(m); }
    part(root, new THREE.CylinderGeometry(1.5, 1.5, HP, 32, 1, true, Math.PI * 0.5, Math.PI).translate(0, HP / 2, 0.2), { pal: 'paper', tone: 'lo', name: "Térreo de vidro curvo (definido pelo raio de giro de um carro)", pos: [X, 0, 0] });
    const boxM = clear(part(root, box(4.6, 1.2, 4.6, 0.02), { pal: 'paper', tone: 'mid', name: "O piso principal: paredes que não carregam nada" }), 0.35); boxM.position.set(X, HP + 0.6, 0); boxM.userData.home = null;
    const wg = asm('savoye2', root, { title: "A janela em fita", sub: "uma faixa horizontal em todo o contorno" });
    const win = [[0, 2.32, 4.62, 0.05], [0, -2.32, 4.62, 0.05], [2.32, 0, 0.05, 4.62], [-2.32, 0, 0.05, 4.62]].map(([x, z, w, d]) => { const m = part(wg, box(w, 0.4, d, 0.01), { pal: 'blue', tone: 'mid', name: "Janela em fita" }); m.position.set(X + x, HP + 0.65, z); m.userData.home = null; return m; });
    const roof = [part(root, new THREE.CylinderGeometry(0.9, 0.9, 0.9, 24, 1, true, 0, Math.PI * 1.2), { pal: 'paper', tone: 'mid', name: "Terraço-jardim: muros de tela curvos" }), part(root, box(2.2, 0.06, 2.2, 0.01), { pal: 'base', tone: 'lo', name: "Terraço-jardim" })];
    roof[0].position.set(X - 0.8, HP + 1.65, -0.8); roof[1].position.set(X + 0.8, HP + 1.23, 0.8); roof.forEach(m => { m.userData.home = null; m.material = m.material.clone(); m.material.side = THREE.DoubleSide; });
    let k = 0;
    labels.push({ ...lab('', () => V(X + 3.2, 0.3, 3.4), 'board'), text: () => `${k + 1}. ${M.FIVE[k]}` });
    ups.push(s => { const u = U(s, 'savoye'); k = Math.min(4, Math.floor(u / 0.18));
      const a = stage(u, 0.02, 0.12); posts.forEach(m => { m.scale.y = Math.max(a, 1e-3); m.position.y = (HP + 1.2) * a / 2; m.visible = a > 0.01; });
      grow(boxM, stage(u, 0.2, 0.3)); win.forEach(m => grow(m, stage(u, 0.56, 0.66))); roof.forEach(m => grow(m, stage(u, 0.74, 0.84))); });
  }

  {
    const sp = flat('stepanova', { n: 137, red: { title: "O líder", sub: "uma fotografia recortada e posta acima do resto" }, blue: { title: "Os operários e as obras", sub: "multidões, fábricas, figuras do plano" },
      items: [L([[0, 0.1], [1, 0.9]], 'o', "Uma faixa diagonal: a composição dinâmica do Construtivismo", [0, 0.15], { pal: 'dark', r: 0.05 })], marks: [['leader', [0.7, 0.95]], ['montage', [0.2, 0.06], 'axis']] });
    const cuts = [[0.55, 0.6, 0.92, 0.9, 'r', "Fotografia do líder, recortada"], [0.05, 0.2, 0.45, 0.4, 'b', "Fotografia de uma multidão, recortada"], [0.4, 0.38, 0.7, 0.58, 'b', "Fotografia de uma fábrica, recortada"], [0.08, 0.52, 0.36, 0.7, 'b', "Fotografia de operários, recortada"], [0.6, 0.12, 0.95, 0.3, 'b', "Figuras impressas do plano"]]
      .map(([u0, v0, u1, v1, g, nm], i) => { const m = blk(g === 'r' ? sp.G.r : sp.G.b, sp.pan, [u0, v0, u1, v1], { pal: g === 'r' ? 'red' : 'blue', name: nm }); m.userData.home = null; return { m, c: [(u0 + u1) / 2, (v0 + v1) / 2], i }; });
    ups.push(s => { const u = U(s, 'stepanova'); for (const { m, c, i } of cuts) { const t = stage(u, 0.1 + 0.1 * i, 0.22 + 0.1 * i); m.position.copy(sp.pan.P(c[0] - 1.2 * (1 - t), c[1] - 0.6 * (1 - t), 0.12)); m.visible = t > 0.01; } });
  }

  // Object: a cup, saucer and spoon, and the fur that grows over them
  {
    const X = ST.fur, g0 = turntable(X, { r: 1.4 });
    const cg = asm('fur2', g0, { title: "Xícara, pires, colher", sub: "objetos comuns de uma loja de Paris" });
    part(cg, cyl(1.0, 0.06, 40), { pal: 'blue', tone: 'mid', name: "Pires", pos: [0, 0.05, 0] });
    const cup = part(cg, new THREE.CylinderGeometry(0.62, 0.45, 0.6, 32, 1, true), { pal: 'blue', tone: 'mid', name: "Xícara de chá", pos: [0, 0.4, 0] }); cup.material = cup.material.clone(); cup.material.side = THREE.DoubleSide;
    part(cg, box(1.1, 0.04, 0.14, 0.02), { pal: 'blue', tone: 'mid', name: "Colher", pos: [0.55, 0.12, 0.7], rot: [0, 0.5, 0] });
    part(cg, new THREE.TorusGeometry(0.2, 0.05, 8, 20, Math.PI), { pal: 'blue', tone: 'mid', name: "Alça da xícara", pos: [0.62, 0.4, 0], rot: [0, 0, -Math.PI / 2] });
    const fg = asm('fur', g0, { title: "O pelo", sub: "de uma gazela chinesa, colado sobre tudo" });
    const furs = [part(fg, cyl(1.04, 0.1, 40), { pal: 'red', tone: 'hi', name: "Pelo sobre o pires", pos: [0, 0.06, 0] }), part(fg, new THREE.CylinderGeometry(0.67, 0.5, 0.62, 32, 1, true), { pal: 'red', tone: 'hi', name: "Pelo sobre a xícara", pos: [0, 0.4, 0] }), part(fg, box(1.14, 0.08, 0.18, 0.03), { pal: 'red', tone: 'hi', name: "Pelo sobre a colher", pos: [0.55, 0.13, 0.7], rot: [0, 0.5, 0] })];
    furs.push(part(fg, new THREE.TorusGeometry(0.2, 0.08, 8, 20, Math.PI), { pal: 'red', tone: 'hi', name: "Pelo na alça", pos: [0.62, 0.4, 0], rot: [0, 0, -Math.PI / 2] }));
    furs.forEach(m => { clear(m, 1); m.material.side = THREE.DoubleSide; });
    labels.push(lab('fur', () => V(X, 1.2, 0)), lab('teacup', () => V(X + 1.4, 0.7, 0.4), 'axis'));
    ups.push(s => { const u = U(s, 'fur'); g0.rotation.y = 0.5 * Math.sin(M.turn(s, 'fur')); const t = stage(u, 0.3, 0.5); furs.forEach(m => { opaq(m, t); m.visible = t > 0.01; }); });
  }

  // The Migration Series: sixty panels painted together, one colour at a time across all of them; panel 49 enlarged
  {
    const X = ST.migration, C = 10, R = M.MIGRATION.panels / C, pw = 0.55, ph = 0.42;
    part(root, box(C * (pw + 0.12) + 0.4, R * (ph + 0.14) + 0.4, 0.06, 0.02), { pal: 'board', tone: 'lo', name: "A parede do ateliê", pos: [X - 1.4, 0.3 + R * (ph + 0.14) / 2, -0.1] });
    const bg = asm('migration2', root, { title: `Os ${M.MIGRATION.panels} painéis`, sub: "pintados ao mesmo tempo, uma cor depois da outra" });
    const pans = [];
    for (let k = 0; k < M.MIGRATION.panels; k++) {
      const x = X - 1.4 - (C - 1) * (pw + 0.12) / 2 + (k % C) * (pw + 0.12), y = 0.5 + (R - 1 - Math.floor(k / C)) * (ph + 0.14) + ph / 2;
      const is = k + 1 === M.MIGRATION.n;
      part(is ? root : bg, box(pw, ph, 0.04, 0.01), { pal: is ? 'red' : 'paper', tone: 'mid', name: `Painel ${k + 1}`, pos: [x, y, 0] });
      const c = part(bg, box(pw * 0.9, ph * 0.3, 0.03, 0.01), { pal: 'blue', tone: 'lo', name: "A cor aplicada em todos os painéis", pos: [x, y - ph * 0.2, 0.04] }); c.userData.home = null; pans.push({ c, x });
    }
    const rg = asm('migration', root, { title: `Painel ${M.MIGRATION.n}`, sub: "uma sala de jantar dividida por uma corda" });
    const pan = panel(rg, { at: [X + 5.4, 0.2, 0], w: 3.2, h: 3.6, frame: 0.06, name: `Painel ${M.MIGRATION.n}` });
    const rope = guide(rg, pan, [0.5, 0.0], [0.5, 1.0], { pal: 'red', r: 0.05, name: "A corda que divide a sala" });
    blk(rg, pan, [0.08, 0.1, 0.42, 0.6], { pal: 'base', name: "Clientes brancos, de um lado" }); blk(rg, pan, [0.58, 0.1, 0.92, 0.6], { pal: 'base', name: "Clientes negros, do outro" });
    labels.push(lab(`panel ${M.MIGRATION.n}`, () => pan.P(0.5, 1.08, 0.2)), lab("a corda", () => pan.P(0.5, 0.75, 0.3), 'axis'), lab(`todos os ${M.MIGRATION.panels} painéis, uma cor de cada vez`, () => V(X - 1.4, 0.55 + R * (ph + 0.14) + 0.3, 0), 'axis'));
    ups.push(s => { const u = U(s, 'migration'), f = u * M.MIGRATION.colors; for (const { c, x } of pans) { const own = M.frac(f) > (x - (X - 4.4)) / 6.5 ? 1 : 0; c.scale.set(Math.max((Math.floor(f) + own) / M.MIGRATION.colors, 1e-3), 1, 1); } rope.visible = true; });
  }

  {
    const its = [];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) its.push(B([i / 8, j / 2, (i + 1) / 8 - 0.004, (j + 1) / 2 - 0.006], 'o', "Uma giornata: a porção de reboco úmido de um dia", [0.02 + 0.03 * (2 * i + j), 0.06 + 0.03 * (2 * i + j)], { pal: 'paper', depth: 0.02 }));
    its.push(B([0.03, 0.1, 0.3, 0.8], 'o', "A Conquista e a era colonial, à esquerda", [0.55, 0.65], { depth: 0.03 }), B([0.62, 0.1, 0.97, 0.8], 'o', "A Reforma, o Porfiriato e a Revolução, à direita", [0.55, 0.65], { depth: 0.03 }));
    its.push(B([0.46, 0.1, 0.54, 0.86], 'r', "La Catrina, um esqueleto elegante", [0.6, 0.72]), B([0.4, 0.1, 0.45, 0.48], 'b', "Rivera menino, segurando a mão dela, com Frida Kahlo atrás dele", [0.65, 0.76]), B([0.55, 0.1, 0.61, 0.8], 'b', "José Guadalupe Posada, que desenhou La Catrina", [0.65, 0.76]));
    flat('alameda', { n: 143, red: { title: "La Catrina", sub: "a morte em roupas finas, no centro" }, blue: { title: "Rivera, Kahlo, Posada", sub: "a própria família de arte do pintor" }, items: its,
      marks: [["La Catrina", [0.5, 0.94]], ["Rivera menino", [0.4, 0.55], 'axis'], ['giornate', [0.06, 1.08], 'axis']] });
  }

  // Fountain: the urinal turned from the wall onto its back, signed
  {
    const X = ST.fountain, g0 = turntable(X, { r: 1.4 });
    const wg = asm('fountain2', root, { title: "A parede para a qual foi feito", sub: "uma peça hidráulica, pendurada pelas costas" });
    const wall = clear(part(wg, box(2.6, 2.4, 0.08, 0.02), { pal: 'blue', tone: 'lo', name: "A parede de um banheiro (onde a peça pertence)", pos: [X, 1.4, -0.9] }), 0.35);
    const fg = asm('fountain', g0, { title: work(144).title, sub: `assinado “R. Mutt ${M.FOUNTAIN.first}”` });
    const ob = new THREE.Group(); fg.add(ob); ob.position.set(0, 0.7, 0);
    part(ob, new THREE.SphereGeometry(0.5, 32, 16, 0, TAU, 0, Math.PI / 2).scale(1, 0.9, 1.3).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Louça sanitária vidrada: um urinol de Bedfordshire, com o corpo arredondado", pos: [0, 0, -0.3] });
    part(ob, box(0.9, 1.2, 0.12, 0.05), { pal: 'paper', tone: 'mid', name: "A parte traseira plana que ficava pendurada na parede", pos: [0, 0, -0.36] });
    part(ob, cyl(0.06, 0.2, 12).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Entrada para o tubo de descarga", pos: [0, 0.62, -0.1] });
    for (let i = 0; i < 5; i++) part(ob, cyl(0.025, 0.02, 8).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "Furos de escoamento", pos: [-0.1 + 0.05 * i, -0.3, 0.11] });
    part(ob, new THREE.SphereGeometry(0.3, 24, 12, 0, TAU, 0, Math.PI / 2).scale(1, 0.25, 1.2).rotateX(Math.PI / 2), { pal: 'base', tone: 'mid', name: "A bacia", pos: [0, 0.08, 0.1] });
    const sig = part(ob, box(0.45, 0.1, 0.04, 0.01), { pal: 'red', tone: 'hi', name: `Assinatura: R. Mutt ${M.FOUNTAIN.first}`, pos: [-0.22, -0.48, -0.03] });
    labels.push(lab("R. Mutt 1917", () => sig.getWorldPosition(T1).add(V(0, 0.35, 0.3))), lab("como instalado: numa parede", () => V(X, 2.8, -0.9), 'axis'));
    ups.push(s => { const u = U(s, 'fountain'), t = smooth(0.15, 0.4, u) * (1 - smooth(0.8, 0.98, u)); ob.rotation.x = -Math.PI / 2 * t; ob.position.y = 0.7 - 0.25 * t; opaq(wall, 0.35 * (1 - t) + 0.05); g0.rotation.y = 0.4 * Math.sin(M.turn(s, 'fountain')); });
  }

  {
    seed = 41; const its = [Y([[0.2, 0.02], [0.24, 0.3], [0.22, 0.6], [0.32, 0.86], [0.7, 0.86], [0.78, 0.6], [0.76, 0.3], [0.82, 0.02], [0.6, 0.12], [0.4, 0.12]], 'o', "A mulher sentada: um corpo enorme visto de frente, com as pernas abertas", [0.02, 0.14], { pal: 'base' }), Y([[0.4, 0.66], [0.38, 0.86], [0.64, 0.86], [0.62, 0.66]], 'o', "Sua cabeça", [0.04, 0.16], { pal: 'paper' }), P([0.42, 0.78], 'o', "Olhos arregalados", [0.1, 0.2], { r: 0.12, pal: 'ink' }), P([0.6, 0.78], 'o', "Olhos arregalados", [0.1, 0.2], { r: 0.12, pal: 'ink' }), B([0.42, 0.62, 0.62, 0.68], 'r', "Um sorriso de dentes à mostra", [0.15, 0.3]), B([0.3, 0.3, 0.72, 0.56], 'o', "Seios e ombros enormes", [0.05, 0.2], { pal: 'paper' })];
    for (let i = 0; i < 14; i++) { const cl = x => Math.min(Math.max(x, 0.05), 0.95), a = [cl(rand()), cl(rand())], b = [cl(a[0] + 0.3 * (rand() - 0.5)), cl(a[1] + 0.3 * (rand() - 0.5))]; its.push(L([a, b], i % 3 ? 'b' : 'r', i % 3 ? "Uma pincelada gestual, raspada e repintada" : "Uma pincelada cortante de vermelho", [0.2 + 0.04 * i, 0.26 + 0.04 * i], { r: 0.05 })); }
    flat('woman', { n: 145, red: { title: "O sorriso e os cortes", sub: "o gesto como violência" }, blue: { title: "A superfície trabalhada", sub: "pinceladas aplicadas e raspadas durante dois anos" }, items: its,
      marks: [["o sorriso", [0.52, 0.56]], ['strokes', [0.1, 0.95], 'axis']] });
  }

  // Lipstick: a lipstick on a tank's tracks, rising
  {
    const X = ST.lipstick;
    ground(root, { at: [X, 0, 0], w: 9, d: 7, name: "Beinecke Plaza, Yale" });
    const tg = asm('lipstick2', root, { title: "Esteiras", sub: "as esteiras de um tanque: a guerra sob o batom" });
    for (const sz of [-1, 1]) { part(tg, box(3.6, 0.6, 0.6, 0.25), { pal: 'blue', tone: 'mid', name: "Esteira", pos: [X, 0.3, sz * 0.9], ex: [0, 0, sz * 0.6] }); for (let i = 0; i < 5; i++) part(tg, cyl(0.24, 0.62, 16).rotateX(Math.PI / 2), { pal: 'blue', tone: 'lo', name: "Roda", pos: [X - 1.4 + 0.7 * i, 0.3, sz * 0.9], ex: [0, 0, sz * 0.6] }); }
    part(tg, box(3.2, 0.3, 1.6, 0.03), { pal: 'blue', tone: 'mid', name: "Plataforma", pos: [X, 0.75, 0] });
    const lg = asm('lipstick', root, { title: "O batom", sub: `subindo: uma ponta inflável em ${M.LIPSTICK.installed}, de aço em ${M.LIPSTICK.remade}` });
    part(lg, cyl(0.55, 1.0, 32), { pal: 'paper', tone: 'mid', name: "Estojo do batom", pos: [X, 1.4, 0] });
    const tube = part(lg, cyl(0.4, 1, 32), { pal: 'red', tone: 'hi', name: "Batom, subindo" }); tube.userData.home = null;
    const tip = part(lg, new THREE.SphereGeometry(0.4, 24, 14, 0, TAU, 0, Math.PI / 2), { pal: 'red', tone: 'hi', name: "A ponta (primeiro de vinil inflável, que murchou)" }); tip.userData.home = null;
    labels.push(lab('lipstick', () => tip.getWorldPosition(T1).add(V(0.9, 0.3, 0))), lab("esteiras de tanque", () => V(X - 1.8, 0.9, 1.4), 'axis'));
    ups.push(s => { const u = U(s, 'lipstick'), h = 0.2 + 3.0 * smooth(0.1, 0.5, u) * (1 - smooth(0.8, 0.98, u)); tube.scale.y = h; tube.position.set(X, 1.9 + h / 2, 0); const inf = 0.75 + 0.25 * Math.sin(TAU * 2 * u); tip.scale.set(1, inf, 1); tip.position.set(X, 1.9 + h, 0); });
  }

  // ---------- 4.3 ----------
  // the daguerreotype: light from the still life, through the lens, onto a silvered plate
  {
    const X = ST.daguerre;
    ground(root, { at: [X, 0, 0], w: 9, d: 6, name: "A mesa do ateliê" });
    const og = asm('daguerre2', root, { title: "A natureza-morta", sub: "moldes de gesso e objetos: não podem se mover durante uma exposição longa" });
    part(og, new THREE.SphereGeometry(0.4, 20, 14), { pal: 'blue', tone: 'mid', name: "Molde de gesso (a cabeça de um querubim)", pos: [X - 3, 0.4, -0.3], ex: [0, 0.4, 0] });
    part(og, box(0.6, 1.0, 0.5, 0.05), { pal: 'blue', tone: 'mid', name: "Garrafa revestida de palha", pos: [X - 2.3, 0.5, 0.5], ex: [0, 0.4, 0] });
    part(og, cyl(0.3, 0.8, 20, 0.2), { pal: 'blue', tone: 'mid', name: "Relevo de gesso e moldura", pos: [X - 3.4, 0.4, 0.6], ex: [0, 0.4, 0] });
    const cg = asm('daguerre', root, { title: "Câmera e placa", sub: "uma placa de cobre revestida de prata, sensibilizada à luz com iodo" });
    part(cg, box(1.6, 1.1, 1.1, 0.04), { pal: 'paper', tone: 'mid', name: "Câmera (uma caixa à prova de luz)", pos: [X + 1.6, 0.75, 0] });
    part(cg, cyl(0.22, 0.4, 20).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Lente", pos: [X + 0.6, 0.75, 0] });
    const plateM = part(cg, box(0.04, 0.8, 0.8, 0.01), { pal: 'red', tone: 'hi', name: "Placa de cobre prateada", pos: [X + 2.35, 0.75, 0], ex: [0.8, 0, 0] });
    const SRC = [[X - 3, 0.6, -0.3], [X - 2.3, 0.95, 0.5], [X - 3.4, 0.2, 0.6]], lens = V(X + 0.6, 0.75, 0);
    const rays = SRC.flatMap(p => { const a = V(...p), b = lens.clone().add(lens.clone().sub(a).multiplyScalar(1.75 / (lens.x - a.x))); return [[a, lens], [lens, b]].map(([p0, p1]) => ({ m: rod(cg, { r: 0.02, pal: 'red', name: "Raio de luz (a imagem chega de cabeça para baixo)" }), p0, p1 })); });
    labels.push(lab('plate', () => V(X + 2.4, 1.6, 0)), lab('lens', () => V(X + 0.6, 1.3, 0), 'axis'), lab("natureza-morta", () => V(X - 2.9, 1.4, 0), 'axis'));
    ups.push(s => { const u = U(s, 'daguerre'); rays.forEach(({ m, p0, p1 }, i) => { const t = stage(u, 0.1 + 0.15 * (i % 2), 0.25 + 0.15 * (i % 2)); m.visible = t > 0.01; if (m.visible) setRod(m, p0, p0.clone().lerp(p1, t)); }); });
  }

  // Nadar in his balloon over a city where every building says PHOTOGRAPHIE
  {
    const X = ST.nadar;
    ground(root, { at: [X, 0, 0], w: 11, d: 9, name: "Paris" });
    const sg = asm('nadar', root, { title: "“Photographie”", sub: "a placa em todos os prédios de Paris" });
    seed = 5;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const h = 0.6 + 0.8 * rand(), x = X - 4 + 1.6 * i, z = -3 + 1.5 * j; part(root, box(1.2, h, 1.1, 0.03), { pal: 'paper', tone: 'lo', name: "Um prédio", pos: [x, h / 2, z] }); part(sg, box(1.0, 0.18, 0.04, 0.01), { pal: 'red', tone: 'mid', name: "Letreiro: PHOTOGRAPHIE", pos: [x, h - 0.15, z + 0.57], ex: [0, 0.4, 0] }); }
    const bg = asm('nadar2', root, { title: "O balão de Nadar", sub: "elevando a fotografia “à altura da arte”" });
    const bal = new THREE.Group(); bg.add(bal);
    part(bal, new THREE.SphereGeometry(1.2, 28, 18).scale(1, 1.15, 1), { pal: 'blue', tone: 'mid', name: "Balão" });
    part(bal, box(0.6, 0.4, 0.6, 0.05), { pal: 'blue', tone: 'mid', name: "Cesta, com Nadar e sua câmera", pos: [0, -2.0, 0] });
    for (const [x, z] of [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]]) { const r = rod(bal, { r: 0.015, pal: 'dark', name: "Corda" }); setRod(r, V(x, -1.8, z), V(x * 3, -0.8, z * 3)); }
    labels.push(lab('PHOTOGRAPHIE', () => V(X + 3, 1.9, 3.8)), lab('balloon', () => bal.getWorldPosition(T1).add(V(1.6, 0.4, 0)), 'axis'));
    ups.push(s => { const u = U(s, 'nadar'); bal.position.set(X - 1 + 2 * Math.sin(TAU * u), 4.6 + 0.8 * Math.sin(TAU * u * 2), 0.5); });
  }

  // Muybridge: the horse runs past twelve cameras, each firing as it breaks a thread
  {
    const X = ST.muybridge, N = M.MUYBRIDGE.cameras, x0 = X - 6, x1 = X + 6;
    ground(root, { at: [X, 0, 0], w: 15, d: 6, name: "A pista em Palo Alto" });
    part(root, box(14, 1.6, 0.1, 0.02), { pal: 'board', tone: 'lo', name: "Um fundo branco, riscado com linhas", pos: [X, 0.8, -1.2] });
    const cg = asm('muybridge2', root, { title: `${N} câmeras`, sub: "cada uma disparada por um fio atravessado na pista" });
    const cams = Array.from({ length: N }, (_, i) => { const x = x0 + 0.5 + (x1 - x0 - 1) * i / (N - 1); part(cg, box(0.4, 0.4, 0.4, 0.04), { pal: 'blue', tone: 'mid', name: "Câmera", pos: [x, 0.8, 2.2] }); const th = rod(cg, { r: 0.008, pal: 'dark', name: "Fio atravessado na pista" }); setRod(th, V(x, 0.5, 2.0), V(x, 0.5, -1.1));
      const f = part(cg, box(0.5, 0.36, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "Um quadro, exposto em uma fração de segundo", pos: [x, 2.6, -1.2] }); f.userData.home = null; return { x, f }; });
    const hg = asm('muybridge', root, { title: "O cavalo a galope", sub: "as quatro patas fora do chão, recolhidas sob o corpo" });
    const horse = new THREE.Group(); hg.add(horse);
    part(horse, box(1.5, 0.5, 0.45, 0.2), { pal: 'red', tone: 'hi', name: "Corpo do cavalo" });
    part(horse, box(0.25, 0.7, 0.3, 0.08), { pal: 'red', tone: 'hi', name: "Pescoço e cabeça", pos: [0.85, 0.3, 0], rot: [0, 0, -0.6] });
    const legs = [[0.55, 0], [0.45, 0.5], [-0.55, 0.25], [-0.65, 0.75]].map(([lx, ph]) => ({ lx, ph, m: rod(horse, { r: 0.05, pal: 'red', name: "Perna" }) }));
    labels.push(lab("cascos fora do chão", () => horse.position.clone().add(V(0, 1.3, 0))), lab(`${N} cameras`, () => V(x1 + 0.2, 1.4, 2.2), 'axis'));
    ups.push(s => { const u = U(s, 'muybridge'), x = x0 + (x1 - x0) * u, gait = TAU * 6 * u;
      horse.position.set(x, 1.2 + 0.12 * Math.sin(2 * gait), 0.4);
      for (const l of legs) { const a = 0.6 * Math.sin(gait + TAU * l.ph), gather = Math.max(0, Math.cos(gait)) * 0.3; setRod(l.m, V(l.lx, -0.15, 0), V(l.lx + 0.75 * Math.sin(a) * (1 - gather), -0.15 - 0.85 * Math.cos(a) * (1 - 0.5 * gather), 0)); }
      for (const c of cams) grow(c.f, x > c.x ? 1 : 0); });
  }

  // Carson, Pirie, Scott: the steel frame rises floor by floor; the skin and the Chicago windows follow; ornament at the base
  {
    const X = ST.carson, F = M.CARSON.floors, FH = 0.45, Wd = 6, D = 2.6, bays = 6;
    ground(root, { at: [X, 0, 0], w: 11, d: 7, name: "State Street, Chicago" });
    const fg = asm('carson', root, { title: "A estrutura de aço", sub: `${F} andares de colunas e vigas de aço: a estrutura sustenta o peso` });
    const sk = asm('carson2', root, { title: "O ornamento de ferro fundido", sub: "sobre as vitrines e a entrada da esquina" });
    const floors = [];
    for (let f = 0; f < F; f++) {
      const y = f * FH, parts = [];
      for (let i = 0; i <= bays; i++) for (const z of [-D / 2, D / 2]) { const m = part(fg, box(0.08, FH, 0.08, 0.01), { pal: 'red', tone: 'hi', name: "Coluna de aço", pos: [X - Wd / 2 + Wd * i / bays, y + FH / 2, z] }); parts.push(m); }
      parts.push(part(fg, box(Wd, 0.06, 0.08, 0.01), { pal: 'red', tone: 'hi', name: "Viga de aço", pos: [X, y + FH, D / 2] }));
      const skin = [];
      for (let i = 0; i < bays; i++) { skin.push(part(root, box(Wd / bays - 0.12, FH * 0.55, 0.04, 0.01), { pal: 'board', tone: 'lo', name: "Janela de Chicago: um painel largo e fixo entre duas folhas que se abrem", pos: [X - Wd / 2 + Wd * (i + 0.5) / bays, y + FH * 0.5, D / 2 + 0.06] })); }
      skin.push(part(root, box(Wd, FH * 0.3, 0.05, 0.01), { pal: 'paper', tone: 'mid', name: "Revestimento de terracota branca", pos: [X, y + FH * 0.88, D / 2 + 0.07] }));
      if (f < 2) skin.push(part(sk, box(Wd + 0.1, FH * 0.92, 0.06, 0.01), { pal: 'blue', tone: 'mid', name: "Ornamento de ferro fundido, formas vegetais no estilo de Sullivan", pos: [X, y + FH / 2, D / 2 + 0.11], ex: [0, 0, 0.6] }));
      floors.push({ parts, skin });
    }
    const corner = part(root, cyl(0.7, 1, 24), { pal: 'paper', tone: 'mid', name: "Torre de esquina arredondada sobre a entrada" }); corner.userData.home = null;
    let k = 0;
    labels.push(lab("estrutura de aço", () => V(X - Wd / 2 - 0.4, FH * Math.max(k, 1), D / 2)), lab("ornamento de ferro fundido", () => V(X, -0.3, D / 2 + 0.6), 'axis'), lab("janelas de Chicago", () => V(X + 1, FH * Math.max(k - 3, 1), D / 2 + 0.4), 'axis'));
    ups.push(s => { const u = U(s, 'carson'), a = stage(u, 0.05, 0.55) * F, b = stage(u, 0.2, 0.7) * F; k = Math.round(a);
      floors.forEach((fl, f) => { fl.parts.forEach(m => { m.visible = a > f; }); fl.skin.forEach(m => { m.visible = b > f; }); });
      corner.visible = b > 0.1; corner.scale.y = Math.max(b * FH, 1e-3); corner.position.set(X + Wd / 2 + 0.2, b * FH / 2, D / 2 - 0.2); });
  }

  // The Steerage: a crowded lower deck below, a crowded upper deck above, and between them the white gangway slicing
  // across; a slanting mast at the upper left, an iron stair at the right, a straw boater looking down from the rail
  flat('steerage', { n: 127, red: { title: "O passadiço", sub: "uma diagonal que divide o navio em dois" }, blue: { title: "O convés superior", sub: "passageiros olhando para baixo" },
    items: () => { seed = 29; const low = [], up = [];
      for (let i = 0; i < 26; i++) low.push(P([0.04 + 0.92 * rand(), 0.06 + 0.4 * rand()], 'o', "Passageiros da terceira classe: mulheres de xale, homens de boné", [0.05, 0.18], { r: 0.08 + 0.04 * rand(), pal: i % 3 ? 'base' : 'paper' }));
      for (let i = 0; i < 14; i++) up.push(P([0.2 + 0.7 * rand(), 0.74 + 0.1 * rand()], 'b', "Passageiros do convés superior, apoiados no parapeito", [0.5, 0.62], { r: 0.08 + 0.03 * rand() }));
      return [B([0, 0, 1, 0.52], 'o', "O convés inferior", [0, 0.12], { pal: 'dark', depth: 0.02 }), B([0, 0.68, 1, 1], 'o', "O convés superior", [0, 0.12], { pal: 'base', depth: 0.02 }), ...low,
        Y([[0, 0.54], [1, 0.64], [1, 0.7], [0, 0.6]], 'r', "O passadiço, cortando a cena", [0.2, 0.4]), L([[0.18, 0.7], [0.34, 1.0]], 'r', "Um mastro inclinado", [0.35, 0.5], { r: 0.04 }),
        ...[0, 1, 2, 3, 4].map(i => L([[0.8 + 0.03 * i, 0.06 + 0.1 * i], [0.88 + 0.03 * i, 0.06 + 0.1 * i]], 'r', "Uma escada de ferro", [0.4, 0.55], { r: 0.02 })), L([[0.8, 0.06], [0.92, 0.52]], 'r', "Uma escada de ferro", [0.4, 0.55], { r: 0.03 }),
        L([[0.18, 0.72], [1, 0.76]], 'b', "O parapeito do convés superior", [0.45, 0.6], { pal: 'paper', r: 0.025 }), ...up, P([0.42, 0.86], 'b', "Um chapéu de palha", [0.55, 0.66], { r: 0.15, pal: 'paper' })];
    },
    marks: [['gangway', [0.12, 0.66]], ["convés superior", [0.6, 0.96], 'axis'], ['steerage', [0.5, 0.04], 'axis'], ['boater', [0.42, 0.94], 'axis']] });
  // Brancusi's Kiss: two halves of one block, pressed together
  {
    const X = ST.brancusi, g0 = turntable(X, { r: 1.2 });
    const bg = asm('brancusi', g0, { title: work(129).title, sub: `${work(129).medium} · esculpido diretamente` });
    const halves = [-1, 1].map(sx => { const m = part(bg, box(0.48, 1.6, 0.7, 0.06), { pal: 'paper', tone: 'mid', name: sx < 0 ? "A primeira figura, metade do bloco" : "A segunda figura, metade do bloco" }); m.userData.home = null;
      // carved shallowly into each half: the hair line, half of the one shared eye, the lips, the other's arm across the back
      const cut = (w, h, x, y, nm) => part(m, box(w, h, 0.03, 0.01), { pal: 'dark', tone: 'lo', name: nm, pos: [x, y, 0.35] });
      cut(0.4, 0.03, 0, 0.62, "Linha do cabelo, um arco sobre a testa"); cut(0.18, 0.08, -sx * 0.13, 0.44, "Metade do único olho compartilhado"); cut(0.14, 0.03, -sx * 0.14, 0.22, "Lábios, pressionados um contra o outro");
      cut(0.03, 0.6, sx * 0.1, -0.45, "A linha de uma perna"); return { m, sx }; });
    const seam = part(bg, box(0.04, 1.4, 0.72, 0.01), { pal: 'red', tone: 'hi', name: "A linha onde as duas se encontram: lábios, olhos, seios" }); seam.position.set(0, 0.8, 0); seam.userData.home = null;
    const ag = asm('brancusi2', g0, { title: "Os braços", sub: "uma só faixa, envolvendo as duas" });
    part(ag, box(1.04, 0.12, 0.76, 0.02), { pal: 'blue', tone: 'mid', name: "Os braços, envolvendo o bloco", pos: [0, 0.9, 0], ex: [0, 0, 0.5] });
    labels.push(lab("onde se encontram", () => V(X, 2.0, 0)), lab('arms', () => V(X + 0.9, 0.9, 0.5), 'axis'));
    ups.push(s => { const u = U(s, 'brancusi'), gap = 0.4 * (1 - stage(u, 0.1, 0.4)); for (const { m, sx } of halves) m.position.set(sx * (0.25 + gap), 0.8, 0); g0.rotation.y = 0.8 * Math.sin(M.turn(s, 'brancusi')); });
  }

  // Fallingwater, seen from downstream: Bear Run flows under the house and drops over the sandstone ledge toward us; the
  // stone core and chimney rise at the back, anchored in the rock; the reinforced-concrete terraces, each a tray with a
  // rounded parapet, reach out from it in alternate directions: the living-room terrace over the falls, the bedroom
  // terrace to the east, the top terrace above; bands of glass under them
  {
    const X = ST.fallingwater;
    ground(root, { at: [X, -1.2, 0], w: 12, d: 9, name: "O vale de Bear Run" });
    part(root, box(5, 1.2, 3.8, 0.1), { pal: 'base', tone: 'lo', name: "Saliência de arenito", pos: [X - 0.3, -0.6, -0.5] });
    const wg = asm('fallingwater2', root, { title: "Bear Run e suas cachoeiras", sub: "a casa sobre a cachoeira, e não voltada para ela" });
    part(wg, box(2.2, 0.06, 3.8, 0.01), { pal: 'blue', tone: 'mid', name: "O riacho, correndo sob a casa", pos: [X + 0.2, 0.03, -0.5] });
    part(wg, box(2.2, 1.2, 0.06, 0.01), { pal: 'blue', tone: 'mid', name: "A cachoeira", pos: [X + 0.2, -0.6, 1.4] });
    part(wg, box(3.4, 0.06, 2.6, 0.01), { pal: 'blue', tone: 'mid', name: "A poça abaixo da cascata", pos: [X + 0.2, -1.12, 2.7] });
    const drops = Array.from({ length: 8 }, () => { const m = part(wg, new THREE.SphereGeometry(0.06, 8, 6), { pal: 'blue', tone: 'hi', name: "Água" }); m.userData.home = null; return m; });
    part(root, box(0.9, 4.0, 0.9, 0.04), { pal: 'base', tone: 'mid', name: "Chaminé e núcleo de pedra: a âncora da casa", pos: [X - 1.4, 2.0, -1.4] });
    for (const [y, h] of [[0.15, 0.4], [1.05, 0.4], [1.95, 0.4]]) part(root, box(2.6, h, 1.8, 0.02), { pal: 'dark', tone: 'lo', name: "Faixas de vidro, recuadas sob os terraços", pos: [X - 0.2, y + h / 2, -0.5] });
    const tg = asm('fallingwater', root, { title: "Os terraços em balanço", sub: "bandejas de concreto armado, ancoradas em uma das extremidades" });
    // [final centre x, y, z, width, depth, sliding direction (x or z), how far it reaches out]
    const trays = [[0.2, 0.55, 0.6, 3.8, 2.2, 'z', 1.6], [1.0, 1.45, -0.2, 3.4, 1.5, 'x', 1.6], [-0.4, 2.35, 0.1, 2.0, 1.5, 'z', 1.0]].slice(0, M.FALLING.terraces)
      .map(([x, y, z, w, d, dir, out], i) => { const m = part(tg, box(w, 0.32, d, 0.12), { pal: 'red', tone: 'hi', name: "Terraço em balanço: uma bandeja de concreto com parapeito arredondado" }); m.userData.home = null; return { m, x, y, z, w, d, dir, out, i }; });
    labels.push(lab('cantilevers', () => V(X + 1.8, 2.6, 1)), lab('waterfall', () => V(X + 1.6, -0.8, 1.8), 'axis'), lab('chimney', () => V(X - 1.4, 4.4, -1.4), 'axis'));
    ups.push(s => { const u = U(s, 'fallingwater');
      for (const t of trays) { const e = stage(u, 0.08 + 0.15 * t.i, 0.25 + 0.15 * t.i), back = (1 - e) * t.out / 2, k = Math.max(1 - (1 - e) * t.out / (t.dir === 'z' ? t.d : t.w), 0.15);
        t.m.position.set(X + t.x - (t.dir === 'x' ? back : 0), t.y, t.z - (t.dir === 'z' ? back : 0)); t.m.scale.set(t.dir === 'x' ? k : 1, 1, t.dir === 'z' ? k : 1); }
      drops.forEach((m, i) => { const f = M.frac(u * 4 + i / 8), z = -2.2 + 3.6 * Math.min(f / 0.7, 1), y = f < 0.7 ? 0.08 : 0.08 - 1.2 * (f - 0.7) / 0.3; m.position.set(X - 0.6 + 0.25 * (i % 6), y, z); }); });
  }
  // Seagram: the plaza and its pools, the tower set back, the bronze mullions running up its face
  {
    const X = ST.seagram, F = M.SEAGRAM.floors, FH = 0.19, Wd = 3.6, D = 2.0, back = 3.2;
    part(root, box(9, 0.12, 8, 0.02), { pal: 'base', tone: 'lo', name: "A praça de granito", pos: [X, 0.06, 0] });
    const pg = asm('seagram2', root, { title: "A praça", sub: `a torre recuada cerca de ${M.SEAGRAM.back} m da Park Avenue` });
    for (const sx of [-1, 1]) part(pg, box(2.4, 0.05, 1.4, 0.01), { pal: 'blue', tone: 'mid', name: "Espelho d’água", pos: [X + sx * 2.4, 0.14, 2.2] });
    const st = rod(pg, { r: 0.05, pal: 'blue', name: `Recuo: cerca de ${M.SEAGRAM.back} m de praça aberta` }); setRod(st, V(X + 4.2, 0.2, 3.9), V(X + 4.2, 0.2, 3.9 - back));
    const ave = rod(root, { r: 0.04, pal: 'ink', name: "Park Avenue (o alinhamento da rua)" }); setRod(ave, V(X - 4.5, 0.15, 4.0), V(X + 4.5, 0.15, 4.0));
    const tower = clear(part(root, box(Wd, 1, D, 0.01), { pal: 'dark', tone: 'mid', name: "Parede-cortina de vidro" }), 0.85); tower.userData.home = null;
    const mg = asm('seagram', root, { title: "Os montantes de bronze", sub: "Vigas em I na fachada: mostram a estrutura, mas não sustentam nada" });
    const mul = Array.from({ length: 13 }, (_, i) => { const m = part(mg, box(0.05, 1, 0.08, 0.01), { pal: 'red', tone: 'hi', name: "Montante de bronze em viga I" }); m.userData.home = null; return { m, x: X - Wd / 2 + Wd * i / 12 }; });
    let h = 0;
    labels.push(lab("montantes de bronze", () => V(X + Wd / 2 + 0.6, Math.max(h * 0.8, 1), 0.9 - back)), lab('plaza', () => V(X - 2.4, 0.6, 2.8), 'axis'), lab("Park Avenue", () => V(X - 3.6, 0.4, 4.4), 'axis'));
    ups.push(s => { const u = U(s, 'seagram'); h = F * FH * stage(u, 0.08, 0.6) + 0.01; tower.scale.y = h; tower.position.set(X, 0.12 + h / 2, -back + 0.9); for (const { m, x } of mul) { m.scale.y = h; m.position.set(x, 0.12 + h / 2, -back + 0.9 + D / 2 + 0.04); } });
  }

  // Marilyn Diptych: 25 colour images and 25 black-and-white ones, fading
  {
    const X = ST.marilyn, S = M.MARILYN.side, cw = 0.5, gap = 0.06;
    const rg = asm('marilyn', root, { title: "O painel colorido", sub: `${M.MARILYN.per} rostos serigrafados, com a cor aplicada em blocos chapados` });
    const bg = asm('marilyn2', root, { title: "O painel em preto e branco", sub: `${M.MARILYN.per} rostos, com a tinta rareando e desbotando` });
    const fades = [];
    for (const side of [-1, 1]) for (let i = 0; i < S; i++) for (let j = 0; j < S; j++) {
      const x = X + side * (S * (cw + gap) / 2 + 0.2) + (i - (S - 1) / 2) * (cw + gap), y = 0.4 + j * (cw * 1.3 + gap) + cw * 0.65;
      const m = part(side < 0 ? rg : bg, box(cw, cw * 1.3, 0.05, 0.01), { pal: side < 0 ? 'red' : 'blue', tone: 'mid', name: side < 0 ? "Marilyn, em cores" : "Marilyn, em preto e branco", pos: [x, y, 0], ex: [0, 0, side < 0 ? 0.4 : 0.6] });
      if (side > 0) { clear(m, 1); fades.push({ m, k: rand(), i }); }
    }
    labels.push(lab('colour', () => V(X - 1.9, 4.8, 0)), lab("preto e branco, desbotando", () => V(X + 1.9, 4.8, 0), 'axis'));
    ups.push(s => { const u = U(s, 'marilyn'); for (const f of fades) opaq(f.m, 1 - 0.85 * smooth(0, 1, Math.sin(Math.PI * u) * (0.4 + f.k + 0.15 * f.i))); });
  }

  {
    seed = 3; const its = [B([0.0, 0.0, 1, 1], 'o', "Tela de algodão crua, sem imprimação, estendida no chão", [0, 0.05], { pal: 'paper', depth: 0.02 })];
    for (let i = 0; i < 9; i++) { const u0 = 0.15 + 0.5 * rand(), v0 = 0.15 + 0.5 * rand(); its.push(B([u0, v0, u0 + 0.15 + 0.15 * rand(), v0 + 0.15 + 0.15 * rand()], 'b', "Acrílico diluído, embebido na tela: uma mancha, não uma camada", [0.25 + 0.05 * i, 0.4 + 0.05 * i], { rz: rand() - 0.5, depth: 0.02 })); }
    const by = flat('bay', { n: 149, lay: true, red: { title: "O vazamento", sub: "tinta diluída derramada de uma lata" }, blue: { title: "A mancha", sub: "cor embebida na trama" }, items: its,
      marks: [['stain', [0.5, 0.55], 'axis'], ["tela crua", [0.08, 0.95], 'axis']] });
    const pour = rod(by.G.r, { r: 0.05, pal: 'red', name: "Tinta derramada sobre a tela" });
    const can = part(by.G.r, cyl(0.25, 0.4, 16), { pal: 'red', tone: 'hi', name: "Lata de acrílico diluído" }); can.userData.home = null;
    labels.push(lab('pour', () => can.position.clone().add(V(0, 0.5, 0))));
    ups.push(s => { const u = U(s, 'bay'), p = by.pan.P(0.3 + 0.4 * u, 0.4 + 0.2 * Math.sin(TAU * u), 0.1); can.position.copy(p).add(V(0.3, 1.8, 0)); setRod(pour, can.position.clone().add(V(-0.2, -0.1, 0)), p); });
  }

  // ---------- 4.4 ----------
  // The Two Fridas: two seated Fridas hand in hand on a bench, under a stormy sky. At the left the European Frida in a
  // white lace dress, her heart cut open, a hemostat clamping the vein that drips onto her skirt; at the right the
  // Mexican Frida in a Tehuana blouse and skirt, her heart whole, holding a tiny portrait of Diego; one vein joins them
  flat('fridas', { n: 140, red: { title: "A veia compartilhada", sub: "um coração, dois corações, um só sangue" }, blue: { title: "o retrato de Diego", sub: "segurada pela Frida mexicana" },
    items: ({ ov }) => [B([0, 0.4, 1, 1], 'o', "Um céu tempestuoso", [0, 0.1], { pal: 'dark' }), B([0.04, 0, 0.96, 0.08], 'o', "O banco", [0, 0.1], { pal: 'base' }),
      Y([[0.06, 0.02], [0.12, 0.4], [0.2, 0.62], [0.26, 0.66], [0.38, 0.66], [0.42, 0.56], [0.44, 0.36], [0.48, 0.02]], 'o', "A Frida europeia, com um vestido vitoriano branco de renda", [0.02, 0.15], { pal: 'paper' }),
      Y([[0.52, 0.02], [0.56, 0.36], [0.58, 0.56], [0.62, 0.66], [0.74, 0.66], [0.8, 0.6], [0.86, 0.4], [0.94, 0.02]], 'o', "A Frida mexicana, com saia e blusa de tehuana", [0.02, 0.15], { pal: 'base' }),
      Y(ov(0.31, 0.74, 0.2, 0.25), 'o', "Seu rosto, olhando para fora", [0.04, 0.17], { pal: 'paper' }), Y(ov(0.69, 0.74, 0.2, 0.25), 'o', "Seu rosto, olhando para fora", [0.04, 0.17], { pal: 'paper' }),
      L([[0.4, 0.36], [0.5, 0.32], [0.6, 0.36]], 'o', "Suas mãos unidas", [0.08, 0.2], { pal: 'paper', r: 0.05 }),
      Y(ov(0.31, 0.56, 0.2, 0.22), 'r', "Seu coração, aberto", [0.2, 0.3]), Y(ov(0.69, 0.56, 0.2, 0.22), 'r', "Seu coração, inteiro", [0.2, 0.3]),
      L([[0.31, 0.56], [0.42, 0.66], [0.58, 0.66], [0.69, 0.56]], 'r', "A veia que une os corações das duas", [0.35, 0.5]), L([[0.31, 0.56], [0.36, 0.4], [0.3, 0.24], [0.26, 0.2]], 'r', "A veia, cortada e pinçada com uma pinça hemostática, pingando no vestido dela", [0.45, 0.6]),
      ...[[0.26, 0.16], [0.24, 0.1], [0.28, 0.08]].map(p => P(p, 'r', "Gotas de sangue no vestido branco", [0.55, 0.65], { r: 0.05 })),
      B([0.64, 0.3, 0.7, 0.4], 'b', "Um pequeno retrato de Diego Rivera quando criança", [0.5, 0.62])],
    marks: [["veia compartilhada", [0.5, 0.74]], ["Diego", [0.67, 0.26], 'axis'], ["vestido europeu", [0.2, 0.9], 'axis'], ["vestido de tehuana", [0.8, 0.9], 'axis'], ['hemostat', [0.22, 0.24], 'axis']] });
  // Narcissus Garden: the field of mirror balls on the lawn, the artist among them, her sign
  {
    const X = ST.narcissus, n = M.NARCISSUS.balls, cols = 50;
    ground(root, { at: [X, 0, 0], w: 12, d: 8, name: "O gramado diante do Pavilhão Italiano" });
    const geo = new THREE.SphereGeometry(0.075, 10, 8), bm = new THREE.InstancedMesh(geo, shadeMat('blue'), n);
    bm.userData = { tone: TONE.mid, baseTone: TONE.mid, part: `${M.NARCISSUS.balls.toLocaleString('en-US')} bolas espelhadas`, home: null, ex: V() };
    const bgA = asm('narcissus2', root, { title: "As bolas espelhadas", sub: `${M.NARCISSUS.balls.toLocaleString('en-US')} delas, cada uma refletindo o espectador` }); bgA.add(bm);
    const Mx = new THREE.Matrix4(), Pp = V(), Qq = new THREE.Quaternion(), Ss = V(1, 1, 1);
    const at = k => [X - 4.5 + 9 * (k % cols) / (cols - 1), -2.3 + 4.6 * Math.floor(k / cols) / (n / cols - 1)];
    const fg = asm('narcissus', root, { title: "A artista e sua placa", sub: `“Seu narcisismo à venda”: ${M.NARCISSUS.lire.toLocaleString('en-US')} liras cada bola` });
    const k = mannequin(fg, { at: [X + 0.5, 0, 3.0], s: 1.8, pal: 'red', name: "Kusama, de quimono" }); pose(k, { armR: 0.6, foreR: 0.8 });
    part(fg, box(1.4, 0.5, 0.05, 0.01), { pal: 'red', tone: 'mid', name: "Placa: JARDIM DE NARCISO, KUSAMA", pos: [X - 1.3, 0.9, 3.0] });
    part(fg, cyl(0.03, 0.7, 8), { pal: 'dark', tone: 'mid', name: "Poste de sinalização", pos: [X - 1.3, 0.35, 3.0] });
    labels.push(lab("Seu narcisismo à venda", () => V(X - 1.3, 1.5, 3.0)), lab("bolas espelhadas", () => V(X + 4.4, 0.5, -2.6), 'axis'));
    ups.push(s => { const u = U(s, 'narcissus'); for (let i = 0; i < n; i++) { const [x, z] = at(i), d = Math.hypot(x - X - 0.5, z - 3.0); Pp.set(x, 0.075 + 0.05 * Math.max(0, Math.sin(TAU * (2 * u) - d * 1.2)), z); Mx.compose(Pp, Qq, Ss); bm.setMatrixAt(i, Mx); } bm.instanceMatrix.needsUpdate = true; k.group.rotation.y = 0.6 * Math.sin(TAU * u); });
  }

  // Spiral Jetty: the coil of rock from the shore, and the lake rising over it and falling away
  {
    const X = ST.jetty, NR = 170;
    part(root, box(4, 0.3, 9, 0.05), { pal: 'base', tone: 'lo', name: "A margem em Rozel Point", pos: [X - 7, 0.05, 0] });
    part(root, box(14, 0.06, 10, 0.02), { pal: 'board', tone: 'faint', name: "O leito do lago", pos: [X, -0.3, 0] });
    const jg = asm('jetty', root, { title: work(151).title, sub: `cerca de ${M.JETTY.ft.toLocaleString('en-US')} ft de rocha, enrolada no sentido anti-horário` });
    for (let i = 0; i < NR; i++) {
      const t = i / (NR - 1); let x, z;
      if (t < 0.22) { x = X - 5 + 3.0 * t / 0.22; z = 2.4; } else { const v = (t - 0.22) / 0.78, a = Math.PI / 2 + TAU * 1.6 * v, r = 2.4 - 2.0 * v; x = X - 2 + r * Math.cos(a); z = r * Math.sin(a); }
      part(jg, box(0.3, 0.22, 0.3, 0.05), { pal: 'red', tone: 'mid', name: "Rocha basáltica e terra", pos: [x, 0.0, z], rot: [0, 7 * i, 0] });
    }
    const wg = asm('jetty2', root, { title: "O Grande Lago Salgado", sub: "maré alta afoga o ancoradouro; maré baixa o deixa branco de sal" });
    const lake = clear(part(wg, box(13.6, 0.4, 9.6, 0.02), { pal: 'blue', tone: 'lo', name: "O lago (seu nível sobe e desce ao longo dos anos)" }), 0.55); lake.userData.home = null;
    let lv = 0;
    labels.push(lab("a espiral", () => V(X - 2, 0.6, -2.8)), lab('shore', () => V(X - 7, 0.6, -3.8), 'axis'), { ...lab('', () => V(X + 4, 0.6, 4.2), 'board'), text: () => lv > 0.6 ? "maré alta: afogado" : lv < 0.25 ? "maré baixa: à mostra" : "o lago mudando" });
    ups.push(s => { lv = M.lakeLevel(U(s, 'jetty')); lake.position.set(X, -0.5 + 0.6 * lv, 0); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
