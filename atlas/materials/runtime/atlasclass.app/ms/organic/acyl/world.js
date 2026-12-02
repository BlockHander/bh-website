// The figure: one scene per idea, spread along +x. The addition–elimination is an org.js mechanism with its energy
// profile; the reactivity ladder, the esterification yield and the acid's ionization are on graph paper. Colour code:
// red for the nucleophile and what it makes (the lit bar or curve, the O's charge), blue for the leaving group and the
// other bars.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, bars, V } from '../kit.js';
import { part, cyl } from '../engine/parts.js';
import { mol, mech, curly, cloud, energyPath, frame, tet, MOLS } from '../org.js';
import * as M from './model.js';

export const ST = { tetra: 0, dimer: 26, ladder: 52, fischer: 78, amide: 104 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const nm = (i, el) => ({ H: "Hidrogen", C: "Karbon", O: "Oksigen", N: "Nitrogen", Cl: "Klorin", bond: "Ikatan" })[el] ?? el;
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

  // ---------- 10.3 addition–elimination: methoxide and acetyl chloride ----------
  {
    const X = ST.tetra, U = 1.15;
    const P = frame('acetylchloride', [1, 3, 0], [0, 0, 0], [1, 0, 0], [0, 1, 0]);
    const clDir = P[2].clone().normalize(), a = 105 * Math.PI / 180, d = V(Math.cos(a), 0, Math.sin(a));
    const me = (O, dir) => { const C = O.clone().addScaledVector(dir.clone().normalize(), 1.42); return [O, C, ...tet(C, dir.clone().normalize(), V(0, 1, 0))]; };
    // 0–6 acetyl chloride (1 C=O carbon, 2 Cl, 3 O), 7 O⁻ of methoxide, 8 its C, 9–11 H
    const O0 = d.clone().multiplyScalar(3.4), reac = [...P, ...me(O0, d)];
    const tet1 = reac.map(p => p.clone());
    const sh = V(0, 0, -0.42);
    for (const i of [0, 4, 5, 6]) tet1[i].add(sh); tet1[2] = clDir.clone().multiplyScalar(1.85).add(sh); tet1[3] = V(1.36, 0, 0).add(sh);
    me(d.clone().multiplyScalar(1.43), d.clone().add(V(0.7, 0, 0.2))).forEach((p, k) => { tet1[7 + k] = p; });
    const prod = P.map(p => p.clone()).concat(Array(5).fill(0).map(() => V()));
    prod[2] = clDir.clone().multiplyScalar(2.6).add(V(0, 0, -2.6));
    const out = clDir.clone().multiplyScalar(1.34), dir2 = clDir.clone().multiplyScalar(0.5).add(V(0.85, 0, 0)).normalize();
    me(out, dir2).forEach((p, k) => { prod[7 + k] = p; });
    const g = asm('acyl', root, { title: "Asetil klorida dan metoksida", sub: "nukleofil menambah; kemudian kumpulan penyingkir pergi" });
    const piv = new THREE.Group(); piv.position.set(X - 0.4, 1.0, 0); g.add(piv);
    const src = MOLS.acetylchloride;
    const m = mech(piv, { els: [...src.atoms.map(x => x[0]), 'O', 'C', 'H', 'H', 'H'], poses: [reac, tet1, prod],
      bonds: [[0, 1, [1, 1, 1]], [1, 2, [1, 1, 0]], [1, 3, [2, 1, 2]], [0, 4, [1, 1, 1]], [0, 5, [1, 1, 1]], [0, 6, [1, 1, 1]], [1, 7, [0, 1, 1]], [7, 8, [1, 1, 1]], [8, 9, [1, 1, 1]], [8, 10, [1, 1, 1]], [8, 11, [1, 1, 1]]] },
      { unit: U, scale: 0.72, name: nm, pals: { 7: 'red', 2: 'blue' } });
    const ag = asm('arrows', root, { title: "Anak panah melengkung", sub: "tambah: Nu ke dalam C, pasangan π ke O; kemudian pasangan kembali dan Cl⁻ meninggalkan" });
    const arr = [curly(ag), curly(ag), curly(ag), curly(ag, { pal: 'blue' })];
    const E2 = energyPath(M.AEE);
    const G = graphBoard(root, { at: [X - 5.2, -5.6, 0], x: [0, 2], y: [0, 4.5], unit: [3.0, 0.5], grid: [0, 1], ticks: [1, 100] });
    const eg = asm('profile', root, { title: "Tenaga sepanjang tindak balas", sub: "dua langkah; perantaraan tetrahedral di lembah" });
    curve(G, eg, E2, 0, 2, { r: 0.04 });
    const pt = dot(eg, { r: 0.15, pal: 'red', name: "Kedudukan tindak balas" });
    let u = 0;
    labels.push(live(() => V(X, 4.6, 0), () => M.AE.states[Math.round(u)], 'board'),
      live(() => m.at(7).add(V(0.4, 0.4, 0.3)), () => u < 0.5 ? '−' : ''), live(() => m.at(3).add(V(0.4, 0.4, 0.3)), () => u > 0.5 && u < 1.5 ? '−' : ''),
      live(() => m.at(2).add(V(0.4, 0.4, 0.3)), () => u > 1.5 ? '−' : ''),
      mark("perantaraan tetrahedral", () => G.P(1, M.AEE[2][1]).add(V(0, -0.45, 0.1)), 'tick'),
      ...G.tickLabels({ xName: "kemajuan tindak balas", yName: "<i>G</i>", xTicks: false }));
    const A = V(), B = V();
    ups.push(s => {
      const c = t(s, 'tetra'); u = M.aeAt(c).u; m.set(u); putAt(G, pt, u, E2(u), 0.1);
      const w1 = 1 - M.smooth((u - 0.05) / 0.35), w2 = u > 0.95 && u < 1.25 ? 1 : 0;
      arr[0].set(m.at(7, A), m.at(1, B).add(V(0, 0.2, 0)), 0.3, w1);
      m.at(1, A).lerp(m.at(3, B), 0.5); arr[1].set(A.add(V(0, 0.3, 0)), m.at(3, B).add(V(0.2, 0.35, 0)), 0.3, w1);
      arr[2].set(m.at(3, A).add(V(0.1, -0.35, 0)), m.at(1, B).lerp(m.at(3, A), 0.4), -0.3, w2);
      m.at(1, A).lerp(m.at(2, B), 0.5); arr[3].set(A, m.at(2, B).add(V(-0.2, -0.3, 0)), 0.3, w2);
      piv.rotation.y = -0.5 + 0.15 * Math.sin(c * 0.4); piv.rotation.x = 0.3;
    });
  }

  // ---------- 10.1 acetic acid: hydrogen-bonded dimers ----------
  {
    const X = ST.dimer, U = 1.25, src = MOLS.aceticacid;
    // one molecule with its C=O and O–H facing +x; the other its image through the point between them
    const P = frame(src, [1, 2, 0], [0, 0, 0], [1, 0, 0], [0, 1, 0]);
    const mid = P[2].clone().add(P[3]).multiplyScalar(0.5).add(V(1.35, 0, 0));
    const Q = P.map(p => mid.clone().multiplyScalar(2).sub(p));
    const g = asm('dimer', root, { title: "Asid asetik, dua molekul", sub: "berpasangan melalui dua ikatan hidrogen, O–H···O=C" });
    const piv = new THREE.Group(); piv.position.set(X - mid.x * U, 0.6, 0); g.add(piv);
    const a = mol(piv, { atoms: src.atoms.map(([el], i) => [el, ...P[i].toArray()]), bonds: src.bonds }, { unit: U, scale: 0.72, name: nm });
    const b = mol(piv, { atoms: src.atoms.map(([el], i) => [el, ...Q[i].toArray()]), bonds: src.bonds }, { unit: U, scale: 0.72, name: nm });
    const hg = asm('hbonds', piv, { title: "Ikatan hidrogen", sub: "setiap O–H kepada C=O molekul yang satu lagi" });
    const link = (p, q) => { const L = p.distanceTo(q) * U, m2 = part(hg, cyl(0.05, L, 10), { pal: 'red', tone: 'hi', name: "Ikatan hidrogen" }); m2.position.copy(p).add(q).multiplyScalar(U / 2); m2.quaternion.setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize()); m2.userData.home = null; };
    link(P[7], Q[2]); link(Q[7], P[2]);
    void a; void b;
    labels.push(mark(`t.d. ${M.ACID.bp} °C`, () => V(X, -3.0, 0), 'board'));
    ups.push(s => { const c = t(s, 'dimer'); piv.rotation.x = 0.4 * Math.sin(c * 0.5); });
  }

  // ---------- 10.2 the ladder: leaving group and its acid's pKa ----------
  {
    const X = ST.ladder;
    const items = M.LADDER.map((l, k) => { const g = asm(l.key === 'acetylchloride' ? 'chloride' : l.key, root, { title: `${l.name[0].toUpperCase() + l.name.slice(1)}, ${/^[aeiou]/.test(l.cls) ? 'an' : 'a'} ${l.cls}`, sub: `kumpulan penyingkir ${l.lg}; asidnya ${l.acid}, pKa ${l.pKa}` });
      return place(g, l.key, [X - 4.2, 4.6 - k * 2.9, 0], 0.72, { [l.X]: 'blue' }); });
    const G = graphBoard(root, { at: [X - 0.4, -3.8, 0], x: [0, 4], y: [-10, 40], unit: [1.4, 0.16], grid: [0, 10], ticks: [1, 10] });
    const bg = asm('pka', root, { title: "pKa asid kumpulan penyingkir", sub: "lebih rendah: bes lebih lemah, kumpulan penyingkir lebih baik, terbitan lebih reaktif" });
    bars(G, bg, 4, { pal: 'blue', name: "pKa" }).set(M.LADDER.map((l, k) => [k + 0.2, k + 0.8, l.pKa]));
    const hg = asm('thisone', root, { title: "Terbitan ini", sub: "pKa kumpulan penyingkirnya" });
    const hb = bars(G, hg, 1, { pal: 'red', name: "Terbitan ini", depth: 0.16 });
    let k = 0;
    labels.push(...G.tickLabels({ xName: '', yName: 'pKa', xTicks: false }),
      ...M.LADDER.map((l, n) => mark(l.acid, () => G.P(n + 0.5, -10).add(V(0, -0.4, 0.1)), 'tick')),
      mark("lebih reaktif ← → kurang reaktif", () => G.P(2, -10).add(V(0, -1.1, 0.1)), 'tick'),
      live(() => V(X + 2.4, 5.6, 0), () => `${M.LADDER[k].cls}: meninggalkan sebagai ${M.LADDER[k].lg}`, 'board'));
    ups.push(s => { const c = t(s, 'ladder'), { i, j, u } = M.ldAt(c); k = u < 0.5 ? i : j;
      hb.set([[k + 0.15, k + 0.85, M.LADDER[k].pKa]]);
      items.forEach((o, n) => { o.piv.rotation.y = n === k ? 0.6 * Math.sin(c * 0.8) : 0; o.piv.scale.setScalar(n === k ? 1.15 : 1); }); });
  }

  // ---------- 10.4 Fischer esterification: yield against equivalents of alcohol ----------
  {
    const X = ST.fischer;
    const g = asm('ester', root, { title: "Etil asetat", sub: "daripada asid asetik dan etanol, dengan asid; air ialah hasil yang satu lagi" });
    const { piv } = place(g, 'ethylacetate', [X, 3.8, 0], 1.0, { 2: 'red' });
    const G = graphBoard(root, { at: [X - 4.6, -4.4, 0], x: [0, 20], y: [0, 1], unit: [0.46, 4.6], grid: [2, 0.1], ticks: [2, 0.2] });
    const cg = asm('yield', root, { title: "Ester pada keseimbangan", sub: `K = ${M.FISCHER.K}: lebih banyak alkohol, lebih banyak ester (Le Chatelier)` });
    curve(G, cg, n => n >= 1 ? M.esterYield(n) : NaN, 1, 20, { r: 0.045, pal: 'red' });
    const pt = dot(cg, { r: 0.15, pal: 'blue', name: "Alkohol sebanyak ini" });
    let n = 1;
    labels.push(...G.tickLabels({ xName: "setara alkohol", yName: "pecahan ester" }),
      live(() => V(X + 2.2, -0.4, 0), () => `${n.toFixed(1)} setara: ${(100 * M.esterYield(n)).toFixed(0)}% ester`));
    ups.push(s => { const c = t(s, 'fischer'); n = M.nAt(c); putAt(G, pt, n, M.esterYield(n), 0.1); piv.rotation.y = 0.5 * Math.sin(c * 0.5); });
  }

  // ---------- 10.5 the amide: N's lone pair shared with the C=O ----------
  {
    const X = ST.amide, U = 1.5, src = MOLS.acetamide;
    const P = frame(src, [1, 3, 0], [0, 0, 0], [1, 0, 0], [0, 1, 0]);
    const g = asm('amide', root, { title: "Asetamida", sub: "rata di sekeliling C–N: pasangan elektron tunggal N dikongsi dengan C=O" });
    const piv = new THREE.Group(); piv.position.set(X, 0.4, 0); g.add(piv);
    mol(piv, { atoms: src.atoms.map(([el], i) => [el, ...P[i].toArray()]), bonds: src.bonds }, { unit: U, scale: 0.75, name: nm });
    const cg = asm('share', piv, { title: "Pasangan kongsian", sub: "ketumpatan berpindah dari N (biru) ke arah O (merah)" });
    const n = cloud(cg, { pal: 'blue', opacity: 0.22, r: 0.7, name: "Pasangan elektron tunggal N" }); n.position.copy(P[2]).multiplyScalar(U);
    const o = cloud(cg, { pal: 'red', opacity: 0.25, r: 0.75, name: "Cas negatif pada O" }); o.position.copy(P[3]).multiplyScalar(U);
    labels.push(live(() => V(X, -3.0, 0), () => "C–N separa ganda dua: tiada putaran bebas, N bukan bes"));
    ups.push(s => { const c = t(s, 'amide'), w = 0.5 + 0.5 * Math.sin(2 * Math.PI * c / M.AM.run);
      n.scale.setScalar(0.7 + 0.5 * (1 - w)); o.scale.setScalar(0.7 + 0.5 * w); piv.rotation.x = 0.3 * Math.sin(c * 0.4); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
