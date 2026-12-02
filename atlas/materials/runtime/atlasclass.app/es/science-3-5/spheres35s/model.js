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
  ['geosphere', "roca, suelo y arena, y la roca caliente en lo profundo"],
  ['hydrosphere', "toda el agua: océanos, lagos, ríos, hielo y agua subterránea"],
  ['atmosphere', "el aire: la capa de gases que rodea la Tierra"],
  ['biosphere', "todos los seres vivos: plantas, animales, hongos y seres vivos diminutos"],
];

// ---------- 10.2 the spheres work together (5-ESS2-1) ----------
// four interactions the figure shows: [from, to, what happens]
export const LINKS = [
  ['hydrosphere', 'geosphere', "la lluvia y los ríos desgastan la roca y se llevan la arena"],
  ['biosphere', 'geosphere', "las raíces de las plantas crecen en las grietas y parten la roca"],
  ['atmosphere', 'geosphere', "el viento empuja la arena y forma dunas"],
  ['hydrosphere', 'atmosphere', "el océano calienta o enfría el aire que tiene encima, y el agua se evapora y forma nubes"],
];
export const crack = c => hold(U(c), 0.1, 0.7, 0.86, 0.98);           // how far the root has pushed the rock apart, 0 → 1
export const raining = c => hold(U(c), 0.04, 0.12, 0.8, 0.9);

// ---------- 10.3 where the water is (5-ESS2-2; USGS Water Science School, after Gleick 1996) ----------
export const ALL = [['ocean', 96.5], ["agua subterránea salada y lagos", 1.0], ['fresh water', 2.5]];
export const FRESH = [["casquetes polares y glaciares", 68.7], ['groundwater', 30.1], ["lagos, ríos y otros", 1.2]];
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
  ["usar menos", "baños más cortos, cerrar la llave, arreglar las fugas"],
  ["reutilizar y reciclar", "papel, latas y botellas que se convierten en cosas nuevas en lugar de basura"],
  ["proteger los hábitats", "se conservan parques y humedales para que las plantas y los animales tengan hogar"],
  ["mantener limpia el agua", "nada de basura ni aceite en las coladeras, que van a dar a los ríos"],
];
export const used = c => smooth(0.08, 0.42, U(c)) * (1 - smooth(0.9, 1, U(c)));     // the long shower's bar, 0 → 1
export const usedShort = c => smooth(0.5, 0.67, U(c)) * (1 - smooth(0.9, 1, U(c))); // the short one's
