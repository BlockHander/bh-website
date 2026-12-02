// Machine learning basics (IB Computer Science A4.1 and A4.4): every number the pages quote and the figure draws. Every
// data set is hypothetical and small enough to compute by hand: fruit measured in centimeters (apples and pears),
// hours studied against a test score, a noisy curve for over- and underfitting, a corridor an agent learns to walk.
// Each scene reads one clock (seconds) through U(s, key), its place in its own loop; reduced motion holds STILL.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const RUN = { title: 14, rules: 12, features: 14, split: 12, knn: 16, regress: 14, fit: 18, cluster: 14, rl: 20, hw: 12, bias: 16, cost: 14 };
export const STILL = { title: 9, rules: 4.5, features: 10, split: 8, knn: 10, regress: 10, fit: 9, cluster: 10, rl: 17, hw: 9.5, bias: 11, cost: 10 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);
export const stage = (u, n) => { const k = Math.min(n - 1, Math.floor(u * n)); return { k, w: u * n - k }; };
const sum = a => a.reduce((x, y) => x + y, 0), mean = a => sum(a) / a.length;
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// ---------- the fruit (hypothetical): [width cm, height cm, label] ----------
export const LABEL = ['apple', 'pear'];
export const TRAIN = [[7.2, 6.8, 0], [7.8, 7.1, 0], [8.1, 7.6, 0], [7.5, 7.4, 0], [6.9, 6.6, 0], [8.4, 7.9, 0], [7.0, 7.2, 0], [7.7, 6.9, 0], [8.0, 7.3, 0], [7.4, 7.8, 0],
  [6.0, 9.2, 1], [6.4, 9.8, 1], [5.8, 8.8, 1], [6.8, 10.1, 1], [6.2, 9.5, 1], [5.6, 9.0, 1], [6.6, 9.1, 1], [7.0, 9.9, 1], [6.1, 8.6, 1], [6.5, 10.4, 1]];
export const TEST = [[7.6, 7.5, 0], [6.3, 9.4, 1], [7.3, 8.3, 1], [6.7, 8.0, 0], [8.2, 7.0, 0]];
export const ALL = [...TRAIN, ...TEST];
export const FEAT = ["chiều rộng (cm)", "chiều cao (cm)"];

// a nearest-centroid model: the mean of each class; a fruit is whichever mean it is nearer. Its boundary is the line
// halfway between the means, at right angles to the segment joining them.
export const CENT = [0, 1].map(c => { const p = TRAIN.filter(r => r[2] === c); return [mean(p.map(r => r[0])), mean(p.map(r => r[1]))]; });
export const nearest = p => dist(p, CENT[0]) <= dist(p, CENT[1]) ? 0 : 1;
export const BOUND = (() => { const [a, b] = CENT, mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = [b[0] - a[0], b[1] - a[1]]; return { mid, slope: -d[0] / d[1], ang: Math.atan2(d[0], -d[1]) }; })();
BOUND.y = x => BOUND.mid[1] + BOUND.slope * (x - BOUND.mid[0]);
export const acc = (pts, f) => pts.filter(p => f(p) === p[2]).length;
export const TRAIN_OK = acc(TRAIN, nearest), TEST_OK = acc(TEST, nearest);
// opener: the boundary swings from a first guess (flat) to the learned line
// (learned at the loop's start, so a still or a cover shows the model; it swings back to the guess and is learned again)
export const titleAt = u => ({ k: ALL.length, turn: 1 - gb(u, 0.5, 0.62, 0.72, 0.97) });

// ---------- rules vs learning: two pipelines (tokens flow along both) ----------
export const RULE = { h: 8.5 };   // a hand-written rule: taller than 8.5 cm is a pear
RULE.ok = acc(TRAIN, p => (p[1] > RULE.h ? 1 : 0));
export const rulesAt = u => ({ t: frac(u * 2) });

// ---------- features and labels: six rows of a table fly to their points ----------
export const SHOW = [0, 3, 5, 10, 13, 15];
export const featAt = u => ({ k: ss(0.06, 0.66, u) * SHOW.length, show: gb(u, 0, 0.03, 0.94, 0.99) });

// ---------- training and test data ----------
export const SPLIT = { train: TRAIN.length, test: TEST.length };
SPLIT.share = SPLIT.test / (SPLIT.train + SPLIT.test);
export const splitAt = u => ({ apart: gb(u, 0.08, 0.3, 0.88, 0.97), judge: gb(u, 0.4, 0.5, 0.88, 0.97) });
export const TEST_WRONG = TEST.map((p, i) => nearest(p) !== p[2] ? i : -1).filter(i => i >= 0);

// ---------- k-nearest neighbors: the vote for one new fruit ----------
export const KNN = { q: [6.9, 8.3], k: 3 };
KNN.d = TRAIN.map((p, i) => ({ i, d: dist(KNN.q, p), c: p[2] })).sort((a, b) => a.d - b.d);
export const knnVote = k => { const n = KNN.d.slice(0, k), v = [0, 1].map(c => n.filter(x => x.c === c).length); return { n, v, win: v[1] > v[0] ? 1 : 0 }; };
KNN.vote = knnVote(KNN.k); KNN.v1 = knnVote(1); KNN.v5 = knnVote(5); KNN.v7 = knnVote(7);
// the circle of the k nearest grows; the neighbors light one by one; the vote is cast
export const knnAt = u => ({ grow: ss(0.05, 0.55, u), vote: gb(u, 0.6, 0.68, 0.92, 0.98) });

// ---------- linear regression (hypothetical): hours studied → test score ----------
export const REG = { x: [0.5, 1, 1.5, 2, 3, 3.5, 4, 5], y: [52, 55, 61, 60, 70, 72, 78, 84] };
{ const mx = mean(REG.x), my = mean(REG.y), sxy = sum(REG.x.map((x, i) => (x - mx) * (REG.y[i] - my))), sxx = sum(REG.x.map(x => (x - mx) ** 2)), syy = sum(REG.y.map(y => (y - my) ** 2));
  Object.assign(REG, { mx, my, b: sxy / sxx, r: sxy / Math.sqrt(sxx * syy) }); REG.a = my - REG.b * mx; }
REG.f = x => REG.a + REG.b * x;
REG.at = 4.5; REG.pred = REG.f(REG.at);
REG.res = REG.x.map((x, i) => REG.y[i] - REG.f(x));
REG.sse = sum(REG.res.map(e => e * e)); REG.r2 = REG.r * REG.r;
// the line starts at a guess (flat, through the mean) and turns to the least-squares slope; residuals shown at rest
export const regAt = u => ({ b: REG.b * ss(0.1, 0.45, u) * (1 - ss(0.9, 0.98, u)), res: gb(u, 0.5, 0.58, 0.86, 0.92), pred: gb(u, 0.6, 0.7, 0.86, 0.92) });
export const sseOf = b => sum(REG.x.map((x, i) => (REG.y[i] - (REG.my + b * (x - REG.mx))) ** 2));

// ---------- under- and overfitting: polynomials of degree 1, 3 and 9 through 10 noisy points ----------
let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const truth = x => Math.sin(2 * Math.PI * x);
export const FIT = { n: 10, degs: [1, 3, 9] };
FIT.noise = 0.8;   // each point off the true curve by up to ±0.4
FIT.train = Array.from({ length: FIT.n }, (_, i) => { const x = (i + 0.5) / FIT.n; return [x, truth(x) + (rand() - 0.5) * FIT.noise]; });
// test points fall between the training points, where an overfit curve swings most
FIT.test = Array.from({ length: FIT.n - 1 }, (_, i) => { const x = (i + 1) / FIT.n; return [x, truth(x) + (rand() - 0.5) * FIT.noise]; });
// least squares by the normal equations, on t = 2x − 1 so the powers stay well scaled; Gaussian elimination with pivoting
export function polyfit(pts, d) {
  const n = d + 1, A = Array.from({ length: n }, () => Array(n + 1).fill(0));
  for (const [x, y] of pts) { const t = 2 * x - 1, p = Array.from({ length: n }, (_, j) => t ** j); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] += p[i] * p[j]; A[i][n] += p[i] * y; } }
  for (let c = 0; c < n; c++) { let m = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[m][c])) m = r; [A[c], A[m]] = [A[m], A[c]];
    for (let r = 0; r < n; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let j = c; j <= n; j++) A[r][j] -= f * A[c][j]; } }
  const w = A.map((row, i) => row[n] / row[i]);
  return x => { const t = 2 * x - 1; return w.reduce((s, wi, j) => s + wi * t ** j, 0); };
}
export const mse = (f, pts) => mean(pts.map(([x, y]) => (y - f(x)) ** 2));
FIT.models = FIT.degs.map(d => { const f = polyfit(FIT.train, d); return { d, f, train: mse(f, FIT.train), test: mse(f, FIT.test) }; });
FIT.names = ['underfit', 'a good fit', 'overfit'];
export const fitAt = u => { const { k, w } = stage(u, 3); return { k, w, on: gb(w, 0.04, 0.2, 0.85, 0.98) }; };

// ---------- unsupervised: k-means (k = 2) on the fruit, labels hidden ----------
export function kmeans(pts, init, steps = 10) {
  let c = init.map(p => [...p]), asg = [];
  for (let s = 0; s < steps; s++) {
    asg = pts.map(p => dist(p, c[0]) <= dist(p, c[1]) ? 0 : 1);
    c = c.map((_, k) => { const m = pts.filter((_, i) => asg[i] === k); return m.length ? [mean(m.map(p => p[0])), mean(m.map(p => p[1]))] : c[k]; });
  }
  return { c, asg };
}
export const CLU = kmeans(TRAIN, [TRAIN[2], TRAIN[12]]);
CLU.size = [0, 1].map(k => CLU.asg.filter(a => a === k).length);
CLU.agree = TRAIN.filter((p, i) => CLU.asg[i] === p[2]).length;
export const cluAt = u => ({ col: ss(0.2, 0.55, u) * (1 - ss(0.9, 0.98, u)), cent: gb(u, 0.55, 0.65, 0.9, 0.98) });

// ---------- reinforcement learning: a corridor of cells, the goal at the right end ----------
// each episode the agent walks right from the start; each step updates the value of the cell it left:
// V(s) ← V(s) + α (r + γ V(s′) − V(s)). Rewards arrive only at the goal, so value spreads back one cell per episode.
export const RL = { cells: 6, reward: 10, gamma: 0.9, alpha: 1, episodes: 5 };
{ const V = Array(RL.cells).fill(0), hist = [V.slice()];
  for (let e = 0; e < RL.episodes; e++) { for (let s = 0; s < RL.cells - 1; s++) { const s2 = s + 1, r = s2 === RL.cells - 1 ? RL.reward : 0, v2 = s2 === RL.cells - 1 ? 0 : V[s2]; V[s] += RL.alpha * (r + RL.gamma * v2 - V[s]); } hist.push(V.slice()); }
  RL.hist = hist; RL.final = V.slice(); }
RL.best = Array.from({ length: RL.cells - 1 }, (_, s) => +(RL.reward * RL.gamma ** (RL.cells - 2 - s)).toFixed(3));
// episode e (0..episodes−1): the agent's place (0..cells−1, fractional) and the values seen so far
export function rlAt(u) {
  const t = ss(0.02, 0.96, u) * RL.episodes, e = Math.min(RL.episodes - 1, Math.floor(t)), w = t - e, pos = ss(0.05, 0.85, w) * (RL.cells - 1);
  const s = Math.floor(pos), V = RL.hist[e].map((v, i) => i < s ? RL.hist[e + 1][i] : v);
  return { e, pos, V, fade: ss(0.97, 1, u) };
}

// ---------- hardware: one 8 × 8 output computed by 4 CPU cores, or by 64 GPU cores at once ----------
export const HW = { n: 8, cpu: 4, gpu: 64 };
HW.cells = HW.n * HW.n; HW.ops = HW.cells * HW.n;                 // each output cell: n multiply-adds
HW.cpuSteps = Math.ceil(HW.cells / HW.cpu); HW.gpuSteps = Math.ceil(HW.cells / HW.gpu);
// both start together; time runs in steps; a core finishes one output cell per step
export const hwAt = u => { const t = ss(0.04, 0.84, u) * HW.cpuSteps; return { t, cpu: Math.min(HW.cells, Math.floor(t) * HW.cpu), gpu: Math.min(HW.cells, Math.floor(t + 1e-9 >= 1 ? 1 : 0) * HW.gpu), fade: ss(0.94, 0.99, u) }; };

// ---------- bias: a threshold learned on data that is mostly group A (hypothetical) ----------
// one feature (a score); positives sit higher than negatives in both groups, but group B's scores run 1.5 lower
const spread = (n, lo, hi) => Array.from({ length: n }, (_, i) => +(lo + (hi - lo) * (i + 0.5) / n).toFixed(2));
export const BIAS = { shift: 1.5 };
BIAS.A = [...spread(18, 4.6, 7.6).map(x => [x, 1]), ...spread(18, 1.6, 4.8).map(x => [x, 0])];
BIAS.B = [...spread(4, 3.1, 6.1).map(x => [x, 1]), ...spread(4, 0.1, 3.3).map(x => [x, 0])];
BIAS.train = [...BIAS.A, ...BIAS.B];
BIAS.share = BIAS.B.length / BIAS.train.length;
// the threshold with the best training accuracy, searched in steps of 0.05
{ let best = { t: 0, ok: -1 }; for (let t = 0; t <= 8; t = +(t + 0.05).toFixed(2)) { const ok = BIAS.train.filter(([x, y]) => (x >= t ? 1 : 0) === y).length; if (ok > best.ok) best = { t, ok }; } BIAS.t = best.t; }
BIAS.accOf = g => g.filter(([x, y]) => (x >= BIAS.t ? 1 : 0) === y).length / g.length;
BIAS.accA = BIAS.accOf(BIAS.A); BIAS.accB = BIAS.accOf(BIAS.B); BIAS.accAll = BIAS.accOf(BIAS.train);
BIAS.missB = BIAS.B.filter(([x, y]) => y === 1 && x < BIAS.t).length; BIAS.posB = BIAS.B.filter(([, y]) => y === 1).length;
export const biasAt = u => ({ t: ss(0.05, 0.4, u), b: gb(u, 0.48, 0.58, 0.9, 0.98), judge: gb(u, 0.62, 0.7, 0.9, 0.98) });

// ---------- cost: training once, then answering every day (hypothetical figures) ----------
export const COST = { gpus: 64, kw: 0.4, hours: 240, perQuery: 0.003, perDay: 1e6, co2: 0.4, days: 10 };
COST.train = COST.gpus * COST.kw * COST.hours;                     // kWh
COST.day = COST.perQuery * COST.perDay;                             // kWh per day of inference
COST.cross = COST.train / COST.day;                                 // days until inference has used as much
COST.trainCO2 = COST.train * COST.co2;
export const costAt = u => ({ d: ss(0.25, 0.85, u) * COST.days, train: ss(0.04, 0.18, u), fade: ss(0.93, 0.99, u) });
