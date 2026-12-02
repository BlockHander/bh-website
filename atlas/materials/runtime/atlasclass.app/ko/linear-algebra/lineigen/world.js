// The figure: graph paper per page, spread along +x. One matrix, A = [[4, 1], [2, 3]], runs through the chapter:
// most vectors it turns, two directions it only stretches.
// Color code: red is the thing the page is about (Ax, the eigen-cell, the orbit, the state); blue is the eigen
// directions and the steady state. Ink is x and what stays put.
//   open    x round the circle, Ax round the ellipse              eig     a fan of vectors: two only stretch (5.1)
//   char    det(A − λI) as an area, and as a graph (5.2)            diag    the eigen-cell stretched 5 by 2 (5.3)
//   cplx    a rotation-scaling matrix spirals in (5.4)               markov  the weather settles to 5/6 sunny (5.5)
import * as THREE from 'three';
import { dot, putAt } from '../kit.js';
import { board, setVec, lineThrough, quad, loop, path, rod, setRod, arrow, V } from '../la.js';
import * as M from './model.js';

export const SPOT = { open: [0, 0], eig: [30, 0], char: [60, 0], diag: [90, 0], cplx: [120, 0], markov: [150, 0] };
const ARR = { r: 0.026, head: 0.14, headR: 0.065 };
const THIN = { r: 0.016, head: 0.11, headR: 0.05 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  const eigLines = (S, g) => { for (const [v, nm] of [[M.V1, "λ = 5 직선"], [M.V2, "λ = 2 직선"]]) lineThrough(S, g, { pal: 'blue', tone: 'lo', r: 0.012, name: nm }).set([0, 0], v, 0.02); };

  // ---------- opener: x round the circle, Ax round the ellipse ----------
  {
    const S = board(root, { c: SPOT.open, x: [-5.4, 5.4], y: [-5.4, 5.4], unit: 0.6, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gc = asm('oCircle', root, { title: "단위원과 그 상", sub: "A는 원을 타원으로 옮긴다" });
    loop(S, gc, 96, { r: 0.012, pal: 'dark', tone: 'mid', name: "단위원" }).set(M.CIRCLE);
    loop(S, gc, 96, { r: 0.014, pal: 'red', tone: 'mid', name: "A에 의한 그 상" }).set(M.ELLIPSE);
    const ge = asm('oEig', root, { title: "두 고유 방향", sub: "⟨1, 1⟩과 ⟨1, −2⟩ 방향에서 Ax는 x와 나란하다" });
    eigLines(S, ge);
    const gx = asm('oX', root, { title: "x와 Ax", sub: "x가 돌면 Ax는 앞서거나 뒤처지지만, 파란 직선 위에서는 그렇지 않다" });
    const xa = arrow(gx, 'ink', { ...THIN, name: 'x' }), ax = arrow(gx, 'red', { ...ARR, name: "Ax" });
    updates.push(s => { const x = M.circ(M.phase('open', s)), y = M.app(M.A, x); setVec(S, xa, 0, 0, ...x, 0.1); setVec(S, ax, 0, 0, ...y, 0.08); });
    mark("<b>x</b>", () => { const x = M.circ(M.phase('open', now)); return S.P(x[0] * 1.35, x[1] * 1.35); }, 'vec');
    mark("<i>A</i><b>x</b>", () => { const y = M.app(M.A, M.circ(M.phase('open', now))); return S.P(y[0] * 1.1 + 0.2, y[1] * 1.1 + 0.2); }, "vec red");
  }

  // ---------- 5.1 a fan of vectors: two directions only stretch ----------
  {
    const S = board(root, { c: SPOT.eig, x: [-5.4, 5.4], y: [-5.4, 5.4], unit: 0.6, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gl = asm('eLines', root, { title: "고유공간", sub: "⟨1, 1⟩의 모든 배수 (λ = 5)와 ⟨1, −2⟩의 모든 배수 (λ = 2)" });
    eigLines(S, gl);
    const gf = asm('eFan', root, { title: "A로 옮겨진 열두 개의 벡터", sub: "각 벡터는 늘어나면서 회전한다" });
    const fan = M.FAN.map(() => arrow(gf, 'dark', { ...THIN, tone: 'mid', name: "A로 옮겨진 벡터 하나" }));
    const gv = asm('eVecs', root, { title: "고유벡터", sub: "자기 직선 위에 머문다: ⟨1, 1⟩ 방향으로 ×5, ⟨1, −2⟩ 방향으로 ×2" });
    const ev = M.EIG.map((_, i) => arrow(gv, i < 2 ? 'red' : 'blue', { ...ARR, name: i < 2 ? "고유벡터, λ = 5" : "고유벡터, λ = 2" }));
    updates.push(s => {
      const B = M.eigAt(M.phase('eig', s));
      M.FAN.forEach((v, i) => setVec(S, fan[i], 0, 0, ...M.app(B, v), 0.06));
      M.EIG.forEach((v, i) => setVec(S, ev[i], 0, 0, ...M.app(B, v), 0.1));
    });
    mark("λ = 5", () => S.P(4.1, 3.4), "vec red"); mark("λ = 2", () => S.P(2.6, -4.6), "vec blue");
  }

  // ---------- 5.2 det(A − λI): an area, and a parabola ----------
  {
    const c = SPOT.char;
    const S = board(root, { c: [c[0] - 3.1, c[1]], x: [-2.5, 5.5], y: [-3.5, 5.5], unit: 0.6, grid: [0.5, 0.5], ticks: [1, 1] });
    const G = board(root, { c: [c[0] + 3.4, c[1]], x: [-0.5, 6.5], y: [-3, 10.5], unit: 0.8, k: 0.42, grid: [0.5, 1], ticks: [1, 2] });
    labels.push(...S.labels, ...G.labels);
    const gp = asm('cPar', root, { title: "A − λI의 열이 만드는 평행사변형", sub: "부호 있는 넓이는 det(A − λI)" });
    const pg = quad(S, gp, { pal: 'red', opacity: 0.22, name: "A − λI의 평행사변형" });
    const c1 = arrow(gp, 'ink', { ...THIN, name: "A − λI의 열 1" }), c2 = arrow(gp, 'ink', { ...THIN, name: "A − λI의 열 2" });
    const gg = asm('cGraph', root, { title: "p(λ) = λ² − 7λ + 10", sub: "특성다항식: λ = 2와 λ = 5에서 0" });
    path(G, gg, 60, { r: 0.018, pal: 'dark', tone: 'hi', name: "특성다항식" }).set(M.PGRAPH);
    const gd = asm('cLam', root, { title: "λ, 0에서 6까지 움직임", sub: "넓이가 0인 곳에서 A − λI는 평면을 납작하게 누른다: λ는 고윳값" });
    const ld = dot(gd, { pal: 'red', r: 0.1, name: "점 (λ, p(λ))" }), drop = rod(gd, { r: 0.01, pal: 'red', tone: 'lo', name: 'λ' });
    for (const l of [M.L2, M.L1]) putAt(G, dot(gd, { pal: 'blue', r: 0.08, name: `근 λ = ${l}` }), l, 0, 0.05);
    updates.push(s => {
      const l = M.lamAt(M.phase('char', s)), B = M.minusL(l), a = [B[0][0], B[1][0]], b = [B[0][1], B[1][1]];
      pg.set([[0, 0], a, M.add(a, b), b]); setVec(S, c1, 0, 0, ...a, 0.06); setVec(S, c2, 0, 0, ...b, 0.06);
      putAt(G, ld, l, M.charP(l), 0.08); setRod(drop, G.P(l, 0, 0.03), G.P(l, M.charP(l), 0.03));
    });
    mark("<i>λ</i>", () => G.P(6.6, -0.6), "vec grey"); mark("<i>p</i>(<i>λ</i>)", () => G.P(0.5, 10.2), "vec grey");
  }

  // ---------- 5.3 A = PDP⁻¹: the eigen-cell is stretched 5 by 2 ----------
  {
    const S = board(root, { c: SPOT.diag, x: [-1.5, 4.5], y: [-2.5, 3.5], unit: 0.95, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gl = asm('dLines', root, { title: "고유벡터 직선", sub: "A가 대각행렬이 되는 좌표계의 축" });
    eigLines(S, gl);
    const gc = asm('dCell', root, { title: "½v₁과 ½v₂ 위의 칸", sub: "A는 이것을 v₁ 방향으로 5배, v₂ 방향으로 2배 늘이며 밀지 않는다" });
    const ghost = quad(S, gc, { pal: 'dark', opacity: 0.06, name: "변환 전의 칸", edge: 'dark', r: 0.01 });
    const h = M.CELL, p = M.scale(h, M.V1), q = M.scale(h, M.V2);
    ghost.set([[0, 0], p, M.add(p, q), q]);
    const cell = quad(S, gc, { pal: 'red', opacity: 0.2, name: "A로 옮겨진 칸" });
    const gv = asm('dVecs', root, { title: "옮겨진 v₁과 v₂", sub: "Av₁ = 5v₁, Av₂ = 2v₂: D = diag(5, 2)" });
    const a1 = arrow(gv, 'red', { ...ARR, name: "v₁ (½로 줄임)" }), a2 = arrow(gv, 'blue', { ...ARR, name: "v₂ (½로 줄임)" });
    updates.push(s => {
      const B = M.diagAt(M.phase('diag', s)), P1 = M.app(B, p), P2 = M.app(B, q);
      cell.set([[0, 0], P1, M.add(P1, P2), P2]); setVec(S, a1, 0, 0, ...P1, 0.1); setVec(S, a2, 0, 0, ...P2, 0.1);
    });
  }

  // ---------- 5.4 complex eigenvalues: a spiral ----------
  {
    const S = board(root, { c: SPOT.cplx, x: [-3.4, 3.6], y: [-3, 3.2], unit: 0.95, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const go = asm('xOrbit', root, { title: "x₀, Cx₀, C²x₀, …", sub: "한 단계마다 32° 회전하고 0.943배로 줄어든다" });
    const pts = M.ORBIT.map((_, k) => dot(go, { pal: k ? 'dark' : 'ink', r: k ? 0.06 : 0.09, name: k ? `C^${k}x₀` : "x₀" }));
    const trail = path(S, go, M.STEPS, { r: 0.012, pal: 'dark', tone: 'mid', name: "궤도" });
    const gx = asm('xNow', root, { title: "현재 상태", sub: "길이가 한 단계마다 |λ| = 0.943배로 줄어든다" });
    const xa = arrow(gx, 'red', { ...ARR, name: "Cᵏx₀" });
    updates.push(s => {
      const k = M.orbitAt(M.phase('cplx', s));
      pts.forEach((d, i) => { d.visible = i <= k; if (d.visible) putAt(S, d, ...M.ORBIT[i], 0.06); });
      trail.set(M.ORBIT.slice(0, k + 1)); setVec(S, xa, 0, 0, ...M.ORBIT[k], 0.1);
    });
  }

  // ---------- 5.5 a Markov chain settles ----------
  {
    const S = board(root, { c: SPOT.markov, x: [-0.15, 1.15], y: [-0.15, 1.15], unit: 4.2, grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    labels.push(...S.labels);
    const gl = asm('mLine', root, { title: "확률벡터", sub: "맑음 + 비 = 1: ⟨1, 0⟩에서 ⟨0, 1⟩까지의 선분" });
    const seg = rod(gl, { r: 0.016, pal: 'dark', tone: 'mid', name: "확률벡터" }); setRod(seg, S.P(1, 0, 0.03), S.P(0, 1, 0.03));
    const gq = asm('mSteady', root, { title: "정상상태 q = ⟨5/6, 1/6⟩", sub: "Pq = q: λ = 1에 대한 고유벡터" });
    putAt(S, dot(gq, { pal: 'blue', r: 0.1, name: "정상상태" }), ...M.Q, 0.07);
    const gs = asm('mDays', root, { title: "비 오는 날에서 시작한 날마다의 변화", sub: "x₀ = ⟨0, 1⟩, x₁ = ⟨0.5, 0.5⟩, x₂ = ⟨0.7, 0.3⟩, …" });
    const days = M.STATES.map((_, k) => dot(gs, { pal: 'dark', r: 0.06, name: `${k}일째` }));
    const gx = asm('mNow', root, { title: "오늘의 예보", sub: "q와의 차이가 하루마다 0.4배로 줄어든다" });
    const xa = arrow(gx, 'red', { ...ARR, name: "xₖ" });
    updates.push(s => {
      const k = M.dayAt(M.phase('markov', s));
      days.forEach((d, i) => { d.visible = i <= k; if (d.visible) putAt(S, d, ...M.STATES[i], 0.06); });
      setVec(S, xa, 0, 0, ...M.STATES[k], 0.09);
    });
    mark('sunny', () => S.P(1.1, 0.07), "vec grey"); mark('rainy', () => S.P(-0.1, 1.12), "vec grey"); mark("<b>q</b>", () => S.P(M.Q[0] + 0.05, M.Q[1] + 0.07), "vec blue");
  }

  return { labels, update(s) { now = s; for (const u of updates) u(s); } };
}
