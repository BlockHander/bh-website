// Westward expansion and reform (US History and Civics, chapter 7): every date, number and quotation the pages use and
// the figure draws. Pure functions of the clock; every loop closes on its run.
import { frac, smooth, stepOf } from '../lines.js';
export { frac, smooth };

// ---------- the nation's growth: [key, name, year, how] ----------
export const ACQ = [
  ['us1783', "Os Estados Unidos, 1783", 1783, "Tratado de Paris com a Grã-Bretanha"],
  ['louisiana', "Compra da Louisiana", 1803, "comprada da França por US$ 15 milhões"],
  ['florida', "Flórida", 1819, "cedida pela Espanha (Tratado Adams–Onís)"],
  ['texas', "Texas", 1845, "anexado: uma república independente desde 1836"],
  ['oregon', "Território do Oregon", 1846, "dividido com a Grã-Bretanha no paralelo 49"],
  ['cession', "Cessão Mexicana", 1848, "tomada do México pelo Tratado de Guadalupe Hidalgo"],
  ['gadsden', "Compra de Gadsden", 1853, "comprada do México por US$ 10 milhões"],
];
export const GROW = { y0: 1783, y1: 1855, run: 28, a: 0.04, b: 0.82 };
export const growU = c => frac(c / GROW.run);
export const growYear = c => GROW.y0 + (GROW.y1 - GROW.y0) * smooth(GROW.a, GROW.b, growU(c));
export const growFade = c => 1 - smooth(0.94, 1, growU(c));
export const latest = y => ACQ.filter(a => a[2] <= y).pop();

// ---------- Indian Removal: the Act (May 28, 1830); Worcester v. Georgia (1832); the Cherokee removal (1838–1839): about
// 16,000 removed, about 4,000 died (historians' estimates) ----------
export const REMOVAL = { act: "28 de maio de 1830", worcester: 1832, trail: '1838–1839', removed: 16000, died: 4000 };
export const TRAIL = [[-84.9, 34.5], [-85.3, 35.05], [-86.8, 36.2], [-87.5, 36.9], [-88.5, 37.4], [-89.5, 37.3], [-91.8, 37.6], [-93.3, 37.2], [-94.2, 36.1], [-94.97, 35.9]];
export const TRAIL_RUN = 20;
export const trailU = c => frac(c / TRAIL_RUN);

// ---------- Manifest Destiny, Texas, Oregon, the war with Mexico, gold ----------
// John L. O'Sullivan coined "manifest destiny" in 1845. The Treaty of Guadalupe Hidalgo (February 2, 1848): the US paid
// $15 million; with Texas, Mexico lost about half its territory. Gold found at Sutter's Mill, January 24, 1848;
// California a state in 1850.
export const WAR = { from: 1846, to: 1848, treaty: "2 de fevereiro de 1848", paid: 15, gadsden: 10, gold: "24 de janeiro de 1848", ca: 1850, alamo: 1836 };

// ---------- the Erie Canal: opened October 26, 1825; 363 miles, 83 locks, rising about 568 feet from the Hudson to Lake Erie ----------
export const ERIE = { opened: "26 de outubro de 1825", miles: 363, locks: 83, rise: 568, run: 18 };
export const perLock = () => ERIE.rise / ERIE.locks;                // about 6.8 feet
export const STEPS_DRAWN = 6;                                       // the figure draws a stair of 6 locks
export const canalU = c => frac(c / ERIE.run);
// the boat's place along the stair: 0 at the bottom pool → STEPS_DRAWN at the top; it waits in each lock while it fills
export const boatAt = c => { const u = smooth(0.04, 0.9, canalU(c)) * STEPS_DRAWN; const i = Math.floor(u), f = u - i; return i + smooth(0.55, 1, f); };
export const lockLevel = (c, i) => { const u = smooth(0.04, 0.9, canalU(c)) * STEPS_DRAWN - i; return smooth(0.1, 0.55, u); };   // water in lock i: 0 low → 1 high
export const RAIL = { miles1860: 30000 };

// ---------- reform: Seneca Falls, July 19–20, 1848 (NPS: 100 signers, 68 women and 32 men) ----------
export const SENECA = { dates: "19–20 de julho de 1848", women: 68, men: 32, run: 16 };
export const SIGNERS = SENECA.women + SENECA.men;
export const SENTIMENTS = "We hold these truths to be self-evident; that all men and women are created equal; that they are endowed by their Creator with certain inalienable rights; that among these are life, liberty, and the pursuit of happiness";
export const senU = c => frac(c / SENECA.run);
export const signedN = c => Math.floor(SIGNERS * smooth(0.08, 0.8, senU(c)) * (1 - smooth(0.94, 1, senU(c))) + 1e-6);
export const REFORMS = [['abolition', "William Lloyd Garrison, Frederick Douglass, as irmãs Grimké, Harriet Tubman"], ["direitos das mulheres", "Elizabeth Cady Stanton, Lucretia Mott, Sojourner Truth"],
  ["escolas públicas", "Horace Mann"], ["prisões e hospitais psiquiátricos", "Dorothea Dix"], ['temperance', "beber menos álcool, ou nenhum"]];
export const LIBERATOR = 1831;
export const stepOfTrail = c => stepOf([[0, "expulsos da terra dos cherokees na Geórgia e no Tennessee"], [0.35, "atravessando Kentucky, Illinois e Missouri em pleno inverno"], [0.8, "Território Indígena (Oklahoma)"]], trailU(c));
