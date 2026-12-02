// The figure: one scene per idea, spread along +x. Each mechanism is one set of atoms posed in its states (org.js
// mech), so bonds thin as they break and thicken as they form, with its energy profile on graph paper beside it.
// Colour code: red for what moves (the nucleophile or base, its curved arrows, the carbocation's empty orbital, the lit
// substrate), blue for what leaves (the bromide, the proton taken).
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, bars, V } from '../kit.js';
import { mol, mech, curly, pOrbital, energyPath, frame, tet, MOLS } from '../org.js';
import * as M from './model.js';

export const ST = { sn2: 0, steric: 28, sn1: 56, cation: 84, e2: 110, e1: 136 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const nm = (i, el) => ({ H: "수소", C: "탄소", O: "산소", Br: "브로민", bond: "결합" })[el] ?? el;
const fade = (u, a, b) => 1 - M.smooth((u - a) / (b - a));

// energy profile beside a mechanism: the curve and a dot that rides it with the reaction
function profile(asm, root, at, pts, { key, title, sub, w = 2.2 }) {
  const n = pts[pts.length - 1][0], E = energyPath(pts);
  const G = graphBoard(root, { at, x: [0, n], y: [0, 5], unit: [w, 0.5], grid: [0, 1], ticks: [1, 100] });
  const g = asm(key, root, { title, sub });
  curve(G, g, E, 0, n, { r: 0.04, n: 200 });
  const pt = dot(g, { r: 0.15, pal: 'red', name: "반응의 현재 위치" });
  return { G, E, put: u => putAt(G, pt, u, E(u), 0.1) };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = M.tOf;
  let S = { c: 0 };

  // ---------- 5.1 SN2: HO⁻ + CH₃Br → CH₃OH + Br⁻ in one step, attack from the back ----------
  {
    const X = ST.sn2, U = 1.15, at = [X - 0.6, 1.6, 0];
    // 0 C, 1 Br, 2–4 H, 5 O, 6 H on O
    const H0 = tet(V(), V(-1, 0, 0), V(0, 1, 0)), H2 = H0.map(h => V(-h.x, h.y, h.z)), H1 = H0.map(h => V(0, h.y, h.z).setLength(1.08));
    const oh = V(-0.32, 0.9, 0);
    const pose = (br, o, Hs) => [V(), V(br, 0, 0), ...Hs, V(o, 0, 0), V(o, 0, 0).add(oh)];
    const els = ['C', "Br", 'H', 'H', 'H', 'O', 'H'];
    const g = asm('substrate', root, { title: "브로모메테인과 수산화 이온", sub: "탄소가 공격받고, 그 H 세 개가 우산처럼 뒤집힌다" });
    const piv = new THREE.Group(); piv.position.set(...at); g.add(piv);
    const m = mech(piv, { els, poses: [pose(1.94, -3.4, H0), pose(2.45, -2.0, H1), pose(4.4, -1.43, H2)],
      bonds: [[0, 1, [1, 0.5, 0]], [0, 5, [0, 0.5, 1]], [0, 2, [1, 1, 1]], [0, 3, [1, 1, 1]], [0, 4, [1, 1, 1]], [5, 6, [1, 1, 1]]] },
      { unit: U, scale: 0.7, name: nm, pals: { 5: 'red', 1: 'blue' } });
    const ag = asm('nu', root, { title: "곡선 화살표", sub: "O의 비공유 전자쌍이 새 결합을 만들고, C–Br 전자쌍은 Br과 함께 떠난다" });
    const a1 = curly(ag), a2 = curly(ag, { pal: 'blue' });
    const P = profile(asm, root, [X - 2.2, -4.2, 0], M.SN2E, { key: 'sn2e', title: "반응 경로를 따른 에너지", sub: "봉우리 하나: 한 단계, 중간체 없음" });
    let u = 0;
    labels.push(live(() => V(X, 4.2, 0), () => M.SN2.states[Math.round(u)], 'board'),
      live(() => m.at(5).add(V(-0.1, -0.55, 0.3)), () => u < 0.5 ? '−' : u < 1.5 ? 'δ−' : ''),
      live(() => m.at(1).add(V(0.1, -0.6, 0.3)), () => u > 1.5 ? '−' : u > 0.5 ? 'δ−' : ''),
      mark("전이 상태", () => P.G.P(1, M.SN2E[1][1]).add(V(0, 0.45, 0.1)), 'tick'),
      mark('reactants', () => P.G.P(0, M.SN2E[0][1]).add(V(0.2, 0.4, 0.1)), 'tick'), mark('products', () => P.G.P(2, M.SN2E[2][1]).add(V(-0.2, 0.4, 0.1)), 'tick'),
      ...P.G.tickLabels({ xName: "반응 진행도", yName: "<i>G</i>", xTicks: false }));
    const A = V(), B = V();
    ups.push(s => {
      S = s; u = M.sn2At(t(s, 'sn2')).u; m.set(u); P.put(u);
      const w = fade(u, 0.05, 0.4);
      a1.set(m.at(5, A).add(V(0.2, 0.35, 0)), m.at(0, B).add(V(-0.35, 0.1, 0)), 0.45, w);
      m.at(0, A).lerp(m.at(1, B), 0.5); a2.set(A.add(V(0, 0.15, 0)), m.at(1, B).add(V(0.1, 0.35, 0)), 0.35, w);
    });
  }

  // ---------- 5.2 what sets the SN2 rate: crowding at the carbon, and the nucleophile ----------
  {
    const X = ST.steric, U = 0.7;
    const subs = M.SUBS.map((s, n) => {
      const src = MOLS[s.key], y = src.bonds.find(([i, j]) => (i === s.C || j === s.C) && i !== s.Br && j !== s.Br);
      const P = frame(src, [s.C, s.Br, y[0] === s.C ? y[1] : y[0]], [0, 0, 0], [1, 0, 0], [0, 1, 0]);
      const g = asm(n === 3 ? 'tbu' : `sub${n}`, root, { title: s.name, sub: `${s.kind}: ${["막는 것이 없음", "뒤쪽 가까이에 알킬기 하나", "알킬기 둘이 뒤쪽을 막음", "셋: 뒤쪽이 닫혀 있음"][n]}` });
      const piv = new THREE.Group(); piv.position.set(X - 6.3 + n * 4.2, 2.4, 0); g.add(piv);
      const mo = mol(piv, { atoms: src.atoms.map(([el], i) => [el, ...P[i].toArray()]), bonds: src.bonds }, { unit: U, scale: 0.75, name: nm, pals: { [s.C]: 'red', [s.Br]: 'blue' } });
      const nu = mol(piv, { atoms: [['O', 0, 0, 0], ['H', -0.32, 0.9, 0]], bonds: [[0, 1, 1]] }, { unit: U, scale: 0.75, name: "수산화 이온 (친핵체)", pals: { 0: 'red' } });
      labels.push(mark(s.kind, () => V(X - 6.3 + n * 4.2, 4.4, 0), 'board'));
      return { piv, mo, nu, reach: [2.2, 2.6, 3.0, 3.6][n] };
    });
    // nucleophiles with CH₃Br: log₁₀ of the relative rate
    const G = graphBoard(root, { at: [X - 6.6, -5.0, 0], x: [0, 9], y: [0, 6], unit: [1.45, 0.5], grid: [0, 1], ticks: [1, 1] });
    const bg = asm('nucleophiles', root, { title: "CH₃Br과 반응하는 친핵체", sub: "상대 속도, 물 = 1, 로그 눈금" });
    bars(G, bg, M.NUC.length, { pal: 'blue', name: "상대 속도" }).set(M.NUC.map((n, k) => [k + 0.2, k + 0.8, Math.log10(n.rate)]));
    const hg = asm('hydroxide', root, { title: "수산화 이온", sub: "물보다 10,000배 빠름" });
    bars(G, hg, 1, { pal: 'red', name: "수산화 이온", depth: 0.16 }).set([[4 + 0.15, 4 + 0.85, Math.log10(M.NUC[4].rate)]]);
    labels.push(...G.tickLabels({ xName: '', yName: "log<sub>10</sub> 속도", xTicks: false }),
      ...M.NUC.map((n, k) => mark(n.html, () => G.P(k + 0.5, -0.45, 0.1), 'tick')),
      live(() => V(X, 0.6, 0), () => { const k = M.stericAt(t(S, 'steric')).i; return k === 3 ? "3차: SN2 없음" : `${M.SUBS[k].kind}: 친핵체가 뒤쪽에 닿는다`; }));
    const tmp = [];
    ups.push(s => {
      const { i, j, u } = M.stericAt(t(s, 'steric')), k = u < 0.5 ? i : j, c = t(s, 'steric');
      subs.forEach((o, n) => {
        const on = n === k, ph = on ? M.smooth((c % (M.STERIC.hold + M.STERIC.move)) / M.STERIC.hold * 1.4) : 0;
        const x = -(6 - (6 - o.reach) * ph);
        tmp[0] = V(x, 0, 0); tmp[1] = V(x - 0.32, 0.9, 0);
        o.nu.pose(tmp.map(p => p.clone().multiplyScalar(U)));
        o.nu.group.visible = on;
        o.piv.rotation.y = on ? 0.35 * Math.sin(c * 0.7) : 0.3;
      });
    });
  }

  // ---------- 5.3 SN1: (CH₃)₃CBr ionizes, then water adds to either face ----------
  {
    const X = ST.sn1, U = 1.0;
    const th = [90, 210, 330].map(a => a * Math.PI / 180);
    // methyl directions: lean −x (bromide on +x), flat, or lean +x
    const md = (lean) => th.map(a => V(lean, 0.9428 * Math.cos(a), 0.9428 * Math.sin(a)).normalize());
    const methyls = (lean, len) => md(lean).flatMap(d => [d.clone().multiplyScalar(len), ...tet(d.clone().multiplyScalar(len), d, V(1, 0, 0))]);
    // atoms: 0 C⁺; per methyl k: C at 1 + 4k, its H's after it; 13 Br; 14–16 water L (O, H, H); 17–19 water R
    const wat = (O, side) => [O, O.clone().add(V(0.587 * side, 0.759, 0)), O.clone().add(V(0.587 * side, -0.759, 0))];
    const brOut = V(3.4, 2.6, 0);
    const pose = (lean, len, br, wl, wr) => [V(), ...methyls(lean, len), br, ...wat(wl, -1), ...wat(wr, 1)];
    const WL0 = V(-4.6, 0, 0), WR0 = V(4.4, -1.8, 0);
    const base = [pose(-1 / 3, 1.53, V(1.97, 0, 0), WL0, WR0), pose(-1 / 6, 1.50, V(2.7, 0.15, 0), WL0, WR0), pose(0, 1.48, brOut, WL0, WR0)];
    const pathL = [...base, pose(1 / 3, 1.53, brOut, V(-1.5, 0, 0), WR0)], pathR = [...base, pose(-1 / 3, 1.53, brOut, WL0, V(1.5, 0, 0))];
    const els = ['C', ...Array.from({ length: 3 }, () => ['C', 'H', 'H', 'H']).flat(), "Br", 'O', 'H', 'H', 'O', 'H', 'H'];
    const cb = [0, 1, 2].flatMap(k => [[0, 1 + 4 * k, [1, 1, 1, 1]], ...[1, 2, 3].map(h => [1 + 4 * k, 1 + 4 * k + h, [1, 1, 1, 1]])]);
    const wb = [[14, 15, [1, 1, 1, 1]], [14, 16, [1, 1, 1, 1]], [17, 18, [1, 1, 1, 1]], [17, 19, [1, 1, 1, 1]]];
    const bL = [...cb, ...wb, [0, 13, [1, 0.4, 0, 0]], [0, 14, [0, 0, 0, 1]], [0, 17, [0, 0, 0, 0]]];
    const bR = [...cb, ...wb, [0, 13, [1, 0.4, 0, 0]], [0, 14, [0, 0, 0, 0]], [0, 17, [0, 0, 0, 1]]];
    const g = asm('tbubr', root, { title: "물속의 브로민화 tert-뷰틸", sub: "C–Br 결합이 먼저, 스스로 끊어진다" });
    const piv = new THREE.Group(); piv.position.set(X - 0.4, 1.7, 0); g.add(piv);
    const m = mech(piv, { els, poses: pathL, bonds: bL }, { unit: U, scale: 0.65, name: nm, pals: { 0: 'red', 13: 'blue' } });
    const cg = asm('cation', root, { title: "탄소 양이온", sub: "평평하며, 비어 있는 p 오비탈이 양쪽 면에 열려 있다" });
    const p = pOrbital(cg, V(X - 0.4, 1.7, 0), V(1, 0, 0), { pal: 'red', opacity: 0.25, len: 0.7 });
    const P = profile(asm, root, [X - 3.3, -5.0, 0], M.SN1E, { key: 'sn1e', title: "반응 경로를 따른 에너지", sub: "봉우리 둘: 첫 번째인 이온화가 느린 단계", w: 2.2 });
    let u = 0, lap = 0;
    labels.push(live(() => V(X, 4.6, 0), () => M.SN1.states[Math.round(u)], 'board'),
      live(() => m.at(0).add(V(0.1, 0.55, 0.4)), () => u > 1.5 && u < 2.6 ? '+' : ''),
      live(() => m.at(13).add(V(0.1, 0.6, 0.3)), () => u > 1.5 ? '−' : ''),
      live(() => V(X, -0.9, 0), () => u > 2.2 ? (lap % 2 ? "물이 오른쪽 면에서 첨가된다" : "물이 왼쪽 면에서 첨가된다") : ''),
      mark('carbocation', () => P.G.P(2, M.SN1E[2][1]).add(V(0, -0.45, 0.1)), 'tick'), mark("느린 단계", () => P.G.P(1, M.SN1E[1][1]).add(V(0, 0.45, 0.1)), 'tick'),
      ...P.G.tickLabels({ xName: "반응 진행도", yName: "<i>G</i>", xTicks: false }));
    ups.push(s => {
      const r = M.sn1At(t(s, 'sn1')); u = r.u; lap = s.reduced ? 0 : r.lap;
      m.use(lap % 2 ? pathR : pathL, lap % 2 ? bR : bL); m.set(u); P.put(u);
      p.visible = u > 1.2 && u < 2.7; p.scale.setScalar(Math.max(0.01, Math.min((u - 1.2) / 0.6, 1, (2.7 - u) / 0.3)));
    });
  }

  // ---------- 5.4 carbocations: more alkyl neighbors, more stable ----------
  {
    const X = ST.cation;
    const shown = M.CATIONS.map((c, n) => {
      const src = MOLS[c.key], C0 = V(...src.atoms[c.C].slice(1));
      const nb = src.bonds.filter(([i, j]) => i === c.C || j === c.C).map(([i, j]) => V(...src.atoms[i === c.C ? j : i].slice(1)).sub(C0));
      const nrm = V().crossVectors(nb[0], nb[1]).normalize();
      const g = asm(n === 3 ? 'tertiary' : c.name, root, { title: `${c.name[0].toUpperCase() + c.name.slice(1)} 탄소 양이온`, sub: `C⁺의 알킬기 수: ${c.alkyls}; 이웃한 C–H 결합 수: ${M.neighborCH(c.alkyls)}` });
      const piv = new THREE.Group(); piv.position.set(X - 6.3 + n * 4.2, 1.8, 0); g.add(piv);
      const mo = mol(piv, c.key, { unit: 0.85, scale: 0.7, name: nm, pals: { [c.C]: 'red' } });
      mo.group.position.copy(C0).multiplyScalar(-0.85);
      const pg = asm(n === 3 ? 'p' : `p${n}`, piv, { title: "비어 있는 p 오비탈", sub: "이웃 C–H 결합이 전자 밀도를 이쪽으로 기울인다" });
      pOrbital(pg, V(), nrm, { pal: 'red', opacity: 0.22, len: 0.65 });
      labels.push(mark(c.html, () => V(X - 6.3 + n * 4.2, 4.2, 0), 'board'), mark(c.name, () => V(X - 6.3 + n * 4.2, -0.6, 0)));
      return piv;
    });
    const G = graphBoard(root, { at: [X - 8.4, -5.0, 0], x: [0, 4], y: [0, 9], unit: [4.2, 0.3], grid: [0, 3], ticks: [1, 3] });
    const bg = asm('count', root, { title: "전자를 줄 수 있는 C–H 결합", sub: "C⁺ 옆: 메틸기마다 셋" });
    bars(G, bg, 4, { pal: 'blue', name: "이웃 C–H 결합" }).set(M.CATIONS.map((c, n) => [n + 0.3, n + 0.7, M.neighborCH(c.alkyls)]));
    labels.push(...G.tickLabels({ xName: "더 안정함 →", yName: "C⁺ 옆의 C–H", xTicks: false }));
    ups.push(s => {
      const c = t(s, 'cation'), { i, j, u } = M.catAt(c), k = u < 0.5 ? i : j;
      shown.forEach((p, n) => { p.rotation.y = n === k ? 0.6 * Math.sin(c * 0.8) : 0.25; p.rotation.x = n === k ? 0.3 : 0.15; });
    });
  }

  // ---------- 5.5 E2: HO⁻ takes the H anti to Br as the C=C forms and Br⁻ leaves ----------
  {
    const X = ST.e2, U = 1.1;
    // 0 Cβ, 1 Cα, 2 Br, 3 H anti (on Cβ), 4–5 H on Cβ, 6–7 H on Cα, 8 O, 9 H on O
    const Cb = V(-0.765, 0, 0), Ca = V(0.765, 0, 0);
    const [brD, h6, h7] = tet(Ca, V(1, 0, 0), V(0, 1, 0), 1).map(p => p.sub(Ca));       // Br up-right, two H's
    const [hD, h4, h5] = tet(Cb, V(-1, 0, 0), V(0, -1, 0), 1).map(p => p.sub(Cb));      // the anti H down-left, two H's
    const flat = (C, out, h) => C.clone().add(V(0.54 * out, 0, Math.sign(h.z) * 0.935));
    const OH = (O) => O.clone().add(hD.clone().multiplyScalar(Math.cos(75.5 * Math.PI / 180) * 0.96)).add(V(0, 0, 0.96 * Math.sin(75.5 * Math.PI / 180)));
    const R = [Cb, Ca, Ca.clone().addScaledVector(brD, 1.95), Cb.clone().addScaledVector(hD, 1.09), Cb.clone().addScaledVector(h4, 1.09), Cb.clone().addScaledVector(h5, 1.09),
      Ca.clone().addScaledVector(h6, 1.09), Ca.clone().addScaledVector(h7, 1.09)];
    const O0 = Cb.clone().addScaledVector(hD, 3.9), O2 = Cb.clone().addScaledVector(hD, 3.0);
    const Pr = [V(-0.665, 0, 0), V(0.665, 0, 0), V(0.665, 0, 0).addScaledVector(brD, 3.3), Cb.clone().addScaledVector(hD, 2.04), flat(V(-0.665, 0, 0), -1, h4), flat(V(-0.665, 0, 0), -1, h5),
      flat(V(0.665, 0, 0), 1, h6), flat(V(0.665, 0, 0), 1, h7)];
    const reac = [...R, O0, OH(O0)], prod = [...Pr, O2, OH(O2)];
    const ts = reac.map((p, i) => p.clone().lerp(prod[i], 0.5));
    ts[2] = V(0.715, 0, 0).addScaledVector(brD, 2.45); ts[3] = Cb.clone().addScaledVector(hD, 1.4); ts[8] = Cb.clone().addScaledVector(hD, 2.7); ts[9] = OH(ts[8]);
    const g = asm('bromoethane', root, { title: "브로모에테인과 수산화 이온", sub: "H와 Br이 anti-periplanar: 반대쪽, 한 평면" });
    const piv = new THREE.Group(); piv.position.set(X - 0.5, 0.2, 0); g.add(piv);
    const m = mech(piv, { els: ['C', 'C', "Br", 'H', 'H', 'H', 'H', 'H', 'O', 'H'], poses: [reac, ts, prod],
      bonds: [[0, 1, [1, 1.5, 2]], [1, 2, [1, 0.5, 0]], [0, 3, [1, 0.5, 0]], [3, 8, [0, 0.5, 1]], [0, 4, [1, 1, 1]], [0, 5, [1, 1, 1]], [1, 6, [1, 1, 1]], [1, 7, [1, 1, 1]], [8, 9, [1, 1, 1]]] },
      { unit: U, scale: 0.7, name: nm, pals: { 8: 'red', 2: 'blue', 3: 'blue' } });
    const ag = asm('anti', root, { title: "곡선 화살표 셋, 한 단계", sub: "염기가 H를 가져가고, C–H 전자쌍이 π 결합이 되고, Br이 떠난다" });
    const arr = [curly(ag), curly(ag), curly(ag, { pal: 'blue' })];
    const P = profile(asm, root, [X - 2.2, -6.0, 0], [[0, 1], [1, 4.2], [2, 0.9]], { key: 'e2e', title: "반응 경로를 따른 에너지", sub: "SN2처럼 한 단계" });
    let u = 0;
    labels.push(live(() => V(X - 4, 3.4, 0), () => M.E2.states[Math.round(u)], 'board'),
      live(() => m.at(8).add(V(0.4, -0.3, 0.3)), () => u < 0.5 ? '−' : ''), live(() => m.at(2).add(V(0.4, 0.3, 0.3)), () => u > 1.5 ? '−' : ''),
      mark('H', () => m.at(3).add(V(-0.45, 0.1, 0.3)), 'tick'),
      ...P.G.tickLabels({ xName: "반응 진행도", yName: "<i>G</i>", xTicks: false }));
    const A = V(), B = V(), C = V();
    ups.push(s => {
      S = s; u = M.e2At(t(s, 'e2')).u; m.set(u); P.put(u);
      const w = fade(u, 0.05, 0.4);
      arr[0].set(m.at(8, A).add(V(0.3, 0.2, 0)), m.at(3, B), 0.3, w);
      m.at(0, A).lerp(m.at(3, B), 0.5); arr[1].set(A, m.at(0, B).lerp(m.at(1, C), 0.5), -0.3, w);
      m.at(1, A).lerp(m.at(2, B), 0.5); arr[2].set(A, m.at(2, B).add(V(0.3, 0, 0)), 0.3, w);
    });
  }

  // ---------- 5.6 E1: the carbocation loses a proton to water ----------
  {
    const X = ST.e1, U = 1.1;
    const th = [90, 210, 330].map(a => a * Math.PI / 180), dirs = th.map(a => V(Math.cos(a), Math.sin(a), 0));
    const Cm = dirs.map(d => d.clone().multiplyScalar(1.48));
    const Hm = Cm.map((c, k) => tet(c, dirs[k], V(0, 0, 1)));
    // 0 C⁺, methyl k: C at 1 + 4k, H's after; methyl 0's first H (index 2) lines up with the p orbital and leaves.
    const along = V().subVectors(Hm[0][0], Cm[0]).normalize();
    const O0 = Hm[0][0].clone().addScaledVector(along, 2.7), O2 = Hm[0][0].clone().addScaledVector(along, 2.0);
    const wH = O => [O.clone().add(V(0.9, 0, 0).addScaledVector(along, 0.3)), O.clone().add(V(-0.9, 0, 0).addScaledVector(along, 0.3))];
    const reac = [V(), ...Cm.flatMap((c, k) => [c, ...Hm[k]]), O0, ...wH(O0)];
    const C1 = V(0, 1.34, 0), side = h => Math.sign(h.x) || 1;
    const prod = reac.map(p => p.clone());
    prod[1] = C1; prod[2] = Hm[0][0].clone().addScaledVector(along, 1.02); prod[3] = C1.clone().add(V(0.935 * side(Hm[0][1]), 0.54, 0)); prod[4] = C1.clone().add(V(0.935 * side(Hm[0][2]), 0.54, 0));
    prod[13] = O2; [prod[14], prod[15]] = wH(O2);
    const ts = reac.map((p, i) => p.clone().lerp(prod[i], 0.5));
    const els = ['C', ...Array.from({ length: 3 }, () => ['C', 'H', 'H', 'H']).flat(), 'O', 'H', 'H'];
    const bonds = [[0, 1, [1, 1.5, 2]], [0, 5, [1, 1, 1]], [0, 9, [1, 1, 1]], [1, 2, [1, 0.5, 0]], [2, 13, [0, 0.5, 1]], ...[3, 4].map(h => [1, h, [1, 1, 1]]),
      ...[6, 7, 8].map(h => [5, h, [1, 1, 1]]), ...[10, 11, 12].map(h => [9, h, [1, 1, 1]]), [13, 14, [1, 1, 1]], [13, 15, [1, 1, 1]]];
    const g = asm('tbucation', root, { title: "tert-뷰틸 양이온과 물", sub: "비어 있는 p 오비탈과 나란히 놓인 C–H 결합이 끊어진다" });
    const piv = new THREE.Group(); piv.position.set(X, 0.6, 0); g.add(piv);
    const m = mech(piv, { els, poses: [reac, ts, prod], bonds }, { unit: U, scale: 0.7, name: nm, pals: { 0: 'red', 13: 'red', 2: 'blue' } });
    const pg = asm('proton', root, { title: "비어 있는 p 오비탈", sub: "새 π 결합의 절반이 된다" });
    const p = pOrbital(pg, V(X, 0.6, 0), V(0, 0, 1), { pal: 'red', opacity: 0.25, len: 0.7 });
    const ag = asm('arrows', root, { title: "곡선 화살표 두 개", sub: "물이 양성자를 가져가고, C–H 전자쌍이 π 결합을 만든다" });
    const arr = [curly(ag), curly(ag)];
    let u = 0;
    labels.push(live(() => V(X, 4.4, 0), () => M.E1.states[Math.round(u)], 'board'),
      live(() => m.at(0).add(V(0.5, -0.4, 0.3)), () => u < 0.5 ? '+' : ''), live(() => m.at(13).add(V(0.4, 0.4, 0.3)), () => u > 1.5 ? '+' : ''),
      live(() => V(X, -3.4, 0), () => u > 1.5 ? "2-메틸프로펜 + H₃O⁺" : "(CH₃)₃C⁺ + H₂O"));
    const A = V(), B = V(), C = V();
    ups.push(s => {
      u = M.e1At(t(s, 'e1')).u; m.set(u);
      p.scale.setScalar(Math.max(0.01, 1 - M.smooth(u - 0.6)));
      const w = fade(u, 0.05, 0.4);
      arr[0].set(m.at(13, A), m.at(2, B), -0.25, w);
      m.at(1, A).lerp(m.at(2, B), 0.5); arr[1].set(A, m.at(0, B).lerp(m.at(1, C), 0.5), 0.3, w);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
