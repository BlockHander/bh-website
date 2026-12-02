// The figure: seven scenes along x. The NACA 2412 with its chord, camber line and thickness; a cambered Joukowski section
// with its surface pressure as arrows (suction red, pushing pressure ink); the same section turning the air, with
// timelines of red parcels; a spinning cylinder in a stream; the section without and with the Kutta condition; a lift
// curve beside a section pitching through stall; the quarter-chord moment and the moving center of pressure.
// Red: lift, suction, the thing the page is about. Blue: the air and its velocity. Metres, y up; numbers from model.js.
import * as THREE from 'three';
import { part, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { graphBoard, curve, dot, rod, setRod, putAt } from '../kit.js';
import { airfoilSolid, airStream } from '../aero.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const ST = { naca: 0, pressure: 22, turning: 44, cylinder: 66, kutta: 88, liftcurve: 112, moment: 136 };
const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = a => a / M.DEG;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = 0;
  const label = (cls, html, at, text) => labels.push({ cls, html, at, text });
  const vArrow = (parent, from, len, name = "Corriente libre") => { const a = arrow(parent, 'blue', { r: 0.025, head: 0.14, headR: 0.06, name }); setArrow(a, from, V(len, 0, 0)); return a; };
  const outlineOf = F => F.surface(160).map(p => [p.z[0], p.z[1]]);

  // =====================================================================================
  // 0 · the NACA 2412, its geometry drawn on it, at 6° to the wind
  { const X = ST.naca, c = 2.4, A = 6 * M.DEG;
    const g = asm('naca', root, { title: "El NACA 2412", sub: "2% de curvatura al 40% de la cuerda, 12% de espesor" });
    const sec = new THREE.Group(); sec.position.set(X - 0.6 + c / 4, 1.5, 0); sec.rotation.z = -A; g.add(sec);   // pivot: the quarter chord
    const L = (x, y, z = 0) => V((x - 0.25) * c, y * c, z);
    airfoilSolid(sec, M.OUTLINE, { s: c, span: 0.9, at: [-0.25 * c, 0, 0], pivot: [0, 0], name: "NACA 2412" });
    const chord = rod(sec, { r: 0.012, pal: 'ink', tone: 'hi', name: "Línea de cuerda" }); setRod(chord, L(0, 0, 0.47), L(1, 0, 0.47));
    const pts = []; for (let i = 0; i <= 80; i++) { const x = i / 80; pts.push(L(x, M.camberLine(M.NACA.m, M.NACA.p, x), 0.48)); }
    part(sec, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.014, 8), { pal: 'red', tone: 'hi', name: "Línea de curvatura media" });
    const th = rod(sec, { r: 0.01, pal: 'dark', tone: 'mid', name: "Espesor máximo" }), xt = M.TMAX.x, yc = M.camberLine(M.NACA.m, M.NACA.p, xt);
    setRod(th, L(xt, yc - M.TMAX.t / 2, 0.47), L(xt, yc + M.TMAX.t / 2, 0.47));
    const w = p => () => sec.localToWorld(p.clone());
    label('mark', "arista frontal", w(L(-0.08, 0.08, 0.5)));
    label('mark', "borde de salida", w(L(1.06, -0.06, 0.5)));
    label("vec red", "línea de curvatura media", w(L(0.55, 0.11, 0.5)));
    label('vec', "línea de cuerda, <i>c</i>", w(L(0.62, -0.1, 0.5)));
    label('mark', `${f(M.TMAX.t * 100, 0)}% de espesor al ${f(M.TMAX.x * 100, 0)}% de la cuerda`, w(L(0.3, 0.17, 0.5)));
    // the relative wind, and the angle between it and the chord
    vArrow(root, V(X - 3.6, 1.5 - 0.25 * c * Math.sin(A) - 0.0, 0.45), 1.2);
    label("vec blue", "<i>V</i><sub>∞</sub>", () => V(X - 3.1, 1.75, 0.45));
    const ext = rod(root, { r: 0.008, pal: 'dark', tone: 'mid', name: "Dirección del viento relativo" });
    const le = () => sec.localToWorld(L(0, 0, 0.47)); setRod(ext, le().add(V(-0.05, 0, 0)), le().add(V(1.6, 0, 0)));
    label('vec', `α = ${deg(A).toFixed(0)}°`, () => le().add(V(0.9, -0.2, 0)));
  }

  // =====================================================================================
  // 1 · the pressure all round a section: arrows normal to the surface, as long as |Cp|
  { const X = ST.pressure, F = M.J, s = 0.6, k = 0.3, at = [X, 1.6, 0];
    const g = asm('pressure', root, { title: "Presión sobre la superficie", sub: "succión arriba, un empuje menor abajo" });
    airfoilSolid(g, outlineOf(F), { s, span: 0.8, at, pivot: [0, 0], name: "Sección de ala" });
    const S = F.surfaceCp(64);
    S.forEach((p, i) => { if ((p.z[0] - F.le) / F.chord > 0.97) return;   // the last few: a crowd at the sharp edge
      const a = S[(i + S.length - 1) % S.length].z, b = S[(i + 1) % S.length].z, nx = b[1] - a[1], ny = -(b[0] - a[0]), nl = Math.hypot(nx, ny);
      const n = V(nx / nl, ny / nl, 0), P = V(at[0] + p.z[0] * s, at[1] + p.z[1] * s, 0.42), len = Math.abs(p.cp) * k;
      const ar = arrow(g, p.cp < 0 ? 'red' : 'ink', { r: 0.009, head: 0.06, headR: 0.028, name: p.cp < 0 ? "Succión (Cp < 0)" : "Presión (Cp > 0)", tone: 'hi' });
      if (p.cp < 0) setArrow(ar, P, n.multiplyScalar(len)); else setArrow(ar, P.clone().addScaledVector(n, len), n.multiplyScalar(-len));
    });
    const lift = arrow(g, 'red', { r: 0.03, head: 0.16, headR: 0.07, name: "Sustentación" });
    setArrow(lift, V(X - 0.6, 1.75, 0), V(0, M.J.cl * 1.1, 0));
    label("vec red", `<i>c<sub>l</sub></i> = ${f(M.J.cl, 2)}`, () => V(X - 0.35, 1.75 + M.J.cl * 1.1 + 0.15, 0));
    vArrow(root, V(X - 4.2, 1.6, 0), 1.0);
    label("vec blue", `<i>V</i><sub>∞</sub>, α = ${deg(M.JOUK.alpha).toFixed(0)}°`, () => V(X - 3.9, 1.9, 0));
    label('mark', 'suction', () => V(X - 0.2, 2.55, 0.42)); label('mark', 'pressure', () => V(X - 0.6, 0.95, 0.42));
  }

  // =====================================================================================
  // 2 · the section turns the air: streamlines bend down behind it, and timelines split (the top arrives first)
  { const X = ST.turning, F = M.J, s = 0.6, at = [X, 1.6, 0];
    const g = asm('turning', root, { title: "El aire desviado hacia abajo", sub: "corriente descendente, y una parte superior que se adelanta" });
    airfoilSolid(g, outlineOf(F), { s, span: 1.0, at, pivot: [0, 0], name: "Sección de ala" });
    const seeds = Array.from({ length: 13 }, (_, i) => [-9, -2.1 + 0.35 * i]);
    const T = 16, per = 16;
    const st = airStream(root, F, seeds, { T, per, s, at, zs: [0.55, -0.55], window: [-6.5, 7], red: (i, k) => k % 4 === 0 });
    updates.push(c => st.set(c));
    label('mark', "líneas de tiempo: porciones soltadas juntas", () => V(X - 3.4, 3.0, 0.55));
    label('mark', 'downwash', () => V(X + 3.0, 0.9, 0.55));
  }

  // =====================================================================================
  // 3 · a spinning cylinder: circulation, and the Magnus lift ρVΓ
  { const X = ST.cylinder, F = M.cyl(), s = 0.6, at = [X, 1.6, 0], R = M.CYL.R * s;
    const g = asm('cylinder', root, { title: "Un cilindro que gira", sub: "circulación Γ: sustentación ρVΓ por unidad de envergadura" });
    const spin = new THREE.Group(); spin.position.set(at[0], at[1], 0); g.add(spin);
    part(spin, cyl(R, 1.0, 64).rotateX(Math.PI / 2), { tone: 'hi', name: "Cilindro" });
    for (let i = 0; i < 8; i++) { const a = 2 * Math.PI * i / 8; part(spin, new THREE.BoxGeometry(0.04, 0.04, 1.02), { pal: 'ink', tone: 'hi', pos: [R * Math.cos(a), R * Math.sin(a), 0], name: "Cilindro" }); }
    spin.userData.home = null;
    const seeds = Array.from({ length: 12 }, (_, i) => [-9, -2.2 + 0.4 * i]);
    const st = airStream(root, F, seeds, { T: 16, per: 16, s, at, zs: [0.6, -0.6], window: [-6, 6.5] });
    const ang = Math.asin(M.CYL_SIN);
    for (const sx of [-1, 1]) part(g, new THREE.SphereGeometry(0.05, 16, 12), { pal: 'red', tone: 'hi', pos: [at[0] + sx * R * Math.cos(ang), at[1] - R * Math.sin(ang), 0.52], name: "Punto de estancamiento" });
    const lift = arrow(g, 'red', { r: 0.03, head: 0.16, headR: 0.07, name: "Sustentación" }); setArrow(lift, V(at[0], at[1], 0.55), V(0, 1.4, 0));
    label("vec red", "<i>L</i>′ = ρ<sub>∞</sub><i>V</i><sub>∞</sub>Γ", () => V(at[0] + 0.25, at[1] + 1.55, 0.55));
    label('mark', "Γ: giro en sentido horario", () => V(at[0] + 0.9, at[1] + 0.8, 0.55));
    updates.push(c => { st.set(c); spin.rotation.z = -2 * Math.PI * c / M.CYL.spinT; });
  }

  // =====================================================================================
  // 4 · no circulation (the air whips round the sharp trailing edge) and the Kutta condition (it leaves smoothly)
  { const X = ST.kutta, s = 0.42;
    const g = asm('kutta', root, { title: "La condición de Kutta", sub: "Γ fijada para que el aire salga del borde de salida con suavidad" });
    for (const [F, dx, name] of [[M.J0, -2.3, "Γ = 0"], [M.J, 2.3, 'Kutta']]) {
      const at = [X + dx, 1.6, 0];
      airfoilSolid(g, outlineOf(F), { s, span: 0.8, at, pivot: [0, 0], name: name === 'Kutta' ? "Con la circulación de Kutta" : "Sin circulación" });
      const seeds = Array.from({ length: 11 }, (_, i) => [-7, -1.6 + 0.32 * i]);
      const st = airStream(root, F, seeds, { T: 12, per: 12, s, at, zs: [0.5], window: [-4.6, 4.6], dt: 0.004 });
      updates.push(c => st.set(c));
      const pts = M.stagnation(F);
      const rear = F === M.J ? [[F.te, 0]] : pts.filter(p => p[0] > 0);
      for (const p of [...pts.filter(p => p[0] < 0), ...rear]) part(g, new THREE.SphereGeometry(0.045, 16, 12), { pal: 'red', tone: 'hi', pos: [at[0] + p[0] * s, at[1] + p[1] * s, 0.42], name: "Punto de estancamiento" });
      label('mark', name === 'Kutta' ? `Γ elegida: suave en el borde de salida, <i>c<sub>l</sub></i> = ${f(F.cl, 2)}` : "Γ = 0: da la vuelta al borde afilado, sin sustentación", () => V(at[0], name === 'Kutta' ? 2.75 : 2.45, 0.4));
    }
  }

  // =====================================================================================
  // 5 · the lift curve: a section pitching from −4° to 18°, its lift coefficient riding the curve
  { const X = ST.liftcurve, c = 1.6;
    const B = graphBoard(root, { at: [X + 0.4 + 1.0, 0.6, 0], x: [-5, 20], y: [-0.5, 2.0], unit: [0.2, 1.8], grid: [1, 0.1], ticks: [5, 0.5] });
    labels.push(...B.tickLabels({ xName: "α (°)", yName: "<i>c<sub>l</sub></i>" }));
    const g = asm('liftcurve', root, { title: "La curva de sustentación", sub: "recta a 2π por radián, luego pérdida de sustentación" });
    curve(B, g, a => M.clThin(a * M.DEG), -5, 20, { r: 0.018, pal: 'dark', tone: 'mid', name: "Línea del perfil delgado" });
    curve(B, g, a => M.clModel(a * M.DEG), -5, 20, { r: 0.03, name: "Curva de sustentación (ilustrativa)" });
    const d = dot(g, { pal: 'red', r: 0.08, name: "Este ángulo" });
    label('mark', "teoría del perfil delgado, 2π(α − α<sub>L0</sub>)", () => B.P(5.5, 2.0));
    label('mark', 'stall', () => B.P(15.5, M.CL_MAX + 0.18));
    const sec = new THREE.Group(); sec.position.set(X - 2.6, 1.6, 0); g.add(sec); sec.userData.home = null;
    airfoilSolid(sec, M.OUTLINE, { s: c, span: 0.7, at: [-0.25 * c, 0, 0], pivot: [0, 0], name: "NACA 2412" });
    const lift = arrow(g, 'red', { r: 0.026, head: 0.14, headR: 0.06, name: "Sustentación" });
    vArrow(root, V(X - 5.4, 1.6, 0.4), 1.0);
    updates.push(cc => { const a = M.liftA(cc), cl = M.clModel(a); sec.rotation.z = -a; putAt(B, d, deg(a), cl);
      setArrow(lift, V(X - 2.6, 1.6, 0.4), V(0, cl * 0.9, 0)); });
    label("vec red", '', () => V(X - 2.35, 1.6 + M.clModel(M.liftA(now)) * 0.9 + 0.2, 0.4), () => `α ${f(deg(M.liftA(now)), 1)}°`);
  }

  // =====================================================================================
  // 6 · the quarter-chord moment stays put; the center of pressure moves
  { const X = ST.moment, c = 2.6;
    const g = asm('moment', root, { title: "Momento y centro de presión", sub: "respecto a c/4 el momento es el mismo con cualquier α" });
    const sec = new THREE.Group(); sec.position.set(X, 1.5, 0); g.add(sec); sec.userData.home = null;
    airfoilSolid(sec, M.OUTLINE, { s: c, span: 0.8, at: [-0.25 * c, 0, 0], pivot: [0, 0], name: "NACA 2412" });
    const tick = (x, pal) => part(sec, new THREE.BoxGeometry(0.025, 0.16, 0.025), { pal, tone: 'hi', pos: [(x - 0.25) * c, 0, 0.42], name: pal === 'red' ? "Centro de presión" : "Cuarto de cuerda" });
    tick(0.25, 'ink'); const cpT = tick(0.3, 'red'); cpT.userData.home = null;
    const L4 = arrow(g, 'ink', { r: 0.022, head: 0.13, headR: 0.055, name: "Sustentación en el cuarto de cuerda" });
    const Lcp = arrow(g, 'red', { r: 0.026, head: 0.14, headR: 0.06, name: "Sustentación en el centro de presión" });
    // the moment: a nose-down curl round the quarter chord
    const curl = new THREE.Group(); curl.position.set(X, 1.5, 0.45); g.add(curl);
    part(curl, new THREE.TorusGeometry(0.42, 0.014, 8, 48, Math.PI * 1.1).rotateZ(Math.PI * 0.2), { pal: 'ink', tone: 'hi', name: "Momento respecto a c/4" });
    const head = part(curl, new THREE.ConeGeometry(0.04, 0.12, 16), { pal: 'ink', tone: 'hi', name: "Momento respecto a c/4" });
    { const a = Math.PI * 0.2; head.position.set(0.42 * Math.cos(a), 0.42 * Math.sin(a), 0); head.rotation.z = a; }
    label('mark', `<i>c</i><sub><i>m</i>,<i>c</i>/4</sub> = ${f(M.CM4, 3)} (nariz hacia abajo)`, () => V(X - 1.2, 2.25, 0.45));
    label('mark', "<i>c</i>/4", () => V(X - 0.1, 1.15, 0.45));
    label("vec red", '', () => V(X + (M.xcp(M.momA(now)) - 0.25) * c * Math.cos(M.momA(now)) + 0.15, 1.15, 0.45), () => `<i>x</i><sub>cp</sub> = ${f(M.xcp(M.momA(now)), 3)}<i>c</i>`);
    vArrow(root, V(X - 3.4, 1.5, 0.45), 1.0);
    updates.push(cc => { const a = M.momA(cc), cl = M.clThin(a), xc = M.xcp(a); sec.rotation.z = -a; cpT.position.x = (xc - 0.25) * c;
      const at4 = sec.localToWorld(V(0, 0, 0.45)), atcp = sec.localToWorld(V((xc - 0.25) * c, 0, 0.45));
      setArrow(L4, at4.add(V(0, 0.06, 0)), V(0, cl * 0.6, 0), 0.5); setArrow(Lcp, atcp.add(V(0, 0.06, 0)), V(0, cl * 0.6, 0)); });
  }

  return { labels, update(s) { now = s.c; for (const u of updates) u(s.c); } };
}
