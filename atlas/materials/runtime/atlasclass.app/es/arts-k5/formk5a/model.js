// Form, space and texture model: every list, count and moment the chapter shows comes from here. Pure functions, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 12;                            // seconds
export const STILL = 5;                           // the moment a reader with reduced motion sees (forms full, turned a little)
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const sweep = (c, p) => Math.sin(2 * Math.PI * c / p);   // −1..1, period p (p divides RUN)
export const turn = c => 2 * Math.PI * U(c);                      // one full turn a run

// ---------- opener: a flat shape grows depth and becomes a form ----------
export const depth = c => smooth(0.08, 0.4, U(c)) * (1 - smooth(0.82, 0.97, U(c)));   // 0 flat, 1 full form

// ---------- VA:Cr2 shapes (2 dimensions) and the forms they come from (3 dimensions) ----------
export const PAIRS = [['circle', 'sphere'], ['square', 'cube'], ['triangle', 'cone'], ['rectangle', 'cylinder']];
export const SHAPE_DIMS = 2, FORM_DIMS = 3;                       // height and width; height, width and depth

// ---------- VA:Re7 sculpture in the round, and relief ----------
export const ROUND = ['cube', 'cylinder', 'sphere'];              // the sculpture's stacked forms, bottom to top

// ---------- VA:Re7 positive and negative space ----------
export const slide = c => smooth(0.1, 0.35, U(c)) * (1 - smooth(0.7, 0.95, U(c)));   // the cut-out out of its hole

// ---------- VA:Cr2 showing space on flat paper: overlap, size, placement ----------
export const CUES = ['overlap', 'size', 'placement'];
export const FAR_SCALE = 0.45;                                    // a far tree is drawn under half as big as a near one
export const away = c => 0.5 - 0.5 * Math.cos(2 * Math.PI * U(c)); // 0 near, 1 far, and back, once a run

// ---------- VA:Cr2 texture: actual and implied ----------
export const TEXTURES = [['bumpy', 'actual'], ['ridged', 'actual'], ['drawn', 'implied']];
export const BUMPS = 6;                                           // bumps across the bumpy tile
export const roll = c => 0.5 - 0.5 * Math.cos(2 * Math.PI * U(c)); // the finger's place across the tile, 0..1 and back
