// The figure: one scene per page, spread along +x. Color code: blue is water; small ink arrows are the pressure on
// a surface; red is the page's answer (the resultant force and where it acts, the buoyant force, the tilted or
// curved free surface); ink is walls, gates, weights and cables.
//   prism      a vertical wall and the triangle of pressure on it        plane    an inclined gate, F = γ h_c A
//   cop        a vertical gate lowered: the center of pressure closes on the centroid
//   curved     a quarter-circle gate: horizontal and vertical parts, a resultant through the center
//   buoy       a concrete ball lowered on a cable into a tank             stability  a floating box rolling
//   accel      a tank of water on an accelerating cart                    spin       a spinning can of water
import * as THREE from 'three';
import { part, box, cyl, setArrow, shadeMat, zAxis } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { water, level, outline, tank, force, small, dots, tube, dash, ground, stick, setStick, V } from '../fluid.js';
import * as M from './model.js';

export const SPOT = { prism: 0, plane: 11, cop: 22, curved: 33, buoy: 45, stability: 56, accel: 67, spin: 78 };
const fmt = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const kN = (F, n = 1) => `${fmt(F / 1000, n)} kN`;
const blue = o => shadeMat('blue', { opacity: o });
const noEdge = o => { o.userData = { ...o.userData, noEdge: true }; return o; };
// a flat shape (x, y points) extruded depth d along z, centered on z = 0
const slab = (pts, d) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
// a mesh whose shape is rebuilt from points each frame (a sloped free surface, a rising level against a slope)
function liveSlab(parent, d, mat, edge = COLOR.blueMid) {
  const m = noEdge(new THREE.Mesh(new THREE.BufferGeometry(), mat)); parent.add(m);
  const e = noEdge(new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: edge }))); m.add(e);
  m.set = pts => { m.geometry.dispose(); e.geometry.dispose(); m.geometry = slab(pts, d); e.geometry = new THREE.EdgesGeometry(m.geometry); };
  return m;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  ground(root, -4, 84, 2);
  const KP = 1 / 29000;            // pressure arrows: m per Pa (1 m at 29 kPa)

  // ---------- opener: a vertical wall and its pressure prism ----------
  {
    const X = SPOT.prism, b = M.WALL.b, H = M.WALL.H;
    const gw = asm('wall', root, { title: "La pared", sub: `${b} m de ancho, que contiene agua hasta ${H} m de profundidad` });
    part(gw, box(0.12, H + 0.4, b + 0.2, 0.01), { tone: 'hi', pal: 'paper', pos: [X + 0.06, (H + 0.4) / 2, 0], name: "Pared" });
    const wl = level(root, 2.6, b, X - 1.3, 0, 0, { opacity: 0.16 });
    const gp = asm('prismP', root, { title: "El prisma de presión", sub: "su volumen es la fuerza; su centroide es donde actúa" });
    const prism = noEdge(new THREE.Mesh(slab([[0, 0], [-1, 0], [0, 1]], b), shadeMat('red', { opacity: 0.25 }))); gp.add(prism);
    const pr = []; for (let i = 0; i < 10; i++) for (let k = 0; k < 3; k++) pr.push([small(gp, 'ink', "Presión", 1.6), i, k]);
    const FR = force(gp, 'red', "Resultante F_R", 1.6);
    let h = H;
    mark('', () => V(X - 1.8, h + 0.3, 0), "vec red", () => `<i>F<sub>R</sub></i> = ${kN(M.wallF(h))}`);
    mark('', () => V(X + 0.55, h / 3, 0), 'vec', () => `${fmt(h / 3, 2)} m arriba`);
    updates.push(s => {
      h = M.wallLevel(M.phase('prism', s)); wl.set(h);
      const pm = M.GAMMA * h * KP; prism.scale.set(pm, h, 1); prism.position.set(X, 0, 0);
      for (const [a, i, k] of pr) { const y = h * (i + 0.5) / 10, L = M.GAMMA * (h - y) * KP; setArrow(a, V(X - L, y, (k - 1) * b / 3), V(L, 0, 0)); }
      setArrow(FR, V(X - 1.2 - 0.08, h / 3, 0), V(1.2, 0, 0));
    });
  }

  // ---------- 3.1 an inclined gate ----------
  const th = M.GATE.theta * Math.PI / 180, uS = V(-Math.cos(th), -Math.sin(th), 0), nS = V(Math.sin(th), -Math.cos(th), 0);
  {
    const X = SPOT.plane, Ys = 3.2, b = M.GATE.b, foot = X - Ys / Math.tan(th), P0 = V(X, Ys, 0);
    const at = sl => P0.clone().addScaledVector(uS, sl);              // a point sl meters down the slope from the rest surface
    const top = X + 0.5 / Math.tan(th);
    const wall = noEdge(new THREE.Mesh(slab([[foot, 0], [foot + 0.5, 0], [top + 0.5, Ys + 0.5], [top, Ys + 0.5]], b + 0.6), shadeMat('paper')));
    root.add(wall); outline(root, wall.geometry);
    const wat = liveSlab(root, b + 0.4, blue(0.16));
    const g = asm('gate', root, { title: "La compuerta", sub: `${M.GATE.L} m por ${b} m, en un muro con pendiente de ${M.GATE.theta}°` });
    const gate = part(g, box(M.GATE.L, 0.05, b, 0.01), { tone: 'hi', pal: 'red', name: "Puerta" });
    gate.position.copy(at(M.GATE.y1 + M.GATE.L / 2)); gate.rotation.z = th;
    const pr = []; for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) pr.push([small(g, 'ink', "Presión", 1.5), i, k]);
    const FR = force(g, 'ink', "Resultante F_R", 1.5);
    let q = M.GATE;
    mark('', () => at(M.GATE.y1 + M.GATE.L / 2).add(V(1.05, 0.2, 0)), "vec red", () => `<i>F<sub>R</sub></i> = γ<i>h<sub>c</sub>A</i> = ${kN(M.gateF(q), 2)}`);
    mark('', () => at(M.GATE.y1 + M.GATE.L / 2).add(V(-1.4, 0.8, 0)), 'vec', () => `<i>h<sub>c</sub></i> = ${fmt(M.gateHc(q), 2)} m`);
    updates.push(s => {
      const lift = M.gateLift(M.phase('plane', s)); q = M.gateAt(M.phase('plane', s));
      const ys = Ys + lift, xs = X + lift / Math.tan(th);
      wat.set([[X - 4.6, 0], [foot, 0], [xs, ys], [X - 4.6, ys]]);
      for (const [a, i, k] of pr) { const sl = M.GATE.y1 + M.GATE.L * (i + 0.5) / 6, p = at(sl), L = M.GAMMA * (ys - p.y) * KP * 0.8;
        setArrow(a, p.clone().addScaledVector(nS, -L).add(V(0, 0, (k - 0.5) * b * 0.6)), nS.clone().multiplyScalar(L)); }
      const r = at(M.gateYR(q) - (q.y1 - M.GATE.y1));
      setArrow(FR, r.clone().addScaledVector(nS, -1.1), nS.clone().multiplyScalar(1.05));
    });
  }

  // ---------- 3.2 a vertical gate going deeper ----------
  {
    const X = SPOT.cop, D = 4.5, b = M.COP.b, h = M.COP.h;
    water(root, 2.4, D, b + 0.4, [X - 1.2, D / 2, 0], { opacity: 0.12 });
    part(root, box(0.1, D + 0.3, b + 0.6, 0.01), { tone: 'mid', pal: 'paper', pos: [X + 0.05, (D + 0.3) / 2, 0], name: "Pared" });
    for (let d = 0; d <= 4; d++) mark(`${d} m`, () => V(X + 0.45, D - d, 0.5), 'tick');
    const g = asm('gate2', root, { title: "Una compuerta en el muro", sub: "bajada desde la superficie hasta 3 m de profundidad" });
    const gate = part(g, box(0.06, h, b, 0.01), { tone: 'hi', pal: 'paper', name: "Puerta" }); gate.userData.home = null;
    const cen = part(g, new THREE.SphereGeometry(0.05, 20, 14), { tone: 'hi', pal: 'ink', name: "Centroide" }), cp = part(g, new THREE.SphereGeometry(0.06, 20, 14), { tone: 'hi', pal: 'red', name: "Centro de presión" });
    cen.userData.home = cp.userData.home = null;
    const pr = Array.from({ length: 8 }, () => small(g, 'ink', "Presión", 1.5)), FR = force(g, 'red', "Resultante F_R", 1.3);
    let d = 0;
    mark('', () => V(X - 1.9, D - M.copYR(d), 0.3), "vec red", () => `<i>y<sub>R</sub></i> − <i>y<sub>c</sub></i> = ${fmt((M.copYR(d) - M.copYc(d)) * 100, 1)} cm`);
    mark('centroid', () => V(X + 0.42, D - M.copYc(d) + 0.12, 0.6), 'tick');
    updates.push(s => {
      d = M.copTop(M.phase('cop', s)); const yc = D - M.copYc(d), yr = D - M.copYR(d);
      gate.position.set(X + 0.01, yc, 0); cen.position.set(X + 0.08, yc, 0.4); cp.position.set(X - 0.04, yr, 0);
      pr.forEach((a, i) => { const y = D - d - h * (i + 0.5) / 8, L = M.GAMMA * (D - y) * KP * 0.7; setArrow(a, V(X - L, y, -0.25), V(L, 0, 0)); });
      setArrow(FR, V(X - 1.3, yr, 0.1), V(1.25, 0, 0));
    });
  }

  // ---------- 3.3 a curved gate ----------
  {
    const X = SPOT.curved, R = M.ARC.R, b = M.ARC.b, Yc = R + 0.15, C = V(X, Yc, 0);
    const g = asm('arc', root, { title: "La compuerta curva", sub: `un cuarto de círculo, ${R} m de radio, ${b} m de ancho` });
    const sector = []; for (let i = 0; i <= 32; i++) { const a = Math.PI + Math.PI / 2 * i / 32; sector.push([R * Math.cos(a), R * Math.sin(a)]); }
    for (let i = 32; i >= 0; i--) { const a = Math.PI + Math.PI / 2 * i / 32; sector.push([(R + 0.06) * Math.cos(a), (R + 0.06) * Math.sin(a)]); }
    part(g, slab(sector, b), { tone: 'hi', pal: 'paper', name: "Compuerta curva", pos: [X, Yc, 0] });
    // the water: a quarter disk inside the gate, and the reservoir to its right
    const qd = []; for (let i = 0; i <= 24; i++) { const a = Math.PI + Math.PI / 2 * i / 24; qd.push([X + R * Math.cos(a), Yc + R * Math.sin(a)]); }
    const wat = noEdge(new THREE.Mesh(slab([[X, Yc], ...qd, [X + 2.6, Yc - R], [X + 2.6, Yc]], b), blue(0.18))); root.add(wat);
    outline(root, wat.geometry, [0, 0, 0], COLOR.blueMid);
    part(root, box(2.8, 0.05, b + 0.3, 0.01), { tone: 'mid', pal: 'paper', pos: [X + 1.4, Yc - R - 0.025, 0], name: "Piso" });
    const pr = Array.from({ length: 12 }, () => small(g, 'ink', "Presión", 1.5));
    const gc = asm('comps', root, { title: "La fuerza, en dos partes", sub: "horizontal: la proyección vertical; vertical: el agua que está encima" });
    const FH = force(gc, 'ink', 'F_H', 1.4), FV = force(gc, 'ink', 'F_V', 1.4), FR = force(gc, 'red', "Resultante F_R", 1.7);
    const thru = stick(gc, { r: 0.008, pal: 'red', tone: 'mid', name: "Línea de acción, a través del centro" });
    const ang = M.arcAngle(), dir = V(-Math.cos(ang), -Math.sin(ang), 0), kF = 1.6 / M.arcF();
    mark("<i>F<sub>H</sub></i>", () => V(X - R - 0.9, Yc - 2 * R / 3 + 0.2, 0), 'vec'); mark("<i>F<sub>V</sub></i>", () => V(X - 4 * R / (3 * Math.PI) - 0.25, Yc - R - 0.9, 0), 'vec');
    mark(`<i>F<sub>R</sub></i> = ${kN(M.arcF())}`, () => C.clone().addScaledVector(dir, R + 0.9).add(V(-0.3, 0, 0)), "vec red");
    mark('center', () => C.clone().add(V(0.2, 0.2, 0)), 'tick');
    updates.push(s => {
      const u = M.phase('curved', s), r = M.arcReveal(u);
      pr.forEach((a, i) => { const t = Math.PI + Math.PI / 2 * (i + 0.5) / 12, n = V(Math.cos(t), Math.sin(t), 0), p = C.clone().addScaledVector(n, R), L = M.GAMMA * (Yc - p.y) * KP * 1.2;
        setArrow(a, p.clone().addScaledVector(n, -L), n.clone().multiplyScalar(L)); });
      setArrow(FH, V(X - R + 0.02, Yc - 2 * R / 3, 0.3), V(-M.arcFH() * kF * r, 0, 0));
      setArrow(FV, V(X - 4 * R / (3 * Math.PI), Yc - R * 0.8, 0.3), V(0, -M.arcFV() * kF * r, 0));
      const head = C.clone().addScaledVector(dir, R + 0.04);
      setArrow(FR, head, dir.clone().multiplyScalar(M.arcF() * kF * r));
      setStick(thru, C, head); thru.visible = r > 0.05;
    });
  }

  // ---------- 3.4 a ball lowered into a tank ----------
  {
    const X = SPOT.buoy, Ws = 0.9, r = M.BALL.r, kF = 0.0004;
    tank(root, 1.6, 1.3, 0.9, [X, 0]); water(root, 1.6, Ws, 0.9, [X, Ws / 2, 0], { opacity: 0.16 });
    part(root, box(0.6, 0.08, 0.2, 0.02), { tone: 'mid', pal: 'dark', pos: [X, 2.05, 0], name: "Viga de la grúa" });
    const g = asm('sphere', root, { title: "Una esfera de concreto en un cable", sub: `${fmt(r * 200, 0)} cm de diámetro, ${M.BALL.rho} kg/m³` });
    const ball = part(g, new THREE.SphereGeometry(r, 40, 28), { tone: 'hi', pal: 'base', name: "Esfera de concreto" }); ball.userData.home = null;
    const cable = stick(g, { r: 0.006, pal: 'ink', name: "Cable" });
    const W = force(g, 'ink', "Peso W"), T = force(g, 'ink', "Tensión del cable T"), FB = force(g, 'red', "Fuerza de flotación F_B");
    let sk = 0;
    mark('', () => V(X + 0.95, ball.position.y + 0.15, 0), "vec red", () => `<i>F<sub>B</sub></i> = ${fmt(M.buoyF(sk), 0)} N`);
    mark('', () => V(X + 0.95, ball.position.y - 0.12, 0), 'vec', () => `<i>T</i> = ${fmt(M.tension(sk), 0)} N`);
    mark(`<i>W</i> = ${fmt(M.ballW(), 0)} N`, () => V(X - 0.95, ball.position.y - 0.4, 0), 'vec');
    updates.push(s => {
      sk = M.sunk(M.phase('buoy', s)); const yc = Ws - sk + r; ball.position.set(X, yc, 0);
      setStick(cable, V(X, yc + r, 0), V(X, 2.0, 0));
      setArrow(W, V(X - 0.06, yc, 0), V(0, -M.ballW() * kF, 0));
      setArrow(T, V(X, yc + r + 0.02, 0), V(0, M.tension(sk) * kF, 0));
      setArrow(FB, V(X + 0.06, yc - M.capC(sk), 0.1), V(0, M.buoyF(sk) * kF, 0));
    });
  }

  // ---------- 3.5 a floating box, rolling ----------
  {
    const X = SPOT.stability, Wy = 1.0, B = M.BARGE.B, H = M.BARGE.H, d = M.draft(), L = 1.2;
    water(root, 5, Wy, 1.8, [X, Wy / 2, 0], { opacity: 0.16 });
    const g = asm('barge', root, { title: "Una caja flotante", sub: `${B} m de ancho, con la mitad de la densidad del agua` });
    const body = new THREE.Group(); body.position.set(X, Wy, 0); g.add(body);   // body origin: the waterline at the centerline
    const hull = part(body, box(B, H, L, 0.02), { tone: 'hi', pal: 'paper', name: "Caja", pos: [0, H / 2 - d, 0] }); hull.userData.home = null;
    const pt = (pal, name, r = 0.05) => { const m = part(body, new THREE.SphereGeometry(r, 20, 14), { tone: 'hi', pal, name, pos: [0, 0, L / 2 + 0.05] }); m.userData.home = null; return m; };
    const Gp = pt('ink', "G, centro de gravedad"), Bp = pt('blue', "B, centro de flotación"), Mp = pt('red', "M, metacentro");
    Gp.position.y = M.KG() - d; Mp.position.y = M.KB() + M.BM() - d;
    const Wt = force(root, 'ink', "Peso"), Fb = force(root, 'blue', "Fuerza de flotación"), vl = stick(root, { r: 0.007, pal: 'blue', tone: 'mid', name: "Línea de la fuerza de flotación" });
    mark('G', () => Gp.getWorldPosition(V()).add(V(-0.18, 0, 0.1)), 'vec'); mark('B', () => Bp.getWorldPosition(V()).add(V(0.15, -0.12, 0.1)), "vec blue");
    mark('M', () => Mp.getWorldPosition(V()).add(V(0.18, 0.05, 0.1)), "vec red");
    let t = 0;
    mark('', () => V(X, Wy + 1.4, 0), 'vec', () => `escora ${fmt(t * 180 / Math.PI, 1)}° · <i>GZ</i> = ${fmt(M.rightingArm(Math.abs(t)) * 100 * Math.sign(t || 1), 1)} cm`);
    updates.push(s => {
      t = M.rollDeg(M.phase('stability', s)) * Math.PI / 180; body.rotation.z = -t;
      const sh = M.bShift(t); Bp.position.set(sh.y, sh.z - d, L / 2 + 0.05);
      body.updateMatrixWorld(); const gw = Gp.getWorldPosition(V()), bw = Bp.getWorldPosition(V());
      setArrow(Wt, gw.clone().add(V(0, 0, 0.1)), V(0, -0.6, 0)); setArrow(Fb, bw.clone().add(V(0, 0, 0.1)), V(0, 0.6, 0));
      setStick(vl, bw.clone().add(V(0, 0, 0.1)), bw.clone().add(V(0, 1.3, 0.1)));
    });
  }

  // ---------- 3.6 a tank on an accelerating cart ----------
  {
    const X = SPOT.accel, w = M.CART.w, h0 = M.CART.h0, D = 0.6, y0 = 0.45;
    const gc = asm('cart', root, { title: "Un tanque sobre un carrito", sub: "acelerando hacia la derecha" });
    part(gc, box(w + 0.3, 0.12, D + 0.2, 0.02), { tone: 'hi', pal: 'dark', pos: [X, y0 - 0.08, 0], name: "Carrito" });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) part(gc, zAxis(cyl(0.16, 0.06, 28)), { tone: 'hi', pal: 'ink', pos: [X + sx * w * 0.38, 0.16, sz * (D / 2 + 0.08)], name: "Rueda" });
    tank(gc, w, 0.95, D, [X, y0]);
    const wat = liveSlab(gc, D - 0.01, blue(0.3));
    const A = force(gc, 'ink', "Aceleración a", 1.2), ge = force(gc, 'ink', 'g', 1.0), ef = force(gc, 'red', "Gravedad efectiva g − a", 1.0);
    const tilt = stick(gc, { r: 0.01, pal: 'red', name: "Superficie libre" });
    let a = 0;
    mark('', () => V(X + w / 2 + 0.75, y0 + 0.2, 0), 'vec', () => `<i>a</i> = ${fmt(a, 2)} m/s²`);
    mark('', () => V(X - w / 2 - 0.55, y0 + h0 + 0.45, 0), "vec red", () => `θ = ${fmt(M.surfDeg(a), 1)}°`);
    updates.push(s => {
      a = M.accelAt(M.phase('accel', s)); const k = M.slope(a), x0 = X - w / 2, x1 = X + w / 2;
      const yl = y0 + h0 + k * w / 2, yr = y0 + h0 - k * w / 2;
      wat.set([[x0, y0], [x1, y0], [x1, yr], [x0, yl]]);
      setStick(tilt, V(x0, yl, D / 2), V(x1, yr, D / 2));
      setArrow(A, V(X + w / 2 + 0.25, y0 - 0.05, 0), V(0.15 + a * 0.12, 0, 0));
      const c = V(X + 0.1, y0 + h0 + 0.65, 0); setArrow(ge, c, V(0, -0.5, 0)); setArrow(ef, c, V(-a / M.G * 0.5, -0.5, 0));
    });
  }

  // ---------- 3.7 a spinning can ----------
  {
    const X = SPOT.spin, R = M.SPIN.R, n = 24, segs = 48;
    const g = asm('spin', root, { title: "Un bote de agua que gira", sub: "cada porción gira junta, como un sólido" });
    tube(g, X, 0, 1.05, R + 0.01); part(g, cyl(R + 0.08, 0.04, 48), { tone: 'hi', pal: 'dark', pos: [X, -0.02, 0], name: "Plataforma giratoria" });
    const prof = Array.from({ length: n + 3 }, () => new THREE.Vector2());
    const lathe = new THREE.LatheGeometry(prof, segs), pos = lathe.attributes.position.array;
    const wm = noEdge(new THREE.Mesh(lathe, blue(0.35))); wm.material = wm.material.clone(); wm.material.side = THREE.DoubleSide; g.add(wm); wm.position.set(X, 0, 0); wm.frustumCulled = false;
    const surf = dots(g, 72, 'red', 0.018, "Partículas en la superficie");
    const axis = stick(g, { r: 0.006, pal: 'ink', tone: 'mid', name: "Eje" }); setStick(axis, V(X, -0.05, 0), V(X, 1.2, 0));
    let w = 0, ang = 0;
    mark('', () => V(X + R + 0.6, 1.0, 0), 'vec', () => `ω = ${fmt(w, 2)} rad/s (${fmt(M.rpm(w), 0)} rpm)`);
    mark('', () => V(X + R + 0.6, M.surfaceAt(R, w), 0), "vec red", () => `elevación ${fmt(M.paraRise(w) * 100, 1)} cm`);
    dash(g, X - R - 0.2, X + R + 0.2, M.SPIN.h0, R + 0.02, { color: COLOR.lo });
    // the angle turned by u: ∫ω dt, trimmed so a whole run turns a whole number of twelfths (the particles repeat every 30°)
    const turned = u => { let a = 0; const k = 60; for (let i = 0; i < k; i++) a += M.omegaAt(u * (i + 0.5) / k) * u / k; return a * M.RUN.spin; };
    const total = turned(1), step = Math.PI / 6, trim = total - Math.round(total / step) * step;
    updates.push(s => {
      const u = M.phase('spin', s); w = M.omegaAt(u); ang = turned(u) - trim * u;
      prof[0].set(0, 0); prof[1].set(R, 0); for (let i = 0; i <= n; i++) { const r = R * (1 - i / n); prof[i + 2].set(Math.max(r, 1e-4), M.surfaceAt(r, w)); }
      let k = 0; for (let i = 0; i <= segs; i++) { const phi = 2 * Math.PI * i / segs, sn = Math.sin(phi), cs = Math.cos(phi); for (const p of prof) { pos[k++] = p.x * sn; pos[k++] = p.y; pos[k++] = p.x * cs; } }
      lathe.attributes.position.needsUpdate = true; lathe.computeVertexNormals();
      surf.begin(); for (const rf of [0.35, 0.65, 0.92]) for (let j = 0; j < 24; j++) { const a = ang + 2 * Math.PI * j / 24 + rf, r = R * rf; surf.put(X + r * Math.sin(a), M.surfaceAt(r, w) + 0.012, r * Math.cos(a)); } surf.end();
    });
  }

  return { labels, update: s => { for (const f of updates) f(s); } };
}
