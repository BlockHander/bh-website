// Equilibrium of a rigid body: every number the pages quote and the figure draws. SI units (kN, m, kN·m).
// Counterclockwise moments positive; x right, y up (z up in the 3D scene, drawn at world (x, z, −y)). Each scene
// reads one clock (seconds) through T(s, key); with reduced motion each holds its still.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { beam: 16, supports: 16, solve: 14, twoforce: 12, threeforce: 12, plate: 12, determinacy: 12 };
export const STILL = { beam: 4, supports: 13, solve: 8, twoforce: 6.5, threeforce: 7, plate: 6.5, determinacy: 5 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
const rad = d => d * Math.PI / 180;

// ---------- opener: a 12 kN load rolls along a 6 m beam on a pin (A) and a roller (B) ----------
export const BM = { L: 6, P: 12 };
export const beamA = t => 0.5 + 5 * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / RUN.beam));   // 0.5 m to 5.5 m and back
// ΣM_A = 0: B_y L − P a = 0;  ΣF_y = 0: A_y + B_y − P = 0
export const reactions = a => ({ By: BM.P * a / BM.L, Ay: BM.P * (BM.L - a) / BM.L });
export const A_TEXT = 2;                                       // the text's case: the load 2 m from A
export const R_TEXT = reactions(A_TEXT);                       // A_y 8 kN, B_y 4 kN

// ---------- 4.1 the supports and what each can push back with ----------
export const SUPPORTS = [
  { key: 'roller', name: "Rodillo", n: 1, what: "una fuerza, normal a la superficie" },
  { key: 'pin', name: "Clavija", n: 2, what: "una fuerza en cualquier dirección: dos componentes" },
  { key: 'fixed', name: "Empotrado", n: 3, what: "dos componentes de fuerza y un momento" },
  { key: 'cable', name: "Cable o eslabón", n: 1, what: "una fuerza, a lo largo del cable" },
];
export const supportAt = t => { const k = Math.floor(t / RUN.supports * 4.4); return Math.min(k, 3); };   // each lights in turn, then all

// ---------- 4.2 solving a beam: an inclined 15 kN load (3-4-5, down and left) at 2 m and 4 kN/m over the last 3 m ----------
export const SB = { L: 6, P: 15, xP: 2, w: 4, w0: 3, w1: 6 };
SB.Px = -SB.P * 3 / 5;                                         // −9 kN (left)
SB.Py = -SB.P * 4 / 5;                                         // −12 kN (down)
SB.W = SB.w * (SB.w1 - SB.w0);                                 // 12 kN, the distributed load's resultant
SB.xW = (SB.w0 + SB.w1) / 2;                                   // at 4.5 m
SB.By = (-SB.Py * SB.xP + SB.W * SB.xW) / SB.L;                // ΣM_A: 6 B_y − 12(2) − 12(4.5) = 0 → 13 kN
SB.Ay = -SB.Py + SB.W - SB.By;                                 // 11 kN
SB.Ax = -SB.Px;                                                // 9 kN (right)
export const solveAt = t => { const u = t / RUN.solve; return { free: gb(u, 0.1, 0.28, 0.82, 0.94), react: gb(u, 0.32, 0.5, 0.82, 0.94) }; };

// ---------- 4.3 and 4.4 a wall bracket: beam AB pinned at A, propped by strut CD, a 6 kN load at its end B ----------
export const BR = { L: 3, P: 6, C: [0, -2], D: [2, 0] };       // m, kN; A at (0, 0), B at (L, 0)
BR.ang = Math.atan2(BR.D[1] - BR.C[1], BR.D[0] - BR.C[0]);     // the strut at 45°
// ΣM_A = 0 on the beam: F_CD sin45 · 2 − 6 · 3 = 0
BR.F = BR.P * BR.L / (Math.sin(BR.ang) * BR.D[0]);             // 12.73 kN, compression in the strut
BR.Fx = BR.F * Math.cos(BR.ang); BR.Fy = BR.F * Math.sin(BR.ang);   // 9, 9 kN: the strut pushes the beam up and out
BR.Ax = -BR.Fx;                                                // −9 kN: the wall pulls the pin in
BR.Ay = BR.P - BR.Fy;                                          // −3 kN: down
BR.A = Math.hypot(BR.Ax, BR.Ay);                               // 9.49 kN
// three-force member: the load's line (x = 3) and the strut's line (y = x − 2) meet at K; A's force must pass through it
BR.K = [BR.L, BR.C[1] + (BR.L - BR.C[0]) * Math.tan(BR.ang)];   // (3, 1)
export const twoAt = t => { const u = t / RUN.twoforce; return { apart: gb(u, 0.12, 0.3, 0.82, 0.94) }; };
export const threeAt = t => { const u = t / RUN.threeforce; return { lines: gb(u, 0.1, 0.36, 0.84, 0.96) }; };

// ---------- 4.5 a slab on three columns: a 30 kN load at (2, 1.2) on a 4 m × 3 m slab, columns at A (0,0), B (4,0), C (0,3) ----------
export const PLT = { a: 4, b: 3, P: 30, x: 2, y: 1.2 };
// ΣM about the x axis (through A and B): C·b − P·y = 0;  ΣM about the y axis (through A and C): P·x − B·a = 0;  ΣF_z = 0
PLT.C = PLT.P * PLT.y / PLT.b;                                 // 12 kN
PLT.B = PLT.P * PLT.x / PLT.a;                                 // 15 kN
PLT.A = PLT.P - PLT.B - PLT.C;                                 // 3 kN
export const plateAt = t => { const u = t / RUN.plate; return { on: gb(u, 0.1, 0.34, 0.82, 0.95) }; };

// ---------- 4.6 constraints: three beams, one each way ----------
export const DET = [
  { key: 'ok', name: "apoyo fijo + rodillo", r: 3, verdict: "estáticamente determinada" },
  { key: 'extra', name: "apoyo fijo + apoyo fijo + rodillo", r: 5, verdict: "estáticamente indeterminada (grado 2)" },
  { key: 'bad', name: "tres rodillos", r: 3, verdict: "restricción impropia: puede deslizarse" },
];
export const slideAt = t => 0.6 * gb(t / RUN.determinacy, 0.2, 0.55, 0.65, 0.95);   // the three-roller beam rolls off under a nudge, then back
export const W3 = ([x, y, z], s = 1) => [x * s, z * s, -y * s];
export { rad };
