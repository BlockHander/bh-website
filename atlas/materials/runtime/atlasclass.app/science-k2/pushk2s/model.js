// Pushes and pulls model (NGSS K-PS2-1, K-PS2-2, K-2-ETS1): every number the chapter shows and every distance the figure
// draws comes from here. Pure functions of the clock, no three.js. Distances are in "steps", the tick marks on the floor.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 6;                           // the moment a reader with reduced motion sees (things moving)
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));
// a roll that starts fast and slows to a stop (friction), 0 → 1 over [a, b]
export const coast = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return 1 - (1 - v) * (1 - v); };

export const STEP = 0.8;                          // metres per step on the floor

// ---------- opener: a push moves the cart away, a pull brings it back ----------
export const AWAY0 = 6;                           // steps the cart rolls when pushed
export const push0 = c => coast(0.1, 0.42, U(c));
export const pull0 = c => smooth(0.55, 0.88, U(c));
export const cart0 = c => AWAY0 * push0(c) * (1 - pull0(c));
export const phase0 = c => { const u = U(c); return u < 0.1 ? 'still' : u < 0.48 ? 'push' : u < 0.52 ? 'still' : u < 0.9 ? 'pull' : 'still'; };

// ---------- 1.1 a push starts the ball; a push the other way stops it ----------
export const STOP1 = 5;                           // steps rolled before the stopping push
export const start1 = c => smooth(0.08, 0.14, U(c));            // the starting push, shown
export const ball1 = c => { const u = U(c); return u < 0.12 ? 0 : u < 0.5 ? STOP1 * (u - 0.12) / 0.38 : u < 0.9 ? STOP1 : STOP1 * (1 - smooth(0.9, 0.99, u)); };
export const stop1 = c => hold(U(c), 0.44, 0.5, 0.56, 0.62);    // the stopping push, shown
export const moving1 = c => { const u = U(c); return u >= 0.12 && u < 0.5; };

// ---------- 1.2 a soft push and a hard push ----------
export const SOFT2 = 3, HARD2 = 8;                // steps each ball rolls
export const roll2 = c => coast(0.12, 0.6, U(c)) * (1 - smooth(0.88, 0.98, U(c)));
export const kick2 = c => hold(U(c), 0.04, 0.1, 0.12, 0.18);

// ---------- 1.3 a ball rolls to a wall and comes back: the wall pushes it the other way ----------
export const WALL3 = 6;                           // steps from the start to the wall
export const ball3 = c => { const u = U(c), t = clamp((u - 0.05) / 0.85, 0, 1) * 2; return WALL3 * (t < 1 ? t : 2 - t); };
export const goingOut3 = c => { const u = U(c); return u < 0.05 + 0.85 / 2; };
export const hit3 = c => hold(U(c), 0.44, 0.47, 0.49, 0.53);

// ---------- 1.4 a rolling ball bumps a block: the ball stops, the block moves ----------
export const GAP4 = 4, SLIDE4 = 3;                // steps the ball rolls to the block; steps the block slides
export const HIT4 = 0.4;
export const ball4 = c => { const u = U(c); return u < HIT4 ? GAP4 * smooth(0.05, HIT4, u) ** 0.8 : GAP4 * (1 - smooth(0.88, 0.98, u)); };
export const block4 = c => { const u = U(c); return u < HIT4 ? 0 : SLIDE4 * coast(HIT4, 0.7, u) * (1 - smooth(0.88, 0.98, u)); };
export const bump4 = c => hold(U(c), HIT4 - 0.03, HIT4, HIT4 + 0.02, HIT4 + 0.06);

// ---------- 1.5 testing a design: a ramp of 1, 2 or 3 blocks, and how far the ball rolls on the floor ----------
// hypothetical class data: on the same floor, the distance rolled grows in step with the height let go from
export const PER_BLOCK5 = 3;                      // steps rolled for each block of height
export const HEIGHTS5 = [1, 2, 3];
export const dist5 = h => PER_BLOCK5 * h;
export const GOAL5 = 7;                           // the goal line, in steps from the foot of the ramp
export const trial5 = c => Math.min(Math.floor(U(c) * 3), 2);   // which height is being tried
export const roll5 = c => coast(0.2, 0.75, frac(U(c) * 3)) * (1 - smooth(0.9, 0.99, frac(U(c) * 3)));
export const down5 = c => smooth(0.05, 0.2, frac(U(c) * 3)) * (1 - smooth(0.9, 0.99, frac(U(c) * 3)));
export const reaches5 = h => dist5(h) >= GOAL5;
