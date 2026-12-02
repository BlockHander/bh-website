// Color model: the painter's wheel of six hues, the mixes, warm and cool, tints and shades, and complements. Every name,
// count and moment the chapter shows comes from here. Pure functions, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 12;                            // seconds
export const STILL = 9.5;                         // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
export const stepU = (u, n, a, b, k) => clamp((u - a - k * (b - a) / n) / ((b - a) / n), 0, 1);
// which of n equal turns of the run it is (0..n−1), and how far into that turn (0..1)
export const turn = (c, n) => { const x = U(c) * n; return { k: Math.floor(x) % n, u: frac(x) }; };

// ---------- the painter's wheel: red, yellow and blue are the primaries; between each two, the color they make ----------
export const WHEEL = ['red', 'orange', 'yellow', 'green', 'blue', 'violet'];
export const PRIMARY = ['red', 'yellow', 'blue'];
export const SECONDARY = ['orange', 'green', 'violet'];
export const MIXES = [['red', 'yellow', 'orange'], ['yellow', 'blue', 'green'], ['blue', 'red', 'violet']];
export const mixOf = (a, b) => MIXES.find(([x, y]) => (x === a && y === b) || (x === b && y === a))?.[2];
export const WARM = ['red', 'orange', 'yellow'], COOL = ['green', 'blue', 'violet'];
export const complement = h => WHEEL[(WHEEL.indexOf(h) + 3) % 6];

// ---------- opener: each hue of the wheel steps forward in turn ----------
export const openAt = c => turn(c, WHEEL.length);

// ---------- VA:Cr2 mixing two primaries ----------
export const mixDone = c => stepsDone(U(c), MIXES.length, 0.03, 0.9);
export const mixU = (c, k) => stepU(U(c), MIXES.length, 0.03, 0.9, k);

// ---------- VA:Re7 warm and cool ----------
export const warmUp = c => smooth(0.05, 0.15, U(c)) * (1 - smooth(0.45, 0.55, U(c)));
export const coolUp = c => smooth(0.55, 0.65, U(c)) * (1 - smooth(0.92, 1, U(c)));

// ---------- VA:Cr2 tints and shades: white or black added to red ----------
export const STEPS = 3;                                       // tints on one side, shades on the other
export const TINT = k => k / (STEPS + 1);                     // how much white over red in tint k (1..STEPS)
export const valueAt = c => Math.round(STEPS * Math.sin(2 * Math.PI * U(c)));   // −3 … 3: shades below 0, tints above

// ---------- VA:Re7 complements: across the wheel ----------
export const PAIRS = [['red', 'green'], ['yellow', 'violet'], ['blue', 'orange']];
export const compAt = c => turn(c, PAIRS.length);
