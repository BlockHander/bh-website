// Sectionalism and slavery (US History and Civics, chapter 8): every date and number the pages use and the figure
// draws. Pure functions of the clock; every loop closes on its run.
import { frac, smooth } from '../lines.js';
export { frac, smooth };

// ---------- the enslaved population by census, millions (US Census: 697,681 in 1790 … 3,953,760 in 1860), rounded ----------
export const ENSLAVED = [[1790, 0.7], [1800, 0.9], [1810, 1.2], [1820, 1.5], [1830, 2.0], [1840, 2.5], [1850, 3.2], [1860, 4.0]];
export const GIN = 1793;
export const CENSUS = { run: 16 };
export const censusU = c => frac(c / CENSUS.run);
export const barK = (c, i) => smooth(0.05 + 0.08 * i, 0.12 + 0.08 * i, censusU(c)) * (1 - smooth(0.94, 1, censusU(c)));
export const growth = () => ENSLAVED.at(-1)[1] / ENSLAVED[0][1];   // about 5.7 times

// ---------- states in the order they entered, free (F) or slave (S): the original thirteen, then admissions to 1861 ----------
export const STATES = [
  ['NH', 1788, 'F'], ['MA', 1788, 'F'], ['RI', 1790, 'F'], ['CT', 1788, 'F'], ['NY', 1788, 'F'], ['NJ', 1787, 'F'], ['PA', 1787, 'F'],
  ['DE', 1787, 'S'], ['MD', 1788, 'S'], ['VA', 1788, 'S'], ['NC', 1789, 'S'], ['SC', 1788, 'S'], ['GA', 1788, 'S'],
  ['VT', 1791, 'F'], ['KY', 1792, 'S'], ['TN', 1796, 'S'], ['OH', 1803, 'F'], ['LA', 1812, 'S'], ['IN', 1816, 'F'], ['MS', 1817, 'S'],
  ['IL', 1818, 'F'], ['AL', 1819, 'S'], ['ME', 1820, 'F'], ['MO', 1821, 'S'], ['AR', 1836, 'S'], ['MI', 1837, 'F'], ['FL', 1845, 'S'],
  ['TX', 1845, 'S'], ['IA', 1846, 'F'], ['WI', 1848, 'F'], ['CA', 1850, 'F'], ['MN', 1858, 'F'], ['OR', 1859, 'F'], ['KS', 1861, 'F'],
];
export const countBy = (y, kind) => STATES.filter(s => s[1] <= y && s[2] === kind).length;
export const BAL = { y0: 1789, y1: 1861.2, run: 26, a: 0.04, b: 0.84 };
export const balU = c => frac(c / BAL.run);
export const balYear = c => BAL.y0 + (BAL.y1 - BAL.y0) * smooth(BAL.a, BAL.b, balU(c));
export const balFade = c => 1 - smooth(0.94, 1, balU(c));
export const MISSOURI = { year: 1820, line: 36.5, before: 11 };
export const C1850 = { year: 1850, tom: 1852 };

// ---------- the 1850s, and secession ----------
export const KN = 1854, DRED = { date: "6 de março de 1857", vote: '7–2' }, BROWN = 1859, DEBATES = 1858;
export const HOUSE_DIVIDED = "A house divided against itself cannot stand.";
export const ELECTION = "6 de novembro de 1860";
const yr = (y, m, d) => y + (m - 1 + (d - 1) / 31) / 12;
export const SECEDE = [['SC', "20 de dezembro de 1860", yr(1860, 12, 20)], ['MS', "9 de janeiro de 1861", yr(1861, 1, 9)], ['FL', "10 de janeiro de 1861", yr(1861, 1, 10)],
  ['AL', "11 de janeiro de 1861", yr(1861, 1, 11)], ['GA', "19 de janeiro de 1861", yr(1861, 1, 19)], ['LA', "26 de janeiro de 1861", yr(1861, 1, 26)],
  ['TX', "1 de fevereiro de 1861", yr(1861, 2, 1)], ['VA', "17 de abril de 1861", yr(1861, 4, 17)], ['AR', "6 de maio de 1861", yr(1861, 5, 6)],
  ['NC', "20 de maio de 1861", yr(1861, 5, 20)], ['TN', "8 de junho de 1861", yr(1861, 6, 8)]];
export const BORDER = ['DE', 'MD', 'KY', 'MO'];
export const SEC = { y0: 1860.8, y1: 1861.5, run: 18, a: 0.06, b: 0.82 };
export const secU = c => frac(c / SEC.run);
export const secYear = c => SEC.y0 + (SEC.y1 - SEC.y0) * smooth(SEC.a, SEC.b, secU(c));
export const secFade = c => 1 - smooth(0.94, 1, secU(c));
export const seceded = y => SECEDE.filter(s => s[2] <= y).length;
export const monthOf = y => `${["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"][Math.min(11, Math.floor((y % 1) * 12))]} ${Math.floor(y)}`;
