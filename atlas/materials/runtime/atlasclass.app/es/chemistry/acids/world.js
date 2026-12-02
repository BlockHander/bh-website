// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Molecules from ../molecules.js (O red, H paper, C ink, Cl grey; a generic acid's A in dark grey), plots on the
// calculus graph paper, glassware as translucent solids. Red is the thing that matters on the page, blue a second actor
// (the conjugate base, the second buffer); blue clouds mark where a negative charge sits.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat, TONE } from '../engine/parts.js';
import { atom, bond } from '../molecules.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';
const sup = n => String(n).replace(/[-−0-9]/g, ch => '⁻⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-−0123456789'.indexOf(ch)]), sciU = (x, n) => { const [m, e] = x.toExponential(n).split('e'); return `${m} × 10${sup(+e)}`; };   // plain-text 4.0 × 10²

// where each scene sits along x
export const ST = { titr: 0, water: 28, ion: 54, react: 80, struct: 104, dist: 128, buffer: 154, hh: 180, cap: 204, sol: 230 };
const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const sci = (x, n = 1) => { const e = Math.floor(Math.log10(x) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };

// a fixed pseudo-random sequence, so the figure is the same on every load
let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
// a drifting path inside a box: centre c, half-sizes a; at(t, out) never leaves the box
function wander(c, a, speed = 0.45) {
  const w = Array.from({ length: 6 }, () => speed * (0.5 + rnd())), ph = Array.from({ length: 6 }, () => rnd() * TAU);
  return (t, out) => out.set(
    c.x + a.x * (0.62 * Math.sin(w[0] * t + ph[0]) + 0.38 * Math.sin(w[1] * t + ph[1])),
    c.y + a.y * (0.62 * Math.sin(w[2] * t + ph[2]) + 0.38 * Math.sin(w[3] * t + ph[3])),
    c.z + a.z * (0.62 * Math.sin(w[4] * t + ph[4]) + 0.38 * Math.sin(w[5] * t + ph[5])));
}
// a direction that turns slowly (where an H sits on its molecule)
function spinner(speed = 0.5) {
  const a = rnd() * TAU, b = rnd() * TAU, wa = speed * (0.4 + rnd()), wb = speed * (0.3 + rnd());
  return (t, out) => { const th = a + wa * t, ph = 0.6 * Math.sin(b + wb * t); return out.set(Math.cos(th) * Math.cos(ph), Math.sin(ph), Math.sin(th) * Math.cos(ph)); };
}

// many balls of one kind, placed each frame: an InstancedMesh centred at `c` (so a pick's fallback box sits there)
const ballGeo = new Map();
const sphere = r => ballGeo.get(r) ?? ballGeo.set(r, new THREE.SphereGeometry(r, 18, 12)).get(r);
const M4 = new THREE.Matrix4(), QI = new THREE.Quaternion(), SC = V(), LP = V();
function balls(parent, n, pal, r, name, c, reach = 3, tone = 'lo') {
  const m = new THREE.InstancedMesh(sphere(r), shadeMat(pal), n);
  m.position.copy(c); m.frustumCulled = false; m.count = 0;
  Object.assign(m.userData, { part: name, tone: TONE[tone], baseTone: TONE[tone], home: null, ex: V() });
  m.boundingSphere = new THREE.Sphere(V(), reach);
  parent.add(m);
  let k = 0;
  return {
    begin() { k = 0; },
    put(p, s = 1) { if (s < 0.02) return; M4.compose(LP.subVectors(p, c), QI, SC.setScalar(s)); m.setMatrixAt(k++, M4); },
    end() { m.count = k; m.instanceMatrix.needsUpdate = true; },
  };
}

// a glass jar standing on y = at[1]: translucent wall, a floor, its rim and the water line
function jar(parent, at, r, h, name, fill = 0.85) {
  const glass = shadeMat('base', { opacity: 0.14 }).clone(); glass.side = THREE.DoubleSide; glass.depthWrite = false;
  const wall = part(parent, new THREE.CylinderGeometry(r, r, h, 48, 1, true), { mat: glass, name, pos: [at[0], at[1] + h / 2, at[2]] });
  wall.userData.noEdge = true;
  part(parent, cyl(r, 0.07, 48), { pal: 'base', tone: 'lo', name, pos: [at[0], at[1] + 0.035, at[2]] });
  const seg = [], ring = y => { for (let i = 0; i < 64; i++) { const a0 = i / 64 * TAU, a1 = (i + 1) / 64 * TAU; seg.push(at[0] + r * Math.cos(a0), y, at[2] + r * Math.sin(a0), at[0] + r * Math.cos(a1), y, at[2] + r * Math.sin(a1)); } };
  ring(at[1] + h);
  seg.push(at[0] - r, at[1], at[2], at[0] - r, at[1] + h, at[2], at[0] + r, at[1], at[2], at[0] + r, at[1] + h, at[2]);
  lines(parent, seg, COLOR.mid);
  const w = []; for (let i = 0; i < 64; i++) { const a0 = i / 64 * TAU, a1 = (i + 1) / 64 * TAU, y = at[1] + h * fill; w.push(at[0] + r * Math.cos(a0), y, at[2] + r * Math.sin(a0), at[0] + r * Math.cos(a1), y, at[2] + r * Math.sin(a1)); }
  lines(parent, w, COLOR.lo);
  return at[1] + h * fill;                                   // the water line
}
// a soft cloud: where a negative charge sits (scaled each frame; 0 hides it)
function cloud(parent, r = 0.5, name = "Carga negativa") {
  const mat = shadeMat('blue', { opacity: 0.3 }).clone(); mat.depthWrite = false;
  const m = part(parent, sphere(r), { mat, name, tone: 'faint' });
  m.userData.noEdge = true; m.userData.home = null;
  m.show = (pos, s) => { m.visible = s > 0.02; if (m.visible) { m.position.copy(pos); m.scale.setScalar(s); } };
  return m;
}
// a dashed line between two world points, set once
function dashed(parent, a, b, color = COLOR.mid, n = 18) {
  const seg = [];
  for (let k = 0; k < n; k++) { const u = k / n, v = (k + 0.55) / n; seg.push(...a.clone().lerp(b, u).toArray(), ...a.clone().lerp(b, v).toArray()); }
  return lines(parent, seg, color);
}
// three directions for the H's of an H3O+ (a flattened pyramid), and a turning frame to carry them
const PYR = [0, 1, 2].map(k => V(Math.cos(k * TAU / 3) * 0.94, -0.34, Math.sin(k * TAU / 3) * 0.94));
const EUL = new THREE.Euler(), QR = new THREE.Quaternion(), T1 = V(), T2 = V(), T3 = V(), T4 = V();

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- opener and 8.5: a titration, the curve drawn as NaOH drips in ----------
  {
    const X = ST.titr, floor = -3.6, bx = X - 4.6;
    const B = graphBoard(root, { at: [X - 1, floor, 0], x: [0, 40], y: [0, 14], unit: [0.2, 0.5], grid: [5, 1], ticks: [10, 2] });
    // the stand
    const bg = asm('burette', root, { title: "La bureta", sub: `NaOH ${M.TITR.Cb.toFixed(3)} M, leído en mL` });
    part(bg, box(2.6, 0.12, 1.6, 0.03), { pal: 'paper', tone: 'lo', name: "Soporte", pos: [bx - 0.3, floor + 0.06, 0] });
    part(bg, cyl(0.06, 9.4, 16), { pal: 'dark', tone: 'lo', name: "Soporte", pos: [bx - 1.2, floor + 4.7, -0.3] });
    part(bg, box(1.25, 0.12, 0.14, 0.02), { pal: 'dark', tone: 'lo', name: "Pinza", pos: [bx - 0.6, 3.2, -0.15] });
    // the tube: 50 mL over 5 m of glass, 0 mL at the top
    const top = 4.6, perML = 0.1, zero = top - 0.3;
    const glass = shadeMat('base', { opacity: 0.22 }).clone(); glass.depthWrite = false;
    const tube = part(bg, cyl(0.17, top + 0.55, 32), { mat: glass, name: "Bureta", pos: [bx, (top - 0.55) / 2, 0] }); tube.userData.noEdge = true;
    const liq = part(bg, cyl(0.13, 1, 24), { pal: 'dark', tone: 'lo', name: "Disolución de NaOH", mat: shadeMat('dark', { opacity: 0.45 }) }); liq.userData.home = null;
    part(bg, box(0.5, 0.1, 0.1, 0.02), { pal: 'ink', tone: 'mid', name: "Llave de paso", pos: [bx, -0.62, 0.06] });
    part(bg, new THREE.ConeGeometry(0.1, 0.45, 20).rotateX(Math.PI), { pal: 'base', tone: 'lo', name: "Punta", pos: [bx, -0.95, 0] });
    const drop = part(bg, sphere(0.07), { pal: 'base', tone: 'mid', name: "Una gota" }); drop.userData.home = null;
    const gr = [];
    for (let v = 0; v <= 50; v++) { const y = zero - v * perML, w = v % 10 === 0 ? 0.2 : v % 5 === 0 ? 0.13 : 0.07; gr.push(bx - 0.17, y, 0.17, bx - 0.17 + w, y, 0.17); }
    lines(bg, gr, COLOR.axis);
    // the flask: an Erlenmeyer flask, its liquid turning pink (red here) with phenolphthalein past pH 8.2
    const fg = asm('flask', root, { title: "El matraz", sub: `${M.TITR.Va.toFixed(1)} mL de CH₃COOH ${M.TITR.Ca.toFixed(3)} M, con fenolftaleína` });
    const prof = [[0, 0], [1.15, 0], [1.18, 0.06], [0.34, 1.75], [0.34, 2.3], [0.4, 2.36]].map(([r, y]) => new THREE.Vector2(r, y));
    const fmat = shadeMat('base', { opacity: 0.2 }).clone(); fmat.side = THREE.DoubleSide; fmat.depthWrite = false;
    const flask = part(fg, new THREE.LatheGeometry(prof, 48), { mat: fmat, name: "Matraz", pos: [bx, floor + 0.12, 0] }); flask.userData.noEdge = true;
    const fl = []; for (let i = 0; i < 48; i++) { const a = i / 48 * TAU, b = (i + 1) / 48 * TAU; fl.push(bx + 1.18 * Math.cos(a), floor + 0.18, 1.18 * Math.sin(a), bx + 1.18 * Math.cos(b), floor + 0.18, 1.18 * Math.sin(b)); }
    fl.push(bx - 1.18, floor + 0.18, 0, bx - 0.34, floor + 1.87, 0, bx + 1.18, floor + 0.18, 0, bx + 0.34, floor + 1.87, 0, bx - 0.34, floor + 1.87, 0, bx - 0.34, floor + 2.42, 0, bx + 0.34, floor + 1.87, 0, bx + 0.34, floor + 2.42, 0);
    lines(fg, fl, COLOR.mid);
    const L1 = 0.9, slope = (1.15 - 0.34) / 1.69;                       // the liquid's height at the start, L1, rises with the volume
    const clear = shadeMat('dark', { opacity: 0.3 }), pink = shadeMat('red', { opacity: 0.42 });
    const lathe = h => new THREE.LatheGeometry([[0, 0], [1.1, 0], [1.13 - slope * (h - 0.06), h], [0, h]].map(([r, y]) => new THREE.Vector2(r, y)), 48);   // the liquid up to height h, its rim on the glass
    const fluid = part(fg, lathe(L1), { mat: clear, name: "La solución", pos: [bx, floor + 0.14, 0] });
    fluid.userData.noEdge = true; fluid.userData.home = null;
    // the curve, its half-equivalence and equivalence points
    const cg = asm('curve', root, { title: "La curva de valoración", sub: "pH frente al volumen de NaOH agregado" });
    const live = liveCurve(B, cg, { pal: 'red', r: 0.05, n: 200, name: "pH hasta ahora" });
    const tip = dot(cg, { pal: 'red', r: 0.11, name: "Ahora" });
    const hg = asm('halfeq', root, { title: "Punto de semiequivalencia", sub: `${M.VHALF.toFixed(2)} mL: [CH₃COOH] = [CH₃COO⁻], pH = pKa` });
    const hd = dot(hg, { pal: 'blue', r: 0.13, name: "Semiequivalencia" }); putAt(B, hd, M.VHALF, M.PH_HALF, 0.1);
    const hl = dashed(hg, B.P(M.VHALF, 0, 0.02), B.P(M.VHALF, M.PH_HALF, 0.02)), hl2 = dashed(hg, B.P(0, M.PH_HALF, 0.02), B.P(M.VHALF, M.PH_HALF, 0.02), COLOR.mid, 12);
    const eg = asm('equiv', root, { title: "Punto de equivalencia", sub: `${M.VEQ.toFixed(1)} mL: mol de OH⁻ añadidos = mol de ácido al inicio` });
    const ed = dot(eg, { pal: 'ink', r: 0.13, name: "Equivalencia" }); putAt(B, ed, M.VEQ, M.PH_EQ, 0.1);
    const el = dashed(eg, B.P(M.VEQ, 0, 0.02), B.P(M.VEQ, M.PH_EQ, 0.02));
    let V = 0;
    labels.push(...B.tickLabels({ xName: "<i>V</i><sub>NaOH</sub> (mL)", yName: 'pH' }),
      mark("semiequivalencia: pH = pK<sub>a</sub>", () => V >= M.VHALF ? B.P(M.VHALF + 1, M.PH_HALF - 0.9) : null),
      mark("punto de equivalencia", () => V >= M.VEQ ? B.P(M.VEQ + 4.6, M.PH_EQ - 0.6) : null),
      mark('NaOH', () => V3(bx + 0.3, top + 0.3, 0)),
      mark("CH<sub>3</sub>COOH", () => V3(bx + 1.0, floor + 2.4, 0)));
    ups.push(s => {
      V = M.titrV(s);
      const pH = M.titrPH(V), t = M.titrT(s);
      live.set(M.titrPH, 0, Math.max(V, 0.05)); putAt(B, tip, V, pH, 0.1);
      hd.visible = hl.visible = hl2.visible = V >= M.VHALF; ed.visible = el.visible = V >= M.VEQ;
      const yTop = zero - V * perML, yBot = -0.55;
      liq.position.set(bx, (yTop + yBot) / 2, 0); liq.scale.set(1, yTop - yBot, 1);
      const ph = (t * M.TITR.drops) % 1;
      drop.visible = V < M.TITR.Vmax && !s.reduced;
      const h = L1 * (0.75 + 0.5 * V / M.TITR.Vmax);
      if (h !== fluid.userData.h) { fluid.geometry.dispose(); fluid.geometry = lathe(h); fluid.userData.h = h; }
      const surf = floor + 0.14 + h;                                    // falls from the tip to the liquid's surface
      drop.position.set(bx, -1.2 - ph * ph * (-1.2 - surf), 0);
      fluid.material = pH > M.TITR.ind ? pink : clear;
    });
  }

  // ---------- 8.1 water hands itself a proton; the pH and pOH add to 14 ----------
  {
    const X = ST.water, cy = 1.5;
    const wg = asm('waters', root, { title: "Agua líquida", sub: "moléculas en movimiento, casi todas enteras" });
    const water = (parent, nm, s = 0.8) => {
      const g = new THREE.Group(); parent.add(g);
      atom(g, 'O', [0, 0, 0], { scale: s, name: nm });
      const h1 = [0.46, -0.36, 0], h2 = [-0.46, -0.36, 0];
      atom(g, 'H', h1, { scale: s, name: nm }); atom(g, 'H', h2, { scale: s, name: nm });
      bond(g, [0, 0, 0], h1, { r: 0.05, name: nm }); bond(g, [0, 0, 0], h2, { r: 0.05, name: nm });
      return g;
    };
    const bulk = [];
    for (const [i, x] of [-2.4, -1.2, 0, 1.2, 2.4].entries()) for (const [j, y] of [-0.9, 0.2, 1.3].entries()) {
      if (j === 1 && (i === 1 || i === 2 || i === 3)) continue;           // room for the pair in front
      const g = water(wg, "Agua"), home = V(X + x + (j % 2) * 0.3, cy + y, -0.9 + ((i + j) % 2) * 0.5);
      bulk.push({ g, home, j: wander(V(), V(0.18, 0.15, 0.18), 0.6), r: [rnd() * TAU, rnd() * TAU, 0.3 + rnd() * 0.5] });
    }
    const box3 = [], bx0 = X - 3.1, bx1 = X + 3.1, by0 = cy - 1.6, by1 = cy + 2.0, bz0 = -1.6, bz1 = 1.4;
    for (const [a, b] of [[[bx0, by0, bz0], [bx1, by0, bz0]], [[bx0, by1, bz0], [bx1, by1, bz0]], [[bx0, by0, bz1], [bx1, by0, bz1]], [[bx0, by1, bz1], [bx1, by1, bz1]],
      [[bx0, by0, bz0], [bx0, by1, bz0]], [[bx1, by0, bz0], [bx1, by1, bz0]], [[bx0, by0, bz1], [bx0, by1, bz1]], [[bx1, by0, bz1], [bx1, by1, bz1]],
      [[bx0, by0, bz0], [bx0, by0, bz1]], [[bx1, by0, bz0], [bx1, by0, bz1]], [[bx0, by1, bz0], [bx0, by1, bz1]], [[bx1, by1, bz0], [bx1, by1, bz1]]]) box3.push(...a, ...b);
    lines(wg, box3, COLOR.lo);
    // the pair: the left water gives one of its H's to the right one
    const pg = asm('pair', root, { title: "Autoionización", sub: "2H₂O ⇌ H₃O⁺ + OH⁻" });
    const A = new THREE.Group(), Bm = new THREE.Group(); pg.add(A, Bm);
    atom(A, 'O', [0, 0, 0], { scale: 0.85, name: "O (cede un H)" }); atom(A, 'H', [-0.4, -0.42, 0], { scale: 0.85, name: 'H' }); bond(A, [0, 0, 0], [-0.4, -0.42, 0], { r: 0.05, name: "O–H" });
    atom(Bm, 'O', [0, 0, 0], { scale: 0.85, name: "O (capta un H)" });
    for (const h of [[0.4, -0.3, 0.3], [0.4, -0.3, -0.3]]) { atom(Bm, 'H', h, { scale: 0.85, name: 'H' }); bond(Bm, [0, 0, 0], h, { r: 0.05, name: "O–H" }); }
    const Hm = atom(pg, 'H', [0, 0, 0], { scale: 0.95, pal: 'red', tone: 'hi', name: "El protón que se mueve" }); Hm.userData.home = null;
    const rA = rod(pg, { r: 0.05, pal: 'dark', name: "O–H" }), rB = rod(pg, { r: 0.05, pal: 'dark', name: "O–H" });
    const qA = cloud(pg, 0.5), dir = V();
    let ps = { ions: false, apart: 0 };
    // the pH scale: red for pH, blue for pOH, 0.5 m per unit
    const sg = asm('scale', root, { title: "pH + pOH = 14", sub: "a 25 °C, para cualquier disolución acuosa" });
    const sy = -1.3, s0 = X - 3.5, u = 0.5;
    const unit = new THREE.BoxGeometry(1, 1, 1);
    const red = part(sg, unit, { pal: 'red', tone: 'hi', name: "pH" }), blue = part(sg, unit, { pal: 'blue', tone: 'hi', name: "pOH" });
    red.userData.home = blue.userData.home = null;
    const tk = []; for (let k = 0; k <= 14; k++) tk.push(s0 + k * u, sy - 0.2, 0.2, s0 + k * u, sy - (k % 7 === 0 ? 0.42 : 0.3), 0.2);
    lines(sg, tk, COLOR.axis);
    let pH = 7;
    labels.push(...[0, 2, 4, 6, 7, 8, 10, 12, 14].map(k => ({ cls: 'tick', html: `${k}`, at: () => V3(s0 + k * u + 0.08, sy - 0.55, 0.2) })),
      mark('acidic', () => V3(s0 + 0.3, sy - 0.85, 0.2)), mark('neutral', () => V3(s0 + 7 * u - 0.35, sy - 0.85, 0.2)), mark('basic', () => V3(s0 + 13 * u - 0.1, sy - 0.85, 0.2)),
      { ...mark('', () => V3(s0 + pH * u / 2 - 0.35, sy + 0.45, 0.2)), text: () => `pH ${pH.toFixed(1)}` },
      { ...mark('', () => V3(s0 + (pH + 14) * u / 2 - 0.4, sy + 0.45, 0.2)), text: () => `pOH ${(14 - pH).toFixed(1)}` },
      mark("H<sub>3</sub>O<sup>+</sup>", () => ps.ions && ps.apart > 0.3 ? Bm.position.clone().add(T4.set(0.45, 0.55, 0)) : null),
      mark("OH<sup>−</sup>", () => ps.ions && ps.apart > 0.3 ? A.position.clone().add(T4.set(-0.75, 0.55, 0)) : null));
    ups.push(s => {
      const t = M.tm(s, 4);
      for (const b of bulk) { b.j(t, T1); b.g.position.copy(b.home).add(T1); b.g.rotation.set(b.r[0] + 0.4 * Math.sin(b.r[2] * t), b.r[1] + b.r[2] * t, 0); }
      ps = M.pairState(s);
      const sep = 0.72 + 0.95 * ps.apart, bob = 0.06 * Math.sin(1.3 * t);
      A.position.set(X - sep, cy + 0.2 + bob, 0.7); Bm.position.set(X + sep, cy + 0.2 - bob, 0.7);
      dir.subVectors(Bm.position, A.position).normalize();
      T2.copy(A.position).addScaledVector(dir, 0.55); T3.copy(Bm.position).addScaledVector(dir, -0.55);
      Hm.position.lerpVectors(T2, T3, ps.hop);
      rA.visible = ps.hop < 0.5; rB.visible = !rA.visible;
      if (rA.visible) setRod(rA, A.position, Hm.position); else setRod(rB, Bm.position, Hm.position);
      qA.show(A.position, ps.hop * 1.0);
      pH = M.scalePH(s);
      red.scale.set(pH * u, 0.3, 0.3); red.position.set(s0 + pH * u / 2, sy, 0);
      blue.scale.set((14 - pH) * u, 0.3, 0.3); blue.position.set(s0 + (pH + 14) * u / 2, sy, 0);
    });
  }

  // ---------- 8.2 and 8.3: 0.10 M HCl (all ions) beside 0.10 M acetic acid (almost all molecules) ----------
  {
    const X = ST.ion, fl = -1.8, R = 1.9, Hh = 3.8, n = M.ION.n;
    const S = { x: X - 2.6 }, W = { x: X + 2.6 };
    const sg = asm('strong', root, { title: "HCl 0.10 M, un ácido fuerte", sub: "todas las moléculas ionizadas: solo H₃O⁺ y Cl⁻" });
    const wg = asm('weak', root, { title: "CH₃COOH 0.10 M, un ácido débil", sub: `alrededor de ${M.WEAK_PCT.toFixed(1)}% ionizado en cada momento` });
    jar(sg, [S.x, fl, 0], R, Hh, "Frasco"); jar(wg, [W.x, fl, 0], R, Hh, "Frasco");
    const box = V(1.1, 1.2, 1.1);
    const sc = V(S.x, fl + 1.65, 0), wc = V(W.x, fl + 1.65, 0);
    const sO = balls(sg, n, 'red', 0.16, 'H₃O⁺', sc), sH = balls(sg, n * 3, 'paper', 0.1, 'H₃O⁺', sc), sCl = balls(sg, n, 'base', 0.2, 'Cl⁻', sc);
    const sPath = Array.from({ length: 2 * n }, () => wander(sc, box, 0.35)), sSpin = Array.from({ length: n }, () => [rnd() * TAU, 0.3 + rnd() * 0.6, rnd() * TAU]);
    const wA = balls(wg, n, 'dark', 0.2, 'CH₃COOH', wc), wH = balls(wg, n, 'paper', 0.11, 'H', wc);
    const wPath = Array.from({ length: n }, () => wander(wc, box, 0.35)), wDir = Array.from({ length: n }, () => spinner(0.6));
    // the H3O+ that forms when a molecule of the weak acid ionizes (one per event): O and its two other H's
    const ev = M.IONIZED.map(() => ({ O: atom(wg, 'O', [0, 0, 0], { scale: 0.5, name: "H₃O⁺" }), H: [0, 1].map(() => atom(wg, 'H', [0, 0, 0], { scale: 0.5, name: "H₃O⁺" })), q: cloud(wg, 0.34, 'CH₃COO⁻'), amt: 0, at: V(), atO: V() }));
    for (const e of ev) e.O.userData.home = e.H[0].userData.home = e.H[1].userData.home = null;
    labels.push(mark("HCl 0.10 M", () => V3(S.x - 1.0, fl + Hh + 0.45, 0), 'board'), mark("CH<sub>3</sub>COOH 0.10 M", () => V3(W.x - 1.45, fl + Hh + 0.45, 0), 'board'),
      mark(`pH ${M.STRONG_PH.toFixed(2)} · 40 de 40 ionizadas`, () => V3(S.x - 1.25, fl - 0.4, 0)),
      { ...mark('', () => V3(W.x - 1.3, fl - 0.4, 0)), text: () => `pH ${M.WEAK_PH.toFixed(2)} · ${ev.filter(e => e.amt > 0.5).length} de 40 ionizadas ahora` },
      ...ev.map(e => mark("CH<sub>3</sub>COO<sup>−</sup>", () => e.amt > 0.6 ? e.at.clone().add(T4.set(-0.2, 0.4, 0)) : null)),
      ...ev.map(e => mark("H<sub>3</sub>O<sup>+</sup>", () => e.amt > 0.6 ? e.atO.clone().add(T4.set(0.15, 0.4, 0)) : null)));
    ups.push(s => {
      const t = M.tm(s, M.ION.still);
      sO.begin(); sH.begin(); sCl.begin();
      for (let i = 0; i < n; i++) {
        sPath[i](t, T1); sO.put(T1);
        const [a, w, b] = sSpin[i]; EUL.set(0.5 * Math.sin(b + w * t), a + w * t, 0); QR.setFromEuler(EUL);
        for (const d of PYR) sH.put(T2.copy(d).applyQuaternion(QR).multiplyScalar(0.25).add(T1));
        sPath[n + i](t, T1); sCl.put(T1);
      }
      sO.end(); sH.end(); sCl.end();
      wA.begin(); wH.begin();
      ev.forEach((e, k) => { e.amt = M.ionAmt(s, k); });
      for (let i = 0; i < n; i++) {
        wPath[i](t, T1); wA.put(T1); wDir[i](t, T2);
        const k = M.IONIZED.indexOf(i), amt = k >= 0 ? ev[k].amt : 0;
        T3.copy(T1).addScaledVector(T2, 0.29 + 0.75 * amt); wH.put(T3);
        if (k >= 0) {
          const e = ev[k], show = amt > 0.02;
          e.at.copy(T1); e.atO.copy(T3).addScaledVector(T2, 0.2);
          e.O.visible = e.H[0].visible = e.H[1].visible = show;
          if (show) {
            e.O.position.copy(e.atO); e.O.scale.setScalar(amt);
            e.H.forEach((h, j) => { h.position.copy(e.atO).add(T4.copy(PYR[j + 1]).multiplyScalar(0.24)); h.scale.setScalar(amt); });
          }
          e.q.show(T1, amt);
        }
      }
      wA.end(); wH.end();
    });
  }

  // ---------- 8.4 a proton changes hands: CH3COOH + OH− → CH3COO− + H2O ----------
  {
    const X = ST.react, G = new THREE.Group(); G.position.set(X, 0.4, 0); root.add(G);
    const u = 0.62, P = (x, y, z = 0) => V(x * u, y * u, z * u);
    const ag = asm('acetic', G, { title: "Ácido acético → acetato", sub: "el ácido y luego su base conjugada" });
    const C1 = P(-1.25, 0), C2 = P(0.25, 0), O1 = P(0.95, 1.05), O2 = P(0.95, -1.12);
    atom(ag, 'C', C1.toArray(), { scale: 0.85, name: 'C' }); atom(ag, 'C', C2.toArray(), { scale: 0.85, name: 'C' });
    atom(ag, 'O', O1.toArray(), { scale: 0.85, name: 'O' }); atom(ag, 'O', O2.toArray(), { scale: 0.85, name: 'O' });
    bond(ag, C1, C2, { r: 0.06, name: "C–C" }); bond(ag, C2, O1, { order: 2, r: 0.05, name: "C=O" }); bond(ag, C2, O2, { r: 0.06, name: "C–O" });
    for (const h of [P(-1.6, 1.0), P(-1.65, -0.5, 0.87), P(-1.65, -0.5, -0.87)]) { atom(ag, 'H', h.toArray(), { scale: 0.85, name: 'H' }); bond(ag, C1, h, { r: 0.05, name: "C–H" }); }
    const hg = asm('hydroxide', G, { title: "Hidróxido → agua", sub: "la base y luego su ácido conjugado" });
    const O3 = atom(hg, 'O', [0, 0, 0], { scale: 0.85, name: 'O' }), Hb = atom(hg, 'H', [0, 0, 0], { scale: 0.85, name: 'H' });
    O3.userData.home = Hb.userData.home = null;
    const rb = rod(hg, { r: 0.05, pal: 'dark', name: "O–H" });
    const pg = asm('proton', G, { title: "El protón", sub: "H⁺: lo que mueve toda reacción ácido-base" });
    const Hp = atom(pg, 'H', [0, 0, 0], { scale: 1.0, tone: 'hi', name: "H⁺" }); Hp.userData.home = null;
    const r1 = rod(pg, { r: 0.05, pal: 'dark', name: "O–H" }), r2 = rod(pg, { r: 0.05, pal: 'dark', name: "O–H" });
    const q3 = cloud(hg, 0.5), q1 = cloud(ag, 0.5), q2 = cloud(ag, 0.5);
    const start = P(7.4, -0.2, 0.8), meet = P(3.55, -0.95), away = P(6.6, 1.6, 1.4), hOn = P(1.92, -1.0), hOff = P(2.58, -0.97), hb = P(0.62, 0.62, 0);
    let st = { hop: 0 };
    const w = o => G.localToWorld(o.position.clone());
    labels.push(mark("CH<sub>3</sub>COOH", () => st.hop < 0.5 ? w({ position: P(-1.9, 1.9) }) : null), mark("CH<sub>3</sub>COO<sup>−</sup>", () => st.hop >= 0.5 ? w({ position: P(-1.9, 1.9) }) : null),
      mark("OH<sup>−</sup>", () => st.hop < 0.5 ? w(O3).add(T4.set(0.1, 0.55, 0)) : null), mark("H<sub>2</sub>O", () => st.hop >= 0.5 ? w(O3).add(T4.set(0.1, 0.6, 0)) : null));
    ups.push(s => {
      st = M.reactState(s);
      G.rotation.y = -0.25 + 0.2 * Math.sin(TAU * M.tm(s, REACT_STILL) / 18);
      O3.position.lerpVectors(start, meet, st.come).lerp(away, st.go);
      Hb.position.copy(O3.position).add(hb); setRod(rb, O3.position, Hb.position);
      T1.copy(O3.position).sub(meet);                                    // the water carries the proton off with it
      Hp.position.lerpVectors(hOn, T2.copy(hOff).add(T1), st.hop);
      r1.visible = st.hop < 0.5; r2.visible = !r1.visible;
      if (r1.visible) setRod(r1, O2, Hp.position); else setRod(r2, O3.position, Hp.position);
      q3.show(O3.position, 1 - st.hop); q1.show(O1, 0.8 * st.hop); q2.show(O2, 0.8 * st.hop);
    });
  }

  // ---------- 8.6 three oxoacids lose their proton; the charge on the base spreads over more O ----------
  {
    const X = ST.struct;
    const base = { Cl: [0, 0, 0], O1: [-0.75, -0.42, 0], H: [-1.2, -0.06, 0] };
    const extra = { hocl: [], hclo2: [[0.66, -0.52, 0.24]], hclo3: [[0.55, -0.4, 0.55], [0.55, -0.4, -0.55]] };
    M.OXO.forEach((A, i) => {
      const G = new THREE.Group(); G.position.set(X - 3.6 + 3.6 * i, 0.5, 0); root.add(G);
      const g = asm(A.key, G, { title: A.name.replace(/<sub>(\d)<\/sub>/g, (_, d) => '₀₁₂₃₄'[d]), sub: A.Ka ? `Ka = ${sciU(A.Ka, 1)}` : "un ácido fuerte" });
      const Os = [base.O1, ...extra[A.key]];
      atom(g, "Cl", base.Cl, { scale: 0.8, name: "Cl" });
      for (const o of Os) { atom(g, 'O', o, { scale: 0.8, name: 'O' }); bond(g, base.Cl, o, { r: 0.06, name: "Cl–O" }); }
      const H = atom(g, 'H', base.H, { scale: 0.85, pal: 'red', tone: 'hi', name: "El H ácido" }); H.userData.home = null;
      const rOH = rod(g, { r: 0.05, pal: 'dark', name: "O–H" });
      const qs = Os.map(() => cloud(g, 0.5)), O1 = V(...base.O1), H0 = V(...base.H), out = H0.clone().sub(O1).normalize();
      labels.push(mark(A.name, () => G.localToWorld(T4.set(-0.6, 1.3, 0))),
        mark(A.Ka ? `<i>K</i><sub>a</sub> = ${sci(A.Ka)}` : 'strong', () => G.localToWorld(T4.set(-0.75, -1.45, 0))));
      ups.push(s => {
        const off = M.structOff(s);
        G.rotation.y = -0.35 + 0.35 * Math.sin(TAU * M.tm(s, M.STRUCT.still) / 16);
        H.position.copy(H0).addScaledVector(out, 1.1 * off);
        rOH.visible = off < 0.3; if (rOH.visible) setRod(rOH, O1, H.position);
        Os.forEach((o, k) => qs[k].show(T1.set(...o), off * Math.cbrt(1 / Os.length)));
      });
    });
  }

  // ---------- 8.7 the fractions of HA and A− against pH, and a tray of twenty molecules that follows them ----------
  {
    const X = ST.dist;
    const B = graphBoard(root, { at: [X - 4.6, -1.8, 0], x: [0, 10], y: [0, 1], unit: [0.6, 3.6], grid: [1, 0.25], ticks: [2, 0.5] });
    const fg = asm('fractions', root, { title: "Qué forma, a qué pH", sub: `fracciones de CH₃COOH y CH₃COO⁻; se cruzan en pKa = ${M.PKA.toFixed(2)}` });
    curve(B, fg, M.fracHA, 0, 10, { r: 0.04, name: "Fracción de CH₃COOH" });
    curve(B, fg, x => 1 - M.fracHA(x), 0, 10, { pal: 'blue', r: 0.04, name: "Fracción de CH₃COO⁻" });
    dashed(fg, B.P(M.PKA, 0, 0.02), B.P(M.PKA, 1, 0.02));
    const sw = rod(fg, { r: 0.025, pal: 'red', name: "El pH ahora" }), d1 = dot(fg, { r: 0.1, pal: 'red', name: "Fracción de HA" }), d2 = dot(fg, { r: 0.1, pal: 'red', name: "Fracción de A⁻" });
    const tg = asm('tray', root, { title: "Veinte moléculas", sub: "cuántas conservan su protón a este pH" });
    const t0 = V(X + 2.6, -1.4, 0);
    part(tg, box(2.9, 3.6, 0.06, 0.02), { pal: 'board', tone: 'faint', name: "Bandeja", pos: [t0.x + 0.9, t0.y + 1.45, -0.3] });
    const toks = Array.from({ length: M.DIST.n }, (_, k) => {
      const c = V(t0.x + (k % 4) * 0.6, t0.y + 2.9 - Math.floor(k / 4) * 0.72, 0);
      atom(tg, 'X', c.toArray(), { scale: 0.62, name: 'A' });
      const h = atom(tg, 'H', [0, 0, 0], { scale: 0.6, name: 'H' }); h.userData.home = null;
      return { c, h, d: V(0.6, 0.55, 0.3).normalize() };
    });
    let pH = 4;
    labels.push(...B.tickLabels({ xName: 'pH', yName: 'fraction' }), mark("pK<sub>a</sub>", () => B.P(M.PKA - 0.35, 1.08)),
      mark("CH<sub>3</sub>COOH", () => B.P(0.4, 0.88)), mark("CH<sub>3</sub>COO<sup>−</sup>", () => B.P(7.6, 0.88)),
      { ...mark('', () => V3(t0.x - 0.2, t0.y - 0.45, 0)), text: () => `${Math.round(M.DIST.n * M.fracHA(pH))} de ${M.DIST.n} protonadas` });
    ups.push(s => {
      pH = M.distPH(s);
      const f = M.fracHA(pH);
      setRod(sw, B.P(pH, 0, 0.05), B.P(pH, 1, 0.05)); putAt(B, d1, pH, f, 0.08); putAt(B, d2, pH, 1 - f, 0.08);
      toks.forEach((T, k) => {
        const a = M.clamp01(M.DIST.n * f - k);
        T.h.visible = a > 0.02; T.h.scale.setScalar(a);
        T.h.position.copy(T.c).addScaledVector(T.d, 0.2 + 0.5 * (1 - a));
      });
    });
  }

  // ---------- 8.8 a buffer takes in H3O+ and then OH−, and its pH barely moves ----------
  {
    const X = ST.buffer, jx = X - 1.4, fl = -1.8, R = 1.9;
    const bg = asm('buffer', root, { title: "El amortiguador", sub: "0.100 mol de CH₃COOH + 0.100 mol de CH₃COO⁻ en 1.00 L" });
    const top = jar(bg, [jx, fl, 0], R, 3.8, "Frasco");
    const box = V(1.35, 1.2, 1.25), c = V(jx, fl + 1.6, 0);
    const mols = Array.from({ length: M.BUF.HA + M.BUF.A }, (_, i) => {
      const a = atom(bg, 'X', [0, 0, 0], { scale: 0.62, name: i < M.BUF.A ? "CH₃COO⁻" : "CH₃COOH" }), h = atom(bg, 'H', [0, 0, 0], { scale: 0.6, name: 'H' });
      a.userData.home = h.userData.home = null;
      return { a, h, path: wander(c, box, 0.3), dir: spinner(0.5), q: i < M.BUF.A ? cloud(bg, 0.3, "Carga negativa") : null };
    });
    const ad = asm('added', root, { title: "Ácido fuerte y luego base fuerte", sub: "tres de H₃O⁺, luego tres de OH⁻, 0.010 mol cada uno" });
    const pip = shadeMat('base', { opacity: 0.25 }).clone(); pip.depthWrite = false;
    const pp = part(ad, cyl(0.12, 1.4, 20), { mat: pip, name: "Gotero", pos: [jx, fl + 4.6, 0] }); pp.userData.noEdge = true;
    part(ad, sphere(0.28), { pal: 'dark', tone: 'lo', name: "Foco", pos: [jx, fl + 5.45, 0] });
    const mk = (n, nm) => { const O = atom(ad, 'O', [0, 0, 0], { scale: 0.55, name: nm }), H = Array.from({ length: n }, () => atom(ad, 'H', [0, 0, 0], { scale: 0.55, name: nm })); O.userData.home = null; H.forEach(h => { h.userData.home = null; }); return { O, H }; };
    const inH = M.BUF.inH.map(() => mk(3, 'H₃O⁺')), inOH = M.BUF.inOH.map(() => mk(2, 'OH⁻'));
    const entry = V(jx, top + 0.3, 0), mouth = V(jx, fl + 3.85, 0);
    // the gauge: the buffer's pH beside the same additions to pure water
    const gg = asm('gauge', root, { title: "pH, amortiguador frente a agua", sub: "las mismas adiciones a 1.00 L de cada uno" });
    const gx = X + 2.2, gu = 0.3, unit = new THREE.BoxGeometry(1, 1, 1);
    const gb = part(gg, unit, { pal: 'red', tone: 'hi', name: "pH del amortiguador" }), gw = part(gg, unit, { pal: 'dark', tone: 'mid', name: "pH del agua" });
    gb.userData.home = gw.userData.home = null;
    const gt = []; for (let k = 0; k <= 14; k += 2) gt.push(gx - 0.45, fl + k * gu, 0, gx - 0.3, fl + k * gu, 0);
    gt.push(gx - 0.3, fl, 0, gx + 1.6, fl, 0); lines(gg, gt, COLOR.axis);
    let now = M.bufNow({ c: 0 });
    labels.push(...[0, 4, 8, 12].map(k => ({ cls: 'tick', html: `${k}`, at: () => V3(gx - 0.5, fl + k * gu, 0) })),
      mark('buffer', () => V3(gx - 0.05, fl - 0.3, 0)), mark('water', () => V3(gx + 0.85, fl - 0.3, 0)),
      { ...mark('', () => V3(gx + 0.05, fl + now.pH * gu + 0.3, 0)), text: () => now.pH.toFixed(2) },
      { ...mark('', () => V3(gx + 0.95, fl + now.water * gu + 0.3, 0)), text: () => now.water.toFixed(2) },
      { ...mark('', () => V3(jx - 1.3, fl - 0.4, 0)), text: () => `CH<sub>3</sub>COOH ${now.HA} · CH<sub>3</sub>COO<sup>−</sup> ${now.A}` });
    const P0 = [], TMP = V();
    ups.push(s => {
      const t = M.tm(s, M.BUF.still), tt = M.bufT(s);
      now = M.bufNow(s);
      for (let i = 0; i < mols.length; i++) { mols[i].path(t, T1); (P0[i] ??= V()).copy(T1); }
      // protonation of each molecule: the A− ones (0..9) carry no H unless an H3O+ gave them one
      const hState = mols.map((_, i) => ({ on: i >= M.BUF.A ? 1 : 0, from: null }));
      const ev = (list, objs, giving) => list.forEach((u, k) => {
        const o = objs[k], j = k, f = M.clamp01((tt - u) / M.BUF.fall), m = M.smooth((tt - u - M.BUF.fall) / M.BUF.meet);
        const hop = M.smooth((tt - u - M.BUF.fall - M.BUF.meet) / 0.3), fade = 1 - M.smooth((tt - u - M.BUF.fall - M.BUF.meet - 0.6) / 0.8);
        const live = tt > u && fade > 0.02;
        mols[j].dir(t, T2);
        TMP.copy(P0[j]).addScaledVector(T2, 0.62);                       // where it meets the molecule
        if (f < 1) T1.lerpVectors(mouth, entry, f * f); else T1.lerpVectors(entry, TMP, m);   // out of the dropper, into the water, to the molecule
        o.O.visible = live; o.O.position.copy(T1); o.O.scale.setScalar(fade);
        const nH = o.H.length;
        o.H.forEach((h, q) => {
          const keep = giving ? q < 2 || hop < 0.02 : q < 1 || hop > 0.98;
          h.visible = live && keep; h.position.copy(T1).add(T3.copy(PYR[q % 3]).multiplyScalar(0.22)); h.scale.setScalar(fade);
        });
        if (nH && tt > u) {
          if (giving) hState[j] = tt > u + M.BUF.fall + M.BUF.meet ? { on: 1, from: hop < 1 ? T1.clone().add(T3.copy(PYR[2]).multiplyScalar(0.22)) : null, hop } : hState[j];
          else if (tt > u + M.BUF.fall + M.BUF.meet) hState[j] = hop < 0.98 ? { on: 1, to: T1.clone().add(T3.copy(PYR[1]).multiplyScalar(0.22)), hop } : { on: 0 };
        }
      });
      ev(M.BUF.inH, inH, true);
      ev(M.BUF.inOH, inOH, false);
      mols.forEach((m, i) => {
        m.a.position.copy(P0[i]); m.dir(t, T2);
        const st = hState[i], site = T3.copy(P0[i]).addScaledVector(T2, 0.27);
        m.h.visible = !!st.on;
        if (st.from) m.h.position.lerpVectors(st.from, site, st.hop);
        else if (st.to) m.h.position.lerpVectors(site, st.to, st.hop);
        else m.h.position.copy(site);
        if (m.q) m.q.show(P0[i], st.on ? 0 : 1);
      });
      gb.scale.set(0.5, now.pH * gu, 0.3); gb.position.set(gx + 0.25, fl + now.pH * gu / 2, 0);
      gw.scale.set(0.5, now.water * gu, 0.3); gw.position.set(gx + 1.05, fl + now.water * gu / 2, 0);
    });
  }

  // ---------- 8.9 pH = pKa + log([A−]/[HA]): a line of slope 1, and the two concentrations ----------
  {
    const X = ST.hh;
    const B = graphBoard(root, { at: [X - 0.6, -4.2, 0], x: [-1.5, 1.5], y: [2.5, 7], unit: [1.5, 0.9], grid: [0.5, 0.5], ticks: [1, 1] });
    const lg = asm('line', root, { title: "Henderson–Hasselbalch", sub: `pH = ${M.PKA.toFixed(2)} + log([A⁻]/[HA])` });
    curve(B, lg, x => M.PKA + x, -1.5, 1.5, { r: 0.04, name: "pH" });
    const d = dot(lg, { pal: 'red', r: 0.12, name: "Este amortiguador" }), gx = rod(lg, { r: 0.015, pal: 'dark', name: "Guía" }), gy = rod(lg, { r: 0.015, pal: 'dark', name: "Guía" });
    dashed(lg, B.P(0, 2.5, 0.02), B.P(0, M.PKA, 0.02)); dashed(lg, B.P(-1.5, M.PKA, 0.02), B.P(0, M.PKA, 0.02), COLOR.mid, 10);
    lines(lg, [...B.P(-1.5, 2.5, 0.01).toArray(), ...B.P(1.5, 2.5, 0.01).toArray()], COLOR.axis);
    const cg = asm('bars', root, { title: "Los dos componentes", sub: `[HA] + [A⁻] = ${M.HH.total.toFixed(2)} M` });
    const bx = X - 5.4, by = -1.8, hmax = 3.4, unit = new THREE.BoxGeometry(1, 1, 1);
    const bHA = part(cg, unit, { pal: 'dark', tone: 'mid', name: "[HA]" }), bA = part(cg, unit, { pal: 'blue', tone: 'hi', name: "[A⁻]" });
    bHA.userData.home = bA.userData.home = null;
    lines(cg, [bx - 0.5, by, 0, bx + 1.7, by, 0], COLOR.axis);
    let L = 0;
    const cA = () => M.HH.total * 10 ** L / (1 + 10 ** L), cHA = () => M.HH.total - cA();
    labels.push(...B.tickLabels({ xName: 'log([A<sup>−</sup>]/[HA])', yName: 'pH' }).filter(l => l.cls !== 'tick' || l.html !== '0'),
      mark("pK<sub>a</sub>", () => B.P(-1.45, M.PKA + 0.25)),
      mark('[HA]', () => V3(bx - 0.25, by - 0.3, 0)), mark("[A<sup>−</sup>]", () => V3(bx + 0.75, by - 0.3, 0)),
      { ...mark('', () => V3(bx - 0.3, by + cHA() / M.HH.total * hmax + 0.3, 0)), text: () => cHA().toFixed(3) },
      { ...mark('', () => V3(bx + 0.7, by + cA() / M.HH.total * hmax + 0.3, 0)), text: () => cA().toFixed(3) });
    ups.push(s => {
      L = M.hhLog(s);
      const y = M.PKA + L;
      putAt(B, d, L, y, 0.1); setRod(gx, B.P(L, 2.5, 0.04), B.P(L, y, 0.04)); setRod(gy, B.P(-1.5, y, 0.04), B.P(L, y, 0.04));
      const hH = cHA() / M.HH.total * hmax, hA = cA() / M.HH.total * hmax;
      bHA.scale.set(0.6, hH, 0.4); bHA.position.set(bx, by + hH / 2, 0); bA.scale.set(0.6, hA, 0.4); bA.position.set(bx + 1, by + hA / 2, 0);
    });
  }

  // ---------- 8.10 buffer capacity: HCl into a dilute and a concentrated buffer at the same pH ----------
  {
    const X = ST.cap;
    const B = graphBoard(root, { at: [X - 3.4, -2.4, 0], x: [0, 0.6], y: [0, 6], unit: [10, 0.75], grid: [0.05, 0.5], ticks: [0.1, 1] });
    const dg = asm('dilute', root, { title: `Amortiguador ${M.CAP.lo.toFixed(3)} M`, sub: "cada pareja 0.050 M: se agota el A⁻ con 0.050 mol de HCl por litro" });
    const cg = asm('conc', root, { title: `Amortiguador ${M.CAP.hi.toFixed(2)} M`, sub: "cada pareja 0.50 M: diez veces la capacidad" });
    curve(B, dg, x => M.capPH(M.CAP.lo, x), 0, 0.6, { pal: 'dark', tone: 'lo', r: 0.014, name: "Hasta el final" });
    curve(B, cg, x => M.capPH(M.CAP.hi, x), 0, 0.6, { pal: 'dark', tone: 'lo', r: 0.014, name: "Hasta el final" });
    const ld = liveCurve(B, dg, { pal: 'red', r: 0.045, n: 160, name: "amortiguador 0.050 M" }), lc = liveCurve(B, cg, { pal: 'blue', r: 0.045, n: 160, name: "amortiguador 0.50 M" });
    const dd = dot(dg, { pal: 'red', r: 0.11, name: "Ahora" }), dc = dot(cg, { pal: 'blue', r: 0.11, name: "Ahora" });
    const rg = asm('reserve', root, { title: "A⁻ que queda para captar ácido", sub: "mol por litro; cuando se acaba, el pH cae rápido" });
    const rx = X + 3.6, ry = -2.4, rs = 6, unit = new THREE.BoxGeometry(1, 1, 1);
    const rd = part(rg, unit, { pal: 'red', tone: 'hi', name: "A⁻ restante, amortiguador 0.050 M" }), rc = part(rg, unit, { pal: 'blue', tone: 'hi', name: "A⁻ restante, amortiguador 0.50 M" });
    rd.userData.home = rc.userData.home = null;
    lines(rg, [rx - 0.5, ry, 0, rx + 1.5, ry, 0], COLOR.axis);
    let x = 0;
    labels.push(...B.tickLabels({ xName: "HCl agregado (mol/L)", yName: 'pH' }),
      mark("0.050 M", () => B.P(0.13, 2.4)), mark("0.50 M", () => B.P(0.36, 4.35)),
      mark("A<sup>−</sup> restante", () => V3(rx - 0.2, ry + 3.6, 0), 'board'),
      { ...mark('', () => V3(rx - 0.35, ry - 0.3, 0)), text: () => Math.max(M.CAP.lo - x, 0).toFixed(3) },
      { ...mark('', () => V3(rx + 0.65, ry - 0.3, 0)), text: () => Math.max(M.CAP.hi - x, 0).toFixed(2) });
    ups.push(s => {
      x = M.capX(s);
      const xe = Math.max(x, 0.002);
      ld.set(v => M.capPH(M.CAP.lo, v), 0, xe); lc.set(v => M.capPH(M.CAP.hi, v), 0, xe);
      putAt(B, dd, x, M.capPH(M.CAP.lo, x), 0.1); putAt(B, dc, x, M.capPH(M.CAP.hi, x), 0.1);
      const hd = Math.max(M.CAP.lo - x, 0) * rs, hc = Math.max(M.CAP.hi - x, 0) * rs;
      rd.visible = hd > 0.005; rd.scale.set(0.6, Math.max(hd, 0.001), 0.4); rd.position.set(rx, ry + hd / 2, 0);
      rc.visible = hc > 0.005; rc.scale.set(0.6, Math.max(hc, 0.001), 0.4); rc.position.set(rx + 1, ry + hc / 2, 0);
    });
  }

  // ---------- 8.11 CaF2 in neutral water and in acid: H3O+ takes the F− away, and the crystal dissolves ----------
  {
    const X = ST.sol, fl = -1.8, R = 1.9;
    const sites = [];
    for (let k = 0; k < 2; k++) for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) sites.push({ p: V((i - 1.5) * 0.44, 0.3 + k * 0.42, (j - 1) * 0.44), el: (i + j + k) % 3 === 0 ? 'Ca' : 'F', top: k === 1 });
    const build = (x, key, title, sub) => {
      const g = asm(key, root, { title, sub });
      const top = jar(g, [x, fl, 0], R, 3.8, "Frasco");
      const ions = sites.map(S => { const m = atom(g, S.el, [0, 0, 0], { scale: S.el === 'Ca' ? 0.38 : 0.55, name: S.el === 'Ca' ? "Ca²⁺" : "F⁻" }); m.userData.home = null; return { ...S, m, home: S.p.clone().add(V(x, fl, 0)) }; });
      return { g, ions, top };
    };
    const N = build(X - 2.6, 'neutral', "CaF₂ en agua neutra", "unos pocos iones salen y regresan: se disuelve poco");
    const A = build(X + 2.6, 'acid', "CaF₂ en ácido", "el H₃O⁺ convierte el F⁻ en HF, así que se disuelve más CaF₂");
    const box = V(1.05, 0.75, 1.0);
    const cN = V(X - 2.6, fl + 2.2, 0), cA = V(X + 2.6, fl + 2.2, 0);
    // neutral: one F− at a time slips out and back
    const nF = N.ions.filter(o => o.top && o.el === 'F').slice(0, 2), nPath = nF.map(() => wander(cN, box, 0.3));
    // acid: the top layer leaves in turn; each F− meets an H3O+ and leaves as HF
    const leave = A.ions.filter(o => o.top).map((o, m) => ({ ...o, t0: M.SOL.leave0 + m * M.SOL.every, path: wander(cA, box, 0.3) }));
    const Fs = leave.filter(o => o.el === 'F');
    const hyd = Fs.map(() => { const O = atom(A.g, 'O', [0, 0, 0], { scale: 0.5, name: "H₃O⁺" }), H = [0, 1, 2].map(() => atom(A.g, 'H', [0, 0, 0], { scale: 0.5, name: "H₃O⁺" })); O.userData.home = null; H.forEach(h => { h.userData.home = null; }); return { O, H, path: wander(cA, box, 0.3), spin: spinner(0.5) }; });
    labels.push(mark("pH 7", () => V3(X - 3.0, fl + 4.25, 0), 'board'), mark("pH 2", () => V3(X + 2.2, fl + 4.25, 0), 'board'),
      mark("CaF<sub>2</sub>(s)", () => V3(X - 3.2, fl - 0.35, 0)), mark("CaF<sub>2</sub>(s)", () => V3(X + 2.0, fl - 0.35, 0)));
    ups.push(s => {
      const t = M.tm(s, M.SOL.still), tt = M.solT(s);
      for (const o of N.ions) o.m.position.copy(o.home);
      nF.forEach((o, k) => { const ph = ((tt + k * 8) % 16) / 16, a = M.smooth((ph - 0.1) / 0.15) * (1 - M.smooth((ph - 0.55) / 0.15)); nPath[k](t, T1); o.m.position.lerpVectors(o.home, T1, a); });
      for (const o of A.ions) o.m.position.copy(o.home);
      leave.forEach(o => { const a = M.smooth((tt - o.t0) / 1.2); if (a > 0) { o.path(t, T1); o.m.position.lerpVectors(o.home, T1, a); } });
      Fs.forEach((o, k) => {
        const h = hyd[k], u = tt - o.t0 - 1.2, come = M.smooth(u / 1.0), hop = M.smooth((u - 1.0) / 0.3), fade = 1 - M.smooth((u - 1.5) / 0.8);
        h.path(t, T1); o.path(t, T2); h.spin(t, T3);
        T4.copy(o.m.position).addScaledVector(T3, 0.62);
        h.O.position.lerpVectors(T1, T4, come); h.O.scale.setScalar(fade); h.O.visible = fade > 0.02;
        h.H.forEach((m, q) => {
          if (q === 2) { m.visible = true; m.scale.setScalar(1); m.position.lerpVectors(T2.copy(h.O.position).add(T1.copy(PYR[2]).multiplyScalar(0.22)), T1.copy(o.m.position).addScaledVector(T3, 0.27), hop); return; }
          m.visible = fade > 0.02; m.scale.setScalar(fade); m.position.copy(h.O.position).add(T1.copy(PYR[q]).multiplyScalar(0.22));
        });
      });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
const V3 = (x, y, z) => V(x, y, z);
const REACT_STILL = M.REACT.still;
