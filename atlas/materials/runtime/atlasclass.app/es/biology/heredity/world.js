// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: a chromosome from the mother red, its homologue from the father blue (meiosis, crossing over,
// assortment, nondisjunction); in the crosses, a dominant allele red and a recessive one white; data in blue.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, bars, V } from '../kit.js';
import { part, box, cyl, lines, liveTube, shadeMat, zAxis, xAxis } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { meiosis: 0, cross: 18, assort: 34, mono: 50, di: 66, chi: 84, link: 102, sex: 120, poly: 136, mito: 152, env: 170, nd: 186, ped: 204 };
const R = 0.1, SIS = 0.12;                        // a chromatid's radius; a sister's offset from the centromere
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const caps = new Map();
const capGeo = (len, r = R) => caps.get(len + '/' + r) ?? caps.set(len + '/' + r, new THREE.CapsuleGeometry(r, len, 6, 14)).get(len + '/' + r);
const chromatid = (g, pal, len, name = "Cromátida", r = R) => part(g, capGeo(len, r), { pal, tone: 'hi', name });
const ringGeo = new THREE.TorusGeometry(1, 0.022, 8, 72);
const ballGeo = new THREE.SphereGeometry(1, 24, 16);
const ball = (g, pal, r, name) => { const m = part(g, ballGeo, { pal, tone: 'hi', name }); m.scale.setScalar(r); m.userData.r = r; return m; };
// a wrinkled pea: an icosphere with a ripple pressed in
const wrinkledGeo = (() => {
  const g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const v = V(p.getX(i), p.getY(i), p.getZ(i)).normalize(), k = 0.84 + 0.12 * Math.sin(5 * v.x + 1) * Math.sin(5 * v.y) * Math.sin(5 * v.z + 2);
    p.setXYZ(i, v.x * k, v.y * 0.86 * k, v.z * k);
  }
  g.computeVertexNormals(); return g;
})();
const seed = (g, round, pal, r) => { const m = part(g, round ? ballGeo : wrinkledGeo, { pal, tone: 'hi', name: round ? "Semilla lisa" : "Semilla rugosa" }); m.scale.setScalar(r); m.userData.r = r; return m; };

// a set of line segments rewritten every frame (spindle fibres)
function liveLines(parent, n, color = COLOR.mid) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.seg = (i, a, b) => pos.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6);
  l.done = () => { geo.attributes.position.needsUpdate = true; };
  return l;
}

// ---------- meiosis, shared by 5.1 and nondisjunction (5.6) ----------
// chroms: [{ pal, len, at: [S0, S1, S2, S3, S4] chromosome centres, fin: [sister −, sister +] final places, pole: ±1 in meiosis I }]
// The cell's outline splits into two cells, then four: ring k ends at FIN_X[k].
const FIN_X = [-3.6, -1.2, 1.2, 3.6];
function meiosis(root, x0, chroms, gCell, gChrom, labels, ringLabel) {
  const T = M.STAGE_T, P = (x, y, z = 0) => V(x0 + x, y, z);
  const rings = FIN_X.map(fx => {
    const m = part(gCell, ringGeo, { pal: 'dark', tone: 'mid', name: "Membrana celular" });
    return { m, f: [[0, [0, 2.4]], [0.36, [0, 2.4]], [0.46, [Math.sign(fx) * 2.4, 1.6]], [0.66, [Math.sign(fx) * 2.4, 1.6]], [0.76, [fx, 1.1]], [1, [fx, 1.1]]], v: [0, 0] };
  });
  const tids = [];
  for (const c of chroms) {
    const cm = ball(gChrom, 'ink', 0.07, "Centrómero");
    const pair = [-1, 1].map((s, k) => {
      const st = c.at.map(([x, y]) => [x + s * SIS, y]);
      const f = [[T[0], st[0]], [T[1], st[0]], [T[2], st[1]], [T[3], st[1]], [T[4], st[2]], [T[5], st[2]], [T[6], st[3]], [T[7], st[3]], [T[8], st[4]], [T[9], st[4]], [T[10], c.fin[k]], [1, c.fin[k]]];
      const t = { m: chromatid(gChrom, c.pal, c.len, c.pal === 'red' ? "Cromátida materna" : "Cromátida paterna"), f, v: [0, 0], s, c };
      tids.push(t); return t;
    });
    c.cm = cm; c.pair = pair;
  }
  const spindle = liveLines(root, tids.length);
  const far = V(0, -999, 0);
  ringLabel && labels.push(...ringLabel(k => { const r = rings[k]; return P(r.v[0], -r.v[1] - 0.3); }));
  return u => {
    const ls = M.loopScale(u), pu = M.resetting(u) ? 0 : u;
    for (const r of rings) { M.keyed(r.f, pu, r.v); r.m.position.copy(P(r.v[0], 0, 0)); r.m.scale.setScalar(Math.max(r.v[1] * (0.4 + 0.6 * ls), 1e-3)); }
    for (const t of tids) { M.keyed(t.f, pu, t.v); t.m.position.copy(P(t.v[0], t.v[1], 0.05)); t.m.scale.setScalar(Math.max(ls, 1e-3)); }
    for (const c of chroms) {
      const [a, b] = c.pair;
      c.cm.position.copy(P((a.v[0] + b.v[0]) / 2, a.v[1], 0.12));
      c.cm.visible = pu < 0.67 && Math.abs(a.v[0] - b.v[0]) < 0.3;
      c.cm.scale.setScalar(0.07 * Math.max(ls, 1e-3));
    }
    const mi = pu > 0.25 && pu < 0.47, mii = pu > 0.57 && pu < 0.74;
    tids.forEach((t, i) => {
      if (!mi && !mii) return spindle.seg(i, far, far);
      const pole = mi ? P(t.c.pole * 2.2, 0, 0.02) : P(t.c.at[4][0] + t.s * 1.25, 0, 0.02);
      spindle.seg(i, pole, P(t.v[0], t.v[1], 0.02));
    });
    spindle.done();
  };
}

// a copy of a drawn thing, its parts fresh (clone() would turn their vectors into plain objects)
const copy = o => { const c = o.clone(); c.traverse(m => { if (m.userData.ex) { m.userData.home = null; m.userData.ex = V(); } }); return c; };

// ---------- a Punnett square: gametes fly from the edges into the cells, then the offspring appears ----------
// rowItem(i, g) / colItem(j, g): the gamete drawn at row i (eggs, left) / column j (sperm, top); kid(i, j, g): the offspring.
function punnett(root, { at, n, size, rowItem, colItem, kid, tm, gHead, gCell, gKid, line = COLOR.mid }) {
  const [ax, ay] = at, C = (i, j) => V(ax + (j + 0.5) * size, ay - (i + 0.5) * size, 0);
  const seg = [];
  for (let k = 0; k <= n; k++) seg.push(ax + k * size, ay, 0, ax + k * size, ay - n * size, 0, ax, ay - k * size, 0, ax + n * size, ay - k * size, 0);
  lines(root, seg, line);
  part(root, box(n * size + 1.4 * size, n * size + 1.4 * size, 0.04, 0.01), { pal: 'board', tone: 'faint', pos: [ax + n * size / 2 - 0.35 * size, ay - n * size / 2 + 0.35 * size, -0.05] });
  const rowAt = i => V(ax - 0.5 * size, ay - (i + 0.5) * size, 0.05), colAt = j => V(ax + (j + 0.5) * size, ay + 0.5 * size, 0.05);
  const rows = Array.from({ length: n }, (_, i) => { const g = new THREE.Group(); gHead.add(g); rowItem(i, g); g.position.copy(rowAt(i)); return g; });
  const cols = Array.from({ length: n }, (_, j) => { const g = new THREE.Group(); gHead.add(g); colItem(j, g); g.position.copy(colAt(j)); return g; });
  const cells = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const a = copy(rows[i]), b = copy(cols[j]); gCell.add(a, b);
    const k = new THREE.Group(); gKid.add(k); kid(i, j, k); k.position.copy(C(i, j)).add(V(0, -0.14 * size, 0.06));
    const c = C(i, j);
    cells.push({ i, j, a, b, k, c, fa: rowAt(i), fb: colAt(j), ta: c.clone().add(V(-0.22 * size, 0.2 * size, 0.06)), tb: c.clone().add(V(0.22 * size, 0.2 * size, 0.06)) });
  }
  const update = u => {
    const ls = M.loopScale(u), pu = M.resetting(u) ? 0 : u;
    cells.forEach((q, idx) => {
      const p = M.clamp01((pu - tm.start - idx * tm.step) / tm.dur), e = M.ease(p);
      q.a.visible = q.b.visible = p > 0;
      q.a.position.lerpVectors(q.fa, q.ta, e); q.b.position.lerpVectors(q.fb, q.tb, e);
      q.a.scale.setScalar(Math.max((1 - 0.25 * e) * ls, 1e-3)); q.b.scale.setScalar(Math.max((1 - 0.25 * e) * ls, 1e-3));
      const s = M.ease((p - 0.55) / 0.45) * ls; q.k.visible = s > 0.01; q.k.scale.setScalar(Math.max(s, 1e-3));
    });
  };
  const filled = u => { const pu = M.resetting(u) ? 0 : u; return cells.filter((_, idx) => pu - tm.start - idx * tm.step >= tm.dur * 0.75).length; };
  return { update, C, rowAt, colAt, filled, cells };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- opener and 5.1: meiosis, 2n = 4 ----------
  {
    const x0 = ST.meiosis;
    part(root, box(10.4, 6.6, 0.04, 0.01), { pal: 'board', tone: 'faint', pos: [x0, 0.1, -0.3] });
    const gc = asm('cell', root, { title: "La célula", sub: "una célula diploide se convierte en cuatro haploides" });
    const gh = asm('homologs', root, { title: "Cromosomas homólogos", sub: "uno de cada par de la madre (rojo), uno del padre (azul)" });
    const L = 0.9, S = 0.4;
    const chroms = [
      { pal: 'red', len: L, pole: -1, at: [[-1.0, 0.7], [-0.8, 0.55], [-0.25, 0.75], [-2.9, 0.45], [-2.4, 0.45]], fin: [[-3.6, 0.4], [-1.2, 0.4]] },
      { pal: 'blue', len: L, pole: 1, at: [[0.9, -0.6], [-0.3, 0.55], [0.25, 0.75], [2.9, 0.45], [2.4, 0.45]], fin: [[1.2, 0.4], [3.6, 0.4]] },
      { pal: 'red', len: S, pole: 1, at: [[-0.6, -1.0], [0.85, -0.7], [0.25, -0.75], [2.9, -0.5], [2.4, -0.5]], fin: [[1.2, -0.55], [3.6, -0.55]] },
      { pal: 'blue', len: S, pole: -1, at: [[1.1, 0.9], [0.35, -0.7], [-0.25, -0.75], [-2.9, -0.5], [-2.4, -0.5]], fin: [[-3.6, -0.55], [-1.2, -0.55]] },
    ];
    let u = 0;
    const upd = meiosis(root, x0, chroms, gc, gh, labels, at => FIN_X.map((_, k) => mark("<i>n</i> = 2", () => u > 0.74 && u < M.FADE ? at(k) : null)));
    labels.push({ ...mark('', () => V(x0 - 4.9, 3.05, 0), 'board'), text: () => M.STAGES[M.stageOf(u)][2] },
      mark("2<i>n</i> = 4", () => u < 0.34 ? V(x0, -2.85, 0) : null));
    ups.push(s => { u = M.phase(s.c, M.MEIOSIS.run); upd(u); });
  }

  // ---------- 5.2 crossing over in one pair ----------
  {
    const x0 = ST.cross, T = M.CROSS_T;
    part(root, box(6.4, 5.4, 0.04, 0.01), { pal: 'board', tone: 'faint', pos: [x0, 0, -0.3] });
    const gt = asm('tetrad', root, { title: "La tétrada", sub: "dos homólogos, cada uno con dos cromátidas hermanas" });
    const gx = asm('chiasma', root, { title: "El entrecruzamiento", sub: "las cromátidas no hermanas intercambian los extremos que quedan por debajo" });
    const XY = -0.2, TOP = 1.6, BOT = -1.4, YA = 1.0, YB = -0.95;
    const bandGeo = new THREE.CylinderGeometry(R * 1.18, R * 1.18, 0.08, 18);
    // centres of the red and blue homologues, then the four chromatids' final x
    const cr = [[T[0], -1.0], [T[1], -1.0], [T[2], -0.24], [T[5], -0.24], [T[6], -0.9], [T[7], -0.9]];
    const cb = cr.map(([t, x]) => [t, -x]);
    const fin = [-1.8, -0.6, 0.6, 1.8];
    const tids = [0, 1, 2, 3].map(k => {
      const red = k < 2, pal = red ? 'red' : 'blue', g = (k === 1 || k === 2) ? gx : gt;
      const top = chromatid(gt, pal, TOP - XY - 2 * R + 0.08, red ? "Cromátida materna" : "Cromátida paterna");
      const bot = chromatid(g, pal, XY - BOT - 2 * R + 0.08, red ? "Cromátida materna" : "Cromátida paterna");
      const bA = part(top, bandGeo, { pal: 'ink', tone: 'hi', name: red ? "Alelo A" : "Alelo a", pos: [0, YA - (TOP + XY) / 2, 0] });
      const bB = part(bot, bandGeo, { pal: 'ink', tone: 'hi', name: red ? "Alelo B" : "Alelo b", pos: [0, YB - (XY + BOT) / 2, 0] });
      return { top, bot, red, s: k % 2 ? 1 : -1, x: 0, bA, bB };
    });
    const swap = u => M.ease((u - T[3]) / (T[4] - T[3]));
    let u = 0;
    const xOf = (k, u) => {
      const c = M.keyed(k < 2 ? cr : cb, u), x = c + tids[k].s * SIS;
      return u < T[7] ? x : x + (fin[k] - x) * M.ease((u - T[7]) / (T[8] - T[7]));
    };
    const sp = () => u >= T[7] && u < M.FADE, X = (k, dx) => x0 + xOf(k, u) + dx;
    labels.push(
      mark('A', () => !sp() ? V(X(0, -0.35), YA, 0) : null, 'board'), mark('a', () => !sp() ? V(X(3, 0.3), YA, 0) : null, 'board'),
      mark('B', () => !sp() ? V(X(0, -0.35), YB, 0) : null, 'board'), mark('b', () => !sp() ? V(X(3, 0.3), YB, 0) : null, 'board'),
      ...fin.map((x, k) => mark(`${M.CROSS_OUT[k][0]}<br><span style="font-size:12px">${M.CROSS_OUT[k][1]}</span>`, () => sp() && u > T[8] - 0.02 ? V(x0 + x, BOT - 0.5, 0) : null)),
      ...fin.map((x, k) => mark(M.CROSS_OUT[k][0].split(' ')[0], () => sp() ? V(X(k, -0.3), YA, 0) : null, 'board')),
      ...fin.map((x, k) => mark(M.CROSS_OUT[k][0].split(' ')[1], () => sp() ? V(X(k, -0.3), YB, 0) : null, 'board')),
      mark('crossover', () => u > T[3] && u < T[6] ? V(x0 + 0.9, XY, 0) : null));
    ups.push(st => {
      u = M.phase(st.c, M.CROSS.run);
      const pu = M.resetting(u) ? 0 : u, ls = Math.max(M.loopScale(u), 1e-3), w = swap(pu);
      tids.forEach((t, k) => { t.x = xOf(k, pu); t.top.position.set(x0 + t.x, (TOP + XY) / 2, 0.05); t.top.scale.setScalar(ls); });
      tids.forEach((t, k) => {
        // the inner two lower pieces trade places, passing one in front of the other
        const partner = k === 1 ? 2 : k === 2 ? 1 : k, x = t.x + (tids[partner].x - t.x) * (partner === k ? 0 : w);
        t.bot.position.set(x0 + x, (XY + BOT) / 2, 0.05 + (k === 1 ? 0.22 : k === 2 ? -0.22 : 0) * Math.sin(Math.PI * w));
        t.bot.scale.setScalar(ls);
      });
    });
  }

  // ---------- 5.2 independent assortment: two pairs at the middle, and the gametes each lining-up makes ----------
  {
    const x0 = ST.assort, L = 0.9, S = 0.4, GY = -3.1, GX = [-2.4, -0.8, 0.8, 2.4];
    part(root, box(7.2, 8.0, 0.04, 0.01), { pal: 'board', tone: 'faint', pos: [x0, -0.9, -0.3] });
    const gp = asm('assortPairs', root, { title: "Dos pares en la metafase I", sub: "cada par se alinea de cualquiera de las dos maneras, independientemente del otro" });
    const gg = asm('gameteTypes', root, { title: "Los cuatro tipos de gameto", sub: "2ⁿ para n pares: aquí 2² = 4" });
    part(gp, ringGeo, { pal: 'dark', tone: 'mid', name: "Membrana celular" }).scale.setScalar(2.0);
    gp.children[0].position.set(x0, 0, 0);
    { const seg = []; for (let y = -1.8; y < 1.8; y += 0.24) seg.push(x0, y, 0, x0, y + 0.12, 0); lines(root, seg, COLOR.lo); }
    const mk = (pal, len, y) => [-1, 1].map(s => ({ m: chromatid(gp, pal, len, pal === 'red' ? "De la madre" : "Del padre"), s, y }));
    const Lm = mk('red', L, 0.75), Lp = mk('blue', L, 0.75), Sm = mk('red', S, -0.75), Sp = mk('blue', S, -0.75);
    const cms = [0, 1, 2, 3].map(() => ball(gp, 'ink', 0.06, "Centrómero"));
    const gam = M.GAMETE_TYPES.map((t, k) => {
      const g = new THREE.Group(); gg.add(g); g.position.set(x0 + GX[k], GY, 0);
      part(g, ringGeo, { pal: 'dark', tone: 'mid', name: "Gameto" }).scale.setScalar(0.62);
      const [a, b] = t.split(' ');
      chromatid(g, a === 'A' ? 'red' : 'blue', 0.42, a === 'A' ? "Cromosoma que lleva A" : "Cromosoma que lleva a", 0.07).position.set(-0.14, 0.12, 0.05);
      chromatid(g, b === 'B' ? 'red' : 'blue', 0.16, b === 'B' ? "Cromosoma que lleva B" : "Cromosoma que lleva b", 0.07).position.set(0.16, -0.12, 0.05);
      return g;
    });
    let o = 0;
    const sx = o => -0.25 + 0.5 * o;          // the red short homologue's x; the blue one mirrors it
    labels.push(
      mark('A', () => V(x0 - 0.75, 0.75, 0), 'board'), mark('a', () => V(x0 + 0.75, 0.75, 0), 'board'),
      mark('B', () => V(x0 + sx(o) * 3, -0.75, 0), 'board'), mark('b', () => V(x0 - sx(o) * 3, -0.75, 0), 'board'),
      ...M.GAMETE_TYPES.map((t, k) => mark(t, () => V(x0 + GX[k], GY - 0.95, 0))),
      { ...mark('', () => V(x0 - 3.4, 2.65, 0), 'board'), text: () => o < 0.5 ? "este alineamiento da A B y a b" : "este alineamiento da A b y a B" });
    ups.push(st => {
      const u = M.phase(st.c, M.ASSORT.run); o = M.orient(u);
      for (const t of Lm) t.m.position.set(x0 - 0.25 + t.s * SIS, t.y, 0.05);
      for (const t of Lp) t.m.position.set(x0 + 0.25 + t.s * SIS, t.y, 0.05);
      const z = 0.6 * Math.sin(Math.PI * o);
      for (const t of Sm) t.m.position.set(x0 + sx(o) + t.s * SIS, t.y, 0.05 + z);
      for (const t of Sp) t.m.position.set(x0 - sx(o) + t.s * SIS, t.y, 0.05 - z);
      cms[0].position.set(x0 - 0.25, 0.75, 0.12); cms[1].position.set(x0 + 0.25, 0.75, 0.12);
      cms[2].position.set(x0 + sx(o), -0.75, 0.12 + z); cms[3].position.set(x0 - sx(o), -0.75, 0.12 - z);
      gam.forEach((g, k) => { const w = k < 2 ? 1 - o : o; g.scale.setScalar(0.6 + 0.4 * w); });
    });
  }

  // ---------- 5.3 one gene: Rr × Rr ----------
  {
    const x0 = ST.mono, size = 1.5;
    const gh = asm('monoGametes', root, { title: "Los gametos", sub: "cada progenitor Rr produce gametos R y r, mitad y mitad" });
    const gc = asm('monoCells', root, { title: "Fecundación", sub: "un alelo de cada gameto" });
    const gk = asm('monoSeeds', root, { title: "La descendencia", sub: "3 lisas : 1 rugosa" });
    const allele = (a, g) => ball(g, a === 'R' ? 'red' : 'paper', 0.17, a === 'R' ? "Alelo R (liso)" : "Alelo r (rugoso)");
    const al = ['R', 'r'];
    const P = punnett(root, { at: [x0 - 1.2, 1.3], n: 2, size, rowItem: (i, g) => allele(al[i], g), colItem: (j, g) => allele(al[j], g),
      kid: (i, j, g) => seed(g, M.isRound(M.MONO_GRID[i][j]), 'base', 0.3), tm: M.MONO, gHead: gh, gCell: gc, gKid: gk });
    let u = 0;
    labels.push(
      ...al.map((a, i) => mark(`<i>${a}</i>`, () => P.rowAt(i).add(V(-0.45, 0, 0)), 'board')), ...al.map((a, j) => mark(`<i>${a}</i>`, () => P.colAt(j).add(V(0.3, 0.12, 0)), 'board')),
      mark("óvulos, de <i>Rr</i>", () => P.rowAt(1).add(V(-0.95, -0.95, 0))), mark("espermatozoides, de <i>Rr</i>", () => P.colAt(1).add(V(0.25, 0.75, 0))),
      ...[0, 1].flatMap(i => [0, 1].map(j => mark(`<i>${M.MONO_GRID[i][j]}</i>`, () => P.filled(u) > 2 * i + j && u < M.FADE ? P.C(i, j).add(V(0.42, -0.42, 0)) : null))),
      { ...mark('', () => V(x0 - 1.9, -2.55, 0), 'board'), text: () => { const f = P.filled(u), r = P.cells.slice(0, f).filter(q => M.isRound(M.MONO_GRID[q.i][q.j])).length; return `${r} lisas : ${f - r} rugosas`; } });
    ups.push(s => { u = M.phase(s.c, M.MONO.run); P.update(u); });
  }

  // ---------- 5.3 two genes: RrYy × RrYy, and the four classes counted ----------
  {
    const x0 = ST.di, size = 0.95;
    const gh = asm('diGametes', root, { title: "Cuatro tipos de gameto", sub: "RY, Ry, rY, ry, un cuarto de cada uno" });
    const gc = asm('diCells', root, { title: "Dieciséis fecundaciones", sub: "igualmente probables" });
    const gk = asm('diSeeds', root, { title: "La descendencia", sub: '9 : 3 : 3 : 1' });
    const gb = asm('diBars', root, { title: "Los cuatro fenotipos, contados", sub: "conforme se llena el cuadro" });
    const item = (gm, g) => {
      ball(g, gm[0] === 'R' ? 'red' : 'paper', 0.1, gm[0] === 'R' ? "Alelo R" : "Alelo r").position.x = -0.12;
      ball(g, gm[1] === 'Y' ? 'red' : 'paper', 0.1, gm[1] === 'Y' ? "Alelo Y" : "Alelo y").position.x = 0.12;
    };
    const P = punnett(root, { at: [x0 - 4.2, 2.0], n: 4, size, rowItem: (i, g) => item(M.DI_GAMETES[i], g), colItem: (j, g) => item(M.DI_GAMETES[j], g),
      kid: (i, j, g) => { const ge = M.DI_GRID[i][j]; seed(g, M.isRound(ge), M.isYellow(ge) ? 'paper' : 'dark', 0.2); }, tm: M.DI, gHead: gh, gCell: gc, gKid: gk });
    const B = graphBoard(root, { at: [x0 + 1.6, -1.8, 0], x: [0, 4], y: [0, 10], unit: [0.9, 0.38], grid: [0, 1], ticks: [1, 3] });
    const bar = bars(B, gb, 4, { pal: 'blue', depth: 0.14 });
    let u = 0;
    const rects = [0, 1, 2, 3].map(k => [k + 0.15, k + 0.85, 0]);
    const cls = ["lisa<br>amarilla", "lisa<br>verde", "rugosa<br>amarilla", "rugosa<br>verde"];
    labels.push(
      ...M.DI_GAMETES.map((g, i) => mark(`<i>${g}</i>`, () => P.rowAt(i).add(V(-0.62, 0, 0)))), ...M.DI_GAMETES.map((g, j) => mark(`<i>${g}</i>`, () => P.colAt(j).add(V(0, 0.36, 0)))),
      ...cls.map((h, k) => mark(`<span style="font-size:12px">${h}</span>`, () => B.P(k + 0.5, 0).add(V(0, -0.4, 0)))),
      ...[0, 1, 2, 3].map(k => ({ ...mark('', () => B.P(k + 0.5, rects[k][2]).add(V(0, 0.3, 0))), text: () => `${rects[k][2]}` })),
      mark("número de los 16", () => B.P(0, 10).add(V(1.3, 0.35, 0)), 'axis'));
    ups.push(s => {
      u = M.phase(s.c, M.DI.run); P.update(u);
      const f = P.filled(u); for (const r of rects) r[2] = 0;
      P.cells.slice(0, f).forEach(q => rects[M.classOf(M.DI_GRID[q.i][q.j])][2]++);
      bar.set(rects.map(r => [r[0], r[1], r[2] * M.loopScale(u)]));
    });
  }

  // ---------- 5.3 chi-square: Mendel's 556 seeds against 9 : 3 : 3 : 1 ----------
  {
    const x0 = ST.chi;
    const B = graphBoard(root, { at: [x0 - 3.6, -1.9, 0], x: [0, 4], y: [0, 350], unit: [1.25, 0.0115], grid: [0, 50], ticks: [1, 100] });
    const go = asm('observed', root, { title: "Observado", sub: "Conteos de Mendel, 556 semillas" });
    const ge = asm('expected', root, { title: "Esperado", sub: '556 × 9/16, 3/16, 3/16, 1/16' });
    const gx = asm('chiBar', root, { title: "χ²", sub: "Σ (o − e)²/e, comparada con el valor crítico" });
    const ob = bars(B, go, 4, { pal: 'blue', depth: 0.14 });
    const ex = [0, 1, 2, 3].map(() => rod(ge, { r: 0.035, pal: 'ink', name: "Conteo esperado" }));
    const G = graphBoard(root, { at: [x0 + 2.6, -1.9, 0], x: [0, 1], y: [0, 9], unit: [1, 0.42], grid: [0, 1], ticks: [1, 2] });
    const xb = bars(G, gx, 1, { pal: 'red', depth: 0.14, opacity: 1 });
    const crit = rod(gx, { r: 0.03, pal: 'ink', name: "Valor crítico" });
    setRod(crit, G.P(-0.1, M.CRIT[3], 0.08), G.P(1.1, M.CRIT[3], 0.08));
    let u = 0; const o = [0, 0, 0, 0], e = [0, 0, 0, 0];
    const cls = ["lisa<br>amarilla", "lisa<br>verde", "rugosa<br>amarilla", "rugosa<br>verde"];
    const chiNow = () => u > 0.01 ? M.chi2(o, e) : 0;
    labels.push(
      ...B.tickLabels({ xTicks: false, xName: '', yName: 'seeds' }).filter(L => L.cls !== 'axis' || L.html !== '<i></i>'),
      ...G.tickLabels({ xTicks: false, xName: '', yName: 'χ²' }).filter(L => L.cls !== 'axis' || L.html !== '<i></i>'),
      ...cls.map((h, k) => mark(`<span style="font-size:12px">${h}</span>`, () => B.P(k + 0.5, 0).add(V(0, -0.42, 0)))),
      ...[0, 1, 2, 3].map(k => ({ ...mark('', () => B.P(k + 0.5, Math.max(o[k], e[k])).add(V(0, 0.3, 0))), text: () => `${o[k]}` })),
      mark(`critical value ${M.CRIT[3]}<br><span style="font-size:12px">df = 3, <i>p</i> = 0.05</span>`, () => G.P(1.15, M.CRIT[3]).add(V(0.55, 0.05, 0))),
      { ...mark('', () => G.P(0.5, Math.max(chiNow(), 0)).add(V(0, 0.35, 0))), text: () => chiNow().toFixed(2) });
    ups.push(s => {
      u = M.chiU(s.c) * M.loopScale(M.phase(s.c, M.CHI.run));
      for (let k = 0; k < 4; k++) { o[k] = Math.round(M.OBS[k] * u); e[k] = M.EXP[k] * u; }
      ob.set(o.map((v, k) => [k + 0.12, k + 0.88, v]));
      ex.forEach((r, k) => { r.visible = u > 0.01; setRod(r, B.P(k + 0.05, e[k], 0.2), B.P(k + 0.95, e[k], 0.2)); });
      xb.set([[0.25, 0.75, chiNow()]]);
    });
  }

  // ---------- 5.4 linked genes: a crossover between A and B recombines them; one outside does not ----------
  {
    const x0 = ST.link, { A, B: GB, x0: c0, x1: c1 } = M.LINK, Rc = 0.14;
    const gch = asm('linkChroms', root, { title: "Una cromátida de cada homólogo", sub: "A y B en uno, a y b en el otro" });
    const gxp = asm('crossPoint', root, { title: "El entrecruzamiento", sub: "uno por meiosis aquí, en un lugar distinto cada vez" });
    const gtc = asm('testcross', root, { title: "El cruce de prueba", sub: `${M.TC_N} descendientes de AaBb × aabb` });
    const cylG = xAxis(new THREE.CylinderGeometry(Rc, Rc, 1, 20));
    const bandGeo = xAxis(new THREE.CylinderGeometry(Rc * 1.15, Rc * 1.15, 0.1, 20));
    const mats = { red: shadeMat('red'), blue: shadeMat('blue') };
    const chrom = pal => {
      const l = part(gch, cylG, { pal, tone: 'hi', name: "Cromátida" }), r = part(gch, cylG, { pal, tone: 'hi', name: "Cromátida" });
      const e0 = ball(gch, pal, Rc, "Cromátida"), e1 = ball(gch, pal, Rc, "Cromátida");
      const bA = part(gch, bandGeo, { pal: 'ink', tone: 'hi', name: "Gen A" }), bB = part(gch, bandGeo, { pal: 'ink', tone: 'hi', name: "Gen B" });
      return { l, r, e0, e1, bA, bB, pal };
    };
    const top = chrom('red'), bot = chrom('blue');
    const ring = part(gxp, new THREE.TorusGeometry(0.42, 0.04, 10, 40), { pal: 'ink', tone: 'hi', name: "Quiasma" });
    const TB = graphBoard(root, { at: [x0 - 2.4, -4.4, 0], x: [0, 4], y: [0, 450], unit: [1.2, 0.0055], grid: [0, 100], ticks: [1, 200] });
    const pb = bars(TB, gtc, 2, { pal: 'blue', depth: 0.14 }), rb = bars(TB, gtc, 2, { pal: 'red', depth: 0.14 });
    let ev = 0, f = 0, xc = 0, sw = false, yy = 0.9, g = 0;
    const alle = (up, x) => { const sh = sw && xc < x; return up !== sh ? (x === A ? 'A' : 'B') : (x === A ? 'a' : 'b'); };
    labels.push(
      ...[[true, A], [true, GB], [false, A], [false, GB]].map(([up, x]) => ({ ...mark('', () => V(x0 + x, (up ? 1 : -1) * (yy + 0.42), 0), 'board'), text: () => `<i>${alle(up, x)}</i>` })),
      { ...mark('', () => V(x0 - 3.2, 2.35, 0), 'board'), text: () => f < 0.3 ? "un entrecruzamiento en algún punto del par" : M.xoBetween(xc) ? "entre A y B: recombinante" : "fuera de A–B: sigue siendo parental" },
      ...M.TESTCROSS.map((r, k) => mark(`<span style="font-size:12px">${r[0]}<br>${r[2]}</span>`, () => TB.P(k + 0.5, 0).add(V(0, -0.45, 0)))),
      ...M.TESTCROSS.map((r, k) => ({ ...mark('', () => TB.P(k + 0.5, r[1] * g).add(V(0, 0.28, 0))), text: () => `${Math.round(r[1] * g)}` })));
    const place = (c, y) => {
      setX(c.l, c0, xc, y); setX(c.r, xc, c1, y);
      c.e0.position.set(x0 + c0, y, 0.05); c.e1.position.set(x0 + c1, y, 0.05);
      c.bA.position.set(x0 + A, y, 0.05); c.bB.position.set(x0 + GB, y, 0.05);
    };
    const setX = (m, a, b, y) => { m.position.set(x0 + (a + b) / 2, y, 0.05); m.scale.set(Math.max(b - a, 1e-3), 1, 1); };
    ups.push(s => {
      [ev, f] = M.linkEvent(s.c); xc = M.XO[ev];
      sw = f > 0.42 && f < 0.94;
      yy = f < 0.25 ? 0.9 - 0.68 * M.ease(f / 0.25) : f < 0.45 ? 0.22 : f < 0.75 ? 0.22 + 0.68 * M.ease((f - 0.45) / 0.3) : 0.9;
      place(top, yy); place(bot, -yy);
      for (const [c, o] of [[top, bot], [bot, top]]) { const m = mats[sw ? o.pal : c.pal]; c.r.material = c.e1.material = m; }
      // the right-hand pieces shrink and regrow as the loop moves on to the next meiosis
      const th = f > 0.9 ? Math.abs(Math.cos(Math.PI * (f - 0.9) / 0.1 * 1)) : 1;
      for (const c of [top, bot]) { c.r.scale.y = c.r.scale.z = Math.max(th, 0.05); c.e1.scale.setScalar(Rc * Math.max(th, 0.05)); }
      const rs = f > 0.22 && f < 0.6 ? Math.sin(Math.PI * (f - 0.22) / 0.38) : 0;
      ring.position.set(x0 + xc, 0, 0.1); ring.scale.setScalar(Math.max(rs, 1e-3)); ring.visible = rs > 0.01;
      g = M.ease(M.phase(s.c, M.LINK.run) / 0.85);
      pb.set([[0.15, 0.85, M.TESTCROSS[0][1] * g], [1.15, 1.85, M.TESTCROSS[1][1] * g]]);
      rb.set([[2.15, 2.85, M.TESTCROSS[2][1] * g], [3.15, 3.85, M.TESTCROSS[3][1] * g]]);
    });
    // gene positions marked on the board behind
    part(root, box(7.6, 3.1, 0.04, 0.01), { pal: 'board', tone: 'faint', pos: [x0, 0.75, -0.3] });
  }

  // ---------- 5.4 X-linked: Xᴿ Xʳ × Xᴿ Y ----------
  {
    const x0 = ST.sex, size = 1.6;
    const gh = asm('sexGametes', root, { title: "Los gametos", sub: "óvulos Xᴿ o Xʳ; espermatozoides Xᴿ o Y" });
    const gc = asm('sexCells', root, { title: "Fecundación", sub: "una hija recibe el X de su padre; un hijo, su Y" });
    const gk = asm('eyes', root, { title: "Los ojos de las moscas", sub: "rojos o blancos" });
    const X = (a, g) => { const m = chromatid(g, a === 'R' ? 'red' : 'paper', 0.42, a === 'R' ? "X que lleva R (ojos rojos)" : "X que lleva r (ojos blancos)", 0.09); m.rotation.z = 0.35; const n = chromatid(g, a === 'R' ? 'red' : 'paper', 0.42, m.userData.part, 0.09); n.rotation.z = -0.35; };
    const Y = g => { chromatid(g, 'dark', 0.22, "Cromosoma Y", 0.09); };
    const P = punnett(root, { at: [x0 - 1.4, 1.4], n: 2, size, rowItem: (i, g) => X(M.SEX_EGGS[i], g), colItem: (j, g) => M.SEX_SPERM[j] === 'Y' ? Y(g) : X('R', g),
      kid: (i, j, g) => ball(g, M.SEX_GRID[i][j].red ? 'red' : 'paper', 0.24, M.SEX_GRID[i][j].red ? "Ojo rojo" : "Ojo blanco"), tm: M.SEX, gHead: gh, gCell: gc, gKid: gk });
    let u = 0;
    const eh = ["X<sup><i>R</i></sup>", "X<sup><i>r</i></sup>"], sh = ["X<sup><i>R</i></sup>", 'Y'];
    labels.push(
      ...eh.map((h, i) => mark(h, () => P.rowAt(i).add(V(-0.55, 0, 0)), 'board')), ...sh.map((h, j) => mark(h, () => P.colAt(j).add(V(0.35, 0.15, 0)), 'board')),
      mark("óvulos, de una madre portadora", () => P.rowAt(1).add(V(-1.0, -1.0, 0))), mark("espermatozoides, de un padre de ojos rojos", () => P.colAt(1).add(V(-0.4, 0.75, 0))),
      ...[0, 1].flatMap(i => [0, 1].map(j => mark(`${M.SEX_GRID[i][j].g.replace(/([Rr])/g, '<i>$1</i>')}<br><span style="font-size:12px">${M.SEX_GRID[i][j].sex}, ${M.SEX_GRID[i][j].red ? 'red' : 'white'}</span>`, () => P.filled(u) > 2 * i + j && u < M.FADE ? P.C(i, j).add(V(0, -0.62, 0)) : null))));
    ups.push(s => { u = M.phase(s.c, M.SEX.run); P.update(u); });
  }

  // ---------- 5.4 polygenic: 64 offspring of AaBbCc × AaBbCc fall into seven classes ----------
  {
    const x0 = ST.poly, B = graphBoard(root, { at: [x0 - 2.45, -2.4, 0], x: [0, 7], y: [0, 22], unit: [0.7, 0.2], grid: [1, 0], ticks: [1, 5] });
    const gd = asm('polyDots', root, { title: "La descendencia", sub: "64 combinaciones igualmente probables" });
    const ge = asm('polyExpected', root, { title: "Los conteos esperados", sub: '1 : 6 : 15 : 20 : 15 : 6 : 1' });
    const slot = new Array(7).fill(0), dots = M.POLY_ORDER.map(k => ({ k, end: B.P(k + 0.5, slot[k]++ + 0.5, 0.08), m: ball(gd, 'blue', 0.075, `${k} letras mayúsculas`) }));
    M.POLY_COUNTS.forEach((n, k) => { const r = rod(ge, { r: 0.02, pal: 'ink', name: `${n} de 64` }); setRod(r, B.P(k + 0.12, n, 0.1), B.P(k + 0.88, n, 0.1)); });
    let u = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: 'offspring' }).filter(L => L.html !== '<i></i>'),
      mark("letras mayúsculas (alelos dominantes)", () => B.P(3.5, 0).add(V(0, -0.65, 0))),
      ...M.POLY_COUNTS.map((n, k) => ({ cls: 'tick', html: `${k}`, at: () => B.P(k + 0.5, 0).add(V(0.05, -0.25, 0)) })),
      ...M.POLY_COUNTS.map((n, k) => mark(`${n}`, () => B.P(k + 0.5, n).add(V(0, 0.28, 0)))),
      mark("<i>AaBbCc</i> × <i>AaBbCc</i>", () => B.P(0, 22).add(V(0, 0.9, 0)), 'board'));
    const top = B.P(3.5, 26, 0.08);
    ups.push(s => {
      u = M.phase(s.c, M.POLY.run);
      const ls = M.loopScale(u), pu = M.resetting(u) ? 0 : u;
      dots.forEach((d, i) => {
        const p = M.clamp01((pu - M.POLY.start - i * M.POLY.step) / M.POLY.dur);
        d.m.visible = p > 0;
        if (!d.m.visible) return;
        const end = d.end;
        d.m.position.set(top.x + (end.x - top.x) * M.ease(p), top.y + (end.y - top.y) * p * p, end.z);
        d.m.scale.setScalar(0.075 * Math.max(ls, 1e-3));
      });
    });
  }

  // ---------- 5.4 mitochondria come with the egg ----------
  {
    const x0 = ST.mito, ER = 2.1;
    const gE = asm('egg', root, { title: "El óvulo", sub: "su citoplasma y sus mitocondrias pasan a ser los del cigoto" });
    const gM = asm('eggMito', root, { title: "Las mitocondrias del óvulo", sub: "todas las mitocondrias de la descendencia provienen de estas" });
    const gS = asm('sperm', root, { title: "El espermatozoide", sub: "aporta un núcleo" });
    const gX = asm('spermMito', root, { title: "Las mitocondrias del espermatozoide", sub: "en su pieza intermedia: se destruyen en el óvulo" });
    part(gE, new THREE.SphereGeometry(ER, 48, 32), { pal: 'paper', tone: 'lo', name: "Óvulo", mat: shadeMat('paper', { opacity: 0.35 }), pos: [x0, 0, 0] });
    part(gE, new THREE.SphereGeometry(0.5, 32, 20), { pal: 'base', tone: 'mid', name: "Núcleo del óvulo", pos: [x0 - 0.55, 0.35, 0] });
    const mg = capGeo(0.16, 0.07);
    let s = 3;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const em = Array.from({ length: M.MITO.egg }, () => {
      let p; do p = V(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).multiplyScalar(1.6); while (p.length() > 1.65 || p.distanceTo(V(-0.55, 0.35, 0)) < 0.65);
      const m = part(gM, mg, { pal: 'blue', tone: 'hi', name: "Mitocondria (óvulo)" });
      return { m, p, a: rnd() * 6.28, b: rnd() * 6.28 };
    });
    const head = part(gS, ballGeo, { pal: 'base', tone: 'hi', name: "Cabeza del espermatozoide" });
    const sm = Array.from({ length: M.MITO.sperm }, (_, i) => ({ m: part(gX, mg, { pal: 'red', tone: 'hi', name: "Mitocondria (espermatozoide)" }), i }));
    const NT = 40, tailGeo = liveTube(NT, 0.025, 6), tail = part(gS, tailGeo, { pal: 'dark', tone: 'mid', name: "Cola" });
    const tp = Array.from({ length: NT + 1 }, () => V());
    let u = 0;
    labels.push(mark('egg', () => V(x0 - 1.0, ER + 0.35, 0), 'board'),
      mark('sperm', () => u < M.MITO.enter ? head.position.clone().add(V(0.2, 0.5, 0)) : null, 'board'),
      mark("mitocondrias del espermatozoide", () => u > 0.2 && u < M.MITO.gone ? head.position.clone().add(V(0.75, -0.55, 0)) : null),
      mark("mitocondrias del óvulo", () => V(x0 - 1.1, -ER - 0.4, 0)));
    ups.push(st => {
      u = M.phase(st.c, M.MITO.run);
      const t = st.c, ls = Math.max(M.loopScale(u), 1e-3), pu = M.resetting(u) ? 0 : u;
      for (const e of em) { e.m.position.set(x0 + e.p.x + 0.05 * Math.sin(t * 0.9 + e.a), e.p.y + 0.05 * Math.cos(t * 0.7 + e.b), e.p.z); e.m.rotation.set(e.a + 0.3 * t, e.b, 0.2 * Math.sin(t + e.a)); }
      // the head swims in to the egg's surface, then on into the cytoplasm
      const hx = pu < M.MITO.swim ? 5.0 - (5.0 - ER - 0.1) * M.ease(pu / M.MITO.swim) : pu < M.MITO.enter ? ER + 0.1 - (ER - 0.9) * M.ease((pu - M.MITO.swim) / (M.MITO.enter - M.MITO.swim)) : 1.0;
      const hy = 0.25 * Math.sin(pu * 9) * (pu < M.MITO.swim ? 1 : 0);
      head.position.set(x0 + hx, hy, 0.1); head.scale.set(0.3 * ls, 0.2 * ls, 0.2 * ls);
      const left = M.spermMitoLeft(pu);
      for (const q of sm) {
        const drift = pu < M.MITO.enter ? 0 : M.ease((pu - M.MITO.enter) / 0.2) * 0.25;
        q.m.position.set(x0 + hx + 0.36 + 0.09 * q.i + drift * (q.i % 2 ? 1 : -0.5), hy + 0.06 * Math.sin(q.i * 2) + drift * (q.i % 3 - 1), 0.1);
        q.m.rotation.z = Math.PI / 2; q.m.scale.setScalar(Math.max(left * ls * 0.8, 1e-3)); q.m.visible = left > 0.01;
      }
      const tl = (pu < M.MITO.enter ? 1 : Math.max(0, 1 - (pu - M.MITO.enter) / 0.1)) * ls;
      tail.visible = tl > 0.01;
      for (let i = 0; i <= NT; i++) { const a = i / NT; tp[i].set(x0 + hx + 0.9 + a * 1.8 * tl, hy + 0.22 * a * Math.sin(10 * t - 7 * a), 0.1); }
      if (tail.visible) tailGeo.update(tp);
    });
  }

  // ---------- 5.5 temperature sets a turtle's sex ----------
  {
    const x0 = ST.env, { lo, hi, clutch } = M.TSD, ux = 0.8, uy = 3.2;
    const B = graphBoard(root, { at: [x0 - 29 * ux, -2.0, 0], x: [lo, hi], y: [0, 1], unit: [ux, uy], grid: [1, 0.25], ticks: [2, 0.5] });
    const gc = asm('tsdCurve', root, { title: "Fracción que nace hembra", sub: "según la temperatura de incubación" });
    const gg = asm('eggs', root, { title: "Una nidada de huevos", sub: "incubada a la temperatura indicada" });
    curve(B, gc, M.female, lo, hi, { r: 0.04 });
    const pt = dot(gc, { pal: 'red', r: 0.12, name: "Esta temperatura" });
    const tick = rod(gc, { r: 0.015, pal: 'dark', name: "Esta temperatura" });
    const eg = Array.from({ length: clutch }, (_, i) => { const m = ball(gg, 'blue', 1, "Óvulo"); m.scale.set(0.26, 0.34, 0.26); m.position.set(x0 - 3.0 + i * 0.55, 2.35 + 0.08 * (i % 2), 0); return m; });
    const mats = { red: shadeMat('red'), blue: shadeMat('blue') };
    let T = 29;
    labels.push(...[25, 27, 29, 31, 33].map(t => ({ cls: 'tick', html: `${t}`, at: () => B.P(t, 0).add(V(0.12, -0.25, 0)) })),
      ...[0, 0.5, 1].map(y => ({ cls: 'tick', html: `${y * 100}%`, at: () => B.P(lo, y).add(V(-0.1, 0, 0)) })),
      mark("temperatura de incubación (°C)", () => B.P(hi, 0).add(V(0.2, -0.65, 0)), 'axis'), mark('female', () => B.P(lo, 1).add(V(0.9, 0.35, 0)), 'axis'),
      { ...mark('', () => V(x0 - 3.2, 3.15, 0), 'board'), text: () => { const n = Math.round(clutch * M.female(T)); return `${T.toFixed(1)} °C: ${n} hembras, ${clutch - n} machos`; } });
    ups.push(s => {
      T = M.tsdT(s.c);
      putAt(B, pt, T, M.female(T), 0.1); setRod(tick, B.P(T, 0, 0.05), B.P(T, M.female(T), 0.05));
      const n = Math.round(clutch * M.female(T));
      eg.forEach((m, i) => { m.material = mats[i < n ? 'red' : 'blue']; });
    });
  }

  // ---------- 5.6 nondisjunction in meiosis I ----------
  {
    const x0 = ST.nd;
    part(root, box(10.4, 6.6, 0.04, 0.01), { pal: 'board', tone: 'faint', pos: [x0, 0.1, -0.3] });
    const gc = asm('ndCell', root, { title: "La célula en división", sub: "meiosis I, luego meiosis II" });
    const gh = asm('ndChroms', root, { title: "Un par homólogo", sub: "que no se separa en la meiosis I" });
    const L = 0.7;
    const chroms = [
      { pal: 'red', len: L, pole: -1, at: [[-0.8, 0.3], [-0.25, 0], [-0.25, 0], [-2.65, 0.1], [-2.4, 0.5]], fin: [[-3.6, 0.45], [-1.2, 0.45]] },
      { pal: 'blue', len: L, pole: -1, at: [[0.7, -0.4], [0.25, 0], [0.25, 0], [-2.15, -0.1], [-2.4, -0.5]], fin: [[-3.6, -0.5], [-1.2, -0.5]] },
    ];
    let u = 0;
    const tags = ["<i>n</i> + 1", "<i>n</i> + 1", "<i>n</i> − 1", "<i>n</i> − 1"];
    const upd = meiosis(root, x0, chroms, gc, gh, labels, at => FIN_X.map((_, k) => mark(tags[k], () => u > 0.74 && u < M.FADE ? at(k) : null, 'board')));
    labels.push({ ...mark('', () => V(x0 - 4.9, 3.05, 0), 'board'), text: () => u < 0.36 ? "un par, en la metafase I" : u < 0.52 ? "el par se va junto a un polo" : u < 0.66 ? "la meiosis II continúa con normalidad" : "dos gametos con un cromosoma de más, dos al que le falta" });
    ups.push(s => { u = M.phase(s.c, M.ND.run); upd(u); });
  }

  // ---------- 5.6 a pedigree: an autosomal recessive trait, worked out person by person ----------
  {
    const x0 = ST.ped;
    part(root, box(7.4, 6.4, 0.04, 0.01), { pal: 'board', tone: 'faint', pos: [x0 - 0.6, 0, -0.3] });
    const gu = asm('pedUnaffected', root, { title: "Sin la característica", sub: "símbolos vacíos" });
    const ga = asm('pedAffected', root, { title: "Afectado", sub: "símbolo relleno: aa" });
    const gr = asm('pedWork', root, { title: "El razonamiento", sub: "cada genotipo, en el orden en que se puede deducir" });
    const sq = box(0.62, 0.62, 0.18, 0.03), ci = zAxis(cyl(0.33, 0.18, 40)), rg = new THREE.TorusGeometry(0.55, 0.035, 10, 48);
    const rings = M.PEOPLE.map(p => {
      part(p.aff ? ga : gu, p.sex === 'm' ? sq : ci, { pal: p.aff ? 'ink' : 'paper', tone: 'hi', name: p.id, pos: [x0 + p.at[0], p.at[1], 0] });
      return part(gr, rg, { pal: 'red', tone: 'hi', name: p.id, pos: [x0 + p.at[0], p.at[1], 0.1] });
    });
    const L = (a, b, c, d) => [x0 + a, b, 0, x0 + c, d, 0];
    lines(root, [...L(-2.29, 2, -0.93, 2), ...L(-1.6, 2, -1.6, 1), ...L(-2.4, 1, -0.8, 1), ...L(-2.4, 1, -2.4, 0.33), ...L(-0.8, 1, -0.8, 0.31),
      ...L(-0.49, 0, 0.47, 0), ...L(0, 0, 0, -1), ...L(-0.8, -1, 0.8, -1), ...L(-0.8, -1, -0.8, -1.67), ...L(0.8, -1, 0.8, -1.69)], COLOR.ink);
    let u = 0;
    labels.push(...['I', 'II', 'III'].map((g, k) => mark(g, () => V(x0 - 3.7, 2 - 2 * k, 0), 'board')),
      ...M.PEOPLE.map(p => mark(p.id, () => V(x0 + p.at[0], p.at[1] - 0.55, 0))),
      ...M.PEOPLE.map(p => mark(`<i>${p.g}</i>`, () => u > p.when && u < M.FADE ? V(x0 + p.at[0] + 0.62, p.at[1] + 0.25, 0) : null, 'board')));
    ups.push(s => {
      u = M.phase(s.c, M.PED.run);
      M.PEOPLE.forEach((p, k) => { const a = (u - p.when) / 0.14, sc = a > 0 && a < 1 ? Math.sin(Math.PI * a) : 0; rings[k].visible = sc > 0.01; rings[k].scale.setScalar(Math.max(sc, 1e-3)); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
