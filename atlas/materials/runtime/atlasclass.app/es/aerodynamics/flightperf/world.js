// The figure: five scenes along x. A light airplane in level cruise with its four forces; the drag polar with the
// line from the origin that touches it at the best lift-to-drag ratio; drag against speed, parasite rising and induced
// falling; a glide with the engine off at the true glide angle; and a banked turn, the lift tilted inward.
// Red: lift and total drag. Blue: the air, thrust, drag's parts. Ink: weight. Metres, y up; numbers from model.js.
import * as THREE from 'three';
import { part, box, arrow, setArrow, lines, V } from '../engine/parts.js';
import { graphBoard, curve, dot, rod, setRod, putAt } from '../kit.js';
import { dots, plane } from '../aero.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const ST = { forces: 0, polar: 22, drag: 44, glide: 66, turn: 90 };
const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.AC;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = 0;
  const label = (cls, html, at, text) => labels.push({ cls, html, at, text });
  const ar = (parent, pal, name, s = 1) => arrow(parent, pal, { r: 0.03 * s, head: 0.17 * s, headR: 0.075 * s, name });
  // air streaming past at u (world m/s) in rows, from x0 to x1
  function stream(parent, { x0, x1, ys, zs = [0], u = 1.6, d = 0.45 }) {
    const D = dots(parent, 400, { r: 0.026 }), L = x1 - x0;
    return c => { D.begin(); ys.forEach((y, j) => zs.forEach((z, k) => { for (let i = 0; i * d < L; i++) D.put(x1 - ((u * c + i * d + (j * 0.31 + k * 0.17) * d) % L), y, z); })); D.end(); };
  }

  // =====================================================================================
  // 0 · the four forces in level cruise at 50 m/s: lift = weight, thrust = drag (thrust and drag drawn 5× larger)
  { const X = ST.forces, Y = 2.2, k = 2.0 / A.W;   // 2 m of arrow for the weight
    const g = asm('forces', root, { title: "Las cuatro fuerzas", sub: "vuelo estable y nivelado: sustentación = peso, empuje = resistencia" });
    const pl = plane(g, { s: 3.0, name: "Avión" }); pl.position.set(X, Y, 0);
    setArrow(ar(g, 'red', "Sustentación"), V(X + 0.18, Y + 0.12, 0), V(0, A.W * k, 0));
    setArrow(ar(g, 'ink', "Peso"), V(X, Y - 0.1, 0), V(0, -A.W * k, 0));
    setArrow(ar(g, 'blue', "Empuje (dibujado 5× más grande)"), V(X + 1.75, Y, 0), V(A.Dcr * k * 5, 0, 0));
    setArrow(ar(g, 'blue', "Resistencia (dibujada 5× más grande)"), V(X - 1.5, Y + 0.05, 0), V(-A.Dcr * k * 5, 0, 0));
    label("vec red", `sustentación ${f(A.W / 1000, 0)} kN`, () => V(X + 0.75, Y + 2.0, 0));
    label('vec', `peso ${f(A.W / 1000, 0)} kN`, () => V(X + 0.9, Y - 1.95, 0));
    label("vec blue", `empuje ${f(A.Dcr, 0)} N`, () => V(X + 2.5, Y + 0.35, 0));
    label("vec blue", `resistencia ${f(A.Dcr, 0)} N`, () => V(X - 2.4, Y + 0.4, 0));
    const S = stream(root, { x0: X - 4.4, x1: X + 4.4, ys: [Y - 1.2, Y + 1.25], zs: [-0.6, 0.6] });
    updates.push(S);
  }

  // =====================================================================================
  // 1 · the drag polar C_D = C_D0 + K C_L², and the line from the origin that touches it at (L/D)max
  { const X = ST.polar, CLto = 1.6;
    const g = asm('polar', root, { title: "La polar de resistencia", sub: "coeficiente de resistencia contra coeficiente de sustentación" });
    const B = graphBoard(root, { at: [X - 2.6, 0.4, 0], x: [0, 0.2], y: [0, 1.6], unit: [25, 2.5], grid: [0.01, 0.1], ticks: [0.05, 0.4] });
    labels.push(...B.tickLabels({ xName: "<i>C<sub>D</sub></i>", yName: "<i>C<sub>L</sub></i>" }));
    curve(B, g, CD => Math.sqrt(Math.max(CD - A.CD0, 0) / A.K), A.CD0, M.CD(CLto), { n: 400, r: 0.032, pal: 'ink', name: "Polar de resistencia" });
    const tan = rod(g, { r: 0.02, pal: 'blue', name: "Mejor L/D: la tangente desde el origen" });
    setRod(tan, B.P(0, 0, 0.04), B.P(M.CD(A.CLmd) * 1.55, A.CLmd * 1.55, 0.04));
    const tp = dot(g, { pal: 'blue', r: 0.08, name: "Mejor L/D" }); putAt(B, tp, M.CD(A.CLmd), A.CLmd);
    const ray = rod(g, { r: 0.016, pal: 'red', name: "Esta L/D" }), d = dot(g, { pal: 'red', r: 0.09, name: "Este C_L" });
    updates.push(c => { const CL = M.polarCL(c); putAt(B, d, M.CD(CL), CL); setRod(ray, B.P(0, 0, 0.05), B.P(M.CD(CL), CL, 0.05)); });
    label("vec blue", `(<i>L</i>/<i>D</i>)<sub>máx</sub> = ${f(A.LDmax, 1)}`, () => B.P(0.012, 1.15));
    label('mark', `<i>C<sub>D</sub></i><sub>0</sub>`, () => B.P(A.CD0, -0.1));
    label("vec red", '', () => B.P(0.15, 0.45), () => { const CL = M.polarCL(now); return `<i>L</i>/<i>D</i> = ${f(CL / M.CD(CL), 1)}`; });
  }

  // =====================================================================================
  // 2 · drag against speed, sea level: parasite ∝ V², induced ∝ 1/V², their sum least where they are equal
  { const X = ST.drag, v0 = 20, v1 = 75;
    const g = asm('drag', root, { title: "Resistencia contra rapidez", sub: "el empuje que necesita el vuelo nivelado" });
    const B = graphBoard(root, { at: [X - 2.5 - v0 * 0.09, 0.4, 0], x: [v0, v1], y: [0, 2000], unit: [0.09, 0.002], grid: [5, 100], ticks: [10, 500] });
    labels.push(...B.tickLabels({ xName: "<i>V</i> (m/s)", yName: "resistencia (N)" }));
    curve(B, g, v => M.Dpar(v), v0, v1, { r: 0.022, pal: 'blue', name: "Resistencia parásita" });
    curve(B, g, v => Math.min(M.Dind(v), 2000), 23, v1, { r: 0.022, pal: 'blue', name: "Resistencia inducida" });
    curve(B, g, v => Math.min(M.Dtot(v), 2000), 24.5, v1, { r: 0.034, pal: 'red', name: "Resistencia total" });
    const md = rod(g, { r: 0.008, pal: 'dark', tone: 'mid', name: "Rapidez de resistencia mínima" }); setRod(md, B.P(A.Vmd, 0, 0.03), B.P(A.Vmd, A.Dmin, 0.03));
    const st = rod(g, { r: 0.008, pal: 'dark', tone: 'mid', name: "Rapidez de pérdida" }); setRod(st, B.P(A.Vs, 0, 0.03), B.P(A.Vs, 2000, 0.03));
    const d = dot(g, { pal: 'red', r: 0.09, name: "Esta rapidez" });
    updates.push(c => { const v = M.dragV(c); putAt(B, d, v, M.Dtot(v)); });
    label("vec blue", 'parasite', () => B.P(68, M.Dpar(68) - 170));
    label("vec blue", 'induced', () => B.P(62, M.Dind(62) + 120));
    label("vec red", 'total', () => B.P(66, M.Dtot(66) + 150));
    label('mark', `resistencia mín. ${f(A.Vmd, 0)} m/s`, () => B.P(A.Vmd + 1, A.Dmin - 160));
    label('mark', `pérdida ${f(A.Vs, 0)} m/s`, () => B.P(A.Vs + 0.5, 1900));
  }

  // =====================================================================================
  // 3 · a glide with the engine off, at the true angle (L/D = 12): lift ⟂ path, drag along it (5× larger), weight down
  { const X = ST.glide, x0 = X - 5, x1 = X + 5, yg = 0.3, h0 = (x1 - x0) / A.LDmax, gam = A.gamma, T = M.GLIDE_T;
    const g = asm('glide', root, { title: "Planeo", sub: "el ángulo de planeo lo fija solo L/D" });
    part(g, box(x1 - x0 + 2, 0.2, 2.4), { tone: 'mid', pos: [X, yg - 0.1, 0], name: "Suelo" });
    const path = rod(g, { r: 0.012, pal: 'ink', tone: 'mid', name: "Trayectoria de planeo" }); setRod(path, V(x0, yg + h0, 0), V(x1, yg, 0));
    const pl = plane(g, { s: 1.8, name: "Avión, motor apagado" }); pl.rotation.z = -gam;
    const k = 2.0 / A.W, dir = V(Math.cos(gam), -Math.sin(gam), 0), up = V(Math.sin(gam), Math.cos(gam), 0);
    const L = ar(g, 'red', "Sustentación = W cos γ", 1.3), Wt = ar(g, 'ink', "Peso", 1.3), D = ar(g, 'blue', "Resistencia = W sen γ (dibujada 5× más grande)", 1.3);
    updates.push(c => { const s = (c % T) / T, p = V(x0 + (x1 - x0) * (0.06 + 0.86 * s), 0, 0); p.y = yg + h0 * (x1 - p.x) / (x1 - x0) + 0.2;
      pl.position.copy(p);
      setArrow(L, p.clone().add(up.clone().multiplyScalar(0.08)), up.clone().multiplyScalar(A.W * Math.cos(gam) * k));
      setArrow(Wt, p, V(0, -A.W * k, 0));
      setArrow(D, p.clone().add(dir.clone().multiplyScalar(-0.8)), dir.clone().multiplyScalar(-A.W * Math.sin(gam) * k * 5)); });
    label('mark', `γ = ${f(gam / M.DEG, 1)}°`, () => V(x1 - 2.6, yg + 0.12, 0.6));
    label('mark', `1 m hacia abajo por cada ${f(A.LDmax, 1)} m hacia adelante`, () => V(X - 2.6, yg + h0 + 0.9, 0));
  }

  // =====================================================================================
  // 4 · a banked turn: the lift tilts by φ; its vertical part holds the weight, its inward part turns the airplane
  { const X = ST.turn, Y = 1.4, R = 2.6, T = 8, k = 1.5;
    const g = asm('turn', root, { title: "Un giro inclinado", sub: "la sustentación se inclina hacia adentro y debe crecer" });
    const c0 = []; for (let i = 0; i < 128; i++) { const a = 2 * Math.PI * i / 128, b = 2 * Math.PI * (i + 1) / 128; c0.push(X + R * Math.cos(a), Y, R * Math.sin(a), X + R * Math.cos(b), Y, R * Math.sin(b)); }
    lines(g, c0, COLOR.lo);
    const pl = plane(g, { s: 1.7, name: "Avión" });
    const L = ar(g, 'red', "Sustentación, n veces el peso"), Wt = ar(g, 'ink', "Peso"), In = ar(g, 'blue', "La parte de la sustentación hacia adentro", 0.8);
    const m = new THREE.Matrix4();
    updates.push(c => { const phi = M.bankAt(c), th = 2 * Math.PI * c / T;
      const p = V(X + R * Math.cos(th), Y, R * Math.sin(th)), fw = V(-Math.sin(th), 0, Math.cos(th)), inw = V(-Math.cos(th), 0, -Math.sin(th));
      const up = V(0, Math.cos(phi), 0).add(inw.clone().multiplyScalar(Math.sin(phi)));
      m.makeBasis(fw, up, fw.clone().cross(up)); pl.quaternion.setFromRotationMatrix(m); pl.position.copy(p);
      const n = M.nOf(phi);
      setArrow(L, p.clone().add(up.clone().multiplyScalar(0.06)), up.clone().multiplyScalar(n * k));
      setArrow(Wt, p, V(0, -k, 0));
      setArrow(In, p.clone().add(V(0, 0.04, 0)), inw.clone().multiplyScalar(n * k * Math.sin(phi))); });
    label("vec red", '', () => V(X - 0.8, Y + 3.4, 0), () => { const phi = M.bankAt(now); return `alabeo ${f(phi / M.DEG, 0)}° · <i>n</i> = ${f(M.nOf(phi), 2)}`; });
  }

  return { labels, update(s) { now = s.c; for (const u of updates) u(s.c); } };
}
