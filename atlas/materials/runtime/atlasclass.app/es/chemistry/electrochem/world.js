// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Particles and cells are solids (parts.js); entropy, free energy and potential are drawn on the calculus graph paper.
// Colour code: red for what the page is about (electrons, the example's line, the rolling state), blue for the
// second actor (Cu²⁺ in solution, the catalysed path, the coupled downhill step), paper and greys for the rest.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, bars, region, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, shadeMat, xAxis } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { cell: 0, spread: 30, abs: 58, gibbs: 86, kin: 114, equil: 142, diss: 170, couple: 198, ladder: 226, nernst: 252, electro: 280 };

const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const tri = u => { const f = ((u % 2) + 2) % 2; return f < 1 ? f : 2 - f; };       // 0 → 1 → 0: a bounce between walls
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// a thin dashed line between two world points (fixed, or moved with .set(a, b))
function guide(parent, a, b, color = COLOR.mid) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.1, gapSize: 0.07 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (p, q) => { pos.set([p.x, p.y, p.z, q.x, q.y, q.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); };
  if (a) l.set(a, b);
  return l;
}
// a circle of ink in the horizontal plane (a beaker's rim, a solution's surface)
function ring(parent, r, [x, y, z], color = COLOR.mid, n = 56) {
  const c = [];
  for (let i = 0; i < n; i++) { const a = TAU * i / n, b = TAU * (i + 1) / n; c.push(x + r * Math.cos(a), y, z + r * Math.sin(a), x + r * Math.cos(b), y, z + r * Math.sin(b)); }
  return lines(parent, c, color);
}
// the twelve edges of a box from corner lo to corner hi
function boxEdges(parent, [x0, y0, z0], [x1, y1, z1], color = COLOR.axis) {
  const c = [], P = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
  for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]) c.push(...P[a], ...P[b]);
  return lines(parent, c, color);
}
// a glass beaker (no ink edges, so what is inside keeps its own) and the solution in it
function beaker(parent, r, h, [x, y, z], { pal = 'base', opacity = 0.3, fill = 0.78 } = {}) {
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 48, 1, true), shadeMat('paper', { opacity: 0.18 }));
  wall.position.set(x, y + h / 2, z); wall.userData = { noEdge: true }; parent.add(wall);
  const sol = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.03, r - 0.03, h * fill, 48), shadeMat(pal, { opacity }));
  sol.position.set(x, y + h * fill / 2 + 0.03, z); sol.userData = { noEdge: true }; parent.add(sol);
  part(parent, cyl(r, 0.05, 48), { tone: 'lo', pal: 'paper', pos: [x, y, z], name: "Vaso de precipitados" });
  ring(parent, r, [x, y + h, z], COLOR.mid); ring(parent, r - 0.03, [x, y + h * fill + 0.03, z], COLOR.lo);
  lines(parent, [x - r, y, z, x - r, y + h, z, x + r, y, z, x + r, y + h, z], COLOR.lo);
  return y + h * fill + 0.03;           // the solution's surface
}
// a polyline path, sampled evenly (wires, the salt bridge); at(u, out) puts out at fraction u along it
function path(pts, smoothPath = false) {
  const P = pts.map(p => V(...p));
  let c;
  if (smoothPath) c = new THREE.CatmullRomCurve3(P, false, 'centripetal');
  else { c = new THREE.CurvePath(); for (let i = 0; i + 1 < P.length; i++) c.add(new THREE.LineCurve3(P[i], P[i + 1])); }
  const S = c.getSpacedPoints(400);
  return { curve: c, at: (u, out) => { const f = Math.min(Math.max(u, 0), 1) * (S.length - 1), i = Math.min(Math.floor(f), S.length - 2); return out.copy(S[i]).lerp(S[i + 1], f - i); } };
}
const sphere = new Map();
const ball = r => sphere.get(r) ?? sphere.set(r, new THREE.SphereGeometry(r, 20, 14)).get(r);
// things that travel from a to b and start again, appearing and vanishing at the ends: ions drifting, ions plating
function drifters(parent, list, { pal, r, name, run }) {
  const items = list.map(([a, b, ph]) => ({ a: V(...a), b: V(...b), ph, m: part(parent, ball(r), { pal, tone: 'hi', name }) }));
  for (const it of items) it.m.userData.home = null;
  return (c, wob = 0.06) => { for (const it of items) {
    const u = M.saw(c / run + it.ph, 1), s = Math.min(1, u / 0.1, (1 - u) / 0.1);
    it.m.position.copy(it.a).lerp(it.b, M.smooth(0, 1, u));
    it.m.position.y += wob * Math.sin(TAU * (u * 2 + it.ph)); it.m.position.z += wob * Math.cos(TAU * (u * 1.5 + it.ph));
    it.m.scale.setScalar(Math.max(s, 1e-3));
  } };
}
// electrons riding a wire path: n of them, evenly spaced, `speed` path-lengths per second
function electrons(parent, P, n, speed, name = "Electrones") {
  const list = Array.from({ length: n }, () => { const m = part(parent, ball(0.085), { pal: 'red', tone: 'hi', name }); m.userData.home = null; return m; });
  return c => list.forEach((m, k) => { const u = M.saw(c * speed + k / n, 1); P.at(u, m.position); m.scale.setScalar(Math.max(Math.min(1, u / 0.03, (1 - u) / 0.03), 1e-3)); });
}
const tube = (parent, P, r, opts) => part(parent, new THREE.TubeGeometry(P.curve, 240, r, 10, false), opts);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- opener and 9.8: a zinc–copper galvanic cell ----------
  {
    const ox = ST.cell, BX = 2.3, BR = 1.25, BH = 2.8, BY = -1.4, R = rng(7);
    part(root, box(8.6, 0.08, 3.4, 0.02), { tone: 'faint', pal: 'board', pos: [ox, BY - 0.07, 0], name: "Mesa" });
    const an = asm('anode', root, { title: "El ánodo de zinc", sub: "oxidación: Zn → Zn²⁺ + 2e⁻" });
    const ca = asm('cathode', root, { title: "El cátodo de cobre", sub: "reducción: Cu²⁺ + 2e⁻ → Cu" });
    const sl = beaker(an, BR, BH, [ox - BX, BY, 0], { pal: 'base', opacity: 0.35 });
    beaker(ca, BR, BH, [ox + BX, BY, 0], { pal: 'blue', opacity: 0.22 });
    part(an, box(0.36, 3.1, 0.36, 0.03), { tone: 'hi', pal: 'base', pos: [ox - BX, 0.25, 0], name: "Electrodo de zinc" });
    part(ca, box(0.36, 3.1, 0.36, 0.03), { tone: 'hi', pal: 'dark', pos: [ox + BX, 0.25, 0], name: "Electrodo de cobre" });
    // Zn²⁺ leaves the zinc surface; Cu²⁺ arrives at the copper and plates out
    const zn = [], cu = [];
    for (let k = 0; k < 10; k++) {
      const side = k % 2 ? 1 : -1, y = -1.0 + 1.6 * R(), z = (R() - 0.5) * 0.3, a = [ox - BX + side * 0.22, y, z];
      zn.push([a, [a[0] + side * (0.5 + 0.4 * R()), y + (R() - 0.5) * 0.5, z + (R() - 0.5) * 1.2], k / 10]);
      const b = [ox + BX + side * 0.22, -1.0 + 1.6 * R(), (R() - 0.5) * 0.3];
      cu.push([[b[0] + side * (0.6 + 0.35 * R()), b[1] + (R() - 0.5) * 0.6, b[2] + (R() - 0.5) * 1.2], b, k / 10]);
    }
    const znUp = drifters(an, zn, { pal: 'dark', r: 0.11, name: "Iones Zn²⁺", run: 5 });
    const cuUp = drifters(ca, cu, { pal: 'blue', r: 0.11, name: "Iones Cu²⁺", run: 5 });
    // the wire through the voltmeter; electrons leave the zinc and enter the copper
    const eg = asm('electrons', root, { title: "Electrones en el alambre", sub: "del ánodo al cátodo" });
    const W = path([[ox - BX, 1.8, 0], [ox - BX, 3.0, 0], [ox + BX, 3.0, 0], [ox + BX, 1.8, 0]]);
    tube(eg, W, 0.045, { pal: 'ink', tone: 'mid', name: "Alambre" });
    const eUp = electrons(eg, W, 16, 0.07);
    const mt = asm('meter', root, { title: "El voltímetro", sub: `E°celda = ${M.E_ZNCU.toFixed(2)} V` });
    part(mt, box(1.4, 0.9, 0.5, 0.06), { tone: 'hi', pal: 'paper', pos: [ox, 3.0, 0], name: "Voltímetro" });
    part(mt, box(1.0, 0.42, 0.04, 0.02), { tone: 'mid', pal: 'base', pos: [ox, 3.05, 0.26], name: "Pantalla" });
    // the salt bridge, behind the electrodes: K⁺ toward the cathode, NO₃⁻ toward the anode
    const sb = asm('bridge', root, { title: "El puente salino", sub: "KNO₃: los iones transportan la carga entre los vasos" });
    const Bp = path([[ox - 1.6, -0.35, -0.55], [ox - 1.6, 1.25, -0.55], [ox - 1.25, 1.95, -0.55], [ox, 2.2, -0.55], [ox + 1.25, 1.95, -0.55], [ox + 1.6, 1.25, -0.55], [ox + 1.6, -0.35, -0.55]], true);
    const bt = tube(sb, Bp, 0.2, { pal: 'base', tone: 'lo', name: "Puente salino", mat: shadeMat('base', { opacity: 0.45 }) }); bt.userData.noEdge = true;
    const kIons = Array.from({ length: 7 }, () => part(sb, ball(0.085), { pal: 'paper', tone: 'hi', name: "Iones K⁺" }));
    const nIons = Array.from({ length: 7 }, () => part(sb, ball(0.085), { pal: 'ink', tone: 'hi', name: "Iones NO₃⁻" }));
    for (const m of [...kIons, ...nIons]) m.userData.home = null;
    labels.push(
      mark("Ánodo de Zn (−)", () => V(ox - BX - 1.95, 2.05, 0), 'board'), mark("Cátodo de Cu (+)", () => V(ox + BX + 0.25, 2.05, 0), 'board'),
      mark("Zn → Zn<sup>2+</sup> + 2e<sup>−</sup>", () => V(ox - BX, BY - 0.45, 0.9)), mark("Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu", () => V(ox + BX, BY - 0.45, 0.9)),
      mark("e<sup>−</sup> →", () => V(ox - 1.35, 3.35, 0)), mark("e<sup>−</sup> →", () => V(ox + 1.35, 3.35, 0)),
      mark(`${M.E_ZNCU.toFixed(2)} V`, () => V(ox - 0.33, 3.05, 0.3), 'board'),
      mark("puente salino", () => V(ox, 1.3, -0.55)),
      mark("K<sup>+</sup> →", () => V(ox + 0.95, 1.75, -0.4)), mark("← NO<sub>3</sub><sup>−</sup>", () => V(ox - 0.95, 1.75, -0.4)),
      mark("Zn<sup>2+</sup>", () => V(ox - BX - 0.85, sl + 0.25, 0.9)), mark("Cu<sup>2+</sup>", () => V(ox + BX + 0.85, sl + 0.25, 0.9)));
    const tmp = V();
    ups.push(s => {
      znUp(s.c); cuUp(s.c); eUp(s.c);
      kIons.forEach((m, k) => { Bp.at(M.saw(s.c * 0.05 + k / 7, 1), m.position); m.position.z += 0.07 * Math.sin(k * 2.1); });
      nIons.forEach((m, k) => { Bp.at(1 - M.saw(s.c * 0.05 + (k + 0.5) / 7, 1), tmp); m.position.copy(tmp); m.position.z -= 0.07 * Math.sin(k * 1.7); });
    });
  }

  // ---------- 9.1 entropy: solid, liquid, gas in half a box, gas in the whole box ----------
  {
    const ox = ST.spread, S = 2.5, h = S / 2, r = 0.15, R = rng(11);
    const at = [[-1.55, 1.55], [1.55, 1.55], [-1.55, -1.75], [1.55, -1.75]];
    const keys = [['solid', "Un sólido", "partículas fijas en una red cristalina, vibrando", 'solid'], ['liquid', "Un líquido", "partículas cercanas, pero libres para deslizarse unas junto a otras", 'liquid'],
      ['gashalf', "Un gas en la mitad del recipiente", `${M.NGAS} partículas, una pared en el centro`, "gas, mitad del recipiente"], ['gasfull', "El mismo gas en todo el recipiente", `${M.NGAS} partículas, el doble de volumen`, "gas, todo el recipiente"]];
    const geo = ball(r), ups1 = [];
    keys.forEach(([key, title, sub, tag], i) => {
      const [cx, cy] = at[i], g = asm(key, root, { title, sub }), lo = [ox + cx - h, cy - h, -h], hi = [ox + cx + h, cy + h, h];
      boxEdges(root, lo, hi);
      part(root, box(S, 0.04, S, 0.01), { tone: 'faint', pal: 'board', pos: [ox + cx, cy - h - 0.02, 0], name: "Piso" });
      const mk = name => { const m = part(g, geo, { pal: 'paper', tone: 'hi', name }); m.userData.home = null; return m; };
      if (key === 'solid') {
        const ps = [];
        for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let k = 0; k < 3; k++) ps.push({ m: mk("Partícula"), p: V(ox + cx + (a - 1) * 0.42, cy - h + r + 0.02 + b * 0.36, (k - 1) * 0.42), ph: R() * TAU });
        ups1.push(c => { for (const q of ps) q.m.position.set(q.p.x + 0.035 * Math.sin(9 * c + q.ph), q.p.y + 0.035 * Math.sin(11 * c + 2 * q.ph), q.p.z + 0.035 * Math.cos(10 * c + q.ph)); });
      } else if (key === 'liquid') {
        const ps = [];
        for (let k = 0; k < 27; k++) ps.push({ m: mk("Partícula"), p: V(ox + cx + (R() - 0.5) * (S - 1.0), cy - h + r + 0.12 + R() * 0.75, (R() - 0.5) * (S - 1.0)), a: R() * TAU, b: R() * TAU, w: 0.6 + R() * 0.6 });
        ups1.push(c => { for (const q of ps) q.m.position.set(q.p.x + 0.28 * Math.sin(q.w * c + q.a), q.p.y + 0.12 * Math.sin(1.3 * q.w * c + q.b), q.p.z + 0.28 * Math.cos(0.8 * q.w * c + q.b)); });
      } else {
        const half = key === 'gashalf', x0 = lo[0] + r, x1 = (half ? ox + cx : hi[0]) - r - (half ? 0.04 : 0), y0 = lo[1] + r, y1 = hi[1] - r, z0 = lo[2] + r, z1 = hi[2] - r;
        if (half) part(g, box(0.05, S, S, 0.01), { tone: 'lo', pal: 'dark', pos: [ox + cx, cy, 0], name: "Separador", mat: shadeMat('dark', { opacity: 0.35 }) }).userData.noEdge = true;
        const ps = Array.from({ length: M.NGAS }, () => ({ m: mk("Partícula de gas"), p: [R(), R(), R()], v: [0.5 + R(), 0.5 + R(), 0.5 + R()].map(x => x * (R() < 0.5 ? -1 : 1)) }));
        ups1.push(c => { for (const q of ps) q.m.position.set(x0 + (x1 - x0) * tri(q.p[0] + q.v[0] * c * 1.6 / (x1 - x0)), y0 + (y1 - y0) * tri(q.p[1] + q.v[1] * c * 1.6 / (y1 - y0)), z0 + (z1 - z0) * tri(q.p[2] + q.v[2] * c * 1.6 / (z1 - z0))); });
      }
      labels.push(mark(tag, () => V(ox + cx - h, cy + h + 0.3, 0), 'board'));
    });
    labels.push(mark("×2<sup>20</sup> arreglos", () => V(ox - 0.75, -3.85, 0)));
    ups.push(s => { for (const f of ups1) f(s.c); });
  }

  // ---------- 9.2 the absolute entropy of water, and a reaction's ΔS° from S° values ----------
  {
    const ox = ST.abs, W = M.WATER;
    const B = graphBoard(root, { at: [ox - 3.4, -0.6, 0], x: [0, W.Tmax], y: [0, 240], unit: [0.0115, 0.02], grid: [50, 20], ticks: [100, 40] });
    const sg = asm('scurve', root, { title: "S° del agua en función de la temperatura", sub: "cero a 0 K; salta donde se funde y hierve" });
    curve(B, sg, M.Sw, 0, W.tm - 0.01, { r: 0.04 }); curve(B, sg, M.Sw, W.tm + 0.01, W.tb - 0.01, { r: 0.04 }); curve(B, sg, M.Sw, W.tb + 0.01, W.Tmax, { r: 0.04 });
    guide(root, B.P(W.tm, M.Sw(W.tm), 0.02), B.P(W.tm, M.Sliq0, 0.02)); guide(root, B.P(W.tb, M.Sliq1, 0.02), B.P(W.tb, M.Sgas0, 0.02));
    const d = dot(sg, { pal: 'red', r: 0.12, name: "Ahora" }), dl = guide(root);
    // the bars: ΣS° of reactants and of products for N₂ + 3H₂ → 2NH₃
    const D = graphBoard(root, { at: [ox - 3.4, -4.8, 0], x: [0, 6], y: [0, 600], unit: [1.15, 0.0045], grid: [0, 100], ticks: [1, 200] });
    const bg = asm('dsbars', root, { title: "ΔS° a partir de las entropías estándar", sub: "N₂(g) + 3H₂(g) → 2NH₃(g)" });
    bars(D, bg, 1, { pal: 'blue', name: "Reactivos, ΣS°" }).set([[0.6, 2.2, M.SR]]);
    bars(D, bg, 1, { pal: 'red', name: "Productos, ΣS°" }).set([[3.4, 5.0, M.SP]]);
    guide(root, D.P(2.2, M.SR, 0.08), D.P(4.2, M.SR, 0.08));
    labels.push(...B.tickLabels({ xName: "<i>T</i> (K)", yName: "<i>S</i>° (J/mol·K)" }),
      ...D.tickLabels({ xTicks: false, xName: '', yName: "Σ<i>S</i>°" }),
      mark('ice', () => B.P(150, 45)), mark('liquid', () => B.P(325, 100)), mark('vapour', () => B.P(490, 222)),
      mark("Δ<i>S</i><sub>fus</sub>", () => B.P(W.tm - 60, 55)), mark("Δ<i>S</i><sub>vap</sub>", () => B.P(W.tb - 65, 150)),
      mark("N<sub>2</sub> + 3H<sub>2</sub>", () => D.P(1.4, M.SR + 55)), mark("2NH<sub>3</sub>", () => D.P(4.2, M.SP + 55)),
      mark(`Δ<i>S</i>° = ${M.DS_NH3.toFixed(1).replace('-', '−')} J/K`, () => D.P(2.8, (M.SR + M.SP) / 2)));
    ups.push(s => { const T = M.absT(s.c), y = M.Sw(T); putAt(B, d, T, y, 0.1); dl.set(B.P(T, 0, 0.02), B.P(T, y, 0.02)); });
  }

  // ---------- 9.3 ΔG° = ΔH° − TΔS° against T: the example and the four sign cases ----------
  {
    const ox = ST.gibbs, C = M.CACO3;
    const B = graphBoard(root, { at: [ox - 3.5, 0, 0], x: [0, C.Tmax], y: [-250, 250], unit: [0.0035, 0.013], grid: [250, 50], ticks: [500, 100] });
    region(B, root, { pal: 'blue', opacity: 0.1 }).set(() => -250, () => 0, 0, C.Tmax);
    const cg = asm('cases', root, { title: "Los cuatro casos de signos", sub: "ΔH° y ΔS° deciden cómo depende ΔG° de T" });
    for (const [h, sv] of Object.values(M.CASES)) curve(B, cg, T => h - T * sv / 1000, 0, C.Tmax, { r: 0.022, pal: 'dark', tone: 'lo', n: 8 });
    const lg = asm('dgline', root, { title: "CaCO₃(s) → CaO(s) + CO₂(g)", sub: `ΔH° = +${M.DH.toFixed(1)} kJ, ΔS° = +${M.DS.toFixed(1)} J/K` });
    curve(B, lg, M.dG, 0, C.Tmax, { r: 0.045, pal: 'red', n: 8 });
    putAt(B, dot(lg, { r: 0.1, name: "ΔG° = 0" }), M.TX, 0, 0.08);
    const d = dot(lg, { pal: 'red', r: 0.13, name: "Ahora" }), dl = guide(root);
    const LX = 1700, at = ([h, sv]) => h - LX * sv / 1000;
    labels.push(...B.tickLabels({ xName: "<i>T</i> (K)", yName: "Δ<i>G</i>° (kJ)" }),
      mark(`<i>T</i> = ${M.TX.toFixed(0)} K`, () => B.P(M.TX + 60, 28)),
      mark("favorable: Δ<i>G</i>° &lt; 0", () => B.P(80, -232)), mark("no favorecida", () => B.P(80, 232)),
      mark('(−, +)', () => B.P(LX, at(M.CASES.favored) - 24)), mark('(+, −)', () => B.P(LX, at(M.CASES.never) + 24)),
      mark('(−, −)', () => B.P(LX, at(M.CASES.low) + 24)), mark('(+, +)', () => B.P(LX, M.dG(LX) + 24)),
      mark("(Δ<i>H</i>°, Δ<i>S</i>°)", () => B.P(LX - 80, 160)));
    ups.push(s => { const T = M.gibbsT(s.c), g = M.dG(T); putAt(B, d, T, g, 0.1); dl.set(B.P(T, 0, 0.02), B.P(T, g, 0.02)); });
  }

  // ---------- 9.4 kinetic control: a favoured reaction stuck behind a high barrier, and a catalysed path ----------
  {
    const ox = ST.kin, K = M.KIN;
    const B = graphBoard(root, { at: [ox - 3.5, -2.0, 0], x: [0, 1], y: [-1.8, 3.6], unit: [7, 1.15], grid: [0.1, 0.5], ticks: [1, 1], axes: false });
    lines(root, [...B.P(0, -1.8, 0.004).toArray(), ...B.P(0, 3.6, 0.004).toArray()], COLOR.axis);
    const ug = asm('uncat', root, { title: "La trayectoria sin catalizador", sub: `una barrera alta: Eₐ grande, así que es demasiado lenta para verse` });
    curve(B, ug, x => M.prof(x, K.EaHi), 0, 1, { r: 0.045 });
    const ub = part(ug, ball(0.17), { pal: 'red', tone: 'hi', name: "Reactivos" }); ub.userData.home = null;
    const cg = asm('cat', root, { title: "Una trayectoria con catalizador", sub: "una barrera más baja, el mismo ΔG°" });
    curve(B, cg, x => M.prof(x, K.EaLo), 0, 1, { r: 0.028, pal: 'blue', tone: 'mid' });
    const cb = part(cg, ball(0.15), { pal: 'blue', tone: 'hi', name: "Partículas que reaccionan" }); cb.userData.home = null;
    const ea = arrow(ug, 'ink', { name: "Energía de activación" }); setArrow(ea, B.P(0.33, 0, 0.1), V(0, K.EaHi * B.uy, 0));
    const dgA = arrow(ug, 'ink', { name: "ΔG°" }); setArrow(dgA, B.P(0.93, 0, 0.1), V(0, K.dG * B.uy, 0));
    guide(root, B.P(0.1, 0, 0.02), B.P(0.95, 0, 0.02)); guide(root, B.P(0.33, K.EaHi, 0.02), B.P(0.5, K.EaHi, 0.02)); guide(root, B.P(0.75, K.dG, 0.02), B.P(0.95, K.dG, 0.02));
    labels.push(mark('reactants', () => B.P(0.06, -0.45)), mark('products', () => B.P(0.76, K.dG - 0.4)),
      mark("<i>E</i><sub>a</sub>", () => B.P(0.29, K.EaHi * 0.6)), mark("Δ<i>G</i>° &lt; 0", () => B.P(0.84, K.dG / 2 - 0.1)),
      mark('catalysed', () => B.P(0.66, K.EaLo + 0.1)), mark("avance de la reacción", () => B.P(0.4, -1.55), 'axis'), mark("<i>G</i>", () => B.P(-0.03, 3.4), 'axis'));
    const p = V();
    ups.push(s => {
      const x = M.rockX(s.c); ub.position.copy(B.P(x, M.prof(x, K.EaHi), 0.1)); ub.position.y += 0.17;
      const u = M.crossU(s.c), xc = M.crossX(s.c); p.copy(B.P(xc, M.prof(xc, K.EaLo), 0.14)); cb.position.copy(p); cb.position.y += 0.15;
      cb.scale.setScalar(Math.max(Math.min(1, u / 0.06, (1 - u) / 0.06), 1e-3));
    });
  }

  // ---------- 9.5 ΔG° and K: G against the mixture's composition, and ΔG° = −RT ln K ----------
  {
    const ox = ST.equil;
    const B = graphBoard(root, { at: [ox - 2.5, 1.6, 0], x: [0, 1], y: [-10, 9], unit: [5, 0.2], grid: [0.1, 1], ticks: [0.5, 5] });
    const gg = asm('gcurve', root, { title: "G de la mezcla", sub: "A ⇌ B: el mínimo es la mezcla en equilibrio" });
    const gc = liveCurve(B, gg, { r: 0.04, pal: 'red', name: 'G' });
    const mn = dot(gg, { r: 0.12, name: "Equilibrio" }), mg = guide(root);
    const e0 = dot(gg, { pal: 'dark', r: 0.08, name: "Todo A" }), e1 = dot(gg, { pal: 'dark', r: 0.08, name: "Todo B" });
    const D = graphBoard(root, { at: [ox, -3.4, 0], x: [-2, 2], y: [-12, 12], unit: [1.25, 0.16], grid: [0.5, 2], ticks: [1, 6] });
    const kg = asm('klink', root, { title: "ΔG° = −RT ln K", sub: "a 298 K, cada 5.7 kJ es un factor de 10 en K" });
    curve(D, kg, x => -M.RT / 1000 * Math.LN10 * x, -2, 2, { r: 0.03, n: 8 });
    const kd = dot(kg, { pal: 'red', r: 0.12, name: "Ahora" });
    let g = 0;
    const G = xi => M.Gmix(xi, g);
    labels.push(...B.tickLabels({ xName: "fracción de B", yName: "<i>G</i> (kJ)" }), ...D.tickLabels({ xName: "log <i>K</i>", yName: "Δ<i>G</i>° (kJ)" }),
      mark("todo A", () => B.P(0.02, 1.6)), mark("todo B", () => B.P(0.98, g + 1.8)), mark('equilibrium', () => B.P(M.xiEq(g) - 0.1, -9.0)));
    ups.push(s => {
      g = M.eqG(s.c);
      gc.set(G, 1e-4, 1 - 1e-4);
      const xe = M.xiEq(g); putAt(B, mn, xe, G(xe), 0.1); mg.set(B.P(xe, -10, 0.02), B.P(xe, G(xe), 0.02));
      putAt(B, e0, 0, 0, 0.08); putAt(B, e1, 1, g, 0.08);
      putAt(D, kd, Math.log10(M.Kof(g)), g, 0.1);
    });
  }

  // ---------- 9.6 dissolving NaCl: ions leave the lattice, gather a shell of water, and return ----------
  {
    const ox = ST.diss, a = 0.46, R = rng(5), cy = -2.4 + 0.21;   // the lattice rests on the floor
    boxEdges(root, [ox - 3, -2.4, -1.6], [ox + 3, 2.6, 1.6], COLOR.lo);
    part(root, box(6, 0.05, 3.2, 0.01), { tone: 'faint', pal: 'board', pos: [ox, -2.43, 0], name: "Piso" });
    const lg = asm('lattice', root, { title: "La red cristalina de NaCl", sub: "Na⁺ y Cl⁻ unidos por atracciones iónicas" });
    const hy = asm('hydrated', root, { title: "Iones hidratados", sub: "cada uno envuelto en una capa de moléculas de agua" });
    const wg = asm('water', root, { title: "Agua", sub: "polar: el extremo O parcialmente negativo, los extremos H parcialmente positivos" });
    const naGeo = ball(0.13), clGeo = ball(0.21), oGeo = ball(0.1), hGeo = ball(0.065);
    // one water molecule: O at the origin, the two H out along +x
    const water = (parent, name = "Molécula de agua") => {
      const g = new THREE.Group(); parent.add(g);
      part(g, oGeo, { pal: 'red', tone: 'mid', name }); part(g, hGeo, { pal: 'paper', tone: 'mid', name, pos: [0.1, 0.075, 0] }); part(g, hGeo, { pal: 'paper', tone: 'mid', name, pos: [0.1, -0.075, 0] });
      return g;
    };
    const sites = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 4; k++) sites.push({ i, j, k, p: V(ox + (i - 1.5) * a, cy + j * a, (k - 1.5) * a), na: (i + j + k) % 2 === 0 });
    // the ions that leave: on the top face and the upper edges
    const leave = new Set([[3, 2, 0], [0, 2, 3], [1, 2, 1], [3, 2, 2], [0, 1, 0], [3, 1, 3]].map(([i, j, k]) => `${i}${j}${k}`));
    const movers = [], X = V(1, 0, 0);
    for (const s of sites) {
      const ion = part(leave.has(`${s.i}${s.j}${s.k}`) ? hy : lg, s.na ? naGeo : clGeo, { pal: s.na ? 'dark' : 'base', tone: 'hi', name: s.na ? "Na⁺" : "Cl⁻", pos: s.p.toArray() });
      if (!leave.has(`${s.i}${s.j}${s.k}`)) continue;
      ion.userData.home = null;
      const out = V(s.i - 1.5, 1.6, s.k - 1.5).normalize(), far = s.p.clone().addScaledVector(out, 1.7 + 0.6 * R());
      far.x = Math.min(Math.max(far.x, ox - 2.6), ox + 2.6); far.z = Math.min(Math.max(far.z, -1.2), 1.2); far.y = Math.min(far.y, 2.2);
      const shell = Array.from({ length: 4 }, () => water(hy, "Capa de hidratación"));
      const dirs = [V(1, 0.3, 0), V(-1, 0.3, 0), V(0, 0.3, 1), V(0, -0.9, -0.4)].map(v => v.normalize());
      movers.push({ ion, home: s.p, far, shell, dirs, na: s.na, ph: R(), rad: s.na ? 0.33 : 0.4 });
    }
    // free water, tumbling
    const free = Array.from({ length: 14 }, () => ({ g: water(wg), p: [R(), R(), R()], v: [R() - 0.5, R() - 0.5, R() - 0.5], r: [R() * TAU, R() * TAU, 0.5 + R()] }));
    const tmp = V(), neg = V();
    labels.push(mark('NaCl(s) → Na<sup>+</sup>(aq) + Cl<sup>−</sup>(aq)', () => V(ox - 2.9, 3.0, 0), 'board'),
      mark('lattice', () => V(ox + 1.3, -2.6, 1.0)), mark("Na<sup>+</sup> gris, Cl<sup>−</sup> blanco", () => V(ox, -2.85, 1.6)));
    ups.push(s => {
      for (const m of movers) {
        const u = M.saw(s.c / M.NACL.run + m.ph, 1), out = M.smooth(0, 0.3, u) * (1 - M.smooth(0.7, 1, u));
        m.ion.position.copy(m.home).lerp(m.far, out);
        m.ion.position.x += 0.25 * out * Math.sin(TAU * u * 2 + m.ph * 6); m.ion.position.z += 0.25 * out * Math.cos(TAU * u * 1.5 + m.ph * 6);
        const sc = Math.max(M.smooth(0.15, 0.6, out), 1e-3);
        m.shell.forEach((w, k) => {
          tmp.copy(m.dirs[k]).applyAxisAngle(X, s.c * 0.6 + k);
          w.position.copy(m.ion.position).addScaledVector(tmp, m.rad); w.scale.setScalar(sc);
          w.quaternion.setFromUnitVectors(X, m.na ? tmp : neg.copy(tmp).negate());   // O toward Na⁺, H toward Cl⁻
        });
      }
      for (const f of free) {
        f.g.position.set(ox - 2.7 + 5.4 * tri(f.p[0] + f.v[0] * s.c * 0.12), -0.4 + 2.8 * tri(f.p[1] + f.v[1] * s.c * 0.12), -1.3 + 2.6 * tri(f.p[2] + f.v[2] * s.c * 0.12));
        f.g.rotation.set(f.r[0] + s.c * f.r[2], f.r[1] + s.c * 0.7, 0);
      }
    });
  }

  // ---------- 9.7 coupled reactions: an uphill step paid for by a steeper downhill one ----------
  {
    const ox = ST.couple, C = M.COUPLE;
    const B = graphBoard(root, { at: [ox - 3.3, -0.4, 0], x: [0, 3], y: [-250, 150], unit: [2.2, 0.016], grid: [0, 50], ticks: [1, 50], axes: false });
    lines(root, [...B.P(0, -250, 0.004).toArray(), ...B.P(0, 150, 0.004).toArray()], COLOR.axis);
    const up = asm('uphill', root, { title: "Cu₂S(s) → 2Cu(s) + S(s)", sub: `ΔG° = +${C.up} kJ: sola no es favorable` });
    const dn = asm('downhill', root, { title: 'S(s) + O₂(g) → SO₂(g)', sub: `ΔG° = ${C.down} kJ: muy favorable` });
    const nt = asm('net', root, { title: "La reacción acoplada", sub: `Cu₂S + O₂ → 2Cu + SO₂: ΔG° = ${M.COUPLE_NET.toFixed(1)} kJ` });
    const level = (g, x0, x1, y) => setRod(rod(g, { r: 0.05, pal: 'ink', name: "Nivel de energía libre" }), B.P(x0, y, 0.05), B.P(x1, y, 0.05));
    level(up, 0.1, 0.9, 0); level(up, 1.1, 1.9, C.up); level(dn, 2.1, 2.9, M.COUPLE_NET);
    setArrow(arrow(up, 'red', { name: "Paso cuesta arriba" }), B.P(1.0, 0, 0.12), V(0, C.up * B.uy, 0));
    setArrow(arrow(dn, 'blue', { name: "Paso cuesta abajo" }), B.P(2.0, C.up, 0.12), V(0, C.down * B.uy, 0));
    setArrow(arrow(nt, 'ink', { name: "Neto" }), B.P(2.6, 0, 0.12), V(0, M.COUPLE_NET * B.uy, 0));
    guide(root, B.P(0.9, 0, 0.03), B.P(2.75, 0, 0.03));
    const P = path([[0.25, 0], [1.0, 0], [1.0, C.up], [2.0, C.up], [2.0, M.COUPLE_NET], [2.45, M.COUPLE_NET]].map(([x, y]) => B.P(x, y, 0.2).toArray()));
    const d = part(nt, ball(0.14), { pal: 'paper', tone: 'hi', name: "El sistema" }); d.userData.home = null;
    const sg = v => (v > 0 ? '+' : '−') + Math.abs(v).toFixed(1);
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "<i>G</i> (kJ)" }),
      mark("Cu<sub>2</sub>S + O<sub>2</sub>", () => B.P(0.5, -22)), mark("2Cu + <b>S</b> + O<sub>2</sub>", () => B.P(1.12, C.up + 22)), mark("2Cu + SO<sub>2</sub>", () => B.P(2.12, M.COUPLE_NET - 24)),
      mark(`${sg(C.up)} kJ`, () => B.P(0.72, C.up / 2)), mark(`${sg(C.down)} kJ`, () => B.P(1.75, -60)), mark(`neto ${sg(M.COUPLE_NET)} kJ`, () => B.P(2.95, -140)));
    ups.push(s => { const u = M.saw(s.c, C.run); P.at(M.smooth(0.05, 0.9, u), d.position); d.scale.setScalar(Math.max(Math.min(1, u / 0.05, (1 - u) / 0.05), 1e-3)); });
  }

  // ---------- 9.9 the reduction-potential ladder: E°cell is the distance from anode rung up to cathode rung ----------
  {
    const ox = ST.ladder;
    const B = graphBoard(root, { at: [ox - 3.0, 0.9, 0], x: [0, 3.6], y: [-2.6, 1.0], unit: [1.55, 1.7], grid: [0, 0.2], ticks: [1, 0.5], axes: false });
    lines(root, [...B.P(0, -2.6, 0.004).toArray(), ...B.P(0, 1.0, 0.004).toArray()], COLOR.axis);
    const lg = asm('ladder', root, { title: "Potenciales estándar de reducción", sub: "más alto: mayor atracción sobre los electrones" });
    for (const h of M.HALF) {
      setRod(rod(lg, { r: 0.022, pal: h.key === 'H' ? 'ink' : 'dark', name: "Semirreacción" }), B.P(0.2, h.E, 0.04), B.P(1.75, h.E, 0.04));
      labels.push(mark(`${h.ion} + ${h.n > 1 ? h.n : ''}e<sup>−</sup> → ${h.metal || h.key}  <b>${h.E > 0 ? '+' : h.E < 0 ? '−' : ''}${Math.abs(h.E).toFixed(2)}</b>`, () => B.P(1.85, h.E), 'board'));
    }
    const eg = asm('ecell', root, { title: "E°celda = E°cátodo − E°ánodo", sub: "el cátodo es el escalón más alto" });
    const ar = arrow(eg, 'red', { name: "E°celda", r: 0.045, head: 0.22, headR: 0.12 });
    const da = dot(eg, { pal: 'blue', r: 0.12, name: "Ánodo (se oxida)" }), dc = dot(eg, { pal: 'red', r: 0.12, name: "Cátodo (se reduce)" });
    let L = M.ladderAt(0);
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "<i>E</i>° (V)" }),
      mark('cathode', () => B.P(0.95, L.yc + 0.12)), mark('anode', () => B.P(0.95, L.ya - 0.12)));
    ups.push(s => {
      L = M.ladderAt(s.c);
      putAt(B, da, 0.75, L.ya, 0.1); putAt(B, dc, 0.75, L.yc, 0.1);
      setArrow(ar, B.P(0.75, L.ya, 0.14), V(0, (L.yc - L.ya) * B.uy, 0));
    });
  }

  // ---------- 9.10 the cell running down: E against log Q ----------
  {
    const ox = ST.nernst;
    const B = graphBoard(root, { at: [ox - 3.2, -2.4, 0], x: [-4, 40], y: [-0.2, 1.3], unit: [0.155, 4], grid: [5, 0.1], ticks: [10, 0.2] });
    const ng = asm('nline', root, { title: "E = E° − (RT/nF) ln Q", sub: "Zn + Cu²⁺ → Zn²⁺ + Cu, n = 2" });
    curve(B, ng, M.E_nernst, -4, 40, { r: 0.04, n: 8 });
    const d = dot(ng, { pal: 'red', r: 0.13, name: "La celda ahora" });
    putAt(B, dot(ng, { r: 0.09, name: "Q = 1" }), 0, M.E_ZNCU, 0.08); putAt(B, dot(ng, { r: 0.09, name: "Q = K" }), M.LOGK_ZNCU, 0, 0.08);
    guide(root, B.P(0, -0.2, 0.02), B.P(0, 1.3, 0.02)); guide(root, B.P(-4, M.E_ZNCU, 0.02), B.P(0, M.E_ZNCU, 0.02));
    labels.push(...B.tickLabels({ xName: "log <i>Q</i>", yName: "<i>E</i> (V)" }),
      mark(`<i>Q</i> = 1: <i>E</i> = <i>E</i>° = ${M.E_ZNCU.toFixed(2)} V`, () => B.P(2, M.E_ZNCU + 0.03), 'board'),
      mark(`<i>Q</i> = <i>K</i> (log <i>K</i> = ${M.LOGK_ZNCU.toFixed(1)}): <i>E</i> = 0`, () => B.P(29, 0.08)));
    ups.push(s => { const x = M.nernstLogQ(s.c); putAt(B, d, x, M.E_nernst(x), 0.1); });
  }

  // ---------- 9.11 an electrolytic cell: a battery pushes electrons to copper plate out ----------
  {
    const ox = ST.electro, BR = 1.8, BH = 2.8, BY = -1.4, R = rng(3), EX = 0.9;
    part(root, box(5, 0.08, 3.6, 0.02), { tone: 'faint', pal: 'board', pos: [ox, BY - 0.07, 0], name: "Mesa" });
    const tg = asm('ebath', root, { title: "CuSO₄(ac)", sub: "los iones Cu²⁺ migran al cátodo, los SO₄²⁻ al ánodo" });
    beaker(tg, BR, BH, [ox, BY, 0], { pal: 'blue', opacity: 0.22 });
    const an = asm('eanode', root, { title: "El ánodo (+)", sub: "oxidación: Cu → Cu²⁺ + 2e⁻; se desgasta" });
    const ca = asm('ecath', root, { title: "El cátodo (−)", sub: "reducción: Cu²⁺ + 2e⁻ → Cu; se deposita" });
    const ea = part(an, box(0.34, 3.1, 0.34, 0.03), { tone: 'hi', pal: 'dark', pos: [ox - EX, 0.25, 0], name: "Ánodo de cobre" });
    const ec = part(ca, box(0.34, 3.1, 0.34, 0.03), { tone: 'hi', pal: 'dark', pos: [ox + EX, 0.25, 0], name: "Cátodo de cobre" });
    const cu = [], so = [];
    for (let k = 0; k < 12; k++) {
      const y = -1.0 + 1.6 * R(), z = (R() - 0.5) * 0.3;
      cu.push([[ox - EX + 0.2, y, z], [ox + EX - 0.2, y + (R() - 0.5) * 0.4, z], k / 12]);
      const y2 = -1.0 + 1.6 * R(), z2 = (R() - 0.5) * 1.6;
      so.push([[ox + EX - 0.1, y2, z2], [ox - EX + 0.25, y2, z2], (k + 0.5) / 12]);
    }
    const cuUp = drifters(tg, cu, { pal: 'blue', r: 0.11, name: "Iones Cu²⁺", run: 6 });
    const soUp = drifters(tg, so.slice(0, 8), { pal: 'ink', r: 0.1, name: "Iones SO₄²⁻", run: 9 });
    const bg = asm('battery', root, { title: "La batería", sub: "la fuente externa que impulsa la reacción no favorable" });
    part(bg, xAxis(cyl(0.34, 1.5, 32)), { tone: 'hi', pal: 'paper', pos: [ox, 3.0, 0], name: "Batería" });
    part(bg, xAxis(cyl(0.345, 0.22, 32)), { tone: 'mid', pal: 'dark', pos: [ox + 0.66, 3.0, 0], name: "Batería" });
    part(bg, xAxis(cyl(0.12, 0.12, 20)), { tone: 'mid', pal: 'dark', pos: [ox - 0.81, 3.0, 0], name: "Terminal +" });
    const W = path([[ox - EX, 1.8, 0], [ox - EX, 3.0, 0], [ox + EX, 3.0, 0], [ox + EX, 1.8, 0]]);
    const wg = asm('ewire', root, { title: "Electrones en el alambre", sub: "bombeados desde el ánodo, a través de la batería, hasta el cátodo" });
    tube(wg, W, 0.045, { pal: 'ink', tone: 'mid', name: "Alambre" });
    const eUp = electrons(wg, W, 14, 0.08);
    labels.push(mark('+', () => V(ox - 0.6, 3.55, 0), 'board'), mark('−', () => V(ox + 0.5, 3.55, 0), 'board'),
      mark("ánodo (+)", () => V(ox - EX - 1.55, 2.05, 0), 'board'), mark("cátodo (−)", () => V(ox + EX + 0.25, 2.05, 0), 'board'),
      mark("Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>", () => V(ox - 1.2, BY - 0.45, 1.0)), mark("Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu", () => V(ox + 1.2, BY - 0.45, 1.0)),
      mark("e<sup>−</sup> ↑", () => V(ox - EX - 0.45, 2.6, 0)), mark("e<sup>−</sup> ↓", () => V(ox + EX + 0.45, 2.6, 0)));
    ups.push(s => {
      cuUp(s.c, 0.04); soUp(s.c, 0.04); eUp(s.c);
      const u = M.saw(s.c, M.CU.run); ea.scale.x = ea.scale.z = 1 - 0.3 * u; ec.scale.x = ec.scale.z = 1 + 0.3 * u;
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
