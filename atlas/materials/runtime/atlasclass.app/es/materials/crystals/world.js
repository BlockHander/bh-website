// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Atoms are paper
// spheres from ../lattice.js; graphs are graph paper from ../kit.js. Colour code: red for what the page is about (the
// moving ion, the face-centered atoms, the touching diagonal, a plane, the extra path), blue for a second actor (the
// fixed ion, the body-center atom, the B layer, a direction, the rays).
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, lines, shadeMat, arrow, setArrow } from '../engine/parts.js';
import { atomBall, unitCell, cellEdges, crystalBlock, SITES } from '../lattice.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { fcc: 0, bond: 30, cells: 60, packing: 90, block: 120, stack: 150, miller: 180, bragg: 210, grains: 240 };
export const XU = 12;            // world metres per nm in the ion pair
const TAU = Math.PI * 2;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: copper's FCC cell, the spheres shrinking to show the cell and growing back to touch ----------
  {
    const a = 3.2, R = a / M.CELLS.fcc.aR, g = asm('fcccell', root, { title: "La celda unitaria del cobre", sub: "cúbica centrada en las caras: 8 esquinas, 6 centros de cara" });
    const cell = unitCell(g, 'fcc', [ST.fcc, 0, 0], a, R, { name: "Átomo de cobre" });
    cell.atoms.forEach(([m, s]) => { m.userData.home = null; if (s[3] === 0.5) m.material = shadeMat('red'); });
    labels.push(mark("cobre: FCC", () => V(ST.fcc, a / 2 + 1.2, 0), 'board'));
    ups.push(s => { const k = 1 - 0.68 * M.gb(M.U(s, 'fcc'), 0.15, 0.35, 0.65, 0.85); cell.atoms.forEach(([m]) => m.scale.setScalar(k)); });
  }

  // ---------- 1.1 a model ion pair and its energy curve ----------
  {
    const B = graphBoard(root, { at: [ST.bond - 4.2, -1.2, 0], x: [0, 0.7], y: [-5, 3], unit: [XU, 0.9], grid: [0.05, 1], ticks: [0.1, 1] });
    const cg = asm('ecurve', root, { title: "La curva de energía", sub: "E(r) = −A/r + B/rⁿ: atracción más repulsión" });
    curve(B, cg, M.Epair, 0.215, 0.7, { r: 0.04 });
    const wg = asm('well', root, { title: "El fondo del pozo", sub: `r₀ = ${M.PAIR.r0} nm, E₀ = ${M.E0.toFixed(2)} eV` });
    putAt(B, dot(wg, { r: 0.1, name: "Mínimo" }), M.PAIR.r0, M.E0);
    setRod(rod(wg, { r: 0.012, pal: 'ink', tone: 'lo', name: "r₀" }), B.P(M.PAIR.r0, 0, 0.03), B.P(M.PAIR.r0, M.E0, 0.03));
    const now = dot(cg, { r: 0.12, pal: 'red', name: "Esta separación" }); now.userData.home = null;
    const pg = asm('pair', root, { title: "El par de iones", sub: "Na⁺ fijo, Cl⁻ que se acerca y se aleja" });
    const y = B.P(0, 3).y + 2.6;
    atomBall(pg, 0.102 * XU, B.P(0, 0).setY(y).toArray(), { pal: 'blue', name: "Ion Na⁺" });
    const cl = atomBall(pg, 0.181 * XU, [0, 0, 0], { pal: 'red', tone: 'hi', name: "Ion Cl⁻", free: true });
    const fa = arrow(pg, 'ink', { name: "Fuerza neta sobre el Cl⁻" });
    labels.push(...B.tickLabels({ xName: "<i>r</i> (nm)", yName: "<i>E</i> (eV)" }),
      mark("Na<sup>+</sup>", () => B.P(0, 0).setY(y + 1.6)), mark("Cl<sup>−</sup>", () => cl.position.clone().add(V(0, 2.5, 0))),
      mark("<i>r</i><sub>0</sub>", () => B.P(M.PAIR.r0, 0).add(V(0.2, 0.3, 0))));
    ups.push(s => {
      const r = M.bondR(M.U(s, 'bond'));
      cl.position.copy(B.P(r, 0)).setY(y);
      putAt(B, now, r, M.Epair(r), 0.1);
      const F = M.Fpair(r);   // + pushes Cl⁻ away (to +x)
      setArrow(fa, cl.position.clone().add(V(F > 0 ? 0.181 * XU : -0.181 * XU, 0, 0)), V(Math.max(-2.4, Math.min(2.4, F * 0.12)), 0, 0));
    });
  }

  // ---------- 1.2 the three cubic cells, turning ----------
  {
    const a = 2.6, gap = 5.2, kinds = [['sc', "Cúbica simple", "1 átomo por celda, número de coordinación 6"], ['bcc', "Cúbica centrada en el cuerpo", "2 átomos por celda, número de coordinación 8"], ['fcc', "Cúbica centrada en las caras", "4 átomos por celda, número de coordinación 12"]];
    const spins = kinds.map(([k, t, sub], i) => {
      const g = asm(k, root, { title: t, sub }), pivot = new THREE.Group(); pivot.position.set(ST.cells + (i - 1) * gap, 0, 0); g.add(pivot);
      const cell = unitCell(pivot, k, [0, 0, 0], a, 0.2 * a);
      cell.atoms.forEach(([m, s]) => { if (s[3] === 1) m.material = shadeMat('blue'); if (s[3] === 0.5) m.material = shadeMat('red'); });
      labels.push(mark(['SC', 'BCC', 'FCC'][i], () => V(ST.cells + (i - 1) * gap, a / 2 + 1.0, 0), 'board'));
      return pivot;
    });
    ups.push(s => { const u = M.U(s, 'cells'); spins.forEach(p => { p.rotation.y = TAU * u; }); });
  }

  // ---------- 1.3 hard spheres touching along the diagonal ----------
  {
    const a = 3.4, gap = 5.4, cells = [];
    for (const [i, k, t] of [[0, 'bcc', "BCC: las esferas se tocan a lo largo de la diagonal del cuerpo"], [1, 'fcc', "FCC: las esferas se tocan a lo largo de una diagonal de cara"]]) {
      const g = asm(k + 'hard', root, { title: t, sub: k === 'bcc' ? "a = 4R/√3" : "a = 2R√2" });
      const R = a / M.CELLS[k].aR, cell = unitCell(g, k, [ST.packing + (i - 0.5) * gap, 0, 0], a, R, { name: "Átomo" });
      const mat = shadeMat('paper', { opacity: 0.6 });
      cell.atoms.forEach(([m]) => { m.material = mat; m.userData.home = null; });
      cells.push([cell, R]);
      const dg = asm(k + 'diag', root, { title: k === 'bcc' ? "La diagonal del cuerpo" : "Una diagonal de cara", sub: k === 'bcc' ? "√3·a = 4R" : "√2·a = 4R" });
      const d = rod(dg, { r: 0.05, pal: 'red', name: "Diagonal" }); d.material = d.material.clone(); d.material.depthTest = false; d.renderOrder = 5;
      setRod(d, cell.at(0, 0, k === 'bcc' ? 0 : 1), cell.at(1, 1, 1));
      labels.push(mark(k.toUpperCase(), () => cell.at(0.5, 1, 0.5).add(V(0, 1.2, 0)), 'board'),
        mark("<i>a</i>", () => cell.at(0.5, 0, 1).add(V(0, -0.45, 0.2))));
    }
    ups.push(s => { const k = 0.3 + 0.7 * M.gb(M.U(s, 'packing'), 0.1, 0.3, 0.75, 0.95); for (const [cell] of cells) cell.atoms.forEach(([m]) => m.scale.setScalar(k)); });
  }

  // ---------- 1.4 a crystal is one cell repeated: the red cell steps through the block ----------
  {
    const a = 1.4, n = 4, R = a / M.CELLS.fcc.aR, c = [ST.block, 0, 0];
    const bg = asm('block', root, { title: "Un cristal de cobre", sub: `${n} × ${n} × ${n} celdas unitarias` });
    crystalBlock(bg, 'fcc', c, a, R * 0.4, [n, n, n], { name: "Átomo de cobre" });
    const og = asm('onecell', root, { title: "Una celda unitaria", sub: "la masa de 4 átomos, un volumen de a³" });
    const frame = new THREE.Group(); og.add(frame);
    cellEdges(frame, [0, 0, 0], a, COLOR.red);
    SITES.fcc.forEach(([x, y, z]) => atomBall(frame, R * 0.45, [x * a, y * a, z * a], { pal: 'red', tone: 'hi', name: "Átomo de la celda" }));
    const path = [[0, 0, 3], [1, 0, 3], [2, 0, 3], [3, 0, 3], [3, 1, 3], [2, 1, 3], [1, 1, 3], [1, 2, 3], [2, 2, 3], [2, 3, 3], [1, 3, 3], [0, 3, 3], [0, 2, 3], [0, 1, 3]];
    ups.push(s => {
      const u = M.U(s, 'block') * path.length, k = Math.floor(u), w = M.ss(0.6, 1, u - k), p = path[k % path.length], q = path[(k + 1) % path.length];
      frame.position.set(c[0] + (p[0] + (q[0] - p[0]) * w - n / 2) * a, c[1] + (p[1] + (q[1] - p[1]) * w - n / 2) * a, c[2] + (p[2] + (q[2] - p[2]) * w - n / 2) * a);
    });
  }

  // ---------- 1.5 close-packed layers stacking: ABAB (HCP) and ABCABC (FCC) ----------
  {
    const d = 0.9, h = d * Math.sqrt(2 / 3), gap = 7;
    const hex = [];
    for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const x = (i + j / 2) * d, z = j * d * Math.sqrt(3) / 2; if (Math.hypot(x, z) < 2.3 * d) hex.push([x, z]); }
    const OFF = { A: [0, 0], B: [d / 2, d / (2 * Math.sqrt(3))], C: [d, d / Math.sqrt(3)] }, PAL = { A: 'paper', B: 'blue', C: 'red' };
    const stacks = [['hcp', "Hexagonal compacta", "capas A B A B …", 'ABAB'], ['fccstack', "FCC como capas compactas", "capas A B C A …", 'ABCA']].map(([k, t, sub, seq], i) => {
      const g = asm(k, root, { title: t, sub }), x0 = ST.stack + (i - 0.5) * gap;
      const layers = [...seq].map((L, n) => {
        const lg = new THREE.Group(); g.add(lg);
        hex.forEach(([x, z]) => atomBall(lg, d / 2, [x0 + x + OFF[L][0] - d / 2, 0, z + OFF[L][1] - d / 3], { pal: PAL[L], name: `Capa ${L}` }));
        return [lg, n];
      });
      labels.push(mark(i ? "FCC: A B C A" : "HCP: A B A B", () => V(x0, 4 * h + 1.4, 0), 'board'));
      return layers;
    });
    ups.push(s => {
      const land = M.stackAt(M.U(s, 'stack'));
      for (const layers of stacks) for (const [lg, n] of layers) { lg.position.y = n * h + (1 - land[n]) * 5; lg.visible = land[n] > 0.01; }
    });
  }

  // ---------- 1.6 Miller indices: planes cut through a cube, and directions ----------
  {
    const a = 3.6, o = V(ST.miller - a / 2, -a / 2, -a / 2), P = (x, y, z) => V(o.x + x * a, o.y + y * a, o.z + z * a);
    const cg = asm('cube', root, { title: "La celda unitaria y sus ejes", sub: "x, y, z a lo largo de las aristas de la celda, en unidades de a" });
    cellEdges(cg, o, a, COLOR.axis);
    for (const [v, n] of [[[1.35, 0, 0], 'x'], [[0, 1.35, 0], 'y'], [[0, 0, 1.35], 'z']]) { lines(cg, [...P(0, 0, 0).toArray(), ...P(...v).toArray()], COLOR.ink); labels.push(mark(`<i>${n}</i>`, () => P(...v.map(q => q * 1.06)), 'axis')); }
    labels.push(mark('O', () => P(0, 0, 0).add(V(-0.25, -0.25, 0)), 'axis'));
    const pg = asm('plane', root, { title: "Un plano cristalino", sub: "Índices de Miller: recíprocos de las intersecciones, sin fracciones" });
    const geo = new THREE.BufferGeometry(), pos = new Float32Array(8 * 3); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(8 * 3), 3));
    const pmat = shadeMat('red', { opacity: 0.45 }).clone(); pmat.side = THREE.DoubleSide;
    const pm = new THREE.Mesh(geo, pmat); pm.userData = { noEdge: true, part: "Plano", tone: 0.8, baseTone: 0.8, home: null, ex: V() }; pg.add(pm);
    const dg = asm('dir', root, { title: "Una dirección cristalina", sub: "cabeza menos cola, en unidades de a, reducida a enteros" });
    const da = arrow(dg, 'blue', { r: 0.05, head: 0.3, headR: 0.13, name: "Dirección" });
    let pk = 0;
    labels.push({ ...mark('', () => P(1.15, 1.05, 0.2)), text: () => `plane ${M.PLANES[pk][0]}` },
      { ...mark('', () => P(1.15, 0.85, 0.2)), text: () => `direction ${pk < 3 ? M.DIRS[pk][0] : '[2̄21]'}` });
    // the plane hx + ky + lz = 1 (cell units) clipped to the cube: where it crosses the cube's edges, in order round it
    const EDGES = []; for (const ax of [0, 1, 2]) for (const p of [0, 1]) for (const q of [0, 1]) { const A = [0, 0, 0], Bv = [0, 0, 0]; A[(ax + 1) % 3] = Bv[(ax + 1) % 3] = p; A[(ax + 2) % 3] = Bv[(ax + 2) % 3] = q; Bv[ax] = 1; EDGES.push([A, Bv]); }
    function setPlane(hkl) {
      const f = p => hkl[0] * p[0] + hkl[1] * p[1] + hkl[2] * p[2] - 1, pts = [];
      for (const [A, Bv] of EDGES) { const fa = f(A), fb = f(Bv); if (Math.abs(fa) < 1e-9) pts.push(A); else if (fa * fb < 0) { const t = fa / (fa - fb); pts.push(A.map((v, i) => v + (Bv[i] - v) * t)); } }
      const uniq = pts.filter((p, i) => pts.findIndex(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 1e-6) === i);
      const c = [0, 1, 2].map(i => uniq.reduce((s, p) => s + p[i], 0) / uniq.length), n = V(...hkl).normalize(), e1 = V(...uniq[0].map((v, i) => v - c[i])).normalize(), e2 = n.clone().cross(e1);
      uniq.sort((p, q) => { const vp = V(...p.map((v, i) => v - c[i])), vq = V(...q.map((v, i) => v - c[i])); return Math.atan2(vp.dot(e2), vp.dot(e1)) - Math.atan2(vq.dot(e2), vq.dot(e1)); });
      const idx = []; for (let i = 1; i < uniq.length - 1; i++) idx.push(0, i, i + 1);
      uniq.forEach((p, i) => pos.set(P(...p).toArray(), i * 3));
      geo.setIndex(idx); geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
    }
    let last = -1;
    ups.push(s => {
      const { k, w } = M.planeAt(M.U(s, 'miller'));
      pk = k;
      if (k !== last) { setPlane(M.millerOf(M.PLANES[k][1])); last = k; }
      pmat.uniforms.uOpacity.value = 0.45 * M.gb(w, 0, 0.08, 0.92, 1);
      const [t, hd] = k < 3 ? [[0, 0, 0], M.DIRS[k][1]] : [M.DIR_EX.tail, M.DIR_EX.head];
      setArrow(da, P(...t), P(...hd).sub(P(...t)).multiplyScalar(M.gb(w, 0, 0.12, 0.92, 1) + 1e-3));
    });
  }

  // ---------- 1.7 Bragg's law: two rays off two planes, the lower one's extra path in red ----------
  {
    const { d } = M.BRAGG, x0 = ST.bragg - 3, L = 4.2;
    const ag = asm('planes', root, { title: "Planos de átomos", sub: `espaciamiento d` });
    for (let n = 0; n < 3; n++) for (let i = -4; i <= 4; i++) atomBall(ag, 0.16, [x0 + i * 0.8, -n * d, 0], { pal: 'paper', name: "Átomo" });
    const rg = asm('rays', root, { title: "Los rayos X", sub: "entran a un ángulo θ, salen a un ángulo θ, en planos sucesivos" });
    const rays = Array.from({ length: 4 }, () => rod(rg, { r: 0.04, pal: 'blue', name: "Rayo X" }));
    const xg = asm('extra', root, { title: "El camino extra", sub: "2d sen θ: en fase cuando es un número entero de longitudes de onda" });
    const ex = [0, 1].map(() => rod(xg, { r: 0.06, pal: 'red', name: "Camino extra" }));
    const B = graphBoard(root, { at: [ST.bragg + 3.2, -1.6, 0], x: [10, 50], y: [0, 1], unit: [0.12, 3], grid: [5, 0.25], ticks: [10, 0.5], axes: false });
    const ig = asm('intensity', root, { title: "La lectura del detector", sub: "un pico en el ángulo de Bragg" });
    curve(B, ig, th => Math.exp(-(((th - M.BRAGG.theta) / 2.2) ** 2)), 10, 50, { r: 0.03 });
    const now = dot(ig, { r: 0.1, pal: 'red', name: "Este ángulo" }); now.userData.home = null;
    labels.push(...B.tickLabels({ xName: "θ (°)", yName: 'intensity', xTicks: true }), mark("<i>d</i>", () => V(x0 - 3.8, -d / 2, 0)));
    let th = 30;
    labels.push({ ...mark('', () => V(x0, 2.6, 0)), text: () => `θ = ${th.toFixed(1)}°` });
    ups.push(s => {
      th = M.braggTh(M.U(s, 'bragg'));
      const t = th * Math.PI / 180, din = V(Math.cos(t), -Math.sin(t), 0), dout = V(Math.cos(t), Math.sin(t), 0);
      [V(x0, 0, 0), V(x0, -d, 0)].forEach((h, i) => { setRod(rays[2 * i], h.clone().addScaledVector(din, -L), h); setRod(rays[2 * i + 1], h, h.clone().addScaledVector(dout, L)); });
      const h2 = V(x0, -d, 0), e = d * Math.sin(t);
      setRod(ex[0], h2.clone().addScaledVector(din, -e), h2); setRod(ex[1], h2, h2.clone().addScaledVector(dout, e));
      putAt(B, now, th, Math.exp(-(((th - M.BRAGG.theta) / 2.2) ** 2)), 0.08);
    });
  }

  // ---------- 1.8 grains growing from nuclei until they meet; glass beside them ----------
  {
    const R = rng(18), W = 8, sp = 0.3, x0 = ST.grains - 2.5;
    const seeds = Array.from({ length: M.GRAINS }, () => [(R() - 0.5) * W, (R() - 0.5) * W, R() * Math.PI]);
    const gg = asm('grains', root, { title: "Un policristal", sub: "granos, cada uno un cristal girado a su manera" });
    const lg = asm('grain', root, { title: "Un grano", sub: "un monocristal, recortado por sus vecinos" });
    const geo = new THREE.SphereGeometry(0.12, 12, 8), m4 = new THREE.Matrix4();
    const meshes = seeds.map(([sx, sy, ang], gi) => {
      const pts = [], c = Math.cos(ang), s = Math.sin(ang);
      for (let i = -40; i <= 40; i++) for (let j = -40; j <= 40; j++) {
        const x = sx + (i * c - j * s) * sp, y = sy + (i * s + j * c) * sp;
        if (Math.abs(x) > W / 2 || Math.abs(y) > W / 2) continue;
        const dd = Math.hypot(x - sx, y - sy);
        if (seeds.every(([qx, qy], k) => k === gi || Math.hypot(x - qx, y - qy) > dd)) pts.push([x, y, dd]);
      }
      const m = new THREE.InstancedMesh(geo, gi === 0 ? shadeMat('red') : shadeMat(['paper', 'dark', 'base'][gi % 3]), pts.length);
      m.userData = { tone: 0.4, baseTone: 0.4, part: gi === 0 ? "El grano marcado" : "Grano", home: null, ex: V() };
      m.frustumCulled = false; (gi === 0 ? lg : gg).add(m);
      return [m, pts];
    });
    const glg = asm('glass', root, { title: "Un sólido no cristalino", sub: "vidrio: sin orden de largo alcance" });
    const gpts = [];
    for (let tries = 0; gpts.length < 160 && tries < 20000; tries++) { const p = [(R() - 0.5) * 3.6, (R() - 0.5) * 3.6]; if (gpts.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.22)) gpts.push(p); }
    gpts.forEach(([x, y]) => atomBall(glg, 0.1, [ST.grains + 4.4 + x, y, 0], { pal: 'blue', tone: 'lo', name: "Átomo en el vidrio" }));
    labels.push(mark('polycrystal', () => V(x0, W / 2 + 0.6, 0), 'board'), mark('glass', () => V(ST.grains + 4.4, 2.5, 0), 'board'));
    const maxD = W * 0.75;
    ups.push(s => {
      const { grow } = M.grainAt(M.U(s, 'grains')), r = grow * maxD;
      for (const [m, pts] of meshes) { let n = 0; for (const [x, y, dd] of pts) if (dd < r) m.setMatrixAt(n++, m4.makeTranslation(x0 + x, y, 0)); m.count = n; m.instanceMatrix.needsUpdate = true; m.visible = n > 0; }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
