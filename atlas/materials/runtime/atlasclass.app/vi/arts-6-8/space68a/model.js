// Drawing space: every number the pages quote and the figure draws. The standards are the National Core Arts
// Standards (2014), visual arts: VA:Cr2 (organize and develop work: using methods such as perspective on purpose) and
// VA:Cr1 (generate ideas: investigating ways to show space). The geometry is the picture-plane construction of linear
// perspective (Brunelleschi and Alberti, 15th century): a point is drawn where the ray from it to the eye crosses the
// glass. All the boxes, posts and distances here are made up for the figure.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export { frac, smooth, lerp } from '../arts.js';
import { frac, smooth, lerp } from '../arts.js';

export const RUN = { open: 16, cues: 16, one: 16, two: 16, air: 16 };
export const STILL = { open: 5, cues: 8, one: 3, two: 3, air: 8 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const sweep = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);

// ---------- the picture plane: the eye D in front of the glass, at height EYE ----------
export const D = 4;                                                    // eye to glass, in feet
export const EYE = 5;                                                  // eye height above the ground, in feet
// where a point (x, y, z), z ≤ 0 behind the glass, is drawn on the glass: shrink toward the eye by t = D / (D − z)
export const scaleAt = z => D / (D - z);
export const project = ([x, y, z]) => { const t = scaleAt(z); return [x * t, EYE + (y - EYE) * t]; };
// the opener: a 2-foot box sliding between 2 and 10 feet behind the glass
export const BOX = 2, NEAR = 2, FAR = 10;
export const boxDepth = s => lerp(NEAR, FAR, sweep(U(s, 'open')));

// ---------- 3.1 depth cues: three posts the same height at three distances ----------
export const POST = 6;                                                 // feet tall
export const POSTS = [2, 6, 14];                                       // feet behind the glass
export const drawnHeight = d => POST * scaleAt(-d);                    // 4, 2.4, 1.33 … feet on the glass
export const drawnBase = d => project([0, 0, -d])[1];                  // farther: higher on the glass, toward eye level
export const walker = s => lerp(POSTS[0], POSTS[2], sweep(U(s, 'cues')));

// ---------- 3.2 one-point perspective: a box whose front faces us ----------
export const VP = [0, 0];                                              // the vanishing point, on the horizon (y = 0)
export const DEPTH1 = 0.35;                                            // how far toward the vanishing point the back face sits
export const box1 = s => { const u = sweep(U(s, 'one')); return { x: lerp(-5, 5, u), y: lerp(-4.4, 1.6, sweep(frac(2 * U(s, 'one')))) }; };   // across once, up and down twice
export const toward = ([x, y], [vx, vy], k) => [x + (vx - x) * k, y + (vy - y) * k];

// ---------- 3.3 two-point perspective: a box turned corner-first ----------
export const VP2 = [[-9, 0], [9, 0]];                                  // left and right vanishing points
export const EDGE = 2.6;                                               // the front vertical edge's drawn length
export const SIDE = [0.3, 0.3];                                        // how far toward each vanishing point the sides run
export const box2y = s => lerp(-4.4, 1.8, sweep(U(s, 'two')));        // the front edge's bottom: below the horizon, then above it
// where two lines (p1 → p2, p3 → p4) cross
export function cross([x1, y1], [x2, y2], [x3, y3], [x4, y4]) {
  const d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4), a = x1 * y2 - y1 * x2, b = x3 * y4 - y3 * x4;
  return [(a * (x3 - x4) - (x1 - x2) * b) / d, (a * (y3 - y4) - (y1 - y2) * b) / d];
}
export const seen = y0 => y0 + EDGE < 0 ? 'top' : y0 > 0 ? 'bottom' : "không thấy mặt trên cũng không thấy mặt dưới";

// ---------- 3.4 atmospheric perspective: four ridges, nearest to farthest ----------
export const RIDGES = 4;
export const INK = [0.95, 0.6, 0.35, 0.18];                            // how dark each ridge is drawn, nearest first
export const walkerAir = s => sweep(U(s, 'air')) * (RIDGES - 1);       // the tree's place: 0 nearest … 3 farthest
export const inkAt = k => { const i = Math.min(Math.floor(k), RIDGES - 2), f = k - i; return lerp(INK[i], INK[i + 1], f); };
