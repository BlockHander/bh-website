// The figure: five scenes along x, one per page. A wing section in a stream of air (blue dots riding exact streamlines);
// the standard atmosphere as two sheets of graph paper with a climb across them; a pitot-static tube in a stream, its
// water manometer reading the dynamic pressure; the speed of sound against altitude with a jet's steady 250 m/s; a wing
// and its 1:10 model. Red: the thing the page is about (the stagnation point, the jet's speed, Re). Blue: moving air.
// Metres, y up. Every number comes from model.js.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, lines, xAxis, V } from '../engine/parts.js';
import { graphBoard, curve, dot, rod, setRod, putAt } from '../kit.js';
import { airfoilSolid, airStream, dots, plane } from '../aero.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const ST = { wind: 0, isa: 22, pitot: 44, mach: 66, re: 88 };
const fmt = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

// a graph board centred at world c; x and y in their own units, unit = [m per x unit, m per y unit]
function board(root, { c, x, y, unit, grid, ticks = grid, names }) {
  const at = [c[0] - (x[0] + x[1]) / 2 * unit[0], c[1] - (y[0] + y[1]) / 2 * unit[1], 0];
  const S = graphBoard(root, { at, x, y, unit, grid, ticks });
  return Object.assign(S, { labels: S.tickLabels(names) });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = 0;   // the clock, for labels that read it
  const label = (cls, html, at, text) => labels.push({ cls, html, at, text });

  // =====================================================================================
  // 0 · the relative wind: a section held still, the air going by at 60 m/s
  { const X = ST.wind, F = M.windFlow(), s = 0.6;
    const g = asm('wing', root, { title: "Una sección de ala en el viento", sub: "inmóvil; el aire pasa a su lado" });
    const outline = F.surface(160).map(p => [p.z[0], p.z[1]]);
    airfoilSolid(g, outline, { s, span: 1.2, at: [X, 1.6, 0], pivot: [0, 0], name: "Sección de ala" });
    const seeds = Array.from({ length: 11 }, (_, i) => [-8, -1.75 + 0.35 * i]);
    const st = airStream(root, F, seeds, { T: M.WIND.T, per: M.WIND.per, s, at: [X, 1.6, 0], zs: [0.7, 0, -0.7], window: [-6, 6] });
    const vInf = arrow(root, 'blue', { r: 0.025, head: 0.14, headR: 0.06, name: "Viento relativo" });
    setArrow(vInf, V(X - 4.3, 3.0, 0), V(1.2, 0, 0));
    label("vec blue", `<i>V</i><sub>∞</sub> = ${M.AIRSPEED} m/s`, () => V(X - 3.7, 3.35, 0));
    label('mark', "línea de cuerda", () => V(X + 0.2, 1.05, 0.7));
    updates.push(c => st.set(c));
  }

  // =====================================================================================
  // 1 · the standard atmosphere: temperature and density against altitude, and a climb across both
  { const X = ST.isa;
    const BT = board(root, { c: [X - 2.6, 2.5], x: [200, 300], y: [0, 20], unit: [0.04, 0.25], grid: [10, 1], ticks: [20, 5], names: { xName: "<i>T</i> (K)", yName: "<i>h</i> (km)" } });
    const BR = board(root, { c: [X + 2.6, 2.5], x: [0, 1.2], y: [0, 20], unit: [3.4, 0.25], grid: [0.1, 1], ticks: [0.2, 5], names: { xName: "ρ/ρ<sub>0</sub>", yName: "<i>h</i> (km)" } });
    labels.push(...BT.labels, ...BR.labels);
    const g = asm('isa', root, { title: "La atmósfera estándar", sub: "temperatura y densidad con la altitud" });
    // curves: altitude is the vertical axis, so trace them as x(h) with small tubes between samples
    const along = (S, fx, pal) => { const pts = []; for (let i = 0; i <= 200; i++) { const h = 20000 * i / 200; pts.push(S.P(fx(M.isa(h)), h / 1000, 0.03)); }
      return part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 300, 0.03, 10), { pal, tone: 'hi', name: pal === 'red' ? "Temperatura" : "Densidad" }); };
    along(BT, a => a.T, 'red'); along(BR, a => a.rho / M.SL.rho, 'blue');
    // pressure, as a thinner ink curve on the density sheet
    { const pts = []; for (let i = 0; i <= 200; i++) { const h = 20000 * i / 200; pts.push(BR.P(M.isa(h).p / M.SL.p, h / 1000, 0.03)); }
      part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 300, 0.018, 8), { pal: 'ink', tone: 'mid', name: "Presión" }); }
    label("vec red", "<i>T</i>", () => BT.P(262, 6.5));
    label("vec blue", "ρ/ρ<sub>0</sub>", () => BR.P(0.62, 8.2));
    label("vec grey", "<i>p</i>/<i>p</i><sub>0</sub>", () => BR.P(0.2, 12.4));
    // the tropopause, dashed across both sheets
    for (const S of [BT, BR]) for (let i = 0; i < 12; i++) { const m = rod(g, { r: 0.01, pal: 'dark', tone: 'mid', name: "Tropopausa" });
      const a = S.x0 + (S.x1 - S.x0) * i / 12, b = a + (S.x1 - S.x0) / 24; setRod(m, S.P(a, 11, 0.02), S.P(b, 11, 0.02)); }
    label('mark', "tropopausa, 11 km", () => BT.P(205, 11.6));
    const dT = dot(g, { pal: 'red', r: 0.08, name: "Esta altitud" }), dR = dot(g, { pal: 'blue', r: 0.08, name: "Esta altitud" }), lvl = rod(g, { r: 0.01, pal: 'ink', tone: 'mid', name: "Esta altitud" });
    const pl = plane(root, { s: 0.7 }); pl.rotation.y = -0.4;
    updates.push(c => { const h = M.climbH(c), a = M.isa(h);
      putAt(BT, dT, a.T, h / 1000); putAt(BR, dR, a.rho / M.SL.rho, h / 1000);
      setRod(lvl, BT.P(200, h / 1000, 0.02), BR.P(1.2, h / 1000, 0.02));
      pl.position.copy(BR.P(1.2, h / 1000).add(V(0.9, 0, 0.3))); });
  }

  // =====================================================================================
  // 2 · a pitot-static tube in a stream, its two lines to a water manometer
  { const X = ST.pitot, Y = 0.8, L = 2.0, r = 0.05, kx = 0.01;   // kx: world metres of drawn travel per metre of air
    const g = asm('pitot', root, { title: "Un tubo pitot-estático", sub: "presión total menos presión estática = ½ρV²" });
    g.userData.focus = () => ({ target: [X, 1.2, 0], radius: 1.8 });
    const nose = X - L / 2;
    part(g, xAxis(cyl(r, L, 32)), { tone: 'hi', pos: [X, Y, 0], name: "Tubo pitot-estático" });
    part(g, new THREE.SphereGeometry(r, 24, 16), { tone: 'hi', pos: [nose, Y, 0], name: "Tubo pitot-estático" });
    part(g, new THREE.SphereGeometry(r * 0.45, 16, 12), { tone: 'hi', pal: 'red', pos: [nose - r * 0.62, Y, 0], name: "Punto de estancamiento" });
    for (const dz of [-1, 1]) part(g, cyl(0.012, 0.012, 12), { tone: 'hi', pal: 'ink', pos: [nose + 0.45, Y + r, dz * 0.02], name: "Tomas estáticas" });
    // the manometer: a U of glass above the tube's back end, water in each leg
    const UX = X + 0.55, gap = 0.36, base = Y + 0.35, H = 1.1, wr = 0.03;
    for (const dx of [0, gap]) {
      const wall = new THREE.Mesh(cyl(wr + 0.008, H, 24), shadeMat('paper', { opacity: 0.25 })); wall.position.set(UX + dx, base + H / 2, 0); wall.userData = { noEdge: true }; g.add(wall);
      part(g, cyl(0.01, base - Y, 10), { tone: 'mid', pal: 'dark', pos: [UX + dx, (Y + base) / 2, 0], name: dx ? "Línea estática" : "Línea de presión total" });
    }
    part(g, xAxis(cyl(wr, gap, 16)), { tone: 'mid', pal: 'paper', pos: [UX + gap / 2, base, 0], name: "Manómetro" });
    const legs = [0, gap].map(dx => { const m = new THREE.Mesh(cyl(wr, 1, 20).translate(0, 0.5, 0), shadeMat('blue', { opacity: 0.55 })); m.position.set(UX + dx, base, 0); m.userData = { noEdge: true, home: null }; g.add(m); return m; });
    const mid = base + 0.45, dh = rod(g, { r: 0.008, pal: 'red', tone: 'hi', name: "Diferencia de altura" });
    label("vec red", '', () => V(UX + gap + 0.22, mid, 0), () => `Δ<i>h</i> = ${fmt(M.dhWater(M.qAt(M.pitotV(now))) * 100, 1)} cm`);
    label('mark', "<i>p</i><sub>0</sub> (total)", () => V(UX - 0.3, base + H + 0.12, 0));
    label('mark', "<i>p</i> (estática)", () => V(UX + gap + 0.3, base + H + 0.12, 0));
    // the stream: rows of dots above and below, moving at V; one row heading straight for the nose stops there
    const D = dots(root, 400, { r: 0.022 }), spacing = 0.25, rows = [-0.45, -0.3, -0.18, 0.18, 0.3, 0.45];
    const vA = arrow(root, 'blue', { r: 0.02, head: 0.12, headR: 0.05, name: "Rapidez del aire" });
    label("vec blue", '', () => V(nose - 1.0, Y + 0.62, 0), () => `<i>V</i> = ${fmt(M.pitotV(now), 1)} m/s`);
    updates.push(c => {
      const v = M.pitotV(c), qq = M.qAt(v), h = M.dhWater(qq);
      legs[0].scale.y = 0.45 - h / 2; legs[1].scale.y = 0.45 + h / 2;   // total pushes its leg down, static's rises
      setRod(dh, V(UX + gap + 0.08, base + 0.45 - h / 2, 0), V(UX + gap + 0.08, base + 0.45 + h / 2, 0));
      setArrow(vA, V(nose - 1.6, Y + 0.5, 0), V(v * 0.012, 0, 0));
      // distance travelled: the integral of the sweep, which closes on itself every PITOT.T
      const P = M.PITOT.T, a = M.PITOT.vMin, b = M.PITOT.vMax, dist = ((a + b) / 2 * c - (b - a) / 2 * P / (2 * Math.PI) * Math.sin(2 * Math.PI * c / P)) * kx;
      D.begin();
      for (const y of rows) for (let i = 0; i < 18; i++) { const x = X - 2.6 + ((i * spacing + dist) % (18 * spacing)); D.put(x, Y + y, 0); }
      for (let i = 0; i < 6; i++) { const x = nose - 1.6 + ((i * spacing + dist) % (6 * spacing)); if (x < nose - r - 0.03) D.put(x, Y, 0); }
      D.end();
    });
  }

  // =====================================================================================
  // 3 · the speed of sound against altitude, and a jet holding 250 m/s through a climb
  { const X = ST.mach;
    const B = board(root, { c: [X, 2.2], x: [240, 350], y: [0, 16], unit: [0.045, 0.27], grid: [10, 1], ticks: [20, 4], names: { xName: "rapidez (m/s)", yName: "<i>h</i> (km)" } });
    labels.push(...B.labels);
    const g = asm('mach', root, { title: "Rapidez del sonido y un jet", sub: "la misma rapidez es un Mach mayor en lo alto" });
    const pts = []; for (let i = 0; i <= 160; i++) { const h = 16000 * i / 160; pts.push(B.P(M.isa(h).a, h / 1000, 0.03)); }
    part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.03, 10), { pal: 'ink', tone: 'hi', name: "Rapidez del sonido" });
    const jet = rod(g, { r: 0.03, pal: 'red', tone: 'hi', name: "La rapidez del jet" }); setRod(jet, B.P(M.MACH.V, 0, 0.03), B.P(M.MACH.V, 16, 0.03));
    label('vec', "<i>a</i> = √(γ<i>RT</i>)", () => B.P(318, 5.2));
    label("vec red", `<i>V</i> = ${M.MACH.V} m/s`, () => B.P(M.MACH.V + 2, 15));
    const dA = dot(g, { r: 0.08, name: "Esta altitud" }), dV = dot(g, { pal: 'red', r: 0.08, name: "Esta altitud" }), gapR = rod(g, { r: 0.012, pal: 'dark', tone: 'mid', name: "V / a" });
    const pl = plane(root, { s: 0.7 }); pl.rotation.y = -0.3;
    label('mark', '', () => B.P(350, M.machH(now) / 1000).add(V(0.9, 0.4, 0)), () => `<i>M</i> = ${M.machAt(M.MACH.V, M.machH(now)).toFixed(3)}`);
    updates.push(c => { const h = M.machH(c), a = M.isa(h).a;
      putAt(B, dA, a, h / 1000); putAt(B, dV, M.MACH.V, h / 1000); setRod(gapR, B.P(M.MACH.V, h / 1000, 0.02), B.P(a, h / 1000, 0.02));
      pl.position.copy(B.P(350, h / 1000).add(V(0.9, 0, 0.3))); });
  }

  // =====================================================================================
  // 4 · a wing and its 1:10 model in the same air at the same speed
  { const X = ST.re, F = M.reFlow(), s = 0.6, s2 = s / M.RE.scale;
    const out = F.surface(160).map(p => [p.z[0], p.z[1]]);
    const g = asm('re', root, { title: "Un ala y su modelo 1:10", sub: "mismo aire, misma rapidez: Re diez veces menor" });
    airfoilSolid(g, out, { s, span: 1.0, at: [X - 0.6, 1.5, 0], pivot: [0, 0], name: "Sección de ala de tamaño real" });
    airfoilSolid(g, out, { s: s2, span: 0.1, at: [X + 2.6, 1.0, 0.6], pivot: [0, 0], name: "Modelo de túnel de viento", pal: 'dark' });
    const seeds = Array.from({ length: 9 }, (_, i) => [-8, -1.4 + 0.35 * i]);
    const big = airStream(root, F, seeds, { T: M.RE.T, per: M.RE.per, s, at: [X - 0.6, 1.5, 0], zs: [0.55, -0.55], window: [-5.5, 5] });
    const small = airStream(root, F, seeds, { T: M.RE.T, per: M.RE.per, s: s2, at: [X + 2.6, 1.0, 0.6], zs: [0.06], window: [-5.5, 5], r: 0.006 });
    label('mark', `cuerda ${M.RE.chord} m · <i>Re</i> = ${(M.RE_FULL / 1e6).toFixed(2)} millones`, () => V(X - 0.6, 2.6, 0));
    label('mark', `cuerda ${M.RE.chord / M.RE.scale} m · <i>Re</i> = ${(M.RE_MODEL / 1e6).toFixed(3)} millones`, () => V(X + 2.85, 0.55, 0.6));
    // the model's flow is the big one's, ten times smaller and, at the same speed, ten times quicker
    updates.push(c => { big.set(c); small.set(c * M.RE.scale); });
  }

  return { labels, update(s) { now = s.c; for (const u of updates) u(s.c); } };
}
