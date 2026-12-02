// The Bill of Rights and citizenship (US History and Civics, chapter 5): every date, number and quotation the pages
// use and the figure draws. Texts are the National Archives transcript of the Bill of Rights (from the enrolled
// original) and of Amendments 11–27. Pure functions of the clock; every loop closes on its run.
import { frac, smooth } from '../lines.js';
export { frac, smooth };

// ---------- the ten amendments: [numeral, short name, group] ----------
export const TEN = [
  ['I', "धर्म, भाषण, प्रेस, सभा, याचिका", 'first'],
  ['II', "हथियार रखने और उठाने का अधिकार", 'other'],
  ['III', "घरों में सैनिकों को ठहराना मना", 'other'],
  ['IV', "अनुचित तलाशी और ज़ब्ती मना", 'accused'],
  ['V', "उचित कानूनी प्रक्रिया; स्वयं के विरुद्ध गवाही या दोहरे मुकदमे से मुक्ति", 'accused'],
  ['VI', "जूरी द्वारा शीघ्र, सार्वजनिक सुनवाई, वकील के साथ", 'accused'],
  ['VII', "दीवानी मामलों में जूरी द्वारा सुनवाई", 'other'],
  ['VIII', "अत्यधिक ज़मानत राशि नहीं, क्रूर और असामान्य दंड नहीं", 'accused'],
  ['IX', "जो अधिकार सूची में नहीं हैं, वे जनता के पास रहते हैं", 'other'],
  ['X', "जो शक्तियाँ सौंपी नहीं गईं, वे राज्यों या जनता के पास सुरक्षित हैं", 'other'],
];
export const BOR = { proposed: 12, passed: "25 सितंबर, 1789", ratified: "15 December 1791", states: 14, kept: 10 };
export const needOf = (n, f) => Math.ceil(n * f - 1e-9);           // the smallest count that reaches a fraction
export const READ = { run: 30 };
export const readU = c => frac(c / READ.run);
export const readAt = c => Math.min(9, Math.floor(readU(c) * 10));
export const readW = c => frac(readU(c) * 10);

export const FIRST = "Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof; or abridging the freedom of speech, or of the press; or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances.";
export const EIGHTH = "Excessive bail shall not be required, nor excessive fines imposed, nor cruel and unusual punishments inflicted.";
export const TENTH = "The powers not delegated to the United States by the Constitution, nor prohibited by it to the States, are reserved to the States respectively, or to the people.";
export const FIVE = ['religion', 'speech', 'press', 'assembly', 'petition'];
export const FIVE_RUN = 15;
export const fiveAt = c => Math.min(4, Math.floor(frac(c / FIVE_RUN) * 5));

// ---------- amending the Constitution (Article V): two-thirds of each house proposes, three-fourths of the states ratify ----------
export const AMEND = { house: 435, senate: 100, states: 50, propose: 2 / 3, ratify: 3 / 4, total: 27, run: 20 };
export const NEED = { house: needOf(AMEND.house, AMEND.propose), senate: needOf(AMEND.senate, AMEND.propose), states: needOf(AMEND.states, AMEND.ratify) };   // 290, 67, 38
export const amendU = c => frac(c / AMEND.run);
export const congressK = c => smooth(0.05, 0.3, amendU(c)) * (1 - smooth(0.94, 1, amendU(c)));                 // 0 → 1: the votes rise to two-thirds
export const statesN = c => Math.floor(NEED.states * smooth(0.36, 0.84, amendU(c)) * (1 - smooth(0.94, 1, amendU(c))) + 1e-6);
// a few later amendments: [number, ratified, what it did]
export const LATER = [[13, 1865, "गुलामी खत्म की"], [14, 1868, "नागरिकता, उचित कानूनी प्रक्रिया और समान संरक्षण"], [15, 1870, "नस्ल के कारण मताधिकार से वंचित नहीं किया जा सकता"],
  [19, 1920, "महिलाओं का मताधिकार"], [26, 1971, "18 वर्ष की आयु में मताधिकार"], [27, 1992, "कांग्रेस के वेतन में वृद्धि चुनाव के बाद ही लागू होगी"]];
export const VOTE18 = "The right of citizens of the United States, who are eighteen years of age or older, to vote shall not be denied or abridged by the United States or by any State on account of age.";

// ---------- citizenship: by birth (the Fourteenth Amendment) or by naturalization (USCIS: 18 or older, usually a permanent
// resident for 5 years, or 3 if married to a citizen; English and civics tests; the Oath of Allegiance) ----------
export const NAT = { age: 18, years: 5, married: 3, run: 18 };
export const STEPS = ["ग्रीन कार्ड: स्थायी निवासी", `अमेरिका में रहते हुए ${NAT.years} वर्ष`, "अंग्रेज़ी और नागरिक-शास्त्र की परीक्षाएँ", "निष्ठा की शपथ"];
export const natU = c => frac(c / NAT.run);
export const walker = c => smooth(0.04, 0.8, natU(c));                // 0 → 1 along the path
export const stepNow = c => Math.min(STEPS.length, Math.floor(walker(c) * STEPS.length + 0.15));
