// Reconstruction (US History and Civics, chapter 10): every date, number and quotation the pages use and the figure
// draws. Amendment texts and dates are the National Archives transcript of Amendments 11–27. Pure functions of the
// clock; every loop closes on its run.
import { frac, smooth } from '../lines.js';
export { frac, smooth };

// ---------- the three amendments: [number, passed by Congress, ratified, what it did, text of section 1 (excerpt)] ----------
export const AMENDS = [
  [13, "31 de janeiro de 1865", "6 de dezembro de 1865", "acabou com a escravidão", "Neither slavery nor involuntary servitude, except as a punishment for crime whereof the party shall have been duly convicted, shall exist within the United States, or any place subject to their jurisdiction."],
  [14, "13 de junho de 1866", "9 de julho de 1868", "tornou cidadãos todos os nascidos aqui; proteção igual e devido processo legal diante dos estados", "All persons born or naturalized in the United States, and subject to the jurisdiction thereof, are citizens of the United States and of the State wherein they reside."],
  [15, "26 de fevereiro de 1869", "3 de fevereiro de 1870", "proibiu negar o voto por causa da raça", "The right of citizens of the United States to vote shall not be denied or abridged by the United States or by any State on account of race, color, or previous condition of servitude"],
];
export const EQUAL = "nor deny to any person within its jurisdiction the equal protection of the laws";
export const AM = { run: 18 };
export const amU = c => frac(c / AM.run);
export const amAt = c => Math.min(2, Math.floor(amU(c) * 3));
export const amRise = (c, i) => smooth(i / 3 + 0.02, i / 3 + 0.14, amU(c)) * (1 - smooth(0.94, 1, amU(c)));

// ---------- the South: readmission to Congress, and the return of Democratic ("Redeemer") governments ----------
// Redeemer years are when Democrats took control of the state government; sources differ by a year for some states
// (election vs. taking office: Georgia 1870/1871, Virginia 1869/1870, Mississippi 1875/1876; HarpWeek gives the earlier).
const yr = (y, m, d) => y + (m - 1 + (d - 1) / 31) / 12;
export const STATES = [['TN', "24 de julho de 1866", yr(1866, 7, 24), 1869], ['AR', "22 de junho de 1868", yr(1868, 6, 22), 1874], ['FL', "25 de junho de 1868", yr(1868, 6, 25), 1877],
  ['NC', "4 de julho de 1868", yr(1868, 7, 4), 1870], ['SC', "9 de julho de 1868", yr(1868, 7, 9), 1877], ['LA', "9 de julho de 1868", yr(1868, 7, 9), 1877],
  ['AL', "13 de julho de 1868", yr(1868, 7, 13), 1874], ['VA', "26 de janeiro de 1870", yr(1870, 1, 26), 1869], ['MS', "23 de fevereiro de 1870", yr(1870, 2, 23), 1876],
  ['TX', "30 de março de 1870", yr(1870, 3, 30), 1873], ['GA', "15 de julho de 1870", yr(1870, 7, 15), 1871]];
export const RE = { y0: 1865.3, y1: 1877.5, run: 24, a: 0.04, b: 0.84 };
export const reU = c => frac(c / RE.run);
export const reYear = c => RE.y0 + (RE.y1 - RE.y0) * smooth(RE.a, RE.b, reU(c));
export const reFade = c => 1 - smooth(0.94, 1, reU(c));
export const readmitted = y => STATES.filter(s => s[2] <= y).length;
export const redeemed = y => STATES.filter(s => s[3] + 0.25 <= y).length;
export const BUREAU = "3 de março de 1865", ACTS = 1867, DISTRICTS = 5;
export const IMPEACH = { year: 1868, guilty: 35, notGuilty: 19 };
export const twoThirds = n => Math.ceil(n * 2 / 3);
export const REVELS = { date: "25 de fevereiro de 1870", state: "Mississippi" };
export const END = { election: 1876, compromise: 1877, plessy: 1896 };

// ---------- sharecropping: a hypothetical year's crop ----------
// Hypothetical: 10 bales; the landowner takes half for the land, the house and the tools; the store takes 3 bales'
// worth for the year's food and supplies bought on credit; the family keeps what is left.
export const SHARE = { bales: 10, owner: 1 / 2, store: 3, run: 14 };
export const ownerBales = () => SHARE.bales * SHARE.owner;
export const kept = () => SHARE.bales - ownerBales() - SHARE.store;
export const shareU = c => frac(c / SHARE.run);
export const SPLIT = c => smooth(0.15, 0.55, shareU(c)) * (1 - smooth(0.9, 1, shareU(c)));
