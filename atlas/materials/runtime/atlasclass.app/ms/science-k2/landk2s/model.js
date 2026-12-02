// Land and water model (NGSS 2-ESS1-1, 2-ESS2-1, 2-ESS2-2, 2-ESS2-3): every number the chapter shows and every pose the
// figure draws comes from here. Pure functions of the clock, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 8;                           // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- opener: rain runs down a hill and carries sand into a lake ----------
export const GRAINS0 = 24;
export const carry0 = (c, i) => frac(U(c) * 2 + i / GRAINS0);     // each grain's trip down, 0 → 1, twice a run

// ---------- 9.1 fast and slow: a landslide in minutes; a canyon over millions of years ----------
// the Grand Canyon: carved by the Colorado River over about 5 to 6 million years (US National Park Service)
export const CANYON_MYR = [5, 6];
export const slide1 = c => hold(U(c), 0.1, 0.18, 0.88, 0.98);     // the landslide: quick, then the hill is put back for the next loop
export const carve1 = c => hold(U(c), 0.05, 0.85, 0.9, 0.99);     // the river's cut deepening, slowly
export const years1 = c => (CANYON_MYR[0] + CANYON_MYR[1]) / 2 * carve1(c);   // millions of years shown on the slow clock

// ---------- 9.2 water moves sand downhill (a class's sand-tray test, made up) ----------
export const POUR2 = 3;                           // cups of water poured on the sand hill
export const GRAINS2 = 30;
export const flow2 = c => smooth(0.1, 0.7, U(c)) * (1 - smooth(0.9, 0.99, U(c)));   // share of the moving grains down

// ---------- 9.3 slowing it down: a bare hill and a planted hill in the same rain (a class's test, made up) ----------
export const BARE3 = 9, PLANTED3 = 2;             // cups of sand washed to the bottom
export const rain3 = c => hold(U(c), 0.05, 0.12, 0.7, 0.8);
export const wash3 = c => smooth(0.1, 0.7, U(c)) * (1 - smooth(0.9, 0.99, U(c)));

// ---------- 9.4 a map: land and water seen from above ----------
export const FEATURES4 = ['mountain', 'hill', 'river', 'lake', 'ocean'];
export const look4 = c => smooth(0.05, 0.45, U(c)) * (1 - smooth(0.85, 0.99, U(c)));   // 0 side view → 1 seen from above (a map)
export const named4 = c => Math.min(Math.floor(U(c) * FEATURES4.length), FEATURES4.length - 1);

// ---------- 9.5 where the water is: salty oceans, fresh rivers and lakes, ice ----------
// of every 100 drops of water on Earth, about 97 are in the oceans (USGS: 96.5%); the rest is mostly ice and water underground
export const OCEAN_PCT = 97;
export const DROPS5 = 100;
export const fill5 = c => Math.min(DROPS5, Math.floor(smooth(0.05, 0.6, U(c)) * DROPS5 + 1e-6));   // drops placed so far
export const melt5 = c => hold(U(c), 0.6, 0.75, 0.85, 0.97);       // the ice melts into water, then freezes back
