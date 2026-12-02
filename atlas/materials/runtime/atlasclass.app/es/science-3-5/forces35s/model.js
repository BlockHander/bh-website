// Forces and magnets model (NGSS 3-PS2-1 to 3-PS2-4, with 3-5-ETS1 engineering design): every number the pages quote
// and the figure draws. Pure functions of the clock (seconds); each scene loops on RUN and everything that moves has a
// period that divides it. Made-up examples (the class test, the latch designs) are marked hypothetical.
export const RUN = 12;                            // seconds
export const STILL = 7.2;                         // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
// out and back within a run: 0 until a, up to 1 by b, held, back to 0 from c to d
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- opener and 1.2 a tug of war: 4 against 4 (balanced), then a fifth joins one side (unbalanced) ----------
// every child pulls just as hard, so a team's pull is its number of children
export const LEFT = 4, RIGHT = 4, JOIN = 1;
export const RIGHT2 = RIGHT + JOIN;
export const joined = c => smooth(0.36, 0.42, U(c)) * (1 - smooth(0.88, 0.92, U(c)));     // the fifth child: 0 away, 1 pulling
export const SHIFT = 1.6;                                                                   // how far the rope slides (m)
export const shift = c => SHIFT * smooth(0.45, 0.82, U(c)) * (1 - smooth(0.9, 0.99, U(c)));
export const pullsAt = c => [LEFT, joined(c) > 0.5 ? RIGHT2 : RIGHT];                       // [left team, right team]

// ---------- 1.1 a push changes a ball's direction ----------
// the ball rolls along x at a steady speed, a push from the side at x = 0 turns it 45°, and it rolls on
export const TURN = 45;                           // degrees
export const SPEED = 1.2;                         // m/s, made up for the figure
export const KICK = 0.42;                         // the moment in the run the push comes
export const ball1 = c => { const u = U(c), t = (u - KICK) * RUN; return t < 0 ? [SPEED * t, 0] : [SPEED * t * Math.cos(TURN * Math.PI / 180), -SPEED * t * Math.sin(TURN * Math.PI / 180)]; };
export const pushing = c => { const u = U(c); return u > KICK - 0.04 && u < KICK + 0.03; };

// ---------- 1.3 a swing: motion in a pattern ----------
// a pendulum 1 m long swings back and forth once every 2π√(L/g) ≈ 2.0 s, and keeps that beat until it slows down
export const LEN = 1, G = 9.8;
export const PERIOD_EXACT = 2 * Math.PI * Math.sqrt(LEN / G);   // 2.007 s
export const PERIOD = Math.round(PERIOD_EXACT);                 // 2 s, the beat the figure keeps (it divides RUN)
export const SWINGS = RUN / PERIOD;                             // 6 round trips in a run
export const AMP = 30;                                          // degrees out from straight down
export const angle = c => AMP * Math.cos(2 * Math.PI * c / PERIOD);
export const swingsDone = c => Math.floor(U(c) * SWINGS);
export const PREDICT_N = 10, PREDICT_T = PREDICT_N * PERIOD;    // 10 swings take about 20 s

// ---------- 1.4 magnets ----------
// the right magnet slides in (opposite poles facing: attract), is turned around (same poles facing: repel), and back
export const GAP_FAR = 2.4, GAP_NEAR = 0.04;      // m in the figure
export const turned = c => hold(U(c), 0.4, 0.5, 0.82, 0.94);    // 0: S faces the left magnet's N, 1: N faces N
export const gap = c => { const u = U(c);
  if (u < 0.4) return GAP_FAR + (GAP_NEAR - GAP_FAR) * smooth(0.06, 0.32, u);          // pulled in
  if (u < 0.82) return GAP_NEAR + (GAP_FAR - GAP_NEAR) * smooth(0.52, 0.72, u);        // pushed away once turned
  return GAP_FAR; };
export const attracts = c => turned(c) < 0.5;
// a class tests a magnet through gaps of paper (hypothetical): how many paper clips it still holds
export const CLIPS = [[1, 6], [2, 3], [3, 1], [4, 0]];           // [gap in cm, clips held]

// ---------- 1.5 designing a door latch (hypothetical) ----------
// criteria: holds the door shut (it must hold at least 5 clips) and a child can open it (no more than 12);
// constraint: costs no more than $3
export const NEED = { min: 5, max: 12, cost: 3 };
export const DESIGNS = [['A', "imán redondo pequeño", 2, 1], ['B', "imán de tira plana", 8, 2], ['C', "imán de bloque grande", 20, 5]];   // [name, magnet, clips held, $]
export const meets = ([, , clips, cost]) => clips >= NEED.min && clips <= NEED.max && cost <= NEED.cost;
export const BEST = DESIGNS.find(meets)[0];       // 'B'
export const doorOpen = c => 1 - hold(U(c), 0.08, 0.4, 0.66, 0.92);   // 1: swung open, 0: shut on the latch
export const DOOR_DEG = 75;
