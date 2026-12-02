// Matter and its changes model (NGSS 5-PS1-1 to 5-PS1-4): every number the pages quote and the figure draws. Pure
// functions of the clock (seconds); each scene loops on RUN and everything that moves has a period that divides it.
// Real data carry their source; made-up examples (the cups, the bag) are marked made-up.
export const RUN = 12;                            // seconds
export const STILL = 6;                           // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- 8.1 particles too small to see (5-PS1-1): a balloon filled with air ----------
// dry air at 20 °C and sea-level pressure: about 1.2 g per liter (density 1.204 kg/m³, standard tables)
export const AIR_G_PER_L = 1.2;
export const BALLOON_L = 10;                      // a made-up 10-liter balloon
export const BALLOON_AIR_G = AIR_G_PER_L * BALLOON_L;      // 12 g of air
export const PUMPED = 24;                          // particles drawn in the figure (each stands for countless real ones)
export const fillB = c => hold(U(c), 0.05, 0.55, 0.85, 0.97);   // 0 empty, 1 full

// ---------- 8.2 dissolving (5-PS1-1, 5-PS1-2): sugar in water, weighed before and after (made-up amounts) ----------
export const WATER_G = 200, SUGAR_G = 20, SOLUTION_G = WATER_G + SUGAR_G;   // 220 g
export const spread = c => hold(U(c), 0.2, 0.7, 0.88, 0.98);   // 0: a sugar lump, 1: spread through the water
export const SUGAR_N = 18, WATER_N = 30;

// ---------- 8.3 melting keeps the weight (5-PS1-2): an ice cube on a scale (made-up) ----------
export const ICE_G = 50;
export const melt = c => hold(U(c), 0.1, 0.6, 0.85, 0.97);     // 0 ice, 1 water

// ---------- 8.4 properties identify materials (5-PS1-3) ----------
// [object, material, magnet pulls it, carries electricity, shiny, dissolves in water]
export const OBJECTS = [
  ['nail', 'steel', true, true, true, false],
  ['coin', 'copper', false, true, true, false],
  ['foil', 'aluminum', false, true, true, false],
  ['marble', 'glass', false, false, true, false],
  ['spoon', 'plastic', false, false, false, false],
  ['salt', 'salt', false, false, false, true],
];
export const PROPS = ["lo atrae un imán", "conduce la electricidad", 'shiny', "se disuelve en agua"];
export const magnetX = c => -Math.cos(2 * Math.PI * U(c));          // the magnet sweeps along the row and back: −1 … 1
export const MAGNETIC = OBJECTS.filter(o => o[2]).map(o => o[0]);

// ---------- 8.5 mixing can make a new substance (5-PS1-4): baking soda and vinegar in a sealed bag (made-up) ----------
// baking soda (sodium bicarbonate) + vinegar (acetic acid) → carbon dioxide gas + water + sodium acetate
export const BAG = { soda: 10, vinegar: 100, bag: 15 };          // grams
export const BAG_G = BAG.soda + BAG.vinegar + BAG.bag;           // 125 g before and after
export const fizz = c => hold(U(c), 0.15, 0.55, 0.85, 0.97);     // 0 unmixed, 1 bag puffed with gas
export const BUBBLES = 14;
