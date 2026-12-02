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
const nm = (i, el) => ({ H: "हाइड्रोजन", C: "कार्बन", O: "ऑक्सीजन", N: "नाइट्रोजन", bond: "बंध" })[el] ?? el;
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
      const cg = asm(`${p.key}q`, piv, { title: "आबंध का आवेश", sub: "O साझा इलेक्ट्रॉनों को खींचता है: O पर δ−, C पर δ+" });
      const o = cloud(cg, { pal: 'red', opacity: 0.25, r: 0.75, name: "ऑक्सीजन पर δ−" }); o.position.copy(P[p.O]).multiplyScalar(U);
      const c = cloud(cg, { pal: 'blue', opacity: 0.22, r: 0.6, name: "कार्बन पर δ+" }); c.position.copy(P[p.C]).multiplyScalar(U);
      const pg = asm(`${p.key}p`, piv, { title: "π आबंध", sub: "तल के ऊपर और नीचे C और O पर p कक्षक" });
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
    const g = asm('hydride', root, { title: "ऐसीटोन और हाइड्राइड", sub: "H⁻ (NaBH₄ से) C से जुड़ता है; C=O का π युग्म O पर चला जाता है" });
    const piv = new THREE.Group(); piv.position.set(X, 0.4, 0); g.add(piv);
    const m = mech(piv, { els: [...src.atoms.map(a2 => a2[0]), 'H', 'H'], poses: [reac, tet, prod],
      bonds: [...src.bonds.map(([i, j, o]) => [i, j, i === 1 && j === 3 ? [2, 1, 1] : [o, o, o]]), [1, 10, [0, 1, 1]], [3, 11, [0, 0, 1]]] },
      { unit: U, scale: 0.72, name: nm, pals: { 10: 'red', 1: 'blue', 3: 'red' } });
    const ag = asm('nu', root, { title: "वक्र तीर", sub: "H⁻ C में; π युग्म O पर" });
    const a1 = curly(ag), a2 = curly(ag);
    let u = 0;
    labels.push(live(() => V(X, 4.2, 0), () => M.ADD.states[Math.round(u)], 'board'),
      live(() => m.at(10).add(V(0.4, 0.4, 0.3)), () => u < 0.5 ? `H⁻, लगभग ${M.ANGLE}° पर आता हुआ` : ''),
      live(() => m.at(3).add(V(0.5, 0.4, 0.3)), () => u > 0.5 && u < 1.5 ? '−' : ''),
      live(() => V(X + 3.2, -2.4, 0), () => u > 0.5 ? "H⁺ (अम्ल उपचार)" : ''));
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
    const bg = asm('logk', root, { title: "जलयोजन स्थिरांक", sub: "log₁₀ K, K = [हाइड्रेट] / [कार्बोनिल] जल में" });
    bars(G, bg, 3, { pal: 'blue', name: "log K" }).set(M.HYD.map((h, k) => [k + 0.25, k + 0.75, Math.log10(h.K)]));
    const hg = asm('thisk', root, { title: "यह कार्बोनिल", sub: "इसका जलयोजन स्थिरांक" });
    const hb = bars(G, hg, 1, { pal: 'red', name: "यह कार्बोनिल", depth: 0.16 });
    const items = M.HYD.map((h, k) => { const g = asm(`h${k}`, root, { title: h.name[0].toUpperCase() + h.name.slice(1), sub: `साम्य पर ${M.pct(h.K)}% हाइड्रेट` });
      return place(g, h.key, G.P(k + 0.5, 4).add(V(0, 1.6, 0)).toArray(), 0.75).piv; });
    let k = 0;
    labels.push(...G.tickLabels({ xName: '', yName: "log<sub>10</sub> <i>K</i>", xTicks: false }),
      ...M.HYD.map((h, n) => mark(h.name, () => G.P(n + 0.5, -3).add(V(0, -0.4, 0.1)), 'tick')),
      live(() => V(X, -5.4, 0), () => `${M.HYD[k].name}: ${M.pct(M.HYD[k].K)}% हाइड्रेट`, 'board'));
    ups.push(s => { const c = t(s, 'hydrate'), { i, j, u } = M.hyAt(c); k = u < 0.5 ? i : j;
      hb.set([[k + 0.2, k + 0.8, Math.log10(M.HYD[k].K)]]);
      items.forEach((p, n) => { p.rotation.y = n === k ? 0.6 * Math.sin(c * 0.8) : 0; }); });
  }

  // ---------- 9.4 imines: the rate peaks near pH 4.5 ----------
  {
    const X = ST.imine, top = M.rate(M.BEST_PH);
    const g = asm('imine', root, { title: "एक इमीन", sub: "ऐसीटोन + मेथिलऐमीन, जल घटाकर: C=N" });
    const { piv } = place(g, 'imine', [X, 1.4, 0], 1.0, { 3: 'red' });
    const G = graphBoard(root, { at: [X - 5, -5.2, 0], x: [0, 10], y: [0, 1], unit: [1, 3.6], grid: [1, 0.25], ticks: [1, 100] });
    const cg = asm('rate', root, { title: "pH के सापेक्ष दर", sub: "योजनाबद्ध: बहुत अम्लीय होने से ऐमीन बँध जाती है, बहुत क्षारीय होने से OH प्रोटॉनित नहीं होता" });
    curve(G, cg, x => M.rate(x) / top, 0, 10, { r: 0.045, pal: 'red' });
    const pt = dot(cg, { r: 0.15, pal: 'blue', name: "यह pH" });
    let pH = 0;
    labels.push(...G.tickLabels({ xName: 'pH', yName: 'rate' }),
      mark(`pH ${M.BEST_PH} के पास सबसे तेज़`, () => G.P(M.BEST_PH, 1).add(V(0, 0.45, 0.2)), 'tick'),
      live(() => V(X + 3.6, -0.8, 0), () => `pH ${pH.toFixed(1)}: ${pH < 3.5 ? "ऐमीन अधिकतर प्रोटॉनित" : pH > 6 ? "अम्ल बहुत कम" : "लगभग सही"}`));
    ups.push(s => { const c = t(s, 'imine'); pH = M.phAt(c); putAt(G, pt, pH, M.rate(pH) / top, 0.1); piv.rotation.y = 0.5 * Math.sin(c * 0.5); });
  }

  // ---------- 9.5 the Wittig reaction: acetone → 2-methylpropene ----------
  {
    const X = ST.wittig;
    const g1 = asm('ketone', root, { title: "ऐसीटोन", sub: "उसका C=O ऑक्सीजन (लाल) बदला जाएगा" });
    const a = place(g1, 'acetone', [X - 3.4, 0.6, 0], 0.95, { 3: 'red' });
    const g2 = asm('alkene', root, { title: "2-मेथिलप्रोपीन", sub: "ऐलाइड का CH₂ (नीला) अब वहाँ जहाँ O था" });
    const b = place(g2, 'isobutene', [X + 3.4, 0.6, 0], 0.95, { 0: 'blue' });
    const ag = asm('swap', root, { title: "Ph₃P=CH₂", sub: "ऐलाइड अपना CH₂ देकर O ले लेता है, और Ph₃P=O बच जाता है" });
    const ar = curly(ag, { r: 0.05, name: "विटिग अभिक्रिया" });
    labels.push(mark("Ph<sub>3</sub>P=CH<sub>2</sub>", () => V(X, 2.2, 0), 'board'), mark("+ Ph<sub>3</sub>P=O", () => V(X + 3.6, -2.2, 0)));
    ups.push(s => { const c = t(s, 'wittig'), { i, u } = M.witAt(c), w = i === 0 ? u : 1 - u;
      ar.set(V(X - 1.4, 1.1, 0), V(X + 1.4, 1.1, 0), 0.25, 0.3 + 0.7 * w);
      a.piv.rotation.y = 0.5 * Math.sin(c * 0.6); b.piv.rotation.y = 0.5 * Math.sin(c * 0.6 + 1); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
