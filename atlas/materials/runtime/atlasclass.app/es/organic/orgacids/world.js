// The figure: one scene per idea, spread along +x. Molecules are the organic kit's posable models; the pKa ladder
// and the bars are on graph paper. Colour code: red for the negative charge and the arrows that move electrons
// (and the lit bar or acid), blue for the base, the other bars, and the inductive pull.
import * as THREE from 'three';
import { graphBoard, bars, dot, putAt, V } from '../kit.js';
import { arrow, setArrow } from '../engine/parts.js';
import { mol, curly, cloud, MOLS } from '../org.js';
import * as M from './model.js';

export const ST = { transfer: 0, scale: 26, ario: 52, reso: 80, induct: 108, lewis: 134 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const heavyC = (m, k) => { const ids = MOLS[k].atoms.map((a, i) => a[0] === 'H' ? -1 : i).filter(i => i >= 0); return ids.reduce((p, i) => p.add(m.P[i]), V()).multiplyScalar(1 / ids.length); };
const nm = (i, el) => ({ H: "Hidrógeno", C: "Carbono", O: "Oxígeno", N: "Nitrógeno", Cl: "Cloro", B: "Boro", F: "Flúor", bond: "Enlace" })[el] ?? el;
const sup = x => (x < 0 ? '−' : '') + Math.abs(x);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = M.tOf;
  let S = { c: 0 };

  // ---------- 2.1 acetic acid hands its proton to hydroxide ----------
  {
    const X = ST.transfer, U = 1.4, A = MOLS.aceticacid;
    // the acid's atoms, then hydroxide's O (8) and H (9); bond O3–H7 breaks while O8–H7 forms
    const atoms = [...A.atoms, ['O', 0, 0, 0], ['H', 0, 0, 0]];
    const bonds = [...A.bonds, [8, 7, 0], [8, 9, 1]];
    const ag = asm('acid', root, { title: "Ácido acético", sub: "el ácido: cede H⁺ de su O–H" });
    const m = mol(ag, { atoms, bonds }, { at: [X - 1, 0, 0], unit: U, scale: 0.7, name: nm });
    const bg = asm('base', root, { title: "Hidróxido", sub: "la base: toma H⁺ con un par libre" });
    const qg = asm('charge', root, { title: "La carga negativa", sub: "pasa de la base a la base conjugada" });
    const qB = cloud(qg, { pal: 'red', opacity: 0.25, r: 0.7, name: "Carga en el O del hidróxido" }), qA = cloud(qg, { pal: 'red', opacity: 0.25, r: 0.7, name: "Carga en el O del acetato" });
    const wg = asm('arrows', root, { title: "Dos flechas curvas", sub: "par libre hacia el H; enlace O–H hacia el O" });
    const a1 = curly(wg), a2 = curly(wg);
    const P = m.P.map(p => p.clone()), dir = V().subVectors(m.P[7], m.P[3]).normalize(), H0 = m.P[7].clone();
    const Ofar = H0.clone().addScaledVector(dir, 4.2), Onear = H0.clone().addScaledVector(dir, 0.97 * U);
    // hydroxide's own H, bent off the line as in water (104.5° from the proton's side)
    const hdir = dir.clone().multiplyScalar(Math.cos(Math.PI - 1.824)).add(V(-dir.y, dir.x, 0).multiplyScalar(Math.sin(Math.PI - 1.824))).normalize();
    // hydroxide's own H points away, a little to the side
    m.balls[8].userData.name = 'Hydroxide oxygen';
    let k = { come: 0, hop: 0 };
    const pos = P.map(p => p.clone()), tmp = V(), tmp2 = V();
    labels.push(live(() => V(X - 3.5, 2.6, 0), () => k.hop > 0.5 ? "acetato + agua" : "ácido acético + hidróxido", 'board'),
      live(() => V(X - 3.5, -2.6, 0), () => `K = 10<sup>${M.logK('acetic', 'water').toFixed(1)}</sup>: muy hacia la derecha`),
      live(() => m.at(8).add(V(0.2, 0.75, 0)), () => k.hop < 0.5 ? '−' : ''), live(() => m.at(3).add(V(-0.2, 0.75, 0)), () => k.hop > 0.5 ? '−' : ''));
    ups.push(s => {
      S = s; k = M.xferU(t(s, 'transfer'));
      const out = 1 - k.come + k.go;   // hydroxide comes in, then (with water) drifts off as the loop closes
      pos[8].lerpVectors(Onear, Ofar, Math.min(out, 1)); pos[9].copy(pos[8]).addScaledVector(hdir, 0.97 * U);
      // the proton: on the acid's O (hop 0) or on hydroxide's O, which is 0.97 Å beyond its old place (hop 1)
      tmp2.copy(pos[8]).addScaledVector(dir, -0.97 * U); pos[7].lerpVectors(H0, tmp2, k.hop);
      m.pose(pos);
      m.order([3, 7], 1 - k.hop); m.order([8, 7], k.hop);
      qB.position.copy(m.at(8)); qA.position.copy(m.at(3));
      qB.scale.setScalar(Math.max(1 - k.hop, 0.001)); qA.scale.setScalar(Math.max(k.hop, 0.001));
      const draw = k.come > 0.98 && k.hop < 0.02 ? smoothDraw(t(s, 'transfer')) : 0;
      a1.set(m.at(8).add(V(0, 0.45, 0.3)), m.at(7), 0.5, draw);
      a2.set(tmp.lerpVectors(m.at(3), m.at(7), 0.5).add(V(0, 0.1, 0.2)), m.at(3).add(V(0.1, 0.5, 0.2)), 0.35, draw);
    });
    function smoothDraw(c) { const r = ((c % M.XFER.run) / M.XFER.run - 0.25) / 0.07; return Math.min(Math.max(r, 0), 1); }
  }

  // ---------- 2.2 the pKa ladder: the equilibrium runs downhill, toward the weaker acid ----------
  {
    const X = ST.scale, B = graphBoard(root, { at: [X - 1.2, -6.2, 0], x: [0, 1], y: [-10, 50], unit: [2.4, 0.2], grid: [0, 10], ticks: [1, 10] });
    const lg = asm('ladder', root, { title: "La escalera de pKa", sub: "ácidos fuertes abajo, débiles arriba" });
    const dots = M.LADDER.map(k => { const d = dot(lg, { r: 0.12, pal: 'ink', name: M.NAME[k] }); putAt(B, d, 0.5, M.PKA[k]); return d; });
    const pg = asm('pair', root, { title: "Este equilibrio", sub: "el ácido de cada lado, en la escalera" });
    const L = dot(pg, { r: 0.22, pal: 'red', name: "Ácido de la izquierda" }), R = dot(pg, { r: 0.22, pal: 'blue', name: "Ácido de la derecha" });
    const ar = arrow(pg, 'red', { name: "Hacia dónde va", r: 0.05, head: 0.35, headR: 0.17 });
    labels.push(...B.tickLabels({ xName: '', yName: "p<i>K</i><sub>a</sub>", xTicks: false }),
      ...M.LADDER.map(k => mark(M.NAME[k], () => B.P(1, M.PKA[k]).add(V(0.9, 0, 0)), 'tick')),
      ...M.LADDER.map(k => mark(sup(M.PKA[k]), () => B.P(0, M.PKA[k]).add(V(-0.1, 0, 0.1)), 'tick')),
      live(() => V(X + 2.2, 6.9, 0), () => M.pairNow(t(S, 'scale')).eq, 'board'),
      live(() => V(X + 2.2, -8.0, 0), () => { const p = M.pairNow(t(S, 'scale')), lk = M.logK(p.left, p.right); return `K = 10<sup>${sup(+lk.toFixed(1))}</sup>: ${lk > 0 ? "se favorecen los productos" : "se favorecen los reactivos"}`; }));
    void dots;
    const a = V(), b = V();
    ups.push(s => {
      const p = M.pairNow(t(s, 'scale'));
      putAt(B, L, 0.5, M.PKA[p.left], 0.2); putAt(B, R, 0.5, M.PKA[p.right], 0.2);
      // the arrow: from the stronger acid (lower pKa) to the weaker
      const lo = Math.min(M.PKA[p.left], M.PKA[p.right]), hi = Math.max(M.PKA[p.left], M.PKA[p.right]);
      a.copy(B.P(0.08, lo, 0.3)); b.copy(B.P(0.08, hi, 0.3)).sub(a);
      setArrow(ar, a, b, 1);
    });
  }

  // ---------- 2.3 the atom: pKa across row 2 and down group 17 ----------
  {
    const X = ST.ario, B = graphBoard(root, { at: [X - 5, -1.4, 0], x: [0, 7], y: [-15, 55], unit: [1.45, 0.09], grid: [0, 10], ticks: [1, 10] });
    const bg = asm('bars', root, { title: "pKa de cada H–A", sub: "abajo: ácido más fuerte" });
    const bs = bars(B, bg, M.ARIO.length, { pal: 'blue', name: "pKa" });
    bs.set(M.ARIO.map((a, k) => [k + 0.15, k + 0.85, M.PKA[a.k]]));
    const hg = asm('this', root, { title: "Este ácido", sub: "y el anión que queda" });
    const hi = bars(B, hg, 1, { pal: 'red', name: "pKa de este ácido", depth: 0.16 });
    const ion = cloud(hg, { pal: 'red', opacity: 0.3, r: 1, name: "Base conjugada" });
    labels.push(...B.tickLabels({ xName: '', yName: "p<i>K</i><sub>a</sub>", xTicks: false }),
      ...M.ARIO.map((a, k) => mark(M.NAME[a.k], () => B.P(k + 0.5, 0).add(V(0, M.PKA[a.k] > 0 ? -0.35 : 0.35, 0.2)), 'tick')),
      ...M.ARIO.map((a, k) => mark(sup(M.PKA[a.k]), () => B.P(k + 0.5, M.PKA[a.k]).add(V(0, M.PKA[a.k] > 0 ? 0.3 : -0.3, 0.2)), 'tick')),
      mark("a lo largo del periodo 2: electronegatividad", () => B.P(1.5, 52).add(V(0, 0.4, 0))), mark("hacia abajo en el grupo 17: tamaño", () => B.P(5, 52).add(V(0, 0.4, 0))),
      live(() => V(X + 5.4, 3.4, 0), () => `${M.arioNow(t(S, 'ario')).base}`, 'board'));
    ups.push(s => {
      const c = t(s, 'ario'), { i, j, u } = M.arioAt(c), k = u < 0.5 ? i : j, a = M.ARIO[k];
      hi.set([[k + 0.1, k + 0.9, M.PKA[a.k]]]);
      // the conjugate base, sized by its radius (row 2 all about the same; group 17 by ionic radius)
      const r = (a.r ?? 133) / 133;
      ion.position.set(X + 5.4, 1.4, 0); ion.scale.setScalar(r * (0.9 + 0.1 * Math.cos(c * 2)));
    });
  }

  // ---------- 2.4 resonance: one oxygen holds ethoxide's charge; phenoxide and acetate share it ----------
  {
    const X = ST.reso;
    M.RESO.forEach((R, n) => {
      const y = 3.4 - n * 3.4, g = asm(R.key, root, { title: R.name[0].toUpperCase() + R.name.slice(1), sub: `la base conjugada de ${M.NAME[R.acid]}, pKa ${M.PKA[R.acid]}` });
      const m = mol(g, R.key, { at: [X, y, 0], unit: 1.1, scale: 0.65, name: nm });
      m.group.position.sub(heavyC(m, R.key));
      const qg = asm(`q${n}`, root, { title: "Dónde está la carga", sub: Object.keys(R.share).length > 1 ? `repartida entre ${Object.keys(R.share).length} átomos` : "toda en un oxígeno" });
      const cl = Object.entries(R.share).map(([i, w]) => { const q = cloud(qg, { pal: 'red', opacity: 0.18 + 0.2 * w, r: 0.35 + 0.55 * w, name: "Carga negativa" }); q.position.copy(m.at(+i)); return q; });
      labels.push(mark(`p<i>K</i><sub>a</sub> ${M.PKA[R.acid]}`, () => V(X + 4.4, y, 0), 'board'), mark(R.name, () => V(X - 4.4, y, 0)));
      ups.push(s => { const p = M.pulse(t(s, 'reso')); cl.forEach(q => q.scale.setScalar(p)); });
    });
  }

  // ---------- 2.5 induction: one, two, three chlorines pull on the carboxylate ----------
  {
    const X = ST.induct;
    const g = asm('chloro', root, { title: "Ácido acético y sus derivados clorados", sub: "cada Cl atrae densidad electrónica a través de los enlaces σ" });
    const shown = M.INDUCT.map(I => { const piv = new THREE.Group(); piv.position.set(X, 0.4, 0); g.add(piv); const m = mol(piv, I.key, { unit: 1.3, scale: 0.7, name: nm }); m.group.position.sub(heavyC(m, I.key)); return { I, piv, m }; });
    const pg = asm('pull', root, { title: "La atracción inductiva", sub: "hacia cada cloro, lejos del O–H" });
    const arrows = [0, 1, 2].map(() => arrow(pg, 'blue', { name: "Atracción de electrones hacia el Cl" }));
    const B = graphBoard(root, { at: [X - 3, -4.6, 0], x: [0, 3], y: [0, 5], unit: [2, 0.36], grid: [0, 1], ticks: [1, 1] });
    const bg = asm('pka', root, { title: "pKa", sub: "baja con cada cloro: un ácido más fuerte" });
    const bs = bars(B, bg, 4, { pal: 'blue', name: "pKa" }); bs.set(M.INDUCT.map((I, k) => [k * 0.75 + 0.1, k * 0.75 + 0.6, M.PKA[I.k]]));
    const hb = bars(B, bg, 1, { pal: 'red', name: "Este ácido", depth: 0.16 });
    labels.push(...B.tickLabels({ xName: '', yName: "p<i>K</i><sub>a</sub>", xTicks: false }),
      ...M.INDUCT.map((I, k) => mark(`${M.PKA[I.k]}`, () => B.P(k * 0.75 + 0.35, M.PKA[I.k]).add(V(0, 0.3, 0.2)), 'tick')),
      ...M.INDUCT.map((I, k) => mark(`${I.n} Cl`, () => B.P(k * 0.75 + 0.35, 0).add(V(0, -0.3, 0)), 'tick')),
      live(() => V(X, 3.6, 0), () => M.NAME[M.indNow(t(S, 'induct')).k], 'board'));
    const a = V(), d = V();
    ups.push(s => {
      const c = t(s, 'induct'), { i, j, u } = M.indAt(c), k = u < 0.5 ? i : j;
      shown.forEach((o, n) => { const w = n === i ? 1 - u : n === j ? u : 0; o.piv.visible = w > 0.01; o.piv.scale.setScalar(Math.max(w, 0.001)); o.piv.rotation.y = 0.35 * Math.sin(c * 0.5); });
      hb.set([[k * 0.75 + 0.05, k * 0.75 + 0.65, M.PKA[M.INDUCT[k].k]]]);
      // arrows along each C–Cl bond, pointing at the Cl
      const o = shown[k], cl = o.m.src.atoms.map((x, n) => x[0] === 'Cl' ? n : -1).filter(n => n >= 0), cc = o.m.src.bonds.find(([p, q]) => cl.includes(p) || cl.includes(q));
      arrows.forEach((ar, n) => {
        if (n >= cl.length) { setArrow(ar, a, d, 0); return; }
        const ci = o.m.src.bonds.find(([p, q]) => p === cl[n] || q === cl[n]), cc2 = ci[0] === cl[n] ? ci[1] : ci[0];
        o.m.at(cc2, a); o.m.at(cl[n], d); d.sub(a).multiplyScalar(0.75); a.addScaledVector(d, 0.1).z += 0.5;
        setArrow(ar, a, d, 1);
      });
      void cc;
    });
  }

  // ---------- 2.6 a Lewis acid: BF₃ takes ammonia's lone pair ----------
  {
    const X = ST.lewis, U = 1.4, A = MOLS.adduct;
    const g = asm('adduct', root, { title: "BF₃ y NH₃", sub: "un nuevo enlace B–N con el par libre del N" });
    const m = mol(g, A, { at: [X, 0, 0], unit: U, scale: 0.7, name: nm });
    // the bonded pose is geom's adduct; the apart pose flattens BF₃ (planar, F–B 1.31 Å) and moves NH₃ back along B→N
    const end = m.P.map(p => p.clone()), axis = V().subVectors(end[0], end[1]).normalize(), start = end.map(p => p.clone());
    for (const f of [2, 3, 4]) { const r = V().subVectors(end[f], end[1]); r.addScaledVector(axis, -r.dot(axis)).normalize().multiplyScalar(1.31 * U); start[f].copy(end[1]).add(r); }
    for (const n of [0, 5, 6, 7]) start[n].addScaledVector(axis, M.BN.far * U);
    const lg = asm('lp', root, { title: "El par libre del N", sub: "los electrones de la base de Lewis" });
    const lp = cloud(lg, { pal: 'red', opacity: 0.3, r: 0.4, stretch: [1, 1.6, 1], name: "Par libre" });
    const ar = curly(lg);
    const pos = end.map(p => p.clone()), up = V(0, 1, 0), mid = V();
    labels.push(live(() => V(X, 3.4, 0), () => M.lewisU(t(S, 'lewis')) > 0.6 ? "F₃B⁻–N⁺H₃: el aducto" : "BF₃: orbital p vacío en el B", 'board'),
      live(() => m.at(1).add(V(0, -0.8, 0)), () => M.lewisU(t(S, 'lewis')) > 0.6 ? "B −1" : 'B'), live(() => m.at(0).add(V(0, -0.8, 0)), () => M.lewisU(t(S, 'lewis')) > 0.6 ? "N +1" : 'N'));
    ups.push(s => {
      const u = M.lewisU(t(s, 'lewis'));
      pos.forEach((p, i) => p.lerpVectors(start[i], end[i], u)); m.pose(pos); m.order([0, 1], u);
      lp.position.copy(m.at(0)).addScaledVector(axis, -0.55 * (1 - u) - 0.3); lp.quaternion.setFromUnitVectors(up, axis);
      lp.scale.setScalar(Math.max(1 - u, 0.001));
      mid.lerpVectors(m.at(0), m.at(1), 0.5);
      ar.set(lp.position.clone().add(V(0, 0.3, 0.2)), m.at(1).add(V(0, 0.35, 0.2)), 0.4, u < 0.05 ? 1 : 0);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
