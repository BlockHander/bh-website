// Matrices and transformations model: every matrix the chapter draws or prints comes from here.
// Pure functions, no three.js (the question bank imports this too). Matrices are arrays of rows; 2 × 2 unless named.

// ---------- the clock ----------
export const RUN = { open: 16, lin: 12, std: 12, prod: 14, inv: 12, imt: 12, lu: 14, homog: 16 };
export const STILL = { open: 0.3, lin: 0.45, std: 0.45, prod: 0.5, inv: 0.4, imt: 0.45, lu: 0.6, homog: 0.5 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
// there and back: 0 → 1 over [a, b], held, 1 → 0 over [c, d]
export const hold = (u, a = 0.05, b = 0.35, c = 0.65, d = 0.95) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- small linear algebra ----------
export const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
export const add = (u, v) => u.map((x, i) => x + v[i]);
export const scale = (k, v) => v.map(x => k * x);
export const app = (A, v) => A.map(r => dot(r, v));
export const tr = A => A[0].map((_, j) => A.map(r => r[j]));
export const mul = (A, B) => A.map(r => tr(B).map(c => dot(r, c)));
export const det = A => A[0][0] * A[1][1] - A[0][1] * A[1][0];
export const inv = A => { const D = det(A); return [[A[1][1] / D, -A[0][1] / D], [-A[1][0] / D, A[0][0] / D]]; };
export const lerpM = (A, B, u) => A.map((r, i) => r.map((x, j) => x + (B[i][j] - x) * u));
export const I2 = [[1, 0], [0, 1]];
export const rot = deg => { const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [[c, -s], [s, c]]; };
// a chain of matrices visited in turn: I → M₁ → M₂ … each over an equal share of [a, b], then back to I over [c, d]
export function chain(u, list, a = 0.04, b = 0.6, c = 0.8, d = 0.97) {
  const k = list.length, x = Math.min(Math.max((u - a) / (b - a), 0), 1) * k, i = Math.min(Math.floor(x), k - 1);
  const at = lerpM(i ? list[i - 1] : I2, list[i], smooth(0, 1, x - i));
  return lerpM(at, I2, smooth(c, d, u));
}

// the shape every figure carries: a flag, so a reflection shows (it reads backward) and a rotation shows (it tips over)
export const FLAG = [[0, 0], [1, 0], [1, 0.5], [0.4, 0.5], [0.4, 1.5], [0, 1.5]];
export const carry = (A, pts = FLAG) => pts.map(p => app(A, p));

// ---------- opener: the plane carried through a shear, a stretch and a turn ----------
export const OPEN = [[[1, 1], [0, 1]], [[1.5, 1.5], [0, 1]], mul(rot(60), [[1.5, 1.5], [0, 1]])];

// ---------- 2.1 linearity: A(u + v) = Au + Av ----------
export const AL = [[2, -1], [1, 1]];
export const LU_ = [1, 1], LV = [1, -1], LW = add(LU_, LV);          // u + v = ⟨2, 0⟩
export const AU = app(AL, LU_), AV = app(AL, LV), AW = app(AL, LW);   // ⟨1, 2⟩, ⟨3, 0⟩, ⟨4, 2⟩

// ---------- 2.2 standard matrices: the columns are T(e₁) and T(e₂) ----------
export const GALLERY = [
  { key: 'refl', name: "Pencerminan terhadap y = x", A: [[0, 1], [1, 0]] },
  { key: 'shear', name: "Shear horizontal, k = 1", A: [[1, 1], [0, 1]] },
  { key: 'proj', name: "Proyeksi pada sumbu x", A: [[1, 0], [0, 0]] },
  { key: 'rot', name: "Rotasi sebesar 60°", A: rot(60) },
];

// ---------- 2.3 products: AB means B first, then A; and AB ≠ BA ----------
export const PA = [[0, -1], [1, 0]], PB = [[1, 1], [0, 1]];          // A: turn 90°; B: shear
export const PAB = mul(PA, PB), PBA = mul(PB, PA);                    // [[0, −1], [1, 1]] and [[1, −1], [1, 0]]
export const prodAt = (u, first, second) => chain(u, [first, mul(second, first)]);
export const prodStage = u => u < 0.04 || u > 0.8 ? 'I' : u < 0.32 ? "matriks pertama" : u < 0.6 ? "lalu matriks kedua" : "hasil kalinya";

// ---------- 2.4 the inverse ----------
export const AI = [[2, 1], [1, 1]], AII = inv(AI);                     // det 1: [[1, −1], [−1, 2]]
export const IB = [3, 2], IX = app(AII, IB);                           // Ax = ⟨3, 2⟩ → x = ⟨1, 1⟩
export const invAt = u => chain(u, [AI, I2], 0.04, 0.7, 0.98, 0.99);   // A, then A⁻¹ brings it home
export const A3 = [[1, 0, 1], [0, 1, 1], [1, 1, 0]];                   // the 3 × 3 example, by [A | I]
export const A3I = [[0.5, -0.5, 0.5], [-0.5, 0.5, 0.5], [0.5, 0.5, -0.5]];

// ---------- 2.5 the invertible matrix theorem: a singular matrix flattens the plane ----------
export const SG = [[1, 2], [0.5, 1]];                                  // det 0; columns ⟨1, ½⟩ and ⟨2, 1⟩ on one line
export const SG_NULL = [-2, 1];                                        // S⟨−2, 1⟩ = 0
export const SG_COL = [2, 1];                                          // every output is a multiple of ⟨2, 1⟩
export const imtAt = u => lerpM(I2, SG, hold(u, 0.05, 0.4, 0.62, 0.95));
export const DOTS = (() => { const out = []; for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) out.push([x * 0.75, y * 0.75]); return out; })();
export const NULL_DOTS = [-1.5, -1, -0.5, 0.5, 1, 1.5].map(t => scale(t, SG_NULL));

// ---------- 2.6 LU: A = LU, so A acts as U then L ----------
export const LA = [[2, 1], [4, 5]], LL = [[1, 0], [2, 1]], LUu = [[2, 1], [0, 3]];
export const LB = [3, 9];
export const LY = [LB[0], LB[1] - LL[1][0] * LB[0]];                   // Ly = b, forward: ⟨3, 3⟩
export const LX = (() => { const x2 = LY[1] / LUu[1][1]; return [(LY[0] - LUu[0][1] * x2) / LUu[0][0], x2]; })();   // Ux = y, backward: ⟨1, 1⟩
export const luAt = u => chain(u, [LUu, mul(LL, LUu)]);

// ---------- 2.7 homogeneous coordinates: turning the flag about a point, with 3 × 3 matrices ----------
export const HC = [2, 1];                                              // the pivot point
export const HDEG = 90;
export const Tr = (a, b) => [[1, 0, a], [0, 1, b], [0, 0, 1]];
export const R3 = deg => { const [[c, m], [s]] = rot(deg); return [[c, m, 0], [s, c, 0], [0, 0, 1]]; };
export const mul3 = (A, B) => A.map(r => tr(B).map(c => dot(r, c)));
// turn by θ about HC: translate HC to the origin, turn, translate back
export const about = deg => mul3(Tr(...HC), mul3(R3(deg), Tr(-HC[0], -HC[1])));
export const H90 = about(HDEG);
export const homogDeg = u => HDEG * hold(u, 0.06, 0.42, 0.62, 0.96);
export const happ = (H, [x, y]) => { const v = app(H, [x, y, 1]); return [v[0] / v[2], v[1] / v[2]]; };
