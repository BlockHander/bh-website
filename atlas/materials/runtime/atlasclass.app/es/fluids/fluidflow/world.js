// The figure: one scene per page, spread along +x. Color code: blue is water and its velocity; red is the page's
// quantity (a particle's acceleration, the energy grade line, a stagnation point); ink is pipes, tubes and the solid
// parts of instruments; mercury dark grey; air particles small grey dots.
//   field      flow toward a wall: streamlines and particles (u = kx, v = −ky)    accel   one particle, its V and a
//   continuity a nozzle, particles speeding up       bernoulli  a pipe narrowing as it climbs, the heads at two stations
//   pitot      a Pitot-static tube in an air stream, its manometer                 jet     a jet from a hole in a tank
//   venturi    a Venturi meter and its mercury manometer                           egl     a reservoir, pipe and nozzle: EGL and HGL
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt } from '../kit.js';
import { part, box, cyl, setArrow, shadeMat, xAxis } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { water, level, tank, force, small, dots, tube, column, dash, ground, stick, setStick, pathPipe, inPipe, rng, V } from '../fluid.js';
import * as M from './model.js';

export const SPOT = { field: 0, accel: 12, continuity: 24, bernoulli: 36, pitot: 48, jet: 60, venturi: 72, egl: 84 };
const fmt = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const blue = o => shadeMat('blue', { opacity: o });
function board(root, { c, x, y, unit, grid, ticks = grid, names = {} }) {
  const [ux, uy] = unit, at = [c[0] - (x[0] + x[1]) / 2 * ux, c[1] - (y[0] + y[1]) / 2 * uy, 0];
  const S = graphBoard(root, { at, x, y, unit: [ux, uy], grid, ticks });
  return Object.assign(S, { labels: S.tickLabels(names) });
}
// particles carried through a pipe table P: n of them at random places across it, moved by a volume coordinate
function stream(parent, P, n, seed, { pal = 'blue', r = 0.022, z = 0 } = {}) {
  const rnd = rng(seed), pts = Array.from({ length: n }, () => [rnd() * P.vol, Math.sqrt(rnd()) * 0.85, rnd() * 2 * Math.PI]), d = dots(parent, n, pal, r);
  return vol => { d.begin(); for (const [v0, rf, th] of pts) { const v = ((v0 + vol) % P.vol + P.vol) % P.vol; d.put(...inPipe(P, P.sOfVol(v), rf, th, z)); } d.end(); };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  ground(root, -4, 92, 2);

  // ---------- opener: flow toward a wall ----------
  {
    const S = board(root, { c: [SPOT.field, 2.1], x: [-4, 4], y: [0, 4.5], unit: [0.8, 0.8], grid: [0.5, 0.5], ticks: [1, 1], names: {} });
    labels.push(...S.labels);
    part(root, box(6.6, 0.1, 0.3, 0.01), { tone: 'hi', pal: 'ink', pos: [S.P(0, 0).x, S.P(0, 0).y - 0.05, 0.1], name: "Pared" });
    const gs = asm('flow', root, { title: "Líneas de corriente", sub: "líneas tangentes en todas partes a la velocidad: xy = constante" });
    for (const C of [0.25, 0.75, 1.5, 2.5, 3.5]) for (const s of [1, -1]) curve(S, gs, x => C / Math.abs(x), s > 0 ? C / 4.5 : -4, s > 0 ? 4 : -C / 4.5, { pal: 'ink', tone: 'mid', r: 0.022, name: "Línea de corriente" });
    curve(S, gs, () => 0, -4, 4, { pal: 'ink', tone: 'mid', r: 0.02, name: "Línea de corriente a lo largo de la pared" });
    const gv = asm('vfield', root, { title: "El campo de velocidades", sub: "u = kx, v = −ky en cada punto" });
    const arrows = []; for (let i = -3; i <= 3; i++) for (let j = 1; j <= 4; j++) { const a = small(gv, 'blue', "Velocidad", 1.6); const [u, v] = M.vel(i, j); setArrow(a, S.P(i, j, 0.08), V(u, v, 0).multiplyScalar(0.28)); arrows.push(a); }
    const rnd = rng(7), ps = Array.from({ length: 46 }, () => [(rnd() < 0.5 ? -1 : 1) * (0.04 + 0.4 * rnd()), rnd()]), d = dots(gs, 46, 'blue', 0.05);
    mark("punto de estancamiento", () => S.P(0, 0).add(V(0, -0.35, 0.2)), "vec red");
    updates.push(s => { const u = M.phase('field', s); d.begin(); for (const [x0, o] of ps) { const t = M.frac(u * 3 + o) * M.FIELD.life, [x, y] = M.path(x0, M.FIELD.y0, t); if (S.inside(x, y)) d.put(...S.P(x, y, 0.1).toArray()); } d.end(); });
  }

  // ---------- 4.1 one particle: Lagrangian and Eulerian ----------
  {
    const S = board(root, { c: [SPOT.accel, 2.1], x: [0, 4], y: [0, 4.5], unit: [1.2, 0.8], grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const C = M.P41.x0 * M.P41.y0;
    curve(S, root, x => C / x, C / 4.5, 4, { pal: 'ink', tone: 'mid', r: 0.022, name: "Su línea de corriente" });
    const gp = asm('particle', root, { title: "Seguir una partícula", sub: "la vista lagrangiana: su velocidad cambia" });
    const p = dot(gp, { pal: 'blue', r: 0.1, name: "La partícula" }); p.userData.home = null;
    const va = force(gp, 'blue', "Velocidad V", 0.9), aa = force(gp, 'red', "Aceleración a", 0.9);
    const ge = asm('probe', root, { title: "Una sonda en un punto fijo", sub: "la vista euleriana: la velocidad ahí nunca cambia" });
    const probe = dot(ge, { pal: 'ink', r: 0.08, name: "Sonda en (2, 1)" }); putAt(S, probe, 2, 1, 0.1);
    const pa = force(ge, 'ink', "Velocidad en la sonda", 0.8); const [pu, pv] = M.vel(2, 1); setArrow(pa, S.P(2, 1, 0.12), V(pu * 1.2, pv * 0.8, 0).multiplyScalar(0.55));
    let x = 0.5, y = 4;
    mark('', () => S.P(x, y).add(V(0.5, 0.35, 0.2)), "vec blue", () => `<i>V</i> = ${fmt(Math.hypot(...M.vel(x, y)), 2)} m/s`);
    mark('', () => S.P(x, y).add(V(0.6, -0.15, 0.2)), "vec red", () => `<i>a</i> = ${fmt(Math.hypot(...M.accelAt(x, y)), 2)} m/s²`);
    mark('probe', () => S.P(2, 1).add(V(0, -0.3, 0.2)), 'tick');
    updates.push(s => {
      const t = M.p41t(M.phase('accel', s)); [x, y] = M.path(M.P41.x0, M.P41.y0, t);
      putAt(S, p, x, y, 0.12); const [u, v] = M.vel(x, y), [ax, ay] = M.accelAt(x, y);
      setArrow(va, S.P(x, y, 0.14), V(u * 1.2, v * 0.8, 0).multiplyScalar(0.55)); setArrow(aa, S.P(x, y, 0.14), V(ax * 1.2, ay * 0.8, 0).multiplyScalar(1.0));
    });
  }

  // ---------- 4.2 continuity: a nozzle ----------
  {
    const X = SPOT.continuity, P = M.NOZ_PIPE, g = new THREE.Group(); g.position.set(X, 0.9, 0); root.add(g);
    const gn = asm('nozzle', g, { title: "Una tobera", sub: `de ${M.NOZ.D1 * 100} cm a ${M.NOZ.D2 * 100} cm` });
    pathPipe(gn, P); const flow = stream(gn, P, 260, 3);
    const v1 = force(gn, 'blue', 'V₁', 0.9), v2 = force(gn, 'blue', 'V₂', 0.9);
    setArrow(v1, V(-2.0, 0.55, 0.1), V(M.NOZ.V1 * 0.12, 0, 0)); setArrow(v2, V(1.2, 0.35, 0.1), V(M.nozV2() * 0.12, 0, 0));
    mark(`<i>V</i><sub>1</sub> = ${fmt(M.NOZ.V1, 1)} m/s`, () => V(X - 1.6, 1.75, 0), "vec blue"); mark(`<i>V</i><sub>2</sub> = ${fmt(M.nozV2(), 1)} m/s`, () => V(X + 1.7, 1.55, 0), "vec blue");
    mark(`<i>Q</i> = ${fmt(M.nozQ() * 1000, 1)} L/s en todas partes`, () => V(X, 0.05, 0.6), 'vec');
    updates.push(s => flow(P.vol * M.phase('continuity', s)));
  }

  // ---------- 4.3 Bernoulli: a pipe narrowing as it climbs ----------
  {
    const X = SPOT.bernoulli, P = M.BERN_PIPE, g = new THREE.Group(); g.position.set(X, 0.6, 0); root.add(g);
    const gb = asm('bpipe', g, { title: "La tubería", sub: `${M.BERN.D1 * 100} cm de ancho abajo, ${M.BERN.D2 * 100} cm de ancho ${M.BERN.z2} m más arriba` });
    pathPipe(gb, P); const flow = stream(gb, P, 300, 5);
    const gh = asm('heads', g, { title: "Las cargas en 1 y 2", sub: "elevación + presión + velocidad: el mismo total" });
    const k = 0.2;                                     // the head bars: 0.2 m of figure per meter of head
    const bar = (x, z, p, Vv, name) => {
      let y = 0; const parts = [[z, 'dark', "Elevación z"], [p / M.GAMMA, 'paper', "Carga de presión p/γ"], [Vv * Vv / (2 * M.G), 'blue', "Carga de velocidad V²/2g"]];
      for (const [hh, pal, nm] of parts) { if (hh > 1e-3) part(gh, box(0.3, hh * k, 0.3, 0.005), { tone: 'hi', pal, name: `${name}: ${nm}`, pos: [x, -0.5 + y + hh * k / 2, -1.2] }); y += hh * k; }
      return y;
    };
    const top1 = bar(-2.5, 0, M.BERN.p1, M.BERN.V1, "Sección 1"), top2 = bar(2.9, M.BERN.z2, M.bernP2(), M.bernV2(), "Sección 2");
    const tot = stick(gh, { r: 0.012, pal: 'red', name: "Carga total" }); setStick(tot, V(-2.9, -0.5 + top1, -1.2), V(3.3, -0.5 + top2, -1.2));
    mark('1', () => V(X - 2.5, 0.1, 0.4)); mark('2', () => V(X + 2.9, 3.3, 0.4));
    mark(`total ${fmt(M.head(M.BERN.p1, M.BERN.V1, 0), 2)} m`, () => V(X + 0.2, 0.6 - 0.5 + top1 + 0.25, -1.2), "vec red");
    updates.push(s => flow(P.vol * M.phase('bernoulli', s)));
  }

  // ---------- 4.4 the Pitot-static tube ----------
  {
    const X = SPOT.pitot, Y = 1.0, gp = asm('pitot', root, { title: "Un tubo de Pitot estático", sub: "la nariz mide la presión de estancamiento; los orificios laterales, la estática" });
    const body = part(gp, xAxis(cyl(0.05, 1.4, 24)), { tone: 'hi', pal: 'paper', pos: [X + 0.3, Y, 0], name: "Tubo" });
    part(gp, new THREE.SphereGeometry(0.05, 24, 16), { tone: 'hi', pal: 'paper', pos: [X - 0.4, Y, 0], name: "Nariz (orificio 3: estancamiento)" });
    part(gp, cyl(0.04, 0.9, 20), { tone: 'hi', pal: 'paper', pos: [X + 1.0, Y + 0.45, 0], name: "Tallo" });
    for (const dx of [-0.05, 0.05]) part(gp, new THREE.SphereGeometry(0.014, 12, 8), { tone: 'hi', pal: 'ink', pos: [X + dx, Y + 0.05, 0.02], name: "Orificios estáticos (4)" });
    const red = part(gp, new THREE.SphereGeometry(0.03, 16, 12), { tone: 'hi', pal: 'red', pos: [X - 0.46, Y, 0], name: "Punto de estancamiento" }); red.userData.home = null;
    const air = dots(root, 140, 'dark', 0.014, "Aire"), rnd = rng(11), ap = Array.from({ length: 140 }, () => [rnd(), (rnd() - 0.5) * 1.4, (rnd() - 0.5) * 0.8]);
    const gm = asm('pmano', root, { title: "El manómetro", sub: "agua elevada por p₃ − p₄ = ½ρV²" });
    const mx = X + 1.0, my = Y + 0.9, r = 0.03, kH = 5;   // the water column drawn 5 times
    tube(gm, mx - 0.2, my, my + 0.6, r); tube(gm, mx + 0.2, my, my + 0.6, r);
    const bend = new THREE.Mesh(xAxis(new THREE.CylinderGeometry(r * 0.9, r * 0.9, 0.4, 16)), blue(0.45)); bend.position.set(mx, my, 0); bend.userData = { noEdge: true }; gm.add(bend);
    const cl = column(gm, mx - 0.2, r * 0.9), cr = column(gm, mx + 0.2, r * 0.9);
    let Vn = 25;
    mark('', () => V(mx + 0.55, my + 0.3, 0), "vec blue", () => `<i>h</i> = ${fmt(M.manoH(Vn) * 1000, 1)} mm`);
    mark('', () => V(X - 1.3, Y + 0.85, 0), 'vec', () => `<i>V</i> = ${fmt(Vn, 1)} m/s`);
    mark('3', () => V(X - 0.55, Y + 0.15, 0), "vec red"); mark('4', () => V(X, Y + 0.2, 0), 'vec');
    updates.push(s => {
      const u = M.phase('pitot', s); Vn = M.pitotSpeedAt(u); const h = M.manoH(Vn) * kH;
      cl.set(my, my + 0.25 - h / 2); cr.set(my, my + 0.25 + h / 2);
      // air drifts at a speed in step with V (time-averaged so each particle closes its loop)
      air.begin(); for (const [o, yy, zz] of ap) { const x = -1.5 + 3 * M.frac(o + u * 4), dy = Math.abs(yy) < 0.12 && x > -0.5 ? Math.sign(yy || 1) * (0.12 - Math.abs(yy)) * Math.min(1, (x + 0.5) * 4) : 0; air.put(X + x, Y + yy + dy, zz); } air.end();
    });
  }

  // ---------- 4.5 a free jet ----------
  {
    const X = SPOT.jet, yh = M.JET.yh, H = yh + M.JET.h, tx = X - 0.6;
    const gt = asm('tankj', root, { title: "Un tanque que se mantiene lleno", sub: `agua ${M.JET.h} m por encima de un orificio de ${M.JET.d * 100} cm` });
    tank(gt, 1.0, H + 0.3, 0.8, [tx, 0]); water(gt, 1.0, H, 0.8, [tx, H / 2, 0], { opacity: 0.16 });
    part(gt, box(0.04, 0.04, 0.04, 0.01), { tone: 'hi', pal: 'ink', pos: [tx + 0.5, yh, 0], name: "Orificio" });
    const hb = stick(gt, { r: 0.01, pal: 'red', name: "Carga h" }); setStick(hb, V(tx + 0.62, yh, 0.42), V(tx + 0.62, H, 0.42));
    const gj = asm('jet', root, { title: "El chorro libre", sub: "presión atmosférica en todo el chorro, así que cada gota es un proyectil" });
    const jd = dots(gj, 160, 'blue', 0.03, "Chorro"), vj = force(gj, 'blue', "Velocidad de salida", 0.8), rnd = rng(13), jp = Array.from({ length: 160 }, () => [rnd(), (rnd() - 0.5) * 0.02, (rnd() - 0.5) * 0.02]);
    setArrow(vj, V(tx + 0.55, yh + 0.12, 0), V(M.jetV() * 0.1, 0, 0));
    mark(`<i>h</i> = ${M.JET.h} m`, () => V(tx + 0.95, (yh + H) / 2, 0.42), "vec red");
    mark(`<i>V</i> = √(2<i>gh</i>) = ${fmt(M.jetV(), 2)} m/s`, () => V(tx + 1.4, yh + 0.45, 0), "vec blue");
    mark(`cae a ${fmt(M.jetRange(), 2)} m de distancia`, () => V(tx + 0.5 + M.jetRange(), -0.15, 0.3), 'tick');
    updates.push(s => { const u = M.phase('jet', s), T = M.jetFlight(); jd.begin(); for (const [o, dy, dz] of jp) { const t = M.frac(u * 18 + o) * T; jd.put(tx + 0.52 + M.jetV() * t, yh + dy - M.G * t * t / 2, dz); } jd.end(); });
  }

  // ---------- 4.6 the Venturi meter ----------
  {
    const X = SPOT.venturi, P = M.VEN_PIPE, g = new THREE.Group(); g.position.set(X, 1.1, 0); root.add(g);
    const gv = asm('venturi', g, { title: "Un medidor Venturi", sub: `${M.VEN.D1 * 100} cm, una garganta de ${M.VEN.D2 * 100} cm y de regreso` });
    pathPipe(gv, P); const flow = stream(gv, P, 280, 9);
    const gm = asm('vmano', g, { title: "Un tubo en U con mercurio a través de él", sub: "mide p₁ − p₂" });
    const x1 = -1.8, x2 = -0.1, yb = -0.95, r = 0.03, kH = 3, ytop1 = -M.VEN.D1 * 1.5, ytop2 = -M.VEN.D2 * 1.5;
    tube(gm, x1, yb, ytop1, r); tube(gm, x2, yb, ytop2, r);
    const bend = new THREE.Mesh(xAxis(new THREE.CylinderGeometry(r * 0.9, r * 0.9, x2 - x1, 16)), shadeMat('dark', { opacity: 0.85 })); bend.position.set((x1 + x2) / 2, yb, 0); bend.userData = { noEdge: true }; gm.add(bend);
    const hl = column(gm, x1, r * 0.9, 0, { pal: 'dark', opacity: 0.85 }), hr = column(gm, x2, r * 0.9, 0, { pal: 'dark', opacity: 0.85 });
    const wl = column(gm, x1, r * 0.9, 0, { opacity: 0.4 }), wr = column(gm, x2, r * 0.9, 0, { opacity: 0.4 });
    let Q = M.venQ();
    mark('1', () => V(X + x1, 1.1 + 0.42, 0.3)); mark('2', () => V(X + x2, 1.1 + 0.3, 0.3));
    mark('', () => V(X + 0.75, 1.1 - 0.75, 0), 'vec', () => `Δ<i>h</i> Hg = ${fmt(M.venHg(M.venDp(Q)) * 1000, 0)} mm`);
    mark('', () => V(X, 1.1 + 0.85, 0), "vec blue", () => `<i>Q</i> = ${fmt(Q * 1000, 1)} L/s`);
    // the particles' volume coordinate: ∫Q dt over the run, scaled so a whole run is one pass
    const cum = u => { let a = 0; const k = 40; for (let i = 0; i < k; i++) a += M.venQAt(u * (i + 0.5) / k) * u / k; return a; }, tot = cum(1);
    updates.push(s => {
      const u = M.phase('venturi', s); Q = M.venQAt(u); const h = M.venHg(M.venDp(Q)) * kH, mid = yb + 0.3;
      hl.set(yb, mid - h / 2); hr.set(yb, mid + h / 2); wl.set(mid - h / 2, ytop1); wr.set(mid + h / 2, ytop2);
      flow(P.vol * cum(u) / tot);
    });
  }

  // ---------- 4.7 energy and hydraulic grade lines ----------
  {
    const X = SPOT.egl, k = 0.5, e = M.EGL, H = e.H * k, zc = e.z * k, xr = X - 2.2, L = 4.0, kD = 2.5;   // heights at half scale, diameters 2.5×
    tank(root, 1.2, H + 0.2, 1.0, [xr, 0]); water(root, 1.2, H, 1.0, [xr, H / 2, 0], { opacity: 0.16 });
    const P = M.makePipe({ x0: xr + 0.6, x1: xr + 0.6 + L, y: () => zc, r: x => kD * (e.D - (e.D - e.d) * M.smooth(xr + 0.6 + L - 0.5, xr + 0.6 + L - 0.1, x)) / 2 });
    const gp = asm('epipe', root, { title: "La tubería y la tobera", sub: `tubería de ${e.D * 100} cm, tobera de ${e.d * 100} cm, ${e.H - e.z} m bajo la superficie` });
    pathPipe(gp, P); const flow = stream(gp, P, 200, 17);
    const gl = asm('lines', root, { title: "Las líneas de gradiente", sub: "LEE: carga total; LEH: elevación + carga de presión" });
    const egl = dash(gl, xr - 0.6, xr + 0.6 + L + 0.3, H, 0.5, { color: COLOR.red }); egl.userData.home = null;
    const hgl = dash(gl, xr + 0.6, xr + 0.6 + L - 0.5, M.hglPipe() * k, 0.5, { color: COLOR.blue });
    const drop = stick(gl, { r: 0.008, pal: 'blue', tone: 'mid', name: "LEH a través de la tobera" }); setStick(drop, V(xr + 0.6 + L - 0.5, M.hglPipe() * k, 0.5), V(xr + 0.6 + L, zc, 0.5));
    for (const dx of [0.9, 2.0, 3.1]) { tube(gp, xr + 0.6 + dx, zc + e.D * kD / 2, H + 0.25, 0.03); column(gp, xr + 0.6 + dx, 0.027).set(zc, M.hglPipe() * k); }
    const jd = dots(gp, 90, 'blue', 0.025, "Chorro"), rnd = rng(19), jp = Array.from({ length: 90 }, () => rnd()), T = Math.sqrt(2 * zc / M.G);
    mark('EGL', () => V(xr + 0.6 + L + 0.55, H, 0.5), "vec red"); mark('HGL', () => V(xr + 0.6 + L - 0.3, M.hglPipe() * k + 0.18, 0.5), "vec blue");
    mark(`<i>V</i>²/2<i>g</i> = ${fmt(M.eglVpipe() ** 2 / (2 * M.G), 2)} m`, () => V(xr + 2.0, (H + M.hglPipe() * k) / 2 + 0.25, 0.5), 'tick');
    updates.push(s => {
      const u = M.phase('egl', s); flow(P.vol * u);
      jd.begin(); for (const o of jp) { const t = M.frac(u * 10 + o) * T; jd.put(xr + 0.6 + L + M.eglVexit() * k * t, zc - M.G * t * t / 2, 0); } jd.end();
    });
  }

  return { labels, update: s => { for (const f of updates) f(s); } };
}
