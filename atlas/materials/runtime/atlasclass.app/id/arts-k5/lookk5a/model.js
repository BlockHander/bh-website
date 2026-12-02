// Pattern, balance and looking at art model: every list, count and moment the chapter shows comes from here. Pure
// functions, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 12;                            // seconds
export const STILL = 9;                           // the moment a reader with reduced motion sees (patterns built, wing open)
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
// how many of n steps, spread evenly over [a, b] of the run, have happened by u
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
export const turn = c => 2 * Math.PI * U(c);

// ---------- opener: a pattern built one piece at a time ----------
export const OPEN = 'ABABABABAB';                 // A a circle, B a square
export const openShown = c => stepsDone(U(c), OPEN.length, 0.04, 0.8);

// ---------- VA:Cr2 pattern: the unit that repeats ----------
// each row: its unit (letters), shown twice, then the next piece guessed
export const PATTERNS = ['AB', 'ABB', 'ABC'];
export const SHAPE_OF = { A: 'circle', B: 'square', C: 'triangle' };
export const REPEATS = 2;
export const rowOf = unit => unit.repeat(REPEATS);                // what is shown
export const nextOf = unit => unit[0];                            // what comes next: the unit starts again
export const guess = c => smooth(0.45, 0.6, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- VA:Re7 symmetry: a half folds out from the mirror line ----------
export const unfold = c => smooth(0.1, 0.45, U(c)) * (1 - smooth(0.8, 0.97, U(c)));   // 0 folded over, 1 open

// ---------- VA:Re7 asymmetrical balance on a seesaw, and radial balance ----------
// a big block (weight 2) 1 step from the middle on the left; a small one (weight 1) slides out on the right
export const BIG = { w: 2, d: 1 }, SMALL = { w: 1 };
export const BALANCE_D = BIG.w * BIG.d / SMALL.w;                 // where the small one balances: 2 steps out
export const smallD = c => 1 + (BALANCE_D - 1) * smooth(0.15, 0.55, U(c)) * (1 - smooth(0.85, 0.97, U(c)));
export const tilt = c => Math.max(-0.22, Math.min(0.22, 0.2 * (BIG.w * BIG.d - SMALL.w * smallD(c))));   // radians, + is left side down
export const PETALS = 8;                                          // radial balance: parts around a centre

// ---------- VA:Re7 emphasis: one different thing in a crowd ----------
export const GRID = [6, 4];                                       // columns, rows of discs
export const FOCAL = 15;                                          // which disc is the focal point
export const focus = c => smooth(0.15, 0.4, U(c)) * (1 - smooth(0.85, 0.97, U(c)));

// ---------- VA:Re7, Re8, Re9 looking at art: four steps ----------
export const STEPS = [['describe', "Apa yang kulihat?"], ['analyze', "Bagaimana karya ini disusun?"], ['interpret', "Apa maknanya?"], ['judge', "Apakah karya ini berhasil, dan mengapa?"]];
export const stepNow = c => stepsDone(U(c), STEPS.length, 0, 1) - 1;
