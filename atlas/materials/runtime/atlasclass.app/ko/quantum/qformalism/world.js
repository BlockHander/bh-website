// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// States are arrows in a space of basis states; operators move arrows. Colour code: red is the state |ψ⟩ (and what an
// operator makes of a vector); blue is what is read off it (components, probabilities, the test vector, the classical ball).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, bars, V } from '../kit.js';
import { part, box, arrow, setArrow } from '../engine/parts.js';
import { mark, live, bead, dashes, fx } from '../waves.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { vec: 0, herm: 30, measure: 60, commute: 90, ehren: 120 };
const TAU = Math.PI * 2;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [], tmp = V(), tmp2 = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });
  const tube = (g, pts, o) => part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 200, o.r || 0.02, 8, true), o);

  // ---------- 5.1 a state is a unit vector; its components are amplitudes ----------
  {
    const X = ST.vec, O = V(X - 3.0, -2.4, 0), R = 4.6;
    const bg = asm('basis', root, { title: "기저", sub: "서로 직교하는 세 정규 상태 |1⟩, |2⟩, |3⟩" });
    const ax = [V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)];
    ax.forEach((d, i) => setArrow(arrow(bg, 'ink', { r: 0.03, head: 0.22, headR: 0.1, name: `|${i + 1}⟩ 축` }), O, d.clone().multiplyScalar(R + 0.4)));
    const sg = asm('state', root, { title: "상태 |ψ⟩", sub: "길이가 1인 벡터" });
    const sv = arrow(sg, 'red', { r: 0.05, head: 0.3, headR: 0.14, name: "|ψ⟩" });
    const cg = asm('comps', root, { title: "성분", sub: "cₙ = ⟨n|ψ⟩: 각 축으로의 사영" });
    const pr = ax.map((_, i) => rod(cg, { r: 0.022, pal: 'blue', name: `c${'₁₂₃'[i]} = ⟨${i + 1}|ψ⟩` }));
    const ft = ax.map((_, i) => rod(cg, { r: 0.008, pal: 'dark', tone: 'lo', name: "사영선" }));
    const B = graphBoard(root, { at: [X + 1.6, -2.4, 0], x: [0.4, 3.6], y: [0, 1], unit: [1.0, 3.6], grid: [1, 0.25], ticks: [1, 0.5], axes: false });
    const qg = asm('probs', root, { title: "확률", sub: "|cₙ|²: 합이 1이다" });
    const br = bars(B, qg, 3, { pal: 'blue', depth: 0.12 });
    labels.push(...[1, 2, 3].map((n, i) => mark(`|${n}⟩`, () => O.clone().addScaledVector(ax[i], R + 0.85))),
      mark('|ψ⟩', () => O.clone().addScaledVector(tmp2.fromArray(M.vecAt(cur)), R + 0.5)),
      ...[1, 2, 3].map(n => ({ cls: 'tick', html: `|<i>c</i><sub>${n}</sub>|<sup>2</sup>`, at: () => B.P(n, -0.12) })),
      live(() => B.P(2, 1.12), () => `${M.vecAt(cur).map(c => (c * c).toFixed(2)).join(' + ')} = 1`, 'tick'));
    ups.push(s => {
      const v = M.vecAt(s.c), tip = O.clone().add(tmp.fromArray(v).multiplyScalar(R));
      setArrow(sv, O, tmp.fromArray(v).multiplyScalar(R));
      ax.forEach((d, i) => { const foot = O.clone().addScaledVector(d, v[i] * R); setRod(pr[i], O.clone().addScaledVector(d, 0.001), foot); setRod(ft[i], tip, foot); });
      br.set(v.map((c, i) => [i + 0.7, i + 1.3, c * c]));
    });
  }

  // ---------- 5.2 a Hermitian operator: it stretches along its eigenvectors, which it leaves pointing the same way ----------
  {
    const X = ST.herm, U = 1.2, O = V(X, -0.4, 0);
    const P = (x, y, z = 0.04) => V(O.x + x * U, O.y + y * U, z);
    const cg = asm('circle', root, { title: "모든 단위 벡터", sub: "원 |v| = 1" });
    tube(cg, Array.from({ length: 96 }, (_, i) => P(Math.cos(TAU * i / 96), Math.sin(TAU * i / 96))), { r: 0.016, pal: 'dark', tone: 'lo', name: "단위원" });
    const eg = asm('ellipse', root, { title: "A가 그것들에 하는 일", sub: "원이 타원이 된다" });
    tube(eg, Array.from({ length: 96 }, (_, i) => { const w = M.apply(M.A, [Math.cos(TAU * i / 96), Math.sin(TAU * i / 96)]); return P(w[0], w[1]); }), { r: 0.02, pal: 'red', tone: 'mid', name: "상 Av" });
    const vg = asm('eigen', root, { title: "고유벡터", sub: "A는 이것들을 늘리기만 한다: 3배와 1배" });
    M.EIG.forEach(e => setRod(rod(vg, { r: 0.02, pal: 'ink', name: `고유벡터, 고윳값 ${e.val}` }), P(-3.4 * e.vec[0], -3.4 * e.vec[1]), P(3.4 * e.vec[0], 3.4 * e.vec[1])));
    const tg = asm('test', root, { title: "벡터 v와 Av", sub: "고유벡터 방향에서만 나란해진다" });
    const va = arrow(tg, 'blue', { r: 0.04, head: 0.22, headR: 0.1, name: 'v' }), aa = arrow(tg, 'red', { r: 0.045, head: 0.26, headR: 0.12, name: "Av" });
    labels.push(mark("고윳값 3", () => P(2.6, 3.0)), mark("고윳값 1", () => P(2.6, -2.3)),
      { cls: 'vec blue', html: "<i>v</i>", at: () => { const th = M.hermTh(cur); return P(1.25 * Math.cos(th), 1.25 * Math.sin(th)); } },
      { cls: 'vec red', html: "<i>Av</i>", at: () => { const th = M.hermTh(cur), w = M.apply(M.A, [Math.cos(th), Math.sin(th)]); return P(w[0] * 1.12, w[1] * 1.12 + 0.15); } },
      mark("<i>A</i> = [2 1; 1 2]", () => P(-3.6, 3.2)));
    ups.push(s => {
      const th = M.hermTh(s.c), v = [Math.cos(th), Math.sin(th)], w = M.apply(M.A, v);
      setArrow(va, P(0, 0, 0.08), tmp.set(v[0] * U, v[1] * U, 0)); setArrow(aa, P(0, 0, 0.06), tmp.set(w[0] * U, w[1] * U, 0));
    });
  }

  // ---------- 5.3 measurement: the state snaps to one eigenvector, |⟨aₙ|ψ⟩|² of the time ----------
  {
    const X = ST.measure, O = V(X - 4.4, -2.2, 0), R = 4.2, th = M.MS.th * Math.PI / 180;
    const bg = asm('axes', root, { title: "A의 고유벡터", sub: "|a₁⟩ (값 3)와 |a₂⟩ (값 1)" });
    setArrow(arrow(bg, 'ink', { r: 0.03, head: 0.22, headR: 0.1, name: "|a₁⟩" }), O, V(R + 0.4, 0, 0));
    setArrow(arrow(bg, 'ink', { r: 0.03, head: 0.22, headR: 0.1, name: "|a₂⟩" }), O, V(0, R + 0.4, 0));
    const sg = asm('mstate', root, { title: "준비된 상태", sub: "(√3/2)|a₁⟩ + (1/2)|a₂⟩, 그다음 측정" });
    const sv = arrow(sg, 'red', { r: 0.05, head: 0.3, headR: 0.14, name: "|ψ⟩" });
    const ghost = rod(sg, { r: 0.012, pal: 'red', tone: 'lo', name: "준비된 곳" });
    setRod(ghost, O, O.clone().add(V(Math.cos(th) * R, Math.sin(th) * R, 0)));
    const B = graphBoard(root, { at: [X + 0.9, -2.2, 0], x: [0.4, 2.6], y: [0, 1], unit: [1.3, 3.6], grid: [1, 0.25], ticks: [1, 0.25], axes: false });
    const cg = asm('counts', root, { title: "지금까지의 결과", sub: "비율이 3/4와 1/4에 가까워진다" });
    const br = bars(B, cg, 2, { pal: 'blue', depth: 0.12 });
    const exp = [M.P1, M.P2].map((p, i) => { const r = rod(cg, { r: 0.015, pal: 'ink', name: "기대 비율" }); setRod(r, B.P(i + 0.6, p, 0.2), B.P(i + 1.4, p, 0.2)); return r; });
    labels.push(mark("|<i>a</i><sub>1</sub>⟩", () => O.clone().add(V(R + 0.8, 0, 0))), mark("|<i>a</i><sub>2</sub>⟩", () => O.clone().add(V(0, R + 0.8, 0))),
      mark('30°', () => O.clone().add(V(1.5, 0.35, 0)), 'tick'),
      { cls: 'tick', html: '3', at: () => B.P(1, -0.12) }, { cls: 'tick', html: '1', at: () => B.P(2, -0.12) },
      live(() => B.P(1.5, 1.15), () => { const t = M.trialAt(cur); return `${t.n}번 중 ${t.n1}번 3이 나옴`; }, 'tick'),
      live(() => O.clone().add(V(1.6, R * 0.9, 0)), () => { const t = M.trialAt(cur); return t.snap > 0.5 ? `measured: ${t.out ? 1 : 3}` : "<i>A</i>를 측정하면…"; }));
    ups.push(s => {
      const t = M.trialAt(s.c), a = th + ((t.out ? Math.PI / 2 : 0) - th) * t.snap;
      setArrow(sv, O, tmp.set(Math.cos(a) * R, Math.sin(a) * R, 0), 1 - M.smooth(0.85, 0.98, t.u));
      br.set([[0.65, 1.35, t.n ? t.n1 / t.n : 0], [1.65, 2.35, t.n ? (t.n - t.n1) / t.n : 0]]);
    });
  }

  // ---------- 5.4 operators that don't commute: turn a book 90° about x then z, or z then x ----------
  {
    const X = ST.commute;
    const mk = (cx, first, second, key, title) => {
      const g = asm(key, root, { title, sub: "같은 두 번의 회전도 순서가 다르면 다른 곳에서 끝난다" });
      const piv = new THREE.Group(); piv.position.set(cx, -0.6, 0); g.add(piv);
      const b = part(piv, box(2.6, 1.7, 0.5, 0.06), { pal: 'paper', tone: 'mid', name: "책" }); b.userData.home = null;
      const sp = part(piv, box(0.16, 1.7, 0.56, 0.03), { pal: 'red', tone: 'mid', name: "책등", pos: [-1.3, 0, 0] }); sp.userData.home = null;
      const tp = part(piv, box(2.4, 0.12, 0.3, 0.03), { pal: 'blue', tone: 'mid', name: "윗변", pos: [0, 0.85, 0] }); tp.userData.home = null;
      const qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
      ups.push(s => { const r = M.rotAt(s.c); qa.setFromAxisAngle(first, r.a * Math.PI / 2); qb.setFromAxisAngle(second, r.b * Math.PI / 2); piv.quaternion.copy(qb).multiply(qa); });
      return piv;
    };
    const xA = V(1, 0, 0), zA = V(0, 0, 1);
    mk(X - 3.2, xA, zA, 'xthenz', "x축으로 돌린 뒤 z축으로");
    mk(X + 3.2, zA, xA, 'zthenx', "z축으로 돌린 뒤 x축으로");
    const ag = asm('raxes', root, { title: "축", sub: "x는 오른쪽, z는 나를 향한다" });
    for (const cx of [X - 3.2, X + 3.2]) { setArrow(arrow(ag, 'ink', { r: 0.02, head: 0.16, headR: 0.07, name: "x축" }), V(cx - 2.4, -3.4, 0), V(1.2, 0, 0)); setArrow(arrow(ag, 'ink', { r: 0.02, head: 0.16, headR: 0.07, name: "z축" }), V(cx - 2.4, -3.4, 0), V(0, 0, 1.2)); }
    labels.push(mark("<i>x</i>, 그다음 <i>z</i>", () => V(X - 3.2, 2.4, 0)), mark("<i>z</i>, 그다음 <i>x</i>", () => V(X + 3.2, 2.4, 0)),
      ...[X - 3.2, X + 3.2].flatMap(cx => [mark("<i>x</i>", () => V(cx - 1.0, -3.4, 0), 'tick'), mark("<i>z</i>", () => V(cx - 2.4, -3.4, 1.5), 'tick')]),
      live(() => V(X, -4.4, 0), () => { const r = M.rotAt(cur); return r.b > 0.99 ? "<i>R<sub>z</sub>R<sub>x</sub></i> ≠ <i>R<sub>x</sub>R<sub>z</sub></i>" : r.a > 0.01 ? 'turning…' : ''; }));
  }

  // ---------- 5.5 Ehrenfest: the packet's center follows the classical ball ----------
  {
    const X = ST.ehren, B = graphBoard(root, { at: [X, -3.0, 0], x: [-4, 4], y: [0, 5], unit: [1.0, 1.1], grid: [0.5, 0.5], ticks: [2, 1], axes: false });
    const pg = asm('well5', root, { title: "퍼텐셜", sub: "조화 진동자" });
    curve(B, pg, x => x * x / 2, -3.16, 3.16, { r: 0.03, pal: 'ink', name: 'V(x)' });
    const dg = asm('cohere', root, { title: "결맞음 상태", sub: "퍼지지 않고 흔들리는 가우스 파속" });
    const dc = liveCurve(B, dg, { n: 200, r: 0.035, pal: 'red', name: "|ψ(x, t)|²" });
    const mr = rod(dg, { r: 0.02, pal: 'red', name: "⟨x⟩" });
    const cg = asm('classic', root, { title: "고전적인 공", sub: "x = x₀ cos ωt" });
    const ball = bead(cg, 0.2, 'blue', "고전적인 공", 'hi');
    labels.push(mark("<i>V</i>(<i>x</i>)", () => B.P(3.4, 5.2)), { cls: 'vec blue', html: 'classical', at: () => B.P(M.ehX(cur), M.ehX(cur) ** 2 / 2 + 0.6) },
      live(() => B.P(-3.6, 4.6), () => `⟨<i>x</i>⟩ = ${M.ehX(cur).toFixed(2)}`));
    ups.push(s => {
      const xc = M.ehX(s.c);
      dc.set(x => 0.2 + 3.2 * M.ehRho(x, s.c), -4, 4);
      setRod(mr, B.P(xc, 0.05, 0.06), B.P(xc, 0.2 + 3.2 / Math.sqrt(Math.PI), 0.06));
      ball.position.copy(B.P(xc, xc * xc / 2 + 0.2, 0.1));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
