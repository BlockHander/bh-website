// The figure: five scenes along +x. A Pratt bridge truss taking its deck loads, its members lit by the force in them;
// one joint cut out with its three forces; the truss under one mid-span load, its zero-force members ghosted; a cut
// through one panel, the two halves pulled apart and the three cut members' forces shown; pliers squeezing a bolt.
// Colour code (this chapter): red = tension, blue = compression, paper = no force; ink = loads and reactions.
import * as THREE from 'three';
import { part, box, lines, setArrow, shadeMat, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { force, tipOf, midOf, member, joint, pinSupport, rollerSupport, setArrowTo } from '../statics.js';
import * as M from './model.js';

export const STATIONS = { truss: 0, joints: 14, zero: 26, sections: 40, pliers: 54 };
export const TS = 0.6;           // world metres per metre of truss
export const KN = 0.035;         // arrow metres per kilonewton

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const label = (cls, html, at) => labels.push({ cls, html, at });
  const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
  const pal = v => Math.abs(v) < 1e-9 ? 'paper' : v > 0 ? 'red' : 'blue';
  const state = v => Math.abs(v) < 1e-9 ? '0' : v > 0 ? `${f(v)} T` : `${f(-v)} C`;

  // a whole truss at origin O: members in two sets (plain and by force), joints, supports, joint names
  function truss(g, O, { sol = null, named = true, part: keep = null } = {}) {
    const P = j => O.clone().add(V(M.JOINTS[j][0] * TS, M.JOINTS[j][1] * TS, 0));
    const plain = {}, lit = {};
    for (const [a, c] of M.MEMBERS) {
      if (keep && !keep(a, c)) continue;
      const k = a + c, v = sol ? M.kN(sol, k) : 0;
      plain[k] = member(g, P(a), P(c), { r: 0.06, pal: 'paper', name: `Elemento ${a}${c}` });
      lit[k] = member(g, P(a), P(c), { r: 0.075, pal: pal(v), tone: 'hi', name: `Elemento ${a}${c} · ${state(v)}` });
      lit[k].visible = false;
    }
    for (const j of Object.keys(M.JOINTS)) {
      if (keep && !keep(j, j)) continue;
      joint(g, P(j), { r: 0.08, name: `Nodo ${j}` });
      if (named) label('tick', j.replace(/(\d)/, '<sub>$1</sub>'), () => P(j).add(V(-0.15, j[0] === 'U' ? 0.28 : -0.32, 0.15)));
    }
    return { P, plain, lit };
  }
  const supports = (g, O) => { pinSupport(g, O.clone().add(V(0, -0.1, 0)), { s: 0.36 }); rollerSupport(g, O.clone().add(V(M.SPAN * TS, -0.1, 0)), { s: 0.36 }); };
  const showForces = (t, on) => { for (const k in t.lit) { t.lit[k].visible = on; t.plain[k].visible = !on; } };

  // ---------- opener: the Pratt truss takes its deck loads ----------
  const O0 = V(STATIONS.truss - 3.6, 0.6, 0);
  const g0 = asm('truss', root, { title: "Una armadura de puente tipo Pratt", sub: "trece elementos de dos fuerzas" });
  const T0 = truss(g0, O0, { sol: M.SOL_A }); supports(g0, O0);
  const loads0 = ['L1', 'L2', 'L3'].map(j => force(g0, 'ink', { name: `20 kN en ${j}` }));
  const R0 = [force(g0, 'ink', { name: "Reacción en L0" }), force(g0, 'ink', { name: "Reacción en L4" })];
  ['L1', 'L2', 'L3'].forEach((j, i) => label('vec', "20 kN", () => loads0[i].visible ? T0.P(j).add(V(0.25, -0.75, 0.2)) : null));
  for (const k of Object.keys(T0.lit)) { const [a, c] = [k.slice(0, 2), k.slice(2)], v = M.kN(M.SOL_A, k);
    label('tick', state(v), () => T0.lit[k].visible ? T0.P(a).lerp(T0.P(c), 0.5).add(V(0.05, a[0] === c[0] && a[0] === 'L' ? -0.18 : 0.12, 0.2)) : null); }

  // ---------- 5.1 the method of joints: L0 cut out ----------
  const X1 = STATIONS.joints, J = V(X1 - 1.4, 1.0, 0), JS = 1.6;
  const g1 = asm('joints', root, { title: "Nodo L₀, liberado", sub: "ΣFx = 0 y ΣFy = 0 en un pasador" });
  joint(g1, J, { r: 0.12, name: "Pasador L₀" });
  member(g1, J, J.clone().add(V(0.8, 0, 0)), { r: 0.06, name: "Muñón de L₀L₁" }); member(g1, J, J.clone().add(V(0.57, 0.57, 0)), { r: 0.06, name: "Muñón de L₀U₁" });
  const jR = force(g1, 'ink', { name: "Reacción de 30 kN" }), jA = force(g1, 'blue', { name: "F en L₀U₁ (compresión)" }), jB = force(g1, 'red', { name: "F en L₀L₁ (tensión)" });
  label('vec', "30 kN", () => midOf(jR, V(-0.45, 0, 0))); label("vec blue", "<i>F</i><sub>L0U1</sub>", () => midOf(jA, V(-0.55, 0.1, 0))); label("vec red", "<i>F</i><sub>L0L1</sub>", () => tipOf(jB));

  // ---------- 5.2 zero-force members ----------
  const O2 = V(STATIONS.zero - 3.6, 0.6, 0);
  const g2 = asm('zero', root, { title: "Una sola carga a la mitad del claro", sub: "tres elementos no soportan nada" });
  const T2 = truss(g2, O2, { sol: M.SOL_B }); supports(g2, O2);
  for (const k of M.ZEROS_B) T2.lit[k].material = shadeMat('paper', { opacity: 0.25 });
  const load2 = force(g2, 'ink', { name: "40 kN en L₂" }); label('vec', "40 kN", () => load2.visible ? T2.P('L2').add(V(0.3, -1.0, 0.2)) : null);
  for (const k of M.ZEROS_B) label('tick', '0', () => T2.lit[k].visible ? T2.P(k.slice(0, 2)).lerp(T2.P(k.slice(2)), 0.5).add(V(0.12, 0, 0.2)) : null);

  // ---------- 5.3 the method of sections ----------
  const O3 = V(STATIONS.sections - 3.6, 0.6, 0);
  const g3 = asm('sections', root, { title: "Un corte por un panel", sub: "tres incógnitas, tres ecuaciones" });
  const left = new THREE.Group(), right = new THREE.Group(); g3.add(left, right);
  const inLeft = (a, c) => ['L0', 'L1', 'U1'].includes(a) && ['L0', 'L1', 'U1'].includes(c), cutM = ['U1U2', 'U1L2', 'L1L2'];
  const TL = truss(left, O3, { sol: M.SOL_A, part: (a, c) => inLeft(a, c) });
  const TR = truss(right, O3, { sol: M.SOL_A, named: false, part: (a, c) => !inLeft(a, c) && !cutM.includes(a + c) && !cutM.includes(c + a) });
  pinSupport(left, O3.clone().add(V(0, -0.1, 0)), { s: 0.36 }); rollerSupport(right, O3.clone().add(V(M.SPAN * TS, -0.1, 0)), { s: 0.36 });
  // the three cut members, each in two halves that part with their sides
  const halves = cutM.map(k => { const a = TL.P(k.slice(0, 2)), c = TL.P(k.slice(2)), m = a.clone().lerp(c, 0.5);
    return [member(left, a, m, { r: 0.06, name: `Elemento ${k} (cortado)` }), member(right, m, c, { r: 0.06, name: `Elemento ${k} (cortado)` })]; });
  const cutLine = lines(root, [O3.x + 4.5 * TS, O3.y - 0.6, 0.2, O3.x + 4.5 * TS, O3.y + 3 * TS + 0.6, 0.2], COLOR.ink);
  const secA = cutM.map(k => force(left, pal(M.SEC[k]), { name: `Fuerza en ${k}` }));
  cutM.forEach((k, i) => label(`vec ${M.SEC[k] > 0 ? 'red' : 'blue'}`, `${k.replace(/(\d)/g, '<sub>$1</sub>')} ${state(M.SEC[k])}`, () => secA[i].visible ? tipOf(secA[i], 0.3).add(V(0.2, 0, 0)) : null));
  const sl = [force(left, 'ink', { name: "20 kN en L₁" }), force(left, 'ink', { name: "Reacción de 30 kN" })];
  setArrow(sl[0], TL.P('L1').add(V(0, -0.1, 0.2)), V(0, -20 * KN, 0)); setArrowTo(sl[1], TL.P('L0').add(V(-0.25, -0.45, 0.2)), V(0, 30 * KN, 0));

  // ---------- 5.4 pliers ----------
  const O4 = V(STATIONS.pliers - 0.5, 1.6, 0), PS = 10, PL = M.PLI;   // drawn 10× life size
  const g4 = asm('pliers', root, { title: "Pinzas sobre un tornillo", sub: "una máquina: entra una fuerza pequeña, sale una grande" });
  const halfs = [1, -1].map(sg => {
    const h = new THREE.Group(); g4.add(h);
    const hand = V(PL.a * PS, -sg * 0.32, 0), jaw = V(-PL.b * PS - 0.15, sg * 0.1, 0);
    member(h, V(0, 0, sg * 0.04), hand.clone().setZ(sg * 0.04), { r: 0.09, pal: sg > 0 ? 'base' : 'paper', name: sg > 0 ? "Mango inferior" : "Mango superior" });
    member(h, V(0, 0, sg * 0.04), jaw.clone().setZ(sg * 0.04), { r: 0.08, pal: sg > 0 ? 'base' : 'paper', name: sg > 0 ? "Quijada superior" : "Quijada inferior" });
    h.position.copy(O4); h.userData.sg = sg; h.userData.hand = hand; return h;
  });
  joint(g4, O4.clone().add(V(0, 0, 0.12)), { r: 0.1, name: "Clavija" });
  part(g4, new THREE.CylinderGeometry(0.11, 0.11, 0.5, 6).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', pos: O4.clone().add(V(-PL.b * PS, 0, 0)).toArray(), name: "Perno" });
  const hF = [force(g4, 'ink', { name: "Fuerza de la mano" }), force(g4, 'ink', { name: "Fuerza de la mano" })], gF = [force(g4, 'red', { name: "Agarre sobre el tornillo" }), force(g4, 'red', { name: "Agarre sobre el tornillo" })];
  label('vec', "100 N", () => tipOf(hF[0])); label('vec', "100 N", () => tipOf(hF[1])); label("vec red", "500 N", () => midOf(gF[0], V(-0.4, 0, 0))); label("vec red", "500 N", () => midOf(gF[1], V(-0.4, 0, 0)));
  label('tick', `<i>a</i> = ${PL.a * 1000} mm`, () => O4.clone().add(V(PL.a * PS / 2, -0.75, 0))); label('tick', `<i>b</i> = ${PL.b * 1000} mm`, () => O4.clone().add(V(-PL.b * PS / 2 - 0.2, 0.7, 0)));

  // ---------- per frame ----------
  function update(s) {
    // opener: the deck loads come on and every member lights by the force it carries
    { const p = M.trussAt(M.T(s, 'truss')).load;
      showForces(T0, p > 0.5);
      ['L1', 'L2', 'L3'].forEach((j, i) => setArrow(loads0[i], T0.P(j).add(V(0, -0.1, 0.2)), V(0, -20 * KN, 0), p > 0.02 ? 1 : 0));   // hung below the deck joints
      setArrowTo(R0[0], T0.P('L0').add(V(-0.25, -0.45, 0.2)), V(0, 30 * KN, 0), p > 0.5 ? 1 : 0); setArrowTo(R0[1], T0.P('L4').add(V(0.25, -0.45, 0.2)), V(0, 30 * KN, 0), p > 0.5 ? 1 : 0); }

    // one joint: the reaction, then the diagonal's push, then the chord's pull, which close the polygon
    { const p = M.jointAt(M.T(s, 'joints')), u = V(Math.SQRT1_2, Math.SQRT1_2, 0), K = KN * JS;
      setArrowTo(jR, J.clone().add(V(0, -0.15, 0.15)), V(0, M.J0.R * K * Math.max(p.R, 0.001), 0), p.R > 0.02 ? 1 : 0);
      setArrowTo(jA, J.clone().addScaledVector(u, 0.15).setZ(0.15), u.clone().multiplyScalar(M.J0.L0U1 * K * Math.max(p.a, 0.001)), p.a > 0.02 ? 1 : 0);
      setArrow(jB, J.clone().add(V(0.15, 0, 0.15)), V(M.J0.L0L1 * K * Math.max(p.b, 0.001), 0, 0), p.b > 0.02 ? 1 : 0); }

    // zero-force members: under the one load, three members fade out
    { setArrow(load2, T2.P('L2').add(V(0, -0.1, 0.2)), V(0, -40 * KN, 0)); showForces(T2, M.T(s, 'zero') / M.RUN.zero > 0.15); }

    // sections: cut, the halves part, and the three members' forces act on the left part
    { const p = M.sectionAt(M.T(s, 'sections'));
      cutLine.visible = p.cut > 0.5 && p.apart < 0.5; right.position.x = 1.6 * p.apart; left.position.x = -0.3 * p.apart;
      showForces(TL, p.apart > 0.5); showForces(TR, p.apart > 0.5);
      cutM.forEach((k, i) => { const a = TL.P(k.slice(0, 2)), c = TL.P(k.slice(2)), m = a.clone().lerp(c, 0.5), u = c.clone().sub(a).normalize(), v = M.SEC[k];
        // tension pulls away from the left part (toward the cut); compression pushes into it
        if (v > 0) setArrow(secA[i], m.clone().setZ(0.2), u.clone().multiplyScalar(v * KN), p.arrows > 0.02 ? 1 : 0);
        else setArrowTo(secA[i], m.clone().setZ(0.2), u.clone().multiplyScalar(v * KN), p.arrows > 0.02 ? 1 : 0); }); }

    // pliers: the hands squeeze, the jaws close on the bolt with five times the force
    { const q = M.squeezeAt(M.T(s, 'pliers')), K = 1 / 300;
      halfs.forEach((h, i) => { h.rotation.z = h.userData.sg * 0.05 * (1 - q);
        const hand = O4.clone().add(h.userData.hand.clone().applyAxisAngle(V(0, 0, 1), h.rotation.z)).setZ(0.25);
        setArrowTo(hF[i], hand, V(0, h.userData.sg * PL.F * K * 2 * Math.max(q, 0.001), 0), q > 0.05 ? 1 : 0);
        const bolt = O4.clone().add(V(-PL.b * PS, -h.userData.sg * 0.11, 0.3));
        setArrowTo(gF[i], bolt, V(0, h.userData.sg * PL.grip * K * Math.max(q, 0.001), 0), q > 0.05 ? 1 : 0); }); }
  }

  return { update, labels };
}
