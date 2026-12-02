// Energy model (NGSS 4-PS3-1 to 4-PS3-4 and 4-ESS3-1, with 3-5-ETS1 engineering design): every number the pages
// quote and the figure draws. Pure functions of the clock (seconds); each scene loops on RUN and everything that moves
// has a period that divides it. Made-up examples (the ramp test, the energy units, the fan designs) are marked so;
// real data carry their source.
export const RUN = 12;                            // seconds
export const STILL = 7.6;                         // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- opener and 4.1 speed and energy: a ball let go higher up a ramp moves faster and pushes a cup farther ----------
// a class's ramp test (made up): [release height in cm, how far the cup slid in cm]; the slide grows in step with the height
export const RAMP_TEST = [[10, 6], [20, 12], [30, 18]];
export const PER10 = RAMP_TEST[0][1];             // 6 cm more slide for every 10 cm more height
export const LOW = RAMP_TEST[0], HIGH = RAMP_TEST[2];
// the figure: heights in world units (1 unit = 10 cm), a ramp 4 units long across, the cup 2 units past its foot
export const G = 9.8, SLOW = 0.35, RUN_X = 4, FLAT = 2, R = 0.3;
export const START = 1.0;                         // seconds into the run the balls are let go
// one lane: where the ball and the cup are at clock c, for a ramp of height h (world units) and a cup slide d (units)
export function lane(c, h, d) {
  const t = Math.max(0, (U(c) * RUN - START) * SLOW), L = Math.hypot(RUN_X, h), sin = h / L, a = G * sin;
  const tb = Math.sqrt(2 * L / a), v = a * tb;                  // time to the foot, and speed there (no friction on the ramp)
  const out = { v: 0, s: 0, cup: 0, x: 0, y: h, hit: false };
  if (t < tb) { const s = 0.5 * a * t * t; out.s = s; out.x = s / L * RUN_X; out.y = h - s * sin; out.v = a * t; return out; }
  const tf = (FLAT - R) / v;                                    // rolling along the floor to the cup
  if (t < tb + tf) { out.x = RUN_X + v * (t - tb); out.y = 0; out.v = v; return out; }
  // the ball stops at the cup and the cup slides d, slowing evenly
  const T = 2 * d / v, k = Math.min(1, (t - tb - tf) / T);
  out.x = RUN_X + FLAT - R; out.y = 0; out.hit = true; out.cup = d * (1 - (1 - k) ** 2); out.v = v * (1 - k); return out;
}
export const speedAtFoot = h => Math.sqrt(2 * G * h);           // how fast it would be going at the foot (world units)

// ---------- 4.2 a collision: a rolling ball hits a still one ----------
// made-up energy units: the moving ball has 10; after the hit the other ball moves off with 9, and 1 became sound and heat
export const E_BEFORE = 10, E_AFTER = 9, E_LOST = E_BEFORE - E_AFTER;
export const VA = 1.2;                                           // world units per second, made up for the figure
export const VB = VA * Math.sqrt(E_AFTER / E_BEFORE);           // motion energy goes as speed squared
export const HIT = 0.4;                                          // the moment in the run the balls meet
export const crash = c => { const u = U(c), t = (u - HIT) * RUN;
  return t < 0 ? { a: VA * t, b: 0, hit: false, since: t } : { a: 0, b: VB * t, hit: true, since: t }; };
export const bars2 = c => { const s = crash(c).since; return s < 0 ? [E_BEFORE, 0, 0] : [0, E_AFTER, E_LOST]; };

// ---------- 4.3 a circuit: a closed loop lights the bulb ----------
export const closed = c => hold(U(c), 0.15, 0.22, 0.7, 0.77);   // the switch: 0 open, 1 closed
export const isOn = c => closed(c) > 0.98;
export const LOOPS = 3;                                          // trips around the loop a charge marker makes per run

// ---------- 4.4 designing a solar fan (made up) ----------
// criteria: the fan turns at least 60 times a minute in sunlight; constraint: the panel costs no more than $10
export const NEED = { turns: 60, cost: 10 };
export const DESIGNS = [['A', "panel kecil", 40, 4], ['B', "panel sederhana", 90, 7], ['C', "panel besar", 150, 12]];   // [name, panel, turns a minute, $]
export const meets = ([, , turns, cost]) => turns >= NEED.turns && cost <= NEED.cost;
export const BEST = DESIGNS.find(meets)[0];       // 'B'
export const SPINS = 6;                           // fan turns per run in the figure (it must close on the run)

// ---------- 4.5 energy resources ----------
// U.S. primary energy consumption by source, 2023 (EIA, "U.S. energy facts explained"), percent, rounded
export const SOURCES = [
  { key: 'oil', name: "petroleum (minyak)", pct: 38, kind: 'nonrenewable' },
  { key: 'gas', name: "gas asli", pct: 36, kind: 'nonrenewable' },
  { key: 'coal', name: 'coal', pct: 9, kind: 'nonrenewable' },
  { key: 'nuclear', name: 'nuclear', pct: 9, kind: 'nonrenewable' },
  { key: 'renew', name: "boleh diperbaharui (angin, air, matahari, kayu, biobahan api)", pct: 9, kind: 'renewable' },
];
export const FOSSIL = SOURCES.slice(0, 3).reduce((s, x) => s + x.pct, 0);   // 83%
export const fill = c => smooth(0.05, 0.55, U(c)) * (1 - smooth(0.92, 1, U(c)));
