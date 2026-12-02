// The road to revolution (US History and Civics, chapter 2): every date and number the pages quote and the figure
// draws. Pure functions of the clock; every loop closes on its run.
import { frac, smooth, stepOf } from '../lines.js';
export { frac, smooth };

// ---------- the French and Indian War on the map: the year sweeps 1754 → 1763 and the land changes hands ----------
// The war in America began in 1754 (Fort Necessity); the Treaty of Paris was signed February 10, 1763; France had
// ceded Louisiana west of the Mississippi to Spain by the secret Treaty of Fontainebleau (November 1762).
export const WAR = { y0: 1754, y1: 1763, run: 20, a: 0.08, b: 0.72, paris: 1763, proclamation: 1763 };
export const warU = c => frac(c / WAR.run);
export const warYear = c => WAR.y0 + (WAR.y1 - WAR.y0) * smooth(WAR.a, WAR.b, warU(c));
export const warFade = c => 1 - smooth(0.93, 1, warU(c));
export const after = c => smooth(WAR.y1 - 0.6, WAR.y1, warYear(c));               // 0 in 1754 → 1 at the treaty
// Britain's national debt, £ millions, about, before and after the war (sources give 72–75 and 123–133; the figures
// history/revolution/model.js uses): it nearly doubled.
export const DEBT = { before: 75, after: 130 };

// ---------- the acts and the answers, 1763–1775: [year, name, 'act' (Parliament) | 'answer' (the colonists)] ----------
export const ACTS = [
  [1763, "1763 की घोषणा", 'act'],
  [1764, "शुगर एक्ट", 'act'],
  [1765, "स्टैम्प एक्ट", 'act'],
  [1765.6, "स्टैम्प एक्ट कांग्रेस; बहिष्कार", 'answer'],
  [1766, "स्टैम्प एक्ट वापस लिया गया; डिक्लेरेटरी एक्ट", 'act'],
  [1767, "टाउनशेंड अधिनियम", 'act'],
  [1768, "बहिष्कार; डॉटर्स ऑफ़ लिबर्टी घर में बुना कपड़ा (होमस्पन) कातती हैं", 'answer'],
  [1770, "बोस्टन हत्याकांड", 'act'],
  [1772.8, "पत्राचार समितियाँ", 'answer'],
  [1773, "चाय अधिनियम (टी एक्ट)", 'act'],
  [1773.9, "बोस्टन टी पार्टी", 'answer'],
  [1774, "असहनीय अधिनियम (इनटॉलरेबल एक्ट्स)", 'act'],
  [1774.7, "प्रथम महाद्वीपीय कांग्रेस", 'answer'],
  [1775.3, "लेक्सिंगटन और कॉनकॉर्ड", 'answer'],
];
export const TL = { y0: 1763, y1: 1776, run: 24, a: 0.04, b: 0.8 };
export const tlU = c => frac(c / TL.run);
export const tlYear = c => TL.y0 + (TL.y1 - TL.y0) * smooth(TL.a, TL.b, tlU(c));
export const tlFade = c => 1 - smooth(0.93, 1, tlU(c));
export const shown = (c, y) => smooth(y, y + 0.45, tlYear(c)) * tlFade(c);
export const lastAct = c => ACTS.filter(r => r[0] <= tlYear(c)).pop();
export const count = (c, kind) => ACTS.filter(r => r[2] === kind && r[0] <= tlYear(c)).length;
// the Stamp Act Congress (October 1765): nine colonies sent delegates. The First Continental Congress (from September 5,
// 1774, in Philadelphia): twelve colonies; Georgia sent none.
export const STAMP = { year: 1765, congress: 9 };
export const FCC = { year: 1774, colonies: 12 };

// ---------- the Boston Massacre and the Tea Party ----------
// March 5, 1770: British soldiers fired into a crowd on King Street; five colonists were killed. December 16, 1773:
// 342 chests of East India Company tea dumped from three ships (the count reported at the time; the company's own
// lists give 340).
export const MASSACRE = { date: "5 मार्च, 1770", killed: 5 };
export const TEA = { date: "16 दिसंबर, 1773", chests: 342, ships: ["Dartmouth", "Eleanor", "Beaver"], run: 15, a: 0.06, b: 0.86 };
export const teaU = c => frac(c / TEA.run);
export const dumped = c => Math.round(TEA.chests * smooth(TEA.a, TEA.b, teaU(c)));
// the figure throws `FLY` chests at a time, each crate's arc taking `arc` of the run
export const FLY = 9, ARC = 0.09;

// ---------- April 19, 1775: out to Concord and back ----------
export const ROAD = { date: "19 अप्रैल, 1775", run: 24, second: "10 मई, 1775", bunker: "17 जून, 1775" };
export const roadU = c => frac(c / ROAD.run);
export const ROAD_STEPS = [[0, "रात: नियमित सैनिक बोस्टन से पार उतरते हैं"], [0.08, "रात: रिवियर और डॉज़ कस्बों को चेताने के लिए घोड़े दौड़ाते हैं"],
  [0.26, "भोर: लेक्सिंगटन ग्रीन पर गोलियाँ चलीं"], [0.42, "सुबह: नॉर्थ ब्रिज, कॉनकॉर्ड"], [0.55, "दोपहर बाद: लौटते सैनिकों पर मिलिशिया की गोलीबारी"], [0.88, "शाम: नियमित सैनिक चार्ल्सटाउन पहुँचते हैं"]];
export const roadStep = c => stepOf(ROAD_STEPS, roadU(c));
// where the British column is, 0 (Boston) → 1 (Concord) → 0, over the run
export const column = c => { const u = roadU(c); return u < 0.42 ? smooth(0.02, 0.42, u) : u < 0.55 ? 1 : 1 - smooth(0.55, 0.9, u); };
export const militia = c => { const u = roadU(c); return smooth(0.1, 0.3, u) * (0.35 + 0.65 * smooth(0.42, 0.65, u)) * (1 - smooth(0.93, 1, u)); };
