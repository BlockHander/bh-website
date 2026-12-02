// Earth's spheres and water model (NGSS 5-ESS2-1, 5-ESS2-2, 5-ESS3-1): every number the pages quote and the figure
// draws. Pure functions of the clock (seconds); each scene loops on RUN and everything that moves has a period that
// divides it. Real data carry their source; made-up examples (the shower) are marked made-up.
export const RUN = 12;                            // seconds
export const STILL = 6;                           // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
const r1 = x => Math.round(x * 10) / 10;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));
export const dropU = (c, i, n, k = 1) => frac(k * c / RUN + i / n);   // the i-th of n things on a loop, k laps a run

// ---------- 10.1 the four spheres (5-ESS2-1) ----------
export const SPHERES = [
  ['geosphere', "batu, tanah, dan pasir, serta batu panas jauh di dalamnya"],
  ['hydrosphere', "semua air: lautan, danau, sungai, es, dan air tanah"],
  ['atmosphere', "udara: lapisan gas yang mengelilingi Bumi"],
  ['biosphere', "setiap makhluk hidup: tumbuhan, hewan, jamur, dan makhluk hidup yang sangat kecil"],
];

// ---------- 10.2 the spheres work together (5-ESS2-1) ----------
// four interactions the figure shows: [from, to, what happens]
export const LINKS = [
  ['hydrosphere', 'geosphere', "hujan dan sungai mengikis batu dan membawa pasir pergi"],
  ['biosphere', 'geosphere', "akar tumbuhan tumbuh ke dalam retakan dan membelah batu"],
  ['atmosphere', 'geosphere', "angin meniup pasir menjadi bukit pasir"],
  ['hydrosphere', 'atmosphere', "lautan menghangatkan atau mendinginkan udara di atasnya, dan air menguap menjadi awan"],
];
export const crack = c => hold(U(c), 0.1, 0.7, 0.86, 0.98);           // how far the root has pushed the rock apart, 0 → 1
export const raining = c => hold(U(c), 0.04, 0.12, 0.8, 0.9);

// ---------- 10.3 where the water is (5-ESS2-2; USGS Water Science School, after Gleick 1996) ----------
export const ALL = [['ocean', 96.5], ["air tanah asin dan danau", 1.0], ['fresh water', 2.5]];
export const FRESH = [["tudung es dan gletser", 68.7], ['groundwater', 30.1], ["danau, sungai, dan lainnya", 1.2]];
export const SALTY_PCT = r1(ALL[0][1] + ALL[1][1]);                    // 97.5%
export const BOTTLE = 1000;                                            // mL: if all Earth's water fit in a 1-liter bottle
export const FRESH_ML = BOTTLE * ALL[2][1] / 100;                      // 25 mL
export const ICE_ML = Math.round(FRESH_ML * FRESH[0][1] / 100);        // about 17 mL
export const SURFACE_ML = r1(FRESH_ML * FRESH[2][1] / 100);            // 0.3 mL: a few drops
export const fill = c => smooth(0.05, 0.55, U(c)) * (1 - smooth(0.92, 1, U(c)));

// ---------- 10.4 protecting Earth's resources (5-ESS3-1) ----------
// a made-up family: a shower uses 8 liters a minute; cutting a 10-minute shower to 5 minutes
export const SHOWER = { perMin: 8, long: 10, short: 5 };
export const LONG_L = SHOWER.perMin * SHOWER.long, SHORT_L = SHOWER.perMin * SHOWER.short, SAVED_L = LONG_L - SHORT_L;   // 80, 40, 40 L
export const WEEK = 7, SAVED_WEEK = SAVED_L * WEEK;                    // 280 L a week
export const ACTIONS = [
  ["pakai lebih sedikit", "mandi lebih singkat, mematikan keran, memperbaiki kebocoran"],
  ["gunakan ulang dan daur ulang", "kertas, kaleng, dan botol dibuat menjadi benda baru, bukan menjadi sampah"],
  ["lindungi habitat", "taman dan lahan basah dijaga agar tumbuhan dan hewan punya rumah"],
  ["jaga air tetap bersih", "jangan buang sampah atau minyak ke selokan hujan, karena mengalir ke sungai"],
];
export const used = c => smooth(0.08, 0.42, U(c)) * (1 - smooth(0.9, 1, U(c)));     // the long shower's bar, 0 → 1
export const usedShort = c => smooth(0.5, 0.67, U(c)) * (1 - smooth(0.9, 1, U(c))); // the short one's
