// Food webs and the cycle of matter model (NGSS 5-LS1-1, 5-PS3-1, 5-LS2-1): every number the pages quote and the
// figure draws. Pure functions of the clock (seconds); each scene loops on RUN and everything that moves has a period
// that divides it. Real data carry their source; made-up examples are marked made-up.
export const RUN = 12;                            // seconds
export const STILL = 8.4;                         // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- 9.1 plants are built from air and water (5-LS1-1): van Helmont's willow ----------
// Jan Baptist van Helmont, Ortus Medicinae (1648): a 5 lb willow planted in 200 lb of dried soil, given only rain
// water for 5 years, weighed about 169 lb (169 lb 3 oz); the dried soil had lost only about 2 oz
export const WILLOW = { start: 5, end: 169, soil: 200, lostOz: 2, years: 5 };
export const GAIN = WILLOW.end - WILLOW.start;                         // 164 lb
export const OZ_PER_LB = 16;
export const grow = c => hold(U(c), 0.05, 0.8, 0.9, 0.98);           // 0: planted, 1: five years on
export const year = c => Math.round(WILLOW.years * grow(c));

// ---------- 9.2 energy from the Sun (5-PS3-1): a food chain ----------
export const CHAIN = ["Sol", 'grass', 'rabbit', 'fox'];
// about a tenth of the energy at one step is passed to the next (a rule of thumb, after Lindeman 1942); the
// starting amount is made-up
export const START = 1000, TENTH = 10;
export const ENERGY = [START, START / TENTH, START / TENTH ** 2];      // grass, rabbit, fox: 1000, 100, 10 units
export const along = c => U(c) * 3;                                    // 0 → 3: which link the energy is on

// ---------- 9.3 a food web ----------
// arrows point from the food to the eater. Every link is a real diet: grasshoppers, rabbits and mice eat grass; mice
// eat acorns and insects; snakes eat mice; owls (great horned) eat mice, rabbits and snakes; red foxes eat mice and rabbits
export const NODES = { grass: 'producer', oak: 'producer', grasshopper: 'consumer', rabbit: 'consumer', mouse: 'consumer', snake: 'consumer', owl: 'consumer', fox: 'consumer' };
export const EATS = [['grass', 'grasshopper'], ['grass', 'rabbit'], ['grass', 'mouse'], ['oak', 'mouse'], ['grasshopper', 'mouse'],
  ['mouse', 'snake'], ['mouse', 'owl'], ['mouse', 'fox'], ['rabbit', 'fox'], ['rabbit', 'owl'], ['snake', 'owl']];
export const eatenBy = x => EATS.filter(([f]) => f === x).map(([, e]) => e);
export const foodOf = x => EATS.filter(([, e]) => e === x).map(([f]) => f);
export const PATH3 = ['grass', 'mouse', 'snake', 'owl'];                // the trip the red dot takes
export const step3 = c => U(c) * (PATH3.length - 1);

// ---------- 9.4 decomposers and the cycle of matter (5-LS2-1) ----------
export const CYCLE = ['plant', 'animal', "hojas muertas y excrementos", 'decomposers', 'soil'];
export const around = c => U(c);                                        // once around the loop each run
export const stage4 = c => CYCLE[Math.floor(U(c) * CYCLE.length) % CYCLE.length];
