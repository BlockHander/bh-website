// Line and shape model: every list, count and moment the chapter shows comes from here. Pure functions, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 12;                            // seconds
export const STILL = 8.6;                         // the moment a reader with reduced motion sees (every line drawn)
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
// how many of n steps, spread evenly over [a, b] of the run, have happened by u
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
// how far through step k (of n over [a, b]) u is, 0..1
export const stepU = (u, n, a, b, k) => clamp((u - a - k * (b - a) / n) / ((b - a) / n), 0, 1);
export const sweep = (c, p) => Math.sin(2 * Math.PI * c / p);   // −1..1, period p (p divides RUN)

// ---------- opener: a dot goes for a walk and leaves a line ----------
export const walk = c => smooth(0.04, 0.78, U(c));                // how much of the line is drawn

// ---------- VA:Cr2 kinds of lines ----------
export const KINDS = ['straight', 'curved', 'zigzag', 'wavy', 'spiral', 'broken'];
export const kindsDrawn = c => stepsDone(U(c), KINDS.length, 0.04, 0.82);
export const kindU = (c, k) => stepU(U(c), KINDS.length, 0.04, 0.82, k);

// ---------- VA:Re7 lines with feeling: which way a line goes ----------
export const FEEL = [['horizontal', "tranquila, en reposo"], ['vertical', "alta, fuerte"], ['diagonal', "en movimiento, agitada"]];
export const TILT = 0.35;                                          // radians the diagonal lines rock
export const ROCK = 4;                                             // seconds a rock takes (divides RUN)

// ---------- VA:Cr2 a line that closes makes a shape ----------
export const SHAPES = [['circle', 0], ['square', 4], ['triangle', 3], ['rectangle', 4]];   // [name, sides]
export const shapesDone = c => stepsDone(U(c), SHAPES.length, 0.04, 0.84);
export const shapeU = (c, k) => stepU(U(c), SHAPES.length, 0.04, 0.84, k);

// ---------- VA:Re7 geometric and organic shapes ----------
export const GEOMETRIC = ['circle', 'square', 'triangle'];
export const ORGANIC = ['leaf', 'cloud', 'puddle'];
export const trace = c => smooth(0.06, 0.8, U(c));

// ---------- VA:Cr2 contour: the edge of a vase, traced ----------
// the vase's half-width at height y (0 at the foot, H at the lip): a foot, a round belly, a neck, a lip
export const H = 4;
export const vaseR = y => y < 3 ? 0.45 + 0.8 * Math.sin(Math.PI * y / 3) : 0.45 + 0.3 * (y - 3) ** 2;
export const contour = c => smooth(0.05, 0.8, U(c));
