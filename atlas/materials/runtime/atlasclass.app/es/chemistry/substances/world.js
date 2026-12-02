// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Particles are paper and ink balls from ../molecules.js; plots are graph paper from ../kit.js; apparatus is parts.js
// solids and ink lines. Colour code: red for what the page is about (an H-bond, the gas, a fast curve), blue for a
// second actor (a cation, a second gas, the solvent).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat, liveTube } from '../engine/parts.js';
import { atom } from '../molecules.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { ifm: 0, solid: 30, phase: 60, piston: 90, mb: 120, real: 150, soln: 180, chrom: 210, solub: 240, spec: 270, beer: 300 };
export const WU = 0.55;          // world metres per ångström in the water cluster
export const SU = 0.5;           // and in the solution
export const PIST = { r: 1.4, y0: -2.2, h: 4.0 };     // the piston's cylinder; the gas is h tall at 1.00 L
export const CH = { y0: -4.6, base: 1.0 };            // the chromatography strip's foot, its baseline above the foot (cm = m)
const TAU = Math.PI * 2;

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
// a seeded random stream, so the figure is the same on every load
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// the twelve edges of a box, centred at (x, y, z)
function boxLines(parent, [x, y, z], [w, h, d], color = COLOR.mid) {
  const X = [x - w / 2, x + w / 2], Y = [y - h / 2, y + h / 2], Z = [z - d / 2, z + d / 2], s = [];
  for (const a of Y) for (const b of Z) s.push(X[0], a, b, X[1], a, b);
  for (const a of X) for (const b of Z) s.push(a, Y[0], b, a, Y[1], b);
  for (const a of X) for (const b of Y) s.push(a, b, Z[0], a, b, Z[1]);
  return lines(parent, s, color);
}
// a circle of ink in the plane y = const
function ring(parent, [x, y, z], r, color = COLOR.mid, n = 64) {
  const s = [];
  for (let k = 0; k < n; k++) { const a = k / n * TAU, b = (k + 1) / n * TAU; s.push(x + r * Math.cos(a), y, z + r * Math.sin(a), x + r * Math.cos(b), y, z + r * Math.sin(b)); }
  return lines(parent, s, color);
}
// a ball that the explode springs leave alone (placed every frame)
const balls = new Map(), ballGeo = r => balls.get(r) ?? balls.set(r, new THREE.SphereGeometry(r, 20, 14)).get(r);
const ball = (parent, r, pal, name, tone = 'mid') => { const m = part(parent, ballGeo(r), { pal, tone, name }); m.userData.home = null; return m; };
const free = m => { m.userData.home = null; return m; };
// a water molecule placed each frame: an O, two H and two sticks; set(O, H1, H2) with world vectors
function water(parent, name = "Agua", scale = 1) {
  const O = free(atom(parent, 'O', [0, 0, 0], { scale, name })), H1 = free(atom(parent, 'H', [0, 0, 0], { scale, name })), H2 = free(atom(parent, 'H', [0, 0, 0], { scale, name }));
  const b1 = rod(parent, { r: 0.06 * scale, pal: 'dark', tone: 'lo', name }), b2 = rod(parent, { r: 0.06 * scale, pal: 'dark', tone: 'lo', name });
  return { set(o, h1, h2) { O.position.copy(o); H1.position.copy(h1); H2.position.copy(h2); setRod(b1, o, h1); setRod(b2, o, h2); } };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const v1 = V(), v2 = V(), v3 = V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), Y = V(0, 1, 0);

  // ---------- opener and 3.1: liquid water, hydrogen bonds forming and breaking ----------
  {
    const at = (p, out) => out.set(ST.ifm + p[0] * WU, p[1] * WU, p[2] * WU);
    const wg = asm('water', root, { title: "Moléculas de agua", sub: "polar, angular, rodando" });
    const dg = asm('dipole', root, { title: "El dipolo de una molécula", sub: "δ− en el oxígeno, δ+ en cada hidrógeno" });
    const hg = asm('hbond', root, { title: "Puentes de hidrógeno", sub: "H de una molécula hacia un par libre del O de la siguiente" });
    const mols = Array.from({ length: M.WATER_N }, (_, i) => water(i === 0 ? dg : wg, i === 0 ? "La molécula marcada" : "Agua"));
    const pool = Array.from({ length: 30 }, () => rod(hg, { r: 0.045, pal: 'red', tone: 'hi', name: "Puente de hidrógeno" }));
    const o0 = V(), h0 = V(), dir = V();
    labels.push(
      mark('δ−', () => dir.copy(o0).sub(h0).setLength(0.75).add(o0)),
      mark('δ+', () => dir.copy(h0).sub(o0).setLength(0.7).add(h0)));
    ups.push(s => {
      const W = M.waterFrame(s.c);
      W.forEach((w, i) => mols[i].set(at(w.O, v1), at(w.H[0], v2), at(w.H[1], v3)));
      at(W[0].O, o0); at(W[0].H[0], h0).add(at(W[0].H[1], v2)).multiplyScalar(0.5);
      const HB = M.hbonds(s.c);
      pool.forEach((r, k) => {
        if (3 * k >= HB.length) { r.visible = false; return; }
        const i = HB[3 * k], h = HB[3 * k + 1], j = HB[3 * k + 2];
        at(W[i].H[h], v1); at(W[j].O, v2);
        v3.subVectors(v2, v1); const L = v3.length();
        setRod(r, v1.addScaledVector(v3, 0.22 * WU / L), v2.addScaledVector(v3, -0.32 * WU / L));   // from the H ball's skin to the O's
      });
    });
  }

  // ---------- 3.2 four kinds of solid ----------
  {
    const R = rng(32), X0 = ST.solid - 5.4, gap = 3.6;
    const title = (k, html) => labels.push(mark(html, () => V(X0 + k * gap, 2.05, 0), 'board'));
    // ionic: a 3 × 3 × 3 block of NaCl, cations blue and small, anions paper and large
    const ig = asm('ionic', root, { title: "Un sólido iónico", sub: "NaCl: Na⁺ y Cl⁻ unidos por atracción de Coulomb" });
    const ions = [];
    for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) {
      const cat = (x + y + z) % 2 === 0, p = V(X0 + (x - 1) * 0.66, (y - 1) * 0.66, (z - 1) * 0.66);
      ions.push([ball(ig, cat ? 0.17 : 0.3, cat ? 'blue' : 'paper', cat ? 'Na⁺' : 'Cl⁻'), p, R() * TAU]);
    }
    title(0, 'ionic');
    // covalent network: one cubic cell of diamond, every atom bonded to four
    const ng = asm('network', root, { title: "Un sólido covalente reticular", sub: "diamante: cada carbono enlazado a otros cuatro" });
    const a = 2.0, pts = [];
    for (let i = 0; i <= 2; i++) for (let j = 0; j <= 2; j++) for (let k = 0; k <= 2; k++) if ((i + j + k) % 2 === 0) pts.push([i / 2, j / 2, k / 2]);
    pts.push([0.25, 0.25, 0.25], [0.25, 0.75, 0.75], [0.75, 0.25, 0.75], [0.75, 0.75, 0.25]);
    const cP = pts.map(([x, y, z]) => V(X0 + gap + (x - 0.5) * a, (y - 0.5) * a, (z - 0.5) * a));
    cP.forEach(p => atom(ng, 'C', p.toArray(), { scale: 0.5, name: "Átomo de C" }));
    for (let i = 0; i < cP.length; i++) for (let j = i + 1; j < cP.length; j++) if (Math.abs(cP[i].distanceTo(cP[j]) - a * Math.sqrt(3) / 4) < 1e-3) setRod(rod(ng, { r: 0.05, pal: 'dark', tone: 'lo', name: "Enlace covalente" }), cP[i], cP[j]);
    title(1, "red covalente");
    // molecular: eight I₂ molecules in a herringbone, held only by dispersion forces
    const mg = asm('molecular', root, { title: "Un sólido molecular", sub: "I₂: moléculas unidas por fuerzas de dispersión" });
    const i2 = [];
    for (let x = 0; x < 2; x++) for (let y = 0; y < 2; y++) for (let z = 0; z < 2; z++) {
      const c = V(X0 + 2 * gap + (x - 0.5) * 1.15, (y - 0.5) * 1.15, (z - 0.5) * 1.15), tilt = ((x + y + z) % 2 ? 1 : -1) * 0.6;
      i2.push([ball(mg, 0.26, 'dark', "Átomo de I"), ball(mg, 0.26, 'dark', "Átomo de I"), rod(mg, { r: 0.07, pal: 'ink', tone: 'lo', name: "Enlace I–I" }), c, tilt, R() * TAU]);
    }
    title(2, 'molecular');
    // metallic: copper cations, valence electrons wandering through
    const eg = asm('metallic', root, { title: "Un sólido metálico", sub: "Cu: cationes en un mar de electrones móviles" });
    const cu = [], els = [];
    for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) cu.push([ball(eg, 0.24, 'base', "Catión Cu"), V(X0 + 3 * gap + (x - 1) * 0.68, (y - 1) * 0.68, (z - 1) * 0.68), R() * TAU]);
    const eS = asm('electrons', root, { title: "El mar de electrones", sub: "electrones de valencia deslocalizados: por qué los metales conducen" });
    for (let k = 0; k < 28; k++) els.push([ball(eS, 0.065, 'blue', "Electrón", 'hi'), [R() * 2, R() * 2, R() * 2], [0.25 + R() * 0.3, 0.25 + R() * 0.3, 0.25 + R() * 0.3]]);
    title(3, 'metallic');
    ups.push(s => {
      const c = s.c, j = 0.03;
      for (const [m, p, ph] of ions) m.position.set(p.x + j * Math.sin(9 * c + ph), p.y + j * Math.sin(8 * c + 2 * ph), p.z + j * Math.sin(7 * c + 3 * ph));
      for (const [m, p, ph] of cu) m.position.set(p.x + j * Math.sin(9 * c + ph), p.y + j * Math.sin(8 * c + 2 * ph), p.z + j * Math.sin(7 * c + 3 * ph));
      for (const [A, B, b, cc, tilt, ph] of i2) {
        const t = tilt + 0.12 * Math.sin(3 * c + ph), dx = 0.32 * Math.cos(t), dy = 0.32 * Math.sin(t), w = 0.05 * Math.sin(5 * c + ph);
        A.position.set(cc.x - dx + w, cc.y - dy, cc.z); B.position.set(cc.x + dx + w, cc.y + dy, cc.z); setRod(b, A.position, B.position);
      }
      const L = 1.75, ox = X0 + 3 * gap;
      for (const [m, p0, v] of els) m.position.set(ox + (M.tri(p0[0] + v[0] * c) - 0.5) * L, (M.tri(p0[1] + v[1] * c) - 0.5) * L, (M.tri(p0[2] + v[2] * c) - 0.5) * L);
    });
  }

  // ---------- 3.3 solid, liquid, gas: the same particles, three ways ----------
  {
    const R = rng(33), B = M.PHASE.box, r = M.PHASE.r, X0 = ST.phase - 4.3, yb = -B / 2;
    const kinds = [['solidbox', "Un sólido", "posiciones fijas, vibrando"], ['liquidbox', "Un líquido", "en contacto, deslizándose unas sobre otras"], ['gasbox', "Un gas", "muy separadas, moviéndose en línea recta"]];
    const G = kinds.map(([k, t, s], i) => { const g = asm(k, root, { title: t, sub: s }); boxLines(g, [X0 + i * 4.3, 0, 0], [B, B, B]); return g; });
    labels.push(...['solid', 'liquid', 'gas'].map((n, i) => mark(n, () => V(X0 + i * 4.3, B / 2 + 0.4, 0), 'board')));
    const sol = [], liq = [], gas = [];
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) sol.push([ball(G[0], r, 'paper', "Partícula"), V(X0 + (x - 1.5) * 0.4, yb + r + 0.02 + y * 0.4, (z - 1.5) * 0.4), R() * TAU]);
    // a liquid: about as dense as the solid, but disordered: places drawn at random, no two closer than 0.36
    const spots = [];
    while (spots.length < 60) { const p = V((R() - 0.5) * (B - 0.5), yb + r + 0.05 + R() * 1.25, (R() - 0.5) * (B - 0.5)); if (spots.every(q => q.distanceTo(p) > 0.36)) spots.push(p); if (R() < 0.001) break; }
    for (const p of spots) liq.push([ball(G[1], r, 'paper', "Partícula"), p.add(V(X0 + 4.3, 0, 0)), R() * TAU, R() * TAU]);
    for (let k = 0; k < 14; k++) gas.push([ball(G[2], r, 'red', "Partícula", 'hi'), [R() * 2, R() * 2, R() * 2], [0.4 + R() * 0.5, 0.4 + R() * 0.5, 0.4 + R() * 0.5]]);
    ups.push(s => {
      const c = s.c;
      for (const [m, p, ph] of sol) m.position.set(p.x + 0.035 * Math.sin(10 * c + ph), p.y + 0.035 * Math.sin(9 * c + 2 * ph), p.z + 0.035 * Math.sin(11 * c + 3 * ph));
      for (const [m, p, a, b] of liq) m.position.set(p.x + 0.16 * Math.sin(0.9 * c + a) + 0.05 * Math.sin(5 * c + b), p.y + 0.06 * Math.sin(1.1 * c + b), p.z + 0.16 * Math.sin(0.8 * c + b) + 0.05 * Math.sin(6 * c + a));
      const L = B - 2 * r - 0.04, ox = X0 + 8.6;
      for (const [m, p0, v] of gas) m.position.set(ox + (M.tri(p0[0] + v[0] * c) - 0.5) * L, (M.tri(p0[1] + v[1] * c) - 0.5) * L, (M.tri(p0[2] + v[2] * c) - 0.5) * L);
    });
  }

  // ---------- 3.4 a gas under a piston: V and T change, P follows ----------
  {
    const R = rng(34), { r, y0, h } = PIST, x = ST.piston;
    const cg = asm('cylinder', root, { title: "El cilindro", sub: `${M.GAS.n.toFixed(4)} mol de gas, sellado` });
    part(cg, cyl(r + 0.15, 0.25, 48), { pal: 'base', tone: 'lo', pos: [x, y0 - 0.125, 0], name: "Base" });
    ring(cg, [x, y0, 0], r); ring(cg, [x, y0 + h + 0.6, 0], r);
    lines(cg, [0, 1, 2, 3, 4, 5].flatMap(k => { const a = k / 6 * TAU + 0.3; return [x + r * Math.cos(a), y0, r * Math.sin(a), x + r * Math.cos(a), y0 + h + 0.6, r * Math.sin(a)]; }), COLOR.lo);
    const pg = asm('piston', root, { title: "El émbolo", sub: "determina el volumen" });
    const plate = part(pg, cyl(r - 0.03, 0.22, 48), { pal: 'paper', tone: 'hi', name: "Émbolo" }), stem = part(pg, cyl(0.09, 2.2, 16), { pal: 'dark', tone: 'mid', name: "Varilla" });
    free(plate); free(stem);
    const gg = asm('gas', root, { title: "El gas", sub: "partículas que chocan con las paredes: eso es la presión" });
    const ps = Array.from({ length: M.GAS.count }, () => { const a = R() * TAU, b = Math.acos(2 * R() - 1), sp = 0.5 + R() * 0.5; return [ball(gg, 0.1, 'red', "Partícula de gas", 'hi'), [R() * 2, R() * 2, R() * 2], [sp * Math.sin(b) * Math.cos(a), sp * Math.cos(b), sp * Math.sin(b) * Math.sin(a)]]; });
    let last = null, ph = 0, H = h;
    labels.push({ ...mark('', () => V(x + r + 0.35, y0 + H / 2, 0)), text: () => `<i>V</i> = ${(H / h * M.GAS.V[1]).toFixed(2)} L` });
    ups.push(s => {
      const V_ = M.gasV(s.c), T = M.gasT(s.c);
      H = h * V_ / M.GAS.V[1];
      ph += last === null ? 0 : Math.min(Math.max(s.c - last, 0), 0.1) * Math.sqrt(T / M.GAS.T[0]) * 1.4; last = s.c;   // speed ∝ √T
      plate.position.set(x, y0 + H + 0.11, 0); stem.position.set(x, y0 + H + 1.32, 0);
      const S = r * 1.3, Lh = H - 0.22;
      for (const [m, p0, v] of ps) m.position.set(x + (M.tri(p0[0] + v[0] * ph) - 0.5) * S, y0 + 0.11 + M.tri(p0[1] + v[1] * ph) * Lh, (M.tri(p0[2] + v[2] * ph) - 0.5) * S);
    });
  }

  // ---------- 3.5 the Maxwell–Boltzmann distribution: N₂ at 300 K, at a rising T, and He at 300 K ----------
  {
    const B = graphBoard(root, { at: [ST.mb - 5, -3, 0], x: [0, 25], y: [0, 0.25], unit: [0.4, 24], grid: [1, 0.025], ticks: [5, 0.05] });
    const cold = asm('cold', root, { title: "N₂ a 300 K", sub: `rapidez más probable ${M.vPeak(M.MB.M, 300).toFixed(0)} m/s` });
    curve(B, cold, v => M.mbf(v * 100, M.MB.M, M.MB.T0), 0, 25, { r: 0.035 });
    const hot = asm('hot', root, { title: "N₂, calentado", sub: "las mismas moléculas a mayor temperatura" });
    const hc = liveCurve(B, hot, { pal: 'red', r: 0.04, name: "Distribución a mayor temperatura" });
    const peak = rod(hot, { r: 0.015, pal: 'red', tone: 'mid', name: "Rapidez más probable" });
    const light = asm('light', root, { title: "He a 300 K", sub: "moléculas más ligeras: más rápidas en promedio, con mayor dispersión" });
    curve(B, light, v => M.mbf(v * 100, M.MB.He, M.MB.T0), 0, 25, { r: 0.03, pal: 'blue' });
    let T = 300;
    labels.push(
      ...[0, 500, 1000, 1500, 2000, 2500].map(v => ({ cls: 'tick', html: `${v}`, at: () => B.P(v / 100, 0).add(V(0.12, -0.22, 0)) })),
      ...[0.05, 0.1, 0.15, 0.2, 0.25].map(y => ({ cls: 'tick', html: y.toFixed(2), at: () => B.P(0, y).add(V(-0.1, 0, 0)) })),
      mark("rapidez (m/s)", () => B.P(12.5, 0).add(V(0, -0.65, 0)), 'axis'), mark("fracción de moléculas<br>por 100 m/s", () => B.P(0, 0.25).add(V(1.4, 0.35, 0)), 'axis'),
      mark("N<sub>2</sub>, 300 K", () => B.P(4.2, 0.2).add(V(0.3, 0.2, 0))), mark("He, 300 K", () => B.P(14, M.mbf(1400, M.MB.He, 300)).add(V(0.4, 0.3, 0))),
      { ...mark('', () => T < 360 ? null : B.P(M.vPeak(M.MB.M, T) / 100, M.mbf(M.vPeak(M.MB.M, T), M.MB.M, T)).add(V(0.85, 0.25, 0))), text: () => `N<sub>2</sub>, ${T.toFixed(0)} K` });
    ups.push(s => {
      T = M.mbT(s.c);
      hc.set(v => M.mbf(v * 100, M.MB.M, T), 0, 25);
      const vp = M.vPeak(M.MB.M, T) / 100;
      setRod(peak, B.P(vp, 0, 0.03), B.P(vp, M.mbf(vp * 100, M.MB.M, T), 0.03));
    });
  }

  // ---------- 3.6 real gases: PV/nRT against P ----------
  {
    const B = graphBoard(root, { at: [ST.real - 4.8, -3, 0], x: [0, 8], y: [0, 2], unit: [1.2, 3], grid: [0.5, 0.25], ticks: [1, 0.5] });
    const ig = asm('ideal', root, { title: "Un gas ideal", sub: "PV/nRT = 1 a cualquier presión" });
    curve(B, ig, () => 1, 0, 8, { r: 0.025, pal: 'dark', name: "Ideal" });
    const g = M.REAL.gases;
    const co = asm('co2', root, { title: "CO₂ a 400 K", sub: "atracciones fuertes: Z baja de 1 primero" });
    curve(B, co, p => M.zAtP(g.CO2, p * 100), 0.02, 8, { r: 0.04, pal: 'red' });
    const he = asm('he', root, { title: "He a 400 K", sub: "atracciones débiles: solo se nota el volumen propio de las partículas" });
    curve(B, he, p => M.zAtP(g.He, p * 100), 0.02, 8, { r: 0.035, pal: 'blue' });
    const dc = dot(co, { pal: 'red', r: 0.12, name: "CO₂ ahora" }), dh = dot(he, { pal: 'blue', r: 0.11, name: "He ahora" });
    labels.push(
      ...[0, 200, 400, 600, 800].map(p => ({ cls: 'tick', html: `${p}`, at: () => B.P(p / 100, 0).add(V(0.12, -0.22, 0)) })),
      ...[0.5, 1, 1.5, 2].map(y => ({ cls: 'tick', html: `${y}`, at: () => B.P(0, y).add(V(-0.1, 0, 0)) })),
      mark("<i>P</i> (atm)", () => B.P(8, 0).add(V(0.3, 0.3, 0)), 'axis'), mark("<i>PV</i>/<i>nRT</i>", () => B.P(0, 2).add(V(0.6, 0.2, 0)), 'axis'),
      mark('ideal', () => B.P(7.3, 1).add(V(0, -0.25, 0))), mark("He", () => B.P(6.2, M.zAtP(g.He, 620)).add(V(-0.2, 0.3, 0))), mark("CO<sub>2</sub>", () => B.P(3, M.zAtP(g.CO2, 300)).add(V(0.3, -0.35, 0))),
      mark("las atracciones llevan <i>Z</i> por debajo de 1", () => B.P(1.8, 0.45)), mark("el volumen de las partículas lleva <i>Z</i> por encima de 1", () => B.P(5.4, 1.85)));
    ups.push(s => { const p = M.realP(s.c); putAt(B, dc, p / 100, M.zAtP(g.CO2, p), 0.1); putAt(B, dh, p / 100, M.zAtP(g.He, p), 0.1); });
  }

  // ---------- 3.7–3.8 NaCl dissolved: each ion in a shell of oriented water ----------
  {
    const R = rng(37), x = ST.soln;
    const cg = asm('cation', root, { title: "Na⁺, hidratado", sub: "las moléculas de agua orientan sus oxígenos δ− hacia el catión" });
    const ag = asm('anion', root, { title: "Cl⁻, hidratado", sub: "las moléculas de agua orientan un hidrógeno δ+ hacia el anión" });
    const fg = asm('solvent', root, { title: "El disolvente", sub: "moléculas de agua entre los iones" });
    boxLines(fg, [x, 0, 0], [7.2, 5.4, 5.4], COLOR.lo);   // deep enough to hold a Cl⁻ shell (≈2 across)
    const OCT = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(v => V(...v));
    const L1 = V(...M.WLOC[0]).normalize(), wl = M.WLOC.map(p => V(...p).multiplyScalar(SU));
    // one ion of each, far enough apart that their water shells never meet
    const ions = [[cg, true, [-1.9, 0, 0]], [ag, false, [1.6, 0, 0]]].map(([g, cat, c], i) => ({
      g, cat, c: V(x + c[0], c[1], c[2]), ph: i * 1.7, ax: V(R() - 0.5, R() - 0.5, R() - 0.5).normalize(),
      m: ball(g, cat ? 0.2 : 0.38, cat ? 'blue' : 'paper', cat ? 'Na⁺' : 'Cl⁻', 'hi'),
      w: OCT.map(() => water(g, cat ? "Agua, con el O hacia el Na⁺" : "Agua, con el H hacia el Cl⁻", 0.62)),
    }));
    const frees = Array.from({ length: 7 }, () => ({ w: water(fg, "Agua", 0.62), c: V(x + (R() - 0.5) * 6, (R() - 0.5) * 3.6, (R() - 0.5) * 2.6), ax: V(R() - 0.5, R() - 0.5, R() - 0.5).normalize(), ph: R() * TAU }));
    const ip = V(), d = V(), o = V(), h1 = V(), h2 = V();
    labels.push(mark("Na<sup>+</sup>", () => ions[0].m.position.clone().add(V(0, 1.75, 0))), mark("Cl<sup>−</sup>", () => ions[1].m.position.clone().add(V(0, 2.0, 0))));
    ups.push(s => {
      const c = s.c;
      for (const I of ions) {
        ip.set(I.c.x + 0.17 * Math.sin(0.4 * c + I.ph), I.c.y + 0.12 * Math.sin(0.5 * c + 2 * I.ph), I.c.z + 0.15 * Math.sin(0.45 * c + 3 * I.ph));
        I.m.position.copy(ip);
        q2.setFromAxisAngle(I.ax, 0.3 * c + I.ph);
        I.w.forEach((w, k) => {
          d.copy(OCT[k]).applyQuaternion(q2);
          if (I.cat) {   // O 2.4 Å from Na⁺, the dipole pointing straight out
            o.copy(ip).addScaledVector(d, 2.4 * SU);
            q1.setFromUnitVectors(Y, d).premultiply(q3.setFromAxisAngle(d, c * 0.8 + k));
          } else {       // one H 2.2 Å from Cl⁻, its O–H bond pointing at the ion
            o.copy(ip).addScaledVector(d, (2.2 + 0.96) * SU);
            q1.setFromUnitVectors(L1, v1.copy(d).negate()).premultiply(q3.setFromAxisAngle(d, c * 0.8 + k));
          }
          h1.copy(wl[0]).applyQuaternion(q1).add(o); h2.copy(wl[1]).applyQuaternion(q1).add(o);
          w.set(o, h1, h2);
        });
      }
      for (const F of frees) {
        o.set(F.c.x + 0.4 * Math.sin(0.5 * c + F.ph), F.c.y + 0.3 * Math.sin(0.6 * c + 2 * F.ph), F.c.z + 0.3 * Math.sin(0.4 * c + F.ph));
        q1.setFromAxisAngle(F.ax, 0.9 * c + F.ph);
        h1.copy(wl[0]).applyQuaternion(q1).add(o); h2.copy(wl[1]).applyQuaternion(q1).add(o);
        F.w.set(o, h1, h2);
      }
    });
  }

  // ---------- 3.9 paper chromatography: the solvent climbs, the spots separate ----------
  {
    const x = ST.chrom, y0 = CH.y0, yb = y0 + CH.base, lanes = [-0.55, 0.55];
    const bg = asm('beaker', root, { title: "El disolvente", sub: "la fase móvil, que sube por el papel por capilaridad" });
    boxLines(bg, [x, y0 + 0.4, 0], [3.4, 1.6, 1.8], COLOR.mid);
    part(bg, box(3.36, 0.55, 1.76, 0.01), { pal: 'blue', tone: 'faint', pos: [x, y0 - 0.4 + 0.27, 0], mat: shadeMat('blue', { opacity: 0.3 }), name: "Disolvente" });
    const wet = free(part(bg, new THREE.BoxGeometry(1, 1, 1), { pal: 'blue', tone: 'faint', mat: shadeMat('blue', { opacity: 0.25 }), name: "Papel húmedo" }));
    const sg = asm('strip', root, { title: "El papel", sub: "la fase estacionaria: celulosa polar" });
    part(sg, box(2.4, 10, 0.04, 0.01), { pal: 'board', tone: 'lo', pos: [x, y0 + 5 - 0.2, 0], name: "Tira de papel" });
    lines(sg, [x - 1.1, yb, 0.04, x + 1.1, yb, 0.04], COLOR.axis);
    const front = rod(bg, { r: 0.025, pal: 'blue', tone: 'hi', name: "Frente del disolvente" });
    const spotGeo = new THREE.SphereGeometry(0.2, 20, 12); spotGeo.scale(1, 1, 0.25);
    const spots = M.CHROM.spots.map(S => { const g = asm(S.key, root, { title: `Componente ${S.name}`, sub: `R<sub>f</sub> = ${S.rf.toFixed(2)}` }); return { S, m: free(part(g, spotGeo, { pal: S.pal, tone: 'hi', name: `Mancha ${S.name}` })) }; });
    const stdG = asm('stdA', root, { title: "A pura, al lado", sub: "una corrida de referencia en el mismo papel" });
    const std = free(part(stdG, spotGeo, { pal: 'red', tone: 'hi', name: "A pura" }));
    let f = 0;
    labels.push(mark('mixture', () => V(x + lanes[0], yb - 0.45, 0.1)), mark("A pura", () => V(x + lanes[1], yb - 0.45, 0.1)),
      mark('baseline', () => V(x - 1.95, yb, 0.1)), mark("frente del disolvente", () => f > 0.6 ? V(x - 2.15, yb + f, 0.1) : null),
      mark('A', () => f > 1.4 ? V(x + lanes[0] - 0.42, yb + f * 0.75, 0.1) : null), mark('B', () => f > 1.4 ? V(x + lanes[0] - 0.42, yb + f * 0.3, 0.1) : null));
    ups.push(s => {
      f = M.chromFront(s.c);
      const top = yb + f, bot = y0 + 0.1;
      wet.position.set(x, (top + bot) / 2, 0.035); wet.scale.set(2.36, Math.max(top - bot, 0.01), 0.02);
      setRod(front, V(x - 1.2, top, 0.05), V(x + 1.2, top, 0.05));
      spots.forEach(({ S, m }, i) => { m.position.set(x + lanes[0], yb + S.rf * f, 0.05); m.scale.set(1, 1 + 0.25 * f / M.CHROM.front, 1); });
      std.position.set(x + lanes[1], yb + M.CHROM.spots[0].rf * f, 0.05); std.scale.set(1, 1 + 0.25 * f / M.CHROM.front, 1);
    });
  }

  // ---------- 3.10 like dissolves like: I₂ and NaCl, shaken with water and hexane, settling ----------
  {
    const R = rng(310), x = ST.solub, Wd = 3.4, Dp = 2.2, yw = [-2.3, -0.2], yh = [-0.2, 1.7];
    const wg = asm('waterlayer', root, { title: "Agua", sub: "polar, con puentes de hidrógeno; más densa, por eso queda abajo" });
    part(wg, box(Wd, yw[1] - yw[0], Dp, 0.01), { pal: 'blue', tone: 'faint', pos: [x, (yw[0] + yw[1]) / 2, 0], mat: shadeMat('blue', { opacity: 0.18 }), name: "Capa de agua" });
    const hg = asm('hexane', root, { title: "Hexano", sub: "no polar, solo fuerzas de dispersión; flota sobre el agua" });
    part(hg, box(Wd, yh[1] - yh[0], Dp, 0.01), { pal: 'base', tone: 'faint', pos: [x, (yh[0] + yh[1]) / 2, 0], mat: shadeMat('base', { opacity: 0.3 }), name: "Capa de hexano" });
    boxLines(wg, [x, (yw[0] + yh[1] + 0.5) / 2, 0], [Wd + 0.04, yh[1] - yw[0] + 0.5, Dp + 0.04]);
    const ig = asm('iodine', root, { title: "Moléculas de I₂", sub: "no polares: terminan en el hexano" });
    const ng = asm('ions', root, { title: "Iones Na⁺ y Cl⁻", sub: "con carga: se quedan en el agua" });
    const rnd = ([a, b]) => V(x + (R() - 0.5) * (Wd - 0.6), a + 0.3 + R() * (b - a - 0.6), (R() - 0.5) * (Dp - 0.6));
    const all = [yw[0], yh[1]];
    const I2 = Array.from({ length: 9 }, () => ({ A: ball(ig, 0.17, 'dark', "Átomo de I", 'hi'), B: ball(ig, 0.17, 'dark', "Átomo de I", 'hi'), s: rnd(all), e: rnd(yh), ph: R() * TAU, ax: V(R() - 0.5, R() - 0.5, R() - 0.5).normalize() }));
    const IONS = Array.from({ length: 10 }, (_, k) => ({ m: ball(ng, k % 2 ? 0.24 : 0.14, k % 2 ? 'paper' : 'blue', k % 2 ? 'Cl⁻' : 'Na⁺', 'hi'), s: rnd(all), e: rnd(yw), ph: R() * TAU }));
    labels.push(mark('hexane', () => V(x - Wd / 2 - 0.75, (yh[0] + yh[1]) / 2, 0), 'board'), mark('water', () => V(x - Wd / 2 - 0.7, (yw[0] + yw[1]) / 2, 0), 'board'));
    const p = V(), q = new THREE.Quaternion(), off = V();
    ups.push(st => {
      const u = M.solubU(st.c), c = st.c, j = 0.1;
      for (const S of I2) {
        p.lerpVectors(S.s, S.e, u).add(off.set(j * Math.sin(1.3 * c + S.ph), j * Math.sin(1.1 * c + 2 * S.ph), j * Math.sin(1.2 * c + 3 * S.ph)));
        q.setFromAxisAngle(S.ax, c + S.ph); off.set(0.17, 0, 0).applyQuaternion(q);
        S.A.position.copy(p).add(off); S.B.position.copy(p).sub(off);
      }
      for (const S of IONS) S.m.position.lerpVectors(S.s, S.e, u).add(off.set(j * Math.sin(1.3 * c + S.ph), j * Math.sin(1.1 * c + 2 * S.ph), j * Math.sin(1.2 * c + 3 * S.ph)));
    });
  }

  // ---------- 3.11–3.12 the spectrum: a photon's wavelength sweeps, and the molecule answers ----------
  {
    const x0 = ST.spec - 5.2, W = 9.1, xs = lg => x0 + (lg - M.SPEC.lo) / (M.SPEC.hi - M.SPEC.lo) * W, yb = -2.2;
    const sg = asm('spectrum', root, { title: "El espectro electromagnético", sub: "menor longitud de onda, mayor frecuencia, más energía por fotón" });
    M.SPEC.regions.forEach((r, i) => {
      part(sg, box(xs(r.b) - xs(r.a) - 0.04, 0.5, 0.3, 0.02), { pal: i % 2 ? 'base' : 'paper', tone: 'mid', pos: [(xs(r.a) + xs(r.b)) / 2, yb, 0], name: r.name });
      labels.push(mark(r.key === 'vis' ? 'vis' : r.name, () => V((xs(r.a) + xs(r.b)) / 2, yb - 0.55, 0.2), 'tick'));
    });
    const tick = [];
    for (let lg = M.SPEC.lo; lg <= M.SPEC.hi; lg++) tick.push(xs(lg), yb + 0.25, 0.16, xs(lg), yb + 0.45, 0.16);
    lines(sg, tick, COLOR.axis);
    labels.push(...[-8, -7, -6, -5, -4, -3, -2, -1].map(lg => mark(`10<sup>${lg}</sup>`, () => V(xs(lg), yb + 0.72, 0.2), 'tick')),
      mark("longitud de onda (m)", () => V(x0 + W - 1.0, yb - 1.05, 0.2), 'axis'), mark("← más energía por fotón", () => V(x0 + 1.9, yb - 1.05, 0.2)));
    const ptr = free(part(sg, new THREE.ConeGeometry(0.16, 0.36, 24), { pal: 'red', tone: 'hi', name: "Este fotón", rot: [Math.PI, 0, 0] }));
    const wg = asm('wave', root, { title: "La luz", sub: "E = hν = hc/λ" });
    const N = 220, geo = liveTube(N, 0.045, 8), wave = part(wg, geo, { pal: 'red', tone: 'hi', name: "Onda" }), pts = Array.from({ length: N + 1 }, () => V());
    const mg = asm('molecule', root, { title: "Una molécula que absorbe", sub: "rotación, vibración o un salto de electrón, según la energía del fotón" });
    const mx = x0 + W + 1.6, my = 0.9;
    const Cl = free(atom(mg, "Cl", [mx, my, 0], { name: "Cl" })), Hh = free(atom(mg, 'H', [mx, my, 0], { name: 'H' })), hb = rod(mg, { r: 0.07, pal: 'dark', tone: 'lo', name: "Enlace H–Cl" });
    const el = ball(mg, 0.08, 'blue', "Un electrón", 'hi');
    for (const r of [0.62, 1.0]) { const o = ring(mg, [0, 0, 0], r, COLOR.lo); o.rotation.x = Math.PI / 2; o.position.set(mx - 0.25, my, 0); }
    let lg = -4;
    labels.push({ ...mark('', () => V(mx, my + 1.5, 0)), text: () => M.region(lg).does });
    ups.push(s => {
      lg = M.specLog(s.c);
      const rg = M.region(lg), lam = 0.32 + 0.34 * (lg - M.SPEC.lo), c = s.c;
      ptr.position.set(xs(lg), yb + 0.5, 0);
      for (let i = 0; i <= N; i++) { const u = x0 + i / N * (W + 0.6); pts[i].set(u, my + 0.45 * Math.sin(TAU * (u - x0) / lam - 4 * c), 0); }
      geo.update(pts);
      const rot = rg.key === 'micro' ? 0.9 * c : 0, str = rg.key === 'ir' ? 1 + 0.18 * Math.sin(9 * c) : 1, len = 0.95 * str;
      Cl.position.set(mx - 0.25, my, 0); Hh.position.set(mx - 0.25 + (len + 0.25) * Math.cos(rot), my, -(len + 0.25) * Math.sin(rot));   // turns about the Cl, inside its shells
      setRod(hb, Cl.position, Hh.position);
      const up = rg.key === 'uv' || rg.key === 'vis' ? M.smooth((Math.sin(2 * c) + 0.3) * 2) : 0, er = 0.62 + 0.38 * up, ea = 2.2 * c;
      el.position.set(Cl.position.x + er * Math.cos(ea), my + er * Math.sin(ea), Cl.position.z);
    });
  }

  // ---------- 3.13 Beer–Lambert: light through a cuvette, and the calibration line ----------
  {
    const x = ST.beer, cx = x - 4.4, B = graphBoard(root, { at: [x - 1.0, -2.6, 0], x: [0, 6], y: [0, 1], unit: [1, 5], grid: [0.5, 0.1], ticks: [1, 0.2] });
    const cg = asm('cuvette', root, { title: "La celda", sub: `longitud de paso b = ${M.BEER.b.toFixed(2)} cm` });
    boxLines(cg, [cx, 0, 0], [1.0, 2.8, 1.0], COLOR.axis);
    const solMat = shadeMat('blue', { opacity: 0.3 }), sol = part(cg, box(0.96, 2.2, 0.96, 0.01), { pal: 'blue', tone: 'faint', pos: [cx, -0.28, 0], mat: solMat, name: "Solución" });
    const bg = asm('beam', root, { title: "La luz", sub: "entra: P₀; sale: P = P₀·10^(−A)" });
    part(bg, box(0.8, 0.8, 0.8, 0.05), { pal: 'dark', tone: 'mid', pos: [cx - 2.6, -0.2, 0], name: "Lámpara" });
    part(bg, box(0.6, 0.9, 0.9, 0.05), { pal: 'ink', tone: 'mid', pos: [cx + 2.0, -0.2, 0], name: "Detector" });
    const bin = part(bg, cyl(0.12, 1, 16), { pal: 'red', tone: 'hi', name: "Haz incidente", rot: [0, 0, Math.PI / 2], pos: [cx - 1.35, -0.2, 0] }); bin.scale.set(1, 1.7, 1);
    const bout = free(part(bg, cyl(0.12, 1, 16), { pal: 'red', tone: 'hi', name: "Haz transmitido", rot: [0, 0, Math.PI / 2] }));
    const kg = asm('calib', root, { title: "La curva de calibración", sub: "A = εbc: recta que pasa por el origen" });
    for (const c of M.BEER.stds) putAt(B, dot(kg, { r: 0.1, name: `Patrón, ${(c * 1e5).toFixed(1)} × 10⁻⁵ M` }), c * 1e5, M.absorb(c), 0.08);
    const ln = rod(kg, { r: 0.025, pal: 'ink', name: "Recta de mejor ajuste" }); setRod(ln, B.P(0, 0, 0.05), B.P(6, M.absorb(6e-5), 0.05));
    const ug = asm('unknown', root, { title: "La incógnita", sub: `A = ${M.BEER.unk.toFixed(3)}, se lee hasta c` });
    putAt(B, dot(ug, { pal: 'blue', r: 0.12, name: "Incógnita" }), M.UNKC * 1e5, M.BEER.unk, 0.1);
    setRod(rod(ug, { r: 0.012, pal: 'blue', tone: 'mid', name: "Leer hacia el lado" }), B.P(0, M.BEER.unk, 0.04), B.P(M.UNKC * 1e5, M.BEER.unk, 0.04));
    setRod(rod(ug, { r: 0.012, pal: 'blue', tone: 'mid', name: "Leer hacia abajo" }), B.P(M.UNKC * 1e5, M.BEER.unk, 0.04), B.P(M.UNKC * 1e5, 0, 0.04));
    const now = ball(kg, 0.13, 'red', "Esta disolución", 'hi');
    labels.push(...B.tickLabels({ xName: "<i>c</i> (10<sup>−5</sup> M)", yName: "<i>A</i>" }),
      mark('lamp', () => V(cx - 2.6, 0.55, 0)), mark('detector', () => V(cx + 2.0, 0.6, 0)));
    ups.push(s => {
      const conc = M.beerC(s.c), A = M.absorb(conc), T = M.transmit(A);
      solMat.uniforms.uOpacity.value = 0.08 + 0.6 * conc / M.BEER.cMax;
      const L = 1.3; bout.position.set(cx + 0.5 + L / 2, -0.2, 0); bout.scale.set(Math.sqrt(T), L, Math.sqrt(T));
      putAt(B, now, conc * 1e5, A, 0.12);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
