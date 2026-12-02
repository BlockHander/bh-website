// The Civil War (US History and Civics, chapter 9): every date, number and quotation the pages use and the figure
// draws. Pure functions of the clock; every loop closes on its run.
import { frac, smooth } from '../lines.js';
export { frac, smooth };

// ---------- the two sides in 1861 (1860 census; American Battlefield Trust, NPS): population in millions, the Confederacy's
// including about 3.5 million enslaved; the North made about 90% of the nation's manufactured goods ----------
export const SIDES = { unionPop: 22, csaPop: 9, enslaved: 3.5, unionMfg: 90, unionStates: 23, csaStates: 11, run: 14 };
export const sidesU = c => frac(c / SIDES.run);
export const sidesK = c => smooth(0.06, 0.4, sidesU(c)) * (1 - smooth(0.92, 1, sidesU(c)));
export const SUMTER = "12 अप्रैल 1861";
export const CSA = ['SC', 'MS', 'FL', 'AL', 'GA', 'LA', 'TX', 'VA', 'AR', 'NC', 'TN'];
export const BORDER = ['DE', 'MD', 'KY', 'MO', 'WV'];

// ---------- places: [name, date, lon, lat, winner 'U' | 'C'] ----------
export const PLACES = [["फ़ोर्ट सम्टर", "12–13 अप्रैल 1861", -79.87, 32.75, 'C'], ["बुल रन", "21 जुलाई 1861", -77.52, 38.81, 'C'],
  ["एंटीएटम", "17 सितंबर 1862", -77.74, 39.47, 'U'], ["गेटिसबर्ग", "1–3 जुलाई 1863", -77.23, 39.81, 'U'], ["विक्सबर्ग", "4 जुलाई 1863", -90.88, 32.35, 'U'],
  ["अटलांटा", "2 सितंबर 1864", -84.39, 33.75, 'U'], ["एपोमैटॉक्स कोर्ट हाउस", "9 अप्रैल 1865", -78.8, 37.38, 'U']];
export const ANTIETAM = { casualties: 23000 };     // killed, wounded and missing, both sides, about (NPS)
// the blockade: ships along the Confederate coast, Virginia to Texas, as [lon, lat]
export const BLOCKADE = [[-75.6, 36.6], [-75.2, 35.1], [-77.4, 33.6], [-79.3, 32.4], [-80.6, 31.3], [-80.6, 29.6], [-79.8, 26.8], [-81.6, 24.2], [-82.9, 27.6],
  [-84.3, 29.6], [-86.3, 30.0], [-88.2, 29.9], [-89.4, 28.9], [-91.4, 29.1], [-93.8, 29.4], [-96.4, 28.1]];
export const SHERMAN = [[-84.39, 33.75], [-83.23, 33.08], [-82.0, 32.6], [-81.09, 32.08], [-81.03, 34.0], [-78.9, 35.0], [-77.99, 35.38]];
export const MAP = { run: 16 };
export const mapU = c => frac(c / MAP.run);
export const drawn = c => smooth(0.06, 0.7, mapU(c)) * (1 - smooth(0.92, 1, mapU(c)));

// ---------- emancipation and the Gettysburg Address ----------
// National Archives transcript of the Emancipation Proclamation (January 1, 1863); about 179,000 Black men served in the
// Union Army, about 10% of it (National Archives). The Gettysburg Address, November 19, 1863: the Bliss copy
// (the one in the White House), as Abraham Lincoln Online gives it.
export const EP = { date: "January 1, 1863", prelim: "22 सितंबर 1862", soldiers: 179000, share: 10 };
export const FREE = "all persons held as slaves within any State or designated part of a State, the people whereof shall then be in rebellion against the United States, shall be then, thenceforward, and forever free";
export const GA = { date: "19 नवंबर 1863" };
export const SCORE = "आज से चार बीसी और सात वर्ष पहले हमारे पूर्वजों ने इस महाद्वीप पर एक नया राष्ट्र खड़ा किया, जो स्वतंत्रता में जन्मा था और इस सिद्धांत को समर्पित था कि सभी मनुष्य समान बनाए गए हैं।";
export const PEOPLE = "that government of the people, by the people, for the people, shall not perish from the earth.";
export const scoreYear = () => 1863 - (4 * 20 + 7);   // 1776

// ---------- the end ----------
// Appomattox: April 9, 1865. Lincoln was shot April 14 and died April 15, 1865. Deaths: about 620,000 by the long-used
// count; a 2011 study (J. David Hacker) estimated about 750,000.
export const END = { appomattox: "9 अप्रैल 1865", shot: "14 अप्रैल 1865", died: "15 अप्रैल 1865", deaths: 620000, newer: 750000, reelected: 1864 };
