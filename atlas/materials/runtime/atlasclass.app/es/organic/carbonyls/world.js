// The figure: one scene per idea, spread along +x. The carbonyl is drawn with its charge (red on O, blue on C) and π
// orbital; additions are org.js mechanisms; equilibria and rates are on graph paper. Colour code: red for the
// nucleophile, the O's negative end and the lit bar or curve, blue for the carbonyl carbon's positive end and the
// other bars.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, bars, V } from '../kit.js';
import { mol, mech, curly, cloud, pOrbital, frame, MOLS } from '../org.js';
import * as M from './model.js';

export const ST = { polar: 0, attack: 26, hydrate: 52, imine: 78, wittig: 104 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const nm = (i, el) => ({ H: "Hidrógeno", C: "Carbono", O: "Oxígeno", N: "Nitrógeno", bond: "Enlace" })[el] ?? el;
const heavyC = src => { const h = src.atoms.filter(a => a[0] !== 'H'); return h.reduce((p, a) => p.add(V(a[1], a[2], a[3])), V()).multiplyScalar(1 / h.length); };
const place = (parent, key, at, unit, pals = {}) => {
  const piv = new THREE.Group(); piv.position.set(...at); parent.add(piv);
  const m = mol(piv, key, { unit, scale: 0.72, name: nm, pals }); m.group.position.copy(heavyC(MOLS[key])).multiplyScalar(-unit);
  return { piv, m };
};

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = M.tOf;

  // ---------- 9.1 the polar C=O ----------
  {
    const X = ST.polar, U = 1.5;
    const items = M.POLAR.map(p => {
      const g = asm(p.key, root, { title: p.name[0].toUpperCase() + p.name.slice(1), sub: p.kind });
      const src = MOLS[p.key], P = frame(src, [p.C, p.O, src.bonds.find(([a, b]) => (a === p.C || b === p.C) && a !== p.O && b !== p.O).find(i => i !== p.C)], [0, 0, 0], [1, 0, 0], [0, 1, 0]);
      const piv = new THREE.Group(); piv.position.set(X - 0.8, 0.4, 0); g.add(piv);
      const m = mol(piv, { atoms: src.atoms.map(([el], i) => [el, ...P[i].toArray()]), bonds: src.bonds }, { unit: U, scale: 0.75, name: nm });
      const cg = asm(`${p.key}q`, piv, { title: "La carga del enlace", sub: "el O atrae los electrones compartidos: δ− en el O, δ+ en el C" });
      const o = cloud(cg, { pal: 'red', opacity: 0.25, r: 0.75, name: "δ− en el oxígeno" }); o.position.copy(P[p.O]).multiplyScalar(U);
      const c = cloud(cg, { pal: 'blue', opacity: 0.22, r: 0.6, name: "δ+ en el carbono" }); c.position.copy(P[p.C]).multiplyScalar(U);
      const pg = asm(`${p.key}p`, piv, { title: "El enlace π", sub: "orbitales p en el C y el O, por encima y por debajo del plano" });
      pOrbital(pg, P[p.C].clone().multiplyScalar(U), V(0, 0, 1), { pal: 'blue', opacity: 0.16, len: 0.55 });
      pOrbital(pg, P[p.O].clone().multiplyScalar(U), V(0, 0, 1), { pal: 'blue', opacity: 0.16, len: 0.55 });
      return { piv, m, P, p };
    });
    let k = 0;
    labels.push(live(() => V(X, 4.2, 0), () => `${M.POLAR[k].name}: ${M.POLAR[k].kind}`, 'board'),
      live(() => items[k].m.at(items[k].p.O).add(V(0.5, 0.8, 0.5)), () => 'δ−'), live(() => items[k].m.at(items[k].p.C).add(V(-0.2, 0.9, 0.5)), () => 'δ+'));
    ups.push(s => { const c = t(s, 'polar'), { i, j, u } = M.plAt(c); k = u < 0.5 ? i : j;
      items.forEach((o, n) => { o.piv.visible = n === k; o.piv.rotation.y = 0.5 * Math.sin(c * 0.6); o.piv.rotation.x = 0.25; }); });
  }

  // ---------- 9.2 hydride adds to acetone at ~107°, then acid gives the alcohol ----------
  {
    const X = ST.attack, U = 1.3, src = MOLS.acetone;
    const P = frame(src, [1, 3, 0], [0, 0, 0], [1, 0, 0], [0, 1, 0]);
    const a = M.ANGLE * Math.PI / 180, d = V(Math.cos(a), 0, Math.sin(a));
    // 0–9 acetone (1 C=O carbon, 3 O), 10 hydride H, 11 the proton from acid workup
    const Hp0 = V(3.6, -0.6, -2.2);
    const reac = [...P, d.clone().multiplyScalar(3.2), Hp0];
    const tet = reac.map(p => p.clone());
    for (const [c, hs] of [[0, [4, 5, 6]], [2, [7, 8, 9]]]) { const sh = V(0.12, 0, -0.45); tet[c].add(sh); for (const h of hs) tet[h].add(sh); }
    tet[3] = V(1.36, 0, 0).add(V(0.05, 0, -0.45)); tet[10] = d.clone().multiplyScalar(1.1);
    const prod = tet.map(p => p.clone()); prod[11] = tet[3].clone().add(V(0.35, 0, -0.9));
    const g = asm('hydride', root, { title: "Acetona e hidruro", sub: "el H⁻ (del NaBH₄) se adiciona al C; el par π del C=O pasa al O" });
    const piv = new THREE.Group(); piv.position.set(X, 0.4, 0); g.add(piv);
    const m = mech(piv, { els: [...src.atoms.map(a2 => a2[0]), 'H', 'H'], poses: [reac, tet, prod],
      bonds: [...src.bonds.map(([i, j, o]) => [i, j, i === 1 && j === 3 ? [2, 1, 1] : [o, o, o]]), [1, 10, [0, 1, 1]], [3, 11, [0, 0, 1]]] },
      { unit: U, scale: 0.72, name: nm, pals: { 10: 'red', 1: 'blue', 3: 'red' } });
    const ag = asm('nu', root, { title: "Las flechas curvas", sub: "H⁻ hacia el C; el par π hacia el O" });
    const a1 = curly(ag), a2 = curly(ag);
    let u = 0;
    labels.push(live(() => V(X, 4.2, 0), () => M.ADD.states[Math.round(u)], 'board'),
      live(() => m.at(10).add(V(0.4, 0.4, 0.3)), () => u < 0.5 ? `H⁻, que entra a cerca de ${M.ANGLE}°` : ''),
      live(() => m.at(3).add(V(0.5, 0.4, 0.3)), () => u > 0.5 && u < 1.5 ? '−' : ''),
      live(() => V(X + 3.2, -2.4, 0), () => u > 0.5 ? "H⁺ (tratamiento ácido)" : ''));
    const A = V(), B = V();
    ups.push(s => {
      const c = t(s, 'attack'); u = M.addAt(c).u; m.set(u);
      m.balls[11].visible = u > 0.6;
      const w = 1 - M.smooth((u - 0.05) / 0.35);
      a1.set(m.at(10, A), m.at(1, B).add(V(0, 0.2, 0)), 0.3, w);
      m.at(1, A).lerp(m.at(3, B), 0.5); a2.set(A.add(V(0, 0.3, 0)), m.at(3, B).add(V(0.2, 0.35, 0)), 0.3, w);
      piv.rotation.y = -0.55 + 0.2 * Math.sin(c * 0.4); piv.rotation.x = 0.35;
    });
  }

  // ---------- 9.3 hydrates: how much of each carbonyl adds water ----------
  {
    const X = ST.hydrate;
    const G = graphBoard(root, { at: [X - 5.1, -2.0, 0], x: [0, 3], y: [-3, 4], unit: [3.4, 0.7], grid: [0, 1], ticks: [1, 1] });
    const bg = asm('logk', root, { title: "Constantes de hidratación", sub: "log₁₀ K, K = [hidrato] / [carbonilo] en agua" });
    bars(G, bg, 3, { pal: 'blue', name: "log K" }).set(M.HYD.map((h, k) => [k + 0.25, k + 0.75, Math.log10(h.K)]));
    const hg = asm('thisk', root, { title: "Este carbonilo", sub: "su constante de hidratación" });
    const hb = bars(G, hg, 1, { pal: 'red', name: "Este carbonilo", depth: 0.16 });
    const items = M.HYD.map((h, k) => { const g = asm(`h${k}`, root, { title: h.name[0].toUpperCase() + h.name.slice(1), sub: `${M.pct(h.K)}% de hidrato en el equilibrio` });
      return place(g, h.key, G.P(k + 0.5, 4).add(V(0, 1.6, 0)).toArray(), 0.75).piv; });
    let k = 0;
    labels.push(...G.tickLabels({ xName: '', yName: "log<sub>10</sub> <i>K</i>", xTicks: false }),
      ...M.HYD.map((h, n) => mark(h.name, () => G.P(n + 0.5, -3).add(V(0, -0.4, 0.1)), 'tick')),
      live(() => V(X, -5.4, 0), () => `${M.HYD[k].name}: ${M.pct(M.HYD[k].K)}% de hidrato`, 'board'));
    ups.push(s => { const c = t(s, 'hydrate'), { i, j, u } = M.hyAt(c); k = u < 0.5 ? i : j;
      hb.set([[k + 0.2, k + 0.8, Math.log10(M.HYD[k].K)]]);
      items.forEach((p, n) => { p.rotation.y = n === k ? 0.6 * Math.sin(c * 0.8) : 0; }); });
  }

  // ---------- 9.4 imines: the rate peaks near pH 4.5 ----------
  {
    const X = ST.imine, top = M.rate(M.BEST_PH);
    const g = asm('imine', root, { title: "Una imina", sub: "acetona + metilamina, menos agua: C=N" });
    const { piv } = place(g, 'imine', [X, 1.4, 0], 1.0, { 3: 'red' });
    const G = graphBoard(root, { at: [X - 5, -5.2, 0], x: [0, 10], y: [0, 1], unit: [1, 3.6], grid: [1, 0.25], ticks: [1, 100] });
    const cg = asm('rate', root, { title: "Velocidad frente al pH", sub: "esquema: demasiado ácido inmoviliza la amina, demasiado básico deja el OH sin protonar" });
    curve(G, cg, x => M.rate(x) / top, 0, 10, { r: 0.045, pal: 'red' });
    const pt = dot(cg, { r: 0.15, pal: 'blue', name: "Este pH" });
    let pH = 0;
    labels.push(...G.tickLabels({ xName: 'pH', yName: 'rate' }),
      mark(`más rápida cerca de pH ${M.BEST_PH}`, () => G.P(M.BEST_PH, 1).add(V(0, 0.45, 0.2)), 'tick'),
      live(() => V(X + 3.6, -0.8, 0), () => `pH ${pH.toFixed(1)}: ${pH < 3.5 ? "amina en su mayor parte protonada" : pH > 6 ? "muy poco ácido" : "más o menos correcto"}`));
    ups.push(s => { const c = t(s, 'imine'); pH = M.phAt(c); putAt(G, pt, pH, M.rate(pH) / top, 0.1); piv.rotation.y = 0.5 * Math.sin(c * 0.5); });
  }

  // ---------- 9.5 the Wittig reaction: acetone → 2-methylpropene ----------
  {
    const X = ST.wittig;
    const g1 = asm('ketone', root, { title: "Acetona", sub: "su oxígeno del C=O (rojo) será reemplazado" });
    const a = place(g1, 'acetone', [X - 3.4, 0.6, 0], 0.95, { 3: 'red' });
    const g2 = asm('alkene', root, { title: "2-Metilpropeno", sub: "el CH₂ del iluro (azul) ahora donde estaba el O" });
    const b = place(g2, 'isobutene', [X + 3.4, 0.6, 0], 0.95, { 0: 'blue' });
    const ag = asm('swap', root, { title: "Ph₃P=CH₂", sub: "el iluro cambia su CH₂ por el O y deja Ph₃P=O" });
    const ar = curly(ag, { r: 0.05, name: "Reacción de Wittig" });
    labels.push(mark("Ph<sub>3</sub>P=CH<sub>2</sub>", () => V(X, 2.2, 0), 'board'), mark("+ Ph<sub>3</sub>P=O", () => V(X + 3.6, -2.2, 0)));
    ups.push(s => { const c = t(s, 'wittig'), { i, u } = M.witAt(c), w = i === 0 ? u : 1 - u;
      ar.set(V(X - 1.4, 1.1, 0), V(X + 1.4, 1.1, 0), 0.25, 0.3 + 0.7 * w);
      a.piv.rotation.y = 0.5 * Math.sin(c * 0.6); b.piv.rotation.y = 0.5 * Math.sin(c * 0.6 + 1); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
