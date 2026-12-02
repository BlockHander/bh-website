// The figure: one scene per topic, spread along +x, the camera flying between them page by page.
// Particle scenes are boxes of space-filling molecules whose atoms travel from reactant to product molecules (the
// atoms are never made or lost, only regrouped); the bench scenes (beakers, a burette) are paper solids and glass.
// Colour code: atoms in the molecules kit's colours (C ink, O red, N blue, H paper); where ions are drawn, the ones
// that react are red and ink, the spectators blue and paper; electrons red.
import * as THREE from 'three';
import { graphBoard, liveCurve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat } from '../engine/parts.js';
import { atom, ELEMENTS } from '../molecules.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { evid: 0, ionic: 16, mix: 32, phase: 48, limit: 66, titr: 84, types: 104, proton: 120, redox: 136 };
const TAU = Math.PI * 2;

// ---------- molecule templates: [element, x, y, z] in world units, space-filling (neighbours overlap) ----------
const tet = [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]].map(v => V(...v).normalize());
const TPL = {
  CO: [['C', -0.22, 0, 0], ['O', 0.22, 0, 0]],
  O2: [['O', -0.21, 0, 0], ['O', 0.21, 0, 0]],
  CO2: [['O', -0.44, 0, 0], ['C', 0, 0, 0], ['O', 0.44, 0, 0]],
  H2: [['H', -0.13, 0, 0], ['H', 0.13, 0, 0]],
  N2: [['N', -0.22, 0, 0], ['N', 0.22, 0, 0]],
  NH3: [['N', 0, 0.08, 0], ['H', 0.36, -0.08, 0], ['H', -0.18, -0.08, 0.31], ['H', -0.18, -0.08, -0.31]],
  H2O: [['O', 0, 0.07, 0], ['H', 0.29, -0.16, 0], ['H', -0.29, -0.16, 0]],
  CH4: [['C', 0, 0, 0], ...tet.map(v => ['H', ...v.clone().multiplyScalar(0.38).toArray()])],
  Ag: [['Ag', 0, 0, 0]], Cl: [['Cl', 0, 0, 0]], Na: [['Na', 0, 0, 0]],
  NO3: [['N', 0, 0, 0], ...[0, 1, 2].map(k => ['O', 0.36 * Math.cos(k * TAU / 3), 0.36 * Math.sin(k * TAU / 3), 0])],
};

// a little random that is the same every load
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });

// a molecule's place at time c: a base point, a wobble of integer harmonics of the run (so it loops), and a spin
function mover(base, amp = 0.25, spin = true) {
  const k = [1, 2, 3].map(() => 1 + Math.floor(rnd() * 3)), ph = [0, 1, 2].map(() => rnd() * TAU);
  const axis = V(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(), turns = spin ? (rnd() < 0.5 ? -1 : 1) : 0, a0 = rnd() * TAU;
  return {
    base: V(...base), amp, axis, turns, a0, at: V(), ang: 0,
    step(c) {
      const w = TAU * c / M.RUN;
      this.at.set(Math.sin(k[0] * w + ph[0]), Math.sin(k[1] * w + ph[1]), Math.sin(k[2] * w + ph[2])).multiplyScalar(this.amp).add(this.base);
      this.ang = this.a0 + turns * w;
    },
  };
}

// a box of reacting molecules. R, P: [{ tpl, at, g, amp?, same?, win? }] reactants and products; `same: i` makes a
// product the very molecule R[i] (a leftover, a spectator, or one that only moves); `win` is the product's turn in
// prog() (null: it never moves). Every other product slot takes the nearest unclaimed reactant atom of its element.
// Returns { atoms, update(c), center(i) }.
function swarm(parent, R, P, { n, scale = 0.85, sizes = {}, pal = {}, opt } = {}) {
  const rm = R.map(r => ({ ...r, mv: mover(r.at, r.amp ?? 0.22, r.spin ?? true) }));
  const pm = P.map(p => ({ ...p, mv: p.same !== undefined ? rm[p.same].mv : mover(p.at, p.amp ?? 0.22, p.spin ?? true) }));
  const atoms = [];
  rm.forEach((r, i) => TPL[r.tpl].forEach(([el, x, y, z], s) => atoms.push({ el, r: i, off: V(x, y, z), g: r.g, home: V(x, y, z).add(r.mv.base), claimed: false })));
  // the `same` products first, so the nearest-atom search never takes one of their atoms
  const claim = keep => pm.forEach((p, j) => (p.same !== undefined) === keep && TPL[p.tpl].forEach(([el, x, y, z], s) => {
    let a;
    if (keep) a = atoms.filter(q => q.r === p.same)[s];
    else {
      const want = V(x, y, z).add(p.mv.base);
      a = atoms.filter(q => !q.claimed && q.el === el).sort((u, v) => u.home.distanceTo(want) - v.home.distanceTo(want))[0];
    }
    a.claimed = true; a.p = j; a.poff = V(x, y, z);
  }));
  claim(true); claim(false);
  for (const a of atoms) a.mesh = atom(a.g, a.el, a.home.toArray(), { scale: sizes[a.el] ?? scale, pal: pal[a.el], name: { H: "Hidrógeno", C: "Carbono", N: "Nitrógeno", O: "Oxígeno", Ag: 'Ag⁺', Cl: 'Cl⁻', Na: 'Na⁺' }[a.el] });
  const A = V(), B = V();
  return {
    atoms, rm, pm,
    update(c) {
      for (const r of rm) r.mv.step(c);
      for (const p of pm) if (p.same === undefined) p.mv.step(c);
      for (const a of atoms) {
        const r = rm[a.r], p = pm[a.p];
        A.copy(a.off).applyAxisAngle(r.mv.axis, r.mv.ang).add(r.mv.at);
        const u = p.win === null || p.win === undefined ? 0 : M.prog(c, p.win, n, opt);
        if (u > 0) { B.copy(a.poff).applyAxisAngle(p.mv.axis, p.mv.ang).add(p.mv.at); A.lerp(B, u); }
        a.mesh.position.copy(A);
      }
    },
  };
}

// a particle-diagram box: ink edges and a faint floor
function frame(parent, [cx, cy, cz], [w, h, d]) {
  const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, z0 = cz - d / 2, z1 = cz + d / 2, s = [];
  for (const [ya, za, yb, zb] of [[y0, z0, y0, z1], [y1, z0, y1, z1], [y0, z0, y1, z0], [y0, z1, y1, z1]]) s.push(x0, ya, za, x0, yb, zb, x1, ya, za, x1, yb, zb);
  for (const [y, z] of [[y0, z0], [y0, z1], [y1, z0], [y1, z1]]) s.push(x0, y, z, x1, y, z);
  lines(parent, s, COLOR.mid);
  part(parent, box(w, 0.04, d, 0.01), { pal: 'board', tone: 'faint', pos: [cx, y0 - 0.03, cz], name: "Piso" });
}
// grid points filling a box (molecule starting places), jittered
function spots(n, [cx, cy, cz], [w, h, d], cols) {
  const rows = Math.ceil(n / cols), out = [];
  for (let i = 0; i < n; i++) {
    const c = i % cols, r = Math.floor(i / cols);
    out.push([cx + (cols > 1 ? (c / (cols - 1) - 0.5) * w : 0) + (rnd() - 0.5) * 0.3, cy + (rows > 1 ? (r / (rows - 1) - 0.5) * h : 0) + (rnd() - 0.5) * 0.3, cz + (rnd() - 0.5) * d]);
  }
  return out;
}

// glass: an open wall (no ink edges of its own, so what is inside keeps its edges) with ink rims
const glassMat = shadeMat('paper', { opacity: 0.16 });
const rimMat = new THREE.LineBasicMaterial({ color: COLOR.mid });
function rim(parent, r, pos) {
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CircleGeometry(r, 56).rotateX(-Math.PI / 2)), rimMat);
  e.userData = { noEdge: true }; e.position.set(...pos); parent.add(e);
}
function glass(parent, geo, pos) { const m = new THREE.Mesh(geo, glassMat); m.position.set(...pos); m.userData = { noEdge: true }; parent.add(m); return m; }
function liquid(parent, geo, pos, pal = 'blue', opacity = 0.14) { const m = new THREE.Mesh(geo, shadeMat(pal, { opacity })); m.position.set(...pos); m.userData = { noEdge: true }; parent.add(m); return m; }
// a beaker of radius r and height h standing on y = y0, its liquid to height f·h
function beaker(parent, x, y0, r, h, f, pal = 'blue') {
  glass(parent, new THREE.CylinderGeometry(r, r, h, 56, 1, true), [x, y0 + h / 2, 0]);
  rim(parent, r, [x, y0 + h, 0]); rim(parent, r, [x, y0, 0]);
  part(parent, cyl(r, 0.03, 56), { pal: 'paper', tone: 'lo', pos: [x, y0 + 0.015, 0], name: "Vaso de precipitados" });
  return liquid(parent, new THREE.CylinderGeometry(r - 0.02, r - 0.02, h * f, 56), [x, y0 + h * f / 2 + 0.03, 0], pal);
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const st = { c: 0 };   // the clock, for labels that come and go

  // ---------- 4.1 evidence: ice melting (physical) beside magnesium fizzing in acid (chemical) ----------
  {
    const X = ST.evid, L = X - 1.7, R = X + 1.7, y0 = -1.4, r = 1.15, h = 2.6, f = 0.62, top = y0 + h * f;
    beaker(root, L, y0, r, h, f); beaker(root, R, y0, r, h, f);
    const ig = asm('ice', root, { title: "Fusión del hielo", sub: "H₂O(s) → H₂O(l): un cambio físico" });
    const ice = part(ig, box(1, 1, 1, 0.06), { pal: 'paper', tone: 'hi', name: "Hielo" });
    const mg = asm('mg', root, { title: "Magnesio en ácido", sub: 'Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)' });
    const strip = part(mg, new THREE.BoxGeometry(0.16, 1, 0.04), { pal: 'dark', tone: 'hi', name: "Cinta de magnesio" });
    strip.rotation.z = 0.32;
    const bg = asm('bubbles', root, { title: "Burbujas de hidrógeno", sub: "un gas que antes no estaba" });
    const bubGeo = new THREE.SphereGeometry(1, 16, 10), bubMat = shadeMat('paper', { opacity: 0.7 });
    const bubs = Array.from({ length: 18 }, (_, i) => ({ m: part(bg, bubGeo, { pal: 'paper', tone: 'mid', name: "Burbuja de H₂", mat: bubMat }), s: i / 18, r: 0.04 + 0.04 * rnd(), off: rnd() - 0.5, sway: rnd() * TAU }));
    labels.push(mark("hielo en agua", () => V(L, y0 - 0.35, 0)), mark("magnesio en ácido", () => V(R, y0 - 0.35, 0)),
      mark('physical', () => V(L, y0 + h + 0.35, 0), 'board'), mark('chemical', () => V(R, y0 + h + 0.35, 0), 'board'));
    ups.push(s => {
      const p = M.evid(s.c), side = 0.95 * (1 - 0.75 * p);
      ice.scale.set(side, side, side); ice.position.set(L - 0.1, top - side * 0.3, 0.1); ice.rotation.y = 0.5;
      const len = 1.5 * (1 - 0.85 * p);
      strip.scale.y = len; strip.position.set(R - 0.1 - Math.sin(0.32) * len / 2 + 0.3, y0 + 0.05 + Math.cos(0.32) * len / 2, 0);
      const on = p > 0.001 && p < 0.999;
      for (const b of bubs) {
        const u = (s.c / 1.5 + b.s) % 1, at = b.off * len;
        b.m.visible = on;
        b.m.scale.setScalar(b.r * (0.6 + 0.6 * u));
        b.m.position.set(strip.position.x - Math.sin(0.32) * at + 0.12 * Math.sin(b.sway + u * 6), y0 + 0.05 + Math.cos(0.32) * (at + len / 2) + u * (top - y0 - 0.2 - Math.cos(0.32) * (at + len / 2)), 0.09 * Math.cos(b.sway));
      }
    });
  }

  // ---------- 4.2 net ionic: Ag⁺ and Cl⁻ find each other and fall out as AgCl(s); Na⁺ and NO₃⁻ only drift ----------
  {
    const X = ST.ionic, y0 = -1.9, r = 2.3, h = 3.9, f = 0.9;
    beaker(root, X, y0, r, h, f);
    const pg = asm('precip', root, { title: "Ag⁺ y Cl⁻", sub: "los iones que reaccionan: Ag⁺(aq) + Cl⁻(aq) → AgCl(s)" });
    const sg = asm('spect', root, { title: "Iones espectadores", sub: "Na⁺ y NO₃⁻: en disolución antes y después" });
    const n = M.IONIC.pairs, free = spots(4 * n, [X, y0 + 1.9, 0], [3.2, 2.1, 1.8], 6);
    const order = free.map((_, i) => i).sort(() => rnd() - 0.5), at = i => free[order[i]];
    const R = [], P = [];
    for (let k = 0; k < n; k++) { R.push({ tpl: 'Ag', at: at(k), g: pg, amp: 0.3 }); R.push({ tpl: 'Cl', at: at(n + k), g: pg, amp: 0.3 }); }
    for (let k = 0; k < n; k++) { R.push({ tpl: 'Na', at: at(2 * n + k), g: sg, amp: 0.35 }); R.push({ tpl: 'NO3', at: at(3 * n + k), g: sg, amp: 0.35 }); }
    // the solid: a little rock-salt slab on the floor, 3 × 2 × 2, ions alternating
    const lat = [], a = 0.5;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) lat.push([[X - 0.3 + (i - 1) * a, y0 + 0.36 + j * a, (k - 0.5) * a], (i + j + k) % 2]);
    const ag = lat.filter(l => l[1] === 0), cl = lat.filter(l => l[1] === 1);
    for (let k = 0; k < n; k++) { P.push({ tpl: 'Ag', at: ag[k][0], amp: 0, spin: false, win: k }); P.push({ tpl: 'Cl', at: cl[k][0], amp: 0, spin: false, win: k }); }
    for (let k = 0; k < 2 * n; k++) P.push({ tpl: R[2 * n + k].tpl, same: 2 * n + k, win: null });
    const ionic = swarm(root, R, P, { n, sizes: { Ag: 0.5, Cl: 0.62, Na: 0.4, N: 0.55, O: 0.55 }, pal: { Ag: 'red', Cl: 'ink', Na: 'blue', N: 'base', O: 'base' } });
    const sp = ionic.atoms.find(q => q.el === 'Na').mesh, ni = ionic.atoms.find(q => q.el === 'N').mesh;
    const ag0 = ionic.atoms.find(q => q.el === 'Ag').mesh, cl0 = ionic.atoms.find(q => q.el === 'Cl').mesh;
    labels.push(mark("Na<sup>+</sup>", () => sp.position.clone().add(V(0.3, 0.42, 0))), mark("NO<sub>3</sub><sup>−</sup>", () => ni.position.clone().add(V(0.4, 0.5, 0))),
      mark("Ag<sup>+</sup>", () => ag0.position.clone().add(V(0.3, 0.42, 0.3))), mark("Cl<sup>−</sup>", () => cl0.position.clone().add(V(0.36, 0.46, 0.3))),
      mark('AgCl(<i>s</i>)', () => M.paired(st.c) > 3 ? V(X + 1.15, y0 + 0.35, 0.6) : null, 'board'));
    ups.push(s => ionic.update(s.c));
  }

  // ---------- 4.3 a particle diagram: 4 CO + 2 O₂ → 4 CO₂ ----------
  {
    const X = ST.mix, C = [X, 0, 0], S = [5.2, 3.2, 2];
    frame(root, C, [S[0] + 1, S[1] + 1, S[2] + 1]);
    const cg = asm('co', root, { title: "Monóxido de carbono", sub: "cuatro moléculas de CO" }), og = asm('o2', root, { title: "Oxígeno", sub: "dos moléculas de O₂: cada una da un O a dos CO₂" });
    const at = spots(6, C, [4.4, 2.4, 1.2], 3), pat = spots(4, C, [4, 2.2, 1.2], 2);
    const R = [0, 1, 2, 3].map(i => ({ tpl: 'CO', at: at[[0, 2, 3, 5][i]], g: cg })).concat([1, 4].map(i => ({ tpl: 'O2', at: at[i], g: og })));
    const P = pat.map((p, k) => ({ tpl: 'CO2', at: p, win: k }));
    const sw = swarm(root, R, P, { n: 4 });
    labels.push(mark("2CO + O<sub>2</sub> → 2CO<sub>2</sub>", () => V(X - S[0] / 2 - 0.5, S[1] / 2 + 0.95, 0.5), 'board'));
    ups.push(s => sw.update(s.c));
  }

  // ---------- 4.4 physical and chemical: water boiling (molecules leave whole) beside water decomposing ----------
  {
    const X = ST.phase, L = [X - 2.5, 0, 0], Rt = [X + 2.5, 0, 0], S = [4.2, 4, 2.4];
    frame(root, L, S); frame(root, Rt, S);
    const bg = asm('boil', root, { title: "Ebullición", sub: "H₂O(l) → H₂O(g): solo se rompen las atracciones entre moléculas" });
    const sg = asm('split', root, { title: "Descomposición", sub: "2H₂O → 2H₂ + O₂: se rompen enlaces O–H y se forman enlaces nuevos" });
    const liq = spots(M.PHASE.boil, [L[0], -1.15, 0], [2.0, 0.65, 1.0], 4), gas = spots(M.PHASE.boil, [L[0], 0.35, 0], [2.6, 1.9, 1.2], 4);
    const R1 = liq.map(p => ({ tpl: 'H2O', at: p, g: bg, amp: 0.06 }));
    const order = [5, 2, 7, 0, 4, 1, 6, 3];
    const P1 = gas.map((p, k) => ({ tpl: 'H2O', same: k, win: order[k] }));
    const s1 = swarm(root, R1, P1, { n: M.PHASE.boil });
    // the moving ones keep their own (liquid) wobble, so their gas positions are set by hand: same molecule, new base
    P1.forEach((p, k) => { s1.pm[k].same = undefined; s1.pm[k].mv = mover(gas[k], 0.3); });
    const at2 = spots(M.PHASE.split, Rt, [2.6, 2.2, 1.2], 2), pt2 = spots(6, Rt, [2.8, 2.6, 1.4], 2);
    const R2 = at2.map(p => ({ tpl: 'H2O', at: p, g: sg }));
    const P2 = pt2.map((p, k) => ({ tpl: k < 4 ? 'H2' : 'O2', at: p, win: [0, 2, 3, 5, 1, 4][k] }));
    const s2 = swarm(root, R2, P2, { n: 6 });
    labels.push(mark('physical', () => V(L[0] - 0.4, S[1] / 2 + 0.4, 0), 'board'), mark('chemical', () => V(Rt[0] - 0.45, S[1] / 2 + 0.4, 0), 'board'));
    ups.push(s => { s1.update(s.c); s2.update(s.c); });
  }

  // ---------- 4.5 limiting reactant: 4 N₂ + 9 H₂ → 6 NH₃, one N₂ left over ----------
  {
    const X = ST.limit, C = [X, 0, 0], S = [6, 3.6, 2.2];
    frame(root, C, [S[0] + 1, S[1] + 1, S[2] + 1]);
    const ng = asm('n2', root, { title: "Nitrógeno", sub: "N₂ que reacciona" }), hg = asm('h2', root, { title: "Hidrógeno", sub: "el reactivo limitante: nueve H₂, todos consumidos" });
    const xg = asm('excess', root, { title: "El reactivo en exceso", sub: "un N₂ sin H₂ restante con el cual reaccionar" });
    const at = spots(M.LIMIT.n2 + M.LIMIT.h2, C, [5.2, 2.8, 1.4], 5), ord = [0, 3, 6, 9, 12, 1, 2, 4, 5, 7, 8, 10, 11];
    const R = [], P = [];
    for (let i = 0; i < M.LIMIT.n2; i++) R.push({ tpl: 'N2', at: at[ord[i]], g: i === M.LIMIT.n2 - 1 ? xg : ng });
    for (let i = 0; i < M.LIMIT.h2; i++) R.push({ tpl: 'H2', at: at[ord[M.LIMIT.n2 + i]], g: hg });
    const pat = spots(M.LIMIT_NH3, [X - 0.6, 0, 0], [4.2, 2.6, 1.2], 3);
    pat.forEach((p, k) => P.push({ tpl: 'NH3', at: p, win: k }));
    P.push({ tpl: 'N2', same: M.LIMIT.n2 - 1, win: null });
    R[M.LIMIT.n2 - 1].at = [X + 2.4, 1.1, 0.3];
    const sw = swarm(root, R, P, { n: M.LIMIT_NH3 });
    const left = sw.atoms.find(a => a.r === M.LIMIT.n2 - 1).mesh;
    labels.push(mark("N<sub>2</sub> + 3H<sub>2</sub> → 2NH<sub>3</sub>", () => V(X - S[0] / 2 - 0.5, S[1] / 2 + 0.95, 0.5), 'board'),
      mark("sobrante", () => M.formed(st.c, M.LIMIT_NH3) === M.LIMIT_NH3 ? left.position.clone().add(V(0.1, 0.55, 0)) : null));
    ups.push(s => sw.update(s.c));
  }

  // ---------- 4.6 titration: NaOH from a burette into HCl, the indicator turning at equivalence ----------
  {
    const X = ST.titr, bx = X - 3.3, T = M.TITR;
    const top = 4.9, bot = 1.0, mlPer = (top - 0.25 - bot - 0.2) / 30;   // the burette reads 0 near the top, 30 near the bottom
    // stand
    part(root, box(2.9, 0.08, 1.2, 0.02), { pal: 'base', tone: 'lo', pos: [bx - 0.25, -1.93, 0], name: "Soporte" });   // under the whole flask
    part(root, cyl(0.04, 7.1, 12), { pal: 'dark', tone: 'lo', pos: [bx - 1.2, 1.6, -0.3], name: "Soporte" });
    part(root, box(1.25, 0.1, 0.1, 0.02), { pal: 'dark', tone: 'lo', pos: [bx - 0.6, 3.6, -0.15], name: "Pinza" });
    const bg = asm('burette', root, { title: "La bureta", sub: `NaOH ${T.cB.toFixed(3)} M, el titulante` });
    glass(root, new THREE.CylinderGeometry(0.13, 0.13, top - bot, 32, 1, true), [bx, (top + bot) / 2, 0]); rim(root, 0.13, [bx, top, 0]);
    const col = liquid(bg, new THREE.CylinderGeometry(0.11, 0.11, 1, 24).translate(0, -0.5, 0), [bx, top - 0.25, 0], 'blue', 0.35);   // top at its origin
    part(bg, cyl(0.13, 0.05, 32), { pal: 'paper', tone: 'lo', pos: [bx, bot, 0], name: "Bureta" });
    part(bg, box(0.42, 0.1, 0.1, 0.02), { pal: 'ink', tone: 'hi', pos: [bx, bot - 0.15, 0], name: "Llave de paso" });
    part(bg, cyl(0.035, 0.45, 12, 0.015), { pal: 'paper', tone: 'mid', pos: [bx, bot - 0.42, 0], name: "Punta" });
    const tk = [];
    for (let v = 0; v <= 30; v += 1) { const y = top - 0.25 - v * mlPer, w = v % 5 ? 0.06 : 0.12; tk.push(bx - 0.135, y, 0.06, bx - 0.135 + w, y, 0.11); }
    lines(root, tk, COLOR.axis);
    const drop = part(bg, new THREE.SphereGeometry(0.055, 16, 10), { pal: 'blue', tone: 'mid', name: "Gota" });
    // flask
    const fg = asm('flask', root, { title: "El matraz", sub: `${T.Va.toFixed(2)} mL de HCl y un indicador, el analito` });
    const fy = -1.9, fh = 1.45, rb = 1.0, rt = 0.3, lh = 0.62;
    glass(root, new THREE.CylinderGeometry(rt, rb, fh, 48, 1, true), [bx, fy + fh / 2, 0]);
    glass(root, new THREE.CylinderGeometry(rt, rt, 0.55, 32, 1, true), [bx, fy + fh + 0.27, 0]);
    rim(root, rb, [bx, fy, 0]); rim(root, rt, [bx, fy + fh + 0.55, 0]);
    part(fg, cyl(rb, 0.03, 48), { pal: 'paper', tone: 'lo', pos: [bx, fy + 0.015, 0], name: "Matraz" });
    const rl = rb - (rb - rt) * lh / fh, lgeo = new THREE.CylinderGeometry(rl - 0.02, rb - 0.02, lh, 48);
    const clear = liquid(fg, lgeo, [bx, fy + lh / 2 + 0.03, 0], 'blue', 0.12), pink = liquid(fg, lgeo, [bx, fy + lh / 2 + 0.03, 0], 'red', 0.4);
    // the graph: mmol of acid left (ink) and of OH⁻ in excess (blue) against mL of NaOH added
    const B = graphBoard(root, { at: [X + 0.6, -1.0, 0], x: [0, 25], y: [0, 2], unit: [0.2, 1.6], grid: [1, 0.25], ticks: [5, 0.5] });
    const gg = asm('titgraph', root, { title: "Moles, conforme se agrega la base", sub: "el ácido restante baja a cero en la equivalencia; luego se acumula OH⁻" });
    const aL = liveCurve(B, gg, { pal: 'ink', r: 0.035, name: "Ácido restante" }), bX = liveCurve(B, gg, { pal: 'blue', r: 0.035, name: "OH⁻ en exceso" });
    const eqd = dot(gg, { pal: 'red', r: 0.1, name: "Punto de equivalencia" }); putAt(B, eqd, T.Veq, 0, 0.08);
    const now = dot(gg, { r: 0.08, name: "Ahora" });
    const dash = []; for (let y = 0; y < 2; y += 0.16) dash.push(...B.P(T.Veq, y, 0.01).toArray(), ...B.P(T.Veq, y + 0.08, 0.01).toArray());
    lines(root, dash, COLOR.redDark);
    labels.push(...B.tickLabels({ xName: '<span></span>', yName: "<span>mmol</span>" }), mark("NaOH agregado (mL)", () => B.P(12.5, 0).add(V(-0.7, -0.55, 0)), 'axis'),
      mark("H<sup>+</sup> restante", () => B.P(3, M.acidLeft(3)).add(V(0.25, 0.3, 0))), mark("OH<sup>−</sup> en exceso", () => B.P(24, M.baseXs(24)).add(V(-0.6, 0.45, 0))),
      mark('equivalence', () => B.P(T.Veq, 2).add(V(-0.75, 0.25, 0))), mark('NaOH', () => V(bx + 0.3, top - 0.1, 0)), mark("HCl + indicador", () => V(bx - 0.9, fy - 0.35, 0.6)));
    ups.push(s => {
      const v = M.titrV(s.c), t = M.cyc(s.c);
      const level = top - 0.25 - v * mlPer;
      col.position.y = level; col.scale.y = level - bot;
      const dripping = t > T.t0 && t < T.t0 + T.dur, u = (s.c * 2.5) % 1;
      drop.visible = dripping; drop.position.set(bx, bot - 0.66 - u * (bot - 0.66 - (fy + lh + 0.05)), 0);
      pink.visible = v >= T.Veq; clear.visible = !pink.visible;
      aL.set(M.acidLeft, 0, Math.max(Math.min(v, T.Veq), 0.02)); bX.set(M.baseXs, T.Veq, Math.max(v, T.Veq + 0.02));
      aL.visible = v > 0.05; bX.visible = v > T.Veq;
      putAt(B, now, v, v < T.Veq ? M.acidLeft(v) : M.baseXs(v), 0.09);
    });
  }

  // ---------- 4.7 types: combustion of methane, 2CH₄ + 4O₂ → 2CO₂ + 4H₂O ----------
  {
    const X = ST.types, C = [X, 0, 0], S = [5.6, 3.4, 2.2];
    frame(root, C, [S[0] + 1, S[1] + 1, S[2] + 1]);
    const cg = asm('ch4', root, { title: "Metano", sub: "el combustible: su C y su H terminan en CO₂ y H₂O" });
    const og = asm('oxy', root, { title: "Oxígeno", sub: "O₂, el agente oxidante: 0 → −2" });
    const at = spots(6, C, [4.6, 2.4, 1.2], 3);
    const R = [{ tpl: 'CH4', at: at[1], g: cg }, { tpl: 'CH4', at: at[4], g: cg }, ...[0, 2, 3, 5].map(i => ({ tpl: 'O2', at: at[i], g: og }))];
    const pat = spots(6, C, [4.6, 2.4, 1.2], 3);
    const P = pat.map((p, k) => ({ tpl: k === 1 || k === 4 ? 'CO2' : 'H2O', at: p, win: [0, 1, 2, 3, 4, 5][k] }));
    const sw = swarm(root, R, P, { n: M.TYPES_N });
    labels.push(mark("CH<sub>4</sub> + 2O<sub>2</sub> → CO<sub>2</sub> + 2H<sub>2</sub>O", () => V(X - S[0] / 2 - 0.5, S[1] / 2 + 0.95, 0.5), 'board'));
    ups.push(s => sw.update(s.c));
  }

  // ---------- 4.8 Brønsted–Lowry: a proton hops from H₂O to NH₃ and back ----------
  {
    const X = ST.proton, sc = 0.62, rOH = 0.78, rNH = 0.8;
    const wg = asm('water', root, { title: "Agua", sub: "el ácido: el H₂O cede H⁺ y se convierte en OH⁻" });
    const ng = asm('ammonia', root, { title: "Amoniaco", sub: "la base: su par libre toma H⁺ y forma NH₄⁺" });
    const pg = asm('proton', root, { title: "El protón", sub: "H⁺: un núcleo de hidrógeno, lo que se transfiere" });
    const O = atom(wg, 'O', [0, 0, 0], { scale: sc * 1.4, name: "Oxígeno" }), Hw = atom(wg, 'H', [0, 0, 0], { scale: sc * 1.4, name: "Hidrógeno" });
    const N = atom(ng, 'N', [0, 0, 0], { scale: sc * 1.4, name: "Nitrógeno" }), Hn = [0, 1, 2].map(() => atom(ng, 'H', [0, 0, 0], { scale: sc * 1.4, name: "Hidrógeno" }));
    const Hp = atom(pg, 'H', [0, 0, 0], { scale: sc * 1.4, name: "H⁺" });
    const bW = rod(wg, { r: 0.07, pal: 'dark', name: "Enlace" }), bN = Hn.map(() => rod(ng, { r: 0.07, pal: 'dark', name: "Enlace" }));
    const bP = rod(pg, { r: 0.07, pal: 'dark', name: "Enlace" });
    const dW = V(Math.cos(104.5 * Math.PI / 180), Math.sin(104.5 * Math.PI / 180), 0).multiplyScalar(rOH);
    const a = (180 - 109.5) * Math.PI / 180, dN = [90, 210, 330].map(p => V(Math.cos(a), Math.sin(a) * Math.cos(p * Math.PI / 180), Math.sin(a) * Math.sin(p * Math.PI / 180)).multiplyScalar(rNH));
    const lpGeo = new THREE.SphereGeometry(0.2, 20, 14); lpGeo.scale(1, 1.7, 1);
    const lp = part(ng, lpGeo, { pal: 'blue', tone: 'faint', name: "Par libre", mat: shadeMat('blue', { opacity: 0.35 }) }); lp.rotation.z = Math.PI / 2; lp.userData.noEdge = true;
    let u = 0;
    const Op = V(), Np = V(), A = V(), Bv = V();
    labels.push(
      { ...mark('', () => Op.clone().add(V(-0.3, -0.9, 0)), 'board'), text: () => u < 0.5 ? "H<sub>2</sub>O" : "OH<sup>−</sup>" },
      { ...mark('', () => Np.clone().add(V(0.0, -0.9, 0)), 'board'), text: () => u < 0.5 ? "NH<sub>3</sub>" : "NH<sub>4</sub><sup>+</sup>" },
      { ...mark('', () => Op.clone().add(V(-0.45, -1.35, 0))), text: () => u < 0.5 ? 'acid' : "base conjugada" },
      { ...mark('', () => Np.clone().add(V(-0.1, -1.35, 0))), text: () => u < 0.5 ? 'base' : "ácido conjugado" },
      mark("H<sup>+</sup>", () => Hp.position.clone().add(V(-0.1, 0.5, 0))),
      mark("NH<sub>3</sub> + H<sub>2</sub>O ⇌ NH<sub>4</sub><sup>+</sup> + OH<sup>−</sup>", () => V(X - 2.6, 2.1, 0), 'board'));
    ups.push(s => {
      u = M.hop(s.c);
      const apart = 0.45 * u;
      Op.set(X - 1.3 - apart, 0, 0); Np.set(X + 1.1 + apart, 0, 0);
      O.position.copy(Op); Hw.position.copy(Op).add(dW); N.position.copy(Np);
      Hn.forEach((h, i) => h.position.copy(Np).add(dN[i]));
      A.copy(Op).add(V(rOH, 0, 0)); Bv.copy(Np).add(V(-rNH, 0, 0));
      Hp.position.copy(A).lerp(Bv, u); Hp.position.y += 0.35 * Math.sin(Math.PI * u);
      setRod(bW, Op, Hw.position); Hn.forEach((h, i) => setRod(bN[i], Np, h.position));
      if (u < 0.3) setRod(bP, Op, Hp.position); else if (u > 0.7) setRod(bP, Np, Hp.position); else bP.visible = false;
      lp.position.copy(Np).add(V(-0.42, 0, 0)); lp.visible = u < 0.5;
    });
  }

  // ---------- 4.9 redox: zinc atoms hand two electrons each to Cu²⁺ ions, and leave as Zn²⁺ ----------
  {
    const X = ST.redox, sp = 0.8, sx = X - 0.9, rows = 5, y0 = -1.6;   // sx: the zinc's surface column
    const zg = asm('zinc', root, { title: "Zinc metálico", sub: "Zn(s) → Zn²⁺(aq) + 2e⁻: se oxida, agente reductor" });
    const cg = asm('copper', root, { title: "Iones cobre(II)", sub: "Cu²⁺(aq) + 2e⁻ → Cu(s): se reduce, agente oxidante" });
    const eg = asm('electrons', root, { title: "Electrones", sub: "dos por cada átomo de zinc, transferidos directamente al Cu²⁺" });
    const sites = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < rows; j++) for (let k = 0; k < 2; k++) {
      const p = [sx - (2 - i) * sp, y0 + j * sp, -k * sp];
      if (i === 2 && k === 0 && j >= 1 && j <= 3) { sites[j - 1] = p; continue; }
      atom(zg, "Zn", p, { scale: 0.82, name: "Zn" });
    }
    liquid(root, new THREE.BoxGeometry(4.2, rows * sp + 0.4, 2.0), [sx + 0.5 + 2.1, y0 + (rows - 1) * sp / 2, -0.4], 'blue', 0.07);
    const ev = sites.map((site, k) => {
      const zn = atom(zg, "Zn", site, { scale: 0.82, name: "Zn" });
      const cu = atom(cg, "Cu", [0, 0, 0], { scale: 0.9, pal: 'blue', name: "Cu²⁺" });
      const far = mover([sx + 2.5 + 0.6 * k, site[1] + 0.3 * (k - 1), 0.3], 0.3), out = mover([sx + 2.9 - 0.4 * k, site[1] + 0.5, -0.6], 0.3);
      const es = [0, 1].map(() => part(eg, new THREE.SphereGeometry(0.09, 16, 10), { pal: 'red', tone: 'hi', name: "Electrón" }));
      return { site: V(...site), zn, cu, far, out, es, contact: V(site[0] + 0.82, site[1], site[2]) };
    });
    // the plain solution, two more Cu²⁺ waiting
    const spare = [[sx + 3.6, y0 + 3.3, 0.2], [sx + 3.9, y0 + 0.2, -0.3]].map(p => ({ m: atom(cg, "Cu", p, { scale: 0.9, pal: 'blue', name: "Cu²⁺" }), mv: mover(p, 0.3) }));
    const tmp = V(), RX0 = M.RX.arrive, RX1 = M.RX.cross;
    labels.push(mark('Zn(<i>s</i>)', () => V(sx - 2 * sp, y0 + rows * sp + 0.05, 0), 'board'),
      mark("Cu<sup>2+</sup>(<i>aq</i>)", () => spare[0].m.position.clone().add(V(0.3, 0.5, 0))),
      { ...mark('', () => { const k = ev.findIndex((e, i) => { const q = M.redoxU(st.c, i); return q > RX0 && q < RX1; }); return k < 0 ? null : ev[k].es[0].position.clone().add(V(0.05, 0.4, 0)); }), text: () => "2e<sup>−</sup>" },
      { ...mark('', () => M.redoxU(st.c, 1) > 0.85 ? ev[1].zn.position.clone().add(V(0.3, 0.55, 0)) : null), text: () => "Zn<sup>2+</sup>(<i>aq</i>)" },
      { ...mark('', () => M.redoxU(st.c, 1) > 0.85 ? ev[1].cu.position.clone().add(V(-0.25, 0.55, 0.5)) : null), text: () => 'Cu(<i>s</i>)' });
    ups.push(s => {
      for (const sv of spare) { sv.mv.step(s.c); sv.m.position.copy(sv.mv.at); }
      ev.forEach((e, k) => {
        const q = M.redoxU(s.c, k), sm = x => x * x * (3 - 2 * x);
        e.far.step(s.c); e.out.step(s.c);
        // Cu²⁺ in from the solution, then into the vacated site
        if (q < RX0) e.cu.position.copy(e.far.at).lerp(e.contact, sm(q / RX0));
        else if (q < RX1) e.cu.position.copy(e.contact);
        else e.cu.position.copy(e.contact).lerp(e.site, sm((q - RX1) / (1 - RX1)));
        e.cu.material = shadeMat(q >= RX1 ? 'ink' : 'blue');
        // Zn stays until its electrons have gone, then leaves as Zn²⁺
        if (q < RX1) e.zn.position.copy(e.site);
        else { tmp.copy(e.site).add(V(0.4, 0, 0.9)); e.zn.position.copy(e.site).lerp(tmp, sm(Math.min((q - RX1) / 0.12, 1))).lerp(e.out.at, sm(Math.max((q - RX1 - 0.12) / (1 - RX1 - 0.12), 0))); }
        e.zn.material = shadeMat(q >= RX0 + 0.05 ? 'paper' : 'dark');
        e.es.forEach((el, i) => {
          const w = (q - RX0) / (RX1 - RX0);
          el.visible = w > 0 && w < 1;
          el.position.copy(e.site).lerp(e.contact, sm(Math.min(Math.max(w * 1.1 - i * 0.1, 0), 1)));
          el.position.y += (i ? -1 : 1) * 0.16; el.position.z += 0.45 + 0.25 * Math.sin(Math.PI * Math.min(Math.max(w, 0), 1));
        });
      });
    });
  }

  return { labels, update: s => { st.c = s.c; for (const f of ups) f(s); } };
}
