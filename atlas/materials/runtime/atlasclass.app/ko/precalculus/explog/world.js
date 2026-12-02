// The figure: one sheet of graph paper (or a few number lines) per page, spread along +x so the camera can fly from
// one to the next. Curves, points and lines all come from the calculus kit; every function and number from model.js.
// Colour code: red is what the page is about (the exponential or logarithm in play, a fitted model, the solution,
// the step that multiplies); blue is the thing it is compared with or mirrored from (the linear rule, the other
// half of a mirror pair, a shift's other reading). Ink is the function as given; grey, guides and ghosts.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, V } from '../kit.js';
import { lines } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

const fmt = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(2);

// where each page's sheet sits (its centre, in world metres); pages.js aims the camera from these
export const SPOT = {
  open: [0, 0], seq: [30, 0], lin: [60, 0], exp: [90, 0], shift: [120, 0], decay: [150, 0], resid: [180, 0], comp: [210, 0],
  inv: [240, 0], scale: [270, 0], swap: [300, 0], log: [330, 0], lshift: [360, 0], solve: [390, 0], lmodel: [420, 0], semi: [450, 0],
};

// a graph board centred at world c, with y drawn k times taller than x when the numbers are far apart (k = 1: true shape)
function board(root, { c, x, y, unit = 1, k = 1, grid = [1, 1], ticks = grid, names = {}, skipX = [], skipY = [] }) {
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1] - (y[0] + y[1]) / 2 * k * unit, 0];
  const S = graphBoard(root, { at, x, y, unit: [unit, unit * k], grid, ticks });
  return Object.assign(S, { k, labels: S.tickLabels({ ...names, skipX, skipY }) });
}

// a number line: a thin strip of graph paper with only its x-axis, centred at world c; numbers are labelled by the caller
function numberLine(root, { c, x, unit = 1, grid = 1 }) {
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1], 0];
  return graphBoard(root, { at, x, y: [0, 0], unit, grid: [grid, 0], ticks: [grid, 0] });
}

// a dashed line between math points (asymptotes, the mirror y = x), short solid dashes so it can be picked and lit
function dashes(S, parent, [xa, ya], [xb, yb], { pal = 'dark', r = 0.016, len = 0.16, gapLen = 0.12, name = "안내선" } = {}) {
  const A = S.P(xa, ya, 0.035), B = S.P(xb, yb, 0.035), L = A.distanceTo(B), n = Math.floor(L / (len + gapLen));
  for (let i = 0; i <= n; i++) {
    const u0 = i * (len + gapLen) / L, u1 = Math.min(u0 + len / L, 1);
    const m = rod(parent, { r, pal, tone: 'mid', name }); setRod(m, A.clone().lerp(B, u0), A.clone().lerp(B, u1));
  }
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  const ghost = { pal: 'dark', tone: 'lo', r: 0.022 };

  // ---------- opener: y = 2^x and y = log₂ x, mirrored across y = x ----------
  {
    const S = board(root, { c: SPOT.open, x: [-3, 8], y: [-3, 8], unit: 0.75, grid: [1, 1], ticks: [2, 2] });
    labels.push(...S.labels);
    const e = asm('openExp', root, { title: "y = 2ˣ", sub: "오른쪽으로 1 갈 때마다 두 배" });
    curve(S, e, M.exp2, S.x0, 3, { pal: 'blue', name: "y = 2^x" });
    const l = asm('openLog', root, { title: "y = log₂ x", sub: "2를 x로 만드는 지수" });
    curve(S, l, Math.log2, 2 ** S.y0, S.x1, { pal: 'red', name: "y = log₂ x" });
    const m = asm('openMirror', root, { title: "직선 y = x", sub: "각 곡선은 이 직선에 대한 다른 곡선의 대칭" });
    dashes(S, m, [S.x0, S.y0], [S.x1, S.y1], { name: "y = x" });
    const p = asm('openPair', root, { title: "대칭인 한 쌍", sub: "한 곡선의 (x, 2ˣ)는 다른 곡선의 (2ˣ, x)" });
    const P = dot(p, { pal: 'blue', name: "(x, 2^x)" }), Q = dot(p, { pal: 'red', name: "(2^x, x)" }), link = rod(p, { r: 0.014, pal: 'dark', tone: 'mid', name: "대칭 연결선" });
    updates.push(s => { const u = M.open(M.clk(s, 'open')); putAt(S, P, u, M.exp2(u)); putAt(S, Q, M.exp2(u), u); setRod(link, S.P(u, M.exp2(u), 0.03), S.P(M.exp2(u), u, 0.03)); });
    mark("<i>y</i> = 2<sup><i>x</i></sup>", () => S.P(2.2, 6.2), "vec blue");
    mark("<i>y</i> = log<sub>2</sub> <i>x</i>", () => S.P(6.2, 1.9), "vec red");
    mark("<i>y</i> = <i>x</i>", () => S.P(6.6, 7.4), "vec grey");
  }

  // ---------- 2.1 sequences: add 3 each step, or multiply by 1.5 ----------
  {
    const S = board(root, { c: SPOT.seq, x: [-0.5, 6.5], y: [0, 24], unit: 0.95, k: 0.28, grid: [1, 2], ticks: [1, 4], names: { xName: 'n' } });
    labels.push(...S.labels);
    const ns = [...Array(M.NSEQ + 1).keys()];
    const a = asm('seqArith', root, { title: "aₙ = 2 + 3n", sub: "등차: 매 단계 같은 차 3" });
    ns.forEach(n => putAt(S, dot(a, { pal: 'blue', r: 0.1, name: `a_${n}` }), n, M.arith(n)));
    const g = asm('seqGeom', root, { title: "gₙ = 2 · 1.5ⁿ", sub: "등비: 매 단계 같은 비 1.5" });
    ns.forEach(n => putAt(S, dot(g, { pal: 'red', r: 0.1, name: `g_${n}` }), n, M.geom(n)));
    const st = asm('seqStep', root, { title: "한 단계, n에서 n + 1로", sub: "아래는 3을 더하고, 위는 1.5를 곱함" });
    const runA = rod(st, { r: 0.014, pal: 'dark', tone: 'mid', name: "단계" }), riseA = rod(st, { r: 0.03, pal: 'blue', name: '+3' });
    const runG = rod(st, { r: 0.014, pal: 'dark', tone: 'mid', name: "단계" }), riseG = rod(st, { r: 0.03, pal: 'red', name: '×1.5' });
    let k = 0;
    updates.push(s => {
      const q = M.seqStep(M.clk(s, 'seq')); k = q.k;
      const a0 = M.arith(k), a1 = M.arith(k + 1), g0 = M.geom(k), g1 = M.geom(k + 1);
      setRod(runA, S.P(k, a0, 0.03), S.P(k + 1, a0, 0.03)); setRod(riseA, S.P(k + 1, a0, 0.04), S.P(k + 1, a0 + q.w * (a1 - a0), 0.04));
      setRod(runG, S.P(k, g0, 0.03), S.P(k + 1, g0, 0.03)); setRod(riseG, S.P(k + 1, g0, 0.04), S.P(k + 1, g0 + q.w * (g1 - g0), 0.04));
    });
    mark(`+${M.D}`, () => S.P(k + 1.35, (M.arith(k) + M.arith(k + 1)) / 2), "vec blue");
    mark(`×${M.R}`, () => S.P(k + 0.5, M.geom(k) - 1.6), "vec red");
  }

  // ---------- 2.2 linear and exponential functions over a sliding window of width 1 ----------
  {
    const S = board(root, { c: SPOT.lin, x: [-0.5, 6.5], y: [0, 24], unit: 0.95, k: 0.28, grid: [0.5, 2], ticks: [1, 4] });
    labels.push(...S.labels);
    const l = asm('linLine', root, { title: "f(x) = 2 + 3x", sub: "일차: 너비 1인 모든 구간에서 3을 더함" });
    curve(S, l, M.lin, 0, S.x1, { pal: 'blue', name: "f(x) = 2 + 3x" });
    const e = asm('linExp', root, { title: "g(x) = 2 · 1.5ˣ", sub: "지수: 너비 1인 모든 구간에서 1.5를 곱함" });
    curve(S, e, M.expo, 0, S.x1, { pal: 'red', name: "g(x) = 2 · 1.5^x" });
    const w = asm('linWin', root, { title: "구간 [x, x + 1]", sub: "같은 입력 간격끼리 비교" });
    const mk = (pal) => ({ run: rod(w, { r: 0.014, pal: 'dark', tone: 'mid', name: "Δx = 1" }), rise: rod(w, { r: 0.03, pal, name: "변화" }), d0: dot(w, { pal, r: 0.085 }), d1: dot(w, { pal, r: 0.085 }) });
    const L = mk('blue'), G = mk('red');
    let x = 0;
    updates.push(s => {
      x = M.win(M.clk(s, 'lin'));
      for (const [o, f] of [[L, M.lin], [G, M.expo]]) {
        setRod(o.run, S.P(x, f(x), 0.03), S.P(x + M.DX, f(x), 0.03)); setRod(o.rise, S.P(x + M.DX, f(x), 0.04), S.P(x + M.DX, f(x + M.DX), 0.04));
        putAt(S, o.d0, x, f(x)); putAt(S, o.d1, x + M.DX, f(x + M.DX));
      }
    });
    mark(`+${M.D}`, () => S.P(x + M.DX + 0.35, (M.lin(x) + M.lin(x + M.DX)) / 2), "vec blue");
    mark(`×${M.R}`, () => S.P(x + M.DX / 2, M.expo(x) - 1.4), "vec red");
  }

  // ---------- 2.3 f(x) = b^x with b swept from 2 through 1 to 1/2 ----------
  {
    const S = board(root, { c: SPOT.exp, x: [-3, 3], y: [-0.5, 8], unit: 1.05, k: 0.72, grid: [0.5, 1], ticks: [1, 2] });
    labels.push(...S.labels);
    const gh = asm('expGhosts', root, { title: "y = 2ˣ and y = (1/2)ˣ", sub: "증가와 감소, y축에 대한 대칭" });
    curve(S, gh, x => 2 ** x, S.x0, S.x1, ghost); curve(S, gh, x => 0.5 ** x, S.x0, S.x1, ghost);
    const lv = asm('expLive', root, { title: "y = bˣ", sub: "b > 1은 증가, 0 < b < 1은 감소, b = 1은 평평함" });
    const live = liveCurve(S, lv, { pal: 'red', r: 0.04, n: 160, name: "y = b^x" }), one = dot(lv, { pal: 'red', r: 0.09, name: "(1, b)" });
    const ic = asm('expIntercept', root, { title: "점 (0, a)", sub: "모든 bˣ는 (0, 1)을 지납니다" });
    putAt(S, dot(ic, { r: 0.1, name: '(0, 1)' }), 0, M.A3);
    let b = 2;
    updates.push(s => { b = M.b3(M.clk(s, 'exp')); live.set(x => M.A3 * b ** x, S.x0, S.x1); putAt(S, one, 1, M.A3 * b); });
    mark('', () => S.P(1.25, M.A3 * b + 0.5), "vec red", () => `<i>b</i> = ${fmt(b)}`);
    mark("<i>y</i> = 0", () => S.P(-2.4, 0.4), "vec grey");
  }

  // ---------- 2.4 2^(x + k): a shift left by k is a stretch up by 2^k ----------
  {
    const S = board(root, { c: SPOT.shift, x: [-3, 3], y: [-0.5, 9], unit: 1.05, k: 0.64, grid: [0.5, 1], ticks: [1, 2] });
    labels.push(...S.labels);
    const base = asm('shiftBase', root, { title: "y = 2ˣ", sub: "변화 전의 함수" });
    curve(S, base, x => 2 ** x, S.x0, S.x1, { name: "y = 2^x" });
    putAt(S, dot(base, { r: 0.1, name: '(1, 2)' }), M.X4, 2 ** M.X4);
    const lv = asm('shiftLive', root, { title: "y = 2ˣ⁺ᵏ", sub: "같은 곡선을 두 가지로 읽기" });
    const live = liveCurve(S, lv, { pal: 'red', r: 0.04, n: 160, name: "y = 2^(x+k)" });
    const mv = asm('shiftMoves', root, { title: "왼쪽으로 k, 또는 위로 ×2ᵏ", sub: "2ˣ⁺ᵏ = 2ᵏ · 2ˣ: 두 이동이 한 곡선에 놓임" });
    const left = rod(mv, { r: 0.03, pal: 'blue', name: "왼쪽으로 k만큼 이동" }), up = rod(mv, { r: 0.03, pal: 'red', name: "2^k배로 늘리기" });
    const B = dot(mv, { pal: 'blue', r: 0.09, name: "(1 − k, 2)" }), C = dot(mv, { pal: 'red', r: 0.09, name: "(1, 2^(1+k))" });
    let k = 0;
    updates.push(s => {
      k = M.k4(M.clk(s, 'shift'));
      live.set(x => 2 ** (x + k), S.x0, Math.log2(S.y1) - k);
      setRod(left, S.P(M.X4, 2, 0.04), S.P(M.X4 - k, 2, 0.04)); setRod(up, S.P(M.X4, 2, 0.04), S.P(M.X4, 2 ** (M.X4 + k), 0.04));
      putAt(S, B, M.X4 - k, 2); putAt(S, C, M.X4, 2 ** (M.X4 + k));
    });
    mark('', () => S.P(M.X4 + 0.75, 2 ** (M.X4 + k) - 0.2), "vec red", () => `×${fmt(2 ** k)}`);
    mark('', () => S.P(M.X4 - k / 2, 2 - 0.75), "vec blue", () => `−${fmt(k)}`);
  }

  // ---------- 2.5 carbon-14: half of what is left goes every 5730 years ----------
  {
    const S = board(root, { c: SPOT.decay, x: [0, 20], y: [0, 100], unit: 0.42, k: 0.14, grid: [1, 10], ticks: [5, 25], names: { xName: "천 년", yName: "남은 비율 (%)" } });
    labels.push(...S.labels);
    const cv = asm('decayCurve', root, { title: 'C(t) = 100 · (1/2)^(t/5730)', sub: "t년 뒤에도 남아 있는 탄소-14의 비율" });
    curve(S, cv, x => M.c14(x * 1000), S.x0, S.x1, { name: 'C(t)' });
    const hv = asm('decayHalves', root, { title: "반감기", sub: "5730년마다 남은 양이 절반으로" });
    for (let n = 1; n <= 3; n++) {
      const x = n * M.HALF / 1000, y = M.C0 / 2 ** n;
      dashes(S, hv, [x, 0], [x, y], { pal: 'blue', name: `반감기 ${n}회` }); dashes(S, hv, [0, y], [x, y], { pal: 'blue', name: `반감기 ${n}회` });
      putAt(S, dot(hv, { pal: 'blue', r: 0.1, name: `반감기 ${n}회` }), x, y);
    }
    const nw = asm('decayNow', root, { title: "나이를 먹어 가는 시료", sub: "남은 비율로 연대를 알 수 있다" });
    const P = dot(nw, { pal: 'red', r: 0.12, name: "예시" });
    updates.push(s => { const t = M.age5(M.clk(s, 'decay')); putAt(S, P, t / 1000, M.c14(t)); });
    mark('50', () => S.P(M.HALF / 1000 + 0.4, M.C0 / 2 + 7), "vec blue");
    mark('25', () => S.P(2 * M.HALF / 1000 + 0.4, M.C0 / 4 + 7), "vec blue");
    mark('12.5', () => S.P(3 * M.HALF / 1000 + 0.5, M.C0 / 8 + 7), "vec blue");
  }

  // ---------- 2.6 two models for the same counts, and their residual plots ----------
  {
    const [cx, cy] = SPOT.resid;
    const D = board(root, { c: [cx, cy + 2.3], x: [-0.5, 6.5], y: [0, 900], unit: 0.75, k: 0.0056, grid: [1, 100], ticks: [1, 200], names: { xName: 'hour', yName: 'count' } });
    const RL = board(root, { c: [cx - 2.05, cy - 2.05], x: [-0.5, 6.5], y: [-200, 200], unit: 0.42, k: 0.0125, grid: [1, 50], ticks: [2, 100], names: { xName: 'hour', yName: '' } });
    const RE = board(root, { c: [cx + 2.05, cy - 2.05], x: [-0.5, 6.5], y: [-20, 20], unit: 0.42, k: 0.125, grid: [1, 5], ticks: [2, 10], names: { xName: 'hour', yName: '' } });
    labels.push(...D.labels, ...RL.labels, ...RE.labels);
    const dd = asm('residData', root, { title: "도수", sub: "가상의 값: 매시간 센 세균 수" });
    M.HOURS.forEach((x, i) => putAt(D, dot(dd, { r: 0.09, name: `${x}시간: ${M.COUNTS[i]}` }), x, M.COUNTS[i]));
    const ml = asm('residLin', root, { title: "일차 모형", sub: "최소제곱직선" });
    curve(D, ml, M.linHat, 0.5, 6.5, { pal: 'blue', r: 0.028, name: "일차 모형" });
    const me = asm('residExp', root, { title: "지수 모형", sub: "지수 회귀" });
    curve(D, me, M.expHat, -0.5, 6.5, { pal: 'red', r: 0.03, name: "지수 모형" });
    const rl = rod(ml, { r: 0.03, pal: 'blue', name: "일차 잔차" }), re = rod(me, { r: 0.03, pal: 'red', name: "지수 잔차" });
    const pl = asm('residPlotLin', root, { title: "직선의 잔차", sub: "양, 음, 양: 놓친 곡선" });
    const pe = asm('residPlotExp', root, { title: "지수함수의 잔차", sub: "패턴 없이 흩어짐: 모형이 잘 맞음" });
    M.HOURS.forEach((x, i) => { putAt(RL, dot(pl, { pal: 'blue', r: 0.07, name: `${x}시간: ${M.RES_LIN[i].toFixed(1)}` }), x, M.RES_LIN[i]); putAt(RE, dot(pe, { pal: 'red', r: 0.07, name: `${x}시간: ${M.RES_EXP[i].toFixed(1)}` }), x, M.RES_EXP[i]); });
    // the residual of one point at a time: a rod on the data from model to count, and the same rod on each residual plot
    const sl = rod(pl, { r: 0.03, pal: 'blue', name: "일차 잔차" }), se = rod(pe, { r: 0.03, pal: 'red', name: "지수 잔차" });
    updates.push(s => {
      const j = M.pick6(M.clk(s, 'resid')), x = M.HOURS[j], y = M.COUNTS[j];
      setRod(rl, D.P(x - 0.06, Math.max(M.linHat(x), D.y0), 0.05), D.P(x - 0.06, y, 0.05)); setRod(re, D.P(x + 0.06, M.expHat(x), 0.05), D.P(x + 0.06, y, 0.05));
      setRod(sl, RL.P(x, 0, 0.04), RL.P(x, M.RES_LIN[j], 0.04)); setRod(se, RE.P(x, 0, 0.04), RE.P(x, M.RES_EXP[j], 0.04));
    });
    mark('linear', () => RL.P(3, 245), 'board'); mark('exponential', () => RE.P(3, 24.5), 'board');
  }

  // ---------- 2.7 composition: x → g(x) = x − 1 → f(g(x)) = 2^(x − 1), on three number lines ----------
  {
    const [cx, cy] = SPOT.comp, X = [-1, 8], u = 0.72, ys = [cy + 2.4, cy, cy - 2.4];
    const Ls = ys.map(y => numberLine(root, { c: [cx + 0.4, y], x: X, unit: u }));
    Ls.forEach(L => { for (let v = X[0]; v <= X[1]; v++) labels.push({ cls: 'tick', html: fmt(v), at: () => L.P(v, 0).add(V(0, -0.32, 0)) }); });
    ["<i>x</i>", "<i>g</i>(<i>x</i>)", "<i>f</i>(<i>g</i>(<i>x</i>))"].forEach((h, i) => labels.push({ cls: 'axis', html: h, at: () => Ls[i].P(X[0], 0).add(V(-1.1, 0, 0)) }));
    const ax = asm('compX', root, { title: "입력 x", sub: "0에서 4 사이 어디든" });
    const d0 = dot(ax, { r: 0.13, name: 'x' });
    const ag = asm('compG', root, { title: "g: 1을 뺀다", sub: "g(x) = x − 1, 먼저 적용" });
    const r1 = rod(ag, { r: 0.03, pal: 'blue', name: 'g' }), d1 = dot(ag, { pal: 'blue', r: 0.13, name: 'g(x)' });
    const af = asm('compF', root, { title: "f: 2의 그 거듭제곱", sub: "f(g(x)) = 2^(x − 1), 두 번째로 적용" });
    const r2 = rod(af, { r: 0.03, pal: 'red', name: 'f' }), d2 = dot(af, { pal: 'red', r: 0.13, name: 'f(g(x))' });
    let x = 0;
    updates.push(s => {
      x = M.x7(M.clk(s, 'comp')); const g = M.g7(x), f = M.f7(g);
      putAt(Ls[0], d0, x, 0); putAt(Ls[1], d1, g, 0); putAt(Ls[2], d2, f, 0);
      setRod(r1, Ls[0].P(x, 0, 0.05), Ls[1].P(g, 0, 0.05)); setRod(r2, Ls[1].P(g, 0, 0.05), Ls[2].P(f, 0, 0.05));
    });
    mark("<i>g</i>: − 1", () => Ls[0].P((x + M.g7(x)) / 2, 0).add(V(0.6, -1.2, 0)), "vec blue");
    mark("<i>f</i>: 2<sup><i>u</i></sup>", () => Ls[1].P((M.g7(x) + M.f7(M.g7(x))) / 2, 0).add(V(0.7, -1.2, 0)), "vec red");
  }

  // ---------- 2.8 inverse functions: x² is one-to-one only on x ≥ 0; there its inverse is √x ----------
  {
    const S = board(root, { c: SPOT.inv, x: [-2.5, 6], y: [-0.5, 6], unit: 0.82, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const lf = asm('invLeft', root, { title: "y = x², x < 0", sub: "뺐으므로 각 높이에 한 번만 도달" });
    curve(S, lf, x => x * x, -Math.sqrt(S.y1), 0, ghost);
    const fr = asm('invF', root, { title: "f(x) = x², x ≥ 0", sub: "이 정의역에서 일대일" });
    curve(S, fr, x => x * x, 0, Math.sqrt(S.y1), { name: "f(x) = x²" });
    const iv = asm('invInv', root, { title: "f⁻¹(x) = √x", sub: "정의역과 치역이 서로 바뀜: 둘 다 [0, ∞)" });
    curve(S, iv, Math.sqrt, 0, S.x1, { pal: 'red', name: "f⁻¹(x) = √x" });
    const hl = asm('invLine', root, { title: "수평선", sub: "포물선 전체와는 두 번, 절반과는 한 번 만난다" });
    const level = rod(hl, { r: 0.016, pal: 'blue', name: "y = c" }), pL = dot(hl, { pal: 'blue', r: 0.09, name: "(−√c, c)" }), pR = dot(hl, { pal: 'blue', r: 0.09, name: "(√c, c)" });
    const mi = asm('invMirror', root, { title: "대칭축 y = x", sub: "f 위의 (a, b)는 f⁻¹ 위의 (b, a)" });
    dashes(S, mi, [-0.5, -0.5], [6, 6], { name: "y = x" });
    const link = rod(mi, { r: 0.016, pal: 'dark', tone: 'mid', name: "대칭 연결선" }), q = dot(mi, { pal: 'red', r: 0.1, name: "(c, √c)" });
    updates.push(s => {
      const c = M.c8(M.clk(s, 'inv')), r = Math.sqrt(c);
      setRod(level, S.P(S.x0, c, 0.03), S.P(S.x1, c, 0.03)); putAt(S, pL, -r, c); putAt(S, pR, r, c); putAt(S, q, c, r);
      setRod(link, S.P(r, c, 0.03), S.P(c, r, 0.03));
    });
    mark("<i>y</i> = <i>x</i>²", () => S.P(1.45, 5.3), 'vec');
    mark("<i>y</i> = √<i>x</i>", () => S.P(5, 2.75), "vec red");
    mark("<i>y</i> = <i>x</i>", () => S.P(5.3, 5.85), "vec grey");
  }

  // ---------- 2.9 the log scale: an exponent line over the values 10^u ----------
  {
    const [cx, cy] = SPOT.scale, u = 2.4, top = numberLine(root, { c: [cx, cy + 1.4], x: [0, 3], unit: u, grid: 0.5 });
    const bot = numberLine(root, { c: [cx, cy - 1.4], x: [0, 3], unit: u, grid: 0 });
    for (let v = 0; v <= 3; v += 0.5) labels.push({ cls: 'tick', html: fmt(v), at: () => top.P(v, 0).add(V(0, 0.38, 0)) });
    const lg = asm('scaleLog', root, { title: "로그 눈금", sub: "같은 길이의 한 칸마다 10배" });
    const seg = [];
    for (let j = 0; j < 3; j++) for (let k = 1; k <= 9; k++) {
      const x = j + Math.log10(k), h = k === 1 ? 0.3 : 0.16, A = bot.P(x, 0).add(V(0, -h, 0)), B = bot.P(x, 0).add(V(0, h, 0));
      seg.push(A.x, A.y, 0.003, B.x, B.y, 0.003);
      if ([1, 2, 5].includes(k)) labels.push({ cls: 'tick', html: `${k * 10 ** j}`, at: () => bot.P(x, 0).add(V(0, -0.45, 0)) });
    }
    { const A = bot.P(3, 0).add(V(0, -0.3, 0)), B = bot.P(3, 0).add(V(0, 0.3, 0)); seg.push(A.x, A.y, 0.003, B.x, B.y, 0.003); labels.push({ cls: 'tick', html: '1000', at: () => bot.P(3, 0).add(V(0, -0.45, 0)) }); }
    lines(lg, seg, COLOR.axis);
    putAt(bot, dot(lg, { r: 0.07, pal: 'dark', tone: 'mid', name: '1' }), 0, 0, 0.02);
    const ex = asm('scaleExp', root, { title: "지수 직선", sub: "log₁₀ c: 같은 간격마다 1씩 늘어남" });
    putAt(top, dot(ex, { r: 0.07, pal: 'dark', tone: 'mid', name: '0' }), 0, 0, 0.02);
    const mk = asm('scaleMark', root, { title: "c와 log₁₀ c", sub: "위의 지수로 10을 거듭제곱하면 아래의 값" });
    const a = dot(mk, { pal: 'blue', r: 0.13, name: "log₁₀ c" }), b = dot(mk, { pal: 'red', r: 0.13, name: 'c' }), link = rod(mk, { r: 0.024, pal: 'red', name: "c = 10^u" });
    let v = 0;
    updates.push(s => { v = M.u9(M.clk(s, 'scale')); putAt(top, a, v, 0); putAt(bot, b, v, 0); setRod(link, top.P(v, 0, 0.04), bot.P(v, 0, 0.04)); });
    labels.push({ cls: 'axis', html: "log<sub>10</sub> <i>c</i>", at: () => top.P(0, 0).add(V(-1.25, 0, 0)) }, { cls: 'axis', html: "<i>c</i>", at: () => bot.P(0, 0).add(V(-0.8, 0, 0)) });
    mark('', () => bot.P(v, 0).add(V(0.55, 0.5, 0)), "vec red", () => `${fmt(10 ** v)}`);
    mark('', () => top.P(v, 0).add(V(0.55, -0.5, 0)), "vec blue", () => `${fmt(v)}`);
  }

  // ---------- 2.10 the table of 2^x, each row swapped: the points fly across y = x onto log₂ x ----------
  {
    const S = board(root, { c: SPOT.swap, x: [-3, 8.5], y: [-3, 8.5], unit: 0.64, grid: [1, 1], ticks: [2, 2] });
    labels.push(...S.labels);
    const e = asm('swapExp', root, { title: "y = 2ˣ", sub: "정의역은 모든 실수, 치역은 y > 0" });
    curve(S, e, x => 2 ** x, S.x0, 3.05, { pal: 'blue', name: "y = 2^x" });
    const l = asm('swapLog', root, { title: "y = log₂ x", sub: "정의역은 x > 0, 치역은 모든 실수" });
    curve(S, l, Math.log2, 2 ** S.y0, S.x1, { pal: 'red', name: "y = log₂ x" });
    const mi = asm('swapMirror', root, { title: "직선 y = x", sub: "x와 y를 바꾸면 이 직선에 대해 대칭" });
    dashes(S, mi, [S.x0, S.y0], [S.x1, S.y1], { name: "y = x" });
    const pt = asm('swapPts', root, { title: "표의 행", sub: "(x, 2ˣ)는 (2ˣ, x)가 된다" });
    const ds = M.XS10.map(x => { const m = dot(pt, { pal: 'red', r: 0.11, name: `(${fmt(x)}, ${fmt(2 ** x)})` }); m.userData.home = null; return m; });
    let w = 0;
    updates.push(s => { w = M.w10(M.clk(s, 'swap')); M.XS10.forEach((x, i) => { const y = 2 ** x; putAt(S, ds[i], x + w * (y - x), y + w * (x - y)); }); });
    mark('', () => S.P(3 + w * 5, 8 - w * 5).add(V(0.6, 0.25, 0)), "vec red", () => w < 0.5 ? '(3, 8)' : '(8, 3)');
    mark("<i>y</i> = 2<sup><i>x</i></sup>", () => S.P(-2.6, 1.2), "vec blue");
    mark("<i>y</i> = log<sub>2</sub> <i>x</i>", () => S.P(5.3, 1.6), "vec red");
  }

  // ---------- 2.11 y = log₂ x: double the input, add 1 to the output ----------
  {
    const S = board(root, { c: SPOT.log, x: [-1, 16.5], y: [-2, 5], unit: 0.5, k: 1.45, grid: [1, 1], ticks: [2, 1] });
    labels.push(...S.labels);
    const cv = asm('logCurve', root, { title: "y = log₂ x", sub: "증가, 위로 볼록, 점점 느려짐" });
    curve(S, cv, Math.log2, 2 ** S.y0, S.x1, { pal: 'red', name: "y = log₂ x" });
    const as = asm('logAsym', root, { title: "x = 0", sub: "수직 점근선: x → 0⁺일 때 log₂ x → −∞" });
    dashes(S, as, [0, S.y0], [0, S.y1], { name: "x = 0" });
    const stp = asm('logSteps', root, { title: "두 배씩 늘리는 단계", sub: "매번 x × 2, y + 1" });
    M.DOUBLES.forEach((x, j) => {
      putAt(S, dot(stp, { pal: 'blue', r: 0.1, name: `(${x}, ${j})` }), x, j);
      if (j < M.DOUBLES.length - 1) { setRod(rod(stp, { r: 0.022, pal: 'blue', tone: 'mid', name: '× 2' }), S.P(x, j, 0.03), S.P(2 * x, j, 0.03)); setRod(rod(stp, { r: 0.022, pal: 'blue', tone: 'mid', name: '+ 1' }), S.P(2 * x, j, 0.03), S.P(2 * x, j + 1, 0.03)); }
    });
    const dt = asm('logDot', root, { title: "곡선을 타고 가는 점", sub: "x = 2^u, y = u" });
    const P = dot(dt, { pal: 'red', r: 0.12, name: "(x, log₂ x)" });
    updates.push(s => { const v = M.u11(M.clk(s, 'log')); putAt(S, P, 2 ** v, v); });
    mark('×2', () => S.P(6, 2 - 0.4), "vec blue"); mark('+1', () => S.P(8.6, 2.5), "vec blue");
  }

  // ---------- 2.12 log₂(kx) = log₂ k + log₂ x: squeezing toward the y-axis is lifting ----------
  {
    const S = board(root, { c: SPOT.lshift, x: [0, 8.5], y: [-3, 5], unit: 0.78, k: 0.78, grid: [0.5, 1], ticks: [1, 1] });
    labels.push(...S.labels);
    const base = asm('lshiftBase', root, { title: "y = log₂ x", sub: "변화 전의 함수" });
    curve(S, base, Math.log2, 2 ** S.y0, S.x1, { name: "y = log₂ x" });
    putAt(S, dot(base, { r: 0.1, name: '(2, 1)' }), M.X12, 1);
    const lv = asm('lshiftLive', root, { title: "y = log₂(kx)", sub: "같은 곡선을 두 가지로 읽기" });
    const live = liveCurve(S, lv, { pal: 'red', r: 0.04, n: 160, name: "y = log₂(kx)" });
    const mv = asm('lshiftMoves', root, { title: "안쪽으로 ×1/k, 또는 위로 log₂ k", sub: "log₂(kx) = log₂ k + log₂ x" });
    const inw = rod(mv, { r: 0.03, pal: 'blue', name: "1/k배로 좁히기" }), up = rod(mv, { r: 0.03, pal: 'red', name: "log₂ k만큼 들어 올리기" });
    const B = dot(mv, { pal: 'blue', r: 0.09, name: "(2/k, 1)" }), C = dot(mv, { pal: 'red', r: 0.09, name: "(2, 1 + log₂ k)" });
    let k = 1;
    updates.push(s => {
      k = M.k12(M.clk(s, 'lshift'));
      live.set(x => Math.log2(k * x), 2 ** S.y0 / k, S.x1);
      setRod(inw, S.P(M.X12, 1, 0.04), S.P(M.X12 / k, 1, 0.04)); setRod(up, S.P(M.X12, 1, 0.04), S.P(M.X12, 1 + Math.log2(k), 0.04));
      putAt(S, B, M.X12 / k, 1); putAt(S, C, M.X12, 1 + Math.log2(k));
    });
    mark('', () => S.P(M.X12 + 0.85, 1 + Math.log2(k) / 2), "vec red", () => `+${fmt(Math.log2(k))}`);
    mark('', () => S.P(M.X12 + 0.3, 3.9), 'board', () => `<i>k</i> = ${fmt(k)}`);
  }

  // ---------- 2.13 3·2^x = c and 3·2^x > c, read off one graph ----------
  {
    const S = board(root, { c: SPOT.solve, x: [-1, 4.5], y: [0, 48], unit: 1.2, k: 0.1, grid: [0.5, 4], ticks: [1, 8] });
    labels.push(...S.labels);
    const cv = asm('solveCurve', root, { title: "y = 3 · 2ˣ", sub: "증가하므로 각 수준을 한 번씩 지난다" });
    curve(S, cv, M.f13, S.x0, S.x1, { name: "y = 3 · 2^x" });
    const lv = asm('solveLevel', root, { title: "수준 y = c", sub: "방정식의 우변" });
    const level = rod(lv, { r: 0.02, pal: 'blue', name: "y = c" });
    const rt = asm('solveRoot', root, { title: "해 x = log₂(c/3)", sub: "곡선이 수준과 만나는 곳" });
    const P = dot(rt, { pal: 'red', r: 0.11, name: "해" }), drop = rod(rt, { r: 0.014, pal: 'dark', tone: 'mid', name: "x = log₂(c/3)" });
    const st = asm('solveSet', root, { title: "3 · 2ˣ > c의 해집합", sub: "교점 오른쪽의 모든 x" });
    const set = rod(st, { r: 0.05, pal: 'red', name: "x > log₂(c/3)" });
    let c = 24;
    updates.push(s => {
      c = M.c13(M.clk(s, 'solve')); const x = M.solve13(c);
      setRod(level, S.P(S.x0, c, 0.03), S.P(S.x1, c, 0.03)); putAt(S, P, x, c); setRod(drop, S.P(x, 0, 0.03), S.P(x, c, 0.03));
      setRod(set, S.P(x, 0, 0.06), S.P(S.x1, 0, 0.06));
    });
    mark('', () => S.P(-0.55, c + 3), "vec blue", () => `<i>c</i> = ${fmt(c)}`);
  }

  // ---------- 2.14 a logarithmic model fitted to typing speeds ----------
  {
    const S = board(root, { c: SPOT.lmodel, x: [0, 9], y: [0, 60], unit: 0.82, k: 0.11, grid: [1, 5], ticks: [1, 10], names: { xName: 'week', yName: 'wpm' } });
    labels.push(...S.labels);
    const dd = asm('lmData', root, { title: "자료", sub: "가상의 값: 한 타자수의 매주 속도" });
    M.WEEKS.forEach((x, i) => putAt(S, dot(dd, { r: 0.1, name: `${x}주째: ${M.WPM[i]}` }), x, M.WPM[i]));
    const ft = asm('lmFit', root, { title: "y = a + b ln x", sub: "로그 회귀: 처음엔 빠르게 늘다가 느려짐" });
    curve(S, ft, M.logHat, 0.25, S.x1, { pal: 'red', name: "y = a + b ln x" });
    const pr = asm('lmPredict', root, { title: "예측", sub: "x주째의 모형값 읽기" });
    const P = dot(pr, { pal: 'blue', r: 0.11, name: "예측값" }), dx = rod(pr, { r: 0.014, pal: 'blue', tone: 'mid', name: 'x' }), dy = rod(pr, { r: 0.014, pal: 'blue', tone: 'mid', name: 'y' });
    updates.push(s => { const x = M.x14(M.clk(s, 'lmodel')), y = M.logHat(x); putAt(S, P, x, y); setRod(dx, S.P(x, 0, 0.03), S.P(x, y, 0.03)); setRod(dy, S.P(0, y, 0.03), S.P(x, y, 0.03)); });
    mark("<i>y</i> = <i>a</i> + <i>b</i> ln <i>x</i>", () => S.P(7.2, 31), "vec red");
  }

  // ---------- 2.15 the same counts on linear and semi-log paper ----------
  {
    const [cx, cy] = SPOT.semi;
    const A = board(root, { c: [cx - 2.6, cy], x: [-0.5, 6.5], y: [0, 900], unit: 0.55, k: 0.0085, grid: [1, 100], ticks: [1, 200], names: { xName: 'hour', yName: 'count' } });
    const B = board(root, { c: [cx + 2.6, cy], x: [-0.5, 6.5], y: [1, 3], unit: 0.55, k: 3.8, grid: [1, 0], ticks: [1, 0], names: { xName: 'hour', yName: 'count' } });
    labels.push(...A.labels, ...B.labels);
    // the log paper: a faint line at each 10, 20, …, 1000, a darker one at each power of 10, and the bottom edge as the axis
    const g = [], ax = [], z = 0.002;
    for (let j = 1; j < 3; j++) for (let k = 1; k <= 9; k++) { const y = j + Math.log10(k), P0 = B.P(B.x0, y), P1 = B.P(B.x1, y); g.push(P0.x, P0.y, z, P1.x, P1.y, z); }
    { const P0 = B.P(B.x0, 1), P1 = B.P(B.x1, 1); ax.push(P0.x, P0.y, z + 0.001, P1.x, P1.y, z + 0.001); }
    lines(B.group, g, COLOR.grid); lines(B.group, ax, COLOR.axis);
    for (const [v, y] of [[10, 1], [20, 1 + Math.log10(2)], [50, 1 + Math.log10(5)], [100, 2], [200, 2 + Math.log10(2)], [500, 2 + Math.log10(5)], [1000, 3]])
      labels.push({ cls: 'tick', html: `${v}`, at: () => B.P(0, y).add(V(-0.08, 0, 0)) });
    const la = asm('semiLinear', root, { title: "보통 방안지에서", sub: "개수가 위로 휜다" });
    M.HOURS.forEach((x, i) => putAt(A, dot(la, { r: 0.085, name: `${x}시간: ${M.COUNTS[i]}` }), x, M.COUNTS[i]));
    curve(A, la, M.expHat, -0.5, 6.5, { pal: 'red', r: 0.028, name: "y = a · bˣ" });
    const lb = asm('semiLog', root, { title: "반로그 방안지에서", sub: "같은 개수를 세로축은 10의 거듭제곱으로 나타냄" });
    M.HOURS.forEach((x, i) => putAt(B, dot(lb, { r: 0.085, name: `${x}시간: ${M.COUNTS[i]}` }), x, Math.log10(M.COUNTS[i])));
    const ln = asm('semiLine', root, { title: "직선", sub: "log₁₀ y = log₁₀ a + x log₁₀ b" });
    curve(B, ln, x => M.EXP6.la + M.EXP6.lb * x, -0.5, 6.5, { pal: 'red', r: 0.035, name: "log₁₀ y = log₁₀ a + x log₁₀ b" });
    const dt = asm('semiDot', root, { title: "한 순간, 두 그래프", sub: "같은 (x, y)를 두 번 그린 것" });
    const pa = dot(dt, { pal: 'blue', r: 0.11, name: "(x, y)" }), pb = dot(dt, { pal: 'blue', r: 0.11, name: "(x, log₁₀ y)" });
    updates.push(s => { const x = M.x15(M.clk(s, 'semi')); putAt(A, pa, x, M.expHat(x)); putAt(B, pb, x, Math.log10(M.expHat(x))); });
    mark('ordinary', () => A.P(3, 990), 'board'); mark('semi-log', () => B.P(3, 3.2), 'board');
  }

  return {
    labels,
    update(s) { for (const u of updates) u(s); },
  };
}
