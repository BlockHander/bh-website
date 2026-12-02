// Political participation: every number the pages quote and the figure draws. Real data carry their source in a
// comment (and on the page); worked examples that are made up are named hypothetical where the pages use them.
// Each scene reads one clock (seconds) through a run that every moving thing divides; with reduced motion each holds
// its own still moment (STILL).

export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const frac = (c, run) => ((c % run) + run) % run / run;
export const STILL = { ec: 19, steps: 15.5, models: 3.4, turnout: 12, link: 2.2, realign: 20.5, smd: 13, groups: 1.5, house: 11, money: 3.1, media: 2.6 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
const sum = a => a.reduce((x, y) => x + y, 0);

// ---------- 5.8 the Electoral College: 2020-census apportionment, used in 2024 and 2028 (archives.gov/electoral-college/allocation) ----------
export const EV = { AL: 9, AK: 3, AZ: 11, AR: 6, CA: 54, CO: 10, CT: 7, DE: 3, DC: 3, FL: 30, GA: 16, HI: 4, ID: 4, IL: 19, IN: 11, IA: 6,
  KS: 6, KY: 8, LA: 8, ME: 4, MD: 10, MA: 11, MI: 15, MN: 10, MS: 6, MO: 10, MT: 4, NE: 5, NV: 6, NH: 4, NJ: 14, NM: 5, NY: 28, NC: 16,
  ND: 3, OH: 17, OK: 7, OR: 8, PA: 19, RI: 4, SC: 9, SD: 3, TN: 11, TX: 40, UT: 6, VT: 3, VA: 13, WA: 12, WV: 4, WI: 10, WY: 3 };
export const EV_TOTAL = sum(Object.values(EV));            // 538: 435 House seats + 100 senators + 3 for DC (23rd Amendment)
export const EV_WIN = Math.floor(EV_TOTAL / 2) + 1;        // 270, a majority
export const HOUSE = 435, SENATE = 100, DC_EV = 3;
// the 2024 result (archives.gov/electoral-college/2024: 312 to 226). Maine and Nebraska split by district.
const D24 = ['CA', 'CO', 'CT', 'DE', 'DC', 'HI', 'IL', 'MD', 'MA', 'MN', 'NH', 'NJ', 'NM', 'NY', 'OR', 'RI', 'VT', 'VA', 'WA'];
export const UNITS = [
  ...Object.entries(EV).filter(([s]) => s !== 'ME' && s !== 'NE').map(([s, n]) => ({ s, n, w: D24.includes(s) ? 'D' : 'R' })),
  { s: 'ME', n: 3, w: 'D' }, { s: 'ME-2', n: 1, w: 'R' }, { s: 'NE', n: 4, w: 'R' }, { s: 'NE-2', n: 1, w: 'D' },
].sort((a, b) => b.n - a.n || a.s.localeCompare(b.s));
export const EV_R = sum(UNITS.filter(u => u.w === 'R').map(u => u.n)), EV_D = sum(UNITS.filter(u => u.w === 'D').map(u => u.n));
// states that award their electors winner-take-all: all but Maine and Nebraska
export const WTA = Object.keys(EV).filter(s => s !== 'ME' && s !== 'NE' && s !== 'DC').length;
// the run: one unit lands every EC.each seconds, largest first, then the stacks rest and fade
export const EC = { each: 0.3, rest: 6 };
EC.run = UNITS.length * EC.each + EC.rest;
// how far unit i has fallen at clock c (0 not yet, 1 landed), and how many electors each stack holds
export const ecFall = (c, i) => smooth(i * EC.each, i * EC.each + 0.55, c % EC.run);
export const ecTally = c => { let R = 0, D = 0; UNITS.forEach((u, i) => { if (ecFall(c, i) > 0.98) u.w === 'R' ? R += u.n : D += u.n; }); return { R, D }; };

// ---------- 5.1 the electorate widened: who may vote, step by step (constitution.congress.gov, archives.gov) ----------
export const STEPS = [
  { yr: 1789, k: "Constitución", who: "los estados fijan las reglas" },
  { yr: 1870, k: '15th', who: "no por raza" },
  { yr: 1913, k: '17th', who: "los votantes eligen a los senadores" },
  { yr: 1920, k: '19th', who: "no por sexo" },
  { yr: 1964, k: '24th', who: "sin impuesto electoral" },
  { yr: 1965, k: 'VRA', who: "aplicada en el Sur" },
  { yr: 1971, k: '26th', who: "18 años" },
];
export const STEP = { each: 2.2, rest: 4 };
STEP.run = STEPS.length * STEP.each + STEP.rest;
export const stepAt = c => { const t = c % STEP.run; return Math.min(t / STEP.each, STEPS.length); };   // 0 → 7, fractional

// ---------- 5.1 models of voting behavior: one ballot, four reasons ----------
export const MODELS = [
  { k: "elección racional", how: "lo que es mejor para mí" },
  { k: 'retrospective', how: "¿cómo les fue?" },
  { k: 'prospective', how: "¿qué harán?" },
  { k: 'straight-ticket', how: "mi partido, todos los cargos" },
];
export const MOD = { each: 4.5 };
MOD.run = MODELS.length * MOD.each;
export const modAt = c => { const t = c % MOD.run; return { k: Math.floor(t / MOD.each), u: (t % MOD.each) / MOD.each }; };

// ---------- 5.2 turnout of the voting-eligible population (University of Florida Election Lab, national VEP, v1.4, 2026) ----------
export const VEP = [[1980, 54.2], [1982, 42.0], [1984, 55.2], [1986, 38.1], [1988, 52.8], [1990, 38.4], [1992, 58.1], [1994, 41.1], [1996, 51.7],
  [1998, 38.1], [2000, 54.2], [2002, 39.5], [2004, 60.1], [2006, 40.4], [2008, 61.6], [2010, 41.0], [2012, 58.6], [2014, 36.7], [2016, 60.1],
  [2018, 50.0], [2020, 66.4], [2022, 46.1], [2024, 64.3]].map(([y, v]) => ({ y, v, pres: y % 4 === 0 }));
export const avg = pres => sum(VEP.filter(e => e.pres === pres).map(e => e.v)) / VEP.filter(e => e.pres === pres).length;
export const VEP_PRES = avg(true), VEP_MID = avg(false);
export const VEP_2020 = VEP.find(e => e.y === 2020).v, VEP_2022 = VEP.find(e => e.y === 2022).v, VEP_2024 = VEP.find(e => e.y === 2024).v, VEP_2018 = VEP.find(e => e.y === 2018).v, VEP_2014 = VEP.find(e => e.y === 2014).v;
// citizens who reported voting in November 2024, by age (Census Bureau, CPS Voting and Registration Supplement, Table 1)
export const AGE = [['18–24', 47.7], ['25–34', 56.8], ['35–44', 63.7], ['45–54', 68.7], ['55–64', 71.1], ['65–74', 75.2], ['75+', 74.0]];
export const CPS_ALL = 65.3, CPS_REG = 73.6;
export const TURN = { each: 0.45, rest: 5 };
TURN.run = VEP.length * TURN.each + TURN.rest;
export const turnK = c => Math.min((c % TURN.run) / TURN.each, VEP.length);      // how many bars have risen

// ---------- 5.3 linkage institutions: the four channels between people and government ----------
export const LINKS = ['elections', "partidos políticos", "grupos de interés", "los medios de comunicación"];
export const LINK = { run: 8, n: 5 };                         // tokens per channel, rising through it once per run

// ---------- 5.4 critical elections and the party systems (the standard political-science periodization) ----------
export const ERAS = [   // a: the left platform (the Jeffersonian line, then the Democrats), b: the right
  { yr: 1800, sys: "Primero", a: 'Democratic-Republicans', b: "Federalistas" },
  { yr: 1828, sys: "Segundo", a: "Demócratas", b: "Whigs" },
  { yr: 1860, sys: "Tercero", a: "Demócratas", b: "Republicanos" },
  { yr: 1896, sys: "Cuarto", a: "Demócratas", b: "Republicanos" },
  { yr: 1932, sys: "Quinto (New Deal)", a: "Demócratas", b: "Republicanos" },
  { yr: 1968, sys: "Sexto (en disputa)", a: "Demócratas", b: "Republicanos" },
];
export const REAL = { each: 3.6, rest: 3, n: 24 };
REAL.run = ERAS.length * REAL.each + REAL.rest;
// which side each of n voters is on in each era: 0 the left party, 1 the right, 2 independent. At each critical election
// enough voters cross over (and one the other way) to reach that era's counts; in the last some leave both. Seeded.
// left-party, right-party and independent counts in each era: the majority flips at the realignments
export const COUNTS = [[15, 9, 0], [14, 10, 0], [9, 15, 0], [8, 16, 0], [16, 8, 0], [12, 7, 5]];
export const SIDES = (() => {
  let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const pickFrom = (cur, side, k) => { const out = new Set(), ids = cur.map((v, i) => v === side ? i : -1).filter(i => i >= 0); while (out.size < k) out.add(ids[Math.floor(rand() * ids.length)]); return [...out]; };
  let cur = Array.from({ length: REAL.n }, (_, i) => (i < COUNTS[0][0] ? 0 : 1));
  const out = [cur.slice()];
  for (let e = 1; e < ERAS.length; e++) {
    const now = [0, 1, 2].map(v => cur.filter(x => x === v).length), [L, , I] = COUNTS[e], next = cur.slice();
    const toInd = I - now[2];
    if (toInd) { const a = Math.max(0, now[0] - L), b = toInd - a; pickFrom(cur, 0, a).forEach(i => next[i] = 2); pickFrom(cur, 1, b).forEach(i => next[i] = 2); }
    else { const d = L - now[0]; pickFrom(cur, d > 0 ? 1 : 0, Math.abs(d) + 1).forEach(i => next[i] = 1 - cur[i]); pickFrom(cur, d > 0 ? 0 : 1, 1).forEach(i => next[i] = 1 - cur[i]); }
    out.push(cur = next);
  }
  return out;
})();
export const realAt = c => { const t = c % REAL.run, e = Math.min(Math.floor(t / REAL.each), ERAS.length - 1); return { e, u: e === 0 ? 1 : smooth(0, 0.4, (t - e * REAL.each) / REAL.each) }; };

// party identification, 2025 annual average (Gallup, news.gallup.com/poll/700499)
export const GALLUP = { yr: 2025, ind: 45, dem: 27, rep: 27 };

// ---------- 5.5 single-member plurality districts against proportional representation (a hypothetical state) ----------
export const SMD = { parties: ['A', 'B', 'C'], votes: [[45, 37, 18], [40, 42, 18], [44, 34, 22], [36, 44, 20], [41, 37, 22]] };
export const SMD_TOT = SMD.parties.map((_, j) => sum(SMD.votes.map(d => d[j])));
export const SMD_ALL = sum(SMD_TOT);
export const SMD_SHARE = SMD_TOT.map(v => v / SMD_ALL);
export const SMD_WIN = SMD.votes.map(d => d.indexOf(Math.max(...d)));               // the plurality winner of each district
export const SMD_SEATS = SMD.parties.map((_, j) => SMD_WIN.filter(w => w === j).length);
// proportional seats by largest remainder (Hare quota)
export const PR_SEATS = (() => {
  const n = SMD.votes.length, q = SMD_TOT.map(v => v * n / SMD_ALL), s = q.map(Math.floor);
  const order = q.map((v, j) => [v - Math.floor(v), j]).sort((a, b) => b[0] - a[0]);
  for (let k = 0; k < n - sum(s); k++) s[order[k][1]]++;
  return s;
})();
export const SMDR = { run: 16 };
// phases within a run: votes counted, district seats won, the same votes shared out proportionally
export const smdAt = c => { const u = frac(c, SMDR.run); return { u, count: smooth(0.02, 0.3, u), seat: smooth(0.32, 0.5, u), pr: smooth(0.55, 0.72, u) }; };

// ---------- 5.6–5.7 interest groups: the iron triangle, and an issue network ----------
export const TRI = ["comité del Congreso", "agencia burocrática", "grupo de interés"];
export const TRI_EDGES = [   // from, to, what flows
  [2, 0, "apoyo electoral, cabildeo"], [0, 1, "financiamiento, autoridad"], [1, 2, "reglas favorables"],
  [0, 2, "legislación favorable"], [1, 0, "experiencia en políticas públicas"], [2, 1, "información, apoyo"],
];
// one label per side of the triangle: both directions of what flows
export const TRI_SIDES = [[0, 1, "financiamiento, supervisión ⇄ experiencia"], [1, 2, "reglas favorables<br>⇄ información, apoyo"], [2, 0, "cabildeo, apoyo de campaña<br>⇄ leyes favorables"]];
export const GRP = { run: 9 };
export const NET = ["grupos de interés", "centros de estudios", "personal del Congreso", "expertos de las agencias", 'scholars', 'journalists', "tribunales (escritos amicus curiae)"];

// ---------- 5.9 House incumbents re-elected, % of those seeking re-election (Brookings, Vital Statistics on Congress, Table 2-7) ----------
export const INC = [[1980, 90.7], [1982, 90.1], [1984, 95.4], [1986, 97.7], [1988, 98.3], [1990, 96.1], [1992, 88.3], [1994, 90.2], [1996, 94.0],
  [1998, 98.3], [2000, 97.8], [2002, 96.2], [2004, 97.8], [2006, 94.0], [2008, 94.3], [2010, 85.4], [2012, 89.8], [2014, 95.4], [2016, 96.9],
  [2018, 91.0], [2020, 94.7], [2022, 94.0]].map(([y, v]) => ({ y, v }));
export const INC_MIN = INC.reduce((a, b) => (b.v < a.v ? b : a)), INC_AVG = sum(INC.map(e => e.v)) / INC.length;
export const INC_2022 = { seek: 383, primary: 14, general: 9, won: 360 };
export const HOUSE_R = { each: 0.45, rest: 5 };
HOUSE_R.run = INC.length * HOUSE_R.each + HOUSE_R.rest;
export const incK = c => Math.min((c % HOUSE_R.run) / HOUSE_R.each, INC.length);

// ---------- 5.11 campaign money: limits for 2025–26 (fec.gov contribution limits) ----------
export const LIM = { toCand: 3500, toPAC: 5000, pacToCand: 5000, toNatParty: 44300 };
export const MONEY = { run: 6 };

// ---------- 5.12–5.13 the media: a gate, and a network ----------
export const MEDIA = { run: 8, events: 24, through: 4, users: 28 };
