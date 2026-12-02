// Materials model (NGSS 2-PS1-1, 2-PS1-2, 2-PS1-3, 2-PS1-4): every number the chapter shows and every pose the figure
// draws comes from here. Pure functions of the clock, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 6;                           // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- opener and 7.1: five materials and their properties (true of the everyday objects drawn) ----------
export const MATS = [
  { name: "Kayu", pal: 'base', hard: true, bends: false, clear: false },
  { name: "Logam", pal: 'dark', hard: true, bends: false, clear: false },
  { name: 'Glass', pal: 'paper', hard: true, bends: false, clear: true },
  { name: "Getah", pal: 'red', hard: false, bends: true, clear: false },
  { name: "Kain", pal: 'blue', hard: false, bends: true, clear: false },
];
export const shown0 = c => Math.min(Math.floor(U(c) * MATS.length), MATS.length - 1);
// the sorting tests, one after another: each splits the five into "yes" and "no"
export const TESTS = [
  { key: 'hard', q: "Adakah ia keras?" },
  { key: 'bends', q: "Adakah ia boleh dibengkokkan?" },
  { key: 'clear', q: "Bolehkah anda melihat menembusinya?" },
];
export const test1 = c => Math.min(Math.floor(U(c) * TESTS.length), TESTS.length - 1);
export const sort1 = c => hold(frac(U(c) * TESTS.length), 0.1, 0.45, 0.85, 0.98);   // 0 in a row → 1 sorted
export const yes1 = (c, m) => MATS[m][TESTS[test1(c)].key];

// ---------- 7.2 solids keep their shape; a liquid takes the shape of its container ----------
export const WATER_ML = 400;                      // the water poured (a made-up amount)
export const R_TALL = 0.6, R_WIDE = 1.3;          // the two containers' radii, metres in the figure
export const H_TALL = 2.4;                        // the water's height in the tall glass, metres in the figure
export const VOL = Math.PI * R_TALL ** 2 * H_TALL;  // the same water in either one
export const H_WIDE = VOL / (Math.PI * R_WIDE ** 2);
export const pour2 = c => hold(U(c), 0.1, 0.4, 0.6, 0.9);   // 0 all in the tall glass → 1 all in the wide bowl

// ---------- 7.3 the best material for a bouncy ball: a class's test, drop from 100 cm (made-up results) ----------
export const DROP_CM = 100;
export const BALLS3 = [{ name: "Getah", cm: 70, pal: 'red' }, { name: "Kayu", cm: 30, pal: 'base' }, { name: "Clay", cm: 0, pal: 'dark' }];
export const BOUNCES3 = 4;                        // drops a run
export const fall3 = c => frac(U(c) * BOUNCES3);  // 0 → 1 through one drop and bounce

// ---------- 7.4 the same small pieces, built into different things ----------
export const BLOCKS4 = 8;
// a tower (one column) and a bridge (two legs and a top), in block units [x, y]
export const TOWER4 = Array.from({ length: BLOCKS4 }, (_, i) => [0, i]);
export const BRIDGE4 = [[-1.5, 0], [-1.5, 1], [-1.5, 2], [1.5, 0], [1.5, 1], [1.5, 2], [-0.5, 3], [0.5, 3]];
export const build4 = c => hold(U(c), 0.15, 0.45, 0.7, 0.95);   // 0 tower → 1 bridge

// ---------- 7.5 heating and cooling: ice melts and freezes back; an egg cooks and cannot go back ----------
export const MELT_C = 0;                          // ice melts at 0 °C (32 °F)
export const heat5 = c => hold(U(c), 0.1, 0.45, 0.6, 0.95);      // 0 cold → 1 warm, then cold again
export const temp5 = c => -10 + 40 * heat5(c);    // °C shown on the thermometer
export const melted5 = c => smooth(0.3, 0.75, heat5(c));         // the ice's share turned to water
export const cooked5 = c => hold(U(c), 0.15, 0.45, 0.94, 0.99);   // the egg cooks and stays cooked; a fresh egg starts the next loop
