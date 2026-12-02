// What living things need model (NGSS K-LS1-1, K-ESS2-2, K-ESS3-1, K-ESS3-3): every number the chapter shows and every
// position the figure draws comes from here. Pure functions of the clock, no three.js. The plant test and the class's
// trees are a class's own (hypothetical) counts.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 9;                           // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);

// ---------- opener: a plant and an animal, each getting what it needs ----------
export const PLANT_NEEDS = ['water', 'light', 'air', "espacio para crecer"];
export const ANIMAL_NEEDS = ['food', 'water', 'air', 'shelter'];
export const drink0 = c => hold(U(c), 0.25, 0.4, 0.7, 0.85);     // the rabbit goes to the pond and back

// ---------- 3.1 (K-LS1-1) a class's plant test: one plant watered, one not, both in the light ----------
export const DAYS1 = 10;                          // the test lasts this many days
export const TALL1 = 12, SHORT1 = 5;              // centimetres at the end: watered, not watered (hypothetical)
export const START1 = 4;                          // both start this tall
export const day1 = c => stepsDone(U(c), DAYS1, 0.05, 0.75);
export const prog1 = c => hold(U(c), 0.05, 0.75, 0.9, 0.98);      // 0 → 1 through the test, back at the run's end
export const wet1 = c => Math.round(START1 + (TALL1 - START1) * prog1(c));
export const dry1 = c => Math.round(START1 + (SHORT1 - START1) * prog1(c));

// ---------- 3.2 (K-LS1-1) what an animal needs: food, then water, then shelter ----------
export const STOPS2 = ['food', 'water', 'shelter'];
export const leg2 = c => Math.min(Math.floor(U(c) * 4), 3);       // 0, 1, 2: at each stop in turn; 3: back to the start
export const within2 = c => frac(U(c) * 4);
export const where2 = c => (leg2(c) < 3 ? STOPS2[leg2(c)] : "salir a jugar");

// ---------- 3.3 (K-ESS2-2) living things change the land: tree roots lift a sidewalk, a squirrel digs ----------
export const lift3 = c => hold(U(c), 0.05, 0.6, 0.88, 0.98);       // roots growing, the slab tipping up
export const TIP3 = 0.28;                         // radians the slab tips at most
export const dig3 = c => hold(U(c), 0.1, 0.65, 0.88, 0.98);        // the dirt pile growing
export const scoop3 = c => frac(U(c) * 16);       // one scoop a second

// ---------- 3.4 (K-ESS3-1) a place where an animal's needs are met: sun, grass, pond, rabbit ----------
export const LINKS4 = [['the Sun', "el pasto", 'light'], ["el estanque", "el pasto", 'water'], ["el pasto", "el conejo", 'food'], ["el estanque", "el conejo", 'water']];
export const link4 = c => Math.min(Math.floor(U(c) * LINKS4.length), LINKS4.length - 1);
export const within4 = c => frac(U(c) * LINKS4.length);

// ---------- 3.5 (K-ESS3-3) people can help: recycle, and plant trees ----------
export const ITEMS5 = ["una lata", "una botella", "una caja"];
export const TREES5 = 3;                          // trees a class plants (hypothetical)
export const drop5 = (i, c) => smooth(0.08 + i * 0.12, 0.18 + i * 0.12, U(c)) * (1 - smooth(0.9, 0.98, U(c)));
export const grow5 = c => hold(U(c), 0.4, 0.8, 0.9, 0.98);
export const inBin5 = c => [0, 1, 2].filter(i => drop5(i, c) > 0.97).length;
