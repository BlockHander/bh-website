// The figure: one scene per page, spread along +x. Color code: blue is the fluid itself (water, oil, its
// particles and its velocity); red is the thing the page is about (the shear that won't stop, the dye line, the
// apparent viscosity, the capillary column, the boiling point); ink is solids, plates and forces.
//   shear      a solid block and a fluid layer under the same shear stress
//   density    one liter each of six fluids               couette   oil sheared between two plates
//   temp       μ/μ(20 °C) against temperature (graph)    rheo      τ against du/dy, four kinds of fluid (graph)
//   bulk       the same push on water and on air          capillary water climbing glass tubes, mercury sinking
//   vapor      water's vapor pressure against temperature (graph)
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod } from '../kit.js';
import { part, box, cyl, lines, setArrow, shadeMat } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { water, tank, force, small, tip, dots, tube, column, dash, ground, V } from '../fluid.js';
import * as M from './model.js';

export const SPOT = { shear: 0, density: 12, couette: 24, temp: 38, rheo: 52, bulk: 66, capillary: 78, vapor: 92 };
const fmt = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const ends = u => M.smooth(0, 0.04, u) * (1 - M.smooth(0.96, 1, u));
// a graph board centered at world (cx, cy)
function board(root, { c, x, y, unit, grid, ticks = grid, names = {} }) {
  const [ux, uy] = unit, at = [c[0] - (x[0] + x[1]) / 2 * ux, c[1] - (y[0] + y[1]) / 2 * uy, 0];
  const S = graphBoard(root, { at, x, y, unit: [ux, uy], grid, ticks });
  return Object.assign(S, { labels: S.tickLabels(names) });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  ground(root, -3, 72, 1.5);

  // ---------- opener: a solid and a fluid under the same shear ----------
  {
    const X = SPOT.shear, H = M.SHEAR.h, W = 0.9;
    part(root, box(4.2, 0.05, 0.9, 0.01), { tone: 'mid', pal: 'dark', pos: [X, -0.025, 0], name: "Placa inferior fija" });
    const gs = asm('solid', root, { title: "Un sólido", sub: "se deforma hasta un ángulo y luego lo mantiene" });
    const blockGeo = box(W, H, 0.6, 0.01).translate(0, H / 2, 0);
    const block = part(gs, blockGeo, { tone: 'hi', pal: 'base', name: "Bloque sólido (una gelatina blanda)" }); block.userData.home = null;
    block.matrixAutoUpdate = false;
    const topS = part(gs, box(W + 0.2, 0.04, 0.7, 0.01), { tone: 'hi', pal: 'ink', name: "Placa superior" }); topS.userData.home = null;
    const FS = force(gs, 'ink', "Fuerza aplicada F"), xS = X - 1.1;
    const gf = asm('fluid', root, { title: "Un fluido", sub: "sigue deformándose mientras actúe el esfuerzo cortante" });
    const L = 1.7, xF = X + 1.05;
    water(gf, L, H, 0.6, [xF, H / 2, 0]);
    const topF = part(gf, box(L + 0.6, 0.04, 0.7, 0.01), { tone: 'hi', pal: 'ink', name: "Placa superior" }); topF.userData.home = null;
    const tab = part(gf, box(0.06, 0.07, 0.72, 0.01), { tone: 'hi', pal: 'red', name: "Marca en la placa" }); tab.userData.home = null;
    const FF = force(gf, 'ink', "Fuerza aplicada F");
    const dye = dots(gf, 24, 'red', 0.022, "Línea de colorante"), x0 = xF - 0.5;
    mark('solid', () => V(xS, H + 0.5, 0)); mark('fluid', () => V(xF, H + 0.5, 0));
    let th = 0, d = 0;
    mark('', () => V(xS + 0.75, H / 2, 0.35), 'vec', () => `θ = ${fmt(th * 180 / Math.PI, 1)}°`);
    mark('', () => V(xF + 0.95, H / 2, 0.35), "vec red", () => `θ = ${fmt(Math.atan(d / H) * 180 / Math.PI, 0)}°`);
    const shearM = new THREE.Matrix4();
    updates.push(s => {
      const u = M.phase('shear', s), on = M.smooth(0.04, 0.12, u) * (1 - M.smooth(0.86, 0.94, u));
      th = M.solidAngle() * on; const k = Math.tan(th);
      shearM.makeShear(0, 0, k, 0, 0, 0).setPosition(xS, 0, 0); block.matrix.copy(shearM); block.matrixWorldNeedsUpdate = true;
      topS.position.set(xS + k * H, H + 0.02, 0);
      const t = M.shearTime(u); d = M.SHEAR.U * t;
      topF.position.set(xF + d, H + 0.02, 0); tab.position.set(x0 + d, H + 0.045, 0);
      tab.visible = u < 0.95;
      setArrow(FS, V(xS + k * H - 0.85, H + 0.02, 0), V(0.5 * on, 0, 0));
      setArrow(FF, V(xF + d - L / 2 - 0.65, H + 0.02, 0), V(0.5 * (u < 0.86 ? on : 0), 0, 0));
      dye.begin(); if (u > 0.02 && u < 0.95) for (let i = 0; i < 24; i++) { const y = H * (i + 0.5) / 24; dye.put(x0 + d * y / H, y, 0.31); } dye.end();
    });
  }

  // ---------- 1.1 one liter each of six fluids ----------
  {
    const X = SPOT.density, S = 0.1, gap = 0.26;
    part(root, box(1.75, 0.02, 0.36, 0.005), { tone: 'lo', pal: 'board', pos: [X, 0.01, 0], name: "Mesa" });
    const g = asm('cubes', root, { title: "Un litro de cada uno", sub: "el mismo volumen, masas muy distintas" });
    g.userData.focus = () => ({ target: [X, 0.1, 0], radius: 0.8 });
    const look = { air: null, gasoline: shadeMat('paper', { opacity: 0.5 }), oil: shadeMat('base'), water: shadeMat('blue', { opacity: 0.45 }), glycerin: shadeMat('paper', { opacity: 0.7 }), mercury: shadeMat('dark') };
    const xs = M.FLUIDS.map((_, i) => X + (i - 2.5) * gap);
    M.FLUIDS.forEach((fl, i) => {
      const x = xs[i], y = 0.02 + S / 2;
      if (look[fl.key]) part(g, box(S, S, S, 0.006), { tone: 'hi', name: fl.name, mat: look[fl.key], pos: [x, y, 0], ex: [0, 0.05, 0] });
      else lines(g, new THREE.EdgesGeometry(new THREE.BoxGeometry(S, S, S)).translate(x, y, 0).attributes.position.array, COLOR.lo);
      mark(fl.name, () => V(x, 0.2, 0));
      mark(fl.mass < 0.01 ? `${fmt(fl.mass * 1000, 1)} g` : `${fmt(fl.mass, 3)} kg`, () => V(x, -0.05, 0.16), 'tick');
    });
    const ptr = part(g, new THREE.ConeGeometry(0.03, 0.07, 20), { tone: 'hi', pal: 'red', name: "Puntero" }); ptr.rotation.x = Math.PI; ptr.userData.home = null;
    let k = 0;
    mark('', () => V(xs[k], 0.36, 0), "vec red", () => { const fl = M.FLUIDS[k]; return `γ = ${fl.gamma < 100 ? fmt(fl.gamma, 1) : Math.round(fl.gamma)} N/m³ · SG ${fl.SG < 0.01 ? fmt(fl.SG, 4) : fmt(fl.SG, 2)}`; });
    updates.push(s => { const u = M.phase('density', s); k = Math.min(5, Math.floor(u * 6)); ptr.position.set(xs[k], 0.27, 0); });
  }

  // ---------- 1.2 Couette flow: oil between a fixed plate and a moving one ----------
  {
    const X = SPOT.couette, H = 0.8, L = 2.6, ky = H / M.COUETTE.h;   // the 4 mm gap drawn 0.8 m tall
    const gp = asm('plates', root, { title: "Las dos placas", sub: "la de arriba se jala a U, la de abajo se sujeta" });
    part(gp, box(L + 0.4, 0.06, 0.8, 0.01), { tone: 'hi', pal: 'dark', pos: [X, -0.03, 0], name: "Placa fija", ex: [0, -0.3, 0] });
    const top = part(gp, box(L + 0.4, 0.06, 0.8, 0.01), { tone: 'hi', pal: 'paper', pos: [X, H + 0.03, 0], name: "Placa móvil", ex: [0, 0.3, 0] });
    const F = force(gp, 'ink', "Jalón F"), tauTop = [], tauBot = [];
    for (let i = 0; i < 5; i++) { tauTop.push(small(gp, 'red', "Esfuerzo cortante τ", 1.4)); tauBot.push(small(gp, 'red', "Esfuerzo cortante τ", 1.4)); }
    mark("<i>F</i>", () => V(X + L / 2 + 0.85, H + 0.2, 0), 'vec');
    mark("<i>U</i>", () => V(X + L / 2 + 0.1, H + 0.35, 0), "vec blue");
    const Uarr = force(gp, 'blue', "Rapidez de la placa U", 0.8);
    const g = asm('profile', root, { title: "El aceite entre ellas", sub: "su rapidez crece en línea recta desde cero hasta U" });
    water(g, L, H, 0.6, [X, H / 2, 0], { opacity: 0.16 });
    const vel = Array.from({ length: 6 }, () => force(g, 'blue', "Velocidad u(y)", 0.7));
    const pts = dots(g, 140, 'blue', 0.016), dye = dots(g, 20, 'red', 0.024, "Línea de colorante");
    const ticks = []; for (let i = 0; i < 9; i++) ticks.push(part(gp, box(0.02, 0.008, 0.6, 0.002), { tone: 'mid', pal: 'ink', name: "Placa móvil" }));
    ticks.forEach(t => t.userData.home = null);
    mark("<i>u</i>(<i>y</i>) = <i>Uy</i>/<i>h</i>", () => V(X - L / 2 - 0.55, H * 0.55, 0), "vec blue");
    mark("<i>h</i> = 4 mm", () => V(X - L / 2 - 0.45, H * 0.15, 0), 'tick');
    const SC = 0.42;   // world m per m/s, for the velocity arrows
    updates.push(s => {
      const u = M.phase('couette', s), t = u * M.RUN.couette, drift = 0.18 * t;   // the figure's plate drifts 0.18 m/s
      setArrow(F, V(X + L / 2 + 0.25, H + 0.03, 0), V(0.5, 0, 0)); setArrow(Uarr, V(X + L / 2 - 0.4, H + 0.2, 0), V(M.COUETTE.U * SC * 0.35, 0, 0));
      ticks.forEach((m, i) => { const x = ((i * L / 9 + drift) % L + L) % L; m.position.set(X - L / 2 + x, H + 0.064, 0); });
      vel.forEach((a, i) => { const y = H * i / 5; setArrow(a, V(X - L / 2 + 0.2, y, 0.3), V(M.couetteU(y / ky) * SC, 0, 0)); });
      tauTop.forEach((a, i) => setArrow(a, V(X - 0.8 + 0.4 * i, H + 0.065, 0.2), V(-0.22, 0, 0)));
      tauBot.forEach((a, i) => setArrow(a, V(X - 0.8 + 0.4 * i, -0.065, 0.2), V(0.22, 0, 0)));
      pts.begin(); for (let i = 0; i < 7; i++) for (let j = 0; j < 20; j++) { const y = H * (i + 0.5) / 7, x = ((j * L / 20 + drift * y / H) % L + L) % L; pts.put(X - L / 2 + x, y, -0.15); } pts.end();
      const dt = M.smooth(0.05, 0.9, u) * 1.4;
      dye.begin(); if (u > 0.03 && u < 0.95) for (let i = 0; i < 20; i++) { const y = H * (i + 0.5) / 20; dye.put(X - 0.3 + dt * y / H, y, 0.3); } dye.end();
    });
  }

  // ---------- 1.3 viscosity against temperature ----------
  {
    const S = board(root, { c: [SPOT.temp, 1.7], x: [0, 100], y: [0, 2], unit: [0.055, 1.5], grid: [10, 0.25], ticks: [20, 0.5], names: { xName: "T (°C)", yName: "μ / μ(20 °C)" } });
    labels.push(...S.labels);
    const gw = asm('muW', root, { title: "Agua", sub: "un líquido: más delgado al calentarse" }), ga = asm('muA', root, { title: "Aire", sub: "un gas: más espeso al calentarse" });
    const w20 = M.muWater(20), a20 = M.muAir(20);
    curve(S, gw, T => M.muWater(T) / w20, 0, 100, { pal: 'blue', name: "Agua" });
    curve(S, ga, T => M.muAir(T) / a20, 0, 100, { pal: 'red', name: "Aire" });
    const dw = dot(gw, { pal: 'blue', r: 0.08, name: "Agua" }), da = dot(ga, { pal: 'red', r: 0.08, name: "Aire" });
    mark('water', () => S.P(8, M.muWater(8) / w20 + 0.15), "vec blue"); mark('air', () => S.P(88, M.muAir(88) / a20 + 0.15), "vec red");
    updates.push(s => { const T = M.tempAt(M.phase('temp', s)); putAt(S, dw, T, M.muWater(T) / w20); putAt(S, da, T, M.muAir(T) / a20); });
  }

  // ---------- 1.4 Newtonian and non-Newtonian ----------
  {
    const S = board(root, { c: [SPOT.rheo, 1.7], x: [0, 10], y: [0, 12], unit: [0.5, 0.26], grid: [1, 1], ticks: [2, 2], names: { xName: "du/dy (1/s)", yName: "τ (Pa)" } });
    labels.push(...S.labels);
    const gn = asm('newton', root, { title: "Newtoniano", sub: "τ = μ du/dy: una viscosidad a cualquier tasa" });
    curve(S, gn, M.tauNewton, 0, 10, { pal: 'ink', name: "Newtoniano (agua, aceite, aire)" });
    const go = asm('nonnewton', root, { title: "No newtoniano", sub: "la viscosidad depende de qué tan rápido se cizalla" });
    curve(S, go, M.tauThin, 0, 10, { pal: 'blue', name: "Adelgazante por cizalla (pintura, cátsup)" });
    curve(S, go, M.tauThick, 0, 10, { pal: 'dark', name: "Espesante por cizalla (maicena en agua)" });
    curve(S, go, M.tauBingham, 0, 10, { pal: 'ink', tone: 'mid', name: "Plástico de Bingham (pasta de dientes)" });
    const ds = [[gn, M.tauNewton, 'ink'], [go, M.tauThin, 'blue'], [go, M.tauThick, 'dark'], [go, M.tauBingham, 'ink']].map(([g, fn, pal]) => [dot(g, { pal, r: 0.07, name: "A esta tasa" }), fn]);
    const app = rod(go, { r: 0.018, pal: 'red', name: "Viscosidad aparente τ/(du/dy)" });
    mark("Newtoniano", () => S.P(9.2, 10.4), 'tick'); mark('shear-thinning', () => S.P(8.6, 7.3), "vec blue");
    mark('shear-thickening', () => S.P(6.4, 11.4), 'tick'); mark("Plástico de Bingham", () => S.P(1.6, 6.4), 'tick');
    updates.push(s => { const r = Math.max(M.rateAt(M.phase('rheo', s)), 0.02); for (const [d, fn] of ds) putAt(S, d, r, Math.min(fn(r), 12)); setRod(app, S.P(0, 0, 0.05), S.P(r, M.tauThin(r), 0.05)); });
  }

  // ---------- 1.5 compressibility ----------
  {
    const X = SPOT.bulk, R = 0.2, L = M.BULK.L, xs = [X - 0.7, X + 0.7];
    const gw = asm('wcol', root, { title: "Agua", sub: "E_v = 2.2 GPa: casi no cede" }), ga = asm('acol', root, { title: "Aire", sub: "comprimido a la mitad con el doble de presión" });
    for (const x of xs) { tube(root, x, 0, L + 0.25, R); part(root, cyl(R + 0.02, 0.03, 40), { tone: 'mid', pal: 'paper', pos: [x, -0.015, 0], name: "Base" }); }
    const wc = column(gw, xs[0], R - 0.004), pw = part(gw, cyl(R - 0.004, 0.06, 40), { tone: 'hi', pal: 'ink', name: "Émbolo" }), pa = part(ga, cyl(R - 0.004, 0.06, 40), { tone: 'hi', pal: 'ink', name: "Émbolo" });
    pw.userData.home = pa.userData.home = null;
    const Fw = force(gw, 'ink', "Empuje Δp·A"), Fa = force(ga, 'ink', "Empuje Δp·A");
    const air = dots(ga, 90, 'dark', 0.014, "Moléculas de aire"), rnd = Array.from({ length: 90 }, (_, i) => [((i * 37) % 90) / 90, Math.sin(i * 12.9898) * 0.5 + 0.5, Math.cos(i * 78.233) * 0.5 + 0.5]);
    let push = 0;
    mark('water', () => V(xs[0], L + 0.75, 0)); mark('air', () => V(xs[1], L + 0.75, 0));
    mark('', () => V(xs[0] + 0.75, L * 0.55, 0), 'vec', () => `Δ<i>V</i>/<i>V</i> = −${fmt(M.waterStrain(push) * 1e6, 0)} × 10<sup>−6</sup>`);
    mark('', () => V(xs[1] + 0.6, L * 0.55, 0), "vec red", () => `<i>V</i>/<i>V</i><sub>0</sub> = ${fmt(M.airRatio(push), 2)}`);
    updates.push(s => {
      push = M.pushAt(M.phase('bulk', s));
      const hw = L * (1 - M.waterStrain(push)), ha = L * M.airRatio(push);
      wc.set(0, hw); pw.position.set(xs[0], hw + 0.03, 0); pa.position.set(xs[1], ha + 0.03, 0);
      const f = 0.12 + 0.35 * push / M.BULK.dp;
      setArrow(Fw, V(xs[0], hw + 0.06 + f, 0), V(0, -f, 0)); setArrow(Fa, V(xs[1], ha + 0.06 + f, 0), V(0, -f, 0));
      air.begin(); for (const [a, b, c] of rnd) { const th = 2 * Math.PI * b, rr = (R - 0.03) * Math.sqrt(c); air.put(xs[1] + rr * Math.cos(th), 0.02 + (ha - 0.04) * a, rr * Math.sin(th)); } air.end();
    });
  }

  // ---------- 1.6 capillary rise ----------
  {
    const X = SPOT.capillary, kR = 60, kH = 40, D = 0.35;   // radii drawn 60×, heights 40×
    tank(root, 1.6, D + 0.1, 0.7, [X - 0.45, 0]); water(root, 1.6, D, 0.7, [X - 0.45, D / 2, 0], { opacity: 0.18 });
    const gt = asm('tubes', root, { title: "Tubos de vidrio en agua", sub: "cuanto más delgado el tubo, más sube" });
    const cols = M.RADII.map((R, i) => {
      const x = X - 0.95 + i * 0.5, r = R * kR; tube(gt, x, D - 0.25, D + 1.45, r);
      mark(`${fmt(R * 1000, 1)} mm`, () => V(x, D + 1.62, 0), 'tick');
      mark('', () => V(x + r + 0.32, D + M.rise(R) * kH * 0.5, 0), "vec red", () => `${fmt(M.rise(R) * 1000 * now, 1)} mm`);
      return [column(gt, x, r * 0.92, 0, { pal: 'red', opacity: 0.45 }), R];
    });
    const X2 = X + 0.95;
    tank(root, 0.6, D + 0.1, 0.5, [X2, 0]); water(root, 0.6, D, 0.5, [X2, D / 2, 0], { pal: 'dark', opacity: 0.5, edge: COLOR.ink });
    const gh = asm('hg', root, { title: "Un tubo de vidrio en mercurio", sub: "no moja el vidrio, así que es empujado hacia abajo" });
    const rh = 0.001 * kR; tube(gh, X2, D - 0.5, D + 0.6, rh);
    const hc = column(gh, X2, rh * 0.92, 0, { pal: 'dark', opacity: 0.8 });
    mark('mercury', () => V(X2, D + 0.78, 0)); mark('', () => V(X2 + 0.3, D - 0.25, 0.3), 'vec', () => `${fmt(M.hgRise(0.001) * 1000 * now, 1)} mm`);
    dash(root, X - 1.25, X2 + 0.3, D + 0.005, 0.36);
    let now = 0;
    updates.push(s => { now = M.riseAt(M.phase('capillary', s)); for (const [c, R] of cols) c.set(D - 0.25, D + M.rise(R) * kH * now); hc.set(D - 0.5, D + M.hgRise(0.001) * kH * now); });
  }

  // ---------- 1.7 vapor pressure ----------
  {
    const S = board(root, { c: [SPOT.vapor, 1.7], x: [0, 100], y: [0, 110], unit: [0.055, 0.028], grid: [10, 10], ticks: [20, 20], names: { xName: "T (°C)", yName: "p (kPa)" } });
    labels.push(...S.labels);
    const g = asm('pv', root, { title: "Presión de vapor del agua", sub: "hierve donde alcanza la presión que la rodea" });
    curve(S, g, T => M.pVap(T) / 1000, 0, 100, { pal: 'blue', name: "Presión de vapor p_v(T)" });
    const lineAt = (p, name) => { const r = rod(g, { r: 0.014, pal: 'dark', tone: 'mid', name }); setRod(r, S.P(0, p / 1000, 0.03), S.P(100, p / 1000, 0.03)); };
    lineAt(M.P_ATM, "Presión al nivel del mar"); lineAt(M.DENVER, "Presión a 1600 m");
    mark("nivel del mar 101.3 kPa", () => S.P(18, M.P_ATM / 1000 + 6), 'tick'); mark("1600 m 84 kPa", () => S.P(15, M.DENVER / 1000 + 6), 'tick');
    for (const p of [M.P_ATM, M.DENVER]) { const d = dot(g, { pal: 'red', r: 0.07, name: "Punto de ebullición" }); putAt(S, d, M.boilAt(p), p / 1000); }
    const d = dot(g, { pal: 'blue', r: 0.08, name: "Agua a esta temperatura" });
    updates.push(s => { const T = M.vapTempAt(M.phase('vapor', s)); putAt(S, d, T, M.pVap(T) / 1000); });
  }

  return { labels, update: s => { for (const f of updates) f(s); } };
}
