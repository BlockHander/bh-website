// Being a good citizen model: every vote, stripe, star and year the chapter shows comes from here. Pure functions, no
// three.js. The flag: 13 stripes (7 red, 6 white) for the 13 colonies and 50 stars for the 50 states (4 U.S.C. §§ 1–2;
// the 50-star flag since July 4, 1960). The Declaration of Independence: adopted July 4, 1776. The class vote is made up.

// ---------- the clock: every scene loops on one run ----------
export const RUN = 24;                            // seconds
export const STILL = 17;                          // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
export const ends = u => smooth(0.02, 0.08, u) * (1 - smooth(0.92, 0.98, u));

// ---------- opener: raising the flag ----------
export const raise0 = c => smooth(0.08, 0.6, U(c)) * (1 - smooth(0.86, 0.97, U(c)));   // 0 at the foot of the pole, 1 at the top

// ---------- D2.Civ.7.K-2 a good citizen helps: dropped books picked up and given back ----------
export const BOOKS1 = 3;
export const drop1 = c => smooth(0.08, 0.18, U(c));                          // the books falling
export const walk1 = c => smooth(0.22, 0.4, U(c)) * (1 - smooth(0.82, 0.95, U(c)));   // the helper walking over and back
export const give1 = c => smooth(0.45, 0.7, U(c));                           // the books back up in the arms
export const back1 = c => smooth(0.9, 0.98, U(c));                           // the loop closing

// ---------- D2.Civ.11.K-2 a class vote: one vote each, the most votes wins ----------
export const CHOICES2 = ['fish', 'hamster'];
export const VOTES2 = [8, 12];                    // a made-up class of 20
export const VOTERS2 = VOTES2[0] + VOTES2[1];
// the ballots, in the order they are cast: alternating while both have votes left, so the count stays close
export const ORDER2 = (() => { const left = [...VOTES2], out = []; for (let i = 0; out.length < VOTERS2; i++) { const k = left[i % 2] ? i % 2 : 1 - i % 2; left[k]--; out.push(k); } return out; })();
export const cast2 = c => stepsDone(U(c), VOTERS2, 0.06, 0.74) * (U(c) < 0.94 ? 1 : 0);
export const tally2 = n => [0, 1].map(k => ORDER2.slice(0, n).filter(x => x === k).length);
export const WINNER2 = VOTES2[1] > VOTES2[0] ? 1 : 0;

// ---------- D2.Civ.5.K-2 leaders: town, state, country ----------
export const LEVELS3 = [['town', 'mayor', "tòa thị chính"], ['state', 'governor', "tòa nhà Capitol của bang"], ['country', 'president', "Nhà Trắng"]];
export const STATES3 = 50;
export const level3 = c => Math.min(Math.floor(U(c) * LEVELS3.length), LEVELS3.length - 1);
export const hop3 = c => frac(U(c) * LEVELS3.length);

// ---------- symbols: the flag ----------
export const STRIPES4 = 13, RED4 = 7, WHITE4 = 6, STARS4 = 50;
export const ROWS4 = [6, 5, 6, 5, 6, 5, 6, 5, 6];  // the stars, row by row: 5 rows of 6 and 4 rows of 5
export const stripes4 = c => stepsDone(U(c), STRIPES4, 0.04, 0.44) * (U(c) < 0.94 ? 1 : 0);
export const stars4 = c => Math.round(STARS4 * smooth(0.5, 0.8, U(c))) * (U(c) < 0.94 ? 1 : 0);

// ---------- D2.His.1.K-2 Independence Day ----------
export const Y0 = 1776, Y1 = 2026;                // the Declaration; this book's year, the 250th birthday
export const YEARS5 = Y1 - Y0;
export const year5 = c => Math.round(Y0 + YEARS5 * smooth(0.06, 0.8, U(c)));
