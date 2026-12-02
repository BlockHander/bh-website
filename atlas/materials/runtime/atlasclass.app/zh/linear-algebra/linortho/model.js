// Orthogonality model: every vector, projection, fit and number the chapter draws or prints comes from here.
// Pure functions, no three.js (the question bank imports this too). Matrices are arrays of rows.

// ---------- the clock ----------
export const RUN = { open: 14, inner: 12, pline: 12, pplane: 14, gram: 12, lsq: 14, svd: 12 };
export const STILL = { open: 0.5, inner: 0.25, pline: 0.5, pplane: 0.5, gram: 0.55, lsq: 0.5, svd: 0.45 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const hold = (u, a = 0.05, b = 0.35, c = 0.65, d = 0.95) => smooth(a, b, u) * (1 - smooth(c, d, u));
const TAU = 2 * Math.PI;

// ---------- small linear algebra ----------
export const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
export const add = (u, v) => u.map((x, i) => x + v[i]);
export const sub = (u, v) => u.map((x, i) => x - v[i]);
export const scale = (k, v) => v.map(x => k * x);
export const app = (A, v) => A.map(r => dot(r, v));
export const norm = v => Math.hypot(...v), unit = v => scale(1 / norm(v), v);
export const tr = A => A[0].map((_, j) => A.map(r => r[j]));
export const mul = (A, B) => A.map(r => tr(B).map(c => dot(r, c)));
export const lerpM = (A, B, u) => A.map((r, i) => r.map((x, j) => x + (B[i][j] - x) * u));
export const I2 = [[1, 0], [0, 1]];
export const proj = (y, u) => scale(dot(y, u) / dot(u, u), u);
export const cross = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];

// ---------- opener and 6.5: five data points (hypothetical) and the least-squares line ----------
export const DATA = [[0, 1], [1, 3], [2, 2], [3, 5], [4, 4]];
const N = DATA.length, SX = DATA.reduce((s, p) => s + p[0], 0), SY = DATA.reduce((s, p) => s + p[1], 0);
const SXX = DATA.reduce((s, p) => s + p[0] * p[0], 0), SXY = DATA.reduce((s, p) => s + p[0] * p[1], 0);
export const ATA = [[N, SX], [SX, SXX]], ATY = [SY, SXY];             // the normal equations
const DN = ATA[0][0] * ATA[1][1] - ATA[0][1] * ATA[1][0];
export const B0 = (ATA[1][1] * ATY[0] - ATA[0][1] * ATY[1]) / DN, B1 = (ATA[0][0] * ATY[1] - ATA[1][0] * ATY[0]) / DN;   // 1.4, 0.8
export const XBAR = SX / N, YBAR = SY / N;
export const sse = (b0, b1) => DATA.reduce((s, [x, y]) => s + (y - b0 - b1 * x) ** 2, 0);
export const SSE = sse(B0, B1);                                         // 3.6
// a trial line through the center of the data, its slope swinging about the best one
export const trial = u => { const b1 = B1 + 0.55 * Math.sin(TAU * u) * (1 - hold(u, 0.4, 0.45, 0.55, 0.6)); return [YBAR - b1 * XBAR, b1]; };

// ---------- 6.1 inner product: u fixed, v turning round ----------
export const U = [3, 1], VLEN = 2;
export const vAt = u => [VLEN * Math.cos(TAU * u + Math.atan2(U[1], U[0])), VLEN * Math.sin(TAU * u + Math.atan2(U[1], U[0]))];
export const angleDeg = (u, v) => Math.acos(Math.max(-1, Math.min(1, dot(u, v) / (norm(u) * norm(v))))) * 180 / Math.PI;

// ---------- 6.2 projection onto a line ----------
export const PU = [2, 1], PY = [1, 3];
export const PYH = proj(PY, PU), PZ = sub(PY, PYH);                    // ŷ = ⟨2, 1⟩, z = ⟨−1, 2⟩
export const yAt = u => add(PY, [0.6 * Math.sin(TAU * u), 0.4 * Math.sin(2 * TAU * u)]);

// ---------- 6.3 projection onto a plane in R³, with an orthogonal basis ----------
export const W1 = [2, 5, -1], W2 = [-2, 1, 1], WY = [1, 2, 3];
export const WYH = add(proj(WY, W1), proj(WY, W2)), WZ = sub(WY, WYH);   // ŷ = ⟨−0.4, 2, 0.2⟩, z = ⟨1.4, 0, 2.8⟩
export const wyAt = u => add(WY, scale(0.35 * Math.sin(TAU * u), unit(cross(W1, W2))));

// ---------- 6.4 Gram–Schmidt ----------
export const X1 = [2, 1], X2 = [1, 2];
export const GV2 = sub(X2, proj(X2, X1));                              // ⟨−0.6, 1.2⟩
export const Q1 = unit(X1), Q2 = unit(GV2);
export const QR_R = [[dot(Q1, X1), dot(Q1, X2)], [0, dot(Q2, X2)]];     // [[√5, 4/√5], [0, 3/√5]]
export const gramAt = u => sub(X2, scale(smooth(0.15, 0.45, u) * (1 - smooth(0.85, 0.98, u)), proj(X2, X1)));

// ---------- 6.6 the singular value decomposition ----------
export const SA = [[3, 0], [4, 5]];
export const SATA = mul(tr(SA), SA);                                   // [[25, 20], [20, 25]]: eigenvalues 45 and 5
export const SIG = [Math.sqrt(45), Math.sqrt(5)];
export const SV = [unit([1, 1]), unit([1, -1])], SU = SV.map((v, i) => scale(1 / SIG[i], app(SA, v)));
export const CIRCLE = Array.from({ length: 96 }, (_, i) => [Math.cos(TAU * i / 96), Math.sin(TAU * i / 96)]);
export const svdAt = u => lerpM(I2, SA, hold(u));
