// Machine learning models (IB Computer Science A4.2–A4.3, HL): every number the pages quote and the figure draws.
// Every data set is hypothetical and small enough to check by hand: six messy student records, four heights scaled two
// ways, eight correlated points reduced to one axis, a loan table where unscaled features mislead k-NN, ten students
// split by Gini, eight points clustered, a screening test's confusion matrix, a perceptron learning AND, a 2–2–1
// network, a loss curve descended, an edge found by convolution, a corridor learned by Q-learning, bit strings evolved.
// Each scene reads one clock (seconds) through U(s, key), its place in its own loop; reduced motion holds STILL.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const RUN = { title: 12, clean: 16, scale: 15, pca: 14, reg: 14, knn: 14, tree: 16, kmeans: 16, conf: 14, perc: 18, net: 12, gd: 14, cnn: 18, rl: 16, ga: 16 };
export const STILL = { title: 7, clean: 13, scale: 9, pca: 9, reg: 10, knn: 11, tree: 12, kmeans: 13.5, conf: 11, perc: 16.5, net: 10, gd: 11, cnn: 13, rl: 13.5, ga: 13 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);
export const stage = (u, n) => { const k = Math.min(n - 1, Math.floor(u * n)); return { k, w: u * n - k }; };
const sum = a => a.reduce((x, y) => x + y, 0);
const mean = a => sum(a) / a.length;
export const r3 = v => Math.round(v * 1000) / 1000;

// ---------- opener: a 2–2–1 network passing a signal forward (the same network as the "net" page) ----------
// the loop starts mid-pass (u + 0.55), so the first frame (and the cover) shows the hidden neuron firing
export const titleAt = u => { const v = frac(u + 0.55); return { t: ss(0.05, 0.85, v) * 3, fade: ss(0.9, 0.99, v) }; };

// ---------- data cleaning: six raw records, four rules ----------
export const RAW = [
  { name: "Ana", age: 16, h: 165 }, { name: "Ben", age: 17, h: 1.72 }, { name: 'Cai', age: null, h: 158 },
  { name: "Ana", age: 16, h: 165 }, { name: "Dee", age: 160, h: 170 }, { name: "Eli", age: 15, h: 180 }];
// rules in order: drop exact duplicates; heights under 3 were typed in meters, so × 100; an age over 25 is impossible
// for a high-school student, so the row is dropped for checking; a missing age is filled with the mean of the valid ages
export const CLEAN = (() => {
  const key = r => JSON.stringify(r), seen = new Set(), fate = [];
  const rows = RAW.map(r => ({ ...r }));
  rows.forEach((r, i) => { if (seen.has(key(r))) fate[i] = 'duplicate'; seen.add(key(r)); });
  rows.forEach((r, i) => { if (!fate[i] && r.h < 3) { r.h = Math.round(r.h * 100); fate[i] = 'unit'; } });
  rows.forEach((r, i) => { if (!fate[i] && r.age > 25) fate[i] = 'outlier'; });
  const ok = rows.filter((r, i) => fate[i] !== 'duplicate' && fate[i] !== 'outlier');
  const fill = mean(ok.filter(r => r.age != null).map(r => r.age));
  rows.forEach((r, i) => { if (!fate[i] && r.age == null) { r.age = fill; fate[i] = 'missing'; } });
  return { rows, fate: rows.map((_, i) => fate[i] || 'ok'), fill, out: rows.filter((_, i) => fate[i] !== 'duplicate' && fate[i] !== 'outlier') };
})();
CLEAN.dropped = CLEAN.fate.filter(f => f === 'duplicate' || f === 'outlier').length;
CLEAN.fixed = CLEAN.fate.filter(f => f === 'unit' || f === 'missing').length;
export const cleanAt = u => ({ k: ss(0.04, 0.8, u) * 4, fade: ss(0.9, 0.98, u) });   // k: rules applied so far

// ---------- normalization and standardization of the cleaned heights ----------
export const SCL = { h: CLEAN.out.map(r => r.h) };
SCL.min = Math.min(...SCL.h); SCL.max = Math.max(...SCL.h); SCL.mean = mean(SCL.h);
SCL.sd = Math.sqrt(mean(SCL.h.map(v => (v - SCL.mean) ** 2)));           // population standard deviation
SCL.mm = SCL.h.map(v => (v - SCL.min) / (SCL.max - SCL.min));
SCL.z = SCL.h.map(v => (v - SCL.mean) / SCL.sd);
// the dots move raw → min–max → z on one line; t is 0, 1 or 2 (and in between)
export const sclAt = u => ({ t: ss(0.12, 0.3, u) + ss(0.5, 0.68, u), back: ss(0.88, 0.98, u) });

// ---------- dimensionality reduction: PCA on eight correlated points ----------
export const PCA = { pts: [[1, 1.5], [2, 1.8], [3, 3.4], [4, 3.6], [5, 5.3], [6, 5.6], [7, 7.4], [8, 7.2]] };
{ const xs = PCA.pts.map(p => p[0]), ys = PCA.pts.map(p => p[1]), mx = mean(xs), my = mean(ys);
  const sxx = mean(xs.map(x => (x - mx) ** 2)), syy = mean(ys.map(y => (y - my) ** 2)), sxy = mean(xs.map((x, i) => (x - mx) * (ys[i] - my)));
  const tr = sxx + syy, det = sxx * syy - sxy * sxy, l1 = tr / 2 + Math.sqrt(tr * tr / 4 - det), l2 = tr - l1;
  const ang = Math.atan2(l1 - sxx, sxy);                                  // eigenvector (sxy, l1 − sxx)
  Object.assign(PCA, { mx, my, sxx, syy, sxy, l1, l2, ang, deg: ang * 180 / Math.PI, kept: l1 / tr, d: [Math.cos(ang), Math.sin(ang)] });
  PCA.score = PCA.pts.map(([x, y]) => (x - mx) * PCA.d[0] + (y - my) * PCA.d[1]);
  PCA.proj = PCA.score.map(t => [mx + t * PCA.d[0], my + t * PCA.d[1]]); }
export const pcaAt = u => ({ line: ss(0.1, 0.3, u), drop: gb(u, 0.4, 0.6, 0.88, 0.97) });

// ---------- linear regression with r² ----------
export const REG = { x: [1, 2, 3, 4, 5, 6], y: [52, 55, 61, 64, 70, 72] };
{ const mx = mean(REG.x), my = mean(REG.y); let sxy = 0, sxx = 0; REG.x.forEach((x, i) => { sxy += (x - mx) * (REG.y[i] - my); sxx += (x - mx) ** 2; });
  const b = sxy / sxx, a = my - b * mx, fit = REG.x.map(x => a + b * x), res = REG.y.map((y, i) => y - fit[i]);
  const ssr = sum(res.map(r => r * r)), sst = sum(REG.y.map(y => (y - my) ** 2));
  Object.assign(REG, { mx, my, b, a, fit, res, ssr, sst, r2: 1 - ssr / sst, mse: ssr / REG.x.length }); }
export const regAt = u => ({ res: gb(u, 0.15, 0.3, 0.88, 0.96), mean: gb(u, 0.45, 0.6, 0.88, 0.96) });

// ---------- k-NN, and why features must be scaled ----------
export const KN = { train: [[24, 52000, 0], [59, 60000, 1], [55, 66000, 1], [30, 61000, 0]], q: [56, 53000], names: ['A', 'B', 'C', 'D'], lab: ['no', 'yes'] };
{ const ages = KN.train.map(t => t[0]), inc = KN.train.map(t => t[1]);
  KN.a0 = Math.min(...ages); KN.a1 = Math.max(...ages); KN.i0 = Math.min(...inc); KN.i1 = Math.max(...inc);
  const sa = a => (a - KN.a0) / (KN.a1 - KN.a0), si = i => (i - KN.i0) / (KN.i1 - KN.i0);
  KN.sc = KN.train.map(t => [sa(t[0]), si(t[1])]); KN.qs = [sa(KN.q[0]), si(KN.q[1])];
  KN.raw = KN.train.map(t => Math.hypot(t[0] - KN.q[0], t[1] - KN.q[1]));
  KN.scd = KN.sc.map(p => Math.hypot(p[0] - KN.qs[0], p[1] - KN.qs[1]));
  const arg = d => d.indexOf(Math.min(...d)); KN.nRaw = arg(KN.raw); KN.nSc = arg(KN.scd); }
// sx: how much the age axis counts. Unscaled, a year counts as much as a dollar, so on income's scale ages barely spread.
KN.squash = (KN.a1 - KN.a0) / (KN.i1 - KN.i0);
export const knnAt = u => { const s = gb(u, 0.42, 0.62, 0.9, 0.98); return { s, sx: KN.squash + (1 - KN.squash) * s, near: s > 0.5 ? KN.nSc : KN.nRaw, ring: gb(u, 0.12, 0.25, 0.36, 0.42) + gb(u, 0.66, 0.74, 0.86, 0.9) }; };

// ---------- decision tree: choosing the first split by Gini impurity ----------
export const TREE = { rows: [[1, 1, 1], [1, 1, 1], [1, 0, 1], [1, 0, 0], [1, 1, 1], [0, 1, 1], [0, 0, 0], [0, 0, 0], [0, 1, 0], [1, 0, 1]], feats: ["belajar ≥ 3 jam", "tidur ≥ 7 jam"] };
export const gini = rs => { if (!rs.length) return 0; const p = rs.filter(r => r[2]).length / rs.length; return 1 - p * p - (1 - p) ** 2; };
TREE.root = gini(TREE.rows); TREE.pass = TREE.rows.filter(r => r[2]).length;
TREE.splits = TREE.feats.map((_, f) => { const y = TREE.rows.filter(r => r[f]), n = TREE.rows.filter(r => !r[f]);
  return { y, n, gy: gini(y), gn: gini(n), w: (y.length * gini(y) + n.length * gini(n)) / TREE.rows.length }; });
TREE.best = TREE.splits[0].w <= TREE.splits[1].w ? 0 : 1;
{ const sp = TREE.splits[TREE.best], maj = rs => rs.filter(r => r[2]).length * 2 >= rs.length ? 1 : 0;
  TREE.leafY = maj(sp.y); TREE.leafN = maj(sp.n); TREE.right = sp.y.filter(r => r[2] === TREE.leafY).length + sp.n.filter(r => r[2] === TREE.leafN).length; }
export const treeAt = u => ({ k: ss(0.1, 0.75, u) * TREE.rows.length, fade: ss(0.9, 0.98, u) });

// ---------- k-means: eight points, k = 2, a poor start ----------
export const KM = { pts: [[1, 1], [1.5, 2], [2, 1.2], [2.5, 2.5], [6, 5], [6.5, 6], [7, 5.5], [5.5, 6.5]], c0: [[1, 1], [2, 1.2]] };
{ const it = []; let c = KM.c0.map(p => [...p]);
  for (let n = 0; n < 10; n++) {
    const asg = KM.pts.map(p => { const d = c.map(q => Math.hypot(p[0] - q[0], p[1] - q[1])); return d[0] <= d[1] ? 0 : 1; });
    const sse = sum(KM.pts.map((p, i) => (p[0] - c[asg[i]][0]) ** 2 + (p[1] - c[asg[i]][1]) ** 2));
    it.push({ c: c.map(q => [...q]), asg, sse });
    const nc = c.map((q, k) => { const m = KM.pts.filter((_, i) => asg[i] === k); return m.length ? [mean(m.map(p => p[0])), mean(m.map(p => p[1]))] : q; });
    if (nc.every((q, k) => q[0] === c[k][0] && q[1] === c[k][1])) break;
    c = nc;
  }
  KM.it = it; KM.n = it.length; }
// each iteration: assign (colors change), then move (centroids slide to the means)
export const kmAt = u => { const t = ss(0.05, 0.85, u) * (KM.n - 1), k = Math.min(KM.n - 2, Math.floor(t)); return { t, k: Math.max(0, k), w: Math.min(1, t - Math.max(0, k)), fade: ss(0.93, 0.99, u) }; };

// ---------- evaluation: a screening test on 100 people, 10 of whom have the condition ----------
export const CM = { tp: 8, fn: 2, fp: 12, tn: 78 };
CM.n = CM.tp + CM.fn + CM.fp + CM.tn; CM.pos = CM.tp + CM.fn;
CM.acc = (CM.tp + CM.tn) / CM.n; CM.prec = CM.tp / (CM.tp + CM.fp); CM.rec = CM.tp / (CM.tp + CM.fn);
CM.f1 = 2 * CM.prec * CM.rec / (CM.prec + CM.rec); CM.lazy = (CM.n - CM.pos) / CM.n;       // "always negative"
// each person is a small block: actual positives red, negatives blue; they slide into the four cells
CM.cell = i => i < CM.tp ? 'tp' : i < CM.pos ? 'fn' : i < CM.pos + CM.fp ? 'fp' : 'tn';
export const cmAt = u => ({ sort: gb(u, 0.12, 0.55, 0.9, 0.98) });

// ---------- perceptron learning AND ----------
export const PER = { data: [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]], lr: 0.1 };
{ let w = [0, 0], b = 0; const hist = [{ w: [...w], b, i: -1, err: 0 }]; let epochs = 0;
  for (let e = 0; e < 50; e++) { let errs = 0; epochs++;
    PER.data.forEach(([x1, x2, t], i) => { const y = w[0] * x1 + w[1] * x2 + b > 0 ? 1 : 0, err = t - y;
      if (err) { errs++; w = [r3(w[0] + PER.lr * err * x1), r3(w[1] + PER.lr * err * x2)]; b = r3(b + PER.lr * err); hist.push({ w: [...w], b, i, err, e }); } });
    if (!errs) break; }
  Object.assign(PER, { hist, w, b, epochs, updates: hist.length - 1 }); }
export const percAt = u => { const t = ss(0.04, 0.86, u) * PER.updates; return { k: Math.min(PER.updates, Math.floor(t + 1e-9)), w: t - Math.floor(t) }; };
export const step = z => z > 0 ? 1 : 0;

// ---------- a 2–2–1 network: forward pass with ReLU then sigmoid ----------
export const NET = { x: [1, 2], W1: [[0.5, 0.4], [-0.6, 0.1]], b1: [0.1, 0.2], W2: [1.2, -0.7], b2: -0.3 };
export const sig = z => 1 / (1 + Math.exp(-z)), relu = z => Math.max(0, z);
NET.z1 = NET.W1.map((w, j) => r3(w[0] * NET.x[0] + w[1] * NET.x[1] + NET.b1[j]));
NET.h = NET.z1.map(relu);
NET.z2 = r3(NET.W2[0] * NET.h[0] + NET.W2[1] * NET.h[1] + NET.b2); NET.y = sig(NET.z2);
export const netAt = u => ({ t: ss(0.05, 0.8, u) * 3, fade: ss(0.9, 0.98, u) });   // 0..1 inputs→hidden, 1..2 hidden, 2..3 output

// ---------- gradient descent on L(w) = (w − 3)² + 1 ----------
export const GD = { w0: -1, lr: 0.3, steps: 6, L: w => (w - 3) ** 2 + 1, dL: w => 2 * (w - 3) };
GD.ws = [GD.w0]; for (let i = 0; i < GD.steps; i++) { const w = GD.ws[i]; GD.ws.push(r3(w - GD.lr * GD.dL(w))); }
GD.Ls = GD.ws.map(w => r3(GD.L(w)));
GD.big = [GD.w0]; for (let i = 0; i < 3; i++) { const w = GD.big[i]; GD.big.push(r3(w - 1.1 * GD.dL(w))); }   // learning rate 1.1 overshoots
export const gdAt = u => { const t = ss(0.06, 0.86, u) * GD.steps, k = Math.min(GD.steps - 1, Math.floor(t)); return { t, k, w: t - k, tan: gb(t - k, 0, 0.15, 0.45, 0.6) }; };
export const gdW = t => { const k = Math.min(GD.steps - 1, Math.floor(t)), f = smooth((t - k - 0.4) / 0.6); return GD.ws[k] + (GD.ws[k + 1] - GD.ws[k]) * f; };

// ---------- CNN: a 6×6 image, a 3×3 vertical-edge kernel, ReLU, 2×2 max pooling ----------
export const CNN = { img: [[0, 0, 0, 9, 9, 9], [0, 0, 0, 9, 9, 9], [0, 0, 1, 9, 8, 9], [0, 0, 0, 9, 9, 9], [0, 1, 0, 8, 9, 9], [0, 0, 0, 9, 9, 9]],
  ker: [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]] };
CNN.fm = Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => { let s = 0; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += CNN.img[r + i][c + j] * CNN.ker[i][j]; return Math.max(0, s); }));
CNN.pool = [0, 1].map(r => [0, 1].map(c => Math.max(CNN.fm[2 * r][2 * c], CNN.fm[2 * r][2 * c + 1], CNN.fm[2 * r + 1][2 * c], CNN.fm[2 * r + 1][2 * c + 1])));
CNN.first = (() => { const t = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) t.push([CNN.img[i][j], CNN.ker[i][j]]); return t; })();
// the window visits the 16 positions, then the pool fills
export const cnnAt = u => ({ k: ss(0.04, 0.62, u) * 16, pool: ss(0.66, 0.8, u), fade: ss(0.92, 0.99, u) });

// ---------- reinforcement learning: Q-learning in a four-cell corridor ----------
export const QL = { n: 4, goal: 3, r: 10, a: 0.5, g: 0.9, episodes: 4 };
{ const Q = Array.from({ length: QL.n }, () => [0, 0]), hist = [];       // [left, right]
  for (let e = 0; e < QL.episodes; e++) { const steps = [];
    for (let s = 0; s < QL.goal; s++) {                                   // the agent explores by walking right
      const s2 = s + 1, r = s2 === QL.goal ? QL.r : 0, next = s2 === QL.goal ? 0 : Math.max(...Q[s2]);
      const old = Q[s][1]; Q[s][1] = r3(old + QL.a * (r + QL.g * next - old)); steps.push({ s, old, r, next, nu: Q[s][1] }); }
    hist.push({ steps, Q: Q.map(q => [...q]) }); }
  QL.hist = hist; QL.Q = Q; }
export const rlAt = u => { const t = ss(0.03, 0.9, u) * QL.episodes * QL.goal, k = Math.min(QL.episodes * QL.goal - 1, Math.floor(t)); return { t, k, e: Math.floor(k / QL.goal), s: k % QL.goal, w: t - k }; };
// Q(s, right) after the first k steps
export const qAfter = k => { const Q = Array.from({ length: QL.n }, () => 0); for (let i = 0; i < k; i++) { const st = QL.hist[Math.floor(i / QL.goal)].steps[i % QL.goal]; Q[st.s] = st.nu; } return Q; };

// ---------- genetic algorithm: maximize the number of 1s in an 8-bit string ----------
let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const GA = { bits: 8, size: 6, gens: 6, pm: 1 / 8 };
GA.fit = s => s.filter(Boolean).length;
{ let pop = Array.from({ length: GA.size }, () => Array.from({ length: GA.bits }, () => rand() < 0.3 ? 1 : 0));
  const pick = () => { const a = pop[Math.floor(rand() * GA.size)], b = pop[Math.floor(rand() * GA.size)]; return GA.fit(a) >= GA.fit(b) ? a : b; };
  const hist = [pop]; let ex = null;
  for (let g = 1; g < GA.gens; g++) {
    const best = pop.reduce((x, y) => GA.fit(y) > GA.fit(x) ? y : x), next = [best.slice()];   // elitism: the best survives
    while (next.length < GA.size) { const p1 = pick(), p2 = pick(), cut = 1 + Math.floor(rand() * (GA.bits - 1));
      const child = [...p1.slice(0, cut), ...p2.slice(cut)], flips = [];
      const mut = child.map((v, i) => { if (rand() < GA.pm) { flips.push(i); return 1 - v; } return v; });
      if (!ex && flips.length) ex = { g, p1: p1.slice(), p2: p2.slice(), cut, child, flips, mut };
      next.push(mut); }
    pop = next; hist.push(pop); }
  GA.hist = hist; GA.ex = ex;
  GA.best = hist.map(p => Math.max(...p.map(GA.fit))); GA.mean = hist.map(p => mean(p.map(GA.fit))); }
export const gaAt = u => { const t = ss(0.03, 0.88, u) * (GA.gens - 1); return { g: Math.min(GA.gens - 1, Math.floor(t + 1e-9)), w: t - Math.floor(t), fade: ss(0.94, 0.99, u) }; };
