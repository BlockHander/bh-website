// The figure: seven scenes along +x. A wrench on a bolt; a force on a bracket split into components with their own
// moment arms; a force at the end of a bent pipe and its moment vector r × F; a push on a door and the part of its
// moment about the hinge line; two hands on a steering wheel (a couple); loads on a beam reduced to one force; a
// triangular load gathered into its resultant.
// Colour code: ink = the given forces and bodies; red = the moment or resultant being found; blue = components,
// position vectors and moment arms.
import * as THREE from 'three';
import { part, box, lines, setArrow, shadeMat, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { force, tipOf, midOf, member, joint, wall, pinSupport, rollerSupport, momentArrow, setMoment, distLoad, dimLine, setArrowTo } from '../statics.js';
import * as M from './model.js';

export const STATIONS = { wrench: 0, varignon: 12, cross: 24, axis: 36, couple: 48, equiv: 60, distributed: 74 };
const rad = d => d * Math.PI / 180;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const label = (cls, html, at) => labels.push({ cls, html, at });
  const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
  const W3 = (p, s = 1) => V(...M.W3(p, s));
  const seg = () => { const l = lines(root, [], COLOR.blue); l.geometry.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(12), 3)); return l; };
  const setSeg = (l, ...pts) => { const a = l.geometry.attributes.position; a.array.fill(0); a.array.set(pts.flatMap(p => p.toArray())); a.needsUpdate = true; };
  const axes3 = (O, L = 1.0) => { const ax = []; for (const d of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) { const e = W3(d, L); ax.push(O.x, O.y, O.z, O.x + e.x, O.y + e.y, O.z + e.z); } lines(root, ax, COLOR.axis);
    for (const [n, d] of [['x', [1, 0, 0]], ['y', [0, 1, 0]], ['z', [0, 0, 1]]]) label('tick', n, () => O.clone().add(W3(d, L + 0.12))); };

  // ---------- opener: a wrench on a bolt ----------
  const X0 = STATIONS.wrench, O0 = V(X0 - 1.2, 1.2, 0), WS = 10;   // drawn 10× life size
  const g0 = asm('wrench', root, { title: "Una llave sobre un tornillo", sub: "M = F d" });
  part(g0, new THREE.CylinderGeometry(0.22, 0.22, 0.2, 6).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', pos: O0.toArray(), name: "Cabeza del tornillo" });
  part(g0, box(0.3, 1.6, 0.6, 0.02), { pal: 'base', tone: 'lo', pos: [O0.x, O0.y, -0.45], name: "Placa" });
  part(g0, new THREE.TorusGeometry(0.3, 0.09, 12, 6).rotateZ(Math.PI / 6), { tone: 'hi', pos: [O0.x, O0.y, 0.05], name: "Llave" });
  part(g0, box(M.WR.r * WS - 0.2, 0.16, 0.08, 0.04), { tone: 'hi', pos: [O0.x + M.WR.r * WS / 2 + 0.15, O0.y, 0.05], name: "Llave" });
  const A0 = O0.clone().add(V(M.WR.r * WS, 0, 0.1));
  const F0 = force(g0, 'ink', { name: "Fuerza F" }), M0 = momentArrow(g0, 'red', { r: 0.55, name: "Momento respecto al tornillo" }); M0.position.copy(O0).add(V(0, 0, 0.2));
  const line0 = lines(root, [], COLOR.lo); line0.geometry.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(6), 3));
  const arm0 = seg();
  label('vec', "<b>F</b> = 80 N", () => tipOf(F0)); label("vec red", "<i>M</i><sub>O</sub>", () => O0.clone().add(V(-0.75, 0.55, 0.2)));
  let d0 = V(); label("vec blue", "<i>d</i>", () => d0);
  label('tick', "0.25 m", () => O0.clone().add(V(1.25, -0.35, 0))); dimLine(root, O0, A0.clone().setZ(0), V(0, -0.5, 0));
  label('mark', 'O', () => O0.clone().add(V(-0.1, -0.45, 0.2)));

  // ---------- 3.1 a force on a bracket and its components ----------
  const X1 = STATIONS.varignon, O1 = V(X1 - 1.4, 0.6, 0), VS = 4, VR = M.VAR, K1 = 1 / 250;
  const g1 = asm('varignon', root, { title: "Una fuerza sobre una ménsula", sub: "el momento de una fuerza es la suma de los momentos de sus componentes" });
  pinSupport(g1, O1);
  const A1 = O1.clone().add(V(VR.x * VS, VR.y * VS, 0));
  { const sh = new THREE.Shape(); sh.moveTo(-0.15, -0.15); sh.lineTo(VR.x * VS + 0.15, -0.15); sh.lineTo(VR.x * VS + 0.15, VR.y * VS + 0.15); sh.lineTo(VR.x * VS - 0.3, VR.y * VS + 0.15); sh.lineTo(-0.15, 0.3); sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: false }); geo.translate(O1.x, O1.y, -0.12);
    part(g1, geo, { pal: 'base', tone: 'mid', name: "Soporte" }); }
  joint(g1, A1, { r: 0.06, name: "Punto A" });
  const F1 = force(g1, 'ink', { name: "Fuerza F" }), F1x = force(g1, 'blue', { name: "Componente Fx" }), F1y = force(g1, 'blue', { name: "Componente Fy" });
  const M1 = momentArrow(g1, 'red', { r: 0.45, name: "Momento respecto a O" }); M1.position.copy(O1).add(V(0, 0, 0.2));
  const armX = seg(), armY = seg();
  label('vec', "<b>F</b> = 500 N", () => tipOf(F1)); label("vec blue", "<i>F</i><sub>x</sub>", () => tipOf(F1x)); label("vec blue", "<i>F</i><sub>y</sub>", () => tipOf(F1y));
  label('mark', 'O', () => O1.clone().add(V(-0.35, 0.1, 0.2))); label('mark', 'A', () => A1.clone().add(V(0.2, -0.25, 0.1)));
  label('tick', "0.6 m", () => O1.clone().add(V(VR.x * VS / 2, -0.75, 0))); label('tick', "0.2 m", () => A1.clone().add(V(0.7, -VR.y * VS / 2, 0)));
  dimLine(root, O1, O1.clone().add(V(VR.x * VS, 0, 0)), V(0, -0.55, 0)); dimLine(root, A1.clone().add(V(0, -VR.y * VS, 0)), A1, V(0.5, 0, 0));
  label("vec red", "<i>M</i><sub>O</sub>", () => O1.clone().add(V(-0.6, 0.55, 0.2)));

  // ---------- 3.2 the cross product: a force on a bent pipe ----------
  const X2 = STATIONS.cross, O2 = V(X2 - 1.0, 0.4, 0.3), PS = 4, CR = M.CR, K2 = 1 / 250;
  const g2 = asm('cross', root, { title: "Una fuerza sobre un tubo doblado", sub: "M_O = r × F" });
  part(g2, new THREE.CylinderGeometry(0.3, 0.3, 0.08, 32).rotateZ(Math.PI / 2), { pal: 'base', tone: 'lo', pos: [O2.x - 0.04, O2.y, O2.z], name: "Brida de pared" });
  const pts2 = [[0, 0, 0], [CR.r[0], 0, 0], [CR.r[0], CR.r[1], 0], CR.r].map(p => O2.clone().add(W3(p, PS)));
  for (let i = 0; i < 3; i++) member(g2, pts2[i], pts2[i + 1], { r: 0.07, pal: 'base', name: "Tubería" });
  for (let i = 1; i < 3; i++) part(g2, new THREE.SphereGeometry(0.07, 16, 12), { pal: 'base', tone: 'mid', pos: pts2[i].toArray(), name: "Tubería" });
  axes3(O2, 1.3);
  const A2 = pts2[3], R2 = force(g2, 'blue', { small: true, name: "Vector de posición r" }), F2 = force(g2, 'ink', { name: "Fuerza F" }), M2 = force(g2, 'red', { name: "Momento M_O" });
  label('vec', "<b>F</b>", () => tipOf(F2)); label("vec blue", "<b>r</b>", () => midOf(R2, V(0, 0.2, 0))); label("vec red", "<b>M</b><sub>O</sub>", () => tipOf(M2));
  label('mark', 'O', () => O2.clone().add(V(-0.2, -0.3, 0))); label('mark', 'A', () => A2.clone().add(V(0.2, 0.15, 0)));

  // ---------- 3.3 a moment about an axis: a push on a door ----------
  const X3 = STATIONS.axis, O3 = V(X3 - 0.9, 0, 0.2), DS = 1.6, AXm = M.AX, K3 = 1 / 110;
  const g3 = asm('axis', root, { title: "Un empujón sobre una puerta", sub: "solo la parte de M_O a lo largo de la línea de las bisagras la hace girar" });
  part(root, box(4.2, 0.04, 3.2, 0.01), { tone: 'faint', pal: 'board', pos: [X3, -0.02, -0.4], name: "Piso" });
  part(g3, box(1.0 * DS, 2.0 * DS, 0.05, 0.02), { pal: 'board', tone: 'mid', pos: [O3.x + 0.5 * DS, O3.y + 1.0 * DS, O3.z], name: "Puerta", mat: shadeMat('board', { opacity: 0.85 }) });
  part(g3, new THREE.CylinderGeometry(0.04, 0.04, 0.25, 12).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', pos: O3.clone().add(W3(AXm.r, DS)).toArray(), name: "Manija" });
  for (const z of [0.25, 1.75]) part(g3, new THREE.CylinderGeometry(0.06, 0.06, 0.22, 16), { pal: 'dark', tone: 'mid', pos: [O3.x, O3.y + z * DS, O3.z], name: "Bisagras" });
  lines(root, [O3.x, -0.1, O3.z, O3.x, 3.6, O3.z], COLOR.axis);   // the hinge line
  label('tick', "línea de las bisagras (<i>z</i>)", () => V(O3.x - 0.1, 3.8, O3.z));
  const H3 = O3.clone().add(W3(AXm.r, DS));
  const F3 = force(g3, 'ink', { name: "Empujón F" }), F3x = force(g3, 'blue', { small: true, name: "Fx: hacia la bisagra" }), F3y = force(g3, 'red', { name: "Fy: perpendicular a la puerta" }), F3z = force(g3, 'blue', { small: true, name: "Fz: a lo largo de la bisagra" });
  const M3 = momentArrow(g3, 'red', { r: 0.5, name: "Momento respecto a la línea de las bisagras" }); M3.position.set(O3.x, H3.y, O3.z); M3.rotation.x = -Math.PI / 2;
  label('vec', "<b>F</b>", () => tipOf(F3)); label("vec blue", "<i>F</i><sub>x</sub>", () => tipOf(F3x)); label("vec red", "<i>F</i><sub>y</sub>", () => tipOf(F3y)); label("vec blue", "<i>F</i><sub>z</sub>", () => tipOf(F3z));
  label("vec red", "<i>M</i><sub>z</sub>", () => V(O3.x - 0.7, H3.y + 0.15, O3.z + 0.3));
  axes3(V(X3 + 1.4, 0.02, 1.0), 0.7);

  // ---------- 3.4 a couple: hands on a steering wheel ----------
  const X4 = STATIONS.couple, O4 = V(X4, 1.6, 0), RW = M.CPL.D / 2 * 6;   // drawn 6× life size
  const g4 = asm('couple', root, { title: "Dos manos en un volante", sub: "un par: M = F d, igual respecto a cualquier punto" });
  part(g4, new THREE.TorusGeometry(RW, 0.07, 14, 64), { tone: 'hi', pos: O4.toArray(), name: "Volante" });
  part(g4, new THREE.CylinderGeometry(0.22, 0.22, 0.16, 32).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', pos: O4.toArray(), name: "Cubo" });
  for (const a of [0, 120, 240]) member(g4, O4, O4.clone().add(V(RW * Math.cos(rad(a - 90)), RW * Math.sin(rad(a - 90)), 0)), { r: 0.04, pal: 'base', name: "Rayos" });
  const hA = force(g4, 'ink', { name: "Mano izquierda" }), hB = force(g4, 'ink', { name: "Mano derecha" });
  const M4 = momentArrow(g4, 'red', { r: 0.42, name: "El par" }); M4.position.copy(O4).add(V(0, 0, 0.2));
  const dia = lines(root, [], COLOR.blue); dia.geometry.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(6), 3));
  label('vec', "<b>F</b>", () => tipOf(hA)); label('vec', "−<b>F</b>", () => tipOf(hB)); label("vec red", "<i>M</i> = <i>Fd</i>", () => O4.clone().add(V(0.55, 0.45, 0.2)));
  label('tick', `<i>d</i> = ${M.CPL.D} m`, () => O4.clone().add(V(0, -RW - 0.45, 0)));

  // ---------- 3.5 an equivalent system: three loads on a beam ----------
  const X5 = STATIONS.equiv, O5 = V(X5 - 3, 1.0, 0), KN5 = 0.22;
  const g5 = asm('equiv', root, { title: "Tres cargas sobre una viga", sub: "una fuerza y un par en O, o una fuerza sola" });
  wall(root, O5, { h: 1.4 });
  part(g5, box(M.EQ.L, 0.3, 0.4, 0.03), { tone: 'hi', pos: [O5.x + M.EQ.L / 2, O5.y, 0], name: "Viga" });
  const L5 = M.EQ.loads.map(l => force(g5, 'ink', { name: `Carga de ${f(Math.abs(l.P), 0)} kN` }));
  M.EQ.loads.forEach((l, i) => label('vec', `${f(Math.abs(l.P), 0)} kN`, () => L5[i].visible ? (l.P < 0 ? L5[i].position.clone().add(V(0.2, 0.1, 0)) : tipOf(L5[i])) : null));
  const FR5 = force(g5, 'red', { name: "Resultante F_R" }), MR5 = momentArrow(g5, 'red', { r: 0.5, name: "Par M_O" }); MR5.position.copy(O5).add(V(0, 0, 0.3));
  label("vec red", "<i>F</i><sub>R</sub> = 8 kN", () => FR5.visible ? FR5.position.clone().add(V(0.25, 0.1, 0)) : null);
  label("vec red", "<i>M</i><sub>O</sub>", () => MR5.visible ? O5.clone().add(V(-0.3, 0.8, 0.3)) : null);
  label('mark', 'O', () => O5.clone().add(V(0.15, -0.4, 0.25)));
  for (let x = 0; x <= M.EQ.L; x++) label('tick', `${x}`, () => O5.clone().add(V(x, -0.42, 0.25)));
  label('tick', 'm', () => O5.clone().add(V(M.EQ.L + 0.35, -0.42, 0.25)));

  // ---------- 3.6 a triangular distributed load ----------
  const X6 = STATIONS.distributed, O6 = V(X6 - M.DL.L / 2, 0.9, 0), KW = 0.25, KF = 0.15;
  const g6 = asm('distributed', root, { title: "Una carga triangular", sub: "su resultante es su área, en su centroide" });
  part(g6, box(M.DL.L + 0.3, 0.25, 0.4, 0.03), { tone: 'hi', pos: [O6.x + M.DL.L / 2, O6.y, 0], name: "Viga" });
  pinSupport(g6, O6.clone().add(V(0, -0.125, 0))); rollerSupport(g6, O6.clone().add(V(M.DL.L, -0.125, 0)));
  const DLd = distLoad(g6, { x0: O6.x, x1: O6.x + M.DL.L, y: O6.y + 0.13, n: 15, k: KW, name: "Carga distribuida" });
  const sh6 = new THREE.Shape(); sh6.moveTo(0, 0); sh6.lineTo(M.DL.L, 0); sh6.lineTo(M.DL.L, M.DL.w0 * KW); sh6.closePath();
  const tri6 = new THREE.Mesh(new THREE.ShapeGeometry(sh6), shadeMat('dark', { opacity: 0.18 }).clone()); tri6.position.set(O6.x, O6.y + 0.13, -0.05); tri6.userData = { noEdge: true }; root.add(tri6);
  const R6 = force(g6, 'red', { name: "Resultante" });
  label('vec', `<i>w</i><sub>0</sub> = ${M.DL.w0} kN/m`, () => O6.clone().add(V(M.DL.L + 0.2, 0.13 + M.DL.w0 * KW + 0.2, 0)));
  label("vec red", "<i>F</i><sub>R</sub> = 13.5 kN", () => R6.visible ? R6.position.clone().add(V(0.25, 0.05, 0.1)) : null);
  dimLine(root, O6, O6.clone().add(V(M.DL.xbar, 0, 0)), V(0, -0.85, 0)); label('tick', `<i>x̄</i> = ${M.DL.xbar} m`, () => O6.clone().add(V(M.DL.xbar / 2, -1.05, 0)));

  // ---------- per frame ----------
  function update(s) {
    // wrench: the force turns toward the handle; the moment arm, and the moment, shrink
    { const w = M.wrenchAt(M.T(s, 'wrench')), u = V(Math.cos(rad(w.th)), Math.sin(rad(w.th)), 0);
      setArrow(F0, A0, u.clone().multiplyScalar(M.WR.F / 50));
      setMoment(M0, w.M, { scale: 12 });
      const far = A0.clone().addScaledVector(u, -4), near = A0.clone().addScaledVector(u, 2);
      const a = line0.geometry.attributes.position; a.array.set([...far.toArray(), ...near.toArray()]); a.needsUpdate = true;
      const foot = A0.clone().addScaledVector(u, O0.clone().sub(A0).dot(u)).setZ(0.1);
      setSeg(arm0, O0.clone().setZ(0.1), foot); d0 = O0.clone().lerp(foot, 0.5).add(V(-0.15, 0.15, 0.1)); }

    // bracket: F splits into its components; each one's arm to O is drawn
    { const p = M.varAt(M.T(s, 'varignon'));
      setArrow(F1, A1.clone().setZ(0.1), V(VR.Fx * K1, VR.Fy * K1, 0), 1 - 0.5 * p.split);
      setArrow(F1x, A1.clone().setZ(0.14), V(VR.Fx * K1 * p.split, 0, 0), p.split > 0.02 ? 1 : 0);
      setArrow(F1y, A1.clone().setZ(0.14), V(0, VR.Fy * K1 * p.split, 0), p.split > 0.02 ? 1 : 0);
      setSeg(armY, O1.clone().setZ(0.12), O1.clone().add(V(VR.x * VS, 0, 0.12))); setSeg(armX, O1.clone().setZ(0.12), O1.clone().add(V(0, VR.y * VS, 0.12)));
      armX.visible = armY.visible = p.arms > 0.5;
      setMoment(M1, VR.M, { scale: 1.5 }); }

    // bent pipe: r runs from O to A, then the moment vector grows out of O, square to both r and F
    { const p = M.crossAt(M.T(s, 'cross'));
      setArrow(R2, O2.clone(), A2.clone().sub(O2).multiplyScalar(Math.max(p.r, 0.001)), p.r > 0.02 ? 1 : 0);
      setArrow(F2, A2, W3(CR.F, K2));
      setArrow(M2, O2.clone(), W3(CR.M, 1 / 150 * Math.max(p.M, 0.001)), p.M > 0.02 ? 1 : 0); }

    // door: the push splits; only F_y (across the door) has a moment about the hinge line
    { const p = M.axisAt(M.T(s, 'axis')), F = AXm.F;
      setArrow(F3, H3.clone().add(V(0, 0, 0.12)), W3(F, K3), 1 - 0.5 * p.split);
      setArrow(F3x, H3.clone().add(V(0, 0, 0.14)), W3([F[0] * K3 * p.split, 0, 0]), p.split > 0.02 ? 1 : 0);
      setArrow(F3y, H3.clone().add(V(0, 0, 0.14)), W3([0, F[1] * K3 * p.split, 0]), p.split > 0.02 ? 1 : 0);
      setArrow(F3z, H3.clone().add(V(0, 0, 0.14)), W3([0, 0, F[2] * K3 * p.split]), p.split > 0.02 ? 1 : 0);
      setMoment(M3, AXm.Ma * Math.max(p.turn, 0.001), { scale: 1.3, start: -90 }); }

    // steering wheel: the hands go round; the couple's moment never changes
    { const a = rad(M.coupleAngle(M.T(s, 'couple'))), e = V(Math.cos(a), Math.sin(a), 0), t = V(-Math.sin(a), Math.cos(a), 0);
      const PA = O4.clone().addScaledVector(e, RW).add(V(0, 0, 0.12)), PB = O4.clone().addScaledVector(e, -RW).add(V(0, 0, 0.12));
      setArrow(hA, PA, t.clone().multiplyScalar(M.CPL.F / 40)); setArrow(hB, PB, t.clone().multiplyScalar(-M.CPL.F / 40));
      setMoment(M4, M.CPL.M, { scale: 14 });
      const da = dia.geometry.attributes.position; da.array.set([...PA.toArray(), ...PB.toArray()]); da.needsUpdate = true; }

    // beam: the three loads fade into one force and one couple at O, then the force slides to where it needs no couple
    { const p = M.equivAt(M.T(s, 'equiv')), EQ = M.EQ;
      EQ.loads.forEach((l, i) => { const at = O5.clone().add(V(l.x, l.P < 0 ? 0.15 : -0.15, 0.25)); const v = V(0, l.P * KN5, 0);
        setArrowTo(L5[i], at, v, 1 - p.merge); });
      const xR = EQ.d * p.move, top = O5.clone().add(V(xR, 0.15, 0.3));
      setArrowTo(FR5, top, V(0, EQ.FR * KN5, 0), p.merge > 0.02 ? 1 : 0);
      setMoment(MR5, EQ.MO * (1 - p.move), { scale: 12 }); MR5.visible = MR5.visible && p.merge > 0.02; }

    // triangular load: the arrows gather into one resultant at the centroid
    { const p = M.distAt(M.T(s, 'distributed'));
      DLd.set(x => M.wAt(x - O6.x), 1 - p.gather); tri6.material.uniforms.uOpacity.value = 0.18 * (1 - 0.6 * p.gather);
      setArrowTo(R6, O6.clone().add(V(M.DL.xbar, 0.13, 0.25)), V(0, -M.DL.F * KF, 0), p.gather > 0.02 ? 1 : 0); }
  }

  return { update, labels };
}
