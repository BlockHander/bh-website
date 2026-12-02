// Sunlight, warmth and weather model (NGSS K-PS3-1, K-PS3-2, K-ESS2-1, K-ESS3-2): every number the chapter shows and
// every level the figure draws comes from here. Pure functions of the clock, no three.js. Temperatures are in °F,
// as US kindergarten thermometers read; every reading here is a class's own test (hypothetical), not a record.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 7;                           // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);

// the thermometers' scale: LO at the bulb's top, HI at the tube's top
export const LO = 40, HI = 100;
export const level = t => (t - LO) / (HI - LO);

// ---------- opener (K-PS3-1): one thermometer in sunlight, one in shade, warming through a morning ----------
export const START0 = 60, SUN0 = 85, SHADE0 = 70;          // a class's readings, °F: at 9 a.m., then at noon
export const warm0 = c => hold(U(c), 0.08, 0.6, 0.88, 0.98);
export const sun0 = c => Math.round(START0 + (SUN0 - START0) * warm0(c));
export const shade0 = c => Math.round(START0 + (SHADE0 - START0) * warm0(c));

// ---------- 2.1 (K-PS3-1) sunlight warms sand, water and rock ----------
// a class's test: each starts at 60 °F at 9 a.m.; read again at noon, in full sun
export const START1 = 60;
export const THINGS1 = [['sand', 90], ['rock', 84], ['water', 72]];
export const warm1 = c => hold(U(c), 0.08, 0.62, 0.88, 0.98);
export const temp1 = (i, c) => Math.round(START1 + (THINGS1[i][1] - START1) * warm1(c));

// ---------- 2.2 (K-PS3-2) a shade keeps the ground under it cooler ----------
export const OPEN2 = 88, UNDER2 = 74;                      // a class's test at noon: ground in sun, ground under the shade
export const cover2 = c => hold(U(c), 0.15, 0.4, 0.82, 0.96);  // 0: the shade off to the side, 1: over the spot
export const ground2 = c => Math.round(OPEN2 - (OPEN2 - UNDER2) * smooth(0.3, 0.7, cover2(c)));

// ---------- 2.3 (K-ESS2-1) kinds of weather, one after another ----------
export const KINDS3 = ['sunny', 'cloudy', 'rainy', 'snowy'];
export const kind3 = c => Math.min(Math.floor(U(c) * KINDS3.length), KINDS3.length - 1);
export const within3 = c => frac(U(c) * KINDS3.length);
export const TEMP3 = { sunny: 80, cloudy: 65, rainy: 55, snowy: 25 };   // °F on a thermometer for each sky (hypothetical)

// ---------- 2.4 (K-ESS2-1) a class's weather chart for one month ----------
export const MONTH4 = "abril", DAYS4 = 30;
export const TALLY4 = [['sunny', 12], ['cloudy', 9], ['rainy', 7], ['snowy', 2]];   // a class's tally (hypothetical)
export const grow4 = c => hold(U(c), 0.05, 0.55, 0.88, 0.98);
export const most4 = TALLY4.reduce((a, b) => (b[1] > a[1] ? b : a))[0];
export const least4 = TALLY4.reduce((a, b) => (b[1] < a[1] ? b : a))[0];

// ---------- 2.5 (K-ESS3-2) a storm is coming: the forecast says to get ready ----------
export const near5 = c => hold(U(c), 0.1, 0.5, 0.86, 0.97);    // 0: the storm far off, 1: over the house
export const flash5 = c => { const u = U(c); return u > 0.52 && u < 0.84 && frac(u * 16) < 0.18; };   // lightning blinks
export const inside5 = c => hold(U(c), 0.18, 0.36, 0.88, 0.96);  // the family going in
export const stage5 = c => { const u = U(c); return u < 0.12 ? 'clear' : u < 0.48 ? "previsão: uma tempestade vem aí" : u < 0.86 ? "tempestade: fique dentro de casa" : "céu limpo de novo"; };
