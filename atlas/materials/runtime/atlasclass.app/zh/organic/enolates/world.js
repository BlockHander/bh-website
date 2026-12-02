// The figure: one scene per idea, spread along +x. The keto–enol shift is an org.js mechanism; the α-hydrogen
// acidities are bars on graph paper, with the bases' own pKa values as lines; the aldol is three molecules in a row.
// Colour code: red for the α carbon and what it becomes (the enolate's charge, the new C–C bond's nucleophilic end),
// blue for the carbonyl carbon it attacks.
import * as THREE from 'three';
import { graphBoard, putAt, bars, V } from '../kit.js';
import { part } from '../engine/parts.js';
import { mol, mech, cloud, frame, MOLS } from '../org.js';
import * as M from './model.js';

export const ST = { taut: 0, acid: 26, aldol: 52, claisen: 78 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const nm = (i, el) => ({ H: "氢", C: "碳", O: "氧", bond: "化学键" })[el] ?? el;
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

  // ---------- 11.1 acetone and its enol ----------
  {
    const X = ST.taut, U = 1.1;
    // both in one frame: C1 at the origin, C1→O3 along +x, C0 on the +y side
    const K = frame('acetone', [1, 3, 0]), En = frame('enol', [1, 3, 0]);
    // acetone's H on C0 nearest the O moves to the O; the other two follow the enol's C0 H's
    const onC0 = [4, 5, 6].sort((a, b) => K[a].distanceTo(K[3]) - K[b].distanceTo(K[3]));
    const mover = onC0[0], stay = onC0.slice(1).sort((a, b) => K[a].y - K[b].y);
    const eStay = [4, 5].sort((a, b) => En[a].y - En[b].y);
    const end = K.map(p => p.clone());
    [0, 1, 2, 3].forEach(i => { end[i] = En[i].clone(); });
    end[mover] = En[9].clone(); stay.forEach((h, k) => { end[h] = En[eStay[k]].clone(); });
    [7, 8, 9].forEach((h, k) => { end[h] = En[6 + k].clone(); });
    const g = asm('acetone', root, { title: "丙酮及其烯醇", sub: "一个 H 从 α 碳移到 O 上;C=O 变成 C=C" });
    const piv = new THREE.Group(); piv.position.set(X, 0.6, 0); g.add(piv);
    const els = MOLS.acetone.atoms.map(a => a[0]);
    const bonds = MOLS.acetone.bonds.map(([i, j]) => {
      if ((i === 0 && j === 1) || (i === 1 && j === 0)) return [i, j, [1, 2]];
      if ((i === 1 && j === 3) || (i === 3 && j === 1)) return [i, j, [2, 1]];
      if ((i === 0 && j === mover) || (j === 0 && i === mover)) return [i, j, [1, 0]];
      return [i, j, [1, 1]];
    }).concat([[3, mover, [0, 1]]]);
    const m = mech(piv, { els, poses: [K, end], bonds }, { unit: U, scale: 0.72, name: nm, pals: { [mover]: 'red', 0: 'blue' } });
    const hg = asm('shift', piv, { title: "移动的 H", sub: "从 α 碳(蓝色)移到氧上" });
    const halo = cloud(hg, { pal: 'red', opacity: 0.22, r: 0.55, name: "移动的 H" });
    let u = 0;
    labels.push(live(() => V(X, 3.6, 0), () => M.TA.states[u < 0.5 ? 0 : 1], 'board'),
      ...M.ENOL.map((e, k) => mark(`${e.name}:${e.pct}% 为烯醇`, () => V(X, -2.3 - 0.6 * k, 0), 'tick')));
    const A = V();
    ups.push(s => { const c = t(s, 'taut'); u = M.taAt(c); m.set(u); halo.position.copy(m.at(mover, A));
      piv.rotation.y = 0.35 * Math.sin(c * 0.4); piv.rotation.x = 0.25; });
  }

  // ---------- 11.2–11.3 α-hydrogen acidity and the enolate ----------
  {
    const X = ST.acid;
    const g = asm('enolate', root, { title: "丙酮的烯醇负离子", sub: "负电荷由 α 碳和 O 共同分担" });
    const { piv } = place(g, 'enolate', [X - 5.6, 0.8, 0], 1.15);
    const P = MOLS.enolate.atoms.map(a => V(a[1], a[2], a[3]).sub(heavyC(MOLS.enolate)).multiplyScalar(1.15));
    const cg = asm('ends', piv, { title: "两个反应端", sub: "C(红色)和 O(蓝色)分担电荷;卤代烷与 C 成键" });
    const oc = cloud(cg, { pal: 'blue', opacity: 0.25, r: 0.75, name: "O 上的电荷" }); oc.position.copy(P[3]);
    const cc = cloud(cg, { pal: 'red', opacity: 0.25, r: 0.75, name: "α 碳上的电荷" }); cc.position.copy(P[0]);
    const n = M.PKA.length;
    const G = graphBoard(root, { at: [X - 1.2, -4.2, 0], x: [0, n], y: [0, 40], unit: [1.4, 0.2], grid: [0, 10], ticks: [1, 10] });
    const bg = asm('pkas', root, { title: "α 氢的 pKa", sub: "一个羰基:17–25;两个羰基之间:9–13" });
    bars(G, bg, n, { pal: 'blue', name: "pKa" }).set(M.PKA.map((p, k) => [k + 0.2, k + 0.8, p.pKa]));
    const lg = asm('thisone', root, { title: "这种化合物", sub: "它的 α 氢的 pKa" });
    const hb = bars(G, lg, 1, { pal: 'red', name: "这种化合物", depth: 0.16 });
    const rg = asm('bases', root, { title: "各种碱", sub: "只有当碱自身共轭酸的 pKa 更高时,它才能把 H 完全夺走" });
    const line = (y, name) => { const w = n * G.ux, r = part(rg, new THREE.BoxGeometry(w, 0.05, 0.05), { pal: 'ink', name }); r.position.copy(G.P(n / 2, y, 0.2)); r.userData.home = null; };
    line(M.BASES.ethanol, "乙氧负离子:乙醇的 pKa 为 16"); line(M.BASES.diisopropylamine, "LDA:二异丙胺的 pKa 为 36");
    let k = 0;
    labels.push(...G.tickLabels({ xName: '', yName: 'pKa', xTicks: false }),
      ...M.PKA.map((p, j) => mark(p.short, () => G.P(j + 0.5, 0).add(V(0, -0.45, 0.1)), 'tick')),
      mark("乙氧负离子(16)", () => G.P(1, M.BASES.ethanol + 2), 'tick'),
      mark("LDA(36)", () => G.P(1, M.BASES.diisopropylamine + 2), 'tick'),
      live(() => V(X - 5.6, 4.2, 0), () => `${M.PKA[k].name}:pKa ${M.PKA[k].pKa}`, 'board'));
    ups.push(s => { const c = t(s, 'acid'), { i, j, u } = M.pkAt(c); k = u < 0.5 ? i : j;
      hb.set([[k + 0.15, k + 0.85, M.PKA[k].pKa]]);
      const w = 0.5 + 0.5 * Math.sin(TAU * c / M.EN.run); oc.scale.setScalar(0.7 + 0.5 * w); cc.scale.setScalar(0.7 + 0.5 * (1 - w));
      piv.rotation.y = 0.4 * Math.sin(c * 0.4); piv.rotation.x = 0.3; });
  }

  // ---------- 11.4 the aldol ----------
  {
    const X = ST.aldol;
    const items = [
      ['donor', 'acetaldehyde', [X - 5.6, 1.9, 0], { 0: 'red' }, "乙醛,以烯醇负离子形式", "它的 α 碳(红色)是亲核试剂"],
      ['acceptor', 'acetaldehyde', [X - 5.6, -1.9, 0], { 1: 'blue' }, "乙醛,受体", "它的羰基碳(蓝色)受到进攻"],
      ['aldol', 'aldol', [X, 0, 0], { 3: 'red', 1: 'blue' }, "3-羟基丁醛,羟醛产物", "新的 C–C 键把红色和蓝色连在一起"],
      ['enal', 'crotonal', [X + 5.8, 0, 0], { 2: 'red', 1: 'blue' }, 'But-2-enal', "失去水:C=C 与 C=O 共轭"],
    ].map(([key, mk, at, pals, title, sub]) => { const g = asm(key, root, { title, sub }); return place(g, mk, at, 0.95, pals); });
    let k = 0;
    labels.push(mark('+', () => V(X - 5.6, 0, 0)), mark('→', () => V(X - 3.0, 0, 0)), mark("→ − H₂O", () => V(X + 2.9, 0, 0)),
      mark('base', () => V(X - 3.0, 0.7, 0), 'tick'), mark('heat', () => V(X + 2.9, 0.7, 0), 'tick'),
      live(() => V(X, 3.6, 0), () => M.AL.states[k], 'board'));
    const grp = [[0, 1], [2], [3]];
    ups.push(s => { const c = t(s, 'aldol'), { i, j, u } = M.alAt(c); k = u < 0.5 ? i : j;
      items.forEach((o, n) => { const on = grp[k].includes(n); o.piv.scale.setScalar(on ? 1.12 : 0.92); o.piv.rotation.y = on ? 0.5 * Math.sin(c * 0.7) : 0; o.piv.rotation.x = 0.25; }); });
  }

  // ---------- 11.5 ethyl acetoacetate ----------
  {
    const X = ST.claisen, U = 1.2, key = 'acetoacetate';
    const g = asm('ketoester', root, { title: "乙酰乙酸乙酯", sub: "位于两个 C=O 之间的 CH₂:pKa 11" });
    const { piv } = place(g, key, [X, 0.6, 0], U, { 14: 'red', 15: 'red' });
    const P = MOLS[key].atoms.map(a => V(a[1], a[2], a[3]).sub(heavyC(MOLS[key])).multiplyScalar(U));
    const cg = asm('spread', piv, { title: "电荷去了哪里", sub: "没有红色的那个 H,电荷分布在 C 和两个 O 上" });
    const cl = [[5, 'red', "α 碳上的电荷"], [4, 'blue', "酯的 O 上的电荷"], [8, 'blue', "酮的 O 上的电荷"]]
      .map(([i, pal, name]) => { const c = cloud(cg, { pal, opacity: 0.22, r: 0.7, name }); c.position.copy(P[i]); return c; });
    ups.push(s => { const c = t(s, 'claisen'), w = 0.5 + 0.5 * Math.sin(TAU * c / M.CL.run);
      cl.forEach((o, n) => o.scale.setScalar(0.6 + 0.5 * (n === 0 ? w : 1 - w))); piv.rotation.y = 0.4 * Math.sin(c * 0.4); piv.rotation.x = 0.3; });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
const TAU = 2 * Math.PI;
