// The figure: graph paper or a corner of space per page, spread along +x. Closest means perpendicular: every
// projection is drawn with its right angle, and the best-fit line with what it misses.
// Color code: red is the thing the page is about (the trial line, v, the projection, the new vector, the image);
// blue is what it is measured against (u, the line or plane projected onto, the best line). Ink is the data and y.
//   open    a line swinging through five points, residuals drawn     inner   u · v as v goes round (6.1)
//   pline   y, its projection on a line, and the right angle (6.2)    pplane  the same onto a plane in R³ (6.3)
//   gram    Gram–Schmidt: x₂ loses its shadow on x₁ (6.4)            lsq     the squares least squares adds up (6.5)
//   svd     the unit circle to an ellipse with axes σ₁u₁, σ₂u₂ (6.6)
import * as THREE from 'three';
import { dot, putAt } from '../kit.js';
import { board, setVec, lineThrough, dashes, quad, loop, space, setVec3, plane3, seg3, rod, setRod, arrow, V } from '../la.js';
import * as M from './model.js';

export const SPOT = { open: [0, 0], inner: [30, 0], pline: [60, 0], pplane: [90, 0], gram: [120, 0], lsq: [150, 0], svd: [180, 0] };
const ARR = { r: 0.026, head: 0.14, headR: 0.065 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  // a small right-angle mark at math point p between unit directions a and b on board S
  const corner = (S, g, name = "직각") => { const r1 = rod(g, { r: 0.01, pal: 'dark', tone: 'mid', name }), r2 = rod(g, { r: 0.01, pal: 'dark', tone: 'mid', name });
    return { set(p, a, b, k = 0.22) { r1.visible = r2.visible = k > 0; if (!(k > 0)) return; const A = M.add(p, M.scale(k, a)), B = M.add(p, M.scale(k, b)), C = M.add(A, M.scale(k, b)); setRod(r1, S.P(...A, 0.03), S.P(...C, 0.03)); setRod(r2, S.P(...B, 0.03), S.P(...C, 0.03)); } }; };
  const scatter = (S, g) => M.DATA.forEach(p => putAt(S, dot(g, { pal: 'ink', r: 0.09, name: `데이터 점 (${p[0]}, ${p[1]})` }), ...p, 0.08));

  // ---------- opener: a line swinging through the data, residuals drawn ----------
  {
    const S = board(root, { c: SPOT.open, x: [-0.6, 4.8], y: [-0.6, 6], unit: 0.95, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gd = asm('oData', root, { title: "다섯 개의 데이터 점", sub: "(0, 1), (1, 3), (2, 2), (3, 5), (4, 4): 모든 점을 지나는 직선은 없다" });
    scatter(S, gd);
    const gl = asm('oLine', root, { title: "시험 직선", sub: "중심 (2, 3)을 지나며 흔들림. 기울기 0.8일 때 최선" });
    const ln = lineThrough(S, gl, { pal: 'red', name: "시험 직선" });
    const gr = asm('oRes', root, { title: "잔차", sub: "수직으로 놓치는 거리 yᵢ − ŷᵢ. 최소제곱법은 그 제곱합을 최소로 한다" });
    const res = M.DATA.map(() => rod(gr, { r: 0.016, pal: 'dark', tone: 'mid', name: "잔차" }));
    updates.push(s => { const [b0, b1] = M.trial(M.phase('open', s)); ln.set([0, b0], [1, b1]); M.DATA.forEach(([x, y], i) => setRod(res[i], S.P(x, y, 0.05), S.P(x, b0 + b1 * x, 0.05))); });
  }

  // ---------- 6.1 the inner product: u fixed, v turning ----------
  {
    const S = board(root, { c: SPOT.inner, x: [-3, 3.8], y: [-2.6, 2.6], unit: 1, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gp = asm('iPerp', root, { title: "u에 직교하는 모든 벡터", sub: "직선 u · v = 0, ⟨−1, 3⟩을 지남" });
    lineThrough(S, gp, { pal: 'dark', tone: 'mid', r: 0.014, name: "u의 직교여공간" }).set([0, 0], [-M.U[1], M.U[0]]);
    const gu = asm('iU', root, { title: "u = ⟨3, 1⟩", sub: "길이 √10 ≈ 3.16" });
    setVec(S, arrow(gu, 'blue', { ...ARR, name: 'u' }), 0, 0, ...M.U, 0.1);
    const gv = asm('iV', root, { title: "길이 2인 v가 돈다", sub: "u · v = ‖u‖‖v‖cos θ: 양수, 90°에서 0, 그 너머에서 음수" });
    const va = arrow(gv, 'red', { ...ARR, name: 'v' });
    updates.push(s => setVec(S, va, 0, 0, ...M.vAt(M.phase('inner', s)), 0.12));
    mark("<b>u</b>", () => S.P(M.U[0] + 0.25, M.U[1] + 0.15), "vec blue");
    mark("<b>v</b>", () => { const v = M.vAt(M.phase('inner', now)); return S.P(v[0] * 1.18, v[1] * 1.18); }, "vec red");
  }

  // ---------- 6.2 projection onto a line ----------
  {
    const S = board(root, { c: SPOT.pline, x: [-1.6, 3.6], y: [-0.6, 4], unit: 1.05, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gl = asm('pLine', root, { title: "L = Span{u}, u = ⟨2, 1⟩", sub: "사영하는 대상인 직선" });
    lineThrough(S, gl, { pal: 'blue', tone: 'mid', r: 0.016, name: "직선 L" }).set([0, 0], M.PU);
    setVec(S, arrow(gl, 'blue', { ...ARR, name: 'u' }), 0, 0, ...M.PU, 0.06);
    const gy = asm('pY', root, { title: 'y', sub: "근사할 벡터" });
    const ya = arrow(gy, 'ink', { ...ARR, name: 'y' });
    const gh = asm('pHat', root, { title: "ŷ = (y · u / u · u) u", sub: "L에서 y에 가장 가까운 점" });
    const ha = arrow(gh, 'red', { ...ARR, name: 'ŷ' });
    const gz = asm('pZ', root, { title: "z = y − ŷ", sub: "L에 수직: z · u = 0" });
    const dz = dashes(S, gz, { pal: 'dark', name: "z = y − ŷ" }), cn = corner(S, gz);
    updates.push(s => {
      const y = M.yAt(M.phase('pline', s)), h = M.proj(y, M.PU);
      setVec(S, ya, 0, 0, ...y, 0.1); setVec(S, ha, 0, 0, ...h, 0.13); dz.set(h, y);
      const zd = M.sub(y, h); cn.set(h, M.scale(-1, M.unit(M.PU)), M.norm(zd) > 1e-6 ? M.unit(zd) : [0, 1]);
    });
    mark("<b>y</b>", () => { const y = M.yAt(M.phase('pline', now)); return S.P(y[0] - 0.1, y[1] + 0.3); }, 'vec');
    mark("<b>ŷ</b>", () => { const h = M.proj(M.yAt(M.phase('pline', now)), M.PU); return S.P(h[0] + 0.2, h[1] - 0.35); }, "vec red");
  }

  // ---------- 6.3 projection onto a plane in R³ ----------
  {
    const S = space(root, { c: [SPOT.pplane[0], -1, 0], r: 3, unit: 0.85 });
    labels.push(...S.labels);
    const gw = asm('wPlane', root, { title: "W = Span{u₁, u₂}", sub: "u₁ = ⟨2, 5, −1⟩, u₂ = ⟨−2, 1, 1⟩: 직교, u₁ · u₂ = 0" });
    plane3(S, gw, { pal: 'blue', opacity: 0.14, name: "평면 W", edge: 'blue', r: 0.012 }).set([0, 0, 0], M.unit(M.W1), M.unit(M.W2), 3, 2.6);
    setVec3(S, arrow(gw, 'blue', { ...ARR, name: "u₁ (축소)" }), [0, 0, 0], M.scale(1.6, M.unit(M.W1))); setVec3(S, arrow(gw, 'blue', { ...ARR, name: "u₂ (축소)" }), [0, 0, 0], M.scale(1.6, M.unit(M.W2)));
    const gy = asm('wY', root, { title: 'y', sub: "평면 밖의 벡터" });
    const ya = arrow(gy, 'ink', { ...ARR, name: 'y' });
    const gh = asm('wHat', root, { title: "ŷ = proj_W y", sub: "u₁ 위로의 사영과 u₂ 위로의 사영의 합" });
    const ha = arrow(gh, 'red', { ...ARR, name: 'ŷ' });
    const gz = asm('wZ', root, { title: "z = y − ŷ", sub: "평면 전체에 수직" });
    const zr = rod(gz, { r: 0.014, pal: 'dark', tone: 'mid', name: "z = y − ŷ" });
    updates.push(s => { const y = M.wyAt(M.phase('pplane', s)), h = M.add(M.proj(y, M.W1), M.proj(y, M.W2)); setVec3(S, ya, [0, 0, 0], y); setVec3(S, ha, [0, 0, 0], h); seg3(S, zr, h, y); });
    mark("<b>y</b>", () => S.P(...M.add(M.wyAt(M.phase('pplane', now)), [0.2, 0, 0.25])), 'vec');
    mark("<b>ŷ</b>", () => S.P(...M.add(M.WYH, [0.3, 0, -0.3])), "vec red");
  }

  // ---------- 6.4 Gram–Schmidt ----------
  {
    const S = board(root, { c: SPOT.gram, x: [-1.6, 3], y: [-0.6, 2.8], unit: 1.25, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gl = asm('gLine', root, { title: "x₁ = ⟨2, 1⟩과 그 직선", sub: "v₁ = x₁: 첫째 벡터는 그대로 둔다" });
    lineThrough(S, gl, { pal: 'blue', tone: 'lo', r: 0.012, name: "Span{x₁}" }).set([0, 0], M.X1);
    setVec(S, arrow(gl, 'blue', { ...ARR, name: "x₁ = v₁" }), 0, 0, ...M.X1, 0.06);
    const gx = asm('gX2', root, { title: "x₂ = ⟨1, 2⟩", sub: "x₁에 직교하지 않음: x₁ · x₂ = 4" });
    setVec(S, arrow(gx, 'dark', { ...ARR, tone: 'mid', name: "x₂" }), 0, 0, ...M.X2, 0.08);
    const gs = asm('gShadow', root, { title: "x₂의 x₁ 위 그림자", sub: "(x₂ · x₁ / x₁ · x₁) x₁ = ⅘x₁ = ⟨1.6, 0.8⟩" });
    const sh = dashes(S, gs, { pal: 'blue', name: "x₂의 x₁ 위로의 사영" }); sh.set([0, 0], M.proj(M.X2, M.X1), 0.05);
    const gv = asm('gV2', root, { title: "v₂ = x₂ − 그 그림자", sub: "⟨−0.6, 1.2⟩: v₁에 직교" });
    const va = arrow(gv, 'red', { ...ARR, name: "v₂" }), cn = corner(S, gv);
    updates.push(s => { const v = M.gramAt(M.phase('gram', s)); setVec(S, va, 0, 0, ...v, 0.12); cn.set([0, 0], M.unit(M.X1), M.unit(v), Math.abs(M.dot(v, M.X1)) < 1e-6 ? 0.2 : 0); });
    mark("<b>x</b><sub>1</sub>", () => S.P(2.2, 0.85), "vec blue"); mark("<b>x</b><sub>2</sub>", () => S.P(1.1, 2.25), "vec grey");
    mark("<b>v</b><sub>2</sub>", () => { const v = M.gramAt(M.phase('gram', now)); return S.P(v[0] - 0.25, v[1] + 0.2); }, "vec red");
  }

  // ---------- 6.5 least squares: the squares it adds up ----------
  {
    const S = board(root, { c: SPOT.lsq, x: [-0.6, 5.6], y: [-0.6, 6], unit: 0.9, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gd = asm('lData', root, { title: "자료", sub: "같은 다섯 개의 점" });
    scatter(S, gd);
    const gb = asm('lBest', root, { title: "최소제곱 직선 ŷ = 1.4 + 0.8x", sub: "정규방정식 A<sup>T</sup>Aβ = A<sup>T</sup>y에서" });
    lineThrough(S, gb, { pal: 'blue', tone: 'mid', r: 0.016, name: "최소제곱직선" }).set([0, M.B0], [1, M.B1]);
    const gl = asm('lTrial', root, { title: "시험 직선", sub: "(2, 3)을 지나는 다른 기울기" });
    const ln = lineThrough(S, gl, { pal: 'red', r: 0.02, name: "시험 직선" });
    const gq = asm('lSq', root, { title: "잔차 제곱", sub: "점마다 정사각형 하나. 이 넓이의 합을 최소제곱법이 가장 작게 만듭니다" });
    const sq = M.DATA.map(() => quad(S, gq, { pal: 'red', opacity: 0.16, name: "잔차 제곱", edge: 'red', r: 0.008 }));
    updates.push(s => {
      const [b0, b1] = M.trial(M.phase('lsq', s)); ln.set([0, b0], [1, b1]);
      M.DATA.forEach(([x, y], i) => { const f = b0 + b1 * x, r = Math.abs(y - f); sq[i].set([[x, y], [x, f], [x + r, f], [x + r, y]]); });
    });
  }

  // ---------- 6.6 the SVD: circle to ellipse ----------
  {
    const S = board(root, { c: SPOT.svd, x: [-7, 7], y: [-7, 7], unit: 0.45, grid: [1, 1], ticks: [2, 2] });
    labels.push(...S.labels);
    const gc = asm('vCircle', root, { title: "단위원과 그 상", sub: "A = [[3, 0], [4, 5]]는 원을 타원으로 옮긴다" });
    loop(S, gc, 96, { r: 0.012, pal: 'dark', tone: 'mid', name: "단위원" }).set(M.CIRCLE);
    const el = loop(S, gc, 96, { r: 0.016, pal: 'red', tone: 'mid', name: "그 상" });
    const gv = asm('vAxes', root, { title: "v₁, v₂ → σ₁u₁, σ₂u₂", sub: "서로 수직인 두 단위벡터가 타원의 축 위로 간다: σ₁ = 3√5, σ₂ = √5" });
    const a1 = arrow(gv, 'red', { ...ARR, name: "Av₁ = σ₁u₁" }), a2 = arrow(gv, 'blue', { ...ARR, name: "Av₂ = σ₂u₂" }), cn = corner(S, gv);
    updates.push(s => {
      const B = M.svdAt(M.phase('svd', s)); el.set(M.CIRCLE.map(p => M.app(B, p)));
      const p1 = M.app(B, M.SV[0]), p2 = M.app(B, M.SV[1]); setVec(S, a1, 0, 0, ...p1, 0.1); setVec(S, a2, 0, 0, ...p2, 0.1);
      cn.set([0, 0], M.unit(p1), M.unit(p2), Math.abs(M.dot(M.unit(p1), M.unit(p2))) < 1e-3 ? 0.5 : 0);
    });
  }

  return { labels, update(s) { now = s; for (const u of updates) u(s); } };
}
