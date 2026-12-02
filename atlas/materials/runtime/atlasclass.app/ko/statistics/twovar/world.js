// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the calculus kit for every plot; each data value a small ball; counts as blocks.
// Red marks what the page is about (the residuals and their squares, the fitted line, the car riders, the moved
// point); blue the second thing (the bus riders, negative products, the band of typical error).
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, setLineThrough, putAt, liveCurve, region, V } from '../kit.js';
import { part, box, lines, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { fit: 0, shuffle: 30, table: 60, kinds: 92, corr: 124, line: 154, resid: 184, infl: 214, logt: 244 };
const F = M.FEMUR, L = M.LS;
const PALS = ['dark', 'blue', 'red'];               // walk or bike, bus, car

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const f1 = v => (v < 0 ? '−' : '') + Math.abs(v).toFixed(1), f2 = v => (v < 0 ? '−' : '') + Math.abs(v).toFixed(2);
// graph paper with its lower-left corner (of the data range) at world (ox, oy)
const board = (parent, ox, oy, x, y, unit, grid, ticks = grid) =>
  graphBoard(parent, { at: [ox - x[0] * unit[0], oy - y[0] * unit[1], 0], x, y, unit, grid, ticks });
// a thin dashed line between two world points, moved with .set(a, b)
function guide(parent, color = COLOR.mid) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.12, gapSize: 0.08 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (a, b) => { pos.set([a.x, a.y, a.z, b.x, b.y, b.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); return l; };
  return l;
}
// data values as balls on board B
const ballGeo = new Map();
function balls(parent, B, xs, ys, { pal = 'ink', r = 0.11, name = "자료값", still = true } = {}) {
  const geo = ballGeo.get(r) ?? ballGeo.set(r, new THREE.SphereGeometry(r, 20, 14)).get(r);
  return xs.map((x, i) => { const m = part(parent, geo, { pal, tone: 'mid', name }); putAt(B, m, x, ys[i], r); if (!still) m.userData.home = null; return m; });
}
// a block (count, share) moved and sized every frame or once
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 2.8: a trial line swinging to the least-squares line; each residual's square ----------
  {
    const B = board(root, ST.fit - 8.6, -3.4, [36, 52], [145, 190], [0.55, 0.16], [1, 5], [2, 10]);
    const pts = asm('points', root, { title: "자료", sub: `성인 ${F.n}명의 넓다리뼈 길이와 키` });
    balls(pts, B, F.x, F.y, { name: "성인" });
    const tr = asm('trial', root, { title: "시험 직선", sub: "(x̄, ȳ)를 지나며 회전" });
    const line = rod(tr, { r: 0.04, pal: 'ink', name: "시험 직선" });
    const mp = dot(tr, { r: 0.16, pal: 'blue', name: "(x̄, ȳ)" }); putAt(B, mp, L.mx, L.my, 0.12);
    const sq = asm('squares', root, { title: "잔차 제곱", sub: "점마다 정사각형 하나. 이 넓이의 합을 최소제곱법이 가장 작게 만듭니다" });
    const rods = F.x.map(() => rod(sq, { r: 0.022, pal: 'red', name: "잔차" }));
    const squares = F.x.map(() => block(sq, 'red', "잔차 제곱", { opacity: 0.3 }));
    // the sum of squares, against the slope: a parabola, smallest at the least-squares slope
    const S = board(root, ST.fit + 3.2, -3.4, M.SLOPES, [0, 1500], [1, 0.0036], [0.5, 100], [1, 500]);
    const sg = asm('sse', root, { title: "기울기에 따른 전체 넓이", sub: "(x̄, ȳ)를 지나는 각 기울기의 잔차 제곱합" });
    const cv = liveCurve(S, sg, { pal: 'ink', r: 0.03, name: "제곱합" }); cv.set(M.sse, M.SLOPES[0], M.SLOPES[1]);
    const ball = dot(sg, { r: 0.16, pal: 'red', name: "이 기울기" }); ball.userData.home = null;
    guide(sg, COLOR.axis).set(S.P(L.b, 0, 0.02), S.P(L.b, 1500, 0.02));
    let b = L.b;
    labels.push(...B.tickLabels({ xName: "대퇴골(cm)", yName: "키 (cm)", skipY: [190] }), ...S.tickLabels({ xName: 'slope', yName: "전체 넓이(cm²)", skipY: [1500] }),
      mark("(<i>x̄</i>, <i>ȳ</i>)", () => B.P(L.mx - 1.6, L.my + 3.4)),
      mark(`최소제곱법, <i>b</i> = ${f2(L.b)}`, () => S.P(L.b, 1500).add(V(0, 0.3, 0))),
      live(() => S.P(b, M.sse(b)).add(V(0.35, 0.3, 0)), () => `${M.sse(b).toFixed(0)} cm²`, 'board'));
    const tmp = V();
    ups.push(s => {
      b = M.fitSlope(M.clk(s, 'fit'));
      setLineThrough(B, line, L.mx, L.my, b, 36, 52, 0.06);
      putAt(S, ball, b, M.sse(b), 0.12);
      F.x.forEach((x, i) => {
        const yl = L.my + b * (x - L.mx), e = F.y[i] - yl, side = Math.abs(e) * B.uy;
        setRod(rods[i], B.P(x, F.y[i], 0.05), B.P(x, yl, 0.05));
        tmp.copy(B.P(x, Math.min(yl, F.y[i])));
        // the square stands on the residual, to the right of it, flat on the paper
        place(squares[i], tmp.x, tmp.x + side, tmp.y, tmp.y + side, 0.01, 0.03);
        squares[i].visible = side > 0.01;
      });
    });
  }

  // ---------- 2.1 the real pairs, and the same heights shuffled among the femurs ----------
  {
    const X = [37, 51], Y = [148, 186], U = [0.42, 0.12];
    const A = board(root, ST.shuffle - 6.6, -0.6, X, Y, U, [1, 5], [4, 10]);
    const Bs = board(root, ST.shuffle + 0.9, -0.6, X, Y, U, [1, 5], [4, 10]);
    const re = asm('real', root, { title: "실제 짝", sub: "각 대퇴골과 그 사람의 키" });
    balls(re, A, F.x, F.y, { name: "성인" });
    const sh = asm('shuffled', root, { title: "섞은 키", sub: "각 넓다리뼈에 무작위로 다른 성인의 키를 짝지음" });
    const ms = balls(sh, Bs, F.x, F.y, { pal: 'blue', name: "섞은 짝", still: false });
    const D = board(root, ST.shuffle - 6.6, -4.6, [-1, 1], [0, 8], [6.5, 0.26], [0.1, 1], [0.5, 0]);
    const rd = asm('rdots', root, { title: "각 섞기의 r", sub: `${M.SHUF.k}번 섞음, 실제 r은 빨간색` });
    // stack the shuffles' r values in bins of 0.05
    const bin = v => Math.round(v / 0.05), seen = new Map();
    const stack = M.SHUF_R.map(v => { const k = bin(v), h = seen.get(k) || 0; seen.set(k, h + 1); return [k * 0.05, h]; });
    const dots = stack.map(([x, h]) => { const m = dot(rd, { r: 0.1, pal: 'blue', name: "섞기 한 번" }); putAt(D, m, x, 0.5 + h, 0.1); m.userData.home = null; return m; });
    putAt(D, dot(rd, { r: 0.15, pal: 'red', name: "실제 r" }), L.r, 0.5, 0.12);
    let k = 0;
    labels.push(...A.tickLabels({ xName: "대퇴골(cm)", yName: "키 (cm)", skipY: [180] }), ...Bs.tickLabels({ xName: "대퇴골(cm)", yName: '' }),
      mark("측정값 그대로", () => A.P(44, 186).add(V(0, 0.65, 0)), 'board'), mark('shuffled', () => Bs.P(44, 186).add(V(0, 0.65, 0)), 'board'),
      mark(`<i>r</i> = ${L.r.toFixed(2)}`, () => A.P(37.6, 182), 'board'),
      live(() => Bs.P(37.6, 182), () => `<i>r</i> = ${f2(M.SHUF_R[k])}`, 'board'),
      ...D.tickLabels({ xName: "<i>r</i>", yName: '' }), mark('real', () => D.P(L.r, 0).add(V(0, 0.75, 0)), "vec red"));
    ups.push(s => {
      const a = M.shufAt(M.clk(s, 'shuffle')), p = M.SHUFFLES[a.k], q = M.SHUFFLES[(a.k + M.SHUF.k - 1) % M.SHUF.k];
      k = a.u > 0.5 ? a.k : (a.k + M.SHUF.k - 1) % M.SHUF.k;
      ms.forEach((m, i) => putAt(Bs, m, F.x[i], F.y[q[i]] + (F.y[p[i]] - F.y[q[i]]) * a.u, 0.11));
      dots.forEach((m, i) => m.scale.setScalar(i === k ? 1.6 : 1));
    });
  }

  // ---------- 2.2–2.3 two categorical variables: counts, the segmented bars, the mosaic ----------
  {
    const D = 0.55, Y0 = -1.2;
    // side-by-side bars: the counts, three bars per place
    const C = board(root, ST.table - 14.6, Y0, [0, 3], [0, 60], [1.45, 0.092], [0, 10], [1, 10]);
    const sb = asm('sideby', root, { title: "나란히 놓은 막대", sub: "도수: 각 지역 학생의 통학 방법" });
    M.CAT.n.forEach((row, i) => row.forEach((v, j) => { const a = C.P(i + 0.12 + j * 0.26, 0, 0), b = C.P(i + 0.12 + (j + 1) * 0.26 - 0.03, v, 0); place(block(sb, PALS[j], `${M.CAT.rows[i]}, ${M.CAT.cols[j]}`), a.x, b.x, a.y, b.y, 0, D); }));
    // segmented bars: each place's conditional distribution, and everyone's (the marginal)
    const H = 5.2, W = 1.0, x0 = ST.table - 5.6;
    const sg = asm('segmented', root, { title: "누적 막대", sub: "각 지역의 학생을 100%로 나타냄, 마지막 막대는 전체 300명" });
    const segs = [...M.COND, M.MARG];
    segs.forEach((col, i) => { let y = Y0; const xa = x0 + i * 1.45 + (i === 3 ? 0.35 : 0); col.forEach((p, j) => { place(block(sg, PALS[j], i < 3 ? `${M.CAT.rows[i]}, ${M.CAT.cols[j]}` : `all, ${M.CAT.cols[j]}`), xa, xa + W, y, y + p * H, 0, D); y += p * H; }); });
    lines(sg, [x0 - 0.15, Y0 + H, 0.01, x0 + 4 * 1.45 + 0.35, Y0 + H, 0.01], COLOR.lo);
    // mosaic: widths by how many live in each place, heights by how they travel; area is the joint share
    const MW = 6.0, mx0 = ST.table + 4.4;
    const mo = asm('mosaic', root, { title: "모자이크 그림", sub: "너비: 그 지역에 사는 비율, 높이: 그중 각 통학 방법의 비율, 넓이: 전체 300명에 대한 비율" });
    let xa = mx0;
    M.CAT.n.forEach((row, i) => { const w = MW * M.ROWT[i] / M.TOT; let y = Y0; M.COND[i].forEach((p, j) => { place(block(mo, PALS[j], `${M.CAT.rows[i]}, ${M.CAT.cols[j]}`), xa, xa + w - 0.06, y, y + p * H - 0.04, 0, D); y += p * H; }); xa += w; });
    labels.push(...C.tickLabels({ xTicks: false, xName: '', yName: 'students', skipY: [60] }),
      ...M.CAT.rows.map((r, i) => mark(r, () => C.P(i + 0.5, 0).add(V(0, -0.35, 0)))),
      ...['city', 'suburb', 'rural', 'all'].map((r, i) => mark(r, () => V(x0 + i * 1.45 + (i === 3 ? 0.35 : 0) + W / 2, Y0 - 0.35, D))),
      ...[0, 50, 100].map(p => ({ cls: 'tick', html: `${p}%`, at: () => V(x0 - 0.2, Y0 + H * p / 100, 0) })),
      ...(() => { let a = mx0; return M.CAT.rows.map((r, i) => { const w = MW * M.ROWT[i] / M.TOT, c = a + w / 2; a += w; return mark(`${r}<br>${M.ROWT[i]}`, () => V(c, Y0 - 0.5, D)); }); })(),
      ...M.CAT.cols.map((c, j) => mark(c, () => V(x0 + [0.5, 2.8, 4.3][j], Y0 + H + 1.15, 0), j === 2 ? "vec red" : j === 1 ? "vec blue" : "vec grey")),
      mark(`자동차: ${Math.round(100 * M.COND[0][2])}% → ${Math.round(100 * M.COND[2][2])}%`, () => V(x0 + 2.2, Y0 + H + 0.4, 0)),
      mark(`시골 지역·자동차: 전체의 ${(100 * M.JOINT[2][2]).toFixed(1)}%`, () => V(mx0 + MW * (1 - M.ROWT[2] / M.TOT / 2), Y0 + H + 0.45, D)));
  }

  // ---------- 2.4–2.5 the femur scatter, and four other kinds ----------
  {
    const B = board(root, ST.kinds - 12.8, -2.6, [36, 52], [145, 190], [0.42, 0.12], [1, 5], [4, 10]);
    const fm = asm('femur', root, { title: "대퇴골과 키", sub: "x축은 설명변수, y축은 반응변수" });
    balls(fm, B, F.x, F.y, { name: "성인" });
    labels.push(...B.tickLabels({ xName: "넙다리뼈 길이 (cm)", yName: "키 (cm)", skipY: [190] }),
      mark("설명변수 →", () => B.P(44, 145).add(V(0, -0.85, 0))), mark("반응변수 ↑", () => B.P(36, 167.5).add(V(-1.7, 0, 0))));
    const KEYS = [['kpos', 'pos'], ['kneg', 'neg'], ['curved', 'curved'], ['knone', 'none']];
    KEYS.forEach(([key, k], i) => {
      const d = M.KINDS[k], ox = ST.kinds - 2.2 + (i % 2) * 4.9, oy = i < 2 ? 1.4 : -3.9;
      const Bk = board(root, ox, oy, [0, 10], [0, 10], [0.3, 0.3], [1, 1], [20, 20]);
      const g = asm(key, root, { title: d.name[0].toUpperCase() + d.name.slice(1), sub: `r = ${f2(d.r)}` });
      balls(g, Bk, d.x, d.y, { r: 0.07, pal: k === 'curved' ? 'red' : 'ink', name: "자료값" });
      labels.push(mark(`${d.name}<br><i>r</i> = ${f2(d.r)}`, () => Bk.P(5, 0).add(V(0, -0.55, 0))));
    });
  }

  // ---------- 2.5 r as the average product of z-scores: each point's rectangle from the means ----------
  {
    const Z = board(root, ST.corr - 7.2, -3.0, [-2.4, 2.4], [-2.4, 2.4], [1.25, 1.25], [0.5, 0.5], [1, 1]);
    const zp = asm('zpoints', root, { title: "z점수", sub: "각 성인을 평균으로부터의 표준편차 단위로 나타냄" });
    const ms = balls(zp, Z, M.ZX, M.ZY, { name: "성인" });
    const pr = asm('products', root, { title: "곱 z_x · z_y", sub: "(0, 0)에서 각 점까지의 직사각형, 빨강은 양수, 파랑은 음수" });
    const rects = M.PROD.map((p, i) => block(pr, p > 0 ? 'red' : 'blue', p > 0 ? "양의 곱" : "음의 곱", { opacity: 0.22 }));
    const R = board(root, ST.corr + 1.4, -3.0, [0, 1], [-0.25, 1], [1.4, 4.8], [0, 0.25], [2, 0.25]);
    const rb = asm('rbar', root, { title: "누적합 ÷ (n − 1)", sub: "r에서 끝난다" });
    const bar = block(rb, 'red', "지금까지의 합");
    const end = R.P(0, L.r), endB = R.P(1, L.r); lines(rb, [end.x, end.y, 0.3, endB.x, endB.y, 0.3], COLOR.ink);
    let n = 0;
    labels.push(...Z.tickLabels({ xName: "<i>z<sub>x</sub></i>", yName: "<i>z<sub>y</sub></i>" }), ...R.tickLabels({ xTicks: false, xName: '', yName: '' }), mark("Σ<i>z<sub>x</sub>z<sub>y</sub></i> ÷ (<i>n</i> − 1)", () => R.P(0.5, -0.25).add(V(0, -0.9, 0))),
      mark('+', () => Z.P(1.9, 1.9), "vec red"), mark('+', () => Z.P(-1.9, -1.9), "vec red"), mark('−', () => Z.P(-1.9, 1.9), "vec blue"), mark('−', () => Z.P(1.9, -1.9), "vec blue"),
      mark(`<i>r</i> = ${L.r.toFixed(3)}`, () => R.P(1, L.r).add(V(0.75, 0, 0))),
      live(() => R.P(0.5, -0.25).add(V(0, -0.45, 0)), () => `${Math.floor(n)} of ${F.n}`));
    ups.push(s => {
      n = M.corrN(M.clk(s, 'corr'));
      const k = Math.floor(n), lit = Math.min(k, F.n - 1);
      rects.forEach((m, i) => {
        m.visible = i < k || (i === k && n < F.n);
        const g = i < k ? 1 : M.smooth((n - k) / 0.6), a = Z.P(0, 0), b = Z.P(M.ZX[i] * g, M.ZY[i] * g);
        place(m, Math.min(a.x, b.x), Math.max(a.x, b.x), Math.min(a.y, b.y), Math.max(a.y, b.y), 0.005 + i * 0.002, 0.02 + i * 0.002);
      });
      ms.forEach((m, i) => m.scale.setScalar(i === lit && n < F.n ? 1.5 : 1));
      const v = M.partSum(n) / (F.n - 1), a = R.P(0.2, 0), b = R.P(0.8, v);
      place(bar, a.x, b.x, Math.min(a.y, b.y), Math.max(a.y, b.y), 0, 0.25);
    });
  }

  // ---------- 2.6 the line, a prediction, and extrapolation; 2.8 the band of typical error ----------
  {
    const X = [28, 56], Y = [120, 196];
    const B = board(root, ST.line - 4.6, -3.2, X, Y, [0.33, 0.085], [2, 5], [4, 20]);
    balls(asm('lpoints', root, { title: "자료", sub: `성인 ${F.n}명` }), B, F.x, F.y, { name: "성인" });
    const ln = asm('lsrl', root, { title: "최소제곱직선", sub: `ŷ = ${L.a.toFixed(1)} + ${L.b.toFixed(2)}x` });
    setLineThrough(B, rod(ln, { r: 0.04, pal: 'red', name: "최소제곱직선" }), L.mx, L.my, L.b, M.XR[0], M.XR[1]);
    guide(ln, COLOR.red).set(B.P(X[0], M.yhat(X[0]), 0.05), B.P(M.XR[0], M.yhat(M.XR[0]), 0.05));
    guide(ln, COLOR.red).set(B.P(M.XR[1], M.yhat(M.XR[1]), 0.05), B.P(X[1], M.yhat(X[1]), 0.05));
    const bd = asm('band', root, { title: "ŷ ± s", sub: `대부분의 점이 직선에서 약 s = ${L.s.toFixed(1)} cm 이내에 있음` });
    region(B, bd, { pal: 'blue', opacity: 0.16, name: "전형적인 오차" }).set(x => M.yhat(x) - L.s, x => M.yhat(x) + L.s, M.XR[0], M.XR[1]);
    const pd = asm('predict', root, { title: "예측", sub: "x에서 직선까지 올라간 뒤, ŷ까지 가로질러 간다" });
    const up = guide(pd), across = guide(pd), pt = dot(pd, { r: 0.15, pal: 'red', name: "예측값" }); pt.userData.home = null;
    // the data's x range, shaded on the axis: inside it, interpolation
    const r0 = B.P(M.XR[0], Y[0], 0.01), r1 = B.P(M.XR[1], Y[0], 0.01);
    place(block(pd, 'dark', "자료의 범위", { opacity: 0.45 }), r0.x, r1.x, r0.y - 0.04, r0.y + 0.08, 0, 0.03);
    let x = M.PRED.x;
    labels.push(...B.tickLabels({ xName: "대퇴골(cm)", yName: "키 (cm)" }),
      mark(`<i>ŷ</i> = ${L.a.toFixed(1)} + ${L.b.toFixed(2)}<i>x</i>`, () => B.P(29, 188), 'board'),
      mark("자료의 범위", () => B.P((M.XR[0] + M.XR[1]) / 2, Y[0]).add(V(0, 0.4, 0))),
      live(() => B.P(x, M.yhat(x)).add(V(-0.25, 0.45, 0)), () => M.inRange(x) ? `<i>ŷ</i> = ${M.yhat(x).toFixed(1)}` : 'extrapolation', "vec red"));
    ups.push(s => {
      x = M.predX(M.clk(s, 'line'));
      const y = M.yhat(x);
      up.set(B.P(x, Y[0], 0.04), B.P(x, y, 0.04)); across.set(B.P(x, y, 0.04), B.P(X[0], y, 0.04));
      putAt(B, pt, x, y, 0.1);
      pt.material = shadeMat(M.inRange(x) ? 'red' : 'dark');
    });
  }

  // ---------- 2.7 residuals, dropped one by one onto the residual plot ----------
  {
    const X = [38, 51];
    const B = board(root, ST.resid - 4.0, 0.4, X, [148, 186], [0.62, 0.13], [1, 5], [2, 10]);
    const R = board(root, ST.resid - 4.0, -4.4, X, [-8, 8], [0.62, 0.2], [1, 2], [2, 4]);
    balls(asm('rpoints', root, { title: "자료와 회귀직선", sub: "잔차 = y − ŷ, 직선까지 위나 아래로" }), B, F.x, F.y, { name: "성인" });
    setLineThrough(B, rod(E.ASM.rpoints, { r: 0.035, pal: 'ink', name: "최소제곱직선" }), L.mx, L.my, L.b, X[0], X[1]);
    const rr = asm('rods', root, { title: "잔차", sub: "빨간 막대, 각각 ŷ에서 y까지" });
    const rods = F.x.map(() => rod(rr, { r: 0.05, pal: 'red', name: "잔차" }));
    const rp = asm('residplot', root, { title: "잔차그림", sub: "x에 대한 잔차: 패턴이 없으므로 직선이 알맞음" });
    const pts = F.x.map(() => dot(rp, { r: 0.1, pal: 'ink', name: "잔차" }));
    pts.forEach(m => { m.userData.home = null; });
    const tmpA = V(), tmpB = V();
    let k = 0;
    labels.push(...B.tickLabels({ xName: "대퇴골(cm)", yName: "키 (cm)" }), ...R.tickLabels({ xName: '', yName: "잔차 (cm)", skipY: [8] }),
      live(() => k < F.n ? B.P(F.x[k], F.y[k]).add(V(0.15, F.y[k] > M.yhat(F.x[k]) ? 0.45 : -0.45, 0)) : null, () => k < F.n ? `${f1(L.res[k])}` : '', "vec red"));
    ups.push(s => {
      const a = M.resAt(M.clk(s, 'resid')); k = a.k;
      F.x.forEach((x, i) => {
        const done = i < a.k, now = i === a.k, e = L.res[i];
        // a rod in the scatter, then the same length falling to the residual plot
        const top = [B.P(x, M.yhat(x), 0.05), B.P(x, F.y[i], 0.05)], bot = [R.P(x, 0, 0.05), R.P(x, e, 0.05)];
        const u = done ? 1 : now ? M.smooth((a.u - 0.35) / 0.55) : 0;
        tmpA.lerpVectors(top[0], bot[0], u); tmpB.copy(tmpA).add(V(0, (F.y[i] - M.yhat(x)) * (B.uy + (R.uy - B.uy) * u), 0));
        setRod(rods[i], tmpA, tmpB);
        rods[i].visible = rods[i].visible && (done || now);
        pts[i].visible = done || (now && u > 0.98);
        putAt(R, pts[i], x, e, 0.1);
      });
    });
  }

  // ---------- 2.9 one more point, moved: leverage, outliers and influence ----------
  {
    const X = [36, 70], Y = [145, 230];
    const B = board(root, ST.infl - 5.2, -3.2, X, Y, [0.28, 0.075], [2, 5], [4, 20]);
    balls(asm('base', root, { title: "성인 14명", sub: "자료는 앞과 같다" }), B, F.x, F.y, { name: "성인" });
    const old = asm('oldline', root, { title: "새 점이 없는 직선", sub: `ŷ = ${L.a.toFixed(1)} + ${L.b.toFixed(2)}x` });
    setLineThrough(B, rod(old, { r: 0.03, pal: 'dark', name: "새 점 제외 직선" }), L.mx, L.my, L.b, X[0], X[1]);
    const nl = asm('newline', root, { title: "새 점을 포함한 직선", sub: "15개 전체에 다시 적합" });
    const line = rod(nl, { r: 0.04, pal: 'red', name: "새 점 포함 직선" });
    const mv = asm('mover', root, { title: "새 점", sub: "세 위치로 옮겨 가며 표시" });
    const p = dot(mv, { r: 0.2, pal: 'red', name: "새 점" }); p.userData.home = null;
    let at = M.xpAt(0);
    labels.push(...B.tickLabels({ xName: "대퇴골(cm)", yName: "키 (cm)" }),
      live(() => B.P(37, 226), () => M.XP.keys[at.key].kind, 'board'),
      live(() => B.P(at.x, at.y).add(V(0.2, -0.55, 0)), () => `(${at.x.toFixed(0)}, ${at.y.toFixed(0)})`, "vec red"));
    ups.push(s => {
      at = M.xpAt(M.clk(s, 'infl'));
      const fit = M.withPoint(at.x, at.y);
      putAt(B, p, at.x, at.y, 0.14);
      setLineThrough(B, line, fit.mx, fit.my, fit.b, X[0], X[1], 0.07);
    });
  }

  // ---------- 2.9 a curve straightened by taking logs ----------
  {
    const T = [0, 10], H = 5, U = 0.72;
    const B = graphBoard(root, { at: [ST.logt - 3.6, 0.2, 0], x: T, y: [0, 1], unit: [U, H], grid: [1, 0.1], ticks: [2, 0] });
    const R = board(root, ST.logt - 3.6, -4.6, T, [-0.25, 0.25], [U, 6], [1, 0.05], [2, 0]);
    const bc = asm('bact', root, { title: "배양액", sub: "세균 수를 매시간 센다" });
    const ms = BACT_BALLS(bc, B);
    const bl = asm('bactline', root, { title: "최소제곱직선", sub: "현재 그려진 자료에 적합" });
    const line = rod(bl, { r: 0.035, pal: 'red', name: "최소제곱직선" });
    const br = asm('bactres', root, { title: "잔차그림", sub: "개수에는 곡선이 있고, 로그에는 패턴이 없음" });
    const rs = M.BACT.t.map(() => { const m = dot(br, { r: 0.09, pal: 'ink', name: "잔차" }); m.userData.home = null; return m; });
    let u = 0, fit = M.bFit(0);
    // the y ticks of either scale, shown with their own scale
    const S = M.BSCALE, cnt = [0, 500, 1000, 1500, 2000], lg = [1, 1.5, 2, 2.5, 3, 3.5];
    labels.push(...B.tickLabels({ xName: "<i>t</i> (시간)", yName: '' }), ...R.tickLabels({ xName: '', yName: '' }),
      ...cnt.map(c => ({ cls: 'tick', html: `${c}`, at: () => u < 0.5 ? B.P(0, c / S.ymax).add(V(-0.08, 0, 0)) : null })),
      ...lg.map(l => ({ cls: 'tick', html: `${l}`, at: () => u >= 0.5 ? B.P(0, (l - S.lmin) / (S.lmax - S.lmin)).add(V(-0.08, 0, 0)) : null })),
      live(() => B.P(0, 1).add(V(0.25, 0.5, 0)), () => u < 0.5 ? "<i>개수</i>" : "<i>log<sub>10</sub>(개수)</i>", 'axis'),
      mark('residual', () => R.P(0, 0.25).add(V(0.25, 0.3, 0)), 'axis'),
      live(() => B.P(0.3, 0.92), () => `<i>r</i> = ${fit.r.toFixed(3)}`, 'board'));
    ups.push(s => {
      u = M.logU(M.clk(s, 'logt')); fit = M.bFit(u);
      M.BACT.t.forEach((t, i) => { putAt(B, ms[i], t, M.bNorm(M.BACT.y[i], u), 0.1); putAt(R, rs[i], t, fit.res[i], 0.1); });
      setLineThrough(B, line, fit.mx, fit.my, fit.b, T[0], T[1], 0.06);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
// the culture's counts as balls, placed every frame
function BACT_BALLS(parent, B) {
  return M.BACT.t.map(() => { const m = dot(parent, { r: 0.12, pal: 'ink', name: "시간당 세균 수" }); m.userData.home = null; return m; });
}
