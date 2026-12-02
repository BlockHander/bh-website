// The figure: five scenes along +x. A block on a plane that tilts up to the angle of friction; a crate pushed from the
// side, its normal force sliding toward the front corner; a ladder leaning flatter until the floor can't hold its
// foot; a wedge driven under a heavy block; a rope wound round a post, the hold shrinking with every half turn.
// Colour code: ink = weights, pushes and the bodies; red = friction; blue = normal forces.
import * as THREE from 'three';
import { part, box, lines, liveTube, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { force, tipOf, midOf, wall, joint, setArrowTo, hatch, angleArc } from '../statics.js';
import { setArrow } from '../engine/parts.js';
import * as M from './model.js';

export const STATIONS = { tilt: 0, tip: 14, ladder: 28, wedge: 42, belt: 56 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const label = (cls, html, at) => labels.push({ cls, html, at });
  const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
  const ground = (x, w, d = 1.6) => part(root, box(w, 0.06, d, 0.01), { pal: 'board', tone: 'faint', pos: [x, -0.03, 0], name: "Suelo" });
  // a flat two-point line rewritten each frame (a limit mark, a leader)
  const seg = (color = COLOR.ink) => { const l = lines(root, [0, 0, 0, 0, 0, 0], color); l.geometry.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(6), 3)); l.set = (A, B) => { const p = l.geometry.attributes.position; p.array.set([A.x, A.y, A.z, B.x, B.y, B.z]); p.needsUpdate = true; }; return l; };

  // ---------- opener: a block on a tilting plane ----------
  const X0 = STATIONS.tilt, O0 = V(X0 - 2.6, 0.12, 0), PL = 5.2, S0 = 0.016, s0 = 3.0, bw = 0.8, bh = 0.5;
  ground(X0, 7);
  const g0 = asm('tilt', root, { title: "Un bloque sobre un plano inclinado", sub: "se desliza cuando tan θ supera a μs" });
  const plane = new THREE.Group(); plane.position.copy(O0); g0.add(plane);
  part(plane, box(PL, 0.12, 1.0, 0.02), { tone: 'mid', pal: 'base', pos: [PL / 2, -0.06, 0], name: "Plano" });
  const blk0 = part(plane, box(bw, bh, 0.6, 0.03), { tone: 'hi', pos: [s0, bh / 2, 0], name: `Bloque · ${M.TILT.m} kg` });
  joint(g0, O0, { r: 0.07, name: "Bisagra" });
  const prop = part(g0, new THREE.CylinderGeometry(0.05, 0.05, 1, 12), { pal: 'dark', tone: 'mid', name: "Gato" }); prop.userData.home = null;
  const W0 = force(g0, 'ink', { name: "Peso W" }), N0 = force(g0, 'blue', { name: "Fuerza normal N" }), F0 = force(g0, 'red', { name: "Fricción F" });
  const lim0 = seg(COLOR.redDark), arc0 = { obj: null };
  label('vec', "<i>W</i>", () => tipOf(W0)); label("vec blue", "<i>N</i>", () => tipOf(N0)); label("vec red", "<i>F</i>", () => tipOf(F0));
  label('tick', "μ<sub>s</sub><i>N</i>", () => lim0.visible ? lim0.userData.at : null);
  label('mark', 'θ', () => O0.clone().add(V(1.15, 0.12, 0.3)));

  // ---------- 7.1 slip or tip ----------
  const X1 = STATIONS.tip, T = M.TIP, C1 = V(X1 - 0.5, T.H / 2, 0), S1 = 0.004;
  ground(X1, 6);
  const g1 = asm('tip', root, { title: "Empujar una caja", sub: "¿se desliza o se vuelca sobre su arista delantera?" });
  part(g1, box(T.b, T.H, 0.9, 0.03), { tone: 'hi', pos: C1.toArray(), name: `Caja · ${T.W} N` });
  const P1 = force(g1, 'ink', { name: "Empuje P" }), W1 = force(g1, 'ink', { name: "Peso W" }), N1 = force(g1, 'blue', { name: "Fuerza normal N" }), F1 = force(g1, 'red', { name: "Fricción F" });
  label('vec', "<i>P</i>", () => P1.visible ? P1.position.clone().add(V(-0.3, 0.15, 0)) : null); label('vec', "<i>W</i>", () => tipOf(W1));
  label("vec blue", "<i>N</i>", () => N1.visible ? N1.position.clone().add(V(0.15, -0.2, 0)) : null); label("vec red", "<i>F</i>", () => tipOf(F1));
  // where a push would tip it before it slides: above hEq
  lines(root, [C1.x - T.b / 2 - 0.5, T.hEq, 0.46, C1.x - T.b / 2, T.hEq, 0.46], COLOR.axis);
  label('tick', `${T.hEq} m: más arriba, se vuelca primero`, () => V(C1.x - T.b / 2 - 2.3, T.hEq + 0.15, 0.46));
  label('tick', `${T.h} m`, () => V(C1.x - T.b / 2 - 0.85, T.h - 0.25, 0.46));
  label('mark', "arista delantera", () => V(C1.x + T.b / 2 + 0.1, -0.3, 0.46));
  const midTick = lines(root, [C1.x, -0.06, 0.46, C1.x, 0.06, 0.46], COLOR.axis);
  label('tick', "<i>x</i>", () => V(C1.x + 0.15, -0.3, 0.46));

  // ---------- 7.2 a ladder ----------
  const X2 = STATIONS.ladder, wallX = X2 + 1.6, L = M.LAD.L, S2 = 0.011;
  ground(X2, 7);
  wall(root, V(wallX, 2.8, 0), { h: 5.6, w: 0.3, depth: 1.2, side: 1, name: "Pared lisa" });
  const g2 = asm('ladder', root, { title: "Una escalera contra una pared lisa", sub: "solo la fricción del piso sostiene el pie" });
  const lad = new THREE.Group(); g2.add(lad);
  for (const z of [-0.22, 0.22]) part(lad, new THREE.CylinderGeometry(0.035, 0.035, L, 12), { tone: 'hi', pal: 'paper', pos: [0, L / 2, z], name: `Escalera · ${M.LAD.W} N` });
  for (let i = 1; i < 10; i++) part(lad, new THREE.CylinderGeometry(0.02, 0.02, 0.44, 8).rotateX(Math.PI / 2), { tone: 'mid', pal: 'paper', pos: [0, i * L / 10, 0], name: "Peldaño" });
  lad.userData.home = null;
  const W2 = force(g2, 'ink', { name: "Peso W" }), NA = force(g2, 'blue', { name: "Normal del piso N_A" }), FA = force(g2, 'red', { name: "Fricción del piso F_A" }), NB = force(g2, 'blue', { name: "Empuje de la pared N_B" });
  const lim2 = seg(COLOR.redDark);
  label('vec', "<i>W</i>", () => tipOf(W2)); label("vec blue", "<i>N</i><sub>A</sub>", () => tipOf(NA)); label("vec red", "<i>F</i><sub>A</sub>", () => FA.visible ? FA.position.clone().add(V(-0.1, -0.3, 0.3)) : null);
  label("vec blue", "<i>N</i><sub>B</sub>", () => tipOf(NB)); label('tick', "μ<i>N</i><sub>A</sub>", () => lim2.visible ? lim2.userData.at : null);
  label('mark', 'A', () => lad.position.clone().add(V(-0.35, -0.3, 0.3))); label('mark', 'B', () => V(wallX - 0.35, lad.userData.top ?? 4, 0.3));

  // ---------- 7.3 a wedge ----------
  const X3 = STATIONS.wedge, WD = M.WED, ta = Math.tan(M.rad(WD.a)), LW = 3.2, HW = LW * ta, travel = 1.4, S3 = 0.17;
  const xb = X3 + 0.2, bW = 1.1, bH = 1.0;
  ground(X3, 8);
  const g3 = asm('wedge', root, { title: "Una cuña bajo un bloque pesado", sub: `Cuña de ${WD.a}°, μs = ${WD.mu} en ambas caras` });
  const wedge = new THREE.Group(); g3.add(wedge); wedge.userData.home = null;
  { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(LW, 0); sh.lineTo(0, HW); sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.8, bevelEnabled: false }); geo.translate(0, 0, -0.4);
    part(wedge, geo, { pal: 'base', tone: 'mid', name: "Sector" }); }
  const x0w = xb - 0.4 - LW * 0.55;                       // the wedge's thick end at the start
  const surf = (x, d) => HW * (1 - (x - x0w - d) / LW);   // height of the wedge's top under x, with the wedge moved d
  const blk3 = new THREE.Group(); g3.add(blk3); blk3.userData.home = null;
  { const sh = new THREE.Shape(); sh.moveTo(-bW / 2, bW / 2 * ta); sh.lineTo(bW / 2, -bW / 2 * ta); sh.lineTo(bW / 2, bH); sh.lineTo(-bW / 2, bH); sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.7, bevelEnabled: false }); geo.translate(0, 0, -0.35);
    part(blk3, geo, { tone: 'hi', name: `Bloque · ${WD.W} kN` }); }
  for (const s of [-1, 1]) part(root, box(0.12, 3.2, 0.9, 0.02), { pal: 'base', tone: 'lo', pos: [xb + s * (bW / 2 + 0.07), 1.6 + 0.9, 0], name: "Guía lisa" });
  const P3 = force(g3, 'ink', { name: "Empuje P" }), W3 = force(g3, 'ink', { name: "Peso W" }), N2 = force(g3, 'blue', { name: "Cuña sobre bloque, N₂" }), F2 = force(g3, 'red', { name: "Fricción sobre el bloque" });
  const N3 = force(g3, 'blue', { name: "Piso sobre cuña, N₃" }), F3 = force(g3, 'red', { name: "Fricción del piso" }), NG = force(g3, 'blue', { name: "Guía sobre bloque" });
  label('vec', "<i>P</i>", () => P3.visible ? P3.position.clone().add(V(-0.3, 0.15, 0)) : null); label('vec', "<i>W</i>", () => tipOf(W3));
  label("vec blue", "<i>N</i><sub>2</sub>", () => N2.visible ? N2.position.clone().add(V(-0.35, -0.2, 0)) : null); label("vec red", "<i>F</i><sub>2</sub>", () => tipOf(F2));
  label("vec blue", "<i>N</i><sub>3</sub>", () => N3.visible ? N3.position.clone().add(V(0.15, -0.25, 0)) : null); label("vec red", "<i>F</i><sub>3</sub>", () => tipOf(F3));
  label("vec blue", "<i>N</i><sub>1</sub>", () => tipOf(NG));

  // ---------- 7.4 a rope round a post ----------
  const X4 = STATIONS.belt, C4 = V(X4, 2.2, 0), R = 0.45, NA4 = 24, NW = 180, NO = 24, NP = NA4 + NW + NO, S4 = 0.0006, zSpan = 0.5;
  ground(X4, 6);
  const g4 = asm('belt', root, { title: "Una cuerda enrollada en un poste", sub: "T₂ = T₁ e^(μβ)" });
  part(g4, new THREE.CylinderGeometry(R - 0.03, R - 0.03, 1.4, 40).rotateX(Math.PI / 2), { pal: 'base', tone: 'mid', pos: C4.toArray(), name: `Poste · μ = ${M.BELT.mu}` });
  part(root, box(0.3, C4.y, 0.3, 0.02), { pal: 'base', tone: 'lo', pos: [X4, C4.y / 2, -0.7], name: "Base del poste" });
  const ropeGeo = liveTube(NP, 0.022, 6), rope = part(g4, ropeGeo, { pal: 'ink', tone: 'hi', name: "Cuerda" }); rope.userData.home = null;
  const pts = Array.from({ length: NP + 1 }, () => V());
  const load = part(g4, box(0.7, 0.7, 0.7, 0.03), { tone: 'hi', pos: [X4 + R, 0.45, -zSpan / 2], name: `Carga · ${M.BELT.T2} N` });
  const T2a = force(g4, 'ink', { name: "Lado de la carga, T₂" }), T1a = force(g4, 'red', { name: "Fuerza de sujeción, T₁" });
  const hand = part(g4, new THREE.SphereGeometry(0.08, 16, 12), { pal: 'red', tone: 'hi', name: "Manecilla" }); hand.userData.home = null;
  label('vec', "<i>T</i><sub>2</sub>", () => midOf(T2a, V(0.3, 0, 0))); label("vec red", "<i>T</i><sub>1</sub>", () => hand.position.clone().add(V(0.2, 0.2, 0)));
  label('mark', 'β', () => C4.clone().add(V(-0.12, 0.05, 0.75)));

  // ---------- per frame ----------
  function update(s) {
    // the plane tilts up to the angle of friction: friction grows with it, the limit μsN shrinks; they meet at φs
    { const p = M.tiltAt(M.T(s, 'tilt')), th = M.rad(p.th), d = V(Math.cos(th), Math.sin(th), 0), n = V(-Math.sin(th), Math.cos(th), 0);
      plane.rotation.z = th;
      const end = O0.clone().addScaledVector(d, PL - 0.3); prop.position.set(end.x, end.y / 2, -0.3); prop.scale.y = Math.max(end.y, 0.01);
      const base = O0.clone().addScaledVector(d, s0).setZ(0.35), mid = base.clone().addScaledVector(n, bh / 2);
      setArrow(W0, mid, V(0, -M.TILT.W * S0, 0));
      setArrow(N0, base, n.clone().multiplyScalar(p.N * S0));
      setArrow(F0, base.clone().addScaledVector(d, bw / 2), d.clone().multiplyScalar(p.F * S0), p.F > 1 ? 1 : 0);
      const lp = base.clone().addScaledVector(d, bw / 2 + p.Fmax * S0);
      lim0.set(lp.clone().addScaledVector(n, -0.12), lp.clone().addScaledVector(n, 0.12)); lim0.userData.at = lp.clone().addScaledVector(n, -0.3);
      if (arc0.obj) { root.remove(arc0.obj); arc0.obj.geometry.dispose(); }
      arc0.obj = angleArc(root, O0.clone().setZ(0.3), V(1, 0, 0), d, 1.0); }

    // the push grows to μs W: the normal force walks forward x = P h / W, still inside the base, so it slides first
    { const p = M.tipAt(M.T(s, 'tip')), on = p.P > 2 ? 1 : 0, z = 0.5;
      setArrowTo(P1, V(C1.x - T.b / 2, T.h, z), V(p.P * S1, 0, 0), on);
      setArrow(W1, C1.clone().setZ(z), V(0, -T.W * S1 * 0.6, 0));
      setArrowTo(N1, V(C1.x + p.x, 0, z), V(0, T.W * S1 * 0.6, 0));
      setArrow(F1, V(C1.x + p.x, 0.02, z), V(-p.F * S1, 0, 0), on); }

    // the ladder leans flatter: the friction it needs grows until it reaches μ N at θmin
    { const deg = M.ladderAt(M.T(s, 'ladder')), th = M.rad(deg), r = M.ladderNeeds(deg), A = V(wallX - L * Math.cos(th), 0, 0), B = V(wallX, L * Math.sin(th), 0);
      lad.position.copy(A); lad.rotation.z = -(Math.PI / 2 - th); lad.userData.top = B.y;
      const z = 0.4, mid = A.clone().lerp(B, 0.5).setZ(z);
      setArrow(W2, mid, V(0, -r.N * S2, 0));
      setArrowTo(NA, A.clone().setZ(z), V(0, r.N * S2, 0));
      setArrow(FA, A.clone().setZ(z).add(V(0, 0.03, 0)), V(r.F * S2, 0, 0));
      setArrow(NB, B.clone().setZ(z), V(-r.F * S2, 0, 0));
      const lp = A.clone().setZ(z).add(V(r.Fmax * S2, 0.03, 0)); lim2.set(lp.clone().add(V(0, -0.12, 0)), lp.clone().add(V(0, 0.12, 0))); lim2.userData.at = lp.clone().add(V(0.05, -0.4, 0)); }

    // the wedge is driven in; the block rises in its guide by travel × tan α
    { const u = M.wedgeAt(M.T(s, 'wedge')), d = u * travel, z = 0.45, moving = u > 0.02 && u < 0.98 ? 1 : 0;
      wedge.position.set(x0w + d, 0, 0);
      const yc = surf(xb, d); blk3.position.set(xb, yc, 0);
      const c = Math.cos(M.rad(WD.a)), sn = Math.sin(M.rad(WD.a)), contact = V(xb, yc, z), nrm = V(sn, c, 0), along = V(c, -sn, 0);
      setArrowTo(P3, V(x0w + d, HW / 2, z), V(WD.P * S3, 0, 0), moving);
      setArrow(W3, V(xb, yc + bH / 2 + 0.2, z), V(0, -WD.W * S3, 0));
      setArrowTo(N2, contact.clone().add(V(-0.2, 0.2 * ta, 0)), nrm.clone().multiplyScalar(WD.N2 * S3 * 0.6), 1);
      setArrow(F2, contact.clone().add(V(0.2, -0.2 * ta, 0)), along.clone().multiplyScalar(WD.mu * WD.N2 * S3), moving);
      setArrowTo(N3, V(x0w + d + LW * 0.3, 0, z), V(0, WD.N3 * S3 * 0.6, 0), 1);
      setArrow(F3, V(x0w + d + LW * 0.55, 0.03, z), V(-WD.mu * WD.N3 * S3, 0, 0), moving);
      setArrowTo(NG, V(xb + bW / 2, yc + bH / 2, z), V(-WD.N2 * (sn + WD.mu * c) * S3, 0, 0), moving); }

    // the rope winds round the post: the hand's pull falls by e^(−μβ) for every radian of wrap
    { const beta = M.beltAt(M.T(s, 'belt')), T1 = M.holdOf(beta), zOf = a => -zSpan / 2 + zSpan * a / (3 * Math.PI);
      const loadTop = V(X4 + R, 0.8, -zSpan / 2);
      load.position.set(X4 + R, 0.45, -zSpan / 2);
      for (let i = 0; i <= NA4; i++) pts[i].copy(loadTop).lerp(V(X4 + R, C4.y, -zSpan / 2), i / NA4);
      for (let i = 1; i <= NW; i++) { const a = beta * i / NW; pts[NA4 + i].set(C4.x + R * Math.cos(a), C4.y + R * Math.sin(a), zOf(a)); }
      const e = V(C4.x + R * Math.cos(beta), C4.y + R * Math.sin(beta), zOf(beta)), dir = V(-Math.sin(beta), Math.cos(beta), 0), out = 1.3;
      for (let i = 1; i <= NO; i++) pts[NA4 + NW + i].copy(e).addScaledVector(dir, out * i / NO);
      ropeGeo.update(pts);
      const endP = e.clone().addScaledVector(dir, out); hand.position.copy(endP);
      setArrow(T2a, V(X4 + R + 0.25, 1.9, 0.3), V(0, -M.BELT.T2 * S4, 0));
      setArrow(T1a, endP.clone().addScaledVector(dir, 0.08), dir.clone().multiplyScalar(Math.max(T1 * S4, 0.12))); }
  }

  return { update, labels };
}
