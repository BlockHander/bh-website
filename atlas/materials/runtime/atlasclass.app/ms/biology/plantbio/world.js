// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// A plant's plumbing drawn as paper solids, cut away to show inside. Colour code: blue is water (and the xylem that
// carries it, in the stem section); red is sucrose (and the phloem that carries it). In the root, red is mineral ions;
// in the tonicity scene, red is the red blood cell. Solutes in a bath are ink dots.
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, dot, putAt, bars } from '../kit.js';
import { molecule } from '../molecules.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { plant: 0, xylem: 26, leaf: 52, coh: 78, stem: 104, root: 130, phloem: 156, flow: 182, ton: 208, potato: 234, osm: 260 };

const TAU = 2 * Math.PI;
const { frac, smooth } = M;
let seed = 31337;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });

// many copies of one small solid (water, sucrose, ions): put(x, y, z, s) between begin() and end().
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 6 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// a fade at both ends of a run u ∈ [0, 1]
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// a material of its own that can fade; a double-sided one for open shells
const fadeMat = (pal, op = 1) => { const m = shadeMat(pal, { opacity: 0.999 }); m.uniforms.uOpacity.value = op; return m; };
const dbl = (pal, op = 1) => { const m = (op < 1 ? fadeMat(pal, op) : shadeMat(pal).clone()); m.side = THREE.DoubleSide; return m; };
// a polyline walked by arc length: u ∈ [0, 1] → a point on it
function path(pts) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const T = L[L.length - 1];
  return (u, out = V()) => {
    const d = M.clamp01(u) * T; let i = 0;
    while (i < pts.length - 2 && L[i + 1] < d) i++;
    return out.copy(pts[i]).lerp(pts[i + 1], (d - L[i]) / (L[i + 1] - L[i] || 1));
  };
}
const P = (...a) => V(...a);
// the back half of an open tube along y (a cut-away vessel): the camera looks in from +z
const halfTube = (r, h) => new THREE.CylinderGeometry(r, r, h, 40, 1, true, Math.PI / 2, Math.PI);
// a ring sector in the xy plane, extruded `depth` along +z (tissues in a transverse section)
function sector(r0, r1, a0, a1, depth) {
  const s = new THREE.Shape(); s.absarc(0, 0, r1, a0, a1, false);
  if (r0 > 0) s.absarc(0, 0, r0, a1, a0, true); else s.lineTo(0, 0);
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 32 });
}
const dotGeo = new THREE.SphereGeometry(0.11, 12, 8), bigDot = new THREE.SphereGeometry(0.15, 14, 10), tiny = new THREE.SphereGeometry(0.07, 8, 6);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- opener: a plant; water rises in the xylem, sucrose runs from a leaf to the root and to a bud ----------
  {
    const X = ST.plant, XX = X - 0.22, XP = X + 0.22;
    part(root, box(10, 0.05, 4, 0.01), { pal: 'board', tone: 'faint', pos: [X, -1.25, 0] });
    const sg = asm('stem', root, { title: "Batang", sub: "xilem dan floem bersebelahan, dalam berkas vaskular" });
    part(sg, cyl(0.55, 6.1, 40), { pal: 'paper', tone: 'lo', name: "Batang", mat: fadeMat('paper', 0.32), pos: [X, 1.8, 0] });
    part(sg, cyl(0.12, 6.0, 20), { pal: 'base', tone: 'mid', name: "Xilem", pos: [XX, 1.8, 0] });
    part(sg, cyl(0.12, 6.0, 20), { pal: 'base', tone: 'mid', name: "Floem", pos: [XP, 1.8, 0] });
    const lg = asm('leaves', root, { title: "Daun-daun", sub: "tempat air keluar dan gula dibuat: satu sumber" });
    const leaf = new THREE.SphereGeometry(1, 40, 16);
    [[X - 1.75, 3.75, 0.35], [X + 1.75, 2.6, -0.35]].forEach(([x, y, a]) => { const m = part(lg, leaf, { pal: 'paper', tone: 'mid', name: "Daun", pos: [x, y, 0], rot: [0.25, 0, a] }); m.scale.set(1.5, 0.09, 0.75); });
    const bud = asm('bud', root, { title: "Sebuah tunas yang sedang tumbuh", sub: "sebuah sink: ia menggunakan gula yang tidak dapat dihasilkannya" });
    part(bud, new THREE.SphereGeometry(0.4, 28, 18), { pal: 'base', tone: 'mid', name: "Tunas", pos: [X, 5.15, 0] });
    const rg = asm('roots', root, { title: "Akar", sub: "menyerap air dan ion; sink bagi gula" });
    for (const pts of [[[X, -1.2, 0], [X + 0.1, -2.6, 0], [X - 0.1, -4.2, 0]], [[X, -1.6, 0], [X + 1.0, -2.6, 0.2], [X + 1.4, -3.6, 0.3]], [[X, -1.9, 0], [X - 1.1, -2.8, -0.2], [X - 1.7, -3.5, -0.2]]])
      part(rg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p))), 30, 0.13, 10), { pal: 'base', tone: 'mid', name: "Akar" });
    const wg = asm('water', root, { title: "Air", sub: "tanah → akar → xilem → daun → udara" });
    const sug = asm('sugar', root, { title: "Sukrosa", sub: "dalam floem, daripada sumber ke sink" });
    const water = swarm(wg, dotGeo, M.PLANT.water, { pal: 'blue', tone: 'hi', name: "Air", o: [X, 1, 0], r: 6 });
    const sugar = swarm(sug, dotGeo, M.PLANT.sugar, { pal: 'red', tone: 'hi', name: "Sukrosa", o: [X, 1, 0], r: 6 });
    const wPath = path([P(X + 1.5, -3.7, 0.3), P(X + 1.0, -2.6, 0.2), P(XX, -1.4, 0.1), P(XX, 3.3, 0.1), P(X - 1.3, 3.65, 0.2), P(X - 2.3, 4.6, 0.8)]);
    const down = path([P(X + 1.6, 2.65, 0.1), P(XP, 2.35, 0.1), P(XP, -1.6, 0.1), P(X + 1.0, -2.6, 0.2), P(X + 1.35, -3.5, 0.3)]);
    const upP = path([P(X + 1.6, 2.65, 0.1), P(XP, 2.75, 0.1), P(XP, 4.6, 0.1), P(X, 5.1, 0.1)]);
    labels.push(mark("xilem: air ke atas", () => V(X - 1.75, 1.0, 0)), mark("floem: sukrosa", () => V(X + 1.75, 1.4, 0)),
      mark("daun: sebuah sumber", () => V(X + 2.3, 3.2, 0)), mark("tunas: sebuah sink", () => V(X + 1.1, 5.4, 0)), mark("akar: sebuah sink", () => V(X - 1.9, -3.9, 0)),
      mark("wap keluar", () => V(X - 3.1, 4.8, 0.8)));
    ups.push(s => {
      water.begin();
      for (let k = 0; k < M.PLANT.water; k++) { const u = M.plantU(s.c, k, M.PLANT.water); wPath(u, T1); water.put(T1.x, T1.y, T1.z, ends(u, 0.06)); }
      water.end(); sugar.begin();
      for (let k = 0; k < M.PLANT.sugar; k++) { const u = M.plantU(s.c, k, M.PLANT.sugar); (k % 3 === 2 ? upP : down)(u, T1); sugar.put(T1.x, T1.y, T1.z, ends(u, 0.08)); }
      sugar.end();
    });
  }

  // ---------- B3.2 a xylem vessel, cut open: lignin rings, pits, no end walls; the water column inside ----------
  {
    const X = ST.xylem, R = 1.1, h = 2.2, n = M.XYL.elements, H = n * h, y0 = -H / 2;
    const vg = asm('vessel', root, { title: "Salur xilem", sub: "sel mati bercantum hujung ke hujung menjadi satu tiub" });
    const lg = asm('lignin', root, { title: "Penebalan lignin", sub: "cincin dan lingkaran yang menghalang dinding runtuh" });
    const eg = asm('endwall', root, { title: "Tempat dinding hujung dahulu", sub: "larut: satu tiub yang berterusan" });
    const pg = asm('pits', root, { title: "Liang", sub: "petak nipis tanpa lignin: air melalui ke sisi" });
    const ring = new THREE.TorusGeometry(R, 0.055, 8, 56), rim = new THREE.TorusGeometry(R, 0.13, 10, 56), pit = new THREE.CircleGeometry(0.16, 20);
    for (let e = 0; e < n; e++) {
      const yc = y0 + h * (e + 0.5);
      part(vg, halfTube(R, h - 0.02), { pal: 'paper', tone: 'mid', name: "Dinding salur (selulosa)", mat: dbl('paper'), pos: [X, yc, 0], ex: [0, 0, -0.6] });
      for (let k = 1; k < M.XYL.rings; k++) part(lg, ring, { pal: 'dark', tone: 'mid', name: "Cincin lignin", pos: [X, yc - h / 2 + h * k / M.XYL.rings, 0], rot: [Math.PI / 2, 0, 0] });
      if (e) part(eg, rim, { pal: 'ink', tone: 'mid', name: "Sisa dinding hujung", pos: [X, yc - h / 2, 0], rot: [Math.PI / 2, 0, 0] });
      for (const [a, dy] of [[-0.9, 0.48], [0.25, -0.45], [1.05, 0.15], [-0.2, 0.75]]) {
        const ang = Math.PI + a * 0.9, m = part(pg, pit, { pal: 'dark', tone: 'mid', name: "Lubang", mat: dbl('dark'), pos: [X + 0.99 * R * Math.sin(ang), yc + dy * 0.6, 0.99 * R * Math.cos(ang)] });
        m.lookAt(X, yc + dy * 0.6, 0);
      }
    }
    const cg = asm('column', root, { title: "Turus air", sub: "tidak putus, ditarik naik dari atas" });
    const rows = 10, per = 6, col = swarm(cg, bigDot, rows * per, { pal: 'blue', tone: 'hi', name: "Air", o: [X, 0, 0], r: 4 });
    const offs = Array.from({ length: rows * per }, (_, k) => [(rand() * 2 - 1) * 0.7, (rand() * 2 - 1) * 0.18, (rand() * 2 - 1) * 0.6]);
    const ag = asm('flowup', root, { title: "Aliran", sub: "ke atas, ke arah daun" });
    const up = arrow(ag, 'blue', { name: "Air bergerak ke atas" }); setArrow(up, V(X + 2.0, -1.6, 0), V(0, 3.4, 0));
    labels.push(mark("cincin lignin", () => V(X - 2.3, 2.3, 0)), mark('pits', () => V(X - 2.1, -0.4, 0)), mark("tiada dinding hujung", () => V(X + 2.35, -1.1 + 0.0, 0)),
      mark('water', () => V(X + 2.5, 1.9, 0)));
    ups.push(s => {
      const u = frac(s.c / M.XYL.run);
      col.begin();
      for (let k = 0; k < rows * per; k++) {
        const f = frac((Math.floor(k / per) + u * M.XYL.rise) / rows), o = offs[k];
        col.put(X + o[0], y0 + 0.15 + (H - 0.3) * f + o[1], o[2], ends(f, 0.06));
      }
      col.end();
    });
  }

  // ---------- B3.2 a leaf in section: water evaporates in the air spaces and diffuses out of a stoma ----------
  {
    const X = ST.leaf, W = 10.4, D = 2.6, sx = X + 1.2;
    const ep = asm('epid', root, { title: "Epidermis dan kutikel", sub: "berlilin dan kalis air: air keluar melalui stoma" });
    for (let i = 0; i < 13; i++) part(ep, box(0.78, 0.42, D, 0.08), { pal: 'paper', tone: 'mid', name: "Epidermis atas", pos: [X - W / 2 + 0.4 + i * 0.8, 1.75, 0], ex: [0, 0.6, 0] });
    for (let i = 0; i < 13; i++) { const x = X - W / 2 + 0.4 + i * 0.8; if (Math.abs(x - sx) < 0.7) continue; part(ep, box(0.78, 0.36, D, 0.08), { pal: 'paper', tone: 'mid', name: "Epidermis bawah", pos: [x, -1.65, 0], ex: [0, -0.6, 0] }); }
    part(ep, box(W, 0.06, D, 0.02), { pal: 'dark', tone: 'lo', name: "Kutikel berlilin", pos: [X, 2.0, 0], ex: [0, 0.9, 0] });
    const pal = asm('palisade', root, { title: "Mesofil palisad", sub: "sel tinggi yang penuh dengan kloroplas" });
    const cap = new THREE.CapsuleGeometry(0.3, 0.75, 6, 16);
    for (let i = 0; i < 15; i++) for (const z of [-0.65, 0.65]) part(pal, cap, { pal: 'base', tone: 'mid', name: "Sel palisad", pos: [X - W / 2 + 0.5 + i * 0.67, 0.95, z] });
    const sp = asm('spongy', root, { title: "Mesofil berspan", sub: "sel longgar, dinding lembap, ruang udara di antaranya" });
    const spongy = [];
    for (let i = 0; i < 12; i++) for (const z of [-0.6, 0.6]) {
      const x = X - W / 2 + 0.6 + i * 0.85 + (rand() - 0.5) * 0.3, y = -0.45 + (i % 2 ? 0.3 : -0.25) + (rand() - 0.5) * 0.2;
      if (Math.abs(x - sx) < 0.6 && y < -0.3) continue;
      spongy.push(V(x, y, z));
      part(sp, new THREE.SphereGeometry(0.4 + rand() * 0.1, 20, 14), { pal: 'paper', tone: 'mid', name: "Sel mesofil berspan", pos: [x, y, z] });
    }
    const vn = asm('vein', root, { title: "Satu urat", sub: "xilem membawa air masuk" });
    const veinX = X - 2.9;
    part(vn, cyl(0.5, D, 32), { pal: 'base', tone: 'mid', name: "Berkas vaskular", pos: [veinX, -0.35, 0], rot: [Math.PI / 2, 0, 0] });
    part(vn, cyl(0.24, D + 0.04, 24), { pal: 'blue', tone: 'mid', name: "Xilem", pos: [veinX, -0.2, 0], rot: [Math.PI / 2, 0, 0] });
    const st = asm('stoma', root, { title: "Sebuah stoma", sub: "liang di antara dua sel pengawal" });
    const gcap = new THREE.CapsuleGeometry(0.22, 0.9, 6, 16);
    const guards = [-1, 1].map(sg => { const m = part(st, gcap, { pal: 'base', tone: 'hi', name: "Sel pengawal", pos: [sx + sg * 0.42, -1.65, 0], rot: [Math.PI / 2, 0, 0] }); m.userData.home = null; return { m, sg }; });
    const vg = asm('vapor', root, { title: "Wap air", sub: "tersejat daripada dinding sel, meresap keluar" });
    const vapor = swarm(vg, dotGeo, M.LEAF.vapor * 2, { pal: 'blue', tone: 'hi', name: "Air", o: [X, -1, 0], r: 6 });
    const paths = Array.from({ length: M.LEAF.vapor }, (_, k) => {
      const c = spongy[(k * 5 + 3) % spongy.length], z = (rand() - 0.5) * 1.2, ox = (rand() - 0.5) * 2.4, oz = (rand() - 0.5) * 1.6;
      return path([P(veinX + 0.4, -0.2, z * 0.6), P(c.x, c.y - 0.42, c.z), P(sx + (rand() - 0.5) * 0.4, -1.1, z * 0.3), P(sx, -1.7, 0), P(sx + ox * 0.4, -2.6, oz * 0.4), P(sx + ox, -3.6, oz)]);
    });
    labels.push(mark('cuticle', () => V(X - W / 2 - 0.6, 2.05, 0)), mark('palisade', () => V(X - W / 2 - 0.7, 0.95, 0)),
      mark("mesofil berspan", () => V(X + W / 2 + 0.9, -0.4, 0)), mark("ruang udara", () => V(sx - 0.8, -1.0, 1.35)), mark('xylem', () => V(veinX, 0.1, D / 2 + 0.3)),
      mark('stoma', () => V(sx + 1.2, -2.15, 0.5)), mark("wap air", () => V(sx - 2.0, -3.3, 0)));
    ups.push(s => {
      const u0 = s.c / M.LEAF.run;
      const open = 0.75 + 0.25 * Math.cos(TAU * u0);
      guards.forEach(({ m, sg }) => m.position.set(sx + sg * (0.3 + 0.14 * open), -1.65, 0));
      vapor.begin();
      paths.forEach((p, k) => { for (const j of [0, 1]) { const u = frac(u0 + (k + j * 0.5 * M.LEAF.vapor) / M.LEAF.vapor / 2 + k * 0.03); p(u, T1); vapor.put(T1.x, T1.y, T1.z, ends(u, 0.07)); } });
      vapor.end();
    });
  }

  // ---------- B3.2 cohesion–tension: a chain of water molecules pulled up a vessel; Ψ falling soil → leaf ----------
  {
    const X = ST.coh, TX = X - 3.6, H = M.COH.n * M.COH.d, y0 = -H / 2;
    const tg = asm('ctube', root, { title: "Salur xilem", sub: "dinding berlignin menahan tarikan ke dalam" });
    part(tg, halfTube(0.8, H + 0.4), { pal: 'paper', tone: 'mid', name: "Dinding salur", mat: dbl('paper'), pos: [TX, 0, 0] });
    for (let k = 0; k < 9; k++) part(tg, new THREE.TorusGeometry(0.8, 0.045, 8, 48), { pal: 'dark', tone: 'mid', name: "Cincin lignin", pos: [TX, y0 + (k + 0.5) * (H + 0.4) / 9 - 0.2, 0], rot: [Math.PI / 2, 0, 0] });
    const cg = asm('chain', root, { title: "Kohesi", sub: "ikatan hidrogen memegang setiap molekul kepada yang seterusnya" });
    const mols = Array.from({ length: M.COH.n }, (_, k) => {
      const g = molecule(cg, { atoms: [['O', 0, 0], ['H', 0.76, 0.59], ['H', -0.76, 0.59]], bonds: [[0, 1], [0, 2]], unit: 0.42, stick: true, name: "Molekul air" }).group;
      // the hydrogen bond to the molecule below: a row of blue beads from this O down to the next one's H
      for (let j = 1; j <= 3; j++) part(g, tiny, { pal: 'blue', tone: 'hi', name: "Ikatan hidrogen", pos: [0.12 * (k % 2 ? 1 : -1), -0.12 * j - 0.02, 0] });
      g.traverse(o => { if (o.userData) o.userData.home = null; });
      return { g, sgn: k % 2 ? 1 : -1 };
    });
    const ad = asm('adhesion', root, { title: "Adhesi", sub: "air juga membentuk ikatan hidrogen dengan dinding" });
    const adh = [0, 1, 2].map(k => { const a = arrow(ad, 'blue', { name: "Adhesi pada dinding", r: 0.025, head: 0.12, headR: 0.06 }); return a; });
    const pg = asm('pull', root, { title: "Tegangan", sub: "penyejatan di daun menarik lajur ke atas" });
    const pull = arrow(pg, 'red', { name: "Tegangan (tarikan transpirasi)" });
    // Ψ along the path, soil to leaf: bars hanging below zero
    const B = graphBoard(root, { at: [X - 0.4, 2.4, 0], x: [0, 4.2], y: [-1.4, 0], unit: [1.3, 3.3], grid: [0, 0.2], ticks: [1, 0.2] });
    const gg = asm('gradient', root, { title: "Keupayaan air sepanjang laluan", sub: "ia menurun pada setiap langkah: air bergerak menuruni kecerunan" });
    const bs = bars(B, gg, M.PATH.length, { pal: 'blue', name: "Keupayaan air", depth: 0.1 });
    bs.set(M.PATH.map(([, v], i) => [i + 0.28, i + 0.92, v]));
    const walker = dot(gg, { pal: 'red', r: 0.13, name: "Air, bergerak menuruni kecerunan" }); walker.userData.home = null;
    labels.push(...B.tickLabels({ xName: '', yName: "Ψ (MPa)", xTicks: false }),
      ...M.PATH.map(([n], i) => mark(n, () => B.P(i + 0.6, 0).add(V(0.25, 0.35, 0)), 'tick')),
      mark('cohesion', () => V(TX + 1.6, -1.2, 0)), mark('adhesion', () => V(TX - 1.7, 0.6, 0)), mark('tension', () => V(TX + 0.9, H / 2 + 1.2, 0)));
    ups.push(s => {
      const u = frac(s.c / M.COH.run);
      mols.forEach(({ g, sgn }, k) => {
        const f = frac((k + u) / M.COH.n);
        g.position.set(TX + 0.12 * sgn, y0 + H * f, 0.15); g.rotation.set(0, 0, 0.35 * sgn); g.scale.setScalar(Math.max(ends(f, 0.07), 1e-3));
      });
      adh.forEach((a, k) => { const y = y0 + H * frac((2 + 4 * k + u) / M.COH.n); setArrow(a, V(TX - 0.25, y, 0.15), V(-0.45, 0, 0), ends(frac((2 + 4 * k + u) / M.COH.n), 0.1)); });
      setArrow(pull, V(TX, H / 2 + 0.2, 0.15), V(0, 0.9 + 0.15 * Math.sin(TAU * u), 0));
      const w = frac(s.c / (2 * M.COH.run)) * (M.PATH.length - 1), i = Math.min(Math.floor(w), M.PATH.length - 2), t = w - i;
      putAt(B, walker, w + 0.6, M.PATH[i][1] + (M.PATH[i + 1][1] - M.PATH[i][1]) * t, 0.15);
    });
  }

  // ---------- B3.2 a dicot stem, cut across: a ring of vascular bundles; water rises out of the xylem ----------
  {
    const X = ST.stem, D = 3.5, RS = 3.4, nb = M.STEM.bundles, aw = 0.42;
    const flat = g => { g.rotateX(-Math.PI / 2); g.translate(0, -D, 0); return g; };   // the section's face at y = 0
    const cx = asm('cortex', root, { title: "Korteks dan empulur", sub: "tisu pembungkus dan penyimpanan" });
    part(cx, flat(sector(0, RS, 0, TAU, D - 0.02)), { pal: 'paper', tone: 'lo', name: "Korteks dan empulur", pos: [X, 0, 0] });
    const epg = asm('sepid', root, { title: "Epidermis", sub: "lapisan sel yang paling luar" });
    part(epg, flat(sector(RS, RS + 0.18, 0, TAU, D)), { pal: 'base', tone: 'mid', name: "Epidermis", pos: [X, 0.03, 0] });
    const xg = asm('sxylem', root, { title: "Xilem", sub: "bahagian dalam setiap berkas" });
    const pg = asm('sphloem', root, { title: "Floem", sub: "bahagian luar setiap berkas" });
    const cb = asm('cambium', root, { title: "Kambium", sub: "sel yang membahagi di antara keduanya" });
    const mids = [];
    for (let k = 0; k < nb; k++) {
      const a = TAU * k / nb + 0.2, a0 = a - aw / 2, a1 = a + aw / 2, dx = Math.cos(a), dz = -Math.sin(a);
      part(xg, flat(sector(1.55, 2.2, a0, a1, D)), { pal: 'blue', tone: 'mid', name: "Xilem", pos: [X, 0.08, 0], ex: [dx * 0.3, 0.8, dz * 0.3] });
      part(cb, flat(sector(2.2, 2.32, a0 - 0.02, a1 + 0.02, D)), { pal: 'dark', tone: 'mid', name: "Kambium", pos: [X, 0.06, 0], ex: [dx * 0.5, 0.5, dz * 0.5] });
      part(pg, flat(sector(2.32, 2.85, a0 + 0.02, a1 - 0.02, D)), { pal: 'red', tone: 'mid', name: "Floem", pos: [X, 0.08, 0], ex: [dx * 0.8, 0.8, dz * 0.8] });
      mids.push(a);
    }
    const wg = asm('srise', root, { title: "Air dan getah", sub: "air ke atas melalui xilem; hasil ke dua arah dalam floem" });
    const wd = swarm(wg, dotGeo, nb * 3, { pal: 'blue', tone: 'hi', name: "Air", o: [X, 1, 0], r: 5 });
    const sd = swarm(wg, dotGeo, nb * 2, { pal: 'red', tone: 'hi', name: "Sukrosa", o: [X, 1, 0], r: 5 });
    labels.push(mark('xylem', () => V(X + 1.85 * Math.cos(mids[1]), 0.5, -1.85 * Math.sin(mids[1]))), mark('phloem', () => V(X + 2.6 * Math.cos(mids[2]), 0.5, -2.6 * Math.sin(mids[2]))),
      mark('cambium', () => V(X + 3.0 * Math.cos(mids[0] + 0.3), 0.3, -3.0 * Math.sin(mids[0] + 0.3))), mark('pith', () => V(X, 0.25, 0)), mark('cortex', () => V(X + 2.6 * Math.cos(mids[5] + 0.4), 0.25, -2.6 * Math.sin(mids[5] + 0.4))),
      mark('epidermis', () => V(X - RS - 0.9, -0.2, 0.6)));
    ups.push(s => {
      const u = frac(s.c / M.STEM.run);
      wd.begin(); sd.begin();
      mids.forEach((a, k) => {
        for (let j = 0; j < 3; j++) { const f = frac(4 * u + j / 3 + k * 0.17), r = 1.75 + 0.25 * j; wd.put(X + r * Math.cos(a + (j - 1) * 0.1), 0.05 + 1.6 * f, -r * Math.sin(a + (j - 1) * 0.1), ends(f, 0.12)); }
        for (let j = 0; j < 2; j++) { const f = frac(2 * u + j / 2 + k * 0.29), dir = (k + j) % 2 ? 1 : -1, y = dir > 0 ? 0.05 + 1.2 * f : 1.25 - 1.2 * f; sd.put(X + 2.58 * Math.cos(a), y, -2.58 * Math.sin(a), ends(f, 0.15)); }
      });
      wd.end(); sd.end();
    });
  }

  // ---------- B3.2 a dicot root, cut across: ions pumped into the xylem, water following (root pressure) ----------
  {
    const X = ST.root, Y = 0, D = 0.5, ang = 0.5;
    const hg = asm('hair', root, { title: "Rambut akar", sub: "juluran panjang sel epidermis: permukaan lebih luas" });
    part(hg, sector(3.25, 3.5, 0, TAU, D), { pal: 'base', tone: 'mid', name: "Epidermis", pos: [X, Y, -D / 2] });
    const hair = new THREE.CapsuleGeometry(0.16, 2.6, 6, 14); hair.rotateZ(-Math.PI / 2);
    part(hg, hair, { pal: 'base', tone: 'mid', name: "Rambut akar", pos: [X + 4.8 * Math.cos(ang), Y + 4.8 * Math.sin(ang), 0], rot: [0, 0, ang] });
    const cg = asm('rcortex', root, { title: "Korteks", sub: "air dan ion merentasinya melalui dinding dan sel" });
    const cells = swarm(cg, new THREE.SphereGeometry(0.3, 16, 12), 120, { pal: 'paper', tone: 'mid', name: "Sel korteks", o: [X, Y, 0], r: 4 });
    cells.begin();
    for (const r of [1.85, 2.45, 2.95]) { const nn = Math.round(TAU * r / 0.64); for (let k = 0; k < nn; k++) { const a = TAU * (k + (r > 2 ? 0.5 : 0)) / nn; cells.put(X + r * Math.cos(a), Y + r * Math.sin(a), 0); } }
    cells.end();
    const eg = asm('endo', root, { title: "Endodermis", sub: "jalur Casparianya menyebabkan air dan ion melalui selnya" });
    part(eg, sector(1.3, 1.52, 0, TAU, D + 0.06), { pal: 'dark', tone: 'mid', name: "Endodermis (jalur Casparian)", pos: [X, Y, -D / 2 - 0.03] });
    const vg = asm('stele', root, { title: "Xilem dan floem", sub: "xilem berbentuk bintang di tengah, floem di antara lengannya" });
    part(vg, sector(0, 1.3, 0, TAU, D - 0.04), { pal: 'paper', tone: 'lo', name: "Periskel", pos: [X, Y, -D / 2] });
    for (let k = 0; k < 4; k++) part(vg, box(2.3, 0.42, D + 0.08, 0.1), { pal: 'blue', tone: 'mid', name: "Xilem", pos: [X, Y, 0], rot: [0, 0, Math.PI / 4 + (k % 2) * Math.PI / 2], ex: [0, 0, 0.5] });
    for (let k = 0; k < 4; k++) part(vg, new THREE.SphereGeometry(0.22, 16, 12), { pal: 'base', tone: 'mid', name: "Floem", pos: [X + 0.78 * Math.cos(k * Math.PI / 2), Y + 0.78 * Math.sin(k * Math.PI / 2), 0.2] });
    const ig = asm('ions', root, { title: "Ion mineral", sub: "dipam ke dalam xilem melalui pengangkutan aktif" });
    const wgr = asm('rwater', root, { title: "Air", sub: "mengikut ion secara osmosis" });
    const ions = swarm(ig, bigDot, M.ROOT.ions, { pal: 'red', tone: 'hi', name: "Ion mineral", o: [X, Y, 0], r: 7 });
    const wat = swarm(wgr, dotGeo, M.ROOT.water, { pal: 'blue', tone: 'hi', name: "Air", o: [X, Y, 0], r: 7 });
    const tip = V(X + 6.3 * Math.cos(ang), Y + 6.3 * Math.sin(ang), 0.3);
    const xe = V(X + 0.75 * Math.cos(Math.PI / 4), Y + 0.75 * Math.sin(Math.PI / 4), 0.4);
    const iPath = path([tip, V(X + 3.4 * Math.cos(ang), Y + 3.4 * Math.sin(ang), 0.3), V(X + 2.2 * Math.cos(0.75), Y + 2.2 * Math.sin(0.75), 0.4), V(X + 1.4 * Math.cos(0.78), Y + 1.4 * Math.sin(0.78), 0.4), xe]);
    const pr = asm('rpress', root, { title: "Tekanan akar", sub: "air ditolak naik xilem dari bawah" });
    const push = arrow(pr, 'blue', { name: "Tekanan akar" });
    labels.push(mark("rambut akar", () => V(X + 5.2 * Math.cos(ang) + 0.4, Y + 5.2 * Math.sin(ang) + 0.6, 0)), mark('cortex', () => V(X - 2.4, Y - 2.2, 0.4)),
      mark('endodermis', () => V(X - 2.0, Y + 1.0, 0.4)), mark('xylem', () => V(X - 0.5, Y - 0.5, 0.6)), mark('ATP', () => V(X + 1.5, Y + 1.8, 0.5), 'tick'));
    ups.push(s => {
      const u = frac(s.c / M.ROOT.run);
      ions.begin();
      for (let k = 0; k < M.ROOT.ions; k++) { const f = frac(u + k / M.ROOT.ions); iPath(Math.min(f / 0.7, 1), T1); ions.put(T1.x, T1.y, T1.z, ends(f, 0.06) * (f > 0.7 ? 1 - smooth(0.85, 0.95, f) : 1)); }
      ions.end(); wat.begin();
      for (let k = 0; k < M.ROOT.water; k++) { const f = frac(u + k / M.ROOT.water + 0.12); iPath(Math.min(f / 0.8, 1), T1); T1.z -= 0.2; T1.y -= 0.12; wat.put(T1.x, T1.y, T1.z, ends(f, 0.06)); }
      wat.end();
      setArrow(push, V(X, Y, 0.5), V(0, 0, 1.3 + 0.5 * Math.sin(TAU * u)));
    });
  }

  // ---------- B3.2 phloem: sieve tube elements and their companion cells; sap flowing through the sieve plates ----------
  {
    const X = ST.phloem, R = 0.95, h = 2.3, n = 3, H = n * h, y0 = -H / 2, CX = X + 2.0;
    const sg = asm('sieve', root, { title: "Unsur tiub tapis", sub: "hidup, tetapi tiada nukleus dan sedikit organel" });
    const pg = asm('plates', root, { title: "Plat tapis", sub: "dinding hujung dengan liang besar" });
    const cg = asm('companion', root, { title: "Sel rakan", sub: "nukleus dan banyak mitokondria: ia memuatkan sukrosa" });
    const pd = asm('plasmo', root, { title: "Plasmodesmata", sub: "saluran yang menyambung sel rakan ke tiub tapisnya" });
    for (let e = 0; e < n; e++) {
      const yc = y0 + h * (e + 0.5);
      part(sg, halfTube(R, h - 0.04), { pal: 'paper', tone: 'mid', name: "Unsur tiub tapis", mat: dbl('paper'), pos: [X, yc, 0], ex: [0, 0, -0.5] });
      part(cg, box(1.1, h - 0.2, 1.1, 0.2), { pal: 'base', tone: 'mid', name: "Sel rakan", pos: [CX, yc, -0.2], ex: [0.9, 0, 0] });
      part(cg, new THREE.SphereGeometry(0.3, 18, 12), { pal: 'dark', tone: 'mid', name: "Nukleus", pos: [CX + 0.1, yc + 0.3, 0.38], ex: [0.9, 0, 0] });
      for (let j = 0; j < 4; j++) part(cg, new THREE.CapsuleGeometry(0.07, 0.18, 4, 8), { pal: 'ink', tone: 'mid', name: "Mitokondrion", pos: [CX - 0.25 + 0.17 * j, yc - 0.45 - 0.12 * (j % 2), 0.4], rot: [0, 0, 1.2 * j], ex: [0.9, 0, 0] });
      for (const dy of [-0.5, 0, 0.5]) part(pd, cyl(0.045, 0.85, 8), { pal: 'ink', tone: 'mid', name: "Plasmodesma", pos: [X + R * 0.9 + 0.1, yc + dy, -0.2], rot: [0, 0, Math.PI / 2] });
      if (e) {
        part(pg, new THREE.TorusGeometry(R - 0.08, 0.09, 8, 48), { pal: 'dark', tone: 'mid', name: "Plat tapis", pos: [X, yc - h / 2, 0], rot: [Math.PI / 2, 0, 0] });
        for (const [px, pz] of [[0, 0], [0.45, 0.2], [-0.45, 0.2], [0.25, -0.45], [-0.3, -0.4]]) part(pg, new THREE.TorusGeometry(0.17, 0.05, 6, 20), { pal: 'dark', tone: 'mid', name: "Liang tapis", pos: [X + px, yc - h / 2, pz], rot: [Math.PI / 2, 0, 0] });
      }
    }
    const sapG = asm('sap', root, { title: "Getah floem", sub: "sukrosa dalam air, di bawah tekanan" });
    const sap = swarm(sapG, dotGeo, M.PHL.n * 2, { pal: 'red', tone: 'hi', name: "Sukrosa", o: [X, 0, 0], r: 4 });
    const offs = Array.from({ length: M.PHL.n * 2 }, () => [(rand() * 2 - 1) * 0.55, (rand() * 2 - 1) * 0.45, rand() * TAU]);
    const load = swarm(sapG, dotGeo, 3, { pal: 'red', tone: 'hi', name: "Sukrosa, dimuatkan", o: [X, 0, 0], r: 4 });
    labels.push(mark("unsur tiub tapis", () => V(X - 2.6, 1.6, 0)), mark("plat tapis", () => V(X - 2.1, y0 + h + 0.1, 0)), mark("sel rakan", () => V(CX + 1.6, 1.6, 0)),
      mark('plasmodesmata', () => V(CX + 1.5, y0 + 0.3, 0)), mark("getah mengalir", () => V(X - 1.9, y0 + 0.4, 0)));
    ups.push(s => {
      const u = frac(s.c / M.PHL.run);
      sap.begin();
      offs.forEach(([ox, oz, ph], k) => {
        const f = frac((k + 2 * u * M.PHL.n / 8) / (M.PHL.n * 2)), y = y0 + H * (1 - f);
        const m = (y - y0) % h, pinch = 1 - 0.45 * Math.exp(-(m ** 2) / 0.05) - 0.45 * Math.exp(-((m - h) ** 2) / 0.05);
        sap.put(X + ox * pinch + 0.04 * Math.sin(ph + TAU * u), y, oz * pinch + 0.1, ends(f, 0.05));
      });
      sap.end(); load.begin();
      for (let j = 0; j < 3; j++) { const f = frac(u * 2 + j / 3); load.put(CX - 0.1 - (CX - X - 0.1) * f, y0 + 2.5 * h - 0.5 + 0.5 * j, -0.2, ends(f, 0.15)); }
      load.end();
    });
  }

  // ---------- B3.2 translocation: sucrose loaded at a source, mass flow down the phloem, unloaded at a sink ----------
  {
    const X = ST.flow, PX = X - 1.0, XX = X + 1.5, top = 3.1, bot = -3.1;
    const so = asm('source', root, { title: "Sumber", sub: "daun yang membuat gula (atau organ simpanan yang melepaskannya)" });
    part(so, box(2.4, 1.5, 1.4, 0.3), { pal: 'paper', tone: 'mid', name: "Sel sumber (daun)", pos: [X - 3.6, top, 0] });
    const si = asm('sink', root, { title: "Sink", sub: "akar, buah, biji benih atau hujung tumbuh yang menggunakan gula" });
    part(si, box(2.4, 1.5, 1.4, 0.3), { pal: 'paper', tone: 'mid', name: "Sel sink (akar)", pos: [X - 3.6, bot, 0] });
    const ph = asm('phl', root, { title: "Floem", sub: "tekanan tinggi di hujung sumber, rendah di sink" });
    part(ph, cyl(0.5, top - bot + 0.6, 32), { pal: 'paper', tone: 'mid', name: "Tiub tapis", mat: fadeMat('paper', 0.35), pos: [PX, 0, 0] });
    const xy = asm('xyl', root, { title: "Xilem", sub: "air kembali naik melaluinya" });
    part(xy, cyl(0.5, top - bot + 0.6, 32), { pal: 'paper', tone: 'mid', name: "Salur xilem", mat: fadeMat('paper', 0.35), pos: [XX, 0, 0] });
    const sug = asm('sucrose', root, { title: "Sukrosa", sub: "dimuatkan di sumber, dinyahmuat di sink" });
    const fw = asm('fwater', root, { title: "Air", sub: "masuk di sumber, keluar di sink, kembali ke atas melalui xilem" });
    const sd = swarm(sug, bigDot, M.FLOW.sugar, { pal: 'red', tone: 'hi', name: "Sukrosa", o: [X, 0, 0], r: 6 });
    const wd = swarm(fw, dotGeo, M.FLOW.water, { pal: 'blue', tone: 'hi', name: "Air", o: [X, 0, 0], r: 6 });
    const sPath = path([P(X - 4.2, top, 0.4), P(PX, top - 0.1, 0.2), P(PX, bot + 0.1, 0.2), P(X - 4.2, bot, 0.4)]);
    const wLoop = path([P(XX, bot, 0.1), P(XX, top, 0.1), P(PX, top, -0.15), P(PX, bot, -0.15), P(XX, bot, 0.1)]);
    const mf = asm('massflow', root, { title: "Aliran jisim", sub: "seluruh hasil bergerak, daripada tekanan tinggi ke rendah" });
    const flowA = arrow(mf, 'dark', { name: "Aliran jisim" });
    const upA = arrow(mf, 'blue', { name: "Air kembali naik xilem", r: 0.03 });
    labels.push(mark('source', () => V(X - 3.6, top + 1.2, 0)), mark('sink', () => V(X - 3.6, bot - 1.2, 0)),
      mark('phloem', () => V(PX, top + 0.9, 0)), mark('xylem', () => V(XX, top + 0.9, 0)),
      { ...mark('', () => V(X - 0.35, top - 0.6, 0.6), 'tick'), text: () => `Ψ<sub>p</sub> +${M.SRC.psiP} MPa` },
      { ...mark('', () => V(X - 0.35, bot + 0.6, 0.6), 'tick'), text: () => `Ψ<sub>p</sub> +${M.SNK.psiP} MPa` });
    ups.push(s => {
      const u = frac(s.c / M.FLOW.run);
      sd.begin();
      for (let k = 0; k < M.FLOW.sugar; k++) { const f = frac(u + k / M.FLOW.sugar); sPath(f, T1); sd.put(T1.x, T1.y, T1.z, ends(f, 0.06)); }
      sd.end(); wd.begin();
      for (let k = 0; k < M.FLOW.water; k++) { const f = frac(u + k / M.FLOW.water); wLoop(f, T1); wd.put(T1.x, T1.y, T1.z); }
      wd.end();
      setArrow(flowA, V(PX - 0.95, top - 1.2, 0), V(0, -(top - bot - 2.4), 0));
      setArrow(upA, V(XX + 0.85, bot + 1.2, 0), V(0, top - bot - 2.4, 0));
    });
  }

  // ---------- D2.3 a plant cell and a red blood cell in a bath whose concentration swings ----------
  {
    const X = ST.ton, PCX = X - 2.6, RCX = X + 2.8, [W, H, Dp] = [3.4, 2.6, 1.8], th = 0.16;
    const bg = asm('tbath', root, { title: "Rendaman", sub: "kepekatan zat terlarutnya berayun di atas dan di bawah kepekatan sel" });
    part(bg, box(10.4, 5.6, 3.4, 0.2), { pal: 'paper', tone: 'faint', name: "Takungan", mat: fadeMat('paper', 0.12), pos: [X, 0, 0] });
    const sol = swarm(bg, tiny, 90, { pal: 'ink', tone: 'mid', name: "Zat terlarut", o: [X, 0, 0], r: 6 });
    const spots = Array.from({ length: 90 }, () => { let p; do p = [X + (rand() - 0.5) * 9.8, (rand() - 0.5) * 5.0, (rand() - 0.5) * 3.0]; while (Math.abs(p[0] - PCX) < W / 2 + 0.2 && Math.abs(p[1]) < H / 2 + 0.2 || Math.hypot(p[0] - RCX, p[1]) < 2.1); return p; });
    const wg = asm('twall', root, { title: "Dinding sel", sub: "menghalang sel pecah; tekanan terbina terhadapnya" });
    part(wg, box(W, H, th), { pal: 'base', tone: 'mid', name: "Dinding sel", pos: [PCX, 0, -Dp / 2] });
    for (const sx of [-1, 1]) part(wg, box(th, H, Dp), { pal: 'base', tone: 'mid', name: "Dinding sel", pos: [PCX + sx * W / 2, 0, 0] });
    for (const sy of [-1, 1]) part(wg, box(W, th, Dp), { pal: 'base', tone: 'mid', name: "Dinding sel", pos: [PCX, sy * H / 2, 0] });
    const pg = asm('proto', root, { title: "Protoplas", sub: "membran, sitoplasma dan vakuol: ia membengkak atau mengecut" });
    const proto = part(pg, box(1, 1, 1, 0.3), { pal: 'paper', tone: 'mid', name: "Sitoplasma dan membran", mat: fadeMat('paper', 0.6) }); proto.userData.home = null;
    const vac = part(pg, box(1, 1, 1, 0.3), { pal: 'blue', tone: 'mid', name: "Vakuol" }); vac.userData.home = null;
    const rg = asm('rbc', root, { title: "Sel darah merah", sub: "tiada dinding: ia membengkak atau mengecut bersama air" });
    const rbc = part(rg, new THREE.SphereGeometry(1, 40, 24), { pal: 'red', tone: 'mid', name: "Sel darah merah" }); rbc.userData.home = null;
    const ag = asm('tflow', root, { title: "Pergerakan air bersih", sub: "masuk ke dalam sel dalam rendaman hipotonik, keluar dalam rendaman hipertonik" });
    const arA = [arrow(ag, 'blue', { name: "Air" }), arrow(ag, 'blue', { name: "Air" })];
    labels.push(mark("sel tumbuhan", () => V(PCX, H / 2 + 0.55, 0)), mark("sel darah merah", () => V(RCX, 2.0, 0)),
      { ...mark('', () => V(PCX, -H / 2 - 0.55, 0.9)), text: () => M.plantState(lastC) });
    let lastC = 0;
    ups.push(s => {
      const c = s.c; lastC = c;
      const v = M.plantVol(c), k = Math.cbrt(v), ws = [W - 2 * th - 0.04, H - 2 * th - 0.04, Dp - 0.2];
      proto.scale.set(ws[0] * k, ws[1] * k, ws[2] * k); proto.position.set(PCX, 0, 0);
      vac.scale.set(ws[0] * 0.7 * Math.cbrt(v ** 1.6), ws[1] * 0.62 * Math.cbrt(v ** 1.6), ws[2] * 0.62 * Math.cbrt(v ** 1.6)); vac.position.set(PCX, 0, 0.05);
      const rv = Math.cbrt(M.rbcVol(c)); rbc.position.set(RCX, 0, 0); rbc.scale.set(1.25 * rv, 1.25 * rv, 0.45 * rv ** 1.6);
      const nS = Math.round(M.bathC(c) / M.TON.hi * spots.length);
      sol.begin(); for (let i = 0; i < nS; i++) sol.put(...spots[i]); sol.end();
      const flux = M.cellC(c) - M.bathC(c);          // + : water moves in
      const L = Math.min(Math.abs(flux) * 6, 1.3), d = Math.sign(flux);
      setArrow(arA[0], V(PCX + W / 2 + 0.25 + (d > 0 ? L : 0), 1.0, 0.5), V(-d * L, 0, 0), L > 0.08 ? 1 : 0);
      setArrow(arA[1], V(RCX - 1.9 - (d > 0 ? L : 0), -1.2, 0.5), V(d * L, 0, 0), L > 0.08 ? 1 : 0);
    });
  }

  // ---------- D2.3 potato cylinders in a sucrose series: % change in mass, and where it crosses zero ----------
  {
    const X = ST.potato;
    const B = graphBoard(root, { at: [X - 3.2, 0.3, 0], x: [0, 0.7], y: [-16, 14], unit: [8, 0.17], grid: [0.1, 2], ticks: [0.1, 4] });
    const dg = asm('pdata', root, { title: "Data kelas", sub: "min % perubahan jisim bagi setiap kepekatan" });
    M.POT.C.forEach((x, i) => putAt(B, dot(dg, { pal: 'ink', r: 0.09, name: `${x} M: ${M.POT.pct[i] > 0 ? '+' : ''}${M.POT.pct[i]}%` }), x, M.POT.pct[i], 0.06));
    const fg = asm('pfit', root, { title: "Garis penyuaian terbaik", sub: "kuasa dua terkecil melalui tujuh min" });
    curve(B, fg, M.potFit, 0, 0.66, { r: 0.03, pal: 'blue' });
    const xg = asm('pcross', root, { title: "Tempat ia melintasi sifar", sub: "tiada pergerakan bersih air: isotonik dengan tisu" });
    putAt(B, dot(xg, { pal: 'red', r: 0.15, name: "Titik isotonik" }), M.POT_X0, 0, 0.1);
    const cg = asm('cores', root, { title: "Silinder ubi kentang", sub: "lebih panjang dan lebih berat dalam larutan cair, lebih pendek dalam larutan pekat" });
    const cores = M.POT.C.map((x, i) => { const m = part(cg, cyl(0.17, 1, 20), { pal: 'base', tone: 'mid', name: `Silinder dalam ${x} M` }); m.userData.home = null; return { m, x, p: M.POT.pct[i] }; });
    const rd = dot(fg, { pal: 'blue', r: 0.12, name: "Membaca daripada garis" }); rd.userData.home = null;
    labels.push(...B.tickLabels({ xName: "sukrosa (M)", yName: "% perubahan jisim" }),
      mark(`isotonik: ${M.POT_X0.toFixed(2)} M`, () => B.P(M.POT_X0, 0).add(V(0.4, 0.75, 0))), mark("sebelum → selepas direndam", () => V(X + 0.3, 4.75, 0), 'tick'));
    ups.push(s => {
      const g = M.potGrow(s.c);
      cores.forEach(({ m, x, p }) => { const hgt = 1.1 * (1 + 3 * p / 100 * g), q = B.P(x, 0); m.scale.set(1, hgt, 1); m.position.set(q.x, 3.2 + hgt / 2, 0.2); });
      const xr = M.sweep(s.c, 0.05, 0.6, M.POT.run);
      putAt(B, rd, xr, M.potFit(xr), 0.1);
    });
  }

  // ---------- D2.3 water potential: an osmometer whose solution arm has a piston ----------
  {
    const X = ST.osm, LX = X - 1.6, RX = X + 1.6, r = 0.55, yb = -2.2, yt = 2.6, base = 0.4, amp = 1.4;
    const tg = asm('utube', root, { title: "Tiub-U", sub: "dua lengan bercantum di bawah, membran di antaranya" });
    const glass = dbl('paper', 0.22);
    for (const x of [LX, RX]) part(tg, new THREE.CylinderGeometry(r + 0.05, r + 0.05, yt - yb, 40, 1, true), { pal: 'paper', tone: 'lo', name: "Kaca", mat: glass, pos: [x, (yt + yb) / 2, 0] });
    part(tg, new THREE.TorusGeometry(1.6, r + 0.05, 20, 48, Math.PI), { pal: 'paper', tone: 'lo', name: "Kaca", mat: glass, pos: [X, yb, 0], rot: [0, 0, Math.PI] });
    const mg = asm('membrane', root, { title: "Membran separa telap", sub: "air melaluinya; sukrosa tidak boleh" });
    part(mg, cyl(r + 0.02, 0.07, 32), { pal: 'dark', tone: 'hi', name: "Membran", pos: [X, yb - 1.6, 0], rot: [0, 0, Math.PI / 2] });
    const lw = asm('purewater', root, { title: "Air tulen", sub: "Ψ = 0: tiada zat terlarut, tiada tekanan tambahan" });
    const sw = asm('solution', root, { title: `${M.OSM.C} M sukrosa`, sub: "zat terlarut merendahkan Ψ; tekanan omboh menaikkannya" });
    const liq = (g, name) => { const m = part(g, cyl(r, 1, 32), { pal: 'blue', tone: 'lo', name, mat: fadeMat('blue', 0.4) }); m.userData.home = null; return m; };
    const lc = liq(lw, "Air"), rc = liq(sw, "Larutan sukrosa");
    part(lw, new THREE.TorusGeometry(1.6, r, 16, 48, Math.PI), { pal: 'blue', tone: 'lo', name: "Air", mat: fadeMat('blue', 0.4), pos: [X, yb, 0], rot: [0, 0, Math.PI] });
    const sol = swarm(sw, tiny, 26, { pal: 'red', tone: 'mid', name: "Sukrosa", o: [RX, 0, 0], r: 4 });
    const sp = Array.from({ length: 26 }, () => [(rand() - 0.5) * 0.8, rand(), (rand() - 0.5) * 0.8]);
    const pg = asm('piston', root, { title: "Omboh", sub: "keupayaan tekanan Ψp, dikenakan dari luar" });
    const pis = part(pg, cyl(r, 0.16, 32), { pal: 'dark', tone: 'hi', name: "Omboh" }); pis.userData.home = null;
    const rodM = part(pg, cyl(0.06, 3, 12), { pal: 'dark', tone: 'mid', name: "Rod omboh" }); rodM.userData.home = null;
    const push = arrow(pg, 'ink', { name: "Tekanan dikenakan" });
    const mv = asm('omove', root, { title: "Pergerakan air bersih", sub: "daripada Ψ lebih tinggi kepada Ψ lebih rendah" });
    const wa = arrow(mv, 'blue', { name: "Air" });
    labels.push(mark("air, Ψ = 0", () => V(LX - 1.3, yt + 0.4, 0)), mark('membrane', () => V(X, yb - 2.6, 0)),
      { ...mark('', () => V(RX + 1.9, 0.2, 0)), text: () => `Ψ = ${Math.round(M.osmPsi(lastC))} kPa` });
    let lastC = 0;
    ups.push(s => {
      const c = s.c; lastC = c;
      const lv = M.osmLevel(c), hr = base + amp * lv, hl = base - amp * lv;
      lc.scale.set(1, hl - yb, 1); lc.position.set(LX, (hl + yb) / 2, 0);
      rc.scale.set(1, hr - yb, 1); rc.position.set(RX, (hr + yb) / 2, 0);
      sol.begin(); for (const [x, f, z] of sp) sol.put(RX + x, yb + 0.1 + (hr - yb - 0.2) * f, z); sol.end();
      pis.position.set(RX, hr + 0.08, 0); rodM.position.set(RX, hr + 1.66, 0);
      const pp = M.osmPsiP(c) / (-2 * M.OSM_PSIS);
      setArrow(push, V(RX + 0.9, hr + 0.3 + 1.6 * pp, 0), V(0, -1.6 * pp, 0), pp > 0.05 ? 1 : 0);
      const psi = M.osmPsi(c), L = Math.min(Math.abs(psi) / -M.OSM_PSIS, 1) * 1.1;
      setArrow(wa, V(X - Math.sign(-psi) * L / 2, yb - 1.6, 0.9), V(Math.sign(-psi) * L, 0, 0), L > 0.1 ? 1 : 0);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
