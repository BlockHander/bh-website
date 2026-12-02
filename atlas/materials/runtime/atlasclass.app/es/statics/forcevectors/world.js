// The figure: seven scenes along +x, one per page. An eyebolt pulled by one force, then by two (the parallelogram
// law); a force split into components on graph paper; three forces added tip to tail on a gusset plate; a force in
// 3D with its box of components; a guy cable from a pole to its anchor; a force projected onto a pipe.
// Colour code: ink = the given forces; red = the resultant (what the page solves for); blue = components.
import * as THREE from 'three';
import { part, box, lines, setArrow, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { force, tipOf, midOf, member, angleArc, dimLine } from '../statics.js';
import * as M from './model.js';

export const STATIONS = { eyebolt: 0, parallelogram: 12, components: 24, sum: 36, cartesian: 50, cable: 64, dot: 78 };
export const N2M = 1 / 250;      // 2D scenes: arrow metres per newton
export const N3 = 1 / 400;       // 3D scenes: arrow metres per newton
export const S3 = 0.4;           // the pole scene: world metres per metre
export const N5 = 1 / 1100;      // the pole scene: arrow metres per newton

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const label = (cls, html, at) => labels.push({ cls, html, at });
  const f0 = x => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(0);
  const W3 = (p, s = 1) => V(...M.W3(p, s));

  // faint graph-paper wall behind the 2D scenes (they lie in the x–y plane, facing the reader)
  const paper = (x0, x1, y0, y1, z = -0.35) => {
    part(root, box(x1 - x0, y1 - y0, 0.04, 0.01), { tone: 'faint', pal: 'board', pos: [(x0 + x1) / 2, (y0 + y1) / 2, z - 0.03], name: "Papel milimétrico" });
    const g = [];
    for (let x = Math.ceil(x0 * 2) / 2; x <= x1; x += 0.5) g.push(x, y0, z, x, y1, z);
    for (let y = Math.ceil(y0 * 2) / 2; y <= y1; y += 0.5) g.push(x0, y, z, x1, y, z);
    lines(root, g, COLOR.grid);
  };
  const axes2 = (O, L = 2.4, z = -0.3) => lines(root, [O.x - 0.3, O.y, z, O.x + L, O.y, z, O.x, O.y - 0.3, z, O.x, O.y + L, z], COLOR.axis);
  const at2 = (O, [x, y]) => V(O.x + x * N2M, O.y + y * N2M, 0);
  // an eyebolt screwed into a block: the point every force acts at
  const eyebolt = (g, O, name = "Tornillo de ojo") => {
    part(g, box(1.6, 0.5, 0.8, 0.03), { pal: 'base', tone: 'mid', pos: [O.x, O.y - 0.55, 0], name: "Bloque" });
    part(g, new THREE.CylinderGeometry(0.05, 0.05, 0.4, 16), { tone: 'hi', pos: [O.x, O.y - 0.27, 0], name });
    part(g, new THREE.TorusGeometry(0.12, 0.035, 12, 32), { tone: 'hi', pos: [O.x, O.y, 0], name });
  };

  // ---------- opener: one force, its direction swinging ----------
  const X0 = STATIONS.eyebolt, O0 = V(X0, 0.6, 0);
  paper(X0 - 2.6, X0 + 2.6, -0.3, 3.0); axes2(O0);
  const g0 = asm('eyebolt', root, { title: "Una fuerza sobre un tornillo de ojo", sub: "magnitud, dirección, punto de aplicación" });
  eyebolt(g0, O0);
  const F0 = force(g0, 'ink');
  label('vec', "<b>F</b>", () => tipOf(F0));
  label('tick', 'x', () => V(O0.x + 2.5, O0.y, -0.3)); label('tick', 'y', () => V(O0.x, O0.y + 2.5, -0.3));
  let arc0 = null;

  // ---------- 1.1 parallelogram law ----------
  const X1 = STATIONS.parallelogram, O1 = V(X1 - 1.2, 0.6, 0), P = M.PAR;
  paper(X1 - 3.2, X1 + 3.2, -0.3, 3.4); axes2(O1, 3.0);
  const g1 = asm('parallelogram', root, { title: "Dos fuerzas, una resultante", sub: "la ley del paralelogramo" });
  eyebolt(g1, O1);
  const v1 = M.polar(P.F1, P.a1), v2 = M.polar(P.F2, P.a2), vR = [v1[0] + v2[0], v1[1] + v2[1]];
  const A1 = force(g1, 'ink'), A2 = force(g1, 'ink'), AR = force(g1, 'red', { name: "Resultante" });
  const ghost2 = force(g1, 'dark', { small: true, name: "F₂ movida de punta a cola" });
  label('vec', "<b>F</b><sub>1</sub>", () => midOf(A1, V(0.1, -0.25, 0))); label('vec', "<b>F</b><sub>2</sub>", () => midOf(A2, V(-0.3, 0, 0)));
  label("vec red", "<b>F</b><sub>R</sub>", () => tipOf(AR));
  const gramLines = lines(root, [], COLOR.lo); gramLines.geometry.setAttribute('position', new THREE.Float32BufferAttribute([
    ...at2(O1, v1).toArray(), ...at2(O1, vR).toArray(), ...at2(O1, v2).toArray(), ...at2(O1, vR).toArray()], 3));
  angleArc(root, O1, V(Math.cos(P.a1 * Math.PI / 180), Math.sin(P.a1 * Math.PI / 180), 0), V(Math.cos(P.a2 * Math.PI / 180), Math.sin(P.a2 * Math.PI / 180), 0), 0.55);
  label('tick', `${P.between}°`, () => O1.clone().add(V(0.25, 0.68, 0)));

  // ---------- 1.2 components ----------
  const X2 = STATIONS.components, O2 = V(X2 - 1.0, 0.6, 0), C = M.CMP;
  paper(X2 - 2.4, X2 + 2.4, -0.3, 2.8); axes2(O2, 2.2);
  const g2 = asm('components', root, { title: "Una fuerza y sus componentes", sub: "F = Fx i + Fy j" });
  const Fv = M.polar(C.F, C.a);
  const AF = force(g2, 'ink'), AX = force(g2, 'blue'), AY = force(g2, 'blue'), AS = force(g2, 'red', { name: "Suma de componentes" });
  part(g2, new THREE.SphereGeometry(0.07, 16, 12), { tone: 'hi', pal: 'ink', pos: O2.toArray(), name: "Partícula" });
  label('vec', "<b>F</b> = 500 N", () => midOf(AF, V(-0.55, 0.25, 0)));
  label("vec blue", `<i>F</i><sub>x</sub> = ${f0(C.Fx)} N`, () => midOf(AX, V(0, -0.28, 0)));
  label("vec blue", `<i>F</i><sub>y</sub> = ${f0(C.Fy)} N`, () => AY.visible ? AY.localToWorld(V(0, AY.userData.arrow.shaft.scale.y / 2, 0)).add(V(0.62, 0, 0)) : null);
  // the slope triangle drawn beside the arrow: 4 across, 3 up
  { const k = 0.18, b = V(O2.x + 0.4, O2.y + 1.5, 0);
    lines(root, [b.x, b.y, 0, b.x + 4 * k, b.y, 0, b.x + 4 * k, b.y, 0, b.x + 4 * k, b.y + 3 * k, 0, b.x, b.y, 0, b.x + 4 * k, b.y + 3 * k, 0], COLOR.ink);
    label('tick', '4', () => V(b.x + 2 * k, b.y - 0.14, 0)); label('tick', '3', () => V(b.x + 4 * k + 0.12, b.y + 1.5 * k, 0)); label('tick', '5', () => V(b.x + 1.5 * k, b.y + 2.4 * k, 0)); }

  // ---------- 1.3 three forces added tip to tail ----------
  const X3 = STATIONS.sum, O3 = V(X3 - 1.4, 1.0, 0);
  paper(X3 - 3.0, X3 + 3.0, -0.4, 3.0); axes2(O3, 2.6);
  const g3 = asm('sum', root, { title: "Tres fuerzas sobre una placa de unión", sub: "suma las partes en x, suma las partes en y" });
  { const sh = new THREE.Shape(); sh.moveTo(-0.5, -0.35); sh.lineTo(0.55, -0.35); sh.lineTo(0.2, 0.45); sh.lineTo(-0.45, 0.3); sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: false }); geo.translate(O3.x, O3.y, -0.1);
    part(g3, geo, { pal: 'base', tone: 'mid', name: "Placa de unión" }); }
  const S3a = M.SUM.map(s => force(g3, 'ink', { name: `Fuerza ${s.name.replace(/<[^>]+>/g, '')}` }));
  const S3m = M.SUM.map(() => force(g3, 'dark', { small: true, name: "Movida de punta a cola" }));
  const S3R = force(g3, 'red', { name: "Resultante" });
  M.SUM.forEach((s, i) => label('vec', `<b>F</b><sub>${i + 1}</sub>`, () => tipOf(S3a[i])));
  label("vec red", "<b>F</b><sub>R</sub>", () => midOf(S3R, V(0, -0.3, 0)));

  // ---------- 1.4 a force in 3D and its box ----------
  const X4 = STATIONS.cartesian, O4 = V(X4, 0.3, 0), CA = M.CART;
  const g4 = asm('cartesian', root, { title: "Una fuerza en tres dimensiones", sub: "F = Fx i + Fy j + Fz k" });
  { const L = 2.0, ax = []; for (const d of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) { const e = W3(d, L); ax.push(O4.x, O4.y, O4.z, O4.x + e.x, O4.y + e.y, O4.z + e.z); }
    lines(root, ax, COLOR.axis);
    label('tick', 'x', () => O4.clone().add(W3([1, 0, 0], 2.15))); label('tick', 'y', () => O4.clone().add(W3([0, 1, 0], 2.15))); label('tick', 'z', () => O4.clone().add(W3([0, 0, 1], 2.15))); }
  const fx = CA.Fx * N3, fy = CA.Fy * N3, fz = CA.Fz * N3;
  const C4F = force(g4, 'red', { name: "Fuerza F" }), C4x = force(g4, 'blue'), C4y = force(g4, 'blue'), C4z = force(g4, 'blue');
  // the box the components span, as faint edges
  { const c = (x, y, z) => O4.clone().add(W3([x, y, z])), e = [];
    const pts = [[0, 0, 0], [fx, 0, 0], [fx, fy, 0], [0, fy, 0], [0, 0, fz], [fx, 0, fz], [fx, fy, fz], [0, fy, fz]];
    for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]) e.push(...c(...pts[a]).toArray(), ...c(...pts[b]).toArray());
    lines(root, e, COLOR.lo); }
  label("vec red", "<b>F</b> = 900 N", () => tipOf(C4F));
  label("vec blue", "<i>F</i><sub>x</sub>", () => tipOf(C4x)); label("vec blue", "<i>F</i><sub>y</sub>", () => tipOf(C4y)); label("vec blue", "<i>F</i><sub>z</sub>", () => tipOf(C4z));

  // ---------- 1.5 a guy cable from a pole top to its anchor ----------
  const X5 = STATIONS.cable, O5 = V(X5 - 0.8, 0, 0.6), PL = M.POLE;
  part(root, box(4.4, 0.04, 4.4, 0.01), { tone: 'faint', pal: 'board', pos: [X5, -0.02, -0.4], name: "Suelo" });
  const g5 = asm('cable', root, { title: "Un cable tensor", sub: "una fuerza a lo largo de una línea: F = F u" });
  const A5 = O5.clone().add(W3(PL.A, S3)), B5 = O5.clone().add(W3(PL.B, S3));
  member(g5, O5, A5, { r: 0.07, pal: 'base', name: "Mástil" });
  member(g5, A5, B5, { r: 0.014, pal: 'ink', tone: 'hi', name: "Cable AB" });
  part(g5, box(0.24, 0.08, 0.24, 0.02), { pal: 'dark', tone: 'mid', pos: [B5.x, 0.04, B5.z], name: "Anclaje B" });
  { const ax = []; for (const d of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) { const e = W3(d, 1.0); ax.push(O5.x, O5.y, O5.z, O5.x + e.x, O5.y + e.y, O5.z + e.z); } lines(root, ax, COLOR.axis); }
  const R5 = force(g5, 'blue', { small: true, name: "Vector de posición r_AB" }), F5 = force(g5, 'red', { name: "Fuerza del cable sobre el poste" });
  label('mark', 'A', () => A5.clone().add(V(-0.25, 0.15, 0))); label('mark', 'B', () => B5.clone().add(V(0.2, 0.12, 0)));
  label("vec blue", "<b>r</b><sub>AB</sub>", () => midOf(R5, V(0.25, 0.1, 0)));
  label("vec red", "<b>F</b>", () => tipOf(F5));
  label('tick', 'x', () => O5.clone().add(W3([1.1, 0, 0]))); label('tick', 'y', () => O5.clone().add(W3([0, 1.1, 0]))); label('tick', 'z', () => O5.clone().add(W3([0, 0, 1.1])));
  dimLine(root, O5, A5, V(-0.35, 0, 0)); label('tick', "7 m", () => O5.clone().add(V(-0.7, 1.4, 0)));

  // ---------- 1.6 the dot product: a force on a pipe ----------
  const X6 = STATIONS.dot, O6 = V(X6 - 0.6, 0.2, 0.4), D = M.DOT;
  const g6 = asm('dot', root, { title: "Una fuerza sobre un tubo", sub: "su parte a lo largo del tubo, F · u" });
  const uW = W3(D.uh), pipeEnd = O6.clone().addScaledVector(uW, 3.0);
  member(g6, O6, pipeEnd, { r: 0.07, pal: 'base', name: "Tubería" });
  { const ax = []; for (const d of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) { const e = W3(d, 1.0); ax.push(O6.x, O6.y, O6.z, O6.x + e.x, O6.y + e.y, O6.z + e.z); } lines(root, ax, COLOR.axis); }
  const tipPt = O6.clone().addScaledVector(uW, 1.8);   // where the force is applied, partway along the pipe
  const D6F = force(g6, 'ink', { name: "Fuerza F" }), D6p = force(g6, 'red', { name: "Parte a lo largo del tubo" }), D6q = force(g6, 'blue', { small: true, name: "Parte transversal al tubo" });
  const dropLine = lines(root, [], COLOR.lo); dropLine.geometry.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(6), 3));
  label('vec', "<b>F</b> = 700 N", () => tipOf(D6F));
  label("vec red", "<i>F</i><sub>∥</sub>", () => tipOf(D6p)); label("vec blue", "<i>F</i><sub>⊥</sub>", () => midOf(D6q, V(0.2, 0, 0)));
  label('mark', "<b>u</b>", () => pipeEnd.clone().add(V(0.15, 0.15, 0)));
  label('tick', 'x', () => O6.clone().add(W3([1.1, 0, 0]))); label('tick', 'y', () => O6.clone().add(W3([0, 1.1, 0]))); label('tick', 'z', () => O6.clone().add(W3([0, 0, 1.1])));

  // ---------- per frame ----------
  function update(s) {
    // opener: the force swings; its angle arc is redrawn from +x
    { const a = M.eyeAt(M.T(s, 'eyebolt')); const [x, y] = M.polar(M.EYE.F, a);
      setArrow(F0, O0, V(x * N2M, y * N2M, 0));
      if (arc0) { root.remove(arc0); arc0.geometry.dispose(); }
      arc0 = angleArc(root, O0.clone().setZ(0.01), V(1, 0, 0), V(x, y, 0).normalize(), 0.5); }

    // parallelogram: F2 slides onto F1's tip, R grows, the parallelogram closes
    { const p = M.parAt(M.T(s, 'parallelogram'));
      setArrow(A1, O1, at2(O1, v1).sub(O1)); setArrow(A2, O1, at2(O1, v2).sub(O1));
      setArrow(ghost2, O1.clone().lerp(at2(O1, v1), p.slide), at2(O1, v2).sub(O1), p.slide > 0.02 ? 1 : 0);
      setArrow(AR, O1, at2(O1, vR).sub(O1).multiplyScalar(Math.max(p.grow, 0.001)), p.grow > 0.02 ? 1 : 0);
      gramLines.visible = p.gram > 0.5; }

    // components: Fx along x, then Fy up from its tip; their sum lights red over F
    { const c = M.cmpAt(M.T(s, 'components'));
      setArrow(AF, O2, at2(O2, Fv).sub(O2));
      setArrow(AX, O2, V(C.Fx * N2M * c.x, 0, 0.02), c.x > 0.02 ? 1 : 0);
      setArrow(AY, O2.clone().add(V(C.Fx * N2M * c.x, 0, 0.02)), V(0, C.Fy * N2M * c.y, 0), c.y > 0.02 ? 1 : 0);
      setArrow(AS, O2.clone().add(V(0, 0, 0.04)), at2(O2, Fv).sub(O2), c.sum > 0.5 ? 1 : 0); }

    // three forces: each slides tip to tail in turn; the resultant closes the polygon
    { const p = M.sumAt(M.T(s, 'sum')); let tail = O3.clone();
      M.SUM.forEach((f, i) => {
        const v = V(f.x * N2M, f.y * N2M, 0);
        setArrow(S3a[i], O3, v, 1 - 0.6 * p.k[i]);
        setArrow(S3m[i], O3.clone().lerp(tail, p.k[i]), v, p.k[i] > 0.02 ? 1 : 0);
        tail = tail.clone().add(v);   // the next force's place in the polygon
      });
      const end = O3.clone().add(V(M.SUMX * N2M, M.SUMY * N2M, 0));
      setArrow(S3R, O3, end.sub(O3).multiplyScalar(Math.max(p.R, 0.001)), p.R > 0.02 ? 1 : 0); }

    // a force in 3D: its components grow one axis at a time, then the force itself
    { const c = M.cartAt(M.T(s, 'cartesian'));
      setArrow(C4x, O4, W3([fx * c.x, 0, 0]), c.x > 0.02 ? 1 : 0);
      setArrow(C4y, O4.clone().add(W3([fx, 0, 0])), W3([0, fy * c.y, 0]), c.y > 0.02 ? 1 : 0);
      setArrow(C4z, O4.clone().add(W3([fx, fy, 0])), W3([0, 0, fz * c.z]), c.z > 0.02 ? 1 : 0);
      setArrow(C4F, O4, W3([fx, fy, fz]), c.F > 0.02 ? Math.max(c.F, 0.3) : 0.25); }

    // guy cable: the position vector runs A to B, then the force (1800 N toward B) appears at A
    { const c = M.poleAt(M.T(s, 'cable'));
      setArrow(R5, A5.clone().add(V(0.12, 0, 0.12)), B5.clone().sub(A5).multiplyScalar(Math.max(c.r, 0.001)), c.r > 0.02 ? 1 : 0);
      setArrow(F5, A5, W3(PL.u, PL.F * N5 * Math.max(c.F, 0.001)), c.F > 0.02 ? 1 : 0); }

    // pipe: the force at a point on it; its part along the pipe, then the part across
    { const c = M.dotAt(M.T(s, 'dot')), Fw = W3(D.F, N3), parW = uW.clone().multiplyScalar(D.par * N3);
      setArrow(D6F, tipPt, Fw);
      setArrow(D6p, tipPt.clone().add(V(0, 0, 0.02)), parW.clone().multiplyScalar(Math.max(c.par, 0.001)), c.par > 0.02 ? 1 : 0);
      setArrow(D6q, tipPt.clone().add(parW), Fw.clone().sub(parW).multiplyScalar(Math.max(c.perp, 0.001)), c.perp > 0.02 ? 1 : 0);
      const a = tipPt.clone().add(Fw), b = tipPt.clone().add(parW), pa = dropLine.geometry.attributes.position;
      pa.array.set([...a.toArray(), ...b.toArray()]); pa.needsUpdate = true; dropLine.visible = c.par > 0.5; }
  }

  return { update, labels };
}
