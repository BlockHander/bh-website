// Interactions among the branches: every number the pages quote and the figure draws. Real numbers carry their
// source; votes, districts and voters drawn to explain an idea are hypothetical and the pages say so. Each scene reads
// one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const STILL = { ch: 13, bill: 13.6, budget: 9.5, dist: 3.5, desk: 4.2, routes: 5.2, pulpit: 7.4, review: 10.6, courts: 15.8, tri: 2.2, rules: 9.4, checks: 3.1 };
export const RUN = { ch: 16, bill: 16, budget: 12, dist: 21, desk: 24, routes: 12, pulpit: 10, review: 16, courts: 18, tri: 12, rules: 16, checks: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const uOf = (s, key) => frac(clk(s, key) / RUN[key]);
let seed = 1789;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const shuffle = n => { const p = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } return p; };

// ---------- 2.1 the two chambers (Constitution Art. I; House size fixed by law at 435; 2020 census) ----------
export const HOUSE = { seats: 435, term: 2, age: 25, cit: 7, perSeat: 761169 };   // census.gov: average district after 2020
export const SENATE = { seats: 100, term: 6, age: 30, cit: 9, cloture: 60 };
export const majority = n => Math.floor(n / 2) + 1;              // of those voting, when all vote
export const twoThirds = n => Math.ceil(n * 2 / 3);
// two hypothetical roll calls: a bill (mode 0), and a vote to override a veto (mode 1)
export const VOTES = [{ house: 232, senate: 57 }, { house: 301, senate: 62 }];
// the roll is called in a shuffled order; each vote's yeas are a fixed set of seats
export const ROLL = [HOUSE.seats, SENATE.seats].map(n => ({ order: shuffle(n), yea: VOTES.map(v => new Set(shuffle(n).slice(0, n === HOUSE.seats ? v.house : v.senate))) }));
// how far the roll call has gone (0 → 1) at u of the run; seats sink back at the end
export const CALL = { a: 0.05, b: 0.6, hold: 0.88 };
export const called = u => smooth(CALL.a, CALL.b, u) * (u < CALL.hold ? 1 : 1 - smooth(CALL.hold, 0.98, u));
export function tally(k, m, u) {      // k: 0 House, 1 Senate; m: which vote
  const R = ROLL[k], n = R.order.length, c = Math.round(n * called(u));
  let y = 0; for (let i = 0; i < c; i++) if (R.yea[m].has(R.order[i])) y++;
  return { yea: y, nay: c - y, done: c === n };
}

// ---------- 2.2 the funnel: bills of the 118th Congress (2023–24) ----------
// Résumé of Congressional Activity, Congressional Record Daily Digest (1st and 2nd sessions): bills introduced
// 3,555 + 6,903 (2023) and 2,091 + 3,653 (2024); bills reported by a committee 223 + 274 and 324 + 69 + 1 + 557;
// House bills passed by the House 186 + 474 and Senate bills passed by the Senate 84 + 191. Public laws: 118-1 to
// 118-274 (govinfo). A bill can skip a stage (many House bills pass under suspension with no report), so these are
// counts at each stage, not one cohort's path.
export const BILLS = [
  { n: 3555 + 6903 + 2091 + 3653, name: "diajukan", short: 'introduced' },
  { n: 223 + 274 + 324 + 69 + 1 + 557, name: "dilaporkan oleh komite", short: "dilaporkan oleh<br>sebuah komite" },
  { n: 186 + 474 + 84 + 191, name: "disahkan oleh majelis tempat RUU itu diajukan", short: "lolos di<br>kamar pertama" },
  { n: 274, name: "menjadi undang-undang", short: "menjadi undang-undang" },
];
export const PER = 100;                                           // bills per block
export const BLOCKS = BILLS.map(b => Math.round(b.n / PER));
export const lawShare = BILLS[3].n / BILLS[0].n;
// when each stage's blocks arrive (fractions of the run)
export const STAGE = [[0.03, 0.32], [0.36, 0.48], [0.52, 0.62], [0.66, 0.74]];
export const SINK = [0.9, 0.99];

// ---------- 2.2 the power of the purse: federal outlays, fiscal year 2024 (CBO, March 2025) ----------
export const OUTLAYS = { total: 6.8, mandatory: 4.1, discretionary: 1.8, interest: 0.881 };   // $ trillions
export const PLATE = 0.1;                                         // $ trillions per plate
export const PLATES_N = { mandatory: Math.round(OUTLAYS.mandatory / PLATE), discretionary: Math.round(OUTLAYS.discretionary / PLATE), interest: Math.round(OUTLAYS.interest / PLATE) };
export const share = k => OUTLAYS[k] / (OUTLAYS.mandatory + OUTLAYS.discretionary + OUTLAYS.interest);   // of the parts' sum, so the rounded parts' shares round to 60/27/13 like the actual $6.75T
export const APPROP = { bills: 12 };                              // regular appropriations bills a year

// ---------- 2.3 the same voters, different lines (hypothetical: 50 voters, 5 seats) ----------
export const GRID = { cols: 10, rows: 5 };
export const CELLS = Array.from({ length: GRID.rows * GRID.cols }, (_, i) => ({ r: Math.floor(i / GRID.cols), c: i % GRID.cols }));
// partisan pages: red party voters fill the four left columns (20 of 50, 40%)
export const RED = CELLS.map(({ c }) => c < 4);
// the legal page: red marks a racial minority group (10 of 50), along a diagonal and two elsewhere
const SNAKE = [[4, 0], [4, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [1, 4], [0, 4], [0, 5]];
const inSnake = (r, c) => SNAKE.some(([a, b]) => a === r && b === c);
export const MINOR = CELLS.map(({ r, c }) => (inSnake(r, c) && !(r === 0 && c === 5) && !(r === 1 && c === 4)) || (r === 0 && c === 8) || (r === 4 && c === 7) || (r === 2 && c === 6) || (r === 3 && c === 9));
// each plan gives every cell (r, c) its district 0–4
const plan = f => CELLS.map(({ r, c }) => f(r, c));
export const PLANS = [
  { key: 'even', name: "distrik yang kompak", d: plan((r, c) => Math.floor(c / 2)) },
  { key: 'crack', name: "cracking: suara merah terpecah ke setiap distrik", d: plan(r => r) },
  { key: 'pack', name: "packing: suara biru dipadatkan ke dua distrik", d: plan((r, c) => c >= 8 ? 0 : c >= 6 ? 1 : (r === 0 || (r === 1 && c <= 3)) ? 2 : (r === 4 || (r === 3 && c >= 2)) ? 4 : 3) },
  { key: 'malap', name: "distrik tidak setara: 20, 14, 8, 5, dan 3 pemilih", d: plan((r, c) => c <= 3 ? 0 : c <= 5 || (c === 6 && r <= 3) ? 1 : (c === 6 || c === 7 || (c === 8 && r <= 1)) ? 2 : (c === 8 || (c === 9 && r >= 3)) ? 3 : 4) },
  { key: 'equal', name: "distrik yang setara: satu orang, satu suara", d: plan((r, c) => Math.floor(c / 2)) },
  { key: 'race', name: "setara, tetapi satu distrik digambar berdasarkan ras", d: plan((r, c) => inSnake(r, c) ? 0 : (r + c <= 3 && !inSnake(r, c)) ? 1 : c >= 8 ? 2 : c >= 6 ? 3 : 4) },
];
export const SETS = [[0, 1, 2], [3, 4, 5]];                       // partisan pages, legal page
const group = (p, mark) => [0, 1, 2, 3, 4].map(k => { const ids = CELLS.map((_, i) => i).filter(i => PLANS[p].d[i] === k); return { size: ids.length, red: ids.filter(i => mark[i]).length }; });
export const DISTRICTS = PLANS.map((_, p) => group(p, p < 3 ? RED : MINOR));
export const seatsRed = p => DISTRICTS[p].filter(g => g.red * 2 > g.size).length;
export const weight = (p, k) => 10 / DISTRICTS[p][k].size;      // a vote's weight against an equal 10-voter district
// which plan shows at u, and how far the change to the next has gone
export const distAt = (u, set) => { const t = u * 3, k = Math.floor(t) % 3, v = smooth(0.82, 1, t - Math.floor(t)); return { p: SETS[set][k], q: SETS[set][(k + 1) % 3], v, k }; };

// ---------- 2.4 a bill on the president's desk: four endings (Art. I, §7) ----------
export const DESK = { days: 10 };                                 // ten days, Sundays excepted
export const CASES = [
  { key: 'sign', name: "ditandatangani: menjadi undang-undang" },
  { key: 'veto', name: "diveto: dikembalikan ke Kongres beserta keberatan" },
  { key: 'wait', name: "sepuluh hari, Kongres bersidang: menjadi undang-undang tanpa tanda tangan" },
  { key: 'pocket', name: "sepuluh hari, Kongres menunda sidang: pocket veto" },
];
export const deskAt = u => { const t = u * 4, k = Math.floor(t) % 4; return { k, v: t - Math.floor(t) }; };

// ---------- 2.5 overrides: two-thirds of each chamber, of those present and voting ----------
export const OVR = { house: twoThirds(HOUSE.seats), senate: twoThirds(SENATE.seats) };

// ---------- 2.6–2.7 the president's routes, and going public ----------
export const TREATY = twoThirds(SENATE.seats);                     // senators, when all 100 vote
export const AMEND22 = { year: 1951, terms: 2, years: 10 };
export const PUBLIC = { n: 84, ring: [0.04, 0.5] };              // the crowd; when the ring spreads

// ---------- 2.8 judicial review; 2.9 the courts ----------
export const LAWS = [
  { name: "sebuah undang-undang", fits: true }, { name: "sebuah undang-undang", fits: true },
  { name: "Judiciary Act of 1789, §13", fits: false }, { name: "sebuah undang-undang", fits: true },
];
export const reviewAt = u => { const t = u * LAWS.length, k = Math.floor(t) % LAWS.length; return { k, v: t - Math.floor(t) }; };
export const COURTS = { district: 94, appeals: 13, regional: 12, justices: 9, cert: 4 };   // uscourts.gov
export const DECISION = { majority: 6, dissent: 3 };              // a hypothetical 6–3 decision
export const CASE = { rise1: [0.08, 0.22], rise2: [0.32, 0.46], cert: [0.52, 0.66], vote: [0.7, 0.84], reset: [0.94, 1] };

// ---------- 2.12–2.14 the bureaucracy ----------
export const DEPTS = 15;                                          // executive departments
export const COMMENTS = 24;                                       // comments drawn arriving on a proposed rule
export const RULE = [[0.02, 0.14], [0.16, 0.28], [0.3, 0.38], [0.4, 0.6], [0.62, 0.72], [0.74, 0.86]];   // the six steps
