// Land and water use model: every number the pages quote and the figure draws. Pure functions; each scene of the
// figure reads one clock (seconds) through the loop helpers below. Real data carry their source and year in a comment;
// everything else is a hypothetical model, and the pages say so.
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(1, Math.max(0, x));
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run from 0 to 1 over `run` seconds that holds `rest` seconds at 1, then starts again
export const ramp = (c, run, rest) => Math.min((c % (run + rest)) / run, 1);

// ---------- 5.1 the tragedy of the commons: five herders on one pasture (hypothetical) ----------
// Each cow gives v0 litres of milk a day on an empty pasture, less as the grass is shared among more cows; the
// pasture is bare at `max` cows. A herder who adds a cow gets all of its milk but bears only his share of the loss
// it causes the herd, so the herd keeps growing past the best total.
export const HERD = { herders: 5, max: 40, v0: 100, lo: 12, run: 16 };
export const perCow = n => HERD.v0 * Math.max(0, 1 - n / HERD.max);          // L of milk per cow per day
export const total = n => n * perCow(n);                                     // L per day, the whole pasture
export const BEST = HERD.max / 2;                                            // 20 cows: the most milk in all
// what one more cow is worth to the herder who adds it (he owns n/5 of the n cows) and to the five together
export const gainToHerder = n => perCow(n + 1) - (n / HERD.herders) * (perCow(n) - perCow(n + 1));
export const changeToAll = n => total(n + 1) - total(n);
export const STOP = (() => { let n = 0; while (gainToHerder(n) > 0) n++; return n; })();   // 33: adding stops paying
export const EX_N = 30;                                                      // the worked example
export const cows = c => Math.round(sweep(c, HERD.lo, STOP, HERD.run));

// ---------- 5.2 clearcutting a hillside ----------
export const CLEAR = { cols: 9, rows: 5, cut: [3, 5], run: 18 };            // cut: the first and last cleared column
export const isCut = i => i >= CLEAR.cut[0] && i <= CLEAR.cut[1];
export const N_TREES = CLEAR.cols * CLEAR.rows, N_CUT = (CLEAR.cut[1] - CLEAR.cut[0] + 1) * CLEAR.rows;
// felled, rain and erosion on bare ground, then regrowth; each 0 … 1 within one run
export const clearAt = c => { const u = frac(c / CLEAR.run); return { u, fell: smooth(0.08, 0.2, u), rain: smooth(0.24, 0.3, u) * (1 - smooth(0.62, 0.68, u)), grow: smooth(0.7, 0.98, u) }; };
export const cutSize = s => (s.u < 0.2 ? 1 - s.fell : s.grow);              // a cleared tree's size

// ---------- 5.3 the Green Revolution: world cereal yield ----------
// t/ha, approximate: FAOSTAT world cereal yield, read off Our World in Data's series and rounded (accessed 2024)
export const YIELD = [[1961, 1.35], [1970, 1.75], [1980, 2.15], [1990, 2.75], [2000, 3.05], [2010, 3.6], [2020, 4.05]];
export const yieldAt = y => { const P = YIELD; if (y <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (y <= P[i][0]) { const [a, va] = P[i - 1], [b, vb] = P[i]; return va + (vb - va) * (y - a) / (b - a); } return P[P.length - 1][1]; };
export const GR = { y0: 1961, y1: 2020, run: 10, rest: 2.5 };
export const grYear = c => GR.y0 + (GR.y1 - GR.y0) * ramp(c, GR.run, GR.rest);
export const YIELD_X = YIELD[YIELD.length - 1][1] / YIELD[0][1];             // about 3 times

// ---------- 5.4 tilling and fertilizer (hypothetical field) ----------
export const FERT = { applied: 150, uptake: 0.5, run: 6 };                   // kg N per hectare; the crop takes half
export const N_UPTAKE = FERT.applied * FERT.uptake, N_LOST = FERT.applied - N_UPTAKE;

// ---------- 5.5 irrigation ----------
// share of the water lost to evaporation and runoff, as the AP Environmental Science CED gives it (topic 5.5)
export const IRRIG = [
  { key: 'furrow', name: "Sulco", lost: 1 / 3, how: "água conduzida por valetas entre as fileiras" },
  { key: 'flood', name: "Inundação", lost: 0.2, how: "o campo inteiro coberto de água" },
  { key: 'spray', name: "Aspersão", lost: 0.25, how: "água subterrânea bombeada por bicos aspersores" },
  { key: 'drip', name: "Gotejamento", lost: 0.05, how: "mangueiras perfuradas junto às raízes" },
];
export const AG_SHARE = 0.7;          // share of human freshwater use that goes to agriculture (CED 2026-27, EIN-2.E.1)
export const IRR = { drops: 20, run: 8 };
export const lostDrops = m => Math.round(m.lost * IRR.drops);

// ---------- 5.6 pesticide resistance (hypothetical) ----------
// Each spraying kills most susceptible insects and few resistant ones; survivors breed back to the same number.
export const RESIST = { p0: 0.01, sS: 0.05, sR: 0.8, gens: 4, n: 60, run: 16 };
export const pGen = g => { let p = RESIST.p0; for (let i = 0; i < g; i++) p = p * RESIST.sR / (p * RESIST.sR + (1 - p) * RESIST.sS); return p; };
// shifted a tenth of a run so the loop's fade falls mid-play rather than at the clock's start
export const resAt = c => { const u = frac(c / RESIST.run + 0.1), x = u * RESIST.gens, g = Math.min(Math.floor(x), RESIST.gens - 1); return { u, g, t: x - g }; };
export const nRes = g => Math.round(pGen(g) * RESIST.n);

// ---------- 5.7 meat production ----------
// global medians per 100 g of protein: Poore and Nemecek (2018), Science 360, 987, as charted by Our World in Data
export const PROTEIN = [
  { food: "carne bovina (rebanho de corte)", land: 164, ghg: 50 },
  { food: 'pork', land: 11, ghg: 7.6 },
  { food: 'poultry', land: 7.1, ghg: 5.7 },
  { food: 'tofu', land: 2.2, ghg: 2.0 },
];
export const CAFO = { n: 16, run: 12 };
// grazing: one pasture grazed without rest, then rested; four paddocks grazed in turn
export const GRAZE = { run: 16, paddocks: 4, n: 12 };
export const overGrass = u => 1 - 0.9 * smooth(0.05, 0.55, u) + 0.9 * smooth(0.7, 0.98, u);
export const overHerd = u => 1 - smooth(0.58, 0.66, u) + smooth(0.96, 1, u);   // the herd on it (1) or taken off (0)
export const padHerd = u => Math.floor(u * GRAZE.paddocks) % GRAZE.paddocks;
export const padGrass = (j, u) => { const v = frac(u - j / GRAZE.paddocks); return v < 0.25 ? 1 - 0.5 * smooth(0, 0.25, v) : 0.5 + 0.5 * smooth(0.25, 1, v); };

// ---------- 5.8 overfishing: a hypothetical fishery fished above its maximum sustainable yield ----------
// Logistic regrowth rN(1 − N/K) less a fixed catch H, in thousand tonnes; when the stock falls below `low` a
// moratorium stops fishing. Stepped once at build (Euler, 0.01 yr).
export const FISH = { r: 0.4, K: 1000, N0: 900, H: 130, low: 100, years: 30, run: 12, rest: 2.5 };
export const MSY = FISH.r * FISH.K / 4;                                      // 100 thousand t/yr, at N = K/2
export const regrow = N => FISH.r * N * (1 - N / FISH.K);
const FISH_SIM = (() => { const dt = 0.01, pts = []; let N = FISH.N0, ban = null; for (let i = 0; i <= FISH.years / dt; i++) { const t = i * dt; if (ban === null && N < FISH.low) ban = t; if (i % 10 === 0) pts.push([N, ban === null ? FISH.H : 0]); N += dt * (regrow(N) - (ban === null ? FISH.H : 0)); } return { pts, ban }; })();
export const BAN = FISH_SIM.ban;                                             // the year the stock collapses
export const fishN = t => { const P = FISH_SIM.pts, x = Math.min(Math.max(t / 0.1, 0), P.length - 1), i = Math.min(Math.floor(x), P.length - 2); return P[i][0] + (P[i + 1][0] - P[i][0]) * (x - i); };
export const fishCatch = t => (t < BAN ? FISH.H : 0);
export const fishT = c => FISH.years * ramp(c, FISH.run, FISH.rest);

// ---------- 5.9 strip mining (hypothetical seam) ----------
export const STRIP = { n: 5, run: 18 };                                      // five strips, then backfill
export const ORE = { grade: 0.005, gradeOld: 0.02 };                         // metal per tonne of ore
export const rockPer = g => 1 / g;                                           // tonnes of ore per tonne of metal
// strip k's step: 0 untouched … 1 overburden cast into the last pit and ore hauled; back: backfill at the end
export const stripAt = c => { const u = frac(c / STRIP.run), w = 1 / (STRIP.n + 1), k = Math.min(Math.floor(u / w), STRIP.n); return { u, k, t: u / w - k, back: smooth(STRIP.n * w + 0.15 * w, 0.97, u) }; };

// ---------- 5.10 saltwater intrusion under a coastal city ----------
// Ghyben–Herzberg: fresh water (1.000 g/cm³) floats on seawater (1.025 g/cm³), so the fresh–salt boundary lies
// 1.000/0.025 = 40 times as far below sea level as the water table stands above it.
export const GH = { rhoF: 1.0, rhoS: 1.025, L: 2000, well: 1200, wellDepth: 40, hHi: 2.0, hLo: 0.8, run: 14 };
export const GH_RATIO = GH.rhoF / (GH.rhoS - GH.rhoF);                       // 40
export const ghHead = c => sweep(c, GH.hHi, GH.hLo, GH.run);                 // water table at the inland edge, m
export const table = (x, h) => h * Math.sqrt(Math.max(x, 0) / GH.L);        // m above sea level, x m from the shore
export const iface = (x, h) => GH_RATIO * table(x, h);                       // m below sea level
export const wellSalty = h => iface(GH.well, h) < GH.wellDepth;
export const H_SALT = GH.wellDepth / (GH_RATIO * Math.sqrt(GH.well / GH.L)); // the head at which the well turns salty

// ---------- 5.11 ecological footprint ----------
// global hectares per person: Global Footprint Network, National Footprint and Biocapacity Accounts 2024 edition
// (data year 2022), rounded; carbon is about 60% of humanity's footprint
export const FOOT = { per: 2.6, bio: 1.5, carbon: 0.6, run: 12 };
export const EARTHS = FOOT.per / FOOT.bio;                                   // 1.73
export const OVERSHOOT_DAY = Math.round(365 * FOOT.bio / FOOT.per);          // 211th day of the year
export const footDay = c => 365 * frac(c / FOOT.run);

// ---------- 5.12 sustainable yield: a renewable stock (hypothetical) ----------
// Regrowth R a year; the harvest swings ±40% about it, so the stock falls while harvest > R and refills while < R.
export const YLD = { R: 50, swing: 0.4, L0: 600, run: 12, cap: 800 };
export const harvest = c => YLD.R * (1 + YLD.swing * Math.sin(TAU * c / YLD.run));
export const stock = c => YLD.L0 - YLD.R * YLD.swing * YLD.run / TAU * (1 - Math.cos(TAU * c / YLD.run));
export const cumHarvest = c => YLD.R * (c - YLD.swing * YLD.run / TAU * (Math.cos(TAU * c / YLD.run) - 1));

// ---------- 5.13 urban runoff ----------
// where rain goes, % (evapotranspiration, runoff, shallow and deep infiltration): FISRWG (1998), Stream Corridor
// Restoration: Principles, Processes, and Practices, reproduced by the US EPA
export const COVER = [
  { name: "cobertura natural do solo", imp: '0%', et: 40, run: 10, shallow: 25, deep: 25 },
  { name: "10–20% impermeável", imp: '10–20%', et: 38, run: 20, shallow: 21, deep: 21 },
  { name: "35–50% impermeável", imp: '35–50%', et: 35, run: 30, shallow: 20, deep: 15 },
  { name: "75–100% impermeável", imp: '75–100%', et: 30, run: 55, shallow: 10, deep: 5 },
];
export const RUNOFF = { run: 6 };

// ---------- 5.14 integrated pest management (hypothetical season) ----------
// Aphids grow logistically; when scouting finds them at the action threshold, ladybugs are released and the
// aphids decline; left alone they would reach K.
export const IPM = { N0: 5, r: 0.12, K: 400, thr: 100, k: 0.06, days: 100, run: 12, rest: 2.5 };
export const aphidsFree = t => IPM.K / (1 + (IPM.K / IPM.N0 - 1) * Math.exp(-IPM.r * t));
export const T_THR = Math.log((IPM.K / IPM.N0 - 1) / (IPM.K / IPM.thr - 1)) / IPM.r;   // day the threshold is reached
export const aphids = t => (t < T_THR ? aphidsFree(t) : IPM.thr * Math.exp(-IPM.k * (t - T_THR)));
export const ipmT = c => IPM.days * ramp(c, IPM.run, IPM.rest);

// ---------- 5.15 terraces and contours ----------
export const TERR = { steps: 5, run: 6 };

// ---------- 5.16 aquaculture ----------
// FAO, The State of World Fisheries and Aquaculture 2024: in 2022 aquaculture gave 51% of aquatic animal production
export const AQUA = { share: 0.51, year: 2022, n: 24, wild: 8, run: 12 };

// ---------- 5.17 sustainable forestry (hypothetical stand) ----------
// Every tree is cut once it is mature and a seedling planted in its place; the stand's ages are spread evenly,
// so a few trees are cut each year and the forest stays standing. Fuel on the floor builds up and a prescribed
// burn clears it three times a run.
export const STAND = { n: 30, run: 15, burns: 3, cutAt: 0.94 };
export const treeAge = (i, c) => frac(i * 0.618 + c / STAND.run);
export const fuel = c => { const v = frac(c * STAND.burns / STAND.run); return v < 0.8 ? 0.2 + v : 1 - 0.8 * smooth(0.8, 1, v); };
export const burning = c => { const v = frac(c * STAND.burns / STAND.run); return v > 0.8 ? Math.sin(Math.PI * (v - 0.8) / 0.2) : 0; };
