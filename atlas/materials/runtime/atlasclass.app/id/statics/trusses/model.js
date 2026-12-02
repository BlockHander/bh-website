// Trusses, frames and machines: every number the pages quote and the figure draws. SI units (kN, m).
// A Pratt bridge truss of four 3 m panels, 3 m deep, solved by the method of joints (all joints at once, as a linear
// system); member forces are tension positive. Each scene reads one clock (seconds) through T(s, key).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { truss: 12, joints: 14, zero: 12, sections: 14, pliers: 10 };
export const STILL = { truss: 6, joints: 9, zero: 6, sections: 8, pliers: 5 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- the truss ----------
export const PANEL = 3, DEPTH = 3;
export const JOINTS = { L0: [0, 0], L1: [3, 0], L2: [6, 0], L3: [9, 0], L4: [12, 0], U1: [3, 3], U2: [6, 3], U3: [9, 3] };
export const MEMBERS = [['L0', 'L1'], ['L1', 'L2'], ['L2', 'L3'], ['L3', 'L4'], ['U1', 'U2'], ['U2', 'U3'],
  ['L0', 'U1'], ['U3', 'L4'], ['U1', 'L1'], ['U2', 'L2'], ['U3', 'L3'], ['U1', 'L2'], ['U3', 'L2']];
export const SPAN = 12;
// load cases (kN down at bottom joints): A, a deck load at each interior bottom joint; B, one load at mid-span
export const CASE_A = { L1: 20, L2: 20, L3: 20 };
export const CASE_B = { L2: 40 };

// Gaussian elimination with partial pivoting
function linsolve(A, b) {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < n; r++) if (r !== c) { const k = M[r][c] / M[c][c]; for (let j = c; j <= n; j++) M[r][j] -= k * M[c][j]; }
  }
  return M.map((r, i) => r[n] / r[i]);
}
// unknowns: the 13 member forces, then the reactions L0x, L0y (pin) and L4y (roller); two equations per joint
export function solveTruss(loads) {
  const names = Object.keys(JOINTS), nM = MEMBERS.length, n = nM + 3, A = [], b = [];
  for (const j of names) {
    const rx = Array(n).fill(0), ry = Array(n).fill(0);
    MEMBERS.forEach(([a, c], k) => {
      if (a !== j && c !== j) return;
      const o = a === j ? c : a, [x0, y0] = JOINTS[j], [x1, y1] = JOINTS[o], L = Math.hypot(x1 - x0, y1 - y0);
      rx[k] = (x1 - x0) / L; ry[k] = (y1 - y0) / L;     // tension pulls the joint toward the other end
    });
    if (j === 'L0') { rx[nM] = 1; ry[nM + 1] = 1; }
    if (j === 'L4') ry[nM + 2] = 1;
    A.push(rx, ry); b.push(0, loads[j] ?? 0);           // Σ = 0, with the load (down) moved across
  }
  const x = linsolve(A, b);
  return { F: Object.fromEntries(MEMBERS.map(([a, c], k) => [a + c, x[k]])), Rx: x[nM], R0: x[nM + 1], R4: x[nM + 2] };
}
export const SOL_A = solveTruss(CASE_A);   // reactions 30 kN each
export const SOL_B = solveTruss(CASE_B);   // U1L1 and U3L3 carry nothing
export const ZEROS_B = Object.entries(SOL_B.F).filter(([, v]) => Math.abs(v) < 1e-9).map(([k]) => k);
// a member force, rounded so −0 never shows
export const kN = (sol, m) => Math.abs(sol.F[m]) < 1e-9 ? 0 : sol.F[m];
export const trussAt = t => { const u = t / RUN.truss; return { load: gb(u, 0.08, 0.3, 0.84, 0.96) }; };

// ---------- 5.1 method of joints: joint L0 alone ----------
export const J0 = { R: SOL_A.R0, L0U1: SOL_A.F.L0U1, L0L1: SOL_A.F.L0L1 };   // 30 kN up; −42.43 (compression); +30 (tension)
export const jointAt = t => { const u = t / RUN.joints; return { R: gb(u, 0.06, 0.18, 0.86, 0.96), a: gb(u, 0.26, 0.4, 0.86, 0.96), b: gb(u, 0.48, 0.62, 0.86, 0.96) }; };

// ---------- 5.3 method of sections: cut through U1U2, U1L2 and L1L2 ----------
// moments about L2 give U1U2; about U1 give L1L2; vertical forces give U1L2 (the 45° diagonal)
export const SEC = { U1U2: SOL_A.F.U1U2, U1L2: SOL_A.F.U1L2, L1L2: SOL_A.F.L1L2 };   // −40, +14.14, +30 kN
export const sectionAt = t => { const u = t / RUN.sections; return { cut: gb(u, 0.1, 0.18, 0.86, 0.94), apart: gb(u, 0.2, 0.38, 0.8, 0.92), arrows: gb(u, 0.42, 0.55, 0.8, 0.9) }; };

// ---------- 5.4 a machine: pliers squeezing a bolt ----------
export const PLI = { F: 100, a: 0.15, b: 0.03 };   // N at each handle, m from the pin to the hand, m from the pin to the bolt
PLI.grip = PLI.F * PLI.a / PLI.b;                  // 500 N on the bolt: moments about the pin
PLI.pin = PLI.F + PLI.grip;                        // 600 N through the pin, on each half
PLI.MA = PLI.a / PLI.b;                            // mechanical advantage 5
export const squeezeAt = t => { const u = t / RUN.pliers; return gb(u, 0.1, 0.4, 0.7, 0.95); };
