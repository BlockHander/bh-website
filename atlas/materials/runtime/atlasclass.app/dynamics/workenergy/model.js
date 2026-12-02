// Work and energy: every motion and number in the chapter comes from here. Pure functions, SI units, no three.js.
// Where a body runs along a curved track, its timing is found from its energy: v at each point of the track from
// T + V = E, then dt = ds / v summed along it (timed()), so the figure moves at the speeds the text quotes.

export const RUN = { open: 8, work: 10, ramp: 10, hoist: 10, paths: 9, launch: 12, loop: 10 };
export const STILL = { open: 0.12, work: 0.5, ramp: 0.7, hoist: 0.5, paths: 0.55, launch: 0.3, loop: 0.5 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const sweep = u => (1 - Math.cos(2 * Math.PI * u)) / 2;
export const head = u => smooth(0.04, 0.82, u);
export const G = 9.81;
const rad = d => d * Math.PI / 180;

// a track given as points [[x, y], …] (m), and the speed at each height: returns pos(t) and the time to run it
export function timed(pts, speed) {
  const ts = [0];
  for (let i = 1; i < pts.length; i++) {
    const ds = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]), v = Math.max((speed(pts[i - 1]) + speed(pts[i])) / 2, 0.05);
    ts.push(ts[i - 1] + ds / v);
  }
  const T = ts.at(-1);
  const pos = t => {
    t = Math.min(Math.max(t, 0), T);
    let lo = 0, hi = ts.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (ts[m] <= t) lo = m; else hi = m; }
    const w = (t - ts[lo]) / Math.max(ts[hi] - ts[lo], 1e-9);
    return [pts[lo][0] + (pts[hi][0] - pts[lo][0]) * w, pts[lo][1] + (pts[hi][1] - pts[lo][1]) * w];
  };
  return { T, pos };
}
const sample = (f, a, b, n = 400) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));

// ---------- opener: a pendulum, 2 m long, 1 kg, let go from 60° ----------
export const PEN = { L: 2, m: 1, deg: 60 };
export const PEN_E = PEN.m * G * PEN.L * (1 - Math.cos(rad(PEN.deg)));     // 9.81 J
export const PEN_V = Math.sqrt(2 * PEN_E / PEN.m);                         // 4.43 m/s at the bottom
export const penTh = u => rad(PEN.deg) * Math.cos(2 * Math.PI * u);         // the swing's shape (the energies are exact for each θ)
export const penV = th => PEN.m * G * PEN.L * (1 - Math.cos(th));
export const penT = th => PEN_E - penV(th);

// ---------- 3.1 the work of a spring: k = 500 N/m, stretched from 0.1 m to 0.3 m ----------
export const SPR = { k: 500, s1: 0.1, s2: 0.3 };
export const U_SPR = -0.5 * SPR.k * (SPR.s2 ** 2 - SPR.s1 ** 2);           // −20 J: done by the spring on the block
// a constant force for comparison: 40 N pulling at 30° over 3 m
export const CF = { F: 40, deg: 30, d: 3 };
export const U_CF = CF.F * Math.cos(rad(CF.deg)) * CF.d;                     // 103.9 J
export const sprS = u => SPR.s1 + (SPR.s2 - SPR.s1) * sweep(u);               // the figure stretches it and lets it back

// ---------- 3.2 work and energy on the ramp of chapter 2: 10 kg, 30°, μk = 0.2, 5 m from rest ----------
export const RAMP = { m: 10, deg: 30, mu: 0.2, d: 5 };
export const R_SIN = Math.sin(rad(RAMP.deg)), R_COS = Math.cos(rad(RAMP.deg));
export const U_W = RAMP.m * G * R_SIN * RAMP.d;                              // +245.25 J
export const U_F = -RAMP.mu * RAMP.m * G * R_COS * RAMP.d;                   // −84.96 J
export const T_END = U_W + U_F;                                              // 160.29 J
export const V_END = Math.sqrt(2 * T_END / RAMP.m);                          // 5.66 m/s, as chapter 2 found with ΣF = ma
export const rampS = u => RAMP.d * head(u) ** 2;                             // constant acceleration: s ∝ t²

// ---------- 3.3 power: a hoist lifts 500 kg at a steady 2 m/s; the motor is 80% efficient ----------
export const HOIST = { m: 500, v: 2, eff: 0.8 };
export const P_OUT = HOIST.m * G * HOIST.v;                                  // 9810 W
export const P_IN = P_OUT / HOIST.eff;                                       // 12.26 kW
export const hoistY = u => 4 * head(u);                                      // the crate's rise in the figure (m)
// a car at 25 m/s against 600 N of drag and rolling resistance
export const CAR = { F: 600, v: 25 };
export const P_CAR = CAR.F * CAR.v;                                          // 15 kW

// ---------- 3.4 a conservative force: two frictionless tracks from 3 m down to 0, a straight one and a curved one ----------
export const DROP = { h: 3, w: 4 };
const lineTrack = sample(s => [DROP.w * s, DROP.h * (1 - s)], 0, 1);
// a cycloid through the same two points steepens the start, so it gets there first (the brachistochrone's shape)
const cyc = (() => { let a = 1; for (let i = 0; i < 60; i++) { const f = th => (th - Math.sin(th)) / (1 - Math.cos(th)) - DROP.w / DROP.h; let lo = 0.1, hi = 2 * Math.PI - 0.01; for (let j = 0; j < 60; j++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } a = lo; } return { th: a, r: DROP.h / (1 - Math.cos(a)) }; })();
const cycTrack = sample(th => [cyc.r * (th - Math.sin(th)), DROP.h - cyc.r * (1 - Math.cos(th))], 1e-3, cyc.th);
export const dropV = ([, y]) => Math.sqrt(Math.max(2 * G * (DROP.h - y), 0));
export const LINE = timed(lineTrack, dropV), CYC = timed(cycTrack, dropV);
export const LINE_PTS = lineTrack, CYC_PTS = cycTrack;
export const V_DROP = Math.sqrt(2 * G * DROP.h);                             // 7.67 m/s at the bottom, either way
export const pathsT = u => Math.max(LINE.T, CYC.T) * 1.12 * head(u);

// ---------- 3.5 a spring launcher: k = 2000 N/m compressed 0.2 m fires a 0.5 kg block up a frictionless track ----------
export const LAU = { k: 2000, x: 0.2, m: 0.5 };
export const LAU_E = 0.5 * LAU.k * LAU.x ** 2;                               // 40 J
export const LAU_H = LAU_E / (LAU.m * G);                                    // 8.155 m: as high as it can go
export const LAU_V0 = Math.sqrt(2 * LAU_E / LAU.m);                          // 12.65 m/s as it leaves the spring
export const LAU_Y = 3;
export const LAU_VY = Math.sqrt(2 * (LAU_E - LAU.m * G * LAU_Y) / LAU.m);    // 10.06 m/s at 3 m up
// the track: flat for 2.5 m after the spring, then a curve y = (x − 2.5)²/2.5 up to the turning height
export const trackY = x => x < 2.5 ? 0 : (x - 2.5) ** 2 / 2.5;
const xTop = 2.5 + Math.sqrt(2.5 * LAU_H * 0.995);
export const LAU_PTS = sample(x => [x, trackY(x)], -LAU.x, xTop, 600);
export const lauV = ([x, y]) => Math.sqrt(Math.max(2 * (LAU_E - 0.5 * LAU.k * Math.max(-x, 0) ** 2 - LAU.m * G * y) / LAU.m, 0));
export const LAUNCH = timed(LAU_PTS, lauV);
// up and back: the run is the climb, a pause, and the slide back to the spring
export const lauPos = u => LAUNCH.pos(LAUNCH.T * (u < 0.5 ? Math.min(u / 0.46, 1) : Math.max(1 - (u - 0.52) / 0.46, 0)));

// ---------- 3.6 a loop: radius 2 m, frictionless; the least height that gets a ball round is 2.5R ----------
export const LOOP = { R: 2, m: 1 };
export const H_MIN = 2.5 * LOOP.R;                                           // 5 m
export const V_TOP = Math.sqrt(G * LOOP.R);                                  // 4.43 m/s at the top
export const V_BOT = Math.sqrt(2 * G * H_MIN);                               // 9.90 m/s at the bottom
export const N_BOT = LOOP.m * V_BOT ** 2 / LOOP.R + LOOP.m * G;              // 6mg = 58.86 N
// the track: a ramp down from (−6, 5) to (0, 0), the loop centered at (0, R) entered at the bottom, then on to the right
const ramp = sample(s => { const x = -6 + 6 * s; return [x, H_MIN * (1 - s) ** 2]; }, 0.002, 1, 200);
const circle = sample(a => [LOOP.R * Math.sin(a), LOOP.R - LOOP.R * Math.cos(a)], 0, 2 * Math.PI, 300);
const exit = sample(x => [x, 0], 0, 4, 40);
export const LOOP_PTS = [...ramp, ...circle.slice(1), ...exit.slice(1)];
export const loopV = ([, y]) => Math.sqrt(Math.max(2 * G * (H_MIN - y), 0));
export const LOOPT = timed(LOOP_PTS, loopV);
export const loopPos = u => LOOPT.pos(LOOPT.T * Math.min(u / 0.9, 1));
