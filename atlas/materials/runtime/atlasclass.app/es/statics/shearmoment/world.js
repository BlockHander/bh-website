// The figure: five scenes along +x. A loaded beam cut at a travelling section, the internal shear and moment drawn on
// both faces; the same beam over its shear and bending-moment diagrams, a cursor riding along; a uniformly loaded beam
// and its diagrams; a cantilever and its diagrams; a suspension cable carrying a deck.
// Colour code: ink = loads, reactions and the beam; red = internal shear and moment (and the diagrams); blue = the
// cable's horizontal pull.
import * as THREE from 'three';
import { part, box, lines, setArrow, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { graphBoard, curve, dot, putAt, region } from '../kit.js';
import { force, tipOf, member, wall, pinSupport, rollerSupport, momentArrow, setMoment, distLoad, setArrowTo, rod, setRod } from '../statics.js';
import * as M from './model.js';

export const STATIONS = { cut: 0, diagram: 16, udl: 32, cantilever: 48, cable: 62 };
export const KN = 0.1;           // arrow metres per kilonewton

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const label = (cls, html, at) => labels.push({ cls, html, at });
  const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
  const beamBox = (g, x0, x1, y, name = "Viga", h = 0.3) => { const m = part(g, box(1, h, 0.4, 0.03), { tone: 'hi', pos: [(x0 + x1) / 2, y, 0], name }); m.scale.x = x1 - x0; m.userData.home = null; return m; };

  // a beam over its V and M diagrams: returns the boards and the cursor parts
  function diagrams(g, O, L, Vr, Mr, unit, VM, { pieces = [[0, L]], ux = 1 } = {}) {
    const BV = graphBoard(g, { at: [O.x, O.y - 1.7, -0.1], x: [0, L], y: Vr, unit: [ux, unit[0]], grid: [1, Vr[1] / 2], ticks: [L, Vr[1] / 2] });
    const BM = graphBoard(g, { at: [O.x, O.y - 1.7 - (Vr[1] - Vr[0]) * unit[0] - 0.9 - Mr[1] * unit[1], -0.1], x: [0, L], y: Mr, unit: [ux, unit[1]], grid: [1, (Mr[1] - Mr[0]) / 3], ticks: [L, (Mr[1] - Mr[0]) / 3] });
    labels.push(...BV.tickLabels({ xName: "<i>x</i> (m)", yName: "<i>V</i> (kN)", xTicks: false }), ...BM.tickLabels({ xName: "<i>x</i> (m)", yName: "<i>M</i> (kN·m)", xTicks: false }));
    for (const [a, b] of pieces) { curve(BV, g, x => VM(x).V, a + 1e-6, b - 1e-6, { pal: 'red', name: "Diagrama de fuerza cortante" }); }
    curve(BM, g, x => VM(x).M, 0, L, { pal: 'red', name: "Diagrama de momento" });
    region(BV, g, { pal: 'red', opacity: 0.18 }).set(() => 0, x => VM(x).V, 0, L);
    region(BM, g, { pal: 'red', opacity: 0.18 }).set(() => 0, x => VM(x).M, 0, L);
    for (let i = 0; i < pieces.length - 1; i++) { const x = pieces[i][1], r = rod(g, { r: 0.03, pal: 'red', name: "Diagrama de fuerza cortante" }); setRod(r, BV.P(x, VM(x - 1e-6).V, 0.03), BV.P(x, VM(x + 1e-6).V, 0.03)); }
    const cur = rod(g, { r: 0.012, pal: 'ink', tone: 'mid', name: "Sección" }), dV = dot(g, { r: 0.08, name: "V aquí" }), dM = dot(g, { r: 0.08, name: "M aquí" });
    return { BV, BM, set: x => { const v = VM(x); putAt(BV, dV, x, v.V); putAt(BM, dM, x, v.M); setRod(cur, V(O.x + x * ux, O.y + 0.4, 0.25), BM.P(x, Mr[0], 0.25)); return v; } };
  }

  // ---------- opener: a cut travelling along the beam ----------
  const O0 = V(STATIONS.cut - 3, 1.8, 0), PB = M.PB, GAP = 0.5;
  const g0 = asm('cut', root, { title: "Una viga, cortada", sub: "la fuerza cortante interna V y el momento interno M" });
  const segL = beamBox(g0, O0.x, O0.x + 2, O0.y, "Segmento izquierdo"), segR = beamBox(g0, O0.x + 2, O0.x + PB.L, O0.y, "Segmento derecho");
  pinSupport(root, O0.clone().add(V(0, -0.15, 0))); rollerSupport(root, O0.clone().add(V(PB.L + GAP, -0.15, 0)));
  const P0 = force(g0, 'ink', { name: "Carga de 12 kN" }), A0 = force(g0, 'ink', { name: "A_y 8 kN" }), B0 = force(g0, 'ink', { name: "B_y 4 kN" });
  setArrowTo(A0, O0.clone().add(V(0, -0.15, 0.3)), V(0, PB.Ay * KN, 0)); setArrowTo(B0, O0.clone().add(V(PB.L + GAP, -0.15, 0.3)), V(0, PB.By * KN, 0));
  label('vec', "12 kN", () => P0.position.clone().add(V(0.2, 0.1, 0))); label('vec', "8 kN", () => O0.clone().add(V(-0.45, -0.9, 0.3))); label('vec', "4 kN", () => O0.clone().add(V(PB.L + GAP + 0.4, -0.9, 0.3)));
  const vL = force(g0, 'red', { name: "Fuerza cortante V en el segmento izquierdo" }), vR = force(g0, 'red', { name: "Fuerza cortante V en el segmento derecho" });
  const mL = momentArrow(g0, 'red', { r: 0.3, name: "Momento M en el segmento izquierdo" }), mR = momentArrow(g0, 'red', { r: 0.3, name: "Momento M en el segmento derecho" });
  label("vec red", "<i>V</i>", () => tipOf(vL)); label("vec red", "<i>M</i>", () => mL.visible ? mL.position.clone().add(V(-0.25, 0.45, 0)) : null);
  label("vec red", "<i>V</i>", () => tipOf(vR)); label("vec red", "<i>M</i>", () => mR.visible ? mR.position.clone().add(V(0.25, 0.45, 0)) : null);
  let x0 = 1; label('tick', '', () => O0.clone().add(V(x0 / 2, -0.75, 0.3)));
  labels.at(-1).text = () => `<i>x</i> = ${f(x0, 2)} m`;

  // ---------- 6.1 the diagrams for the point load ----------
  const O1 = V(STATIONS.diagram - 3, 4.4, 0);
  const g1 = asm('diagram', root, { title: "Diagramas de fuerza cortante y de momento", sub: "V y M a lo largo de toda la viga" });
  beamBox(g1, O1.x - 0.15, O1.x + PB.L + 0.15, O1.y);
  pinSupport(g1, O1.clone().add(V(0, -0.15, 0)), { s: 0.34 }); rollerSupport(g1, O1.clone().add(V(PB.L, -0.15, 0)), { s: 0.34 });
  const P1 = force(g1, 'ink', { name: "Carga de 12 kN" }); setArrowTo(P1, O1.clone().add(V(PB.a, 0.15, 0.25)), V(0, -PB.P * KN, 0));
  label('vec', "12 kN", () => O1.clone().add(V(PB.a + 0.25, 1.0, 0.25)));
  const D1 = diagrams(g1, O1, PB.L, [-6, 10], [0, 18], [0.1, 0.07], M.pointVM, { pieces: [[0, PB.a], [PB.a, PB.L]] });
  label('tick', '16', () => D1.BM.P(PB.a, PB.Mmax).add(V(0.25, 0.15, 0)));

  // ---------- 6.2 a uniform load ----------
  const O2 = V(STATIONS.udl - 3, 4.4, 0), UB = M.UB;
  const g2 = asm('udl', root, { title: "Una viga con carga uniforme", sub: "dV/dx = −w, dM/dx = V" });
  beamBox(g2, O2.x - 0.15, O2.x + UB.L + 0.15, O2.y);
  pinSupport(g2, O2.clone().add(V(0, -0.15, 0)), { s: 0.34 }); rollerSupport(g2, O2.clone().add(V(UB.L, -0.15, 0)), { s: 0.34 });
  distLoad(g2, { x0: O2.x, x1: O2.x + UB.L, y: O2.y + 0.16, n: 13, k: 0.12, name: "4 kN/m" }).set(() => UB.w);
  label('vec', `${UB.w} kN/m`, () => O2.clone().add(V(UB.L / 2, 0.95, 0)));
  const D2 = diagrams(g2, O2, UB.L, [-14, 14], [0, 18], [0.065, 0.07], M.udlVM);
  label('tick', '18', () => D2.BM.P(3, UB.Mmax).add(V(0.25, 0.2, 0)));

  // ---------- 6.3 a cantilever ----------
  const O3 = V(STATIONS.cantilever - 2.3, 4.4, 0), CB = M.CB, U3 = 1.5;
  const g3 = asm('cantilever', root, { title: "Un voladizo", sub: "el momento máximo está en la pared" });
  wall(root, O3.clone().add(V(-0.02, 0, 0)), { h: 1.2, depth: 0.7 });
  beamBox(g3, O3.x, O3.x + CB.L * U3 + 0.1, O3.y);
  const P3 = force(g3, 'ink', { name: "Carga de 5 kN" }); setArrowTo(P3, O3.clone().add(V(CB.L * U3, 0.15, 0.25)), V(0, -CB.P * KN * 2, 0));
  label('vec', "5 kN", () => O3.clone().add(V(CB.L * U3 + 0.3, 0.9, 0.25)));
  const D3 = diagrams(g3, O3, CB.L, [-2, 8], [-15, 0], [0.12, 0.06], M.cantVM, { ux: U3 });

  // ---------- 6.4 a suspension cable ----------
  const X4 = STATIONS.cable, CL = M.CBL, CS = 0.14, Y4 = 3.0, xL = X4 - CL.L * CS / 2;
  const g4 = asm('cable', root, { title: "Un cable de suspensión", sub: "una parábola bajo una carga repartida a lo largo del claro" });
  const P4 = x => V(xL + x * CS, Y4 + M.cableY(x) * CS, 0);
  const pts = Array.from({ length: 61 }, (_, i) => P4(i));
  for (let i = 0; i < 60; i++) member(g4, pts[i], pts[i + 1], { r: 0.03, pal: 'ink', tone: 'hi', name: "Cable principal" });
  for (const x of [0, CL.L]) part(g4, box(0.3, Y4 + CL.h * CS + 0.4, 0.4, 0.03), { pal: 'base', tone: 'mid', pos: [xL + x * CS, (Y4 + CL.h * CS + 0.4) / 2, 0], name: "Torre" });
  const deckY = Y4 - 1.2;
  part(g4, box(CL.L * CS, 0.12, 0.6, 0.02), { tone: 'hi', pos: [X4, deckY, 0], name: "Tablero" });
  for (let x = 5; x < CL.L; x += 5) member(g4, V(xL + x * CS, deckY + 0.06, 0), P4(x), { r: 0.012, pal: 'dark', name: "Péndolas" });
  const T0a = force(g4, 'blue', { name: "Jalón horizontal T₀" }), Tm = force(g4, 'red', { name: "Tensión en la torre" }), Vt = force(g4, 'ink', { small: true, name: "Parte vertical en la torre" });
  label("vec blue", "<i>T</i><sub>0</sub>", () => tipOf(T0a)); label("vec red", "<i>T</i><sub>max</sub>", () => tipOf(Tm));
  const DK = distLoad(g4, { x0: xL + 0.3, x1: xL + CL.L * CS - 0.3, y: deckY + 0.07, n: 17, k: 0.025, name: "Carga del tablero" });
  label('tick', `flecha ${CL.h} m`, () => P4(CL.L / 2).add(V(0.15, 0.45, 0))); label('tick', `claro ${CL.L} m`, () => V(X4, deckY - 0.45, 0));

  // ---------- per frame ----------
  function update(s) {
    // the cut travels; the segments part at it and its internal loads appear on both faces
    { const x = M.cutX(M.T(s, 'cut'), M.RUN.cut, PB.L), v = M.pointVM(x); x0 = x;
      segL.scale.x = x; segL.position.x = O0.x + x / 2; segR.scale.x = PB.L - x; segR.position.x = O0.x + GAP + (x + PB.L) / 2;
      const off = x > PB.a ? GAP : 0;
      setArrowTo(P0, O0.clone().add(V(PB.a + off, 0.15, 0.3)), V(0, -PB.P * KN, 0));
      const fL = O0.clone().add(V(x, 0, 0.3)), fR = O0.clone().add(V(x + GAP, 0, 0.3));
      setArrow(vL, fL.clone().add(V(-0.06, v.V * KN / 2, 0)), V(0, -v.V * KN, 0)); setArrow(vR, fR.clone().add(V(0.06, -v.V * KN / 2, 0)), V(0, v.V * KN, 0));
      mL.position.copy(fL).add(V(-0.05, 0, 0.05)); mR.position.copy(fR).add(V(0.05, 0, 0.05));
      setMoment(mL, v.M, { scale: 12, start: -60 }); setMoment(mR, -v.M, { scale: 12, start: 120 }); }

    // the diagrams: the cursor rides along with the section
    D1.set(M.cutX(M.T(s, 'diagram'), M.RUN.diagram, PB.L, 0.02));
    D2.set(M.cutX(M.T(s, 'udl'), M.RUN.udl, M.UB.L, 0.02));
    D3.set(M.cutX(M.T(s, 'cantilever'), M.RUN.cantilever, M.CB.L, 0.02));

    // cable: the deck load comes on; the horizontal pull and the tower tension grow with it
    { const u = M.cableAt(M.T(s, 'cable')).load, K = 1 / 700;
      DK.set(() => CL.w * Math.max(u, 0.001), u > 0.05 ? 1 : 0);
      setArrow(T0a, P4(CL.L / 2).add(V(0, 0, 0.2)), V(CL.T0 * K * u, 0, 0), u > 0.05 ? 1 : 0);
      const top = P4(CL.L).add(V(0, 0, 0.2)), dir = V(Math.cos(CL.ang * Math.PI / 180), Math.sin(CL.ang * Math.PI / 180), 0);
      setArrow(Tm, top, dir.multiplyScalar(CL.Tmax * K * u), u > 0.05 ? 1 : 0); setArrow(Vt, top.clone().add(V(0.1, 0, 0)), V(0, CL.V * K * u, 0), u > 0.05 ? 1 : 0); }
  }

  return { update, labels };
}
