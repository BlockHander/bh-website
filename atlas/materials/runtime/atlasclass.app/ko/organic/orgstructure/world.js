// The figure: one scene per idea, spread along +x. Molecules are the organic kit's posable ball-and-stick models.
// Colour code: red for what the page is about (the functional group, the moving electrons, the lit bar), blue for
// a second actor (π orbitals, the other bars).
import * as THREE from 'three';
import { graphBoard, bars, V } from '../kit.js';
import { mol, curly, cloud, pOrbital, MOLS } from '../org.js';
import * as M from './model.js';

export const ST = { groups: 0, draw: 26, hyb: 52, res: 78, ims: 104 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const heavy = k => MOLS[k].atoms.map((a, i) => a[0] === 'H' ? -1 : i).filter(i => i >= 0);
const centroid = (m, ids) => ids.reduce((p, i) => p.add(m.P[i]), V()).multiplyScalar(1 / ids.length);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = M.tOf;

  // ---------- functional groups: one molecule at a time, its group in a red cloud ----------
  {
    const X = ST.groups;
    const mg = asm('molecule', root, { title: "분자", sub: "작용기 하나를 가진 탄소 골격" });
    const gg = asm('group', root, { title: "작용기", sub: "반응하는 원자들" });
    const shown = M.GROUPS.map(G => {
      const piv = new THREE.Group(); piv.position.set(X, 0.3, 0); mg.add(piv);
      const m = mol(piv, G.key, { unit: 1.25, scale: 0.7, name: G.name });
      m.group.position.sub(centroid(m, heavy(G.key)));
      const c = centroid(m, G.atoms), spread = Math.max(...G.atoms.map(i => m.P[i].distanceTo(c)), 0) + 0.75;
      const cl = cloud(gg, { pal: 'red', opacity: 0.22, r: spread, name: `${G.group}` });
      return { G, piv, m, cl, c };
    });
    labels.push(live(() => V(X, 3.0, 0), () => M.groupNow(t(s0, 'groups')).group, 'board'),
      live(() => V(X, -2.5, 0), () => { const G = M.groupNow(t(s0, 'groups')); return `${G.name} · ${G.formula}`; }));
    let s0 = { c: 0 };
    ups.push(s => {
      s0 = s; const c = t(s, 'groups'), { i, j, u } = M.groupAt(c);
      shown.forEach((o, k) => {
        const w = k === i ? 1 - u : k === j ? u : 0;
        o.piv.visible = o.cl.visible = w > 0.01;
        o.piv.scale.setScalar(Math.max(w, 0.001)); o.piv.rotation.y = 0.5 * Math.sin(c * 0.6);
        o.cl.position.copy(o.c).add(o.m.group.position).applyEuler(o.piv.rotation).multiplyScalar(w).add(o.piv.position);
        o.cl.scale.setScalar(Math.max(w, 0.001));
      });
    });
  }

  // ---------- 1.1 pentan-1-ol: ball-and-stick melting into a skeletal drawing ----------
  {
    const X = ST.draw;
    const g = asm('chain', root, { title: "1-펜탄올", sub: "지그재그로 이어진 탄소 다섯 개, 끝에 OH" });
    const m = mol(g, 'pentanol', { at: [X, 0.2, 0], unit: 1.5, scale: 0.75, name: (i, el) => el === 'H' ? "수소" : el === 'O' ? "산소" : el === 'bond' ? "결합" : "탄소" });
    const at = MOLS.pentanol.atoms, Hc = at.map((a, i) => a[0] === 'H' && !MOLS.pentanol.bonds.some(([p, q]) => (p === i && at[q][0] === 'O') || (q === i && at[p][0] === 'O')) ? i : -1).filter(i => i >= 0);
    const Cs = at.map((a, i) => a[0] === 'C' ? i : -1).filter(i => i >= 0);
    const og = asm('oh', root, { title: "OH기", sub: "골격식에서도 모두 그린다" });
    const ring = cloud(og, { pal: 'red', opacity: 0.2, r: 0.85, name: "OH기" });
    ring.position.copy(m.at(5));
    let u = 0;
    labels.push(live(() => V(X, 2.6, 0), () => u < 0.5 ? "공-막대 모형: 모든 원자" : "골격식: 꼭짓점과 끝이 탄소", 'board'),
      live(() => V(X, -2.1, 0), () => u < 0.5 ? M.PENTANOL.condensed : "각 꼭짓점은 결합 네 개를 채울 만큼의 H를 가진다"),
      ...Cs.map((i, k) => live(() => m.at(i).add(V(0, k % 2 ? -0.75 : 0.75, 0)), () => u > 0.6 ? `C${5 - k}` : '', 'tick')));
    ups.push(s => {
      u = M.drawU(t(s, 'draw'));
      Hc.forEach(i => m.show(i, 1 - u));
      Cs.forEach(i => m.show(i, 1 - 0.85 * u));
    });
  }

  // ---------- 1.2 hybridization: ethane, ethene, ethyne, with their unhybridized p orbitals ----------
  {
    const X = ST.hyb;
    M.HYB.forEach((H, k) => {
      const y = 3.2 - k * 3.2, g = asm(H.key, root, { title: `${H.name[0].toUpperCase() + H.name.slice(1)}, ${H.bond}`, sub: `각 탄소 ${H.hyb}: ${H.shape}, ${H.angle}` });
      const piv = new THREE.Group(); piv.position.set(X, y, 0); g.add(piv);
      const m = mol(piv, H.key, { unit: 1.3, scale: 0.7, name: H.name });
      const C = MOLS[H.key].atoms.map((a, i) => a[0] === 'C' ? i : -1).filter(i => i >= 0);
      if (H.pi) {
        const pg = asm(`pi${k}`, root, { title: H.pi === 1 ? "π 결합" : "π 결합 두 개", sub: H.pi === 1 ? "나란히 놓인 p 오비탈, 평면의 위와 아래" : "각 탄소의 p 오비탈 두 개, 서로 직각" });
        const pp = new THREE.Group(); pp.position.copy(piv.position); pg.add(pp);
        for (const i of C) { pOrbital(pp, m.P[i], V(0, 0, 1), { pal: 'blue' }); if (H.pi === 2) pOrbital(pp, m.P[i], V(0, 1, 0), { pal: 'red' }); }
        if (H.pi === 2) ups.push(s => { piv.rotation.x = pp.rotation.x = 0.25 * t(s, 'hyb'); });
      } else ups.push(s => { piv.rotation.x = 0; const r = M.ethaneTurn(t(s, 'hyb')); m.balls.forEach((b, i) => { if (MOLS.ethane.bonds.some(([p, q]) => (p === 1 && q === i) || (q === 1 && p === i)) && i > 1) { const P0 = m.P[i]; b.position.set(P0.x, P0.y * Math.cos(r) - P0.z * Math.sin(r), P0.y * Math.sin(r) + P0.z * Math.cos(r)); } }); m.pose(m.balls.map(b => b.position)); });
      labels.push(mark(`${H.bond} · ${H.len} pm`, () => V(X - 4.6, y, 0), 'board'), mark(`${H.hyb}, ${H.angle}`, () => V(X + 4.4, y, 0)));
    });
  }

  // ---------- 1.3 acetate: two resonance structures by curved arrows, then the hybrid ----------
  {
    const X = ST.res;
    const g = asm('acetate', root, { title: "아세트산 이온", sub: "CH₃CO₂⁻: 산소 두 개, 전하 하나" });
    const m = mol(g, 'acetate', { at: [X, 0, 0], unit: 1.6, scale: 0.75, name: (i, el) => el === 'O' ? "산소" : el === 'bond' ? "결합" : el === 'H' ? "수소" : "탄소" });
    const og = asm('charge', root, { title: "음전하", sub: "각 구조에서는 산소 한 곳에 있고, 실제 이온에서는 나눠 가진다" });
    const q2 = cloud(og, { pal: 'red', opacity: 0.25, r: 0.75, name: "O 위의 전하" }), q3 = cloud(og, { pal: 'red', opacity: 0.25, r: 0.75, name: "O 위의 전하" });
    q2.position.copy(m.at(2)); q3.position.copy(m.at(3));
    const ag = asm('arrows', root, { title: "곡선 화살표", sub: "각각 전자쌍 하나를 옮긴다" });
    const a1 = curly(ag), a2 = curly(ag);
    let o = [2, 1];
    const fc = k => { const w = o[k - 2]; return w > 1.9 ? '0' : w < 1.1 ? '−1' : '−½'; };
    labels.push(live(() => m.at(2).add(V(-0.3, -0.85, 0)), () => fc(2)), live(() => m.at(3).add(V(0.3, 0.85, 0)), () => fc(3)),
      live(() => V(X, 3.0, 0), () => { const { i, j, u } = M.resAt(t(s1, 'res')); const k = u < 0.5 ? i : j; return ["공명 구조 1", "공명 구조 2", "혼성체: 실제 이온"][k]; }, 'board'));
    let s1 = { c: 0 };
    const A = V(), B = V(), mid = V();
    ups.push(s => {
      s1 = s; const c = t(s, 'res'); o = M.coOrders(c);
      m.order([1, 2], o[0]); m.order([1, 3], o[1]);
      q2.scale.setScalar(Math.max(Math.min(2 - o[0], 1) * 1.1, 0.001)); q3.scale.setScalar(Math.max(Math.min(2 - o[1], 1) * 1.1, 0.001));
      // arrows in the hold of structure 1 (and back in the hold of 2): lone pair → C–O, C=O π → the other O
      const { i, u } = M.resAt(c), grow = i < 2 ? Math.min(1, ((c % ((M.RES.hold + M.RES.move))) / M.RES.hold) * 1.6 - 0.3) : 0;
      const [from, to] = i === 0 ? [3, 2] : [2, 3];
      A.copy(m.at(from)).add(V(from === 3 ? 0.55 : -0.55, from === 3 ? 0.35 : -0.35, 0.3)); mid.lerpVectors(m.at(1), m.at(from), 0.5);
      a1.set(A, mid, from === 3 ? 0.35 : -0.35, i < 2 && u < 0.01 ? grow : 0);
      B.lerpVectors(m.at(1), m.at(to), 0.5); a2.set(B, m.at(to).add(V(to === 2 ? 0.4 : -0.4, 0, 0.2)), to === 2 ? -0.35 : 0.35, i < 2 && u < 0.01 ? grow : 0);
    });
  }

  // ---------- 1.5 boiling points: five molecules of about the same mass ----------
  {
    const X = ST.ims, B = graphBoard(root, { at: [X - 4.6, -3.4, 0], x: [0, 5], y: [0, 120], unit: [1.8, 0.042], grid: [1, 20], ticks: [5, 20] });
    const bg = asm('bars', root, { title: "끓는점", sub: "몰질량이 거의 같은 다섯 분자" });
    const bs = bars(B, bg, M.BP.length, { pal: 'blue', name: "끓는점" });
    bs.set(M.BP.map((b, k) => [k + 0.2, k + 0.8, b.bp]));
    const hg = asm('this', root, { title: "이 분자", sub: "그 끓는점이 강조됨" });
    const hi = bars(B, hg, 1, { pal: 'red', name: "이 끓는점", depth: 0.16 });
    const mg = asm('mols', root, { title: "분자", sub: "이웃 분자를 붙잡는 것" });
    const shown = M.BP.map(b => { const piv = new THREE.Group(); piv.position.set(X, 4.5, 0); mg.add(piv); const m = mol(piv, b.key, { unit: 0.85, scale: 0.65, name: b.name }); m.group.position.sub(centroid(m, heavy(b.key))); return piv; });
    labels.push(...B.tickLabels({ xName: '', yName: "끓는점 (°C)", xTicks: false }),
      ...M.BP.map((b, k) => mark(b.f, () => B.P(k + 0.5, 0).add(V(0, -0.35, 0)), 'tick')),
      ...M.BP.map((b, k) => mark(`${b.bp}`, () => B.P(k + 0.5, b.bp).add(V(0, 0.3, 0.2)), 'tick')),
      live(() => V(X, 6.6, 0), () => M.bpNow(t(s2, 'ims')).name, 'board'), live(() => V(X, 2.6, 0), () => M.bpNow(t(s2, 'ims')).why));
    let s2 = { c: 0 };
    ups.push(s => {
      s2 = s; const c = t(s, 'ims'), { i, j, u } = M.bpAt(c), k = u < 0.5 ? i : j;
      hi.set([[k + 0.15, k + 0.85, M.BP[k].bp]]);
      shown.forEach((p, n) => { const w = n === i ? 1 - u : n === j ? u : 0; p.visible = w > 0.01; p.scale.setScalar(Math.max(w, 0.001)); p.rotation.y = 0.4 * Math.sin(c * 0.5); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
