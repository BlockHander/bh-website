// The figure: seven scenes along +x. A load rolling along a beam on a pin and a roller; the four kinds of support and
// their reactions; a loaded beam cut free and solved; a wall bracket whose strut is a two-force member; the same
// bracket's beam as a three-force member, its three lines of action meeting at a point; a slab on three columns;
// three beams, properly, over- and improperly supported.
// Colour code: ink = the loads and the bodies; red = support reactions (the unknowns); blue = lines of action and
// the strut's pair of forces.
import * as THREE from 'three';
import { part, box, lines, setArrow, shadeMat, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { force, tipOf, midOf, member, joint, wall, pinSupport, rollerSupport, momentArrow, setMoment, distLoad, dimLine, setArrowTo, cable } from '../statics.js';
import * as M from './model.js';

export const STATIONS = { beam: 0, supports: 14, solve: 28, twoforce: 42, threeforce: 54, plate: 66, determinacy: 80 };
export const KN = 0.12;          // arrow metres per kilonewton

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const label = (cls, html, at) => labels.push({ cls, html, at });
  const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
  const W3 = (p, s = 1) => V(...M.W3(p, s));
  const beam = (g, x0, y, L, name = "Viga", h = 0.3) => part(g, box(L + 0.3, h, 0.4, 0.03), { tone: 'hi', pos: [x0 + L / 2, y, 0], name });
  const ticks = (O, L, dy = -0.95) => { for (let x = 0; x <= L; x++) label('tick', `${x}`, () => O.clone().add(V(x, dy, 0.25))); label('tick', 'm', () => O.clone().add(V(L + 0.35, dy, 0.25))); };

  // ---------- opener: a load rolling along a beam ----------
  const O0 = V(STATIONS.beam - 3, 1.0, 0), L0 = M.BM.L;
  const g0 = asm('beam', root, { title: "Una viga sobre un apoyo fijo y un rodillo", sub: "ΣFx = 0, ΣFy = 0, ΣM = 0" });
  beam(g0, O0.x, O0.y, L0);
  pinSupport(g0, O0.clone().add(V(0, -0.15, 0))); rollerSupport(g0, O0.clone().add(V(L0, -0.15, 0)));
  const P0 = force(g0, 'ink', { name: "Carga P" }), Ay0 = force(g0, 'red', { name: "Reacción A_y" }), By0 = force(g0, 'red', { name: "Reacción B_y" });
  label('vec', "<i>P</i> = 12 kN", () => P0.position.clone().add(V(0.2, 0.15, 0)));
  label("vec red", "<i>A</i><sub>y</sub>", () => Ay0.position.clone().add(V(-0.45, 0.1, 0))); label("vec red", "<i>B</i><sub>y</sub>", () => By0.position.clone().add(V(0.3, 0.1, 0)));
  label('mark', 'A', () => O0.clone().add(V(-0.35, -0.75, 0.25))); label('mark', 'B', () => O0.clone().add(V(L0 + 0.35, -0.75, 0.25)));
  ticks(O0, L0, -1.15);

  // ---------- 4.1 supports and their reactions ----------
  const X1 = STATIONS.supports, g1 = asm('supports', root, { title: "Cuatro apoyos", sub: "con qué puede responder cada uno" });
  const S1 = M.SUPPORTS.map((s, i) => {
    const P = V(X1 - 4.5 + i * 3, 1.2, 0), arrows = [];
    if (s.key === 'roller') { rollerSupport(g1, P.clone().add(V(0, -0.12, 0))); part(g1, box(1.4, 0.24, 0.4, 0.03), { tone: 'hi', pos: [P.x, P.y, 0], name: "Elemento" }); arrows.push(['y', P.clone().add(V(0, -0.85, 0.3))]); }
    if (s.key === 'pin') { pinSupport(g1, P.clone().add(V(0, -0.12, 0))); part(g1, box(1.4, 0.24, 0.4, 0.03), { tone: 'hi', pos: [P.x, P.y, 0], name: "Elemento" }); arrows.push(['y', P.clone().add(V(0, -0.85, 0.3))], ['x', P.clone().add(V(-0.95, -0.12, 0.3))]); }
    if (s.key === 'fixed') { wall(g1, P.clone().add(V(-0.7, 0, 0)), { h: 1.3, depth: 0.6 }); part(g1, box(1.4, 0.24, 0.4, 0.03), { tone: 'hi', pos: [P.x, P.y, 0], name: "Elemento" }); arrows.push(['y', P.clone().add(V(-0.45, -0.95, 0.3))], ['x', P.clone().add(V(-1.6, -0.35, 0.3))], ['m', P.clone().add(V(-0.7, 0, 0.3))]); }
    if (s.key === 'cable') { part(g1, box(1.4, 0.24, 0.4, 0.03), { tone: 'hi', pos: [P.x, P.y, 0], name: "Elemento" }); part(g1, box(0.8, 0.08, 0.4, 0.02), { pal: 'base', tone: 'lo', pos: [P.x + 0.5, P.y + 1.55, 0], name: "Techo" });
      cable(g1, P.clone().add(V(0.5, 0.12, 0)), P.clone().add(V(0.5, 1.5, 0))); arrows.push(['c', P.clone().add(V(0.5, 0.12, 0.3))]); }
    const made = arrows.map(([k, at]) => {
      if (k === 'm') { const m = momentArrow(g1, 'red', { r: 0.4, name: "Momento de reacción" }); m.position.copy(at); setMoment(m, 120, { scale: 1.6 }); return m; }
      const a = force(g1, 'red', { name: "Reacción" }), v = k === 'y' ? V(0, 0.75, 0) : k === 'x' ? V(0.75, 0, 0) : V(0, 0.75, 0);
      setArrow(a, at, v); return a;
    });
    label('mark', s.name, () => P.clone().add(V(-0.4, 1.0, 0)));
    label('tick', `${s.n} unknown${s.n > 1 ? 's' : ''}`, () => P.clone().add(V(-0.3, -1.45, 0)));
    return made;
  });

  // ---------- 4.2 solving a beam ----------
  const O2 = V(STATIONS.solve - 3, 1.2, 0), SB = M.SB;
  const g2 = asm('solve', root, { title: "Una viga, liberada", sub: "tres ecuaciones, tres reacciones" });
  beam(g2, O2.x, O2.y, SB.L);
  const sup2 = new THREE.Group(); g2.add(sup2);
  pinSupport(sup2, O2.clone().add(V(0, -0.15, 0))); rollerSupport(sup2, O2.clone().add(V(SB.L, -0.15, 0)));
  const P2 = force(g2, 'ink', { name: "Carga de 15 kN" });
  setArrowTo(P2, O2.clone().add(V(SB.xP, 0.15, 0.25)), V(SB.Px * KN, SB.Py * KN, 0));
  const D2 = distLoad(g2, { x0: O2.x + SB.w0, x1: O2.x + SB.w1, y: O2.y + 0.16, n: 9, k: 0.18, name: "Carga de 4 kN/m" }); D2.set(() => SB.w);
  const Ax2 = force(g2, 'red', { name: "A_x" }), Ay2 = force(g2, 'red', { name: "A_y" }), By2 = force(g2, 'red', { name: "B_y" });
  label('vec', "15 kN", () => P2.position.clone().add(V(0.15, 0.2, 0))); label('tick', '3', () => O2.clone().add(V(SB.xP + 0.95, 1.6, 0))); label('tick', '4', () => O2.clone().add(V(SB.xP + 1.45, 0.95, 0)));
  label('vec', `${SB.w} kN/m`, () => O2.clone().add(V(SB.w0 + 1.5, 1.15, 0)));
  label("vec red", "<i>A</i><sub>x</sub>", () => tipOf(Ax2)); label("vec red", "<i>A</i><sub>y</sub>", () => Ay2.visible ? Ay2.position.clone().add(V(-0.4, 0, 0)) : null); label("vec red", "<i>B</i><sub>y</sub>", () => By2.visible ? By2.position.clone().add(V(0.35, 0, 0)) : null);
  ticks(O2, SB.L, -1.15);

  // ---------- 4.3 a wall bracket and its two-force strut ----------
  const bracket = (key, title, sub, X) => {
    const g = asm(key, root, { title, sub }), A = V(X - 1.5, 2.2, 0), U = 1.0, P = (x, y) => A.clone().add(V(x * U, y * U, 0));
    wall(root, A.clone().add(V(-0.08, -1.0, 0)), { h: 3.2, depth: 0.8 });
    const bm = part(g, box(M.BR.L * U + 0.2, 0.22, 0.35, 0.03), { tone: 'hi', pos: [A.x + M.BR.L * U / 2, A.y, 0], name: "Viga AB" });
    const strut = member(g, P(...M.BR.C), P(...M.BR.D), { r: 0.07, pal: 'base', name: "Puntal CD" });
    for (const [n, p] of [['A', [0, 0]], ['C', M.BR.C], ['D', M.BR.D], ['B', [M.BR.L, 0]]]) { joint(g, P(...p), { r: 0.07, name: `Pasador ${n}` }); label('mark', n, () => P(...p).add(V(n === 'B' ? 0.25 : -0.3, n === 'C' ? -0.2 : 0.3, 0.2))); }
    const load = force(g, 'ink', { name: "Carga de 6 kN" }); setArrowTo(load, P(M.BR.L, 0.11).setZ(0.2), V(0, -M.BR.P * KN * 1.2, 0));
    label('vec', "6 kN", () => P(M.BR.L, 0.11).add(V(0.3, 0.45, 0.2)));
    return { g, A, P, bm, strut };
  };
  const B3 = bracket('twoforce', "Una ménsula apuntalada", "el puntal es un elemento de dos fuerzas", STATIONS.twoforce);
  const sF1 = force(B3.g, 'blue', { name: "Fuerza sobre el puntal en C" }), sF2 = force(B3.g, 'blue', { name: "Fuerza sobre el puntal en D" });
  label("vec blue", "<i>F</i><sub>CD</sub>", () => tipOf(sF1)); label("vec blue", "<i>F</i><sub>CD</sub>", () => tipOf(sF2));
  B3.strut.userData.home = null;

  // ---------- 4.4 the beam as a three-force member ----------
  const B4 = bracket('threeforce', "La viga sola", "tres fuerzas, un punto de concurrencia", STATIONS.threeforce);
  const K4 = B4.P(...M.BR.K);
  const lineP = lines(root, [K4.x, K4.y + 0.6, 0.15, K4.x, B4.A.y - 0.2, 0.15], COLOR.blueMid), lineS = lines(root, [...B4.P(...M.BR.C).add(V(0, 0, 0.15)).toArray(), ...B4.P(M.BR.K[0] + 0.5, M.BR.K[1] + 0.5).setZ(0.15).toArray()], COLOR.blueMid), lineA = lines(root, [...B4.A.clone().setZ(0.15).toArray(), ...B4.P(M.BR.K[0] + 0.6, M.BR.K[1] + 0.2).setZ(0.15).toArray()], COLOR.blueMid);
  const Kdot = part(B4.g, new THREE.SphereGeometry(0.09, 16, 12), { pal: 'blue', tone: 'hi', pos: K4.clone().setZ(0.15).toArray(), name: "Punto de concurrencia K" });
  const A4 = force(B4.g, 'red', { name: "Reacción del pasador en A" }), D4 = force(B4.g, 'red', { name: "Fuerza del puntal en D" });
  setArrowTo(A4, B4.A.clone().setZ(0.2), V(M.BR.Ax * KN * 1.2, M.BR.Ay * KN * 1.2, 0));
  setArrowTo(D4, B4.P(...M.BR.D).setZ(0.2), V(M.BR.Fx * KN * 1.2, M.BR.Fy * KN * 1.2, 0));
  label("vec red", "<i>F</i><sub>A</sub>", () => A4.position.clone().add(V(-0.35, -0.1, 0))); label("vec red", "<i>F</i><sub>CD</sub>", () => D4.position.clone().add(V(-0.45, 0, 0)));
  label('mark', 'K', () => K4.clone().add(V(0.25, 0.2, 0.15)));

  // ---------- 4.5 a slab on three columns ----------
  const O5 = V(STATIONS.plate - 1.8, 1.2, 1.0), PT = M.PLT, PS = 0.9;
  const g5 = asm('plate', root, { title: "Una losa sobre tres columnas", sub: "ΣFz = 0, ΣMx = 0, ΣMy = 0" });
  part(g5, box(PT.a * PS, 0.12, PT.b * PS, 0.02), { tone: 'hi', pos: O5.clone().add(W3([PT.a / 2, PT.b / 2, 0], PS)).add(V(0, 0.06, 0)).toArray(), name: "Placa" });
  const cols = { A: [0, 0], B: [PT.a, 0], C: [0, PT.b] }, R5 = {};
  for (const [k, [x, y]] of Object.entries(cols)) {
    const top = O5.clone().add(W3([x, y, 0], PS));
    part(g5, new THREE.CylinderGeometry(0.08, 0.08, top.y, 16), { pal: 'base', tone: 'mid', pos: [top.x, top.y / 2, top.z], name: `Columna ${k}` });
    R5[k] = force(g5, 'red', { name: `Reacción en ${k}` });
    label('mark', k, () => top.clone().add(V(-0.3, -0.35, 0.1)));
    label("vec red", `<i>${k}</i><sub>z</sub>`, () => R5[k].visible ? R5[k].position.clone().add(V(0.25, -0.2, 0)) : null);
  }
  const L5 = O5.clone().add(W3([PT.x, PT.y, 0], PS)), P5 = force(g5, 'ink', { name: "Carga de 30 kN" });
  label('vec', "30 kN", () => P5.visible ? P5.position.clone().add(V(0.25, 0.1, 0)) : null);
  part(root, box(5, 0.03, 4.2, 0.01), { tone: 'faint', pal: 'board', pos: [O5.x + 1.8, -0.015, O5.z - 1.35], name: "Suelo" });
  { const Ob = O5.clone().add(V(-0.9, -1.15, 0.6)), ax = []; for (const d of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) { const e = W3(d, 0.7); ax.push(Ob.x, Ob.y, Ob.z, Ob.x + e.x, Ob.y + e.y, Ob.z + e.z); } lines(root, ax, COLOR.axis);
    for (const [n, d] of [['x', [1, 0, 0]], ['y', [0, 1, 0]], ['z', [0, 0, 1]]]) label('tick', n, () => Ob.clone().add(W3(d, 0.82))); }

  // ---------- 4.6 three ways to support a beam ----------
  const X6 = STATIONS.determinacy, g6 = asm('determinacy', root, { title: "Tres maneras de sostener una viga", sub: "determinada, indeterminada, impropia" });
  const rows = M.DET.map((d, i) => {
    const O = V(X6 - 2.5, 3.6 - i * 1.6, 0), grp = new THREE.Group(); g6.add(grp);
    part(grp, box(5.3, 0.24, 0.35, 0.03), { tone: 'hi', pos: [O.x + 2.5, O.y, 0], name: d.name });
    const supp = d.key === 'ok' ? [['pin', 0], ['roller', 5]] : d.key === 'extra' ? [['pin', 0], ['pin', 2.5], ['roller', 5]] : [['roller', 0], ['roller', 2.5], ['roller', 5]];
    for (const [k, x] of supp) (k === 'pin' ? pinSupport : rollerSupport)(g6, O.clone().add(V(x, -0.12, 0)), { s: 0.34 });
    label('tick', `${d.name}: ${d.verdict}`, () => O.clone().add(V(-0.1, 0.42, 0)));
    return { grp, O };
  });
  const nudge = force(g6, 'ink', { name: "Un empujoncito lateral" });
  label('vec', 'nudge', () => nudge.visible ? nudge.position.clone().add(V(-0.3, 0.25, 0)) : null);

  // ---------- per frame ----------
  function update(s) {
    // a load rolls along the beam; each support carries more of it the closer it is
    { const a = M.beamA(M.T(s, 'beam')), r = M.reactions(a);
      setArrowTo(P0, O0.clone().add(V(a, 0.15, 0.25)), V(0, -M.BM.P * KN, 0));
      setArrowTo(Ay0, O0.clone().add(V(0, -0.15, 0.3)), V(0, r.Ay * KN, 0), r.Ay > 0.1 ? 1 : 0);
      setArrowTo(By0, O0.clone().add(V(L0, -0.15, 0.3)), V(0, r.By * KN, 0), r.By > 0.1 ? 1 : 0); }

    // supports: each lights in turn
    { const k = M.supportAt(M.T(s, 'supports')), u = M.T(s, 'supports') / M.RUN.supports;
      S1.forEach((arr, i) => arr.forEach(a => { a.visible = u > 0.9 || i === k; })); }

    // a beam cut free: the supports fade out, the three reactions grow in their place
    { const p = M.solveAt(M.T(s, 'solve')), K = KN;
      sup2.visible = p.free < 0.5;
      setArrowTo(Ax2, O2.clone().add(V(-0.15, 0, 0.3)), V(SB.Ax * K * p.react, 0, 0), p.react > 0.02 ? 1 : 0);
      setArrowTo(Ay2, O2.clone().add(V(0, -0.15, 0.3)), V(0, SB.Ay * K * p.react, 0), p.react > 0.02 ? 1 : 0);
      setArrowTo(By2, O2.clone().add(V(SB.L, -0.15, 0.3)), V(0, SB.By * K * p.react, 0), p.react > 0.02 ? 1 : 0); }

    // the strut slides out of the bracket: equal and opposite forces along its own line, pushing into its ends
    { const p = M.twoAt(M.T(s, 'twoforce')), off = V(0.9, -0.6, 0.4).multiplyScalar(p.apart), C = B3.P(...M.BR.C).add(off), D = B3.P(...M.BR.D).add(off);
      B3.strut.position.copy(C.clone().lerp(D, 0.5));
      const u = D.clone().sub(C).normalize(), L = M.BR.F * KN;
      setArrowTo(sF1, C.clone().addScaledVector(u, -0.05), u.clone().multiplyScalar(L), p.apart > 0.3 ? 1 : 0);
      setArrowTo(sF2, D.clone().addScaledVector(u, 0.05), u.clone().multiplyScalar(-L), p.apart > 0.3 ? 1 : 0); }

    // three-force member: the three lines of action draw in and meet at K
    { const p = M.threeAt(M.T(s, 'threeforce')); lineP.visible = lineS.visible = lineA.visible = Kdot.visible = p.lines > 0.4; }

    // slab: the load is set down; the three column reactions grow to carry it
    { const p = M.plateAt(M.T(s, 'plate')).on, K = KN * 0.9;
      setArrowTo(P5, L5.clone().add(V(0, 0.13 + 0.6 * (1 - p), 0)), V(0, -PT.P * K, 0));
      for (const k of ['A', 'B', 'C']) { const [x, y] = cols[k]; setArrowTo(R5[k], O5.clone().add(W3([x, y, 0], PS)).add(V(0.22, 0, 0)), V(0, PT[k] * K * p, 0), p > 0.02 ? 1 : 0); } }

    // constraints: a sideways nudge rolls the three-roller beam away; the others don't move
    { const x = M.slideAt(M.T(s, 'determinacy')), r = rows[2];
      r.grp.position.x = x;
      setArrowTo(nudge, r.O.clone().add(V(-0.15 + x, 0, 0.25)), V(0.7, 0, 0), x > 0.01 || M.T(s, 'determinacy') / M.RUN.determinacy > 0.12 && M.T(s, 'determinacy') / M.RUN.determinacy < 0.6 ? 1 : 0); }
  }

  return { update, labels };
}
